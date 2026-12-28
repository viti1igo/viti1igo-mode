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

## Stages — detailed skill map (2026-12-28)

Every skill in this repo is mapped below: stage -> task -> skill ->
when to use -> tool/model. `skills/` is canonical (original skills plus
the owner's full local hub); `vendor/` holds attributed third-party
originals. Name the skill before using it; if unavailable, say so.

### Stage 1 — Plan: learn the code, literature, and scope first

| Task | Skill | When | Tool / model |
|---|---|---|---|
| Explain how code works | `how-code-works` (orig. pstack `how`, vendor) | Before touching existing code/pipeline | Main harness |
| Find why it was built | `why-code-exists` (pstack `why`) | Thresholds, odd design choices | Main harness + git history |
| Explain your work simply | `teach-it-simply` (pstack `teach`) | Human must defend the science | Main harness |
| Architecture / file relationships | `graphify` | Whole-repo questions, graph exists | Main harness |
| Plan big / unattended job | `figure-it-out` -> `show-me-your-work` (also vendor/pstack) | Overnight, multi-unit work | Main harness, decision log |
| Grill a fuzzy plan | `grill-me`, `grill-with-docs` (vendor/mattpocock) | Scope unclear, docs exist | Main harness |
| Spec before tickets/code | `to-spec` (vendor/mattpocock) | Costly build, shared understanding | Main harness |
| Literature search | `nature-academic-search`, `literature-search`, `deep-research` + `scientific-thinking-literature-review` (vendor/ecc), `research` (vendor/mattpocock) | New question, systematic review, broad sweep | Main harness |
| Get full text lawfully | `nature-downloader` | Paper behind paywall, OA route | Main harness |
| Read a paper deeply | `nature-reader`, `nature-paper-card`, `nature-literature-pipeline` | One paper / a reading queue | Main harness |
| Citations for claims | `nature-citation` | Claim needs a source | Main harness |
| Hypothesis | `hypothesis-formulation` | Testable competing explanations | Main harness |
| Recall past decisions | `recall`, `session-history`, `recap`, `lesson`, `commit-context`, `commit-history` | Before re-deriving settled work | agentmemory |
| Find a skill / prompt | `skill-lookup`, `prompt-lookup` | Missing piece is a skill/prompt | prompts.chat registry |

### Stage 2 — Design: settle the shape, rival versions combat

| Task | Skill | When | Tool / model |
|---|---|---|---|
| Sketch types/contracts first | `architect` (also vendor/pstack) | Before writing code | Main harness (Astra class) |
| Rival designs, pick on evidence | `arena` (also vendor/pstack) | Costly/uncertain choice | 2–3 models, same inputs |
| Rival CLIs build, fourth judges | `agent-cli-combat` arena variant | Design choice worth real pool | Codex vs Claude vs Cursor CLI, judge = other family |
| Attack the design | `interrogate` (also vendor/pstack) | Before building on it | Other-family models |
| Research workflow frame | `research-workflow`, `researchclaw`, `a-evolve` | Analysis project / autonomous pipeline | Main harness |
| Harness construction | `agent-harness-construction` (vendor/ecc), `setup-viti1igo-mode` | New project/machine setup | Main harness |

### Stage 3 — Build: small, test-first, domain skills

| Task | Skill | When | Tool / model |
|---|---|---|---|
| Smallest complete change | `ponytail` (vendor, lite/full/ultra) | While writing any code | Main harness; lazy senior dev mode |
| Failing check first | `tdd-research`; `tdd` (vendor/pstack + mattpocock) | Pipeline stage, bug fix, pure code | Main harness |
| Bioinformatics | `biology-biopython` | Sequences, BLAST, phylogenetics | Main harness |
| Chemistry | `chemistry-rdkit` | Molecules, descriptors, fingerprints | Main harness |
| Strip AI junk from diff | `deslop`; `unslop` (vendor/pstack) for prose | After build, before audit | Main harness |
| Half the steps, same proof | `simplify-review` | Process feels agent-inflated | Independent reviewer |

### Stage 4 — Verify / audit: agents attack, numbers trace

| Task | Skill | When | Tool / model |
|---|---|---|---|
| Route the audit by fear | `code-audit` | Any "audit/review this code" | Router; see its table |
| Hostile correctness attack | `interrogate` | Diff/design/claim that matters | Other-family models |
| CLI combat (arena for verification) | `agent-cli-combat` | Before reporting; agreement feels too easy | Cursor CLI spam + Claude/Codex/Antigravity checkers, disjoint briefs |
| Parallel verification spam | `verification-swarm`; `swarm` (vendor/pstack) | Many failure classes at once | Cursor CLI, included first-party pool (Grok xhigh), `--trust` headless |
| Simplicity / quality audit | `ponytail-review` (vendor) | Over-engineering, harsh structural review (thermo-nuclear equivalent with `interrogate` structure brief) | Independent reviewer (Opus class) |
| What could this break | `blast-radius` (vendor/pstack) | Callers, downstream figures/claims | Main + checker |
| Sanity-check speed/scale numbers | `benchmark-checklist` (vendor/pstack) | Performance claim | Main harness |
| Build/keep a reusable checker | `create-verification-skill`, `maintain-verification-skill` (vendor/pstack) | App/pipeline checked repeatedly | Main harness |
| Eval / verification loop | `eval-harness`, `verification-loop` (vendor/ecc) | Agent output quality gates | Main harness |
| Claim-by-claim evidence | `claim-ledger` | Audit, manuscript, report | Main harness |
| Verify references | `nature-ref-verifier` | Before submission | Main harness |
| Mock peer review | `nature-reviewer` | Manuscript pre-submission | Independent model |

### Stage 5 — Report: writing, statistics, figures, slides

Writing chain, in order — science first, anti-slop last:

| Task | Skill | When | Tool / model |
|---|---|---|---|
| Draft manuscript sections | `research-writing` (router) -> `nature-writing` | Nature-style argument/sections | Main harness |
| IMRAD structure, reporting guidelines | `scientific-writing` | Academic manuscript | Main harness |
| Proposal / research plan | `nature-proposal-writer` | Grant, opening report | Main harness |
| Methods/docs in full detail | `technical-writing` (vendor/pstack) | Reproducibility, handover | Main harness |
| Polish / translate / tighten | `nature-polishing` | Existing prose, facts preserved | Main harness |
| Reviewer response | `nature-response` | Revision letter | Main harness |
| Data/code availability | `nature-data` | Submission statements, FAIR | Main harness |
| Paper -> patent draft | `nature-paper-to-patent` | Invention disclosure | Main harness |
| Shared nature references | `nature-shared` | Support package for nature-* | — |
| Remove AI tells | `humanizer` -> `stop-slop` -> `unslop` | Final pass only | Main harness |
| Hostile overclaim read | `interrogate` / `agent-cli-combat` overclaim brief | Before sending to supervisor/journal | Other family |
| Statistics for claims | `research-statistics`, `nature-statistics`, `statistical-reporting` | Effect sizes, uncertainty, APA reporting | Main harness |
| Publication figures | `research-figures`, `nature-figure`, `scientific-visualization` | One message, traced data, stats on figure | Main harness |
| Diagrams / design polish | `mermaid-theme` (plugin), `impeccable`, `graphify` | Flowcharts, UI/design critique | Main harness |
| Slides, whiteboard language | `slide-design`, `lauren-tan-slide-design` | White canvas, lowercase handwritten, one claim/slide | Main harness |
| Paper/image -> editable PPTX | `nature-paper2ppt`, `nature-image2ppt` | Rebuild slides as objects | Main harness |
| Reviewer-ready summary | `make-it-easy-to-review` | Report/PR a busy human checks without opening links; numbers inline | Main harness |
| Experiment log | `nature-experiment-log` | Dated run records | Main harness |

### Stage 6 — Maintain: memory, sessions, provenance

No skills on the pstack map; here memory keeps the next session honest.

| Task | Skill | When | Tool / model |
|---|---|---|---|
| Save / search memory | `remember`, `recall`, `forget` (confirm first) | Decisions, corrections | agentmemory |
| Lessons from corrections | `lesson`, `memory-discipline` | User corrects; session loop | agentmemory |
| Session resume / summary | `handoff` (skills/ + vendor/mattpocock variant), `recap`, `session-history` | Resume, "what did we do" | agentmemory |
| Commit provenance | `commit-context`, `commit-history` | Why is this line like this | git + agentmemory |
| Memory system itself | `agentmemory-agents`, `agentmemory-architecture`, `agentmemory-config`, `agentmemory-hooks`, `agentmemory-mcp-tools`, `agentmemory-rest-api`, `write-agentmemory-skill` | Install/configure/extend agentmemory | Main harness |
| Placeholder | `learned` | Empty in the local hub, kept as-is | — |

### Agent CLI combat — who attacks whom

The author never grades their own work. Defaults (override in
`setup-viti1igo-mode`); full rules in `skills/agent-cli-combat`:

| CLI | Headless call | Role | Pool rule |
|---|---|---|---|
| Cursor CLI | `cursor-agent --trust -p "<brief>" --model grok-4.7-xhigh-fast` | Spam attacker, parallel disjoint briefs | Included first-party pool; burn first |
| Cursor CLI other-family | `--model claude-opus-5-6-max` / `--model gpt-6.3-astra-max` | Diversity checker, 1–2 runs | Other-models pool at API rates; sparing |
| Claude Code | `claude -p "<brief>"` | Independent code reviewer (Opus class) | Subscription; never the author |
| Codex | `codex exec "<brief>"` | Rival builder, attacks by rebuilding | Subscription (Astra class) |
| Antigravity | `agy -p "<brief>"` (verify flag on machine) | Extra family, claims/documents | Subscription |

Rules: freeze the target, disjoint briefs per failure class,
provable findings only, attackers read-only, no author's conclusion
upfront, log date/CLI/model/brief/verdict. No on-demand or API spend
without explicit approval; exhausted pool stops that combatant and
the report says so.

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

The stage tables above are the index: every skill in `skills/` and
`vendor/` appears exactly where it is used. Original skills:
`viti1igo-mode` (router, 9 playbooks incl. `code-audit`),
`setup-viti1igo-mode`, stage skills `how-code-works`,
`why-code-exists`, `teach-it-simply`, `figure-it-out`,
`show-me-your-work`, `architect`, `arena`, `interrogate`,
`tdd-research`, `deslop`, `verification-swarm`, `agent-cli-combat`,
`code-audit`, `claim-ledger`, `research-workflow`, `research-writing`,
`research-figures`, `research-statistics`, `slide-design`,
`simplify-review`, `make-it-easy-to-review`.

The owner's full local skills hub (55 entries) is included in
`skills/` as canonical copies: 20 `nature-*`, 17 agentmemory/session,
9 AutoResearchClaw/domain, `humanizer`, `stop-slop`, `graphify`,
`impeccable`, `mermaid-theme`, `learned`,
`lauren-tan-slide-design`, `prompt-lookup`, `skill-lookup`.
Vendored in `vendor/`: pstack stage skills, mattpocock process
skills, ECC research/verification skills, `ponytail` +
`ponytail-review`, `nature-skills` licence. Duplicates removed; the `skills/` copy is canonical.
Attribution in `NOTICE.md`, licences in `docs/sources.md`, adaptations
in `vendor/MODIFICATIONS.md`.

Stage map check (2026-12-28): the video's stage 4 skills
(create-verification-skill, swarm, blast-radius, benchmark-checklist,
interrogate) are all in pstack and vendored here.
thermo-nuclear-code-quality-review and the stage 5 PR skills
(make-pr-easy-to-review, babysit, fix-merge-conflicts, get-pr-comments)
are not in pstack; they belong to other Cursor plugins. Their jobs are
covered here by `ponytail-review` + `interrogate` structure brief
(harsh review) and `make-it-easy-to-review` (reviewer-ready report).
