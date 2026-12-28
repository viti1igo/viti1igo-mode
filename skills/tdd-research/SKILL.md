---
name: tdd-research
description: Write the failing check first, then make the pipeline or fix pass it. Stage 3 build.
---


# TDD for research

Before code, write the check that would prove the result wrong: expected
counts, invariants, a known-answer slice, a reproduction of the bug. Run
it, watch it fail for the right reason, then implement the smallest thing
that passes. Tests assert behaviour and numbers, not implementation
details. Keep the check in the repo so the next run inherits it.
