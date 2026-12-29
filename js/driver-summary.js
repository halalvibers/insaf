const SUMMARY_SLOTS = [
  { id: "scene_front", num: 1, en: "1. Front Scene", ar: "1. منظر أمامي", fallback: "FRONT VIEW · KGL 412B & KGL 809D" },
  { id: "scene_back", num: 2, en: "2. Back Scene", ar: "2. منظر خلفي", fallback: "REAR VIEW · STOPPING DISTANCE" },
  { id: "driver_plate", num: 3, en: "3. Your Plate", ar: "3. لوحتك", fallback: "PLATE 1 · KGL 412B" },
  { id: "other_plate", num: 4, en: "4. Other Plate", ar: "4. اللوحة الأخرى", fallback: "PLATE 2 · KGL 809D" },
  { id: "driver_damage", num: 5, en: "5. Your Damage", ar: "5. أضرار مركبتك", fallback: "VEHICLE 1 · FRONT BUMPER" },
  { id: "other_damage", num: 6, en: "6. Other Damage", ar: "6. أضرار الأخرى", fallback: "VEHICLE 2 · REAR QUARTER" },
  { id: "road_signs", num: 7, en: "7. Road & Signs", ar: "7. العلامات والإشارات", fallback: "MARKINGS · 50 KM/H SIGN" }
];

const summaryTranslations = {
  en: {
    brandSub: "Road Accident Assistance",
    headerEmergency: "999 Emergency",
    step1: "Safety Check",
    step2: "Location",
    step3: "Report",
    step4: "Information",
    step5: "Evidence",
    step6: "Summary",
    summaryTitle: "Accident Summary",
    summaryCopy: "Here is the information we\u2019ve collected. Please review and confirm before submitting.",
    caseIdLabel: "Case ID",
    statusDraft: "Draft / Awaiting submission",
    copyCaseId: "Copy",
    copiedFeedback: "Case ID copied to clipboard.",
    demoDisclosureTitle: "SIMULATED DEMO \u2013 NOT A POLICE OR INSURANCE FILING",
    demoDisclosureCopy: "Confirming in Demo Mode simulates submission, generates a demo Case ID, and shows Driver B\u2019s QR invite.",
    realDisclosureTitle: "REAL REPORTING WORKFLOW",
    realDisclosureCopy: "Your statement, location, and uploaded evidence are packaged for review.",
    neutralAiNote: "INSAF does not automatically assign fault. AI organizes evidence and flags inconsistencies for authorized human review.",
    driverInfoTitle: "Driver Information",
    lblName: "Full Name",
    lblPhone: "Phone",
    lblLicence: "Licence No.",
    vehicleInfoTitle: "Vehicle Information",
    lblReg: "Registration",
    lblInsurer: "Insurance",
    lblPolicy: "Policy No.",
    locationTitle: "Accident Location",
    evidenceTitle: "Evidence Collected",
    demoBadge: "DEMO \u2013 NOT REAL EVIDENCE",
    realBadge: "REAL EVIDENCE",
    deferredBadge: "DEFERRED (SUBMIT LATER)",
    videoLabel: "Optional Video:",
    noVideoAttached: "None attached",
    statementTitle: "Driver\u2019s Statement",
    editableHint: "Editable before submission",
    notProvided: "Not provided",
    btnBack: "Back",
    btnConfirmSubmit: "Confirm & Submit",
    footerNote: "Your safety comes first. INSAF is here to help."
  },
  ar: {
    brandSub: "مساعدة حوادث الطرق",
    headerEmergency: "طوارئ 999",
    step1: "فحص السلامة",
    step2: "الموقع",
    step3: "البلاغ",
    step4: "البيانات",
    step5: "الأدلة",
    step6: "الملخص",
    summaryTitle: "ملخص الحادث",
    summaryCopy: "هذه هي البيانات التي تم جمعها. يرجى المراجعة والتأكيد قبل الإرسال.",
    caseIdLabel: "رقم الملف",
    statusDraft: "مسودة / بانتظار الإرسال",
    copyCaseId: "نسخ",
    copiedFeedback: "تم نسخ رقم الملف.",
    demoDisclosureTitle: "محاكاة تجريبية – ليس بلاغاً رسمياً للشرطة أو التأمين",
    demoDisclosureCopy: "في وضع العرض التجريبي يتم محاكاة الإرسال وتوليد رقم ملف تجريبي ودعوة السائق الآخر.",
    realDisclosureTitle: "مسار البلاغ الفعلي",
    realDisclosureCopy: "يتم تجهيز إفادتك وموقعك والأدلة المرفوعة للمراجعة.",
    neutralAiNote: "لا يحدد إنصاف المتسبب تلقائياً؛ بل ينظم الذكاء الاصطناعي الأدلة ويرصد التناقضات للمراجعة البشرية.",
    driverInfoTitle: "بيانات السائق",
    lblName: "الاسم الكامل",
    lblPhone: "الهاتف",
    lblLicence: "رقم الرخصة",
    vehicleInfoTitle: "بيانات المركبة",
    lblReg: "رقم اللوحة",
    lblInsurer: "شركة التأمين",
    lblPolicy: "رقم الوثيقة",
    locationTitle: "موقع الحادث",
    evidenceTitle: "الأدلة المجمعة",
    demoBadge: "عرض تجريبي – ليس دليلاً حقيقياً",
    realBadge: "أدلة فعلية",
    deferredBadge: "مؤجل (إرسال لاحقاً)",
    videoLabel: "فيديو اختياري:",
    noVideoAttached: "غير مرفق",
    statementTitle: "إفادة السائق",
    editableHint: "قابلة للتعديل قبل الإرسال",
    notProvided: "غير مذكور",
    btnBack: "رجوع",
    btnConfirmSubmit: "تأكيد وإرسال",
    footerNote: "سلامتك أولاً. إنصاف هنا لمساعدتك."
  }
};

let currentLang = "en";

function safeJsonParse(key, fallback) {
  for (const store of [sessionStorage, localStorage]) {
    try {
      const raw = store?.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch {
      // Ignore storage read errors
    }
  }
  return fallback;
}

function buildDemoSvgDataUrl(slot) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
    <rect width="600" height="360" fill="#0b2545"/>
    <rect x="20" y="20" width="560" height="320" rx="16" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="10 8"/>
    <text x="300" y="135" text-anchor="middle" fill="#93c5fd" font-family="Inter,Arial,sans-serif" font-size="22" font-weight="700">INSAF DEMO · ${slot.fallback}</text>
    <text x="300" y="235" text-anchor="middle" fill="#fde68a" font-family="Inter,Arial,sans-serif" font-size="20" font-weight="800">DEMO – NOT REAL EVIDENCE</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function ensureCaseId() {
  let id = sessionStorage.getItem("insafDraftCaseId") || localStorage.getItem("insafDraftCaseId");
  if (!id) {
    const rand = Math.floor(10000 + Math.random() * 90000);
    id = `INSAF-2026-${rand}`;
    try { sessionStorage.setItem("insafDraftCaseId", id); } catch {}
    try { localStorage.setItem("insafDraftCaseId", id); } catch {}
  }
  return id;
}

function buildOsmEmbedUrl(lat, lon) {
  const delta = 0.008;
  const bbox = `${lon - delta},${lat - delta},${lon + delta},${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat},${lon}`;
}

const infoData = safeJsonParse("insafDriverInfo", {
  driverName: "",
  driverPhone: "",
  licenceNumber: "",
  vehicleReg: "",
  insuranceProvider: "",
  policyNumber: ""
});

const locationData = safeJsonParse("insafDriverLocation", {
  mode: "manual",
  address: "Kigali, Rwanda"
});

const reportData = safeJsonParse("insafDriverReport", {
  driverStatement: "",
  interview: {}
});

const evidenceData = safeJsonParse("insafDriverEvidence", {
  mode: "demo",
  isDemoEvidence: true,
  deferred: false,
  completedCount: 7,
  photos: {},
  video: null
});

const isDemo = evidenceData.mode !== "real" && evidenceData.isDemoEvidence !== false;
const caseId = ensureCaseId();

function renderDriverAndVehicleInfo() {
  const dict = summaryTranslations[currentLang] || summaryTranslations.en;
  document.getElementById("summary-driver-name").textContent = (infoData.driverName || "").trim() || dict.notProvided;
  document.getElementById("summary-driver-phone").textContent = (infoData.driverPhone || "").trim() || dict.notProvided;
  document.getElementById("summary-driver-licence").textContent = (infoData.licenceNumber || "").trim() || dict.notProvided;
  document.getElementById("summary-vehicle-reg").textContent = (infoData.vehicleReg || "").trim() || dict.notProvided;
  document.getElementById("summary-vehicle-insurer").textContent = (infoData.insuranceProvider || "").trim() || dict.notProvided;
  document.getElementById("summary-vehicle-policy").textContent = (infoData.policyNumber || "").trim() || dict.notProvided;
}

document.getElementById("case-id-value").textContent = caseId;
renderDriverAndVehicleInfo();

const locText =
  locationData.mode === "gps"
    ? `${Number(locationData.lat).toFixed(5)}, ${Number(locationData.lng).toFixed(5)}`
    : locationData.address || "Kigali, Rwanda";
document.getElementById("summary-location-text").textContent = locText;

const mapLat = locationData.mode === "gps" ? locationData.lat : -1.9441;
const mapLng = locationData.mode === "gps" ? locationData.lng : 30.0619;
document.getElementById("summary-map-iframe").src = buildOsmEmbedUrl(mapLat, mapLng);

const statementEditor = document.getElementById("summary-statement-input");
statementEditor.value = reportData.driverStatement || "";

// Lightbox
const lightboxEl = document.getElementById("summary-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxBadge = document.getElementById("lightbox-badge");
const lightboxMeta = document.getElementById("lightbox-meta");
const lightboxCloseBtn = document.getElementById("lightbox-close-btn");

function openLightbox(title, src, fallbackSrc, isDemoPhoto, meta) {
  const dict = summaryTranslations[currentLang];
  lightboxTitle.textContent = title;
  lightboxBadge.textContent = isDemoPhoto ? dict.demoBadge : dict.realBadge;
  lightboxBadge.classList.toggle("is-real", !isDemoPhoto);
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxImg.onerror = () => {
    if (fallbackSrc && lightboxImg.src !== fallbackSrc) {
      lightboxImg.src = fallbackSrc;
    }
  };
  lightboxMeta.textContent = meta;
  lightboxEl.hidden = false;
  lightboxCloseBtn.focus();
}

function closeLightbox() {
  lightboxEl.hidden = true;
  lightboxImg.src = "";
}

lightboxCloseBtn.addEventListener("click", closeLightbox);
lightboxEl.addEventListener("click", (e) => {
  if (e.target === lightboxEl) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightboxEl.hidden) closeLightbox();
});

function renderSummaryEvidence() {
  const dict = summaryTranslations[currentLang];
  const grid = document.getElementById("summary-photo-grid");
  const countTag = document.getElementById("summary-evidence-count");
  const badge = document.getElementById("summary-evidence-badge");
  grid.innerHTML = "";

  const photoMetaMap = evidenceData.photos || {};
  const loadedCount = evidenceData.deferred
    ? 0
    : isDemo
      ? SUMMARY_SLOTS.length
      : Object.keys(photoMetaMap).length;

  countTag.textContent = evidenceData.deferred ? "0/7" : `${loadedCount}/7`;

  if (evidenceData.deferred) {
    badge.textContent = dict.deferredBadge;
    badge.className = "source-badge is-deferred";
  } else if (isDemo) {
    badge.textContent = dict.demoBadge;
    badge.className = "source-badge is-demo";
  } else {
    badge.textContent = dict.realBadge;
    badge.className = "source-badge is-real";
  }

  SUMMARY_SLOTS.forEach((slot) => {
    const title = currentLang === "ar" ? slot.ar : slot.en;
    const hasReal = !isDemo && Boolean(photoMetaMap[slot.id]);
    const showThumb = isDemo || hasReal;
    const demoAsset = `images/demo-evidence/demo-0${slot.num}-${slot.id.replace("_", "-")}.webp`;
    const fallbackSrc = buildDemoSvgDataUrl(slot);

    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `photo-tile ${showThumb ? "is-ready" : "is-missing"}`;
    tile.innerHTML = `
      <span class="tile-check" aria-hidden="true">${showThumb ? "✓" : "!"}</span>
      ${
        showThumb
          ? `<img src="${isDemo ? demoAsset : fallbackSrc}" alt="${title}" />`
          : `<span class="tile-empty">${dict.notProvided}</span>`
      }
      <span class="tile-label">${title}</span>
      ${isDemo ? `<span class="tile-tag">DEMO</span>` : ""}
    `;

    const img = tile.querySelector("img");
    if (img) {
      img.addEventListener("error", () => {
        if (img.src !== fallbackSrc) img.src = fallbackSrc;
      });
    }

    tile.addEventListener("click", () => {
      openLightbox(
        title,
        isDemo ? demoAsset : fallbackSrc,
        fallbackSrc,
        isDemo,
        isDemo ? `${dict.demoBadge} · ${slot.fallback}` : (photoMetaMap[slot.id]?.name || title)
      );
    });

    grid.appendChild(tile);
  });

  const videoVal = document.getElementById("summary-video-value");
  if (evidenceData.video && evidenceData.video.name) {
    videoVal.textContent = `${evidenceData.video.name} (${evidenceData.video.source || "attached"})`;
  } else {
    videoVal.textContent = dict.noVideoAttached;
  }
}

function applyDisclosureMode() {
  const dict = summaryTranslations[currentLang];
  const box = document.getElementById("mode-disclosure");
  const titleEl = document.getElementById("mode-disclosure-title");
  const copyEl = document.getElementById("mode-disclosure-copy");

  box.classList.toggle("is-demo", isDemo);
  box.classList.toggle("is-real", !isDemo);
  titleEl.textContent = isDemo ? dict.demoDisclosureTitle : dict.realDisclosureTitle;
  copyEl.textContent = isDemo ? dict.demoDisclosureCopy : dict.realDisclosureCopy;
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (summaryTranslations[lang][key]) {
      el.innerHTML = summaryTranslations[lang][key];
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");

  renderDriverAndVehicleInfo();
  applyDisclosureMode();
  renderSummaryEvidence();
}

document.getElementById("btn-en").addEventListener("click", () => setLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setLanguage("ar"));

document.getElementById("copy-case-btn").addEventListener("click", async () => {
  const feedback = document.getElementById("copy-feedback");
  try {
    await navigator.clipboard.writeText(caseId);
  } catch {
    // Fallback when clipboard API is blocked
  }
  feedback.hidden = false;
  feedback.textContent = `${summaryTranslations[currentLang].copiedFeedback} (${caseId})`;
});

document.getElementById("summary-back-btn").addEventListener("click", () => {
  sessionStorage.setItem(
    "insafDriverReport",
    JSON.stringify({ ...reportData, driverStatement: statementEditor.value.trim() })
  );
  window.location.href = "driver-evidence.html";
});

document.getElementById("confirm-submit-btn").addEventListener("click", () => {
  const updatedStatement = statementEditor.value.trim();
  sessionStorage.setItem(
    "insafDriverReport",
    JSON.stringify({ ...reportData, driverStatement: updatedStatement })
  );

  const submittedAt = new Date().toISOString();
  const origin = window.location.origin && window.location.origin !== "null"
    ? window.location.origin
    : "https://insaf.example";
  const inviteUrl = `${origin}/driver-b-invite.html?case=${encodeURIComponent(caseId)}`;

  const submissionRecord = {
    caseId,
    submittedAt,
    status: "Submitted – Awaiting Driver B & Review",
    isSimulatedDemo: isDemo,
    mode: isDemo ? "demo" : "real",
    driverInfo: {
      driverName: (infoData.driverName || "").trim(),
      phone: (infoData.driverPhone || "").trim(),
      licenseNumber: (infoData.licenceNumber || "").trim()
    },
    vehicleInfo: {
      plate: (infoData.vehicleReg || "").trim(),
      insuranceProvider: (infoData.insuranceProvider || "").trim(),
      policyNumber: (infoData.policyNumber || "").trim()
    },
    location: locationData,
    driverStatement: updatedStatement,
    statement: updatedStatement,
    evidenceSummary: {
      count: evidenceData.deferred ? 0 : (isDemo ? 7 : Object.keys(evidenceData.photos || {}).length),
      deferred: Boolean(evidenceData.deferred),
      hasVideo: Boolean(evidenceData.video)
    },
    driverBInviteUrl: inviteUrl,
    aiPolicy: "neutral_organization_only"
  };

  const serialized = JSON.stringify(submissionRecord);
  try { sessionStorage.setItem("insafSubmittedCase", serialized); } catch {}
  try { localStorage.setItem("insafSubmittedCase", serialized); } catch {}
  window.location.href = "driver-submitted.html";
});

applyDisclosureMode();
renderSummaryEvidence();