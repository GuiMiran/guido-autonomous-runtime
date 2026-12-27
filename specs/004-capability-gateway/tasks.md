# Tasks: SPECTRA Capability Gateway
## Setup
- [x] T001 Freeze base and pin SPECTRA documents; commit planning Markdown first (FR-006).
## US1 — Discover (P1)
- [x] T002 [US1] Write failing catalog/auth tests in autonomy/test/capability-gateway.test.js (FR-001/005).
- [x] T003 [US1] Implement frozen metadata registry and authenticated catalog route in autonomy/src/capability-catalog.js, server.js, policy.js (FR-001).
## US2 — Ground task (P1)
- [x] T004 [US2] Write failing task selection, evidence, excerpt, idempotency and legacy tests in autonomy/test/capability-gateway.test.js (FR-002/004/005).
- [x] T005 [US2] Implement pinned task descriptor, bounded source and prompt, evidence and idempotency in autonomy/src/capability-catalog.js and server.js (FR-002/003/004).
## US3 — Fail closed (P1)
- [x] T006 [US3] Write failing negative HTTP and source tests (unknown, malformed, redirect, digest, size, timeout, restart mismatched pin, forbidden actions) in autonomy/test/capability-gateway.test.js (FR-003/005).
- [x] T007 [US3] Implement and verify failure handling, denial and no inference on failed retrieval in autonomy/src/capability-catalog.js and server.js (FR-003/005).
## Polish
- [x] T008 Run targeted and full autonomy suite; update affected SPECTRA layers, README, CHANGELOG and evidence.md; structural harness after commit (FR-006).
Dependencies: T001 → T002/T004/T006 (red before implementation) → T003/T005/T007 → T008. No independent review claimed by builder.
