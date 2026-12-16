/* ==========================================================================
   Azubi Pro Studio V5.0 — Smart Merge & Private GitHub Gist Cloud Sync Engine
   - Zero Backend, 100% Private (Token lives ONLY in localStorage)
   - 100% Backwards-Compatible with STORE_KEY = "bbs_gut_lf1_skwil_pro_v2"
   ========================================================================== */
(function (root) {
  "use strict";

  const CLOUD_CFG_KEY = "azubi_pro_cloud_sync_cfg_v1";
  const GIST_FILENAME = "azubi_pro_studio_sync.json";
  const GIST_DESCRIPTION = "Azubi Pro Studio — Private Study Progress Sync";
  const GITHUB_API = "https://api.github.com";

  // ===================== SAFE OBJECT HELPERS =====================
  function isObj(x) {
    return !!x && typeof x === "object" && !Array.isArray(x);
  }
  function num(v, fallback) {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  function mergeAnswerMap(localMap, remoteMap, mode) {
    const L = isObj(localMap) ? localMap : {};
    const R = isObj(remoteMap) ? remoteMap : {};
    const keys = new Set([...Object.keys(L), ...Object.keys(R)]);
    const out = {};

    keys.forEach((k) => {
      const a = L[k];
      const b = R[k];
      if (!a) { out[k] = { ...b }; return; }
      if (!b) { out[k] = { ...a }; return; }

      const aOk = !!a.ok;
      const bOk = !!b.ok;
      const aTs = num(a.ts, 0);
      const bTs = num(b.ts, 0);

      let winner;
      if (aOk !== bOk) {
        // Never destroy a solved question unless explicitly overwritten
        winner = aOk ? { ...a } : { ...b };
      } else {
        winner = bTs > aTs ? { ...b } : { ...a };
      }

      if (mode === "open") {
        // Preserve non-empty written text and highest keyword score
        const aTxt = String(a.txt || "");
        const bTxt = String(b.txt || "");
        if (!winner.txt) winner.txt = aTxt.length >= bTxt.length ? aTxt : bTxt;
        else if (bTs > aTs && bTxt) winner.txt = bTxt;
        const maxKw = Math.max(num(a.kwScore, -1), num(b.kwScore, -1));
        if (maxKw >= 0) winner.kwScore = maxKw;
      }

      const maxTs = Math.max(aTs, bTs);
      if (maxTs > 0) winner.ts = maxTs;
      out[k] = winner;
    });

    return out;
  }

  function mergeMasteryMap(localMap, remoteMap) {
    const L = isObj(localMap) ? localMap : {};
    const R = isObj(remoteMap) ? remoteMap : {};
    const keys = new Set([...Object.keys(L), ...Object.keys(R)]);
    const out = {};

    keys.forEach((k) => {
      const a = isObj(L[k]) ? L[k] : null;
      const b = isObj(R[k]) ? R[k] : null;
      if (!a && !b) return;
      if (!a) { out[k] = { ...b }; return; }
      if (!b) { out[k] = { ...a }; return; }

      const aLv = Math.max(0, Math.min(3, num(a.level, 0)));
      const bLv = Math.max(0, Math.min(3, num(b.level, 0)));
      const bestLv = Math.max(aLv, bLv);

      let nextDue;
      if (aLv > bLv) nextDue = num(a.nextDue, 0);
      else if (bLv > aLv) nextDue = num(b.nextDue, 0);
      else nextDue = Math.max(num(a.nextDue, 0), num(b.nextDue, 0));

      out[k] = {
        level: bestLv,
        nextDue,
        lastAt: Math.max(num(a.lastAt, 0), num(b.lastAt, 0)),
        streak: Math.max(num(a.streak, 0), num(b.streak, 0)),
        wrongCount: Math.max(num(a.wrongCount, 0), num(b.wrongCount, 0))
      };
    });

    return out;
  }

  function mergeBookmarks(localBm, remoteBm) {
    const L = isObj(localBm) ? localBm : {};
    const R = isObj(remoteBm) ? remoteBm : {};
    const keys = new Set([...Object.keys(L), ...Object.keys(R)]);
    const out = {};
    keys.forEach((k) => {
      const a = L[k];
      const b = R[k];
      if (!a && !b) return;
      const aVal = typeof a === "number" ? a : (a ? 1 : 0);
      const bVal = typeof b === "number" ? b : (b ? 1 : 0);
      const best = Math.max(aVal, bVal);
      if (best > 0) out[k] = best;
    });
    return out;
  }

  function mergeMistakeHistory(localH, remoteH, localMistakes, remoteMistakes) {
    const L = isObj(localH) ? localH : {};
    const R = isObj(remoteH) ? remoteH : {};
    const keys = new Set([
      ...Object.keys(L),
      ...Object.keys(R),
      ...(Array.isArray(localMistakes) ? localMistakes : []),
      ...(Array.isArray(remoteMistakes) ? remoteMistakes : [])
    ]);
    const out = {};
    keys.forEach((k) => {
      const a = isObj(L[k]) ? L[k] : null;
      const b = isObj(R[k]) ? R[k] : null;
      const inA = Array.isArray(localMistakes) && localMistakes.includes(k);
      const inB = Array.isArray(remoteMistakes) && remoteMistakes.includes(k);
      const count = Math.max(num(a && a.count, inA ? 1 : 0), num(b && b.count, inB ? 1 : 0));
      const lastAt = Math.max(num(a && a.lastAt, 0), num(b && b.lastAt, 0));
      if (count > 0 || lastAt > 0) {
        out[k] = { count: Math.max(1, count), lastAt };
      }
    });
    return out;
  }

  /**
   * Smart Merge Engine — merges local and remote progress without losing progress.
   * - Unions solved sets (learnDone, mcAns, clozeAns, openAns, flashDone)
   * - Keeps highest Leitner mastery level per item
   * - Unions bookmarks & mistake histories
   * - Keeps latest timestamps and max XP / infinite count
   * - Preserves local device UI settings (theme, lang, fontScale, focusMode, activeCourseId)
   */
  function smartMergeProgress(localRaw, remoteRaw) {
    const L = isObj(localRaw) ? localRaw : {};
    const R = isObj(remoteRaw) ? remoteRaw : {};

    const learnDone = {};
    const lLearn = isObj(L.learnDone) ? L.learnDone : {};
    const rLearn = isObj(R.learnDone) ? R.learnDone : {};
    new Set([...Object.keys(lLearn), ...Object.keys(rLearn)]).forEach((k) => {
      if (lLearn[k] || rLearn[k]) learnDone[k] = true;
    });

    const mcAns = mergeAnswerMap(L.mcAns, R.mcAns, "mc");
    const clozeAns = mergeAnswerMap(L.clozeAns, R.clozeAns, "cloze");
    const openAns = mergeAnswerMap(L.openAns, R.openAns, "open");

    const flashDone = {};
    const lFlash = isObj(L.flashDone) ? L.flashDone : {};
    const rFlash = isObj(R.flashDone) ? R.flashDone : {};
    new Set([...Object.keys(lFlash), ...Object.keys(rFlash)]).forEach((k) => {
      if (lFlash[k] || rFlash[k]) flashDone[k] = true;
    });

    const bookmarks = mergeBookmarks(L.bookmarks, R.bookmarks);
    const mastery = mergeMasteryMap(L.mastery, R.mastery);

    const lMistArr = Array.isArray(L.mistakes) ? L.mistakes : [];
    const rMistArr = Array.isArray(R.mistakes) ? R.mistakes : [];
    const mistakeHistory = mergeMistakeHistory(L.mistakeHistory, R.mistakeHistory, lMistArr, rMistArr);

    // Active mistakes: union of both devices, removing items definitively solved
    // on one device without a newer wrong attempt on the other device.
    const mistUnion = new Set([...lMistArr, ...rMistArr]);
    const mistakes = [];
    mistUnion.forEach((id) => {
      const mergedEntry = mcAns[id] || clozeAns[id] || openAns[id];
      const solvedOk = !!(mergedEntry && mergedEntry.ok);
      if (!solvedOk) {
        mistakes.push(id);
        return;
      }
      // If solved on one device and still in mistakes on the other:
      // keep in mistakes ONLY if the wrong timestamp is strictly newer than solved timestamp.
      const solvedTs = num(mergedEntry.ts, 0);
      const wrongTs = num(mistakeHistory[id] && mistakeHistory[id].lastAt, 0);
      const inBoth = lMistArr.includes(id) && rMistArr.includes(id);
      if (inBoth || (wrongTs > 0 && solvedTs > 0 && wrongTs > solvedTs)) {
        mistakes.push(id);
      }
    });

    // Infinite mistakes: union deduplicated by id, capped at 50
    const infMap = new Map();
    [...(Array.isArray(R.infMistakes) ? R.infMistakes : []), ...(Array.isArray(L.infMistakes) ? L.infMistakes : [])]
      .forEach((item) => {
        if (item && item.id) infMap.set(item.id, item);
      });
    const infMistakes = Array.from(infMap.values()).slice(-50);

    // Exam history: union deduplicated by id/ts, newest first, capped at 30
    const histMap = new Map();
    [...(Array.isArray(R.examHistory) ? R.examHistory : []), ...(Array.isArray(L.examHistory) ? L.examHistory : [])]
      .forEach((h) => {
        if (!h) return;
        const key = h.id || `${h.ts || 0}_${h.courseId || ""}_${h.pct || 0}`;
        histMap.set(key, h);
      });
    const examHistory = Array.from(histMap.values())
      .sort((a, b) => num(b.ts, 0) - num(a.ts, 0))
      .slice(0, 30);

    const lUpd = num(L.updatedAt, 0);
    const rUpd = num(R.updatedAt, 0);
    const updatedAt = Math.max(lUpd, rUpd);

    const lCombo = num(L.combo, 0);
    const rCombo = num(R.combo, 0);
    const combo = rUpd > lUpd ? rCombo : (lUpd > rUpd ? lCombo : Math.max(lCombo, rCombo));

    return {
      // Preserve local device UI preferences
      theme: L.theme || R.theme || "dark",
      lang: L.lang || R.lang || "bilingual",
      fontScale: typeof L.fontScale === "number" ? L.fontScale : (typeof R.fontScale === "number" ? R.fontScale : 1),
      focusMode: typeof L.focusMode === "boolean" ? L.focusMode : !!R.focusMode,
      activeCourseId: L.activeCourseId || R.activeCourseId || "skwil_ausbildung",

      // Merged study progress
      learnDone,
      mcAns,
      clozeAns,
      openAns,
      flashDone,
      mistakes,
      infDoneCount: Math.max(num(L.infDoneCount, 0), num(R.infDoneCount, 0)),
      infMistakes,
      xp: Math.max(num(L.xp, 0), num(R.xp, 0)),
      combo,

      // Preserve local navigation indices
      mcIdx: num(L.mcIdx, 0),
      clozeIdx: num(L.clozeIdx, 0),
      openIdx: num(L.openIdx, 0),
      flashIdx: num(L.flashIdx, 0),

      // V5.0 Pro fields (optional & backwards compatible)
      bookmarks,
      mastery,
      mistakeHistory,
      examHistory,
      updatedAt
    };
  }

  function sanitizeStateForExport(st) {
    const copy = isObj(st) ? { ...st } : {};
    // Defensive guard: never allow any credential key inside progress payloads
    delete copy.token;
    delete copy.githubToken;
    delete copy.pat;
    delete copy.apiKey;
    return copy;
  }

  function summarizeStateStats(st) {
    const s = isObj(st) ? st : {};
    const mcOk = Object.values(s.mcAns || {}).filter((x) => x && x.ok).length;
    const clOk = Object.values(s.clozeAns || {}).filter((x) => x && x.ok).length;
    const opOk = Object.values(s.openAns || {}).filter((x) => x && x.ok).length;
    const fcOk = Object.values(s.flashDone || {}).filter(Boolean).length;
    const bm = Object.keys(s.bookmarks || {}).filter((k) => s.bookmarks[k]).length;
    return { solved: mcOk + clOk + opOk, fcOk, bm, xp: num(s.xp, 0) };
  }

  // ===================== CLOUD CONFIG (STRICTLY localStorage ONLY) =====================
  function loadCloudCfg() {
    if (typeof localStorage === "undefined") {
      return { token: "", gistId: "", autoSync: false, lastSyncAt: 0, lastError: "" };
    }
    try {
      const raw = localStorage.getItem(CLOUD_CFG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          token: String(parsed.token || "").trim(),
          gistId: String(parsed.gistId || "").trim(),
          autoSync: !!parsed.autoSync,
          lastSyncAt: num(parsed.lastSyncAt, 0),
          lastError: ""
        };
      }
    } catch (e) {}
    return { token: "", gistId: "", autoSync: false, lastSyncAt: 0, lastError: "" };
  }

  function saveCloudCfg(cfg) {
    if (typeof localStorage === "undefined") return;
    try {
      localStorage.setItem(
        CLOUD_CFG_KEY,
        JSON.stringify({
          token: String(cfg.token || "").trim(),
          gistId: String(cfg.gistId || "").trim(),
          autoSync: !!cfg.autoSync,
          lastSyncAt: num(cfg.lastSyncAt, 0)
        })
      );
    } catch (e) {}
  }

  function clearCloudCfg() {
    if (typeof localStorage === "undefined") return;
    try { localStorage.removeItem(CLOUD_CFG_KEY); } catch (e) {}
  }

  // ===================== GITHUB GIST API CLIENT =====================
  let syncInFlight = false;
  let importMode = "merge"; // "merge" (recommended) | "replace"

  function ghHeaders(token) {
    return {
      "Authorization": "Bearer " + token,
      "Accept": "application/vnd.github+json",
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28"
    };
  }

  function mapGitHubError(status) {
    if (status === 401) return "توکن نامعتبر یا منقضی شده است (401). توکن Fine-Grained جدید بساز.";
    if (status === 403) return "دسترسی رد شد (403). مطمئن شو مجوز «Gists: Read and write» برای توکن فعال باشد.";
    if (status === 404) return "Gist قبلی پیدا نشد (404). روی «پاک کردن Gist ID» یا سینک مجدد کلیک کن تا دوباره پیدا یا ساخته شود.";
    if (status === 422) return "ساختار داده پذیرفته نشد (422).";
    return `خطای ارتباط با GitHub (کد ${status}).`;
  }

  async function discoverPrivateGist(token) {
    const res = await fetch(`${GITHUB_API}/gists?per_page=100`, {
      method: "GET",
      headers: ghHeaders(token)
    });
    if (!res.ok) throw new Error(mapGitHubError(res.status));
    const list = await res.json();
    if (!Array.isArray(list)) return null;
    // Prefer private gist with matching filename
    const exactPrivate = list.find((g) => g && g.public === false && g.files && g.files[GIST_FILENAME]);
    if (exactPrivate) return exactPrivate.id;
    const anyMatch = list.find((g) => g && g.files && g.files[GIST_FILENAME]);
    return anyMatch ? anyMatch.id : null;
  }

  async function fetchGistJson(token, gistId) {
    const res = await fetch(`${GITHUB_API}/gists/${encodeURIComponent(gistId)}`, {
      method: "GET",
      headers: ghHeaders(token)
    });
    if (res.status === 404) return { notFound: true, data: null };
    if (!res.ok) throw new Error(mapGitHubError(res.status));
    const gist = await res.json();
    const file = gist && gist.files && gist.files[GIST_FILENAME];
    if (!file) return { notFound: false, data: null };
    let content = file.content;
    if (file.truncated && file.raw_url) {
      const rawRes = await fetch(file.raw_url);
      if (rawRes.ok) content = await rawRes.text();
    }
    if (!content) return { notFound: false, data: null };
    try {
      return { notFound: false, data: JSON.parse(content) };
    } catch (e) {
      return { notFound: false, data: null };
    }
  }

  async function createPrivateGist(token, payloadObj) {
    const res = await fetch(`${GITHUB_API}/gists`, {
      method: "POST",
      headers: ghHeaders(token),
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        public: false,
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(sanitizeStateForExport(payloadObj), null, 2)
          }
        }
      })
    });
    if (!res.ok) throw new Error(mapGitHubError(res.status));
    const created = await res.json();
    return created.id;
  }

  async function patchGist(token, gistId, payloadObj) {
    const res = await fetch(`${GITHUB_API}/gists/${encodeURIComponent(gistId)}`, {
      method: "PATCH",
      headers: ghHeaders(token),
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(sanitizeStateForExport(payloadObj), null, 2)
          }
        }
      })
    });
    if (!res.ok) throw new Error(mapGitHubError(res.status));
    return true;
  }

  function formatLastSync(ts) {
    if (!ts) return "هنوز همگام‌سازی نشده";
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 45) return "آخرین سینک: همین الان ✓";
    if (diffSec < 3600) return `آخرین سینک: ${Math.floor(diffSec / 60)} دقیقه پیش ✓`;
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const mo = String(d.getMonth() + 1).padStart(2, "0");
    return `آخرین سینک: ${dd}.${mo} ساعت ${hh}:${mm} ✓`;
  }

  function updateCloudStatusUI(customMsg, isError) {
    const cfg = loadCloudCfg();
    const statusEl = document.getElementById("cloudSyncStatus");
    const gistEl = document.getElementById("cloudGistIdReadout");
    const topDot = document.getElementById("topbarSyncDot");

    if (statusEl) {
      if (customMsg) {
        statusEl.textContent = customMsg;
        statusEl.style.color = isError ? "var(--bad)" : "var(--ok)";
      } else if (cfg.lastSyncAt) {
        statusEl.textContent = formatLastSync(cfg.lastSyncAt);
        statusEl.style.color = "var(--ok)";
      } else if (cfg.token) {
        statusEl.textContent = "توکن ذخیره شد — آماده اولین سینک ابری ☁️";
        statusEl.style.color = "var(--primary)";
      } else {
        statusEl.textContent = "متصل نیست — توکن GitHub را یک‌بار وارد کن";
        statusEl.style.color = "var(--muted)";
      }
    }
    if (gistEl) {
      gistEl.textContent = cfg.gistId ? `Gist ID: ${cfg.gistId.slice(0, 10)}… (Private 🔒)` : "هنوز ساخته یا پیدا نشده (در اولین سینک خودکار ساخته می‌شود)";
    }
    if (topDot) {
      topDot.style.display = cfg.token ? "inline-block" : "none";
      topDot.style.background = isError ? "var(--bad)" : (cfg.lastSyncAt ? "var(--ok)" : "var(--warn)");
    }
  }

  function saveTokenFromUI() {
    const inp = document.getElementById("cloudTokenInp");
    const val = (inp ? inp.value : "").trim();
    if (!val) {
      if (typeof root.showToast === "function") root.showToast("لطفاً اول GitHub Token را وارد کن!");
      return false;
    }
    if (!/^(ghp_|github_pat_|gho_|ghu_)/.test(val) && val.length < 20) {
      if (typeof root.showToast === "function") root.showToast("⚠️ فرمت توکن شبیه GitHub PAT نیست — دوباره بررسی کن.");
      updateCloudStatusUI("⚠️ فرمت توکن نامعتبر است (معمولاً با github_pat_ یا ghp_ شروع می‌شود).", true);
      return false;
    }
    const cfg = loadCloudCfg();
    cfg.token = val;
    saveCloudCfg(cfg);
    updateCloudStatusUI("توکن فقط روی این دستگاه ذخیره شد 🔒 (آماده سینک)", false);
    if (typeof root.showToast === "function") root.showToast("توکن با امنیت در مرورگر ذخیره شد 🔒");
    renderSyncView();
    return true;
  }

  function disconnectCloud() {
    if (!confirm("توکن و اتصال ابری فقط از این دستگاه حذف بشه؟ (پیشرفت محلی و Gist پاک نمیشن)")) return;
    clearCloudCfg();
    if (typeof root.showToast === "function") root.showToast("اتصال ابری روی این دستگاه قطع شد.");
    renderSyncView();
  }

  function toggleAutoSync(checked) {
    const cfg = loadCloudCfg();
    cfg.autoSync = !!checked;
    saveCloudCfg(cfg);
    if (typeof root.showToast === "function") {
      root.showToast(cfg.autoSync ? "⚡ همگام‌سازی خودکار فعال شد" : "همگام‌سازی خودکار خاموش شد");
    }
  }

  function toggleTokenVisibility() {
    const inp = document.getElementById("cloudTokenInp");
    const btn = document.getElementById("btnToggleTokenVis");
    if (!inp) return;
    const show = inp.type === "password";
    inp.type = show ? "text" : "password";
    if (btn) btn.textContent = show ? "🙈" : "👁️";
  }

  async function syncNow(opts) {
    const silent = !!(opts && opts.silent);
    if (syncInFlight) return { ok: false, reason: "busy" };

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      if (!silent) {
        updateCloudStatusUI("📡 آفلاین هستی — به محض اتصال به اینترنت دوباره سینک کن.", true);
        if (typeof root.showToast === "function") root.showToast("📡 اتصال اینترنت برقرار نیست (آفلاین)");
      }
      return { ok: false, reason: "offline" };
    }

    const cfg = loadCloudCfg();
    // If user typed a token directly in the box without clicking Save first
    const inp = document.getElementById("cloudTokenInp");
    if (!cfg.token && inp && inp.value.trim()) {
      cfg.token = inp.value.trim();
      saveCloudCfg(cfg);
    }

    if (!cfg.token) {
      if (!silent) {
        updateCloudStatusUI("لطفاً اول GitHub Token (فقط دسترسی Gists) را وارد و ذخیره کن.", true);
        if (typeof root.showToast === "function") root.showToast("اول GitHub Token را وارد کن 🔑");
      }
      return { ok: false, reason: "no_token" };
    }

    syncInFlight = true;
    const syncBtn = document.getElementById("btnCloudSyncNow");
    if (syncBtn) { syncBtn.disabled = true; syncBtn.textContent = "⏳ در حال همگام‌سازی..."; }
    if (!silent) updateCloudStatusUI("⏳ در حال دریافت و ادغام هوشمند با GitHub Gist...", false);

    try {
      const localState = typeof root.getAppState === "function" ? root.getAppState() : {};
      let gistId = cfg.gistId;
      let remoteData = null;

      if (gistId) {
        const fetched = await fetchGistJson(cfg.token, gistId);
        if (fetched.notFound) {
          gistId = "";
        } else {
          remoteData = fetched.data;
        }
      }

      if (!gistId) {
        const discovered = await discoverPrivateGist(cfg.token);
        if (discovered) {
          gistId = discovered;
          const fetched = await fetchGistJson(cfg.token, gistId);
          remoteData = fetched.data;
        }
      }

      const merged = remoteData ? smartMergeProgress(localState, remoteData) : sanitizeStateForExport(localState);
      merged.updatedAt = Math.max(num(merged.updatedAt, 0), Date.now());

      if (!gistId) {
        gistId = await createPrivateGist(cfg.token, merged);
      } else {
        await patchGist(cfg.token, gistId, merged);
      }

      cfg.gistId = gistId;
      cfg.lastSyncAt = Date.now();
      saveCloudCfg(cfg);

      if (typeof root.applyMergedState === "function") {
        root.applyMergedState(merged);
      }

      updateCloudStatusUI("آخرین سینک: همین الان ✓", false);
      const st = summarizeStateStats(merged);
      if (!silent && typeof root.showToast === "function") {
        root.showToast(`☁️ سینک کامل شد! (${st.solved} حل‌شده • ${st.bm} بوکمارک • ${st.xp} XP)`);
      }
      return { ok: true, gistId, stats: st };
    } catch (err) {
      const msg = (err && err.message) ? err.message : "خطا در همگام‌سازی ابری ❌";
      if (!silent) {
        updateCloudStatusUI("❌ " + msg, true);
        if (typeof root.showToast === "function") root.showToast("❌ " + msg);
      }
      return { ok: false, error: msg };
    } finally {
      syncInFlight = false;
      if (syncBtn) { syncBtn.disabled = false; syncBtn.textContent = "🔄 همگام‌سازی الان (Sync Now)"; }
    }
  }

  function triggerAutoSyncIfEnabled() {
    const cfg = loadCloudCfg();
    if (!cfg.token || !cfg.autoSync) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    syncNow({ silent: true }).catch(() => {});
  }

  // ===================== LOCAL IMPORT (SMART MERGE vs OVERWRITE) =====================
  function setImportMode(mode) {
    importMode = mode === "replace" ? "replace" : "merge";
    document.querySelectorAll(".sync-mode-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === importMode);
    });
  }

  function applyImportedObject(incoming, sourceLabel) {
    if (!isObj(incoming)) throw new Error("Invalid backup object");
    const localState = typeof root.getAppState === "function" ? root.getAppState() : {};
    let nextState;
    if (importMode === "merge") {
      nextState = smartMergeProgress(localState, incoming);
      nextState.updatedAt = Math.max(num(nextState.updatedAt, 0), Date.now());
    } else {
      nextState = { ...localState, ...sanitizeStateForExport(incoming), updatedAt: Date.now() };
    }
    if (typeof root.applyMergedState === "function") {
      root.applyMergedState(nextState);
    }
    const st = summarizeStateStats(nextState);
    const modeTxt = importMode === "merge" ? "ادغام هوشمند (Smart Merge)" : "جایگزینی کامل";
    if (typeof root.showToast === "function") {
      root.showToast(`✅ ${sourceLabel} با ${modeTxt} انجام شد (${st.solved} حل‌شده • ${st.bm} بوکمارک)`);
    }
  }

  // ===================== SYNC VIEW RENDERER =====================
  function renderSyncView() {
    const rootEl = document.getElementById("syncViewRoot");
    if (!rootEl) return;
    const cfg = loadCloudCfg();
    const esc = root.esc || ((s) => String(s ?? ""));

    rootEl.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h2>☁️ همگام‌سازی ابری و بکاپ (گوشی ⇄ ۲ لپ‌تاپ)</h2>
            <p class="fa-hideable" style="font-size:0.89rem;color:var(--muted);margin-top:6px;">
              پیشرفت مطالعه‌ات بین گوشی، لپ‌تاپ محل کار و لپ‌تاپ خانه با <strong>Smart Merge</strong> ادغام می‌شود — هیچ پیشرفتی هرگز پاک نمی‌شود و فایل بکاپ قدیمی <code>LF1_SkWil_Backup.json</code> همچنان ۱۰۰٪ سازگار است.
            </p>
          </div>
          <span class="tag" style="background:var(--ok-bg);color:var(--ok);border:1px solid rgba(16,185,129,0.4);">🔒 100% Private • Zero Backend</span>
        </div>

        <!-- OPTION A: 1-CLICK CLOUD SYNC VIA PRIVATE GITHUB GIST -->
        <div class="block-box" style="border-color:rgba(59,130,246,0.45);margin-top:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h4 style="margin:0;">☁️ همگام‌سازی ابری (گوشی ⇄ ۲ لپ‌تاپ) — GitHub Private Gist</h4>
            <span id="cloudSyncStatus" style="font-size:0.82rem;font-weight:800;color:var(--ok);"></span>
          </div>

          <p class="fa-hideable" style="font-size:0.86rem;color:var(--text-soft);margin-bottom:10px;">
            توکن شخصی GitHub (فقط دسترسی <strong>Gists: Read and write</strong>) را یک‌بار در هر دستگاه وارد کن. توکن <strong>فقط داخل localStorage همین مرورگر</strong> ذخیره می‌شود و هرگز داخل بکاپ یا مخزن قرار نمی‌گیرد. در اولین سینک، فایل خصوصی <code>${GIST_FILENAME}</code> خودکار ساخته یا روی دستگاه بعدی خودکار پیدا می‌شود!
          </p>

          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0;">
            <input type="password" id="cloudTokenInp" class="text-input" style="flex:1 1 260px;max-width:none;"
              placeholder="github_pat_... (Fine-Grained Token — Scope: Gists only)"
              value="${esc(cfg.token)}" autocomplete="off" spellcheck="false" />
            <button class="pill pill-icon" id="btnToggleTokenVis" type="button" onclick="SYNC_ENGINE.toggleTokenVisibility()" title="نمایش/مخفی کردن توکن">👁️</button>
            <button class="btn btn-outline" type="button" onclick="SYNC_ENGINE.saveTokenFromUI()">💾 ذخیره توکن</button>
          </div>

          <div style="display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-top:12px;">
            <button class="btn btn-ok" id="btnCloudSyncNow" type="button" onclick="SYNC_ENGINE.syncNow()">🔄 همگام‌سازی الان (Sync Now)</button>
            <label class="pill" style="cursor:pointer;">
              <input type="checkbox" id="chkAutoSync" ${cfg.autoSync ? "checked" : ""} onchange="SYNC_ENGINE.toggleAutoSync(this.checked)" style="accent-color:var(--primary);width:16px;height:16px;" />
              <span>⚡ همگام‌سازی خودکار (ورود + پایان آزمون)</span>
            </label>
            ${cfg.token ? `<button class="btn btn-outline" type="button" onclick="SYNC_ENGINE.disconnectCloud()">🔌 قطع اتصال این دستگاه</button>` : ""}
          </div>

          <div style="margin-top:10px;font-size:0.79rem;color:var(--muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
            <span class="ltr" id="cloudGistIdReadout"></span>
            <span class="fa-hideable">مسیر ساخت توکن: GitHub → Settings → Developer settings → Fine-grained tokens → Account permissions → Gists: Read &amp; write</span>
          </div>
        </div>

        <!-- IMPORT MODE SELECTOR FOR OPTION B -->
        <div class="block-box" style="margin-top:16px;">
          <h4 style="margin-bottom:8px;">🔀 حالت وارد کردن بکاپ محلی / کد همگام‌سازی</h4>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="pill sync-mode-pill ${importMode === "merge" ? "active" : ""}" data-mode="merge" onclick="SYNC_ENGINE.setImportMode('merge')">
              🔀 Smart Merge (پیشنهادی — بدون پاک شدن پیشرفت)
            </button>
            <button type="button" class="pill sync-mode-pill ${importMode === "replace" ? "active" : ""}" data-mode="replace" onclick="SYNC_ENGINE.setImportMode('replace')">
              ♻️ جایگزینی کامل
            </button>
          </div>
          <p class="fa-hideable" style="font-size:0.83rem;color:var(--muted);">
            در حالت <strong>Smart Merge</strong> سوالات حل‌شده هر دو دستگاه، بالاترین سطح Leitner، تمام بوکمارک‌ها و تاریخچه اشتباهات با هم ترکیب می‌شوند.
          </p>
        </div>

        <!-- OPTION B1: SYNC CODE -->
        <div class="block-box">
          <h4>۱. انتقال سریع با کد همگام‌سازی (Base64)</h4>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
            <button class="btn btn-ok" type="button" onclick="generateSyncCode()">📋 ساخت و کپی کد پیشرفت من</button>
          </div>
          <textarea class="sync-textarea" id="syncCodeBox" placeholder="کد پیشرفت را اینجا پیست کن..."></textarea>
          <div style="margin-top:10px;">
            <button class="btn" type="button" onclick="applySyncCode()">📥 اعمال کد (مطابق حالت انتخاب‌شده بالا)</button>
          </div>
        </div>

        <!-- OPTION B2: JSON BACKUP -->
        <div class="block-box">
          <h4>۲. ذخیره / بازیابی فایل بکاپ (.json)</h4>
          <div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn btn-outline" type="button" onclick="exportJson()">⬇️ دانلود LF1_SkWil_Backup.json</button>
            <button class="btn btn-outline" type="button" onclick="document.getElementById('fileImp').click()">⬆️ بارگذاری فایل بکاپ (.json)</button>
            <input type="file" id="fileImp" accept=".json" style="display:none" onchange="importJson(event)" />
            <button class="btn btn-bad" type="button" onclick="wipeAll()">🗑️ پاک کردن کل پیشرفت</button>
          </div>
        </div>
      </div>
    `;
    updateCloudStatusUI();
  }

  const API = {
    CLOUD_CFG_KEY,
    GIST_FILENAME,
    smartMergeProgress,
    sanitizeStateForExport,
    summarizeStateStats,
    loadCloudCfg,
    saveCloudCfg,
    clearCloudCfg,
    saveTokenFromUI,
    disconnectCloud,
    toggleAutoSync,
    toggleTokenVisibility,
    syncNow,
    triggerAutoSyncIfEnabled,
    setImportMode,
    getImportMode: () => importMode,
    applyImportedObject,
    renderSyncView,
    updateCloudStatusUI,
    formatLastSync
  };

  root.SYNC_ENGINE = API;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
  }
})(typeof window !== "undefined" ? window : globalThis);
