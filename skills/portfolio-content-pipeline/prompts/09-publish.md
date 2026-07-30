# Stage 9 — Publish

Apply destinations. See `references/publish-targets.md`.

## Preconditions

`meta.status` is `approved` OR user passed `force_publish: true` (note in `review.md`).

## Actions

1. Finalize `publish.yaml` paths.
2. Copy/sync blog to `content/blogs/_published/<slug>.md` (remove from `_drafts` if present).
3. Update `content/projects/_index.yaml` entry for slug (title, categories, cover path, status).
4. Update `content/blogs/_index.yaml` similarly.
5. Write `repos/<slug>.md` pointer if `github_url` set; if empty, write stub “repo pending”.
6. If `readme_blurb: true`, write `repos/<slug>-readme-blurb.md` with a paste-ready section for the satellite repo README.
7. Set `status: published`.

## Do not

- Create remote GitHub repositories unless explicitly asked in the same message.
- Deploy to Vercel/Cloudflare here — only prepare content the future `site/` will read.

## Done when

Indexes list the project/blog and status is `published`.
