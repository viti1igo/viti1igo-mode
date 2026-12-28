---
name: setup-viti1igo-mode
description: Configure models, pools, budgets and harness links for viti1igo-mode. Use once per machine.
---


# Setup

1. Detect harnesses: Codex, Claude Code, Cursor CLI, Antigravity.
2. Record in a small always-read rule: writing model, reviewer model,
   verification-spam model and pool, other-family checkers, budget rule
   (no on-demand/API spend without approval).
3. Check Cursor CLI: `cursor-agent --version`, `cursor-agent status`.
   Login is done by the human in the browser; never handle credentials.
4. Link skills from one hub into each harness; verify one skill loads in
   each. Report conflicts before deleting anything.
