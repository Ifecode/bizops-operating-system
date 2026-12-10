import {
  INITIAL_OKRS,
  FUNCTION_SCORECARDS,
  INITIAL_HANDOVERS,
  INITIAL_SOPS,
  INITIAL_CONTROLS,
  INITIAL_RISKS,
  EXPANSION_PLAYBOOKS
} from "./data.js?v=1";

const STORAGE_KEY = "bizops_operating_system_v1";

function cloneDefaults() {
  return {
    activeTab: "rhythm",
    selectedFunction: "Sales",
    selectedExpansion: "ghana",
    okrs: structuredClone(INITIAL_OKRS),
    handovers: structuredClone(INITIAL_HANDOVERS),
    sops: structuredClone(INITIAL_SOPS),
    controls: structuredClone(INITIAL_CONTROLS),
    risks: structuredClone(INITIAL_RISKS),
    expansion: structuredClone(EXPANSION_PLAYBOOKS)
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    return {
      activeTab: ["rhythm", "sops", "compliance", "guide"].includes(parsed.activeTab) ? parsed.activeTab : "rhythm",
      selectedFunction: FUNCTION_SCORECARDS[parsed.selectedFunction] ? parsed.selectedFunction : "Sales",
      selectedExpansion: EXPANSION_PLAYBOOKS[parsed.selectedExpansion] ? parsed.selectedExpansion : "ghana",
      okrs: Array.isArray(parsed.okrs) ? parsed.okrs : structuredClone(INITIAL_OKRS),
      handovers: Array.isArray(parsed.handovers) ? parsed.handovers : structuredClone(INITIAL_HANDOVERS),
      sops: Array.isArray(parsed.sops) ? parsed.sops : structuredClone(INITIAL_SOPS),
      controls: Array.isArray(parsed.controls) ? parsed.controls : structuredClone(INITIAL_CONTROLS),
      risks: Array.isArray(parsed.risks) ? parsed.risks : structuredClone(INITIAL_RISKS),
      expansion: parsed.expansion && parsed.expansion.ghana ? parsed.expansion : structuredClone(EXPANSION_PLAYBOOKS)
    };
  } catch {
    return cloneDefaults();
  }
}

let state = loadState();

function persistState() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage limits in private windows
  }
}

const els = {
  tabs: {
    rhythm: document.getElementById("tab-rhythm"),
    sops: document.getElementById("tab-sops"),
    compliance: document.getElementById("tab-compliance"),
    guide: document.getElementById("tab-guide")
  },
  panels: {
    rhythm: document.getElementById("panel-rhythm"),
    sops: document.getElementById("panel-sops"),
    compliance: document.getElementById("panel-compliance"),
    guide: document.getElementById("panel-guide")
  },
  btnOpenGuide: document.getElementById("btn-open-guide"),
  statusToast: document.getElementById("status-toast"),

  // Panel 1
  kpiOkrAvg: document.getElementById("kpi-okr-avg"),
  kpiHandoverSla: document.getElementById("kpi-handover-sla"),
  kpiSopHealth: document.getElementById("kpi-sop-health"),
  kpiComplianceScore: document.getElementById("kpi-compliance-score"),
  btnToggleAddOkr: document.getElementById("btn-toggle-add-okr"),
  btnResetAll: document.getElementById("btn-reset-all"),
  okrFormPanel: document.getElementById("okr-form-panel"),
  okrForm: document.getElementById("okr-form"),
  okrFn: document.getElementById("okr-fn"),
  okrObj: document.getElementById("okr-obj"),
  okrKr: document.getElementById("okr-kr"),
  okrOwner: document.getElementById("okr-owner"),
  okrProgress: document.getElementById("okr-progress"),
  btnCancelOkr: document.getElementById("btn-cancel-okr"),
  okrList: document.getElementById("okr-list"),
  fnSelectorBar: document.getElementById("fn-selector-bar"),
  fnCharterBox: document.getElementById("fn-charter-box"),
  fnMetricsGrid: document.getElementById("fn-metrics-grid"),
  handoverTableBody: document.getElementById("handover-table-body"),
  btnExportHandoversCsv: document.getElementById("btn-export-handovers-csv"),

  // Panel 2
  sopSearch: document.getElementById("sop-search"),
  sopFnFilter: document.getElementById("sop-fn-filter"),
  sopStatusFilter: document.getElementById("sop-status-filter"),
  btnToggleAddSop: document.getElementById("btn-toggle-add-sop"),
  btnExportSopsCsv: document.getElementById("btn-export-sops-csv"),
  sopFormPanel: document.getElementById("sop-form-panel"),
  sopForm: document.getElementById("sop-form"),
  sopCode: document.getElementById("sop-code"),
  sopTitle: document.getElementById("sop-title"),
  sopFn: document.getElementById("sop-fn"),
  sopOwner: document.getElementById("sop-owner"),
  sopVersion: document.getElementById("sop-version"),
  sopReview: document.getElementById("sop-review"),
  btnCancelSop: document.getElementById("btn-cancel-sop"),
  sopTableBody: document.getElementById("sop-table-body"),
  sopEmptyState: document.getElementById("sop-empty-state"),

  // Panel 3
  controlFrameworkFilter: document.getElementById("control-framework-filter"),
  controlsList: document.getElementById("controls-list"),
  btnToggleAddRisk: document.getElementById("btn-toggle-add-risk"),
  riskFormPanel: document.getElementById("risk-form-panel"),
  riskForm: document.getElementById("risk-form"),
  rskTitle: document.getElementById("rsk-title"),
  rskCategory: document.getElementById("rsk-category"),
  rskLikelihood: document.getElementById("rsk-likelihood"),
  rskImpact: document.getElementById("rsk-impact"),
  rskMitigation: document.getElementById("rsk-mitigation"),
  rskOwner: document.getElementById("rsk-owner"),
  btnCancelRisk: document.getElementById("btn-cancel-risk"),
  riskTableBody: document.getElementById("risk-table-body"),
  expansionSelect: document.getElementById("expansion-select"),
  expansionSummary: document.getElementById("expansion-summary"),
  expansionProgressBar: document.getElementById("expansion-progress-bar"),
  expansionProgressText: document.getElementById("expansion-progress-text"),
  expansionChecklist: document.getElementById("expansion-checklist"),
  mbrPeriod: document.getElementById("mbr-period"),
  mbrHighlights: document.getElementById("mbr-highlights"),
  mbrPreview: document.getElementById("mbr-preview"),
  btnCopyMbr: document.getElementById("btn-copy-mbr"),
  btnDownloadMbr: document.getElementById("btn-download-mbr"),
  btnPrintMbr: document.getElementById("btn-print-mbr"),

  // Guide
  guideGoRhythm: document.getElementById("guide-go-rhythm"),
  guideGoSops: document.getElementById("guide-go-sops"),
  guideGoCompliance: document.getElementById("guide-go-compliance")
};

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(msg) {
  els.statusToast.textContent = msg;
  window.clearTimeout(showToast._timer);
  if (msg) {
    showToast._timer = window.setTimeout(() => {
      els.statusToast.textContent = "";
    }, 3500);
  }
}

function switchTab(tabName) {
  if (!els.tabs[tabName] || !els.panels[tabName]) return;
  state.activeTab = tabName;
  for (const key of Object.keys(els.tabs)) {
    const selected = key === tabName;
    els.tabs[key].setAttribute("aria-selected", String(selected));
    els.panels[key].hidden = !selected;
  }
  if (window.location.hash !== `#${tabName}`) {
    window.history.replaceState(null, "", `#${tabName}`);
  }
  if (tabName === "compliance") {
    renderMbrPreview();
  }
  persistState();
}

function formatDate(isoDate) {
  if (!isoDate) return "Unscheduled";
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(d);
}

function deriveOkrStatus(progress) {
  if (progress >= 70) return "On Track";
  if (progress >= 45) return "At Risk";
  return "Off Track";
}

function computeTopMetrics() {
  const okrAvg = state.okrs.length > 0
    ? Math.round(state.okrs.reduce((acc, o) => acc + (Number(o.progress) || 0), 0) / state.okrs.length)
    : 0;
  const handoverAvg = state.handovers.length > 0
    ? Math.round(state.handovers.reduce((acc, h) => acc + (Number(h.onTimePct) || 0), 0) / state.handovers.length)
    : 100;
  const currentSops = state.sops.filter((s) => s.status === "Current").length;
  const sopHealth = state.sops.length > 0 ? Math.round((currentSops / state.sops.length) * 100) : 100;
  const compliantControls = state.controls.filter((c) => c.status === "Compliant").length;
  const compScore = state.controls.length > 0 ? Math.round((compliantControls / state.controls.length) * 100) : 100;
  return { okrAvg, handoverAvg, sopHealth, compScore, currentSops, compliantControls };
}

function renderRhythmPanel() {
  const top = computeTopMetrics();
  els.kpiOkrAvg.textContent = `${top.okrAvg}%`;
  els.kpiHandoverSla.textContent = `${top.handoverAvg}%`;
  els.kpiSopHealth.textContent = `${top.sopHealth}%`;
  els.kpiComplianceScore.textContent = `${top.compScore}%`;

  els.okrList.innerHTML = state.okrs.map((o) => {
    const status = deriveOkrStatus(o.progress);
    const sClass = status === "On Track" ? "pill-good" : status === "At Risk" ? "pill-warn" : "pill-danger";
    const fillClass = status === "On Track" ? "" : status === "At Risk" ? "warn" : "danger";
    return `
      <div class="okr-card">
        <div class="okr-top">
          <span class="okr-fn">${escapeHtml(o.functionName)}</span>
          <span class="status-pill ${sClass}">${escapeHtml(status)}</span>
        </div>
        <div class="okr-obj">${escapeHtml(o.objective)}</div>
        <div class="okr-kr">${escapeHtml(o.keyResult)}</div>
        <div class="okr-meter-row">
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill ${fillClass}" style="width: ${o.progress}%"></div>
          </div>
          <span class="progress-num">${o.progress}%</span>
        </div>
        <div class="okr-footer">
          <span class="okr-owner">Owner: ${escapeHtml(o.owner)}</span>
          <div class="okr-controls">
            <button class="btn btn-secondary btn-sm" type="button" data-action="okr-step" data-delta="-10" data-id="${escapeHtml(o.id)}" aria-label="Decrease progress on ${escapeHtml(o.functionName)} OKR">-10%</button>
            <button class="btn btn-secondary btn-sm" type="button" data-action="okr-step" data-delta="10" data-id="${escapeHtml(o.id)}" aria-label="Increase progress on ${escapeHtml(o.functionName)} OKR">+10%</button>
            <button class="btn btn-ghost btn-sm btn-danger-ghost" type="button" data-action="okr-delete" data-id="${escapeHtml(o.id)}" aria-label="Delete ${escapeHtml(o.functionName)} OKR">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  renderFunctionScorecard();

  els.handoverTableBody.innerHTML = state.handovers.map((h) => {
    const badgeClass = h.healthy ? "pill-good" : "pill-warn";
    const btnText = h.healthy ? "Flag breach" : "Mark healthy";
    return `
      <tr>
        <td data-label="Handover Flow">
          <span class="primary-cell">${escapeHtml(h.flow)}</span>
          <span class="secondary-cell">${escapeHtml(h.fromFn)} to ${escapeHtml(h.toFn)} | ${escapeHtml(h.blockerNote)}</span>
        </td>
        <td data-label="RACI">
          <div class="raci-list">
            <strong>R:</strong> ${escapeHtml(h.raci.R)} | <strong>A:</strong> ${escapeHtml(h.raci.A)}<br />
            <strong>C:</strong> ${escapeHtml(h.raci.C)} | <strong>I:</strong> ${escapeHtml(h.raci.I)}
          </div>
        </td>
        <td data-label="Target SLA" class="num-tab">${escapeHtml(h.slaTarget)}</td>
        <td data-label="On-Time" class="num-tab">${h.onTimePct}%</td>
        <td data-label="Status">
          <div class="toolbar-actions">
            <span class="status-pill ${badgeClass}">${h.healthy ? "Healthy" : "SLA Watch"}</span>
            <button class="btn btn-secondary btn-sm" type="button" data-action="toggle-handover" data-id="${escapeHtml(h.id)}">${btnText}</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function renderFunctionScorecard() {
  const fnNames = Object.keys(FUNCTION_SCORECARDS);
  els.fnSelectorBar.innerHTML = fnNames.map((fn) => `
    <button class="fn-pill-btn" type="button" data-fn="${escapeHtml(fn)}" aria-pressed="${state.selectedFunction === fn}">
      ${escapeHtml(fn)}
    </button>
  `).join("");

  const current = FUNCTION_SCORECARDS[state.selectedFunction] || FUNCTION_SCORECARDS.Sales;
  els.fnCharterBox.innerHTML = `
    <strong>${escapeHtml(state.selectedFunction)} Function Charter:</strong> ${escapeHtml(current.charter.purpose)}
    <span class="charter-meta"><strong>Owner:</strong> ${escapeHtml(current.charter.owner)} | <strong>Key Handoffs:</strong> ${escapeHtml(current.charter.keyHandoffs)}</span>
  `;

  els.fnMetricsGrid.innerHTML = current.metrics.map((m) => {
    const pillClass = m.health === "good" ? "pill-good" : m.health === "warn" ? "pill-warn" : "pill-danger";
    const statusLabel = m.health === "good" ? "Healthy" : m.health === "warn" ? "Watch" : "Action Needed";
    return `
      <div class="fn-metric-tile">
        <div class="okr-top">
          <span class="fn-metric-name">${escapeHtml(m.name)}</span>
          <span class="status-pill ${pillClass}">${statusLabel}</span>
        </div>
        <strong class="fn-metric-val">${escapeHtml(m.current)}</strong>
        <span class="fn-metric-target">Target: ${escapeHtml(m.target)} | ${escapeHtml(m.delta)}</span>
      </div>
    `;
  }).join("");
}

function renderSopsPanel() {
  const q = els.sopSearch.value.trim().toLowerCase();
  const fn = els.sopFnFilter.value;
  const st = els.sopStatusFilter.value;

  const filtered = state.sops.filter((s) => {
    const matchQ = !q ||
      s.code.toLowerCase().includes(q) ||
      s.title.toLowerCase().includes(q) ||
      s.owner.toLowerCase().includes(q);
    const matchFn = fn === "all" || s.fn === fn;
    const matchSt = st === "all" || s.status === st;
    return matchQ && matchFn && matchSt;
  });

  if (filtered.length === 0) {
    els.sopTableBody.innerHTML = "";
    els.sopEmptyState.hidden = false;
    return;
  }

  els.sopEmptyState.hidden = true;
  els.sopTableBody.innerHTML = filtered.map((s) => {
    const stClass = s.status === "Current" ? "pill-good" : s.status === "Due Soon" ? "pill-warn" : "pill-danger";
    const reviewBtn = s.status !== "Current"
      ? `<button class="btn btn-primary btn-sm" type="button" data-action="review-sop" data-id="${escapeHtml(s.id)}">Complete review</button>`
      : `<button class="btn btn-secondary btn-sm" type="button" data-action="review-sop" data-id="${escapeHtml(s.id)}">Bump revision</button>`;
    return `
      <tr>
        <td data-label="Code">
          <span class="code-tag" translate="no">${escapeHtml(s.code)}</span>
          <span class="secondary-cell" translate="no">v${escapeHtml(s.version)}</span>
        </td>
        <td data-label="Procedure"><span class="primary-cell">${escapeHtml(s.title)}</span></td>
        <td data-label="Function"><span class="status-pill pill-neutral">${escapeHtml(s.fn)}</span></td>
        <td data-label="Owner">${escapeHtml(s.owner)}</td>
        <td data-label="Next Review" class="num-tab">
          ${escapeHtml(formatDate(s.reviewDate))}
          <div><span class="status-pill ${stClass}">${escapeHtml(s.status)}</span></div>
        </td>
        <td data-label="Adoption" class="num-tab">${s.adoptionPct}%</td>
        <td data-label="Action">${reviewBtn}</td>
      </tr>
    `;
  }).join("");
}

function renderCompliancePanel() {
  const fw = els.controlFrameworkFilter.value;
  const filteredControls = state.controls.filter((c) => fw === "all" || c.framework === fw);

  els.controlsList.innerHTML = filteredControls.map((c) => {
    const cClass = c.status === "Compliant" ? "pill-good" : c.status === "In Progress" ? "pill-warn" : "pill-danger";
    return `
      <div class="control-row">
        <div>
          <span class="code-tag" translate="no">${escapeHtml(c.framework)} | ${escapeHtml(c.code)}</span>
          <div class="primary-cell">${escapeHtml(c.control)}</div>
          <span class="secondary-cell">Owner: ${escapeHtml(c.owner)}</span>
        </div>
        <button class="status-pill ${cClass} pill-clickable" type="button" data-action="cycle-control" data-id="${escapeHtml(c.id)}" title="Click to update control status">
          ${escapeHtml(c.status)}
        </button>
      </div>
    `;
  }).join("");

  // Expansion checklist
  const expKey = state.selectedExpansion;
  els.expansionSelect.value = expKey;
  const exp = state.expansion[expKey] || state.expansion.ghana;
  els.expansionSummary.textContent = exp.summary;
  const expDone = exp.steps.filter((s) => s.done).length;
  const expTotal = exp.steps.length;
  const expPct = expTotal > 0 ? Math.round((expDone / expTotal) * 100) : 0;
  els.expansionProgressBar.style.width = `${expPct}%`;
  els.expansionProgressText.textContent = `${expDone} / ${expTotal} complete (${expPct}%)`;

  els.expansionChecklist.innerHTML = exp.steps.map((step) => `
    <label class="check-item ${step.done ? "is-done" : ""}">
      <input type="checkbox" data-exp-key="${escapeHtml(expKey)}" data-step-id="${escapeHtml(step.id)}" ${step.done ? "checked" : ""} />
      <span>
        <span class="check-title">${escapeHtml(step.task)}</span>
        <span class="check-meta">${escapeHtml(step.pillar)} | Owner: ${escapeHtml(step.owner)}</span>
      </span>
    </label>
  `).join("");

  // Risk Register
  els.riskTableBody.innerHTML = state.risks.map((r) => {
    const score = r.likelihood * r.impact;
    const scoreClass = score >= 15 ? "pill-danger" : score >= 9 ? "pill-warn" : "pill-good";
    const rClass = r.status === "Mitigated" ? "pill-good" : "pill-danger";
    const btnText = r.status === "Open" ? "Mark mitigated" : "Reopen";
    return `
      <tr>
        <td data-label="Risk ID" class="code-tag" translate="no">${escapeHtml(r.id)}</td>
        <td data-label="Risk">
          <span class="primary-cell">${escapeHtml(r.title)}</span>
          <span class="secondary-cell">Mitigation: ${escapeHtml(r.mitigation)}</span>
        </td>
        <td data-label="Category"><span class="status-pill pill-neutral">${escapeHtml(r.category)}</span></td>
        <td data-label="Score"><span class="status-pill ${scoreClass}">${score} (${r.likelihood}x${r.impact})</span></td>
        <td data-label="Owner">${escapeHtml(r.owner)}</td>
        <td data-label="Status">
          <div class="toolbar-actions">
            <span class="status-pill ${rClass}">${escapeHtml(r.status)}</span>
            <button class="btn btn-secondary btn-sm" type="button" data-action="toggle-risk" data-id="${escapeHtml(r.id)}">${btnText}</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  renderMbrPreview();
}

function buildMbrMarkdown() {
  const m = computeTopMetrics();
  const openRisks = state.risks.filter((r) => r.status === "Open");
  const overdueSops = state.sops.filter((s) => s.status !== "Current");
  const ghanaDone = state.expansion.ghana.steps.filter((s) => s.done).length;
  const kenyaDone = state.expansion.kenya.steps.filter((s) => s.done).length;

  const lines = [
    `EXECUTIVE MONTHLY BUSINESS REVIEW (MBR) & BOARD INPUT`,
    `${els.mbrPeriod.value || "Monthly Business Review"} | Prepared by Ifeoluwa Aluko`,
    ``,
    `1. EXECUTIVE HIGHLIGHTS`,
    els.mbrHighlights.value.trim() || "Operations steady across all six core functions.",
    ``,
    `2. OPERATING RHYTHM & EXECUTION METRICS`,
    `- Quarterly OKR Progress Average: ${m.okrAvg}% (${state.okrs.filter((o) => o.progress >= 70).length}/${state.okrs.length} On Track)`,
    `- Cross-Functional Handover On-Time SLA: ${m.handoverAvg}%`,
    `- Versioned SOP Currency Rate: ${m.sopHealth}% (${overdueSops.length} SOPs due/overdue for quarterly review)`,
    ``,
    `3. COMPLIANCE & REGIONAL EXPANSION READINESS`,
    `- ISO 27001 / NDPA / Ghana / Kenya Control Readiness: ${m.compScore}% (${m.compliantControls}/${state.controls.length} compliant)`,
    `- Ghana Market Launch Readiness: ${ghanaDone}/${state.expansion.ghana.steps.length} gates complete`,
    `- Kenya Market Launch Readiness: ${kenyaDone}/${state.expansion.kenya.steps.length} gates complete`,
    ``,
    `4. OPEN OPERATIONAL RISKS REQUIRING LEADERSHIP ATTENTION (${openRisks.length})`
  ];

  if (openRisks.length === 0) {
    lines.push(`- Zero high-severity open risks remaining.`);
  } else {
    for (const r of openRisks) {
      lines.push(`- [${r.id} | Score ${r.likelihood * r.impact}] ${r.title} -> Action: ${r.mitigation}`);
    }
  }

  return lines.join("\n");
}

function renderMbrPreview() {
  els.mbrPreview.textContent = buildMbrMarkdown();
}

function renderAll() {
  renderRhythmPanel();
  renderSopsPanel();
  renderCompliancePanel();
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function csvCell(v) {
  return `"${String(v ?? "").replaceAll('"', '""')}"`;
}

function addDays(isoDate, days) {
  const base = new Date(`${isoDate}T00:00:00`);
  const d = Number.isNaN(base.getTime()) ? new Date() : base;
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function bumpMinorVersion(ver) {
  const parts = String(ver || "1.0").split(".");
  const major = parseInt(parts[0], 10) || 1;
  const minor = (parseInt(parts[1], 10) || 0) + 1;
  return `${major}.${minor}`;
}

function bindEvents() {
  for (const [key, btn] of Object.entries(els.tabs)) {
    btn.addEventListener("click", () => switchTab(key));
  }

  els.btnOpenGuide.addEventListener("click", () => switchTab("guide"));
  els.guideGoRhythm.addEventListener("click", () => switchTab("rhythm"));
  els.guideGoSops.addEventListener("click", () => switchTab("sops"));
  els.guideGoCompliance.addEventListener("click", () => switchTab("compliance"));

  // Panel 1: OKRs, Function Scorecards, Handovers
  els.btnToggleAddOkr.addEventListener("click", () => {
    els.okrFormPanel.hidden = !els.okrFormPanel.hidden;
    if (!els.okrFormPanel.hidden) els.okrObj.focus();
  });

  els.btnCancelOkr.addEventListener("click", () => {
    els.okrFormPanel.hidden = true;
    els.okrForm.reset();
  });

  els.okrForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const objective = els.okrObj.value.trim();
    const keyResult = els.okrKr.value.trim();
    if (!objective || !keyResult) {
      showToast("Enter both an objective and a measurable key result.");
      return;
    }
    const progress = Math.min(100, Math.max(0, parseInt(els.okrProgress.value, 10) || 0));
    state.okrs.unshift({
      id: `okr-${Date.now()}`,
      functionName: els.okrFn.value,
      objective,
      keyResult,
      owner: els.okrOwner.value.trim() || "BizOps Lead",
      progress,
      status: deriveOkrStatus(progress)
    });
    els.okrFormPanel.hidden = true;
    els.okrForm.reset();
    persistState();
    renderAll();
    showToast("Added quarterly OKR");
  });

  els.okrList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const idx = state.okrs.findIndex((o) => o.id === btn.dataset.id);
    if (idx === -1) return;
    if (btn.dataset.action === "okr-step") {
      const delta = parseInt(btn.dataset.delta, 10) || 0;
      const okr = state.okrs[idx];
      okr.progress = Math.min(100, Math.max(0, okr.progress + delta));
      okr.status = deriveOkrStatus(okr.progress);
      persistState();
      renderAll();
      showToast(`Updated ${okr.functionName} OKR to ${okr.progress}%`);
    } else if (btn.dataset.action === "okr-delete") {
      const removed = state.okrs.splice(idx, 1)[0];
      persistState();
      renderAll();
      showToast(`Removed OKR: ${removed.functionName}`);
    }
  });

  els.fnSelectorBar.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-fn]");
    if (!btn) return;
    state.selectedFunction = btn.dataset.fn;
    persistState();
    renderFunctionScorecard();
  });

  els.handoverTableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='toggle-handover']");
    if (!btn) return;
    const item = state.handovers.find((h) => h.id === btn.dataset.id);
    if (!item) return;
    item.healthy = !item.healthy;
    item.onTimePct = item.healthy ? Math.max(95, item.onTimePct) : Math.min(84, item.onTimePct);
    persistState();
    renderAll();
    showToast(`${item.flow} marked ${item.healthy ? "Healthy" : "SLA Watch"}`);
  });

  els.btnExportHandoversCsv.addEventListener("click", () => {
    const header = ["Flow", "From", "To", "Responsible", "Accountable", "Consulted", "Informed", "SLA Target", "On-Time %", "Healthy"];
    const rows = state.handovers.map((h) => [
      csvCell(h.flow), csvCell(h.fromFn), csvCell(h.toFn), csvCell(h.raci.R), csvCell(h.raci.A),
      csvCell(h.raci.C), csvCell(h.raci.I), csvCell(h.slaTarget), h.onTimePct, h.healthy
    ].join(","));
    downloadFile("bizops-raci-handovers.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    showToast("Exported bizops-raci-handovers.csv");
  });

  els.btnResetAll.addEventListener("click", () => {
    const tab = state.activeTab;
    state = cloneDefaults();
    state.activeTab = tab;
    persistState();
    renderAll();
    showToast("Restored sample BizOps OKRs, SOPs, and compliance controls");
  });

  // Panel 2: SOP Library
  els.sopSearch.addEventListener("input", renderSopsPanel);
  els.sopFnFilter.addEventListener("change", renderSopsPanel);
  els.sopStatusFilter.addEventListener("change", renderSopsPanel);

  els.btnToggleAddSop.addEventListener("click", () => {
    els.sopFormPanel.hidden = !els.sopFormPanel.hidden;
    if (!els.sopFormPanel.hidden) els.sopCode.focus();
  });

  els.btnCancelSop.addEventListener("click", () => {
    els.sopFormPanel.hidden = true;
    els.sopForm.reset();
  });

  els.sopForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = els.sopCode.value.trim();
    const title = els.sopTitle.value.trim();
    if (!code || !title) {
      showToast("Enter both an SOP code and title.");
      return;
    }
    state.sops.unshift({
      id: `sop-${Date.now()}`,
      code,
      title,
      fn: els.sopFn.value,
      owner: els.sopOwner.value.trim() || "BizOps Lead",
      version: els.sopVersion.value.trim() || "1.0",
      reviewDate: els.sopReview.value || "2027-03-10",
      adoptionPct: 88,
      status: "Current"
    });
    els.sopFormPanel.hidden = true;
    els.sopForm.reset();
    persistState();
    renderAll();
    showToast(`Published ${code} (${title})`);
  });

  els.sopTableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='review-sop']");
    if (!btn) return;
    const sop = state.sops.find((s) => s.id === btn.dataset.id);
    if (!sop) return;
    sop.version = bumpMinorVersion(sop.version);
    sop.status = "Current";
    sop.reviewDate = addDays(new Date().toISOString().slice(0, 10), 90);
    sop.adoptionPct = Math.min(100, Math.max(sop.adoptionPct + 8, 92));
    persistState();
    renderAll();
    showToast(`Reviewed ${sop.code} -> updated to v${sop.version}`);
  });

  els.btnExportSopsCsv.addEventListener("click", () => {
    const header = ["Code", "Title", "Function", "Owner", "Version", "Next Review", "Adoption %", "Status"];
    const rows = state.sops.map((s) => [
      csvCell(s.code), csvCell(s.title), csvCell(s.fn), csvCell(s.owner),
      csvCell(s.version), csvCell(s.reviewDate), s.adoptionPct, csvCell(s.status)
    ].join(","));
    downloadFile("bizops-sop-library.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    showToast("Exported bizops-sop-library.csv");
  });

  // Panel 3: Compliance, Expansion, Risk & MBR
  els.controlFrameworkFilter.addEventListener("change", renderCompliancePanel);

  els.controlsList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='cycle-control']");
    if (!btn) return;
    const ctrl = state.controls.find((c) => c.id === btn.dataset.id);
    if (!ctrl) return;
    const flow = ["Compliant", "In Progress", "Attention Needed"];
    ctrl.status = flow[(flow.indexOf(ctrl.status) + 1) % flow.length];
    persistState();
    renderAll();
    showToast(`${ctrl.code} set to ${ctrl.status}`);
  });

  els.expansionSelect.addEventListener("change", () => {
    state.selectedExpansion = els.expansionSelect.value;
    persistState();
    renderCompliancePanel();
  });

  els.expansionChecklist.addEventListener("change", (e) => {
    const box = e.target.closest("input[type='checkbox']");
    if (!box) return;
    const exp = state.expansion[box.dataset.expKey];
    const step = exp?.steps.find((s) => s.id === box.dataset.stepId);
    if (!step) return;
    step.done = box.checked;
    persistState();
    renderCompliancePanel();
    showToast(`Updated ${state.selectedExpansion.toUpperCase()} gate`);
  });

  els.btnToggleAddRisk.addEventListener("click", () => {
    els.riskFormPanel.hidden = !els.riskFormPanel.hidden;
    if (!els.riskFormPanel.hidden) els.rskTitle.focus();
  });

  els.btnCancelRisk.addEventListener("click", () => {
    els.riskFormPanel.hidden = true;
    els.riskForm.reset();
  });

  els.riskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = els.rskTitle.value.trim();
    const mitigation = els.rskMitigation.value.trim();
    if (!title || !mitigation) {
      showToast("Enter both a risk summary and mitigation action.");
      return;
    }
    const nextNum = state.risks.length + 1;
    state.risks.unshift({
      id: `RSK-${String(nextNum).padStart(2, "0")}`,
      title,
      category: els.rskCategory.value.trim() || "Operational Risk",
      likelihood: Math.min(5, Math.max(1, parseInt(els.rskLikelihood.value, 10) || 3)),
      impact: Math.min(5, Math.max(1, parseInt(els.rskImpact.value, 10) || 3)),
      mitigation,
      owner: els.rskOwner.value.trim() || "BizOps Lead",
      status: "Open"
    });
    els.riskFormPanel.hidden = true;
    els.riskForm.reset();
    persistState();
    renderAll();
    showToast("Logged risk to register");
  });

  els.riskTableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='toggle-risk']");
    if (!btn) return;
    const risk = state.risks.find((r) => r.id === btn.dataset.id);
    if (!risk) return;
    risk.status = risk.status === "Open" ? "Mitigated" : "Open";
    persistState();
    renderAll();
    showToast(`${risk.id} marked ${risk.status}`);
  });

  els.mbrPeriod.addEventListener("input", renderMbrPreview);
  els.mbrHighlights.addEventListener("input", renderMbrPreview);

  els.btnCopyMbr.addEventListener("click", async () => {
    const text = buildMbrMarkdown();
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied MBR brief to clipboard");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Copied MBR brief to clipboard");
    }
  });

  els.btnDownloadMbr.addEventListener("click", () => {
    downloadFile("monthly-business-review.md", buildMbrMarkdown(), "text/markdown;charset=utf-8");
    showToast("Downloaded monthly-business-review.md");
  });

  els.btnPrintMbr.addEventListener("click", () => {
    window.print();
  });

  window.addEventListener("hashchange", () => {
    const h = window.location.hash.replace(/^#/, "");
    if (h && els.tabs[h]) switchTab(h);
  });
}

// Boot
bindEvents();
renderAll();

const initialTab = window.location.hash.replace(/^#/, "");
if (initialTab && els.tabs[initialTab]) {
  switchTab(initialTab);
} else {
  switchTab(state.activeTab || "rhythm");
}
