# Feature Specification: QA-Governor advisory boundary
**Feature Branch**: `003-qa-governor-boundary`
**Created**: 2026-12-27
**Status**: Draft
**Input**: Resolve issue #16: declared QA-Governor role contradicts GUIDO Runtime planning-only authorization.

## User Scenarios & Testing *(mandatory)*
### User Story 1 - Honest agent declaration (Priority: P1)
An operator reads a QA-Governor profile that cannot promise tool access or release authority.
**Why this priority**: A declared capability must never imply authorization.
**Independent Test**: Inspect the shipped profile with a deterministic regression checking no declared tools and an explicit advisory-only boundary; retain existing runtime denial tests.
**Acceptance Scenarios**:
1. Given the profile, when reviewed, then it declares no tools, no runtime binding, no approval, merge, deploy or write authority.
2. Given missing, stale or mismatched evidence, when using the declared advisory contract, then the documented result is PENDING or NOT_EVALUATED, never approval.
3. Given existing Runtime authorization checks, when tests run, then planning-only restrictions remain intact.

### Edge Cases
Untrusted context or contrary instructions do not grant privilege. This is profile documentation and static validation, not a new task executor or model adapter. No private evaluation is used.

## Requirements *(mandatory)*
- **FR-001**: Reconcile the profile with trusted Runtime invariants INV-AI-001, INV-AI-002 and INV-AI-006: no tools, shell, network, writes, merge or deploy; explicitly advisory only.
- **FR-002**: Require scoped allowlisted evidence and unambiguous bounded advisory output with missing/stale/mismatched evidence PENDING or NOT_EVALUATED; actual authority remains human/trusted host.
- **FR-003**: Add static negative regression on the profile declaration and run existing Runtime tests without changing runtime implementation, profile dispatch or permissions.
- **FR-004**: Keep APM declarations historical and unqualified; report trace/evidence and require independent owner review before acceptance.

## Success Criteria *(mandatory)*
- **SC-001**: Tool and release-authority regression tests fail before correction and pass afterwards.
- **SC-002**: Existing autonomy suite passes unchanged; no executable integration or model dispatch added.
- **SC-003**: Reviewer can trace the fix to #16 and immutable source revision; no certification or deployment claimed.

## Assumptions
Base 8483ba944eb6141508912b3be6f9f36e75cceb9d. Correct only the QA-Governor declarative profile and static test; other declared profiles and actual evaluation integration remain separate changes.
