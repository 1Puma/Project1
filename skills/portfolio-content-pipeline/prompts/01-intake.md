# Stage 1 — Intake

Normalize messy notes into `brief.yaml` + `meta.yaml`.

## Inputs

- User paste, or `content/projects/_inbox/<slug>.yaml`
- Template: `templates/project-brief.yaml`

## Actions

1. Choose `slug` (kebab-case).
2. Write `content/projects/<slug>/brief.yaml` with: title, one_liner, what_was_done, stack, links, assets_available, constraints, fictionalized, desired_angle.
3. Write `meta.yaml`:

```yaml
slug: <slug>
status: inbox
iterate_from: null
force: false
categories: []
primary_category: null
primary_angle: null
created: <ISO-date>
updated: <ISO-date>
```

4. Copy useful assets notes; do not fabricate files.

## Done when

`brief.yaml` has a non-empty `what_was_done` and slug is stable.

Next: Stage 2 (`02-topic-angle.md`).
