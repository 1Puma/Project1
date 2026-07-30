# Project1 — Portfolio Control Plane

This repository is the **control plane** for Purav Maloo / Sensitii portfolio content:

- Standardized **project packs** (cover → detail → architecture → visuals spec)
- **Blog / EOB / feature / upgrade / case-study** drafts
- A Cursor **skill + staged agent prompts** that turn rough notes into publishable artifacts
- Indexes the future **Vercel or Cloudflare** site will read

Application source code lives in **satellite GitHub repos**; link them from each project’s `publish.yaml` and `repos/`.

## Quick start

1. Read [`docs/cursor-playbook.md`](docs/cursor-playbook.md)
2. Skim design: [`docs/design/2026-07-30-portfolio-pipeline-design.md`](docs/design/2026-07-30-portfolio-pipeline-design.md)
3. In Cursor Agent, run the skill:

```text
Run the portfolio-content-pipeline skill.
Read skills/portfolio-content-pipeline/SKILL.md and prompts/00-master-orchestrator.md.
Intake from: content/projects/_examples/sensitii-farm-lorawan/brief.yaml
Stop at review.
```

## Layout

```
content/          # projects, blogs, assets
skills/           # portfolio-content-pipeline skill
docs/             # design, plans, playbook
site/             # future web app shell
repos/            # pointers + README blurbs for linked GitHubs
workflows/        # human/agent checklists
```

## Status

Pipeline scaffolding only — site UI and diagram/canvas templates intentionally deferred.
