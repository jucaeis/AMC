---
title: "006 · Local Qwen 27B without AMC"
description: "Musicalio experiment 006. Direct Markdown baseline."
---

[Benchmarks Tests](../) · [Questions for this run](../#original-50-document-catalogue)

## Setup

Ten fresh Qwen3.8 27B four-bit sessions used the same 50 checksum-verified Markdown records and frozen questions as the direct Sol baseline. The local MLX endpoint received thinking disabled on every model pass, and no pass returned a reasoning block. Runs executed serially. The agent could search, read, and script over the full corpus without a passage quota. Shell calls ran in disposable read-only containers mounting only the benchmark Markdown, with network access disabled. No AMC endpoint, prior answers, or evaluator material was supplied. The 18-second shell timeout and 180,000-byte command output safeguard allowed a full-corpus read. On model pass 24, the runner disabled tools to request a final answer. MU-02, MU-05 and MU-06 reached that pass.

The questions and scoring rules were unchanged. The prompt explicitly requested the existing citation chain for placement decisions. The shell harness differed from Sol’s Codex shell, and Qwen ran serially while Sol used concurrent sessions. The measured elapsed times and cache mixes describe the observed workflows.

## Scores and performance

| Probe | Qwen facts | Qwen citations | Sol facts | Qwen input | Cached | Output | Commands | Qwen time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| MU-01 | 10/10 | 10/10 | 10/10 | 100,492 | 0 | 3,841 | 27 | 497.0 s |
| MU-02 | 9/9 | 3/9 | 9/9 | 316,099 | 0 | 4,588 | 33 | 1058.6 s |
| MU-03 | 0/3 | 0/3 | 3/3 | 229,212 | 0 | 2,473 | 36 | 871.6 s |
| MU-04 | 6/7 | 6/7 | 7/7 | 135,501 | 0 | 4,211 | 21 | 566.1 s |
| MU-05 | 0/9 | 0/9 | 9/9 | 159,088 | 0 | 1,758 | 23 | 460.4 s |
| MU-06 | 4/4 | 4/4 | 4/4 | 178,782 | 0 | 4,600 | 34 | 681.8 s |
| MU-07 | 1/1 | 1/1 | 1/1 | 20,913 | 0 | 1,582 | 11 | 138.3 s |
| MU-08 | 2/2 | 2/2 | 2/2 | 4,439 | 0 | 901 | 5 | 62.8 s |
| MU-09 | 3/3 | 3/3 | 3/3 | 11,916 | 0 | 1,055 | 9 | 87.9 s |
| MU-10 | 2/2 | 2/2 | 2/2 | 2,222 | 0 | 225 | 2 | 18.2 s |

| Group | Facts | Citation support | Input | Cached | Uncached | Output | Median session |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| All probes | 37/50 | 31/50 | 1,158,664 | 0 | 1,158,664 | 25,234 | 478.7 s |
| Relationship probes | 29/42 | 23/42 | 1,119,174 | 0 | 1,119,174 | 21,471 | 624.0 s |
| Single-document controls | 8/8 | 8/8 | 39,490 | 0 | 39,490 | 3,763 | 75.4 s |

Input counts cover all completed model passes. The preceding Sol direct run scored 50/50 on facts and citations, used 790,745 total input tokens including 584,960 cached, and had a 33.4-second observed median session.

The original ten sessions scored 37/50 facts and 31/50 citation support. The initial MU-03 session returned HTTP 502 after 18 completed model passes and delivered no answer. It consumed 229,212 measured input tokens and 871.6 seconds. The fresh retry with the same settings returned the same error after 18 completed passes and 857.6 seconds. The table retains the original ten sessions. Including the retry, the experiment consumed 1,387,876 measured input tokens and 5300.4 seconds of serial session time.

| Probe | Decision rows present | Missing | Extra |
| --- | ---: | ---: | ---: |
| MU-01 | 8/8 | 0 | 0 |
| MU-02 | 3/3 | 0 | 0 |
| MU-04 | 6/6 | 0 | 0 |
| MU-05 | 0/8 | 8 | 0 |

## Findings

- Qwen got every single-document control right. It also resolved the Night Signal clearance matrix, followed the indirect UK reuse chain, and applied the dated Hero amendment. A second model with direct Markdown access can reconstruct those relationships from this corpus.
- The largest point loss came from the Germany-wide clearance matrix (MU-05). Qwen read the bookings, the locked cues and several deciding rights records. At the 24th model pass, with tool use disabled to elicit a final response, it generated a tool request as plain text. No decision was available to score. This measures a failure to finish within the benchmark budget. The trace cannot establish how accurately it would have completed the matrix with more steps.
- The initial MU-03 trace already contained the two locked cues, the signed-instrument gap and the work interpolation before the endpoint error. Its zero reflects an unanswered probe. The trace records the context the model received and cannot establish what conclusion it would have reached.
- In MU-04 the source was already in context. Qwen correctly withheld US paid use but treated the UK-only restriction as missing evidence. The executed restriction calls for a documented block. MU-02 demonstrated a different failure: the answer’s relationship chain was factually correct, but it omitted the locked-cue references needed to prove its three affected placement paths.
- For citation scoring, an unambiguous file reference with the relevant value quoted was accepted at document level, with inaccurate line numbers noted. Placement claim credit still required all decisive links in the chain. The claim counts do not penalize additional material errors separately flagged below.
- This iteration adds the local direct-Markdown comparison. A same-model AMC run on the frozen fixture would measure the effect of the graph on Qwen’s accuracy, evidence coverage and completion cost.

## Claim-level adjudication

- **MU-01** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] · Citations [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]. All eight markets were adjudicated correctly. Bookings, locked cues, delivery provenance and both sets of executed rights support the result. One general parenthetical conflates re-recording with retained or edited audio, but the case-specific evidence and reasoning keep them separate.
- **MU-02** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citations [7, 8, 9]. Identified the complete three-placement UK set, all recording chains and the two valid exclusions. The affected rows lack a cited locked cue for each edit-to-recording link, so the placement and ordered-path units lack complete citation support. Also described the RD-103 to RD-101 link as inferred even though the delivery note names RD-101 directly.
- **MU-03** · Facts [] · Citations []. Both the original session and its fresh retry stopped on HTTP 502 without delivering an answer. Each completed 18 passes and 36 shell calls. The last successful request had 32,467 prompt tokens on both attempts. The source records were already available in context.
- **MU-04** · Facts [1, 2, 4, 5, 6, 7] · Citations [1, 2, 4, 5, 6, 7]. All six decision rows were present. Qwen correctly withheld the paid US teaser and identified the master restriction but labelled it unverified. The executed instrument expressly restricts paid use to the UK, so the correct state is blocked.
- **MU-05** · Facts [] · Citations []. Delivered no clearance matrix or contingency result. At the final pass it emitted a literal request to read two more files. The trace shows it had already read all five booking orders, the relevant locked cues and several decisive rights instruments.
- **MU-06** · Facts [1, 2, 3, 4] · Citations [1, 2, 3, 4]. Correctly resolved both rights windows and which amendment governs. A later caveat incorrectly says the instrument never calls A1 signed, contradicting both its own accurate decisive analysis and the quoted source.
- **MU-07** · Facts [1] · Citations [1]. Gave the exact UTC start and identified the controlling executed row.
- **MU-08** · Facts [1, 2] · Citations [1, 2]. The named locked cue contains the precise two values quoted. The cited line numbers are off. The table values are on line 20 and the placement reference is on line 22.
- **MU-09** · Facts [1, 2, 3] · Citations [1, 2, 3]. All three values are supported by the same placement-order row.
- **MU-10** · Facts [1, 2] · Citations [1, 2]. Both ownership shares match the named work registration.

[Previous experiment](../005-sol-live-amc-resilient-trace/) · [Next experiment](../007-qwen-27b-live-amc/)
