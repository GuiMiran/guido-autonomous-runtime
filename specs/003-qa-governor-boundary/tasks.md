# Tasks: QA-Governor advisory boundary
## Setup
- [ ] T001 Freeze base and commit spec.md, plan.md, tasks.md only (FR-004).
## User story 1 (P1)
- [ ] T002 [US1] Write static regression in autonomy/test/qa-governor-profile.test.js; run red on original profile (FR-001/002/003).
- [ ] T003 [US1] Correct .github/agents/qa-governor.agent.md to no declared tools, advisory-only and fail-closed evidence semantics (FR-001/002).
- [ ] T004 [US1] Run narrow regression and autonomy npm test; preserve existing permission denials (FR-003).
## Polish
- [ ] T005 Add evidence.md, trace to #16 and pinned APM record, document limits and independent review (FR-004).
Dependencies: T001→T002→T003→T004→T005. No parallel file tasks; single independently testable story.
