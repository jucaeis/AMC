# Agentic Memory Cortex (AMC)

Agentic Memory Cortex is the Framework Agéntico subsystem for durable, source-grounded knowledge. It takes authorized source material, builds searchable representations of documents and their relationships, and gives agents evidence they can trace back to a source when answering.

- [Logical architecture](01-logical-architecture.md) follows knowledge from capture to a grounded answer.
- [Technology architecture](02-technology-architecture.md) maps those responsibilities to the running shared services and the optional integrations.
- [Canonical Markdown gathering](03-canonical-markdown-gathering.md) describes how source material is captured and normalized.
- [Obsidian exploration and controls](04-obsidian-exploration-and-controls.md) describes the editorial and review workflow.
- [Knowledge asset discovery](05-knowledge-asset-discovery.md) explains how eligible documents enter the indexing pipeline.
- [Knowledge asset cataloging](06-knowledge-asset-cataloging.md) covers document identity and metadata.
- [Neo4j asset ingestion](07-neo4j-asset-ingestion.md) explains the shared indexing flow and optional domain graph extensions.
- [Retrieval MCP](08-retrieval-mcp.md) describes shared search, exact-record evidence, and optional typed evidence endpoints.
- [Retrieval by agents](09-agent-retrieval.md) explains how the reusable `find_sources` plugin governs access and how agents use evidence and report gaps.

These blueprints describe the working prototype and will evolve as the architecture is refined. Implementation references in code formatting identify paths in the prototype workspace.

## What counts as evidence

| Layer | Role |
| --- | --- |
| Original source | The supplied message, document, or other asset. Preserve the captured original and retain its identity, origin, sensitivity, and locator where recorded. |
| Canonical document | The durable Markdown record that indexing and retrieval can reference. It may be a curated note, extraction, or condensation derived from an original. Check the original when exact wording or omitted detail matters. |
| Search representations | Chunk locators, summaries, entities, business records, relationships, aliases, and embeddings. They help locate and rank evidence. Extraction and similarity alone cannot establish a factual claim. |
| Retrieved evidence | Text verified against a readable canonical document, accompanied by a source path and, where available, a heading, line range and chunk ID. The agent judges what each passage actually supports. |

## How agents use it

Capture and indexing have separate completion points. Canonical Markdown is captured first. CocoIndex then builds the searchable graph. A collection can use a declarative profile to link exact business records to indexed passages and to related records. A collection that needs a richer ontology can add a separately operated typed graph extension over the same verified chunks. [Domain-aware ingestion](07-neo4j-asset-ingestion.md#7-reconcile-domain-business-records)

The reusable `find_sources` plugin provides scoped evidence through OpenClaw and a portable stdio adapter. OpenClaw can also expose exact-record routing, case-linked expansion, or staged passage, parent and link reads according to the agent configuration. A collection can expose a separate read-only MCP for typed graph operations when its questions warrant a more specific interface. Agents cite canonical evidence, distinguish inference from source facts, and disclose missing or conflicting evidence. [Retrieval interfaces](08-retrieval-mcp.md#1-service-boundary-and-tool-contracts) · [Agent grounding](09-agent-retrieval.md)

## Privacy and scope

The gateway assigns an agent’s collection scope. The shared retriever validates enabled collections and contained source paths. A separately configured MCP client gets its scope from its trusted host configuration or from the dedicated endpoint. Ingestion also requires explicit Markdown inclusion patterns.

The standard message and PDF capture flow is private by default and requires explicit authorization for public output. Ingestion guard (`../../../Ops/openclaw/plugins/ingestion-workflow-guard/plugin.js`)
