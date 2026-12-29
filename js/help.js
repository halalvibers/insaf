const helpTranslations = {
  en: {
    tagline: "Justice. Fairness. Impartiality.",
    navHome: "Home",
    navAbout: "About",
    navHelp: "Help",
    signIn: "Sign In",
    heroTitle: "Help Center",
    heroSubtitle: "We\u2019re here to assist you",
    heroDesc: "Find quick answers, get guidance, or contact our support team for any questions about Insaf.",
    searchPlaceholder: "Search for help... (e.g. emergency, location, report)",
    searchBtn: "Search",
    topic1Title: "Location & Permissions",
    topic1Desc: "Learn how to share your location and enable location access.",
    topic2Title: "Emergency Assistance",
    topic2Desc: "Get immediate help and learn about emergency numbers.",
    topic3Title: "Accident Reporting",
    topic3Desc: "Step-by-step guide to report an accident.",
    topic4Title: "Account & Privacy",
    topic4Desc: "Manage your account, data and security settings.",
    topic5Title: "FAQs",
    topic5Desc: "Find answers to common questions.",
    topic6Title: "Contact Support",
    topic6Desc: "Reach our support team for personal assistance.",
    urgentTitle: "Need urgent help?",
    urgentSub: "If you are in immediate danger or need emergency assistance, please contact your local emergency services.",
    safetyTitle: "Your Safety Comes First",
    safetySub: "Insaf is always here to support you.",
    searchResults: (count, query) => `Showing ${count} topic(s) for "${query}".`
  },
  ar: {
    tagline: "العدل. الإنصاف. الحياد.",
    navHome: "الرئيسية",
    navAbout: "عن إنصاف",
    navHelp: "المساعدة",
    signIn: "تسجيل الدخول",
    heroTitle: "مركز المساعدة",
    heroSubtitle: "نحن هنا لمساعدتك",
    heroDesc: "اعثر على إجابات سريعة أو احصل على إرشادات أو تواصل مع فريق الدعم لأي استفسار حول إنصاف.",
    searchPlaceholder: "ابحث عن مساعدة... (مثال: طوارئ، موقع، بلاغ)",
    searchBtn: "بحث",
    topic1Title: "الموقع والأذونات",
    topic1Desc: "تعرّف على كيفية مشاركة موقعك وتفعيل صلاحية الوصول إليه.",
    topic2Title: "المساعدة الطارئة",
    topic2Desc: "احصل على مساعدة فورية وتعرّف على أرقام الطوارئ.",
    topic3Title: "الإبلاغ عن الحوادث",
    topic3Desc: "دليل خطوة بخطوة للإبلاغ عن حادث.",
    topic4Title: "الحساب والخصوصية",
    topic4Desc: "إدارة حسابك وبياناتك وإعدادات الأمان.",
    topic5Title: "الأسئلة الشائعة",
    topic5Desc: "اعثر على إجابات للأسئلة المتكررة.",
    topic6Title: "تواصل مع الدعم",
    topic6Desc: "تواصل مع فريق الدعم للحصول على مساعدة شخصية.",
    urgentTitle: "هل تحتاج إلى مساعدة عاجلة؟",
    urgentSub: "إذا كنت في خطر فوري أو تحتاج إلى مساعدة طارئة، يرجى الاتصال بخدمات الطوارئ المحلية.",
    safetyTitle: "سلامتك أولاً",
    safetySub: "إنصاف دائماً هنا لدعمك.",
    searchResults: (count, query) => `عرض ${count} نتيجة لـ "${query}".`
  }
};

let currentHelpLang = "en";

function filterTopics(query) {
  const normalized = query.trim().toLowerCase();
  const cards = document.querySelectorAll(".topic-card");
  const feedback = document.getElementById("search-feedback");
  let visibleCount = 0;

  cards.forEach((card) => {
    const text = `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
    const match = !normalized || text.includes(normalized);
    card.classList.toggle("is-hidden", !match);
    if (match) visibleCount += 1;
  });

  if (!normalized) {
    feedback.hidden = true;
    feedback.textContent = "";
  } else {
    feedback.hidden = false;
    feedback.textContent = helpTranslations[currentHelpLang].searchResults(visibleCount, query.trim());
  }
}

function setHelpLanguage(lang) {
  currentHelpLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (helpTranslations[lang][key]) {
      el.innerHTML = helpTranslations[lang][key];
    }
  });

  const input = document.getElementById("help-search-input");
  input.placeholder = helpTranslations[lang].searchPlaceholder;

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");

  filterTopics(input.value);
}

document.getElementById("btn-en").addEventListener("click", () => setHelpLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setHelpLanguage("ar"));

document.getElementById("help-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  filterTopics(document.getElementById("help-search-input").value);
});

document.getElementById("help-search-input").addEventListener("input", (event) => {
  filterTopics(event.target.value);
});