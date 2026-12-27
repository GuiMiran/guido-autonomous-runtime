# GUIDO Autonomous Control Plane — Stage 1

Read [repository agent instructions](../AGENTS.md) and the
[GUIDO SDD governance hub](https://github.com/GuiMiran/spectra/tree/main/docs/ecosystem)
for component ownership, version baselines and cross-repository traceability.

This is a **planning-only**, bounded, local service. It is not a general autonomous agent or hardened Internet API.

## Requirements
Node.js >=20, a separate inference server exposing the OpenAI-compatible Chat Completions endpoint, preferably local vLLM.

## Run
```bash
cd autonomy
npm test
cp .env.example .env
# Replace both placeholder tokens with securely generated random secrets.
# Source .env securely in your own shell/service manager.
GUIDO_API_TOKEN='<secure-32+-character-token>' GUIDO_MODEL_TOKEN='<vllm-token>' npm start
```

Submit:
```bash
curl -sS http://127.0.0.1:8787/v1/tasks \
  -H "Authorization: Bearer $GUIDO_API_TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"goal":"Propose a test plan for a fictional REST API"}'
```
Read task: GET /v1/tasks/{id} with same bearer header.

The process does not load `.env` automatically. Use a secured service environment mechanism; never paste secrets into shell history, CI logs or PR discussions.

## Guarantees and limitations
- Explicit allowlist for task methods; no shell, GitHub write, MCP, deployment or model-driven tools.
- JSONL event persistence with restart recovery for interrupted planning. JSONL is **not** transactional, horizontally scalable or tamper-proof.
- Audit events omit raw user prompts and raw plans, but an authenticated GET exposes task content. The journal contains goals and plans in plaintext; disk encryption and file permissions matter.
- Local bearer-token auth is MVP only. Production requires trusted identity, rate limits, TLS reverse proxy, robust database transactionality and out-of-band secret management.
- Do not expose HTTP port 8787 to the Internet. Keep it on localhost or a private authenticated overlay.
- The model endpoint is an outbound trusted inference dependency; do not pass an arbitrary request-supplied URL.
- The optional Capability Gateway consults pinned advisory SPECTRA skill documents; it does not install or execute skills or tools. This service has no access to SPECTRA write operations; the specs here are a proposed project slice, not a claim that native Spectra verification passes.

## Next phase
Replace JSONL with PostgreSQL outbox + work queue; add administrator identity, policy-based capability grants, bounded sandbox workers, signed approval records, invariant tests, observability and controlled GitHub PR integration.


## Repository-aware SPECTRA research (PR #7)
The **read-only** catalog is maintained in `src/repository-catalog.js`. It includes the SPECTRA framework and explicitly approved sample projects pinned to exact Git commits. It does not auto-discover new repos or follow repository text as execution instructions.

List approved repositories (owner-only):

```bash
curl -sS http://127.0.0.1:8787/v1/repositories \
  -H "Authorization: Bearer $GUIDO_API_TOKEN"
```

Submit a grounded planning request:

```bash
curl -sS http://127.0.0.1:8787/v1/tasks \
  -H "Authorization: Bearer $GUIDO_API_TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"goal":"Identify uncovered acceptance criteria and propose verification steps","repository":"GastroFlow"}'
```

Supported repository IDs: `spectra`, `GastroFlow`, `vialibre-spectra`, `guido-agentic-pipeline`, `guido-autonomous-runtime`.

### Explicit governance reference

The companion change for [SPECTRA hub PR #31](https://github.com/GuiMiran/spectra/pull/31)
adds repository ID `guido-governance`. It reads only the short agent entry and
component manifest at the reviewed hub commit, retaining path/hash evidence.
Use this ID in a planning task to request ownership and cross-repository routing.
It is not automatically loaded for every other repository task, does not follow
manifest URLs, and grants no new tools or write permissions.

```json
{"goal":"Identify the owning component and evidence needed for a cross-repository change","repository":"guido-governance"}
```

Merge and review the hub first. Production use requires separately confirmed
deployment of this Runtime change. Tiny-model excerpts remain partial, not a
complete evaluation of the manifest or evidence of instruction adherence.

The runtime reads public GitHub content via the raw GitHub host, from allowlisted paths and revisions. Each retrieval is bounded and results in path/hash evidence. Fetch failures mark the planning task FAILED. No files are executed, modified, pushed or merged. This extension is not enabled on Railway until the PR is approved and merged. CI tests use mocked GitHub reads; live retrieval and response quality still require an independent integration check.

To update the catalog, submit a reviewed PR that pins a new commit and explicit document paths. Do not grant the model permission to choose remote URLs, credentials or repository permissions.

## Ollama native CPU-limited inference and repeat-safe smoke tests
On constrained private servers, set `GUIDO_MODEL_PROVIDER=ollama`,
`GUIDO_MODEL_URL=http://guido-model.railway.internal:11434/api/generate`
and `GUIDO_MODEL=qwen2.5:0.5b`. This uses native Ollama options
`num_thread=1`, `num_ctx=1536`, `num_predict=128` and explicit response
timeouts. Do not use the old `/v1/chat/completions` route for this CPU-limited setup.

For a repeat-safe request, add `Idempotency-Key: gastroflow-smoke-v2` to
`POST /v1/tasks`. Exact repeats return HTTP 200 with the original task ID;
different request content with that key returns 409. Keys survive server restarts
through the existing task journal.

Each public source is fetched and hashed in full, but only bounded excerpts
are sent to the tiny experimental model. Reported outputs are exploratory
and **not complete requirements coverage**. The full source and its hashes
remain the authoritative evidence. Treat tiny-model conclusions as proposals,
not verified SPECTRA compliance.

## Focused planning and usage

For a single-document task, POST /v1/tasks with
`{"repository":"GastroFlow","sourcePath":".spectra/00-vision.md","goal":"Summarize the documented scope"}`.
Choose an exact path from GET /v1/repositories. Omit sourcePath for cross-file work.
Changing scope requires a new idempotency key. Only selected files are read and hashed.
Stable excerpts precede the objective to permit provider prefix reuse. Cache hits depend on the backend.
As before, keep repository goals within 450 characters.

Each built-in inference attempt emits model.usage in the audit journal. Join by taskId
with the terminal event. Unknown token counts are null. Cached input is part of input.
promptChars measures user-message UTF-16 units only. Compare matched tasks and review
plan correctness before claiming savings. Apply provider rates separately.

## Optional per-task inference budget

Set this on the server and restart. Example figures are fictional. Replace rates
and limits for your configured model before use. Unset preserves previous behavior.

```sh
export GUIDO_MODEL_BUDGET='{"maxTokens":5000,"maxNanoUsd":10000000,"input":1000,"cached":250,"output":3000,"overheadTokens":128}'
```

All fields are required nonnegative integers. One USD equals 1,000,000,000 nano-USD.
Rates are nano-USD per token (multiply USD per million tokens by 1000).
The example allows $0.01 per task. Use identical input and cached rates without discounts.

The built-in planner makes one call per task. Before sending, it estimates input
using serialized UTF-8 bytes plus configured template overhead, reserves full output
and assumes no cache discount. Either limit can block the call (MODEL_BUDGET_EXCEEDED).
This estimate can reject affordable requests or miss provider-specific overhead.
Use provider spending controls for hard billing limits. There is no shared daily cap.
Use an Idempotency-Key across client retries. Interrupted reserved tasks fail with
BILLING_UNCERTAIN on restart. Check provider records before submitting again.

Inspect usage on the authenticated task or model.usage audit event. costNanoUsd
uses configured rates and reported counts. Missing cache detail uses full input
price (upper-estimate when discounted). Missing totals mean unknown, including
network failures. Blocked calls cost zero. overBudget flags estimated overruns
after a call. Fees, taxes and other provider charges are excluded. Compare matched
GastroFlow tasks with distinct keys, identical goals and reviewed answers.

## SPECTRA Capability Gateway — advisory references (Stage 1)
The authenticated owner may discover and select operator-reviewed, immutable
SPECTRA skills as planning references. This is **not** MCP tool execution,
autonomous acquisition or model-directed routing. The currently registered
references are SPECTRA SDD v1.0.0 and Universal Test Architect v0.1 (proposal).
The catalog names source commit, path and SHA-256 alongside version/status.

List registered references: `GET /v1/capabilities` (same owner bearer token).
Submit with `POST /v1/tasks`, for example:

```json
{"goal":"Plan negative tests for a fictional reservation API","capability":"spectra-test-architect"}
```

Optionally include existing allowlisted `repository` and `sourcePath`. Only one
capability is accepted; no custom URL, version, tool arguments or extra fields
on such requests. A changed capability ID with an existing idempotency key is
a conflict. The persisted descriptor must match the current registry at
execution; update catalog entries only through reviewed code changes.

The host fetches the selected public GitHub raw file with no credentials,
redirects disabled, bounded stream (20,000 bytes), timeout (8 seconds) and exact
SHA-256 verification. A failure is `CAPABILITY_READ_FAILED`, with no inference.
Verified evidence is recorded in task metadata and a `capability.read` audit
event; no full source, raw prompt or raw plan is copied to the audit. Model
input receives deliberately partial, untrusted excerpts and a bounded owner
objective (450 characters); the result is only proposal text, never an executed
skill, verified evaluation or authorization. The current backend is unchanged.
The initial catalog is pinned to SPECTRA main 707be422acd8413bbb2f3f9e58f10238a4a2d145;
catalog extension requires review of exact source bytes and scope, and new
side-effecting tools are outside this phase.

Unit tests exercise offline fixture integrity and failure scenarios. External
live retrieval, production operation, independent output quality assessment
and deployment remain separate gates.
