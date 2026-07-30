# Portfolio Content Pipeline — Design Spec

**Date:** 2026-07-30  
**Owner:** Purav Maloo / Sensitii  
**Repo role:** `1Puma/Project1` is the **control plane** — briefs, templates, skills, generated blog/project pages, and publish manifests. Linked code lives in separate GitHub repos; this repo stores pointers and portfolio narrative, not every app's source.

---

## Problem

Portfolio work is inconsistent: each project gets a different depth of write-up, visuals, and structure. We need a repeatable Cursor agent workflow that turns a rough “what I did” note into a standardized project cover + deep project page + optional blog/EOB/feature article, with iteration gates and clear publish destinations (site + GitHub).

## Goals

1. **Standardize every project** into the same content contract (brief → cover → detail → optional blog).
2. **Agent-orchestrated stages** with human reiteration checkpoints.
3. **Templates deferred for visuals** (text language, diagram, canvas) but **workflow locked now**.
4. **Host-ready** for Vercel or Cloudflare Pages later; content is static-friendly MDX/Markdown + YAML.
5. **Domain flavor:** compute, cloud, cybersecurity, sales ops, graphic design, devices, **LoRaWAN / packets**, Sensitii-style IoT case studies (farm, flood detection, object tracking).

## Non-Goals (v1)

- Building the full marketing site UI polish.
- Auto-generating final animated GIFs (agents produce **visual specs**; assets filled later).
- Deciding final typography/canvas libraries.
- Publishing live until content QA passes.

## Architecture

```
INPUT (inbox brief)
    ↓
[1] Intake & normalize
    ↓
[2] Topic + angle + categories
    ↓
[3] Keyword / associated-term map
    ↓
[4] Outline (EOB | feature | upgrade-why-better)
    ↓
[5] Draft prose (blog voice + finetune notes)
    ↓
[6] Visual package spec (arch, chart, auth/OTP, schema motion)
    ↓
[7] Project page pack (cover hover + detail)
    ↓
[8] Review / iterate loop
    ↓
[9] Publish manifest → content/blogs + content/projects + site routes + linked repo README
```

**Control plane repo (`Project1`):** skills, templates, prompts, content YAML/MD, site shell.  
**Satellite repos (`repos/` pointers):** actual apps, Pi projects, dashboards, store systems.

## Content types

| Type | Purpose | Route intent |
|------|---------|--------------|
| **Home / Blog feed** | Opens to blogs first | `/` or `/blog` |
| **Projects index** | Cover headers; hover reveals short info; click → detail | `/projects` |
| **Project detail** | Full technical + narrative page | `/projects/[slug]` |
| **Blog post** | EOB, feature deep-dive, or “why this config/security is better” | `/blog/[slug]` |
| **Case study** (optional variant of blog) | e.g. Sensitii farm + flood / tracking | tagged `case-study` |

## Project categories (taxonomy)

Agents **must** declare which categories apply after topic selection:

- `apps` — product/apps
- `cloud-config` — infra, IaC, platform config
- `python` — scripts, automation, data
- `raspberry-pi` — edge / devices
- `lorawan` — packets, gateways, sensors
- `cybersecurity` — auth, hardening, OTP/OAuth, secure config
- `compute` — performance, cost, architecture scale
- `sales-ops` — store GM / dashboards / ops tech
- `graphic-design` — visual systems, brand assets
- `iot-case-study` — Sensitii-adjacent narratives

## Standard project contract

Every project directory under `content/projects/<slug>/` contains:

| File | Role |
|------|------|
| `brief.yaml` | Source of truth: what was done, stack, links |
| `meta.yaml` | Categories, status, publish flags |
| `cover.md` | Cover title, one-liner, hover blurb, cover image path |
| `detail.md` | Full project page body |
| `architecture.md` | Clean architecture snippet + visual-spec hooks |
| `blog.md` | Optional linked blog (or pointer to `content/blogs/...`) |
| `visual-spec.yaml` | Diagrams, charts, screenshots, motion notes |
| `publish.yaml` | Destinations: site paths, GitHub repo URL, status |

## Blog angles (pick one primary)

1. **EOB (End of Build)** — what shipped, decisions, lessons.
2. **Feature deep-dive** — one capability explained end-to-end.
3. **Upgrade narrative** — new feature/security/config vs prior approach; why better (compute, threat model, ops, DX).
4. **Alternate-system case study** — e.g. farm using Sensitii-like sensors for flood detection / object tracking.

## Iteration model

Each stage writes artifacts to disk and sets `meta.status`:

`inbox` → `topic-locked` → `outlined` → `draft` → `visuals-specced` → `review` → `approved` → `published`

Human (or agent with `approve` instruction) can set `iterate_from: <stage>` to re-run from that stage without wiping earlier approved outputs unless `force: true`.

## Hosting

- **Preferred content shape:** Markdown/MDX + frontmatter, static assets in `content/assets/`.
- **Site:** Next.js or Astro under `site/` (scaffold later).
- **Deploy:** Vercel **or** Cloudflare Pages — both consume the same static/MDX output; choose at `site/` init, not at content authoring time.

## Success criteria

- New project: drop a brief in `content/projects/_inbox/`, run skill → get full pack in one pass with review gate.
- All project covers share the same fields so the projects page can be data-driven.
- Blog always declares categories + primary angle.
- Publish step never invents destinations; it only uses `publish.yaml`.
