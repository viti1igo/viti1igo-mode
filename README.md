# viti1igo-mode

A personal R&D plugin: rigorous research and code work with agents you can
actually verify. One entry skill routes a task to a playbook, then to small
skills. The goal is less output, with proof.

Like pstack and mattpocock/skills: a plugin repo containing vendored
third-party skills (MIT/Apache-2.0, attribution in `NOTICE.md`, licence
table in `docs/sources.md`, adaptations in `vendor/MODIFICATIONS.md`)
modified for a research workflow, plus original skills in `skills/`.

## Install

Cursor: `/add-plugin viti1igo/viti1igo-mode`, or add this folder as a local plugin.
Codex: `codex plugin marketplace add viti1igo/viti1igo-mode`, then install the plugin.
Claude Code: `claude plugin install viti1igo-mode` from a marketplace listing this repo,
or copy `skills/` and chosen `vendor/*/` skill folders into `~/.claude/skills`.
Any harness: copy `skills/` + chosen vendored skills into your skills hub and
symlink into Codex `~/.agents/skills`, Claude `~/.claude/skills`,
Antigravity `~/.gemini/config/skills`. Pick single skills; never install a whole pack blindly.
Codex global context: merge `docs/codex-global-agents.md` into
`~/.codex/AGENTS.md` (back up first, show the diff, never overwrite blindly).

## Use

Start non-trivial work with `/viti1igo-mode <task>`. It picks a playbook,
opens a todo list, names each skill before using it, and ends with evidence,
not adjectives.

## Stages

1. Plan — learn the code first: `how-code-works` -> `why-code-exists` ->
   `teach-it-simply`. Plan big or unattended work:
   `figure-it-out` -> `show-me-your-work`.
2. Design — settle the shape: `architect` -> `arena` -> `interrogate`.
3. Build — `tdd-research`, then `deslop` the diff.
4. Test — `create-verification-skill` -> `swarm` /
   `verification-swarm`; `blast-radius` -> `benchmark-checklist`;
   `interrogate` for hostile review. Vendored pstack originals in
   `vendor/pstack/`, plus `maintain-verification-skill`, `unslop`,
   `technical-writing`.
5. Deploy / report — `make-it-easy-to-review`: summary a busy reviewer
   can check without opening links, then babysit comments and conflicts.
   Report with `claim-ledger`, `research-writing`, `research-figures`,
   `research-statistics`, `slide-design`.
6. Maintain — no skills on the pstack map; here the memory/session
   skills (`remember`, `recall`, `lesson`, `recap`, `handoff`,
   agentmemory-*) and dated notes keep the next session honest.

## Model routing (defaults, override in setup)

- Writing code and pipelines: the strongest available coding model in the
  main harness (Codex/Astra class).
- Code review: an independent reviewer model (Opus class), never the author.
- Verification spam: Cursor CLI agents on the included first-party pool
  (Grok xhigh class) in parallel; a small number of other-family checkers
  (Opus / Astra class) for diversity.
- No on-demand or API spend without explicit approval. When a pool runs
  out, stop and report.

Run `/setup-viti1igo-mode` to record your models, pools, and budgets.

## Rules that never bend

- Name the skill before using it; if it is unavailable, say so.
- Every number in a report traces to a file, run, or ledger entry.
- Date every note; record tool versions and threshold choices where the
  work lives.
- Confirm exact scope before edits that span files, tabs, or folders.
- Public output carries no personal, collaborator, or project-management
  material. Sources are cited; commit messages stay plain.
- The human must be able to explain the science. AI is a tool, not an alibi.

## Skill index (2026-12-28)

Original stage skills in `skills/`: `viti1igo-mode` (router),
`setup-viti1igo-mode`, `how-code-works`, `why-code-exists`,
`teach-it-simply`, `figure-it-out`, `show-me-your-work`, `architect`,
`arena`, `interrogate`, `tdd-research`, `deslop`, `verification-swarm`,
`claim-ledger`, `research-workflow`, `research-writing`,
`research-figures`, `research-statistics`, `slide-design`,
`simplify-review`.

The owner's full local skills hub (55 entries) is now included in
`skills/` as the canonical local copies, grouped by purpose:

- Literature and reading: `nature-academic-search`, `nature-citation`,
  `nature-downloader`, `nature-literature-pipeline`, `nature-paper-card`,
  `nature-reader`, `nature-ref-verifier`, `literature-search`
- Writing and review: `nature-writing`, `nature-polishing`,
  `nature-response`, `nature-reviewer`, `nature-proposal-writer`,
  `nature-paper-to-patent`, `scientific-writing`, `humanizer`, `stop-slop`
- Figures, slides, data: `nature-figure`, `nature-image2ppt`,
  `nature-paper2ppt`, `nature-data`, `nature-experiment-log`,
  `nature-shared`, `scientific-visualization`, `lauren-tan-slide-design`,
  `impeccable`, `mermaid-theme` (plugin, no SKILL.md), `graphify`
- Statistics and domain science: `nature-statistics`,
  `statistical-reporting`, `hypothesis-formulation`, `biology-biopython`,
  `chemistry-rdkit`, `researchclaw`, `a-evolve`
- Memory and sessions: `agentmemory-agents`, `agentmemory-architecture`,
  `agentmemory-config`, `agentmemory-hooks`, `agentmemory-mcp-tools`,
  `agentmemory-rest-api`, `write-agentmemory-skill`, `memory-discipline`,
  `remember`, `recall`, `forget`, `lesson`, `recap`, `handoff`,
  `session-history`, `commit-context`, `commit-history`, `learned`
  (empty placeholder in the hub)
- Lookup: `prompt-lookup`, `skill-lookup` (prompts.chat registry)

Vendored in `vendor/` (not in the local hub): pstack stage skills,
mattpocock process skills, ECC research/verification skills, and
`ponytail` + `ponytail-review` for code simplification audits.
Duplicates between the hub and `vendor/` were removed; the local hub
copy in `skills/` is canonical.

Stage map check (2026-12-28): the video's stage 4 skills
(create-verification-skill, swarm, blast-radius, benchmark-checklist,
interrogate) are all in pstack (60 skills) and now vendored here.
thermo-nuclear-code-quality-review and the stage 5 PR skills
(make-pr-easy-to-review, babysit, fix-merge-conflicts, get-pr-comments)
are not in pstack; they belong to other Cursor plugins. Stage 5 is
covered here by the original `make-it-easy-to-review` adaptation.
