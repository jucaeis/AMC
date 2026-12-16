---
title: "005 · Sol with a more resilient impact trace"
description: "Musicalio experiment 005. AMC configuration used in the article."
---

[Benchmarks Tests](../) · [Questions for this run](../#original-50-document-catalogue)

## Setup

Ten fresh GPT-6.2 Sol Medium sessions received the same ten questions on the same 50-document corpus and graph snapshot. Each independently chose among four read-only Musicalio tools. The session could correct one validation failure. No extra lookup was allowed after a successful call. Model sessions had no filesystem, external sources or answer key. Up to four ran concurrently.

This iteration retains the four dedicated tools, allows campaign names to scope their booked edits during exclusion checks, and keeps the primary impact rows when an exclusion remains unresolved. The answer prompt makes the existing citation rubric explicit by requesting the booking, locked cue, applicable recording and work links, and governing permission or gap. The question text and underlying graph stay fixed. The initial dedicated-tool run is preserved in Iteration 004. Before the model run, live protocol checks covered the ten plans and verified that an unresolved exclusion retains the three archived-audio impact rows.

## Packet audit before answer review

| Probe | Tool attempts | First facts | Final packet facts | Source proof | Packet audit |
| --- | ---: | ---: | ---: | ---: | --- |
| MU-01 | 1 | 10/10 | 10/10 | 10/10 | Eight placement decisions. Canonical studio line 20 explicitly proves the listening reference. |
| MU-02 | 1 | 9/9 | 9/9 | 9/9 | RD-110 resolved by semantic search. All three affected edits and both reference-only exclusions returned with their evidence. |
| MU-03 | 1 | 3/3 | 3/3 | 3/3 | All obligations for both affected edits returned, including the Counterlight recording-to-work link. |
| MU-04 | 1 | 7/7 | 7/7 | 7/7 | All six org and paid decisions returned with the US paid master restriction. |
| MU-05 | 1 | 9/9 | 9/9 | 9/9 | All eight launch-time decisions and the one affected contingency returned with booking, cue, rights and scope evidence. |
| MU-06 | 1 | 4/4 | 4/4 | 4/4 | Two booked markets and the dated counterfactual returned, with the signed amendment and unsigned copy evidence. |
| MU-07 | 1 | 1/1 | 1/1 | 1/1 | Executed German start for RD-106 returned at noon UTC on 5 December. |
| MU-08 | 1 | 2/2 | 2/2 | 2/2 | Locked cue evidence proves both requested fields. |
| MU-09 | 1 | 3/3 | 3/3 | 3/3 | Exact placement row proves date, use and territories. |
| MU-10 | 1 | 2/2 | 2/2 | 2/2 | Both controlling shares returned with canonical registration lines. |

First packets completely covered 10 of the ten questions and supported 50/50 factual criteria. After any allowed correction, packets supported 50/50 facts and 50/50 source-proof criteria. 0 sessions attempted more than one lookup.

## Answer scores

| Probe | Facts | Citations | Input | Cached | Output | Session |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| MU-01 | 10/10 | 10/10 | 53,620 | 44,672 | 978 | 26.8 s |
| MU-02 | 9/9 | 9/9 | 54,570 | 30,464 | 1,330 | 34.4 s |
| MU-03 | 3/3 | 3/3 | 50,383 | 30,464 | 638 | 20.3 s |
| MU-04 | 7/7 | 7/7 | 51,451 | 30,464 | 805 | 24.3 s |
| MU-05 | 9/9 | 9/9 | 60,203 | 44,672 | 1,675 | 41.4 s |
| MU-06 | 4/4 | 4/4 | 49,347 | 44,672 | 645 | 21.0 s |
| MU-07 | 1/1 | 1/1 | 48,231 | 34,432 | 208 | 11.2 s |
| MU-08 | 2/2 | 2/2 | 47,545 | 34,432 | 171 | 11.8 s |
| MU-09 | 3/3 | 3/3 | 47,729 | 43,904 | 186 | 11.8 s |
| MU-10 | 2/2 | 2/2 | 47,767 | 43,904 | 189 | 11.5 s |

| Measure | Direct Markdown | Initial dedicated tools | Resilient trace |
| --- | ---: | ---: | ---: |
| Facts | 50/50 | 41/50 | 50/50 |
| Citation support | 50/50 | 32/50 | 50/50 |
| Total input tokens | 790,745 | 529,887 | 510,846 |
| Cached input | 584,960 | 367,232 | 382,080 |
| Uncached input | 205,785 | 162,655 | 128,766 |
| Output tokens | 11,914 | 4,565 | 6,825 |
| Median session | 33.4 s | 17.3 s | 20.7 s |

Total input includes cached and repeated input. The initial dedicated-tool run includes an archive request that returned an unresolved packet.

## Findings

All ten original tool calls supplied the facts and canonical proof the question needed. No correction was used. Sol answered and cited all fifty criteria, including all 25 expected entries across the four complete-set questions, with zero omissions or extras. Night Signal now cites the studio-production line that establishes the listening reference. The German sweep and shared-publishing answer cite the locked cues and recording-to-work links omitted from the earlier model answers.

The archive probe yielded all three UK placements, all ordered paths and both near-match exclusions. The separate regression sent the mislabeled campaign selectors observed in Iteration 004 and verified the same results. A deliberately unresolved exclusion preserved the three impact rows and marked exclusion coverage partial.

This is one complete paired run on the same 50-document fixture. The changes between these iterations include both exclusion handling and an explicit citation-chain instruction reflecting the existing rubric.

At matched accuracy on the full suite, AMC used 35.4% fewer total input tokens and 37.4% fewer uncached input tokens. Median full-session time fell from 33.4 to 20.7 seconds at the observed concurrency. The archive trace used 54,570 total input tokens in 34.4 seconds versus 147,886 in 57.7 seconds for unrestricted Markdown. The German sweep used 60,203 in 41.4 seconds versus 83,324 in 79.0 seconds.

## Claim-level adjudication

- **MU-01** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] · Citation support [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]. All eight statuses and the recording distinction are correct. Sol explicitly cited line 20 of the studio delivery for reference-only use.
- **MU-02** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citation support [1, 2, 3, 4, 5, 6, 7, 8, 9]. All three paths, all three UK blocks and both exclusions are correct and fully cited.
- **MU-03** · Facts [1, 2, 3] · Citation support [1, 2, 3]. Both placements and the exact shared missing share are correct. The answer cites the Counterlight delivery and interpolation links.
- **MU-04** · Facts [1, 2, 3, 4, 5, 6, 7] · Citation support [1, 2, 3, 4, 5, 6, 7]. All six decisions and the US paid restriction are correct. The shared teaser cue citation covers both booked uses.
- **MU-05** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citation support [1, 2, 3, 4, 5, 6, 7, 8, 9]. All eight statuses and the countdown what-if are correct. Each decision is backed by a booking, cue, dependency and rights citation. The shared dependency citations for Hero 30 also cover the retained branch in Wide 20.
- **MU-06** · Facts [1, 2, 3, 4] · Citation support [1, 2, 3, 4]. The answer correctly separates work and master on 30 November, cites signed A1 at launch and preserves UK coverage under the unsigned A2 copy.
- **MU-07** · Facts [1] · Citation support [1]. Correct exact German grant start, cited to the executed schedule.
- **MU-08** · Facts [1, 2] · Citation support [1, 2]. Both timecode and recording ID are correct, cited to the locked cue.
- **MU-09** · Facts [1, 2, 3] · Citation support [1, 2, 3]. Publication time, use and four markets are correct, cited to the placement row.
- **MU-10** · Facts [1, 2] · Citation support [1, 2]. Both controlling shares and their percentages are correct, cited to the work register.

[Previous experiment](../004-sol-live-amc-dedicated-tools/) · [Next experiment](../006-qwen-27b-unrestricted-markdown/)
