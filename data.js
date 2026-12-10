export const INITIAL_OKRS = [
  {
    id: "okr-1",
    functionName: "Sales & Revenue",
    objective: "Tighten enterprise pipeline qualification and quote-to-cash velocity",
    keyResult: "Cut Sales-to-CX implementation handover cycle from 6 days to <= 2 days across 95% of closed deals",
    owner: "VP Commercial & BizOps",
    progress: 70,
    status: "On Track"
  },
  {
    id: "okr-2",
    functionName: "Customer Experience (CX)",
    objective: "Eliminate onboarding friction and protect net revenue retention",
    keyResult: "Reach 92% 14-day go-live readiness and reduce repeat ticket escalation rate below 8%",
    owner: "Head of CX",
    progress: 80,
    status: "On Track"
  },
  {
    id: "okr-3",
    functionName: "Product & Engineering",
    objective: "Close recurring operational bottlenecks with reliable product guardrails",
    keyResult: "Ship 4 automated statutory payroll checks and cut P1/P2 incident MTTR under 3 hours",
    owner: "Product & Eng Leads",
    progress: 50,
    status: "At Risk"
  },
  {
    id: "okr-4",
    functionName: "Finance & Procurement",
    objective: "Deliver predictable month-end close and software spend discipline",
    keyResult: "Close monthly books within 5 business days and keep SaaS tool spend within +/- 3% of budget",
    owner: "Head of Finance",
    progress: 80,
    status: "On Track"
  },
  {
    id: "okr-5",
    functionName: "Compliance & Security",
    objective: "Maintain ISO 27001 and multi-country Africa data-protection readiness",
    keyResult: "Reach 100% ISO 27001 control sign-off and audit readiness across Nigeria, Ghana, and Kenya",
    owner: "BizOps & Compliance",
    progress: 60,
    status: "At Risk"
  },
  {
    id: "okr-6",
    functionName: "People & Expansion",
    objective: "Scale regional operating playbooks without single-person dependencies",
    keyResult: "Complete 100% role backup SOP coverage and finish Ghana & Kenya entity readiness gates",
    owner: "People & BizOps",
    progress: 40,
    status: "Off Track"
  }
];

export const FUNCTION_SCORECARDS = {
  Sales: {
    charter: {
      purpose: "Qualify SME & enterprise HR/payroll accounts cleanly, lock accurate pricing approvals, and hand closed deals into CX implementation without missing statutory scope.",
      owner: "VP Commercial",
      keyHandoffs: "Receives Marketing SQLs; hands closed-won deals with signed DPA and headcount scope to CX within 24 hours."
    },
    metrics: [
      { id: "s1", name: "Qualified Demo-to-Close", current: "28%", target: ">= 25%", delta: "+3 pts WoW", health: "good" },
      { id: "s2", name: "Pricing Approval Turnaround", current: "14 hrs", target: "<= 24 hrs", delta: "-4 hrs WoW", health: "good" },
      { id: "s3", name: "Handover Packet Completeness", current: "82%", target: "95%", delta: "-6 pts vs target", health: "warn" },
      { id: "s4", name: "Enterprise Contract Cycle", current: "19 days", target: "<= 21 days", delta: "-2 days MoM", health: "good" }
    ]
  },
  CX: {
    charter: {
      purpose: "Onboard new employer accounts accurately before first payroll cutoff, resolve support tickets within SLA, and surface product friction patterns early.",
      owner: "Head of Customer Experience",
      keyHandoffs: "Receives signed customer packs from Sales; routes recurring statutory edge cases to Product; triggers renewal reviews with Finance."
    },
    metrics: [
      { id: "c1", name: "14-Day Payroll Go-Live", current: "91%", target: "92%", delta: "+4 pts MoM", health: "good" },
      { id: "c2", name: "First-Contact Resolution", current: "89%", target: ">= 88%", delta: "+1 pt WoW", health: "good" },
      { id: "c3", name: "Ticket Triage SLA Compliance", current: "94%", target: "95%", delta: "Steady", health: "good" },
      { id: "c4", name: "Quarterly Logo Churn", current: "2.4%", target: "< 2.0%", delta: "+0.4 pts risk", health: "warn" }
    ]
  },
  Product: {
    charter: {
      purpose: "Capture structured feature demand from Sales and CX, prioritize compliance and workflow reliability items, and ship clear release readiness notes.",
      owner: "Head of Product",
      keyHandoffs: "Intakes weighted CS/Sales requests weekly; coordinates engineering sprint capacity; hands release SOP updates to CX and Sales."
    },
    metrics: [
      { id: "p1", name: "Scoped Requests w/ ROI Brief", current: "92%", target: "90%", delta: "+7 pts MoM", health: "good" },
      { id: "p2", name: "On-Time Release Notes", current: "84%", target: "100%", delta: "1 release late", health: "warn" },
      { id: "p3", name: "Payroll Edge-Case Defects", current: "3", target: "<= 2", delta: "+1 open", health: "warn" },
      { id: "p4", name: "Top-5 CX Pain Resolution", current: "4 / 5", target: "4 / 5", delta: "On plan", health: "good" }
    ]
  },
  Engineering: {
    charter: {
      purpose: "Deliver resilient payroll infrastructure, maintain ISO 27001 technical controls and access reviews, and resolve production incidents rapidly.",
      owner: "CTO / Engineering Lead",
      keyHandoffs: "Partners with BizOps on ISO access audits and incident postmortems; receives prioritized compliance specs from Product."
    },
    metrics: [
      { id: "e1", name: "Payroll Engine Uptime", current: "99.96%", target: "99.95%", delta: "Within SLA", health: "good" },
      { id: "e2", name: "P1/P2 Mean Time to Resolve", current: "2.6 hrs", target: "<= 3.0 hrs", delta: "-0.5 hrs MoM", health: "good" },
      { id: "e3", name: "Access Reviews Completed", current: "96%", target: "100%", delta: "2 pending exits", health: "warn" },
      { id: "e4", name: "Change Failure Rate", current: "4.1%", target: "< 5.0%", delta: "Healthy", health: "good" }
    ]
  },
  Finance: {
    charter: {
      purpose: "Run disciplined month-end close, coordinate cross-border statutory settlement readiness, and govern internal tool procurement and SaaS budgets.",
      owner: "Finance Lead",
      keyHandoffs: "Receives procurement requests and software audits from BizOps; delivers monthly P&L and cash burn inputs for CEO board packs."
    },
    metrics: [
      { id: "f1", name: "Month-End Close Speed", current: "5 days", target: "<= 5 days", delta: "-1 day MoM", health: "good" },
      { id: "f2", name: "SaaS Budget Variance", current: "+1.8%", target: "+/- 3.0%", delta: "Within cap", health: "good" },
      { id: "f3", name: "Reconciliation Exceptions", current: "2", target: "0", delta: "Bank webhook delay", health: "warn" },
      { id: "f4", name: "Vendor PO Approval SLA", current: "22 hrs", target: "<= 24 hrs", delta: "On target", health: "good" }
    ]
  },
  People: {
    charter: {
      purpose: "Execute compliant hiring, rapid 1-week cross-tool onboarding, role backup documentation, and regional employment readiness across West & East Africa.",
      owner: "People & Talent Lead",
      keyHandoffs: "Receives headcount requisitions via monthly planning; coordinates IT/Access provisioning with Engineering and BizOps."
    },
    metrics: [
      { id: "h1", name: "New-Hire Day-1 Access Ready", current: "98%", target: "100%", delta: "Up from 76%", health: "good" },
      { id: "h2", name: "Ramp-Up Time to Productivity", current: "1.2 wks", target: "<= 1.5 wks", delta: "SOP driven", health: "good" },
      { id: "h3", name: "Single-Owner Process Backup", current: "72%", target: "100%", delta: "28% single-point", health: "danger" },
      { id: "h4", name: "Policy Sign-Off Completion", current: "95%", target: "100%", delta: "5% pending Q4", health: "warn" }
    ]
  }
};

export const INITIAL_HANDOVERS = [
  {
    id: "ho-1",
    flow: "Closed-Won Deal to CX Onboarding",
    fromFn: "Sales",
    toFn: "CX",
    raci: { R: "Account Exec", A: "VP Commercial", C: "CX Lead", I: "Finance" },
    slaTarget: "24 hours",
    onTimePct: 82,
    blockerNote: "18% of enterprise packets arrive missing employee pension/tax schedule attachments.",
    healthy: false
  },
  {
    id: "ho-2",
    flow: "Customer Escalation to Product Intake",
    fromFn: "CX",
    toFn: "Product",
    raci: { R: "CX Ops", A: "Head of Product", C: "Eng Lead", I: "CEO / BizOps" },
    slaTarget: "48 hours",
    onTimePct: 94,
    blockerNote: "Weekly triage call routes tagged Zendesk bugs directly into Linear sprint queue.",
    healthy: true
  },
  {
    id: "ho-3",
    flow: "Release Readiness to Customer Comms",
    fromFn: "Product",
    toFn: "CX & Sales",
    raci: { R: "Product Mgr", A: "Head of Product", C: "CX Lead", I: "Sales" },
    slaTarget: "72h pre-launch",
    onTimePct: 84,
    blockerNote: "Statutory PAYE updates sometimes land without updated customer help-center macros.",
    healthy: false
  },
  {
    id: "ho-4",
    flow: "Offboarding Notice to Access Revocation",
    fromFn: "People",
    toFn: "Engineering & BizOps",
    raci: { R: "IT / BizOps", A: "Eng Lead", C: "People Lead", I: "ISO Auditor" },
    slaTarget: "2 hours post-exit",
    onTimePct: 98,
    blockerNote: "Automated offboarding checklist revokes M365, GitHub, and payroll admin tokens.",
    healthy: true
  },
  {
    id: "ho-5",
    flow: "New SaaS Purchase to Budget Approval",
    fromFn: "All Teams",
    toFn: "Finance & BizOps",
    raci: { R: "BizOps Lead", A: "Head of Finance", C: "Sec / Legal", I: "Dept Lead" },
    slaTarget: "2 business days",
    onTimePct: 96,
    blockerNote: "Vendor security & license overlap check blocks duplicate subscriptions up front.",
    healthy: true
  }
];

export const INITIAL_SOPS = [
  { id: "sop-1", code: "SOP-SLS-01", title: "Enterprise Demo, Pricing Approval & Contract Handover", fn: "Sales", owner: "Commercial Ops", version: "2.1", reviewDate: "2027-02-15", adoptionPct: 92, status: "Current" },
  { id: "sop-2", code: "SOP-SLS-02", title: "CRM Deal Hygiene & Required Statutory Scope Checklist", fn: "Sales", owner: "BizOps Lead", version: "1.4", reviewDate: "2026-12-01", adoptionPct: 74, status: "Overdue" },
  { id: "sop-3", code: "SOP-CX-01", title: "14-Day Employer Payroll Onboarding & Cutoff Calibration", fn: "CX", owner: "Head of CX", version: "3.0", reviewDate: "2027-03-01", adoptionPct: 96, status: "Current" },
  { id: "sop-4", code: "SOP-CX-02", title: "Ticket Triage, Severity SLA & Churn Risk Escalation", fn: "CX", owner: "CX Support Lead", version: "2.2", reviewDate: "2026-12-22", adoptionPct: 86, status: "Due Soon" },
  { id: "sop-5", code: "SOP-PRD-01", title: "Weighted Feature Request Intake (Sales/CX Feedback Loop)", fn: "Product", owner: "Product Ops", version: "1.3", reviewDate: "2027-01-30", adoptionPct: 90, status: "Current" },
  { id: "sop-6", code: "SOP-PRD-02", title: "Release Readiness & Statutory Regulatory Change Comms", fn: "Product", owner: "Head of Product", version: "1.1", reviewDate: "2026-11-28", adoptionPct: 68, status: "Overdue" },
  { id: "sop-7", code: "SOP-ENG-01", title: "Production Incident Response (P1-P4) & Postmortem Protocol", fn: "Engineering", owner: "Eng Lead", version: "2.4", reviewDate: "2027-02-20", adoptionPct: 95, status: "Current" },
  { id: "sop-8", code: "SOP-ENG-02", title: "Role-Based Access Control (RBAC) & Offboarding Revocation", fn: "Engineering", owner: "Security & BizOps", version: "2.0", reviewDate: "2027-03-10", adoptionPct: 98, status: "Current" },
  { id: "sop-9", code: "SOP-FIN-01", title: "5-Day Month-End Close, Tax Remittance & Expense Sign-Off", fn: "Finance", owner: "Finance Lead", version: "2.5", reviewDate: "2027-02-05", adoptionPct: 94, status: "Current" },
  { id: "sop-10", code: "SOP-PPL-01", title: "Multi-Market Onboarding, Backup Matrix & Policy Sign-Off", fn: "People", owner: "People Lead", version: "1.2", reviewDate: "2026-12-18", adoptionPct: 79, status: "Due Soon" }
];

export const INITIAL_CONTROLS = [
  { id: "ctrl-1", framework: "ISO 27001", code: "A.5.15", control: "Quarterly privileged access review across payroll & admin consoles", owner: "Eng & BizOps", status: "Compliant" },
  { id: "ctrl-2", framework: "ISO 27001", code: "A.5.24", control: "Security incident response runbook & 72h notification drill log", owner: "BizOps & Sec", status: "Compliant" },
  { id: "ctrl-3", framework: "ISO 27001", code: "A.8.13", control: "Automated encrypted database backup & quarterly restore test", owner: "Engineering", status: "Compliant" },
  { id: "ctrl-4", framework: "ISO 27001", code: "A.5.19", control: "Third-party SaaS & payment vendor security due diligence register", owner: "BizOps Lead", status: "In Progress" },
  { id: "ctrl-5", framework: "Nigeria NDPA", code: "NDPA-01", control: "NDPA Data Protection Compliance Audit (DPCA) & RoPA inventory current", owner: "BizOps & Legal", status: "Compliant" },
  { id: "ctrl-6", framework: "Nigeria NDPA", code: "NDPA-02", control: "Employee & customer consent records + DSR 30-day response SLA", owner: "People & CX", status: "Compliant" },
  { id: "ctrl-7", framework: "Ghana DPA", code: "GHA-843", control: "Data Protection Commission registration & cross-border payroll DPA", owner: "BizOps Lead", status: "In Progress" },
  { id: "ctrl-8", framework: "Ghana DPA", code: "GHA-SEC", control: "Local statutory GRA / SSNIT partner data-handling addendum", owner: "Legal & Ops", status: "Attention Needed" },
  { id: "ctrl-9", framework: "Kenya DPA", code: "KEN-ODPC", control: "Office of the Data Protection Commissioner (ODPC) processor filing", owner: "BizOps Lead", status: "In Progress" },
  { id: "ctrl-10", framework: "Kenya DPA", code: "KEN-TRN", control: "Cross-border payroll data transfer safeguards & privacy notice", owner: "Legal & Eng", status: "Attention Needed" }
];

export const INITIAL_RISKS = [
  {
    id: "RSK-01",
    title: "Sales-to-CX onboarding packet missing statutory IDs slows first payroll",
    category: "Cross-Functional SLA",
    likelihood: 4,
    impact: 4,
    mitigation: "Enforce mandatory HubSpot-to-onboarding validation gate before Deal Won closes.",
    owner: "BizOps & Commercial",
    status: "Open"
  },
  {
    id: "RSK-02",
    title: "Single-person dependency on key payroll reconciliation & vendor payouts",
    category: "People & Continuity",
    likelihood: 3,
    impact: 5,
    mitigation: "Train named backup owners across Finance and CX Ops with step-by-step runbooks.",
    owner: "People & BizOps",
    status: "Open"
  },
  {
    id: "RSK-03",
    title: "Ghana & Kenya ODPC data-protection filings incomplete prior to enterprise launch",
    category: "Regulatory Compliance",
    likelihood: 3,
    impact: 5,
    mitigation: "Complete local DPA filings and partner addenda as mandatory pre-launch gate.",
    owner: "BizOps & Legal",
    status: "Open"
  },
  {
    id: "RSK-04",
    title: "Duplicate SaaS subscriptions across remote teams increasing burn",
    category: "Finance & Procurement",
    likelihood: 3,
    impact: 3,
    mitigation: "Require BizOps license overlap check and quarterly Finance seat-reclaim review.",
    owner: "BizOps & Finance",
    status: "Mitigated"
  },
  {
    id: "RSK-05",
    title: "Unannounced statutory tax or pension rate changes cause payroll rework",
    category: "Product Compliance",
    likelihood: 3,
    impact: 4,
    mitigation: "Monthly regulatory monitoring cadence across Nigeria, Ghana, and Kenya tax bodies.",
    owner: "Product & Legal",
    status: "Mitigated"
  },
  {
    id: "RSK-06",
    title: "Shadow spreadsheets used outside CRM/ticketing for enterprise escalations",
    category: "Tooling Governance",
    likelihood: 2,
    impact: 4,
    mitigation: "Enforce unified Zendesk tags synced to weekly CX scorecard.",
    owner: "CX Ops",
    status: "Mitigated"
  }
];

export const EXPANSION_PLAYBOOKS = {
  ghana: {
    label: "Ghana Market Expansion (Accra / EMEA Hub)",
    summary: "Operational readiness checklist for compliant payroll, local vendors, NDPA/Act 843 registration, and operating cadence.",
    steps: [
      { id: "gh-1", pillar: "Regulatory & DPA", task: "Register with Ghana Data Protection Commission under Act 843 and verify local storage rules", owner: "BizOps & Legal", done: true },
      { id: "gh-2", pillar: "Vendors & Payroll", task: "Complete due diligence on local GRA (PAYE) & SSNIT statutory remittance partner", owner: "Finance & BizOps", done: true },
      { id: "gh-3", pillar: "Vendors & Payroll", task: "Configure GHS wallet settlement rails, cutoff dates, and Tier 1-3 escalation contacts", owner: "Finance & Product", done: false },
      { id: "gh-4", pillar: "Local Hiring", task: "Publish compliant Ghana employment contract templates and staff onboarding checklist", owner: "People & Legal", done: false },
      { id: "gh-5", pillar: "Operating Rhythm", task: "Add Ghana KPI metrics line to weekly CX and Finance leadership scorecards", owner: "BizOps Lead", done: false },
      { id: "gh-6", pillar: "Operating Rhythm", task: "Run dry-run payroll and incident escalation drill prior to first enterprise onboarding", owner: "CEO & BizOps", done: false }
    ]
  },
  kenya: {
    label: "Kenya Market Expansion (Nairobi Hub)",
    summary: "Operational launch playbook covering ODPC filings, NSSF/SHA statutory remittances, partner SLAs, and cross-functional reporting.",
    steps: [
      { id: "ke-1", pillar: "Regulatory & DPA", task: "Submit Office of the Data Protection Commissioner (ODPC) data processor filing", owner: "BizOps & Legal", done: true },
      { id: "ke-2", pillar: "Vendors & Payroll", task: "Verify statutory payroll rules (KRA PAYE, NSSF, SHIF, Housing Levy) with local tax advisor", owner: "Product & Finance", done: true },
      { id: "ke-3", pillar: "Vendors & Payroll", task: "Execute MSA, SLA addendum, and KES settlement cutoff SLA with local banking partner", owner: "Finance & BizOps", done: false },
      { id: "ke-4", pillar: "Local Hiring", task: "Appoint and train named backup CX/Ops lead for East Africa time-zone handovers", owner: "People & CX", done: false },
      { id: "ke-5", pillar: "Operating Rhythm", task: "Configure Zendesk Kenya queues, SLAs, and localized customer onboarding SOPs", owner: "BizOps Lead", done: false },
      { id: "ke-6", pillar: "Operating Rhythm", task: "Hold Leadership Go-Live gate and publish first Nairobi operating metrics in MBR", owner: "CEO & Leadership", done: false }
    ]
  }
};
