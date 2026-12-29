// Configure your deployment's verified emergency/police number before production use.
const CONFIGURED_POLICE_NUMBER = "999";

const submittedTranslations = {
  en: {
    brandSub: "Road Accident Assistance",
    title: "Report Submitted Successfully!",
    subtitle: "Your accident report has been recorded in INSAF.",
    caseIdLabel: "Accident Case ID",
    statusAwaiting: "Status: Awaiting Review",
    statusDisputed: "Status: Disputed – Police Review",
    statusAgreed: "Status: Agreement Reached",
    simTitle: "SIMULATED DEMO – NOT REAL FILING",
    simDesc: "Demonstration record only; no police or insurer dispatch occurred.",
    noticeTitle: "Both drivers\u2019 accounts and evidence have been organized for review.",
    noticeBody: "INSAF will now organize the information for authorized human review.",
    openDriverB: "Open Driver B Portal →",
    invitationCompleted: "Invitation Completed ✓",
    progressTitle: "Case Progress",
    tlDriverA: "Driver A Submission",
    tlDriverB: "Driver B Submission",
    tlReview: "Review in Progress",
    tlReviewSub: "By authorized team",
    tlDisputed: "Handed Off to Police & Court",
    tlDisputedSub: "AI mediation stopped",
    tlAgreed: "Insurer & Tow Coordinated",
    tlAgreedSub: "Simulated dispatch ready",
    respTitle: "Accident Responsibility Assessment",
    pendingHuman: "Pending Human Review",
    driverALabel: "Driver A",
    driverBLabel: "Driver B",
    pendingShare: "Pending",
    respShareLabel: "Responsibility Share",
    respFootnote: "Final percentage will be determined after authorized review.",
    trackTitle: "Track Your Case",
    trackSub: "Check progress anytime",
    footerNote: "Your safety comes first. INSAF is here to help.",
    returnHome: "Return to Home",
    trackModalTitle: "Case Tracker",
    copiedCase: "Case ID copied.",
    copiedLink: "Invite link copied.",
    completedPrefix: "Completed · ",
    awaitingDriverB: "Awaiting second driver",
    awaitingSubmission: "Awaiting submission"
  },
  ar: {
    brandSub: "مساعدة حوادث الطرق",
    title: "تم إرسال البلاغ بنجاح!",
    subtitle: "تم تسجيل بلاغ الحادث في نظام إنصاف.",
    caseIdLabel: "رقم ملف الحادث",
    statusAwaiting: "الحالة: بانتظار المراجعة",
    statusDisputed: "الحالة: محل خلاف – إحالة للشرطة",
    statusAgreed: "الحالة: تم الاتفاق",
    simTitle: "محاكاة تجريبية – ليس بلاغاً رسمياً",
    simDesc: "سجل عرض تجريبي فقط؛ لم يتم إرسال بلاغ فعلي للشرطة أو التأمين.",
    noticeTitle: "تم تنظيم إفادات وأدلة الطرفين للمراجعة.",
    noticeBody: "سيقوم إنصاف الآن بتنظيم المعلومات للمراجعة البشرية المعتمدة.",
    openDriverB: "فتح بوابة السائق الثاني ←",
    invitationCompleted: "اكتملت الدعوة ✓",
    progressTitle: "حالة الملف",
    tlDriverA: "إفادة السائق الأول",
    tlDriverB: "إفادة السائق الثاني",
    tlReview: "المراجعة قيد التنفيذ",
    tlReviewSub: "بواسطة الفريق المختص",
    tlDisputed: "أُحيل إلى الشرطة والمحكمة",
    tlDisputedSub: "تم إيقاف وساطة الذكاء الاصطناعي",
    tlAgreed: "تنسيق التأمين والونش",
    tlAgreedSub: "إرسال تجريبي جاهز",
    respTitle: "تقييم مسؤولية الحادث",
    pendingHuman: "بانتظار المراجعة البشرية",
    driverALabel: "السائق الأول",
    driverBLabel: "السائق الثاني",
    pendingShare: "قيد الانتظار",
    respShareLabel: "نسبة المسؤولية",
    respFootnote: "سيتم تحديد النسبة النهائية بعد المراجعة المعتمدة.",
    trackTitle: "تتبع الملف",
    trackSub: "تحقق من التقدم في أي وقت",
    footerNote: "سلامتك أولاً. إنصاف هنا لمساعدتك.",
    returnHome: "العودة للرئيسية",
    trackModalTitle: "متابعة الملف",
    copiedCase: "تم نسخ رقم الملف.",
    copiedLink: "تم نسخ رابط الدعوة.",
    completedPrefix: "مكتمل · ",
    awaitingDriverB: "بانتظار السائق الثاني",
    awaitingSubmission: "بانتظار الإرسال"
  }
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeReadJson(storage, key) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function safeWriteJson(key, value) {
  const serialized = JSON.stringify(value);
  try { localStorage.setItem(key, serialized); } catch {}
  try { sessionStorage.setItem(key, serialized); } catch {}
}

function collectFallbackDriverARecord() {
  const candidateKeys = [
    "insafSubmittedCase",
    "insafDriverACase",
    "insafDraftCase",
    "insafAccidentDraft",
    "insafCaseDraft"
  ];

  for (const store of [sessionStorage, localStorage]) {
    if (!store) continue;
    for (const key of candidateKeys) {
      const rec = safeReadJson(store, key);
      if (rec && (rec.driverInfo || rec.fullName || rec.driverName || rec.vehicleInfo)) {
        return rec;
      }
    }
    try {
      for (let i = 0; i < store.length; i += 1) {
        const k = store.key(i);
        if (!k || !k.startsWith("insaf") || k.startsWith("insafDriverB:") || k.startsWith("insafWorkflow:")) {
          continue;
        }
        const rec = safeReadJson(store, k);
        if (rec && (rec.driverInfo || rec.driverName || rec.fullName)) {
          return rec;
        }
      }
    } catch {}
  }
  return null;
}

function normalizeDriverARecord(raw, fallbackCaseId) {
  if (!raw) return null;
  const d = raw.driverInfo || raw.driver || raw;
  const v = raw.vehicleInfo || raw.vehicle || raw;
  const evidenceArr = Array.isArray(raw.evidence) ? raw.evidence : [];

  return {
    caseId: raw.caseId || raw.id || fallbackCaseId || "INSAF-2026-DEMO",
    submittedAt: raw.submittedAt || new Date().toISOString(),
    isSimulatedDemo: raw.isSimulatedDemo !== false,
    driverInfo: {
      driverName: (d.driverName || d.fullName || d.name || "").trim(),
      phone: (d.phone || d.phoneNumber || "").trim(),
      licenseNumber: (d.licenseNumber || d.license || d.licence || "").trim()
    },
    vehicleInfo: {
      plate: (v.plate || v.registration || v.vehicleRegistration || "").trim(),
      insuranceProvider: (v.insuranceProvider || v.insurance || "").trim(),
      policyNumber: (v.policyNumber || v.policy || "").trim()
    },
    statement: (raw.statement || raw.driverStatement || raw.narrative || "").trim(),
    evidenceCount: Number(raw.evidenceCount || raw.mediaCount || evidenceArr.length || 0)
  };
}

const urlParams = new URLSearchParams(window.location.search);
const requestedCaseId = (urlParams.get("case") || "").trim();

const bridgedRaw =
  (window.INSAF_DRIVER_A && typeof window.INSAF_DRIVER_A.read === "function"
    ? window.INSAF_DRIVER_A.read()
    : null) ||
  (window.INSAF_BRIDGE && typeof window.INSAF_BRIDGE.collectDriverRecord === "function"
    ? window.INSAF_BRIDGE.collectDriverRecord()
    : null) ||
  collectFallbackDriverARecord();

const submittedRecord = normalizeDriverARecord(bridgedRaw, requestedCaseId) || {
  caseId: requestedCaseId || "INSAF-2026-DEMO",
  submittedAt: new Date().toISOString(),
  isSimulatedDemo: true,
  driverInfo: { driverName: "", phone: "", licenseNumber: "" },
  vehicleInfo: { plate: "", insuranceProvider: "", policyNumber: "" },
  statement: "",
  evidenceCount: 0
};

const caseId = requestedCaseId || submittedRecord.caseId || "INSAF-2026-DEMO";
try {
  sessionStorage.setItem("insaf_active_case", caseId);
  localStorage.setItem("insaf_active_case", caseId);
} catch {}

function hasValidDriverBSubmission(rec, expectedCaseId) {
  if (!rec || typeof rec !== "object") return false;
  if (rec.caseId && rec.caseId !== expectedCaseId) return false;
  if (rec.source && rec.source !== "driver-b-portal") return false;
  const hasIdentity = Boolean(
    (rec.name || "").trim() ||
    (rec.statement || "").trim() ||
    (rec.plate || "").trim()
  );
  return hasIdentity && Boolean(rec.submittedAt);
}

function resolveDriverBRecord(currentCaseId) {
  const localRec = safeReadJson(localStorage, `insafDriverB:${currentCaseId}`);
  if (hasValidDriverBSubmission(localRec, currentCaseId)) return localRec;

  const sessionRec = safeReadJson(sessionStorage, `insafDriverB:${currentCaseId}`);
  if (hasValidDriverBSubmission(sessionRec, currentCaseId)) return sessionRec;

  if (typeof INSAF_STORE !== "undefined" && typeof INSAF_STORE.load === "function") {
    try {
      const storeRecord = INSAF_STORE.load(currentCaseId);
      const b = storeRecord?.driverB;
      if (
        b &&
        b.source === "driver-b-portal" &&
        hasValidDriverBSubmission({ ...b, caseId: currentCaseId }, currentCaseId)
      ) {
        return { ...b, caseId: currentCaseId };
      }
    } catch {}
  }
  return null;
}

let driverBRecord = resolveDriverBRecord(caseId);

// Server state, filled from the backend through the "insaf:analysis" event.
// backendCase is the full case record; backendAnalysis is its last analysis.
let backendCase = null;
let backendAnalysis = null;
let decisionPending = false;

function createDefaultWorkflowState() {
  return {
    agreements: {
      driverA: { status: "PENDING", at: null },
      driverB: { status: "PENDING", at: null }
    },
    disputedBy: null,
    coordination: null
  };
}

function normalizeWorkflowState(raw) {
  const base = createDefaultWorkflowState();
  if (!raw || typeof raw !== "object") return base;
  const validStatus = (s) => (s === "APPROVED" || s === "DECLINED" ? s : "PENDING");
  return {
    agreements: {
      driverA: {
        status: validStatus(raw.agreements?.driverA?.status),
        at: raw.agreements?.driverA?.at || null
      },
      driverB: {
        status: validStatus(raw.agreements?.driverB?.status),
        at: raw.agreements?.driverB?.at || null
      }
    },
    disputedBy: raw.disputedBy || null,
    coordination: raw.coordination || null
  };
}

const workflowKey = `insafWorkflow:${caseId}`;
let workflowState = normalizeWorkflowState(
  safeReadJson(localStorage, workflowKey) || safeReadJson(sessionStorage, workflowKey)
);

function driverASubmittedToServer() {
  return Boolean(backendCase && backendCase.driver_a);
}

function canDecideNow() {
  return hasValidDriverBSubmission(driverBRecord, caseId) && driverASubmittedToServer();
}

function broadcastWorkflow() {
  try {
    if ("BroadcastChannel" in window) {
      const ch = new BroadcastChannel("insaf-case-sync");
      ch.postMessage({ type: "WORKFLOW_UPDATED", caseId, workflowState });
      ch.close();
    }
  } catch {}
}

function persistWorkflow() {
  safeWriteJson(workflowKey, workflowState);
  broadcastWorkflow();
}

function refreshBackendAnalysis(triggerPost) {
  if (window.INSAF_AGENT_CLIENT && typeof window.INSAF_AGENT_CLIENT.runBackendAnalysis === "function") {
    void window.INSAF_AGENT_CLIENT.runBackendAnalysis(triggerPost, { skipSync: !triggerPost });
  }
}

const baseHref = window.location.href.replace(/driver-submitted\.html.*$/i, "");
const inviteUrl = `${baseHref}driver-b-invite.html?case=${encodeURIComponent(caseId)}`;
let currentLang = "en";

function formatShortTime(isoStr) {
  if (!isoStr) return "26 Dec, 2026 · 14:16";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return "26 Dec, 2026 · 14:16";
  return d.toLocaleString(currentLang === "ar" ? "ar" : "en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function drawQrOnCanvas(canvas, text) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const size = 21;
  const cell = Math.floor(canvas.width / size);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let seed = 0;
  for (let i = 0; i < text.length; i += 1) {
    seed = (seed * 31 + text.charCodeAt(i)) >>> 0;
  }

  function drawFinder(ox, oy) {
    ctx.fillStyle = "#041026";
    ctx.fillRect(ox * cell, oy * cell, 7 * cell, 7 * cell);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect((ox + 1) * cell, (oy + 1) * cell, 5 * cell, 5 * cell);
    ctx.fillStyle = "#041026";
    ctx.fillRect((ox + 2) * cell, (oy + 2) * cell, 3 * cell, 3 * cell);
  }

  drawFinder(0, 0);
  drawFinder(size - 7, 0);
  drawFinder(0, size - 7);

  ctx.fillStyle = "#041026";
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inFinder = (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
      if (inFinder) continue;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      if ((seed >>> 30) % 2 === 0) {
        ctx.fillRect(c * cell, r * cell, cell - 1, cell - 1);
      }
    }
  }
}

function syncDynamicState() {
  const dict = submittedTranslations[currentLang];
  const caseIdEl = document.getElementById("submitted-case-id");
  if (caseIdEl) caseIdEl.textContent = caseId;

  const inviteLinkInput = document.getElementById("invite-link-input");
  if (inviteLinkInput) inviteLinkInput.value = inviteUrl;

  const openLink = document.getElementById("open-driver-b-link");
  if (openLink) openLink.href = `driver-b-invite.html?case=${encodeURIComponent(caseId)}`;

  const qrModalLink = document.getElementById("qr-modal-link");
  if (qrModalLink) qrModalLink.textContent = inviteUrl;

  // Driver A's name comes from the server record, not browser storage.
  let driverAName;
  if (!backendCase) {
    driverAName = "Checking server…";
  } else if (driverASubmittedToServer()) {
    driverAName = (backendCase.driver_a.full_name || "").trim() || "—";
  } else {
    driverAName = "Not received by server";
  }
  const driverANameEl = document.getElementById("driver-a-name");
  if (driverANameEl) driverANameEl.textContent = driverAName;

  const tlDriverAMeta = document.getElementById("tl-driver-a-meta");
  if (tlDriverAMeta) {
    tlDriverAMeta.textContent = `${dict.completedPrefix}${formatShortTime(submittedRecord.submittedAt)}`;
  }

  const bItem = document.getElementById("tl-driver-b-item");
  const bDot = document.getElementById("tl-driver-b-dot");
  const bMeta = document.getElementById("tl-driver-b-meta");
  const bName = document.getElementById("driver-b-name");

  const driverBSubmitted = hasValidDriverBSubmission(driverBRecord, caseId);

  if (driverBSubmitted) {
    bItem?.classList.remove("is-pending");
    bItem?.classList.add("is-done");
    if (bDot) bDot.textContent = "✓";
    if (bMeta) bMeta.textContent = `${dict.completedPrefix}${formatShortTime(driverBRecord.submittedAt)}`;
    if (bName) bName.textContent = (driverBRecord.name || "").trim() || "—";
    if (openLink) openLink.textContent = dict.invitationCompleted;
  } else {
    driverBRecord = null;
    bItem?.classList.add("is-pending");
    bItem?.classList.remove("is-done");
    if (bDot) bDot.textContent = "•";
    if (bMeta) bMeta.textContent = dict.awaitingDriverB;
    if (bName) bName.textContent = dict.awaitingSubmission;
    if (openLink) openLink.textContent = dict.openDriverB;
  }

  // Responsibility split comes only from the backend analysis.
  const split = backendAnalysis?.preliminary_split;
  const pctA = document.getElementById("driver-a-pct");
  const pctB = document.getElementById("driver-b-pct");
  const subA = document.getElementById("driver-a-share-sub");
  const subB = document.getElementById("driver-b-share-sub");
  const summaryLine = document.getElementById("ai-summary-line");
  const findingsBox = document.getElementById("ai-findings-box");

  if (split) {
    if (pctA) pctA.textContent = `${split.driver_a_pct}%`;
    if (pctB) pctB.textContent = `${split.driver_b_pct}%`;
    if (subA) subA.textContent = `Repair share: ${split.driver_a_pct}%`;
    if (subB) subB.textContent = `Repair share: ${split.driver_b_pct}%`;
    if (summaryLine) {
      const text = currentLang === "ar" ? backendAnalysis.summary_ar : backendAnalysis.summary_en;
      summaryLine.textContent = text || backendAnalysis.summary_en || "";
    }

    if (findingsBox) {
      findingsBox.hidden = false;
      const asText = (x) => (typeof x === "string" ? x : JSON.stringify(x));
      const findings = [...(backendAnalysis.contradictions || []), ...(backendAnalysis.agreements || [])];
      const completeness = backendAnalysis.completeness || {};
      const missing = [
        ...(completeness.missing_driver_a || []),
        ...(completeness.missing_driver_b || [])
      ];
      const findingsList = document.getElementById("ai-findings-list");
      const missingList = document.getElementById("ai-missing-list");
      if (findingsList) {
        findingsList.innerHTML = findings.length
          ? findings.map((f) => `<li>${escapeHtml(asText(f))}</li>`).join("")
          : "<li>No contradictions found.</li>";
      }
      if (missingList) {
        missingList.innerHTML = missing.length
          ? missing.map((m) => `<li>${escapeHtml(asText(m))}</li>`).join("")
          : "<li>No critical fields missing.</li>";
      }
    }
  } else {
    if (pctA) pctA.textContent = dict.pendingShare;
    if (pctB) pctB.textContent = dict.pendingShare;
    if (subA) subA.textContent = "Repair share: Pending";
    if (subB) subB.textContent = "Repair share: Pending";
    if (summaryLine) summaryLine.textContent = "";
    if (findingsBox) findingsBox.hidden = true;
  }

  const aStatus = workflowState.agreements.driverA.status;
  const bStatus = workflowState.agreements.driverB.status;
  const badgeA = document.getElementById("agree-a-badge");
  const badgeB = document.getElementById("agree-b-badge");
  if (badgeA) {
    badgeA.textContent = aStatus;
    badgeA.className = `decision-badge is-${aStatus.toLowerCase()}`;
  }
  if (badgeB) {
    badgeB.textContent = bStatus;
    badgeB.className = `decision-badge is-${bStatus.toLowerCase()}`;
  }

  const isDisputed = Boolean(workflowState.disputedBy) || aStatus === "DECLINED" || bStatus === "DECLINED";
  const bothApproved = aStatus === "APPROVED" && bStatus === "APPROVED";

  const statusPill = document.getElementById("assessment-status-pill");
  const leftStatusPill = document.getElementById("status-pill-text");
  const coordBox = document.getElementById("coordination-box");
  const disputeBox = document.getElementById("dispute-box");
  const callPoliceBtn = document.getElementById("call-police-btn");
  const reviewTitle = document.getElementById("tl-review-title");
  const reviewSub = document.getElementById("tl-review-sub");

  if (isDisputed) {
    if (statusPill) statusPill.textContent = dict.statusDisputed;
    if (leftStatusPill) leftStatusPill.textContent = dict.statusDisputed;
    if (reviewTitle) reviewTitle.textContent = dict.tlDisputed;
    if (reviewSub) reviewSub.textContent = dict.tlDisputedSub;
    if (disputeBox) disputeBox.hidden = false;
    if (callPoliceBtn) callPoliceBtn.hidden = false;
    if (coordBox) coordBox.hidden = true;
    const disputeTitle = document.getElementById("dispute-title");
    if (disputeTitle) {
      disputeTitle.textContent = `Disputed by ${workflowState.disputedBy || "a driver"} – Escalated to Police & Court`;
    }
  } else if (bothApproved) {
    if (statusPill) statusPill.textContent = dict.statusAgreed;
    if (leftStatusPill) leftStatusPill.textContent = dict.statusAgreed;
    if (reviewTitle) reviewTitle.textContent = dict.tlAgreed;
    if (reviewSub) reviewSub.textContent = dict.tlAgreedSub;
    if (disputeBox) disputeBox.hidden = true;
    if (callPoliceBtn) callPoliceBtn.hidden = true;
    if (coordBox) coordBox.hidden = false;
    const coord = {
      driverAInsurer: "Submitted (Simulated)",
      driverBInsurer: "Submitted (Simulated)",
      repairPricing: "Awaiting Insurer Decision",
      towDispatch: "Tow Recovery Dispatched (Simulated)"
    };
    const changed = JSON.stringify(workflowState.coordination) !== JSON.stringify(coord);
    workflowState.coordination = coord;
    if (changed) persistWorkflow();
    const coordInsA = document.getElementById("coord-ins-a");
    const coordInsB = document.getElementById("coord-ins-b");
    const coordPricing = document.getElementById("coord-pricing");
    const coordTow = document.getElementById("coord-tow");
    if (coordInsA) coordInsA.textContent = coord.driverAInsurer;
    if (coordInsB) coordInsB.textContent = coord.driverBInsurer;
    if (coordPricing) coordPricing.textContent = coord.repairPricing;
    if (coordTow) coordTow.textContent = coord.towDispatch;
  } else {
    if (statusPill) statusPill.textContent = dict.pendingHuman;
    if (leftStatusPill) leftStatusPill.textContent = dict.statusAwaiting;
    if (reviewTitle) reviewTitle.textContent = dict.tlReview;
    if (reviewSub) reviewSub.textContent = dict.tlReviewSub;
    if (disputeBox) disputeBox.hidden = true;
    if (callPoliceBtn) callPoliceBtn.hidden = true;
    if (coordBox) coordBox.hidden = true;
  }

  const canDecide = canDecideNow();
  const approveA = document.getElementById("approve-a-btn");
  const declineA = document.getElementById("decline-a-btn");
  const approveB = document.getElementById("approve-b-btn");
  const declineB = document.getElementById("decline-b-btn");
  const disableA = !canDecide || aStatus !== "PENDING" || isDisputed || decisionPending;
  const disableB = !canDecide || bStatus !== "PENDING" || isDisputed || decisionPending;
  if (approveA) approveA.disabled = disableA;
  if (declineA) declineA.disabled = disableA;
  if (approveB) approveB.disabled = disableB;
  if (declineB) declineB.disabled = disableB;

  const simDisclosure = document.getElementById("sim-disclosure");
  if (simDisclosure) simDisclosure.hidden = submittedRecord.isSimulatedDemo === false;

  drawQrOnCanvas(document.getElementById("qr-canvas"), inviteUrl);
  drawQrOnCanvas(document.getElementById("qr-modal-canvas"), inviteUrl);
}

// Returns true only if the backend accepted the decision.
async function syncDecisionToBackend(role, decision) {
  if (window.location.protocol === "file:") return false;
  const apiRole = role === "A" ? "driver_a" : "driver_b";
  const apiDecision = decision === "APPROVED" ? "approve" : "decline";

  try {
    if (window.INSAF_BRIDGE && typeof window.INSAF_BRIDGE.syncCaseToBackend === "function") {
      await window.INSAF_BRIDGE.syncCaseToBackend({ runAnalysis: false });
    }
    if (!window.INSAF_AGENT_CLIENT || typeof window.INSAF_AGENT_CLIENT.submitDecision !== "function") {
      return false;
    }
    await window.INSAF_AGENT_CLIENT.submitDecision(apiRole, apiDecision, `UI ${decision}`);
    return true;
  } catch (err) {
    console.error("INSAF: decision was not saved to the server", err);
    return false;
  }
}

async function recordAgreement(role, decision) {
  if (decisionPending || !canDecideNow()) return;
  const slot = role === "A" ? workflowState.agreements.driverA : workflowState.agreements.driverB;
  if (slot.status !== "PENDING") return;

  decisionPending = true;
  syncDynamicState();
  let saved = false;
  try {
    saved = await syncDecisionToBackend(role, decision);
  } finally {
    decisionPending = false;
  }

  if (!saved) {
    alert("This decision was not saved to the server. Make sure the backend is running, then try again.");
    syncDynamicState();
    return;
  }

  slot.status = decision;
  slot.at = new Date().toISOString();

  if (decision === "DECLINED") {
    workflowState.disputedBy = role === "A" ? "Driver A" : "Driver B";
    persistWorkflow();
    syncDynamicState();
    openPoliceModal();
    return;
  }

  persistWorkflow();
  syncDynamicState();
}

document.getElementById("run-ai-btn")?.addEventListener("click", () => {
  refreshBackendAnalysis(true);
});

document.getElementById("approve-a-btn")?.addEventListener("click", () => recordAgreement("A", "APPROVED"));
document.getElementById("decline-a-btn")?.addEventListener("click", () => recordAgreement("A", "DECLINED"));
document.getElementById("approve-b-btn")?.addEventListener("click", () => recordAgreement("B", "APPROVED"));
document.getElementById("decline-b-btn")?.addEventListener("click", () => recordAgreement("B", "DECLINED"));

document.getElementById("reset-case-demo-btn")?.addEventListener("click", () => {
  [`insafDriverB:${caseId}`, `insafWorkflow:${caseId}`, "insafDriverB:latest"].forEach((k) => {
    try { localStorage.removeItem(k); } catch {}
    try { sessionStorage.removeItem(k); } catch {}
  });
  driverBRecord = null;
  workflowState = createDefaultWorkflowState();
  syncDynamicState();
});

// Backend result arrives here (from insaf-agent-client.js).
window.addEventListener("insaf:analysis", (e) => {
  backendCase = e.detail || null;
  backendAnalysis = backendCase ? (backendCase.analysis || backendCase.last_analysis || null) : null;
  syncDynamicState();
});

const policeModal = document.getElementById("police-modal");
function openPoliceModal() {
  const isDisputed =
    Boolean(workflowState.disputedBy) ||
    workflowState.agreements.driverA.status === "DECLINED" ||
    workflowState.agreements.driverB.status === "DECLINED";
  if (!isDisputed || !policeModal) return;

  const displayNum = CONFIGURED_POLICE_NUMBER || "CONFIGURED_POLICE_NUMBER";
  const numEl = document.getElementById("police-number-display");
  if (numEl) numEl.textContent = displayNum;
  const telLink = document.getElementById("police-tel-link");
  if (telLink) {
    telLink.href = CONFIGURED_POLICE_NUMBER ? `tel:${CONFIGURED_POLICE_NUMBER}` : "#";
    telLink.setAttribute("aria-disabled", CONFIGURED_POLICE_NUMBER ? "false" : "true");
  }
  policeModal.hidden = false;
}
document.getElementById("call-police-btn")?.addEventListener("click", openPoliceModal);
document.getElementById("police-close-btn")?.addEventListener("click", () => { if (policeModal) policeModal.hidden = true; });
document.getElementById("police-cancel-btn")?.addEventListener("click", () => { if (policeModal) policeModal.hidden = true; });
policeModal?.addEventListener("click", (e) => { if (e.target === policeModal) policeModal.hidden = true; });

window.addEventListener("storage", (e) => {
  if (!e.key || e.key.startsWith("insafDriverB:") || e.key === workflowKey) {
    driverBRecord = resolveDriverBRecord(caseId);
    workflowState = normalizeWorkflowState(safeReadJson(localStorage, workflowKey) || workflowState);
    syncDynamicState();
  }
});

if ("BroadcastChannel" in window) {
  try {
    const ch = new BroadcastChannel("insaf-case-sync");
    ch.onmessage = (event) => {
      if (event.data?.caseId !== caseId) return;
      if (event.data.type === "DRIVER_B_SUBMITTED") {
        if (!hasValidDriverBSubmission(event.data.payload, caseId)) return;
        driverBRecord = event.data.payload;
        syncDynamicState();
        refreshBackendAnalysis(true);
      } else if (event.data.type === "WORKFLOW_UPDATED") {
        workflowState = normalizeWorkflowState(event.data.workflowState);
        syncDynamicState();
      }
    };
  } catch {}
}

async function copyText(text, feedbackEl, msg) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  if (!feedbackEl) return;
  feedbackEl.hidden = false;
  feedbackEl.textContent = msg;
  setTimeout(() => { feedbackEl.hidden = true; }, 2000);
}

document.getElementById("copy-case-btn")?.addEventListener("click", () => {
  copyText(caseId, document.getElementById("copy-case-feedback"), submittedTranslations[currentLang].copiedCase);
});

document.getElementById("copy-invite-btn")?.addEventListener("click", () => {
  copyText(inviteUrl, document.getElementById("copy-invite-feedback"), submittedTranslations[currentLang].copiedLink);
});

const qrModal = document.getElementById("qr-modal");
document.getElementById("open-qr-modal-btn")?.addEventListener("click", () => { if (qrModal) qrModal.hidden = false; });
document.getElementById("qr-close-btn")?.addEventListener("click", () => { if (qrModal) qrModal.hidden = true; });
qrModal?.addEventListener("click", (e) => { if (e.target === qrModal) qrModal.hidden = true; });

const trackModal = document.getElementById("track-modal");
document.getElementById("track-case-btn")?.addEventListener("click", () => {
  const details = document.getElementById("track-details");
  const infoA = submittedRecord.driverInfo || {};
  const vehA = submittedRecord.vehicleInfo || {};
  if (details) {
    details.innerHTML = `
      <div><dt>Case ID</dt><dd>${escapeHtml(caseId)}</dd></div>
      <div><dt>Driver A</dt><dd>${escapeHtml((infoA.driverName || "").trim() || "—")} (${escapeHtml(workflowState.agreements.driverA.status)})</dd></div>
      <div><dt>Driver A Phone</dt><dd>${escapeHtml((infoA.phone || "").trim() || "Not provided")}</dd></div>
      <div><dt>Driver A Plate</dt><dd>${escapeHtml((vehA.plate || "").trim() || "Not provided")}</dd></div>
      <div><dt>Driver B</dt><dd>${driverBRecord ? `${escapeHtml((driverBRecord.name || "").trim() || "—")} (${escapeHtml(workflowState.agreements.driverB.status)})` : "Awaiting submission"}</dd></div>
      <div><dt>Dispute</dt><dd>${workflowState.disputedBy ? `Yes — ${escapeHtml(workflowState.disputedBy)}` : "None"}</dd></div>
    `;
  }
  if (trackModal) trackModal.hidden = false;
});
document.getElementById("track-close-btn")?.addEventListener("click", () => { if (trackModal) trackModal.hidden = true; });
trackModal?.addEventListener("click", (e) => { if (e.target === trackModal) trackModal.hidden = true; });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (qrModal) qrModal.hidden = true;
    if (trackModal) trackModal.hidden = true;
    if (policeModal) policeModal.hidden = true;
  }
});

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  const dict = submittedTranslations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("btn-en")?.classList.toggle("active", lang === "en");
  document.getElementById("btn-ar")?.classList.toggle("active", lang === "ar");
  syncDynamicState();
}

document.getElementById("btn-en")?.addEventListener("click", () => setLanguage("en"));
document.getElementById("btn-ar")?.addEventListener("click", () => setLanguage("ar"));

syncDynamicState();