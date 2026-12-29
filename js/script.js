const EMERGENCY_NUMBER = "999";

const translations = {
  en: {
    brandSubtitle: "إنصاف • Road Accident Assistance",
    heroTitle: "How can we help you today?",
    heroSubtitle: "Please select your role in the accident.",
    driverTitle: "I am a Driver",
    driverDesc: "I was driving a vehicle involved in the accident.",
    victimTitle: "I am a Victim",
    victimDesc: "I was affected by the accident and need assistance.",
    witnessTitle: "I am a Witness",
    witnessDesc: "I saw the accident or am reporting on behalf of someone.",
    emergencyTitle: "Need emergency assistance?",
    emergencyDesc:
      "Access emergency guidance immediately, without completing the normal reporting process first.",
    footerText: "Your safety comes first. Insaf is here to help."
  },
  ar: {
    brandSubtitle: "إنصاف • مساعدة حوادث الطرق",
    heroTitle: "كيف يمكننا مساعدتك اليوم؟",
    heroSubtitle: "يرجى اختيار دورك في الحادث.",
    driverTitle: "أنا سائق",
    driverDesc: "كنت أقود مركبة متورطة في الحادث.",
    victimTitle: "أنا متضرر / ضحية",
    victimDesc: "تضررت من الحادث وأحتاج إلى مساعدة.",
    witnessTitle: "أنا شاهد",
    witnessDesc: "شاهدت الحادث أو أبلغ نيابةً عن شخص آخر.",
    emergencyTitle: "هل تحتاج إلى مساعدة طارئة؟",
    emergencyDesc:
      "احصل على إرشادات الطوارئ فوراً، دون الحاجة لإكمال خطوات الإبلاغ المعتادة أولاً.",
    footerText: "سلامتك أولاً. إنصاف هنا لمساعدتك."
  }
};

function setLanguage(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");
}

document.getElementById("btn-en").addEventListener("click", () => setLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setLanguage("ar"));

const emergencyLink = document.querySelector(".emergency-card");
if (emergencyLink) {
  emergencyLink.setAttribute("href", `tel:${EMERGENCY_NUMBER}`);
  emergencyLink.addEventListener("click", () => {
    // Allow native tel: handler to trigger immediately; keep fallback for desktop browsers without a dialer
    window.setTimeout(() => {
      if (document.hasFocus() && navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(EMERGENCY_NUMBER).catch(() => {});
      }
    }, 1200);
  });
}