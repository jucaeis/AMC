---
title: "009 · Sol on the expanded near-match catalogue"
description: "Musicalio experiment 009. Direct Markdown on the larger fixture."
---

[Benchmarks Tests](../) · [Questions for this run](../#expanded-155-document-catalogue)

## Setup

GPT-6.2 Sol Medium received one frozen question in each of three fresh, concurrent sessions. Each working directory contained a checksum-verified read-only copy of the same 155 Markdown files. Sol could search, read and run scripts without a passage or command-count quota. The harness disabled memories and web search, loaded no user MCP configuration, and supplied no previous answers. The assertions, rubric and answer key stayed outside each working copy. Sessions had an eight-minute timeout.

## Results

| Probe | Facts | Citation support | Input | Cached | Uncached | Output | Local commands | Session |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| NM-01 | 20/20 | 20/20 | 300,810 | 257,280 | 43,530 | 4,009 | 13 | 96.9 s |
| NM-02 | 4/4 | 4/4 | 81,362 | 64,000 | 17,362 | 1,341 | 5 | 37.3 s |
| NM-03 | 6/6 | 6/6 | 86,476 | 55,936 | 30,540 | 1,223 | 5 | 35.9 s |
| **Total** | **30/30** | **30/30** | 468,648 | 377,216 | 91,432 | 6,573 | 23 | 37.3 s median |

Input tokens include repeated and cached input across model passes. Session time includes search and reading. The three questions differ from the original 50-file benchmark questions. This run tests the expanded fixture with direct access.

## Adjudication

- **NM-01** · Facts [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] · Citations [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]. All eight placements and their ordered paths matched the frozen key. Sol cited each booking and locked cue, the recording links supporting the paths, and the shared governing expiry. It accounted for both unsigned extension drafts and cited valid listening-only, new-performance and out-of-scope examples. Zero missed or extra placements.
- **NM-02** · Facts [1, 2, 3, 4] · Citations [1, 2, 3, 4]. Correctly cleared the original UK booking and blocked the moved booking. The cited booking, cue, delivery and executed grants establish that only the archive master permission changes between the instants.
- **NM-03** · Facts [1, 2, 3, 4, 5, 6] · Citations [1, 2, 3, 4, 5, 6]. Correctly cleared both edits, ruled out the archive master for both, and distinguished the re-performed Bumper’s original-work permission from the Short’s listening reference.

## What Sol did

Sol located the archive seed from the named After Orbit cut. It searched across booking tables, cue sheets and recording deliveries, then wrote a short read-only Python script to filter the exact booking scope and follow recording links it had interpreted from the delivery notes. The script screened 26 in-scope booking rows and recovered the same eight paths as the offline graph trace. Its final answer cited the source chain, both unsigned drafts and all three requested kinds of exclusion.

The archive sweep was the most expensive question at 300,810 input tokens including 257,280 cached, or 43,530 uncached, across 13 commands and 96.9 seconds. The aggregate counts include repeated context across model passes. Sol reconstructed the needed relationships from Markdown with no AMC access on this fixture. The 50-file archive question had a smaller answer set and different wording, so its time and input are useful historical context and cannot isolate the effect of file count.

The catalog retains searchable record IDs and explicit links in document content. The 105 new filenames are opaque. This single fresh run per question establishes a direct-Markdown reference for a future paired comparison on the same fixture.

[Previous experiment](../008-qwen-27b-amc-tightened/)
