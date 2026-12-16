// Interactive Netzplan Workbench V4.7 — BBS GuT Trier (LF02) & IHK AP1
// Modes: 1) Blank (from scratch), 2) Partial (Lücken-Netzplan), 3) Buggy (Find & Fix errors), 4) Complete + Delay Analysis
// Includes 6 Real Curated Projects (Übung 1, Übung 2, Übung 3 Endboss, Stadtverwaltung Trier Rollout, Server Migration, WLAN Ausbau) + Unlimited DAG Generator!
(function () {
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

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

  function generateRandomProject() {
    const topoChoice = randInt(0, 2);
    if (topoChoice === 0) {
      return {
        key: "rand_" + Math.random().toString(36).slice(2,7),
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
        key: "rand_" + Math.random().toString(36).slice(2,7),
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
      key: "rand_" + Math.random().toString(36).slice(2,7),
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

  // ===================== PERSONALIZED PER-CELL MISTAKE EXPLAINER (BILINGUAL DE + .fa-hideable) =====================
  function explainWrongCell(node, field, userVal, solved) {
    const rightVal = node[field];
    const isEmpty = (userVal === "" || userVal === null || isNaN(userVal));
    const uDe = isEmpty ? "leer" : esc(userVal);
    const uFa = isEmpty ? "خالی" : esc(userVal);
    const wrap = (deHtml, faHtml) => `<div class="ltr" lang="de" style="font-size:0.86rem;font-weight:600;">🇩🇪 ${deHtml}</div><div class="fa-hideable rtl" lang="fa" style="margin-top:4px;font-size:0.86rem;color:var(--text-soft);">💬 ${faHtml}</div>`;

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

  // ===================== WORKBENCH STATE & RENDERER =====================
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
    revealed: false
  };

  function initProject(proj) {
    LAB.project = proj;
    LAB.presetKey = proj.key;
    LAB.solved = solveDAG(proj.nodes);
    LAB.partialGiven = buildPartialMask(LAB.solved);
    LAB.buggyData = buildBuggyValues(LAB.solved);
    LAB.delayScenarios = buildDelayScenarios(LAB.solved, proj.unitDe, proj.unitFa);
    LAB.delayAns = {};
    resetInputsForMode(LAB.mode);
  }

  function resetInputsForMode(mode) {
    LAB.mode = mode;
    LAB.checked = false;
    LAB.revealed = false;
    LAB.userInputs = {};
    LAB.userCrit = {};
    LAB.userTotal = "";
    LAB.delayAns = {};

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

  function renderDiagramHTML() {
    const s = LAB.solved;
    const NODE_W = 152, NODE_H = 112, COL_GAP = 56, ROW_GAP = 40, PAD_X = 24, PAD_Y = 20;
    const maxCol = Math.max(...s.nodes.map(n => n.col));
    const maxRow = Math.max(...s.nodes.map(n => n.row));
    const canvasW = PAD_X * 2 + (maxCol + 1) * NODE_W + maxCol * COL_GAP;
    const canvasH = PAD_Y * 2 + (maxRow + 1) * NODE_H + maxRow * ROW_GAP;

    const pos = {};
    s.nodes.forEach(n => {
      pos[n.id] = { x: PAD_X + n.col * (NODE_W + COL_GAP), y: PAD_Y + n.row * (NODE_H + ROW_GAP) };
    });

    const segHitsNode = (ax, ay, bx, by, n) => {
      const p = pos[n.id];
      const pad = 4;
      const minX = Math.min(ax, bx), maxX = Math.max(ax, bx);
      const minY = Math.min(ay, by), maxY = Math.max(ay, by);
      return !(maxX < p.x - pad || minX > p.x + NODE_W + pad || maxY < p.y - pad || minY > p.y + NODE_H + pad);
    };
    const pathHitsAny = (pts, interNodes) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
        if (interNodes.some(n => segHitsNode(ax, ay, bx, by, n))) return true;
      }
      return false;
    };

    const showCritHighlight = (LAB.mode === "delay" || LAB.revealed || LAB.checked);
    const midLaneY = PAD_Y + NODE_H + ROW_GAP / 2;
    const portOffset = (peerRows, selfRow, targetRow) => {
      if (peerRows.length <= 1) return 0;
      if (targetRow === selfRow) return 0;
      return targetRow < selfRow ? -11 : 11;
    };

    let svgEdges = "";
    s.nodes.forEach(u => {
      const succRows = u.succs.map(id => s.map[id].row);
      const uHasSameRowSucc = succRows.some(r => r === u.row);
      u.succs.forEach(vId => {
        const v = s.map[vId];
        const predRows = v.preds.map(id => s.map[id].row);
        const vHasSameRowPred = predRows.some(r => r === v.row);
        const x1 = pos[u.id].x + NODE_W;
        const y1 = pos[u.id].y + NODE_H / 2 + portOffset(succRows, u.row, v.row);
        const x2 = pos[v.id].x;
        const y2 = pos[v.id].y + NODE_H / 2 + portOffset(predRows, v.row, u.row);
        const isCritEdge = showCritHighlight && u.isCrit && v.isCrit && (u.FEZ === v.FAZ);
        let pts;
        if (v.col - u.col <= 1) {
          if (Math.abs(y1 - y2) < 1) {
            pts = [[x1, y1], [x2 - 3, y2]];
          } else {
            const frac = (u.row < v.row) ? 0.42 : 0.58;
            const midX = x1 + (x2 - x1) * frac;
            pts = [[x1, y1], [midX, y1], [midX, y2], [x2 - 3, y2]];
          }
        } else {
          const interNodes = s.nodes.filter(w => w.col > u.col && w.col < v.col);
          const gapAfterU = x1 + COL_GAP * 0.42;
          const gapBeforeV = x2 - COL_GAP * 0.42;
          const topLaneY = Math.max(8, PAD_Y * 0.5);
          const botLaneY = canvasH - Math.max(8, PAD_Y * 0.5);
          const directLine = [[x1, y1], [x2 - 3, y2]];
          const midRoute = [[x1, y1], [gapAfterU, y1], [gapAfterU, midLaneY], [gapBeforeV, midLaneY], [gapBeforeV, y2], [x2 - 3, y2]];
          const beforeVRoute = [[x1, y1], [gapBeforeV, y1], [gapBeforeV, y2], [x2 - 3, y2]];
          const afterURoute = [[x1, y1], [gapAfterU, y1], [gapAfterU, y2], [x2 - 3, y2]];
          const topRoute = [[x1, y1], [gapAfterU, y1], [gapAfterU, topLaneY], [gapBeforeV, topLaneY], [gapBeforeV, y2], [x2 - 3, y2]];
          const botRoute = [[x1, y1], [gapAfterU, y1], [gapAfterU, botLaneY], [gapBeforeV, botLaneY], [gapBeforeV, y2], [x2 - 3, y2]];
          let candidates;
          if (Math.abs(y1 - y2) < 1) {
            candidates = [directLine, midRoute, topRoute, botRoute];
          } else if (uHasSameRowSucc || vHasSameRowPred) {
            candidates = [midRoute, beforeVRoute, afterURoute, topRoute, botRoute];
          } else {
            candidates = [beforeVRoute, afterURoute, midRoute, topRoute, botRoute];
          }
          pts = candidates.find(c => !pathHitsAny(c, interNodes)) || midRoute;
        }
        const dStr = pts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt[0]} ${pt[1]}`).join(" ");
        svgEdges += `<path d="${dStr}" data-edge="${esc(u.id)}->${esc(v.id)}" fill="none" stroke="${isCritEdge ? '#ef4444' : '#64748b'}" stroke-width="${isCritEdge ? '3.2' : '2'}" marker-end="${isCritEdge ? 'url(#npArrowCrit)' : 'url(#npArrow)'}" />`;
      });
    });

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
        return `<input type="text" inputmode="numeric" class="np-inp ${colorCls} ${locked ? 'np-locked' : ''} ${stCls}" value="${esc(val)}" ${locked ? 'readonly tabindex="-1"' : ''} placeholder="${field}" oninput="window.NETZPLAN_LAB.onInput('${n.id}','${field}',this.value)" />`;
      };

      return `
        <div class="np-node-wrap" style="left:${p.x}px;top:${p.y}px;width:${NODE_W}px;height:${NODE_H}px;">
          <div class="np-ext-row">${cell("FAZ", "np-f")}${cell("FEZ", "np-f")}</div>
          <div class="np-box ${isCritBox ? 'np-crit-box' : ''}">
            <div class="np-box-top" title="${esc(n.nameDe)}">
              <span class="np-id">${esc(n.id)}</span>
              <span class="np-lbl">${esc(n.nameDe)}</span>
            </div>
            <div class="np-box-bot">
              <div class="np-d-cell" title="Dauer">${n.d}</div>
              <div class="np-buf-cell">${cell("GP", "np-gp")}</div>
              <div class="np-buf-cell">${cell("FP", "np-fp")}</div>
            </div>
          </div>
          <div class="np-ext-row">${cell("SAZ", "np-s")}${cell("SEZ", "np-s")}</div>
        </div>`;
    }).join("");

    return `
      <div class="np-canvas-scroll">
        <div class="np-canvas" style="width:${canvasW}px;height:${canvasH}px;">
          <svg class="np-svg" width="${canvasW}" height="${canvasH}">
            <defs>
              <marker id="npArrow" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="#64748b"/></marker>
              <marker id="npArrowCrit" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="#ef4444"/></marker>
            </defs>
            ${svgEdges}
          </svg>
          ${boxesHtml}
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
        <div class="table-wrap">
          <table class="cheat-table ltr">
            <tr><th style="text-align:left;">Vorgang</th><th style="text-align:left;">Bezeichnung</th><th style="text-align:center;">Dauer (${esc(LAB.project.unitDe)})</th><th style="text-align:left;">Vorgänger</th></tr>
            ${s.nodes.map(n => `
              <tr>
                <td style="text-align:left;font-weight:800;color:var(--primary);">${esc(n.id)}</td>
                <td style="text-align:left;">${esc(n.nameDe)} <span class="fa-hideable rtl" style="color:var(--muted);font-size:0.8rem;">(${esc(n.nameFa)})</span></td>
                <td style="text-align:center;font-weight:800;">${n.d}</td>
                <td style="text-align:left;font-weight:700;">${n.preds.length ? n.preds.join(", ") : "— (Start)"}</td>
              </tr>`).join("")}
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
          <div style="font-weight:800;margin-bottom:8px;">👁️ پاسخ کامل نمایش داده شد!</div>
          <div class="coach-step right">
            <strong>مسیر بحرانی (<span class="ltr">Kritischer Pfad</span>):</strong> <span class="chip">${esc(pathStr)}</span><br>
            <strong>مدت کل پروژه (<span class="ltr">Gesamtdauer</span>):</strong> <span class="chip">${s.projEnd} ${esc(LAB.project.unitDe)}</span>
          </div>
          ${LAB.mode === "buggy" ? `
            <div class="coach-step trap">
              <span class="coach-title">🕵️ ۲ باگی که توی این تمرین مخفی شده بود:</span>
              ${LAB.buggyData.bugs.map((b, i) => `<div style="margin-top:8px;padding:8px 10px;background:var(--bg-elev);border-radius:8px;"><strong>${i+1})</strong> <span class="ltr" style="font-weight:700;">${esc(b.deReason)}</span><div class="fa-hideable" style="margin-top:4px;">💬 ${b.faReason}</div></div>`).join("")}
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
            <span class="coach-title">${ok ? '✅ باگ #'+(idx+1)+' رو عالی پیدا و اصلاح کردی!' : '❌ باگ #'+(idx+1)+' هنوز درست نشده!'}</span>
            <div class="ltr" style="font-size:0.86rem;margin:5px 0;font-weight:700;padding:6px 9px;background:var(--bg-elev);border-radius:7px;">🇩🇪 ${esc(b.deReason)}</div>
            <div class="fa-hideable" style="margin-top:4px;">💬 ${b.faReason}</div>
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
          <div style="font-weight:800;font-size:1rem;margin-bottom:8px;">
            ${allGood ? "🎉 فوق‌العاده! هر ۲ باگ مخفی رو مثل یک مهندس Senior پیدا و اصلاح کردی!" : `🔎 نتیجه عیب‌یابی: ${fixedBugs} از ${LAB.buggyData.bugs.length} باگ اصلاح شد${brokenOthers ? ` (و ${brokenOthers} خانه درست قبلی تغییر اشتباه کرده!)` : ""}`}
          </div>
          ${bugReports.join("")}
          ${wrongExps.length ? `<div class="coach-step trap"><span class="coach-title"><span class="ltr" lang="de">⚠️ Unnötig veränderte Felder:</span> <span class="fa-hideable">خانه‌هایی که اشتباهی عوض کردی:</span></span><div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">${wrongExps.map(x=>`<div style="padding:9px 12px;background:var(--bg-elev);border-radius:8px;">${x}</div>`).join("")}</div></div>` : ""}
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
        <div style="font-weight:800;font-size:1.02rem;margin-bottom:8px;">
          ${allPerfect ? "🏆 نمره ۱ واقعی! کل Netzplan، مسیر بحرانی و مدت کل ۱۰۰٪ بی‌نقص بود!" : `📊 نتیجه تصحیح: ${rightCount} از ${totalChecked} خانه درست (${pct}٪)`}
        </div>
        <div class="coach-step ${totalOk ? 'right' : 'trap'}">
          <div class="ltr" lang="de"><strong>Gesamtdauer:</strong> ${totalOk ? `✅ Korrekt (${s.projEnd} ${esc(LAB.project.unitDe)})!` : `❌ Eingabe <code>${esc(LAB.userTotal || 'leer')}</code> — richtig ist der größte FEZ: <strong>${s.projEnd} ${esc(LAB.project.unitDe)}</strong>.`}</div>
          <div class="fa-hideable" style="margin-top:4px;"><strong>مدت کل پروژه:</strong> ${totalOk ? `✅ دقیقاً درست (${s.projEnd} ${esc(LAB.project.unitFa)})!` : `❌ تو نوشتی <code>${esc(LAB.userTotal || 'خالی')}</code>، ولی مدت کل برابر بزرگ‌ترین FEZ یعنی <strong>${s.projEnd}</strong> است.`}</div>
        </div>
        <div class="coach-step ${critOk ? 'right' : 'trap'}">
          <div class="ltr" lang="de"><strong>Kritischer Pfad:</strong> ${critOk ? `✅ Korrekt (${esc(s.critPaths.map(p => p.join(" → ")).join(" | "))})!` : `❌ Alle Vorgänge mit <strong>GP = 0</strong>: <span class="chip">${esc(expectedCritIds.join(", "))}</span> (${esc(s.critPaths.map(p => p.join(" → ")).join(" | "))}).`}</div>
          <div class="fa-hideable" style="margin-top:4px;"><strong>مسیر بحرانی:</strong> ${critOk ? `✅ دقیقاً درست!` : `❌ شامل تمام گره‌هایی است که <strong>GP = 0</strong> دارند: <span class="chip">${esc(expectedCritIds.join(", "))}</span>.`}</div>
        </div>
        ${wrongExps.length ? `
          <div class="coach-step trap">
            <span class="coach-title"><span class="ltr" lang="de">🧠 Fehler-Coach (Formeln &amp; Rechenweg):</span> <span class="fa-hideable">مربی هوشمند خطاها (دقیق ببین هر خانه چرا اشتباه شد)</span></span>
            <div style="margin-top:8px;display:flex;flex-direction:column;gap:8px;">
              ${wrongExps.slice(0, 14).map(x => `<div style="padding:9px 12px;background:var(--bg-elev);border-radius:8px;">${x}</div>`).join("")}
              ${wrongExps.length > 14 ? `<div style="font-size:0.83rem;color:var(--muted);"><span class="ltr">… +${wrongExps.length - 14} weitere Felder</span> <span class="fa-hideable">(با دکمه «نمایش حل کامل» همه را ببین!)</span></div>` : ""}
            </div>
          </div>` : ""}
      </div>`;
  }

  function renderDelayModeHTML() {
    const letters = ["A", "B", "C", "D"];
    return `
      <div class="block-box" style="margin-top:16px;">
        <h3 style="margin-bottom:6px;">⏳ سوالات تحلیل تأخیر روی همین Netzplan (سبک واقعی امتحان AP1 &amp; LF02)</h3>
        <p class="fa-hideable" style="font-size:0.85rem;color:var(--muted);margin-bottom:14px;">
          به نمودار کامل بالا نگاه کن (مسیر بحرانی با رنگ قرمز مشخصه!) و به هر ۳ سوال تأخیر جواب بده:
        </p>
        ${LAB.delayScenarios.map((sc, sIdx) => {
          const saved = LAB.delayAns[sc.id];
          const isOk = saved === sc.ans;
          return `
            <div class="card" style="margin-bottom:16px;background:var(--bg-elev);">
              <div style="margin-bottom:8px;"><span class="tag tag-t2">${esc(sc.badge)}</span></div>
              <div class="de-box ltr" lang="de">
                <span>${esc(sc.deQ)}</span>
                <button class="speak-btn" onclick="speakDE(window.NETZPLAN_LAB.getScenarioText(${sIdx}))">🔊</button>
              </div>
              <div class="fa-box rtl fa-hideable" lang="fa">🇮🇷 ${esc(sc.faQ)}</div>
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
                  <div style="font-weight:800;margin-bottom:8px;">${isOk ? "✅ دقیقاً درست! عالی تحلیل کردی!" : "❌ اشتباه شد — بیا دقیق بفهمیم چرا:"}</div>
                  ${!isOk ? `<div class="coach-step trap fa-hideable"><span class="coach-title">⚠️ چرا انتخاب تو اشتباه بود؟</span><div>${sc.trapNote}</div></div>` : ""}
                  <div class="coach-step right">
                    <span class="coach-title">✅ تحلیل درست و دقیق:</span>
                    <div class="ltr" style="font-size:0.86rem;margin:5px 0;padding:6px 9px;background:var(--bg-elev);border-left:3px solid var(--primary);border-radius:6px;">🇩🇪 ${esc(sc.deExp)}</div>
                    <div class="fa-hideable" style="margin-top:6px;">💬 ${sc.faExp}</div>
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
            <h2>🕸️ آزمایشگاه تعاملی و ۴-حالته Netzplan (دقیق مطابق امتحان LF02 &amp; AP1)</h2>
            <p class="fa-hideable" style="font-size:0.85rem;color:var(--muted);margin-top:4px;">همه قوانین رسم جزوه کلاست (اتصال فقط از طرفین، جای دقیق FAZ/FEZ/SAZ/SEZ و D|GP|FP) + مربی هوشمند تصحیح تک‌تک خانه‌ها!</p>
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
          ${PRESETS.map(p => `<button class="pill ${LAB.presetKey===p.key?'active':''}" onclick="window.NETZPLAN_LAB.selectPreset('${p.key}')">${esc(p.btnLabel || p.key)}</button>`).join("")}
        </div>

        <div class="de-box ltr" lang="de" style="font-size:0.9rem;"><span>🇩🇪 ${esc(modeDesc.de)}</span></div>
        <div class="fa-box rtl fa-hideable" lang="fa">🇮🇷 ${modeDesc.fa}</div>

        ${renderVorgangslisteHTML()}

        <div class="ltr" lang="de" style="display:flex;flex-wrap:wrap;gap:10px;font-size:0.78rem;color:var(--muted);margin-bottom:8px;justify-content:center;">
          <span><strong style="color:#60a5fa;">Oben:</strong> FAZ | FEZ <span class="fa-hideable">(بالا چپ/راست)</span></span>
          <span>•</span>
          <span><strong style="color:var(--text);">Innen:</strong> D | <strong style="color:#fbbf24;">GP</strong> | <strong style="color:#34d399;">FP</strong></span>
          <span>•</span>
          <span><strong style="color:#f87171;">Unten:</strong> SAZ | SEZ <span class="fa-hideable">(پایین چپ/راست)</span></span>
        </div>

        ${renderDiagramHTML()}

        ${LAB.mode !== "delay" ? `
          ${LAB.mode !== "buggy" ? `
            <div class="block-box" style="margin-top:14px;">
              <h4 style="margin-bottom:8px;">🎯 تعیین مسیر بحرانی (Kritischer Pfad) و مدت کل پروژه (Gesamtdauer)</h4>
              <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">
                <div>
                  <div class="fa-hideable" style="font-size:0.82rem;color:var(--muted);margin-bottom:5px;">روی همه گره‌هایی که <strong>GP = 0</strong> دارند کلیک کن:</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;direction:ltr;">
                    ${LAB.solved.nodes.map(n => `<button class="pill ${LAB.userCrit[n.id]?'active':''}" onclick="window.NETZPLAN_LAB.toggleCrit('${n.id}')">${esc(n.id)}</button>`).join("")}
                  </div>
                </div>
                <div>
                  <div style="font-size:0.82rem;color:var(--muted);margin-bottom:5px;">مدت کل پروژه (<span class="ltr">Gesamtdauer</span>):</div>
                  <input type="text" inputmode="numeric" class="text-input" style="max-width:140px;padding:7px 10px;" value="${esc(LAB.userTotal)}" placeholder="مثلاً 18" oninput="window.NETZPLAN_LAB.onTotal(this.value)" />
                </div>
              </div>
            </div>` : ""}

          <div style="display:flex;flex-wrap:wrap;gap:9px;margin-top:14px;">
            <button class="btn btn-ok" onclick="window.NETZPLAN_LAB.check()">✔️ بررسی و تصحیح هوشمند</button>
            ${LAB.mode !== "buggy" ? `<button class="btn btn-warn" onclick="window.NETZPLAN_LAB.hintOne()">💡 راهنمایی ۱ خانه</button>` : ""}
            <button class="btn btn-outline" onclick="window.NETZPLAN_LAB.revealAll()">👁️ نمایش حل کامل</button>
            <button class="btn btn-outline" onclick="window.NETZPLAN_LAB.resetCurrent()">🔄 شروع مجدد همین تمرین</button>
          </div>
          ${renderFeedbackHTML()}
        ` : renderDelayModeHTML()}
      </div>`;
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
    toggleCrit(nodeId) { LAB.userCrit[nodeId] = !LAB.userCrit[nodeId]; render(); },
    onTotal(val) { LAB.userTotal = val; },
    check() { LAB.checked = true; render(); },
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
      LAB.revealed = true; LAB.checked = false;
      LAB.solved.nodes.forEach(n => {
        ["FAZ","FEZ","SAZ","SEZ","GP","FP"].forEach(f => { LAB.userInputs[n.id][f] = String(n[f]); });
        LAB.userCrit[n.id] = n.isCrit;
      });
      LAB.userTotal = String(LAB.solved.projEnd);
      render();
    },
    resetCurrent() { resetInputsForMode(LAB.mode); render(); },
    pickDelay(scId, optIdx) { LAB.delayAns[scId] = optIdx; render(); },
    getScenarioText(idx) { return LAB.delayScenarios[idx]?.deQ || ""; }
  };
})();
// END OF netzplan_lab.js