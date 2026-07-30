# Cursor Playbook — Portfolio Pipeline

How to use Cursor (Agent mode) to run this control-plane repo from idea → standardized project + blog → ready for Vercel/Cloudflare.

## Repo mental model

| Path | Meaning |
|------|---------|
| `skills/portfolio-content-pipeline/` | Agent skill + stage prompts + templates |
| `content/projects/` | One folder per project (source of truth) |
| `content/blogs/` | Drafts + published posts |
| `content/assets/` | Covers, diagrams, screenshots (fill later) |
| `site/` | Future Next.js/Astro app (not required to author content) |
| `repos/` | Pointers / README blurbs for satellite GitHub projects |
| `docs/` | Design + plans |

`1Puma/Project1` hosts **portfolio narrative + pipeline**, not every app’s source.

## One-time setup in Cursor

1. Open this repo in Cursor.
2. Ensure Agent can see `skills/portfolio-content-pipeline/SKILL.md` (project skills / rules — add a rule if needed: “For portfolio write-ups, use portfolio-content-pipeline”).
3. Optional: copy skill into your user skills directory if you want it globally.

## Everyday workflow

### A. New project from messy notes

1. Drop YAML in `content/projects/_inbox/<slug>.yaml` (copy `skills/.../templates/project-brief.yaml`) **or** just paste notes in chat.
2. Open **Agent** mode and paste:

```text
Run the portfolio-content-pipeline skill.
Read skills/portfolio-content-pipeline/SKILL.md and prompts/00-master-orchestrator.md.
Intake from: [paste notes OR path to inbox yaml]
Stop at review (stage 8) for my approval.
```

3. Review artifacts under `content/projects/<slug>/`.
4. Iterate:

```text
Iterate from outline. Make primary_angle case-study; farm + flood detection; fictionalized true.
```

5. Approve + publish:

```text
Approve project <slug>. Run stage 9 publish only.
```

### B. Single-stage repair

```text
Run portfolio pipeline stage 6 only for slug sensitii-farm-lorawan.
Strengthen visual-spec: schema motion + OTP is wrong here — use gateway dashboard + packet flow.
```

### C. Batch covers only

```text
For every project in content/projects/_index.yaml with status >= draft,
regenerate cover.md hover_blurb to ≤280 chars; do not touch blog.md.
```

## Mode guidance

| Task | Mode |
|------|------|
| Run pipeline / write packs | **Agent** |
| “What categories fit this note?” | Ask / Agent |
| Site UI implementation later | Agent + separate plan in `docs/plans/` |
| Deploy | CLI / dashboard after `site/` exists |

## Reiteration philosophy

- Prefer `iterate_from` over rewriting everything.
- Keep `brief.yaml` sacred — update it when facts change, then re-run affected stages.
- Add approved prose snippets later under `skills/.../references/approved-excerpts/` to finetune voice.

## Site & hosting (later)

1. Scaffold `site/` (Astro or Next.js) reading `content/**/_index.yaml`.
2. Projects page: big cover header image; hover reveals `hover_blurb`; click → `detail.md`.
3. Home opens to blogs; nav has clear **Projects**.
4. Deploy same build to **Vercel** or **Cloudflare Pages** — content pipeline does not care which.

## Quality bar for the “great portfolio prompt”

The master orchestrator + stage prompts **are** the upgraded prompt. Do not paste the original rough paragraph into production chats; paste the Stage 0 block and attach facts in `brief.yaml`.

## Suggested first five projects to enqueue

1. LoRaWAN / Sensitii-style sensor case study (farm or flood)
2. Cloud config / security upgrade (OAuth/OTP or hardened config)
3. Python automation or data pipeline
4. Raspberry Pi edge project
5. Store GM tech dashboards (sales-ops)

Put each as an inbox brief; run the pipeline once per slug.
