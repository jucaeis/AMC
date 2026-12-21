# Obsidian exploration, indexing, and controls

[AMC overview](README.md) · [Technology architecture](02-technology-architecture.md) · [Step 1: Canonical Markdown gathering](03-canonical-markdown-gathering.md)

**Status:** Draft for approval. This describes the human-facing layer of AMC and its boundary with automated discovery, semantic indexing, and retrieval.

## 1. Open the knowledge as a vault

An Obsidian vault is a filesystem folder. Notes remain Markdown files that can be read or edited outside Obsidian. Opening a folder as a vault gives a reviewer a way to inspect files already on disk, including an artifact saved by an agent when its destination is within that vault. Obsidian refreshes its view as files change. The vault's `.obsidian/` directory stores application settings and view preferences. [Obsidian storage and metadata cache](https://obsidian.md/help/Files%2Band%2Bfolders/How%2BObsidian%2Bstores%2Bdata)

The local installation has Obsidian configuration under `Knowledge/Context`, `Knowledge/MemoryTree`, and `Workspace`. Their saved core-plugin configurations enable file browsing, search, graph, backlinks, outgoing links, tags, and properties. The two vaults under `Knowledge/` contain Markdown with YAML frontmatter, and the MemoryTree vault also contains wikilinks and saved graph display settings. These observations describe files and settings on disk. The vault names and settings alone do not establish which files are eligible for AMC retrieval or how the vault content was produced. Context configuration (`../../../Knowledge/Context/.obsidian/core-plugins.json`) · MemoryTree graph configuration (`../../../Knowledge/MemoryTree/.obsidian/graph.json`) · Workspace configuration (`../../.obsidian/core-plugins.json`)

**Rationale.** Keeping the document on disk gives people and automation a common format. A reviewer can open the source of a citation directly, and AMC can process that same file through its own inclusion rules without an Obsidian export or a running Obsidian session.

## 2. Explore and review notes

| View | What to inspect | Why it matters |
| --- | --- | --- |
| Files and Search | Browse by folder or use a filename, phrase, tag, or property to find a note. Open the note to confirm the match in context. | A reviewer can locate and inspect the text before relying on it. [Obsidian Search](https://obsidian.md/help/plugins/search) |
| Properties | Inspect structured metadata if present, and compare it with the body and any source reference. Properties are stored as YAML at the top of the note. | Inconsistent titles or classification can be visible before a downstream parse. The standard agent capture flow produces a heading and body without YAML frontmatter. [Obsidian Properties](https://obsidian.md/help/properties) · [Gathering contract summary](03-canonical-markdown-gathering.md) |
| Outgoing links and backlinks | Follow references from the active note and inspect notes that link back. Treat a linked mention as a navigational reference. An unlinked mention can help find a candidate for editorial review. | Links help a reader trace context or corroboration. The underlying passage determines what the relationship supports. [Internal links](https://obsidian.md/help/links) · [Backlinks](https://obsidian.md/help/plugins/backlinks) |
| Graph and local graph | Explore the entire vault or the links around the current note. Adjust filters to inspect isolated notes or unresolved references when needed. | The Obsidian graph visualizes note links and can help spot navigation gaps. Its edges have a different meaning from AMC's extracted relationships. [Obsidian Graph view](https://obsidian.md/help/plugins/graph) |

When reviewing a newly captured note, confirm that it opens at the expected path, has a useful title and section structure, and preserves material qualifications. Follow any source reference that is present. If the note supplies no traceable original, record that gap rather than inferring provenance from a nearby link.

## 3. Keep vault indexing and AMC indexing distinct

```mermaid
flowchart LR
    FILE[("Markdown on disk")]
    OBS["Obsidian vault and local cache"]
    HUMAN["Human exploration and review"]
    RULES["AMC collection registry and path patterns"]
    COCO["CocoIndex filesystem discovery and indexing"]
    GRAPH[("Neo4j semantic index")]
    RET["Read-only AMC retrieval"]
    FILE --> OBS --> HUMAN
    HUMAN -->|authorized editorial changes| FILE
    FILE -->|eligible files| COCO
    RULES --> COCO --> GRAPH
    GRAPH -->|candidate passages| RET
    FILE -->|source text verification| RET
```

Obsidian maintains its own metadata cache for app features, including graph and outline. Search results and graph filters reflect the open vault and its settings. A cache rebuild refreshes Obsidian's view. It does not run AMC indexing. [Obsidian storage and metadata cache](https://obsidian.md/help/Files%2Band%2Bfolders/How%2BObsidian%2Bstores%2Bdata) · [Obsidian Graph view](https://obsidian.md/help/plugins/graph)

CocoIndex walks enabled filesystem roots and selects Markdown using explicitly configured inclusion patterns in its own registry. Its parser reads headings, recognized CommonMark links and optional YAML directly from an eligible file. It uses selected properties such as `title`, `domain`, and `subdomain` when present, with configured or deterministic fallbacks. The reviewed parser has no Obsidian wikilink resolver. A wikilink can be useful in the vault without establishing a corresponding Neo4j edge. Collection configuration (`../../../framework/cocoindex/src/second_brain_cocoindex/control_plane.py`) · Discovery (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`) · Markdown parser (`../../../framework/cocoindex/src/second_brain_cocoindex/markdown.py`)

**Rationale.** Human navigation benefits from lightweight links and local views. Agent retrieval needs repeatable scope, indexable content, and source locators it can verify. Both can use Markdown while maintaining separate indexes and definitions of a relationship.

## 4. Understand what each control governs

| Control | What it governs |
| --- | --- |
| Vault root, excluded files, and graph filters | What a reviewer can browse or find through particular Obsidian views. Hiding a note in Search or Graph does not revoke filesystem access. [Search exclusions](https://obsidian.md/help/plugins/search) · [Graph filters](https://obsidian.md/help/plugins/graph) |
| Note edits, properties, links, and renames | Changes to saved content or paths. Obsidian can update internal vault links on rename, depending on its setting. Downstream identifiers and citations use separate rules. [Obsidian internal links](https://obsidian.md/help/links) |
| AMC inclusion settings | Which folders and Markdown paths the discovery job can process. Vault membership, a tag, a link, or a graph color does not grant inclusion. CocoIndex discovery (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`) |
| AMC retrieval scope and source validation | Which collections the calling agent can query and whether candidate text can be read from a configured source root. Vault visibility does not authorize disclosure to an agent. Evidence guard (`../../../Ops/openclaw/plugins/source-reading-guard/plugin.js`) · Chunk reader (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/chunk_reader.py`) |

Preserve captured originals and make authorized editorial changes in the canonical note. A move or rename changes the relative path used in CocoIndex document identity. A content edit can leave an indexed byte range or hash out of date. The retriever verifies ranked chunks against source bytes and rejects a hash mismatch. After a material edit, verify downstream discovery and indexing before relying on old citations. Changing a vault filter cannot repair a stale index or restrict AMC access. Document identity (`../../../framework/cocoindex/src/second_brain_cocoindex/identifiers.py`) · Chunk verification (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/chunk_reader.py`)

## Handoff to discovery

The handoff is a saved, eligible Markdown file. Automated discovery determines whether the file is picked up. The reviewed code reads the filesystem and its own registry. No direct dependency on Obsidian's cache or graph settings was found in the reviewed indexing and retrieval implementations. The generation and refresh schedule of MemoryTree, its exact relationship to the current searchable corpus, and any installation-wide Obsidian Sync policy remain unverified. No vault settings or source notes were changed for this review.
