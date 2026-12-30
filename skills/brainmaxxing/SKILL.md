---
name: brainmaxxing
description: Install and run brainmaxxing persistent memory in a project — a markdown Obsidian brain/ vault the agent reads at session start and writes to when it learns. Use to set up agent memory, reflect after a session, ruminate over history, or meditate to prune and evolve skills. Upstream poteto/brainmaxxing, MIT, vendored in vendor/brainmaxxing.
---

# Brainmaxxing (Stage 6 memory loop)

Stupid simple persistent memory: a markdown vault (`brain/`, also an
Obsidian vault) read at session start, written when something is
learned. Canonical loop skills in `skills/`: `brain`, `reflect`,
`ruminate`, `meditate`. Upstream originals, starter vault, hooks and
the `plan` / `review` skills live in `vendor/brainmaxxing/`
(poteto/brainmaxxing, MIT, Lauren Tan) — `plan` and `review` stay
vendored only, their generic names would collide with
`figure-it-out` and `code-audit` routing.

## Install into a project

1. Copy `vendor/brainmaxxing/brain/` to the project root as `brain/`
   (starter principles included; prune what does not fit, dated).
2. Copy `skills/brain`, `skills/reflect`, `skills/ruminate`,
   `skills/meditate` into the project skills hub; add vendor `plan` /
   `review` only if their triggers will not fight existing skills.
3. Merge `vendor/brainmaxxing/.claude/hooks/` + `settings.json` hook
   config (inject brain index at session start, rebuild index on
   `brain/` writes). Show the diff before merging; never overwrite
   existing settings blindly.
4. Append the brain instructions from
   `vendor/brainmaxxing/CLAUDE.md` to the project's `AGENTS.md` /
   `CLAUDE.md`: read relevant brain files first, write after
   mistakes, corrections and notable learnings, one topic per file,
   delete outdated notes.
5. If the project already has a docs vault (e.g. `docs/` +
   `obsidian_vault/`), do not create a second source of truth:
   point `brain/` at it or symlink, keep one canonical copy, and
   record the decision dated where the work lives.

## Run the loop

- Session start: read the brain index and files relevant to the task
  before re-deriving settled decisions (`brain`, plus `recall`).
- Session end, after a correction, or after a mistake: `reflect` —
  scan the conversation, write only what is worth remembering,
  dated, one topic per file, no personal or collaborator material
  beyond the project's scope.
- Occasionally (weekly/monthly): `ruminate` — mine past session
  transcripts for patterns `reflect` missed.
- When the vault has accumulated content: `meditate` — audit skills
  against the brain, prune stale notes, surface contradictions and
  unstated principles, propose skill improvements; human approves
  before skills change.
- Planning / review grounded in principles: vendor `plan` /
  `review`, named before use, alongside `figure-it-out` /
  `code-audit`, never silently replacing them.
