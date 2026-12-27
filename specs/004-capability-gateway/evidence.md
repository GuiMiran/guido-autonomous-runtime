# Verification — SPECTRA Capability Gateway
## Provenance and approvals
Origin: owner approved first-phase advisory capability access on 2026-12-27. Runtime base 98f19c540eb6b45f26d1f1d8779f958de45c3cb9; SPECTRA main 707be422acd8413bbb2f3f9e58f10238a4a2d145 confirmed via GitHub. Governing contracts: SPECTRA docs/ecosystem/AUTONOMY-MODEL.md and COMPONENT-CONTRACTS.md, Runtime INV-AI-001–007 and INV-SDD-001. No companion change required in SPECTRA because source documents are unchanged. GitHub returned source blobs 35603e9eb11f9035bdedec0099aefc4f27a291b0 and 0423f8f87e8c4c2fa7d898fcc07e050b019731f4; local Git object bytes match these blobs and registry SHA-256 values.
Spec Kit 1.5.1 pre-existing installed Codex skill scaffold used by builder: create-new-feature, resolve-template, clarify paths, setup-plan, setup-tasks, prerequisites and consistency check; no separate agent or independent reviewer ran those workflows. Spec first commit contains only planning Markdown. FR-001–006 each have mapped tasks, design and verification; no permission expansion. No unresolved material ambiguity. Scaffold excluded.

| Requirement | Invariant / AC | Task | Implementation / test | Local result |
|---|---|---|---|---|
| FR-001 | INV-AI-001 / AC-AI-011 | T002/003 | capability-catalog.js, server.js, policy.js / capability-gateway.test.js | PASS |
| FR-002 | INV-AI-007 / AC-AI-012/013 | T004/005/006 | server.js / capability-gateway.test.js | PASS |
| FR-003 | INV-AI-007 / AC-AI-013 | T005/006/007 | capability-catalog.js, server.js / capability-gateway.test.js | PASS |
| FR-004 | INV-AI-003 / AC-AI-012 | T004/005 | capability-catalog.js, server.js / capability-gateway.test.js | PASS |
| FR-005 | INV-AI-001/002/006 / AC-AI-014 | T002/004/006/007 | policy.js, server.js / capability-gateway.test.js and control-plane.test.js | PASS |
| FR-006 | INV-SDD-001 | T001/008 | spec, plan, tasks, evidence; harness/check-change.py | exact-head CI and independent review pending |

## Deterministic verification
- RED: original runtime, 10 new tests, 9 failed and 1 passed (2026-12-27). GREEN initial 10/10; added timeout-abort, tool-like output and combined prompt maximum tests. Existing and new autonomy suite: **40/40 passed** (13 new), Node v24.24.0, native node:test. Evaluation suite unchanged: **35/35 passed**. No reserved tests accessed.
- Authentic pinned Universal Test Architect bytes are an offline test fixture, copied from the exact matching Git blob for reproducibility, not a second catalog authority. Network/error tests are mocked; timeout test proves abort propagation.
- Negative cases include unknown ID/custom fields, unauthenticated catalog, idempotency conflict, digest mismatch, redirects, unavailable source, oversized response, network error, timeout, stale persisted descriptor, forbidden actions and tool-looking plan text. The initial skill is not executed and no model permissions added.

## Isolated real model smoke (not evaluation qualification)
Two synthetic prompts, actual local NVIDIA Nemotron 3 Nano 4B GGUF (SHA-256 527db2cf6c705d8fabb95693d038d9c06b4a2b0b8b0a4bbdbd01212d37242970), llama.cpp b13733, CPU 6 threads, context 2048, configured existing OpenAI-compatible adapter (max output 256 tokens). Actual gateway task HTTP and actual inference, source fetch injected from exact pinned Git blob bytes; **not live GitHub transport**. No private data, cloud inference, credentials or production access. Processes stopped after test.

| Capability | HTTP / task | Verified bytes / excerpt chars | Elapsed task | Output |
|---|---|---|---|---|
| spectra-sdd | 202 / completed | 15620 / 1200 | 35.075s | 256 tokens; ends mid-sentence |
| spectra-test-architect | 202 / completed | 3234 / 1200 | 34.555s | 256 tokens; advisory negative-test plan, evidence gaps |
Both events include task.submitted → task.running → capability.read → model.usage → task.completed; no tool execution. Both hit the output cap; first explicitly truncated, second not independently assessed. Completion is not PASS of quality, no claim of improvement or skill qualification. Local synthetic result snapshots and exact scratch script are in [verification](verification/); script captures the isolated workspace layout and source stubs, not a deployable CLI. Source transport live verification, calibrated evaluation, CI, independent review and deployment remain separate gates.
