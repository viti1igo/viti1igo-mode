---
name: in-your-own-words
description: Before acting, restate the task, problem, and plan in your own words and get the human's confirmation. Stage 1, first step of any non-trivial task. Adapted from pstack in-your-own-words (MIT, Lauren Tan; original in vendor/pstack/).
---

# In your own words

Catch the misunderstanding in one sentence now, or pay for a whole
rework later. Before touching code, data, or a document, play the task
back in your own words. No tools, no edits, no runs until the human
confirms the playback.

## The playback

Five short blocks, plain words, no jargon without a gloss:

1. **Problem** — what is actually being solved, and why it matters.
   The science first: what question, what would count as an answer.
2. **Goal / deliverable** — the exact artefact: file, figure, table,
   number, decision. Name where it lands (which folder, tab, repo).
3. **Plan** — the steps in order, each one line, naming the skill
   that runs it (`how-code-works`, `verification-swarm`, ...).
4. **Constraints** — what must not change: original data read-only,
   scope limits, thresholds, tools/versions, no-send/no-push gates.
5. **Done means** — what evidence proves it: counts, checks, who
   verifies, what stays open for a human decision.

End with the open questions, if any, as a short numbered list. Then
stop and wait for confirmation. A correction to the playback is a
win, not friction: update the playback, play it back again if the
change is material.

## Research rules

- Explain the science simply enough that the human could say it back
  to a supervisor. If you cannot, you do not understand the task yet;
  go to `how-code-works` / `why-code-exists` first.
- Separate what the human asked for from what you inferred. Mark
  inferences as inferences ("i'm assuming X — correct me").
- Numbers in the playback come from the request or a file you read,
  never from memory of a similar task.
- Scope is exact: which copy, which session, which tab, which files.
  "The project" is not a scope.

## Language

Reply in the language the human wrote in. When the task, prompt, or
document is in English and the human works in Vietnamese, give the
playback in simple Vietnamese and gloss the key English terms inline
on first use (term — nghĩa ngắn). Problem before mechanics: say what
problem the English prompt solves before walking its steps.

## When to skip

Trivial, unambiguous, reversible one-liners. Everything else —
new pipeline, threshold change, anything sent to another person,
anything public — gets a playback first. When in doubt, play it back;
it costs one message.
