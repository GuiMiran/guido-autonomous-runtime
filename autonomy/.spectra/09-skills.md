# Skills
SKILL-PLAN-001: propose_plan(goal)
Inputs: validated goal text.
Outputs: bounded proposed plan.
Effects: trusted host invokes a single configured model endpoint and persists status.
External actions: no.

SKILL-CAP-001: consult_capability(capability, goal, optional repository)
Inputs: authenticated owner-selected catalog ID and bounded goal, optional existing approved repository scope.
Outputs: advisory plan with source provenance and explicit excerpt limits.
Effects: trusted host verifies exactly one public pinned SPECTRA skill document then invokes configured inference; stores metadata and plan.
External actions: bounded read only; no model tool dispatch, installation, automatic acquisition or permission granting.
