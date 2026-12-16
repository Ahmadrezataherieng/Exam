// Interactive Netzplan Workbench V5.0 — BBS GuT Trier (LF02) & IHK AP1
// Engineering-Grade Interactive SVG Diagram: Rounded Orthogonal Side-Only Arrows, Crossing Halos,
// Color-Coded Lanes, Interactive Hover/Tap Path Tracing, Step-by-Step Calculator & Zoom Controls.
// Modes: 1) Blank (from scratch), 2) Partial (Lücken-Netzplan), 3) Buggy (Find & Fix errors), 4) Complete + Delay Analysis
(function () {
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  const EDGE_PALETTE = [
    "#38bdf8", // sky
    "#a78bfa", // violet
    "#34d399", // emerald
    "#fbbf24", // amber
    "#f472b6", // pink
    "#60a5fa", // blue
    "#2dd4bf", // teal
    "#fb923c"  // orange
  ];

  // ===================== EXACT MATHEMATICAL DAG SOLVER =====================
  function solveDAG(rawNodes) {
    const nodes = rawNodes.map(n => ({ ...n, preds: [...n.preds], succs: [] }));
    const map = {};
    nodes.forEach(n => { map[n.id] = n; });
    nodes.forEach(n => n.preds.forEach(p => { if (map[p]) map[p].succs.push(n.id); }));

    const inDeg = {};
    nodes.forEach(n => { inDeg[n.id] = n.preds.length; });
    const queue = nodes.filter(n => inDeg[n.id] === 0).map(n => n.id);
    const topo = [];
    while (queue.length) {
      const u = queue.shift();
      topo.push(u);
      map[u].succs.forEach(v => { inDeg[v]--; if (inDeg[v] === 0) queue.push(v); });
    }

    topo.forEach(id => {
      const n = map[id];
      n.FAZ = n.preds.length === 0 ? 0 : Math.max(...n.preds.map(p => map[p].FEZ));
      n.FEZ = n.FAZ + n.d;
    });
    const projEnd = Math.max(...nodes.map(n => n.FEZ));

    [...topo].reverse().forEach(id => {
      const n = map[id];
      n.SEZ = n.succs.length === 0 ? projEnd : Math.min(...n.succs.map(s => map[s].SAZ));
      n.SAZ = n.SEZ - n.d;
    });

    nodes.forEach(n => {
      n.GP = n.SAZ - n.FAZ;
      n.FP = n.succs.length === 0 ? (projEnd - n.FEZ) : (Math.min(...n.succs.map(s => map[s].FAZ)) - n.FEZ);
      n.isCrit = n.GP === 0;
    });

    const critPaths = [];
    const starts = nodes.filter(n => n.preds.length === 0 && n.isCrit);
    function dfs(currId, path) {
      const u = map[currId];
      if (u.succs.length === 0) {
        if (u.FEZ === projEnd) critPaths.push([...path]);
        return;
      }
      u.succs.forEach(vId => {
        const v = map[vId];
        if (v.isCrit && u.FEZ === v.FAZ) dfs(vId, [...path, vId]);
      });
    }
    starts.forEach(s => dfs(s.id, [s.id]));

    return { nodes, map, topo, projEnd, critPaths };
  }

  // ===================== 6 CURATED EXAM PROJECTS + UNLIMITED GENERATOR =====================
  const PRESETS = [
    {
      key: "uebung1",
      btnLabel: "📘 Übung 1",
      titleDe: "Übung 1 (Original aus dem Unterricht LF02)",
      titleFa: "تمرین ۱ (دقیقاً تمرین اول دفتر کلاست — ۷ کار، کل ۱۸)",
      unitDe: "Tage", unitFa: "روز",
      nodes: [
        { id:"A", nameDe:"Vorgang A", nameFa:"کار A", d:2, preds:[], col:0, row:0.5 },
        { id:"B", nameDe:"Vorgang B", nameFa:"کار B", d:4, preds:["A"], col:1, row:0.5 },
        { id:"C", nameDe:"Vorgang C", nameFa:"کار C", d:3, preds:["B"], col:2, row:0 },
        { id:"D", nameDe:"Vorgang D", nameFa:"کار D", d:2, preds:["B"], col:2, row:1 },
        { id:"F", nameDe:"Vorgang F", nameFa:"کار F", d:4, preds:["C"], col:3, row:0 },
        { id:"E", nameDe:"Vorgang E", nameFa:"کار E", d:1, preds:["C","D"], col:3, row:1 },
        { id:"G", nameDe:"Vorgang G", nameFa:"کار G", d:5, preds:["F","E"], col:4, row:0.5 }
      ]
    },
    {
      key: "uebung2",
      btnLabel: "📗 Übung 2",
      titleDe: "Übung 2 (Original aus dem Unterricht LF02 – inkl. GP=5 / FP=0 Falle!)",
      titleFa: "تمرین ۲ (دقیقاً تمرین دوم دفترت — ۸ کار، کل ۱۹، با تله طلایی D: GP=5 ولی FP=0!)",
      unitDe: "Tage", unitFa: "روز",
      nodes: [
        { id:"A", nameDe:"Vorgang A", nameFa:"کار A", d:3, preds:[], col:0, row:0.5 },
        { id:"B", nameDe:"Vorgang B", nameFa:"کار B", d:5, preds:["A"], col:1, row:0 },
        { id:"D", nameDe:"Vorgang D", nameFa:"کار D", d:2, preds:["A"], col:1, row:1 },
        { id:"C", nameDe:"Vorgang C", nameFa:"کار C", d:3, preds:["B"], col:2, row:0 },
        { id:"F", nameDe:"Vorgang F", nameFa:"کار F", d:4, preds:["D"], col:2, row:1 },
        { id:"E", nameDe:"Vorgang E", nameFa:"کار E", d:3, preds:["C","D"], col:3, row:0 },
        { id:"G", nameDe:"Vorgang G", nameFa:"کار G", d:3, preds:["E","F"], col:4, row:0.5 },
        { id:"H", nameDe:"Vorgang H", nameFa:"کار H", d:2, preds:["G"], col:5, row:0.5 }
      ]
    },
    {
      key: "uebung3",
      btnLabel: "🏆 Übung 3 (Endboss)",
      titleDe: "Übung 3 (Prüfungs-Endboss – alle 4 Puffer-Typen: GP=0, FP=0<GP, 0<FP<GP, GP=FP>0)",
      titleFa: "تمرین ۳ (غول آخر امتحان — هر ۴ نوع پوفر یکجا! ۸ کار، کل ۱۸، مسیر بحرانی A-B-E-G-H)",
      unitDe: "Tage", unitFa: "روز",
      nodes: [
        { id:"A", nameDe:"Vorgang A", nameFa:"کار A", d:2, preds:[], col:0, row:0.5 },
        { id:"B", nameDe:"Vorgang B", nameFa:"کار B", d:5, preds:["A"], col:1, row:0 },
        { id:"C", nameDe:"Vorgang C", nameFa:"کار C", d:2, preds:["A"], col:1, row:1 },
        { id:"D", nameDe:"Vorgang D", nameFa:"کار D", d:2, preds:["C"], col:2, row:1 },
        { id:"E", nameDe:"Vorgang E", nameFa:"کار E", d:5, preds:["B"], col:3, row:0 },
        { id:"F", nameDe:"Vorgang F", nameFa:"کار F", d:2, preds:["B","D"], col:3, row:1 },
        { id:"G", nameDe:"Vorgang G", nameFa:"کار G", d:4, preds:["E","F"], col:4, row:0.5 },
        { id:"H", nameDe:"Vorgang H", nameFa:"کار H", d:2, preds:["G"], col:5, row:0.5 }
      ]
    },
    {
      key: "trier_rollout",
      btnLabel: "🏛️ Rollout Trier",
      titleDe: "IHK-Projekt: Client-Rollout Stadtverwaltung Trier",
      titleFa: "پروژه واقعی شهرداری تریر: نصب ۳۰ سیستم جدید اداری (۶ کار، کل ۱۲ روز)",
      unitDe: "Arbeitstage", unitFa: "روز کاری",
      nodes: [
        { id:"A", nameDe:"Bedarfsanalyse", nameFa:"نیازسنجی", d:2, preds:[], col:0, row:0.5 },
        { id:"B", nameDe:"Hardware-Kauf", nameFa:"خرید سیستم", d:6, preds:["A"], col:1, row:0 },
        { id:"C", nameDe:"OS-Image-Bau", nameFa:"ساخت ایمیج", d:4, preds:["A"], col:1, row:1 },
        { id:"D", nameDe:"Installation", nameFa:"نصب در اداره", d:3, preds:["B","C"], col:2, row:0 },
        { id:"E", nameDe:"Schulungsplan", nameFa:"تدوین آموزش", d:2, preds:["C"], col:2, row:1 },
        { id:"F", nameDe:"Übergabe", nameFa:"تحویل نهایی", d:1, preds:["D","E"], col:3, row:0.5 }
      ]
    },
    {
      key: "server_mig",
      btnLabel: "🖥️ Server-Migration",
      titleDe: "IHK-Projekt: Server-Migration & Datensicherung",
      titleFa: "پروژه واقعی مهاجرت سرور و بکاپ (۷ کار، کل ۲۵ ساعت)",
      unitDe: "Stunden", unitFa: "ساعت",
      nodes: [
        { id:"A", nameDe:"Ist-Aufnahme", nameFa:"بررسی وضع فعلی", d:3, preds:[], col:0, row:0.5 },
        { id:"B", nameDe:"Rack & Kabel", nameFa:"رک و کابل‌کشی", d:4, preds:["A"], col:1, row:0 },
        { id:"C", nameDe:"Voll-Backup", nameFa:"بکاپ کامل", d:7, preds:["A"], col:1, row:1 },
        { id:"D", nameDe:"OS & RAID", nameFa:"نصب OS و RAID", d:5, preds:["B"], col:2, row:0 },
        { id:"E", nameDe:"Daten-Import", nameFa:"انتقال دیتا", d:6, preds:["C","D"], col:3, row:0.5 },
        { id:"F", nameDe:"Firewall-Test", nameFa:"تست فایروال", d:4, preds:["E"], col:4, row:0 },
        { id:"G", nameDe:"Go-Live", nameFa:"راه‌اندازی نهایی", d:3, preds:["E","F"], col:5, row:0.5 }
      ]
    },
    {
      key: "wlan_bbs",
      btnLabel: "📡 WLAN BBS",
      titleDe: "IHK-Projekt: WLAN-Ausbau BBS GuT Trier (2 kritische Pfade!)",
      titleFa: "پروژه وای‌فای مدرسه BBS GuT Trier (۶ کار با ۲ مسیر بحرانی همزمان!)",
      unitDe: "Tage", unitFa: "روز",
      nodes: [
        { id:"A", nameDe:"Ausleuchtung", nameFa:"سنجش پوشش", d:2, preds:[], col:0, row:0.5 },
        { id:"B", nameDe:"AP-Lieferung", nameFa:"خرید اکسس‌پوینت", d:6, preds:["A"], col:1, row:0 },
        { id:"C", nameDe:"PoE-Verkabelung", nameFa:"کابل‌کشی PoE", d:4, preds:["A"], col:1, row:1 },
        { id:"D", nameDe:"VLAN-Konfig", nameFa:"تنظیم VLAN", d:2, preds:["C"], col:2, row:1 },
        { id:"E", nameDe:"AP-Montage", nameFa:"نصب اکسس‌پوینت", d:3, preds:["B","D"], col:3, row:0.5 },
        { id:"F", nameDe:"Sicherheitstest", nameFa:"تست امنیت", d:2, preds:["E"], col:4, row:0.5 }
      ]
    }
  ];

  function generateRandomProject(forceChoice) {
    const topoChoice = typeof forceChoice === "number" ? forceChoice : randInt(0, 2);
    if (topoChoice === 0) {
      return {
        key: "rand_" + Math.random().toString(36).slice(2, 7),
        titleDe: "Zufallsprojekt: IT-Arbeitsplatz-Ausstattung (6 Vorgänge)",
        titleFa: "پروژه تصادفی جدید (۶ کار — برای تمرین نامحدود!)",
        unitDe: "Tage", unitFa: "روز",
        nodes: [
          { id:"A", nameDe:"Planung", nameFa:"برنامه‌ریزی", d:randInt(2,4), preds:[], col:0, row:0.5 },
          { id:"B", nameDe:"Beschaffung", nameFa:"خرید سخت‌افزار", d:randInt(4,8), preds:["A"], col:1, row:0 },
          { id:"C", nameDe:"Vorbereitung", nameFa:"آماده‌سازی نرم‌افزار", d:randInt(2,7), preds:["A"], col:1, row:1 },
          { id:"D", nameDe:"Montage", nameFa:"نصب و اسمبل", d:randInt(3,7), preds:["B","C"], col:2, row:0 },
          { id:"E", nameDe:"Doku & Schulung", nameFa:"مستندسازی", d:randInt(2,5), preds:["C"], col:2, row:1 },
          { id:"F", nameDe:"Abnahme", nameFa:"تحویل پروژه", d:randInt(2,4), preds:["D","E"], col:3, row:0.5 }
        ]
      };
    }
    if (topoChoice === 1) {
      return {
        key: "rand_" + Math.random().toString(36).slice(2, 7),
        titleDe: "Zufallsprojekt: Struktur wie Übung 1 (7 Vorgänge)",
        titleFa: "پروژه تصادفی جدید دقیقاً با ساختار Übung 1 (۷ کار!)",
        unitDe: "Tage", unitFa: "روز",
        nodes: [
          { id:"A", nameDe:"Kick-off", nameFa:"شروع پروژه", d:randInt(2,4), preds:[], col:0, row:0.5 },
          { id:"B", nameDe:"Konzept", nameFa:"طراحی فنی", d:randInt(3,6), preds:["A"], col:1, row:0.5 },
          { id:"C", nameDe:"Server-Bau", nameFa:"ساخت سرور", d:randInt(3,7), preds:["B"], col:2, row:0 },
          { id:"D", nameDe:"Client-Test", nameFa:"تست کلاینت", d:randInt(2,5), preds:["B"], col:2, row:1 },
          { id:"F", nameDe:"Integration", nameFa:"یکپارچه‌سازی", d:randInt(3,6), preds:["C"], col:3, row:0 },
          { id:"E", nameDe:"Benutzer-Doku", nameFa:"راهنمای کاربر", d:randInt(1,4), preds:["C","D"], col:3, row:1 },
          { id:"G", nameDe:"Produktivstart", nameFa:"بهره‌برداری", d:randInt(2,5), preds:["F","E"], col:4, row:0.5 }
        ]
      };
    }
    return {
      key: "rand_" + Math.random().toString(36).slice(2, 7),
      titleDe: "Zufallsprojekt: Struktur wie Übung 2 (8 Vorgänge)",
      titleFa: "پروژه تصادفی جدید دقیقاً با ساختار Übung 2 (۸ کار!)",
      unitDe: "Tage", unitFa: "روز",
      nodes: [
        { id:"A", nameDe:"Analyse", nameFa:"تحلیل", d:randInt(2,4), preds:[], col:0, row:0.5 },
        { id:"B", nameDe:"Einkauf", nameFa:"خرید", d:randInt(4,7), preds:["A"], col:1, row:0 },
        { id:"D", nameDe:"Kabelplan", nameFa:"نقشه کابل", d:randInt(2,4), preds:["A"], col:1, row:1 },
        { id:"C", nameDe:"Aufbau", nameFa:"نصب اولیه", d:randInt(3,5), preds:["B"], col:2, row:0 },
        { id:"F", nameDe:"Verkabelung", nameFa:"کابل‌کشی", d:randInt(3,6), preds:["D"], col:2, row:1 },
        { id:"E", nameDe:"Konfig", nameFa:"کانفیگ", d:randInt(2,5), preds:["C","D"], col:3, row:0 },
        { id:"G", nameDe:"Systemtest", nameFa:"تست کل", d:randInt(2,4), preds:["E","F"], col:4, row:0.5 },
        { id:"H", nameDe:"Übergabe", nameFa:"تحویل", d:randInt(2,3), preds:["G"], col:5, row:0.5 }
      ]
    };
  }

  // ===================== SMART BUG PLANTER FOR MODE 3 ("BUGGY") =====================
  function buildBuggyValues(solved) {
    const prefill = {};
    solved.nodes.forEach(n => {
      prefill[n.id] = { FAZ: n.FAZ, FEZ: n.FEZ, SAZ: n.SAZ, SEZ: n.SEZ, GP: n.GP, FP: n.FP };
    });

    const bugs = [];
    const diffJoin = solved.nodes.find(n => {
      if (n.preds.length < 2) return false;
      const vals = n.preds.map(p => solved.map[p].FEZ);
      return Math.max(...vals) !== Math.min(...vals);
    });
    if (diffJoin) {
      const wrongFAZ = Math.min(...diffJoin.preds.map(p => solved.map[p].FEZ));
      prefill[diffJoin.id].FAZ = wrongFAZ;
      bugs.push({
        nodeId: diffJoin.id, field: "FAZ", wrongVal: wrongFAZ, rightVal: diffJoin.FAZ,
        deReason: `Bei der Zusammenführung in ${diffJoin.id} wurde fälschlich der KLEINSTE FEZ (${wrongFAZ}) statt des GRÖSSTEN FEZ (${diffJoin.FAZ}) übernommen!`,
        faReason: `توی گره ${diffJoin.id} که چند تا پیش‌نیاز (${diffJoin.preds.join(" و ")}) بهش وارد می‌شن، اشتباهی کوچک‌ترین FEZ (${wrongFAZ}) برداشته شده! تو محاسبه رفت (چپ به راست) همیشه باید <strong>بزرگ‌ترین (MAX = ${diffJoin.FAZ})</strong> رو برداریم.`
      });
    } else {
      const mid = solved.nodes[Math.min(2, solved.nodes.length - 2)];
      const wrongFEZ = mid.FAZ + mid.d + 2;
      prefill[mid.id].FEZ = wrongFEZ;
      bugs.push({
        nodeId: mid.id, field: "FEZ", wrongVal: wrongFEZ, rightVal: mid.FEZ,
        deReason: `Rechenfehler bei FEZ von ${mid.id}: ${mid.FAZ} + ${mid.d} = ${mid.FEZ} (nicht ${wrongFEZ}).`,
        faReason: `اشتباه جمع ساده در گره ${mid.id}: <code>FAZ (${mid.FAZ}) + D (${mid.d}) = ${mid.FEZ}</code>، ولی به اشتباه ${wrongFEZ} نوشته شده!`
      });
    }

    const nonCrit = solved.nodes.find(n => n.GP > 0 && !bugs.some(b => b.nodeId === n.id));
    if (nonCrit) {
      if (nonCrit.GP !== nonCrit.FP) {
        const wrongFP = nonCrit.GP;
        prefill[nonCrit.id].FP = wrongFP;
        bugs.push({
          nodeId: nonCrit.id, field: "FP", wrongVal: wrongFP, rightVal: nonCrit.FP,
          deReason: `Klassische IHK-Falle bei ${nonCrit.id}: FP (${nonCrit.FP}) wurde einfach gleich GP (${nonCrit.GP}) gesetzt! Formel: FP = min(FAZ Nachfolger) − FEZ = ${nonCrit.FP}.`,
          faReason: `تله کلاسیک امتحان روی گره ${nonCrit.id}! فکر شده FP همیشه مساوی GP (${nonCrit.GP}) هست؛ ولی فرمول FP میشه <code>min(FAZ بعدی‌ها) − FEZ (${nonCrit.FEZ}) = <strong>${nonCrit.FP}</strong></code>.`
        });
      } else {
        const wrongGP = nonCrit.SEZ - nonCrit.FAZ;
        prefill[nonCrit.id].GP = wrongGP;
        bugs.push({
          nodeId: nonCrit.id, field: "GP", wrongVal: wrongGP, rightVal: nonCrit.GP,
          deReason: `Formelfehler bei GP von ${nonCrit.id}: Es wurde SEZ − FAZ (${wrongGP}) statt SAZ − FAZ (${nonCrit.GP}) gerechnet (Dauer D vergessen!).`,
          faReason: `اشتباه معروف فرمول GP روی گره ${nonCrit.id}! به جای <code>SAZ − FAZ</code> رفته <code>SEZ − FAZ</code> رو حساب کرده و مدت D رو فراموش کرده کم کنه! درستش <strong>${nonCrit.GP}</strong> هست.`
        });
      }
    } else {
      const target = solved.nodes.find(n => !bugs.some(b => b.nodeId === n.id) && n.preds.length > 0) || solved.nodes[1];
      const wrongSAZ = target.SEZ + target.d;
      prefill[target.id].SAZ = wrongSAZ;
      bugs.push({
        nodeId: target.id, field: "SAZ", wrongVal: wrongSAZ, rightVal: target.SAZ,
        deReason: `Rückwärtsrechnung-Fehler bei ${target.id}: Statt SEZ − D (${target.SEZ} − ${target.d} = ${target.SAZ}) wurde addiert (${wrongSAZ})!`,
        faReason: `اشتباه محاسبه برگشت روی گره ${target.id}! تو برگشت باید مدت D رو <strong>کم</strong> کنیم (<code>${target.SEZ} − ${target.d} = ${target.SAZ}</code>)، نه اینکه جمع بزنیم!`
      });
    }

    return { prefill, bugs };
  }

  // ===================== PARTIAL (LÜCKEN-NETZPLAN) MASK =====================
  function buildPartialMask(solved) {
    const given = {};
    solved.nodes.forEach((n, idx) => {
      given[n.id] = { FAZ: false, FEZ: false, SAZ: false, SEZ: false, GP: false, FP: false };
      if (idx === 0) {
        given[n.id].FAZ = true; given[n.id].FEZ = true; given[n.id].GP = true; given[n.id].FP = true;
      } else if (n.succs.length === 0) {
        given[n.id].SAZ = true; given[n.id].SEZ = true; given[n.id].GP = true; given[n.id].FP = true;
      } else if (n.preds.length >= 2) {
        given[n.id].SEZ = true;
      } else if (n.succs.length >= 2) {
        given[n.id].FAZ = true; given[n.id].FEZ = true;
      } else if (n.GP > 0) {
        given[n.id].FAZ = true; given[n.id].SEZ = true;
      } else {
        given[n.id].FAZ = true; given[n.id].SAZ = true; given[n.id].GP = true;
      }
    });
    return given;
  }

  // ===================== STEP-BY-STEP CALCULATOR GUIDE BUILDER =====================
  function buildStepList(solved) {
    const steps = [];
    // Phase 1: Forward pass (FAZ -> FEZ)
    solved.topo.forEach(id => {
      const n = solved.map[id];
      let deFormula, faText;
      if (n.preds.length === 0) {
        deFormula = `Startknoten ${n.id}: FAZ = 0  →  FEZ = FAZ + D = 0 + ${n.d} = ${n.FEZ}`;
        faText = `<strong>گره شروع (${n.id}):</strong> اولین کار همیشه از <code>FAZ = 0</code> شروع می‌شود؛ بعد مدت کار را جمع می‌زنیم: <code>FEZ = 0 + ${n.d} = <strong>${n.FEZ}</strong></code>.`;
      } else if (n.preds.length === 1) {
        const p = solved.map[n.preds[0]];
        deFormula = `FAZ(${n.id}) = FEZ(${p.id}) = ${p.FEZ}  →  FEZ(${n.id}) = ${n.FAZ} + ${n.d} = ${n.FEZ}`;
        faText = `تنها پیش‌نیاز (خط آبی) گره <code>${p.id}</code> است که روی <code>FEZ = ${p.FEZ}</code> تمام می‌شود؛ پس <code>FAZ(${n.id}) = ${n.FAZ}</code> و با جمع مدت <code>D = ${n.d}</code> می‌شود <code>FEZ = <strong>${n.FEZ}</strong></code>.`;
      } else {
        const pExpr = n.preds.map(pid => `FEZ(${pid})=${solved.map[pid].FEZ}`).join(", ");
        deFormula = `Zusammenführung (MAX): FAZ(${n.id}) = max(${pExpr}) = ${n.FAZ}  →  FEZ = ${n.FAZ} + ${n.d} = ${n.FEZ}`;
        faText = `به گره <code>${n.id}</code> چند خط آبی وارد شده (${n.preds.join(" و ")})! در محاسبه رفت همیشه <strong>بزرگ‌ترین FEZ (MAX = ${n.FAZ})</strong> را برمی‌داریم و بعد <code>+${n.d}</code> می‌زنیم ➔ <code>FEZ = <strong>${n.FEZ}</strong></code>.`;
      }
      steps.push({
        phase: "forward", phaseDe: "Vorwärtsrechnung (FAZ → FEZ)", phaseFa: "فاز ۱: محاسبه رفت (چپ به راست)",
        nodeId: n.id, fields: ["FAZ", "FEZ"],
        predsHi: [...n.preds], succsHi: [],
        deFormula, faText
      });
    });

    // Phase 2: Backward pass (SEZ -> SAZ)
    [...solved.topo].reverse().forEach(id => {
      const n = solved.map[id];
      let deFormula, faText;
      if (n.succs.length === 0) {
        deFormula = `Endknoten ${n.id}: SEZ = FEZ = ${n.SEZ}  →  SAZ = SEZ − D = ${n.SEZ} − ${n.d} = ${n.SAZ}`;
        faText = `<strong>گره آخر (${n.id}):</strong> در شروع برگشت، <code>SEZ</code> را برابر <code>FEZ = ${n.FEZ}</code> می‌گذاریم و مدت کار را <strong>کم</strong> می‌کنیم: <code>SAZ = ${n.SEZ} − ${n.d} = <strong>${n.SAZ}</strong></code>.`;
      } else if (n.succs.length === 1) {
        const s = solved.map[n.succs[0]];
        deFormula = `SEZ(${n.id}) = SAZ(${s.id}) = ${s.SAZ}  →  SAZ(${n.id}) = ${n.SEZ} − ${n.d} = ${n.SAZ}`;
        faText = `تنها کار بعدی (خط نارنجی) گره <code>${s.id}</code> با <code>SAZ = ${s.SAZ}</code> است؛ پس <code>SEZ(${n.id}) = ${n.SEZ}</code> و با تفریق <code>D = ${n.d}</code> می‌شود <code>SAZ = <strong>${n.SAZ}</strong></code>.`;
      } else {
        const sExpr = n.succs.map(sid => `SAZ(${sid})=${solved.map[sid].SAZ}`).join(", ");
        deFormula = `Verzweigung (MIN): SEZ(${n.id}) = min(${sExpr}) = ${n.SEZ}  →  SAZ = ${n.SEZ} − ${n.d} = ${n.SAZ}`;
        faText = `از گره <code>${n.id}</code> چند خط نارنجی خارج شده (${n.succs.join(" و ")})! در محاسبه برگشت همیشه <strong>کوچک‌ترین SAZ (MIN = ${n.SEZ})</strong> را برمی‌داریم و <code>−${n.d}</code> می‌کنیم ➔ <code>SAZ = <strong>${n.SAZ}</strong></code>.`;
      }
      steps.push({
        phase: "backward", phaseDe: "Rückwärtsrechnung (SEZ → SAZ)", phaseFa: "فاز ۲: محاسبه برگشت (راست به چپ)",
        nodeId: n.id, fields: ["SEZ", "SAZ"],
        predsHi: [], succsHi: [...n.succs],
        deFormula, faText
      });
    });

    // Phase 3: Buffers (GP & FP)
    solved.topo.forEach(id => {
      const n = solved.map[id];
      let fpFormula, fpFa;
      if (n.succs.length === 0) {
        fpFormula = `FP = 0 (Endknoten)`;
        fpFa = `چون آخرین کار است، <code>FP = 0</code> می‌شود.`;
      } else {
        const sExpr = n.succs.map(sid => `FAZ(${sid})=${solved.map[sid].FAZ}`).join(", ");
        const minF = Math.min(...n.succs.map(sid => solved.map[sid].FAZ));
        fpFormula = `FP = min(${sExpr}) − FEZ(${n.FEZ}) = ${minF} − ${n.FEZ} = ${n.FP}`;
        fpFa = `برای <code>FP</code> کوچک‌ترین <code>FAZ</code> کارهای بعدی (نارنجی‌ها = ${minF}) منهای <code>FEZ</code> فعلی (${n.FEZ}) = <strong>${n.FP}</strong>.`;
      }
      const critTagDe = n.isCrit ? " → 🔴 KRITISCHER PFAD (GP = 0)!" : " → Nicht kritisch";
      const critTagFa = n.isCrit ? ` <span style="color:var(--bad);font-weight:800;">🔴 روی مسیر بحرانی است!</span>` : ` (غیربحرانی — فضای تأخیر دارد)`;
      steps.push({
        phase: "buffer", phaseDe: "Pufferzeiten (GP & FP)", phaseFa: "فاز ۳: محاسبه پوفرها و مسیر بحرانی",
        nodeId: n.id, fields: ["GP", "FP"],
        predsHi: [], succsHi: [...n.succs],
        deFormula: `GP(${n.id}) = SAZ(${n.SAZ}) − FAZ(${n.FAZ}) = ${n.GP}  |  ${fpFormula}${critTagDe}`,
        faText: `پوفر کل: <code>GP = SAZ (${n.SAZ}) − FAZ (${n.FAZ}) = <strong>${n.GP}</strong></code>.${critTagFa}<br>${fpFa}`
      });
    });

    return steps;
  }

  // ===================== DELAY ANALYSIS QUESTIONS FOR MODE 4 =====================
  function buildDelayScenarios(solved, unitDe, unitFa) {
    const scenarios = [];
    const critNode = solved.nodes.find(n => n.isCrit && n.preds.length > 0 && n.succs.length > 0) || solved.nodes[0];
    const d1 = randInt(2, 4);
    const newEnd1 = solved.projEnd + d1;
    const opts1 = shuffle([
      { de:`Das Projektende verschiebt sich unmittelbar um ${d1} ${unitDe} auf neu ${newEnd1} ${unitDe}, weil ${critNode.id} auf dem kritischen Pfad (GP = 0) liegt.`,
        fa:`پایان کل پروژه فوراً ${d1} ${unitFa} عقب می‌افتد (جدید: ${newEnd1}) چون ${critNode.id} روی مسیر بحرانی (GP=0) قرار دارد.`, ok:true },
      { de:`Das Projektende bleibt unverändert bei ${solved.projEnd} ${unitDe}, da nachfolgende Arbeitspakete die Verspätung automatisch ausgleichen.`,
        fa:`پایان پروژه روی ${solved.projEnd} ثابت می‌ماند چون کارهای بعدی خودکار جبرانش می‌کنند.`, ok:false },
      { de:`Nur der direkte Nachfolger startet um ${d1} ${unitDe} später, das Gesamtprojekt endet aber trotzdem pünktlich bei ${solved.projEnd} ${unitDe}.`,
        fa:`فقط کار بعدی دیرتر شروع می‌شود ولی پایان کل پروژه تغییر نمی‌کند.`, ok:false },
      { de:`Das Projektende verschiebt sich um die Hälfte der Verzögerung auf ${solved.projEnd + Math.floor(d1/2)} ${unitDe}.`,
        fa:`پایان کل پروژه فقط به اندازه نصف تأخیر عقب می‌افتد.`, ok:false }
    ]);
    scenarios.push({
      id: "sc1", badge: "سوال تأخیر ۱ — گره بحرانی (GP = 0)",
      deQ: `Angenommen, Vorgang ${critNode.id} (${critNode.nameDe}, D = ${critNode.d}, GP = 0) verzögert sich um genau ${d1} ${unitDe}. Welche Auswirkung hat das auf das Gesamtprojektende (${solved.projEnd} ${unitDe})?`,
      faQ: `فرض کن کار ${critNode.id} (${critNode.nameFa}، روی مسیر بحرانی با GP=0) به اندازه ${d1} ${unitFa} تأخیر بخوره. چه تأثیری روی پایان کل پروژه (${solved.projEnd}) می‌ذاره؟`,
      options: opts1, ans: opts1.findIndex(o => o.ok),
      deExp: `${critNode.id} hat GP = 0 (kritischer Pfad) → jede Verspätung addiert sich 1:1 zum Projektende: ${solved.projEnd} + ${d1} = ${newEnd1} ${unitDe}!`,
      trapNote: `چون ${critNode.id} روی مسیر بحرانی (GP = 0) قرار داره، هیچ پوفر و ضربه‌گیری برای جذب تأخیر نداره!`,
      faExp: `چون ${critNode.id} روی <strong>مسیر بحرانی (GP=0)</strong> هست، هر ${d1} ${unitFa} تأخیر دقیقاً یک‌به‌یک به پایان کل پروژه اضافه میشه: <code>${solved.projEnd} + ${d1} = <strong>${newEnd1}</strong></code>!`
    });

    const nonCrits = solved.nodes.filter(n => n.GP > 0);
    if (nonCrits.length > 0) {
      const nc1 = nonCrits.find(n => n.GP > n.FP) || nonCrits[0];
      const delayWithinGP = nc1.GP > nc1.FP ? (nc1.FP + 1) : Math.max(1, Math.min(nc1.GP, 2));
      const succShift = Math.max(0, delayWithinGP - nc1.FP);
      const opts2 = shuffle([
        {
          de: succShift > 0
            ? `Der früheste Beginn (FAZ) des direkten Nachfolgers verschiebt sich um ${succShift} ${unitDe}, aber das Projektende bleibt bei ${solved.projEnd} ${unitDe} (da ${delayWithinGP} ≤ GP ${nc1.GP}).`
            : `Weder der früheste Beginn (FAZ) eines Nachfolgers noch das Projektende (${solved.projEnd} ${unitDe}) verschieben sich (da ${delayWithinGP} ≤ FP ${nc1.FP}).`,
          fa: succShift > 0
            ? `شروع زودترین کار بعدی (FAZ) به اندازه ${succShift} ${unitFa} عقب می‌افتد، اما پایان کل پروژه روی ${solved.projEnd} ثابت می‌ماند (چون تأخیر ≤ GP=${nc1.GP}).`
            : `نه FAZ کار بعدی تکون می‌خوره و نه پایان کل پروژه (${solved.projEnd}) چون تأخیر داخل FP=${nc1.FP} هست!`,
          ok: true
        },
        { de:`Das gesamte Projektende verschiebt sich sofort um ${delayWithinGP} ${unitDe} nach hinten auf neu ${solved.projEnd + delayWithinGP} ${unitDe}.`,
          fa:`پایان کل پروژه فوراً ${delayWithinGP} ${unitFa} عقب می‌افتد (${solved.projEnd + delayWithinGP}).`, ok:false },
        { de: succShift > 0
            ? `Weder der Nachfolger noch das Projektende werden irgendwie beeinflusst, weil der Gesamtpuffer GP = ${nc1.GP} nicht überschritten wird.`
            : `Der direkte Nachfolger verschiebt sich um volle ${delayWithinGP} ${unitDe}, obwohl der Freie Puffer FP = ${nc1.FP} beträgt.`,
          fa: succShift > 0
            ? `هیچ اثری حتی روی کار بعدی هم نمی‌گذارد چون GP=${nc1.GP} رد نشده است.`
            : `کار بعدی کل ${delayWithinGP} ${unitFa} عقب می‌افتد با وجود اینکه FP=${nc1.FP} هست.`, ok:false },
        { de:`Das Projektende verschiebt sich um genau ${nc1.GP} ${unitDe} auf ${solved.projEnd + nc1.GP} ${unitDe}.`,
          fa:`پایان کل پروژه به اندازه کل GP (${nc1.GP}) عقب می‌افتد.`, ok:false }
      ]);
      scenarios.push({
        id: "sc2", badge: `سوال تأخیر ۲ — داخل پوفر کل (تأخیر ${delayWithinGP} ≤ GP=${nc1.GP})`,
        deQ: `Vorgang ${nc1.id} (${nc1.nameDe}, GP = ${nc1.GP}, FP = ${nc1.FP}) verzögert sich um ${delayWithinGP} ${unitDe}. Was passiert mit dem direkten Nachfolger und dem Projektende (${solved.projEnd})?`,
        faQ: `کار غیربحرانی ${nc1.id} (با GP=${nc1.GP} و FP=${nc1.FP}) به اندازه ${delayWithinGP} ${unitFa} تأخیر می‌خوره. روی کار بعدی و پایان کل پروژه چه تأثیری داره؟`,
        options: opts2, ans: opts2.findIndex(o => o.ok),
        deExp: succShift > 0
          ? `Da Verzögerung (${delayWithinGP}) > FP (${nc1.FP}), verschiebt sich der Nachfolger-FAZ um ${delayWithinGP} − ${nc1.FP} = ${succShift} ${unitDe}. Da ${delayWithinGP} ≤ GP (${nc1.GP}), bleibt das Projektende bei ${solved.projEnd}!`
          : `Da Verzögerung (${delayWithinGP}) ≤ FP (${nc1.FP}), bleibt selbst der Nachfolger-FAZ unverändert – und das Projektende bleibt bei ${solved.projEnd}!`,
        trapNote: `قانون طلایی دو مرحله‌ای: اول با FP مقایسه کن (اثر روی کار بعدی)، بعد با GP مقایسه کن (اثر روی پایان کل پروژه)!`,
        faExp: succShift > 0
          ? `دقیقاً فرق طلایی <strong>FP</strong> و <strong>GP</strong> همینجاست! چون تأخیر (${delayWithinGP}) از FP (${nc1.FP}) بیشتره، کار بعدی به اندازه <code>${delayWithinGP} − ${nc1.FP} = ${succShift}</code> هل داده میشه عقب؛ اما چون از GP (${nc1.GP}) رد نشده، پایان کل پروژه همون <strong>${solved.projEnd}</strong> می‌مونه!`
          : `چون تأخیر (${delayWithinGP}) حتی از پوفر آزاد (FP=${nc1.FP}) هم بیشتر نشده، آب از آب تکون نمی‌خوره — نه کار بعدی و نه کل پروژه!`
      });

      const nc2 = nonCrits[nonCrits.length - 1];
      const extra = randInt(2, 4);
      const bigDelay = nc2.GP + extra;
      const newEnd3 = solved.projEnd + extra;
      const opts3 = shuffle([
        { de:`Das Projektende verschiebt sich um ${extra} ${unitDe} auf neu ${newEnd3} ${unitDe} (${bigDelay} − GP ${nc2.GP} = ${extra}), und der Pfad über ${nc2.id} wird zum neuen kritischen Pfad!`,
          fa:`پایان کل پروژه دقیقاً ${extra} ${unitFa} عقب می‌افتد (جدید: ${newEnd3}) چون ${bigDelay} − GP(${nc2.GP}) = ${extra} است — و مسیر جدید از روی ${nc2.id} بحرانی می‌شود!`, ok:true },
        { de:`Das Projektende verschiebt sich um die volle Verzögerung von ${bigDelay} ${unitDe} auf neu ${solved.projEnd + bigDelay} ${unitDe}.`,
          fa:`پایان کل پروژه کل ${bigDelay} ${unitFa} عقب می‌افتد (${solved.projEnd + bigDelay}).`, ok:false },
        { de:`Das Projektende bleibt unverändert bei ${solved.projEnd} ${unitDe}, weil ${nc2.id} ursprünglich nicht auf dem kritischen Pfad lag.`,
          fa:`پایان پروژه ثابت می‌ماند چون ${nc2.id} اول بحرانی نبود.`, ok:false },
        { de:`Das Projektende verschiebt sich um genau ${nc2.GP} ${unitDe} auf neu ${solved.projEnd + nc2.GP} ${unitDe}.`,
          fa:`پایان پروژه دقیقاً به اندازه GP (${nc2.GP}) عقب می‌افتد.`, ok:false }
      ]);
      scenarios.push({
        id: "sc3", badge: `سوال تأخیر ۳ — عبور از پوفر کل (تأخیر ${bigDelay} > GP=${nc2.GP})`,
        deQ: `Durch Lieferengpässe verzögert sich der nicht-kritische Vorgang ${nc2.id} (${nc2.nameDe}, GP = ${nc2.GP}) massiv um ${bigDelay} ${unitDe}. Wie ändern sich Projektende (${solved.projEnd}) und kritischer Pfad?`,
        faQ: `کار غیربحرانی ${nc2.id} (با GP=${nc2.GP}) به اندازه ${bigDelay} ${unitFa} تأخیر سنگین می‌خوره! پایان کل پروژه (${solved.projEnd}) و مسیر بحرانی چه تغییری می‌کنن؟`,
        options: opts3, ans: opts3.findIndex(o => o.ok),
        deExp: `Pufferverbrauch: Zuerst werden ${nc2.GP} ${unitDe} GP aufgebraucht; die Überschreitung (${bigDelay} − ${nc2.GP} = ${extra}) verschiebt das Projektende auf ${solved.projEnd} + ${extra} = ${newEnd3} ${unitDe} und macht ${nc2.id} kritisch!`,
        trapNote: `هرگز کل تأخیر (${bigDelay}) رو به پایان پروژه اضافه نکن — اول ${nc2.GP} ${unitFa} پوفر کل مصرف میشه و فقط مابه‌التفاوتش به پروژه ضربه می‌زنه!`,
        faExp: `فرمول طلایی سر جلسه: اول ${nc2.GP} ${unitFa} پوفر کل مصرف میشه؛ باقی‌مانده یعنی <code>${bigDelay} − ${nc2.GP} = <strong>${extra} ${unitFa}</strong></code> پایان پروژه رو می‌بره روی <strong>${newEnd3}</strong> و مسیر بحرانی می‌پره روی شاخه ${nc2.id}!`
      });
    }

    return scenarios;
  }

  // ===================== PERSONALIZED PER-CELL MISTAKE EXPLAINER =====================
  function explainWrongCell(node, field, userVal, solved) {
    const rightVal = node[field];
    const isEmpty = (userVal === "" || userVal === null || isNaN(userVal));
    const uDe = isEmpty ? "leer" : esc(userVal);
    const uFa = isEmpty ? "خالی" : esc(userVal);
    const wrap = (deHtml, faHtml) => `<div class="ltr" lang="de" style="font-size:0.86rem;font-weight:600;">🇩🇪 ${deHtml}</div><div class="fa-hideable rtl" lang="fa" style="margin-top:5px;font-size:0.86rem;color:var(--text-soft);">💬 ${faHtml}</div>`;

    if (field === "FAZ") {
      if (node.preds.length === 0) {
        return wrap(
          `<strong>${node.id} → FAZ:</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>0</strong> (Startknoten beginnt immer bei FAZ = 0).`,
          `<strong>گره ${node.id} ← FAZ:</strong> تو نوشتی <code>${uFa}</code> ولی جواب <strong>0</strong> است؛ اولین کار پروژه همیشه از زمان 0 شروع می‌شود.`
        );
      }
      if (node.preds.length === 1) {
        const p = solved.map[node.preds[0]];
        return wrap(
          `<strong>${node.id} → FAZ:</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>${rightVal}</strong>. Formel: <code>FAZ(${node.id}) = FEZ(${p.id}) = ${p.FEZ}</code>.`,
          `<strong>گره ${node.id} ← FAZ:</strong> تو نوشتی <code>${uFa}</code> ولی درستش <strong>${rightVal}</strong> است؛ چون تنها پیش‌نیازش <code>${p.id}</code> روی <code>FEZ = ${p.FEZ}</code> تمام می‌شود.`
        );
      }
      const pDe = node.preds.map(pid => `${pid}: ${solved.map[pid].FEZ}`).join(", ");
      const pFa = node.preds.map(pid => `${pid} (FEZ=${solved.map[pid].FEZ})`).join(" و ");
      return wrap(
        `<strong>${node.id} → FAZ (Max-Regel):</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>${rightVal}</strong>. Formel: <code>FAZ = max(FEZ Vorgänger) = max(${pDe}) = ${rightVal}</code>.`,
        `<strong>گره ${node.id} ← FAZ (قانون MAX):</strong> تو نوشتی <code>${uFa}</code> ولی درستش <strong>${rightVal}</strong> است! پیش‌نیازها ${pFa} هستند؛ در محاسبه رفت همیشه <strong>بزرگ‌ترین FEZ</strong> را برمی‌داریم.`
      );
    }
    if (field === "FEZ") {
      return wrap(
        `<strong>${node.id} → FEZ:</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>${rightVal}</strong>. Formel: <code>FEZ = FAZ + D = ${node.FAZ} + ${node.d} = ${rightVal}</code>.`,
        `<strong>گره ${node.id} ← FEZ:</strong> تو نوشتی <code>${uFa}</code> ولی درستش <strong>${rightVal}</strong> است! فرمول رفت: <code>FAZ (${node.FAZ}) + D (${node.d}) = ${rightVal}</code>.`
      );
    }
    if (field === "SEZ") {
      if (node.succs.length === 0) {
        return wrap(
          `<strong>${node.id} → SEZ:</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>${rightVal}</strong>. Endknoten: <code>SEZ = FEZ = ${rightVal}</code>.`,
          `<strong>گره ${node.id} ← SEZ:</strong> تو نوشتی <code>${uFa}</code> ولی برای آخرین کار پروژه همیشه <code>SEZ = FEZ = <strong>${rightVal}</strong></code> است.`
        );
      }
      if (node.succs.length === 1) {
        const s = solved.map[node.succs[0]];
        return wrap(
          `<strong>${node.id} → SEZ:</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>${rightVal}</strong>. Formel: <code>SEZ(${node.id}) = SAZ(${s.id}) = ${s.SAZ}</code>.`,
          `<strong>گره ${node.id} ← SEZ:</strong> تو نوشتی <code>${uFa}</code> ولی درستش <strong>${rightVal}</strong> است؛ چون تنها کار بعدی‌اش <code>${s.id}</code> دارای <code>SAZ = ${s.SAZ}</code> است.`
        );
      }
      const sDe = node.succs.map(sid => `${sid}: ${solved.map[sid].SAZ}`).join(", ");
      const sFa = node.succs.map(sid => `${sid} (SAZ=${solved.map[sid].SAZ})`).join(" و ");
      return wrap(
        `<strong>${node.id} → SEZ (Min-Regel):</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>${rightVal}</strong>. Formel: <code>SEZ = min(SAZ Nachfolger) = min(${sDe}) = ${rightVal}</code>.`,
        `<strong>گره ${node.id} ← SEZ (قانون MIN):</strong> تو نوشتی <code>${uFa}</code> ولی درستش <strong>${rightVal}</strong> است! کارهای بعدی ${sFa} هستند؛ در محاسبه برگشت همیشه <strong>کوچک‌ترین SAZ</strong> را برمی‌داریم.`
      );
    }
    if (field === "SAZ") {
      return wrap(
        `<strong>${node.id} → SAZ:</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>${rightVal}</strong>. Formel: <code>SAZ = SEZ − D = ${node.SEZ} − ${node.d} = ${rightVal}</code>.`,
        `<strong>گره ${node.id} ← SAZ:</strong> تو نوشتی <code>${uFa}</code> ولی درستش <strong>${rightVal}</strong> است! فرمول برگشت (منها نه جمع): <code>SEZ (${node.SEZ}) − D (${node.d}) = ${rightVal}</code>.`
      );
    }
    if (field === "GP") {
      return wrap(
        `<strong>${node.id} → GP (Gesamtpuffer):</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>${rightVal}</strong>. Formel: <code>GP = SAZ − FAZ = ${node.SAZ} − ${node.FAZ} = ${rightVal}</code> (bzw. <code>SEZ − FEZ</code>).`,
        `<strong>گره ${node.id} ← GP (پوفر کل):</strong> تو نوشتی <code>${uFa}</code> ولی درستش <strong>${rightVal}</strong> است! فرمول: <code>SAZ (${node.SAZ}) − FAZ (${node.FAZ}) = ${rightVal}</code>.`
      );
    }
    if (field === "FP") {
      if (node.succs.length === 0) {
        return wrap(
          `<strong>${node.id} → FP (Freier Puffer):</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>0</strong> (Endknoten hat keinen Nachfolger → FP = 0).`,
          `<strong>گره ${node.id} ← FP (پوفر آزاد):</strong> تو نوشتی <code>${uFa}</code> ولی برای کار آخر پروژه همیشه <code>FP = 0</code> است.`
        );
      }
      const sDe = node.succs.map(sid => `${sid}: ${solved.map[sid].FAZ}`).join(", ");
      const sFa = node.succs.map(sid => `${sid} (FAZ=${solved.map[sid].FAZ})`).join(" و ");
      const minNextFAZ = Math.min(...node.succs.map(sid => solved.map[sid].FAZ));
      return wrap(
        `<strong>${node.id} → FP (Freier Puffer):</strong> Eingabe <code>${uDe}</code>, richtig ist <strong>${rightVal}</strong>. Formel: <code>FP = min(FAZ Nachfolger) − FEZ = min(${sDe}) − ${node.FEZ} = ${minNextFAZ} − ${node.FEZ} = ${rightVal}</code>.`,
        `<strong>گره ${node.id} ← FP (پوفر آزاد):</strong> تو نوشتی <code>${uFa}</code> ولی درستش <strong>${rightVal}</strong> است! کوچک‌ترین <code>FAZ</code> کارهای بعدی (${sFa} ➔ مینیمم = ${minNextFAZ}) منهای <code>FEZ</code> فعلی (${node.FEZ}) = <strong>${rightVal}</strong>.`
      );
    }
    return "";
  }

  // ===================== WORKBENCH STATE =====================
  const LAB = {
    mode: "blank",
    presetKey: "uebung1",
    project: PRESETS[0],
    solved: null,
    partialGiven: null,
    buggyData: null,
    delayScenarios: [],
    delayAns: {},
    userInputs: {},
    userCrit: {},
    userTotal: "",
    checked: false,
    revealed: false,
    // V5.0 Engineering Visual & Learning State
    colorEdges: true,
    showCritToggle: false,
    tracedNode: null,
    hoverNode: null,
    zoom: 1,
    stepMode: false,
    stepIdx: 0,
    steps: [],
    lastCanvasW: 1100,
    lastCanvasH: 400
  };

  function initProject(proj) {
    LAB.project = proj;
    LAB.presetKey = proj.key;
    LAB.solved = solveDAG(proj.nodes);
    LAB.partialGiven = buildPartialMask(LAB.solved);
    LAB.buggyData = buildBuggyValues(LAB.solved);
    LAB.delayScenarios = buildDelayScenarios(LAB.solved, proj.unitDe, proj.unitFa);
    LAB.steps = buildStepList(LAB.solved);
    LAB.delayAns = {};
    LAB.tracedNode = null;
    LAB.hoverNode = null;
    LAB.stepMode = false;
    LAB.stepIdx = 0;
    resetInputsForMode(LAB.mode);
  }

  function resetInputsForMode(mode) {
    LAB.mode = mode;
    LAB.checked = false;
    LAB.revealed = false;
    LAB.showCritToggle = (mode === "delay");
    LAB.userInputs = {};
    LAB.userCrit = {};
    LAB.userTotal = "";
    LAB.delayAns = {};
    LAB.tracedNode = null;
    LAB.hoverNode = null;

    LAB.solved.nodes.forEach(n => {
      LAB.userInputs[n.id] = { FAZ: "", FEZ: "", SAZ: "", SEZ: "", GP: "", FP: "" };
      if (mode === "partial") {
        ["FAZ","FEZ","SAZ","SEZ","GP","FP"].forEach(f => {
          if (LAB.partialGiven[n.id][f]) LAB.userInputs[n.id][f] = String(n[f]);
        });
      } else if (mode === "buggy") {
        ["FAZ","FEZ","SAZ","SEZ","GP","FP"].forEach(f => {
          LAB.userInputs[n.id][f] = String(LAB.buggyData.prefill[n.id][f]);
        });
      } else if (mode === "delay") {
        ["FAZ","FEZ","SAZ","SEZ","GP","FP"].forEach(f => {
          LAB.userInputs[n.id][f] = String(n[f]);
        });
      }
    });
  }

  // ===================== ENGINEERING GEOMETRY & ROUTER (ZERO INTERSECTIONS, NUR SEITLICH) =====================
  function simplifyOrthoPoints(rawPts) {
    const pts = [];
    for (const p of rawPts) {
      if (!pts.length) { pts.push(p); continue; }
      const last = pts[pts.length - 1];
      if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.5) continue;
      pts.push(p);
    }
    const clean = [];
    for (let i = 0; i < pts.length; i++) {
      if (i > 0 && i < pts.length - 1) {
        const a = clean[clean.length - 1], b = pts[i], c = pts[i + 1];
        const sameX = Math.abs(a[0] - b[0]) < 0.5 && Math.abs(b[0] - c[0]) < 0.5;
        const sameY = Math.abs(a[1] - b[1]) < 0.5 && Math.abs(b[1] - c[1]) < 0.5;
        if (sameX || sameY) continue;
      }
      clean.push(pts[i]);
    }
    return clean;
  }

  function buildRoundedOrthoPath(rawPts, radius = 11) {
    const pts = simplifyOrthoPoints(rawPts);
    if (pts.length < 2) return "";
    if (pts.length === 2) return `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} L ${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`;
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
      const dx1 = p1[0] - p0[0], dy1 = p1[1] - p0[1];
      const dx2 = p2[0] - p1[0], dy2 = p2[1] - p1[1];
      const l1 = Math.hypot(dx1, dy1), l2 = Math.hypot(dx2, dy2);
      const r = Math.min(radius, l1 * 0.42, l2 * 0.42);
      const ax = p1[0] - (dx1 / l1) * r, ay = p1[1] - (dy1 / l1) * r;
      const bx = p1[0] + (dx2 / l2) * r, by = p1[1] + (dy2 / l2) * r;
      d += ` L ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
    return d;
  }

  function findBadgePoint(rawPts) {
    const pts = simplifyOrthoPoints(rawPts);
    let bestLen = -1, bestPt = pts[0];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len > bestLen) {
        bestLen = len;
        bestPt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      }
    }
    return bestPt;
  }

  function computeLayout(solved) {
    const NODE_W = 196, NODE_H = 146, COL_GAP = 78, ROW_GAP = 56, PAD_X = 28, PAD_Y = 26;
    const maxCol = Math.max(...solved.nodes.map(n => n.col));
    const maxRow = Math.max(...solved.nodes.map(n => n.row));
    const canvasW = PAD_X * 2 + (maxCol + 1) * NODE_W + maxCol * COL_GAP;
    const canvasH = PAD_Y * 2 + (maxRow + 1) * NODE_H + maxRow * ROW_GAP;

    const pos = {};
    solved.nodes.forEach(n => {
      pos[n.id] = { x: PAD_X + n.col * (NODE_W + COL_GAP), y: PAD_Y + n.row * (NODE_H + ROW_GAP) };
    });

    const segHitsNode = (ax, ay, bx, by, n) => {
      const p = pos[n.id];
      const pad = 7;
      const minX = Math.min(ax, bx), maxX = Math.max(ax, bx);
      const minY = Math.min(ay, by), maxY = Math.max(ay, by);
      return !(maxX < p.x - pad || minX > p.x + NODE_W + pad || maxY < p.y - pad || minY > p.y + NODE_H + pad);
    };
    const pathHitsAny = (pts, obstacles) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
        if (obstacles.some(n => segHitsNode(ax, ay, bx, by, n))) return true;
      }
      return false;
    };

    const sortedPortOffset = (peerIds, selfNode, targetId) => {
      if (peerIds.length <= 1) return 0;
      const ordered = [...peerIds].sort((a, b) => {
        const na = solved.map[a], nb = solved.map[b];
        if (na.row !== nb.row) return na.row - nb.row;
        return na.col - nb.col;
      });
      const idx = ordered.indexOf(targetId);
      const count = ordered.length;
      if (count === 2) return idx === 0 ? -13 : 13;
      const step = 28 / (count - 1);
      return -14 + idx * step;
    };

    const midLaneY = PAD_Y + NODE_H + ROW_GAP / 2;
    let midLaneUseCount = 0;
    const gapBendCount = {};
    const edges = [];
    let edgeIdx = 0;

    solved.nodes.forEach(u => {
      const succRows = u.succs.map(id => solved.map[id].row);
      const uHasSameRowSucc = succRows.some(r => r === u.row);
      u.succs.forEach(vId => {
        const v = solved.map[vId];
        const predRows = v.preds.map(id => solved.map[id].row);
        const vHasSameRowPred = predRows.some(r => r === v.row);

        const x1 = pos[u.id].x + NODE_W;
        const y1 = pos[u.id].y + NODE_H / 2 + sortedPortOffset(u.succs, u, v.id);
        const x2 = pos[v.id].x;
        const y2 = pos[v.id].y + NODE_H / 2 + sortedPortOffset(v.preds, v, u.id);
        const targetX = x2 - 4;
        const obstacles = solved.nodes.filter(w => w.id !== u.id && w.id !== v.id);

        let pts;
        if (v.col - u.col <= 1) {
          if (Math.abs(y1 - y2) < 1) {
            pts = [[x1, y1], [targetX, y2]];
          } else {
            const gapKey = `${u.col}_${u.row < v.row ? 'd' : 'u'}`;
            const k = gapBendCount[gapKey] || 0;
            gapBendCount[gapKey] = k + 1;
            const baseFrac = (u.row < v.row) ? 0.36 : 0.64;
            const shift = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * 0.08;
            const frac = Math.max(0.22, Math.min(0.78, baseFrac + shift));
            const midX = x1 + (x2 - x1) * frac;
            pts = [[x1, y1], [midX, y1], [midX, y2], [targetX, y2]];
          }
        } else {
          const laneShift = (midLaneUseCount % 2 === 0 ? 1 : -1) * Math.ceil(midLaneUseCount / 2) * 9;
          const myMidY = midLaneY + laneShift;
          const gapAfterU = x1 + COL_GAP * 0.34;
          const gapBeforeV = x2 - COL_GAP * 0.34;
          const topLaneY = Math.max(11, PAD_Y * 0.45);
          const botLaneY = canvasH - Math.max(11, PAD_Y * 0.45);

          const directLine = [[x1, y1], [targetX, y2]];
          const midRoute = [[x1, y1], [gapAfterU, y1], [gapAfterU, myMidY], [gapBeforeV, myMidY], [gapBeforeV, y2], [targetX, y2]];
          const beforeVRoute = [[x1, y1], [gapBeforeV, y1], [gapBeforeV, y2], [targetX, y2]];
          const afterURoute = [[x1, y1], [gapAfterU, y1], [gapAfterU, y2], [targetX, y2]];
          const topRoute = [[x1, y1], [gapAfterU, y1], [gapAfterU, topLaneY], [gapBeforeV, topLaneY], [gapBeforeV, y2], [targetX, y2]];
          const botRoute = [[x1, y1], [gapAfterU, y1], [gapAfterU, botLaneY], [gapBeforeV, botLaneY], [gapBeforeV, y2], [targetX, y2]];

          let candidates;
          if (Math.abs(y1 - y2) < 1) {
            candidates = [directLine, midRoute, topRoute, botRoute];
          } else if (uHasSameRowSucc || vHasSameRowPred) {
            candidates = [midRoute, beforeVRoute, afterURoute, topRoute, botRoute];
          } else {
            candidates = [beforeVRoute, afterURoute, midRoute, topRoute, botRoute];
          }
          pts = candidates.find(c => !pathHitsAny(c, obstacles)) || midRoute;
          if (pts === midRoute) midLaneUseCount++;
        }

        const isCrit = u.isCrit && v.isCrit && (u.FEZ === v.FAZ);
        const hue = EDGE_PALETTE[edgeIdx % EDGE_PALETTE.length];
        edgeIdx++;
        edges.push({
          from: u.id, to: v.id, x1, y1, x2, y2, pts,
          dStr: buildRoundedOrthoPath(pts, 11),
          badgePt: findBadgePoint(pts),
          isCrit, hue,
          hitsObstacle: pathHitsAny(pts, obstacles)
        });
      });
    });

    return { NODE_W, NODE_H, canvasW, canvasH, pos, edges };
  }

  // ===================== LIVE INTERACTIVE TRACE UPDATER (NO RE-RENDER, PRESERVES INPUT FOCUS!) =====================
  function getEffectiveTraceState() {
    if (LAB.stepMode && LAB.steps[LAB.stepIdx]) {
      const st = LAB.steps[LAB.stepIdx];
      return {
        mode: "step",
        nodeId: st.nodeId,
        preds: st.predsHi,
        succs: st.succsHi
      };
    }
    const activeId = LAB.hoverNode || LAB.tracedNode;
    if (!activeId || !LAB.solved || !LAB.solved.map[activeId]) return null;
    const n = LAB.solved.map[activeId];
    return {
      mode: LAB.tracedNode === activeId ? "locked" : "hover",
      nodeId: activeId,
      preds: n.preds,
      succs: n.succs
    };
  }

  function applyTraceVisuals() {
    const root = document.getElementById("netzplanLabRoot");
    if (!root || !LAB.solved) return;
    const tr = getEffectiveTraceState();

    const edgeGroups = root.querySelectorAll(".np-edge-group");
    const nodeWraps = root.querySelectorAll(".np-node-wrap");

    edgeGroups.forEach(g => {
      const from = g.dataset.from, to = g.dataset.to;
      const mainPath = g.querySelector(".np-edge-main");
      const baseMarker = g.dataset.baseMarker || "url(#npArrNeutral)";
      g.classList.remove("np-dim", "np-hi-in", "np-hi-out");
      if (mainPath) mainPath.setAttribute("marker-end", baseMarker);

      if (!tr) return;
      const isIn = (to === tr.nodeId && tr.preds.includes(from));
      const isOut = (from === tr.nodeId && tr.succs.includes(to));
      if (isIn) {
        g.classList.add("np-hi-in");
        if (mainPath) mainPath.setAttribute("marker-end", "url(#npArrIn)");
      } else if (isOut) {
        g.classList.add("np-hi-out");
        if (mainPath) mainPath.setAttribute("marker-end", "url(#npArrOut)");
      } else {
        g.classList.add("np-dim");
      }
    });

    nodeWraps.forEach(nw => {
      const nid = nw.dataset.node;
      nw.classList.remove("np-dim", "np-active", "np-pred-hi", "np-succ-hi");
      if (!tr) return;
      if (nid === tr.nodeId) nw.classList.add("np-active");
      else if (tr.preds.includes(nid)) nw.classList.add("np-pred-hi");
      else if (tr.succs.includes(nid)) nw.classList.add("np-succ-hi");
      else nw.classList.add("np-dim");
    });

    const bar = document.getElementById("npTraceBar");
    if (bar) {
      if (!tr) {
        bar.classList.remove("np-trace-live");
        bar.innerHTML = `<span class="ltr" lang="de" style="color:var(--muted);font-size:0.81rem;">🔍 Trace-Modus: Knoten anklicken → Vorgänger (Blau) &amp; Nachfolger (Orange)</span><span class="fa-hideable" style="color:var(--muted);font-size:0.8rem;">کلیک روی هدر گره = قفل مسیر</span>`;
      } else {
        const n = LAB.solved.map[tr.nodeId];
        const predsTxt = n.preds.length ? n.preds.join(", ") : "— (Start)";
        const succsTxt = n.succs.length ? n.succs.join(", ") : "— (Ende)";
        bar.classList.add("np-trace-live");
        bar.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
            <strong class="ltr" lang="de">🔍 Knoten ${esc(n.id)} (${esc(n.nameDe)})</strong>
            <span class="ltr" lang="de" style="color:#06b6d4;font-weight:700;">⬅ Vorgänger: ${esc(predsTxt)}</span>
            <span class="ltr" lang="de" style="color:#f59e0b;font-weight:700;">Nachfolger ➔ ${esc(succsTxt)}</span>
          </div>
          ${tr.mode === "locked" ? `<button class="pill pill-sm" onclick="window.NETZPLAN_LAB.clearTrace()">✕ قفل مسیر را باز کن</button>` : `<span class="fa-hideable" style="font-size:0.78rem;color:var(--muted);">${tr.mode === "step" ? "حالت آموزش مرحله‌به‌مرحله فعال است" : "برای قفل کردن روی هدر گره کلیک کن"}</span>`}`;
      }
    }
  }

  function applyZoomToDOM() {
    const stage = document.getElementById("npZoomStage");
    const canvas = document.getElementById("npCanvasEl");
    const readout = document.getElementById("npZoomReadout");
    if (stage && canvas) {
      stage.style.width = `${Math.round(LAB.lastCanvasW * LAB.zoom)}px`;
      stage.style.height = `${Math.round(LAB.lastCanvasH * LAB.zoom)}px`;
      canvas.style.transform = `scale(${LAB.zoom})`;
    }
    if (readout) readout.textContent = `${Math.round(LAB.zoom * 100)}%`;
  }

  // ===================== DIAGRAM RENDERER =====================
  function renderDiagramHTML() {
    const s = LAB.solved;
    const layout = computeLayout(s);
    const { NODE_W, NODE_H, canvasW, canvasH, pos, edges } = layout;
    LAB.lastCanvasW = canvasW;
    LAB.lastCanvasH = canvasH;

    const showCritHighlight = (LAB.mode === "delay" || LAB.revealed || LAB.checked || LAB.showCritToggle);
    const activeStep = LAB.stepMode ? LAB.steps[LAB.stepIdx] : null;

    // Build SVG marker defs for every color + Critical + Trace In (Cyan) + Trace Out (Amber)
    const paletteMarkers = EDGE_PALETTE.map((hex, i) =>
      `<marker id="npArrP${i}" markerWidth="10" markerHeight="10" refX="8.2" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0.8 L 8.5 4 L 0 7.2 L 1.8 4 Z" fill="${hex}"/></marker>`
    ).join("");
    const svgDefs = `
      <defs>
        <marker id="npArrNeutral" markerWidth="10" markerHeight="10" refX="8.2" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0.8 L 8.5 4 L 0 7.2 L 1.8 4 Z" fill="#64748b"/></marker>
        <marker id="npArrCrit" markerWidth="11" markerHeight="11" refX="8.8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0.8 L 9.4 4.5 L 0 8.2 L 2 4.5 Z" fill="#ef4444"/></marker>
        <marker id="npArrIn" markerWidth="11" markerHeight="11" refX="8.8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0.8 L 9.4 4.5 L 0 8.2 L 2 4.5 Z" fill="#06b6d4"/></marker>
        <marker id="npArrOut" markerWidth="11" markerHeight="11" refX="8.8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0.8 L 9.4 4.5 L 0 8.2 L 2 4.5 Z" fill="#f59e0b"/></marker>
        ${paletteMarkers}
      </defs>`;

    // Render halos first in a separate lower layer? Actually inside each group so opacity dims halo + edge together!
    const svgEdges = edges.map((e, idx) => {
      const isCritEdge = showCritHighlight && e.isCrit;
      const strokeColor = isCritEdge ? "#ef4444" : (LAB.colorEdges ? e.hue : "#64748b");
      const strokeW = isCritEdge ? 3.3 : 2.35;
      const markerUrl = isCritEdge ? "url(#npArrCrit)" : (LAB.colorEdges ? `url(#npArrP${idx % EDGE_PALETTE.length})` : "url(#npArrNeutral)");
      const label = `${e.from} → ${e.to}`;
      const bx = e.badgePt[0], by = e.badgePt[1];
      return `
        <g class="np-edge-group" data-from="${esc(e.from)}" data-to="${esc(e.to)}" data-edge="${esc(e.from)}->${esc(e.to)}" data-base-marker="${markerUrl}">
          <path class="np-edge-halo" d="${e.dStr}" fill="none" stroke="var(--np-canvas-bg)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
          <path class="np-edge-main" d="${e.dStr}" fill="none" stroke="${strokeColor}" stroke-width="${strokeW}" stroke-linecap="round" stroke-linejoin="round" marker-end="${markerUrl}" />
          <circle cx="${e.x1.toFixed(1)}" cy="${e.y1.toFixed(1)}" r="3.6" fill="${strokeColor}" stroke="var(--np-canvas-bg)" stroke-width="1.5" />
          <circle cx="${e.x2.toFixed(1)}" cy="${e.y2.toFixed(1)}" r="2.8" fill="${strokeColor}" stroke="var(--np-canvas-bg)" stroke-width="1.2" />
          <g class="np-edge-badge" transform="translate(${bx.toFixed(1)}, ${by.toFixed(1)})">
            <rect x="-24" y="-10" width="48" height="20" rx="10" fill="var(--card)" stroke="var(--primary)" stroke-width="1.4" />
            <text x="0" y="3.8" text-anchor="middle" fill="var(--text)" font-family="Inter,sans-serif" font-size="10.5" font-weight="800">${esc(label)}</text>
          </g>
        </g>`;
    }).join("");

    const boxesHtml = s.nodes.map(n => {
      const p = pos[n.id];
      const isCritBox = showCritHighlight && n.isCrit;
      const cell = (field, colorCls) => {
        const val = LAB.userInputs[n.id][field];
        const locked = (LAB.mode === "delay") || (LAB.mode === "partial" && LAB.partialGiven[n.id][field]) || LAB.revealed;
        let stCls = "";
        if (LAB.checked && !locked) {
          const parsed = val.trim() === "" ? NaN : Number(val.trim());
          stCls = (parsed === n[field]) ? "np-ok" : "np-bad";
        }
        if (LAB.mode === "buggy" && LAB.checked) {
          const wasBug = LAB.buggyData.bugs.some(b => b.nodeId === n.id && b.field === field);
          const parsed = val.trim() === "" ? NaN : Number(val.trim());
          if (wasBug) stCls = (parsed === n[field]) ? "np-ok" : "np-bad";
          else if (parsed !== n[field]) stCls = "np-bad";
        }
        const stepFocus = (activeStep && activeStep.nodeId === n.id && activeStep.fields.includes(field)) ? "np-step-focus" : "";
        return `<input type="text" inputmode="numeric" aria-label="${esc(n.id)} ${field}" class="np-inp ${colorCls} ${locked ? 'np-locked' : ''} ${stCls} ${stepFocus}" value="${esc(val)}" ${locked ? 'readonly tabindex="-1"' : ''} placeholder="${field}" onfocus="window.NETZPLAN_LAB.onHover('${n.id}')" onblur="window.NETZPLAN_LAB.onHover(null)" oninput="window.NETZPLAN_LAB.onInput('${n.id}','${field}',this.value)" />`;
      };

      return `
        <div class="np-node-wrap" data-node="${esc(n.id)}" style="left:${p.x}px;top:${p.y}px;width:${NODE_W}px;height:${NODE_H}px;"
             onmouseenter="window.NETZPLAN_LAB.onHover('${n.id}')" onmouseleave="window.NETZPLAN_LAB.onHover(null)">
          <div class="np-ext-row">
            <div class="np-corner-field"><span class="np-micro np-micro-f">FAZ</span>${cell("FAZ", "np-f")}</div>
            <div class="np-corner-field">${cell("FEZ", "np-f")}<span class="np-micro np-micro-f">FEZ</span></div>
          </div>
          <div class="np-box ${isCritBox ? 'np-crit-box' : ''}">
            <div class="np-box-top" title="کلیک/لمس برای ردیابی مسیر گره ${esc(n.id)} (${esc(n.nameDe)})" onclick="window.NETZPLAN_LAB.toggleTrace('${n.id}')">
              <div class="np-box-top-main">
                <span class="np-id">${esc(n.id)}</span>
                <span class="np-lbl">${esc(n.nameDe)}</span>
              </div>
              ${isCritBox ? `<span class="np-crit-badge">KP</span>` : `<span class="np-trace-ico" title="مسیر گره">🔍</span>`}
            </div>
            <div class="np-box-bot">
              <div class="np-d-cell" title="Dauer">
                <span class="np-micro np-micro-d">D</span>
                <span class="np-d-val">${n.d}</span>
              </div>
              <div class="np-buf-cell">
                <span class="np-micro np-micro-gp">GP</span>
                ${cell("GP", "np-gp")}
              </div>
              <div class="np-buf-cell">
                <span class="np-micro np-micro-fp">FP</span>
                ${cell("FP", "np-fp")}
              </div>
            </div>
          </div>
          <div class="np-ext-row np-bot-row">
            <div class="np-corner-field"><span class="np-micro np-micro-s">SAZ</span>${cell("SAZ", "np-s")}</div>
            <div class="np-corner-field">${cell("SEZ", "np-s")}<span class="np-micro np-micro-s">SEZ</span></div>
          </div>
        </div>`;
    }).join("");

    const scaledW = Math.round(canvasW * LAB.zoom);
    const scaledH = Math.round(canvasH * LAB.zoom);

    return `
      <div class="np-toolbar">
        <div class="np-toolbar-group">
          <button class="pill pill-sm" onclick="window.NETZPLAN_LAB.zoomStep(-0.1)" title="کوچک‌نمایی">➖</button>
          <span class="np-zoom-readout" id="npZoomReadout">${Math.round(LAB.zoom * 100)}%</span>
          <button class="pill pill-sm" onclick="window.NETZPLAN_LAB.zoomFit()" title="اندازه صفحه / ۱۰۰٪">100% / Fit</button>
          <button class="pill pill-sm" onclick="window.NETZPLAN_LAB.zoomStep(0.1)" title="بزرگ‌نمایی">➕</button>
        </div>
        <div class="np-toolbar-group">
          <button class="pill pill-sm ${LAB.colorEdges ? 'active' : ''}" onclick="window.NETZPLAN_LAB.toggleColorEdges()">🎨 رنگ‌بندی خطوط</button>
          <button class="pill pill-sm ${showCritHighlight ? 'active' : ''}" onclick="window.NETZPLAN_LAB.toggleCritHighlight()">🔴 مسیر بحرانی</button>
          <button class="pill pill-sm ${LAB.stepMode ? 'active' : ''}" onclick="window.NETZPLAN_LAB.toggleStepMode()">🧭 آموزش مرحله‌به‌مرحله</button>
        </div>
      </div>

      ${renderStepCoachHTML()}

      <div class="np-trace-bar" id="npTraceBar"></div>

      <div class="np-legend-strip ltr" lang="de">
        <span><span class="np-legend-dot" style="background:#06b6d4;"></span>Vorgänger (Eingehend)</span>
        <span><span class="np-legend-dot" style="background:#f59e0b;"></span>Nachfolger (Ausgehend)</span>
        <span><span class="np-legend-dot" style="background:#ef4444;"></span>Kritischer Pfad (GP = 0)</span>
        <span class="fa-hideable rtl" style="color:var(--text-soft);">💡 روی هدر هر جعبه کلیک کن یا موس ببر تا مسیر ورودی/خروجی‌اش روشن بشه!</span>
      </div>

      <div class="np-canvas-scroll" id="npCanvasScroll">
        <div class="np-zoom-stage" id="npZoomStage" style="width:${scaledW}px;height:${scaledH}px;">
          <div class="np-canvas" id="npCanvasEl" style="width:${canvasW}px;height:${canvasH}px;transform:scale(${LAB.zoom});">
            <svg class="np-svg" width="${canvasW}" height="${canvasH}" viewBox="0 0 ${canvasW} ${canvasH}">
              ${svgDefs}
              ${svgEdges}
            </svg>
            ${boxesHtml}
          </div>
        </div>
      </div>`;
  }

  function renderStepCoachHTML() {
    if (!LAB.stepMode || !LAB.steps.length) return "";
    const st = LAB.steps[LAB.stepIdx];
    const n = LAB.solved.map[st.nodeId];
    const canFill = (LAB.mode === "blank" || LAB.mode === "partial") && !LAB.revealed;
    return `
      <div class="np-step-coach">
        <div class="np-step-top">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <span class="tag tag-t3">🧭 گام ${LAB.stepIdx + 1} از ${LAB.steps.length}</span>
            <strong class="ltr" lang="de" style="font-size:0.9rem;">${esc(st.phaseDe)} — Knoten ${esc(n.id)}</strong>
            <span class="fa-hideable" style="font-size:0.83rem;color:var(--muted);">(${esc(st.phaseFa)})</span>
          </div>
          <button class="pill pill-sm" onclick="window.NETZPLAN_LAB.toggleStepMode()">بستن ✕</button>
        </div>
        <div class="np-step-formula">${esc(st.deFormula)}</div>
        <div class="fa-panel rtl fa-hideable" lang="fa">${st.faText}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
          <button class="btn btn-outline" onclick="window.NETZPLAN_LAB.stepMove(-1)" ${LAB.stepIdx === 0 ? 'disabled' : ''}>➡️ گام قبلی</button>
          ${canFill ? `<button class="btn btn-ok" onclick="window.NETZPLAN_LAB.fillCurrentStep()">✍️ پر کردن همین مرحله در نمودار</button>` : ""}
          <button class="btn" onclick="window.NETZPLAN_LAB.stepMove(1)" ${LAB.stepIdx === LAB.steps.length - 1 ? 'disabled' : ''}>گام بعدی محاسبه ⬅️</button>
        </div>
      </div>`;
  }

  function renderVorgangslisteHTML() {
    const s = LAB.solved;
    return `
      <div class="block-box" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <h4 class="ltr" style="margin:0;">📋 Vorgangsliste (${esc(LAB.project.titleDe)})</h4>
          <span class="fa-hideable" style="font-size:0.82rem;color:var(--muted);">واحد زمان: <strong>${esc(LAB.project.unitFa)}</strong> (${esc(LAB.project.unitDe)})</span>
        </div>
        <div class="table-wrap" style="margin-bottom:4px;">
          <table class="cheat-table ltr">
            <thead>
              <tr><th style="text-align:left;">Vorgang</th><th style="text-align:left;">Bezeichnung</th><th style="text-align:center;">Dauer (${esc(LAB.project.unitDe)})</th><th style="text-align:left;">Vorgänger</th></tr>
            </thead>
            <tbody>
              ${s.nodes.map(n => `
                <tr>
                  <td style="text-align:left;font-weight:800;color:var(--primary);">${esc(n.id)}</td>
                  <td style="text-align:left;">${esc(n.nameDe)} <span class="fa-hideable rtl" style="color:var(--muted);font-size:0.8rem;">(${esc(n.nameFa)})</span></td>
                  <td style="text-align:center;font-weight:800;">${n.d}</td>
                  <td style="text-align:left;font-weight:700;">${n.preds.length ? n.preds.join(", ") : "— (Start)"}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderFeedbackHTML() {
    if (!LAB.checked && !LAB.revealed) return "";
    const s = LAB.solved;

    if (LAB.revealed && !LAB.checked) {
      const pathStr = s.critPaths.map(p => p.join(" → ")).join("  |  ");
      return `
        <div class="explain-box show is-neutral">
          <div class="coach-head"><span class="ltr" lang="de">👁️ Musterlösung eingeblendet</span><span class="fa-hideable">پاسخ کامل نمایش داده شد</span></div>
          <div class="coach-step right">
            <div class="ltr" lang="de"><strong>Kritischer Pfad:</strong> <span class="chip">${esc(pathStr)}</span> &nbsp;|&nbsp; <strong>Gesamtdauer:</strong> <span class="chip">${s.projEnd} ${esc(LAB.project.unitDe)}</span></div>
          </div>
          ${LAB.mode === "buggy" ? `
            <div class="coach-step trap">
              <div class="coach-title"><span class="ltr" lang="de">🕵️ Die 2 versteckten Fehler</span><span class="fa-hideable">۲ باگی که در این تمرین مخفی بود</span></div>
              ${LAB.buggyData.bugs.map((b, i) => `<div style="margin-top:8px;padding:10px 12px;background:var(--bg-elev);border-radius:9px;"><div class="ltr" lang="de" style="font-weight:700;">${i+1}) ${esc(b.deReason)}</div><div class="fa-hideable" style="margin-top:5px;">💬 ${b.faReason}</div></div>`).join("")}
            </div>` : ""}
        </div>`;
    }

    const wrongExps = [];
    if (LAB.mode === "buggy") {
      let fixedBugs = 0, brokenOthers = 0;
      const bugReports = LAB.buggyData.bugs.map((b, idx) => {
        const val = LAB.userInputs[b.nodeId][b.field].trim();
        const ok = val !== "" && Number(val) === b.rightVal;
        if (ok) fixedBugs++;
        return `
          <div class="coach-step ${ok ? 'right' : 'trap'}">
            <div class="coach-title"><span>${ok ? '✅ باگ #'+(idx+1)+' رو عالی پیدا و اصلاح کردی!' : '❌ باگ #'+(idx+1)+' هنوز درست نشده!'}</span></div>
            <div class="coach-de-note ltr" lang="de">🇩🇪 ${esc(b.deReason)}</div>
            <div class="coach-fa-note rtl fa-hideable" lang="fa">💬 ${b.faReason}</div>
          </div>`;
      });

      s.nodes.forEach(n => {
        ["FAZ","FEZ","SAZ","SEZ","GP","FP"].forEach(f => {
          if (!LAB.buggyData.bugs.some(b => b.nodeId === n.id && b.field === f)) {
            const v = LAB.userInputs[n.id][f].trim();
            if (v === "" || Number(v) !== n[f]) { brokenOthers++; wrongExps.push(explainWrongCell(n, f, v, s)); }
          }
        });
      });

      const allGood = (fixedBugs === LAB.buggyData.bugs.length && brokenOthers === 0);
      return `
        <div class="explain-box show ${allGood ? 'is-ok' : 'is-bad'}">
          <div class="coach-head">
            ${allGood ? "🎉 فوق‌العاده! هر ۲ باگ مخفی رو مثل یک مهندس Senior پیدا و اصلاح کردی!" : `🔎 نتیجه عیب‌یابی: ${fixedBugs} از ${LAB.buggyData.bugs.length} باگ اصلاح شد${brokenOthers ? ` (و ${brokenOthers} خانه درست قبلی تغییر اشتباه کرده!)` : ""}`}
          </div>
          ${bugReports.join("")}
          ${wrongExps.length ? `<div class="coach-step trap"><div class="coach-title"><span class="ltr" lang="de">⚠️ Unnötig veränderte Felder</span><span class="fa-hideable">خانه‌هایی که اشتباهی عوض کردی</span></div><div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">${wrongExps.map(x=>`<div style="padding:10px 12px;background:var(--bg-elev);border-radius:9px;">${x}</div>`).join("")}</div></div>` : ""}
        </div>`;
    }

    let totalChecked = 0, rightCount = 0;
    const wrongFilled = [], wrongEmpty = [];
    s.nodes.forEach(n => {
      ["FAZ","FEZ","SAZ","SEZ","GP","FP"].forEach(f => {
        if (LAB.mode === "partial" && LAB.partialGiven[n.id][f]) return;
        totalChecked++;
        const v = LAB.userInputs[n.id][f].trim();
        if (v !== "" && Number(v) === n[f]) rightCount++;
        else if (v !== "") wrongFilled.push(explainWrongCell(n, f, v, s));
        else wrongEmpty.push(explainWrongCell(n, f, v, s));
      });
    });
    wrongExps.push(...wrongFilled, ...wrongEmpty);

    const expectedCritIds = s.nodes.filter(n => n.isCrit).map(n => n.id);
    const userCritIds = Object.keys(LAB.userCrit).filter(k => LAB.userCrit[k]);
    const critOk = userCritIds.length === expectedCritIds.length && expectedCritIds.every(id => LAB.userCrit[id]);
    const totalOk = LAB.userTotal.trim() !== "" && Number(LAB.userTotal.trim()) === s.projEnd;
    const allPerfect = (rightCount === totalChecked && critOk && totalOk);
    const pct = totalChecked ? Math.round((rightCount / totalChecked) * 100) : 100;

    return `
      <div class="explain-box show ${allPerfect ? 'is-ok' : (pct >= 70 ? 'is-neutral' : 'is-bad')}">
        <div class="coach-head">
          ${allPerfect ? "🏆 نمره ۱ واقعی! کل Netzplan، مسیر بحرانی و مدت کل ۱۰۰٪ بی‌نقص بود!" : `📊 نتیجه تصحیح: ${rightCount} از ${totalChecked} خانه درست (${pct}٪)`}
        </div>
        <div class="coach-step ${totalOk ? 'right' : 'trap'}">
          <div class="ltr" lang="de"><strong>Gesamtdauer:</strong> ${totalOk ? `✅ Korrekt (${s.projEnd} ${esc(LAB.project.unitDe)})!` : `❌ Eingabe <code>${esc(LAB.userTotal || 'leer')}</code> — richtig ist der größte FEZ: <strong>${s.projEnd} ${esc(LAB.project.unitDe)}</strong>.`}</div>
          <div class="fa-hideable" style="margin-top:5px;"><strong>مدت کل پروژه:</strong> ${totalOk ? `✅ دقیقاً درست (${s.projEnd} ${esc(LAB.project.unitFa)})!` : `❌ تو نوشتی <code>${esc(LAB.userTotal || 'خالی')}</code>، ولی مدت کل برابر بزرگ‌ترین FEZ یعنی <strong>${s.projEnd}</strong> است.`}</div>
        </div>
        <div class="coach-step ${critOk ? 'right' : 'trap'}">
          <div class="ltr" lang="de"><strong>Kritischer Pfad:</strong> ${critOk ? `✅ Korrekt (${esc(s.critPaths.map(p => p.join(" → ")).join(" | "))})!` : `❌ Alle Vorgänge mit <strong>GP = 0</strong>: <span class="chip">${esc(expectedCritIds.join(", "))}</span> (${esc(s.critPaths.map(p => p.join(" → ")).join(" | "))}).`}</div>
          <div class="fa-hideable" style="margin-top:5px;"><strong>مسیر بحرانی:</strong> ${critOk ? `✅ دقیقاً درست!` : `❌ شامل تمام گره‌هایی است که <strong>GP = 0</strong> دارند: <span class="chip">${esc(expectedCritIds.join(", "))}</span>.`}</div>
        </div>
        ${wrongExps.length ? `
          <div class="coach-step trap">
            <div class="coach-title"><span class="ltr" lang="de">🧠 Fehler-Coach (Formeln &amp; Rechenweg)</span><span class="fa-hideable">مربی هوشمند خطاها</span></div>
            <div style="margin-top:8px;display:flex;flex-direction:column;gap:8px;">
              ${wrongExps.slice(0, 14).map(x => `<div style="padding:10px 12px;background:var(--bg-elev);border-radius:9px;">${x}</div>`).join("")}
              ${wrongExps.length > 14 ? `<div style="font-size:0.83rem;color:var(--muted);"><span class="ltr">… +${wrongExps.length - 14} weitere Felder</span> <span class="fa-hideable">(با دکمه «نمایش حل کامل» همه را ببین!)</span></div>` : ""}
            </div>
          </div>` : ""}
      </div>`;
  }

  function renderDelayModeHTML() {
    const letters = ["A", "B", "C", "D"];
    return `
      <div class="block-box" style="margin-top:16px;">
        <h3 style="margin-bottom:6px;">⏳ <span class="ltr" lang="de">Verzögerungsanalyse (IHK AP1 &amp; LF02)</span></h3>
        <p class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-bottom:14px;">
          به نمودار کامل بالا نگاه کن (مسیر بحرانی قرمز مشخص شده!) و به هر ۳ سوال تأخیر جواب بده:
        </p>
        ${LAB.delayScenarios.map((sc, sIdx) => {
          const saved = LAB.delayAns[sc.id];
          const isOk = saved === sc.ans;
          return `
            <div class="card" style="margin-bottom:16px;background:var(--bg-elev);">
              <div style="margin-bottom:8px;"><span class="tag tag-t2">${esc(sc.badge)}</span></div>
              <div class="de-box ltr" lang="de">
                <div class="de-box-inner"><span class="box-eyebrow">🇩🇪 Szenario ${sIdx + 1}</span>${esc(sc.deQ)}</div>
                <button class="speak-btn" onclick="speakDE(window.NETZPLAN_LAB.getScenarioText(${sIdx}))">🔊</button>
              </div>
              <div class="fa-box rtl fa-hideable" lang="fa"><span class="fa-eyebrow">🇮🇷 صورت سوال</span>${esc(sc.faQ)}</div>
              <div class="options-list">
                ${sc.options.map((o, oIdx) => {
                  let cls = "";
                  if (saved !== undefined) {
                    if (oIdx === sc.ans) cls = "correct";
                    else if (oIdx === saved && !isOk) cls = "wrong";
                  }
                  return `
                    <button class="opt-btn ${cls}" ${saved !== undefined ? "disabled" : ""} onclick="window.NETZPLAN_LAB.pickDelay('${sc.id}',${oIdx})">
                      <div class="opt-de ltr" lang="de"><span class="opt-letter">${letters[oIdx]}</span><span>${esc(o.de)}</span></div>
                      <div class="opt-fa rtl fa-hideable" lang="fa">${esc(o.fa)}</div>
                    </button>`;
                }).join("")}
              </div>
              ${saved !== undefined ? `
                <div class="explain-box show ${isOk ? 'is-ok' : 'is-bad'}">
                  <div class="coach-head"><span class="ltr" lang="de">${isOk ? "✅ Richtig analysiert!" : "❌ Nicht korrekt"}</span><span class="fa-hideable">${isOk ? "عالی تحلیل کردی!" : "بیا دقیق بفهمیم چرا:"}</span></div>
                  ${!isOk ? `<div class="coach-step trap fa-hideable"><div class="coach-title">⚠️ تله سوال</div><div>${sc.trapNote}</div></div>` : ""}
                  <div class="coach-step right">
                    <div class="coach-de-note ltr" lang="de"><span class="box-eyebrow">📌 Rechenweg</span>${esc(sc.deExp)}</div>
                    <div class="coach-fa-note rtl fa-hideable" lang="fa"><span class="fa-eyebrow">💡 توضیح خودمونی</span>${sc.faExp}</div>
                  </div>
                </div>` : ""}
            </div>`;
        }).join("")}
      </div>`;
  }

  function render() {
    const root = document.getElementById("netzplanLabRoot");
    if (!root) return;
    if (!LAB.solved) initProject(PRESETS[0]);

    const modeDesc = {
      blank: {
        de: "Modus 1: Kompletter Netzplan leer – berechne alle FAZ, FEZ, SAZ, SEZ, GP, FP sowie Projektdauer und Kritischen Pfad selbst!",
        fa: "حالت ۱ (خالیِ خالی): کل خانه‌ها خالی‌اند! مثل سر جلسه امتحان از روی جدول Vorgangsliste همه اعداد رفت، برگشت، GP، FP و مسیر بحرانی رو خودت پر کن."
      },
      partial: {
        de: "Modus 2: Lücken-Netzplan (IHK-AP1-Stil) – vervollständige alle fehlenden Werte, Puffer und den Kritischen Pfad!",
        fa: "حالت ۲ (نصفه‌کاره — سبک واقعی AP1): بخشی از خانه‌ها قفل و داده شده؛ تو باید خانه‌های کلیدی (تلاقی‌های Max/Min و پوفرها) رو کامل کنی!"
      },
      buggy: {
        de: "Modus 3: Fehler-Suche – in diesem ausgefüllten Netzplan sind exakt 2 typische Prüflingsfehler versteckt. Finde und korrigiere sie direkt in den Feldern!",
        fa: "حالت ۳ (ایراددار / عیب‌یابی!): توی این Netzplan کامل، دقیقاً <strong>۲ اشتباه واقعی و معروف</strong> قایم شده! کل اعداد رو چک کن، اون ۲ تا عدد اشتباه رو مستقیم داخل جعبه اصلاح کن و دکمه بررسی رو بزن!"
      },
      delay: {
        de: "Modus 4: Vollständiger Netzplan + Verzögerungsanalyse – analysiere die Auswirkungen von Verspätungen auf Nachfolger, Projektende und Kritischen Pfad!",
        fa: "حالت ۴ (کامل + تحلیل تأخیر): کل Netzplan حل‌شده و مسیر بحرانی قرمز جلوت قرار داره؛ حالا به ۳ سوال واقعی تأخیر پایین نمودار جواب بده!"
      }
    }[LAB.mode];

    root.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <h2>🕸️ <span class="ltr" lang="de">Netzplan Engineering Lab V5.0</span></h2>
            <p class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">نمودار مهندسی با خطوط رنگی + ردیابی تعاملی گره‌ها + آموزش مرحله‌به‌مرحله + ۴ حالت واقعی امتحان LF02 &amp; AP1</p>
          </div>
          <button class="btn btn-accent" onclick="window.NETZPLAN_LAB.newRandom()">🎲 ساخت Netzplan تصادفی جدید</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px;">
          <button class="pill ${LAB.mode==='blank'?'active':''}" onclick="window.NETZPLAN_LAB.setMode('blank')">✍️ ۱. خالی از صفر</button>
          <button class="pill ${LAB.mode==='partial'?'active':''}" onclick="window.NETZPLAN_LAB.setMode('partial')">🧩 ۲. نصفه‌کاره (Lücken)</button>
          <button class="pill ${LAB.mode==='buggy'?'active':''}" onclick="window.NETZPLAN_LAB.setMode('buggy')">🕵️ ۳. ایراددار (پیدا کردن باگ)</button>
          <button class="pill ${LAB.mode==='delay'?'active':''}" onclick="window.NETZPLAN_LAB.setMode('delay')">⏳ ۴. کامل + تحلیل تأخیر</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
          ${PRESETS.map(p => `<button class="pill pill-sm ${LAB.presetKey===p.key?'active':''}" onclick="window.NETZPLAN_LAB.selectPreset('${p.key}')">${esc(p.btnLabel || p.key)}</button>`).join("")}
        </div>

        <div class="de-box ltr" lang="de" style="font-size:0.9rem;margin-bottom:0;"><div class="de-box-inner"><span class="box-eyebrow">🇩🇪 Aufgabenstellung</span>${esc(modeDesc.de)}</div></div>
        <div class="fa-box rtl fa-hideable" lang="fa" style="margin-bottom:14px;"><span class="fa-eyebrow">🇮🇷 راهنمای این حالت</span>${modeDesc.fa}</div>

        ${renderVorgangslisteHTML()}

        ${renderDiagramHTML()}

        ${LAB.mode !== "delay" ? `
          ${LAB.mode !== "buggy" ? `
            <div class="block-box" style="margin-top:16px;">
              <h4 style="margin-bottom:10px;">🎯 <span class="ltr" lang="de">Kritischer Pfad &amp; Gesamtdauer</span></h4>
              <div style="display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;">
                <div>
                  <div class="fa-hideable" style="font-size:0.83rem;color:var(--muted);margin-bottom:6px;">روی همه گره‌هایی که <strong>GP = 0</strong> دارند کلیک کن:</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;direction:ltr;">
                    ${LAB.solved.nodes.map(n => `<button class="pill pill-sm ${LAB.userCrit[n.id]?'active':''}" onclick="window.NETZPLAN_LAB.toggleCrit('${n.id}')">${esc(n.id)}</button>`).join("")}
                  </div>
                </div>
                <div>
                  <div style="font-size:0.83rem;color:var(--muted);margin-bottom:6px;"><span class="ltr" lang="de">Gesamtdauer</span> <span class="fa-hideable">(مدت کل پروژه)</span>:</div>
                  <input type="text" inputmode="numeric" class="text-input" style="max-width:140px;padding:7px 10px;" value="${esc(LAB.userTotal)}" placeholder="z. B. 18" oninput="window.NETZPLAN_LAB.onTotal(this.value)" />
                </div>
              </div>
            </div>` : ""}

          <div style="display:flex;flex-wrap:wrap;gap:9px;margin-top:14px;">
            <button class="btn btn-ok" onclick="window.NETZPLAN_LAB.check()">✔️ بررسی و تصحیح هوشمند</button>
            ${LAB.mode !== "buggy" ? `<button class="btn btn-warn" onclick="window.NETZPLAN_LAB.hintOne()">💡 راهنمایی ۱ خانه</button>` : ""}
            <button class="btn btn-accent" onclick="window.NETZPLAN_LAB.startStepMode()">🧭 گام بعدی محاسبه (Step-by-Step)</button>
            <button class="btn btn-outline" onclick="window.NETZPLAN_LAB.revealAll()">👁️ نمایش حل کامل</button>
            <button class="btn btn-outline" onclick="window.NETZPLAN_LAB.resetCurrent()">🔄 شروع مجدد همین تمرین</button>
          </div>
          ${renderFeedbackHTML()}
        ` : renderDelayModeHTML()}
      </div>`;

    applyTraceVisuals();
  }

  window.NETZPLAN_LAB = {
    render,
    setMode(m) { resetInputsForMode(m); render(); },
    selectPreset(key) {
      const p = PRESETS.find(x => x.key === key) || PRESETS[0];
      initProject(p); render();
    },
    newRandom() {
      initProject(generateRandomProject());
      if (typeof showToast === "function") showToast("🎲 یک Netzplan کاملاً جدید ساخته شد!");
      render();
    },
    onInput(nodeId, field, val) { LAB.userInputs[nodeId][field] = val; },
    onHover(nodeId) {
      if (LAB.stepMode) return;
      LAB.hoverNode = nodeId;
      applyTraceVisuals();
    },
    toggleTrace(nodeId) {
      if (LAB.stepMode) { LAB.stepMode = false; LAB.tracedNode = nodeId; render(); return; }
      LAB.tracedNode = (LAB.tracedNode === nodeId) ? null : nodeId;
      LAB.hoverNode = null;
      applyTraceVisuals();
    },
    clearTrace() {
      LAB.tracedNode = null;
      LAB.hoverNode = null;
      applyTraceVisuals();
    },
    toggleColorEdges() {
      LAB.colorEdges = !LAB.colorEdges;
      render();
    },
    toggleCritHighlight() {
      LAB.showCritToggle = !LAB.showCritToggle;
      render();
    },
    toggleStepMode() {
      LAB.stepMode = !LAB.stepMode;
      if (LAB.stepMode) { LAB.tracedNode = null; LAB.hoverNode = null; }
      render();
    },
    startStepMode() {
      if (!LAB.stepMode) {
        LAB.stepMode = true;
        LAB.stepIdx = 0;
        LAB.tracedNode = null;
        LAB.hoverNode = null;
      } else if (LAB.stepIdx < LAB.steps.length - 1) {
        LAB.stepIdx++;
      }
      render();
    },
    stepMove(delta) {
      if (!LAB.steps.length) return;
      LAB.stepIdx = Math.max(0, Math.min(LAB.steps.length - 1, LAB.stepIdx + delta));
      render();
    },
    fillCurrentStep() {
      const st = LAB.steps[LAB.stepIdx];
      if (!st || !LAB.solved) return;
      const n = LAB.solved.map[st.nodeId];
      st.fields.forEach(f => { LAB.userInputs[n.id][f] = String(n[f]); });
      if (typeof showToast === "function") showToast(`✅ گره ${n.id} (${st.fields.join(" و ")}) در نمودار پر شد!`);
      render();
    },
    zoomStep(delta) {
      LAB.zoom = Math.round(Math.max(0.5, Math.min(1.3, LAB.zoom + delta)) * 100) / 100;
      applyZoomToDOM();
    },
    zoomFit() {
      const scrollEl = document.getElementById("npCanvasScroll");
      if (Math.abs(LAB.zoom - 1) > 0.03) {
        LAB.zoom = 1;
      } else if (scrollEl && LAB.lastCanvasW > 0) {
        const avail = Math.max(260, scrollEl.clientWidth - 24);
        const fit = Math.max(0.5, Math.min(1, avail / LAB.lastCanvasW));
        LAB.zoom = Math.round(fit * 100) / 100;
      }
      applyZoomToDOM();
    },
    toggleCrit(nodeId) { LAB.userCrit[nodeId] = !LAB.userCrit[nodeId]; render(); },
    onTotal(val) { LAB.userTotal = val; },
    check() { LAB.checked = true; LAB.showCritToggle = true; render(); },
    hintOne() {
      const s = LAB.solved;
      const tryFill = (ids, fields) => {
        for (const id of ids) {
          const n = s.map[id];
          for (const f of fields) {
            if (LAB.mode === "partial" && LAB.partialGiven[id][f]) continue;
            const cur = LAB.userInputs[id][f].trim();
            if (cur === "" || Number(cur) !== n[f]) {
              LAB.userInputs[id][f] = String(n[f]);
              if (typeof showToast === "function") showToast(`💡 راهنمایی: گره ${id} ← ${f} = ${n[f]}`);
              render();
              return true;
            }
          }
        }
        return false;
      };
      if (tryFill(s.topo, ["FAZ", "FEZ"])) return;
      if (tryFill([...s.topo].reverse(), ["SEZ", "SAZ"])) return;
      if (tryFill(s.topo, ["GP", "FP"])) return;
      if (typeof showToast === "function") showToast("✅ همه خانه‌ها همین الان پر و درستن!");
    },
    revealAll() {
      LAB.revealed = true; LAB.checked = false; LAB.showCritToggle = true;
      LAB.solved.nodes.forEach(n => {
        ["FAZ","FEZ","SAZ","SEZ","GP","FP"].forEach(f => { LAB.userInputs[n.id][f] = String(n[f]); });
        LAB.userCrit[n.id] = n.isCrit;
      });
      LAB.userTotal = String(LAB.solved.projEnd);
      render();
    },
    resetCurrent() { resetInputsForMode(LAB.mode); render(); },
    pickDelay(scId, optIdx) { LAB.delayAns[scId] = optIdx; render(); },
    getScenarioText(idx) { return LAB.delayScenarios[idx]?.deQ || ""; },
    // Expose geometry verifier for automated integrity checks (read-only)
    _verifyAllGeometries() {
      const results = [];
      for (const p of PRESETS) {
        const s = solveDAG(p.nodes);
        const l = computeLayout(s);
        const hits = l.edges.filter(e => e.hitsObstacle).map(e => `${e.from}->${e.to}`);
        results.push({ key: p.key, edges: l.edges.length, hits });
      }
      for (let t = 0; t < 3; t++) {
        const p = generateRandomProject(t);
        const s = solveDAG(p.nodes);
        const l = computeLayout(s);
        const hits = l.edges.filter(e => e.hitsObstacle).map(e => `${e.from}->${e.to}`);
        results.push({ key: `random_topo_${t}`, edges: l.edges.length, hits });
      }
      return results;
    }
  };
})();
// END OF netzplan_lab.js V5.0
