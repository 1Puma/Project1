export const studyMeta = {
  role: "Software Operations Automation Engineer",
  company: "SambaSafety",
  focus:
    "Airflow DAGs, file/FTP automation, health checks, SQL validation, log/table alerts, email-triggered jobs, secure ops.",
};

/** Concise study guide sections — skim in minutes */
export const guideSections = [
  {
    id: "pitch",
    title: "30-second pitch",
    bullets: [
      "I automate ops pain: file moves, schedules, health checks, validation, and alerts — with retries, audit trails, and clear runbooks.",
      "Closest proof: Sensitii ingestion/alerting, n8n+Claude reporting pipelines, Telegram ops bots, AWS-hosted store ops app.",
      "I care about the KPIs they listed: manual work killed, job success rate, MTTR, alert signal-to-noise.",
    ],
  },
  {
    id: "must-know",
    title: "Must-know stack (JD core)",
    bullets: [
      "Airflow: DAGs, deps, sensors, operators, retries/backoff, catchup, pools, XComs (sparingly), UI monitoring.",
      "Python + bash: maintainable scripts, logging, argparse/click, exit codes, cron vs orchestrator.",
      "SQL: referential checks, thresholds, anomalies, transactional updates with audit.",
      "SFTP/FTP: schedules, checksums, encryption, idempotent pickup/drop, failure handling.",
      "Observability: structured logs, metrics, condition alerts from logs/tables — not noisy pages.",
      "Security: secrets in vaults, least-privilege RBAC, auditable data mods.",
    ],
  },
  {
    id: "map",
    title: "Your experience → their work",
    bullets: [
      "Airflow-like orchestration → n8n workflows, scheduled Node jobs, retry/failure paths.",
      "File/report automation → MICROS XLSX → Claude → Sheets pipeline.",
      "Health + alerting → IoT thresholds, Telegram bots, anomaly detection alerts.",
      "SQL/data quality → telemetry history, validation before Sheets write, compliance audit records.",
      "Secure automation → RLS/RBAC (Sensitii), credential vaulting in workflows, VLAN isolation.",
      "Ops ownership → Baskin Robbins ops app (EC2/S3/Route53), runbooks, on-call style triage.",
    ],
  },
  {
    id: "gaps",
    title: "Honest gaps + how you close them",
    bullets: [
      "Airflow depth: say you’ve orchestrated production workflows; show you’d migrate patterns into DAGs (sensors, TaskGroups, datasets).",
      "Offer a 1-week learning plan: local Airflow, 2 sample DAGs (SFTP + SQL check + email trigger), CI lint + deploy.",
      "Prefer Docker/K8s/AWS exposure from Sensitii/AWS work when they ask preferred quals.",
    ],
  },
  {
    id: "star",
    title: "STAR stories to prep",
    bullets: [
      "Automation impact: hours removed from MICROS reporting / manual monitoring (quantify).",
      "Reliability: retries, offline buffer, failover demo (RTO/RPO thinking).",
      "Incident: alert noise or failed job → RCA → fix (idempotency, checksum, schema validate).",
      "Security: secrets out of code, tenant RLS, guest VLAN never touches POS.",
      "Collaboration: ops + vendors + customers; wrote validation test cases from requirements.",
    ],
  },
  {
    id: "kpis",
    title: "Talk their KPIs",
    bullets: [
      "% manual work eliminated — before/after time for target workflow.",
      "Job success rate + on-time schedule adherence.",
      "MTTR for automation incidents.",
      "Data quality pass rate / defect leakage.",
      "Alert quality: actionable %; change safety: failed change / rollback rate.",
    ],
  },
];

/**
 * Flashcards — keep answers tight for rapid review.
 * side A = prompt, side B = answer
 */
export const flashcards = [
  // Role / company
  {
    id: "ss-1",
    deck: "Role",
    front: "What does SambaSafety do?",
    back: "Driver monitoring software — reduce fleet risk via data insights; protect people, brand, and bottom line.",
  },
  {
    id: "ss-2",
    deck: "Role",
    front: "One-line role summary?",
    back: "Build Airflow-centered automation that kills repetitive ops work and raises reliability (files, FTP, health, SQL, alerts, email triggers).",
  },
  {
    id: "ss-3",
    deck: "Role",
    front: "Name 3 success metrics they care about.",
    back: "% manual work removed · job success / on-time rate · MTTR · data-quality pass rate · alert signal-to-noise · change safety.",
  },

  // Airflow
  {
    id: "af-1",
    deck: "Airflow",
    front: "What is a DAG in Airflow?",
    back: "Directed Acyclic Graph of tasks with dependencies; defines schedule, order, and retries for a workflow.",
  },
  {
    id: "af-2",
    deck: "Airflow",
    front: "Operator vs Sensor?",
    back: "Operator does work (Bash/Python/SQL…). Sensor waits for a condition (file exists, time, external poke) then continues.",
  },
  {
    id: "af-3",
    deck: "Airflow",
    front: "How do you make a task idempotent?",
    back: "Same inputs → same safe result if re-run: upserts, checksum skip-if-done, deterministic filenames, no double-charge side effects.",
  },
  {
    id: "af-4",
    deck: "Airflow",
    front: "Retries / backoff pattern?",
    back: "retries=N + retry_delay (or exponential backoff) for transient failures; fail fast on bad config; alert after final failure.",
  },
  {
    id: "af-5",
    deck: "Airflow",
    front: "Where should secrets live?",
    back: "Airflow Connections/Variables backed by a vault/secret backend — never hardcode in DAG Python.",
  },
  {
    id: "af-6",
    deck: "Airflow",
    front: "Catchup — when on/off?",
    back: "Catchup=True backfills missed intervals (dangerous for side-effect jobs). Prefer False for FTP/email actions unless intentional.",
  },

  // Python / shell
  {
    id: "py-1",
    deck: "Python/Shell",
    front: "What belongs in Python vs bash?",
    back: "Bash: glue, simple file/OS ops. Python: parsing, APIs, SQL, retries, tests, structured logging.",
  },
  {
    id: "py-2",
    deck: "Python/Shell",
    front: "Minimum logging for an ops job?",
    back: "Structured fields: job_id, run_id, file/checksum, rows_touched, duration, outcome, error_class — searchable in Splunk/ELK.",
  },
  {
    id: "py-3",
    deck: "Python/Shell",
    front: "Exit codes in shell automation?",
    back: "0 success; non-zero fail. Propagate failures (`set -euo pipefail`); don’t swallow errors silently.",
  },

  // SQL
  {
    id: "sql-1",
    deck: "SQL",
    front: "3 data validation patterns from the JD?",
    back: "Referential integrity · threshold checks · anomaly detection — then alert or remediate under audit.",
  },
  {
    id: "sql-2",
    deck: "SQL",
    front: "Safe automated data modification?",
    back: "Transaction + preview count · where-clause guardrails · write audit row (who/when/why/before-after) · dry-run mode · rollback plan.",
  },
  {
    id: "sql-3",
    deck: "SQL",
    front: "Example threshold check?",
    back: "Alert if today’s file count < 95% of 7-day median, or NULL rate > X%, or orphan FK rows > 0.",
  },

  // Files / FTP
  {
    id: "ftp-1",
    deck: "FTP/Files",
    front: "Secure file transfer checklist?",
    back: "SFTP over FTP · key auth · checksum verify · encrypt at rest if needed · least-priv paths · retry + dead-letter quarantine.",
  },
  {
    id: "ftp-2",
    deck: "FTP/Files",
    front: "Confirm successful send/receive?",
    back: "Size + checksum match · marker/ok file · DB receipt row · alert if SLA miss; never delete source until verified.",
  },
  {
    id: "ftp-3",
    deck: "FTP/Files",
    front: "Idempotent FTP pickup?",
    back: "Track processed filenames/hashes; skip already-done; atomic move to processed/; re-run safe.",
  },

  // Monitoring / alerts
  {
    id: "obs-1",
    deck: "Observability",
    front: "Log-driven vs table-driven alert?",
    back: "Log: regex/pattern on error bursts. Table: SQL condition on state (failed jobs, SLA breach, bad rows).",
  },
  {
    id: "obs-2",
    deck: "Observability",
    front: "How do you raise alert quality?",
    back: "Actionable text + runbook link · dedupe · severity · suppress known maintenance · measure false-positive rate.",
  },
  {
    id: "obs-3",
    deck: "Observability",
    front: "App health check + restart?",
    back: "Probe /health or process · consecutive failures threshold · controlled restart · circuit breaker · page if restart loop.",
  },

  // Email / integrations
  {
    id: "em-1",
    deck: "Triggers",
    front: "Email-triggered automation risks?",
    back: "Spoofing · injection in body · huge attachments · duplicate emails. Mitigate: allowlist senders, signed tokens, schema parse, idempotency keys.",
  },
  {
    id: "api-1",
    deck: "APIs",
    front: "REST integration gotchas?",
    back: "Auth (OAuth2/API key) · pagination · rate limits · retries on 429/5xx · timeout budgets · never log secrets.",
  },

  // Security
  {
    id: "sec-1",
    deck: "Security",
    front: "Secure automation practices?",
    back: "Vault secrets · RBAC least privilege · audit logs · no secrets in Git · separate prod creds · compliance-aware data handling.",
  },
  {
    id: "sec-2",
    deck: "Security",
    front: "RBAC for ops automation?",
    back: "Who can trigger DAGs, edit Variables, read prod data, approve data remediations — separate roles; break-glass audited.",
  },

  // Reliability / DevOps
  {
    id: "rel-1",
    deck: "Reliability",
    front: "Dead-letter queue idea for jobs?",
    back: "Poison messages/files go to DLQ/quarantine with reason; main pipeline continues; human/replayer fixes and redrives.",
  },
  {
    id: "cicd-1",
    deck: "CI/CD",
    front: "Safe deploy for automation?",
    back: "Lint/test DAGs · staging first · peer review · canary schedule · rollback tag · feature flag risky remediations.",
  },
  {
    id: "pref-1",
    deck: "Preferred",
    front: "Preferred quals to mention?",
    back: "Docker · K8s (learning/exposure) · AWS (S3/IAM/queues/schedulers) · ETL/data quality · Splunk/Grafana-style observability · IaC.",
  },

  // Behavioral / you
  {
    id: "you-1",
    deck: "You",
    front: "Story: eliminate manual work?",
    back: "MICROS→Claude→Sheets or Sensitii alerting: state before hours/week, automation path, validation, after metric, how monitored.",
  },
  {
    id: "you-2",
    deck: "You",
    front: "Story: reliability / failure handling?",
    back: "Offline-first gateway buffer or multi-region failover thinking: retries, RTO/RPO, what you measure on failure.",
  },
  {
    id: "you-3",
    deck: "You",
    front: "Story: data validation before write?",
    back: "JSON schema after LLM extract before Sheets; reject/quarantine bad rows; don’t silently corrupt reports.",
  },
  {
    id: "you-4",
    deck: "You",
    front: "Why you for SambaSafety?",
    back: "Ops + automation bias from real production pain; ship secure, observable pipelines; learn Airflow fast on top of proven orchestration patterns.",
  },
  {
    id: "you-5",
    deck: "You",
    front: "Question to ask them?",
    back: "Which 2–3 workflows still burn the most manual hours, and what does ‘good’ look like for job success rate / alert noise in 90 days?",
  },
];

export const flashDecks = [
  "All",
  ...Array.from(new Set(flashcards.map((c) => c.deck))),
];

export function getCards(deck = "All") {
  if (deck === "All") return flashcards;
  return flashcards.filter((c) => c.deck === deck);
}
