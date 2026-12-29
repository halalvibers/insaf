const witnessTranslations = {
  en: {
    brandSub: "Road Accident Assistance",
    navBack: "Back",
    navHelp: "Help",
    locTitle: "Enable Location",
    locSubtitle: "Please allow location access to help you and the victim faster.",
    locCallout: "Location is required to find the accident<br/>and send emergency assistance.",
    openLocBtn: "Open Location Settings",
    accTitle: "What happened in the accident?",
    accSubtitle: "Select the type of accident to get immediate help.",
    typeVehicle: "Vehicle hit another vehicle",
    typeHuman: "Vehicle hit a human",
    typeObject: "Vehicle hit an object",
    callEmergency: "Call Emergency",
    safetyFooter: "Your safety is our priority. Help is on the way.",
    locUnsupported: "Geolocation is not supported by this browser.",
    locFetching: "Requesting your GPS coordinates...",
    locSuccess: (lat, lng) => `Location enabled: ${lat}, ${lng}`,
    locDenied:
      "Location permission was denied. Enable it in your browser settings to share coordinates.",
    dispatchMsg: (label) =>
      `Emergency dispatch selected for: ${label}. Calling 999...`
  },
  ar: {
    brandSub: "مساعدة حوادث الطرق",
    navBack: "رجوع",
    navHelp: "المساعدة",
    locTitle: "تفعيل الموقع",
    locSubtitle: "يرجى السماح بالوصول إلى الموقع لمساعدتك ومساعدة المصاب بشكل أسرع.",
    locCallout: "الموقع مطلوب لتحديد مكان الحادث<br/>وإرسال المساعدة الطارئة.",
    openLocBtn: "فتح إعدادات الموقع",
    accTitle: "ماذا حدث في الحادث؟",
    accSubtitle: "اختر نوع الحادث للحصول على مساعدة فورية.",
    typeVehicle: "اصطدام مركبة بمركبة أخرى",
    typeHuman: "اصطدام مركبة بشخص",
    typeObject: "اصطدام مركبة بجسم ثابت",
    callEmergency: "اتصل بالطوارئ",
    safetyFooter: "سلامتك أولويتنا. المساعدة في الطريق.",
    locUnsupported: "المتصفح لا يدعم تحديد الموقع الجغرافي.",
    locFetching: "جارٍ طلب إحداثيات GPS...",
    locSuccess: (lat, lng) => `تم تفعيل الموقع: ${lat}, ${lng}`,
    locDenied:
      "تم رفض إذن الموقع. يرجى تفعيله من إعدادات المتصفح.",
    dispatchMsg: (label) =>
      `تم اختيار الطوارئ لـ: ${label}. جارٍ الاتصال بـ 999...`
  }
};

let currentWitnessLang = "en";
let latestCoords = null;

function setWitnessLanguage(lang) {
  const dict = witnessTranslations[lang] || witnessTranslations.en;
  currentWitnessLang = lang in witnessTranslations ? lang : "en";

  document.documentElement.lang = currentWitnessLang;
  document.documentElement.dir = currentWitnessLang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(dict, key) && typeof dict[key] === "string") {
      el.innerHTML = dict[key];
    }
  });

  document.getElementById("btn-en")?.classList.toggle("active", currentWitnessLang === "en");
  document.getElementById("btn-ar")?.classList.toggle("active", currentWitnessLang === "ar");

  const locStatus = document.getElementById("location-status");
  if (locStatus && !locStatus.hidden && latestCoords) {
    locStatus.textContent = dict.locSuccess(latestCoords.lat, latestCoords.lng);
  }
}

document.getElementById("btn-en")?.addEventListener("click", () => setWitnessLanguage("en"));
document.getElementById("btn-ar")?.addEventListener("click", () => setWitnessLanguage("ar"));

const backBtn = document.getElementById("witness-back-btn");
if (backBtn) {
  backBtn.addEventListener("click", () => {
    let sameOriginReferrer = false;
    if (document.referrer) {
      try {
        sameOriginReferrer =
          new URL(document.referrer).origin === window.location.origin;
      } catch {
        sameOriginReferrer = false;
      }
    }

    if (window.history.length > 1 && sameOriginReferrer) {
      window.history.back();
    } else {
      window.location.href = "index.html";
    }
  });
}

const openLocBtn = document.getElementById("open-location-btn");
if (openLocBtn) {
  openLocBtn.addEventListener("click", () => {
    const status = document.getElementById("location-status");
    const dict = witnessTranslations[currentWitnessLang];
    if (!status) return;

    status.hidden = false;
    status.classList.remove("is-alert");

    if (!navigator.geolocation) {
      status.classList.add("is-alert");
      status.textContent = dict.locUnsupported;
      return;
    }

    status.textContent = dict.locFetching;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        latestCoords = {
          lat: pos.coords.latitude.toFixed(5),
          lng: pos.coords.longitude.toFixed(5)
        };
        status.textContent = witnessTranslations[currentWitnessLang].locSuccess(
          latestCoords.lat,
          latestCoords.lng
        );
      },
      () => {
        status.classList.add("is-alert");
        status.textContent = witnessTranslations[currentWitnessLang].locDenied;
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

document.querySelectorAll(".emergency-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".scenario-card");
    document
      .querySelectorAll(".scenario-card")
      .forEach((c) => c.classList.remove("is-selected"));
    if (card) card.classList.add("is-selected");

    const label = card?.querySelector("h3")?.textContent.trim() || "";
    const status = document.getElementById("dispatch-status");
    if (!status) return;

    status.hidden = false;
    status.classList.add("is-alert");
    status.textContent = witnessTranslations[currentWitnessLang].dispatchMsg(label);
  });
});