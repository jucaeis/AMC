# AMC logical architecture

[AMC overview](README.md) · [Technology architecture](02-technology-architecture.md)

This view shows responsibilities and information flow independent of the tools used to implement them.

```mermaid
flowchart TD
    IN["Authorized material"]
    Q["Agent question"]
    OUT["Answer with citations and explicit gaps"]

    subgraph AMC["Agentic Memory Cortex"]
        direction TB
        subgraph WRITE["Ingestion and indexing"]
            CAP["Capture and preserve provenance"]
            ORIGINAL[("Original source")]
            DOC[("Canonical document")]
            INDEX["Build searchable representations from eligible documents"]
            PROFILE["Optional domain rules and reviewed assertions"]
            RECORDS["Reconcile domain records and relationships with source evidence"]
            DERIVED[("Derived chunks, entities, business records, relationships and indexes")]
            CAP --> ORIGINAL
            CAP --> DOC
            DOC -.->|source lineage| ORIGINAL
            DOC --> INDEX --> DERIVED
            INDEX -->|indexed chunk locators| RECORDS
            DOC -->|canonical text| RECORDS
            PROFILE --> RECORDS
            RECORDS -->|records and links with passage provenance| DERIVED
        end
        subgraph READ["Read-only retrieval"]
            SCOPE["Apply the agent's authorized retrieval scope"]
            SEARCH["Rank passages and resolve record identities"]
            DOMAIN["Optional typed graph traversal and decision checks"]
            VERIFY["Read canonical text and verify evidence"]
            EVIDENCE["Evidence, coverage and source locators"]
            SCOPE --> SEARCH --> VERIFY --> EVIDENCE
            SCOPE --> DOMAIN --> VERIFY
        end
        DERIVED -->|candidate references| SEARCH
        DERIVED -->|typed records and relationships| DOMAIN
        DOC -->|canonical text| VERIFY
    end
    IN --> CAP
    Q --> SCOPE
    EVIDENCE -->|agent checks claim support and requested coverage| OUT
    EVIDENCE -.->|where staged retrieval is enabled, expand unresolved parts| SCOPE
```

- **Write boundary.** Capture and index updates have different completion points. A saved source may take time to appear in search.
- **Domain rules.** Collection rules establish stable identities and source-backed relationships. Some collections expose typed operations that traverse these relationships and assess evidence for a decision. The canonical passage supports the claim.
- **Read boundary.** Scope controls access to candidates. Ranking identifies passages worth reading. Source verification checks provenance and integrity. The agent judges whether the text answers each requested part.
- **Provenance boundary.** The answer points to the canonical text used, preferably to a specific passage. Where source lineage is recorded, the canonical record points back to the original.
- **Agent boundary.** The agent composes the answer and handles conflicts or missing evidence. Retrieval may report insufficient evidence even when it finds related material.
