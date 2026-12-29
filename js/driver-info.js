const infoTranslations = {
  en: {
    brandSub: "Road Accident Assistance",
    headerEmergency: "999 Emergency",
    step1: "Safety Check",
    step2: "Location",
    step3: "Report",
    step4: "Information",
    step5: "Evidence",
    step6: "Summary",
    infoTitle: "Driver & Vehicle Information",
    infoSubtitle: "Please provide your details and vehicle information.",
    driverSection: "Driver Information",
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "Enter your full name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "Enter your phone number",
    licenseLabel: "Driver's License Number",
    licensePlaceholder: "Enter your license number",
    vehicleSection: "Vehicle Information",
    plateLabel: "Vehicle Registration Number",
    platePlaceholder: "e.g., D 12345",
    insuranceLabel: "Insurance Provider",
    insurancePlaceholder: "Select your insurance provider",
    insEmirates: "Emirates Insurance",
    insSukoon: "Oman Insurance (Sukoon)",
    insAdnic: "ADNIC",
    insGig: "Gig Gulf",
    insPrime: "Prime Insurance",
    insSanlam: "Sanlam",
    insOther: "Other",
    policyLabel: "Insurance Policy Number",
    optionalTag: "(Optional)",
    policyPlaceholder: "Enter policy number",
    privacyNote:
      "Your information will be used only for the accident report and shared with authorized parties (e.g., police and insurance) to process the case.",
    caseLabel: "Case ID:",
    btnBack: "Back",
    btnContinue: "Continue",
    footerNote: "Your safety comes first. INSAF is here to help.",
    validationError: "Please fill in all required (*) driver and vehicle fields before continuing."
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
    infoTitle: "بيانات السائق والمركبة",
    infoSubtitle: "يرجى إدخال بياناتك الشخصية ومعلومات المركبة.",
    driverSection: "بيانات السائق",
    fullNameLabel: "الاسم الكامل",
    fullNamePlaceholder: "أدخل اسمك الكامل",
    phoneLabel: "رقم الهاتف",
    phonePlaceholder: "أدخل رقم هاتفك",
    licenseLabel: "رقم رخصة القيادة",
    licensePlaceholder: "أدخل رقم رخصة القيادة",
    vehicleSection: "بيانات المركبة",
    plateLabel: "رقم تسجيل المركبة",
    platePlaceholder: "مثال: D 12345",
    insuranceLabel: "شركة التأمين",
    insurancePlaceholder: "اختر شركة التأمين",
    insEmirates: "تأمين الإمارات",
    insSukoon: "سكون للتأمين",
    insAdnic: "أدنيك",
    insGig: "جي آي جي الخليج",
    insPrime: "برايم للتأمين",
    insSanlam: "سانلام",
    insOther: "أخرى",
    policyLabel: "رقم وثيقة التأمين",
    optionalTag: "(اختياري)",
    policyPlaceholder: "أدخل رقم الوثيقة",
    privacyNote:
      "ستُستخدم بياناتك فقط لإعداد بلاغ الحادث ومشاركتها مع الجهات المخولة (مثل الشرطة والتأمين) لمعالجة الحالة.",
    caseLabel: "رقم الملف:",
    btnBack: "رجوع",
    btnContinue: "متابعة",
    footerNote: "سلامتك أولاً. إنصاف هنا لمساعدتك.",
    validationError: "يرجى تعبئة جميع الحقول المطلوبة (*) للسائق والمركبة قبل المتابعة."
  }
};

let currentInfoLang = "en";

const fullNameInput = document.getElementById("full-name");
const countryCodeSelect = document.getElementById("country-code");
const phoneInput = document.getElementById("phone-number");
const licenseInput = document.getElementById("license-number");
const plateInput = document.getElementById("plate-number");
const insuranceSelect = document.getElementById("insurance-provider");
const policyInput = document.getElementById("policy-number");
const statusNote = document.getElementById("info-status");
const caseIdDisplay = document.getElementById("case-id-display");

function getOrCreateCaseId() {
  let id = sessionStorage.getItem("insafCaseId");
  if (!id) {
    const suffix = Math.floor(100000 + Math.random() * 900000);
    id = `INSAF-${new Date().getFullYear()}-${suffix}`;
    sessionStorage.setItem("insafCaseId", id);
  }
  return id;
}

caseIdDisplay.textContent = getOrCreateCaseId();

function setInfoLanguage(lang) {
  currentInfoLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (infoTranslations[lang][key]) {
      el.textContent = infoTranslations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (infoTranslations[lang][key]) {
      el.placeholder = infoTranslations[lang][key];
    }
  });

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ar").classList.toggle("active", lang === "ar");
}

document.getElementById("btn-en").addEventListener("click", () => setInfoLanguage("en"));
document.getElementById("btn-ar").addEventListener("click", () => setInfoLanguage("ar"));

function validateRequiredFields() {
  const requiredControls = [
    fullNameInput,
    phoneInput,
    licenseInput,
    plateInput,
    insuranceSelect
  ];

  let allValid = true;

  requiredControls.forEach((ctrl) => {
    const group = ctrl.closest(".field-group");
    const valid = Boolean(ctrl.value && ctrl.value.trim());
    group.classList.toggle("is-invalid", !valid);
    if (!valid) allValid = false;
  });

  return allValid;
}

document.querySelectorAll(".field-input, .field-select").forEach((ctrl) => {
  ctrl.addEventListener("input", () => {
    ctrl.closest(".field-group")?.classList.remove("is-invalid");
  });
  ctrl.addEventListener("change", () => {
    ctrl.closest(".field-group")?.classList.remove("is-invalid");
  });
});

document.getElementById("info-back-btn").addEventListener("click", () => {
  window.location.href = "driver-report.html";
});

document.getElementById("info-continue-btn").addEventListener("click", () => {
  const dict = infoTranslations[currentInfoLang];

  if (!validateRequiredFields()) {
    statusNote.hidden = false;
    statusNote.textContent = dict.validationError;
    return;
  }

  statusNote.hidden = true;
  const payload = {
    caseId: getOrCreateCaseId(),
    driver: {
      fullName: fullNameInput.value.trim(),
      countryCode: countryCodeSelect.value,
      phoneNumber: phoneInput.value.trim(),
      licenseNumber: licenseInput.value.trim()
    },
    vehicle: {
      registrationNumber: plateInput.value.trim(),
      insuranceProvider: insuranceSelect.value,
      policyNumber: policyInput.value.trim() || null
    },
    savedAt: new Date().toISOString()
  };

  sessionStorage.setItem("insafDriverInfo", JSON.stringify(payload));
  window.location.href = "driver-evidence.html";
});

// Restore saved values if returning from Step 5
const savedInfo = sessionStorage.getItem("insafDriverInfo");
if (savedInfo) {
  try {
    const parsed = JSON.parse(savedInfo);
    if (parsed.driver) {
      fullNameInput.value = parsed.driver.fullName || "";
      if (parsed.driver.countryCode) countryCodeSelect.value = parsed.driver.countryCode;
      phoneInput.value = parsed.driver.phoneNumber || "";
      licenseInput.value = parsed.driver.licenseNumber || "";
    }
    if (parsed.vehicle) {
      plateInput.value = parsed.vehicle.registrationNumber || "";
      insuranceSelect.value = parsed.vehicle.insuranceProvider || "";
      policyInput.value = parsed.vehicle.policyNumber || "";
    }
  } catch {
    sessionStorage.removeItem("insafDriverInfo");
  }
}