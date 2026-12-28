# Playbook: bug-fix

Reproduce first with runtime evidence, root-cause, fix the smallest thing, rerun the same reproduction, regression check, deslop.

Steps: todo list -> stage skills in order -> verification -> evidence report.

## Skill routing

- Reproduce: `tdd-research` failing check first; vendor `tdd`
  (pstack/mattpocock) for pure code bugs.
- Understand: `how-code-works`, `why-code-exists`, `commit-context` /
  `commit-history` when the bug arrived in a known commit.
- Fix small: `ponytail` smallest complete change; `deslop` after.
- Audit the fix: `code-audit` — `blast-radius` (what else moves),
  `interrogate` / `agent-cli-combat` hostile brief on the diff,
  `ponytail-review` simplicity last.
