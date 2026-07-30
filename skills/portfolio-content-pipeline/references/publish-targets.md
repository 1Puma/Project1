# Publish Targets

## This control-plane repo

| Artifact | Destination |
|----------|-------------|
| Project pack | `content/projects/<slug>/` |
| Blog draft | `content/blogs/_drafts/<slug>.md` then `_published/` |
| Indexes | `content/projects/_index.yaml`, `content/blogs/_index.yaml` |
| Assets | `content/assets/{covers,diagrams,screenshots,charts}/` |

## Site (future)

Routes consume indexes:

- `/projects` ← projects index + each `cover.md`
- `/projects/[slug]` ← `detail.md` + architecture + visuals
- `/blog` ← blogs index
- `/blog/[slug]` ← published markdown

Host: Vercel **or** Cloudflare Pages — configured in `site/`, not in content stages.

## Satellite GitHub repos

`publish.yaml`:

```yaml
github_url: https://github.com/1Puma/<repo>   # optional until exists
site_project_path: /projects/<slug>
site_blog_path: /blog/<slug>                 # optional
readme_blurb: true                            # if true, stage 9 proposes README section for satellite repo
```

Never create org repos unless user explicitly asks; only write local pointers under `repos/<slug>.md`.
