(() => {
  const params = new URLSearchParams(window.location.search);
  const caseId =
    (params.get("case") || "").trim() ||
    sessionStorage.getItem("insafDraftCaseId") ||
    localStorage.getItem("insafDraftCaseId") ||
    "INSAF-2026-DEMO";

  const caseIdEl = document.getElementById("driver-b-case-id");
  if (caseIdEl) caseIdEl.textContent = caseId;

  const form = document.getElementById("driver-b-form");
  const nameInput = document.getElementById("b-full-name");
  const codeSelect = document.getElementById("b-country-code");
  const phoneInput = document.getElementById("b-phone-number");
  const plateInput = document.getElementById("b-plate-number");
  const insuranceSelect = document.getElementById("b-insurance-provider");
  const policyInput = document.getElementById("b-policy-number");
  const statementInput = document.getElementById("b-statement-input");
  const charCountEl = document.getElementById("b-char-count");
  const filesInput = document.getElementById("b-evidence-files");
  const evidenceCountEl = document.getElementById("b-evidence-count");
  const errorBox = document.getElementById("b-form-error");

  const voiceBtn = document.getElementById("b-voice-btn");
  const voiceLabel = document.getElementById("b-voice-label");
  const voiceStatus = document.getElementById("b-voice-status");
  const submitBtn =
    document.getElementById("b-submit-btn") ||
    form?.querySelector('button[type="submit"]');

  const I18N = {
    en: {
      pageTitle: "INSAF · إنصاف — Driver B Portal",
      brandSub: "Road Accident Assistance",
      portalBadge: "Join Existing Accident Case",
      portalTitle: "Driver B Portal",
      portalDesc: "You are the other driver. Please submit your own account of the incident.",
      linkedCaseLabel: "Linked Case ID",
      invitationValid: "✓ Invitation Valid",
      sec1: "1. Driver Information",
      fullNameLabel: "Full Name *",
      fullNamePlaceholder: "Enter your full name",
      phoneLabel: "Phone Number *",
      phonePlaceholder: "Enter phone number",
      sec2: "2. Vehicle Information",
      plateLabel: "Vehicle Registration *",
      platePlaceholder: "e.g. KGL 889D",
      insuranceLabel: "Insurance Provider *",
      selectProvider: "Select Provider",
      policyLabel: "Insurance Policy (Optional)",
      policyPlaceholder: "e.g. INS-2026-888",
      sec3: "3. Your Account of the Incident *",
      statementPlaceholder: "Describe what happened from your perspective or tap Speak Now...",
      speakNow: "Speak Now",
      stopVoice: "Stop",
      listening: "Listening...",
      sec4: "4. Your Evidence (Optional)",
      uploadLabel: "Click to upload photos or videos",
      attachedSuffix: "attached",
      submitBtn: "Submit Driver B Account",
      missingPrefix: "Please complete all required fields before continuing: ",
      fieldName: "Full Name",
      fieldPhone: "Phone Number",
      fieldPlate: "Vehicle Registration",
      fieldInsurance: "Insurance Provider",
      fieldStatement: "Account of the Incident",
      voiceUnsupported: "Voice dictation is not supported in this browser.",
      voiceErrorPrefix: "Voice error ("
    },
    ar: {
      pageTitle: "إنصاف · INSAF — بوابة السائق الثاني",
      brandSub: "مساعدة حوادث الطرق",
      portalBadge: "الانضمام إلى ملف حادث قائم",
      portalTitle: "بوابة السائق الثاني",
      portalDesc: "أنت الطرف الآخر في الحادث. يرجى إرسال إفادتك الخاصة حول ما حدث.",
      linkedCaseLabel: "رقم ملف الحادث المرتبط",
      invitationValid: "✓ الدعوة صالحة",
      sec1: "1. بيانات السائق",
      fullNameLabel: "الاسم الكامل *",
      fullNamePlaceholder: "أدخل الاسم الكامل",
      phoneLabel: "رقم الهاتف *",
      phonePlaceholder: "أدخل رقم الهاتف",
      sec2: "2. بيانات المركبة",
      plateLabel: "رقم تسجيل المركبة *",
      platePlaceholder: "مثال: KGL 889D",
      insuranceLabel: "شركة التأمين *",
      selectProvider: "اختر شركة التأمين",
      policyLabel: "رقم وثيقة التأمين (اختياري)",
      policyPlaceholder: "مثال: INS-2026-888",
      sec3: "3. إفادتك حول الحادث *",
      statementPlaceholder: "صف ما حدث من وجهة نظرك أو اضغط تحدث الآن...",
      speakNow: "تحدث الآن",
      stopVoice: "إيقاف التسجيل",
      listening: "جارٍ الاستماع...",
      sec4: "4. الأدلة (اختياري)",
      uploadLabel: "اضغط لرفع الصور أو مقاطع الفيديو",
      attachedSuffix: "مرفق",
      submitBtn: "إرسال إفادة السائق الثاني",
      missingPrefix: "يرجى إكمال الحقول المطلوبة قبل المتابعة: ",
      fieldName: "الاسم الكامل",
      fieldPhone: "رقم الهاتف",
      fieldPlate: "رقم تسجيل المركبة",
      fieldInsurance: "شركة التأمين",
      fieldStatement: "إفادة الحادث",
      voiceUnsupported: "التعرف الصوتي غير مدعوم في هذا المتصفح.",
      voiceErrorPrefix: "تعذر التسجيل الصوتي ("
    }
  };

  let currentLang =
    localStorage.getItem("insafLang") === "ar" || document.documentElement.lang === "ar"
      ? "ar"
      : "en";
  let recognition = null;
  let isRecording = false;
  let baseStatement = "";
  let finalTranscript = "";
  let attachedFiles = [];

  const normalizeSpace = (str) => (str || "").replace(/\s+/g, " ").trim();
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || "";

  function setTextIfExists(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function updateEvidenceLabel() {
    if (!evidenceCountEl) return;
    evidenceCountEl.textContent =
      currentLang === "ar"
        ? `${attachedFiles.length} ${t("attachedSuffix")}`
        : `${attachedFiles.length} ${t("attachedSuffix")}`;
  }

  function updateCharCount() {
    if (!statementInput || !charCountEl) return;
    const len = statementInput.value.length;
    const max = Number(statementInput.getAttribute("maxlength")) || 1000;
    charCountEl.textContent = `${len} / ${max}`;
  }

  function applyTranslations() {
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    try {
      localStorage.setItem("insafLang", currentLang);
    } catch {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    // Common label/ID fallbacks so existing markup translates even without data-i18n attributes
    setTextIfExists("b-portal-badge", dict.portalBadge);
    setTextIfExists("b-portal-title", dict.portalTitle);
    setTextIfExists("b-portal-desc", dict.portalDesc);
    setTextIfExists("b-linked-case-label", dict.linkedCaseLabel);
    setTextIfExists("b-invitation-valid", dict.invitationValid);
    setTextIfExists("b-sec-1", dict.sec1);
    setTextIfExists("b-sec-2", dict.sec2);
    setTextIfExists("b-sec-3", dict.sec3);
    setTextIfExists("b-sec-4", dict.sec4);
    setTextIfExists("b-upload-label", dict.uploadLabel);

    const labelFor = (forId, text) => {
      const lbl = form?.querySelector(`label[for="${forId}"]`);
      if (lbl) lbl.textContent = text;
    };
    labelFor("b-full-name", dict.fullNameLabel);
    labelFor("b-phone-number", dict.phoneLabel);
    labelFor("b-plate-number", dict.plateLabel);
    labelFor("b-insurance-provider", dict.insuranceLabel);
    labelFor("b-policy-number", dict.policyLabel);

    if (nameInput) nameInput.placeholder = dict.fullNamePlaceholder;
    if (phoneInput) phoneInput.placeholder = dict.phonePlaceholder;
    if (plateInput) plateInput.placeholder = dict.platePlaceholder;
    if (policyInput) policyInput.placeholder = dict.policyPlaceholder;
    if (statementInput) statementInput.placeholder = dict.statementPlaceholder;

    const placeholderOpt = insuranceSelect?.querySelector('option[value=""]');
    if (placeholderOpt) placeholderOpt.textContent = dict.selectProvider;

    if (voiceLabel) voiceLabel.textContent = isRecording ? dict.stopVoice : dict.speakNow;
    if (submitBtn) submitBtn.textContent = dict.submitBtn;

    document.getElementById("btn-en")?.classList.toggle("active", currentLang === "en");
    document.getElementById("btn-ar")?.classList.toggle("active", currentLang === "ar");

    updateEvidenceLabel();
    updateCharCount();
  }

  function clearFieldErrors() {
    [nameInput, phoneInput, plateInput, insuranceSelect, statementInput].forEach((el) => {
      el?.classList.remove("is-invalid");
    });
    if (errorBox) {
      errorBox.hidden = true;
      errorBox.textContent = "";
    }
  }

  function validateForm() {
    clearFieldErrors();
    const missing = [];

    const nameVal = normalizeSpace(nameInput?.value);
    const phoneVal = normalizeSpace(phoneInput?.value);
    const plateVal = normalizeSpace(plateInput?.value);
    const insuranceVal = normalizeSpace(insuranceSelect?.value);
    const statementVal = normalizeSpace(statementInput?.value);

    if (!nameVal) {
      nameInput?.classList.add("is-invalid");
      missing.push(t("fieldName"));
    }
    if (!phoneVal || phoneVal.replace(/\D/g, "").length < 6) {
      phoneInput?.classList.add("is-invalid");
      missing.push(t("fieldPhone"));
    }
    if (!plateVal) {
      plateInput?.classList.add("is-invalid");
      missing.push(t("fieldPlate"));
    }
    if (!insuranceVal) {
      insuranceSelect?.classList.add("is-invalid");
      missing.push(t("fieldInsurance"));
    }
    if (!statementVal) {
      statementInput?.classList.add("is-invalid");
      missing.push(t("fieldStatement"));
    }

    if (missing.length > 0) {
      if (errorBox) {
        errorBox.hidden = false;
        const sep = currentLang === "ar" ? "، " : ", ";
        errorBox.textContent = `${t("missingPrefix")}${missing.join(sep)}.`;
      }
      form?.querySelector(".is-invalid")?.focus();
      return false;
    }
    return true;
  }

  function stopVoice() {
    if (recognition && isRecording) {
      try {
        recognition.stop();
      } catch {}
    }
  }

  voiceBtn?.addEventListener("click", () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (voiceStatus) voiceStatus.textContent = t("voiceUnsupported");
      return;
    }

    if (isRecording) {
      stopVoice();
      return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = currentLang === "ar" ? "ar-SA" : "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isRecording = true;
      baseStatement = normalizeSpace(statementInput?.value);
      finalTranscript = "";
      voiceBtn.classList.add("is-recording");
      if (voiceLabel) voiceLabel.textContent = t("stopVoice");
      if (voiceStatus) voiceStatus.textContent = t("listening");
    };

    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const res = event.results[i];
        const chunk = normalizeSpace(res[0]?.transcript || "");
        if (!chunk) continue;
        if (res.isFinal) {
          finalTranscript = normalizeSpace(`${finalTranscript} ${chunk}`);
        } else {
          interim = normalizeSpace(`${interim} ${chunk}`);
        }
      }
      if (statementInput) {
        const max = Number(statementInput.getAttribute("maxlength")) || 1000;
        statementInput.value = normalizeSpace(
          [baseStatement, finalTranscript, interim].filter(Boolean).join(" ")
        ).slice(0, max);
        updateCharCount();
      }
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted") return;
      if (voiceStatus) {
        voiceStatus.textContent =
          currentLang === "ar"
            ? `${t("voiceErrorPrefix")}${event.error}).`
            : `${t("voiceErrorPrefix")}${event.error}). You can type instead.`;
      }
    };

    recognition.onend = () => {
      isRecording = false;
      if (statementInput) {
        const max = Number(statementInput.getAttribute("maxlength")) || 1000;
        statementInput.value = normalizeSpace(
          [baseStatement, finalTranscript].filter(Boolean).join(" ")
        ).slice(0, max);
        updateCharCount();
      }
      voiceBtn.classList.remove("is-recording");
      if (voiceLabel) voiceLabel.textContent = t("speakNow");
      if (voiceStatus) voiceStatus.textContent = "";
    };

    recognition.start();
  });

  filesInput?.addEventListener("change", () => {
    attachedFiles = Array.from(filesInput.files || []).map((f) => ({
      name: f.name,
      size: f.size,
      type: f.type
    }));
    updateEvidenceLabel();
  });

  statementInput?.addEventListener("input", () => {
    if (!isRecording) {
      baseStatement = normalizeSpace(statementInput.value);
      finalTranscript = "";
    }
    updateCharCount();
  });

  function persistDriverB(payload) {
    const raw = JSON.stringify(payload);
    try { localStorage.setItem(`insafDriverB:${caseId}`, raw); } catch {}
    try { sessionStorage.setItem(`insafDriverB:${caseId}`, raw); } catch {}

    if (typeof INSAF_STORE !== "undefined" && typeof INSAF_STORE.saveDriverB === "function") {
      try { INSAF_STORE.saveDriverB(caseId, payload); } catch {}
    }

    try {
      if ("BroadcastChannel" in window) {
        const ch = new BroadcastChannel("insaf-case-sync");
        ch.postMessage({ type: "DRIVER_B_SUBMITTED", caseId, payload });
        ch.close();
      }
    } catch {}
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    stopVoice();
    if (!validateForm()) return;

    const code = normalizeSpace(codeSelect?.value) || "+971";
    const rawPhone = normalizeSpace(phoneInput?.value);
    const fullPhone = rawPhone.startsWith("+") ? rawPhone : `${code} ${rawPhone}`;

    const payload = {
      caseId,
      source: "driver-b-portal",
      name: normalizeSpace(nameInput?.value),
      phone: fullPhone,
      countryCode: code,
      plate: normalizeSpace(plateInput?.value),
      insurance: normalizeSpace(insuranceSelect?.value),
      policyNumber: normalizeSpace(policyInput?.value),
      statement: normalizeSpace(statementInput?.value),
      realMediaCount: attachedFiles.length,
      evidenceFiles: attachedFiles,
      submittedAt: new Date().toISOString(),
      isSimulatedDemo: true
    };

    persistDriverB(payload);
    window.location.href = `driver-submitted.html?case=${encodeURIComponent(caseId)}`;
  });

  document.getElementById("btn-en")?.addEventListener("click", () => {
    currentLang = "en";
    applyTranslations();
  });

  document.getElementById("btn-ar")?.addEventListener("click", () => {
    currentLang = "ar";
    applyTranslations();
  });

  applyTranslations();
})();