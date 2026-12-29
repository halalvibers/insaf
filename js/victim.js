const translations = {
  en: {
    tagline: "Justice. Fairness. Impartiality.",
    navHome: "Home",
    navAbout: "About",
    navHelp: "Help",
    signIn: "Sign In",
    iam: "I am a",
    victim: "Victim",
    sidebarDesc: "We are here to help you get immediate assistance.",
    ecLabel: "Emergency Call",
    ecSub: "in the UAE and worldwide",
    mainTitle: "Allow Location Access",
    mainSubtitle:
      "To help you get emergency assistance and find the nearest help, please allow Insaf to access your location.",
    feat1: "Send help to your location",
    feat2: "Find nearby emergency services",
    feat3: "Keep you safe and informed",
    allowBtn: "Allow Location Access",
    notNowBtn: "Not Now",
    infoNote: "You can change this anytime in your browser settings.",
    locRequesting: "Requesting your location...",
    locSuccess: "Location captured! Coordinates: ",
    locDenied:
      "Location access was denied. You can still call 999 immediately or enable location in your browser settings.",
    locUnsupported: "Geolocation is not supported by your browser.",
    notNowMsg: "No problem. Returning to the home page..."
  },
  ar: {
    tagline: "العدل. الإنصاف. الحياد.",
    navHome: "الرئيسية",
    navAbout: "عن إنصاف",
    navHelp: "المساعدة",
    signIn: "تسجيل الدخول",
    iam: "أنا",
    victim: "متضرر",
    sidebarDesc: "نحن هنا لمساعدتك في الحصول على المساعدة الفورية.",
    ecLabel: "مكالمة طوارئ",
    ecSub: "في الإمارات وحول العالم",
    mainTitle: "السماح بالوصول إلى الموقع",
    mainSubtitle:
      "لمساعدتك في الحصول على المساعدة الطارئة والعثور على أقرب جهة إنقاذ، يرجى السماح لإنصاف بالوصول إلى موقعك.",
    feat1: "إرسال المساعدة إلى موقعك",
    feat2: "العثور على خدمات الطوارئ القريبة",
    feat3: "إبقاؤك آمناً ومطلعاً",
    allowBtn: "السماح بالوصول إلى الموقع",
    notNowBtn: "ليس الآن",
    infoNote: "يمكنك تغيير هذا الإعداد في أي وقت من إعدادات المتصفح.",
    locRequesting: "جارٍ طلب موقعك...",
    locSuccess: "تم تحديد موقعك بنجاح! الإحداثيات: ",
    locDenied:
      "تم رفض الوصول إلى الموقع. يمكنك الاتصال بالرقم 999 فوراً أو تفعيل الموقع من إعدادات المتصفح.",
    locUnsupported: "المتصفح الخاص بك لا يدعم تحديد الموقع الجغرافي.",
    notNowMsg: "لا بأس. جارٍ العودة إلى الصفحة الرئيسية..."
  }
};

let currentLang = "en";

function setLanguage(lang) {
  currentLang = lang;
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

const statusBox = document.getElementById("location-status");
const allowBtn = document.getElementById("btn-allow-location");
const notNowBtn = document.getElementById("btn-not-now");

function showStatus(message, type) {
  statusBox.textContent = message;
  statusBox.className = `status-box ${type}`;
  statusBox.hidden = false;
}

allowBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showStatus(translations[currentLang].locUnsupported, "error");
    return;
  }

  allowBtn.disabled = true;
  showStatus(translations[currentLang].locRequesting, "loading");

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude.toFixed(5);
      const lng = position.coords.longitude.toFixed(5);
      sessionStorage.setItem("insaf_user_lat", lat);
      sessionStorage.setItem("insaf_user_lng", lng);

      showStatus(`${translations[currentLang].locSuccess}${lat}, ${lng}`, "success");
      allowBtn.disabled = false;
    },
    () => {
      showStatus(translations[currentLang].locDenied, "error");
      allowBtn.disabled = false;
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});

notNowBtn.addEventListener("click", () => {
  showStatus(translations[currentLang].notNowMsg, "loading");
  setTimeout(() => {
    window.location.href = "index.html";
  }, 600);
});