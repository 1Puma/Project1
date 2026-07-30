# Stage 3 — Keywords & Associated Terms

Build the lexical map used to finetune drafting.

## Inputs

- `brief.yaml`, `meta.yaml`, `references/topic-selection.md`

## Actions

Write `keywords.yaml`:

```yaml
primary: []      # 8–15 core terms
adjacent: []     # stack/neighbor terms
ops_language: [] # buyer/ops words
avoid: []        # fluff / banned hype
search_notes: |
  How these terms connect to what was done.
```

Expand from the description — LoRaWAN ⇒ packets, RSSI, duty cycle, codec; security ⇒ OTP, OAuth, session fixation; retail ⇒ shrink, labor, dashboard SLA; etc.

## Done when

≥15 total terms across primary+adjacent.

Next: Stage 4.
