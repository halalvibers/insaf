(() => {
  const DEFAULT_CASE_ID = "INSAF-2026-DEMO";
  const REQUEST_TIMEOUT_MS = 90000;
  const STYLE_ID = "insaf-agent-style";
  let running = false;

  const CSS = `
  #insaf-agent-trace-panel {
    box-sizing: border-box;
    width: 100%;
    max-width: 920px;
    margin: 24px auto;
    padding: 20px 22px;
    border-radius: 16px;
    background: linear-gradient(160deg, #0b1a33 0%, #0f2347 100%);
    color: #e8eefc;
    border: 1px solid rgba(96, 165, 250, 0.25);
    box-shadow: 0 10px 30px rgba(2, 8, 23, 0.45);
    font-family: inherit;
  }
  .ia-header { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; }
  .ia-title { font-size: 16px; font-weight: 700; letter-spacing: 0.2px; }
  .ia-sub { font-size: 12px; color: #94a3b8; margin-top: 2px; }
  .ia-badge { display: inline-block; margin-top: 8px; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; }
  .ia-badge--ai { background: rgba(34, 197, 94, 0.15); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.4); }
  .ia-badge--rules { background: rgba(245, 158, 11, 0.15); color: #fcd34d; border: 1px solid rgba(245, 158, 11, 0.4); }
  .ia-badge--idle { background: rgba(148, 163, 184, 0.12); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.3); }
  .ia-badge--error { background: rgba(239, 68, 68, 0.15); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.4); }
  .ia-btn {
    padding: 10px 16px; border-radius: 10px; border: 0; cursor: pointer;
    background: linear-gradient(135deg, #2563eb, #1d4ed8); color: #fff;
    font-weight: 600; font-size: 14px;
    box-shadow: 0 6px 18px rgba(37, 99, 235, 0.35);
    transition: transform 0.15s, box-shadow 0.15s;
  }
  .ia-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 8px 22px rgba(37, 99, 235, 0.5); }
  .ia-btn:disabled { opacity: 0.6; cursor: wait; }
  .ia-summary { margin: 16px 0 14px; font-size: 15px; line-height: 1.6; color: #e2e8f0; }
  .ia-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
  .ia-chip { padding: 6px 10px; border-radius: 8px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(148, 163, 184, 0.2); font-size: 12px; color: #cbd5e1; }
  .ia-chip b { color: #fff; font-weight: 600; }
  .ia-split { margin-bottom: 16px; }
  .ia-split-labels { display: flex; justify-content: space-between; font-size: 12px; color: #cbd5e1; margin-bottom: 6px; }
  .ia-split-bar { display: flex; height: 10px; border-radius: 999px; overflow: hidden; background: #1e293b; }
  .ia-split-a { background: linear-gradient(90deg, #3b82f6, #60a5fa); }
  .ia-split-b { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
  .ia-steps-title { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #94a3b8; margin: 4px 0 8px; }
  .ia-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  .ia-step { display: flex; gap: 10px; align-items: flex-start; padding: 9px 11px; border-radius: 8px; background: rgba(15, 23, 42, 0.45); font-size: 13px; line-height: 1.5; }
  .ia-dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 6px; flex: 0 0 8px; }
  .ia-dot--ok { background: #22c55e; }
  .ia-dot--warning { background: #f59e0b; }
  .ia-dot--fallback { background: #94a3b8; }
  .ia-dot--error { background: #ef4444; }
  .ia-step-name { font-weight: 600; color: #fff; }
  .ia-step-meta { color: #94a3b8; font-size: 12px; margin-left: 6px; }
  .ia-step-detail { color: #cbd5e1; margin-top: 2px; }
  .ia-footnote { margin-top: 14px; font-size: 12px; color: #94a3b8; }
  @media (max-width: 600px) { .ia-btn { width: 100%; } }
  `;

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function prettify(value) {
    return String(value || "pending").replace(/_/g, " ");
  }

    function resolveApiBase() {
    const { hostname, port, origin } = window.location;
    // Local testing: Live Server on port 5500 talks to the backend on port 8000.
    if ((hostname === "127.0.0.1" || hostname === "localhost") && port === "5500") {
      return "http://127.0.0.1:8000";
    }
    // Hosted site: the backend is on the same address as the page.
    return origin.replace(/\/+$/, "");
  }

  function getCaseId() {
    const fromQuery = (new URLSearchParams(window.location.search).get("case") || "").trim();
    if (fromQuery) return fromQuery;
    const fromSession = (sessionStorage.getItem("insaf_active_case") || "").trim();
    if (fromSession) return fromSession;
    const fromLocal = (localStorage.getItem("insaf_active_case") || "").trim();
    if (fromLocal) return fromLocal;
    return DEFAULT_CASE_ID;
  }

  function ensurePanel() {
    injectStyle();
    let box = document.getElementById("insaf-agent-trace-panel");
    if (box) return box;

    const anchor =
      document.querySelector("[data-agent-trace-anchor]") ||
      document.querySelector("main") ||
      document.body;

    box = el("section");
    box.id = "insaf-agent-trace-panel";

    const header = el("div", "ia-header");

    const titleWrap = el("div");
    titleWrap.append(
      el("div", "ia-title", "INSAF Backend Agent"),
      el("div", "ia-sub", "Non-binding responsibility estimate")
    );
    const mode = el("span", "ia-badge ia-badge--idle", "Idle");
    mode.id = "insaf-agent-mode";
    titleWrap.appendChild(mode);

    const button = el("button", "ia-btn", "Run Backend Agent Analysis");
    button.id = "insaf-run-agent-btn";
    button.type = "button";
    button.addEventListener("click", () => runBackendAnalysis(true));

    header.append(titleWrap, button);

    const summary = el("p", "ia-summary");
    summary.id = "insaf-agent-summary";

    const route = el("div", "ia-chips");
    route.id = "insaf-agent-route";

    const split = el("div", "ia-split");
    split.id = "insaf-agent-split";

    const stepsTitle = el("div", "ia-steps-title", "Checks");
    const list = el("ul", "ia-steps");
    list.id = "insaf-agent-trace-list";

    const footnote = el(
      "div",
      "ia-footnote",
      "Non-binding estimate. Final responsibility is decided after authorized human review."
    );

    box.append(header, summary, route, split, stepsTitle, list, footnote);
    anchor.appendChild(box);
    return box;
  }

  function setBadge(variant, text) {
    const modeEl = document.getElementById("insaf-agent-mode");
    if (!modeEl) return;
    modeEl.className = `ia-badge ia-badge--${variant}`;
    modeEl.textContent = text;
  }

  function setStatus(variant, badgeText, summaryText) {
    ensurePanel();
    setBadge(variant, badgeText);
    const summaryEl = document.getElementById("insaf-agent-summary");
    if (summaryEl) summaryEl.textContent = summaryText;
  }

  function makeChip(label, value) {
    const chip = el("span", "ia-chip");
    chip.append(`${label} `, el("b", null, value));
    return chip;
  }

  function renderSplit(aPct, bPct) {
    const splitEl = document.getElementById("insaf-agent-split");
    if (!splitEl) return;
    splitEl.replaceChildren();

    const labels = el("div", "ia-split-labels");
    labels.append(
      el("span", null, `Driver A ${aPct}%`),
      el("span", null, `Driver B ${bPct}%`)
    );

    const bar = el("div", "ia-split-bar");
    const barA = el("div", "ia-split-a");
    barA.style.width = `${aPct}%`;
    const barB = el("div", "ia-split-b");
    barB.style.width = `${bPct}%`;
    bar.append(barA, barB);

    splitEl.append(labels, bar);
  }

  function renderCase(caseData) {
    ensurePanel();
    const analysis = caseData.last_analysis || caseData.analysis || null;
    const trace = caseData.trace_log || caseData.trace || [];
    const isAr = document.documentElement.dir === "rtl";

    const summaryEl = document.getElementById("insaf-agent-summary");
    const routeEl = document.getElementById("insaf-agent-route");
    const splitEl = document.getElementById("insaf-agent-split");
    const listEl = document.getElementById("insaf-agent-trace-list");

    listEl.replaceChildren();
    routeEl.replaceChildren();

    if (!analysis) {
      setBadge("idle", "No analysis yet");
      summaryEl.textContent = "Click \u201CRun Backend Agent Analysis\u201D to generate the assessment.";
      splitEl.replaceChildren();
      return;
    }

    if (analysis.mode === "llm") {
      setBadge("ai", "AI analysis \u00B7 Gemini");
    } else {
      setBadge("rules", "Built-in rules \u00B7 AI quota reached");
    }

    summaryEl.textContent =
      (isAr ? analysis.summary_ar : analysis.summary_en) ||
      analysis.summary_en ||
      analysis.summary_ar ||
      "";

    routeEl.append(
      makeChip("Route", prettify(analysis.recommended_route)),
      makeChip("Confidence", analysis.confidence || "n/a")
    );

    const split = analysis.preliminary_split || {};
    const aPct = Number(split.driver_a_pct ?? 50);
    const bPct = Number(split.driver_b_pct ?? 100 - aPct);
    renderSplit(aPct, bPct);

    trace.forEach((t) => {
      const dotVariant = ["ok", "warning", "fallback", "error"].includes(t.status) ? t.status : "fallback";
      const li = el("li", "ia-step");
      const dot = el("span", `ia-dot ia-dot--${dotVariant}`);
      const body = el("div");
      const name = el("span", "ia-step-name", prettify(t.step));
      const meta = el("span", "ia-step-meta", `${t.status || "n/a"} \u00B7 ${t.duration_ms ?? 0} ms`);
      const detail = el("div", "ia-step-detail", t.detail || "");
      body.append(name, meta, detail);
      li.append(dot, body);
      listEl.appendChild(li);
    });
  }

  async function fetchJson(url, method) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(url, { method, signal: controller.signal });
      if (!res.ok) throw new Error(`server returned HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function publish(caseData) {
    window.dispatchEvent(new CustomEvent("insaf:analysis", { detail: caseData }));
    renderCase(caseData);
  }

  async function loadCase(apiBase, caseId) {
    return fetchJson(`${apiBase}/api/cases/${encodeURIComponent(caseId)}`, "GET");
  }

  async function runBackendAnalysis(triggerPost) {
    ensurePanel();
    if (window.location.protocol === "file:") {
      setStatus("error", "Open over HTTP", "Open the app with Live Server (http://127.0.0.1:5500), not by double-clicking the file.");
      return;
    }
    if (running) return;

    const apiBase = resolveApiBase();
    const caseId = getCaseId();
    const btn = document.getElementById("insaf-run-agent-btn");
    running = true;
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Analyzing\u2026";
    }

    try {
      if (triggerPost) {
        setStatus("idle", "Analyzing\u2026", "The agent is reviewing both statements. This can take up to a minute.");
        await fetchJson(`${apiBase}/api/cases/${encodeURIComponent(caseId)}/analyze`, "POST");
      }
      const caseData = await loadCase(apiBase, caseId);
      publish(caseData);
    } catch (err) {
      // Keep the last good result on screen when the backend is unreachable.
      setStatus(
        "error",
        "Not connected",
        `The backend agent could not be reached (${err.message}). Make sure the backend is running at ${apiBase}.`
      );
    } finally {
      running = false;
      if (btn) {
        btn.disabled = false;
        btn.textContent = "Run Backend Agent Analysis";
      }
    }
  }

  async function submitDecision(role, decision, note = "") {
    if (window.location.protocol === "file:") {
      throw new Error("Cannot submit a decision from file://");
    }
    const apiBase = resolveApiBase();
    const caseId = getCaseId();
    const res = await fetch(`${apiBase}/api/cases/${encodeURIComponent(caseId)}/decision`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, decision, note })
    });
    if (!res.ok) throw new Error(`decision failed: HTTP ${res.status}`);
    const caseData = await loadCase(apiBase, caseId);
    publish(caseData);
    return caseData;
  }

  window.INSAF_AGENT_CLIENT = {
    getCaseId,
    resolveApiBase,
    runBackendAnalysis,
    submitDecision
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.endsWith("driver-submitted.html")) {
      runBackendAnalysis(false);
    }
  });
})();