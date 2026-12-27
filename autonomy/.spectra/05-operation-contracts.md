# Operation contracts
## POST /v1/tasks
Preconditions: Bearer owner token is valid; JSON body has nonempty goal <=4000 chars; pending workload <100.
Postconditions: 202 with UUID and queued status, or appropriate error. Submitted goal is persisted; audit stores goal hash.

## GET /v1/tasks
Preconditions: authenticated owner.
Postconditions: task metadata list without goals or plans.

## GET /v1/tasks/{id}
Preconditions: authenticated owner; UUID-shaped task ID.
Postconditions: task detail if known; 404 otherwise.

## Planner tick
Preconditions: queued task; no concurrent tick.
Postconditions: completed + bounded plan, or failed + generic error. Audit records event, never raw model output.

## Idempotent submission
Optional request header: `Idempotency-Key` (1–128 safe ASCII characters).
Same key and identical objective/repository returns HTTP 200 and the existing task ID, across restart.
Same key for a different objective/repository returns HTTP 409 without queueing.
Missing key retains the existing HTTP 202 behavior.

## Native Ollama planning
The trusted host calls the internal Ollama `/api/generate` endpoint.
The model may only return untrusted plan text. No code or tool calls are executed.
The native request limits CPU threads (1), context (1536) and output tokens (128).

## GET /v1/capabilities
Preconditions: authenticated owner.
Postconditions: metadata only: id, version, status, mode (advisory), repo, revision, path, sha256. No source fetch or inference.

## Capability-scoped POST /v1/tasks
Optional capability ID selects one immutable catalog descriptor. Other supported request fields: goal, repository, sourcePath. Unknown ID or extra fields on a capability-bearing request: 400. Same idempotency key with changed capability ID: 409. Stored descriptor must match current catalog before source retrieval; no arbitrary URLs or versions. The host checks a pinned document's SHA-256, with 20,000-byte stream cap and eight-second timeout; redirect, stale pin or retrieval failure: FAILED/CAPABILITY_READ_FAILED before inference. Verified provenance and excerpt length are recorded; model receives partial untrusted excerpts and a bounded objective. COMPLETED means only a plan was returned, never that a skill was executed or validated.
