const aboutTranslations = {
  en: {
    tagline: "Justice. Fairness. Impartiality.",
    navHome: "Home",
    navAbout: "About",
    navHelp: "Help",
    signIn: "Sign In",
    heroTitle: "About Insaf",
    heroSubtitle: "A Global AI-Powered Road Accident Response Platform",
    heroDesc:
      "Insaf is designed to make road accident response faster, safer, and fairer — for everyone, everywhere.",
    missionTitle: "Our Mission",
    missionCopy:
      "To empower people with intelligent tools that help them report accidents, access emergency assistance, and coordinate with relevant services — using the power of AI.",
    missionQuote: "“A safer world,\none accident at a time.”",
    offersTitle: "What Insaf Offers",
    offer1: "Accident\nReporting",
    offer2: "Emergency\nAssistance",
    offer3: "Location\nSharing",
    offer4: "Evidence\nCollection",
    offer5: "AI Investigation\nSupport",
    offer6: "Insurance\nCoordination",
    offer7: "Fair & Impartial\nProcess",
    offer8: "Global\nAccessibility",
    visionTitle: "Our Vision",
    visionCopy:
      "A world where road accidents are responded to quickly, accurately, and fairly — with the help of advanced AI, global collaboration, and a commitment to justice.",
    trust1Title: "Your Safety First",
    trust1Sub: "We prioritize your safety above all.",
    trust2Title: "Justice for All",
    trust2Sub: "Fair and impartial support.",
    trust3Title: "Worldwide Access",
    trust3Sub: "Helping people everywhere.",
    trust4Title: "A Safer Tomorrow",
    trust4Sub: "Together for safer roads."
  },
  ar: {
    tagline: "العدل. الإنصاف. الحياد.",
    navHome: "الرئيسية",
    navAbout: "عن إنصاف",
    navHelp: "المساعدة",
    signIn: "تسجيل الدخول",
    heroTitle: "عن إنصاف",
    heroSubtitle: "منصة عالمية مدعومة بالذكاء الاصطناعي للاستجابة لحوادث الطرق",
    heroDesc:
      "صُممت إنصاف لجعل الاستجابة لحوادث الطرق أسرع وأكثر أماناً وعدلاً — للجميع في كل مكان.",
    missionTitle: "رسالتنا",
    missionCopy:
      "تمكين الأفراد بأدوات ذكية تساعدهم على الإبلاغ عن الحوادث والوصول إلى المساعدة الطارئة والتنسيق مع الجهات المعنية — بقوة الذكاء الاصطناعي.",
    missionQuote: "«عالم أكثر أماناً،\nحادثاً تلو الآخر.»",
    offersTitle: "ماذا تقدم إنصاف",
    offer1: "الإبلاغ عن\nالحوادث",
    offer2: "المساعدة\nالطوارئ",
    offer3: "مشاركة\nالموقع",
    offer4: "جمع\nالأدلة",
    offer5: "دعم التحقيق\nبالذكاء الاصطناعي",
    offer6: "تنسيق\nالتأمين",
    offer7: "إجراء عادل\nومحايد",
    offer8: "إتاحة\nعالمية",
    visionTitle: "رؤيتنا",
    visionCopy:
      "عالم تُستجاب فيه لحوادث الطرق بسرعة ودقة وعدالة — بدعم من الذكاء الاصطناعي المتقدم والتعاون العالمي والالتزام بالعدل.",
    trust1Title: "سلامتك أولاً",
    trust1Sub: "نضع سلامتك فوق كل اعتبار.",
    trust2Title: "العدالة للجميع",
    trust2Sub: "دعم عادل ومحايد.",
    trust3Title: "وصول عالمي",
    trust3Sub: "نساعد الناس في كل مكان.",
    trust4Title: "غدٌ أكثر أماناً",
    trust4Sub: "معاً لطرق أكثر أماناً."
  }
};

function setLanguage(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = aboutTranslations[lang][key];
    if (value) {
      el.innerHTML = value.replace(/\n/g, "<br/>");
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");
}

document.getElementById("btn-en").addEventListener("click", () => setLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setLanguage("ar"));