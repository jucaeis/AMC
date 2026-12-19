---
title: What would it take to bring AMC to the enterprise?
description: Seven areas Agentic Memory Cortex must address before enterprise teams can depend on it for their work.
draft: false
---

**Working draft for review.**

In [Introduction to AMC](../introducing-agentic-memory-cortex/), I described how an agent could use a network of evidence to find answers that would otherwise require someone to connect records across several systems. The [Musicalio experiments](../the-musicalio-affair/) put parts of that idea to the test.

Now imagine that the same service is used by thousands of people across an organization. An agent is asked whether a supplier can ship tomorrow. The purchase order is in the ERP, the batch is on hold in the quality system, the contract is in a document repository, and the person who can release the hold is on another team. The answer needs evidence from all four domains. The organization also needs to know who is asking, who can see that evidence, whether it is current, and who will act on the answer.

**How do we make the memory an enterprise can depend on?** There are seven areas I would work on before asking an organization to rely on AMC for an operational decision.

## Security

An agent's ability to connect information also creates new ways to disclose it. A graph relationship can reveal a confidential association. An entity name, an embedding, a search summary or a cached answer may reveal details from a restricted record. Protecting the original document is only part of the job.

AMC already has a way to fix collection access at the trusted gateway and verify that a referenced source sits within an allowed filesystem boundary. An enterprise implementation needs a consistent authorization model across the platforms it connects to. I would carry the authenticated identity of the requesting user or service through the retrieval chain and apply policies to documents, passages, entities, relationships and derived outputs. Where sources have different permissions, the policy must govern the information inferred from combining them. Permission changes must also take effect in caches, indexes, and subsequent conversations.

Ingestion introduces its own risks. An agent should treat a document's contents as evidence, with identity, permissions and ingestion configuration supplied by trusted infrastructure. A malicious document must never grant itself access or change how the agent operates.

**The test I would want to see.** Ask the same multi-domain question with different authorized identities. Then revoke one entitlement and repeat it through the normal tool, a direct API request and a cached conversation. Inspect the retrieved evidence, the graph paths and the answer for disclosures outside the scope.

## Governance

Who is responsible for what the graph knows? Imagine that two systems disagree about the supplier's legal name, or the same batch number identifies different products in two factories. Resolving those identities affects every question that traverses them.

AMC needs to give enterprises a way to establish data stewardship across domains. A maintained catalogue should record the owner, classification, system of record, permitted uses, effective dates, and ingestion status of each knowledge asset. Identity-resolution policies and ontologies need versioning, reviewed changes and clear responsibility for resolving exceptions. Domains should be able to define their own concepts while sharing governed identifiers and relationships where the business meaning really is the same.

Governance also needs to cover the entire data lifecycle. If a record is amended, superseded, removed or subject to a retention policy, the derived graph should reflect that change. Corrections must reach every relevant representation, with lineage available for authorized review of the history.

**The test I would want to see.** Change an approved supplier identity, supersede an agreement and remove a record in the source system. Verify that the appropriate knowledge assets and dependent relationships are updated, identify any unresolved records, and establish which version the agent used at a given time.

## Observability

If an agent gives a surprising answer, how would an operator work out what happened? The answer could come from an ingestion problem, an ambiguous identity, a search that missed a passage, a traversal that stopped early, or the agent's interpretation of the results.

I would want an end-to-end trace that starts with source capture and ends with the user's answer. It should show the relevant source and graph versions, authorization scope, retrieval operations, returned evidence, coverage information and the final citations. Operational metrics should include index freshness, ingestion failures, search latency, the volume of context returned and model usage. When several agents use AMC concurrently, the operator should be able to correlate the request across those services.

The traces themselves may contain sensitive information. Logging should minimize source content, preserve the identifiers needed for diagnosis and make deeper inspection subject to authorization. An operator investigating a slow query may only need timings and counts. A reviewer investigating a business decision may need its evidence.

**The test I would want to see.** Introduce a known ingestion failure and a retrieval error, then ask a question affected by each. Can the operator identify where the failure occurred, which answers it may have affected, and whether recovery has restored the relevant evidence?

## Trust & Compliance

An agent arrives at a decision and includes a citation. Would you approve the release on that basis? A reviewer needs to establish what the cited passage proves, who issued the record, which version governed the decision, and whether the agent found all the material conditions.

AMC's canonical source locators and verified passages provide a starting point. For enterprise trust, I would require provenance all the way back to an authoritative source, a way to distinguish observed facts from model-derived interpretations, and an explicit treatment of conflicting or incomplete evidence. A graph relationship that was inferred from a similar name should carry different evidence from one established by an executed agreement.

The service should make material claims and their supporting passages available for review. A decision involving a regulated or high-impact process may also require an authorized reviewer to approve it before action. Retention and audit requirements, purpose restrictions and approval responsibilities must be defined with the relevant business, legal and compliance owners for each use case. The applicable controls need evidence that they operate in practice.

**The test I would want to see.** Give the agent a valid agreement, an unsigned amendment, an older version, and an unresolved dependency. A reviewer should be able to reproduce the supported decision from the cited evidence, understand what remains uncertain, and reconstruct the record used to authorize any subsequent action.

## Performance

The attraction of reusable semantic memory is that an agent can reach the business evidence with less work as the corpus grows. An enterprise workload brings a second challenge: thousands of ingestion updates and queries may be competing for the same resources at the same time.

I would measure the whole journey, from the point where a source changes to the point where it is searchable, and from the initial question to the arrival of sufficient evidence and final answer. The cost of indexing, graph expansion, permission checks, evidence verification and model context all matters. A lookup for a single field and a request to find every affected supplier across regions have very different workloads.

The architecture needs bounded graph queries, selective evidence retrieval and deduplication. It also needs a way to prioritize index updates and distribute workloads while controlling the cost of queries. Each answer should contain enough evidence to support the decision and its scope. Our performance targets need to be established alongside the required factual accuracy and completeness.

**The test I would want to see.** Replay a representative suite of lookups and multi-domain dependency queries as the corpus, active users and ingestion load increase. Track response-time percentiles, freshness, throughput, token consumption and cost per supported decision.

## Robustness

Enterprise information systems evolve continuously. A source connector may be temporarily unavailable, a document can be moved, an embedding model can change, and an ingestion run may fail after processing only part of a collection. What should an agent do when it has five of the six facts needed to answer?

I would design AMC to detect and communicate the limits of its evidence. An empty result, an incomplete search and a source that is unavailable need distinct outcomes. Where verified evidence is available, the agent can use it and identify the specific gap. A decision that depends on unavailable evidence must remain conditional. Retrying a transient error should preserve consistent state and avoid duplicating records or relationships.

Operational resilience also means managing index and model versions, restoring knowledge and configuration from backups, and reconciling source changes after an outage. Enterprises should be able to upgrade ingestion or retrieval components incrementally and recover from a failed release. The ability to rebuild a derived graph from governed sources is especially important.

**The test I would want to see.** Interrupt a live ingestion run, change a source while it is being indexed, and make one downstream service unavailable. Exercise the same business questions during the disturbance and after recovery. Check that the system communicates coverage correctly, preserves access controls and reconciles to the intended source versions.

## Adoption

Finally, how does this become part of someone's working day? A quality reviewer probably has little interest in the internal structure of a knowledge graph. They care about whether they can find the release decision and inspect the document that supports it.

I would start with a few real workflows where locating cross-domain evidence is a recurring cost, and where the outcome can be assessed. AMC should integrate with the enterprise agent interfaces and tools that people use already. The evidence should be available consistently through those interfaces, with source links that authorized users can open directly. Adding a domain needs a manageable path from connecting source systems and setting permissions to validating identities, relationships and test questions.

The people who own the business process need to participate in that work. They can identify the meaningful exceptions, judge whether the evidence is sufficient, and report omissions or incorrect associations. That feedback should inform governed improvements to the graph and the evaluation suite.

**The test I would want to see.** Pilot AMC with a team that regularly assembles evidence for a decision. Measure how often it helps them complete their work, how often they have to seek additional evidence, and whether another team can onboard a new domain without requiring a bespoke implementation for every question.

## What would I work on first?

These capabilities depend on one another. I would start with the policies that govern access and source authority, then make the evidence paths observable and testable. That foundation allows performance and robustness to be evaluated under the conditions of the actual business workflow. Adoption pilots can help determine which domains and decisions are worth supporting next.

The enterprise question is whether AMC can consistently deliver the right evidence, to the right consumer, at the right time, and with a trail that someone can independently review. That's the direction I want to explore as the project evolves.
