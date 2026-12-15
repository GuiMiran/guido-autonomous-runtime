# Implementation plan — Change 002 (planning draft)

> DRAFT only. Spec Kit tooling has not been executed in this session. No implementation authorized until the three slash-command stages are run and their outcomes recorded.

## Proposed architecture

```text
Authenticated GUIDO API
  → Runtime policy + allowlisted MCP operation
  → Trusted snapshot materializer (pinned GastroFlow SHA + path manifest, SHA-256)
  → Isolated temporary workspace with .spectra/
  → Pinned SPECTRA CLI subprocess (`mcp --root`, stdio only)
  → Fixed tool call via independent MCP SDK client
  → Bounded untrusted structured data
  → Existing inference planner (no model tools)
  → JSONL task/audit metadata + explicit provenance
```

## Component boundaries
1. Keep the existing repository catalog behavior backwards-compatible. Introduce a separate operator-reviewed SPECTRA workspace manifest, not an arbitrary URL or list of files supplied by the request or the model.
2. Before writing files, verify Git tree metadata anchored to the full 40-char commit for every component of each exact allowlisted path: intermediate components must be trees and leaves regular-file blobs, never symlinks or submodules. Fetch bounded bytes from `raw.githubusercontent.com` only after that check, and verify they match both the pinned blob and the operator-reviewed SHA-256 manifest. Reject missing, inconsistent or unverifiable metadata, redirects and path traversal; do not follow repository content instructions.
3. Build a host-owned MCP stdio client. Use an independently verified official SDK; do not parse ad-hoc model-suggested JSON-RPC. A trusted orchestrator selects only the allowed tools and fixed arguments; the model sees the results as data only.
4. Subprocess execution by the trusted host is **new authority** compared with planning-only Runtime. Pin the SPECTRA executable artifact and all SDK, runtime and other executable inputs by operator-reviewed immutable digests, including their relationship to the approved SPECTRA revision. Verify them before spawn, fail closed on absent or mismatched pins, and prevent replacement between verification and use through reviewed immutable packaging or an equivalent mechanism. Explicitly review containment, working directory, environment, startup timeout, process limits and shutdown before enabling. The model must never spawn its own processes.
5. Present a compact evidence-first summary of `spectra_spec`, `spectra_invariants` and `spectra_gaps`. Respect the 512 KiB MCP server result cap and bound data additionally before model inference.
6. In the first release, keep the integration opt-in and disabled in deployed production. Test only locally or in a review environment. Record a separate deployment decision after the PR merges.

## Test strategy
- Mock fetches for approved commits/paths; assert exact request URLs, pinned tree modes and blob identities, and SHA-256 hashes.
- Real MCP subprocess over stdio in integration tests against an isolated fixture, using the official SDK client.
- Mutation/negative tests for path escapes, symlink or invalid tree metadata, missing or tampered executable/runtime/SDK pins, replacement after verification, over-limit content and results, tool injection, model prompt injection, timeout/crash and mismatched evidence SHA.
- Existing runtime API tests for no change in permissions, queue/idempotency and bearer auth.
- CI on exact PR HEAD; `cd autonomy && npm test`; GitHub change governance checker.
- Provide transparent evidence record; no invented external call or deployed verification.

## Change sequence
1. Run Spec Kit `/speckit.specify`, `/speckit.plan`, `/speckit.tasks` and replace this draft where needed.
2. Approve architecture and threats against SPECTRA ADR-0027 and Runtime INV-AI-001..006.
3. Implement snapshot materializer with negative tests.
4. Implement host-owned SDK client with negative tests.
5. Wire opt-in route/task metadata, then test in a safe staging runtime.
6. Review PR, merge only after mandatory checks. Production deploy is separate.

## Rollback
Keep the new adapter disabled by default; revert the adapter wiring/config if tests or security review fail. Existing repository planning remains unaffected. Never bypass source pinning or the owner review boundary to unblock a deploy.
