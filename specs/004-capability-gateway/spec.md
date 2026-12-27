# Feature Specification: SPECTRA Capability Gateway (read-only)
**Feature Branch**: `004-capability-gateway`
**Created**: 2026-12-27
**Status**: Draft
**Input**: Owner approves first-phase discovery and consultation of SPECTRA skills by GUIDO IA, with immutable provenance, SDD, evaluation and governance. No autonomous grants or execution.

## User Scenarios & Testing *(mandatory)*
### User Story 1 — Discover capabilities (P1)
An authenticated owner lists the operator-reviewed catalog, including capability ID, declared version, source revision, path, digest and advisory mode, without fetching or executing documents.
**Independent Test**: Authenticated GET lists exactly the two initial entries, unauthenticated GET returns 401, and the request triggers no retrieval or inference.
**Acceptance**: The catalog names SPECTRA SDD and Universal Test Architect (proposal), clearly distinguishing reference from executable tools.
### User Story 2 — Ground a planning task (P1)
An owner selects one catalog ID on a task, optionally with approved repository scope, and receives a bounded planning-only result attributable to exact source bytes.
**Independent Test**: Stub the pinned source with the authentic fixture bytes and the model with plan text; verify selected metadata, prompt boundaries, audit evidence and no extra calls. Repeat and conflict on idempotency key.
**Acceptance**: Only the selected document is retrieved, hashed and checked before one inference; partial excerpts are explicit; no capability preserves legacy behavior. No authority follows from returned text.
### User Story 3 — Fail closed (P1)
An owner receives a generic failure for unavailable, redirecting, oversized, mismatched or unreviewed sources, with no inference. Unknown or malformed selections and custom capability parameters are rejected. A queued task whose descriptor no longer matches the catalog fails before retrieval after restart.
**Independent Test**: Negative fixtures, malicious capability content, changed pin journal, unknown/unauthorized actions and attempted execution.

### Edge Cases
Missing capability keeps existing planning behavior; no arbitrary URLs, versions, tools, arguments or write operations. Repeated idempotent submissions retain original pinned task. Combined repository and skill context remain partial; no complete skill execution or compliance claim. Invalid body, network failure or missing source is not success.

## Requirements *(mandatory)*
- **FR-001**: Authenticated read-only catalog from a frozen operator registry with stable ID, version, advisory status, immutable commit, path and SHA-256; no runtime discovery of external sources.
- **FR-002**: Optional explicit capability ID on POST /v1/tasks, allowlisted and bound at submission; include it in idempotency conflicts and validate the persisted descriptor before retrieval. Reject extra fields on capability-bearing requests.
- **FR-003**: Host fetches only the pinned public raw file, refuses redirects, enforces 20,000-byte streaming limit and 8-second timeout, checks exact hash; any failure stops before inference with CAPABILITY_READ_FAILED. No user URL, code evaluation or tool dispatch.
- **FR-004**: A single bounded prompt (<= 2,900 characters) contains deliberately partial untrusted source excerpts and owner objective. Optional repository context remains approved and bounded. Persist source provenance and excerpt length; audit hashes/metadata only. Plan completion is not capability execution or verified improvement.
- **FR-005**: Preserve INV-AI-001–006, existing non-capability behavior, and fail-closed authorization; no model permissions, policy modification, self-grant, shell, mutation or deploy.
- **FR-006**: Trace acceptance to tests, source revision, related governance contracts and human review; no deployment or independent assessment claim.

## Success Criteria *(mandatory)*
- **SC-001**: Catalog and task contracts pass deterministic positive and negative tests.
- **SC-002**: Zero model calls on pin, hash, size, network, authorization or input failure; no source fetch for ordinary tasks.
- **SC-003**: All existing Runtime tests and structural harness pass; trace and exact-head review remain required.
- **SC-004**: Catalog can be extended by a reviewed registry change without changing the API or enabling execution.

## Clarifications
- Phase 1 is advisory read-only, no MCP server, tool execution, automatic acquisition, model routing, reproduction, reserved evaluation or release.
- One capability per task by authenticated owner selection; model output never selects a capability.
- Source is SPECTRA main 707be422acd8413bbb2f3f9e58f10238a4a2d145, verified through GitHub. Runtime base 98f19c540eb6b45f26d1f1d8779f958de45c3cb9. Universal Test Architect is explicitly a proposal.
