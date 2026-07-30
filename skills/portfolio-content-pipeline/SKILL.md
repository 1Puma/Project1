---
name: portfolio-content-pipeline
description: "Use when creating or updating portfolio project write-ups, blog posts, EOB articles, case studies, project cover cards, or publishing content into content/projects or content/blogs; also when the user says run the portfolio pipeline, standardize a project page, or draft from a rough description."
---

# Portfolio Content Pipeline

## Overview

Turn a rough “what I did” description into a **standardized project pack** (cover + detail + architecture + optional blog) via staged agents, with human iteration gates, then publish only to destinations listed in `publish.yaml`.

**Core principle:** One contract per project. Agents fill stages; they do not freestyle site structure.

## When to Use

- New project write-up from notes / chat dump
- Sensitii / LoRaWAN / IoT case study (farm, flood, tracking)
- EOB, feature deep-dive, or “why this config/security is better”
- Regenerating cover + hover copy for `/projects`
- Re-running from a failed or weak stage (`iterate_from`)

**When NOT to use:** General coding inside a satellite app repo; one-off README typos; choosing diagram library/fonts (deferred).

## Pipeline Flow

```
inbox brief → intake → topic/categories → keywords → outline → draft
    → visual-spec → project-page pack → review gate → publish
```

**REQUIRED:** Read and follow the matching prompt file under `prompts/` for the current stage. Do not skip stages unless `meta.yaml` shows prior stage `approved` and user asked to start mid-pipeline.

## Quick Reference

| Stage | Prompt | Primary outputs |
|-------|--------|-----------------|
| 0 Orchestrate | `prompts/00-master-orchestrator.md` | Stage plan, slug, status |
| 1 Intake | `prompts/01-intake.md` | `brief.yaml`, `meta.yaml` |
| 2 Topic | `prompts/02-topic-angle.md` | angle, categories in `meta.yaml` |
| 3 Keywords | `prompts/03-research-keywords.md` | `keywords.yaml` |
| 4 Outline | `prompts/04-outline.md` | `outline.md` |
| 5 Draft | `prompts/05-draft-write.md` | `blog.md` or blogs path |
| 6 Visuals | `prompts/06-visual-spec.md` | `visual-spec.yaml`, `architecture.md` |
| 7 Project page | `prompts/07-project-page.md` | `cover.md`, `detail.md` |
| 8 Review | `prompts/08-review-iterate.md` | QA notes, iterate flags |
| 9 Publish | `prompts/09-publish.md` | `publish.yaml` applied + indexes |

## Project Directory Contract

```
content/projects/<slug>/
  brief.yaml
  meta.yaml
  keywords.yaml
  outline.md
  blog.md
  architecture.md
  cover.md
  detail.md
  visual-spec.yaml
  publish.yaml
  review.md
```

Templates: `templates/`. Taxonomy: `references/category-taxonomy.md`. Voice: `references/blog-voices.md`.

## Orchestration Rules

1. **Slug:** lowercase kebab-case from project name; never rename after `topic-locked` without user OK.
2. **Categories:** after topic stage, write explicit `categories: []` from taxonomy — required.
3. **Primary angle:** exactly one of `eob` | `feature` | `upgrade` | `case-study`.
4. **Iteration:** if user says “iterate from outline”, set `meta.iterate_from: outline`, re-run stages from 4 onward; keep earlier artifacts unless `force: true`.
5. **No fake screenshots:** describe required assets in `visual-spec.yaml`; place placeholders under `content/assets/...` only if files exist or user supplies them.
6. **Case studies:** if Sensitii customer-like narrative is illustrative, set `fictionalized: true` in `meta.yaml`.
7. **Publish:** only stage 9 writes to `_index.yaml` and moves drafts to `_published`; never invent GitHub URLs.

## Status Machine

`inbox` → `topic-locked` → `outlined` → `draft` → `visuals-specced` → `review` → `approved` → `published`

Refuse to publish unless status is `approved` (or user explicitly overrides with `force_publish: true` in the chat — record that in `review.md`).

## Master User Prompt (paste into Cursor Agent)

Use `prompts/00-master-orchestrator.md` as the chat starter. For a single stage, paste that stage’s prompt and pass the slug.

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Writing a beautiful one-off blog with no `cover.md` | Always produce project pack fields |
| Skipping categories | Topic stage incomplete |
| Embedding huge ASCII art as “architecture” | Keep `architecture.md` clean; put motion ideas in visual-spec |
| Publishing mid-draft | Stop at review gate |
| Mixing satellite app code into this repo | Link via `publish.yaml` / `repos/` |

## Red Flags — STOP

- Categories missing
- No primary angle
- Cover hover text longer than ~280 chars
- Blog claims production customer results without `fictionalized` or real citation
- Publish without `approved`
