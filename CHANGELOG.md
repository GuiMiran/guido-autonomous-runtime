# Changelog

## [Unreleased]
- Add owner-selected SPECTRA advisory Capability Gateway with immutable source pins, bounded hash-verified context and audit evidence; no executable tools or new model permissions.
- Reconcile QA-Governor declaration with advisory-only planning and no tools; no runtime binding or release permission added.
- Remove the historical .NET demo (src/, tests/, committed build output and TestResults, solution file, demo auth specs and its docs). CI now runs the unit tests of the two live Node modules, autonomy and evaluation.
- Add root AGENTS navigation to the SPECTRA governance hub and an explicit,
  commit-pinned guido-governance context entry; no automatic trust or write authority.
- Estructura inicial del runtime agentic creada
- Definidos los 6 agentes base: orchestrator, spectra-curator, guido-planner, builder, test-engineer, qa-governor, self-healer
- Añadido GUIDO Autonomous Agent y GUIDO Pipeline Agent
- README ampliado con arquitectura, flujo, diagrama y referencias a guido-sdd-engineering-stack y spectra
- Pipeline agentic documentado y alineado a SDD
- Ejemplo de SELF-HEAL LOOP y ciclo completo Spec → Deploy
- Plantillas .agent.md para todos los roles principales
- Matriz de trazabilidad y planes de ejecución/calidad para auth
- Integración recomendada con Azure DevOps, Selenium, Allure, Newman

## [0.1.0] - 2026-03-24
- Release inicial: estructura base, agentes, pipeline, specs, tests y documentación
