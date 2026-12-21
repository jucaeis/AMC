# Discovery of new knowledge assets

[AMC overview](README.md) · [Technology architecture](02-technology-architecture.md) · [Step 2: Obsidian exploration and controls](04-obsidian-exploration-and-controls.md)

**Status:** Draft for approval. This describes how the CocoIndex path identifies Markdown eligible for the agent-facing index.

## 1. Define the input and the trigger

Discovery starts with Markdown already saved on disk. An agent can create it through the canonical gathering flow, or it can arrive through an authorized editorial process. Either way, the discovery code evaluates the file's location and extension. The origin of the file, its presence in an Obsidian vault, and a successful capture receipt do not establish eligibility or search availability. Original PDFs and other binary assets need a Markdown representation before this path can pick them up. A raw message capture can also have a Markdown extension, so its placement and the inclusion patterns matter. [Canonical gathering](03-canonical-markdown-gathering.md) · Discovery code (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`)

An update invokes the CocoIndex app. The app loads its PostgreSQL configuration, verifies the configured model runtime, mounts Neo4j targets, and mounts one discovery component per enabled collection. The filesystem walk uses `live=False`, so the implementation enumerates eligible files during an update rather than keeping an AMC filesystem watcher running. The repository contains a script named `run_nightly_update.py`. It wraps the update command, and its filename alone does not establish the deployed schedule or the last successful run. App entry point (`../../../framework/cocoindex/src/second_brain_cocoindex/app.py`) · Update wrapper (`../../../framework/cocoindex/scripts/run_nightly_update.py`)

**Rationale.** Batch discovery gives each run a defined configuration and an auditable outcome. Separating file creation from discovery lets agents and people produce canonical notes without running indexing themselves.

## 2. Read the authoritative scope

The app fetches enabled rows from `pipeline_projects` and the global settings from `pipeline_config` in one repeatable-read, read-only PostgreSQL transaction. The rows are validated into one configuration snapshot for the update. Each collection carries a name, source root, default domain, and a nonempty list of `markdown_included_patterns`. The scope model rejects duplicates, blank entries, absolute patterns, and patterns containing a parent-directory segment. A missing source directory fails the collection's discovery component. Control-plane loader (`../../../framework/cocoindex/src/second_brain_cocoindex/control_plane.py`) · Discovery code (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`)

**Rationale.** The registry makes indexing scope explicit and keeps a single update from mixing configuration versions. Positive inclusion rules make the allowed corpus inspectable. A broad pattern can still include more than intended. For example, there is no separate sensitivity filter in the discovery function that automatically excludes a directory named `private`. That directory can be eligible if the configured patterns permit it. Agent retrieval authorization is a separate control. Discovery code (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`) · Evidence guard (`../../../Ops/openclaw/plugins/source-reading-guard/plugin.js`)

## 3. Walk, normalize, and filter

```mermaid
flowchart TD
    UPDATE["CocoIndex update"]
    SCOPE["Load enabled collections and validate configuration"]
    PRECHECK["Verify model runtime and mount graph targets"]
    WALK["Walk each configured source root recursively"]
    PATH["Resolve candidate to a contained relative path"]
    MATCH{"Markdown extension and explicit inclusion match?"}
    SKIP["Exclude candidate"]
    HANDOFF["Pass file and configuration to document processing"]
    ERROR["Report discovery failure"]
    UPDATE --> SCOPE --> PRECHECK --> WALK --> PATH --> MATCH
    PATH -->|invalid or escaping path| ERROR
    MATCH -->|no| SKIP
    MATCH -->|yes| HANDOFF
```

1. **Enumerate candidates.** The local filesystem connector walks the configured source root recursively and uses a matcher for `.md` and `.markdown`.
2. **Resolve the path.** The path helper resolves the root and the candidate before checking containment. The root itself is invalid as a file reference. A candidate resolving outside the root raises an error. Eligible paths are passed downstream in normalized, slash-separated, root-relative form.
3. **Apply the allowlist.** The function checks the extension again and uses Python's `PurePosixPath.match` to test the configured inclusion patterns. A file must match at least one pattern. Pattern behavior follows that API, so test representative direct and nested paths before relying on a pattern to define scope.
4. **Hand off the eligible set.** The component reports a discovered-file count, then maps the selected file handles into the memoized document processor. The discovered count includes eligible files seen in the run, including previously known files. It is not a count of new documents, completed classifications, or committed Neo4j writes. Discovery and processing handoff (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`) · Inclusion tests (`../../../framework/cocoindex/tests/unit/test_source_inclusions.py`)

**Rationale.** Matching extensions and configured paths answers whether a file is eligible without asking a model to classify it. A normalized relative path gives downstream processing a consistent locator across environments. The path is also part of CocoIndex document identity, so a move or rename can change that identity and requires downstream reconciliation. Document identity (`../../../framework/cocoindex/src/second_brain_cocoindex/identifiers.py`)

## 4. Distinguish discovery from a successful update

Each update enumerates the eligible set. The file processor is memoized so unchanged files can reuse prior processing when the cache applies. Updates to content or configuration can require reprocessing. The processor reads and parses text and performs semantic work after discovery. Those stages and the eventual graph reconciliation have their own failure modes. Even an eligible file with a discovered locator can fail to produce a searchable record. Discovery and memoized file processor (`../../../framework/cocoindex/src/second_brain_cocoindex/discovery.py`)

The update wrapper takes a non-blocking process lock. If another update holds it, the wrapper logs a skip and exits successfully without performing a second update. On a normal run, it streams output and treats the component-failure marker as a failure even if the child command exits with zero. Check the outcome and logs together when determining freshness. A discovered-file or per-file completion message alone does not confirm final graph state. Update wrapper (`../../../framework/cocoindex/scripts/run_nightly_update.py`)

| Observation | What to check |
| --- | --- |
| Saved note is absent from discovery | Confirm the enabled collection, registered root, extension, and exact root-relative allowlist match. |
| The update reports a skip | Check the run that already held the lock and its final result. |
| Discovery succeeds but retrieval cannot find a note | Check document processing, graph reconciliation, and the retrieval scope separately. |
| A file was moved, removed, or excluded | Check the next successful reconciliation and verify how the previous locator behaves. This review did not exercise removal or rename end to end. |
