# Modifications (2026-12-28, brainmaxxing added 2026-12-31)

Vendored skills are kept close to upstream so updates stay easy. Adaptation
to this research workflow happens in the original router/playbooks
(`skills/viti1igo-mode/`), not by rewriting upstream text:

- Stage mapping: pstack in-your-own-words = Stage 1 playback gate
  (adapted original in `skills/in-your-own-words`: research playback,
  human confirmation, Vietnamese gloss); how/why/teach = Stage 1 learn-first; architect/
  arena/interrogate = Stage 2; tdd/deslop = Stage 3; swarm feeds
  verification-swarm with Cursor CLI agents on included pools, no API spend.
- Matt Pocock grill/to-spec run before pipeline builds; handoff at session end.
- ECC deep-research/verification-loop/eval-harness are opt-in single skills,
  never a whole-pack install.
- nature-writing/figure/statistics/ref-verifier are the writing/figure/
  statistics/ref-check layer; figures4papers + gallery assets removed
  (licence unclear), install from upstream if needed.
- humanizer + stop-slop run after drafting, facts unchanged.
- ponytail/ponytail-review = code-audit simplification pass.
- brainmaxxing (2026-12-31): upstream kept verbatim in
  `vendor/brainmaxxing/` (png excluded). Canonical copies of
  brain/reflect/ruminate/meditate in `skills/`; plan/review stay
  vendor-only so their generic triggers do not collide with
  figure-it-out / code-audit. Original `skills/brainmaxxing` router
  adapts install to this workflow: one source of truth (symlink to
  an existing docs/obsidian vault, never a second copy), dated
  notes, human approval before meditate changes skills.
- Model routing, dated notes, claim ledger, explain-the-science rules are
  original additions in `skills/`.
