# Implementation Plan: QA-Governor advisory boundary
**Branch**: `003-qa-governor-boundary` | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)
## Summary
Correct the profile declaration in-place to align with the existing planning-only Runtime. Add a static regression test without adding a role binding, inference, or authorization.
## Technical Context
Node.js 20+ existing autonomy test runner. Markdown profile front matter and guidance; no new dependencies, storage, runtime API or external service. Static and existing tests.
## Constitution Check
INV-SDD-001, INV-AI-001/002/006. No permissions expanded, no shell or dispatch, no actual release decision. First commit planning-only, tests first, exact source and independent review. APM remains NOT_EVALUATED and NOT_VERIFIED.
## Project Structure
`.github/agents/qa-governor.agent.md`, `autonomy/test/qa-governor-profile.test.js`, `specs/003-qa-governor-boundary/`.
## Design
Frontmatter `tools: []`. Advisory-only role with declared status PENDING/NOT_EVALUATED for invalid evidence, RECOMMEND_REVIEW or RECOMMEND_HOLD otherwise. No execution or writing. Explicit permission prohibitions and maintainer authorization. Static test validates these markers and no Bash/approval in frontmatter or output. Existing tests exercise real planning boundaries; do not claim independent agent execution.
