const contactTranslations = {
  en: {
    tagline: "Justice. Fairness. Impartiality.",
    navHome: "Home",
    navAbout: "About",
    navHelp: "Help",
    signIn: "Sign In",
    backToHelp: "← Back to Help Center",
    heroTitle: "Contact Support",
    heroDesc:
      "We\u2019re here to help. Reach out to our support team for any questions, issues or feedback about Insaf.",
    emergencyHeading: "Important",
    emergencyText:
      "Insaf Support is not an emergency service. Anyone needing immediate assistance should contact their local emergency services directly.",
    callEmergency: "Call 999",
    formTitle: "Send us a message",
    labelName: "Full Name",
    placeholderName: "Enter your full name",
    labelEmail: "Email Address",
    labelIssue: "Type of Issue",
    selectIssue: "Select an issue category...",
    catTechnical: "Technical Problem",
    catReporting: "Accident Reporting",
    catLocation: "Location & Permissions",
    catAccount: "Account Problems",
    catEvidence: "Evidence Upload",
    catInsurance: "Insurance Coordination",
    catOther: "Other",
    labelCase: "Case Reference",
    optionalTag: "(optional)",
    labelMessage: "Your Message",
    placeholderMessage: "Describe how our support team can help you...",
    privacyText:
      "Personal information submitted through this support form will be handled securely and used only to review and respond to your request.",
    sendBtn: "Send Message",
    reachTitle: "Other ways to reach us",
    emailTitle: "Official Support Email",
    responseTitle: "Response Time",
    responseText:
      "We aim to respond as quickly as possible. Official support response-time targets will be posted here once established.",
    quickLinksTitle: "Self-Service Resources",
    linkHelpCenter: "Help Center",
    linkFaqs: "Frequently Asked Questions",
    closingText: "Together for safer roads, everywhere.",
    errorMissing: "Please complete all required fields and provide a valid email address.",
    successSent: (name) =>
      `Thank you, ${name}. Your message has been received by the Insaf support team.`
  },
  ar: {
    tagline: "العدل. الإنصاف. الحياد.",
    navHome: "الرئيسية",
    navAbout: "عن إنصاف",
    navHelp: "المساعدة",
    signIn: "تسجيل الدخول",
    backToHelp: "→ العودة إلى مركز المساعدة",
    heroTitle: "تواصل مع الدعم",
    heroDesc:
      "نحن هنا لمساعدتك. تواصل مع فريق الدعم لأي استفسارات أو مشكلات أو ملاحظات حول إنصاف.",
    emergencyHeading: "مهم",
    emergencyText:
      "دعم إنصاف ليس خدمة طوارئ. على أي شخص يحتاج إلى مساعدة فورية الاتصال بخدمات الطوارئ المحلية مباشرة.",
    callEmergency: "اتصل بـ 999",
    formTitle: "أرسل لنا رسالة",
    labelName: "الاسم الكامل",
    placeholderName: "أدخل اسمك الكامل",
    labelEmail: "البريد الإلكتروني",
    labelIssue: "نوع المشكلة",
    selectIssue: "اختر فئة المشكلة...",
    catTechnical: "مشكلة تقنية",
    catReporting: "الإبلاغ عن الحوادث",
    catLocation: "الموقع والأذونات",
    catAccount: "مشكلات الحساب",
    catEvidence: "رفع الأدلة",
    catInsurance: "تنسيق التأمين",
    catOther: "أخرى",
    labelCase: "رقم الحالة",
    optionalTag: "(اختياري)",
    labelMessage: "رسالتك",
    placeholderMessage: "اشرح كيف يمكن لفريق الدعم مساعدتك...",
    privacyText:
      "سيتم التعامل مع المعلومات الشخصية المرسلة عبر نموذج الدعم بأمان واستخدامها فقط لمراجعة طلبك والرد عليه.",
    sendBtn: "إرسال الرسالة",
    reachTitle: "طرق أخرى للتواصل معنا",
    emailTitle: "البريد الرسمي للدعم",
    responseTitle: "وقت الاستجابة",
    responseText:
      "نسعى للرد في أسرع وقت ممكن. سيتم نشر أوقات الاستجابة الرسمية هنا بمجرد اعتمادها.",
    quickLinksTitle: "موارد المساعدة الذاتية",
    linkHelpCenter: "مركز المساعدة",
    linkFaqs: "الأسئلة الشائعة",
    closingText: "معاً لطرق أكثر أماناً في كل مكان.",
    errorMissing: "يرجى إكمال جميع الحقول المطلوبة وإدخال بريد إلكتروني صحيح.",
    successSent: (name) =>
      `شكراً لك يا ${name}. تم استلام رسالتك من قِبل فريق دعم إنصاف.`
  }
};

let currentLang = "en";

function setContactLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (contactTranslations[lang][key]) {
      el.textContent = contactTranslations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (contactTranslations[lang][key]) {
      el.placeholder = contactTranslations[lang][key];
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");
}

document.getElementById("btn-en").addEventListener("click", () => setContactLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setContactLanguage("ar"));

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const status = document.getElementById("form-status");
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const issue = document.getElementById("issueType").value;
  const message = document.getElementById("message").value.trim();

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !validEmail || !issue || !message) {
    status.hidden = false;
    status.className = "form-status error";
    status.textContent = contactTranslations[currentLang].errorMissing;
    return;
  }

  status.hidden = false;
  status.className = "form-status success";
  status.textContent = contactTranslations[currentLang].successSent(name);
  event.target.reset();
});