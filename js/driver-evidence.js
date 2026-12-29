const EVIDENCE_SLOTS = [
  {
    id: "scene_front",
    num: 1,
    en: "Accident scene – front view",
    ar: "موقع الحادث – منظر أمامي",
    hintEn: "Include both vehicles & lane context from a safe spot",
    hintAr: "أظهر المركبتين والمسار من مكان آمن",
    demoAsset: "images/demo-evidence/demo-01-scene-front.webp",
    scenarioTag: "Scenario INSAF-DEMO-01 · Front Angle",
    plateText: "KGL 412B / KGL 809D"
  },
  {
    id: "scene_back",
    num: 2,
    en: "Accident scene – back view",
    ar: "موقع الحادث – منظر خلفي",
    hintEn: "Rear perspective showing stopping distance",
    hintAr: "منظر خلفي يوضح مسافة التوقف",
    demoAsset: "images/demo-evidence/demo-02-scene-back.webp",
    scenarioTag: "Scenario INSAF-DEMO-01 · Rear Angle",
    plateText: "KGL 412B / KGL 809D"
  },
  {
    id: "driver_plate",
    num: 3,
    en: "Driver's vehicle registration plate",
    ar: "لوحة تسجيل مركبة السائق",
    hintEn: "Clear, straight-on plate characters",
    hintAr: "أرقام وحروف اللوحة واضحة ومباشرة",
    demoAsset: "images/demo-evidence/demo-03-driver-plate.webp",
    scenarioTag: "Scenario INSAF-DEMO-01 · Vehicle 1 Plate",
    plateText: "KGL 412B"
  },
  {
    id: "other_plate",
    num: 4,
    en: "Other vehicle registration plate",
    ar: "لوحة تسجيل المركبة الأخرى",
    hintEn: "Clear, straight-on plate characters",
    hintAr: "أرقام وحروف اللوحة واضحة ومباشرة",
    demoAsset: "images/demo-evidence/demo-04-other-plate.webp",
    scenarioTag: "Scenario INSAF-DEMO-01 · Vehicle 2 Plate",
    plateText: "KGL 809D"
  },
  {
    id: "driver_damage",
    num: 5,
    en: "Driver's vehicle damage",
    ar: "أضرار مركبة السائق",
    hintEn: "Close-up of dents, lights, or panels",
    hintAr: "لقطة قريبة للخدوش أو الأضرار",
    demoAsset: "images/demo-evidence/demo-05-driver-damage.webp",
    scenarioTag: "Scenario INSAF-DEMO-01 · Front Bumper Scuff",
    plateText: "KGL 412B"
  },
  {
    id: "other_damage",
    num: 6,
    en: "Other vehicle damage",
    ar: "أضرار المركبة الأخرى",
    hintEn: "Close-up of impact point on other car",
    hintAr: "لقطة قريبة لنقطة الاصطدام في المركبة الأخرى",
    demoAsset: "images/demo-evidence/demo-06-other-damage.webp",
    scenarioTag: "Scenario INSAF-DEMO-01 · Rear Quarter Dent",
    plateText: "KGL 809D"
  },
  {
    id: "road_signs",
    num: 7,
    en: "Road markings and traffic signs",
    ar: "العلامات الأرضية والإشارات المرورية",
    hintEn: "Lines, crosswalks, signals, or speed signs",
    hintAr: "الخطوط الأرضية أو الممرات أو الإشارات",
    demoAsset: "images/demo-evidence/demo-07-road-signs.webp",
    scenarioTag: "Scenario INSAF-DEMO-01 · Lane Lines & 50 km/h Sign",
    plateText: "KG 11 Ave Intersection"
  }
];

const evidenceTranslations = {
  en: {
    brandSub: "Road Accident Assistance",
    headerEmergency: "999 Emergency",
    step1: "Safety Check",
    step2: "Location",
    step3: "Report",
    step4: "Information",
    step5: "Evidence",
    step6: "Summary",
    evidenceTitle: "Evidence Collection",
    evidenceCopy: "Please provide the 7 required photographs to help with the investigation.",
    demoModeBtn: "Demo Mode",
    realModeBtn: "Real Reporting Mode",
    demoWatermark: "DEMO – NOT REAL EVIDENCE",
    demoBannerDesc: "7 sample images from one fictional collision are preloaded for judging.",
    req1: "Accident scene – front view",
    req2: "Accident scene – back view",
    req3: "Driver\u2019s vehicle registration plate",
    req4: "Other vehicle registration plate",
    req5: "Driver\u2019s vehicle damage",
    req6: "Other vehicle damage",
    req7: "Road markings and traffic signs",
    safetyRulesTitle: "Safety & Privacy Rules",
    ruleTraffic: "Never stand in active traffic to take photos.",
    ruleInjured: "Do not photograph injured people.",
    rulePrivacy: "Plates & personal data are protected for review.",
    submitLaterLabel: "Unsafe right now \u2014 submit photos/video later",
    videoTitle: "Record a Video (Optional)",
    videoCopy: "You can record a short scene video from a safe curb position. Optional \u2014 not required to continue.",
    videoReady: "No video attached (Optional)",
    startRecording: "Start Recording",
    stopRecording: "Stop Recording",
    uploadVideo: "Upload Video",
    takePhoto: "Take Photo",
    replacePhoto: "Replace / Retake",
    demoLoaded: "Demo Evidence Loaded",
    realLoaded: "Evidence Verified",
    counterFormat: "{count}/7 Required Photos",
    deferredCounter: "Deferred (Submit Later)",
    checkPass: "Readable & matches category",
    checkWarn: "Low resolution or filename mismatch \u2014 verify",
    checkBlurry: "Image looks too dark or blurry \u2014 retake if safe",
    missingWarning: "Complete all 7 required photos or check \u201csubmit photos/video later\u201d to continue.",
    realModeNotice: "Switched to Real Reporting Mode. Demo images are excluded from real report data.",
    videoAttached: "Video attached ({name})",
    videoUnsupported: "Live camera video recording is unavailable here. Use Upload Video instead.",
    inspectHint: "Click photo to inspect",
    btnBack: "Back",
    btnContinue: "Continue",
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
    evidenceTitle: "جمع الأدلة",
    evidenceCopy: "يرجى توفير الصور السبع المطلوبة للمساعدة في التحقيق.",
    demoModeBtn: "وضع العرض التجريبي",
    realModeBtn: "وضع البلاغ الفعلي",
    demoWatermark: "عرض تجريبي – ليس دليلاً حقيقياً",
    demoBannerDesc: "تم تحميل 7 صور تجريبية لحادث افتراضي واحد لأغراض التقييم.",
    req1: "موقع الحادث \u2013 منظر أمامي",
    req2: "موقع الحادث \u2013 منظر خلفي",
    req3: "لوحة تسجيل مركبة السائق",
    req4: "لوحة تسجيل المركبة الأخرى",
    req5: "أضرار مركبة السائق",
    req6: "أضرار المركبة الأخرى",
    req7: "العلامات الأرضية والإشارات المرورية",
    safetyRulesTitle: "قواعد السلامة والخصوصية",
    ruleTraffic: "لا تقف أبداً وسط حركة المرور لالتقاط الصور.",
    ruleInjured: "لا تقم بتصوير المصابين.",
    rulePrivacy: "اللوحات والبيانات الشخصية محمية للمراجعة.",
    submitLaterLabel: "غير آمن الآن \u2014 إرسال الصور/الفيديو لاحقاً",
    videoTitle: "تسجيل فيديو (اختياري)",
    videoCopy: "يمكنك تسجيل فيديو قصير للموقع من رصيف آمن. اختياري ولا يمنع المتابعة.",
    videoReady: "لا يوجد فيديو مرفق (اختياري)",
    startRecording: "بدء التسجيل",
    stopRecording: "إيقاف التسجيل",
    uploadVideo: "رفع فيديو",
    takePhoto: "التقاط صورة",
    replacePhoto: "استبدال / إعادة",
    demoLoaded: "تم تحميل دليل تجريبي",
    realLoaded: "تم التحقق من الدليل",
    counterFormat: "{count}/7 صور مطلوبة",
    deferredCounter: "مؤجل (إرسال لاحقاً)",
    checkPass: "واضحة ومطابقة للفئة",
    checkWarn: "دقة منخفضة أو اسم ملف غير مطابق \u2014 تحقق",
    checkBlurry: "الصورة داكنة أو غير واضحة \u2014 أعد الالتقاط إن أمكن",
    missingWarning: "أكمل الصور السبع المطلوبة أو فعّل خيار «الإرسال لاحقاً» للمتابعة.",
    realModeNotice: "تم التبديل إلى وضع البلاغ الفعلي. تم استبعاد صور العرض التجريبي.",
    videoAttached: "تم إرفاق الفيديو ({name})",
    videoUnsupported: "التسجيل المباشر غير متاح هنا. استخدم رفع الفيديو.",
    inspectHint: "انقر لتكبير الصورة",
    btnBack: "رجوع",
    btnContinue: "متابعة",
    footerNote: "سلامتك أولاً. إنصاف هنا لمساعدتك."
  }
};

let currentLang = "en";
let evidenceMode = "demo"; // "demo" | "real" — strictly isolated states
const demoEvidenceState = {};
const realEvidenceState = {};
let videoMeta = null;
let mediaRecorder = null;
let recordedChunks = [];

const gridEl = document.getElementById("photo-cards-grid");
const counterEl = document.getElementById("evidence-counter");
const meterFillEl = document.getElementById("evidence-meter-fill");
const deferToggle = document.getElementById("submit-later-toggle");
const statusBanner = document.getElementById("evidence-status");
const demoBanner = document.getElementById("demo-disclaimer-banner");
const modeDemoBtn = document.getElementById("mode-demo-btn");
const modeRealBtn = document.getElementById("mode-real-btn");
const videoPreview = document.getElementById("video-preview");
const videoPlaceholder = document.getElementById("video-placeholder");
const videoStatus = document.getElementById("video-status");
const recordBtn = document.getElementById("record-video-btn");
const recordLabel = document.getElementById("record-video-label");

const lightboxEl = document.getElementById("evidence-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxBadge = document.getElementById("lightbox-badge");
const lightboxMeta = document.getElementById("lightbox-meta");
const lightboxCloseBtn = document.getElementById("lightbox-close-btn");

function getActiveState() {
  return evidenceMode === "demo" ? demoEvidenceState : realEvidenceState;
}

// Local SVG fallback data URLs for the same fictional collision if .webp files are not yet placed
function buildScenarioFallbackDataUrl(slot) {
  const palette = {
    scene_front: { bg: "#102a54", accent: "#38bdf8", sub: "FRONT VIEW · BLUE SEDAN & SILVER SUV" },
    scene_back: { bg: "#0f274c", accent: "#60a5fa", sub: "REAR VIEW · STOPPING DISTANCE" },
    driver_plate: { bg: "#0b1d3a", accent: "#f8fafc", sub: "PLATE 1 · KGL 412B" },
    other_plate: { bg: "#0b1d3a", accent: "#fde68a", sub: "PLATE 2 · KGL 809D" },
    driver_damage: { bg: "#1e1b4b", accent: "#f97316", sub: "VEHICLE 1 · FRONT BUMPER SCUFF" },
    other_damage: { bg: "#172554", accent: "#f43f5e", sub: "VEHICLE 2 · REAR QUARTER DENT" },
    road_signs: { bg: "#0c2d48", accent: "#34d399", sub: "MARKINGS · CROSSWALK & 50 KM/H SIGN" }
  };
  const cfg = palette[slot.id] || { bg: "#0b2545", accent: "#38bdf8", sub: slot.scenarioTag };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480" viewBox="0 0 800 480">
    <rect width="800" height="480" fill="${cfg.bg}"/>
    <rect x="28" y="28" width="744" height="424" rx="20" fill="none" stroke="${cfg.accent}" stroke-width="3" stroke-dasharray="10 8"/>
    <text x="400" y="130" text-anchor="middle" fill="#93c5fd" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="700">INSAF DEMO · ${slot.scenarioTag}</text>
    <rect x="140" y="185" width="520" height="108" rx="16" fill="#041026" stroke="${cfg.accent}" stroke-width="3"/>
    <text x="400" y="250" text-anchor="middle" fill="#ffffff" font-family="Inter,Arial,sans-serif" font-size="30" font-weight="800">${cfg.sub}</text>
    <text x="400" y="385" text-anchor="middle" fill="#cbd5e1" font-family="Inter,Arial,sans-serif" font-size="22">DEMO – NOT REAL EVIDENCE</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function initDemoEvidence() {
  EVIDENCE_SLOTS.forEach((slot) => {
    demoEvidenceState[slot.id] = {
      isDemo: true,
      name: `${slot.id}-demo.webp`,
      previewUrl: slot.demoAsset,
      fallbackUrl: buildScenarioFallbackDataUrl(slot),
      scenarioTag: slot.scenarioTag,
      status: "pass"
    };
  });
}

function analyzeImageFile(slotId, file, dataUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = 64;
      canvas.height = 64;
      ctx.drawImage(img, 0, 0, 64, 64);
      const pixels = ctx.getImageData(0, 0, 64, 64).data;

      let lumaSum = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        lumaSum += 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
      }
      const avgLuma = lumaSum / (64 * 64);
      const isReadable = img.naturalWidth >= 240 && img.naturalHeight >= 180 && avgLuma >= 22;

      const name = (file.name || "").toLowerCase();
      const categoryMatch =
        slotId.includes("plate")
          ? !name.includes("selfie") && !name.includes("food")
          : true;

      let status = "pass";
      if (avgLuma < 22 || img.naturalWidth < 160) {
        status = "blur";
      } else if (!isReadable || !categoryMatch) {
        status = "warn";
      }

      resolve({
        isDemo: false,
        name: file.name,
        size: file.size,
        width: img.naturalWidth,
        height: img.naturalHeight,
        previewUrl: dataUrl,
        status
      });
    };
    img.onerror = () => {
      resolve({
        isDemo: false,
        name: file.name,
        size: file.size,
        previewUrl: dataUrl,
        status: "blur"
      });
    };
    img.src = dataUrl;
  });
}

function openLightbox(slot, entry) {
  const dict = evidenceTranslations[currentLang];
  const title = currentLang === "ar" ? slot.ar : slot.en;
  lightboxTitle.textContent = `${slot.num}. ${title}`;
  lightboxBadge.textContent = entry.isDemo ? dict.demoWatermark : dict.realLoaded;
  lightboxBadge.classList.toggle("is-real", !entry.isDemo);
  lightboxImg.src = entry.previewUrl;
  lightboxImg.alt = title;
  lightboxImg.onerror = () => {
    if (entry.fallbackUrl && lightboxImg.src !== entry.fallbackUrl) {
      lightboxImg.src = entry.fallbackUrl;
    }
  };
  lightboxMeta.textContent = entry.isDemo
    ? `${slot.scenarioTag} · ${dict.demoWatermark}`
    : `${entry.name} (${entry.width || "?"}×${entry.height || "?"})`;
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

function renderPhotoCards() {
  const dict = evidenceTranslations[currentLang];
  const activeState = getActiveState();
  gridEl.innerHTML = "";

  EVIDENCE_SLOTS.forEach((slot) => {
    const entry = activeState[slot.id];
    const title = currentLang === "ar" ? slot.ar : slot.en;
    const hint = currentLang === "ar" ? slot.hintAr : slot.hintEn;

    const card = document.createElement("article");
    card.className = `photo-card ${entry ? "is-done" : ""} ${entry && entry.isDemo ? "is-demo" : ""}`;

    const badgeText = !entry
      ? ""
      : entry.status === "pass"
        ? dict.checkPass
        : entry.status === "blur"
          ? dict.checkBlurry
          : dict.checkWarn;

    const badgeClass = !entry ? "" : `is-${entry.status}`;
    const loadedPill = entry
      ? `<span class="loaded-pill ${entry.isDemo ? "is-demo" : "is-real"}">✓ ${entry.isDemo ? dict.demoLoaded : dict.realLoaded}</span>`
      : "";

    const demoTag =
      entry && entry.isDemo
        ? `<span class="demo-corner-tag">${dict.demoWatermark}</span>`
        : "";

    card.innerHTML = `
      <div class="photo-card-top">
        <span class="slot-num">${slot.num}</span>
        <span class="slot-title">${title}</span>
      </div>

      ${loadedPill}

      <div class="photo-thumb-wrap ${entry ? "is-clickable" : ""}" title="${entry ? dict.inspectHint : ""}">
        ${demoTag}
        ${
          entry
            ? `<img src="${entry.previewUrl}" alt="${title}" class="photo-thumb" />`
            : `<div class="empty-slot-placeholder">${hint}</div>`
        }
      </div>

      <p class="slot-hint">${hint}</p>

      ${entry ? `<div class="ai-check ${badgeClass}">${badgeText}</div>` : ""}

      <label class="take-photo-btn" for="file-${slot.id}">
        <span aria-hidden="true">📷</span>
        <span>${entry ? dict.replacePhoto : dict.takePhoto}</span>
      </label>
      <input
        type="file"
        id="file-${slot.id}"
        accept="image/*"
        capture="environment"
        hidden
      />
    `;

    if (entry) {
      const thumbImg = card.querySelector(".photo-thumb");
      thumbImg.addEventListener("error", () => {
        if (entry.fallbackUrl && thumbImg.src !== entry.fallbackUrl) {
          thumbImg.src = entry.fallbackUrl;
        }
      });

      const thumbWrap = card.querySelector(".photo-thumb-wrap");
      thumbWrap.addEventListener("click", () => openLightbox(slot, entry));
    }

    const input = card.querySelector(`#file-${slot.id}`);
    input.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = async () => {
        const analyzed = await analyzeImageFile(slot.id, file, String(reader.result));
        if (evidenceMode === "demo") {
          // Replacing a card in Demo Mode is stored separately from realEvidenceState
          demoEvidenceState[slot.id] = { ...analyzed, isDemo: true };
        } else {
          realEvidenceState[slot.id] = analyzed;
        }
        persistEvidence();
        renderPhotoCards();
        updateProgress();
      };
      reader.readAsDataURL(file);
    });

    gridEl.appendChild(card);
  });
}

function updateProgress() {
  const dict = evidenceTranslations[currentLang];
  const activeState = getActiveState();
  const completedCount = EVIDENCE_SLOTS.filter((s) => Boolean(activeState[s.id])).length;
  const pct = Math.round((completedCount / EVIDENCE_SLOTS.length) * 100);

  meterFillEl.style.width = `${pct}%`;
  counterEl.textContent = deferToggle.checked
    ? dict.deferredCounter
    : dict.counterFormat.replace("{count}", String(completedCount));
}

function persistEvidence() {
  const activeState = getActiveState();
  const photosMeta = {};
  Object.keys(activeState).forEach((k) => {
    const item = activeState[k];
    if (evidenceMode === "real" && item.isDemo) return;
    const { previewUrl, fallbackUrl, ...rest } = item;
    photosMeta[k] = rest;
  });

  sessionStorage.setItem(
    "insafDriverEvidence",
    JSON.stringify({
      mode: evidenceMode,
      isDemoEvidence: evidenceMode === "demo",
      deferred: deferToggle.checked,
      completedCount: EVIDENCE_SLOTS.filter((s) => Boolean(activeState[s.id])).length,
      photos: photosMeta,
      video: videoMeta
    })
  );
}

function setEvidenceMode(nextMode) {
  evidenceMode = nextMode;
  const isDemo = nextMode === "demo";

  modeDemoBtn.classList.toggle("is-active", isDemo);
  modeDemoBtn.setAttribute("aria-pressed", String(isDemo));
  modeRealBtn.classList.toggle("is-active", !isDemo);
  modeRealBtn.setAttribute("aria-pressed", String(!isDemo));
  demoBanner.hidden = !isDemo;

  if (isDemo && Object.keys(demoEvidenceState).length === 0) {
    initDemoEvidence();
  }

  statusBanner.hidden = isDemo;
  if (!isDemo) {
    statusBanner.textContent = evidenceTranslations[currentLang].realModeNotice;
  }

  persistEvidence();
  renderPhotoCards();
  updateProgress();
}

modeDemoBtn.addEventListener("click", () => setEvidenceMode("demo"));
modeRealBtn.addEventListener("click", () => setEvidenceMode("real"));

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (evidenceTranslations[lang][key]) {
      el.innerHTML = evidenceTranslations[lang][key];
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");

  recordLabel.textContent = mediaRecorder
    ? evidenceTranslations[lang].stopRecording
    : evidenceTranslations[lang].startRecording;

  renderPhotoCards();
  updateProgress();
}

document.getElementById("btn-en").addEventListener("click", () => setLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setLanguage("ar"));

deferToggle.addEventListener("change", () => {
  statusBanner.hidden = true;
  persistEvidence();
  updateProgress();
});

// Optional Video Upload
document.getElementById("video-upload-input").addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  videoPreview.src = url;
  videoPreview.hidden = false;
  videoPlaceholder.hidden = true;
  videoMeta = { name: file.name, size: file.size, source: "upload", isDemo: evidenceMode === "demo" };
  videoStatus.textContent = evidenceTranslations[currentLang].videoAttached.replace("{name}", file.name);
  persistEvidence();
});

// Optional Live Video Recording
recordBtn.addEventListener("click", async () => {
  const dict = evidenceTranslations[currentLang];

  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
    videoStatus.textContent = dict.videoUnsupported;
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: true
    });

    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = (ev) => {
      if (ev.data.size > 0) recordedChunks.push(ev.data);
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      videoPreview.src = url;
      videoPreview.hidden = false;
      videoPlaceholder.hidden = true;
      videoMeta = {
        name: "scene-clip.webm",
        size: blob.size,
        source: "recorded",
        isDemo: evidenceMode === "demo"
      };
      videoStatus.textContent = dict.videoAttached.replace("{name}", "scene-clip.webm");
      stream.getTracks().forEach((t) => t.stop());
      mediaRecorder = null;
      recordLabel.textContent = evidenceTranslations[currentLang].startRecording;
      recordBtn.classList.remove("is-recording");
      persistEvidence();
    };

    mediaRecorder.start();
    recordLabel.textContent = dict.stopRecording;
    recordBtn.classList.add("is-recording");
  } catch {
    videoStatus.textContent = dict.videoUnsupported;
  }
});

document.getElementById("evidence-back-btn").addEventListener("click", () => {
  window.location.href = "driver-info.html";
});

document.getElementById("evidence-continue-btn").addEventListener("click", () => {
  const dict = evidenceTranslations[currentLang];
  const activeState = getActiveState();
  const completedCount = EVIDENCE_SLOTS.filter((s) => Boolean(activeState[s.id])).length;

  if (completedCount < EVIDENCE_SLOTS.length && !deferToggle.checked) {
    statusBanner.hidden = false;
    statusBanner.textContent = dict.missingWarning;
    return;
  }

  statusBanner.hidden = true;
  persistEvidence();
  window.location.href = "driver-summary.html";
});

// Boot: preload Demo Mode assets while keeping Real Reporting Mode empty until used
initDemoEvidence();

const savedEv = sessionStorage.getItem("insafDriverEvidence");
if (savedEv) {
  try {
    const parsed = JSON.parse(savedEv);
    deferToggle.checked = Boolean(parsed.deferred);
    if (parsed.video && !(parsed.mode === "demo" && parsed.video.isDemo)) {
      videoMeta = parsed.video;
      videoStatus.textContent = evidenceTranslations[currentLang].videoAttached.replace(
        "{name}",
        videoMeta.name
      );
    }
    if (parsed.mode === "real") {
      evidenceMode = "real";
      modeDemoBtn.classList.remove("is-active");
      modeDemoBtn.setAttribute("aria-pressed", "false");
      modeRealBtn.classList.add("is-active");
      modeRealBtn.setAttribute("aria-pressed", "true");
      demoBanner.hidden = true;
    }
  } catch {
    sessionStorage.removeItem("insafDriverEvidence");
  }
}

persistEvidence();
renderPhotoCards();
updateProgress();