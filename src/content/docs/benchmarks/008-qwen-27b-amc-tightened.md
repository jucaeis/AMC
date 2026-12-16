---
title: "008 · Local Qwen 27B with tighter AMC schemas"
description: "Musicalio experiment 008. AMC configuration used in the article."
---

[Benchmarks Tests](../) · [Questions for this run](../#original-50-document-catalogue)

## Setup

Ten independent local Qwen3.8 27B four-bit sessions used the same 50 checksum-verified Musicalio documents and the same questions as Iteration 006. Thinking was off on every model pass. The model chose among four live read-only operations exposed through the Qwen-specific entry point. The question text, system prompt, backend graph, verified evidence contract and budget match Iteration 007. Operation descriptions were updated alongside the schema changes. The protocol allowed one correction for a validation error and no additional request after a successful call. Model sessions had access to the tool response as their only evidence. All runs were serial. The interface restricts subjects and targets to valid kinds, derives the subject kind for dependency and fact requests, and explains when to select the scenario operation. Preflight confirmed all ten known-good requests reproduced the baseline decisions and proof on the same graph snapshot. Returned source excerpts were checked against canonical Markdown.

## Paired results

| Qwen evidence access | Facts | Citation support | Input | Cached input | Output | Median session |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Direct Markdown | 37/50 | 31/50 | 1,158,664 | 0 | 25,234 | 478.7 s |
| AMC · original schemas | 18/50 | 12/50 | 64,787 | 0 | 4,691 | 30.7 s |
| AMC · tightened schemas | 41/50 | 31/50 | 97,388 | 0 | 9,145 | 82.0 s |

Input counts include all completed model passes. The direct run totals use the original ten sessions and leave its separate MU-03 retry out of the comparison. A validation error allows one correction. An unresolved or partial packet still counts as a successful lookup under both AMC runs.

| Group | Direct facts | Original AMC facts | Tightened AMC facts | Direct citations | Original AMC citations | Tightened AMC citations |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Relationship probes | 29/42 | 10/42 | 33/42 | 23/42 | 4/42 | 23/42 |
| Single-document controls | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |

## Evidence audit and probe scores

| Probe | Tool | Calls | Packet facts | Packet proof | Qwen facts | Qwen citations | Input | Session |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| MU-01 | check_placements | 1 | 10/10 | 10/10 | 10/10 | 10/10 | 11,639 | 101.1 s |
| MU-02 | trace_dependency | 1 | 9/9 | 9/9 | 9/9 | 5/9 | 12,873 | 188.1 s |
| MU-03 | trace_dependency | 1 | 3/3 | 3/3 | 3/3 | 3/3 | 7,502 | 90.3 s |
| MU-04 | check_placements | 1 | 7/7 | 7/7 | 7/7 | 1/7 | 8,995 | 113.0 s |
| MU-05 | check_placements | 1 | 8/9 | 8/9 | 0/9 | 0/9 | 19,306 | 56.6 s |
| MU-06 | check_placements | 1 | 4/4 | 4/4 | 4/4 | 4/4 | 5,622 | 92.6 s |
| MU-07 | lookup_fact | 1 | 1/1 | 1/1 | 1/1 | 1/1 | 3,853 | 25.9 s |
| MU-08 | check_placements | 2 | 2/2 | 2/2 | 2/2 | 2/2 | 9,512 | 61.6 s |
| MU-09 | check_placements | 1 | 3/3 | 3/3 | 3/3 | 3/3 | 14,523 | 73.7 s |
| MU-10 | lookup_fact | 1 | 2/2 | 2/2 | 2/2 | 2/2 | 3,563 | 21.6 s |

The live packets supplied 49/50 rubric facts and 49/50 source-proof units. The original schemas supplied 27/50 of each. These counts reflect the evidence available before the answer pass.

| Probe | Decision rows present | Missing | Extra |
| --- | ---: | ---: | ---: |
| MU-01 | 8/8 | 0 | 0 |
| MU-02 | 3/3 | 0 | 0 |
| MU-04 | 6/6 | 0 | 0 |
| MU-05 | 0/8 | 8 | 0 |

## Findings

- The revised interface restored Night Signal, the archive trace and the shared publishing trace. Qwen scored all 22 facts across these three questions. The returned packets matched the previously audited Sol packets, including the archive exclusions. The graph and evidence contract stayed fixed while the model-facing arguments and operation descriptions changed together.
- The launch-wide German sweep remained the biggest loss. Qwen again chose the placement check and received eight correct booked decisions with their evidence. The contingency was outside the operation it selected. It responded with a literal request for an undefined tool and left the question unanswered.
- Qwen also used the placement check for the Static Garden date counterfactual. The signed instrument excerpts gave it enough evidence to infer the November result and to identify both the signed A1 and unsigned A2. This probe recovered a factual point even though the selected operation did not evaluate the counterfactual itself.
- Citation coverage still lagged. The archive trace and Static Garden placement matrix omitted several source links already present in their packets. The evidence audit distinguishes those omissions from missing retrieval.
- The direct Markdown arm and the two AMC runs have different completion and routing behavior. The higher input and session time relative to the original AMC run accompanied three recovered relationship answers and some broader-than-needed placement packets. This run uses a single corpus and one session per probe. The added schema restrictions and revised operation descriptions were tested together.

## Claim adjudication

- **MU-01** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] · Citations [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]. The campaign request returned all eight decisions. The answer cited the booking, both locked cues and production notes, and the executed grants, including the source-master expiry and the status of its proposed extension.
- **MU-02** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citations [3, 6, 7, 8, 9]. Qwen requested both exclusions. The complete evidence packet matched the verified reference and the answer recovered all nine facts. It cited the archive spot booking and locked cue, both exclusions, and the governing expiry and unexecuted extension. The first two impacted edits lack cited booking and locked-cue links; correct production-level recording links alone do not substantiate their full placement paths.
- **MU-03** · Facts [1, 2, 3] · Citations [1, 2, 3]. Qwen chose the shared publishing trace and identified both affected bookings, the Halcyon Ink DE gap, and the newly recorded interpolation. The cited delivery and work records identify WK-209 even though the answer gives it by description.
- **MU-04** · Facts [1, 2, 3, 4, 5, 6, 7] · Citations [7]. Qwen gave all six booked outcomes and the US master restriction. It cited the controlling rights but omitted the booking and locked-cue source references. Its comments about DE and JP describe rights outside the booked teaser rows.
- **MU-05** · Facts [] · Citations []. Qwen again selected the booked-only operation for the compound question. The packet established all eight booked rows and their evidence, but the contingency remained unevaluated. The final text requested an undefined contingency tool and stated none of the booked decisions.
- **MU-06** · Facts [1, 2, 3, 4] · Citations [1, 2, 3, 4]. Qwen chose the booked-only tool, but its returned grants and instrument note supported every requested outcome. The answer applied the signed A1 and unsigned A2 correctly. An extra caveat questions direct confirmation of A1’s signature despite the instrument note expressly calling it signed.
- **MU-07** · Facts [1] · Citations [1]. The answer gave the exact UTC start and cited the executed German grant.
- **MU-08** · Facts [1, 2] · Citations [1, 2]. The subjectless placement request failed validation. The allowed correction supplied an edit and returned a broader packet containing the exact cue row. Qwen correctly cited both fields from that row.
- **MU-09** · Facts [1, 2, 3] · Citations [1, 2, 3]. A placement check resolved the Paper City campaign and returned both cuts. Qwen correctly selected the Wide 20 booking and cited all three fields, while also adding rights analysis outside the question.
- **MU-10** · Facts [1, 2] · Citations [1, 2]. Both shares and controllers were correct and cited to the canonical work registration.

[Previous experiment](../007-qwen-27b-live-amc/) · [Next experiment](../009-sol-unrestricted-near-match/)
