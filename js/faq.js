const faqNavTranslations = {
  en: {
    tagline: "Justice. Fairness. Impartiality.",
    navHome: "Home",
    navAbout: "About",
    navHelp: "Help",
    signIn: "Sign In",
    backToHelp: "← Back to Help Center",
    heroTitle: "Frequently Asked Questions",
    heroDesc:
      "Find answers to common questions about Insaf, accident reporting, emergency assistance, location sharing and your privacy."
  },
  ar: {
    tagline: "العدل. الإنصاف. الحياد.",
    navHome: "الرئيسية",
    navAbout: "عن إنصاف",
    navHelp: "المساعدة",
    signIn: "تسجيل الدخول",
    backToHelp: "→ العودة إلى مركز المساعدة",
    heroTitle: "الأسئلة الشائعة",
    heroDesc:
      "اعثر على إجابات للأسئلة المتكررة حول إنصاف، والإبلاغ عن الحوادث، والمساعدة الطارئة، ومشاركة الموقع، وخصوصيتك."
  }
};

let activeCategory = "all";

function applyFaqFilters() {
  const input = document.getElementById("faq-search-input");
  const clearBtn = document.getElementById("faq-clear-btn");
  const status = document.getElementById("faq-search-status");
  const query = input.value.trim().toLowerCase();

  clearBtn.hidden = !query;

  let totalVisible = 0;

  document.querySelectorAll(".faq-section").forEach((section) => {
    const categoryMatches =
      activeCategory === "all" || section.dataset.category === activeCategory;
    let sectionVisible = 0;

    section.querySelectorAll(".faq-item").forEach((item) => {
      const text = item.textContent.toLowerCase();
      const searchMatches = !query || text.includes(query);
      const show = categoryMatches && searchMatches;
      item.classList.toggle("is-hidden", !show);
      if (show) {
        sectionVisible += 1;
        totalVisible += 1;
        if (query) item.open = true;
      }
    });

    section.classList.toggle("is-hidden", sectionVisible === 0);
  });

  if (!query) {
    status.hidden = true;
    status.textContent = "";
  } else {
    status.hidden = false;
    status.textContent =
      totalVisible === 0
        ? `No questions matched "${input.value.trim()}". Try another keyword.`
        : `Showing ${totalVisible} question(s) for "${input.value.trim()}".`;
  }
}

document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    activeCategory = pill.dataset.filter;
    document.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p === pill);
    });
    applyFaqFilters();
  });
});

document.getElementById("faq-search-input").addEventListener("input", applyFaqFilters);

document.getElementById("faq-clear-btn").addEventListener("click", () => {
  const input = document.getElementById("faq-search-input");
  input.value = "";
  input.focus();
  applyFaqFilters();
});

function setFaqLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (faqNavTranslations[lang][key]) {
      el.textContent = faqNavTranslations[lang][key];
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");
}

document.getElementById("btn-en").addEventListener("click", () => setFaqLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setFaqLanguage("ar"));