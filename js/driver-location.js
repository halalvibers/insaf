const locationTranslations = {
  en: {
    brandSub: "Road Accident Assistance",
    step1: "Safety Check",
    step2: "Location",
    step3: "Report",
    step4: "Information",
    step5: "Evidence",
    step6: "Summary",
    locTitle: "Enable Location",
    locCopy:
      'To help you and assist emergency services,<br />please allow INSAF to <strong class="highlight-blue">access your location</strong>.',
    privacyTitle: "Your location will only be used to:",
    privacyItem1: "Find the accident location",
    privacyItem2: "Send help if needed",
    openSettingsBtn: "Open Location Settings",
    orText: "OR",
    manualBtn: "Enter Location Manually",
    manualLabel: "Street, road, or landmark",
    manualPlaceholder: "e.g., KG 11 Ave near Nyagahinga, Kigali",
    saveManual: "Use Location",
    detectedLabel: "Detected Location",
    manualSourceLabel: "Manual Location",
    verifiedPill: "Ready",
    btnBack: "Back",
    btnContinue: "Continue",
    footerNote: "Your safety comes first. INSAF is here to help.",
    fetchingGps: "Detecting your current GPS location...",
    gpsUnsupported: "Geolocation is not supported here. Enter your location manually below.",
    gpsDenied: "Location permission was denied. You can enter the accident location manually.",
    manualRequired: "Please enter a street, road, or landmark before continuing."
  },
  ar: {
    brandSub: "مساعدة حوادث الطرق",
    step1: "فحص السلامة",
    step2: "الموقع",
    step3: "البلاغ",
    step4: "البيانات",
    step5: "الأدلة",
    step6: "الملخص",
    locTitle: "تفعيل الموقع",
    locCopy:
      'لمساعدتك ومساعدة خدمات الطوارئ،<br />يرجى السماح لـ INSAF بـ<strong class="highlight-blue">الوصول إلى موقعك</strong>.',
    privacyTitle: "سيتم استخدام موقعك فقط من أجل:",
    privacyItem1: "تحديد موقع الحادث",
    privacyItem2: "إرسال المساعدة عند الحاجة",
    openSettingsBtn: "فتح إعدادات الموقع",
    orText: "أو",
    manualBtn: "إدخال الموقع يدوياً",
    manualLabel: "الشارع أو الطريق أو أقرب معلم",
    manualPlaceholder: "مثال: طريق KG 11 بالقرب من نياغاهينغا، كيغالي",
    saveManual: "اعتماد الموقع",
    detectedLabel: "الموقع المحدد تلقائياً",
    manualSourceLabel: "الموقع اليدوي",
    verifiedPill: "جاهز",
    btnBack: "رجوع",
    btnContinue: "متابعة",
    footerNote: "سلامتك أولاً. إنصاف هنا لمساعدتك.",
    fetchingGps: "جارٍ تحديد إحداثيات GPS الحالية...",
    gpsUnsupported: "تحديد الموقع غير مدعوم هنا. يمكنك إدخال الموقع يدوياً.",
    gpsDenied: "تم رفض إذن الموقع. يمكنك إدخال موقع الحادث يدوياً.",
    manualRequired: "يرجى إدخال الشارع أو المعلم قبل المتابعة."
  }
};

let currentLocLang = "en";
let selectedLocation = null;

const continueBtn = document.getElementById("location-continue-btn");
const previewCard = document.getElementById("location-preview-card");
const previewSource = document.getElementById("preview-source-label");
const previewCoords = document.getElementById("preview-coords-text");
const mapIframe = document.getElementById("location-map-iframe");
const statusNote = document.getElementById("location-status");
const manualPanel = document.getElementById("manual-location-panel");
const manualToggle = document.getElementById("toggle-manual-btn");
const manualInput = document.getElementById("manual-address-input");

function setLocationLanguage(lang) {
  currentLocLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (locationTranslations[lang][key]) {
      el.innerHTML = locationTranslations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (locationTranslations[lang][key]) {
      el.placeholder = locationTranslations[lang][key];
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");

  if (selectedLocation) {
    renderLocationPreview(selectedLocation);
  }
}

function buildOsmEmbedUrl(lat, lon) {
  const delta = 0.008;
  const bbox = `${lon - delta},${lat - delta},${lon + delta},${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat},${lon}`;
}

function renderLocationPreview(loc) {
  const dict = locationTranslations[currentLocLang];
  previewCard.hidden = false;
  continueBtn.hidden = false;

  if (loc.mode === "gps") {
    previewSource.textContent = dict.detectedLabel;
    previewCoords.textContent = `${loc.lat.toFixed(5)}, ${loc.lng.toFixed(5)}`;
    mapIframe.src = buildOsmEmbedUrl(loc.lat, loc.lng);
  } else {
    previewSource.textContent = dict.manualSourceLabel;
    previewCoords.textContent = loc.address;
    mapIframe.src = buildOsmEmbedUrl(-1.9441, 30.0619);
  }
}

document.getElementById("btn-en").addEventListener("click", () => setLocationLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setLocationLanguage("ar"));

manualToggle.addEventListener("click", () => {
  const expanded = manualToggle.getAttribute("aria-expanded") === "true";
  manualToggle.setAttribute("aria-expanded", String(!expanded));
  manualPanel.hidden = expanded;
  if (!expanded) manualInput.focus();
});

document.getElementById("open-location-settings-btn").addEventListener("click", () => {
  const dict = locationTranslations[currentLocLang];
  statusNote.hidden = false;
  statusNote.classList.remove("is-warn");

  if (!navigator.geolocation) {
    statusNote.classList.add("is-warn");
    statusNote.textContent = dict.gpsUnsupported;
    manualPanel.hidden = false;
    manualToggle.setAttribute("aria-expanded", "true");
    return;
  }

  statusNote.textContent = dict.fetchingGps;

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      selectedLocation = {
        mode: "gps",
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      };
      statusNote.hidden = true;
      renderLocationPreview(selectedLocation);
    },
    () => {
      statusNote.classList.add("is-warn");
      statusNote.textContent = dict.gpsDenied;
      manualPanel.hidden = false;
      manualToggle.setAttribute("aria-expanded", "true");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});

document.getElementById("save-manual-btn").addEventListener("click", () => {
  const dict = locationTranslations[currentLocLang];
  const value = manualInput.value.trim();

  if (!value) {
    statusNote.hidden = false;
    statusNote.classList.add("is-warn");
    statusNote.textContent = dict.manualRequired;
    return;
  }

  selectedLocation = {
    mode: "manual",
    address: value
  };
  statusNote.hidden = true;
  renderLocationPreview(selectedLocation);
});

document.getElementById("location-back-btn").addEventListener("click", () => {
  window.location.href = "driver.html";
});

continueBtn.addEventListener("click", () => {
  if (!selectedLocation) return;
  sessionStorage.setItem("insafDriverLocation", JSON.stringify(selectedLocation));
  window.location.href = "driver-report.html";
});

// Restore previously saved location if user navigated back from Step 3
const saved = sessionStorage.getItem("insafDriverLocation");
if (saved) {
  try {
    selectedLocation = JSON.parse(saved);
    if (selectedLocation.mode === "manual") {
      manualInput.value = selectedLocation.address || "";
    }
    renderLocationPreview(selectedLocation);
  } catch {
    sessionStorage.removeItem("insafDriverLocation");
  }
}