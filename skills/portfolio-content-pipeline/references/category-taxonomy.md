# Category Taxonomy

Agents must pick **all that apply** and set a single `primary_category`.

| ID | Use when |
|----|----------|
| `apps` | Shipped application / product UI |
| `cloud-config` | Cloud architecture, IaC, platform config, CI/CD |
| `python` | Python services, automation, data pipelines |
| `raspberry-pi` | Pi / SBC edge deployments |
| `lorawan` | LoRaWAN, gateways, packets, sensor uplinks |
| `cybersecurity` | AuthN/Z, OTP, OAuth, hardening, secure defaults |
| `compute` | Cost, performance, scaling, runtime choice |
| `sales-ops` | Retail/store ops, GM workflows, ops dashboards |
| `graphic-design` | Visual identity, design systems, asset production |
| `iot-case-study` | Narrative systems using sensors/IoT (incl. Sensitii-style) |

## Angle × category hints

- LoRaWAN + farm/flood/tracking → `lorawan` + `iot-case-study` (+ `compute` if edge vs cloud tradeoff)
- OAuth/OTP upgrade story → `cybersecurity` + (`apps` or `cloud-config`)
- Store GM dashboards → `sales-ops` + `apps` + optional `python`
- Pi sensor bridge → `raspberry-pi` + `lorawan`
