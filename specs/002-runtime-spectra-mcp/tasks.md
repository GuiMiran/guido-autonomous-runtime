# Tasks — Change 002 (planning draft)

> These are **proposed** tasks, not executed Spec Kit tasks. Confirm through `/speckit.tasks` before implementation.

| ID | Task | Acceptance |
|---|---|---|
| T001 | Set up/run current GitHub Spec Kit; execute specify, plan, tasks and record actual output/provenance | AC-MCP-008 |
| T002 | Review trust boundaries, ADR-0027, runtime INV-AI-001..006 and operator-owned child-process grant | AC-MCP-002, AC-MCP-003, AC-MCP-008 |
| T003 | Freeze `GuiMiran/GastroFlow` source SHA, source paths and expected file SHA-256 manifests | AC-MCP-001 |
| T004 | Implement read-only snapshot materialization with pinned Git tree and blob verification, bounded fetches and temporary-root containment | AC-MCP-001 |
| T005 | Tests for tampered hashes, invalid Git metadata, absent/oversize files, redirects and path/symlink escapes | AC-MCP-001, AC-MCP-007 |
| T006 | Pin and verify SPECTRA executable, official MCP client SDK, runtime and other executable inputs; prevent replacement after verification and add bounded stdio start/stop, with negative tests | AC-MCP-002, AC-MCP-007 |
| T007 | Add fixed allowlist for spec/invariants/gaps; reject unknown tool names or arguments | AC-MCP-003 |
| T008 | Audit response digests and provenance; keep bounded data untrusted to model | AC-MCP-004, AC-MCP-005 |
| T009 | Wire explicit opt-in runtime method and retain existing task API behavior/idempotency | AC-MCP-006 |
| T010 | Real MCP SDK integration tests and adversarial regression tests | AC-MCP-007 |
| T011 | Run `cd autonomy && npm test`, governance checker and mandatory CI on exact SHA; record evidence | AC-MCP-007, AC-MCP-008 |
| T012 | Independent review, merge without bypass and independently decide on staging/production deployment | AC-MCP-008 |

## Unresolved
The tooling is not installed in the current execution environment and network access to clone/install it is unavailable. Runtime implementation **must not begin** until T001 is completed in a capable environment.
