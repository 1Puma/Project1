# Stage 7 — Project Page Pack

Create standardized cover + detail for the projects UI.

## Inputs

- All prior; `templates/cover-card.md`

## Actions

### `cover.md`

```markdown
---
title: ""
eyebrow: ""
one_liner: ""
hover_blurb: ""   # ≤280 chars
cover_image: content/assets/covers/<slug>.webp
primary_category: ""
categories: []
cta_label: View project
---
```

### `detail.md`

Long-form project page: problem, approach, architecture embed/link, outcomes, stack, links to blog + GitHub.

Must be consistent with blog facts; detail can be more reference-like, blog more narrative.

### `publish.yaml` (draft destinations; not applied yet)

```yaml
github_url: ""
site_project_path: /projects/<slug>
site_blog_path: /blog/<slug>
readme_blurb: true
asset_paths: []
```

## Done when

Cover hover reads well alone; detail stands alone without the blog.

Next: Stage 8.
