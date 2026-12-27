# SPECTRA-TRACE — proposed MVP mapping
| Requirement | Implementation | Verification |
|---|---|---|
| BR-AI-001, INV-AI-001 | src/policy.js, src/server.js | test/control-plane.test.js |
| BR-AI-002, INV-AI-002, INV-AI-006 | src/policy.js, src/server.js | test/control-plane.test.js |
| BR-AI-003, INV-AI-004 | src/server.js | test/control-plane.test.js |
| BR-AI-005 | localhost binding in src/server.js | Operational review pending |
| BR-AI-006 | .env.example | Secrets scanning pending |

| BR-AI-007, INV-AI-001, AC-AI-011 | src/capability-catalog.js, src/policy.js, src/server.js | test/capability-gateway.test.js |
| SKILL-CAP-001, WORKFLOW-CAP-001, INV-AI-007, AC-AI-012/013 | src/capability-catalog.js, src/server.js | test/capability-gateway.test.js |
| INV-AI-002/006, AC-AI-014 | src/policy.js, src/server.js | test/capability-gateway.test.js, test/control-plane.test.js |

Declared links are not proof of behavioural compliance. SPECTRA framework's native trace format and verification should be validated before claiming a passing SPECTRA gate.
