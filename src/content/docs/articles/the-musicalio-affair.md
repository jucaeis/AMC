---
title: The Musicalio Affair
description: A music-rights clearance case study comparing direct search with Agentic Memory Cortex.
---

**Working draft for review.**

## Which placements used the original sound?

![An original tape reel and its waveform are connected to three campaign edits beside a licence folder marked expired.](../../../assets/amc/archive-percussion.webp)

You’re about to launch a campaign in the UK. Then someone asks, *which of our booked placements still use those archive percussion hits?* The licence for the original recording has expired, so the answer decides what can go live.

In **Musicalio**, my fictional music-rights pilot, three placements were blocked. One used the original recording directly, one kept it in a new mix, and the third inherited it through that mix. Two other edits looked like good candidates at first glance. One used the archive as a listening reference. The other used a newly performed version of the rhythm. Neither retained the original audio.

Finding the first placement is satisfying. Would you stop there? A reviewer needs the full set and a source they can check for each decision. I used that problem to test whether **Agentic Memory Cortex (AMC)** could bring the booking, recording and rights evidence together with less work for the agent. [Introduction to AMC](../introducing-agentic-memory-cortex/) explains the design.

## The Challenge

I gave each model ten questions about a fictional 50-document music-rights catalogue. The agent had to decide what could run, find every affected placement where the question asked for a complete set, and cite the evidence behind its answer. I compared direct Markdown search with retrieval through AMC, scoring factual accuracy and citation support separately. A follow-up direct-search run used three new questions on a harder, 155-document catalogue.

Why these questions? A shared title can hide different recordings, a draft can look like a valid licence, and one missing ownership share can affect more than one campaign. The tests also include simple lookups so you can see where the work really is: reading a field, following a chain of records, or deciding which source governs.

[Benchmarks Tests](../../benchmarks/) lists every Musicalio run and the exact questions, with what each one tests and why it matters.

## Several routes to truth... and we need them all

![A single question reaches the same open source book by matching an index card, grouping related concepts, and following references between documents.](../../../assets/amc/different-words.webp)

If you have a recording ID, by all means search for it. You might go straight to the delivery record. But what if all you have is a question about whether an edit uses the *original sound*? The delivery note might say the mix *retains two percussion hits* from an earlier export. A colleague could hear those two phrases and know they’re asking about the same piece of audio. Your agent needs a way to make that connection too.

**Semantic retrieval** helps find the passage about the percussion hits. The graph gives the agent somewhere to go next. A booking points to a specific edit, the edit points to a recording, and that recording might contain audio from an earlier one. AMC uses those links to find the source passages that explain what the edit actually contains and which licence applies. A track mentioned as a listening reference may turn up in the same search. Its presence in the final mix is a separate question, and the delivery record is where you can check it.

## Same answer, less to read

![The same researcher appears twice, with stacks of documents on one side and a small evidence packet beside an upside-down green check on the other.](../../../assets/amc/same-answer-inverted-check.webp)

I tried this with two very different setups. **GPT-6.2 Sol Medium** was hosted and ran at medium reasoning effort. **Qwen3.8 27B**, a 27-billion-parameter model, ran locally in four-bit precision with thinking disabled. The runtimes, caching and scheduling differed too. The comparison I care about is *each model against itself*.

Both worked through the same ten questions on a fictional catalogue of 50 documents, with a fresh session for each question. In direct search, the agent could search locally, read Markdown and use scripts. With AMC, it chose among four read-only operations and received a focused set of evidence with source references. It could correct a validation error once. The first successful lookup ended retrieval for that question. I scored **50 factual items** and checked the citation support for each.

| Model | Factual score, direct → AMC | Citation support, direct → AMC | Total model input | Median session time |
| --- | --- | --- | --- | --- |
| GPT-6.2 Sol Medium | 50/50 → 50/50 | 50/50 → 50/50 | 790,745 → 510,846 tokens (35% fewer) | 33.4 s → 20.7 s |
| Local Qwen 27B, with the revised AMC interface | 37/50 → 41/50 | 31/50 → 31/50 | 1,158,664 → 97,388 tokens (92% fewer) | 478.7 s → 82.0 s |

### How Sol got to 50/50

![A researcher traces a chain from the original tape through booking and edit records to a signed licence.](../../../assets/amc/sol-evidence.webp)

What did Sol actually do? On the archive-percussion question, it started with keywords and then read every placement order, locked cue sheet and recording delivery in the fixture. **That’s 25 files before the follow-up reads.** It traced the recording paths, checked the similar edits it needed to rule out and consulted the signed rights documents to establish why all three placements were blocked.

With AMC, one lookup resolved the archive recording, followed those dependencies and brought back all three affected edits, both exclusions and the passages that supported them. Across all ten questions, Sol kept its perfect factual and citation scores.

Qwen’s first AMC run scored **18/50 on facts**. Its original request on the archive question returned no rows. With the revised interface, it recovered all nine facts on that question and supported all five required citations. Across the ten questions, it covered more facts than it did with direct search, and its citation score held at 31/50. How the agent asks for evidence matters too.

### Why direct search misses things

![A researcher pauses over a possible match while an archivist compares waveform fragments from separate records. A thread links a booking record, an audio record and a signed licence.](../../../assets/amc/direct-search-evidence-chain.webp)

Search for the archive recording and you’ll probably find the placement that names it. Would you find the one that names only an intermediate mix? That dependency sits behind an *export alias* in another domain. Someone familiar with the recordings may recognize the alias. Everyone else has to trace the mix back to the original audio.

Then there are the near-matches. A cue sheet can mention the archive as a listening reference even when the edit contains none of it. An unsigned amendment can name the right recording and territory while the expired licence still governs the booking. Search can bring up both. It can also surface the document with the older terms. **Which one would you sign off on, and why?**

An answer can sound convincing and even be right while leaving the person who has to act on it unable to tell. The booking shows what’s scheduled. To check the rest, you may need an archivist to identify the audio and access to the signed agreement to see what it allows. AMC brings those sources together and keeps the evidence chain visible. The agent can cite the passage that supports each material claim, and the reviewer can follow the links, reproduce the conclusion and stand behind the decision. If something is missing, the answer can say exactly what remains unverified.

Sol worked through those problems in the larger Musicalio variant. It wrote a script to filter 26 booking rows and follow recording links inferred from the delivery notes. It found all eight affected placements in **13 commands and 96.9 seconds**, using about **301,000 input tokens**, including cached context.

### When the business links are missing

Imagine that the cue sheet gives you a filename and two ingest records use it. You’ll need the conform receipt to work out which recording actually made it into the edit. The same thing happens with the publishing reference and the batch membership. The answers emerge when you join records from different sources, and some links are genuinely unresolved.

I gave Sol unrestricted access to those **155 Markdown documents**, with AMC unavailable. It scored **43/47 (91.5%)** overall. It earned **29/29** on the seven unchanged questions and **14/18 (77.8%)** on the three exhaustive questions, recovering 14 confirmed matches with zero false inclusions. The four unresolved cases earned zero points and stayed in the denominator. Sol could do the joins itself, and the full suite took **1.60 million input tokens**, including cached input. The archive-audio question alone took about **120 seconds** and **515,077 input tokens**. [Experiment 010 and per-question results](../../benchmarks/010-sol-unrestricted-scattered-evidence/)

What happened when Sol could also consult AMC? It found the missing relationship that connected the recording used in Tin Horizon Archive 09 to the original station percussion. It recovered **all 15 confirmed matches**, with zero false inclusions. The original score rose to **44/47 (93.6%)**. A subsequent accuracy check with the complete canonical evidence confirmed the same set. The original setup was sufficient to test recovery of missing evidence, and a reliable efficiency comparison needs further work. [Accuracy follow-up](../../benchmarks/010-sol-unrestricted-scattered-evidence/#restoring-accuracy-with-amc)

### Why a smaller search matters

![An archivist selects a few sheets from a large music archive next to a studio timer.](../../../assets/amc/smaller-search.webp)

What would you put in front of a reviewer? For the archive question, I’d start with the bookings in scope, the recording paths and the signed terms that govern them. Bringing those pieces together first means the agent can spend more time checking the decision and less time reading its way to the relevant documents. That adds up when the same check comes round for dozens of bookings or when a local model has limited time and context.

In these runs, **Sol used 35% fewer input tokens**, kept both scores intact and went from **33.4 to 20.7 seconds** at the median. Qwen used **92% fewer input tokens** and covered **four more facts** with the revised interface. Total input includes cached and repeated input where the runtime reports it. Session time includes the full run.

Next I want to run both approaches on the larger catalogue under a fixed budget. Can AMC still find *every* affected placement, give the reviewer the evidence for each one and leave less to read? That’s the result I’m after.
