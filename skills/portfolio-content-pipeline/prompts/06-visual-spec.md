# Stage 6 — Visual Spec & Architecture

Produce a clean architecture write-up and a **spec** for visuals (assets filled later; libraries TBD).

## Inputs

- Draft + brief; `templates/architecture-diagram.md`

## Actions

### A. `architecture.md`

Fill the template: components table, flow steps, trust boundaries, tradeoffs.

### B. `visual-spec.yaml`

```yaml
diagrams:
  - id: system-context
    intent: "..."
    nodes: []
    edges: []
    motion: "optional: packet hops gateway → cloud (GIF later)"
charts:
  - id: ""
    type: "latency|cost|battery|false-positive"
    intent: ""
screenshots:
  - id: ""
    kind: "oauth|otp|dashboard|device-ui"
    intent: "amateur examples are floor not ceiling — specify production-grade UI"
covers:
  - id: cover
    mood: ""
    must_show: ""
notes: |
  Canvas/diagram templates undecided. Spec must be renderer-agnostic.
```

Set `status: visuals-specced`.

## Done when

Someone could commission or generate assets from the spec alone.

Next: Stage 7.
