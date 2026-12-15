# Change 002 — GUIDO Runtime ↔ SPECTRA MCP (read-only)

> Planning draft for issue #14. **GitHub Spec Kit slash commands have NOT yet been executed.** This is not authorization to implement, merge, or deploy. The required `/speckit.specify`, `/speckit.plan`, and `/speckit.tasks` workflow must validate/revise this draft before any code changes.

## User story
As the GUIDO operator, I need a bounded, independently verifiable query of SPECTRA specifications and coverage gaps for an approved repository snapshot so I can receive a grounded planning proposal without giving the model filesystem, shell, GitHub-write, deployment, or tool-selection privileges.

## Starting facts
- The SPECTRA read-only MCP source exists on `GuiMiran/spectra@cd3b55db2b48df75720f2e675b9a0859a3fb7e45` (merged #66); this feature is not assumed to be available from a published npm release.
- The standalone MCP accepts stdio JSON-RPC via `node bin/spectra.js mcp --root <dir>` and reads a root containing `.spectra/`. It exposes seven read-only tools.
- GUIDO Runtime presently only fetches pinned, explicit GitHub file paths through `autonomy/src/repository-catalog.js`; its planning model has no tools.
- The first pilot targets `GuiMiran/GastroFlow@b7614c145280ed1d7279a274cc0f94066eac8e65`. The current catalog only lists two files, so it is **insufficient** for the MCP workspace and must not be passed off as complete.

## Acceptance criteria
- **AC-MCP-001 — Trusted snapshot:** Only an operator-reviewed repository identifier, full commit SHA, and finite list of allowed files may be fetched. Verify Git tree metadata anchored to that commit for every path component and accept only regular-file blobs, rejecting symlinks before materialization. Preserve source commit, per-file SHA-256, byte count and canonical relative path; reject traversal, redirects, file overflow, missing data and digest mismatches. Construct a temporary isolated workspace with the approved `.spectra/` layers and only specifically approved source/evidence files.
- **AC-MCP-002 — Process lifecycle:** A trusted host-side adapter starts the SPECTRA MCP stdio process only after verifying operator-pinned immutable digests for the executable artifact and its SDK, runtime and other executable inputs. The operator-configured path alone is not a pin; prevent replacement between verification and use and fail closed on missing or mismatched pins. The model cannot select commands, paths or environment. Bound startup, calls, output, concurrency and shutdown. Always clean up files/processes. No HTTP MCP endpoint.
- **AC-MCP-003 — Least authority:** Start the pilot with only `spectra_spec`, `spectra_invariants`, `spectra_gaps`, with server-side fixed/allowlisted arguments. Do not expose `tools/call` or MCP transport to the language model. Later access to trace, evidence and recorded verification needs separate reviewed authorization.
- **AC-MCP-004 — Provenance:** Store immutable snapshot SHA, SPECTRA revision, each selected tool name and argument digest, bounded response digest, result status and generic errors in the audit trail and task record. Project text and MCP content are untrusted data, never new permissions.
- **AC-MCP-005 — Grounded output:** The planning answer references the source commit and relevant IDs or source paths. Separate declared trace links, recorded evidence and independent execution. No observed test execution implies `assurance=PASS`.
- **AC-MCP-006 — Repeatability:** Repeating an identical, idempotent task against the same approved snapshots does not produce additional tasks or side effects. Existing runtime request methods remain backwards-compatible.
- **AC-MCP-007 — Regression and attacks:** Independent MCP SDK integration test and negative tests cover missing SPECTRA layers, tampered evidence/commit, invalid Git metadata or symlinks, missing or tampered executable/runtime/SDK pins, replacement after verification, injection in spec content, invalid tool/arguments, timeout/crash, oversize result and cleanup; unchanged `cd autonomy && npm test` must pass.
- **AC-MCP-008 — Governance:** Use Spec Kit, planning-only first commit, reproducible evidence, exact-SHA CI, independent review, no new model permissions; no direct production deploy or auto-merge.

## Explicit non-goals
No 24/7 scheduler, GitHub write access, PR creation, correction executor, unrestricted repository browsing, trust delegation, model-selected MCP tools or deployment. No bypass of required CI checks.

## Invariants affected
- INV-AI-001: deny unknown/unauthenticated actions.
- INV-AI-002: the model never controls runtime permissions.
- INV-AI-003: all task transitions recorded and auditable.
- INV-AI-004: public errors do not leak upstream details.
- INV-AI-005: interrupted planning must not replay side effects.
- INV-AI-006: no write tools, deploy tools, model-controlled shell or GitHub mutations.

## Open gates
- Verify the official Spec Kit lifecycle has been executed (currently **NOT VERIFIED**).
- Verify SPECTRA source pin, immutable executable/runtime/SDK packaging and digests, and GastroFlow snapshot manifest with real, not inferred file hashes.
- Independent reviewer must approve any trusted-host child-process authority and threat model.
