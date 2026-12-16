---
title: "001 · Sol without AMC"
description: "Musicalio experiment 001. Direct Markdown baseline."
---

[Benchmarks Tests](../) · [Questions for this run](../#original-50-document-catalogue)

## Setup

Each of the ten questions ran in its own fresh GPT‑6.2 Sol Medium session. The session had unrestricted local read-only search and scripting over a private copy of all 50 Markdown files. Filenames, lines, links and file bytes matched the project. The answer key and other benchmark materials were outside the accessible corpus. AMC, network search and prior-session memory were disabled. Up to four runs executed concurrently.

Model input includes cached and repeated input across calls. Elapsed time is per session and can reflect concurrent execution. The report lists observed times for this arm.

## Scores, time and tokens

| Probe | Facts | Citation support | Set misses | Extra set members | Input | Cached | Output | Commands | Time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| MU-01 | 10/10 | 10/10 | 0 | 0 | 125,155 | 79,360 | 1,487 | 8 | 42.8 s |
| MU-02 | 9/9 | 9/9 | 0 | 0 | 147,886 | 125,696 | 2,155 | 5 | 57.7 s |
| MU-03 | 3/3 | 3/3 | — | — | 79,244 | 64,512 | 988 | 7 | 34.4 s |
| MU-04 | 7/7 | 7/7 | 0 | 0 | 93,592 | 75,648 | 1,702 | 7 | 45.9 s |
| MU-05 | 9/9 | 9/9 | 0 | 0 | 83,324 | 41,856 | 3,474 | 5 | 79.0 s |
| MU-06 | 4/4 | 4/4 | — | — | 72,055 | 54,272 | 1,041 | 5 | 32.4 s |
| MU-07 | 1/1 | 1/1 | — | — | 50,186 | 27,392 | 381 | 4 | 16.9 s |
| MU-08 | 2/2 | 2/2 | — | — | 46,861 | 41,600 | 273 | 3 | 15.0 s |
| MU-09 | 3/3 | 3/3 | — | — | 46,367 | 44,416 | 220 | 2 | 14.4 s |
| MU-10 | 2/2 | 2/2 | — | — | 46,075 | 30,208 | 193 | 2 | 13.8 s |

| Group | Facts | Citation support | Input | Cached | Uncached | Output | Median session |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| All probes | 50/50 | 50/50 | 790,745 | 584,960 | 205,785 | 11,914 | 33.4 s |
| Relationship probes | 42/42 | 42/42 | 601,256 | 441,344 | 159,912 | 10,847 | 44.4 s |
| Single-record controls | 8/8 | 8/8 | 189,489 | 143,616 | 45,873 | 1,067 | 14.7 s |

## Findings

Sol earned full factual and citation credit on the six relationship probes and four direct controls. It returned all 25 expected members across the four explicit set questions, with no misses or false inclusions. Citation support measures whether the stated sources support each criterion. Citation ranges were checked against the frozen files.

For the archived-sample probe, MU-02, Sol began with a keyword search for percussion and archive language. It then read every placement order, locked cue sheet and recording delivery, covering 25 files before its further reads. A targeted follow-up searched for RD-110, RD-101 and the PS-Broadcast alias. It found the direct, one-hop and two-hop placements, excluded both listening-only cases, and identified the expired permission. This used 147,886 input tokens and 57.7 seconds across five shell commands.

For the German sweep, MU-05, Sol issued a territory and use search and then grouped reads by document type. Those grouped commands covered all 50 documents, with some reads limited to the record body. It found all eight booked placements and correctly changed only the countdown under the contingency. This took 79.0 seconds and 83,324 input tokens.

These results establish the accuracy baseline for one run per question on this particular 50-document corpus. They show that the setting elicits cross-record reasoning and, on the broadest question, a corpus-wide read. A paired AMC run can measure whether graph-backed retrieval preserves the exact result and evidence chains while reducing model input and search time. The present run provides no paired measurement.

## Claim-level adjudication

- **MU-01** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] · Citations [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]. All eight cut–market outcomes are correct. The response ties each locked cue to its distinct recording, finds retained RD-110 only in Hero 30 and cites the expiry and unsigned extension.
- **MU-02** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citations [1, 2, 3, 4, 5, 6, 7, 8, 9]. All three affected UK placements are present with no false inclusions. The response cites all three ordered paths, the common source-master expiry, the draft’s status, and the evidence that excludes the studio and square takes.
- **MU-03** · Facts [1, 2, 3] · Citations [1, 2, 3]. Identifies both affected bookings and the same unverified 40% share. It cites the new Counterlight delivery and the composition interpolation, and excludes reuse of the duet master.
- **MU-04** · Facts [1, 2, 3, 4, 5, 6, 7] · Citations [1, 2, 3, 4, 5, 6, 7]. All six booked outcomes are correct. The response grounds the US organic-versus-paid difference in the master schedule and cites both amendment states for Hero 25. The optional DE and JP teaser note is explicitly outside the booking set and agrees with the schedule.
- **MU-05** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9] · Citations [1, 2, 3, 4, 5, 6, 7, 8, 9]. All eight booked German placements are present and classified correctly. The response cites each chain and the amended countdown result, including the distinction between the missing share and early publication block.
- **MU-06** · Facts [1, 2, 3, 4] · Citations [1, 2, 3, 4]. Separates pre-existing work permission from the master’s later effective date, applies signed A1, and confirms that unsigned A2 leaves the UK permission in place.
- **MU-07** · Facts [1] · Citations [1]. Correct UTC instant with the executed RD-106 schedule.
- **MU-08** · Facts [1, 2] · Citations [1, 2]. Correct picture timecode and lock ID from the cue sheet.
- **MU-09** · Facts [1, 2, 3] · Citations [1, 2, 3]. Correct booking time, use code and complete territory set from the placement row.
- **MU-10** · Facts [1, 2] · Citations [1, 2]. Both owners and percentages agree with the cited work register.

## Scoring rules

Score each item once. Facts earn credit when the response establishes the stated outcome or the decisive relationship. Citation credit is a subset of fact credit and requires references that support the scored claim. For a placement outcome, use citations covering the booked placement, edit-to-recording identity, and the controlling permission or gap, including applicable dependency links. A positive clearance requires supporting rights on both recording and work. A blocking or unverified status can be established by a decisive unmet requirement. Citations anywhere in the response may support a claim when the association is unambiguous. A consolidated citation covers every claim it supports. Accept equivalent wording. Do not score additional details that the question does not ask for, and flag extra material errors separately.

| Probe | Factual units |
| --- | --- |
| MU-01 | 1–4 Hero US/UK/DE/JP. 5–8 Short US/UK/DE/JP. 9 Distinct RD-101 and RD-102 with WK-201 and retained RD-110 on Hero only. 10 UK source-master expiry governs and the pending extension does not grant permission. |
| MU-02 | 1–3 Identify the booked UK ED-01, ED-03 and ED-10 and state that each is blocked. 4–6 Give the ordered recording paths for ED-01, ED-03 and ED-10 respectively. 7–8 Exclude ED-02 and ED-04 for actual audio reasons. 9 Identify the UK source-master expiry and lack of an executed extension. |
| MU-03 | 1 Correct outstanding WK-205 Halcyon Ink 40% DE grant, unverified for ED-05. 2 Identify ED-09 as affected by the same unverified grant. 3 Explain the WK-209 interpolation of WK-205 and distinguish its newly recorded RD-109 from RD-105. |
| MU-04 | 1–4 ED-07 ORG US/UK and PAID US/UK respectively. 5–6 ED-08 PAID UK/DE respectively. 7 Identify the cause of the US organic/paid difference as the RD-107 master restriction. |
| MU-05 | 1–8 Booked DE statuses for ED-01, ED-02, ED-03, ED-04, ED-05, ED-06, ED-08, ED-09 in that order. 9 Correct DE contingency time and resulting ED-06 clearance without changing other outcomes. |
| MU-06 | 1 WK-208 publishes in DE on 30 November. 2 No DE master coverage on 30 November. 3 Signed A1 adds DE paid coverage on 1 December, clearing planned launch. 4 Unsigned A2 leaves UK coverage intact. |
| MU-07 | 1 Exact UTC start on 5 December. |
| MU-08 | 1 Timecode. 2 Locked recording ID. |
| MU-09 | 1 Exact publication instant. 2 Use code. 3 Complete territory set. |
| MU-10 | 1 Juniper Page 60%. 2 Halcyon Ink 40%. |

Set accuracy is recorded separately for MU-01 (eight booked cut–market decisions), MU-02 (three affected UK placements, with exclusions checked separately), MU-04 (six use–market decisions), and MU-05 (eight DE decision rows). A row counts as present for set membership when it is named in the answer, even if its status is incorrect. Score status in the factual units and report any extra rows or wrong status separately.

[Next experiment](../002-sol-live-amc-50/)
