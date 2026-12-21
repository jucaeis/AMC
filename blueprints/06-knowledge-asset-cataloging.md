# Cataloging knowledge assets

[AMC overview](README.md) · [Technology architecture](02-technology-architecture.md) · [Step 3: Discovery](05-knowledge-asset-discovery.md)

**Status:** Draft for approval. This describes how the current CocoIndex implementation assigns document identity and resolves metadata from eligible Markdown.

## 1. Read and parse the eligible document

In this architecture, cataloging is the document-level work at the start of CocoIndex processing. It takes an eligible file, its normalized collection-relative path, and the collection configuration. It produces a structured representation of the document and derives a stable document ID. These values carry into the eventual Neo4j document record. The cataloging code runs inside the file processor and leaves the Markdown unchanged. File processor (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`) · Markdown parser (`../../../framework/cocoindex/src/second_brain_cocoindex/markdown.py`)

```mermaid
flowchart LR
    INPUT["Eligible Markdown and collection configuration"]
    READ["Read and normalize source text"]
    PARSE["Parse frontmatter, headings and links"]
    FIELDS["Resolve document metadata"]
    ID["Derive ID from collection and relative path"]
    PROCESS["Parsed document and ID for chunking and graph ingestion"]
    INPUT --> READ --> PARSE --> FIELDS --> PROCESS
    INPUT --> ID --> PROCESS
```

The parser removes a leading byte-order mark and normalizes line endings to LF. It separates an optional leading YAML frontmatter block from the body. A recognized block must parse to a mapping or an empty value. Malformed YAML or a non-mapping value raises an error. The body is parsed with CommonMark to capture heading levels and text, plus recognized Markdown link labels and targets. The resulting `ParsedMarkdownDocument` retains the normalized full source, the body, and the character offset where the body begins. Markdown parser (`../../../framework/cocoindex/src/second_brain_cocoindex/markdown.py`)

**Rationale.** Deterministic parsing makes the same file and configuration produce the same metadata without a model call. Keeping the body offset and normalized full source lets later stages address a passage in the complete document even when the frontmatter is outside the passage being chunked. Markdown parser (`../../../framework/cocoindex/src/second_brain_cocoindex/markdown.py`) · Chunk locator construction (`../../../framework/cocoindex/src/second_brain_cocoindex/chunking.py`)

## 2. Resolve the catalog fields

For the fields below, a frontmatter value counts when it is a string that remains nonempty after trimming whitespace. An absent or unusable value follows the defined fallback.

| Field | Source and precedence |
| --- | --- |
| Collection | The configured collection name, carried internally as `project_name`. A note property cannot select another collection. |
| Relative path and filename | The path established during discovery and its final component. These locate the file within the registered source root. |
| Canonical title | Frontmatter `title`, then `name`, then the first level-one heading, then the filename stem with underscores and hyphens replaced by spaces. The full filename is the final fallback. |
| Domain | Frontmatter `domain`, then the collection's configured `root_domain`. |
| Subdomain | Frontmatter `subdomain`, then the resolved domain plus the normalized first directory in the relative path. The parser lowercases that directory and collapses runs of characters outside ASCII letters and digits to underscores, trimming edge underscores. If there is no usable directory segment, the fallback is the resolved domain itself. |
| Document type and subtype | Frontmatter `type` and `subtype` respectively. Each remains unset when no usable string is supplied. |
| Structure | Heading levels and text, recognized links, body, and source-offset information extracted from the Markdown. |

For example, consider `reference/release-checklist.md` in a collection whose default domain is `operations`. With no frontmatter and an H1 of “Release readiness,” the parser uses that heading as the title, sets the domain to `operations` and the subdomain to `operations.reference`, and leaves type and subtype unset. A valid explicit `subdomain` replaces the path-based value. Field resolution (`../../../framework/cocoindex/src/second_brain_cocoindex/markdown.py`)

**Rationale.** Explicit metadata gives editors control over descriptive fields while fallbacks support plain Markdown from the agent capture flow. The title remains distinct from the filename and document identity. Domain and subdomain support scoped search, but they describe the document. Collection authorization and source access are enforced separately. The parser accepts nonempty domain and type strings without validating them against a controlled vocabulary at this stage. Catalog field resolution (`../../../framework/cocoindex/src/second_brain_cocoindex/markdown.py`) · Retriever filters (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/repository.py`) · Evidence guard (`../../../Ops/openclaw/plugins/source-reading-guard/plugin.js`)

## 3. Assign document identity

CocoIndex derives the document ID by hashing a versioned payload containing the document kind, normalized collection name, and exact collection-relative path. A title, metadata, or body edit at the same path within the same collection keeps the document ID. A move or rename that changes the relative path produces a different ID. Two paths with identical Markdown have distinct document IDs within the same collection. Stable identifier implementation (`../../../framework/cocoindex/src/second_brain_cocoindex/identifiers.py`)

**Rationale.** Path-based identity gives indexing a repeatable source key while titles and content change. It also keeps two separately maintained copies independently addressable. The trade-off is that identity does not carry across a path change. Passage identity has a separate content-sensitive mechanism in the chunking stage. Document identity (`../../../framework/cocoindex/src/second_brain_cocoindex/identifiers.py`) · Document versions and passage identity (`../../../framework/cocoindex/src/second_brain_cocoindex/chunking.py`)

## 4. Carry the record into graph ingestion

The parsed document and derived ID are available to the chunker. After semantic processing, graph construction checks that the identified graph matches its source document's collection, path, domain, and subdomain. It then builds a `Document` record containing the catalog metadata and a derived semantic summary. The persistence layer declares that record with its embedding for Neo4j. The full parsed body and arbitrary frontmatter are not copied wholesale into the `Document` record. Metadata helps an agent identify and locate a source, while the readable canonical passage supplies evidence. Graph construction (`../../../framework/cocoindex/src/second_brain_cocoindex/graph.py`) · Document record persistence (`../../../framework/cocoindex/src/second_brain_cocoindex/persistence.py`)

| If you observe | Check |
| --- | --- |
| Unexpected title | Compare `title`, `name`, the first H1, and the filename in precedence order. |
| Unexpected domain or subdomain | Compare explicit string properties, the configured default domain, and the first directory in the normalized path. |
| Cataloging fails on frontmatter | Inspect the opening YAML block and confirm that it parses as a mapping or an empty value. |
| A copy, move, or rename changes the document ID | Compare collection and relative path. The document ID follows those inputs. |
