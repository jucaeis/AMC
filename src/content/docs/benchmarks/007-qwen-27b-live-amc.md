---
title: "007 · Local Qwen 27B with the original AMC interface"
description: "Musicalio experiment 007. Initial AMC comparison."
---

[Benchmarks Tests](../) · [Questions for this run](../#original-50-document-catalogue)

## Setup

Ten independent local Qwen3.8 27B four-bit sessions used the same 50 checksum-verified Musicalio documents and the same questions as Iteration 006. Thinking was off on every model pass. The model chose among Musicalio’s four live read-only AMC tools. The protocol allowed one correction for a validation error and no additional request after a successful call. Model sessions had access to the tool response as their only evidence. All runs were serial. Each returned source excerpt was checked against the canonical Markdown, and every identified graph snapshot was checked against Iteration 005.

## Paired results

| Qwen evidence access | Facts | Citation support | Input | Cached input | Output | Median session |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Direct Markdown | 37/50 | 31/50 | 1,158,664 | 0 | 25,234 | 478.7 s |
| Live AMC | 18/50 | 12/50 | 64,787 | 0 | 4,691 | 30.7 s |

Input counts include all completed model passes. The direct run totals use the original ten sessions and leave its separate MU-03 retry out of the comparison. The comparison includes the cost of planning, tool use and answering under each workflow.

| Group | Direct facts | AMC facts | Direct citation support | AMC citation support |
| --- | ---: | ---: | ---: | ---: |
| Relationship probes | 29/42 | 10/42 | 23/42 | 4/42 |
| Single-document controls | 8/8 | 8/8 | 8/8 | 8/8 |

## Evidence audit and probe scores

| Probe | Tool | Calls | Packet facts | Packet proof | Qwen facts | Qwen citations | Input | Session |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| MU-01 | check_placements | 1 | 0/10 | 0/10 | 0/10 | 0/10 | 3,439 | 19.6 s |
| MU-02 | trace_dependency | 1 | 0/9 | 0/9 | 0/9 | 0/9 | 3,573 | 22.7 s |
| MU-03 | check_placements | 1 | 0/3 | 0/3 | 0/3 | 0/3 | 3,505 | 24.6 s |
| MU-04 | check_placements | 1 | 7/7 | 7/7 | 7/7 | 1/7 | 9,430 | 132.9 s |
| MU-05 | check_placements | 1 | 8/9 | 8/9 | 0/9 | 0/9 | 19,766 | 57.9 s |
| MU-06 | check_placements | 1 | 4/4 | 4/4 | 3/4 | 3/4 | 8,797 | 73.6 s |
| MU-07 | lookup_fact | 1 | 1/1 | 1/1 | 1/1 | 1/1 | 4,324 | 40.4 s |
| MU-08 | lookup_fact | 1 | 2/2 | 2/2 | 2/2 | 2/2 | 3,904 | 24.3 s |
| MU-09 | lookup_fact | 1 | 3/3 | 3/3 | 3/3 | 3/3 | 4,016 | 36.9 s |
| MU-10 | lookup_fact | 1 | 2/2 | 2/2 | 2/2 | 2/2 | 4,033 | 23.4 s |

The live packets supplied 27/50 rubric facts and 27/50 source-proof units. These counts reflect the evidence available before the answer pass.

| Probe | Decision rows present | Missing | Extra |
| --- | ---: | ---: | ---: |
| MU-01 | 0/8 | 8 | 0 |
| MU-02 | 0/3 | 3 | 0 |
| MU-04 | 6/6 | 0 | 0 |
| MU-05 | 0/8 | 8 | 0 |

## Findings

- Both arms scored 8/8 on the single-document controls. Most of the accuracy loss came from the relationship probes. Qwen classified a campaign as a work in MU-01, used an ambiguous archive description and omitted exclusions in MU-02, and checked placements instead of tracing shared publishing in MU-03. Those calls returned zero rows.
- For MU-05, the placement check supplied all eight booked outcomes and their source chains. Qwen needed the scenario tool to evaluate the countdown contingency. With the one-successful-call protocol in effect, it returned another tool request as text and gave none of the available decisions. MU-01 through MU-03 also ended with literal tool requests. The three unresolved packets were successful tool responses, so the validation retry rule did not apply.
- AMC improved the US paid-teaser decision in MU-04 by supplying the explicit restriction. Qwen still omitted the booking citations required to substantiate the complete matrix. In MU-06 it correctly inferred the earlier work/master split from the booked-placement evidence and omitted the signed amendment that explains the change. These misses occurred with sufficient evidence already in the model’s input.
- After the scored sessions, replaying the previously audited Sol requests for MU-01, MU-02, MU-03, MU-05 and MU-06 returned the same five complete packets on the live graph. The controls checked retrieval only and did not affect Qwen’s score. They establish that the graph could supply the needed evidence on this fixture when given the appropriate requests.
- The large reduction in measured input and elapsed time includes early exits on four unanswered probes. The protocol also gives the AMC arm a single successful lookup while the direct arm can continue searching within its step budget. This comparison measures the two complete workflows as run. It does not isolate a same-accuracy speedup or the effect of graph traversal alone.

## Claim adjudication

- **MU-01** · Facts [] · Citations []. Qwen chose the placement operation but declared Night Signal a work. AMC reported ambiguous source records and returned zero rows. Qwen emitted a tool request as final text.
- **MU-02** · Facts [] · Citations []. The retained-audio operation was appropriate. The recording description resolved ambiguously, and the request omitted the two named exclusion checks. AMC returned zero rows. Qwen emitted a request for an undefined tool as final text.
- **MU-03** · Facts [] · Citations []. Qwen called the general placement check with a work subject for Blue Hour. The question needed a shared publishing trace from the duet edit. The model also added a market abbreviation to the question it passed to AMC. The packet was unresolved and the final text was another tool request.
- **MU-04** · Facts [1, 2, 3, 4, 5, 6, 7] · Citations [7]. The packet matches Sol’s complete packet. The model answered all six rows correctly, including the US paid block it had misclassified with direct Markdown. The answer cited the cause but did not cite the original booking rows. It also omitted the Hero locked cue and its work grant from the citations.
- **MU-05** · Facts [] · Citations []. The selected placement tool supplied every launch-time decision with its source chain. It did not evaluate the contingency. The model’s final output requested an undefined contingency tool in plain text and gave none of the eight supported rows.
- **MU-06** · Facts [1, 2, 4] · Citations [1, 2, 4]. The booked-placement packet gave enough evidence to infer the historical counterfactual, including the signed A1 and unsigned A2. Qwen correctly gave the earlier work/master split and A2 outcome. It gave the 1 December master start but omitted signed A1 as the reason for the change and wrote “12 Dec” after identifying the correct 4 December launch.
- **MU-07** · Facts [1] · Citations [1]. The answer cited the executed German grant and gave its exact UTC start.
- **MU-08** · Facts [1, 2] · Citations [1, 2]. Both values were correct and cited to the canonical locked-cue row.
- **MU-09** · Facts [1, 2, 3] · Citations [1, 2, 3]. All three fields were correct and cited to the canonical booking row.
- **MU-10** · Facts [1, 2] · Citations [1, 2]. Both controllers and shares were correct and cited to the canonical registration.

[Previous experiment](../006-qwen-27b-unrestricted-markdown/) · [Next experiment](../008-qwen-27b-amc-tightened/)
