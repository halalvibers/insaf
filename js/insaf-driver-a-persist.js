(() => {
  const INFO_KEY = "insafDriverInfo";
  const SUBMITTED_KEY = "insafSubmittedCase";

  const readJson = (store, key) => {
    try {
      const raw = store?.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const writeBoth = (key, value) => {
    const raw = JSON.stringify(value);
    try { sessionStorage.setItem(key, raw); } catch {}
    try { localStorage.setItem(key, raw); } catch {}
  };

  const getCaseId = () => {
    const q = new URLSearchParams(location.search).get("case");
    const el = document.querySelector("#case-id-display, #case-id-value, #submitted-case-id");
    const txt = el?.textContent?.trim() || "";
    const match = txt.match(/INSAF-\d{4}-[\w-]+/i);
    return (
      q ||
      (match ? match[0] : "") ||
      sessionStorage.getItem("insafDraftCaseId") ||
      localStorage.getItem("insafDraftCaseId") ||
      "INSAF-2026-DEMO"
    );
  };

  const readStep4Fields = () => {
    const nameEl = document.getElementById("full-name");
    const codeEl = document.getElementById("country-code");
    const phoneEl = document.getElementById("phone-number");
    const licEl = document.getElementById("license-number");
    const plateEl = document.getElementById("plate-number");
    const insEl = document.getElementById("insurance-provider");
    const polEl = document.getElementById("policy-number");

    if (!nameEl && !phoneEl && !licEl && !plateEl && !insEl && !polEl) return null;

    const code = (codeEl?.value || "").trim();
    const rawPhone = (phoneEl?.value || "").trim();
    const phone = rawPhone && code && !rawPhone.startsWith("+") ? `${code} ${rawPhone}` : rawPhone;

    return {
      driverName: (nameEl?.value || "").trim(),
      driverPhone: phone,
      licenceNumber: (licEl?.value || "").trim(),
      vehicleReg: (plateEl?.value || "").trim(),
      insuranceProvider: (insEl?.value || "").trim(),
      policyNumber: (polEl?.value || "").trim()
    };
  };

  const loadInfo = () => {
    const direct = readJson(sessionStorage, INFO_KEY) || readJson(localStorage, INFO_KEY);
    if (direct && (direct.driverName || direct.driverPhone || direct.licenceNumber || direct.vehicleReg || direct.insuranceProvider || direct.policyNumber)) {
      return direct;
    }
    const sub = readJson(sessionStorage, SUBMITTED_KEY) || readJson(localStorage, SUBMITTED_KEY);
    const d = sub?.driverInfo || {};
    const v = sub?.vehicleInfo || {};
    return {
      driverName: d.driverName || "",
      driverPhone: d.phone || "",
      licenceNumber: d.licenseNumber || "",
      vehicleReg: v.plate || "",
      insuranceProvider: v.insuranceProvider || "",
      policyNumber: v.policyNumber || ""
    };
  };

  const saveStep4 = () => {
    const dom = readStep4Fields();
    if (!dom) return;

    const prev = loadInfo();
    const merged = {
      driverName: dom.driverName || prev.driverName || "",
      driverPhone: dom.driverPhone || prev.driverPhone || "",
      licenceNumber: dom.licenceNumber || prev.licenceNumber || "",
      vehicleReg: dom.vehicleReg || prev.vehicleReg || "",
      insuranceProvider: dom.insuranceProvider || prev.insuranceProvider || "",
      policyNumber: dom.policyNumber || prev.policyNumber || ""
    };

    writeBoth(INFO_KEY, merged);

    const caseId = getCaseId();
    const prevSub = readJson(sessionStorage, SUBMITTED_KEY) || readJson(localStorage, SUBMITTED_KEY) || {};
    const submission = {
      ...prevSub,
      caseId,
      submittedAt: prevSub.submittedAt || new Date().toISOString(),
      isSimulatedDemo: prevSub.isSimulatedDemo !== false,
      driverInfo: {
        driverName: merged.driverName,
        phone: merged.driverPhone,
        licenseNumber: merged.licenceNumber
      },
      vehicleInfo: {
        plate: merged.vehicleReg,
        insuranceProvider: merged.insuranceProvider,
        policyNumber: merged.policyNumber
      }
    };
    writeBoth(SUBMITTED_KEY, submission);
  };

  const hydrateSummary = () => {
    const info = loadInfo();
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el && val && val.trim()) el.textContent = val.trim();
    };
    set("summary-driver-name", info.driverName);
    set("summary-driver-phone", info.driverPhone);
    set("summary-driver-licence", info.licenceNumber);
    set("summary-vehicle-reg", info.vehicleReg);
    set("summary-vehicle-insurer", info.insuranceProvider);
    set("summary-vehicle-policy", info.policyNumber);
  };

  window.INSAF_DRIVER_A = {
    read: () => {
      const info = loadInfo();
      const sub = readJson(sessionStorage, SUBMITTED_KEY) || readJson(localStorage, SUBMITTED_KEY) || {};
      return {
        caseId: sub.caseId || getCaseId(),
        submittedAt: sub.submittedAt || new Date().toISOString(),
        isSimulatedDemo: sub.isSimulatedDemo !== false,
        driverInfo: {
          driverName: info.driverName,
          phone: info.driverPhone,
          licenseNumber: info.licenceNumber
        },
        vehicleInfo: {
          plate: info.vehicleReg,
          insuranceProvider: info.insuranceProvider,
          policyNumber: info.policyNumber
        },
        statement: sub.driverStatement || sub.statement || ""
      };
    },
    save: saveStep4,
    hydrate: hydrateSummary
  };

  document.addEventListener("DOMContentLoaded", () => {
    saveStep4();
    hydrateSummary();
    document.addEventListener("input", saveStep4, true);
    document.addEventListener("change", saveStep4, true);
    document.addEventListener("submit", saveStep4, true);
    window.addEventListener("pagehide", saveStep4);
  });
})();