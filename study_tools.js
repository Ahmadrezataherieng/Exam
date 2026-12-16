/* ==========================================================================
   Azubi Pro Studio V5.0 — Interactive Study Engine (`study_tools.js`)
   - Global Instant Search (Ctrl+K)
   - Smart Bookmarks (🔖) + Filter Helpers
   - IHK Open-Question Keyword Grader (Stichwort-Check)
   - Leitner Mastery (Level 0..3, nextDue) + Exam Readiness % (Prüfungsreife)
   - Mixed Klassenarbeit Simulator (10 MC + 4 Cloze + 2 Open + Topic Report)
   - Smart Weak-Spot Drill (🧠 Schwächen-Turbo)
   - Exam-Night Print-to-PDF Helper (🖨️ Spickzettel drucken)
   ========================================================================== */
(function (root) {
  "use strict";

  const LEITNER_INTERVALS_MS = [
    0,                      // Level 0: immediately due
    24 * 60 * 60 * 1000,    // Level 1: +1 day
    72 * 60 * 60 * 1000,    // Level 2: +3 days
    168 * 60 * 60 * 1000    // Level 3: +7 days (mastered)
  ];

  const esc = (s) => String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  function getSt() {
    return typeof root.getAppState === "function" ? root.getAppState() : (root.state || {});
  }
  function saveSt() {
    if (typeof root.saveState === "function") root.saveState();
  }
  function toast(msg) {
    if (typeof root.showToast === "function") root.showToast(msg);
  }
  function activeCourse() {
    return typeof root.getCourse === "function" ? root.getCourse() : null;
  }

  // ===================== 1. LEITNER MASTERY & EXAM READINESS =====================
  function ensureV5StateFields(st) {
    if (!st.bookmarks || typeof st.bookmarks !== "object") st.bookmarks = {};
    if (!st.mastery || typeof st.mastery !== "object") st.mastery = {};
    if (!st.mistakeHistory || typeof st.mistakeHistory !== "object") st.mistakeHistory = {};
    if (!Array.isArray(st.examHistory)) st.examHistory = [];
    if (typeof st.updatedAt !== "number") st.updatedAt = Date.now();
  }

  function recordMastery(id, ok) {
    const st = getSt();
    ensureV5StateFields(st);
    const now = Date.now();
    const prev = st.mastery[id] || { level: 0, nextDue: 0, lastAt: 0, streak: 0, wrongCount: 0 };
    let nextLevel, streak, wrongCount;
    if (ok) {
      nextLevel = Math.min(3, (Number(prev.level) || 0) + 1);
      streak = (Number(prev.streak) || 0) + 1;
      wrongCount = Number(prev.wrongCount) || 0;
    } else {
      nextLevel = 0;
      streak = 0;
      wrongCount = (Number(prev.wrongCount) || 0) + 1;
      const mh = st.mistakeHistory[id] || { count: 0, lastAt: 0 };
      st.mistakeHistory[id] = { count: (Number(mh.count) || 0) + 1, lastAt: now };
    }
    st.mastery[id] = {
      level: nextLevel,
      nextDue: now + LEITNER_INTERVALS_MS[nextLevel],
      lastAt: now,
      streak,
      wrongCount
    };
    return st.mastery[id];
  }

  function getItemStatus(id) {
    const st = getSt();
    ensureV5StateFields(st);
    const m = st.mastery[id];
    const inMist = Array.isArray(st.mistakes) && st.mistakes.includes(id);
    const ans = (st.mcAns && st.mcAns[id]) || (st.clozeAns && st.clozeAns[id]) || (st.openAns && st.openAns[id]);
    const fcOk = !!(st.flashDone && st.flashDone[id]);
    const now = Date.now();

    let level = 0;
    let isDue = true;
    if (m) {
      level = Math.max(0, Math.min(3, Number(m.level) || 0));
      isDue = !m.nextDue || m.nextDue <= now;
    } else if ((ans && ans.ok) || fcOk) {
      // Backwards compatibility for pre-V5 solved items
      level = fcOk ? 2 : 1;
      isDue = false;
    }

    const isSolved = !!((ans && ans.ok) || fcOk);
    const isAnswered = !!(ans || fcOk || m);
    const isWeak = inMist || (ans && ans.ok === false) || (m && m.level === 0 && m.wrongCount > 0);
    const bookmarked = !!st.bookmarks[id];
    return { level, isDue, isSolved, isAnswered, isWeak, bookmarked };
  }

  function masteryBadgeHtml(id) {
    const info = getItemStatus(id);
    const labels = [
      { txt: "L0", bg: "var(--bg-elev)", col: "var(--muted)", br: "var(--border)" },
      { txt: "🌱 L1", bg: "var(--primary-soft)", col: "var(--primary)", br: "rgba(59,130,246,0.4)" },
      { txt: "🔥 L2", bg: "var(--warn-bg)", col: "var(--warn)", br: "rgba(245,158,11,0.45)" },
      { txt: "🏆 L3", bg: "var(--ok-bg)", col: "var(--ok)", br: "rgba(16,185,129,0.45)" }
    ];
    const b = labels[info.level] || labels[0];
    return `<span class="tag ltr" title="Leitner-Stufe ${info.level}/3" style="background:${b.bg};color:${b.col};border:1px solid ${b.br};">${b.txt}</span>`;
  }

  function calcCourseReadiness(course) {
    if (!course) return { pct: 0, dueCount: 0, weakCount: 0, bookmarkedCount: 0, masteredCount: 0, totalItems: 0 };
    const st = getSt();
    ensureV5StateFields(st);

    const scoreGroup = (items) => {
      if (!items || !items.length) return { ratio: 0, has: false, due: 0, weak: 0, bm: 0, mastered: 0 };
      let pts = 0, due = 0, weak = 0, bm = 0, mastered = 0;
      items.forEach((it) => {
        const s = getItemStatus(it.id);
        if (s.bookmarked) bm++;
        if (s.isWeak) weak++;
        if (s.isDue && (s.isAnswered || s.bookmarked || it.tier === 1)) due++;
        if (s.level >= 2) mastered++;
        // Level weighting: L0=0, L1=0.68, L2=0.88, L3=1.0
        const w = s.isWeak ? 0.1 : (s.level === 3 ? 1 : (s.level === 2 ? 0.88 : (s.level === 1 ? 0.68 : 0)));
        pts += w;
      });
      return { ratio: pts / items.length, has: true, due, weak, bm, mastered };
    };

    const gMc = scoreGroup(course.MC_QUESTIONS || []);
    const gCl = scoreGroup(course.CLOZE_QUESTIONS || []);
    const gOp = scoreGroup(course.OPEN_QUESTIONS || []);
    const gFc = scoreGroup(course.FLASHCARDS || []);

    const weights = [
      { g: gMc, w: 0.45 },
      { g: gCl, w: 0.20 },
      { g: gOp, w: 0.20 },
      { g: gFc, w: 0.15 }
    ].filter((x) => x.g.has);

    const totalW = weights.reduce((a, b) => a + b.w, 0) || 1;
    let raw = weights.reduce((acc, x) => acc + (x.g.ratio * (x.w / totalW)), 0) * 100;

    const totalItems = (course.MC_QUESTIONS?.length || 0) + (course.CLOZE_QUESTIONS?.length || 0) +
      (course.OPEN_QUESTIONS?.length || 0) + (course.FLASHCARDS?.length || 0);
    const weakCount = gMc.weak + gCl.weak + gOp.weak + gFc.weak;
    const dueCount = gMc.due + gCl.due + gOp.due + gFc.due;
    const bookmarkedCount = gMc.bm + gCl.bm + gOp.bm + gFc.bm;
    const masteredCount = gMc.mastered + gCl.mastered + gOp.mastered + gFc.mastered;

    // Gentle penalty for active mistakes
    const penalty = Math.min(18, weakCount * 1.5);
    const pct = Math.max(0, Math.min(100, Math.round(raw - penalty)));

    return { pct, dueCount, weakCount, bookmarkedCount, masteredCount, totalItems };
  }

  // ===================== 2. SMART BOOKMARKS (🔖) =====================
  function isBookmarked(id) {
    const st = getSt();
    ensureV5StateFields(st);
    return !!st.bookmarks[id];
  }

  function toggleBookmark(id, opts) {
    if (!id) return false;
    const st = getSt();
    ensureV5StateFields(st);
    const next = !st.bookmarks[id];
    if (next) st.bookmarks[id] = Date.now();
    else delete st.bookmarks[id];
    saveSt();
    toast(next ? "🔖 نشانه‌گذاری شد (Gemerkt)" : "نشانه‌گذاری حذف شد");

    if (!opts || opts.rerender !== false) {
      const tab = typeof root.getCurrentTab === "function" ? root.getCurrentTab() : "";
      if (tab === "mc" && typeof root.renderMc === "function") root.renderMc();
      else if (tab === "open" && typeof root.renderOpen === "function") root.renderOpen();
      else if (tab === "flash" && typeof root.renderFlash === "function") root.renderFlash();
      else if (tab === "drill") renderDrillStep();
    }
    return next;
  }

  function bookmarkBtnHtml(id, stopProp) {
    const active = isBookmarked(id);
    const sp = stopProp ? "event.stopPropagation();" : "";
    return `<button type="button" class="pill pill-sm bookmark-btn ${active ? "active" : ""}" data-bm-id="${esc(id)}" onclick="${sp}STUDY_TOOLS.toggleBookmark('${esc(id)}')" title="نشانه‌گذاری برای مرور سریع (کلید B)">${active ? "🔖 Gemerkt" : "🔖 Merken"}</button>`;
  }

  // ===================== 3. IHK OPEN-QUESTION KEYWORD GRADER (Stichwort-Check) =====================
  const DE_STOPWORDS = new Set([
    "beispiel", "beispiele", "vorteil", "vorteile", "nachteil", "nachteile",
    "grund", "gruende", "gründe", "merkmal", "merkmale", "punkt", "punkte",
    "aufgabe", "antwort", "loesung", "lösung", "hinweis", "regel", "regeln",
    "abkuerzung", "abkürzung", "abkuerzungen", "abkürzungen", "voraussetzung",
    "voraussetzungen", "vorgabe", "vorgaben", "kriterium", "kriterien",
    "unterschied", "unterschiede", "vergleich", "definition", "bedeutung",
    "kurzfristig", "langfristig", "allgemein", "wichtig", "richtig", "falsch",
    "contra", "erstellt", "beschreibt", "bedeutet", "heisst", "heißt", "bleibt",
    "erfolgt", "beginnt", "endet", "stellt", "macht", "führt", "fuehrt", "zusammen",
    "mehrerer", "mehrere", "einzelne", "weiteren", "weitere", "sowie", "damit",
    "jedoch", "daher", "deshalb", "durch", "unter", "gegen", "zwischen", "ohne",
    "nicht", "keine", "keinen", "keiner", "immer", "sofort", "bereits", "direkt",
    "deutlich", "genuegend", "genügend", "kompletter", "komplett", "parallele",
    "ersten", "erste", "zweite", "dritte", "vierte", "fuenfte", "fünfte",
    "wichtig", "achtung", "merke", "fazit", "zweck", "gesetz", "gesetze",
    "monat", "monate", "monaten", "jahr", "jahre", "jahren", "woche", "wochen",
    "tag", "tage", "tagen", "stunde", "stunden", "euro", "brutto", "netto",
    "papier", "wunsch", "neuerung", "inzwischen", "weiterhin", "zwingend",
    "elektronisch", "deutlich", "hoehere", "höhere", "wesentliche", "beidseitig"
  ]);

  function normalizeDe(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/§\s*/g, "§ ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function extractOpenKeywords(q) {
    if (!q) return [];
    if (Array.isArray(q.keywords) && q.keywords.length) {
      return q.keywords.map((k) => String(k).trim()).filter(Boolean);
    }
    const text = String(q.deModel || "");
    if (!text) return [];

    const laws = [];
    const acronyms = [];
    const nums = [];
    const nouns = [];
    const seenNorm = new Set();
    const addCand = (bucket, raw, weight) => {
      const clean = String(raw || "").replace(/^[,.;:()•\-–—„“"']+|[,.;:()•\-–—„“"']+$/g, "").trim();
      if (!clean || clean.length < 2) return false;
      const n = normalizeDe(clean);
      if (!n || seenNorm.has(n)) return false;
      if (DE_STOPWORDS.has(n)) return false;
      if (/^\+?\d+([.,]\d+)?\s*(pkt|punkte?)?$/i.test(clean)) return false;
      seenNorm.add(n);
      bucket.push({ term: clean, norm: n, weight });
      return true;
    };

    // 1. Legal citations: § 11 BBiG, § 623 BGB, § 2 Abs. 1 NachwG, etc.
    const lawRefRe = /§{1,2}\s*\d+[a-z]?(?:\s+Abs\.\s*\d+)?(?:\s+(?:BBiG|BGB|HGB|BetrVG|LPersVG|KSchG|JArbSchG|NachwG|ArbZG|GmbHG|AktG|SchwarzArbG|SGB|GG|TVöD|TVAöD))?/g;
    let m;
    while ((m = lawRefRe.exec(text)) !== null) {
      addCand(laws, m[0].replace(/\s+/g, " "), 100);
    }

    // 2. Standalone laws & critical technical acronyms (skip if already inside a § citation)
    const acronymRe = /\b(?:BBiG|BGB|HGB|BetrVG|LPersVG|KSchG|JArbSchG|NachwG|ArbZG|GmbHG|TVöD|TVAöD|MoPeG|BVaDiG|DSGVO|IHK|JAV|FAZ|FEZ|SAZ|SEZ|GP|FP|DIN-A4|eGbR|GbR|OHG|KG|GmbH|UG|AG|IAB|KPI|SLA|SMART|SWOT|IPv4|IPv6|TCP|UDP|DHCP|DNS|VLAN|OSI|RAID|APIPA)\b/g;
    while ((m = acronymRe.exec(text)) !== null) {
      const n = normalizeDe(m[0]);
      if (laws.some((c) => c.norm.includes(n))) continue;
      addCand(acronyms, m[0], 90);
    }

    // 3. Key numbers with meaningful units (excluding point weights like +2 Pkt.)
    const cleanedNoPts = text.replace(/\(\s*\+?\d+(?:[.,]\d+)?\s*(?:Pkt\.?|Punkte?)?\s*\)/gi, " ");
    const numUnitRe = /\b\d+(?:[.,]\d+)?\s*(?:%|€|Euro|Monate?n?|Wochen?|Tage?n?|Jahre?n?|Std\.?|Stunden?|Min\.?|Minuten?|Vollzeitbeschäftigte|Mitarbeiter|Arbeitnehmer|Auszubildende)\b/gi;
    while ((m = numUnitRe.exec(cleanedNoPts)) !== null) {
      addCand(nums, m[0].replace(/\s+/g, " "), 82);
    }

    // 4. Capitalized German domain nouns / compound Fachbegriffe (>= 6 chars, skip ALL-CAPS emphasis & hyphen stubs)
    const CORE_BOOST = /^(?:textform|schriftform|empfangsnachweis|kuendigung|probezeit|ausbildungsverguetung|mindestausbildungsverguetung)/;
    const DOMAIN_BOOST = /^(?:vertragsfreiheit|tarifvertrag|betriebsrat|personalrat|gesamtpuffer|freier|subnetz|router|switch|firewall|protokoll|speicher|aufbewahrung|unterschrift)/;
    const nounRe = /\b[A-ZÄÖÜ][a-zäöüß][a-zäöüßA-ZÄÖÜ\-]{4,}\b(?!-)/g;
    while ((m = nounRe.exec(cleanedNoPts)) !== null) {
      const w = m[0];
      if (w.endsWith("-")) continue;
      const n = normalizeDe(w);
      if (DE_STOPWORDS.has(n)) continue;
      const allExisting = [...laws, ...acronyms, ...nouns];
      if (allExisting.some((c) => c.norm === n || (n.length > 6 && c.norm.length > 6 && (c.norm.includes(n) || n.includes(c.norm))))) {
        continue;
      }
      let bonus = w.length >= 11 ? 74 : (w.length >= 8 ? 68 : 60);
      if (CORE_BOOST.test(n)) bonus += 26;
      else if (DOMAIN_BOOST.test(n)) bonus += 14;
      addCand(nouns, w, bonus);
    }

    // Balanced selection: reserve slots for domain nouns so §/acronyms never crowd out Fachbegriffe!
    nouns.sort((a, b) => b.weight - a.weight);
    const chosen = [];
    const usedNorm = new Set();
    const takeFrom = (arr, limit) => {
      let n = 0;
      for (const item of arr) {
        if (n >= limit || chosen.length >= 8) break;
        if (usedNorm.has(item.norm)) continue;
        usedNorm.add(item.norm);
        chosen.push(item.term);
        n++;
      }
    };

    takeFrom(laws, 2);
    takeFrom(acronyms, 1);
    takeFrom(nouns, 4);
    takeFrom(nums, 1);
    // Fill remaining slots up to 8 from leftovers (preferring domain nouns, then laws/acronyms/nums)
    takeFrom(nouns, 8);
    takeFrom(acronyms, 8);
    takeFrom(laws, 8);
    takeFrom(nums, 8);

    return chosen;
  }

  function keywordMatchesText(normUser, kw) {
    const nKw = normalizeDe(kw);
    if (!nKw) return false;
    if (normUser.includes(nKw)) return true;

    // Compact match (ignoring spaces/hyphens, e.g. "§11 bbig" vs "§ 11 bbig", "DIN A4" vs "DIN-A4")
    const compactUser = normUser.replace(/[\s\-./]+/g, "");
    const compactKw = nKw.replace(/[\s\-./]+/g, "");
    if (compactKw.length >= 3 && compactUser.includes(compactKw)) return true;

    // Legal citation: if keyword is "§ 22 BBiG", also accept "§22" or "22 bbig"
    const lawM = nKw.match(/^§\s*(\d+[a-z]?)(?:\s+([a-z0-9]+))?/);
    if (lawM) {
      const numPart = lawM[1];
      const lawPart = lawM[2] || "";
      if (normUser.includes("§ " + numPart) || compactUser.includes("§" + numPart)) {
        if (!lawPart || normUser.includes(lawPart)) return true;
      }
      if (lawPart && normUser.includes(numPart) && normUser.includes(lawPart)) return true;
    }

    // Number + unit tolerance (e.g. "40 std" / "40 stunden", "30 min" / "30 minuten")
    const nuM = nKw.match(/^(\d+(?:[.,]\d+)?)\s*([a-z%€]+)/);
    if (nuM) {
      const nVal = nuM[1];
      const unitPrefix = nuM[2].slice(0, 3);
      const re = new RegExp(`\\b${nVal.replace(".", "[.,]")}\\s*${unitPrefix}`, "i");
      if (re.test(normUser)) return true;
    }

    // German word stem tolerance for nouns >= 7 chars (handles plural/case endings like -en, -ung, -s, -er)
    if (!nKw.includes(" ") && nKw.length >= 7) {
      const stem = nKw.slice(0, Math.max(6, nKw.length - 2));
      if (normUser.includes(stem)) return true;
    }

    return false;
  }

  function gradeOpenAnswer(userText, q) {
    const keywords = extractOpenKeywords(q);
    const raw = String(userText || "").trim();
    const normUser = normalizeDe(raw);

    if (!keywords.length) {
      const ok = raw.length >= 20;
      return {
        scorePct: ok ? 100 : 0,
        matched: [],
        missing: [],
        total: 0,
        verdictDe: ok ? "Antwort erfasst — vergleiche mit der Musterlösung." : "Bitte ausführlicher antworten.",
        verdictFa: ok ? "پاسخ ثبت شد — با پاسخ نمونه مقایسه کن." : "پاسخ خیلی کوتاه است.",
        color: ok ? "var(--ok)" : "var(--warn)"
      };
    }

    const matched = [];
    const missing = [];
    keywords.forEach((kw) => {
      if (normUser && keywordMatchesText(normUser, kw)) matched.push(kw);
      else missing.push(kw);
    });

    const scorePct = Math.round((matched.length / keywords.length) * 100);
    let verdictDe, verdictFa, color;
    if (scorePct >= 75) {
      verdictDe = "Stark! Die wichtigsten IHK-Schlüsselbegriffe sind enthalten.";
      verdictFa = "عالی! کلیدواژه‌های اصلی IHK توی جوابت هست.";
      color = "var(--ok)";
    } else if (scorePct >= 45) {
      verdictDe = "Guter Ansatz — ergänze noch die fehlenden Fachbegriffe / Paragrafen.";
      verdictFa = "شروع خوبیه — ولی چند اصطلاح/ماده کلیدی جا افتاده که پایین مشخص شده.";
      color = "var(--warn)";
    } else {
      verdictDe = "Noch ausbaufähig — vergleiche deine Antwort genau mit der Musterlösung.";
      verdictFa = "نیاز به تکمیل داره — کلیدواژه‌های قرمز و پاسخ نمونه پایین رو دقیق بخون.";
      color = "var(--bad)";
    }

    return { scorePct, matched, missing, total: keywords.length, verdictDe, verdictFa, color };
  }

  function buildStichwortResultHtml(res) {
    return `
      <div class="kw-check-card" style="border-color:${res.color};">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <strong class="ltr" lang="de">🔎 Stichwort-Check (IHK-Bewertung)</strong>
          <span class="tag ltr" style="background:var(--card);border:1.5px solid ${res.color};color:${res.color};font-size:0.84rem;">
            ${res.scorePct}% (${res.matched.length}/${res.total} Begriffe)
          </span>
        </div>
        <div class="progress-outer" style="margin-bottom:10px;">
          <div class="progress-inner" style="width:${res.scorePct}%;background:${res.color};"></div>
        </div>
        <div class="ltr" lang="de" style="font-size:0.87rem;font-weight:700;color:${res.color};margin-bottom:4px;">${esc(res.verdictDe)}</div>
        <div class="rtl fa-hideable" lang="fa" style="font-size:0.85rem;color:var(--text-soft);margin-bottom:10px;">${esc(res.verdictFa)}</div>
        <div class="kw-pills-wrap ltr" lang="de">
          ${res.matched.map((k) => `<span class="kw-pill kw-ok">✅ ${esc(k)}</span>`).join("")}
          ${res.missing.map((k) => `<span class="kw-pill kw-miss">❌ ${esc(k)}</span>`).join("")}
        </div>
      </div>`;
  }

  function runOpenKeywordCheck(qId, textareaId, resultBoxId, modelBoxId) {
    const inp = document.getElementById(textareaId || "openTxt");
    const resBox = document.getElementById(resultBoxId || "openKwResult");
    const modBox = document.getElementById(modelBoxId || "openMod");
    const userTxt = inp ? inp.value : "";

    if (!userTxt.trim()) {
      toast("اول چند کلمه کلیدی آلمانی داخل کادر بنویس!");
      if (inp) inp.focus();
      return null;
    }

    const found = typeof root.lookupAny === "function" ? root.lookupAny(qId) : null;
    const q = found ? found.q : (activeCourse()?.OPEN_QUESTIONS || []).find((x) => x.id === qId);
    if (!q) return null;

    const res = gradeOpenAnswer(userTxt, q);
    if (resBox) {
      resBox.innerHTML = buildStichwortResultHtml(res);
      resBox.style.display = "block";
    }
    if (modBox) {
      modBox.classList.add("show");
    }

    // Store text & score without forcing ok/fail yet (user can confirm below)
    const st = getSt();
    const prev = (st.openAns && st.openAns[qId]) || {};
    st.openAns[qId] = { ...prev, txt: userTxt, kwScore: res.scorePct, ts: Date.now() };
    saveSt();
    return res;
  }

  // ===================== 4. GLOBAL INSTANT SEARCH (Ctrl+K) =====================
  let searchOpen = false;
  let searchScope = "all"; // "course" | "all"
  let searchType = "all";  // "all" | "cheat" | "learn" | "mc" | "cloze" | "open" | "flash"
  let searchResults = [];
  let searchActiveIdx = 0;

  function stripHtml(html) {
    return String(html || "")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\s+/g, " ")
      .trim();
  }

  function highlightMatch(text, query) {
    const safe = esc(text);
    const q = String(query || "").trim();
    if (!q) return safe;
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try {
      return safe.replace(new RegExp(`(${escapedQ})`, "gi"), "<mark>$1</mark>");
    } catch (e) {
      return safe;
    }
  }

  function buildSearchCorpus(scope) {
    const courses = scope === "course"
      ? [activeCourse()].filter(Boolean)
      : (root.COURSES || []);
    const items = [];

    courses.forEach((c) => {
      // Cheat sheet sections
      if (c.CHEAT_SHEET_HTML) {
        const parts = c.CHEAT_SHEET_HTML.split(/(?=<h[234][^>]*>)/i);
        let hCounter = 0;
        parts.forEach((chunk) => {
          const hMatch = chunk.match(/<h[234][^>]*>([\s\S]*?)<\/h[234]>/i);
          const headingIdx = hMatch ? hCounter++ : -1;
          const heading = hMatch ? stripHtml(hMatch[1]) : `${c.shortTitle} — Spickzettel`;
          const body = stripHtml(chunk);
          if (body.length > 10) {
            items.push({
              type: "cheat", typeLabel: "📋 خلاصه", courseId: c.id, courseName: c.shortTitle,
              title: heading.slice(0, 120), snippet: body.slice(0, 220),
              searchText: (heading + " " + body).toLowerCase(),
              headingIdx
            });
          }
        });
      }

      // Learn modules
      (c.LEARN_MODULES || []).forEach((m, idx) => {
        const blocksTxt = (m.blocks || []).map((b) => `${b.h || ""} ${stripHtml(b.de)} ${stripHtml(b.p)}`).join(" ");
        const fullTxt = `${m.title || ""} ${blocksTxt} ${stripHtml(m.simpleAlt)} ${stripHtml(m.storyAlt)}`;
        items.push({
          type: "learn", typeLabel: "📚 آموزش", courseId: c.id, courseName: c.shortTitle,
          itemId: m.id, idx,
          title: stripHtml(m.title), snippet: stripHtml(blocksTxt).slice(0, 200),
          searchText: fullTxt.toLowerCase()
        });
      });

      // MC questions
      (c.MC_QUESTIONS || []).forEach((q, idx) => {
        const optsTxt = (q.options || []).map((o) => `${o.de} ${o.fa}`).join(" ");
        const fullTxt = `${q.topic || ""} ${q.deQ || ""} ${q.faQ || ""} ${optsTxt} ${q.deExp || ""} ${q.faExp || ""}`;
        items.push({
          type: "mc", typeLabel: "🎯 تست", courseId: c.id, courseName: c.shortTitle,
          itemId: q.id, idx, topic: q.topic,
          title: q.deQ, snippet: `${q.topic || ""} • ${q.faQ || ""}`.slice(0, 190),
          searchText: fullTxt.toLowerCase()
        });
      });

      // Cloze questions
      (c.CLOZE_QUESTIONS || []).forEach((q, idx) => {
        const line = `${q.deBefore || ""} [${q.answer || ""}] ${q.deAfter || ""}`;
        const fullTxt = `${q.topic || ""} ${line} ${q.faHint || ""} ${q.faExp || ""}`;
        items.push({
          type: "cloze", typeLabel: "✍️ جای خالی", courseId: c.id, courseName: c.shortTitle,
          itemId: q.id, idx, topic: q.topic,
          title: line, snippet: `${q.topic || ""} • ${q.faHint || ""}`.slice(0, 190),
          searchText: fullTxt.toLowerCase()
        });
      });

      // Open questions
      (c.OPEN_QUESTIONS || []).forEach((q, idx) => {
        const fullTxt = `${q.topic || ""} ${q.deQ || ""} ${q.faQ || ""} ${q.deModel || ""} ${q.faModel || ""}`;
        items.push({
          type: "open", typeLabel: "📝 تشریحی", courseId: c.id, courseName: c.shortTitle,
          itemId: q.id, idx, topic: q.topic,
          title: q.deQ, snippet: `${q.topic || ""} • ${q.faQ || ""}`.slice(0, 190),
          searchText: fullTxt.toLowerCase()
        });
      });

      // Flashcards
      (c.FLASHCARDS || []).forEach((f, idx) => {
        const fullTxt = `${f.de || ""} ${f.fa || ""} ${f.tip || ""}`;
        items.push({
          type: "flash", typeLabel: "🃏 فلش‌کارت", courseId: c.id, courseName: c.shortTitle,
          itemId: f.id, idx,
          title: f.de, snippet: `${f.fa || ""} • ${f.tip || ""}`.slice(0, 190),
          searchText: fullTxt.toLowerCase()
        });
      });
    });

    return items;
  }

  function ensureSearchModal() {
    if (document.getElementById("globalSearchModal")) return;
    const div = document.createElement("div");
    div.id = "globalSearchModal";
    div.className = "search-overlay";
    div.style.display = "none";
    div.onclick = (e) => { if (e.target === div) closeGlobalSearch(); };
    div.innerHTML = `
      <div class="search-dialog" role="dialog" aria-modal="true" aria-label="Global Search">
        <div class="search-head">
          <span style="font-size:1.15rem;">🔍</span>
          <input type="text" id="globalSearchInput" class="search-input"
            placeholder="Suche in allen Kursen, §§, Begriffen... / جستجو در همه درس‌ها و قوانین..."
            autocomplete="off" spellcheck="false" />
          <kbd class="search-kbd">ESC</kbd>
          <button type="button" class="pill pill-sm" onclick="STUDY_TOOLS.closeGlobalSearch()">✕</button>
        </div>
        <div class="search-bar-filters">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="pill pill-sm search-scope-btn" data-sc="course" onclick="STUDY_TOOLS.setSearchScope('course')">🎯 فقط این درس</button>
            <button type="button" class="pill pill-sm search-scope-btn active" data-sc="all" onclick="STUDY_TOOLS.setSearchScope('all')">🌐 همه درس‌ها</button>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;" id="searchTypeBar">
            <button type="button" class="pill pill-sm search-type-btn active" data-tp="all" onclick="STUDY_TOOLS.setSearchType('all')">همه</button>
            <button type="button" class="pill pill-sm search-type-btn" data-tp="cheat" onclick="STUDY_TOOLS.setSearchType('cheat')">📋 خلاصه</button>
            <button type="button" class="pill pill-sm search-type-btn" data-tp="learn" onclick="STUDY_TOOLS.setSearchType('learn')">📚 آموزش</button>
            <button type="button" class="pill pill-sm search-type-btn" data-tp="mc" onclick="STUDY_TOOLS.setSearchType('mc')">🎯 تست</button>
            <button type="button" class="pill pill-sm search-type-btn" data-tp="cloze" onclick="STUDY_TOOLS.setSearchType('cloze')">✍️ جای خالی</button>
            <button type="button" class="pill pill-sm search-type-btn" data-tp="open" onclick="STUDY_TOOLS.setSearchType('open')">📝 تشریحی</button>
            <button type="button" class="pill pill-sm search-type-btn" data-tp="flash" onclick="STUDY_TOOLS.setSearchType('flash')">🃏 فلش‌کارت</button>
          </div>
        </div>
        <div class="search-results" id="globalSearchResults"></div>
        <div class="search-foot fa-hideable">
          <span>↑↓ حرکت • Enter پرش مستقیم • Esc بستن</span>
          <span id="searchCountLabel"></span>
        </div>
      </div>`;
    document.body.appendChild(div);

    const inp = document.getElementById("globalSearchInput");
    inp.addEventListener("input", () => runGlobalSearch(inp.value));
    inp.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (searchResults.length) {
          searchActiveIdx = (searchActiveIdx + 1) % searchResults.length;
          renderSearchResults(inp.value);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (searchResults.length) {
          searchActiveIdx = (searchActiveIdx - 1 + searchResults.length) % searchResults.length;
          renderSearchResults(inp.value);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (searchResults[searchActiveIdx]) jumpToSearchResult(searchActiveIdx);
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeGlobalSearch();
      }
    });
  }

  function openGlobalSearch(prefill) {
    ensureSearchModal();
    searchOpen = true;
    const modal = document.getElementById("globalSearchModal");
    modal.style.display = "flex";
    const inp = document.getElementById("globalSearchInput");
    if (typeof prefill === "string") inp.value = prefill;
    runGlobalSearch(inp.value);
    setTimeout(() => { inp.focus(); inp.select(); }, 25);
  }

  function closeGlobalSearch() {
    searchOpen = false;
    const modal = document.getElementById("globalSearchModal");
    if (modal) modal.style.display = "none";
  }

  function setSearchScope(sc) {
    searchScope = sc === "course" ? "course" : "all";
    document.querySelectorAll(".search-scope-btn").forEach((b) => b.classList.toggle("active", b.dataset.sc === searchScope));
    const inp = document.getElementById("globalSearchInput");
    runGlobalSearch(inp ? inp.value : "");
  }

  function setSearchType(tp) {
    searchType = tp || "all";
    document.querySelectorAll(".search-type-btn").forEach((b) => b.classList.toggle("active", b.dataset.tp === searchType));
    const inp = document.getElementById("globalSearchInput");
    runGlobalSearch(inp ? inp.value : "");
  }

  function runGlobalSearch(rawQuery) {
    const q = String(rawQuery || "").trim();
    const corpus = buildSearchCorpus(searchScope);
    const filteredByType = searchType === "all" ? corpus : corpus.filter((it) => it.type === searchType);

    if (!q) {
      // Show quick suggestions (bookmarks + first few items)
      searchResults = filteredByType.slice(0, 12);
    } else {
      const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
      const scored = [];
      filteredByType.forEach((it) => {
        if (!tokens.every((tk) => it.searchText.includes(tk))) return;
        let score = 10;
        const tLow = (it.title || "").toLowerCase();
        if (tLow.includes(q.toLowerCase())) score += 40;
        if (it.courseId === activeCourse()?.id) score += 8;
        scored.push({ it, score });
      });
      scored.sort((a, b) => b.score - a.score);
      searchResults = scored.slice(0, 40).map((x) => x.it);
    }
    searchActiveIdx = 0;
    renderSearchResults(q);
  }

  function renderSearchResults(q) {
    const box = document.getElementById("globalSearchResults");
    const cnt = document.getElementById("searchCountLabel");
    if (!box) return;
    if (cnt) cnt.textContent = `${searchResults.length} نتیجه`;

    if (!searchResults.length) {
      box.innerHTML = `<div style="text-align:center;padding:30px;color:var(--muted);">
        <div style="font-size:1.8rem;margin-bottom:6px;">🔎</div>
        <div>موردی با «<strong>${esc(q)}</strong>» پیدا نشد.</div>
      </div>`;
      return;
    }

    box.innerHTML = searchResults.map((it, i) => `
      <button type="button" class="search-item ${i === searchActiveIdx ? "active" : ""}" onclick="STUDY_TOOLS.jumpToSearchResult(${i})">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <span class="tag" style="background:var(--primary-soft);color:var(--primary);border:1px solid rgba(59,130,246,0.35);">${it.typeLabel}</span>
          <span style="font-size:0.75rem;color:var(--muted);">${esc(it.courseName)}</span>
        </div>
        <div class="ltr" lang="de" style="font-weight:700;font-size:0.9rem;color:var(--text);">${highlightMatch(it.title, q)}</div>
        <div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);margin-top:3px;line-height:1.55;">${highlightMatch(it.snippet, q)}</div>
      </button>`).join("");
  }

  function jumpToSearchResult(i) {
    const it = searchResults[i];
    if (!it) return;
    const st = getSt();

    if (st.activeCourseId !== it.courseId) {
      st.activeCourseId = it.courseId;
      saveSt();
    }

    closeGlobalSearch();

    if (it.type === "mc") {
      if (typeof root.resetFiltersForJump === "function") root.resetFiltersForJump("mc");
      st.mcIdx = it.idx;
      saveSt();
      root.switchTab("mc");
      if (typeof root.scrollToQuestionTop === "function") root.scrollToQuestionTop("#mcArea");
    } else if (it.type === "cloze") {
      st.clozeIdx = it.idx;
      saveSt();
      root.switchTab("cloze");
      if (typeof root.scrollToQuestionTop === "function") root.scrollToQuestionTop("#clozeArea");
    } else if (it.type === "open") {
      if (typeof root.resetFiltersForJump === "function") root.resetFiltersForJump("open");
      st.openIdx = it.idx;
      saveSt();
      root.switchTab("open");
      if (typeof root.scrollToQuestionTop === "function") root.scrollToQuestionTop("#openArea");
    } else if (it.type === "flash") {
      if (typeof root.resetFiltersForJump === "function") root.resetFiltersForJump("flash");
      st.flashIdx = it.idx;
      saveSt();
      root.switchTab("flash");
    } else if (it.type === "learn") {
      root.switchTab("learn");
      setTimeout(() => {
        const el = document.getElementById("litem-" + it.itemId);
        if (el) {
          el.classList.add("open");
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 60);
    } else if (it.type === "cheat") {
      root.switchTab("cheat");
      setTimeout(() => {
        const headings = document.querySelectorAll("#cheatContainer h2, #cheatContainer h3, #cheatContainer h4");
        const target = (typeof it.headingIdx === "number" && it.headingIdx >= 0) ? headings[it.headingIdx] : headings[0];
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }

  // ===================== 5. MIXED KLASSENARBEIT SIMULATOR (10 MC + 4 Cloze + 2 Open) =====================
  let mixedKA = null;
  let mixedTimerId = null;

  function stopMixedKASafely() {
    if (mixedTimerId) { clearInterval(mixedTimerId); mixedTimerId = null; }
    mixedKA = null;
  }

  function isMixedKARunning() {
    return !!mixedKA;
  }

  function startMixedKA(deOnly) {
    const c = activeCourse();
    if (!c) return;
    if (typeof root.stopSimSafely === "function") root.stopSimSafely();
    stopMixedKASafely();

    const shuffle = root.shuffle || ((a) => [...a].sort(() => Math.random() - 0.5));
    const mcList = shuffle(c.MC_QUESTIONS || []).slice(0, Math.min(10, (c.MC_QUESTIONS || []).length))
      .map((q) => ({ kind: "mc", q, maxPts: 1 }));
    const clList = shuffle(c.CLOZE_QUESTIONS || []).slice(0, Math.min(4, (c.CLOZE_QUESTIONS || []).length))
      .map((q) => ({ kind: "cloze", q, maxPts: 1.5 }));
    const opList = shuffle(c.OPEN_QUESTIONS || []).slice(0, Math.min(2, (c.OPEN_QUESTIONS || []).length))
      .map((q) => ({ kind: "open", q, maxPts: 4 }));

    const items = [...mcList, ...clList, ...opList];
    if (!items.length) { toast("برای این درس سوالی پیدا نشد!"); return; }

    mixedKA = {
      courseId: c.id,
      courseTitle: c.shortTitle,
      items,
      idx: 0,
      answers: {}, // idx -> { sel } | { val } | { txt, kwRes }
      deOnly: !!deOnly,
      secLeft: 25 * 60
    };

    if (typeof root.pushAppHistory === "function") root.pushAppHistory("sim", "simRunning");
    const intEl = document.getElementById("simIntro");
    const resEl = document.getElementById("simResult");
    const runEl = document.getElementById("simRunning");
    if (intEl) intEl.style.display = "none";
    if (resEl) resEl.style.display = "none";
    if (runEl) runEl.style.display = "block";

    mixedTimerId = setInterval(() => {
      if (!mixedKA) { clearInterval(mixedTimerId); mixedTimerId = null; return; }
      mixedKA.secLeft--;
      const t = document.getElementById("mixedKaTimer");
      if (t) {
        const m = String(Math.floor(mixedKA.secLeft / 60)).padStart(2, "0");
        const s = String(mixedKA.secLeft % 60).padStart(2, "0");
        t.textContent = `⏱️ ${m}:${s}`;
      }
      if (mixedKA.secLeft <= 0) finishMixedKA();
    }, 1000);

    renderMixedKA();
    if (typeof root.scrollToQuestionTop === "function") root.scrollToQuestionTop("#mixedKaAnchor");
  }

  function saveCurrentMixedInput() {
    if (!mixedKA) return;
    const item = mixedKA.items[mixedKA.idx];
    if (!item) return;
    if (item.kind === "cloze") {
      const el = document.getElementById("mixedClozeInp");
      if (el && el.value.trim()) mixedKA.answers[mixedKA.idx] = { val: el.value.trim() };
    } else if (item.kind === "open") {
      const el = document.getElementById("mixedOpenTxt");
      if (el) {
        const prev = mixedKA.answers[mixedKA.idx] || {};
        mixedKA.answers[mixedKA.idx] = { ...prev, txt: el.value };
      }
    }
  }

  function jumpMixedKA(i) {
    if (!mixedKA) return;
    saveCurrentMixedInput();
    mixedKA.idx = Math.max(0, Math.min(mixedKA.items.length - 1, i));
    renderMixedKA();
    if (typeof root.scrollToQuestionTop === "function") root.scrollToQuestionTop("#mixedKaAnchor");
  }

  function pickMixedMc(origIdx) {
    if (!mixedKA) return;
    mixedKA.answers[mixedKA.idx] = { sel: origIdx };
    renderMixedKA();
  }

  function testMixedOpenKeywords() {
    if (!mixedKA) return;
    saveCurrentMixedInput();
    const item = mixedKA.items[mixedKA.idx];
    if (!item || item.kind !== "open") return;
    const txt = (mixedKA.answers[mixedKA.idx] && mixedKA.answers[mixedKA.idx].txt) || "";
    if (!txt.trim()) { toast("اول پاسخ آلمانی خودت رو بنویس!"); return; }
    const kwRes = gradeOpenAnswer(txt, item.q);
    mixedKA.answers[mixedKA.idx] = { txt, kwRes };
    renderMixedKA();
  }

  function renderMixedKA() {
    if (!mixedKA) return;
    const runEl = document.getElementById("simRunning");
    if (!runEl) return;

    const item = mixedKA.items[mixedKA.idx];
    const q = item.q;
    const ans = mixedKA.answers[mixedKA.idx] || {};
    const m = String(Math.floor(mixedKA.secLeft / 60)).padStart(2, "0");
    const s = String(mixedKA.secLeft % 60).padStart(2, "0");
    const kindTag = item.kind === "mc"
      ? `<span class="tag tag-t3">🎯 Teil A: Multiple Choice (1 Pkt.)</span>`
      : (item.kind === "cloze"
        ? `<span class="tag tag-t2">✍️ Teil B: Lückentext (1,5 Pkt.)</span>`
        : `<span class="tag tag-inf">📝 Teil C: Offene Frage / Stichwort-Check (4 Pkt.)</span>`);

    const palHtml = mixedKA.items.map((it, i) => {
      const a = mixedKA.answers[i];
      const hasAns = it.kind === "mc" ? (a && a.sel !== undefined) : (it.kind === "cloze" ? !!(a && a.val) : !!(a && a.txt && a.txt.trim()));
      const ico = it.kind === "mc" ? "" : (it.kind === "cloze" ? "✍" : "📝");
      return `<button type="button" class="pal-dot ${(i === mixedKA.idx ? "current " : "") + (hasAns ? "ok" : "")}" onclick="STUDY_TOOLS.jumpMixedKA(${i})" title="Aufgabe ${i + 1} (${it.kind})">${ico}${i + 1}</button>`;
    }).join("");

    let bodyHtml = "";
    if (item.kind === "mc") {
      const letters = ["A", "B", "C", "D"];
      const order = typeof root.getOptionOrder === "function" ? root.getOptionOrder(q.id, q.options.length) : q.options.map((_, idx) => idx);
      bodyHtml = `
        <div class="de-box ltr" lang="de">
          <div class="de-box-inner"><span class="box-eyebrow">🇩🇪 Aufgabe ${mixedKA.idx + 1} (MC)</span>${esc(q.deQ)}</div>
          <button type="button" class="speak-btn" onclick="speakDE(STUDY_TOOLS.getMixedQText())">🔊</button>
        </div>
        ${typeof root.renderDeTable === "function" ? root.renderDeTable(q.deTable) : ""}
        ${!mixedKA.deOnly ? `<div class="fa-box rtl fa-hideable" lang="fa"><span class="fa-eyebrow">🇮🇷 ترجمه سوال</span>${esc(q.faQ)}</div>` : ""}
        <div class="options-list">
          ${order.map((origIdx, dispIdx) => `
            <button type="button" class="opt-btn" style="${ans.sel === origIdx ? "border-color:var(--primary);background:rgba(59,130,246,0.18);" : ""}" onclick="STUDY_TOOLS.pickMixedMc(${origIdx})">
              <div class="opt-de ltr" lang="de"><span class="opt-letter">${letters[dispIdx]}</span><span>${esc(q.options[origIdx].de)}</span></div>
              ${!mixedKA.deOnly ? `<div class="opt-fa rtl fa-hideable" lang="fa">${esc(q.options[origIdx].fa)}</div>` : ""}
            </button>`).join("")}
        </div>`;
    } else if (item.kind === "cloze") {
      const bankOrd = typeof root.getOptionOrder === "function"
        ? root.getOptionOrder(q.id, q.bank.length).map((idx) => q.bank[idx])
        : q.bank;
      bodyHtml = `
        <div class="de-box ltr" lang="de">
          <div class="de-box-inner"><span class="box-eyebrow">🇩🇪 Aufgabe ${mixedKA.idx + 1} (Lückentext)</span>${esc(q.deBefore)}<span style="color:var(--warn);border-bottom:2px dashed var(--warn);padding:0 8px;">${ans.val ? esc(ans.val) : "________"}</span>${esc(q.deAfter)}</div>
        </div>
        ${!mixedKA.deOnly ? `<div class="fa-box rtl fa-hideable" lang="fa"><span class="fa-eyebrow">💡 راهنمای فارسی</span>${esc(q.faHint)}</div>` : ""}
        <div style="margin-top:14px;display:flex;gap:9px;flex-wrap:wrap;align-items:center;">
          <input type="text" class="text-input" id="mixedClozeInp" placeholder="Deutschen Fachbegriff eingeben..." value="${esc(ans.val || "")}"
            oninput="STUDY_TOOLS.updateMixedCloze(this.value)" />
        </div>
        <div class="word-bank">
          ${bankOrd.map((w) => `<button type="button" class="word-chip" data-w="${esc(w)}" onclick="document.getElementById('mixedClozeInp').value=this.dataset.w;STUDY_TOOLS.updateMixedCloze(this.dataset.w)">${esc(w)}</button>`).join("")}
        </div>`;
    } else {
      bodyHtml = `
        <div class="de-box ltr" lang="de">
          <div class="de-box-inner"><span class="box-eyebrow">🇩🇪 Aufgabe ${mixedKA.idx + 1} (Offene Aufgabe — ${q.pts || 4} Pkt.)</span>${esc(q.deQ)}</div>
          <button type="button" class="speak-btn" onclick="speakDE(STUDY_TOOLS.getMixedQText())">🔊</button>
        </div>
        ${!mixedKA.deOnly ? `<div class="fa-box rtl fa-hideable" lang="fa"><span class="fa-eyebrow">🇮🇷 ترجمه سوال</span>${esc(q.faQ)}</div>` : ""}
        <textarea class="open-area ltr" id="mixedOpenTxt" lang="de" placeholder="Schreibe deine deutsche Prüfungsantwort mit Fachbegriffen & Paragrafen (§)..." oninput="STUDY_TOOLS.updateMixedOpen(this.value)">${esc(ans.txt || "")}</textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center;">
          <button type="button" class="btn btn-accent" onclick="STUDY_TOOLS.testMixedOpenKeywords()">🔎 Antwort prüfen (Stichwort-Check)</button>
          <span class="fa-hideable" style="font-size:0.82rem;color:var(--muted);">پاسخ تشریحی با کلیدواژه‌های IHK به‌طور خودکار نمره‌دهی می‌شود.</span>
        </div>
        ${ans.kwRes ? `<div style="margin-top:12px;">${buildStichwortResultHtml(ans.kwRes)}</div>` : ""}`;
    }

    runEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span style="font-weight:800;">📝 Gemischte KA — ${mixedKA.idx + 1} / ${mixedKA.items.length}</span>
          ${kindTag}
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="timer-badge" id="mixedKaTimer">⏱️ ${m}:${s}</span>
          <button type="button" class="btn btn-bad" onclick="if(confirm('امتحان ترکیبی پایان یابد و کارنامه تفکیکی محاسبه شود؟')) STUDY_TOOLS.finishMixedKA()">تحویل و کارنامه 🏁</button>
        </div>
      </div>
      <div class="palette">${palHtml}</div>
      <div id="mixedKaAnchor" class="q-stage">
        <div style="margin-bottom:8px;"><span class="tag" style="background:var(--bg-elev);border:1px solid var(--border);color:var(--muted);">📂 ${esc(q.topic || "")}</span></div>
        ${bodyHtml}
        <div class="q-footer">
          <button type="button" class="btn btn-outline" onclick="STUDY_TOOLS.jumpMixedKA(${mixedKA.idx - 1})" ${mixedKA.idx === 0 ? "disabled" : ""}>➡️ قبلی</button>
          ${mixedKA.idx < mixedKA.items.length - 1
            ? `<button type="button" class="btn" onclick="STUDY_TOOLS.jumpMixedKA(${mixedKA.idx + 1})">بعدی ⬅️</button>`
            : `<button type="button" class="btn btn-ok" onclick="STUDY_TOOLS.finishMixedKA()">تحویل برگه و کارنامه کامل 🏁</button>`}
        </div>
      </div>`;
  }

  function updateMixedCloze(v) {
    if (!mixedKA) return;
    mixedKA.answers[mixedKA.idx] = { val: String(v || "").trim() };
  }
  function updateMixedOpen(v) {
    if (!mixedKA) return;
    const prev = mixedKA.answers[mixedKA.idx] || {};
    mixedKA.answers[mixedKA.idx] = { ...prev, txt: String(v || "") };
  }
  function getMixedQText() {
    if (!mixedKA) return "";
    const it = mixedKA.items[mixedKA.idx];
    return it && it.q ? (it.q.deQ || "") : "";
  }

  function finishMixedKA() {
    if (!mixedKA) return;
    saveCurrentMixedInput();
    clearInterval(mixedTimerId);
    mixedTimerId = null;

    const st = getSt();
    ensureV5StateFields(st);
    const now = Date.now();
    let earnedPts = 0, maxPts = 0;
    const topicStats = {}; // topic -> { earned, max, count }
    const reviewItems = [];
    let mcOk = 0, mcTot = 0, clOk = 0, clTot = 0, opPtsSum = 0, opMaxSum = 0;

    mixedKA.items.forEach((it, i) => {
      const q = it.q;
      const ans = mixedKA.answers[i] || {};
      const tp = q.topic || "Allgemein";
      if (!topicStats[tp]) topicStats[tp] = { earned: 0, max: 0, count: 0 };
      topicStats[tp].max += it.maxPts;
      topicStats[tp].count++;
      maxPts += it.maxPts;

      if (it.kind === "mc") {
        mcTot++;
        const ok = ans.sel === q.ans;
        if (ok) {
          mcOk++;
          earnedPts += it.maxPts;
          topicStats[tp].earned += it.maxPts;
          st.mcAns[q.id] = { sel: ans.sel, ok: true, ts: now };
          if (typeof root.clearMistake === "function") root.clearMistake(q.id);
          st.xp = (st.xp || 0) + 10;
        } else {
          if (ans.sel !== undefined) st.mcAns[q.id] = { sel: ans.sel, ok: false, ts: now };
          if (typeof root.addMistake === "function") root.addMistake(q.id);
          reviewItems.push({ kind: "mc", q, sel: ans.sel });
        }
        recordMastery(q.id, ok);
      } else if (it.kind === "cloze") {
        clTot++;
        const val = String(ans.val || "").trim();
        const norm = val.toLowerCase().replace(/\s+/g, " ");
        const ok = !!val && (q.accept || []).some((a) => a.toLowerCase().trim() === norm);
        if (ok) {
          clOk++;
          earnedPts += it.maxPts;
          topicStats[tp].earned += it.maxPts;
          st.clozeAns[q.id] = { val, ok: true, ts: now };
          if (typeof root.clearMistake === "function") root.clearMistake(q.id);
          st.xp = (st.xp || 0) + 10;
        } else {
          if (val) st.clozeAns[q.id] = { val, ok: false, ts: now };
          if (typeof root.addMistake === "function") root.addMistake(q.id);
          reviewItems.push({ kind: "cloze", q, val });
        }
        recordMastery(q.id, ok);
      } else if (it.kind === "open") {
        opMaxSum += it.maxPts;
        const txt = String(ans.txt || "");
        const kwRes = gradeOpenAnswer(txt, q);
        const pts = Math.round(((kwRes.scorePct / 100) * it.maxPts) * 10) / 10;
        opPtsSum += pts;
        earnedPts += pts;
        topicStats[tp].earned += pts;
        const ok = kwRes.scorePct >= 60;
        st.openAns[q.id] = { txt, ok, kwScore: kwRes.scorePct, ts: now };
        if (ok) {
          if (typeof root.clearMistake === "function") root.clearMistake(q.id);
          st.xp = (st.xp || 0) + 15;
        } else {
          if (typeof root.addMistake === "function") root.addMistake(q.id);
        }
        recordMastery(q.id, ok);
        reviewItems.push({ kind: "open", q, txt, kwRes, pts, maxPts: it.maxPts });
      }
    });

    const pct = maxPts ? Math.round((earnedPts / maxPts) * 100) : 0;
    const g = typeof root.germanGrade === "function" ? root.germanGrade(pct) : { n: `${pct}%`, c: "var(--primary)" };

    const topicArr = Object.entries(topicStats).map(([topic, d]) => ({
      topic,
      pct: d.max ? Math.round((d.earned / d.max) * 100) : 0,
      earned: Math.round(d.earned * 10) / 10,
      max: Math.round(d.max * 10) / 10
    })).sort((a, b) => a.pct - b.pct);

    st.examHistory.unshift({
      id: "ka_" + now,
      courseId: mixedKA.courseId,
      mode: mixedKA.deOnly ? "mixed_de" : "mixed_bi",
      pct,
      grade: g.n,
      ts: now,
      topics: topicArr.slice(0, 8)
    });
    if (st.examHistory.length > 30) st.examHistory = st.examHistory.slice(0, 30);
    saveSt();

    const runEl = document.getElementById("simRunning");
    const resEl = document.getElementById("simResult");
    if (runEl) runEl.style.display = "none";
    if (resEl) {
      resEl.style.display = "block";
      resEl.innerHTML = `
        <div style="text-align:center;padding:12px 0;">
          <h2>🏁 کارنامه Gemischte Klassenarbeit (${esc(mixedKA.courseTitle)})</h2>
          <div style="font-size:2.3rem;font-weight:800;color:${g.c};margin:10px 0;">Note: ${g.n}</div>
          <div style="font-size:1.05rem;font-weight:700;">امتیاز کل: ${Math.round(earnedPts * 10) / 10} از ${Math.round(maxPts * 10) / 10} (${pct}%)</div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:10px;font-size:0.85rem;color:var(--muted);">
            <span class="tag tag-t3">🎯 MC: ${mcOk}/${mcTot}</span>
            <span class="tag tag-t2">✍️ Cloze: ${clOk}/${clTot}</span>
            <span class="tag tag-inf">📝 Open: ${Math.round(opPtsSum * 10) / 10}/${opMaxSum} Pkt.</span>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button type="button" class="btn btn-accent" onclick="STUDY_TOOLS.startWeakSpotDrill()">🧠 شروع Schwächen-Turbo</button>
            <button type="button" class="btn" onclick="resetSimToIntro()">🔄 امتحان جدید</button>
            <button type="button" class="btn btn-bad" onclick="switchTab('mistakes')">🚨 بانک اشتباهات</button>
          </div>
        </div>

        <hr style="border-color:var(--border);margin:18px 0;"/>
        <h3 style="margin-bottom:12px;">📊 گزارش نقاط قوت و ضعف به تفکیک مبحث (Stärken &amp; Schwächen)</h3>
        <div style="margin-bottom:20px;">
          ${topicArr.map((t) => {
            const col = t.pct >= 80 ? "var(--ok)" : (t.pct >= 60 ? "var(--warn)" : "var(--bad)");
            const badge = t.pct >= 80 ? "🟢 Stärke" : (t.pct >= 60 ? "🟡 Ausbaufähig" : "🔴 Schwäche");
            return `<div class="topic-row">
              <div class="topic-top">
                <span class="ltr">${esc(t.topic)}</span>
                <span class="ltr" style="color:${col};">${badge} • ${t.earned}/${t.max} Pkt. (${t.pct}%)</span>
              </div>
              <div class="progress-outer"><div class="progress-inner" style="width:${t.pct}%;background:${col};"></div></div>
            </div>`;
          }).join("")}
        </div>

        ${reviewItems.length ? `
          <hr style="border-color:var(--border);margin:18px 0;"/>
          <h3 style="margin-bottom:12px;">🔍 تحلیل اشتباهات و تصحیح تشریحی (Stichwort-Check):</h3>
          ${reviewItems.map((r) => {
            if (r.kind === "mc") {
              return `<div class="card" style="background:var(--bg-elev);margin-bottom:14px;">
                <div class="de-box ltr" lang="de" style="margin-top:0;"><div class="de-box-inner">${esc(r.q.deQ)}</div></div>
                <div class="explain-box show is-bad" style="margin-top:10px;">${typeof root.buildCoachHtml === "function" ? root.buildCoachHtml(r.q, r.sel, false) : ""}</div>
              </div>`;
            }
            if (r.kind === "cloze") {
              return `<div class="card" style="background:var(--bg-elev);margin-bottom:14px;">
                <div class="de-box ltr" lang="de" style="margin-top:0;"><div class="de-box-inner">${esc(r.q.deBefore)} _____ ${esc(r.q.deAfter)}</div></div>
                <div class="explain-box show is-bad" style="margin-top:10px;">
                  <div class="ltr">Deine Antwort: <span class="chip">${esc(r.val || "—")}</span> → Lösung: <span class="chip" style="color:var(--ok);border-color:var(--ok);">${esc(r.q.answer)}</span></div>
                  <div class="coach-fa-note rtl fa-hideable" style="margin-top:8px;">${r.q.faExp || ""}</div>
                </div>
              </div>`;
            }
            return `<div class="card" style="background:var(--bg-elev);margin-bottom:14px;">
              <div class="de-box ltr" lang="de" style="margin-top:0;"><div class="de-box-inner"><span class="box-eyebrow">📝 Offene Aufgabe (${r.pts}/${r.maxPts} Pkt.)</span>${esc(r.q.deQ)}</div></div>
              <div style="margin-top:10px;">${buildStichwortResultHtml(r.kwRes)}</div>
              <div class="de-box ltr" lang="de" style="font-size:0.9rem;margin-top:10px;"><div class="de-box-inner"><span class="box-eyebrow">📌 Musterlösung</span>${esc(r.q.deModel)}</div></div>
              <div class="fa-box rtl fa-hideable" lang="fa">${esc(r.q.faModel)}</div>
            </div>`;
          }).join("")}
        ` : `<div style="text-align:center;color:var(--ok);font-weight:800;">🎉 فوق‌العاده! بدون خطای تستی و جای خالی!</div>`}
      `;
    }

    mixedKA = null;
    try {
      if (history.state && history.state.sub === "simRunning") {
        history.replaceState({ tab: "sim", courseId: st.activeCourseId, sub: "simResult", depth: root.getNavDepth ? root.getNavDepth() : 1 }, "", "#sim-result");
      }
    } catch (e) {}
    if (typeof root.updateBackButton === "function") root.updateBackButton();
    if (root.SYNC_ENGINE) root.SYNC_ENGINE.triggerAutoSyncIfEnabled();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===================== 5B. PLICKERS 40-FRAGEN-SPRINT (60 MIN / 100 PKT) =====================
  let plickersState = null;
  let plickersTimerId = null;

  function stopPlickersSafely() {
    if (plickersTimerId) { clearInterval(plickersTimerId); plickersTimerId = null; }
    plickersState = null;
  }

  function isPlickersRunning() {
    return !!plickersState;
  }

  function fmtDeNum(n) {
    return (Math.round(n * 10) / 10).toFixed(1).replace(".", ",").replace(",0", "");
  }

  function updateSimIntroForCourse() {
    const box = document.getElementById("plickersSimBox");
    if (!box) return;
    const c = activeCourse();
    const mcLen = (c && Array.isArray(c.MC_QUESTIONS)) ? c.MC_QUESTIONS.length : 0;
    const eligible = !!(c && (c.id === "lf03_netzwerk" || mcLen >= 40));
    box.style.display = eligible ? "block" : "none";
    const metaEl = document.getElementById("plickersCourseMeta");
    if (metaEl && c) {
      metaEl.textContent = `${c.shortTitle} · Pool: ${mcLen} MC-Fragen → 40 zufällige Fragen × 2,5 Pkt. = 100 Pkt.`;
    }
  }

  function buildPlickersPaceText(st) {
    const answeredCount = Object.keys(st.answers).length;
    const remainingQ = Math.max(1, st.qs.length - answeredCount);
    const remMinPerQ = (Math.max(0, st.secLeft) / 60) / remainingQ;
    const remStr = (Math.round(remMinPerQ * 10) / 10).toFixed(1).replace(".", ",");
    return {
      text: `Ø 1,5 Min/Frage · Rest: ${remStr} Min/Frage`,
      warn: remMinPerQ < 1.0 && answeredCount < st.qs.length
    };
  }

  function startPlickersSprint(deOnly) {
    const c = activeCourse();
    if (!c || !Array.isArray(c.MC_QUESTIONS) || c.MC_QUESTIONS.length < 40) {
      toast("برای حالت Plickers 40-Sprint حداقل ۴۰ سوال تستی در درس لازم است!");
      return;
    }
    if (typeof root.stopSimSafely === "function") root.stopSimSafely();
    stopMixedKASafely();
    stopPlickersSafely();

    const shuffle = root.shuffle || ((a) => [...a].sort(() => Math.random() - 0.5));
    const drawn = shuffle(c.MC_QUESTIONS).slice(0, 40);

    plickersState = {
      courseId: c.id,
      courseTitle: c.shortTitle,
      qs: drawn,
      idx: 0,
      answers: {}, // qId -> origIdx
      deOnly: !!deOnly,
      totalSec: 60 * 60,
      secLeft: 60 * 60
    };

    if (typeof root.pushAppHistory === "function") root.pushAppHistory("sim", "simRunning");
    const intEl = document.getElementById("simIntro");
    const resEl = document.getElementById("simResult");
    const runEl = document.getElementById("simRunning");
    if (intEl) intEl.style.display = "none";
    if (resEl) resEl.style.display = "none";
    if (runEl) runEl.style.display = "block";

    plickersTimerId = setInterval(() => {
      if (!plickersState) { clearInterval(plickersTimerId); plickersTimerId = null; return; }
      plickersState.secLeft--;
      const t = document.getElementById("plickersTimer");
      if (t) {
        const m = String(Math.floor(Math.max(0, plickersState.secLeft) / 60)).padStart(2, "0");
        const s = String(Math.max(0, plickersState.secLeft) % 60).padStart(2, "0");
        t.textContent = `⏱️ ${m}:${s}`;
      }
      const pEl = document.getElementById("plickersPaceBadge");
      if (pEl) {
        const pace = buildPlickersPaceText(plickersState);
        pEl.textContent = `⚡ ${pace.text}`;
        pEl.classList.toggle("pace-tight", pace.warn);
      }
      if (plickersState.secLeft <= 0) finishPlickersSprint();
    }, 1000);

    renderPlickersSprint();
    if (typeof root.scrollToQuestionTop === "function") root.scrollToQuestionTop("#plickersAnchor");
  }

  function jumpPlickers(i) {
    if (!plickersState) return;
    plickersState.idx = Math.max(0, Math.min(plickersState.qs.length - 1, i));
    renderPlickersSprint();
    if (typeof root.scrollToQuestionTop === "function") root.scrollToQuestionTop("#plickersAnchor");
  }

  function pickPlickers(origIdx) {
    if (!plickersState) return;
    const q = plickersState.qs[plickersState.idx];
    if (!q) return;
    plickersState.answers[q.id] = origIdx;
    renderPlickersSprint();
  }

  function getPlickersQText() {
    if (!plickersState) return "";
    const q = plickersState.qs[plickersState.idx];
    return q ? (q.deQ || "") : "";
  }

  function renderPlickersSprint() {
    if (!plickersState) return;
    const runEl = document.getElementById("simRunning");
    if (!runEl) return;

    const q = plickersState.qs[plickersState.idx];
    const sel = plickersState.answers[q.id];
    const answeredCount = Object.keys(plickersState.answers).length;
    const letters = ["A", "B", "C", "D"];
    const order = typeof root.getOptionOrder === "function"
      ? root.getOptionOrder(q.id, q.options.length)
      : q.options.map((_, idx) => idx);

    const m = String(Math.floor(Math.max(0, plickersState.secLeft) / 60)).padStart(2, "0");
    const s = String(Math.max(0, plickersState.secLeft) % 60).padStart(2, "0");
    const pace = buildPlickersPaceText(plickersState);

    const palHtml = plickersState.qs.map((it, i) => {
      const hasAns = plickersState.answers[it.id] !== undefined;
      return `<button type="button" class="pal-dot ${(i === plickersState.idx ? "current " : "") + (hasAns ? "ok" : "")}" onclick="STUDY_TOOLS.jumpPlickers(${i})" title="Frage ${i + 1}">${i + 1}</button>`;
    }).join("");

    runEl.innerHTML = `
      <div class="plickers-topbar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="tag tag-t1 ltr">⚡ Plickers 40-Sprint</span>
          <strong class="ltr">Frage ${plickersState.idx + 1} / ${plickersState.qs.length}</strong>
          <span class="tag ltr" style="background:var(--bg-elev);border:1px solid var(--border);color:var(--muted);">2,5 Pkt. · ${answeredCount}/40</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="plickers-pace-pill ltr ${pace.warn ? "pace-tight" : ""}" id="plickersPaceBadge">⚡ ${pace.text}</span>
          <span class="timer-badge" id="plickersTimer">⏱️ ${m}:${s}</span>
          <button type="button" class="btn btn-bad" onclick="if(confirm('آزمون Plickers 40-Sprint پایان یابد و کارنامه از ۱۰۰ امتیاز محاسبه شود؟')) STUDY_TOOLS.finishPlickersSprint()">تحویل و کارنامه 🏁</button>
        </div>
      </div>

      <div class="palette">${palHtml}</div>

      <div id="plickersAnchor" class="q-stage">
        <div class="q-meta-row">
          <span class="tag ltr" style="background:var(--bg-elev);border:1px solid var(--border);color:var(--muted);">📂 ${esc(q.topic || "")}</span>
          <span class="tag ltr" style="background:var(--primary-soft);border:1px solid rgba(59,130,246,0.35);color:var(--primary);">Plickers-Karte: A / B / C / D</span>
        </div>

        <div class="de-box ltr" lang="de">
          <div class="de-box-inner"><span class="box-eyebrow">🇩🇪 Plickers-Frage ${plickersState.idx + 1} (2,5 Punkte)</span>${esc(q.deQ)}</div>
          <button type="button" class="speak-btn" onclick="speakDE(STUDY_TOOLS.getPlickersQText())">🔊</button>
        </div>
        ${typeof root.renderDeTable === "function" ? root.renderDeTable(q.deTable) : ""}
        ${!plickersState.deOnly ? `<div class="fa-box rtl fa-hideable" lang="fa"><span class="fa-eyebrow">🇮🇷 ترجمه سوال</span>${esc(q.faQ)}</div>` : ""}

        <div class="options-list plickers-options-list">
          ${order.map((origIdx, dispIdx) => {
            const isPicked = sel === origIdx;
            return `
              <button type="button" class="opt-btn plickers-opt ${isPicked ? "plickers-selected" : ""}" data-disp="${dispIdx}" onclick="STUDY_TOOLS.pickPlickers(${origIdx})">
                <div class="opt-de ltr" lang="de">
                  <span class="plickers-card-badge" aria-hidden="true">${letters[dispIdx]}</span>
                  <span>${esc(q.options[origIdx].de)}</span>
                </div>
                ${!plickersState.deOnly ? `<div class="opt-fa rtl fa-hideable" lang="fa">${esc(q.options[origIdx].fa)}</div>` : ""}
              </button>`;
          }).join("")}
        </div>

        <div class="q-footer">
          <button type="button" class="btn btn-outline" onclick="STUDY_TOOLS.jumpPlickers(${plickersState.idx - 1})" ${plickersState.idx === 0 ? "disabled" : ""}>➡️ قبلی</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${plickersState.idx < plickersState.qs.length - 1
              ? `<button type="button" class="btn" onclick="STUDY_TOOLS.jumpPlickers(${plickersState.idx + 1})">بعدی ⬅️</button>`
              : `<button type="button" class="btn btn-ok" onclick="STUDY_TOOLS.finishPlickersSprint()">تحویل برگه و کارنامه ۱۰۰ امتیازی 🏁</button>`}
          </div>
        </div>
      </div>`;
  }

  function finishPlickersSprint() {
    if (!plickersState) return;
    clearInterval(plickersTimerId);
    plickersTimerId = null;

    const st = getSt();
    ensureV5StateFields(st);
    const now = Date.now();
    const ptsPerQ = 2.5;
    let correctCount = 0;
    const topicStats = {};
    const wrongs = [];

    plickersState.qs.forEach((q) => {
      const sel = plickersState.answers[q.id];
      const ok = sel === q.ans;
      const tp = q.topic || "Allgemein";
      if (!topicStats[tp]) topicStats[tp] = { correct: 0, total: 0, earned: 0, max: 0 };
      topicStats[tp].total++;
      topicStats[tp].max += ptsPerQ;

      if (ok) {
        correctCount++;
        topicStats[tp].correct++;
        topicStats[tp].earned += ptsPerQ;
        st.mcAns[q.id] = { sel, ok: true, ts: now };
        if (typeof root.clearMistake === "function") root.clearMistake(q.id);
        st.xp = (st.xp || 0) + 10;
      } else {
        if (sel !== undefined) st.mcAns[q.id] = { sel, ok: false, ts: now };
        if (typeof root.addMistake === "function") root.addMistake(q.id);
        wrongs.push({ q, sel });
      }
      recordMastery(q.id, ok);
    });

    const earnedPts = correctCount * ptsPerQ;
    const maxPts = plickersState.qs.length * ptsPerQ; // 100
    const pct = maxPts ? Math.round((earnedPts / maxPts) * 100) : 0;
    const g = typeof root.germanGrade === "function" ? root.germanGrade(pct) : { n: `${pct}%`, c: "var(--primary)" };

    const usedSec = Math.max(1, plickersState.totalSec - Math.max(0, plickersState.secLeft));
    const usedM = String(Math.floor(usedSec / 60)).padStart(2, "0");
    const usedS = String(usedSec % 60).padStart(2, "0");
    const avgMinPerQ = (usedSec / 60 / plickersState.qs.length).toFixed(2).replace(".", ",");

    const topicArr = Object.entries(topicStats).map(([topic, d]) => ({
      topic,
      correct: d.correct,
      total: d.total,
      earned: d.earned,
      max: d.max,
      pct: d.max ? Math.round((d.earned / d.max) * 100) : 0
    })).sort((a, b) => a.pct - b.pct);

    st.examHistory.unshift({
      id: "plickers_" + now,
      courseId: plickersState.courseId,
      mode: plickersState.deOnly ? "plickers_de" : "plickers_bi",
      pct,
      grade: g.n,
      ts: now,
      topics: topicArr.slice(0, 8)
    });
    if (st.examHistory.length > 30) st.examHistory = st.examHistory.slice(0, 30);
    saveSt();

    const runEl = document.getElementById("simRunning");
    const resEl = document.getElementById("simResult");
    if (runEl) runEl.style.display = "none";
    if (resEl) {
      resEl.style.display = "block";
      resEl.innerHTML = `
        <div style="text-align:center;padding:14px 0;">
          <h2 class="ltr" lang="de">⚡ Auswertung: Plickers 40-Fragen-Sprint (${esc(plickersState.courseTitle)})</h2>
          <div style="font-size:2.4rem;font-weight:800;color:${g.c};margin:10px 0;">Note: ${g.n}</div>
          <div class="ltr" style="font-size:1.15rem;font-weight:800;">${fmtDeNum(earnedPts)} / ${fmtDeNum(maxPts)} Punkte (${pct} %) · ${correctCount}/${plickersState.qs.length} richtig</div>
          <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <span class="tag tag-t3 ltr">⏱️ Zeit: ${usedM}:${usedS} / 60:00</span>
            <span class="tag tag-inf ltr">⚡ Ø ${avgMinPerQ} Min/Frage (Ziel: 1,5 Min)</span>
            <span class="tag ${wrongs.length ? "tag-t1" : "tag-t3"} ltr">❌ Fehler/Offen: ${wrongs.length}</span>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button type="button" class="btn btn-accent" onclick="STUDY_TOOLS.startWeakSpotDrill()">🧠 شروع Schwächen-Turbo</button>
            <button type="button" class="btn" onclick="resetSimToIntro()">🔄 آزمون Plickers جدید</button>
            <button type="button" class="btn btn-bad" onclick="switchTab('mistakes')">🚨 بانک اشتباهات</button>
          </div>
        </div>

        <hr style="border-color:var(--border);margin:18px 0;"/>
        <h3 style="margin-bottom:12px;"><span class="ltr">📊 Themen-Auswertung (Stärken &amp; Schwächen)</span> <span class="fa-hideable">— تفکیک نمره به مبحث</span></h3>
        <div style="margin-bottom:20px;">
          ${topicArr.map((t) => {
            const col = t.pct >= 80 ? "var(--ok)" : (t.pct >= 60 ? "var(--warn)" : "var(--bad)");
            const badge = t.pct >= 80 ? "🟢 Stärke" : (t.pct >= 60 ? "🟡 Ausbaufähig" : "🔴 Schwäche");
            return `<div class="topic-row">
              <div class="topic-top">
                <span class="ltr">${esc(t.topic)}</span>
                <span class="ltr" style="color:${col};">${badge} · ${t.correct}/${t.total} (${fmtDeNum(t.earned)}/${fmtDeNum(t.max)} Pkt. · ${t.pct}%)</span>
              </div>
              <div class="progress-outer"><div class="progress-inner" style="width:${t.pct}%;background:${col};"></div></div>
            </div>`;
          }).join("")}
        </div>

        ${wrongs.length ? `
          <hr style="border-color:var(--border);margin:18px 0;"/>
          <h3 style="margin-bottom:12px;"><span class="ltr">🔍 Fehleranalyse (${wrongs.length})</span> <span class="fa-hideable">— تحلیل دقیق اشتباهاتت</span></h3>
          ${wrongs.map(({ q, sel }) => `
            <div class="card" style="background:var(--bg-elev);margin-bottom:14px;">
              <div class="de-box ltr" lang="de" style="margin-top:0;"><div class="de-box-inner">${esc(q.deQ)}</div></div>
              ${typeof root.renderDeTable === "function" ? root.renderDeTable(q.deTable) : ""}
              <div class="explain-box show is-bad" style="margin-top:10px;">${typeof root.buildCoachHtml === "function" ? root.buildCoachHtml(q, sel, false) : ""}</div>
            </div>`).join("")}
        ` : `<div style="text-align:center;color:var(--ok);font-weight:800;">🎉 100 / 100 Punkte — Fehlerfrei! Note 1,0!</div>`}
      `;
    }

    plickersState = null;
    try {
      if (history.state && history.state.sub === "simRunning") {
        history.replaceState({ tab: "sim", courseId: st.activeCourseId, sub: "simResult", depth: root.getNavDepth ? root.getNavDepth() : 1 }, "", "#sim-result");
      }
    } catch (e) {}
    if (typeof root.updateBackButton === "function") root.updateBackButton();
    if (root.SYNC_ENGINE) root.SYNC_ENGINE.triggerAutoSyncIfEnabled();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===================== 6. SMART WEAK-SPOT DRILL (🧠 Schwächen-Turbo) =====================
  let drillState = null;

  function buildWeakSpotQueue(course, maxItems) {
    if (!course) return [];
    const limit = maxItems || 15;
    const pool = [];

    const pushPool = (arr, kind) => {
      (arr || []).forEach((q) => {
        const s = getItemStatus(q.id);
        let prio = 0;
        let reason = "";
        if (s.isWeak) { prio += 100; reason = "❌ Schwach / Fehler"; }
        if (s.bookmarked) { prio += 75; reason = reason ? `${reason} + 🔖` : "🔖 Gemerkt"; }
        if (s.isDue && s.isAnswered) { prio += 55; reason = reason || "⏰ Fällig (Leitner)"; }
        if (!s.isAnswered && q.tier === 1) { prio += 35; reason = reason || "🔴 حیاتی (جدید)"; }
        if (s.level === 0) prio += 15;
        else if (s.level === 1) prio += 8;
        if (!reason) reason = `Leitner L${s.level}`;
        const stObj = getSt();
        const mInfo = stObj.mastery && stObj.mastery[q.id];
        const mhInfo = stObj.mistakeHistory && stObj.mistakeHistory[q.id];
        const recentAt = Math.max(Number(mInfo && mInfo.lastAt) || 0, Number(mhInfo && mhInfo.lastAt) || 0);
        pool.push({ kind, q, prio, reason, prevLevel: s.level, recentAt });
      });
    };

    pushPool(course.MC_QUESTIONS, "mc");
    pushPool(course.CLOZE_QUESTIONS, "cloze");
    pushPool(course.OPEN_QUESTIONS, "open");
    pushPool(course.FLASHCARDS, "flash");

    // Sort by descending priority, then most-recently-missed first, then tiny jitter
    pool.sort((a, b) => (b.prio - a.prio) || (b.recentAt - a.recentAt) || (Math.random() - 0.5));
    return pool.slice(0, Math.min(limit, pool.length));
  }

  function startWeakSpotDrill() {
    const c = activeCourse();
    if (!c) return;
    const queue = buildWeakSpotQueue(c, 12);
    if (!queue.length) { toast("آیتمی برای تمرین پیدا نشد!"); return; }

    drillState = {
      courseId: c.id,
      courseTitle: c.shortTitle,
      queue,
      idx: 0,
      results: [], // { id, ok, prevLv, newLv }
      answeredCurrent: false,
      flashFlipped: false
    };

    root.switchTab("drill");
    renderDrillStep();
  }

  function renderDrillStep() {
    const box = document.getElementById("drillContainer");
    if (!box) return;
    if (drillState && activeCourse() && drillState.courseId !== activeCourse().id) {
      drillState = null;
    }
    if (!drillState) {
      const c = activeCourse();
      const rd = calcCourseReadiness(c);
      box.innerHTML = `
        <div class="card" style="text-align:center;">
          <h2>🧠 Schwächen-Turbo (تمرین هوشمند نقاط ضعف و Leitner)</h2>
          <p class="fa-hideable" style="color:var(--text-soft);margin:10px auto 16px;max-width:640px;">
            این موتور هوشمند به‌صورت خودکار خطاها (<strong>${rd.weakCount}</strong>)، بوکمارک‌ها (<strong>${rd.bookmarkedCount}</strong>) و کارت‌های سررسید لایتنر (<strong>${rd.dueCount}</strong>) این درس را اولویت‌بندی می‌کند تا با کمترین زمان بیشترین جهش را در <strong>Prüfungsreife</strong> داشته باشی.
          </p>
          <button type="button" class="btn btn-accent" onclick="STUDY_TOOLS.startWeakSpotDrill()">🚀 شروع جلسه ۱۲تایی Schwächen-Turbo</button>
        </div>`;
      return;
    }

    if (drillState.idx >= drillState.queue.length) {
      const okCount = drillState.results.filter((r) => r.ok).length;
      const tot = drillState.results.length || 1;
      const pct = Math.round((okCount / tot) * 100);
      const levelUps = drillState.results.filter((r) => r.newLv > r.prevLv).length;
      box.innerHTML = `
        <div class="card" style="text-align:center;">
          <div style="font-size:2.6rem;">🧠✨</div>
          <h2 style="margin:8px 0;">جلسه Schwächen-Turbo تموم شد!</h2>
          <p style="font-size:1.05rem;font-weight:800;color:var(--ok);margin:8px 0;">${okCount} از ${tot} موفق (${pct}%) • ${levelUps} ارتقای سطح Leitner ⬆️</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button type="button" class="btn btn-accent" onclick="STUDY_TOOLS.startWeakSpotDrill()">🔁 دور بعدی Schwächen-Turbo</button>
            <button type="button" class="btn btn-outline" onclick="switchTab('dashboard')">📊 بازگشت به داشبورد</button>
          </div>
        </div>`;
      if (root.SYNC_ENGINE) root.SYNC_ENGINE.triggerAutoSyncIfEnabled();
      return;
    }

    const item = drillState.queue[drillState.idx];
    const q = item.q;
    const progressPct = Math.round((drillState.idx / drillState.queue.length) * 100);

    const header = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
          <span class="tag tag-inf">🧠 Turbo ${drillState.idx + 1}/${drillState.queue.length}</span>
          <span class="tag tag-t2">${esc(item.reason)}</span>
          ${masteryBadgeHtml(q.id)}
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          ${bookmarkBtnHtml(q.id)}
          <button type="button" class="pill pill-sm" onclick="switchTab('dashboard')">✕ خروج</button>
        </div>
      </div>
      <div class="progress-outer" style="margin-bottom:14px;"><div class="progress-inner" style="width:${progressPct}%"></div></div>`;

    let body = "";
    if (item.kind === "mc") {
      const letters = ["A", "B", "C", "D"];
      const order = typeof root.getOptionOrder === "function" ? root.getOptionOrder(q.id, q.options.length) : q.options.map((_, i) => i);
      body = `
        <div class="de-box ltr" lang="de">
          <div class="de-box-inner"><span class="box-eyebrow">🎯 Multiple Choice • ${esc(q.topic || "")}</span>${esc(q.deQ)}</div>
          <button type="button" class="speak-btn" onclick="speakDE(STUDY_TOOLS.getDrillQText())">🔊</button>
        </div>
        ${typeof root.renderDeTable === "function" ? root.renderDeTable(q.deTable) : ""}
        <div class="fa-box rtl fa-hideable" lang="fa">${esc(q.faQ)}</div>
        <div class="options-list">
          ${order.map((origIdx, dispIdx) => `
            <button type="button" class="opt-btn" data-orig="${origIdx}" onclick="STUDY_TOOLS.answerDrillMc(${origIdx})">
              <div class="opt-de ltr" lang="de"><span class="opt-letter">${letters[dispIdx]}</span><span>${esc(q.options[origIdx].de)}</span></div>
              <div class="opt-fa rtl fa-hideable" lang="fa">${esc(q.options[origIdx].fa)}</div>
            </button>`).join("")}
        </div>
        <div class="explain-box" id="drillExp"></div>`;
    } else if (item.kind === "cloze") {
      const bankOrd = typeof root.getOptionOrder === "function" ? root.getOptionOrder(q.id, q.bank.length).map((i) => q.bank[i]) : q.bank;
      body = `
        <div class="de-box ltr" lang="de">
          <div class="de-box-inner"><span class="box-eyebrow">✍️ Lückentext • ${esc(q.topic || "")}</span>${esc(q.deBefore)} _____ ${esc(q.deAfter)}</div>
        </div>
        <div class="fa-box rtl fa-hideable" lang="fa">${esc(q.faHint)}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <input type="text" class="text-input" id="drillClozeInp" placeholder="Antwort..." onkeydown="if(event.key==='Enter'){event.preventDefault();STUDY_TOOLS.answerDrillCloze();}" />
          <button type="button" class="btn btn-ok" onclick="STUDY_TOOLS.answerDrillCloze()">بررسی ✔️</button>
        </div>
        <div class="word-bank">${bankOrd.map((w) => `<button type="button" class="word-chip" data-w="${esc(w)}" onclick="document.getElementById('drillClozeInp').value=this.dataset.w">${esc(w)}</button>`).join("")}</div>
        <div class="explain-box" id="drillExp"></div>`;
    } else if (item.kind === "open") {
      body = `
        <div class="de-box ltr" lang="de">
          <div class="de-box-inner"><span class="box-eyebrow">📝 Offene Aufgabe • ${esc(q.topic || "")}</span>${esc(q.deQ)}</div>
          <button type="button" class="speak-btn" onclick="speakDE(STUDY_TOOLS.getDrillQText())">🔊</button>
        </div>
        <div class="fa-box rtl fa-hideable" lang="fa">${esc(q.faQ)}</div>
        <textarea class="open-area ltr" id="drillOpenTxt" lang="de" placeholder="Antwort auf Deutsch schreiben (Fachbegriffe / §)..."></textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button type="button" class="btn btn-accent" onclick="STUDY_TOOLS.runOpenKeywordCheck('${esc(q.id)}','drillOpenTxt','drillKwRes','drillOpenMod')">🔎 Antwort prüfen (Stichwort-Check)</button>
          <button type="button" class="btn btn-outline" onclick="document.getElementById('drillOpenMod').classList.add('show')">👁️ Musterlösung</button>
        </div>
        <div id="drillKwRes" style="display:none;margin-top:12px;"></div>
        <div class="explain-box is-neutral" id="drillOpenMod">
          <div class="de-box ltr" lang="de" style="font-size:0.91rem;"><div class="de-box-inner">${esc(q.deModel)}</div></div>
          <div class="fa-box rtl fa-hideable" lang="fa">${esc(q.faModel)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="btn btn-ok" onclick="STUDY_TOOLS.answerDrillOpen(true)">✅ مسلط شدم (ارتقای Leitner)</button>
            <button type="button" class="btn btn-bad" onclick="STUDY_TOOLS.answerDrillOpen(false)">🔁 نیاز به تکرار</button>
          </div>
        </div>`;
    } else {
      body = `
        <div class="de-box ltr" lang="de" style="justify-content:center;text-align:center;flex-direction:column;align-items:center;padding:24px;">
          <span class="box-eyebrow">🃏 Flashcard (Leitner)</span>
          <div style="font-size:1.25rem;font-weight:800;">${esc(q.de)}</div>
          <button type="button" class="speak-btn" style="margin-top:12px;" onclick="speakDE(STUDY_TOOLS.getDrillQText())">🔊</button>
        </div>
        <div style="text-align:center;margin-top:12px;">
          <button type="button" class="btn btn-outline" id="btnDrillFlip" onclick="document.getElementById('drillFlashBack').style.display='block';this.style.display='none';">👁️ نمایش جواب فلش‌کارت</button>
        </div>
        <div id="drillFlashBack" style="display:none;margin-top:14px;">
          <div class="fa-box rtl" lang="fa" style="font-size:1.05rem;font-weight:800;">${esc(q.fa)}</div>
          <div class="callout callout-tip rtl" lang="fa"><div class="callout-head">💡 نکته طلایی</div><div>${esc(q.tip || "")}</div></div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="btn btn-bad" onclick="STUDY_TOOLS.answerDrillFlash(false)">🔁 هنوز سخت بود (L0)</button>
            <button type="button" class="btn btn-ok" onclick="STUDY_TOOLS.answerDrillFlash(true)">✅ کامل بلدم (ارتقای Leitner)</button>
          </div>
        </div>`;
    }

    box.innerHTML = `<div class="card">${header}${body}</div>`;
  }

  function getDrillQText() {
    if (!drillState) return "";
    const it = drillState.queue[drillState.idx];
    if (!it) return "";
    return it.kind === "flash" ? (it.q.de || "") : (it.q.deQ || "");
  }

  function nextDrillStep() {
    if (!drillState) return;
    drillState.idx++;
    renderDrillStep();
    if (typeof root.scrollToQuestionTop === "function") root.scrollToQuestionTop("#drillContainer");
  }

  function answerDrillMc(origIdx) {
    if (!drillState) return;
    const item = drillState.queue[drillState.idx];
    const q = item.q;
    const ok = origIdx === q.ans;
    const st = getSt();
    st.mcAns[q.id] = { sel: origIdx, ok, ts: Date.now() };
    const m = recordMastery(q.id, ok);
    if (ok) { st.xp = (st.xp || 0) + 12; if (typeof root.clearMistake === "function") root.clearMistake(q.id); }
    else { if (typeof root.addMistake === "function") root.addMistake(q.id); }
    saveSt();
    drillState.results.push({ id: q.id, ok, prevLv: item.prevLevel, newLv: m.level });

    document.querySelectorAll("#drillContainer .opt-btn").forEach((b) => {
      const o = Number(b.dataset.orig);
      b.disabled = true;
      if (o === q.ans) b.classList.add("correct");
      else if (o === origIdx && !ok) b.classList.add("wrong");
    });
    const exp = document.getElementById("drillExp");
    if (exp) {
      exp.className = "explain-box show " + (ok ? "is-ok" : "is-bad");
      exp.innerHTML = (typeof root.buildCoachHtml === "function" ? root.buildCoachHtml(q, origIdx, ok) : "") +
        `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:14px;">
          <span class="tag ltr" style="background:var(--card);border:1px solid var(--border);">Leitner: L${item.prevLevel} → L${m.level}</span>
          <button type="button" class="btn" onclick="STUDY_TOOLS.nextDrillStep()">مورد بعدی ⬅️</button>
        </div>`;
    }
  }

  function answerDrillCloze() {
    if (!drillState) return;
    const item = drillState.queue[drillState.idx];
    const q = item.q;
    const inp = document.getElementById("drillClozeInp");
    const val = (inp ? inp.value : "").trim();
    if (!val) { toast("اول کلمه آلمانی رو بنویس!"); return; }
    const norm = val.toLowerCase().replace(/\s+/g, " ");
    const ok = (q.accept || []).some((a) => a.toLowerCase().trim() === norm);
    const st = getSt();
    st.clozeAns[q.id] = { val, ok, ts: Date.now() };
    const m = recordMastery(q.id, ok);
    if (ok) { st.xp = (st.xp || 0) + 12; if (typeof root.clearMistake === "function") root.clearMistake(q.id); }
    else { if (typeof root.addMistake === "function") root.addMistake(q.id); }
    saveSt();
    drillState.results.push({ id: q.id, ok, prevLv: item.prevLevel, newLv: m.level });

    if (inp) inp.disabled = true;
    const exp = document.getElementById("drillExp");
    if (exp) {
      exp.className = "explain-box show " + (ok ? "is-ok" : "is-bad");
      exp.innerHTML = `
        <div class="coach-head">${ok ? "✅ Richtig! (Leitner L" + item.prevLevel + " → L" + m.level + ")" : "❌ Lösung: " + esc(q.answer)}</div>
        <div class="coach-fa-note rtl fa-hideable">${q.faExp || ""}</div>
        <button type="button" class="btn" style="margin-top:12px;" onclick="STUDY_TOOLS.nextDrillStep()">مورد بعدی ⬅️</button>`;
    }
  }

  function answerDrillOpen(ok) {
    if (!drillState) return;
    const item = drillState.queue[drillState.idx];
    const q = item.q;
    const txt = (document.getElementById("drillOpenTxt")?.value) || "";
    const st = getSt();
    st.openAns[q.id] = { ...(st.openAns[q.id] || {}), txt, ok, ts: Date.now() };
    const m = recordMastery(q.id, ok);
    if (ok) { st.xp = (st.xp || 0) + 15; if (typeof root.clearMistake === "function") root.clearMistake(q.id); }
    else { if (typeof root.addMistake === "function") root.addMistake(q.id); }
    saveSt();
    drillState.results.push({ id: q.id, ok, prevLv: item.prevLevel, newLv: m.level });
    nextDrillStep();
  }

  function answerDrillFlash(ok) {
    if (!drillState) return;
    const item = drillState.queue[drillState.idx];
    const q = item.q;
    const st = getSt();
    st.flashDone[q.id] = !!ok;
    const m = recordMastery(q.id, ok);
    if (ok) st.xp = (st.xp || 0) + 6;
    saveSt();
    drillState.results.push({ id: q.id, ok, prevLv: item.prevLevel, newLv: m.level });
    nextDrillStep();
  }

  // ===================== 7. EXAM-NIGHT PRINT-TO-PDF =====================
  function printStudyView(mode) {
    const restored = [];
    if (mode === "learn") {
      document.querySelectorAll("#learnContainer .learn-item").forEach((el) => {
        if (!el.classList.contains("open")) {
          el.classList.add("open");
          restored.push(el);
        }
      });
    }
    const restore = () => {
      restored.forEach((el) => el.classList.remove("open"));
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.print();
    setTimeout(restore, 1500);
  }

  // ===================== EXPORT PUBLIC API =====================
  const API = {
    LEITNER_INTERVALS_MS,
    ensureV5StateFields,
    recordMastery,
    getItemStatus,
    masteryBadgeHtml,
    calcCourseReadiness,
    isBookmarked,
    toggleBookmark,
    bookmarkBtnHtml,
    extractOpenKeywords,
    gradeOpenAnswer,
    buildStichwortResultHtml,
    runOpenKeywordCheck,
    openGlobalSearch,
    closeGlobalSearch,
    isSearchOpen: () => searchOpen,
    setSearchScope,
    setSearchType,
    jumpToSearchResult,
    startMixedKA,
    stopMixedKASafely,
    isMixedKARunning,
    jumpMixedKA,
    pickMixedMc,
    updateMixedCloze,
    updateMixedOpen,
    testMixedOpenKeywords,
    finishMixedKA,
    getMixedQText,
    updateSimIntroForCourse,
    startPlickersSprint,
    stopPlickersSafely,
    isPlickersRunning,
    jumpPlickers,
    pickPlickers,
    finishPlickersSprint,
    getPlickersQText,
    startWeakSpotDrill,
    renderDrillStep,
    nextDrillStep,
    answerDrillMc,
    answerDrillCloze,
    answerDrillOpen,
    answerDrillFlash,
    getDrillQText,
    printStudyView
  };

  root.STUDY_TOOLS = API;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
  }
})(typeof window !== "undefined" ? window : globalThis);
