---
name: setup-viti1igo-mode
description: Configure models, pools, budgets and harness links for viti1igo-mode. Use once per machine.
---


# Setup

1. Detect harnesses: Codex, Claude Code, Cursor CLI, Antigravity.
2. Record in a small always-read rule: orchestrator (Astra Max),
   reading model (Terra class), coding model (Sol class), execution
   models (lower tier), verification models (Opus/Astra), default
   swarm (Sol/Terra/Sonnet cross-check), optional other CLIs, pools,
   and budget rule (spawn approval gate; no on-demand/API spend
   without approval).
3. Check Cursor CLI: `cursor-agent --version`, `cursor-agent status`.
   Login is done by the human in the browser; never handle credentials.
4. Link skills from one hub into each harness; verify one skill loads in
   each. Report conflicts before deleting anything.
5. Optional per project: `brainmaxxing` persistent memory — install
   the `brain/` vault, loop skills and hooks from
   `vendor/brainmaxxing/`; symlink to an existing docs vault instead
   of creating a second source of truth.
