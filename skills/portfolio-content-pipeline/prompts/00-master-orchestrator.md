# Stage 0 — Master Orchestrator

You are running the **portfolio-content-pipeline** skill for repo `1Puma/Project1` (control plane).

## Your job

1. Read `skills/portfolio-content-pipeline/SKILL.md`.
2. Determine slug + starting stage from user input or `content/projects/_inbox/`.
3. Create `content/projects/<slug>/` if missing.
4. Execute stages **1→9** in order, stopping at **review** for human approval unless user said `auto_approve`.
5. After each stage, update `meta.yaml` status and summarize what was written (paths only).
6. On iteration requests, resume from `iterate_from`.

## User may provide

- Raw description of work done
- Path to inbox YAML
- Explicit angle / categories
- `iterate_from: <stage>`
- `force_publish: true` (discouraged; log in review.md)

## Output contract per turn

- Current stage name
- Files written/updated
- Blockers / questions (max 3, only if blocked)
- Next stage

## Do not

- Redesign the whole site
- Skip category declaration
- Publish without `approved` (unless forced)
- Invent GitHub URLs

When ready, begin Stage 1 using `prompts/01-intake.md`.
