# Stage 5 — Draft Write

Write the blog (or case study) using locked angle, categories, keywords, and voice guide.

## Inputs

- `outline.md`, `keywords.yaml`, `references/blog-voices.md`, templates

## Actions

1. Write `blog.md` in the project folder (canonical).
2. Also write `content/blogs/_drafts/<slug>.md` with YAML frontmatter:

```yaml
---
title: ""
dek: ""
slug: ""
date: ""
categories: []
primary_angle: ""
project_slug: ""
fictionalized: false
status: draft
---
```

3. Weave keywords naturally — do not dump lists.
4. Include a short **Tech architecture** subsection pointing to sibling `architecture.md` (created next stage if missing — leave `<!-- architecture: pending -->`).
5. Length 800–1600 words unless user overrides.
6. Set `status: draft`.

## Finetuning hook

If `references/approved-excerpts/` exists, mimic rhythm/structure of 1–2 excerpts without copying sentences.

## Done when

Draft is coherent end-to-end and frontmatter categories match `meta.yaml`.

Next: Stage 6.
