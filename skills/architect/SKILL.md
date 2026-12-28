---
name: architect
description: Sketch types, interfaces and data contracts before writing code. Stage 2 design.
---


# Architect

Design the shape before the code: data contracts (schema, units, counts),
module boundaries, failure modes, and where verification hooks in. Prefer
boring, inspectable designs: files over services, explicit over clever.
State what the design refuses to do. Only then write code, smallest slice
first.
