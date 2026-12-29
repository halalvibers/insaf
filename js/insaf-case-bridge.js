(function () {
  const DEFAULT_CASE_ID = "INSAF-2026-DEMO";

  const DRAFT_KEYS = [
    "insafSubmittedCase",
    "insafDraftCase",
    "insafAccidentDraft",
    "insafCaseDraft"
  ];

  const DRIVER_B_KEYS = [
    "insafDriverBCase",
    "insafDriverBSubmission",
    "insafDriverBDraft",
    "insafPartyB"
  ];

  function isReservedKey(key) {
    if (!key) return true;
    return (
      key.startsWith("insafDriverB:") ||
      key.startsWith("insafWorkflow:") ||
      key.startsWith("insafLastSync:") ||
      key === "insaf_active_case" ||
      DRIVER_B_KEYS.includes(key)
    );
  }

   function resolveApiBase() {
    const { hostname, port, origin } = window.location;
    // Local testing: Live Server on port 5500 talks to the backend on port 8000.
    if ((hostname === "127.0.0.1" || hostname === "localhost") && port === "5500") {
      return "http://127.0.0.1:8000";
    }
    // Hosted site: the backend is on the same address as the page.
    return origin.replace(/\/+$/, "");
  }

  function readStorage(storage, key) {
    if (!storage) return null;
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function resolveCaseId(rec) {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = (params.get("case") || "").trim();
    if (fromQuery) return fromQuery;

    const caseEl = document.querySelector("#submitted-case-id, #case-id, [data-case-id]");
    const fromDom = caseEl && caseEl.textContent ? caseEl.textContent.trim() : "";
    if (fromDom && fromDom !== "Not provided" && fromDom !== "—") return fromDom;

    const fromSession = (sessionStorage.getItem("insaf_active_case") || "").trim();
    if (fromSession) return fromSession;

    const fromLocal = (localStorage.getItem("insaf_active_case") || "").trim();
    if (fromLocal) return fromLocal;

    const fromRec = rec && (rec.caseId || rec.id) ? String(rec.caseId || rec.id).trim() : "";
    return fromRec || DEFAULT_CASE_ID;
  }

  function persistActiveCaseId(caseId) {
    if (!caseId) return;
    try {
      sessionStorage.setItem("insaf_active_case", caseId);
      localStorage.setItem("insaf_active_case", caseId);
    } catch {
      // Ignore storage restrictions
    }
  }

  // True only if the record contains real Driver A details.
  function hasDriverAData(rec) {
    if (!rec || typeof rec !== "object") return false;
    const d = rec.driverInfo || {};
    const v = rec.vehicleInfo || {};
    return Boolean(
      d.driverName || d.fullName || d.phone ||
      v.plate || v.insuranceProvider ||
      rec.driverName || rec.fullName || rec.driverPhone || rec.vehicleReg
    );
  }

  // Converts every saved shape (nested or flat) into one nested shape.
  function toNestedRecord(rec) {
    if (!rec || typeof rec !== "object") return null;
    const d = rec.driverInfo || {};
    const v = rec.vehicleInfo || {};
    return {
      ...rec,
      caseId: rec.caseId || "",
      driverInfo: {
        driverName: d.driverName || rec.driverName || rec.fullName || rec.name || "",
        phone: d.phone || rec.driverPhone || rec.phone || "",
        licenseNumber: d.licenseNumber || rec.licenceNumber || rec.licenseNumber || rec.license || ""
      },
      vehicleInfo: {
        plate: v.plate || rec.vehicleReg || rec.plate || "",
        insuranceProvider: v.insuranceProvider || rec.insuranceProvider || rec.insurance || "",
        policyNumber: v.policyNumber || rec.policyNumber || rec.policy || ""
      },
      statement: rec.statement || rec.driverStatement || rec.narrative || "",
      evidenceCount: Number(rec.evidenceCount ?? rec.evidence_count ?? 0) || 0
    };
  }

  // Finds Driver A's details. Checks the Driver A page's reader first,
  // then the storage keys the Driver A form writes.
  function collectDriverRecord() {
    try {
      if (window.INSAF_DRIVER_A && typeof window.INSAF_DRIVER_A.read === "function") {
        const fromReader = toNestedRecord(window.INSAF_DRIVER_A.read());
        if (hasDriverAData(fromReader)) return fromReader;
      }
    } catch {
      // Ignore reader errors and try storage
    }

    const preferredKeys = ["insafDriverInfo", ...DRAFT_KEYS];
    for (const store of [sessionStorage, localStorage]) {
      for (const key of preferredKeys) {
        const rec = toNestedRecord(readStorage(store, key));
        if (hasDriverAData(rec)) return rec;
      }
      try {
        for (let i = 0; i < store.length; i += 1) {
          const k = store.key(i);
          if (!k || !k.startsWith("insaf") || isReservedKey(k)) continue;
          const rec = toNestedRecord(readStorage(store, k));
          if (hasDriverAData(rec)) return rec;
        }
      } catch {
        // Ignore storage enumeration errors
      }
    }
    return null;
  }

  function collectDriverBRecord(explicitCaseId) {
    const targetCaseId = explicitCaseId || resolveCaseId(collectDriverRecord());
    const keys = [
      `insafDriverB:${targetCaseId}`,
      "insafDriverB:latest",
      ...DRIVER_B_KEYS
    ];

    for (const store of [localStorage, sessionStorage]) {
      for (const key of keys) {
        const rec = readStorage(store, key);
        if (!rec || typeof rec !== "object") continue;
        if (rec.caseId && targetCaseId && rec.caseId !== targetCaseId && key !== "insafDriverB:latest") {
          continue;
        }
        const hasIdentity = Boolean(
          rec.driverInfo ||
          rec.name ||
          rec.fullName ||
          rec.driverName ||
          rec.plate ||
          rec.statement
        );
        if (!hasIdentity) continue;

        const mediaCount =
          rec.evidenceCount ??
          rec.evidence_count ??
          (Number(rec.realMediaCount || 0) + (rec.demoMediaIncluded ? 1 : 0));

        return {
          ...rec,
          driverInfo: rec.driverInfo || {
            driverName: rec.name || rec.fullName || rec.driverName || "",
            phone: rec.phone || rec.phoneNumber || "",
            licenseNumber: rec.licenseNumber || rec.license || ""
          },
          vehicleInfo: rec.vehicleInfo || {
            plate: rec.plate || rec.registration || "",
            insuranceProvider: rec.insuranceProvider || rec.insurance || "",
            policyNumber: rec.policyNumber || rec.policy || ""
          },
          evidenceCount: Number(mediaCount) || 0
        };
      }
    }
    return null;
  }

  function normalizeDriver(rec) {
    if (!rec) return null;
    const d = rec.driverInfo || rec.driver || rec;
    const v = rec.vehicleInfo || rec.vehicle || rec;
    return {
      caseId: rec.caseId || rec.id || "",
      fullName: (d.fullName || d.driverName || d.name || rec.name || "").trim(),
      phone: (d.phone || d.phoneNumber || rec.phone || "").trim(),
      email: (d.email || rec.email || "").trim(),
      license: (d.licenseNumber || d.license || d.licence || "").trim(),
      plate: (v.plate || v.registration || v.vehicleRegistration || rec.plate || "").trim(),
      insurance: (v.insuranceProvider || v.insurance || rec.insurance || "").trim(),
      policy: (v.policyNumber || v.policy || rec.policy || "").trim(),
      language: rec.language === "ar" || document.documentElement.dir === "rtl" ? "ar" : "en",
      locationText: (rec.locationText || rec.location || "").trim(),
      statement: (rec.statement || rec.narrative || "").trim(),
      decision: rec.decision || "",
      evidenceCount: Number(rec.evidenceCount ?? rec.evidence_count ?? 0) || 0,
      submittedAt: rec.submittedAt || new Date().toISOString(),
      isSimulatedDemo: rec.isSimulatedDemo !== false
    };
  }

  // Maps any decision text to the backend's "approve" or "decline".
  function normalizeDecision(raw) {
    const val = String(raw || "").trim().toLowerCase();
    if (val.startsWith("approve")) return "approve";
    if (val.startsWith("decline")) return "decline";
    return "";
  }

  function readDomDecisions() {
    const badgeA = document.getElementById("agree-a-badge");
    const badgeB = document.getElementById("agree-b-badge");
    if (badgeA || badgeB) {
      return {
        driver_a: normalizeDecision(badgeA ? badgeA.textContent : ""),
        driver_b: normalizeDecision(badgeB ? badgeB.textContent : "")
      };
    }
    return { driver_a: "", driver_b: "" };
  }

  // The statement holds only the person's own words. Decisions go to the
  // /decision endpoint and are never appended to the statement.
  function toPartyPayload(role, rec, fallbackName) {
    const info = normalizeDriver(rec);
    const statement = ((info && info.statement) || "")
      .replace(/\s*\|\s*Decision:\s*(approve|decline)\s*$/i, "")
      .trim();

    return {
      role,
      full_name: (info && info.fullName) || fallbackName,
      phone: (info && info.phone) || null,
      email: (info && info.email) || null,
      plate_number: (info && info.plate) || null,
      insurer_name: (info && info.insurance) || null,
      policy_number: (info && info.policy) || null,
      language: info ? info.language : document.documentElement.dir === "rtl" ? "ar" : "en",
      location_text: (info && info.locationText) || null,
      statement: statement || `Submitted via INSAF web wizard (${role}).`,
      evidence_count: info ? info.evidenceCount : 0
    };
  }

  async function postParty(apiBase, caseId, payload) {
    const res = await fetch(`${apiBase}/api/cases/${encodeURIComponent(caseId)}/parties`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Party sync failed (${payload.role}): HTTP ${res.status} ${text}`.trim());
    }
    return res.json();
  }

  async function postDecision(apiBase, caseId, role, decision) {
    const norm = normalizeDecision(decision);
    if (!norm) return null;
    const res = await fetch(`${apiBase}/api/cases/${encodeURIComponent(caseId)}/decision`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, decision: norm })
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Decision sync failed (${role}): HTTP ${res.status} ${text}`.trim());
    }
    return res.json();
  }

  // Remembers what was last saved successfully for this case, so unchanged
  // data is not posted again on every page load or refresh.
  function lastSyncKey(caseId) {
    return `insafLastSync:${caseId}`;
  }

  function readLastSignature(caseId) {
    try {
      return localStorage.getItem(lastSyncKey(caseId)) || "";
    } catch {
      return "";
    }
  }

  function writeLastSignature(caseId, signature) {
    try {
      localStorage.setItem(lastSyncKey(caseId), signature);
    } catch {
      // Ignore storage restrictions
    }
  }

  function refreshFromServer() {
    if (window.INSAF_AGENT_CLIENT && typeof window.INSAF_AGENT_CLIENT.runBackendAnalysis === "function") {
      return window.INSAF_AGENT_CLIENT.runBackendAnalysis(false, { skipSync: true });
    }
    return Promise.resolve();
  }

  
  let syncInFlight = null;

  async function syncCaseToBackend(options = {}) {
    if (window.location.protocol === "file:") {
      return { skipped: true, reason: "file_origin" };
    }
    if (syncInFlight) return syncInFlight;

    const recA = collectDriverRecord();
    const recB = collectDriverBRecord(resolveCaseId(recA));
    const caseId = resolveCaseId(recA || recB);
    const domDecisions = readDomDecisions();
    const payloadA = recA ? toPartyPayload("driver_a", recA, "Driver A") : null;
    const payloadB = recB || domDecisions.driver_b
      ? toPartyPayload("driver_b", recB, "Driver B")
      : null;

    const signature = JSON.stringify({
      caseId,
      payloadA,
      payloadB,
      decisionA: domDecisions.driver_a,
      decisionB: domDecisions.driver_b
    });
    const force = options.force === true;
    const changed = force || signature !== readLastSignature(caseId);

    syncInFlight = (async () => {
      const apiBase = resolveApiBase();
      persistActiveCaseId(caseId);

      const results = { caseId, apiBase, driverA: null, driverB: null, errors: [], changed };

      if (!recA) {
        results.errors.push("Driver A details were not found in this browser. Fill in the Driver A form again.");
      }

      if (changed) {
        if (recA) {
          try {
            results.driverA = await postParty(apiBase, caseId, payloadA);
            if (domDecisions.driver_a) {
              await postDecision(apiBase, caseId, "driver_a", domDecisions.driver_a);
            }
          } catch (err) {
            results.errors.push(err.message);
          }
        }

        if (payloadB) {
          try {
            results.driverB = await postParty(apiBase, caseId, payloadB);
            if (domDecisions.driver_b) {
              await postDecision(apiBase, caseId, "driver_b", domDecisions.driver_b);
            }
          } catch (err) {
            results.errors.push(err.message);
          }
        }

        // Save the signature only when everything was accepted, so failed
        // syncs are retried on the next load.
        if (results.errors.length === 0) {
          writeLastSignature(caseId, signature);
        }
      }

      if (results.errors.length) {
        results.error = results.errors.join(" ; ");
        console.warn("INSAF sync problem:", results.errors);
      }
      window.INSAF_LAST_SYNC = results;

      const agent = window.INSAF_AGENT_CLIENT;
      const bothPresent = Boolean(payloadA && payloadB);
      const analyzeNow =
        options.runAnalysis === true ||
        (changed && bothPresent && results.errors.length === 0);

      if (agent && typeof agent.runBackendAnalysis === "function") {
        // Runs the agent (POST analyze) only when the case changed.
        // Otherwise it just reads the saved result (GET).
        await agent.runBackendAnalysis(analyzeNow);
      }

      return results;
    })();

    try {
      return await syncInFlight;
    } finally {
      syncInFlight = null;
    }
  }
   

  function hydrateSummaryPage() {
    const raw = collectDriverRecord();
    const info = normalizeDriver(raw);
    if (!info) return;

    const setIfPlaceholder = (selector, value) => {
      if (!value) return;
      document.querySelectorAll(selector).forEach((el) => {
        const txt = el.textContent.trim();
        if (!txt || txt === "Not provided" || txt === "John Doe") {
          el.textContent = value;
        }
      });
    };

    setIfPlaceholder("[data-summary='fullName'], #summary-full-name", info.fullName);
    setIfPlaceholder("[data-summary='phone'], #summary-phone", info.phone);
    setIfPlaceholder("[data-summary='license'], #summary-license", info.license);
    setIfPlaceholder("[data-summary='plate'], #summary-plate", info.plate);
    setIfPlaceholder("[data-summary='insurance'], #summary-insurance", info.insurance);
    setIfPlaceholder("[data-summary='policy'], #summary-policy", info.policy);
  }

  window.INSAF_BRIDGE = {
    resolveApiBase,
    collectDriverRecord,
    collectDriverBRecord,
    normalizeDriver,
    normalizeDecision,
    resolveCaseId,
    syncCaseToBackend
  };

  document.addEventListener("DOMContentLoaded", () => {
    hydrateSummaryPage();

    const recA = collectDriverRecord();
    persistActiveCaseId(resolveCaseId(recA || collectDriverBRecord()));

    if (window.location.pathname.endsWith("driver-submitted.html")) {
      void syncCaseToBackend({ runAnalysis: false });
    }
  });
})();