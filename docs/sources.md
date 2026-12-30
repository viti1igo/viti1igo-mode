# Sources and attribution (2026-12-28)

Structure and stage ideas were informed by, not copied from:

- pstack by Lauren Tan (poteto), in cursor/plugins, MIT:
  https://github.com/cursor/plugins/tree/main/pstack
  Entry skill `poteto-mode`, playbooks, principle skills, `how` / `why` /
  `teach`, `figure-it-out`, `show-me-your-work`, `architect`, `arena`,
  `interrogate`, `tdd`, verification and swarm skills.
- Video walkthrough: "Pstack: How a Cursor Engineer Ships Code With AI",
  https://www.youtube.com/watch?v=4wBVuj2an8E — six stages (plan, design,
  build, test, deploy, maintain); stage 1 is learning existing code first.
- ECC (affaan-m/everything-claude-code): large skill/agent toolbox; lesson
  taken here is to pick single skills deliberately, never install a whole
  pack blindly.
- Matt Pocock skills (mattpocock/skills): small composable process skills,
  grilling a plan before building, specs before tickets, TDD in slices.
- Brainmaxxing by Lauren Tan (poteto), MIT:
  https://github.com/poteto/brainmaxxing — persistent markdown
  Obsidian brain vault, reflect/ruminate/meditate learning loop,
  plan/review support skills, session hooks.
- Slide language: design system extracted from frames of Lauren Tan's
  "All Code Is Slop (Except Mine)" talk; no slide content copied.

All SKILL.md text in this repo is original writing for a research workflow.

## Licence table (verified 2026-12-28 from upstream LICENSE files)

| Source | Licence | Vendored | Notes |
|---|---|---|---|
| cursor/plugins pstack (Lauren Tan) | MIT | in-your-own-words, how, why, teach, figure-it-out, show-me-your-work, architect, arena, interrogate, tdd, swarm, create-verification-skill, maintain-verification-skill, blast-radius, benchmark-checklist, unslop, technical-writing | deslop is cursor-team-kit; original deslop skill kept |
| mattpocock/skills | MIT | grill-with-docs, grill-me, to-spec, tdd, research, handoff | |
| affaan-m/ECC | MIT | deep-research, verification-loop, eval-harness, agent-harness-construction, scientific-thinking-literature-review | single skills only |
| Yuan1z0825/nature-skills | Apache-2.0 | nature-writing, nature-figure, nature-statistics, nature-ref-verifier | figures4papers/gallery excluded, licence unclear |
| blader/humanizer | MIT | humanizer | |
| hardikpandya/stop-slop | MIT | stop-slop + references | |
| DietrichGebert/ponytail | MIT | ponytail, ponytail-review | |
| poteto/brainmaxxing (Lauren Tan) | MIT | brain, reflect, ruminate, meditate, plan, review, starter brain/ vault, hooks | added 2026-12-31, commit ec4d8e4; png excluded; plan/review vendor-only |

Install pointers for anything not vendored: use upstream repos directly
(`npx skills add <owner>/<repo>`), e.g. full pstack, full ECC, nature
figures4papers assets.
