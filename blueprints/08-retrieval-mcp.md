# Retrieval MCP

[AMC overview](README.md) · [Technology architecture](02-technology-architecture.md) · [Step 5: Neo4j ingestion](07-neo4j-asset-ingestion.md)

**Status:** Draft for approval. This describes the shared retrieval service and the optional collection-owned evidence interface.

## 1. Service boundary and tool contracts

`mcp-context-retriever` is AMC's read-only retrieval service. It reads enabled collection and embedding settings from PostgreSQL, searches Neo4j, and reads canonical Markdown from configured filesystem roots when verifying a passage. The OpenClaw gateway reaches it over Streamable HTTP. The gateway supplies the collection scope permitted for the calling agent. The MCP validates that requested collections exist and are enabled. Agent-specific authorization belongs to the gateway, so a direct MCP caller requires its own trusted access boundary. MCP service (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/server.py`) · Runtime dependencies (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/runtime.py`) · Gateway evidence guard (`../../../Ops/openclaw/plugins/source-reading-guard/plugin.js`)

| Tool | Purpose and response |
| --- | --- |
| `find_sources` | The upstream tool for governed agent retrieval. Returns verified passage text when eligible chunks can be read, plus a document manifest. Ordinary retrieval ranks the documents separately. The configured chunk-first route derives them from verified chunks. A passage carries its chunk ID, heading, line range, and relative path in the structured response. A document entry carries its ID, title, relative path, knowledge URI, score, and availability. |
| `find_record_evidence` | Resolves exact business IDs in one enabled, profiled collection. Returns verified passages, graph paths, resolved IDs, and missing configured evidence. The caller may supply an as-of date for policy selection. |
| `retrieve_context` | Returns ranked document evidence bundles with summaries, contributing entities, source references, and optional graph paths. Its rendered context follows a configured budget and reports truncation. These bundles can help a client investigate, but the tool does not perform the hash-verified chunk read used by `find_sources`. |

The tools return machine-readable data and a rendered text view. Retrieved material is untrusted data. The service supplies search results, while the consuming agent decides which passages support the answer. Tool handlers (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/server.py`) · Result models (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/models.py`) · Rendering (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/renderer.py`)

```mermaid
flowchart TD
    REQ["MCP request from a trusted caller"]
    SCOPE["Validate collection scope, anchors and limits"]
    EMB["Embed the search anchors"]
    DOC["Rank documents using lexical, vector and graph signals"]
    CHUNK["Rank eligible chunks for find_sources"]
    READ["Read source bytes and verify the indexed chunk"]
    MAN["Return source manifest and any verified passages"]
    CTX["Return budgeted retrieve_context evidence"]
    ERR["Return an error if chunk verification fails"]
    RECORD["Resolve exact business IDs and rank linked chunks"]
    FACTS["Select verified passages and check configured decision facts"]
    PACKET["Return evidence, paths and missing facts"]
    REQ --> SCOPE
    SCOPE -->|find_record_evidence| RECORD --> FACTS --> PACKET
    SCOPE -->|ordinary retrieval| EMB
    EMB -->|find_sources| CHUNK --> READ
    EMB -->|retrieve_context or ordinary source search| DOC
    DOC -->|retrieve_context| CTX
    READ -->|ordinary source search| MAN
    READ -->|failed| ERR
    CHUNK -->|no chunks in ordinary search| MAN
    DOC -.->|document ranking also used by ordinary find_sources| MAN
    CASE["Optional chunk-first case selection and evidence expansion"]
    READ -->|enabled case-linked route| CASE --> MAN
```

The diagram shows data dependencies. Ordinary `find_sources` performs chunk search and verification before document ranking. The chunk-first route forms the source list in verified chunk order and can expand evidence for the case selected from those chunks.

## 2. Validate the request and prepare search inputs

The request includes a question and one or more collections in the `projects` field. The service canonicalizes collection names against a cached control-plane snapshot and rejects unknown, disabled, or duplicate collections. It resolves optional domain, subdomain, and entity-category filters and enforces configured limits on result count and context size. With the configured `relevance_v1` ranking, the caller supplies keywords or phrases as search anchors. Missing anchors, too many anchors, and duplicates after normalization are rejected. Request validation and scope (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/retrieval.py`) · Control plane (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/control_plane.py`)

The service joins the anchors to prepare the main vector input and sanitizes the full-text expression. It also embeds individual anchors for entity vector search. The query embedding client checks that each request returns one finite vector of the expected dimensions. The runtime caches embeddings and bounds provider concurrency. Query preparation (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/retrieval.py`) · Embedding client and cache (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/embedding.py`)

**Rationale.** Keeping the complete question alongside caller-supplied anchors gives the caller a way to specify important names or concepts for search. Validating collection scope and vector dimensions up front keeps search within a defined corpus and embedding contract.

## 3. Retrieve and rank candidate evidence

Document retrieval combines Neo4j full-text matches and document vector similarity. In parallel, the retriever finds entities through exact identity, full-text, and per-anchor vector search. It maps entity candidates back to supporting documents, then expands selected seeds by one graph hop. That expansion uses the configured relationship vocabulary, seed selection, degree limits, and candidate limits. The ranker combines direct document relevance with anchor support from entities and graph relationships. It weights relationship types, discounts high-degree hubs, and distinguishes the document that supplied a relationship from documents associated by mentions. A relative score orders results and does not express the probability that a claim is true. Retrieval and expansion (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/retrieval.py`) · Ranking implementation (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/ranking.py`)

For `find_sources`, a separate vector query ranks retrieval-eligible chunks attached to a document via `HAS_CHUNK`. Matching linked concepts provide a small, capped score boost. In ordinary document-oriented search, chunk and document manifests have independent rankings and limits. In a configured single-collection chunk-first route, each source comes from its first verified chunk in the packet. The current chunk query accepts collection scope and anchors. Domain, subdomain, and entity-category filters are used on applicable document and entity branches and do not constrain the standalone chunk branch. Clients that require those additional filters as strict constraints should account for this difference before consuming chunk results. Chunk and document queries (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/repository.py`) · Retrieval orchestration (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/retrieval.py`)

For collections with a domain profile, the chunk query can use an `ABOUT` link to a business record when scoring a query anchor match. Vector search still selects the initial chunk candidates. The separate `find_record_evidence` tool seeds directly from `BusinessRecord` nodes and follows configured paths. The ordinary `find_sources` chunk query keeps vector-first candidate selection. A single-collection agent can opt into exact-record routing through its governed gateway tool. An opted-in agent gets one lookup per turn. Its gateway sends recognized IDs to `find_record_evidence`. Without a recognized ID, it uses ordinary search with an option to expand from an identified case for supported question types. Gateway route configuration (`../60_tools/find_sources/README.md#exact-record-route`) [Domain-aware ingestion](07-neo4j-asset-ingestion.md#7-reconcile-domain-business-records) · Chunk candidate query (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/repository.py`)

### Exact-record evidence for configured decisions

The exact-record route ranks each record’s linked chunks by query similarity before applying its per-record cap. A collection profile can define facts required for a decision and companion passages that must come from the same record and canonical document. For example, a price can require the quote’s supplier identity, and an approval threshold can require the effective dates of that same policy version. The profile can also allow bounded traversal through specified relationships and an explicit link in a canonical passage for a comparison. The response identifies the graph path or canonical link used to find the evidence.

For a recognized decision, the retriever checks the required facts against the verified passages that fit the packet budget and reports which facts are missing. Ordinary search can still supplement exact lookups outside those decision rules. Matching the configured facts establishes coverage for that profile. The agent checks whether the passages support the actual conclusion. Exact-record selector (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/record_evidence.py`) · Business-record chunk query (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/repository.py`)

### Case-linked evidence without a record ID

A collection can define which no-ID questions need case-linked expansion and which facts the packet should cover. Matching requests can embed the complete question. Some configured decision rules instead retain the caller’s search anchors. Candidate depth may be larger than the final packet size. On that route, `find_sources` ranks chunks and uses their source cases as candidates. The profile can check the question against each case’s verified scope, follow scoped canonical links, and attach the case passage that connects a controlling record to its case. Policy rules can select the buying entity’s effective version. Comparisons can return separate evidence groups, and an ambiguity can trigger a clarification request. The retriever reports required facts it could not support within the packet budget. The configured route falls back to ranked chunks when case expansion cannot run. Case evidence selection (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/record_evidence.py`) · Search and routing (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/retrieval.py`)

**Rationale.** Lexical and identity matches help find exact names, vectors help match meaning across different phrasings, and graph expansion helps locate related evidence. Independent passage search gives a relevant section a chance to surface even when the overall document ranks lower.

## 4. Resolve source paths and verify passages

For a ranked chunk, the reader chooses the configured source root, requires a contained path to a regular file, and reads bounded UTF-8 Markdown. It removes a leading byte-order mark, normalizes line endings, slices the indexed UTF-8 byte range, and compares the slice's SHA-256 with the stored chunk hash. The returned passage is the verified slice, along with its heading, lines, and path. A missing file, unsafe path, unreadable range, or changed passage can prevent verification. A chunk verification error can terminate the request before the document manifest is returned. Document-oriented search can return a ranked document manifest when no chunks qualify. The configured chunk-first route derives its source list from verified chunks. Chunk reader (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/chunk_reader.py`) · Failure handling (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/retrieval.py`)

Document candidates use a separate source resolver with registered collection roots. Unsafe candidates are omitted with a warning. A missing safe file can remain in the manifest marked unavailable. A `knowledge://` URI is a source locator. Absolute resolved paths are omitted by `find_sources` and are an explicit option in `retrieve_context`. A document hit or a graph summary still requires reading the source before using it as factual evidence. Document source resolver (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/source_resolver.py`) · Result assembly (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/retrieval.py`)

**Rationale.** Neo4j locates evidence that may have changed on disk since ingestion. Containment governs where the service can read, and the hash ties a returned passage to the bytes represented by the index. Neither check determines whether the passage answers the question.

## 5. Readiness and failure boundaries

| Signal | Meaning |
| --- | --- |
| `/health` succeeds | The HTTP service responds. |
| `/ready` succeeds | The service can load the control-plane snapshot and reach Neo4j, and the audited indexes match the expected contract. It also tests an embedding request when the readiness probe is enabled. |
| Readiness succeeds but results are stale | Readiness does not establish the freshness of each document or locator. Check graph ingestion and source verification separately. |
| A valid request returns no candidates | The query produced no candidates in its current scope. This result does not establish that the corpus contains no relevant material. |

Health endpoints (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/server.py`) · Readiness checks (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/runtime.py`)

## 6. Collection-owned typed evidence MCPs

A collection with a separately reconciled typed graph can expose a read-only stdio MCP for operations such as checking a scoped set, tracing a dependency, comparing a scenario, or looking up an exact fact. A trusted host selects the endpoint for the authorized collection. The endpoint resolves the subject and scope, follows typed graph links, applies collection-specific decision rules, and returns decision rows and canonical proof. The operation names, rules and schema belong to the collection. The reusable plugin and shared retriever remain independently usable. [Typed graph ingestion](07-neo4j-asset-ingestion.md#collection-owned-typed-graph-extension)

The verified collection-owned interface uses four operations. These names describe that interface and a collection may choose its own contract.

| Operation | Question it answers |
| --- | --- |
| `check_placements` | Evaluate the confirmed items within a specified scope. |
| `trace_dependency` | Identify items affected by a shared underlying record or relationship and verify requested exclusions. |
| `compare_scenario` | Return the booked outcomes and evaluate a specified change. |
| `lookup_fact` | Return a specific, source-backed field of an identified record. |

A typed endpoint can provide a client-specific schema over the same operations and graph. Narrow allowed subject kinds and derive fields that follow from the selected operation. This reduces the choices the agent must make while keeping the evidence response consistent. Selecting the right operation remains important when a question asks for both the original state and a hypothetical change.

The verified pattern checks graph and source alignment, follows bounded paths, and validates evidence against indexed locators and readable versions of the canonical files. Packets report set coverage, source-proof coverage and unresolved requirements as separate fields. A partial branch can leave other verified results available. A complete set is scoped to the operation and its filters. The agent still checks whether it covers the full question. The reference implementation uses a bounded project snapshot and evidence budget, so large-catalog performance is unverified.

## 7. Obsidian source lookup status

Current retrieval reopens canonical Markdown using indexed locators and configured roots. An authorized Obsidian-assisted search for moved notes remains a proposed extension. Its proposed role is to suggest contained paths for ordinary source verification. [Obsidian exploration and controls](04-obsidian-exploration-and-controls.md)
