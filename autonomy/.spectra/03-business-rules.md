# Business rules
- BR-AI-001: Only an authenticated owner can submit, list and read tasks.
- BR-AI-002: Work is limited to planning text; the model cannot call external tools. The trusted host may retrieve only operator-pinned read-only repository or capability documents and invoke configured inference.
- BR-AI-003: If inference fails, task status is FAILED, never COMPLETED.
- BR-AI-004: An explicit administrator-approved future phase is required before adding side-effecting tools.
- BR-AI-005: The application does not expose the configured model server to the public Internet.
- BR-AI-006: Never put real credentials in Git, traces or model-generated content.
- BR-AI-007: Only an authenticated owner may select one reviewed advisory capability reference. Catalog entries do not authorize execution or self-granted permissions.
