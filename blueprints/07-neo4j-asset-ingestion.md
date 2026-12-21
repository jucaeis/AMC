# Ingesting knowledge assets into Neo4j

[AMC overview](README.md) · [Technology architecture](02-technology-architecture.md) · [Step 4: Cataloging](06-knowledge-asset-cataloging.md)

**Status:** Draft for approval. This describes the shared CocoIndex graph-building path for eligible Markdown and the two ways to add collection-specific records and relationships over verified chunks.

## 1. Start an update and define the processing boundary

CocoIndex loads the enabled collections and pipeline settings from PostgreSQL. It checks that the configured extraction and embedding endpoints advertise the required models, mounts Neo4j targets, and starts one discovery component per enabled collection. Within each component, a memoized file processor turns each selected Markdown file into a graph contribution. A shared concurrency limit bounds simultaneous document processing. Extraction runs sequentially across the chunks of each document. The collection component collects the completed contributions before declaring records to Neo4j. Application entry point (`../../../framework/cocoindex/src/second_brain_cocoindex/app.py`) · Model readiness check (`../../../framework/cocoindex/src/second_brain_cocoindex/model_runtime.py`) · Document processing (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`)

**Rationale.** The model check catches incompatible runtime configuration before processing starts. Bounded concurrency protects the model endpoints from one large collection or document overwhelming the update. Memoization allows unchanged work to be reused when the cached inputs still apply.

```mermaid
flowchart TD
    MD["Cataloged Markdown and document ID"]
    CH["Create source-addressable chunks"]
    EX["Extract and validate semantic candidates"]
    RE["Consolidate entities and resolve identities"]
    GR["Build document, chunk, entity and relationship records"]
    EM["Generate and validate vectors"]
    CL["Assemble desired records for the collection"]
    DB[("Neo4j nodes, relationships and vector indexes")]
    MD --> CH --> EX --> RE --> GR --> EM --> CL --> DB
    CH -->|locators and content hashes| GR
    PROFILE["Optional collection ontology profile"]
    RECORDS["Verify passages and reconcile business records"]
    CL -->|after the base update succeeds| RECORDS
    MD -->|canonical Markdown| RECORDS
    PROFILE --> RECORDS
    DB -->|indexed locators| RECORDS
    RECORDS -->|record entities and source-backed links| DB
    OVERLAY["Optional collection-owned typed graph extension"]
    MD -->|canonical tables and reviewed prose| OVERLAY
    DB -->|indexed locators after base update| OVERLAY
    OVERLAY -->|typed records, links and evidence locators| DB
```

## 2. Create source-addressable chunks

The chunker works from the normalized Markdown retained by cataloging. It starts at the body offset, tracks the heading path, and groups structural units such as headings, fenced blocks, and contiguous text. It assembles chunks using the configured target size and overlap, splitting oversized units as needed. A blank body produces no chunks. A document requiring more than 256 chunks raises an error. Structural chunker (`../../../framework/cocoindex/src/second_brain_cocoindex/chunking.py`)

Each chunk carries its ordinal, heading path, line range, character and UTF-8 byte offsets, and a hash of its text. The offsets address the normalized full document, including the space occupied by the frontmatter. The document version hashes that normalized source. Chunk identity combines the document ID, document version, ordinal, and chunk content hash. An edit can therefore change chunk IDs even when the document ID stays stable and a particular passage is unchanged. Chunk identity and locators (`../../../framework/cocoindex/src/second_brain_cocoindex/chunking.py`)

The chunker also prepares text for semantic search. Ordinary content uses the chunk text. A `Facts` section projects selected structured fields for embedding. A `Source references` section has no semantic projection and is marked ineligible for chunk retrieval and chunk-level mentions. It can still have a locator record. These flags govern specific downstream outputs. The extraction loop still passes each chunk's source text to the extraction stage. Chunk projections and eligibility (`../../../framework/cocoindex/src/second_brain_cocoindex/chunking.py`) · Extraction call (`../../../framework/cocoindex/src/second_brain_cocoindex/extraction.py`)

**Rationale.** Structural boundaries retain context for extraction and retrieval. Separate source offsets and hash checks let the retriever reopen the passage and check it before citation. The semantic projection gives search a focused representation while retaining a locator for the original passage.

## 3. Extract and validate semantic candidates

The configured extraction model sees each chunk as untrusted source text. It returns structured output with a short summary, entity candidates, and directed relationships. The configured entity categories and relationship vocabulary constrain the response. Software supplies the document identity and scope. The model does not choose either. Extraction prompt and call (`../../../framework/cocoindex/src/second_brain_cocoindex/extraction.py`)

When enabled, coverage enrichment checks structurally suspicious chunks and can add bounded, classified concept candidates. The validator then filters the result. It drops disallowed categories, certain navigational or identifier-only artifacts, and unsupported scope-derived entities. It keeps relationships only when their types are allowed and both distinct endpoints survived. The resulting extraction carries the collection, path, domain, subdomain, and chunk ordinal from the pipeline. These checks constrain graph structure and provenance. They cannot establish the factual correctness of every extracted inference. Coverage enrichment (`../../../framework/cocoindex/src/second_brain_cocoindex/coverage.py`) · Semantic validation (`../../../framework/cocoindex/src/second_brain_cocoindex/semantic.py`)

**Rationale.** The model supplies semantic interpretation, while deterministic checks keep controlled vocabulary, source attribution, and graph structure consistent. This lets indexing retain useful relationships without granting model output authority over scope or treating a proposed relationship as proof.

## 4. Consolidate mentions and resolve identities

CocoIndex groups repeated entity mentions within a document by category and normalized canonical name, retaining the chunk ordinals that contributed them. It consolidates duplicate directed relationships within the document and retains their contributing ordinals. Alias enrichment adds bounded structural variants and can propose additional aliases if configured. If model-based alias generation fails, the file can continue with structural aliases. Document consolidation (`../../../framework/cocoindex/src/second_brain_cocoindex/consolidation.py`) · Alias enrichment (`../../../framework/cocoindex/src/second_brain_cocoindex/aliases.py`)

Entity identity uses a deterministic key built from normalized collection name, entity category, and category-aware normalized canonical name. Aliases support search. The resolver does not merge identities on alias or embedding similarity. Entity IDs derive from the resolution key. A semantic relationship ID includes the document ID, source and destination entity IDs, and relationship type. The same typed assertion from two documents can therefore retain two source-specific relationships. Resolution keys (`../../../framework/cocoindex/src/second_brain_cocoindex/resolution.py`) · Stable IDs (`../../../framework/cocoindex/src/second_brain_cocoindex/identifiers.py`)

**Rationale.** Reusing deterministic entity IDs connects matching entities across source documents while retaining their separate evidence. Category-aware exact matching constrains merges. Ambiguous same-name entities within one collection and category can still share an identity under these rules.

## 5. Build the graph and generate vectors

Graph construction checks scope consistency between the parsed document and identified graph. It creates the document record, the chunk records, the resolved entities, and the edges that tie them together. The document summary combines chunk summaries. Relationship provenance carries the source-relative path and contributing chunk ordinals and IDs where available. Graph construction (`../../../framework/cocoindex/src/second_brain_cocoindex/graph.py`)

| Neo4j record | What it represents |
| --- | --- |
| `Document` | Catalog metadata, the document locator, a derived summary, and a document vector. |
| `Chunk` | A source passage locator, document version, hash, heading path, eligibility flags, and a vector field. The persisted row omits full chunk text and projected text. |
| `Entity` | A scoped identity, canonical name, category, description, aliases, and an entity vector. |
| `HAS_CHUNK` | Connects a document to its passage records. |
| `DOCUMENT_MENTIONS` and `MENTIONS` | Connect documents and eligible chunks, respectively, to entities associated with them. |
| Configured semantic relationship types | Connect entities using a directed type and source-specific provenance. |

The embedding stage sends separate inputs for documents, entities, and eligible chunks. Document inputs combine the title, bounded text built from the source, and the derived summary. Entity inputs use name, aliases, and description. Eligible chunk inputs use the heading path and semantic projection. Requests run in batches of up to three. The response must contain one vector at each requested position and match the configured dimensions. Ineligible chunks retain a zero-vector placeholder and their eligibility flag. The target schema declares vector indexes using the configured dimensions and similarity metric. Embedding implementation (`../../../framework/cocoindex/src/second_brain_cocoindex/embeddings.py`) · Neo4j targets (`../../../framework/cocoindex/src/second_brain_cocoindex/targets.py`)

**Rationale.** Each representation supports a different search task. Document vectors help find relevant sources, entity vectors help locate concepts, and chunk vectors help locate specific passages. Deriving part of the document embedding from source text preserves searchable detail even when the generated summary omits it.

## 6. Declare and reconcile the collection graph

Once file processing returns, the collection component sorts contributions by relative path and assembles the desired graph. It checks for inconsistent ID collisions and rejects a mixture of embedding models in one collection declaration. For an entity contributed by multiple documents it selects a representative deterministically and merges a bounded set of aliases. The selected representative's vector is retained. It then declares the keyed records and links through CocoIndex's Neo4j connector. The collection component owns the declared rows. Individual document processors return contributions to that component. Collection declaration (`../../../framework/cocoindex/src/second_brain_cocoindex/persistence.py`) · Collection component (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`)

**Rationale.** One owner can reconcile shared entities across the current document set and make the outcome independent of the order in which parallel files finish. A completed file log indicates processing progress. Check the update outcome before treating the collection graph as refreshed.

## 7. Reconcile domain business records

A collection opts in with a versioned JSON profile named for its registered collection. The record step matches the profile to an enabled collection and its registered root domain. The collection registry supplies the canonical source root and included Markdown paths. Collections without a profile complete ingestion through the shared graph-building path. Configure a profile (`../../../framework/cocoindex/README.md#add-a-business-record-profile`) · Update wrapper (`../../../framework/cocoindex/scripts/run_nightly_update.py`)

After the base update succeeds, the profile pass checks that indexed files match the collection’s configured scope. It verifies each document version and chunk hash against canonical Markdown. The rules operate deterministically on the existing chunks and require no extraction or embedding calls. Record ingestion (`../../../framework/cocoindex/src/second_brain_cocoindex/record_ingestion.py`) · Record derivation (`../../../framework/cocoindex/src/second_brain_cocoindex/business_records.py`)

| Derived graph element | What it represents |
| --- | --- |
| `BusinessRecord` entity | A stable identity keyed by collection, record type, and exact identifier. Profiles can represent policy versions as separate records linked to their family. |
| Chunk-to-record `ABOUT` edge | A chunk that explicitly mentions the ID or belongs to a record identified by a configured title, heading, or policy declaration. The edge retains the source locator and the reason for linking the passage. |
| Typed record-to-record edge | A relationship supported by a configured source pattern. A rule can combine evidence from a single-record document and retain each contributing chunk ID. Separate register rows are evaluated independently. |

The pass writes profile-owned records and links in one transaction per collection and reconciles obsolete profile-owned rows. The record step preserves the base documents, chunks, and extracted entities. If source verification fails, the record transaction rolls back and the wrapper reports a failed update. The base graph and the record step commit separately. Neo4j reconciliation (`../../../framework/cocoindex/src/second_brain_cocoindex/record_ingestion.py`)

**Rationale.** Exact identifiers connect multiple decisive passages even when a value or status appears in a different section from the record header. The graph locates the passage, and the canonical text supports the claim. [Retrieval and ranking](08-retrieval-mcp.md#3-retrieve-and-rank-candidate-evidence)

### Collection-owned typed graph extension

Use a collection-owned extension when the domain needs a richer schema than the declarative profile expresses. The extension derives typed records, relationships and source evidence from canonical tables and checked prose assertions. An assertion identifies the source and the exact supporting text. A linked record can also be verified where the relationship calls for it. The extension validates identities, required links and provenance before it publishes. For example, an explicit dependency and a reference used only for comparison can use different relationship types even when the same asset appears in both passages.

Run the structural parser and graph derivation offline first. After the base collection is indexed, a read-only preview can compare the canonical file set, document versions and indexed chunk hashes. The live publication step runs separately from the shared update wrapper. It uses the same update lock, writes within the collection and extension-owner scope in a transaction, and removes stale extension-owned records and links during reconciliation. The extension may require its own deployment-specific collection configuration. Base update and locking (`../../../framework/cocoindex/scripts/run_nightly_update.py`) · [Typed evidence retrieval](08-retrieval-mcp.md#6-collection-owned-typed-evidence-mcps)

**Rationale.** The base index provides searchable passages and reusable source locators. A collection-owned extension turns its domain rules into a verifiable graph for later questions. The canonical records still govern the evidence. A successful base index update and successful extension publication are separate states.

## 8. Verify the update

| When checking an update | Verify |
| --- | --- |
| Required model is unavailable | Confirm that both configured endpoints advertise the expected models before rerunning. |
| Extraction or embedding fails | Check the component error, including malformed structured output, incomplete embedding responses, or mismatched dimensions. |
| File processing finishes but search appears stale | Check the final update result and the graph records for the expected document and chunk version. |
| A passage no longer matches its source | Check the current Markdown and whether the affected collection has reconciled since it changed. The retriever reopens the source and verifies the chunk hash against the indexed locator. |
| A collection uses a domain profile | Check that one record ID reaches each expected passage and that typed relationships retain supporting chunk IDs. Use the optional profile acceptance checks and verify live paths after reconciliation. |
| A collection has a typed graph extension | Verify the intended links and exclusions offline, preview live index alignment, and confirm that the endpoint can retrieve the expected set with source evidence after publication. |

Update wrapper (`../../../framework/cocoindex/scripts/run_nightly_update.py`) · Read-time passage verification (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/chunk_reader.py`)
