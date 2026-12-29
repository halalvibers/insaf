const driverTranslations = {
  en: {
    brandSub: "Road Accident Assistance",
    step1: "Safety Check",
    step2: "Location",
    step3: "Report",
    step4: "Information",
    step5: "Evidence",
    step6: "Summary",
    safetyTitle: "Safety and Emergency Check",
    safetyCopy:
      'First, let\u2019s make sure everyone is safe.<br />If anyone is injured or needs emergency assistance,<br />please <strong class="highlight-gold">call immediately</strong>.',
    callEmergency: "Call Emergency",
    callSub: "(Police \u00b7 Ambulance \u00b7 Rescue)",
    orText: "OR",
    safeTitle: "Everyone is safe, no one is injured.",
    safeDesc: "I confirm that there is no immediate danger.",
    btnBack: "Back",
    btnContinue: "Continue",
    footerNote: "Your safety comes first. INSAF is here to help.",
    unsafeWarning:
      "Immediate danger is not confirmed. Please call emergency services before continuing.",
    callingStatus: "Initiating emergency call (999)..."
  },
  ar: {
    brandSub: "مساعدة حوادث الطرق",
    step1: "فحص السلامة",
    step2: "الموقع",
    step3: "البلاغ",
    step4: "البيانات",
    step5: "الأدلة",
    step6: "الملخص",
    safetyTitle: "فحص السلامة والطوارئ",
    safetyCopy:
      'أولاً، لنتأكد من سلامة الجميع.<br />إذا كان هناك مصاب أو حاجة لمساعدة طارئة،<br />يرجى <strong class="highlight-gold">الاتصال فوراً</strong>.',
    callEmergency: "اتصل بالطوارئ",
    callSub: "(الشرطة · الإسعاف · الإنقاذ)",
    orText: "أو",
    safeTitle: "الجميع بخير ولا توجد إصابات.",
    safeDesc: "أؤكد عدم وجود خطر فوري.",
    btnBack: "رجوع",
    btnContinue: "متابعة",
    footerNote: "سلامتك أولاً. إنصاف هنا لمساعدتك.",
    unsafeWarning:
      "لم يتم تأكيد زوال الخطر الفوري. يرجى الاتصال بخدمات الطوارئ قبل المتابعة.",
    callingStatus: "جارٍ بدء الاتصال بالطوارئ (999)..."
  }
};

let currentDriverLang = "en";

function setDriverLanguage(lang) {
  currentDriverLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (driverTranslations[lang][key]) {
      el.innerHTML = driverTranslations[lang][key];
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");
}

document.getElementById("btn-en").addEventListener("click", () => setDriverLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setDriverLanguage("ar"));

const safeToggle = document.getElementById("everyone-safe-toggle");
const continueBtn = document.getElementById("driver-continue-btn");
const statusNote = document.getElementById("safety-status");

function syncSafetyUI() {
  const isSafe = safeToggle.checked;

  continueBtn.hidden = !isSafe;
  continueBtn.disabled = !isSafe;
  continueBtn.setAttribute("aria-hidden", String(!isSafe));
  continueBtn.style.display = isSafe ? "inline-flex" : "none";

  if (!isSafe) {
    statusNote.hidden = false;
    statusNote.textContent = driverTranslations[currentDriverLang].unsafeWarning;
  } else {
    statusNote.hidden = true;
    statusNote.textContent = "";
  }
}

safeToggle.addEventListener("change", syncSafetyUI);
syncSafetyUI();

document.getElementById("emergency-call-btn").addEventListener("click", () => {
  statusNote.hidden = false;
  statusNote.textContent = driverTranslations[currentDriverLang].callingStatus;
});

document.getElementById("driver-back-btn").addEventListener("click", () => {
  const sameOriginReferrer =
    document.referrer && new URL(document.referrer).origin === window.location.origin;

  if (window.history.length > 1 && sameOriginReferrer) {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
});

continueBtn.addEventListener("click", () => {
  if (!safeToggle.checked) {
    syncSafetyUI();
    return;
  }

  sessionStorage.setItem("insafDriverSafetyConfirmed", "true");
  window.location.href = "driver-location.html";
});