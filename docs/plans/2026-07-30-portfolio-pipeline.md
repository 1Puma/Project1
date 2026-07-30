# Portfolio Content Pipeline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `portfolio-content-pipeline` for content stages. Use subagent-driven-development or executing-plans for site scaffolding tasks later.

**Goal:** Establish a Cursor-operable control plane so every portfolio project is produced through the same intake → topic → draft → visual-spec → project-page → review → publish workflow.

**Architecture:** YAML briefs + Markdown artifacts in `content/`; Cursor skill + stage prompts in `skills/portfolio-content-pipeline/`; site consumes content later from `site/`.

**Tech Stack:** Markdown/MDX, YAML, Cursor Agent Skills, GitHub (this repo + satellite repos), future Vercel or Cloudflare Pages.

## Global Constraints

- Do not invent secret credentials or private customer data in case studies; fictionalize Sensitii-style examples when needed and label them `fictionalized: true`.
- Every project must declare `categories` from the taxonomy in the design doc.
- Visual templates (diagram/canvas libraries) are TBD — agents write `visual-spec.yaml` only.
- Hosting choice (Vercel vs Cloudflare) is deferred to site init; content remains host-agnostic.
- Branch naming for agent work: `cursor/<descriptive-name>-8cbe` when working in this environment.

---

### Task 1: Lock folder layout & schema

**Files:**
- Create: `content/projects/_schema/project.schema.json`
- Create: `content/projects/_index.yaml`
- Create: `content/blogs/_index.yaml`
- Create: example project under `content/projects/_examples/sensitii-farm-lorawan/`

- [x] Scaffold directories (done in this PR)
- [ ] Validate one example brief against schema mentally / with a YAML check
- [ ] Commit schema + example

### Task 2: Install Cursor skill

**Files:**
- Create: `skills/portfolio-content-pipeline/SKILL.md`
- Create: prompts `00`–`09`, templates, references

- [ ] Agent reads skill when user says “run portfolio pipeline” / “new project write-up”
- [ ] Stage artifacts written only under `content/projects/<slug>/` and `content/blogs/`

### Task 3: Cursor playbook for humans

**Files:**
- Create: `docs/cursor-playbook.md`

- [ ] Document chat prompts, Agent vs Ask mode usage, iteration commands, publish checklist

### Task 4 (later): Site shell

**Files:**
- Create under `site/` — Next.js or Astro with `/`, `/blog`, `/projects`, `/projects/[slug]`, `/blog/[slug]`

- [ ] Data-load from `content/`
- [ ] Cover hover UI using `cover.md` fields
- [ ] Deploy to Vercel or Cloudflare Pages

### Task 5 (later): Satellite repo linking

**Files:**
- `repos/README.md` + per-project `publish.yaml` `github_url`

- [ ] Each portfolio project points to a real GitHub repo under 1Puma org when available
