# Site shell (deferred)

Scaffold Next.js or Astro here when ready. Required routes:

- `/` — blog-forward home
- `/blog`, `/blog/[slug]`
- `/projects` — cover headers + hover blurb from `cover.md`
- `/projects/[slug]` — `detail.md` + architecture + assets

Data sources: `content/projects/_index.yaml`, `content/blogs/_index.yaml`.

Deploy target: **Vercel** or **Cloudflare Pages** (pick at init; content stays host-agnostic).
