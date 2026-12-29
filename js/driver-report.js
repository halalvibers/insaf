const reportTranslations = {
  en: {
    brandSub: "Road Accident Assistance",
    headerEmergency: "999 Emergency",
    step1: "Safety Check",
    step2: "Location",
    step3: "Report",
    step4: "Information",
    step5: "Evidence",
    step6: "Summary",
    botPrompt: "Tell me what happened in the accident.",
    reportTitle: "Accident Report",
    reportSubtitle: "Please describe what happened. You can speak or type.",
    speakNow: "Speak Now",
    talkToInsaf: "Talk to INSAF",
    listening: "Listening... tap to stop",
    typeInstead: "Type Instead",
    writeStatement: "Write your statement",
    detailTip: "Be as detailed as you can. This helps us provide the best assistance.",
    driverStatementBadge: "Driver Statement · Editable",
    startInterview: "Start AI Interview",
    statementPlaceholder: "Describe what happened, lanes, speed, or signals...",
    aiAgentBadge: "INSAF Interview Agent",
    answerPlaceholder: "Answer or leave blank to skip...",
    sendAnswer: "Reply",
    skipQuestion: "Don't know / Skip",
    aiSummaryBadge: "AI-Generated Draft Summary (Verify Before Continuing)",
    refreshSummary: "Refresh Draft",
    btnBack: "Back",
    btnContinue: "Continue",
    footerNote: "Your safety comes first. INSAF is here to help.",
    skippedValue: "Not provided / Skipped",
    statementRequired: "Please provide a brief statement or complete at least one interview question.",
    voiceUnsupported: "Voice speech recognition is not supported in this browser. Type your statement instead.",
    questions: [
      { key: "whatHappened", label: "What happened", q: "Briefly, what happened right before impact?" },
      { key: "vehiclesCount", label: "Vehicles involved", q: "How many vehicles were involved?" },
      { key: "collisionType", label: "Collision type", q: "What type of collision occurred (e.g., rear-end, side-swipe, head-on)?" },
      { key: "witnesses", label: "Witnesses", q: "Were there any witnesses nearby?" },
      { key: "conditions", label: "Road & weather", q: "What were the road and weather conditions?" }
    ]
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
    botPrompt: "أخبرني بما حدث في الحادث.",
    reportTitle: "بلاغ الحادث",
    reportSubtitle: "يرجى وصف ما حدث. يمكنك التحدث أو الكتابة.",
    speakNow: "تحدث الآن",
    talkToInsaf: "تحدث مع إنصاف",
    listening: "جارٍ الاستماع... اضغط للإيقاف",
    typeInstead: "اكتب بدلاً من ذلك",
    writeStatement: "اكتب إفادتك",
    detailTip: "كن مفصلاً قدر الإمكان؛ فهذا يساعدنا على تقديم أفضل مساعدة.",
    driverStatementBadge: "إفادة السائق · قابلة للتعديل",
    startInterview: "بدء مقابلة الذكاء الاصطناعي",
    statementPlaceholder: "صف ما حدث، المسارات، السرعة، أو الإشارات...",
    aiAgentBadge: "وكيل مقابلة إنصاف",
    answerPlaceholder: "أجب أو اتركه فارغاً للتخطي...",
    sendAnswer: "إرسال",
    skipQuestion: "لا أعرف / تخطي",
    aiSummaryBadge: "ملخص مسودة مولّد بالذكاء الاصطناعي (تحقق قبل المتابعة)",
    refreshSummary: "تحديث المسودة",
    btnBack: "رجوع",
    btnContinue: "متابعة",
    footerNote: "سلامتك أولاً. إنصاف هنا لمساعدتك.",
    skippedValue: "غير محدد / تم التخطي",
    statementRequired: "يرجى كتابة إفادة مختصرة أو الإجابة على سؤال واحد على الأقل.",
    voiceUnsupported: "التعرف الصوتي غير مدعوم في هذا المتصفح. يرجى كتابة إفادتك.",
    questions: [
      { key: "whatHappened", label: "ما الذي حدث", q: "باختصار، ما الذي حدث قبل الاصطدام مباشرة؟" },
      { key: "vehiclesCount", label: "عدد المركبات", q: "كم عدد المركبات التي شاركت في الحادث؟" },
      { key: "collisionType", label: "نوع الاصطدام", q: "ما نوع الاصطدام (مثلاً: خلفي، جانبي، أمامي)؟" },
      { key: "witnesses", label: "الشهود", q: "هل كان هناك شهود قريبون؟" },
      { key: "conditions", label: "الطريق والطقس", q: "كيف كانت حالة الطريق والطقس؟" }
    ]
  }
};

let currentReportLang = "en";
let questionIndex = 0;
let recognition = null;
let isRecording = false;
let baseStatement = "";
let finalTranscript = "";
let interimTranscript = "";

const interviewAnswers = {
  whatHappened: "",
  vehiclesCount: "",
  collisionType: "",
  witnesses: "",
  conditions: ""
};

const statementInput = document.getElementById("driver-statement-input");
const speakBtn = document.getElementById("speak-now-btn");
const typeBtn = document.getElementById("type-instead-btn");
const speakStatusLabel = document.getElementById("speak-status-label");
const interviewPanel = document.getElementById("interview-panel");
const interviewThread = document.getElementById("interview-thread");
const interviewProgress = document.getElementById("interview-progress");
const answerInput = document.getElementById("interview-answer-input");
const summaryBox = document.getElementById("ai-summary-box");
const summaryList = document.getElementById("ai-summary-list");
const statusNote = document.getElementById("report-status");

function normalizeSpacing(text) {
  return text.replace(/\s+/g, " ").trim();
}

function persistReportDraft() {
  try {
    sessionStorage.setItem(
      "insafDriverReport",
      JSON.stringify({
        driverStatement: statementInput.value.trim(),
        interview: interviewAnswers,
        summaryGeneratedAt: new Date().toISOString()
      })
    );
  } catch {
    // Ignore storage quota/privacy errors
  }
}

function stopRecognition() {
  if (recognition) {
    try {
      recognition.stop();
    } catch {
      // Ignore already-stopped recognition errors
    }
  }
}

function setReportLanguage(lang) {
  currentReportLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (reportTranslations[lang][key]) {
      el.innerHTML = reportTranslations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (reportTranslations[lang][key]) {
      el.placeholder = reportTranslations[lang][key];
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");

  if (recognition && isRecording) {
    recognition.lang = lang === "ar" ? "ar-SA" : "en-US";
  }

  if (!summaryBox.hidden) {
    renderAiSummary();
  }
}

document.getElementById("btn-en").addEventListener("click", () => setReportLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setReportLanguage("ar"));

typeBtn.addEventListener("click", () => {
  stopRecognition();
  typeBtn.classList.add("is-selected");
  speakBtn.classList.remove("is-selected");
  statementInput.focus();
});

speakBtn.addEventListener("click", () => {
  const dict = reportTranslations[currentReportLang];
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  speakBtn.classList.add("is-selected");
  typeBtn.classList.remove("is-selected");

  if (!SpeechRecognition) {
    statusNote.hidden = false;
    statusNote.textContent = dict.voiceUnsupported;
    return;
  }

  if (isRecording) {
    stopRecognition();
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = currentReportLang === "ar" ? "ar-SA" : "en-US";
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isRecording = true;
    baseStatement = normalizeSpacing(statementInput.value);
    finalTranscript = "";
    interimTranscript = "";
    speakBtn.classList.add("is-recording");
    speakStatusLabel.textContent = dict.listening;
    statusNote.hidden = true;
  };

  recognition.onresult = (event) => {
    let nextInterim = "";

    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      const chunk = (result[0]?.transcript || "").trim();
      if (!chunk) continue;

      if (result.isFinal) {
        finalTranscript = normalizeSpacing(`${finalTranscript} ${chunk}`);
      } else {
        nextInterim = normalizeSpacing(`${nextInterim} ${chunk}`);
      }
    }

    interimTranscript = nextInterim;
    statementInput.value = normalizeSpacing(
      [baseStatement, finalTranscript, interimTranscript].filter(Boolean).join(" ")
    );
    persistReportDraft();
    if (!summaryBox.hidden) {
      renderAiSummary();
    }
  };

  recognition.onerror = (event) => {
    if (event.error === "aborted") return;
    statusNote.hidden = false;
    statusNote.textContent =
      currentReportLang === "ar"
        ? `تعذر التعرف الصوتي (${event.error}). يمكنك الكتابة بدلاً من ذلك.`
        : `Voice recognition issue (${event.error}). You can type your statement instead.`;
  };

  recognition.onend = () => {
    isRecording = false;
    interimTranscript = "";
    statementInput.value = normalizeSpacing(
      [baseStatement, finalTranscript].filter(Boolean).join(" ")
    );
    speakBtn.classList.remove("is-recording");
    speakStatusLabel.textContent = dict.talkToInsaf;
    persistReportDraft();
    renderAiSummary();
  };

  recognition.start();
});

function appendBubble(text, role) {
  const div = document.createElement("div");
  div.className = `msg msg-${role}`;
  div.textContent = text;
  interviewThread.appendChild(div);
  interviewThread.scrollTop = interviewThread.scrollHeight;
}

function showCurrentQuestion() {
  const qs = reportTranslations[currentReportLang].questions;
  if (questionIndex >= qs.length) {
    interviewProgress.textContent = `${qs.length} / ${qs.length}`;
    renderAiSummary();
    return;
  }
  interviewProgress.textContent = `${questionIndex + 1} / ${qs.length}`;
  appendBubble(qs[questionIndex].q, "ai");
}

function startInterview() {
  interviewPanel.hidden = false;
  interviewThread.innerHTML = "";
  questionIndex = 0;
  showCurrentQuestion();
  answerInput.focus();
}

function recordAnswer(rawText, skipped) {
  const dict = reportTranslations[currentReportLang];
  const qs = dict.questions;
  if (questionIndex >= qs.length) return;

  const item = qs[questionIndex];
  const value = skipped || !rawText.trim() ? dict.skippedValue : rawText.trim();
  interviewAnswers[item.key] = value;
  appendBubble(value, "driver");

  answerInput.value = "";
  questionIndex += 1;
  persistReportDraft();
  renderAiSummary();
  showCurrentQuestion();
}

document.getElementById("start-interview-btn").addEventListener("click", startInterview);
document.getElementById("interview-send-btn").addEventListener("click", () => {
  recordAnswer(answerInput.value, false);
});
document.getElementById("interview-skip-btn").addEventListener("click", () => {
  recordAnswer("", true);
});

function renderAiSummary(showFeedback = false) {
  const dict = reportTranslations[currentReportLang];
  summaryBox.hidden = false;
  summaryList.innerHTML = "";

  const statementText = normalizeSpacing(statementInput.value);
  const rows = [
    { label: dict.driverStatementBadge, value: statementText || dict.skippedValue },
    ...dict.questions.map((q) => ({
      label: q.label,
      value: interviewAnswers[q.key] || dict.skippedValue
    }))
  ];

  rows.forEach((row) => {
    const dt = document.createElement("dt");
    dt.textContent = row.label;
    const dd = document.createElement("dd");
    dd.textContent = row.value;
    summaryList.appendChild(dt);
    summaryList.appendChild(dd);
  });

  if (showFeedback) {
    const timeLabel = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    statusNote.hidden = false;
    statusNote.textContent =
      currentReportLang === "ar"
        ? `تم تحديث المسودة في ${timeLabel}.`
        : `Draft refreshed at ${timeLabel}.`;
    summaryBox.classList.remove("is-refreshed");
    void summaryBox.offsetWidth;
    summaryBox.classList.add("is-refreshed");
  }
}

document.getElementById("regenerate-summary-btn").addEventListener("click", () => {
  renderAiSummary(true);
});

statementInput.addEventListener("input", () => {
  if (!isRecording) {
    baseStatement = normalizeSpacing(statementInput.value);
    finalTranscript = "";
    interimTranscript = "";
  }
  persistReportDraft();
  if (!summaryBox.hidden) renderAiSummary();
});

document.getElementById("report-back-btn").addEventListener("click", () => {
  stopRecognition();
  persistReportDraft();
  window.location.href = "driver-location.html";
});

document.getElementById("report-continue-btn").addEventListener("click", () => {
  stopRecognition();
  const dict = reportTranslations[currentReportLang];
  const hasStatement = normalizeSpacing(statementInput.value).length > 0;
  const hasAnyInterview = Object.values(interviewAnswers).some((v) => v && v !== dict.skippedValue);

  if (!hasStatement && !hasAnyInterview) {
    statusNote.hidden = false;
    statusNote.textContent = dict.statementRequired;
    return;
  }

  statusNote.hidden = true;
  persistReportDraft();
  window.location.href = "driver-info.html";
});

window.addEventListener("pagehide", () => {
  stopRecognition();
  persistReportDraft();
});

// Restore draft if returning from Step 4 (Information)
const savedReport = sessionStorage.getItem("insafDriverReport");
if (savedReport) {
  try {
    const parsed = JSON.parse(savedReport);
    if (parsed.driverStatement) {
      statementInput.value = normalizeSpacing(parsed.driverStatement);
      baseStatement = statementInput.value;
    }
    if (parsed.interview) Object.assign(interviewAnswers, parsed.interview);
    renderAiSummary();
  } catch {
    sessionStorage.removeItem("insafDriverReport");
  }
}