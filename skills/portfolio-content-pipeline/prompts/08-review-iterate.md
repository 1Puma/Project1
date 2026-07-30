# Stage 8 — Review & Iterate

QA gate before publish.

## Checklist (write results into `review.md`)

- [ ] Categories declared and match content
- [ ] Single primary_angle
- [ ] Cover hover ≤280 chars
- [ ] Architecture is clean (no junk ASCII)
- [ ] Visual-spec has at least one diagram + one non-diagram asset intent
- [ ] Fictionalized flag correct
- [ ] No invented GitHub URL
- [ ] Blog and detail do not contradict
- [ ] Keywords used without stuffing
- [ ] “Why better” present for upgrade/feature

## Outcomes

- If pass: set `status: approved` and list residual nice-to-haves.
- If fail: set `status: review`, set `iterate_from` to the earliest failing stage, list concrete fixes.

## User iteration commands you should honor

- “iterate from outline”
- “make it more case-study / farm flood”
- “shorter cover hover”
- “add cybersecurity angle”

Do not publish in this stage.

Next: Stage 9 only when `approved` or explicit `force_publish`.
