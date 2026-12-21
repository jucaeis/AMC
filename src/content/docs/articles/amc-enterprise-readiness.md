---
title: What would it take to bring AMC to the enterprise?
description: Seven areas Agentic Memory Cortex must address before enterprise teams can depend on it for their work.
draft: false
---

When I started working on AMC, I wanted to see how far I could take the idea of a shared memory for my own agents. The [Introduction to AMC](../introducing-agentic-memory-cortex/) explains the architecture, and the [Musicalio experiments](../the-musicalio-affair/) have given me the opportunity to try some of those ideas out.

So, what if we took the same concept into a large enterprise?

Let's go back to the example of the supplier who is supposed to ship tomorrow. The information we need is probably spread across the ERP, the quality management system, the contracts repository and a few other sources. If AMC can connect those pieces of information, our agent has a much better chance of understanding the situation. Now imagine that we have thousands of users and agents asking questions about that information every day.

This is where things get particularly interesting from an architectural perspective. I've identified seven areas that I think deserve quite a bit of attention.

## Security

I tend to picture enterprise security as an onion. At the core sits the knowledge itself. Every time we want to obtain a piece of that knowledge, we need to cross all the layers surrounding it. There is the identity of the person asking, the permissions of the agent acting on their behalf and the access policies of the systems where the information originates. Each layer needs to authorize the request before we can get to the core.

I see the domain-based security of AMC's graph as **an additional layer of that onion**. A user may have access to the procurement domain, while their question about a supplier leads the agent into finance or legal. As the agent traverses the graph, we need to check the permissions associated with the knowledge in each domain it crosses, including the relationships that connect them. The source-system access policies still apply throughout.

![A library robot examines nested protective shells surrounding a book, with a librarian holding a key.](../../../assets/amc/enterprise-security-onion.webp)

One of the aspects I find most interesting about a knowledge graph is that a relationship can be a piece of information in itself. Imagine that two employees have access to the same supplier record, but only one of them is entitled to see a particular contract. What happens if the graph connects the supplier to a confidential acquisition project through that contract?

We already have some of the foundations in AMC. A trusted gateway can determine which collections an agent can access, and the retriever verifies where a source is located. In an enterprise, I would like to take this much further, using the actual identity of the user (or service) consuming the information and the access policies of the systems we integrate with.

There are quite a few things to consider here.

- Access to documents, individual pieces of information and the relationships between them.
- The permissions associated with an agent acting on behalf of a user.
- The information that we can infer by combining sources with different access restrictions.
- What happens to indexes, summaries and cached answers when somebody's access changes.

We also need to protect the ingestion process itself. The instructions that govern it must come from trusted infrastructure. A document might contain instructions intended to manipulate an agent, and those instructions have to be treated as part of the source content.

**Why should we care about this?**

The whole point of AMC is to make connections across domains. This extra layer gives us greater control over how that knowledge is connected and consumed. A perfectly legitimate question could otherwise reveal something that the user would never have been able to find in any of their individual systems.

## Governance

Let's say that we are connecting two systems that use different identifiers for the same supplier. Who decides whether they represent the same company? And who tells us which record holds the authoritative information?

I think the ownership of knowledge is going to be a very important part of the architecture. We need to know where a piece of information comes from, what business domain it belongs to, who is responsible for it and what we are allowed to use it for.

![Three archivists reconcile catalogue cards from different collections into a shared authoritative record.](../../../assets/amc/enterprise-governance.webp)

Each domain should be able to manage its own ontology, including the meaning of its entities and the relationships between them. The interesting work happens at the points where those domains meet. An organization needs a way to agree on common identifiers and definitions, resolve discrepancies and manage changes to those definitions over time.

There is a lifecycle to think about as well. When an agreement gets superseded, a supplier identity is corrected or a source record is removed, the corresponding knowledge and its relationships need to be updated. We should be able to trace those changes back to the source and find out which version an agent used when it answered a particular question.

**Why should we care about this?**

Once several agents start relying on the same knowledge, a mistake in the way we represent a business concept can have an impact in several processes. Good governance makes it possible to correct that mistake where it originates and gives each team responsibility for the knowledge it understands best.

## Observability

As an engineer, I want to be able to open the hood and understand what happened when something goes wrong.

Imagine that an agent tells us the supplier is cleared to ship, when we know the batch is actually on hold. Was the quality report ever ingested? Did we associate it with the right batch? Did retrieval find it? Did the agent receive the evidence and misunderstand it? Those are four rather different problems.

![An archivist and a library robot trace the path between source records and a final response, inspecting an intermediate step with a magnifying glass.](../../../assets/amc/enterprise-observability.webp)

I would like AMC to give us an end-to-end view of what happened to the information. The ingestion history, the version of the source and its graph representation, the identity and permissions of the consumer, the retrieval operations and the evidence the agent actually received should all be traceable. Ideally, I could follow a single request through the different services involved.

Then there are the operational metrics. How up to date is the knowledge? How many ingestion jobs are failing? How long are the queries taking, and how much context are we giving the agents to process?

Of course, the information captured in those traces needs its own access controls. Someone investigating a slow request may only need timings and request identifiers. A person investigating a particular business decision may need to see the source evidence.

**Why should we care about this?**

If I cannot identify the reason why an answer was wrong, it is very difficult to improve the system. At enterprise scale, we also need to know whether the same issue could have affected other agents or business decisions.

## Trust & Compliance

In Musicalio, one of the things we were looking at was whether an agent could connect the right piece of recorded audio to the right agreement. An unsigned amendment might contain almost exactly the information we are looking for. The fact that we have found it and can cite it is only the beginning of the discussion.

I want to be able to follow a material claim through the graph, down to the supporting passage and, ultimately, back to the original authoritative source. I also want to know which version of that source was in effect at the time of the decision.

There are different levels of certainty in a knowledge graph. A relationship extracted from an explicit business record has a different evidence basis from one inferred by a model. How do we represent that distinction? How do we deal with contradictory records? How will the agent recognize that it has found some of the necessary evidence but still has a gap?

We also need to think about how AMC fits into the compliance obligations of a particular organization. This means defining retention and permitted use of the information, audit requirements, and who is entitled to approve decisions with serious consequences. Those rules need to be developed with the people who own the relevant business processes and controls.

**Why should we care about this?**

If somebody is going to act on an agent's answer, they need to be able to understand and defend the decision. The provenance of the information, the authority of its sources and the completeness of the evidence all contribute to that trust.

## Performance

One of the main reasons I started looking at AMC was to reduce the amount of work an agent needs to do to find the right information. It is a fascinating problem when you start thinking about the amount of knowledge accumulated by an enterprise over the years.

We have a cost associated with understanding and connecting the information during ingestion. There is another cost each time a consumer asks a question. If we can reuse the work we did during ingestion, there is a lot of potential to reduce the context the agents need to process and the time it takes them to reach an answer.

Of course, we have to measure it. I am interested in how quickly a change to a source becomes available to retrieval, how long it takes AMC to find sufficient evidence, and how long the agent takes to produce a useful answer. We also need to consider concurrency, the number of tokens consumed and the cost of operating the whole infrastructure.

A question about the name of a supplier is quite different from a question about every supplier affected by an incident somewhere in the supply chain. The architecture needs to handle different workloads, control the amount of graph traversal and return the relevant evidence without asking the agent to process the same information over and over again.

**Why should we care about this?**

The benefits of AMC need to hold as more domains, sources and consumers are added. If the architecture can give us the same level of accuracy and completeness with less context, we may also be able to use smaller models for a wider range of business tasks.

## Robustness

Things go wrong. A source platform becomes unavailable, a connector stops working, a new version of an embedding model is deployed, or an ingestion process fails halfway through. An enterprise knowledge system has to live with all of that.

I am particularly interested in how we deal with partial information. Suppose the agent has found five of the six facts it needs to answer. It should be able to explain what we know, what is missing and how that affects the answer. There is an important difference between a search returning no results and knowing that the source could not be reached.

From an operational point of view, we need ingestion that can be resumed or retried without creating duplicate records and relationships. We need consistent handling of source and index versions, and the ability to recover from a failed deployment. We should be able to restore the configuration and rebuild the graph from its governed sources when necessary.

**Why should we care about this?**

The information that agents can see is going to change continually. If we handle those changes and failures well, they can continue to be useful while making the limits of their knowledge clear to the people relying on them.

## Adoption

We can build a beautiful graph and a very sophisticated retrieval mechanism. The next challenge is getting an organization to use it.

![Library robots help different teams access knowledge from the same archive.](../../../assets/amc/enterprise-adoption.webp)

I would probably start with a handful of real business processes where people regularly spend time pulling together information from different domains. We need to see how the same knowledge can be made available through the agentic platforms and applications they already use, with references to the source records that they have permission to access.

Onboarding a new domain should also become a repeatable process. How much effort will it take to connect its sources, configure its access policies, understand its concepts and validate the relationships with existing domains? We need the expertise of the people who run the business process to get that right. Their feedback on the answers can help us improve both the knowledge and the way we evaluate it.

**Why should we care about this?**

Part of the value of a shared memory is the number of consumers that can make use of the same knowledge. If every new domain or agent requires an entirely separate solution, it becomes very difficult to realize that value across an enterprise.

## What would I work on first?

My inclination would be to start with the access model and the way we govern the knowledge, and make the entire retrieval path observable from the outset. Those decisions influence quite a few of the other areas.

I'd also like to bring actual business cases into the experimentation as early as possible. They would give us a much clearer idea of the performance we need, the failures we have to design for and the effort required to bring new domains into the memory.

There is plenty to explore here. I'm looking forward to seeing how far we can take it.
