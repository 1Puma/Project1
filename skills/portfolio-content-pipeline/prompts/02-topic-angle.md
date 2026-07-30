# Stage 2 — Topic & Angle

Lock the story shape and categories.

## Inputs

- `brief.yaml`, `references/topic-selection.md`, `references/category-taxonomy.md`

## Actions

1. Propose primary_angle: `eob` | `feature` | `upgrade` | `case-study`.
2. If user left `desired_angle`, prefer it unless incoherent — then explain and recommend.
3. Set `categories` (all applicable) and `primary_category`.
4. Write a short `topic_statement` (2–3 sentences) into `meta.yaml`.
5. For Sensitii/IoT hints, add optional `alternate_systems: []` ideas.
6. Set `status: topic-locked`.

## Output snippet in meta.yaml

```yaml
primary_angle: upgrade
primary_category: lorawan
categories: [lorawan, iot-case-study, compute]
topic_statement: >
  ...
alternate_systems:
  - farm moisture + gateway
  - drainage flood detect
```

## Done when

Categories + angle + topic_statement present.

Next: Stage 3.
