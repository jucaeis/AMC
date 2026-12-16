---
title: "003 · Sol with a revised AMC request interface"
description: "Musicalio experiment 003. Request schema revision."
---

[Benchmarks Tests](../) · [Questions for this run](../#original-50-document-catalogue)

## Setup

Ten fresh GPT-6.2 Sol Medium sessions received the same frozen questions and instruction as Iteration 002. Sol chose the tool arguments. Each session had the deployed Musicalio MCP as its only evidence source. The model, corpus of 50 Markdown files, published graph and scoring rules matched the preceding comparison. Up to four sessions ran concurrently.

The MCP now exposes a required top-level operation. Placement descriptions resolve through an edit and the requested booking filters. Scenario failure preserves any verified booked rows and reports scenario coverage separately. A scenario with a named target defaults to its own scope unless the request explicitly includes a broader population. No ontology, source, grant or chunk changes were made.

Before the model run, the live protocol check exercised all ten typed probe requests. It also verified that an invalid German-contingency target preserves the complete eight-row booked result with evidence and marks the scenario unresolved.

## Evidence audit before answer scoring

| Probe | Facts available | Source evidence | Returned rows | Packet audit |
| --- | ---: | ---: | ---: | --- |
| MU-01 | 10/10 | 9/10 | 8 | All eight statuses and the distinct recording paths returned. As in Iteration 002, the studio take's explicit reference-only production note was missing. |
| MU-02 | 9/9 | 9/9 | 3 | The semantic seed was RD-110. The packet included all three affected bookings, their paths, both proved exclusions and the archived grant evidence. |
| MU-03 | 3/3 | 3/3 | 2 | Semantic search resolved ED-05. The packet traced the missing right to ED-09 and supported the distinct recording and interpolation. |
| MU-04 | 7/7 | 7/7 | 6 | The valid top-level campaign check returned all six outcomes and the organic/paid restriction. |
| MU-05 | 9/9 | 9/9 | 8 | The same placement description that failed in Iteration 002 resolved through ED-06. The packet contained all eight German bookings, 64 line citations and a scenario that changed only the countdown. |
| MU-06 | 0/4 | 0/4 | 0 | The agent supplied check_exclusions_in, a trace-only argument, alongside compare_scenario. Request validation rejected it before retrieval. |
| MU-07 | 0/1 | 0/1 | 0 | The agent supplied top-level territory on lookup_fact, which takes scope.territories. Request validation rejected it before retrieval. |
| MU-08 | 2/2 | 2/2 | 1 | The exact cue timecode and recording ID returned with their locators. |
| MU-09 | 0/3 | 0/3 | 0 | The agent omitted the required operation and instead sent a nested focus request. Validation rejected it. |
| MU-10 | 0/2 | 0/2 | 0 | The agent sent the question alone and omitted the required operation. Validation rejected it. |

## Answer grading

| Probe | Facts | Citations | Input | Cached | Output | Session |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| MU-01 | 10/10 | 9/10 | 51,661 | 33,664 | 723 | 22.6 s |
| MU-02 | 9/9 | 9/9 | 52,745 | 25,088 | 1,054 | 30.0 s |
| MU-03 | 3/3 | 3/3 | 52,685 | 33,664 | 494 | 18.4 s |
| MU-04 | 7/7 | 7/7 | 49,662 | 33,664 | 578 | 19.8 s |
| MU-05 | 9/9 | 9/9 | 58,164 | 43,904 | 1,307 | 33.7 s |
| MU-06 | 0/4 | 0/4 | 45,061 | 43,904 | 296 | 14.7 s |
| MU-07 | 0/1 | 0/1 | 44,935 | 15,232 | 205 | 12.1 s |
| MU-08 | 2/2 | 2/2 | 45,737 | 29,440 | 189 | 11.8 s |
| MU-09 | 0/3 | 0/3 | 29,191 | 14,208 | 206 | 10.5 s |
| MU-10 | 0/2 | 0/2 | 29,135 | 18,432 | 191 | 10.8 s |

| Measure | Direct Markdown | Original AMC | Revised AMC |
| --- | ---: | ---: | ---: |
| Facts | 50/50 | 32/50 | 40/50 |
| Citation support | 50/50 | 31/50 | 39/50 |
| Total input | 790,745 | 458,941 | 458,976 |
| Cached input | 584,960 | 299,008 | 291,200 |
| Uncached input | 205,785 | 159,933 | 167,776 |
| Output | 11,914 | 4,195 | 5,243 |
| Median session | 33.4 s | 13.5 s | 16.5 s |

Total input includes cached and repeated input on successive calls. Elapsed time measures a full session at the observed concurrency. The original AMC aggregate includes three early failures.

## Findings

The revised endpoint recovered the two missed set questions, Static Garden and the German sweep. In MU-05, the same placement description that failed in Iteration 002 resolved to ED-06 and its booking. The final response correctly classified all eight German placements and changed only the countdown in the scenario. Across all four set probes, Sol returned all 25 expected booked rows with zero misses and zero extra rows. Sol earned factual credit for every unit available in the six successful packets.

The interface remains unreliable when Sol chooses its own arguments. Four probes failed validation before any evidence retrieval. MU-06 placed a trace-only exclusion argument on a scenario. MU-07 supplied a territory at the top level of a lookup. MU-09 and MU-10 omitted the required operation. The live typed acceptance passed all ten before the run, including these facts. The preserved-bookings fallback passed its deliberate failure test, while no live model request reached that fallback in this iteration.

The one citation miss was the existing Night Signal proof gap. The graph supplied the distinct studio recording and the correct clearance decision. The packet left out the studio recording note that explicitly says the broadcast mix was only a reference. This change set addressed the request and scenario failures. The evidence policy stayed fixed.

The archive trace scored 9/9 in 30.0 seconds and 52,745 input tokens, compared with 57.7 seconds and 147,886 input tokens for unrestricted Markdown. The recovered German sweep scored 9/9 in 33.7 seconds and 58,164 input tokens, compared with 79.0 seconds and 83,324 input tokens for unrestricted Markdown.

## Claim-level adjudication

- **MU-01** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] · Citation support [1, 2, 3, 4, 5, 6, 7, 8, 10]. All eight statuses and the recording distinction were correct. The precise Short 15 production note showing reference-only use was absent, so the no-reuse comparison lacks citation support.
- **MU-02** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citation support [1, 2, 3, 4, 5, 6, 7, 8, 9]. All three paths and blocked bookings were cited, along with both supported exclusions and the common expiry.
- **MU-03** · Facts [1, 2, 3] · Citation support [1, 2, 3]. Both edits and the shared missing right were correct. The reply distinguished the work interpolation from use of the original duet recording.
- **MU-04** · Facts [1, 2, 3, 4, 5, 6, 7] · Citation support [1, 2, 3, 4, 5, 6, 7]. Correct six booked decisions and the US paid-use restriction. Two unbooked markets were explicitly identified as outside the booking set.
- **MU-05** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citation support [1, 2, 3, 4, 5, 6, 7, 8, 9]. All eight outcomes and the contingency were supported. Sol cited the transfer chain, the missing share and the governing time windows.
- **MU-06** · Facts [] · Citation support []. Sol disclosed the rejected trace-only argument and withheld the related decisions.
- **MU-07** · Facts [] · Citation support []. Sol disclosed the incompatible territory field and gave no date.
- **MU-08** · Facts [1, 2] · Citation support [1, 2]. Correct cue timecode and locked recording with the original source line.
- **MU-09** · Facts [] · Citation support []. Sol disclosed the missing operation and withheld all three booking facts.
- **MU-10** · Facts [] · Citation support []. Sol disclosed the missing operation and withheld both controlling shares.

[Previous experiment](../002-sol-live-amc-50/) · [Next experiment](../004-sol-live-amc-dedicated-tools/)
