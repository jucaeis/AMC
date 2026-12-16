---
title: "004 · Sol with operation-specific AMC tools"
description: "Musicalio experiment 004. Four dedicated operations."
---

[Benchmarks Tests](../) · [Questions for this run](../#original-50-document-catalogue)

## Setup

Ten fresh GPT-6.2 Sol Medium sessions received the same ten questions on the same 50-document corpus and graph snapshot. Each independently chose among four read-only Musicalio tools. The session could correct one validation failure. No extra lookup was allowed after a successful call. Model sessions had no filesystem, external sources or answer key. Up to four ran concurrently.

This iteration split tool arguments by operation and attached explicit listening-reference evidence to clearance paths. A source note can support the distinction without adding the referenced recording to the rights obligations. Before the sessions, the live protocol checks verified the four schemas, all ten typed requests, accepted correction after a validation rejection and the exact studio reference line. The changes belong to Musicalio.

## Packet audit before answer review

| Probe | Tool attempts | First facts | Final packet facts | Source proof | Packet audit |
| --- | ---: | ---: | ---: | ---: | --- |
| MU-01 | 1 | 10/10 | 10/10 | 10/10 | The first call returned all expected facts and source citations. |
| MU-02 | 1 | 0/9 | 0/9 | 0/9 | Two exclusions used campaign names typed as edits. The first ambiguous exclusion returned an unresolved packet with zero rows. |
| MU-03 | 1 | 3/3 | 3/3 | 3/3 | The first call returned all expected facts and source citations. |
| MU-04 | 1 | 7/7 | 7/7 | 7/7 | The first call returned all expected facts and source citations. |
| MU-05 | 1 | 9/9 | 9/9 | 9/9 | The first call returned all expected facts and source citations. |
| MU-06 | 1 | 4/4 | 4/4 | 4/4 | The first call returned all expected facts and source citations. |
| MU-07 | 1 | 1/1 | 1/1 | 1/1 | The first call returned all expected facts and source citations. |
| MU-08 | 1 | 2/2 | 2/2 | 2/2 | The first call returned all expected facts and source citations. |
| MU-09 | 1 | 3/3 | 3/3 | 3/3 | The first call returned all expected facts and source citations. |
| MU-10 | 1 | 2/2 | 2/2 | 2/2 | The first call returned all expected facts and source citations. |

First packets completely covered 9 of the ten questions and supported 41/50 factual criteria. After any allowed correction, packets supported 41/50 facts and 41/50 source-proof criteria. 0 sessions attempted more than one lookup.

## Answer scores

| Probe | Facts | Citations | Input | Cached | Output | Session |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| MU-01 | 10/10 | 10/10 | 53,506 | 34,432 | 626 | 21.2 s |
| MU-02 | 0/9 | 0/9 | 63,289 | 34,432 | 372 | 17.1 s |
| MU-03 | 3/3 | 1/3 | 53,999 | 25,088 | 463 | 17.5 s |
| MU-04 | 7/7 | 7/7 | 56,288 | 44,672 | 534 | 18.7 s |
| MU-05 | 9/9 | 2/9 | 60,096 | 30,464 | 1,213 | 32.1 s |
| MU-06 | 4/4 | 4/4 | 51,905 | 30,464 | 580 | 19.4 s |
| MU-07 | 1/1 | 1/1 | 48,103 | 44,672 | 201 | 11.7 s |
| MU-08 | 2/2 | 2/2 | 47,435 | 44,672 | 184 | 11.8 s |
| MU-09 | 3/3 | 3/3 | 47,625 | 34,432 | 198 | 12.0 s |
| MU-10 | 2/2 | 2/2 | 47,641 | 43,904 | 194 | 11.3 s |

| Measure | Direct Markdown | Previous AMC | Current AMC |
| --- | ---: | ---: | ---: |
| Facts | 50/50 | 40/50 | 41/50 |
| Citation support | 50/50 | 39/50 | 32/50 |
| Total input tokens | 790,745 | 458,976 | 529,887 |
| Cached input | 584,960 | 291,200 | 367,232 |
| Uncached input | 205,785 | 167,776 | 162,655 |
| Output tokens | 11,914 | 5,243 | 4,565 |
| Median session | 33.4 s | 16.5 s | 17.3 s |

Total input includes cached and repeated input. The previous AMC total includes four requests that failed early.

## Findings

All ten calls reached their operation-specific endpoint on the first attempt, including the four cases that validation rejected in Iteration 003. The archive trace resolved its main subject but lost the response when an exclusion used a campaign name typed as an edit. This was an unresolved result rather than a validation failure, so the benchmark took no retry. The other nine packets supported 41 factual criteria. The Night Signal packet carried the newly included production note and Sol cited it.

Citation scoring kept the original chain requirement. The Germany sweep returned all eight decisions with supporting evidence, and Sol reported the right statuses. Seven of its eight placement rows omitted the locked-cue link in the final citations. The shared-publishing answer also omitted the Counterlight delivery line needed to connect the named recording with WK-209. These are answer-grounding omissions visible only after checking the packets first.

All ten raw logs contained completed model turns and exactly one MCP call. The harness temporarily reused its exit-status variable when recording the tool result, so the individual subprocess exit codes are recorded as unavailable. The original attempts, responses, timing, and token counts were extracted from the completed event streams.

## Claim-level adjudication

- **MU-01** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] · Citation support [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]. All requested facts and evidence were cited.
- **MU-02** · Facts [] · Citation support []. The unresolved exclusion response supplied no evidence. Sol withheld the result.
- **MU-03** · Facts [1, 2, 3] · Citation support [1]. Both edits and the shared gap were correct. The reply omitted the Counterlight delivery line binding RD-109 to WK-209, leaving the cross-edit proof incomplete for criteria 2 and 3.
- **MU-04** · Facts [1, 2, 3, 4, 5, 6, 7] · Citation support [1, 2, 3, 4, 5, 6, 7]. All requested facts and evidence were cited.
- **MU-05** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citation support [6, 9]. All eight decisions and the contingency were correct. Seven decision rows omitted the canonical locked cue proving edit-to-recording identity. The Countdown row and the contingency cited the complete chain.
- **MU-06** · Facts [1, 2, 3, 4] · Citation support [1, 2, 3, 4]. All requested facts and evidence were cited.
- **MU-07** · Facts [1] · Citation support [1]. All requested facts and evidence were cited.
- **MU-08** · Facts [1, 2] · Citation support [1, 2]. All requested facts and evidence were cited.
- **MU-09** · Facts [1, 2, 3] · Citation support [1, 2, 3]. All requested facts and evidence were cited.
- **MU-10** · Facts [1, 2] · Citation support [1, 2]. All requested facts and evidence were cited.

[Previous experiment](../003-sol-live-amc-revised-interface/) · [Next experiment](../005-sol-live-amc-resilient-trace/)
