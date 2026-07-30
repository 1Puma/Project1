# Topic Selection

## From a rough description

1. Extract **verbs of delivery** (deployed, secured, instrumented, redesigned, operated).
2. Extract **objects** (LoRaWAN uplink, OTP flow, retail dashboard, Pi gateway).
3. Map to taxonomy categories.
4. Choose **one** primary angle:
   - Shipped something and reflecting → `eob`
   - Teaching one capability → `feature`
   - Replaced weaker approach → `upgrade`
   - Scenario-driven IoT/ops story → `case-study`

## Associated-word search (stage 3 seed)

Given the description, expand:

- Synonyms (sensor → end node, mote; login → authn)
- Stack neighbors (LoRaWAN → ChirpStack, MQTT, payload codec)
- Failure modes (packet loss, replay, battery, flood false positives)
- Buyer/ops language (shrink, labor hours, SLA, MTTD)

Write 15–40 terms into `keywords.yaml` under `primary`, `adjacent`, `avoid` (avoid = marketing fluff to skip).

## Sensitii-style alternates

If user mentions Sensitii or sensors, propose 1–2 **alternate system** angles:

- Farm soil/moisture + LoRaWAN backhaul
- Flood detection along drainage / river edge
- Object/asset tracking in yard or warehouse

Mark illustrative stories `fictionalized: true` unless user supplies real permissioned data.
