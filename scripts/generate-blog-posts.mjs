import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function post(p) {
  return {
    readTime: p.readTime || "6 min read",
    featured: !!p.featured,
    screenshot: p.screenshot || {
      src: null,
      caption: p.screenshotCaption || "Architecture or UI screenshot TBD.",
    },
    ...p,
  };
}

const posts = [
  post({
    slug: "sensitii-multi-tenant-iot-platform",
    title: "Building Sensitii: Multi-Tenant Cold-Chain Monitoring",
    date: "2026-06-15",
    category: "case-study",
    tags: ["Sensitii", "Next.js", "Supabase", "IoT"],
    featured: true,
    summary:
      "How a multi-tenant SaaS on Next.js, Supabase, and Vercel delivers real-time compliance telemetry across commercial sites.",
    overview: [
      "Sensitii centralizes environmental telemetry for restaurants and cold-chain sites so operators can monitor thresholds, alert on drift, and keep audit history ready for inspections.",
      "This write-up outlines the tenancy model, ingestion path, and the operational workflows the platform replaced.",
    ],
    cloudServices: [
      { name: "Vercel", role: "App hosting and preview deployments" },
      { name: "Supabase (Postgres)", role: "Multi-tenant data store and auth" },
      { name: "Supabase Realtime", role: "Live dashboard updates" },
      { name: "AWS IoT / Edge devices", role: "Gateway and sensor connectivity at sites" },
    ],
    securityControls: [
      {
        name: "Tenant-scoped RLS",
        description:
          "Postgres row-level security isolates customer telemetry by tenant id.",
      },
      {
        name: "Auth + RBAC",
        description:
          "Role-based access for operators vs admins; MFA-ready identity path.",
      },
      {
        name: "TLS everywhere",
        description:
          "HTTPS for web and encrypted transport for device/API traffic.",
      },
    ],
    flow: {
      title: "Telemetry to Compliance Workflow",
      nodes: [
        { id: "sensors", label: "LoRaWAN Sensors", layer: "Edge" },
        { id: "gateway", label: "Site Gateway", layer: "Edge" },
        { id: "ingest", label: "Ingestion API", layer: "Cloud", emphasis: true },
        { id: "db", label: "Supabase DB", layer: "Data" },
        { id: "alert", label: "Alert Rules", layer: "Ops" },
        { id: "ui", label: "Operator Dashboard", layer: "App" },
      ],
      edges: [
        { from: "sensors", to: "gateway", label: "RF / LoRa" },
        { from: "gateway", to: "ingest", label: "MQTT/HTTPS" },
        { from: "ingest", to: "db", label: "persist" },
        { from: "db", to: "alert", label: "threshold eval" },
        { from: "alert", to: "ui", label: "notify" },
      ],
    },
    chart: {
      title: "Operational Impact (illustrative)",
      subtitle: "Replace with measured production metrics.",
      unit: "hrs/mo",
      values: [
        { label: "Manual monitoring before", value: 100, display: "~100" },
        { label: "Manual monitoring after", value: 10, display: "~10" },
        { label: "Hours recovered", value: 90, display: "~90" },
      ],
    },
    body: [
      "Tenant isolation and alert rule design were the hard parts — not the dashboard UI. Getting ingestion idempotent and audit history queryable paid off during compliance reviews.",
      "Next iteration focus: tighter edge offline buffering and clearer per-site runbooks embedded in the product.",
    ],
    lessonsLearned: [
      "Model tenancy and RLS before shipping features that assume shared tables.",
      "Alert fatigue is a product problem — tune thresholds with operators, not only engineers.",
      "Audit-ready history is a first-class requirement for compliance customers.",
    ],
  }),
  post({
    slug: "n8n-micros-claude-sheets-pipeline",
    title: "MICROS XLSX → Claude → Google Sheets with n8n",
    date: "2026-05-20",
    category: "tutorial",
    tags: ["n8n", "Claude", "Automation", "Sheets"],
    featured: true,
    summary:
      "An automated reporting pipeline that turns Oracle MICROS exports into structured multi-tab Google Sheets.",
    overview: [
      "Weekly MICROS exports were eating operator time. n8n orchestrates file pickup, Claude parsing, and Sheets tab updates so reporting stays consistent.",
    ],
    cloudServices: [
      { name: "n8n (self-hosted or cloud)", role: "Workflow orchestration" },
      { name: "Anthropic Claude API", role: "Structured extraction from messy XLSX context" },
      { name: "Google Sheets API", role: "Multi-tab report destination" },
      { name: "Object storage / Drive", role: "Raw export landing zone" },
    ],
    securityControls: [
      {
        name: "API key vaulting",
        description:
          "Claude and Google credentials stored in n8n credentials, not in workflow JSON.",
      },
      {
        name: "Least-privilege Sheets scope",
        description: "Service account limited to target workbook folders.",
      },
      {
        name: "PII minimization",
        description:
          "Strip unnecessary employee/customer fields before model calls when possible.",
      },
    ],
    flow: {
      title: "Document-to-Structured Pipeline",
      nodes: [
        { id: "xls", label: "MICROS XLSX", layer: "Source" },
        { id: "n8n", label: "n8n Workflow", layer: "Orchestration", emphasis: true },
        { id: "claude", label: "Claude API", layer: "AI" },
        { id: "validate", label: "Schema Validate", layer: "Quality" },
        { id: "sheets", label: "Google Sheets", layer: "Output" },
      ],
      edges: [
        { from: "xls", to: "n8n", label: "ingest" },
        { from: "n8n", to: "claude", label: "prompt + chunks" },
        { from: "claude", to: "validate", label: "JSON" },
        { from: "validate", to: "sheets", label: "write tabs" },
      ],
    },
    chart: {
      title: "Reporting Cycle Time (illustrative)",
      unit: "min",
      values: [
        { label: "Manual spreadsheet build", value: 90 },
        { label: "Automated pipeline", value: 8 },
      ],
    },
    body: [
      "Schema validation after the model response is non-negotiable. Claude is flexible; Sheets formulas are not.",
    ],
    lessonsLearned: [
      "Separate extraction prompts from formatting prompts.",
      "Always validate model output against a JSON schema before writing.",
      "Version the workbook tab layout so automation does not silently drift.",
    ],
  }),
  post({
    slug: "jolt-telegram-reorder-bot",
    title: "Event-Driven Inventory Reorder Bot on Telegram",
    date: "2026-04-12",
    category: "tutorial",
    tags: ["Telegram", "Node.js", "Inventory"],
    featured: true,
    summary:
      "A Telegram bot that turns inventory events into actionable reorder recommendations for store operators.",
    overview: [
      "Instead of digging through inventory UIs, managers get Telegram prompts when stock crosses reorder points, with suggested quantities.",
    ],
    cloudServices: [
      { name: "Node.js on cloud host", role: "Bot runtime and webhook handler" },
      { name: "Telegram Bot API", role: "Operator notification channel" },
      { name: "Inventory data source", role: "Stock levels and usage velocity" },
    ],
    securityControls: [
      {
        name: "Chat allowlisting",
        description:
          "Only approved Telegram chat IDs receive and can acknowledge alerts.",
      },
      {
        name: "Webhook secret",
        description: "Validate Telegram webhook authenticity.",
      },
    ],
    flow: {
      title: "Reorder Signal Path",
      nodes: [
        { id: "inv", label: "Inventory Event", layer: "Source" },
        { id: "rules", label: "Reorder Rules", layer: "Logic", emphasis: true },
        { id: "bot", label: "Telegram Bot", layer: "Notify" },
        { id: "mgr", label: "Manager Action", layer: "Ops" },
      ],
      edges: [
        { from: "inv", to: "rules", label: "threshold check" },
        { from: "rules", to: "bot", label: "recommend qty" },
        { from: "bot", to: "mgr", label: "ack / order" },
      ],
    },
    chart: {
      title: "Response Latency (illustrative)",
      unit: "min",
      values: [
        { label: "Notice stockout (before)", value: 240 },
        { label: "Alert to acknowledge (after)", value: 15 },
      ],
    },
    body: [
      "Keep messages short: item, current qty, suggested order, and one-tap ack.",
    ],
    lessonsLearned: [
      "Alert channels fail if the wrong people are in the chat.",
      "Recommendations need unit and vendor context or they get ignored.",
    ],
  }),
  post({
    slug: "gemini-vision-anomaly-detection",
    title: "Real-Time Anomaly Detection with Gemini 2.5 Flash",
    date: "2026-03-28",
    category: "case-study",
    tags: ["Gemini", "Vision", "Telegram", "RTSP"],
    featured: true,
    summary:
      "Processing GoPro/Nest feeds with Gemini for operational anomaly detection and Telegram alerts.",
    overview: [
      "Camera feeds become structured events when a vision model compares frames against a normal baseline and pushes anomalies to Telegram.",
    ],
    cloudServices: [
      { name: "Gemini 2.5 Flash", role: "Vision anomaly classification" },
      { name: "Compute worker", role: "Frame sampling from RTSP/streams" },
      { name: "Telegram", role: "Alert delivery" },
    ],
    securityControls: [
      {
        name: "Stream access control",
        description:
          "Camera credentials and RTSP endpoints restricted to the worker.",
      },
      {
        name: "Retention policy",
        description:
          "Avoid storing raw video longer than needed; keep event metadata.",
      },
    ],
    flow: {
      title: "Vision Alert Pipeline",
      nodes: [
        { id: "cam", label: "Camera Feed", layer: "Edge" },
        { id: "sample", label: "Frame Sampler", layer: "Worker" },
        { id: "gemini", label: "Gemini Flash", layer: "AI", emphasis: true },
        { id: "tg", label: "Telegram Alert", layer: "Notify" },
      ],
      edges: [
        { from: "cam", to: "sample", label: "RTSP" },
        { from: "sample", to: "gemini", label: "frames + baseline" },
        { from: "gemini", to: "tg", label: "anomaly score" },
      ],
    },
    chart: {
      title: "Signal Quality (illustrative)",
      unit: "%",
      values: [
        { label: "True positive rate (target)", value: 85 },
        { label: "False positive rate (target)", value: 12 },
      ],
    },
    body: [
      "Baseline definition matters more than model brand. Document what normal looks like per camera angle.",
    ],
    lessonsLearned: [
      "Sample rate vs cost is the main tradeoff.",
      "Operators need annotated frames, not just text labels.",
    ],
  }),
  post({
    slug: "captive-portal-vlan-email-capture",
    title: "Captive Portal Email Capture on VLAN-Separated Wi‑Fi",
    date: "2026-02-18",
    category: "tutorial",
    tags: ["Networking", "VLAN", "Marketing Ops"],
    featured: false,
    summary:
      "Designing a customer Wi‑Fi signup flow that respects store network segmentation.",
    overview: [
      "Guest Wi‑Fi should never touch POS VLANs. This write-up covers captive portal placement, DHCP/DNS considerations, and email capture handoff.",
    ],
    cloudServices: [
      { name: "Portal host", role: "Captive landing page and form API" },
      { name: "Email/CRM destination", role: "Store captured emails" },
      { name: "Firewall / AP controller", role: "VLAN enforcement and redirect ACLs" },
    ],
    securityControls: [
      {
        name: "VLAN isolation",
        description:
          "Guest SSID mapped to isolated VLAN with no route to POS or cameras.",
      },
      {
        name: "Egress filtering",
        description:
          "Allow portal + DNS + required auth endpoints only until authenticated.",
      },
      {
        name: "Consent logging",
        description:
          "Record timestamp and terms acceptance for marketing use.",
      },
    ],
    flow: {
      title: "Guest Join Flow",
      nodes: [
        { id: "device", label: "Guest Device", layer: "Client" },
        { id: "ap", label: "AP / Controller", layer: "Network" },
        { id: "portal", label: "Captive Portal", layer: "App", emphasis: true },
        { id: "crm", label: "Email List", layer: "CRM" },
        { id: "inet", label: "Internet Access", layer: "Egress" },
      ],
      edges: [
        { from: "device", to: "ap", label: "associate" },
        { from: "ap", to: "portal", label: "redirect" },
        { from: "portal", to: "crm", label: "capture" },
        { from: "portal", to: "inet", label: "authorize" },
      ],
    },
    chart: {
      title: "Network Zones",
      unit: "zones",
      values: [
        { label: "POS VLAN (restricted)", value: 1 },
        { label: "Ops VLAN", value: 1 },
        { label: "Guest VLAN", value: 1 },
      ],
    },
    body: ["Test with multiple phone OSes — captive portal detection differs."],
    lessonsLearned: [
      "Never put guest DHCP in the same broadcast domain as POS.",
      "Portal uptime matters; a down portal means angry customers and open tickets.",
    ],
  }),
  post({
    slug: "raspberry-pi-signage-moode-audio",
    title: "Raspberry Pi Signage + Scheduled Bluetooth Audio",
    date: "2026-01-30",
    category: "tutorial",
    tags: ["Raspberry Pi", "Screenly", "moOde"],
    featured: false,
    summary:
      "Running Screenly across four TVs and moOde for scheduled Bluetooth audio playback.",
    overview: [
      "Store ambiance needs both visual and audio consistency. Pis handle signage and scheduled playlists without a full media server.",
    ],
    cloudServices: [
      { name: "Screenly / Anthias", role: "Digital signage player" },
      { name: "moOde audio", role: "Scheduled Bluetooth playback" },
      { name: "Optional remote management", role: "SSH / VPN for updates" },
    ],
    securityControls: [
      { name: "SSH key auth", description: "Disable password SSH on Pis." },
      {
        name: "Network segment",
        description: "Media Pis on ops VLAN, not guest.",
      },
    ],
    flow: {
      title: "Media Stack",
      nodes: [
        { id: "cms", label: "Content Source", layer: "Input" },
        { id: "pi", label: "Raspberry Pi", layer: "Edge", emphasis: true },
        { id: "tv", label: "TV Displays", layer: "Output" },
        { id: "bt", label: "Bluetooth Audio", layer: "Output" },
      ],
      edges: [
        { from: "cms", to: "pi", label: "assets/schedule" },
        { from: "pi", to: "tv", label: "HDMI" },
        { from: "pi", to: "bt", label: "A2DP schedule" },
      ],
    },
    chart: {
      title: "Fleet Size",
      values: [
        { label: "Signage displays", value: 4 },
        { label: "Audio zones", value: 1 },
      ],
    },
    body: ["Power and SD card reliability dominate long-term ops cost."],
    lessonsLearned: [
      "Use quality PSUs; flaky power looks like software bugs.",
      "Document which Pi owns which TV and Bluetooth sink.",
    ],
  }),
  post({
    slug: "multi-region-failover-rto-rpo",
    title: "Multi-Region Failover: RTO/RPO Tradeoffs on AWS",
    date: "2025-12-10",
    category: "comparison",
    tags: ["AWS", "Route 53", "HA", "DR"],
    featured: true,
    summary:
      "Deploying an API in two regions with Route 53 health checks and documenting recovery objectives.",
    overview: [
      "Active-passive vs active-active changes cost and complexity. This demo measures failover behavior and clarifies RTO/RPO choices.",
    ],
    cloudServices: [
      { name: "Amazon Route 53", role: "DNS failover with health checks" },
      { name: "Region A compute", role: "Primary API" },
      { name: "Region B compute", role: "Standby or secondary API" },
      { name: "Cross-region data strategy", role: "Replication or rebuild path" },
    ],
    securityControls: [
      {
        name: "IAM least privilege",
        description: "Separate deploy roles per region.",
      },
      {
        name: "Health-check isolation",
        description:
          "Health endpoints do not expose internal diagnostics publicly.",
      },
    ],
    flow: {
      title: "Failover Path",
      nodes: [
        { id: "user", label: "Client", layer: "User" },
        { id: "r53", label: "Route 53", layer: "DNS", emphasis: true },
        { id: "a", label: "Region A API", layer: "Primary" },
        { id: "b", label: "Region B API", layer: "Secondary" },
      ],
      edges: [
        { from: "user", to: "r53", label: "DNS" },
        { from: "r53", to: "a", label: "healthy" },
        { from: "r53", to: "b", label: "failover" },
      ],
    },
    chart: {
      title: "Design Targets (illustrative)",
      unit: "min",
      values: [
        { label: "RTO target", value: 15 },
        { label: "Observed failover", value: 8 },
        { label: "RPO target", value: 5 },
      ],
    },
    body: [
      "DNS TTL and health-check intervals dominate perceived RTO more than instance boot time in many designs.",
    ],
    lessonsLearned: [
      "Write the RTO/RPO decision down before building fancy automation.",
      "Test failover on a schedule; untested DR is fiction.",
    ],
  }),
  post({
    slug: "terraform-cdk-vs-managed-sensitii",
    title: "IaC Rebuild: Terraform/CDK vs Managed Platform Stack",
    date: "2025-11-22",
    category: "comparison",
    tags: ["Terraform", "CDK", "AWS", "Sensitii"],
    featured: false,
    summary:
      "A parallel AWS deployment of Sensitii-like infra comparing managed platforms against Terraform/CDK.",
    overview: [
      "Rebuilding core infra as code surfaces hidden coupling in managed stacks and clarifies what should stay PaaS vs what needs AWS control.",
    ],
    cloudServices: [
      { name: "AWS CDK / Terraform", role: "Infrastructure as code" },
      { name: "VPC + ECS/Lambda", role: "Compute packaging options" },
      { name: "RDS / managed DB alternatives", role: "Data layer comparison" },
      { name: "Existing Vercel/Supabase stack", role: "Baseline managed platform" },
    ],
    securityControls: [
      {
        name: "Policy-as-code",
        description: "IAM policies reviewed in PR diffs.",
      },
      {
        name: "Network baselines",
        description: "Private subnets and security groups defined in code.",
      },
    ],
    flow: {
      title: "Comparison Axes",
      nodes: [
        { id: "req", label: "Requirements", layer: "Input" },
        { id: "managed", label: "Managed Stack", layer: "Path A" },
        { id: "iac", label: "Terraform/CDK", layer: "Path B", emphasis: true },
        { id: "score", label: "Scorecard", layer: "Decision" },
      ],
      edges: [
        { from: "req", to: "managed", label: "speed" },
        { from: "req", to: "iac", label: "control" },
        { from: "managed", to: "score", label: "ops cost" },
        { from: "iac", to: "score", label: "flexibility" },
      ],
    },
    chart: {
      title: "Rough Tradeoffs (illustrative 1-10)",
      values: [
        { label: "Managed: speed to ship", value: 9 },
        { label: "Managed: deep AWS control", value: 4 },
        { label: "IaC: speed to ship", value: 5 },
        { label: "IaC: deep AWS control", value: 9 },
      ],
    },
    body: [
      "Hybrid wins often: keep DX-friendly app hosting, pull networking/secrets/observability into stricter IaC.",
    ],
    lessonsLearned: [
      "Do not rewrite what is not on the critical path for control.",
      "IaC value shows up in repeatability and reviews, not day-one demos.",
    ],
  }),
  post({
    slug: "cloud-cost-optimization-case-study",
    title: "Cloud Cost Optimization: Before/After Pass",
    date: "2025-10-15",
    category: "case-study",
    tags: ["FinOps", "AWS", "Cost"],
    featured: false,
    summary:
      "A structured cost-reduction pass on a cloud workload with measurable before/after categories.",
    overview: [
      "Cost work starts with attribution. This case study groups spend by idle resources, over-provisioned compute, and chatty data transfer.",
    ],
    cloudServices: [
      { name: "Cost Explorer / CUR", role: "Spend visibility" },
      { name: "Compute rightsizing", role: "EC2/Lambda/ECS tuning" },
      { name: "Storage lifecycle", role: "S3 tiers and retention" },
    ],
    securityControls: [
      {
        name: "No security trade for cost",
        description:
          "Avoid disabling logging/backups as a cost lever without explicit risk acceptance.",
      },
    ],
    flow: {
      title: "FinOps Loop",
      nodes: [
        { id: "measure", label: "Measure", layer: "1" },
        { id: "allocate", label: "Allocate", layer: "2" },
        { id: "optimize", label: "Optimize", layer: "3", emphasis: true },
        { id: "verify", label: "Verify", layer: "4" },
      ],
      edges: [
        { from: "measure", to: "allocate", label: "tags" },
        { from: "allocate", to: "optimize", label: "actions" },
        { from: "optimize", to: "verify", label: "next bill" },
      ],
    },
    chart: {
      title: "Monthly Spend (illustrative USD)",
      unit: "USD",
      values: [
        { label: "Before", value: 1200 },
        { label: "After", value: 740 },
      ],
    },
    body: ["Tagging gaps make optimization political. Fix tags first."],
    lessonsLearned: [
      "Idle environments and forgotten snapshots are free wins.",
      "Publish a cost dashboard owners actually look at.",
    ],
  }),
  post({
    slug: "garden-irrigation-v2-cloud-dashboard",
    title: "Garden Irrigation v2: Sensors, Weather, Cloud Dashboard",
    date: "2025-09-08",
    category: "tutorial",
    tags: ["IoT", "Sensors", "Dashboard"],
    featured: false,
    summary:
      "Extending a soil-moisture irrigation controller with weather API input, history, and alert thresholds.",
    overview: [
      "v1 watered on a timer. v2 waters on soil moisture and weather forecasts, with a cloud dashboard for history and alerts.",
    ],
    cloudServices: [
      { name: "IoT core / MQTT broker", role: "Device messaging" },
      { name: "Time-series store", role: "Moisture history" },
      { name: "Weather API", role: "Rain forecast inputs" },
      { name: "Dashboard host", role: "Charts and threshold config" },
    ],
    securityControls: [
      {
        name: "Device credentials",
        description: "Per-device certs or tokens; rotate on compromise.",
      },
      {
        name: "Actuator auth",
        description:
          "Valve commands require authenticated device topic ACL.",
      },
    ],
    flow: {
      title: "Control Loop",
      nodes: [
        { id: "soil", label: "Soil Sensor", layer: "Sense" },
        { id: "wx", label: "Weather API", layer: "Sense" },
        { id: "ctrl", label: "Controller Logic", layer: "Decide", emphasis: true },
        { id: "valve", label: "Actuator", layer: "Act" },
        { id: "dash", label: "Cloud Dashboard", layer: "Observe" },
      ],
      edges: [
        { from: "soil", to: "ctrl", label: "moisture" },
        { from: "wx", to: "ctrl", label: "forecast" },
        { from: "ctrl", to: "valve", label: "open/close" },
        { from: "ctrl", to: "dash", label: "telemetry" },
      ],
    },
    chart: {
      title: "Water Events (illustrative / week)",
      values: [
        { label: "Timer-only v1", value: 14 },
        { label: "Sensor+weather v2", value: 6 },
      ],
    },
    body: [
      "Fail-safe matters: define behavior when cloud or weather API is down.",
    ],
    lessonsLearned: [
      "Local control should work offline; cloud is for visibility and tuning.",
      "Alert on stuck valves, not only dry soil.",
    ],
  }),
];

const extras = [
  [
    "cold-chain-sensor-simulator",
    "Cold-Chain LoRaWAN Sensor Simulator",
    "open-source",
    ["LoRaWAN", "Testing", "IoT"],
    "Open-source tool generating realistic LoRaWAN payloads for demos and integration tests.",
    ["Simulator host", "Payload schemas", "Optional MQTT broker"],
    ["Signed test payloads only in non-prod"],
    "Sensor Sim → Gateway Emulator → App Ingest",
  ],
  [
    "offline-first-iot-gateway",
    "Offline-First IoT Gateway Design",
    "architecture",
    ["Edge", "MQTT", "Store-and-Forward"],
    "Buffering sensor data locally and syncing to cloud when connectivity returns.",
    ["Local SQLite/files", "MQTT bridge", "Cloud ingest API"],
    ["Encrypted local store", "Device mutual auth"],
    "Sensors → Local Buffer → Sync Agent → Cloud",
  ],
  [
    "generalized-doc-to-data-pipeline",
    "Generalized Document-to-Structured-Data Pipeline",
    "open-source",
    ["LLM", "ETL", "Automation"],
    "Decoupling the MICROS→Claude→Sheets pattern into a reusable pipeline.",
    ["Object storage", "LLM API", "Destination adapters"],
    ["Secret management", "Data redaction hooks"],
    "Source → Parse → Validate → Sink",
  ],
  [
    "generalized-vision-anomaly-tool",
    "Reusable RTSP Anomaly Detector",
    "open-source",
    ["Vision", "RTSP", "Webhooks"],
    "Configurable normal baseline with webhook/Telegram alerting for any RTSP stream.",
    ["Vision model API", "Worker fleet", "Webhook sink"],
    ["Stream credential vault", "Alert allowlists"],
    "RTSP → Sampler → Model → Webhook",
  ],
  [
    "gps-denied-drone-nav-poc",
    "GPS-Denied Drone Navigation PoC",
    "research",
    ["Optical Flow", "IMU", "Robotics"],
    "Optical flow + IMU fusion for position-holding without GPS as a differentiator project.",
    ["Edge compute on craft", "Sensor fusion stack"],
    ["Physical safety geofence in testing"],
    "Camera → Optical Flow → Fusion → Hold",
  ],
  [
    "iot-alerting-runbook-design",
    "Designing IoT Alert Runbooks Operators Will Use",
    "learning",
    ["Ops", "Alerting", "Runbooks"],
    "What belongs in an alert message vs a linked runbook for cold-chain incidents.",
    ["Notification channels", "Doc hosting"],
    ["Access control on runbooks"],
    "Alert → Triage → Runbook → Resolve",
  ],
  [
    "supabase-rls-patterns-multitenant",
    "Supabase RLS Patterns for Multi-Tenant Apps",
    "tutorial",
    ["Supabase", "Postgres", "RLS"],
    "Practical RLS patterns that keep tenant telemetry isolated without killing query UX.",
    ["Supabase Auth", "Postgres RLS"],
    ["Tenant claims in JWT", "Defense in depth"],
    "Request → Auth → RLS → Rows",
  ],
  [
    "mqtt-vs-https-telemetry",
    "MQTT vs HTTPS for Site Telemetry",
    "comparison",
    ["MQTT", "HTTPS", "IoT"],
    "When to prefer MQTT for high-frequency sensors versus HTTPS webhooks for sparse events.",
    ["IoT Core / broker", "API Gateway"],
    ["TLS and topic ACLs"],
    "Device → Protocol Choice → Cloud",
  ],
  [
    "telegram-as-ops-bus",
    "Using Telegram as an Ops Notification Bus",
    "learning",
    ["Telegram", "SRE"],
    "Pros/cons of Telegram for ops alerts versus email/PagerDuty, with guardrails.",
    ["Bot API", "Optional relay"],
    ["Chat allowlists", "No secrets in messages"],
    "Event → Bot → On-call Chat",
  ],
  [
    "sap-sod-lessons-for-cloud-iam",
    "SAP SoD Lessons Applied to Cloud IAM",
    "learning",
    ["SAP", "IAM", "SoD"],
    "How segregation-of-duties thinking from SAP security translates to AWS IAM role design.",
    ["IAM", "IdP"],
    ["Least privilege", "Access reviews"],
    "Identity → Role → Permission Boundary",
  ],
  [
    "aws-route53-health-check-tuning",
    "Tuning Route 53 Health Checks Without Flapping",
    "tutorial",
    ["Route 53", "Networking"],
    "Intervals, thresholds, and endpoint design to avoid false failovers.",
    ["Route 53", "Target APIs"],
    ["Dedicated health path"],
    "Probe → Evaluate → DNS Action",
  ],
  [
    "edge-buffering-strategies",
    "Edge Buffering Strategies When WAN Dies",
    "architecture",
    ["Edge", "Resilience"],
    "Disk vs memory queues, backpressure, and replay idempotency for gateways.",
    ["Local storage", "Sync workers"],
    ["At-rest encryption"],
    "Outage → Buffer → Replay",
  ],
  [
    "claude-json-schema-validation",
    "Force Structure: JSON Schema After LLM Extraction",
    "tutorial",
    ["Claude", "Validation"],
    "A practical pattern for validating LLM outputs before they touch spreadsheets or databases.",
    ["LLM API", "Validator service"],
    ["Prompt injection awareness"],
    "LLM → Schema → Accept/Reject",
  ],
  [
    "vlan-design-for-franchise-stores",
    "VLAN Design Checklist for Franchise Locations",
    "tutorial",
    ["Networking", "Retail"],
    "A repeatable VLAN layout for POS, cameras, guest, and IoT devices.",
    ["Firewall", "Switching"],
    ["Inter-VLAN deny defaults"],
    "Zones → ACLs → Monitoring",
  ],
  [
    "competing-paas-vs-aws-for-saas",
    "PaaS vs Raw AWS for Early SaaS",
    "comparison",
    ["Vercel", "AWS", "SaaS"],
    "Decision framework for when managed platforms beat DIY AWS for a young SaaS.",
    ["Vercel/Supabase", "AWS"],
    ["Shared responsibility clarity"],
    "Stage → Constraints → Platform Choice",
  ],
  [
    "observability-for-iot-fleets",
    "Observability Basics for IoT Device Fleets",
    "learning",
    ["Observability", "IoT"],
    "Metrics that matter: last-seen, battery, gateway health, and alert volume.",
    ["CloudWatch/metrics store"],
    ["Least privilege metrics access"],
    "Device → Metrics → Dashboard → Action",
  ],
  [
    "securing-n8n-in-production",
    "Securing n8n for Production Automations",
    "tutorial",
    ["n8n", "Security"],
    "Credential hygiene, webhook auth, and network placement for workflow engines.",
    ["n8n host", "Secrets store"],
    ["SSO if available", "Webhook signatures"],
    "Trigger → Auth → Workflow → Sink",
  ],
  [
    "building-portfolio-writeup-template",
    "Why Every Write-up Needs the Same Skeleton",
    "learning",
    ["Documentation", "Portfolio"],
    "The template behind this blog: services, security, flow, chart, screenshot, lessons.",
    ["Static hosting"],
    ["No secrets in public posts"],
    "Draft → Template → Review → Publish",
  ],
  [
    "azure-vs-aws-cert-path",
    "AWS SAA vs Azure AZ-104: What Changed in Practice",
    "comparison",
    ["AWS", "Azure", "Certs"],
    "How certification study mapped to real tasks across AWS and Azure admin work.",
    ["AWS", "Azure"],
    ["IAM/Entra parallels"],
    "Study → Lab → Production Pattern",
  ],
  [
    "from-store-ops-to-cloud-engineering",
    "From Franchise Ops to Cloud Engineering",
    "learning",
    ["Career", "Ops"],
    "How Baskin-Robbins operations problems became the backlog for automation and cloud projects.",
    ["AWS ops app", "Automation"],
    ["Practical least privilege"],
    "Pain → Script → Platform",
  ],
];

extras.forEach((e, idx) => {
  const [slug, title, category, tags, summary, services, security, flowLabel] =
    e;
  const parts = flowLabel.split("→").map((s) => s.trim());
  const month = String(Math.max(1, 8 - Math.floor(idx / 3))).padStart(2, "0");
  const day = String(5 + (idx % 20)).padStart(2, "0");
  posts.push(
    post({
      slug,
      title,
      date: `2025-${month}-${day}`,
      category,
      tags,
      featured: idx < 2,
      summary,
      overview: [
        summary,
        "This scaffold captures the intended architecture, security notes, and lessons so the post can be filled with real metrics later.",
      ],
      cloudServices: services.map((name, i) => ({
        name,
        role: i === 0 ? "Primary platform component" : "Supporting component",
      })),
      securityControls: security.map((name) => ({
        name,
        description:
          "Documented control for this design; expand with implementation detail.",
      })),
      flow: {
        title: "High-Level Flow",
        nodes: parts.map((label, i) => ({
          id: `n${i}`,
          label,
          layer: `Step ${i + 1}`,
          emphasis: i === Math.floor(parts.length / 2),
        })),
        edges: parts.slice(0, -1).map((_, i) => ({
          from: `n${i}`,
          to: `n${i + 1}`,
          label: "next",
        })),
      },
      chart: {
        title: "Placeholder Scorecard",
        subtitle: "Replace with measured data.",
        values: [
          { label: "Complexity", value: 5 + (idx % 5) },
          { label: "Ops leverage", value: 6 + (idx % 4) },
          { label: "Security sensitivity", value: 4 + (idx % 6) },
        ],
      },
      body: [
        "Deep-dive narrative pending. Use the panels above as the fixed structure for every post in this portfolio.",
      ],
      lessonsLearned: [
        "Keep the post template identical so readers know where to find architecture and security.",
        "Ship screenshots and real charts before calling a write-up complete.",
        "Prefer concrete numbers over adjectives whenever possible.",
      ],
    })
  );
});

const outPath = path.join(__dirname, "..", "src", "data", "blogPosts.js");
const out = `export const blogPosts = ${JSON.stringify(posts, null, 2)};

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedPosts(limit = 6) {
  const featured = blogPosts.filter((p) => p.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  return blogPosts.slice(0, limit);
}

export const blogCategories = [...new Set(blogPosts.map((p) => p.category))];
`;

fs.writeFileSync(outPath, out);
console.log(`Wrote ${posts.length} posts to ${outPath}`);
