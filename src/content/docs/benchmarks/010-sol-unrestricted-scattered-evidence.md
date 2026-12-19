---
title: "010 · Sol without AMC on scattered business evidence"
description: "The unrestricted Sol baseline on the 155-document Musicalio exhaustive-set fixture."
---

[Benchmarks Tests](../) · [The Musicalio Affair](../../articles/the-musicalio-affair/#when-the-business-links-are-missing)

## Setup

What happens when the business facts are in the documents, but you have to figure out how the records fit together? This Musicalio run used the **155-document exhaustive-set fixture 004**. Evidence was spread across booking records, audio conform receipts, ingest logs, work registrations, rights schedules and gateway events. Some identifiers were reused or duplicated. Several explicit links were missing.

GPT-6.2 Sol Medium answered ten questions in fresh sessions with read-only access to the Markdown. It could search, read or run local scripts without a tool-call or passage cap. AMC was unavailable during this baseline. Seven questions kept their original wording and rubric. Three were redesigned to test exhaustive set reconstruction. A follow-up gave Sol access to AMC's existing indexed evidence alongside the imperfect Markdown.

## Results

**Sol scored 43/47 (91.5%) with AMC disabled.** It earned **29/29** on the seven unchanged questions, with **29/29 citation support**, and **14/18 (77.8%)** on the three exhaustive questions. It recovered 14 confirmed matches with zero false inclusions. The four unresolved cases stayed in the denominator and earned zero points.

| Redesigned question | Score | How Sol recovered the confirmed matches |
| --- | ---: | --- |
| MU-02 · UK archive-audio reuse | 7/10 | Joined conform receipts to ingest records to recover four recording dependencies, including two ingests with the same filename. It verified the recording paths and blocked clearance, and deduplicated bookings. |
| MU-03 · German publishing dependency | 2/2 | Used the registry authority and local work number to resolve a reused reference and identify Halcyon Ink’s 40% share. It separated reuse of the composition from reuse of the duet master. |
| MU-05 · German paid placements in the Linden batch | 5/6 | Reconstructed the gateway state at the cutoff from acceptance and withdrawal events. It found two cleared placements, one documented block and two placements with unverified rights. |

Three archive-audio bookings lacked enough evidence to determine membership, and one gateway receipt could not be matched to a booking. The two unverified rights decisions in MU-05 were for placements whose **batch membership was confirmed**.

## Restoring accuracy with AMC

Would the existing memory graph help Sol recover a business relationship that had disappeared from the local documents? With AMC available, Sol raised its original score to **44/47 (93.6%)** and recovered all **15 confirmed matches** across the three exhaustive questions, with zero false inclusions.

| Question group | Sol alone | Sol with AMC |
| --- | ---: | ---: |
| UK archive-audio reuse | 7/10 | **8/10** |
| German publishing dependency | 2/2 | 2/2 |
| Linden batch | 5/6 | 5/6 |
| Seven unchanged questions | 29/29 | 29/29 |
| **Total (original scoring)** | **43/47** | **44/47** |

The additional booking was **Tin Horizon Archive 09 (ED-414)**. AMC surfaced an explicit relationship in the indexed delivery record that was missing from Sol's imperfect local documents. Sol followed the retained-audio chain RD-414 → RD-407 → RD-103 → RD-101 → RD-110 and correctly established that the expired UK master grant blocked the placement.

The original scoring also counted unresolved cases in the denominator. AMC restored **100% confirmed-match recall (15/15)**, without adding an incorrect match. A follow-up accuracy check on the canonical evidence recovered the same 15 matches, correctly excluded ED-409 and ED-422, and listed the unmatched gateway receipt separately. Both Sol alone and Sol with AMC succeeded when given that complete source set.

The experimental setup mixed canonical indexed evidence with imperfect local documents and later revealed duplicated indexed sources and unnecessary tool calls. Those conditions limit what we can conclude about retrieval efficiency. The accuracy result shows that an agent with access to AMC can recover business evidence missing from its immediate document collection.

## Observed resource use

Times are elapsed per session. The suite ran up to four sessions in parallel, so its wall time is lower than the sum of the individual times.

| Probe | Input | Cached input | Uncached input | Output | Commands | Wall time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| MU-01 | 175,868 | 138,368 | 37,500 | 1,344 | 6 | 46.20 s |
| MU-02 | 515,077 | 440,064 | 75,013 | 4,851 | 14 | 119.81 s |
| MU-03 | 184,582 | 135,296 | 49,286 | 1,916 | 11 | 63.73 s |
| MU-04 | 79,901 | 66,048 | 13,853 | 1,352 | 5 | 40.68 s |
| MU-05 | 273,531 | 212,096 | 61,435 | 3,329 | 11 | 91.21 s |
| MU-06 | 124,127 | 99,200 | 24,927 | 1,001 | 7 | 39.02 s |
| MU-07 | 71,467 | 41,856 | 29,611 | 441 | 4 | 21.59 s |
| MU-08 | 62,419 | 50,944 | 11,475 | 406 | 4 | 19.08 s |
| MU-09 | 64,870 | 14,976 | 49,894 | 303 | 5 | 18.78 s |
| MU-10 | 46,898 | 26,624 | 20,274 | 301 | 4 | 19.38 s |
| Total | 1,598,740 | 1,225,472 | 373,268 | 15,244 | 71 | 131.96 s suite wall time |

The median session took **39.85 seconds**. The three redesigned questions consumed **973,190 input tokens**, or **60.9%** of the suite total. The archive-audio question alone took **119.81 seconds** and **515,077 input tokens**, of which **75,013** were uncached.

Sol reconstructed most of the business relationships from the imperfect source documents. These resource figures describe the original direct-search baseline. A like-for-like efficiency comparison requires a shared evidence snapshot and a verified retrieval configuration.

## Questions

These are the three redesigned questions. The other seven kept their original wording and rubric. [Original question set](../#original-50-document-catalogue)

### MU-02 · UK archive-audio reuse

> Across all campaigns in the corpus, find every confirmed UK paid placement at 12:00 UTC on 4 December 2026 whose locked audio retains the original station percussion heard in After Orbit Archive 09. Deduplicate bookings. Give the ordered recording paths and clearance results. Identify any in-scope bookings whose membership cannot be determined. Cite the evidence for each link.

**What it tests.** Trace retained audio through receipts and delivery records, deduplicate the booking set, and distinguish confirmed reuse from unresolved membership.

**Why it matters.** A placement can retain original audio even when its cue sheet names only an intermediate recording.

### MU-03 · German publishing dependency

> Find every confirmed German paid booking in the five-campaign December release review at 12:00 UTC on 4 December 2026 that depends on the same outstanding publisher permission as the Blue Hour duet. Identify the publisher, share, and work. For each matching booking, show the recording and composition chain and say whether it actually uses the duet master. Cite each material link.

**What it tests.** Resolve the reused publishing reference and follow the missing share to every in-scope booking that depends on it.

**Why it matters.** A second edit can inherit a publishing obligation through the composition while using a different recording.

### MU-05 · The Linden batch at the cutoff

> Find every confirmed German paid placement from the 12:00 UTC launch slot on 4 December 2026 that the gateway had accepted into the Linden batch by 11:30 UTC that day and had not withdrawn from that batch by then. Report clearance for each at its booked time. List unmatched gateway receipts separately, and explain any exclusions caused by a different batch, a withdrawal, or a late acceptance. Cite the booking, gateway, and rights evidence.

**What it tests.** Rebuild batch membership from time-ordered events and check clearance at the separately scheduled booking time.

**Why it matters.** A receipt can arrive late, be withdrawn or belong to another batch. Each difference changes who belongs in the final set.
