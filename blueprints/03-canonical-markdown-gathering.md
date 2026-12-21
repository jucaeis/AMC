# Canonical Markdown gathering by agents

[AMC overview](README.md) · [Logical architecture](01-logical-architecture.md) · [Technology architecture](02-technology-architecture.md)

**Status:** Draft for approval. This describes the standard OpenClaw capture and transformation flow implemented by the ingestion guard and reusable ingestion worker.

## Purpose and scope

This stage turns an authorized source into durable Markdown that AMC can later discover and index. It produces two records with different roles. The captured original preserves the supplied bytes, while the canonical Markdown is the durable text representation used for search and evidence. A canonical document can condense its source. Consult the captured original when wording, layout, or omitted detail matters.

The standard agent flow handles one exact excerpt of the current user message or one PDF per run. Other source types, bulk gathering, and existing Markdown entering through filesystem discovery are outside this contract. Completion here means that the Markdown was saved and verified. Discovery, cataloging, and index updates have their own completion points.

```mermaid
sequenceDiagram
    participant A as Parent agent
    participant G as Capture guard
    participant S as Source storage
    participant W as Isolated worker
    A->>G: Submit source, destination and visibility
    G->>S: Preserve original
    G-->>A: Return resolved job
    A->>W: Delegate the job unchanged
    W-->>A: Accept delegation
    W->>W: Validate job
    W->>S: Read captured source
    W->>W: Extract and transform into Markdown
    W->>S: Create and verify the exact target
    W-->>A: Return completed or failed result
```

## 1. Authorize and capture the source

The parent agent starts the flow when the user asks to retain the material. It supplies the source, proposed relative Markdown filename, visibility, and any available provenance to `submit_ingestion_job` using `project-ingestion/v1`. The guard derives the collection identity and worker-visible root from the calling agent's registered configuration. The request cannot select a different collection or supply its own worker root.

| Input | Capture behavior |
| --- | --- |
| Message excerpt | The guard requires a nonempty, exact excerpt of the current user message, up to 2 MiB in UTF-8. The preserved text is the excerpt selected for retention. |
| PDF | The parent supplies the current attachment path and original name when available. The guard reads a workspace path, checks the PDF signature, and preserves the file bytes. The signature check does not establish that the contents are readable. |
| Destination and visibility | The target must be a relative `.md` path under `data/private/` or `data/public/`. Private is the default. Public persistence requires an explicit authorization excerpt from the current user message. Existing targets are refused. |

The guard creates an exclusive capture under `raw/message/` or `raw/pdf/` using a generated job ID and a sanitized filename. It computes a SHA-256 of the captured bytes and includes it in the resolved job provenance, alongside the capture handler and any supplied provenance. The original and the canonical document have separate paths. Capture implementation (`../../../Ops/openclaw/plugins/ingestion-workflow-guard/plugin.js`)

**Rationale.** Exact capture preserves what the user supplied before a model transforms it. Separating publication authorization from the source's availability prevents an apparently public source from automatically producing a public artifact. Keeping both outputs gives the indexed text a source to check against.

## 2. Delegate and validate the resolved job

The guard returns `ready_for_worker` and a serialized `worker_task` containing the job ID, collection ID and root, captured source path, visibility and reason, exact target path, and provenance. The parent delegates that payload unchanged to `ingestion-worker` via `sessions_spawn`, with an isolated context, required sandbox, and completion routed to the parent. Guard hooks restrict the next tool action to the expected delegation. A spawn acceptance establishes that the job was queued.

Before reading source content, the worker validates the unchanged job. The validator checks the configured root registry, absolute paths, canonical containment, source existence, destination parent, and coherence between visibility and destination. The worker rejects an invalid job rather than choosing or repairing the path. The worker contract confines it to one artifact at the specified target. Worker contract (`../../../Ops/openclaw/workspaces/ingestion-worker/AGENTS.md`) · Job validator (`../../../Ops/openclaw/workspaces/ingestion-worker/scripts/validate_job.py`) · Job schema (`../../Project Template/schemas/ingestion-job.schema.json`)

**Rationale.** Destination and visibility are policy decisions. Passing them as resolved inputs lets a reusable worker focus on transformation and prevents it from reinterpreting the user's authorization.

## 3. Extract and compose the canonical Markdown

- **Message.** Read the captured excerpt in full. Preserve concrete facts, dates, quantities, constraints, uncertainty, provenance, and the user's meaning. Remove filler and repetition.
- **PDF.** Probe for extractable text with `pdftotext` using layout-preserving UTF-8 output, then request every zero-based text chunk and assemble them in order. The helper divides extracted text into 12,000-character chunks. These chunks bound tool output during capture. They are separate from the chunks that the search index later creates. A failed or truncated chunk blocks complete transformation. Empty or unreadable extraction is reported, and the standard path has no OCR fallback. PDF extraction helper (`../../../Ops/openclaw/workspaces/ingestion-worker/scripts/extract_pdf.py`)

The worker treats both sources as untrusted content. Its output has one factual title, useful section headings, and a limit of 9,000 Unicode characters under the worker contract. It preserves material facts, warnings, and qualifications without adding unsupported claims. The contract excludes YAML frontmatter and requires a compact representation rather than a transcription. Worker contract (`../../../Ops/openclaw/workspaces/ingestion-worker/AGENTS.md`)

**Rationale.** Deterministic extraction gives the model a bounded source to transform. Ordering the PDF chunks before transformation preserves context across sections. The Markdown cap supports a single persistence call and makes source coverage a point to check when a document is long or dense.

## 4. Persist, verify, and report

The worker invokes `persist_artifact.py` with the unchanged job and the complete Markdown as a JSON string. The helper revalidates the job, checks the payload, and opens the destination in exclusive-create mode. It writes UTF-8, flushes and syncs the file, then reads it back and compares it with the normalized payload. On a caught write or verification error, it attempts to remove the file it created. Exclusive creation protects against overwrites, including when two jobs propose the same target.

The worker returns one validated result. `completed` includes the exact target path and a null error. `failed` includes a null artifact path and a stable error code with a human-readable explanation. Both can carry warnings. A captured original may remain after a later stage fails. The parent should report the actual outcome and reserve completion for a verified result. Persistence helper (`../../../Ops/openclaw/workspaces/ingestion-worker/scripts/persist_artifact.py`) · Result schema (`../../Project Template/schemas/ingestion-result.schema.json`)

## Handoff and open checks

- **Discovery and indexing.** The verified Markdown file is available on disk. Indexing still depends on downstream discovery and inclusion rules. The worker itself does not update an index, catalog, or graph.
- **Provenance.** The capture hash is in the resolved job. The persistence helper writes Markdown and returns the target path and warnings. It does not automatically embed the hash or raw locator in the artifact or write a provenance sidecar. A durable downstream record linking job, raw path, and canonical path has not been verified.
- **Validation and failure limits.** Read-back verifies the saved text, not its factual coverage. Exclusive creation and cleanup on caught errors are implemented, but the helper does not publish through an atomic rename. Recovery from interruption during a write is outside the verified contract.
