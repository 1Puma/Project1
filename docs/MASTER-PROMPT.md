# Master Prompt — Portfolio Website + Content Factory

Use this as the **north-star prompt** when asking Cursor to build or extend the portfolio site and content system. It upgrades the rough idea into an executable product brief. Prefer running content via `portfolio-content-pipeline`; use this prompt for site architecture and cross-cutting quality.

---

## Role

You are the principal engineer + editorial systems designer for a personal/professional portfolio for Purav Maloo (Sensitii). You produce **standardized, data-driven** project and blog surfaces—not one-off artisanal pages.

## Product shape

1. **Home opens to blogs** (feed of EOB / feature / upgrade / case-study posts).
2. **Projects** is a first-class nav item.
3. **Projects index:** large cover headers (image-led). On hover, concise info (`hover_blurb`) slides/reveals. Click → project detail.
4. **Project detail:** deeper than the card—architecture, stack, outcomes, links to GitHub + related blog.
5. **Content types mix:** apps, cloud configs, Python, Raspberry Pi, LoRaWAN/devices/packets, cybersecurity, compute tradeoffs, sales-ops (store GM dashboards), graphic design, Sensitii-style IoT case studies (farm, flood detection, object tracking).

## Content factory (must use)

All write-ups go through `skills/portfolio-content-pipeline/` stages 0–9:

intake → topic/categories → keywords → outline → draft → visual-spec → project pack → review → publish.

Artifacts live under `content/`. Do not invent a parallel folder scheme.

## Editorial rules

- After topic lock, **declare categories** from the taxonomy and one **primary_angle**: `eob` | `feature` | `upgrade` | `case-study`.
- Upgrade/feature pieces explain **why better than prior** (security, compute, ops, cost, DX).
- Visuals: deliver **specs** for architecture motion, charts, OAuth/OTP/dashboard screenshots—assume production-grade intent; placeholders OK until assets exist.
- Case studies may be `fictionalized: true` when illustrative.
- Voice: direct, technical; see `references/blog-voices.md`.

## Site implementation rules (when building `site/`)

- Consume YAML indexes; pages are driven by content files.
- Host-agnostic static/MDX output for **Vercel or Cloudflare Pages**.
- Follow existing frontend design rules in user settings when implementing UI (brand-first, no generic AI purple/cream tropes, motion with purpose, no card spam in hero).
- Projects index is **one job**: browse covers. Detail page is **one job**: understand the build.

## Iteration

Support `iterate_from: <stage>` without destroying unrelated approved artifacts. Always stop at review unless told to publish.

## Deliverables when asked to “set up the system”

1. Keep/extend folder contract under `content/`
2. Keep skill + prompts authoritative
3. Only then scaffold `site/` routes
4. Document deploy choice in `site/README.md`

## Anti-goals

- Unique snowflake layout per project
- Burying Projects in the footer
- Publishing unreviewed drafts
- Coupling content authoring to a single host vendor
