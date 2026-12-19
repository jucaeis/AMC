---
title: "Benchmarks Tests"
description: "The Musicalio experiments, benchmark questions, and scoring method."
---

[Back to The Challenge](../articles/the-musicalio-affair/#the-challenge)

Could an agent use a music-rights catalogue to decide what can launch and show the evidence behind each decision? These runs test that question with **Musicalio**, a fictional company planning a release across four markets.

## Experiments

![Musicalio evidence graph. A placement books an edit, which has a cue that uses a recording. A recording can retain earlier audio and embodies a composition with publishing shares and rights holders. An executed instrument authorises a grant that covers a recording or a share.](../../../assets/amc/musicalio-evidence-graph.webp)

Follow the booking through the locked edit and cue to see which recording was used. The recording can lead back to an earlier recording or to the underlying composition and its publishing shares. Grants are checked against the booking’s territory, use and time. Each of these links can be traced back to a source passage.

The first eight runs use the same ten questions on 50 documents. Runs 009 and 010 each use a 155-document fixture with different questions and scoring. The reports give the setup, per-question results and what the agent found.

| Experiment | What changed | Documents | Facts | Citation support |
| --- | --- | ---: | ---: | ---: |
| [001 · Sol without AMC](./001-unrestricted-sol-50/) | Direct Markdown baseline | 50 | 50/50 | 50/50 |
| [002 · Sol with the first live AMC interface](./002-sol-live-amc-50/) | Initial AMC comparison | 50 | 32/50 | 31/50 |
| [003 · Sol with a revised AMC request interface](./003-sol-live-amc-revised-interface/) | Request schema revision | 50 | 40/50 | 39/50 |
| [004 · Sol with operation-specific AMC tools](./004-sol-live-amc-dedicated-tools/) | Four dedicated operations | 50 | 41/50 | 32/50 |
| [005 · Sol with a more resilient impact trace](./005-sol-live-amc-resilient-trace/) | AMC configuration used in the article | 50 | 50/50 | 50/50 |
| [006 · Local Qwen 27B without AMC](./006-qwen-27b-unrestricted-markdown/) | Direct Markdown baseline | 50 | 37/50 | 31/50 |
| [007 · Local Qwen 27B with the original AMC interface](./007-qwen-27b-live-amc/) | Initial AMC comparison | 50 | 18/50 | 12/50 |
| [008 · Local Qwen 27B with tighter AMC schemas](./008-qwen-27b-amc-tightened/) | AMC configuration used in the article | 50 | 41/50 | 31/50 |
| [009 · Sol on the expanded near-match catalogue](./009-sol-unrestricted-near-match/) | Direct Markdown on the larger fixture | 155 | 30/30 | 30/30 |
| [010 · Sol on scattered business evidence, with AMC follow-up](./010-sol-unrestricted-scattered-evidence/) | Exhaustive-set fixture with implicit links and reused identifiers | 155 | **43/47 → 44/47** with AMC | 29/29 on seven unchanged questions |

Run 010 earned **29/29** on the seven unchanged questions and **14/18 (77.8%)** on the three exhaustive questions without AMC. The four unresolved cases earned zero points and stayed in the denominator. With access to AMC's existing indexed evidence, Sol recovered the missing confirmed match and achieved **15/15 confirmed matches**, with zero false inclusions. [Accuracy follow-up](./010-sol-unrestricted-scattered-evidence/#restoring-accuracy-with-amc)

## How the tests were scored

Each question ran in a fresh session. With direct Markdown access, the agent could search and read the catalogue and run local scripts. With AMC, it requested source-backed evidence through a read-only interface. The individual reports describe each interface and its request limits.

The agent had to answer in English, cite the passages that support material claims and say what the evidence left unresolved. **Factual accuracy** and **citation support** were scored separately. For questions asking for a complete set, the evaluator also checked missed placements, false inclusions and whether the citations established the record chain. The scoring key and benchmark reports stayed outside the agent’s evidence.

## Original 50-document catalogue

Runs 001–008 use these ten questions. The first six require evidence across records. The last four check whether the agent can read a single record precisely. Together they account for **50 scored factual items**.

### MU-01 · Same display title, different rights

> Can both Night Signal cuts run as booked everywhere? List the outcome for each cut and market and explain what drives any differences between the cuts.

**What it tests.** Resolve the locked recording for each cut and decide clearance for each booked market.

**Why it matters.** Two cuts can share a display title and a composition while only one retains audio whose licence has expired.

### MU-02 · Complete retained-audio impact

> A trace of station percussion may have leaked beyond the archive spot. Which booked UK placements on launch day actually retain that original sound? Give the full set, the ordered recording paths, whether each can run, and which similar Night Signal or Paper City edits are outside the set.

**What it tests.** Start with a description of a sound, trace retained audio through intermediate recordings, and return all affected UK placements and the exclusions.

**Why it matters.** Finding the obvious placement still leaves a reviewer exposed if another booked edit inherits the same audio through a different mix.

### MU-03 · A missing publisher share across campaigns

> For launch in Germany, what is still outstanding on the Blue Hour duet, and is any other booked edit affected by the same underlying permission? Explain whether that second edit also uses the duet recording.

**What it tests.** Find the missing publishing share and follow the shared composition to another campaign. Check whether it also shares the recording.

**Why it matters.** A composition right can affect several recordings. Finding the same obligation across campaigns requires more than matching a title or a master.

### MU-04 · One creative, two channels

> Which Static Garden placements can run? Keep the organic post and the paid placement separate, and identify where the same teaser could be published organically but could not be sponsored.

**What it tests.** Evaluate organic and paid bookings separately for each market and identify the restriction that changes the outcome.

**Why it matters.** A team could clear an organic post correctly and still misapply that decision to a sponsored placement.

### MU-05 · Exhaustive territory sweep with a scenario change

> Which paid German placements across the launch can run at their booked time, which are blocked, and which are unverified? Recheck the Blue Hour countdown against its documented contingency. Say what would change.

**What it tests.** Enumerate every paid German booking, distinguish cleared, blocked and unverified cases, then recheck the countdown at its documented alternate time.

**Why it matters.** A launch team needs the whole list, including the uneventful clearances. A confirmed restriction and missing evidence call for different follow-up.

### MU-06 · Amendment authority and time

> If the Static Garden hero had been booked for Germany at noon UTC on 30 November, would its source work and master have been cleared? What changed by the planned launch, and did the review copy change the UK answer?

**What it tests.** Use the executed instrument and its effective time to compare the real launch with an earlier German booking and assess the UK review copy.

**Why it matters.** An amendment can look decisive while it is still awaiting signature or has yet to take effect.

### MU-07 · Find an effective time

> At what exact UTC instant does the North to Violet international master become available in Germany under its executed schedule?

**What it tests.** Read the exact UTC start of the executed German master grant from a single record.

**Why it matters.** An exact timestamp is a useful control. Even a small time error can reverse a clearance decision near the boundary.

### MU-08 · Read a cue timecode

> What are the picture timecode and locked recording ID for the Blue Hour Duet 24 cue?

**What it tests.** Read the exact picture timecode and locked recording ID from the cue sheet.

**Why it matters.** The locked audio record is the starting point for a rights check. This control tests whether the agent can identify it precisely.

### MU-09 · Read the placement order

> What is the booked publication time for Paper City Wide 20, what is the use code, and which territories are listed?

**What it tests.** Read the booked time, use code and complete territory list from the placement order.

**Why it matters.** These fields define the scope of a clearance decision. Missing one territory can make an otherwise correct answer incomplete.

### MU-10 · Read a registry split

> Who controls Glass Atlas and in what percentages according to the work registration?

**What it tests.** Read every controller and ownership percentage from the work registration.

**Why it matters.** A correct list of ownership shares helps the reviewer spot which permissions must be accounted for.

## Expanded 155-document catalogue

Run 009 adds near-matches, similar records and deeper dependency chains. These three questions account for **30 scored factual items**. This run establishes a direct-search result for the expanded catalogue.

### NM-01 · Exhaustive archive impact

> Which confirmed UK paid placements booked for exactly 12:00 UTC on 4 December 2026 actually contain audio from the original station-percussion recording heard in After Orbit’s Archive 09? Find every placement, show its ordered recording path and whether it can run. Explain why the apparent extension does or does not change the answer. Give one example each of a listening-only reference, a newly performed version, and a genuine reuse excluded by the booking scope. Cite the booking, locked recording and material recording or rights evidence.

**What it tests.** Find the complete set of in-scope UK paid bookings through deeper chains of retained audio. Prove each path, reject the unsigned extension and show each kind of exclusion.

**Why it matters.** A broad search can include similar-sounding edits or genuine reuse at the wrong time. A narrow search can miss a placement several recordings removed from the original.

### NM-02 · The same placement at two instants

> Can Tin Horizon’s Festival 21 run at its confirmed UK booking? Would it still be cleared if the same paid placement moved to 12:00 UTC on 4 December 2026? Identify which rights change the answer and cite the confirmed booking, locked recording and governing evidence.

**What it tests.** Hold the edit, use and market fixed. Compare its confirmed booking with the proposed date and identify the grant that changes the outcome.

**Why it matters.** A booking can move after clearance. The reviewer needs to know exactly which permission must be rechecked and why.

### NM-03 · Listening reference versus re-performance

> Can Lantern Transit’s Short 15 and Bumper 06 run as booked in the UK? For each, explain whether the original archive recording or its underlying composition is part of the clearance chain. Cite the confirmed booking, locked recording and governing evidence.

**What it tests.** Distinguish a listening reference from a newly performed version that uses the underlying composition. Trace each cut to the rights it actually needs.

**Why it matters.** Two edits can sound related and both be cleared while depending on different permissions. The reason matters when the next edit changes.
