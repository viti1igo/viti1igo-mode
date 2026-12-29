---
name: verification-swarm
description: Small lower-tier swarm (Sol, Terra, Claude Sonnet) cross-checks code, numbers and claims with disjoint briefs; aggregate provable findings. Stage 4.
---


# Verification swarm

Default swarm is small and lower-tier: Sol, Terra and Claude Sonnet
cross-checking each other with disjoint briefs — code correctness,
number tracing, data inventory, claim support, reproducibility from a
clean state. Calling other agent CLIs is an option for high-stakes
diversity (`agent-cli-combat`), never the default, and there is no spam.

Spawn approval gate: before spawning any model, present the roster —
how many agents, each model and exact version, its source/pool, its
task, expected quota cost — and wait for approval. A roster approved
for a run covers that run; changes need fresh approval. This protects
token limits.

Quota routing: Astra Max orchestrates and judges, it does not do
everything. Reading comprehension: Terra class. Execution and running
scripts: lower-tier models. Coding: Sol class. Heavy thinking: Astra.
Verification is the only default high-thinking spend: Opus and/or
Astra check the swarm's findings. No on-demand or API spend without
approval; exhausted pool stops the swarm and the report says so.

Each checker returns provable findings only, with file/line or run
evidence. Aggregate, deduplicate, rank by severity, fix root causes, and
rerun the affected checks. Report coverage honestly: what was attacked,
by which model and version, and what was not.
