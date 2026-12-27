# Workflows
WORKFLOW-PLAN-001:
1. Authenticate request.
2. Validate goal and enqueue task.
3. Scheduler acquires queued task.
4. Request proposed plan from configured inference service.
5. Persist completed or failed state.
6. Record audit event.
7. Return task result to authenticated owner.

WORKFLOW-CAP-001 (optional within WORKFLOW-PLAN-001):
1. Owner lists metadata and submits one approved capability ID.
2. Persist descriptor and include ID in idempotency comparison.
3. Before any source retrieval, match descriptor to registry; retrieve and hash the one pinned document.
4. If invalid or unavailable, persist and audit FAILED; stop.
5. Record verified source evidence; compose bounded partial context (optionally with approved repository excerpt).
6. Inference returns advisory text only; persist and audit result as usual. No execution or self-approval.
