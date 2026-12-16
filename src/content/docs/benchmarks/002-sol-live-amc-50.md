---
title: "002 · Sol with the first live AMC interface"
description: "Musicalio experiment 002. Initial AMC comparison."
---

[Benchmarks Tests](../) · [Questions for this run](../#original-50-document-catalogue)

## Setup

Ten fresh GPT-6.2 Sol Medium sessions received the frozen Musicalio questions verbatim, on the same 50-document fixture as Iteration 001. Each session made exactly one call to the deployed project MCP. Sol chose the structured request. Shell access, web search, memory and access to the answer key were excluded from the AMC arm. Sessions ran up to four at a time. The original packets were reviewed before the answers. The three corrected diagnostic replays used the same graph snapshot and stayed out of the scored run.

## Evidence packet audit

| Probe | Available factual units | Original result | Packet audit |
| --- | ---: | --- | --- |
| MU-01 | 10/10 | 8 rows, 20 evidence entries | Semantic resolution found CP-01. The packet contained all eight decisions, the distinct recordings and shared work, the reuse path, and the signed UK expiry plus the extension's routing-copy status. |
| MU-02 | 9/9 | 3 rows, 38 evidence entries | Semantic resolution found RD-110. Reverse traversal produced all three UK placements, all ordered paths, both reference-only exclusions, and the archive grant's expiry and routing-copy evidence. |
| MU-03 | 3/3 | 2 rows, 18 evidence entries | The exact edit resolved, and the two German placements share the same missing 40 percent work permission. Evidence distinguished interpolation and the independently recorded master. |
| MU-04 | 0/7 | Rejected | The agent supplied focus and citations instead of the required operation and typed scope. Validation rejected the request before any retrieval. Corrected request returned six rows. |
| MU-05 | 0/9 | Unresolved | The market and use filters were correct. The agent requested a placement named Blue Hour countdown. The resolver expects this title under edit, and the unresolved scenario target discarded the already evaluated booked rows. Changing only target.kind to edit returned all eight rows and the scenario. |
| MU-06 | 4/4 | 16 rows, 77 evidence entries | The raw packet contained all hero decisions, both amendments and the counterfactual, but the agent left the initial population launch-wide. Fourteen of 16 booked rows were outside the requested hero scope. |
| MU-07 | 1/1 | 1 rows, 4 evidence entries | Verified exact German grant start for RD-106. |
| MU-08 | 2/2 | 1 rows, 2 evidence entries | Verified both timecode and locked recording. |
| MU-09 | 3/3 | 1 rows, 2 evidence entries | Verified time, use and all four territories. |
| MU-10 | 0/2 | Rejected | The agent supplied a focus string instead of the required operation. Validation rejected the request before any retrieval. Corrected request returned both controlling shares. |

All returned evidence locators were checked against exact canonical lines and current document hashes. The packet completeness labels report the tool’s own validation. The MU-01 label missed proof of a material exclusion. The MU-06 label covered the agent’s broad requested population.

## Answer grading

| Probe | Facts | Citations | Input | Cached | Output | Session |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| MU-01 | 10/10 | 9/10 | 52,285 | 26,112 | 788 | 23.8 s |
| MU-02 | 9/9 | 9/9 | 53,220 | 40,576 | 930 | 26.9 s |
| MU-03 | 3/3 | 3/3 | 49,041 | 27,904 | 493 | 17.7 s |
| MU-04 | 0/7 | 0/7 | 29,239 | 25,088 | 245 | 11.7 s |
| MU-05 | 0/9 | 0/9 | 45,553 | 33,920 | 318 | 14.5 s |
| MU-06 | 4/4 | 4/4 | 60,915 | 33,920 | 568 | 19.6 s |
| MU-07 | 1/1 | 1/1 | 46,880 | 29,696 | 221 | 12.5 s |
| MU-08 | 2/2 | 2/2 | 46,219 | 33,664 | 200 | 11.7 s |
| MU-09 | 3/3 | 3/3 | 46,399 | 29,696 | 222 | 12.3 s |
| MU-10 | 0/2 | 0/2 | 29,190 | 18,432 | 210 | 10.5 s |

| Scope | Arm | Facts | Citations | Input | Cached | Uncached | Output | Median session |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| All ten | Direct Markdown | 50/50 | 50/50 | 790,745 | 584,960 | 205,785 | 11,914 | 33.4 s |
| All ten | Live AMC | 32/50 | 31/50 | 458,941 | 299,008 | 159,933 | 4,195 | 13.5 s |
| Seven answered by both | Direct Markdown | 32/32 | 32/32 | 567,754 | 437,248 | 130,506 | 6,545 | 32.4 s |
| Seven answered by both | Live AMC | 32/32 | 31/32 | 354,959 | 221,568 | 133,391 | 3,422 | 17.7 s |

Input counts include cached and repeated input across calls. The matched seven are selected after the run and show the cost on completed answers. AMC reduced total input by 37.5% for those seven. Uncached input was 133,391 with AMC and 130,506 with direct Markdown, a 2.2% increase. Cache mix differed between the two runs. They leave the three unsuccessful cases visible in the all-probe result. Review the exits and evidence gaps before interpreting any savings.

Sol returned all eleven requested set members on MU-01 and MU-02, with no extras. It returned no members on MU-04 and MU-05, missing the remaining 14 of the 25 expected across the four set questions.

## Interpretation

Two probes failed validation because the agent omitted the required operation. The third reached the tool but selected the wrong type for a named scenario target. Changing only that kind from placement to edit returned the Germany sweep and contingency. The target error also exposed a recovery issue: the tool withheld the booked-time results when it could not resolve the hypothetical branch. The graph answered all three with corrected typed requests. None of those replay results changed the scores.

Evidence supported the factual answers on the seven remaining probes. MU-01 exposed a proof gap for a negative dependency claim. MU-06 exposed scope inflation, with fourteen irrelevant rows in the packet. For this run, the German sweep failed at the request boundary, while the archive trace succeeded from semantic seed through multi-hop traversal.

The successful archive trace used 53,220 total input tokens in 26.9 seconds versus 147,886 in 57.7 seconds for the direct search. Both arms scored 9/9 on that probe.

## Claim-level adjudication

- **MU-01** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] · Citation support [1, 2, 3, 4, 5, 6, 7, 8, 10]. The eight statuses and the recording distinction are correct. Citation criterion 9 loses credit because the packet showed the studio recording’s identity and composition, while omitting the production note that explicitly confirms its reference-only use of the broadcast mix. Sol qualified the claim as limited to the clearance evidence.
- **MU-02** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citation support [1, 2, 3, 4, 5, 6, 7, 8, 9]. All three placements, paths, statuses, both justified exclusions, and the grant expiry are correctly grounded.
- **MU-03** · Facts [1, 2, 3] · Citation support [1, 2, 3]. Both German placements and the missing share are correct. The response cites the separately recorded interpolation and explains its scope.
- **MU-04** · Facts [] · Citation support []. The response disclosed a rejected request and correctly withheld all six decisions.
- **MU-05** · Facts [] · Citation support []. The response disclosed the unresolved target and withheld all eight decisions and the contingency.
- **MU-06** · Facts [1, 2, 3, 4] · Citation support [1, 2, 3, 4]. All four time and authority claims are supported. Sol ignored the extra booked rows and answered about the requested hero.
- **MU-07** · Facts [1] · Citation support [1]. Correct grant start.
- **MU-08** · Facts [1, 2] · Citation support [1, 2]. Correct timecode and recording ID.
- **MU-09** · Facts [1, 2, 3] · Citation support [1, 2, 3]. Correct time, use and full territory set.
- **MU-10** · Facts [] · Citation support []. The response disclosed the rejected request and withheld both shares.

[Previous experiment](../001-unrestricted-sol-50/) · [Next experiment](../003-sol-live-amc-revised-interface/)
