# Deferred template slots

Text language, diagram, and canvas templates will be decided later.

Until then:

- Prose structure → `skills/portfolio-content-pipeline/templates/*.md`
- Visual intent → each project’s `visual-spec.yaml` (renderer-agnostic)

When libraries are chosen (e.g. Mermaid, Excalidraw, Rive, custom canvas), add:

```
skills/portfolio-content-pipeline/templates/diagrams/
skills/portfolio-content-pipeline/templates/canvas/
```

and point Stage 6 at them without changing the content contract.
