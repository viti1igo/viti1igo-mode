# Codex global context snippet

Merge this into `~/.codex/AGENTS.md` so every Codex session, in any
project, starts from the same rules. Back up the file first, show the diff,
and keep anything already there that does not conflict.

```markdown
## viti1igo-mode (global)

- For non-trivial research or code work, use the viti1igo-mode workflow:
  plan (learn code first), design (settle the shape), build small,
  verify with independent agents, report with numbers.
- Stage 1 skills: how-code-works, why-code-exists, teach-it-simply;
  for big or unattended work: figure-it-out, then show-me-your-work
  (log every decision, dated).
- Stage 2: architect (sketch types/interfaces first), arena (rival
  versions, pick on evidence), interrogate (other models attack the diff).
- Stage 3: tdd-research (failing check first), deslop (strip AI junk
  from the diff before calling it done).
- Name the skill before using it. If a named skill is unavailable, say so
  instead of improvising silently.
- Quota-first model routing: Astra Max orchestrates and judges, it does
  not do everything. Reading comprehension: Terra class. Execution and
  running scripts: lower-tier models. Coding: Sol class. Heavy
  thinking: Astra. Verification is the only default high-thinking
  spend: Opus and/or Astra.
- Default swarm is small and lower-tier: Sol, Terra and Claude Sonnet
  cross-checking each other. Calling other agent CLIs is an option,
  not the default. Before spawning any model, present the roster
  (count, model + exact version, source/pool, task, expected quota)
  and wait for approval; roster changes need fresh approval.
  No on-demand/API spend without approval.
- Every reported number traces to a file, run log, or claim-ledger entry.
  Date notes; record tool versions and thresholds where the work lives.
- Confirm exact scope before edits spanning files/tabs/folders. Answer
  placement questions before moving files. Never send, publish, or push
  without explicit approval of the exact scope.
- Explain research and code in simple language first: what problem, then
  mechanics, then where to check it yourself.
- Public repos: no personal/collaborator/project-management material,
  cite data and code sources, plain dated commit messages.
```

## Apply prompt (paste into any Codex session)

```text
Merge the viti1igo-mode global snippet from docs/codex-global-agents.md
into ~/.codex/AGENTS.md. Back up the current file with today's date first.
Show me the exact diff before writing. Keep existing non-conflicting
rules; list any conflicts instead of resolving them silently. After
writing, read the file back and confirm the section exists exactly once.
Do not change any project files.
```
