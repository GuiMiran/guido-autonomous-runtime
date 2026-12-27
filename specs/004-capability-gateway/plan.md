# Implementation Plan: SPECTRA Capability Gateway
**Branch**: `004-capability-gateway` | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary
Add an owner-selected, planning-only capability reference to the existing HTTP service and an authenticated catalog GET endpoint. Pin source identity and content hash; retrieve a single verified document; compose bounded advisory context; preserve task lifecycle and model adapter.

## Technical Context
Node.js >=20, native fetch, crypto, existing JSONL journal and node:test. Existing trusted inference, repository allowlist and owner bearer authentication. No dependencies, dynamic scripting, new service, model, credential or write tool. Tests offline with stubbed fetch and inference, plus checked Git object/source metadata.

## Constitution Check
INV-SDD-001, INV-AI-001–006. No model authority; authenticated read metadata only; selected source treated as untrusted data. First commit spec/plan/tasks and planning Markdown only; negative tests first; independent review and deployment separate. Respect SPECTRA AUTONOMY-MODEL and COMPONENT-CONTRACTS: A1 recommendation, never A2 execution.

## Project Structure
- autonomy/src/capability-catalog.js — frozen registry, metadata, streamed verified retrieval, bounded prompt.
- autonomy/src/server.js — task descriptor, integrity on restart, audit and authenticated catalog route.
- autonomy/src/policy.js — owner read-only catalog action.
- autonomy/test/capability-gateway.test.js — HTTP and unit tests, authentic source fixture referenced by Git blob and deterministic fake response; no live production.
- autonomy/.spectra/03,04,05,09,11,12 and README/CHANGELOG — contracts, limits, trace.

## Design and contracts
GET /v1/capabilities returns {capabilities:[{id,version,status,mode,repo,revision,path,sha256}]}. Metadata only. POST optional capability string selects catalog ID; extra fields rejected on such requests. Persist full descriptor, compare with current registry before retrieval on tick. Unknown selection returns 400 CAPABILITY_NOT_ALLOWLISTED. Same idempotency key and different selection returns 409. GET task shows pinned descriptor and verified evidence, no source content. Generic CAPABILITY_READ_FAILED on source error or stale descriptor; audit event task.failed; no inference. Verified source event capability.read contains taskId and evidence metadata including verified bytes and bounded excerpt length. Source request fixed HTTPS GitHub raw path; redirect error, no credentials, streaming byte cap and timeout. The prompt marks all capability and optional repository excerpts as untrusted and partial; goal limited to 450 chars for capability tasks. The model returns plan text only. Source content is not persisted; audit no raw prompt or plan. The existing journal cannot make a capability reference tamper-proof; local host remains trusted.

## Research and rollout
SPECTRA skills/SKILL.md at blob 35603e9eb11f9035bdedec0099aefc4f27a291b0 (v1.0.0), skills/universal-test-architect/SKILL.md at blob 0423f8f87e8c4c2fa7d898fcc07e050b019731f4 (v0.1 proposal). Both at confirmed main 707be422acd8413bbb2f3f9e58f10238a4a2d145; Git object bytes match source blobs and digest. Source describes a method, not runtime authority. Verify tests and harness; open reviewable PR only; no deployment.
