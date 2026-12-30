# viti1igo-mode

hi, i'm [@viti1igo](https://x.com/viti1igo). this is how i do research
with coding agents.

i kept collecting skills. a folder here, a plugin there, some prompt i
liked on a tuesday and forgot by friday. the work still came out uneven.
an agent would write a pipeline i could not explain, or a paragraph that
sounded sure of itself and traced back to nothing. so i put the whole
setup in one repo and made the rules explicit.

the shape comes from pstack and mattpocock/skills. i took the skills i
actually use, changed them for research work, and kept the originals in
`vendor/` with attribution in `NOTICE.md` and licences in
`docs/sources.md`. my own skills live in `skills/`, next to the full
local hub i work from every day. `vendor/MODIFICATIONS.md` says what i
changed and why.

one entry skill, `/viti1igo-mode`, routes a task to a playbook. the
playbook picks small skills and names each one before it runs. i want
less output than agents usually give me. i want output i can check.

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

i start anything non-trivial with `/viti1igo-mode <task>`. it picks a
playbook, opens a todo list, and names each skill before using it. the
run ends with evidence. if a result cannot point at a file, a run log,
or a ledger entry, i treat it as a draft, however confident it sounds.

## Stages: detailed skill map (2026-12-28)

i work in six stages. first i learn the code and the literature before i
touch anything. then i settle the shape of the thing, sometimes by
letting rival versions fight it out. i build small, with a failing check
first. i verify by sending other agents at the result, because the
author grading their own work has never once convinced me. then i write
it up, and the memory skills keep the next session from re-deriving what
i already settled.

every skill in this repo sits in the tables below: stage, task, skill,
when i reach for it, and which tool runs it. `skills/` is canonical.
`vendor/` holds the third-party originals. name the skill before using
it. if it is unavailable, say so out loud.

### Stage 1 — Plan: learn the code, literature, and scope first

| Task | Skill | When | Tool / model |
|---|---|---|---|
| Restate task/problem/plan, get confirmation | `in-your-own-words` (orig. pstack, vendor) | First step of any non-trivial task, before acting | Main harness, human confirms |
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
| Rival versions build, judge decides | `arena`; `agent-cli-combat` arena variant (optional) | Design choice worth real pool | Default: lower-tier models (Sol/Terra/Sonnet), approved roster; other CLIs only if approved |
| Attack the design | `interrogate` (also vendor/pstack) | Before building on it | Lower-tier cross-check by default; high-thinking only for hard calls |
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
| Hostile correctness attack | `interrogate` | Diff/design/claim that matters | Sol/Terra/Sonnet cross-check; Opus/Astra verification for high stakes |
| CLI combat (optional, not default) | `agent-cli-combat` | High stakes; agreement feels too easy; roster approved | Other CLIs only when approved; default swarm is lower-tier |
| Small verification swarm | `verification-swarm`; `swarm` (vendor/pstack) | Several failure classes at once | Default Sol/Terra/Sonnet cross-check, approved roster first |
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
| Hostile overclaim read | `interrogate`; `agent-cli-combat` overclaim brief (optional) | Before sending to supervisor/journal | Lower-tier first; Opus/Astra for final verification |
| Statistics for claims | `research-statistics`, `nature-statistics`, `statistical-reporting` | Effect sizes, uncertainty, APA reporting | Main harness |
| Publication figures | `research-figures`, `nature-figure`, `scientific-visualization` | One message, traced data, stats on figure | Main harness |
| Diagrams / design polish | `mermaid-theme` (plugin), `impeccable`, `graphify` | Flowcharts, UI/design critique | Main harness |
| Slides, whiteboard language | `slide-design`, `lauren-tan-slide-design` | White canvas, lowercase handwritten, one claim/slide | Main harness |
| Paper/image -> editable PPTX | `nature-paper2ppt`, `nature-image2ppt` | Rebuild slides as objects | Main harness |
| Reviewer-ready summary | `make-it-easy-to-review` | Report/PR a busy human checks without opening links; numbers inline | Main harness |
| Experiment log | `nature-experiment-log` | Dated run records | Main harness |

### Stage 6 — Maintain: memory, sessions, provenance

pstack leaves this stage empty. i filled it with memory skills, because
my sessions kept forgetting decisions i had already made. since
2026-12-31 that includes brainmaxxing (poteto/brainmaxxing, MIT): a
markdown Obsidian `brain/` vault the agent reads at session start and
writes to when it learns, with a reflect / ruminate / meditate loop.
canonical loop skills are in `skills/`, upstream originals, starter
vault and hooks in `vendor/brainmaxxing/`.

| Task | Skill | When | Tool / model |
|---|---|---|---|
| Save / search memory | `remember`, `recall`, `forget` (confirm first) | Decisions, corrections | agentmemory |
| Lessons from corrections | `lesson`, `memory-discipline` | User corrects; session loop | agentmemory |
| Session resume / summary | `handoff` (skills/ + vendor/mattpocock variant), `recap`, `session-history` | Resume, "what did we do" | agentmemory |
| Commit provenance | `commit-context`, `commit-history` | Why is this line like this | git + agentmemory |
| Persistent brain vault + learning loop | `brainmaxxing` (router/install), `brain`, `reflect`, `ruminate`, `meditate`; `plan`, `review` (vendor/brainmaxxing only) | Project memory setup; session end / correction (`reflect`); periodic history mining (`ruminate`); vault + skill audit (`meditate`) | Main harness, Obsidian |
| Memory system itself | `agentmemory-agents`, `agentmemory-architecture`, `agentmemory-config`, `agentmemory-hooks`, `agentmemory-mcp-tools`, `agentmemory-rest-api`, `write-agentmemory-skill` | Install/configure/extend agentmemory | Main harness |
| Placeholder | `learned` | Empty in the local hub, kept as-is | — |

### Agent combat — who attacks whom

i never let the author grade their own work. but combat is not the
default and it is not spam. the default swarm is small and lower-tier:
Sol, Terra and Claude Sonnet cross-checking each other with disjoint
briefs. calling other agent CLIs (Cursor, Claude Code, Codex,
Antigravity) is an option i approve for high-stakes diversity, not a
reflex. full rules live in `skills/agent-cli-combat`.

before anything spawns, i approve the roster: how many agents, each
model and exact version, its source and pool, its task, and what it
should cost. a roster approved for one run covers that run. changing
the count, model, version or source means asking again. that gate is
what protects my token limits.

my rules for a fight: freeze the target first. give each attacker a
different failure class to hunt. findings need proof. attackers stay
read-only and they do not get my conclusion upfront. log the date, CLI,
model, brief, and verdict. i do not spend on-demand or API money without
saying so explicitly. when a pool runs out, that combatant stops and
the report says so.

## Model routing (defaults, override in setup)

quota first. Astra Max orchestrates; it does not do everything itself.
it breaks the task down, hands each piece to a model that fits, and
judges what comes back. reading comprehension goes to a lower-tier
model, Terra class. execution and running scripts go to lower-tier
models too. coding goes to Sol class. Astra itself is for heavy
thinking and hard design calls. Opus and Astra high-thinking quota is
spent on verification, because that is where being wrong costs me.

| Work | Default model tier |
|---|---|
| Orchestration, decomposition, judging | Astra Max |
| Reading comprehension, summarising, inventory | Terra / lower tier |
| Execution, running scripts, mechanical transforms | Sol / Terra / Sonnet |
| Coding | Sol |
| Heavy thinking, hard design decisions | Astra |
| Verification (the high-thinking spend) | Opus and/or Astra |
| Default cross-check swarm | Sol + Terra + Claude Sonnet, small, approved roster |
| Other agent CLIs | Optional only, approved roster, high stakes |

run `/setup-viti1igo-mode` to record your own models, pools, and budgets.

## Rules that never bend

- name the skill before using it. if it is unavailable, say so.
- every number i report traces to a file, a run, or a ledger entry.
- date every note. record tool versions and threshold choices where the
  work lives, not in my head.
- confirm the exact scope before edits that span files, tabs, or folders.
- public output carries no personal, collaborator, or project-management
  material. cite sources. keep commit messages plain.
- i have to be able to explain the science myself. the agent is a tool.
  it is not an alibi.

## Skill index (2026-12-28, brainmaxxing added 2026-12-31)

The stage tables above are the index. every skill in `skills/` and
`vendor/` appears where i use it. Original skills:
`viti1igo-mode` (router, 9 playbooks incl. `code-audit`),
`setup-viti1igo-mode`, stage skills `in-your-own-words`,
`how-code-works`,
`why-code-exists`, `teach-it-simply`, `figure-it-out`,
`show-me-your-work`, `architect`, `arena`, `interrogate`,
`tdd-research`, `deslop`, `verification-swarm`, `agent-cli-combat`,
`code-audit`, `claim-ledger`, `research-workflow`, `research-writing`,
`research-figures`, `research-statistics`, `slide-design`,
`simplify-review`, `make-it-easy-to-review`.

My full local skills hub (55 entries) is included in
`skills/` as canonical copies: 20 `nature-*`, 17 agentmemory/session,
9 AutoResearchClaw/domain, `humanizer`, `stop-slop`, `graphify`,
`impeccable`, `mermaid-theme`, `learned`,
`lauren-tan-slide-design`, `prompt-lookup`, `skill-lookup`.
Vendored in `vendor/`: pstack stage skills, mattpocock process
skills, ECC research/verification skills, `ponytail` +
`ponytail-review`, `nature-skills` licence, and brainmaxxing
(brain/reflect/ruminate/meditate canonical in `skills/`,
plan/review + starter vault + hooks vendor-only). Duplicates removed; the `skills/` copy is canonical.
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

find me on X: [@viti1igo](https://x.com/viti1igo). if a skill here
saves you an afternoon, tell me which one.
