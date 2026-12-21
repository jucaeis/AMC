# AMC technology architecture

[AMC overview](README.md) · [Logical architecture](01-logical-architecture.md)

This view maps the shared deployment and the collection-owned extensions. Dashed arrows identify optional paths.

```mermaid
flowchart LR
    subgraph GATEWAY["OpenClaw gateway in Docker Desktop"]
        AGENT["Authorized agents"]
        CAP["ingestion-workflow-guard<br/>submit_ingestion_job"]
        GUARD["source-reading-guard<br/>governed find_sources"]
        AGENT -->|capture request| CAP
        AGENT <-->|question and scoped evidence| GUARD
    end
    RAW[("Captured originals")]
    MD[("Canonical Markdown")]
    WORKER["Isolated ingestion worker"]
    CAP -->|capture| RAW
    CAP -->|validated job| WORKER
    RAW -->|approved source| WORKER
    WORKER -->|persist artifact| MD

    subgraph INGEST["Host indexing and reconciliation"]
        WRAPPER["CocoIndex update wrapper"]
        COCO["second-brain-cocoindex"]
        PROFILE["Declarative collection profile"]
        RECORD["Business-record reconciliation"]
        EXT["Collection-owned typed graph extension"]
        WRAPPER --> COCO
        WRAPPER -.->|after base index succeeds| RECORD
        PROFILE -.-> RECORD
    end

    subgraph SHARED["Shared services in Docker Desktop"]
        PG[("framework-postgres<br/>collections and settings")]
        NEO[("neo4j-graph-repository<br/>graph and indexes")]
        RET["mcp-context-retriever<br/>Streamable HTTP tools"]
    end

    MODELS["Configured extraction and embedding services"]
    PORTABLE["Portable governed find_sources<br/>stdio MCP"]
    DOMAIN["Collection-owned typed evidence tools<br/>stdio MCP"]
    CLIENT["Trusted MCP client"]

    MD -->|eligible Markdown| COCO
    COCO -->|load collection and pipeline config| PG
    COCO -->|extraction and embeddings| MODELS
    COCO -->|base graph and vectors| NEO
    RECORD -.->|validate collection and source scope| PG
    MD -.->|verify versions and hashes| RECORD
    RECORD -.->|read indexed locators and reconcile records| NEO
    MD -.->|canonical tables and reviewed prose| EXT
    EXT -.->|verify locators and reconcile typed graph| NEO

    GUARD <-->|upstream search or exact-record evidence| RET
    GUARD -.->|scoped fallback or staged reads| MD
    RET -->|collection and embedding contract| PG
    RET -->|query embeddings| MODELS
    RET -->|scoped graph and index queries| NEO
    RET -->|verify passage bytes from source roots| MD
    CLIENT -.->|optional| PORTABLE
    PORTABLE -.->|upstream find_sources| RET
    PORTABLE -.->|scoped fallback or identifier reads| MD
    CLIENT -.->|optional| DOMAIN
    DOMAIN -.->|scoped traversal and decision evidence| NEO
    DOMAIN -.->|verify source locators| MD
```

## Shared services

- **OpenClaw.** The trusted gateway sets the agent’s authorized collections and source workspace. The reusable `source-reading-guard` package exposes `find_sources` and supports ordinary search, identifier-aware evidence, and optional exact-record or staged execution. Route selection is controlled by host configuration. The portable stdio adapter uses the ordinary executor and optional identifier rules. Reusable plugin and adapter (`../60_tools/find_sources/README.md`) · Gateway implementation (`../../../Ops/openclaw/plugins/source-reading-guard/plugin.js`)
- **CocoIndex and PostgreSQL.** The batch app reads enabled collections and pipeline settings from `pipeline_projects` and `pipeline_config`. The host wrapper runs the base index update and then reconciles business records for enabled collections with a profile, under one update lock. CocoIndex entry point (`../../../framework/cocoindex/src/second_brain_cocoindex/app.py`) · Batch wrapper (`../../../framework/cocoindex/scripts/run_nightly_update.py`)
- **Neo4j.** The shared graph stores `Document`, `Entity`, and `Chunk` nodes and their relationships. The shared search contract uses `coco_vec_Document__embedding`, `coco_vec_Entity__embedding`, and `grapher_v2_chunk_embedding`. Optional records attach to the underlying collection and its verified passages. CocoIndex targets (`../../../framework/cocoindex/src/second_brain_cocoindex/targets.py`) · Retriever repository (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/repository.py`)
- **Retrieval service.** The `context-retriever` registration reaches the `mcp-context-retriever` service over Streamable HTTP. The server exposes `find_sources`, `find_record_evidence`, and `retrieve_context`. It reads collection and embedding settings from PostgreSQL, queries Neo4j, and verifies passages through configured source roots. Retriever Compose (`../../../MCP/mcp-context-retriever/compose.yaml`) · [Tool contracts](08-retrieval-mcp.md)

## Collection-owned extensions

A collection that needs a richer domain graph can operate a separate reconciliation command and a read-only typed MCP. The command works from the current base index and canonical evidence. The MCP executes typed operations on that graph and returns scoped results and proof. Its host controls which clients see its tools. A client-specific schema can use the same backend and evidence contract. [Typed graph ingestion](07-neo4j-asset-ingestion.md#collection-owned-typed-graph-extension) · [Typed retrieval](08-retrieval-mcp.md#6-collection-owned-typed-evidence-mcps)

## Operational verification

Checked on 8 December 2026, Dubai time. The OpenClaw gateway, PostgreSQL, Neo4j, and shared retriever were running. The retriever returned `ready` without diagnostics. Its running tool registration and retrieval modules matched the source files cited here. The gateway had both retrieval and ingestion guards enabled, plus staged retrieval and exact-record routing settings. The readiness response checks service dependencies. Collection freshness, canonical source alignment and tool evidence coverage are checked per ingestion or retrieval run. The automatic ingestion schedule was outside this verification. Readiness implementation (`../../../MCP/mcp-context-retriever/src/mcp_context_retriever/runtime.py`) · [Ingestion verification](07-neo4j-asset-ingestion.md#8-verify-the-update)
