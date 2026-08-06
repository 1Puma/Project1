export const blogPosts = [
  {
    "readTime": "6 min read",
    "featured": true,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "sensitii-multi-tenant-iot-platform",
    "title": "Building Sensitii: Multi-Tenant Cold-Chain Monitoring",
    "date": "2026-06-15",
    "category": "case-study",
    "tags": [
      "Sensitii",
      "Next.js",
      "Supabase",
      "IoT"
    ],
    "summary": "How a multi-tenant SaaS on Next.js, Supabase, and Vercel delivers real-time compliance telemetry across commercial sites.",
    "overview": [
      "Sensitii centralizes environmental telemetry for restaurants and cold-chain sites so operators can monitor thresholds, alert on drift, and keep audit history ready for inspections.",
      "This write-up outlines the tenancy model, ingestion path, and the operational workflows the platform replaced."
    ],
    "cloudServices": [
      {
        "name": "Vercel",
        "role": "App hosting and preview deployments"
      },
      {
        "name": "Supabase (Postgres)",
        "role": "Multi-tenant data store and auth"
      },
      {
        "name": "Supabase Realtime",
        "role": "Live dashboard updates"
      },
      {
        "name": "AWS IoT / Edge devices",
        "role": "Gateway and sensor connectivity at sites"
      }
    ],
    "securityControls": [
      {
        "name": "Tenant-scoped RLS",
        "description": "Postgres row-level security isolates customer telemetry by tenant id."
      },
      {
        "name": "Auth + RBAC",
        "description": "Role-based access for operators vs admins; MFA-ready identity path."
      },
      {
        "name": "TLS everywhere",
        "description": "HTTPS for web and encrypted transport for device/API traffic."
      }
    ],
    "flow": {
      "title": "Telemetry to Compliance Workflow",
      "nodes": [
        {
          "id": "sensors",
          "label": "LoRaWAN Sensors",
          "layer": "Edge"
        },
        {
          "id": "gateway",
          "label": "Site Gateway",
          "layer": "Edge"
        },
        {
          "id": "ingest",
          "label": "Ingestion API",
          "layer": "Cloud",
          "emphasis": true
        },
        {
          "id": "db",
          "label": "Supabase DB",
          "layer": "Data"
        },
        {
          "id": "alert",
          "label": "Alert Rules",
          "layer": "Ops"
        },
        {
          "id": "ui",
          "label": "Operator Dashboard",
          "layer": "App"
        }
      ],
      "edges": [
        {
          "from": "sensors",
          "to": "gateway",
          "label": "RF / LoRa"
        },
        {
          "from": "gateway",
          "to": "ingest",
          "label": "MQTT/HTTPS"
        },
        {
          "from": "ingest",
          "to": "db",
          "label": "persist"
        },
        {
          "from": "db",
          "to": "alert",
          "label": "threshold eval"
        },
        {
          "from": "alert",
          "to": "ui",
          "label": "notify"
        }
      ]
    },
    "chart": {
      "title": "Operational Impact (illustrative)",
      "subtitle": "Replace with measured production metrics.",
      "unit": "hrs/mo",
      "values": [
        {
          "label": "Manual monitoring before",
          "value": 100,
          "display": "~100"
        },
        {
          "label": "Manual monitoring after",
          "value": 10,
          "display": "~10"
        },
        {
          "label": "Hours recovered",
          "value": 90,
          "display": "~90"
        }
      ]
    },
    "body": [
      "Tenant isolation and alert rule design were the hard parts — not the dashboard UI. Getting ingestion idempotent and audit history queryable paid off during compliance reviews.",
      "Next iteration focus: tighter edge offline buffering and clearer per-site runbooks embedded in the product."
    ],
    "lessonsLearned": [
      "Model tenancy and RLS before shipping features that assume shared tables.",
      "Alert fatigue is a product problem — tune thresholds with operators, not only engineers.",
      "Audit-ready history is a first-class requirement for compliance customers."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": true,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "n8n-micros-claude-sheets-pipeline",
    "title": "MICROS XLSX → Claude → Google Sheets with n8n",
    "date": "2026-05-20",
    "category": "tutorial",
    "tags": [
      "n8n",
      "Claude",
      "Automation",
      "Sheets"
    ],
    "summary": "An automated reporting pipeline that turns Oracle MICROS exports into structured multi-tab Google Sheets.",
    "overview": [
      "Weekly MICROS exports were eating operator time. n8n orchestrates file pickup, Claude parsing, and Sheets tab updates so reporting stays consistent."
    ],
    "cloudServices": [
      {
        "name": "n8n (self-hosted or cloud)",
        "role": "Workflow orchestration"
      },
      {
        "name": "Anthropic Claude API",
        "role": "Structured extraction from messy XLSX context"
      },
      {
        "name": "Google Sheets API",
        "role": "Multi-tab report destination"
      },
      {
        "name": "Object storage / Drive",
        "role": "Raw export landing zone"
      }
    ],
    "securityControls": [
      {
        "name": "API key vaulting",
        "description": "Claude and Google credentials stored in n8n credentials, not in workflow JSON."
      },
      {
        "name": "Least-privilege Sheets scope",
        "description": "Service account limited to target workbook folders."
      },
      {
        "name": "PII minimization",
        "description": "Strip unnecessary employee/customer fields before model calls when possible."
      }
    ],
    "flow": {
      "title": "Document-to-Structured Pipeline",
      "nodes": [
        {
          "id": "xls",
          "label": "MICROS XLSX",
          "layer": "Source"
        },
        {
          "id": "n8n",
          "label": "n8n Workflow",
          "layer": "Orchestration",
          "emphasis": true
        },
        {
          "id": "claude",
          "label": "Claude API",
          "layer": "AI"
        },
        {
          "id": "validate",
          "label": "Schema Validate",
          "layer": "Quality"
        },
        {
          "id": "sheets",
          "label": "Google Sheets",
          "layer": "Output"
        }
      ],
      "edges": [
        {
          "from": "xls",
          "to": "n8n",
          "label": "ingest"
        },
        {
          "from": "n8n",
          "to": "claude",
          "label": "prompt + chunks"
        },
        {
          "from": "claude",
          "to": "validate",
          "label": "JSON"
        },
        {
          "from": "validate",
          "to": "sheets",
          "label": "write tabs"
        }
      ]
    },
    "chart": {
      "title": "Reporting Cycle Time (illustrative)",
      "unit": "min",
      "values": [
        {
          "label": "Manual spreadsheet build",
          "value": 90
        },
        {
          "label": "Automated pipeline",
          "value": 8
        }
      ]
    },
    "body": [
      "Schema validation after the model response is non-negotiable. Claude is flexible; Sheets formulas are not."
    ],
    "lessonsLearned": [
      "Separate extraction prompts from formatting prompts.",
      "Always validate model output against a JSON schema before writing.",
      "Version the workbook tab layout so automation does not silently drift."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": true,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "jolt-telegram-reorder-bot",
    "title": "Event-Driven Inventory Reorder Bot on Telegram",
    "date": "2026-04-12",
    "category": "tutorial",
    "tags": [
      "Telegram",
      "Node.js",
      "Inventory"
    ],
    "summary": "A Telegram bot that turns inventory events into actionable reorder recommendations for store operators.",
    "overview": [
      "Instead of digging through inventory UIs, managers get Telegram prompts when stock crosses reorder points, with suggested quantities."
    ],
    "cloudServices": [
      {
        "name": "Node.js on cloud host",
        "role": "Bot runtime and webhook handler"
      },
      {
        "name": "Telegram Bot API",
        "role": "Operator notification channel"
      },
      {
        "name": "Inventory data source",
        "role": "Stock levels and usage velocity"
      }
    ],
    "securityControls": [
      {
        "name": "Chat allowlisting",
        "description": "Only approved Telegram chat IDs receive and can acknowledge alerts."
      },
      {
        "name": "Webhook secret",
        "description": "Validate Telegram webhook authenticity."
      }
    ],
    "flow": {
      "title": "Reorder Signal Path",
      "nodes": [
        {
          "id": "inv",
          "label": "Inventory Event",
          "layer": "Source"
        },
        {
          "id": "rules",
          "label": "Reorder Rules",
          "layer": "Logic",
          "emphasis": true
        },
        {
          "id": "bot",
          "label": "Telegram Bot",
          "layer": "Notify"
        },
        {
          "id": "mgr",
          "label": "Manager Action",
          "layer": "Ops"
        }
      ],
      "edges": [
        {
          "from": "inv",
          "to": "rules",
          "label": "threshold check"
        },
        {
          "from": "rules",
          "to": "bot",
          "label": "recommend qty"
        },
        {
          "from": "bot",
          "to": "mgr",
          "label": "ack / order"
        }
      ]
    },
    "chart": {
      "title": "Response Latency (illustrative)",
      "unit": "min",
      "values": [
        {
          "label": "Notice stockout (before)",
          "value": 240
        },
        {
          "label": "Alert to acknowledge (after)",
          "value": 15
        }
      ]
    },
    "body": [
      "Keep messages short: item, current qty, suggested order, and one-tap ack."
    ],
    "lessonsLearned": [
      "Alert channels fail if the wrong people are in the chat.",
      "Recommendations need unit and vendor context or they get ignored."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": true,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "gemini-vision-anomaly-detection",
    "title": "Real-Time Anomaly Detection with Gemini 2.5 Flash",
    "date": "2026-03-28",
    "category": "case-study",
    "tags": [
      "Gemini",
      "Vision",
      "Telegram",
      "RTSP"
    ],
    "summary": "Processing GoPro/Nest feeds with Gemini for operational anomaly detection and Telegram alerts.",
    "overview": [
      "Camera feeds become structured events when a vision model compares frames against a normal baseline and pushes anomalies to Telegram."
    ],
    "cloudServices": [
      {
        "name": "Gemini 2.5 Flash",
        "role": "Vision anomaly classification"
      },
      {
        "name": "Compute worker",
        "role": "Frame sampling from RTSP/streams"
      },
      {
        "name": "Telegram",
        "role": "Alert delivery"
      }
    ],
    "securityControls": [
      {
        "name": "Stream access control",
        "description": "Camera credentials and RTSP endpoints restricted to the worker."
      },
      {
        "name": "Retention policy",
        "description": "Avoid storing raw video longer than needed; keep event metadata."
      }
    ],
    "flow": {
      "title": "Vision Alert Pipeline",
      "nodes": [
        {
          "id": "cam",
          "label": "Camera Feed",
          "layer": "Edge"
        },
        {
          "id": "sample",
          "label": "Frame Sampler",
          "layer": "Worker"
        },
        {
          "id": "gemini",
          "label": "Gemini Flash",
          "layer": "AI",
          "emphasis": true
        },
        {
          "id": "tg",
          "label": "Telegram Alert",
          "layer": "Notify"
        }
      ],
      "edges": [
        {
          "from": "cam",
          "to": "sample",
          "label": "RTSP"
        },
        {
          "from": "sample",
          "to": "gemini",
          "label": "frames + baseline"
        },
        {
          "from": "gemini",
          "to": "tg",
          "label": "anomaly score"
        }
      ]
    },
    "chart": {
      "title": "Signal Quality (illustrative)",
      "unit": "%",
      "values": [
        {
          "label": "True positive rate (target)",
          "value": 85
        },
        {
          "label": "False positive rate (target)",
          "value": 12
        }
      ]
    },
    "body": [
      "Baseline definition matters more than model brand. Document what normal looks like per camera angle."
    ],
    "lessonsLearned": [
      "Sample rate vs cost is the main tradeoff.",
      "Operators need annotated frames, not just text labels."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "captive-portal-vlan-email-capture",
    "title": "Captive Portal Email Capture on VLAN-Separated Wi‑Fi",
    "date": "2026-02-18",
    "category": "tutorial",
    "tags": [
      "Networking",
      "VLAN",
      "Marketing Ops"
    ],
    "summary": "Designing a customer Wi‑Fi signup flow that respects store network segmentation.",
    "overview": [
      "Guest Wi‑Fi should never touch POS VLANs. This write-up covers captive portal placement, DHCP/DNS considerations, and email capture handoff."
    ],
    "cloudServices": [
      {
        "name": "Portal host",
        "role": "Captive landing page and form API"
      },
      {
        "name": "Email/CRM destination",
        "role": "Store captured emails"
      },
      {
        "name": "Firewall / AP controller",
        "role": "VLAN enforcement and redirect ACLs"
      }
    ],
    "securityControls": [
      {
        "name": "VLAN isolation",
        "description": "Guest SSID mapped to isolated VLAN with no route to POS or cameras."
      },
      {
        "name": "Egress filtering",
        "description": "Allow portal + DNS + required auth endpoints only until authenticated."
      },
      {
        "name": "Consent logging",
        "description": "Record timestamp and terms acceptance for marketing use."
      }
    ],
    "flow": {
      "title": "Guest Join Flow",
      "nodes": [
        {
          "id": "device",
          "label": "Guest Device",
          "layer": "Client"
        },
        {
          "id": "ap",
          "label": "AP / Controller",
          "layer": "Network"
        },
        {
          "id": "portal",
          "label": "Captive Portal",
          "layer": "App",
          "emphasis": true
        },
        {
          "id": "crm",
          "label": "Email List",
          "layer": "CRM"
        },
        {
          "id": "inet",
          "label": "Internet Access",
          "layer": "Egress"
        }
      ],
      "edges": [
        {
          "from": "device",
          "to": "ap",
          "label": "associate"
        },
        {
          "from": "ap",
          "to": "portal",
          "label": "redirect"
        },
        {
          "from": "portal",
          "to": "crm",
          "label": "capture"
        },
        {
          "from": "portal",
          "to": "inet",
          "label": "authorize"
        }
      ]
    },
    "chart": {
      "title": "Network Zones",
      "unit": "zones",
      "values": [
        {
          "label": "POS VLAN (restricted)",
          "value": 1
        },
        {
          "label": "Ops VLAN",
          "value": 1
        },
        {
          "label": "Guest VLAN",
          "value": 1
        }
      ]
    },
    "body": [
      "Test with multiple phone OSes — captive portal detection differs."
    ],
    "lessonsLearned": [
      "Never put guest DHCP in the same broadcast domain as POS.",
      "Portal uptime matters; a down portal means angry customers and open tickets."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "raspberry-pi-signage-moode-audio",
    "title": "Raspberry Pi Signage + Scheduled Bluetooth Audio",
    "date": "2026-01-30",
    "category": "tutorial",
    "tags": [
      "Raspberry Pi",
      "Screenly",
      "moOde"
    ],
    "summary": "Running Screenly across four TVs and moOde for scheduled Bluetooth audio playback.",
    "overview": [
      "Store ambiance needs both visual and audio consistency. Pis handle signage and scheduled playlists without a full media server."
    ],
    "cloudServices": [
      {
        "name": "Screenly / Anthias",
        "role": "Digital signage player"
      },
      {
        "name": "moOde audio",
        "role": "Scheduled Bluetooth playback"
      },
      {
        "name": "Optional remote management",
        "role": "SSH / VPN for updates"
      }
    ],
    "securityControls": [
      {
        "name": "SSH key auth",
        "description": "Disable password SSH on Pis."
      },
      {
        "name": "Network segment",
        "description": "Media Pis on ops VLAN, not guest."
      }
    ],
    "flow": {
      "title": "Media Stack",
      "nodes": [
        {
          "id": "cms",
          "label": "Content Source",
          "layer": "Input"
        },
        {
          "id": "pi",
          "label": "Raspberry Pi",
          "layer": "Edge",
          "emphasis": true
        },
        {
          "id": "tv",
          "label": "TV Displays",
          "layer": "Output"
        },
        {
          "id": "bt",
          "label": "Bluetooth Audio",
          "layer": "Output"
        }
      ],
      "edges": [
        {
          "from": "cms",
          "to": "pi",
          "label": "assets/schedule"
        },
        {
          "from": "pi",
          "to": "tv",
          "label": "HDMI"
        },
        {
          "from": "pi",
          "to": "bt",
          "label": "A2DP schedule"
        }
      ]
    },
    "chart": {
      "title": "Fleet Size",
      "values": [
        {
          "label": "Signage displays",
          "value": 4
        },
        {
          "label": "Audio zones",
          "value": 1
        }
      ]
    },
    "body": [
      "Power and SD card reliability dominate long-term ops cost."
    ],
    "lessonsLearned": [
      "Use quality PSUs; flaky power looks like software bugs.",
      "Document which Pi owns which TV and Bluetooth sink."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": true,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "multi-region-failover-rto-rpo",
    "title": "Multi-Region Failover: RTO/RPO Tradeoffs on AWS",
    "date": "2025-12-10",
    "category": "comparison",
    "tags": [
      "AWS",
      "Route 53",
      "HA",
      "DR"
    ],
    "summary": "Deploying an API in two regions with Route 53 health checks and documenting recovery objectives.",
    "overview": [
      "Active-passive vs active-active changes cost and complexity. This demo measures failover behavior and clarifies RTO/RPO choices."
    ],
    "cloudServices": [
      {
        "name": "Amazon Route 53",
        "role": "DNS failover with health checks"
      },
      {
        "name": "Region A compute",
        "role": "Primary API"
      },
      {
        "name": "Region B compute",
        "role": "Standby or secondary API"
      },
      {
        "name": "Cross-region data strategy",
        "role": "Replication or rebuild path"
      }
    ],
    "securityControls": [
      {
        "name": "IAM least privilege",
        "description": "Separate deploy roles per region."
      },
      {
        "name": "Health-check isolation",
        "description": "Health endpoints do not expose internal diagnostics publicly."
      }
    ],
    "flow": {
      "title": "Failover Path",
      "nodes": [
        {
          "id": "user",
          "label": "Client",
          "layer": "User"
        },
        {
          "id": "r53",
          "label": "Route 53",
          "layer": "DNS",
          "emphasis": true
        },
        {
          "id": "a",
          "label": "Region A API",
          "layer": "Primary"
        },
        {
          "id": "b",
          "label": "Region B API",
          "layer": "Secondary"
        }
      ],
      "edges": [
        {
          "from": "user",
          "to": "r53",
          "label": "DNS"
        },
        {
          "from": "r53",
          "to": "a",
          "label": "healthy"
        },
        {
          "from": "r53",
          "to": "b",
          "label": "failover"
        }
      ]
    },
    "chart": {
      "title": "Design Targets (illustrative)",
      "unit": "min",
      "values": [
        {
          "label": "RTO target",
          "value": 15
        },
        {
          "label": "Observed failover",
          "value": 8
        },
        {
          "label": "RPO target",
          "value": 5
        }
      ]
    },
    "body": [
      "DNS TTL and health-check intervals dominate perceived RTO more than instance boot time in many designs."
    ],
    "lessonsLearned": [
      "Write the RTO/RPO decision down before building fancy automation.",
      "Test failover on a schedule; untested DR is fiction."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "terraform-cdk-vs-managed-sensitii",
    "title": "IaC Rebuild: Terraform/CDK vs Managed Platform Stack",
    "date": "2025-11-22",
    "category": "comparison",
    "tags": [
      "Terraform",
      "CDK",
      "AWS",
      "Sensitii"
    ],
    "summary": "A parallel AWS deployment of Sensitii-like infra comparing managed platforms against Terraform/CDK.",
    "overview": [
      "Rebuilding core infra as code surfaces hidden coupling in managed stacks and clarifies what should stay PaaS vs what needs AWS control."
    ],
    "cloudServices": [
      {
        "name": "AWS CDK / Terraform",
        "role": "Infrastructure as code"
      },
      {
        "name": "VPC + ECS/Lambda",
        "role": "Compute packaging options"
      },
      {
        "name": "RDS / managed DB alternatives",
        "role": "Data layer comparison"
      },
      {
        "name": "Existing Vercel/Supabase stack",
        "role": "Baseline managed platform"
      }
    ],
    "securityControls": [
      {
        "name": "Policy-as-code",
        "description": "IAM policies reviewed in PR diffs."
      },
      {
        "name": "Network baselines",
        "description": "Private subnets and security groups defined in code."
      }
    ],
    "flow": {
      "title": "Comparison Axes",
      "nodes": [
        {
          "id": "req",
          "label": "Requirements",
          "layer": "Input"
        },
        {
          "id": "managed",
          "label": "Managed Stack",
          "layer": "Path A"
        },
        {
          "id": "iac",
          "label": "Terraform/CDK",
          "layer": "Path B",
          "emphasis": true
        },
        {
          "id": "score",
          "label": "Scorecard",
          "layer": "Decision"
        }
      ],
      "edges": [
        {
          "from": "req",
          "to": "managed",
          "label": "speed"
        },
        {
          "from": "req",
          "to": "iac",
          "label": "control"
        },
        {
          "from": "managed",
          "to": "score",
          "label": "ops cost"
        },
        {
          "from": "iac",
          "to": "score",
          "label": "flexibility"
        }
      ]
    },
    "chart": {
      "title": "Rough Tradeoffs (illustrative 1-10)",
      "values": [
        {
          "label": "Managed: speed to ship",
          "value": 9
        },
        {
          "label": "Managed: deep AWS control",
          "value": 4
        },
        {
          "label": "IaC: speed to ship",
          "value": 5
        },
        {
          "label": "IaC: deep AWS control",
          "value": 9
        }
      ]
    },
    "body": [
      "Hybrid wins often: keep DX-friendly app hosting, pull networking/secrets/observability into stricter IaC."
    ],
    "lessonsLearned": [
      "Do not rewrite what is not on the critical path for control.",
      "IaC value shows up in repeatability and reviews, not day-one demos."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "cloud-cost-optimization-case-study",
    "title": "Cloud Cost Optimization: Before/After Pass",
    "date": "2025-10-15",
    "category": "case-study",
    "tags": [
      "FinOps",
      "AWS",
      "Cost"
    ],
    "summary": "A structured cost-reduction pass on a cloud workload with measurable before/after categories.",
    "overview": [
      "Cost work starts with attribution. This case study groups spend by idle resources, over-provisioned compute, and chatty data transfer."
    ],
    "cloudServices": [
      {
        "name": "Cost Explorer / CUR",
        "role": "Spend visibility"
      },
      {
        "name": "Compute rightsizing",
        "role": "EC2/Lambda/ECS tuning"
      },
      {
        "name": "Storage lifecycle",
        "role": "S3 tiers and retention"
      }
    ],
    "securityControls": [
      {
        "name": "No security trade for cost",
        "description": "Avoid disabling logging/backups as a cost lever without explicit risk acceptance."
      }
    ],
    "flow": {
      "title": "FinOps Loop",
      "nodes": [
        {
          "id": "measure",
          "label": "Measure",
          "layer": "1"
        },
        {
          "id": "allocate",
          "label": "Allocate",
          "layer": "2"
        },
        {
          "id": "optimize",
          "label": "Optimize",
          "layer": "3",
          "emphasis": true
        },
        {
          "id": "verify",
          "label": "Verify",
          "layer": "4"
        }
      ],
      "edges": [
        {
          "from": "measure",
          "to": "allocate",
          "label": "tags"
        },
        {
          "from": "allocate",
          "to": "optimize",
          "label": "actions"
        },
        {
          "from": "optimize",
          "to": "verify",
          "label": "next bill"
        }
      ]
    },
    "chart": {
      "title": "Monthly Spend (illustrative USD)",
      "unit": "USD",
      "values": [
        {
          "label": "Before",
          "value": 1200
        },
        {
          "label": "After",
          "value": 740
        }
      ]
    },
    "body": [
      "Tagging gaps make optimization political. Fix tags first."
    ],
    "lessonsLearned": [
      "Idle environments and forgotten snapshots are free wins.",
      "Publish a cost dashboard owners actually look at."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "garden-irrigation-v2-cloud-dashboard",
    "title": "Garden Irrigation v2: Sensors, Weather, Cloud Dashboard",
    "date": "2025-09-08",
    "category": "tutorial",
    "tags": [
      "IoT",
      "Sensors",
      "Dashboard"
    ],
    "summary": "Extending a soil-moisture irrigation controller with weather API input, history, and alert thresholds.",
    "overview": [
      "v1 watered on a timer. v2 waters on soil moisture and weather forecasts, with a cloud dashboard for history and alerts."
    ],
    "cloudServices": [
      {
        "name": "IoT core / MQTT broker",
        "role": "Device messaging"
      },
      {
        "name": "Time-series store",
        "role": "Moisture history"
      },
      {
        "name": "Weather API",
        "role": "Rain forecast inputs"
      },
      {
        "name": "Dashboard host",
        "role": "Charts and threshold config"
      }
    ],
    "securityControls": [
      {
        "name": "Device credentials",
        "description": "Per-device certs or tokens; rotate on compromise."
      },
      {
        "name": "Actuator auth",
        "description": "Valve commands require authenticated device topic ACL."
      }
    ],
    "flow": {
      "title": "Control Loop",
      "nodes": [
        {
          "id": "soil",
          "label": "Soil Sensor",
          "layer": "Sense"
        },
        {
          "id": "wx",
          "label": "Weather API",
          "layer": "Sense"
        },
        {
          "id": "ctrl",
          "label": "Controller Logic",
          "layer": "Decide",
          "emphasis": true
        },
        {
          "id": "valve",
          "label": "Actuator",
          "layer": "Act"
        },
        {
          "id": "dash",
          "label": "Cloud Dashboard",
          "layer": "Observe"
        }
      ],
      "edges": [
        {
          "from": "soil",
          "to": "ctrl",
          "label": "moisture"
        },
        {
          "from": "wx",
          "to": "ctrl",
          "label": "forecast"
        },
        {
          "from": "ctrl",
          "to": "valve",
          "label": "open/close"
        },
        {
          "from": "ctrl",
          "to": "dash",
          "label": "telemetry"
        }
      ]
    },
    "chart": {
      "title": "Water Events (illustrative / week)",
      "values": [
        {
          "label": "Timer-only v1",
          "value": 14
        },
        {
          "label": "Sensor+weather v2",
          "value": 6
        }
      ]
    },
    "body": [
      "Fail-safe matters: define behavior when cloud or weather API is down."
    ],
    "lessonsLearned": [
      "Local control should work offline; cloud is for visibility and tuning.",
      "Alert on stuck valves, not only dry soil."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": true,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "cold-chain-sensor-simulator",
    "title": "Cold-Chain LoRaWAN Sensor Simulator",
    "date": "2025-08-05",
    "category": "open-source",
    "tags": [
      "LoRaWAN",
      "Testing",
      "IoT"
    ],
    "summary": "Open-source tool generating realistic LoRaWAN payloads for demos and integration tests.",
    "overview": [
      "Open-source tool generating realistic LoRaWAN payloads for demos and integration tests.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Simulator host",
        "role": "Primary platform component"
      },
      {
        "name": "Payload schemas",
        "role": "Supporting component"
      },
      {
        "name": "Optional MQTT broker",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Signed test payloads only in non-prod",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Sensor Sim",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Gateway Emulator",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "App Ingest",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 5
        },
        {
          "label": "Ops leverage",
          "value": 6
        },
        {
          "label": "Security sensitivity",
          "value": 4
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": true,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "offline-first-iot-gateway",
    "title": "Offline-First IoT Gateway Design",
    "date": "2025-08-06",
    "category": "architecture",
    "tags": [
      "Edge",
      "MQTT",
      "Store-and-Forward"
    ],
    "summary": "Buffering sensor data locally and syncing to cloud when connectivity returns.",
    "overview": [
      "Buffering sensor data locally and syncing to cloud when connectivity returns.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Local SQLite/files",
        "role": "Primary platform component"
      },
      {
        "name": "MQTT bridge",
        "role": "Supporting component"
      },
      {
        "name": "Cloud ingest API",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Encrypted local store",
        "description": "Documented control for this design; expand with implementation detail."
      },
      {
        "name": "Device mutual auth",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Sensors",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Local Buffer",
          "layer": "Step 2",
          "emphasis": false
        },
        {
          "id": "n2",
          "label": "Sync Agent",
          "layer": "Step 3",
          "emphasis": true
        },
        {
          "id": "n3",
          "label": "Cloud",
          "layer": "Step 4",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 6
        },
        {
          "label": "Ops leverage",
          "value": 7
        },
        {
          "label": "Security sensitivity",
          "value": 5
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "generalized-doc-to-data-pipeline",
    "title": "Generalized Document-to-Structured-Data Pipeline",
    "date": "2025-08-07",
    "category": "open-source",
    "tags": [
      "LLM",
      "ETL",
      "Automation"
    ],
    "summary": "Decoupling the MICROS→Claude→Sheets pattern into a reusable pipeline.",
    "overview": [
      "Decoupling the MICROS→Claude→Sheets pattern into a reusable pipeline.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Object storage",
        "role": "Primary platform component"
      },
      {
        "name": "LLM API",
        "role": "Supporting component"
      },
      {
        "name": "Destination adapters",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Secret management",
        "description": "Documented control for this design; expand with implementation detail."
      },
      {
        "name": "Data redaction hooks",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Source",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Parse",
          "layer": "Step 2",
          "emphasis": false
        },
        {
          "id": "n2",
          "label": "Validate",
          "layer": "Step 3",
          "emphasis": true
        },
        {
          "id": "n3",
          "label": "Sink",
          "layer": "Step 4",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 7
        },
        {
          "label": "Ops leverage",
          "value": 8
        },
        {
          "label": "Security sensitivity",
          "value": 6
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "generalized-vision-anomaly-tool",
    "title": "Reusable RTSP Anomaly Detector",
    "date": "2025-07-08",
    "category": "open-source",
    "tags": [
      "Vision",
      "RTSP",
      "Webhooks"
    ],
    "summary": "Configurable normal baseline with webhook/Telegram alerting for any RTSP stream.",
    "overview": [
      "Configurable normal baseline with webhook/Telegram alerting for any RTSP stream.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Vision model API",
        "role": "Primary platform component"
      },
      {
        "name": "Worker fleet",
        "role": "Supporting component"
      },
      {
        "name": "Webhook sink",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Stream credential vault",
        "description": "Documented control for this design; expand with implementation detail."
      },
      {
        "name": "Alert allowlists",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "RTSP",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Sampler",
          "layer": "Step 2",
          "emphasis": false
        },
        {
          "id": "n2",
          "label": "Model",
          "layer": "Step 3",
          "emphasis": true
        },
        {
          "id": "n3",
          "label": "Webhook",
          "layer": "Step 4",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 8
        },
        {
          "label": "Ops leverage",
          "value": 9
        },
        {
          "label": "Security sensitivity",
          "value": 7
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "gps-denied-drone-nav-poc",
    "title": "GPS-Denied Drone Navigation PoC",
    "date": "2025-07-09",
    "category": "research",
    "tags": [
      "Optical Flow",
      "IMU",
      "Robotics"
    ],
    "summary": "Optical flow + IMU fusion for position-holding without GPS as a differentiator project.",
    "overview": [
      "Optical flow + IMU fusion for position-holding without GPS as a differentiator project.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Edge compute on craft",
        "role": "Primary platform component"
      },
      {
        "name": "Sensor fusion stack",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Physical safety geofence in testing",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Camera",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Optical Flow",
          "layer": "Step 2",
          "emphasis": false
        },
        {
          "id": "n2",
          "label": "Fusion",
          "layer": "Step 3",
          "emphasis": true
        },
        {
          "id": "n3",
          "label": "Hold",
          "layer": "Step 4",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 9
        },
        {
          "label": "Ops leverage",
          "value": 6
        },
        {
          "label": "Security sensitivity",
          "value": 8
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "iot-alerting-runbook-design",
    "title": "Designing IoT Alert Runbooks Operators Will Use",
    "date": "2025-07-10",
    "category": "learning",
    "tags": [
      "Ops",
      "Alerting",
      "Runbooks"
    ],
    "summary": "What belongs in an alert message vs a linked runbook for cold-chain incidents.",
    "overview": [
      "What belongs in an alert message vs a linked runbook for cold-chain incidents.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Notification channels",
        "role": "Primary platform component"
      },
      {
        "name": "Doc hosting",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Access control on runbooks",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Alert",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Triage",
          "layer": "Step 2",
          "emphasis": false
        },
        {
          "id": "n2",
          "label": "Runbook",
          "layer": "Step 3",
          "emphasis": true
        },
        {
          "id": "n3",
          "label": "Resolve",
          "layer": "Step 4",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 5
        },
        {
          "label": "Ops leverage",
          "value": 7
        },
        {
          "label": "Security sensitivity",
          "value": 9
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "supabase-rls-patterns-multitenant",
    "title": "Supabase RLS Patterns for Multi-Tenant Apps",
    "date": "2025-06-11",
    "category": "tutorial",
    "tags": [
      "Supabase",
      "Postgres",
      "RLS"
    ],
    "summary": "Practical RLS patterns that keep tenant telemetry isolated without killing query UX.",
    "overview": [
      "Practical RLS patterns that keep tenant telemetry isolated without killing query UX.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Supabase Auth",
        "role": "Primary platform component"
      },
      {
        "name": "Postgres RLS",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Tenant claims in JWT",
        "description": "Documented control for this design; expand with implementation detail."
      },
      {
        "name": "Defense in depth",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Request",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Auth",
          "layer": "Step 2",
          "emphasis": false
        },
        {
          "id": "n2",
          "label": "RLS",
          "layer": "Step 3",
          "emphasis": true
        },
        {
          "id": "n3",
          "label": "Rows",
          "layer": "Step 4",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 6
        },
        {
          "label": "Ops leverage",
          "value": 8
        },
        {
          "label": "Security sensitivity",
          "value": 4
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "mqtt-vs-https-telemetry",
    "title": "MQTT vs HTTPS for Site Telemetry",
    "date": "2025-06-12",
    "category": "comparison",
    "tags": [
      "MQTT",
      "HTTPS",
      "IoT"
    ],
    "summary": "When to prefer MQTT for high-frequency sensors versus HTTPS webhooks for sparse events.",
    "overview": [
      "When to prefer MQTT for high-frequency sensors versus HTTPS webhooks for sparse events.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "IoT Core / broker",
        "role": "Primary platform component"
      },
      {
        "name": "API Gateway",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "TLS and topic ACLs",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Device",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Protocol Choice",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "Cloud",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 7
        },
        {
          "label": "Ops leverage",
          "value": 9
        },
        {
          "label": "Security sensitivity",
          "value": 5
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "telegram-as-ops-bus",
    "title": "Using Telegram as an Ops Notification Bus",
    "date": "2025-06-13",
    "category": "learning",
    "tags": [
      "Telegram",
      "SRE"
    ],
    "summary": "Pros/cons of Telegram for ops alerts versus email/PagerDuty, with guardrails.",
    "overview": [
      "Pros/cons of Telegram for ops alerts versus email/PagerDuty, with guardrails.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Bot API",
        "role": "Primary platform component"
      },
      {
        "name": "Optional relay",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Chat allowlists",
        "description": "Documented control for this design; expand with implementation detail."
      },
      {
        "name": "No secrets in messages",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Event",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Bot",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "On-call Chat",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 8
        },
        {
          "label": "Ops leverage",
          "value": 6
        },
        {
          "label": "Security sensitivity",
          "value": 6
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "sap-sod-lessons-for-cloud-iam",
    "title": "SAP SoD Lessons Applied to Cloud IAM",
    "date": "2025-05-14",
    "category": "learning",
    "tags": [
      "SAP",
      "IAM",
      "SoD"
    ],
    "summary": "How segregation-of-duties thinking from SAP security translates to AWS IAM role design.",
    "overview": [
      "How segregation-of-duties thinking from SAP security translates to AWS IAM role design.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "IAM",
        "role": "Primary platform component"
      },
      {
        "name": "IdP",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Least privilege",
        "description": "Documented control for this design; expand with implementation detail."
      },
      {
        "name": "Access reviews",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Identity",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Role",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "Permission Boundary",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 9
        },
        {
          "label": "Ops leverage",
          "value": 7
        },
        {
          "label": "Security sensitivity",
          "value": 7
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "aws-route53-health-check-tuning",
    "title": "Tuning Route 53 Health Checks Without Flapping",
    "date": "2025-05-15",
    "category": "tutorial",
    "tags": [
      "Route 53",
      "Networking"
    ],
    "summary": "Intervals, thresholds, and endpoint design to avoid false failovers.",
    "overview": [
      "Intervals, thresholds, and endpoint design to avoid false failovers.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Route 53",
        "role": "Primary platform component"
      },
      {
        "name": "Target APIs",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Dedicated health path",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Probe",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Evaluate",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "DNS Action",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 5
        },
        {
          "label": "Ops leverage",
          "value": 8
        },
        {
          "label": "Security sensitivity",
          "value": 8
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "edge-buffering-strategies",
    "title": "Edge Buffering Strategies When WAN Dies",
    "date": "2025-05-16",
    "category": "architecture",
    "tags": [
      "Edge",
      "Resilience"
    ],
    "summary": "Disk vs memory queues, backpressure, and replay idempotency for gateways.",
    "overview": [
      "Disk vs memory queues, backpressure, and replay idempotency for gateways.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Local storage",
        "role": "Primary platform component"
      },
      {
        "name": "Sync workers",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "At-rest encryption",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Outage",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Buffer",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "Replay",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 6
        },
        {
          "label": "Ops leverage",
          "value": 9
        },
        {
          "label": "Security sensitivity",
          "value": 9
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "claude-json-schema-validation",
    "title": "Force Structure: JSON Schema After LLM Extraction",
    "date": "2025-04-17",
    "category": "tutorial",
    "tags": [
      "Claude",
      "Validation"
    ],
    "summary": "A practical pattern for validating LLM outputs before they touch spreadsheets or databases.",
    "overview": [
      "A practical pattern for validating LLM outputs before they touch spreadsheets or databases.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "LLM API",
        "role": "Primary platform component"
      },
      {
        "name": "Validator service",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Prompt injection awareness",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "LLM",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Schema",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "Accept/Reject",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 7
        },
        {
          "label": "Ops leverage",
          "value": 6
        },
        {
          "label": "Security sensitivity",
          "value": 4
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "vlan-design-for-franchise-stores",
    "title": "VLAN Design Checklist for Franchise Locations",
    "date": "2025-04-18",
    "category": "tutorial",
    "tags": [
      "Networking",
      "Retail"
    ],
    "summary": "A repeatable VLAN layout for POS, cameras, guest, and IoT devices.",
    "overview": [
      "A repeatable VLAN layout for POS, cameras, guest, and IoT devices.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Firewall",
        "role": "Primary platform component"
      },
      {
        "name": "Switching",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Inter-VLAN deny defaults",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Zones",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "ACLs",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "Monitoring",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 8
        },
        {
          "label": "Ops leverage",
          "value": 7
        },
        {
          "label": "Security sensitivity",
          "value": 5
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "competing-paas-vs-aws-for-saas",
    "title": "PaaS vs Raw AWS for Early SaaS",
    "date": "2025-04-19",
    "category": "comparison",
    "tags": [
      "Vercel",
      "AWS",
      "SaaS"
    ],
    "summary": "Decision framework for when managed platforms beat DIY AWS for a young SaaS.",
    "overview": [
      "Decision framework for when managed platforms beat DIY AWS for a young SaaS.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Vercel/Supabase",
        "role": "Primary platform component"
      },
      {
        "name": "AWS",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Shared responsibility clarity",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Stage",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Constraints",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "Platform Choice",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 9
        },
        {
          "label": "Ops leverage",
          "value": 8
        },
        {
          "label": "Security sensitivity",
          "value": 6
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "observability-for-iot-fleets",
    "title": "Observability Basics for IoT Device Fleets",
    "date": "2025-03-20",
    "category": "learning",
    "tags": [
      "Observability",
      "IoT"
    ],
    "summary": "Metrics that matter: last-seen, battery, gateway health, and alert volume.",
    "overview": [
      "Metrics that matter: last-seen, battery, gateway health, and alert volume.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "CloudWatch/metrics store",
        "role": "Primary platform component"
      }
    ],
    "securityControls": [
      {
        "name": "Least privilege metrics access",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Device",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Metrics",
          "layer": "Step 2",
          "emphasis": false
        },
        {
          "id": "n2",
          "label": "Dashboard",
          "layer": "Step 3",
          "emphasis": true
        },
        {
          "id": "n3",
          "label": "Action",
          "layer": "Step 4",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 5
        },
        {
          "label": "Ops leverage",
          "value": 9
        },
        {
          "label": "Security sensitivity",
          "value": 7
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "securing-n8n-in-production",
    "title": "Securing n8n for Production Automations",
    "date": "2025-03-21",
    "category": "tutorial",
    "tags": [
      "n8n",
      "Security"
    ],
    "summary": "Credential hygiene, webhook auth, and network placement for workflow engines.",
    "overview": [
      "Credential hygiene, webhook auth, and network placement for workflow engines.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "n8n host",
        "role": "Primary platform component"
      },
      {
        "name": "Secrets store",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "SSO if available",
        "description": "Documented control for this design; expand with implementation detail."
      },
      {
        "name": "Webhook signatures",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Trigger",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Auth",
          "layer": "Step 2",
          "emphasis": false
        },
        {
          "id": "n2",
          "label": "Workflow",
          "layer": "Step 3",
          "emphasis": true
        },
        {
          "id": "n3",
          "label": "Sink",
          "layer": "Step 4",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 6
        },
        {
          "label": "Ops leverage",
          "value": 6
        },
        {
          "label": "Security sensitivity",
          "value": 8
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "building-portfolio-writeup-template",
    "title": "Why Every Write-up Needs the Same Skeleton",
    "date": "2025-03-22",
    "category": "learning",
    "tags": [
      "Documentation",
      "Portfolio"
    ],
    "summary": "The template behind this blog: services, security, flow, chart, screenshot, lessons.",
    "overview": [
      "The template behind this blog: services, security, flow, chart, screenshot, lessons.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "Static hosting",
        "role": "Primary platform component"
      }
    ],
    "securityControls": [
      {
        "name": "No secrets in public posts",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Draft",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Template",
          "layer": "Step 2",
          "emphasis": false
        },
        {
          "id": "n2",
          "label": "Review",
          "layer": "Step 3",
          "emphasis": true
        },
        {
          "id": "n3",
          "label": "Publish",
          "layer": "Step 4",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        },
        {
          "from": "n2",
          "to": "n3",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 7
        },
        {
          "label": "Ops leverage",
          "value": 7
        },
        {
          "label": "Security sensitivity",
          "value": 9
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "azure-vs-aws-cert-path",
    "title": "AWS SAA vs Azure AZ-104: What Changed in Practice",
    "date": "2025-02-23",
    "category": "comparison",
    "tags": [
      "AWS",
      "Azure",
      "Certs"
    ],
    "summary": "How certification study mapped to real tasks across AWS and Azure admin work.",
    "overview": [
      "How certification study mapped to real tasks across AWS and Azure admin work.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "AWS",
        "role": "Primary platform component"
      },
      {
        "name": "Azure",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "IAM/Entra parallels",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Study",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Lab",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "Production Pattern",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 8
        },
        {
          "label": "Ops leverage",
          "value": 8
        },
        {
          "label": "Security sensitivity",
          "value": 4
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  },
  {
    "readTime": "6 min read",
    "featured": false,
    "screenshot": {
      "src": null,
      "caption": "Architecture or UI screenshot TBD."
    },
    "slug": "from-store-ops-to-cloud-engineering",
    "title": "From Franchise Ops to Cloud Engineering",
    "date": "2025-02-24",
    "category": "learning",
    "tags": [
      "Career",
      "Ops"
    ],
    "summary": "How Baskin-Robbins operations problems became the backlog for automation and cloud projects.",
    "overview": [
      "How Baskin-Robbins operations problems became the backlog for automation and cloud projects.",
      "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later."
    ],
    "cloudServices": [
      {
        "name": "AWS ops app",
        "role": "Primary platform component"
      },
      {
        "name": "Automation",
        "role": "Supporting component"
      }
    ],
    "securityControls": [
      {
        "name": "Practical least privilege",
        "description": "Documented control for this design; expand with implementation detail."
      }
    ],
    "flow": {
      "title": "High-Level Flow",
      "nodes": [
        {
          "id": "n0",
          "label": "Pain",
          "layer": "Step 1",
          "emphasis": false
        },
        {
          "id": "n1",
          "label": "Script",
          "layer": "Step 2",
          "emphasis": true
        },
        {
          "id": "n2",
          "label": "Platform",
          "layer": "Step 3",
          "emphasis": false
        }
      ],
      "edges": [
        {
          "from": "n0",
          "to": "n1",
          "label": "next"
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "next"
        }
      ]
    },
    "chart": {
      "title": "Placeholder Scorecard",
      "subtitle": "Replace with measured data.",
      "values": [
        {
          "label": "Complexity",
          "value": 9
        },
        {
          "label": "Ops leverage",
          "value": 9
        },
        {
          "label": "Security sensitivity",
          "value": 5
        }
      ]
    },
    "body": [
      "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio."
    ],
    "lessonsLearned": [
      "Keep the post template identical so readers know where to find architecture and security.",
      "Ship screenshots and real charts before calling a write-up complete.",
      "Prefer concrete numbers over adjectives whenever possible."
    ]
  }
];

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedPosts(limit = 6) {
  const featured = blogPosts.filter((p) => p.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  return blogPosts.slice(0, limit);
}

export const blogCategories = [...new Set(blogPosts.map((p) => p.category))];
