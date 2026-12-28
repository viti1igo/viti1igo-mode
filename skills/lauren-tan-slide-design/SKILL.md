---
name: lauren-tan-slide-design
description: Design slides in Lauren Tan (poteto) slide language from "All Code Is Slop (Except Mine)": white canvas, lowercase handwritten marker type, black ink diagrams, sparse pink/blue/green accents, one claim per slide. Use when user asks for slides in this style, font, layout, colours, or wording tone.
---

# Lauren Tan slide design

Design system extracted from frames of https://www.youtube.com/watch?v=O_zcc6Xl12g
(AI Engineer Code Summit). Extract the system, never copy her slide content,
illustrations, or chibi mascot verbatim.

## Core idea

One claim per slide, stated like a sentence you would say out loud, lowercase.
The slide is a whiteboard sketch, not a corporate deck. If a slide needs a
paragraph, it is two slides.

## Design tokens

### Colour (estimated from frames)

| Token | Hex | Use |
|---|---|---|
| canvas | `#FFFFFF` | background, always |
| ink | `#1A1A1A` | headings, body, diagram strokes |
| muted | `#9A9A9A` | secondary labels, faded previous state |
| accent-pink | `#D96C7B` | subtitle under title, handle/footer, stuck annotation, bad-state word |
| accent-blue | `#4A90C4` | chart series, box outline 1 |
| accent-green | `#3E9B6B` | good-state word, box outline 2 |
| accent-amber | `#D9A441` | box outline 3 |
| fill-grey | `#E8E8E8` | chart segment fill, inactive layer |

Black on white does 90% of the work. One accent per idea. Pink marks the
problem side, green the good side, blue data. No gradient, no dark
background, no drop shadow.

### Typography

- Rounded handwritten marker font, lowercase always. Free matches:
  Patrick Hand, Architects Daughter, Gaegu, Comic Neue bold.
  Stack: `"Patrick Hand", "Gaegu", "Comic Sans MS", cursive`.
- Code/file names: monospace only inside code blocks.
- Hierarchy by size: title 54-72pt, claim 44-60pt, diagram label
  24-32pt, annotation 16-20pt, footer handle 14pt pink.
- Titles are questions or claims, lowercase, no period. Subtitle pink.

### Layout

- 16:9, generous white space, title top-centre or top-left, one line.
- Diagram fills middle 60%. Footer small pink handle bottom-right.
- Progressive reveal: previous layers fade to muted grey; big claim
  can overlay faded diagram.
- Rounded outline boxes, 2px stroke, no fill, different accent each.
- Thin black strokes, simple arrows, circular loops, inverted pyramid
  with side cost arrow.

## Templates

Title: huge lowercase title top-left, speaker line bottom-left, small
illustration bottom-right. Claim: one sentence centred 60pt+.
Diagram: title question, pink subtitle, one pyramid/loop/boxes diagram,
parenthetical detail under labels. Comparison: same diagram twice,
left pink bad state, right green good state, arrow between, footer
takeaway. Metric: one hand-annotated chart, thin axes, blue/grey
stacked bars, legend right, no gridlines. Code: short excerpt, one
highlighted line, handwritten annotation. Illustration: line drawing
left with speech bubbles, claim right.

## Wording tone

Lowercase, plain, first person, dry humour. Verbs over nouns.
Name concepts memorably. Detail in parentheses, smaller, muted.

## Do / Don't

Do: one claim, white space, fade previous state, annotate by hand.
Don't: bullet walls, title case, corporate template, gradients,
stock photos, more than 3 accents per slide, dense tables.

## Sample slide spec

```yaml
slide:
  template: diagram
  title: "how do i trust my agents more?"
  subtitle: { text: "the <handle> pyramid", colour: accent-pink }
  diagram:
    type: inverted-pyramid
    side_arrow: { label: "cost", direction: down }
    layers: [codebase, static analysis, verification, prose, human review]
  footer: { handle: "@yourhandle", colour: accent-pink }
```

## Build notes

HTML/CSS: Patrick Hand or Gaegu from Google Fonts, lowercase headings,
SVG diagrams 2px strokes. Vietnamese: test diacritics, fallback
Be Vietnam Pro or Baloo 2, keep lowercase style.
