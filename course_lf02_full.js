// Course: LF02 Comprehensive V3 Pro (KMK Rahmenlehrplan 1. Ausbildungsjahr / IHK AP1 — Stand 2026)
// 100% Backward Compatible (id: "lf02_full", lf2_1..lf2_18, lf2cl1..lf2cl12, lf2op1..lf2op6 preserved)
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "lf02_full",
  shortTitle: "💻 LF02 جامع (PM + خرید + ارگونومی + AP1)",
  title: "💻 بسته جامع LF02 (۵–۶ ماه اول): مدیریت پروژه، Lasten-/Pflichtenheft، خرید و NWA، ارگونومی و Green IT",
  icon: "🛠️",
  badge: "🟡 پوشش کامل سرفصل LF02 & IHK AP1 (به‌روز ۲۰۲۶)",
  isPriority: false,
  desc: "تمام مباحث LF02 علاوه بر Netzplan (مطابق KMK و IHK AP1 ۲۰۲۶): ویژگی‌های پروژه و مثلث جادویی، SMART، PSP و Gantt، Lastenheft در برابر Pflichtenheft، محاسبه Bezugspreis و Nutzwertanalyse (NWA)، ارگونومی میز کار (ArbStättV / ASR A3.4 با ۵۰۰ لوکس)، Green IT (مقیاس A–G در EU-Energielabel) و تفکیک لایسنس‌های OEM/Retail/Volumen/SaaS.",

  CHEAT_SHEET_HTML: `
    <h2>📋 خلاصه تک‌صفحه‌ای LF02 جامع (KMK &amp; IHK AP1 — ۲۰۲۶)</h2>
    <div class="table-wrap">
      <table class="cheat-table">
        <tr><th style="width:24%;">مبحث</th><th>فرمول‌ها و نکات قطعی سر جلسه امتحان</th></tr>
        <tr>
          <td><strong>مدیریت پروژه (DIN 69901)</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>ویژگی پروژه:</strong> یکتا (<em>Einmaligkeit</em>)، هدف مشخص، محدودیت زمان/بودجه/نیرو، پیچیده (کار روتین روزمره مثل ریست پسورد پروژه نیست).</li>
              <li><strong>Magisches Dreieck (مثلث جادویی):</strong> <strong>Zeit (زمان)</strong> • <strong>Kosten (هزینه)</strong> • <strong>Qualität/Leistung (کیفیت)</strong> — تغییر یک رأس، بقیه را تحت تاثیر می‌گذارد.</li>
              <li><strong>SMART:</strong> <strong>S</strong>pezifisch, <strong>M</strong>essbar, <strong>A</strong>ttraktiv/Akzeptiert, <strong>R</strong>ealistisch, <strong>T</strong>erminiert.</li>
              <li><strong>۴ فاز پروژه:</strong> ۱) Initialisierung/Definition ۲) Planung ۳) Durchführung/Steuerung ۴) Abschluss.</li>
              <li><strong>PSP:</strong> شکستن پروژه به <em>Arbeitspakete</em> | <strong>Meilenstein:</strong> نقطه کنترل با <strong>مدت = 0</strong>.</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>اسناد پروژه</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>Lastenheft</strong> (تهیه توسط <strong>مشتری / Auftraggeber</strong>): <em>WAS &amp; WOFÜR?</em> (چی می‌خواهیم و برای چی؟)</li>
              <li><strong>Pflichtenheft</strong> (تهیه توسط <strong>مجری IT / Auftragnehmer</strong>): <em>WIE &amp; WOMIT?</em> (چطور و با چه تکنولوژی پیاده می‌کنیم؟)</li>
              <li><strong>ترتیب استاندارد:</strong> <strong>Ist-Analyse</strong> ➔ <strong>Lastenheft</strong> ➔ <strong>Pflichtenheft / Soll-Konzept</strong> ➔ اجرا/تست ➔ <strong>Übergabeprotokoll</strong>.</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>مقایسه قیمت و NWA</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>محاسبه Bezugspreis (قطعی AP1):</strong> <code>Listenpreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis</code> (درصد Rabatt و Skonto را هرگز جمع نزن!).</li>
              <li><strong>Nutzwertanalyse (NWA):</strong> ترکیب معیارهای کیفی و کمی ➔ <code>Gewichtung × Punkte = gewichtete Punkte</code> (مجموع وزن‌ها = ۱۰۰٪؛ بالاترین جمع کل برنده).</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>ارگونومی و Green IT (۲۰۲۶)</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>مانیتور (ArbStättV / ASR A3.4):</strong> فاصله <strong>50–80 cm</strong>، بالاترین خط متن کمی پایین‌تر از خط چشم، نور پنجره از <strong>پهلو (seitlich)</strong>، زاویه آرنج و زانو <strong>90°</strong>، روشنایی میز کار اداری حداقل <strong>500 Lux (طبق ASR A3.4)</strong>.</li>
              <li><strong>Green IT:</strong> نشان‌های <strong>Blauer Engel</strong>، <strong>TCO Certified</strong>، و <strong>EU-Energielabel با مقیاس جدید A تا G</strong> (مقیاس قدیمی A+++ حذف شده است)؛ بازیافت تخصصی طبق <strong>ElektroG / WEEE</strong>.</li>
              <li><strong>محاسبه برق (AP1):</strong> <code>kWh = (Watt ÷ 1000) × Stunden</code> ➔ <code>Kosten = kWh × €/kWh</code>.</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>مدل‌های لایسنس نرم‌افزار</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>OEM:</strong> همراه سخت‌افزار جدید، ارزان‌تر، بدون پشتیبانی مستقیم تولیدکننده و بدون حق Re-Imaging سازمانی.</li>
              <li><strong>Retail (FPP):</strong> خرید تکی آزاد، قابل انتقال به سیستم دیگر، ولی برای تعداد زیاد گران و وقت‌گیر.</li>
              <li><strong>Volumenlizenz:</strong> خرید تعداد بالا با تخفیف، فعال‌سازی متمرکز (KMS/MAK) و حق Re-Imaging — بهترین گزینه برای سازمان‌ها و ادارات.</li>
              <li><strong>SaaS / Subskription:</strong> اشتراک دوره‌ای ابری (مثل Microsoft 365)، همیشه به‌روز ولی با هزینه مستمر (OpEx).</li>
            </ul>
          </td>
        </tr>
      </table>
    </div>
  `,

  LEARN_MODULES: [
    {
      id: "lf2_l1",
      title: "۱. مبانی مدیریت پروژه: تعریف Projekt، مثلث جادویی و SMART 🔴",
      blocks: [
        { h: "چه کاری «پروژه» هست و چه کاری نیست؟", p: "طبق <span class='chip'>DIN 69901</span> یک پروژه حتماً باید یکتا (<span class='chip'>einmalig</span>)، هدفمند، دارای محدودیت زمانی و مالی و نسبتاً پیچیده باشد (مثلاً مهاجرت ۱۰۰ سیستم شهرداری تریر به سیستم‌عامل جدید = پروژه ✅؛ ولی پاسخ روزانه به تلفن هلپ‌دسک = کار روتین روزمره / <em>Tagesgeschäft</em> ❌).<ul class='clean-list'><li><strong><span class='chip'>Magisches Dreieck</span>:</strong> سه رأس <strong>زمان (Zeit)</strong>، <strong>هزینه (Kosten)</strong> و <strong>کیفیت/محدوده (Qualität/Leistung)</strong>. اگر زمان را نصف کنی، یا هزینه بالا می‌رود (نیروی بیشتر) یا کیفیت پایین می‌آید.</li><li><strong><span class='chip'>SMART-Regel</span>:</strong> اهداف باید <strong>S</strong>pezifisch (دقیق)، <strong>M</strong>essbar (قابل اندازه‌گیری)، <strong>A</strong>ttraktiv/Akzeptiert (پذیرفته‌شده)، <strong>R</strong>ealistisch (واقع‌بینانه) و <strong>T</strong>erminiert (دارای ددلاین مشخص) باشند.</li></ul>" }
      ],
      simpleAlt: "اگر مدیر بگوید «سایت را بهتر کن» این هدف SMART نیست (نه دقیق هست، نه قابل اندازه‌گیری و نه تاریخ دارد). ولی اگر بگوید «تا ۱۵ مارس سرعت لود صفحه اصلی شهرداری را از ۴ ثانیه به زیر ۱.۵ ثانیه برسان» این ۱۰۰٪ SMART است!",
      storyAlt: "تله IHK: در <strong>PSP (Projektstrukturplan)</strong> اول پروژه را به بسته‌های کاری (Arbeitspakete) می‌شکنیم؛ بعدش با همان بسته‌ها <strong>Netzplan</strong> و <strong>Gantt</strong> می‌کشیم. و یادت باشد یک <strong>Meilenstein</strong> همیشه <strong>مدت صفر (Dauer = 0)</strong> دارد."
    },
    {
      id: "lf2_l2",
      title: "۲. فرق طلایی Lastenheft و Pflichtenheft + Ist/Soll 🔴",
      blocks: [
        { h: "کی می‌نویسه و چی توش می‌نویسه؟ (۱۰۰٪ سوال AP1)", p: "<ul class='clean-list'><li><strong><span class='chip'>Ist-Analyse</span>:</strong> بررسی دقیق وضعیت فعلی (سخت‌افزار، شبکه، مشکلات موجود).</li><li><strong><span class='chip'>Lastenheft</span>:</strong> توسط <strong>کارفرما / مشتری (Auftraggeber)</strong> نوشته می‌شود ➔ جواب می‌دهد به <strong>WAS &amp; WOFÜR?</strong> (چه نیازهایی داریم و برای چه هدفی؟).</li><li><strong><span class='chip'>Pflichtenheft</span>:</strong> توسط <strong>مجری / تیم IT (Auftragnehmer)</strong> نوشته می‌شود ➔ جواب می‌دهد به <strong>WIE &amp; WOMIT?</strong> (با چه سخت‌افزار، نرم‌افزار و معماری فنی اجرا می‌کنیم؟). پس از تأیید مشتری، سند الزام‌آور قرارداد می‌شود.</li><li><strong><span class='chip'>Übergabeprotokoll</span>:</strong> صورت‌جلسه رسمی تحویل و تست عملکرد در پایان پروژه + آموزش کاربران (<span class='chip'>Einweisung</span>).</li></ul>" }
      ],
      simpleAlt: "رمز حفظ کردنش: <strong>Lastenheft</strong> یعنی «باری (Last) که مشتری می‌گذارد روی دوش ما» (چی می‌خواهم؟). <strong>Pflichtenheft</strong> یعنی «تعهدی (Pflicht) که ما به عنوان مهندس IT قبول می‌کنیم چطور اجرا کنیم» (چطوری می‌سازم؟).",
      storyAlt: "اگر در بخش IT شهرداری تریر یک اداره بگوید «ما ۲۰ لپ‌تاپ می‌خواهیم که در جلسات بی‌سیم وصل شود و ۶ ساعت باتری بدهد» این می‌شود <strong>Lastenheft</strong>. وقتی تیم FiSi دقیق مدل، رم، داک USB-C و ایمیج سازمانی را مشخص می‌کند می‌شود <strong>Pflichtenheft</strong>."
    },
    {
      id: "lf2_l3",
      title: "۳. مقایسه پیشنهادها (Angebotsvergleich) و Nutzwertanalyse (NWA) 🔴",
      blocks: [
        { h: "دو روش محاسباتی فوق‌العاده پرتکرار در LF02 و AP1", p: "<ul class='clean-list'><li><strong>محاسبه قیمت واقعی خرید (<span class='chip'>Bezugspreis</span>):</strong> <code>Listenpreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten (Versand/Fracht) = Bezugspreis</code>. <em>تله بزرگ:</em> هیچ‌وقت درصد Rabatt و Skonto را با هم جمع نزن! Skonto همیشه روی <strong>Zieleinkaufspreis</strong> حساب می‌شود.</li><li><strong><span class='chip'>Nutzwertanalyse (NWA)</span>:</strong> وقتی فقط ارزان‌ترین قیمت کافی نیست و گارانتی، کیفیت و زمان تحویل هم مهم است، به هر معیار وزن (Gewichtung، جمع کل ۱۰۰٪) می‌دهیم ➔ <code>وزن × امتیاز</code> را جمع می‌زنیم و بالاترین عدد برنده می‌شود.</li></ul>" }
      ],
      simpleAlt: "چرا نباید Rabatt ۱۰٪ و Skonto ۲٪ را با هم ۱۲٪ حساب کنی؟ چون اول فروشنده ۱۰٪ تخفیف می‌دهد (۱.۰۰۰ € می‌شود ۹۰۰ €)، بعد اگر زود نقدی پرداخت کنی ۲٪ تخفیف Skonto روی <strong>همان ۹۰۰ €</strong> می‌خورد (۱۸ € می‌شود ۸۸۲ €، نه ۸۸۰ €)!",
      storyAlt: "تله دوم Bezugspreis: هزینه حمل و نقل (<strong>Versand-/Bezugskosten</strong>) آخر کار به Bareinkaufspreis اضافه می‌شود و شامل Skonto نمی‌شود (مگر صریحاً خلافش گفته شود)."
    },
    {
      id: "lf2_l4",
      title: "۴. ارگونومی میز کار IT (ArbStättV & ASR A3.4) و Green IT (به‌روز ۲۰۲۶) 🔴",
      blocks: [
        { h: "استانداردهای ارگونومی، روشنایی ۵۰۰ لوکس و مقیاس A–G", p: "<ul class='clean-list'><li><strong>ارگونومی (<span class='chip'>ArbStättV</span> &amp; <span class='chip'>ASR A3.4</span>):</strong> فاصله چشم تا مانیتور <strong>50 تا 80 سانتی‌متر</strong>؛ بالاترین خط متن کمی پایین‌تر از سطح چشم؛ نور پنجره از <strong>پهلو (seitlich / parallel zur Fensterfront)</strong>؛ زاویه آرنج و زانو حدود <strong>90 درجه</strong>؛ صفحه نمایش ضدبازتاب (entspiegelt) و حداقل روشنایی محیط کار اداری <strong>500 Lux</strong> طبق استاندارد <strong>ASR A3.4</strong>.</li><li><strong>Green IT (۲۰۲۶):</strong> نشان‌های معتبر <strong>Blauer Engel</strong>، <strong>TCO Certified</strong> و <strong>EU-Energielabel با مقیاس یکپارچه A تا G</strong> (کلاس‌های قدیمی A+ تا A+++ دیگر حذف شده‌اند)؛ بازیافت تخصصی تجهیزات خراب طبق <strong>ElektroG / WEEE</strong>.</li><li><strong>فرمول طلایی برق (AP1):</strong> <code>Energie (kWh) = (Watt ÷ 1000) × Stunden</code> ➔ <code>Kosten = kWh × €/kWh</code>.</li></ul>" }
      ],
      simpleAlt: "یک کامپیوتر ۱۰۰ واتی را اگر ۱۰ ساعت روشن بگذاری می‌شود دقیقاً <code>(100 ÷ 1000) × 10 = 1 kWh</code>. با برق ۰.۳۵ یورو، می‌شود ۳۵ سنت. اگر برای ۲۰۰ تا PC در شهرداری تریر فقط ۲۰ وات در هر PC صرفه‌جویی کنی، سالانه هزاران یورو صرفه‌جویی می‌شود!",
      storyAlt: "تله ارگونومی و روشنایی AP1: مانیتور را هرگز روبه‌روی پنجره (خیرگی) یا پشت به پنجره (بازتاب) نگذار — همیشه <strong>نور از پهلو</strong> و روشنایی دفتر حداقل <strong>500 Lux (ASR A3.4)</strong>!"
    },
    {
      id: "lf2_l5",
      title: "۵. سخت‌افزار کلاینت و تفکیک لایسنس‌های OEM / Retail / Volumen / SaaS 🟡",
      blocks: [
        { h: "انتخاب درست قطعات و مدل لایسنس (LF02 & AP1)", p: "<ul class='clean-list'><li><strong>حافظه:</strong> <strong>NVMe/M.2 SSD</strong> بسیار سریع‌تر، بی‌صداتر و کم‌مصرف‌تر از HDD مکانیکی (بهترین گزینه برای سیستم‌عامل و برنامه‌ها).</li><li><strong>RAM و پورت‌ها:</strong> کار اداری ۸ تا ۱۶ گیگابایت؛ CAD/مجازی‌سازی ۳۲ گیگابایت به بالا | <strong>USB-C (Power Delivery + DisplayPort Alt Mode)</strong> برای اتصال تک‌کابل به داک و مانیتور.</li><li><strong>تفکیک ۴ مدل لایسنس تجاری (بسیار مهم در AP1):</strong> <strong>OEM</strong> (همراه سخت‌افزار جدید، ارزان‌تر، بدون پشتیبانی مستقیم تولیدکننده و محدودیت Re-Imaging)، <strong>Retail / FPP</strong> (خرید تکی آزاد و قابل انتقال، گران برای سازمان)، <strong>Volumenlizenz</strong> (خرید حجمی با تخفیف، فعال‌سازی متمرکز KMS/MAK و Re-Imaging برای ادارات/شرکت‌ها) و <strong>SaaS / Subskription</strong> (اشتراک ابری مستمر مثل Microsoft 365 با آپدیت دائمی).</li><li><strong>Open Source:</strong> کد منبع باز (مثل Linux / LibreOffice تحت GPL/MIT) — دارای لایسنس رسمی است و پشتیبانی سازمانی پولی نیز می‌تواند داشته باشد.</li></ul>" }
      ],
      simpleAlt: "اگر مشتری یک کارمند اداری ساده است که فقط Office و ایمیل کار می‌کند، کارت گرافیک ۲.۰۰۰ یورویی نبند (نقض اصل صرفه‌جویی / Minimalprinzip). ولی برای تیم CAD شهرداری، رم ۳۲ گیگ، CPU قوی و گرافیک تخصصی لازم است.",
      storyAlt: "تله لایسنس: در بخش دولتی مثل <strong>Stadtverwaltung Trier</strong> برای ۵۰۰ میز کار هرگز ۵۰۰ جعبه Retail یا OEM پراکنده نمی‌خرند؛ از <strong>Volumenlizenz</strong> (یا قراردادهای فریم‌ورک سازمانی / SaaS) برای فعال‌سازی یکپارچه و رعایت دقیق حقوق لایسنس استفاده می‌کنند."
    }
  ],

  MC_QUESTIONS: [
    // Projektmanagement (lf2_1..lf2_6)
    { id:"lf2_1", tier:1, topic:"Projektmanagement (DIN 69901)",
      deQ:"Welches Vorhaben in der IT-Abteilung der Stadtverwaltung Trier erfüllt alle Kriterien eines „Projekts“ nach DIN 69901?",
      faQ:"کدام کار در بخش IT شهرداری تریر تمام ویژگی‌های یک «پروژه» طبق استاندارد DIN 69901 رو داره؟",
      options:[
        {de:"Die einmalige, zeitlich und finanziell begrenzte Migration von 400 Verwaltungs-PCs auf ein neues Betriebssystem inklusive neuem Rollout-Konzept.", fa:"مهاجرت یک‌باره و دارای زمان و بودجه مشخصِ ۴۰۰ کامپیوتر شهرداری به سیستم‌عامل جدید با طرح اجرایی جدید."},
        {de:"Das tägliche Beantworten von Passwort-Reset-Anfragen und Druckerstörungen im regulären First-Level-Helpdesk.", fa:"پاسخ روزانه به درخواست‌های ریست پسورد و خطای پرینتر در هلپ‌دسک."},
        {de:"Das wöchentliche Kontrollieren der automatischen Backup-Protokolle nach einem fest etablierten Standard-Ablauf.", fa:"چک کردن روتین هفتگی لاگ‌های بکاپ طبق دستورالعمل تکراری."},
        {de:"Die regelmäßige monatliche Erstellung der Gehaltsabrechnungen im Personal-ERP-System nach unverändertem Schema.", fa:"صدور روتین و تکراری فیش حقوقی هر ماه در سیستم ERP."}
      ], ans:0,
      deExp:"DIN 69901: Projekt = Einmaligkeit, klare Zielvorgabe, zeitliche/finanzielle/personelle Begrenzung, Komplexität. Wiederkehrende Routine = Tagesgeschäft (Linienaufgabe)!",
      faExp:"کارهای تکراری و روتین روزمره (مثل ریست پسورد و چک هفتگی بکاپ) میشن <strong>Tagesgeschäft</strong>، نه پروژه! پروژه باید یکتا (einmalig) و با شروع و پایان مشخص باشه.",
      trapNote:"هر کار IT لزوماً پروژه نیست — کلیدواژه اصلی «Einmaligkeit» (یکتا بودن) هست!",
      hook:"پروژه (DIN 69901) = یکتا + هدف مشخص + محدودیت زمان/بودجه + پیچیده!" },

    { id:"lf2_2", tier:1, topic:"Projektmanagement (DIN 69901)",
      deQ:"Welche drei wechselseitig voneinander abhängigen Zielgrößen bilden das „Magische Dreieck“ des Projektmanagements?",
      faQ:"سه رأس به هم وابسته در «مثلث جادویی» (Magisches Dreieck) مدیریت پروژه کدامند؟",
      options:[
        {de:"Zeit (Termine), Kosten (Budget) und Leistung / Qualität (Projektumfang).", fa:"زمان (زمان‌بندی)، هزینه (بودجه) و عملکرد/کیفیت (محدوده پروژه)."},
        {de:"Hardware-Dimensionierung, Software-Lizenzen und Netzwerk-Anbindung.", fa:"سخت‌افزار، لایسنس نرم‌افزار و اتصال شبکه."},
        {de:"Planungsphase, Durchführungsphase und Abschlussphase.", fa:"فاز برنامه‌ریزی، اجرا و پایان پروژه."},
        {de:"Lastenheft, Pflichtenheft und offizielles Übergabeprotokoll.", fa:"اسناد اصلی پروژه (Lastenheft، Pflichtenheft و صورت‌جلسه تحویل)."}
      ], ans:0,
      deExp:"Magisches Dreieck = Zeit, Kosten, Qualität/Leistung. Wer eine Ecke verändert (z. B. Termin halbieren), beeinflusst zwingend die anderen Ecken!",
      faExp:"چرا بهش میگن «جادویی»؟ چون هر سه رأس به هم قفل شدن: نمی‌تونی همزمان بگی «نصف وقت، نصف قیمت، دو برابر کیفیت»!",
      trapNote:"زمان + هزینه + کیفیت/محدوده = همیشه سه رأس مثلث جادویی!",
      hook:"Magisches Dreieck = Zeit + Kosten + Qualität (Leistung)!" },

    { id:"lf2_3", tier:1, topic:"Projektmanagement (DIN 69901)",
      deQ:"Welches IT-Projektziel ist vollständig nach allen fünf Kriterien der SMART-Regel formuliert?",
      faQ:"کدام هدف پروژه IT کاملاً طبق هر ۵ شرط قانون SMART نوشته شده؟",
      options:[
        {de:"Bis zum 30.06. werden 30 neue ergonomische Büro-PCs im Amt für Soziales innerhalb des Budgets von 36.000 € eingerichtet und per Übergabeprotokoll abgenommen.", fa:"تا ۳۰ ژوئن، ۳۰ سیستم اداری ارگونومیک جدید در اداره رفاه با بودجه ۳۶.۰۰۰ € نصب و با صورت‌جلسه تحویل داده می‌شوند."},
        {de:"Die älteren Arbeitsplatzrechner in der Verwaltung sollen im laufenden Jahr deutlich schneller, energiesparender und moderner ausgestattet werden.", fa:"سیستم‌های قدیمی اداره در سال جاری باید به شکل محسوسی سریع‌تر، کم‌مصرف‌تر و مدرن‌تر شوند."},
        {de:"Bis zum 30.06. soll ein einzelner Auszubildender neben dem regulären Helpdesk-Betrieb an zwei Arbeitstagen 30 Arbeitsplätze ausschreiben, beschaffen, einrichten und schulen.", fa:"تا ۳۰ ژوئن یک کارآموز به تنهایی در کنار کار روزانه هلپ‌دسک ظرف ۲ روز کاری ۳۰ سیستم را مناقصه، خریداری، نصب و آموزش دهد."},
        {de:"Im Amt für Soziales werden 30 neue Büro-PCs mit 16 GB RAM und NVMe-SSD innerhalb des Budgets von 36.000 € beschafft und vollständig installiert.", fa:"در اداره رفاه ۳۰ کامپیوتر با ۱۶ گیگ رم و NVMe-SSD در چارچوب بودجه ۳۶.۰۰۰ € خریداری و به طور کامل نصب می‌شوند."}
      ], ans:0,
      deExp:"SMART = Spezifisch (30 PCs im Amt), Messbar (30 Stück / 36.000 € / Protokoll), Attraktiv/Akzeptiert, Realistisch, Terminiert (bis 30.06.)!",
      faExp:"هر گزینه غلط یکی از حروف SMART را نقض کرده است: گزینه ۲ معیار عددی و تاریخ دقیق ندارد (نقض S/M/T)، گزینه ۳ از نظر ظرفیت نیرو و زمان کاملاً غیرواقع‌بینانه است (نقض R)، و گزینه ۴ با وجود عدد دقیق، هیچ تاریخ پایانی ندارد (نقض T)!",
      trapNote:"حواست به گزینه ۴ باشه: خیلی علمی به نظر میاد ولی چون تاریخ پایان (Terminiert) نداره SMART نیست!",
      hook:"SMART = Spezifisch + Messbar + Attraktiv + Realistisch + Terminiert!" },

    { id:"lf2_4", tier:1, topic:"Projektmanagement (DIN 69901)",
      deQ:"Was versteht man im Projektmanagement unter einem „Projektstrukturplan (PSP)“ und was ist ein „Meilenstein“?",
      faQ:"منظور از «PSP» و «Meilenstein» در مدیریت پروژه چیه؟",
      options:[
        {de:"PSP = hierarchische Zerlegung des Projekts in Teilprojekte und Arbeitspakete | Meilenstein = wichtiges Kontrollereignis mit der Zeitdauer 0.", fa:"PSP = شکستن سلسله‌مراتبی پروژه به زیرپروژه‌ها و بسته‌های کاری | Meilenstein = نقطه کنترل مهم میانی با مدت زمان ۰."},
        {de:"PSP = grafische Berechnung von GP und FP | Meilenstein = der längste kritische Vorgang mit der größten Gesamtdauer D.", fa:"PSP محاسبه GP/FP است و Meilenstein طولانی‌ترین کار بحرانی پروژه."},
        {de:"PSP = kalendarisches Balkendiagramm (Gantt) | Meilenstein = ein nicht-kritischer Vorgang mit mindestens 5 Tagen Gesamtpuffer.", fa:"PSP نمودار میله‌ای تقویمی است و Meilenstein یک کار غیربحرانی با پوفر بالا."},
        {de:"PSP = vertragliche Kostenaufstellung im Lastenheft | Meilenstein = das verbindliche Enddatum nach Ablauf der Gewährleistungsfrist.", fa:"PSP جدول هزینه‌های Lastenheft است و Meilenstein پایان دوره گارانتی."}
      ], ans:0,
      deExp:"PSP = „Plan der Pläne“ (zerlegt Projekt in Arbeitspakete → Grundlage für Netzplan & Gantt!). Meilenstein = Kontrollpunkt/Zwischenziel mit Dauer = 0 (im Gantt oft als Raute ◆ dargestellt).",
      faExp:"تله معروف IHK روی Meilenstein: مایل‌استون یک <strong>نقطه زمانی (Ereignis)</strong> هست نه یک کار طولانی، بنابراین مدتش همیشه <strong>0</strong> هست (مثل «تأیید Pflichtenheft» یا «پایان تست»)! ",
      trapNote:"مدت زمان Meilenstein همیشه صفر (0) هست؛ نه طولانی‌ترین کار (گزینه ۲)!",
      hook:"PSP = شکستن به Arbeitspakete | Meilenstein = نقطه کنترل با Dauer = 0!" },

    { id:"lf2_5", tier:1, topic:"Lastenheft & Pflichtenheft",
      deQ:"[IHK AP1 Klassiker!] Worin besteht der genaue Unterschied zwischen Lastenheft und Pflichtenheft?",
      faQ:"[سوال قطعی IHK AP1!] تفاوت دقیق Lastenheft و Pflichtenheft چیه؟",
      options:[
        {de:"Lastenheft: erstellt vom Auftraggeber (Kunden) → beschreibt WAS und WOFÜR benötigt wird | Pflichtenheft: erstellt vom Auftragnehmer (IT) → beschreibt WIE und WOMIT umgesetzt wird.", fa:"Lastenheft: تهیه توسط کارفرما/مشتری (چی و برای چی؟) | Pflichtenheft: تهیه توسط مجری/تیم IT (چطور و با چه ابزاری پیاده می‌شود؟)."},
        {de:"Pflichtenheft: erstellt vom Auftraggeber (Kunden) → beschreibt WAS und WOFÜR benötigt wird | Lastenheft: erstellt vom Auftragnehmer (IT) → beschreibt WIE und WOMIT umgesetzt wird.", fa:"جابه‌جا کردن کامل تعریف و نویسنده Lastenheft و Pflichtenheft."},
        {de:"Lastenheft enthält ausschließlich die interne Ist-Analyse der alten Hardware | Pflichtenheft ersetzt das Übergabeprotokoll nach Projektabschluss.", fa:"Lastenheft فقط وضعیت فعلی سخت‌افزار قدیمی است و Pflichtenheft صورت‌جلسه تحویل است."},
        {de:"Beide Dokumente werden gemeinsam erst nach vollständiger Installation erstellt, um die Rechnung an den Kunden zu begründen.", fa:"هر دو سند فقط پس از پایان کامل نصب تهیه می‌شوند."}
      ], ans:0,
      deExp:"Lastenheft = Auftraggeber (Kunde) → WAS & WOFÜR? | Pflichtenheft = Auftragnehmer (IT) → WIE & WOMIT?",
      faExp:"از پربسامدترین سوالات کل تاریخ امتحانات FiSi! مشتری می‌گه <strong>WAS &amp; WOFÜR</strong> (Lastenheft)، تو به عنوان FiSi جواب فنی می‌دی <strong>WIE &amp; WOMIT</strong> (Pflichtenheft)!",
      trapNote:"گزینه ۲ دقیقاً جای این دو تا رو برعکس کرده — خیلی مراقب باش!",
      hook:"Lastenheft = مشتری (WAS/WOFÜR) | Pflichtenheft = مجری IT (WIE/WOMIT)!" },

    { id:"lf2_6", tier:2, topic:"Lastenheft & Pflichtenheft",
      deQ:"In welcher fachlich sinnvollen Reihenfolge entstehen die typischen Projektdokumente bei der Ausstattung neuer Kundenarbeitsplätze?",
      faQ:"ترتیب منطقی تولید اسناد در یک پروژه تجهیز سیستم‌های مشتری چیه؟",
      options:[
        {de:"1. Ist-Analyse → 2. Lastenheft (Kunde) → 3. Pflichtenheft / Soll-Konzept (IT) → 4. Umsetzung & Test → 5. Übergabeprotokoll & Einweisung.", fa:"۱. تحلیل وضع موجود ← ۲. Lastenheft مشتری ← ۳. Pflichtenheft / طرح مطلوب IT ← ۴. اجرا و تست ← ۵. صورت‌جلسه تحویل و آموزش."},
        {de:"1. Pflichtenheft (IT) → 2. Ist-Analyse → 3. Lastenheft (Kunde) → 4. Umsetzung & Test → 5. Übergabeprotokoll.", fa:"۱. Pflichtenheft ← ۲. تحلیل وضع موجود ← ۳. Lastenheft مشتری ← ۴. اجرا و تست ← ۵. صورت‌جلسه تحویل."},
        {de:"1. Lastenheft (Kunde) → 2. Pflichtenheft (IT) → 3. Ist-Analyse → 4. Umsetzung & Test → 5. Übergabeprotokoll.", fa:"۱. Lastenheft مشتری ← ۲. Pflichtenheft ← ۳. تحلیل وضع موجود ← ۴. اجرا و تست ← ۵. صورت‌جلسه تحویل."},
        {de:"1. Ist-Analyse → 2. Pflichtenheft (IT) → 3. Umsetzung & Test → 4. Lastenheft (Kunde) → 5. Übergabeprotokoll.", fa:"۱. تحلیل وضع موجود ← ۲. Pflichtenheft ← ۳. اجرا و تست ← ۴. Lastenheft مشتری ← ۵. صورت‌جلسه تحویل."}
      ], ans:0,
      deExp:"Erst Ist-Zustand erfassen, dann Anforderungen (Lastenheft), dann Lösung (Pflichtenheft), dann bauen/testen, am Ende abnehmen (Übergabeprotokoll) & einweisen.",
      faExp:"مسیر طبیعی یک پروژه واقعی از اول تا آخر: الان چی داریم (Ist) ➔ مشتری چی می‌خواد (Lastenheft) ➔ چطوری می‌سازیم (Pflichtenheft) ➔ اجرا و تست ➔ تحویل رسمی (Übergabeprotokoll)!",
      trapNote:"هرگز بدون Ist-Analyse و Lastenheft نمی‌تونی Pflichtenheft بنویسی!",
      hook:"Ist ➔ Lastenheft ➔ Pflichtenheft ➔ اجرا/تست ➔ Übergabeprotokoll!" },

    // Angebotsvergleich & NWA (lf2_7..lf2_9)
    { id:"lf2_7", tier:1, topic:"Angebotsvergleich & Bezugspreis",
      deQ:"[IHK AP1 Rechnen!] Ein Lieferant bietet 10 Monitore zum Listenpreis von insgesamt 2.000 € an. Er gewährt 10 % Rabatt, 2 % Skonto bei Barzahlung und berechnet 36 € Versandkosten. Wie hoch ist der Bezugspreis?",
      faQ:"[محاسبه Bezugspreis — قطعی AP1!] ۱۰ مانیتور با قیمت لیست کل ۲.۰۰۰ €، تخفیف ۱۰٪ Rabatt، تخفیف ۲٪ Skonto و ۳۶ € هزینه ارسال. قیمت تمام‌شده خرید (Bezugspreis) چقدره؟",
      options:[
        {de:"1.800,00 € (2.000 − 200 Rabatt = 1.800; − 36 Skonto = 1.764; + 36 Versand = 1.800 €).", fa:"۱.۸۰۰,۰۰ € (ابتدا −۲۰۰ Rabatt = ۱.۸۰۰؛ بعد −۳۶ Skonto = ۱.۷۶۴؛ بعد +۳۶ ارسال = ۱.۸۰۰ €)."},
        {de:"1.796,00 € (pauschal 12 % vom Listenpreis abgezogen + 36 € Versandkosten).", fa:"۱.۷۹۶,۰۰ € (اشتباه: جمع کردن ۱۰٪ و ۲٪ با هم!)."},
        {de:"1.764,00 € (Bareinkaufspreis nach Rabatt und Skonto ohne Addition der Versandkosten).", fa:"۱.۷۶۴,۰۰ € (فراموش کردن هزینه ارسال!)."},
        {de:"1.836,00 € (Zieleinkaufspreis plus Versandkosten ohne Berücksichtigung des Skontos).", fa:"۱.۸۳۶,۰۰ € (فراموش کردن Skonto!)."}
      ], ans:0,
      deExp:"Listenpreis 2.000 € − 10 % Rabatt (200 €) = Zieleinkaufspreis 1.800 € − 2 % Skonto (36 €) = Bareinkaufspreis 1.764 € + 36 € Versand = Bezugspreis 1.800,00 €!",
      faExp:"ببین تله گزینه ۲ چقدر خطرناکه: خیلی‌ها ۱۰٪ و ۲٪ رو با هم ۱۲٪ کم می‌کنن و ۴ یورو اشتباه درمیارن! همیشه پله‌به‌پله: اول Rabatt، بعد Skonto روی عدد جدید، آخرش + هزینه حمل!",
      trapNote:"هرگز Rabatt و Skonto رو با هم جمع نزن — پله‌به‌پله حساب کن!",
      hook:"Listen − Rabatt = Ziel − Skonto = Bar + Versand = Bezugspreis!" },

    { id:"lf2_8", tier:1, topic:"Nutzwertanalyse (NWA)",
      deQ:"Wozu dient eine „Nutzwertanalyse (NWA)“ bei der Beschaffung neuer IT-Arbeitsplätze, und wie wird das Ergebnis ermittelt?",
      faQ:"«تحلیل ارزش سودمندی» (Nutzwertanalyse / NWA) در خرید سیستم‌های IT به چه دردی می‌خوره و چطوری حساب میشه؟",
      options:[
        {de:"Um qualitative (Service, Ergonomie, Garantie) und quantitative Kriterien (Preis) objektiv zu vergleichen: Gewichtung × Punktzahl addieren; der höchste Wert gewinnt.", fa:"برای مقایسه عینی معیارهای کیفی (گارانتی، ارگونومی، سرویس) و کمی (قیمت): وزن × امتیاز هر معیار جمع می‌شود و بالاترین امتیاز کل برنده است."},
        {de:"Um ausschließlich den absolut niedrigsten Bezugspreis rechnerisch zu bestimmen, wobei qualitative Kriterien wie Service ignoriert werden.", fa:"فقط برای پیدا کردن ارزان‌ترین قیمت خرید بدون توجه به معیارهای کیفی."},
        {de:"Um den einfachen ungewichteten Mittelwert aller Bewertungen zu bilden, wobei das Angebot mit der kleinsten Punktzahl den Zuschlag erhält.", fa:"محاسبه میانگین بدون وزن و انتخاب کمترین امتیاز به عنوان برنده."},
        {de:"Um die zeitliche Reihenfolge, Pufferzeiten und den kritischen Pfad der Hardware-Beschaffung grafisch im Netzplan abzubilden.", fa:"برای رسم ترتیب زمانی و مسیر بحرانی خرید سخت‌افزار در Netzplan."}
      ], ans:0,
      deExp:"Nutzwertanalyse (NWA): Kriterien gewichten (Summe = 100 %), Angebote bewerten (z. B. 1–10 Punkte), gewichtete Teilnutzwerte addieren → höchster Gesamtnutzwert gewinnt!",
      faExp:"خیلی وقت‌ها ارزان‌ترین لپ‌تاپ بهترین انتخاب نیست (مثلاً گارانتی ۱ ساله داره و صفحه‌اش تاریکه). با NWA هم قیمت و هم کیفیت/ارگونومی رو وزن‌دهی و عددی مقایسه می‌کنیم!",
      trapNote:"مجموع وزن‌های همه معیارها (Gewichtung) همیشه باید دقیقاً ۱۰۰٪ (یا ۱.۰) بشه و بالاترین امتیاز برنده‌ست!",
      hook:"NWA = جمعِ (Gewichtung × Punkte) ➔ بالاترین امتیاز برنده!" },

    { id:"lf2_9", tier:1, topic:"Nutzwertanalyse (NWA)",
      deQ:"[NWA-Rechnen] Berechnen Sie anhand der Tabelle den gewichteten Gesamtnutzwert für Anbieter A!",
      deTable:{ headers:["Kriterium","Gewichtung","Punkte Anbieter A"], rows:[["Preis","50 %","8"],["Garantie","30 %","6"],["Gewicht / Mobilität","20 %","5"]] },
      faQ:"[محاسبه NWA] از روی جدول بالا، امتیاز کل وزن‌دار (Gesamtnutzwert) فروشنده A چنده؟",
      options:[
        {de:"6,80 Punkte (0,5×8 = 4,0 | 0,3×6 = 1,8 | 0,2×5 = 1,0 → Summe = 6,80).", fa:"۶.۸۰ امتیاز (۴.۰ + ۱.۸ + ۱.۰ = ۶.۸۰)."},
        {de:"19,00 Punkte (einfache Summe 8 + 6 + 5 ohne Multiplikation mit der Gewichtung).", fa:"۱۹ امتیاز (جمع ساده بدون ضرب در وزن!)."},
        {de:"6,33 Punkte (einfacher ungewichteter Durchschnitt aus 8, 6 und 5).", fa:"۶.۳۳ امتیاز (میانگین ساده بدون وزن!)."},
        {de:"7,20 Punkte (bei fälschlicher Vertauschung der Gewichte für Garantie und Gewicht).", fa:"۷.۲۰ امتیاز (جابه‌جایی اشتباه وزن‌ها)."}
      ], ans:0,
      deExp:"0,50 × 8 = 4,0 | 0,30 × 6 = 1,8 | 0,20 × 5 = 1,0 → Gesamtnutzwert = 4,0 + 1,8 + 1,0 = 6,80 (bzw. 680 bei Prozentpunkten).",
      faExp:"هر امتیاز رو در درصد وزنش ضرب کن و جمع بزن: <code>4,0 + 1,8 + 1,0 = <strong>6,80</strong></code>!",
      trapNote:"تله گزینه ۳: میانگین ساده (۶.۳۳) غلطه چون معیارها وزن‌های متفاوت دارن!",
      hook:"NWA: (0,5×8) + (0,3×6) + (0,2×5) = 6,80!" },

    // Ergonomie & Green IT (lf2_10..lf2_12)
    { id:"lf2_10", tier:1, topic:"Ergonomie & ArbStättV",
      deQ:"Wie muss ein Bildschirmarbeitsplatz nach der Arbeitsstättenverordnung (ArbStättV) ergonomisch korrekt gegenüber dem Fenster und dem Benutzer eingerichtet werden?",
      faQ:"طبق مقررات ارگونومی میز کار (ArbStättV)، مانیتور نسبت به پنجره و چشم کاربر چطور باید تنظیم بشه؟",
      options:[
        {de:"Lichteinfall seitlich (Blickrichtung parallel zur Fensterfront), Sehabstand ca. 50–80 cm, oberste Textzeile leicht unter Augenhöhe, Arme/Beine ca. 90°.", fa:"نور پنجره از پهلو (نگاه موازی با پنجره)، فاصله ۵۰ تا ۸۰ سانتی‌متر، بالاترین خط متن کمی پایین‌تر از سطح چشم، زاویه آرنج و زانو ۹۰ درجه."},
        {de:"Monitor direkt vor dem Fenster (Blick frontal nach außen), Sehabstand 50–80 cm und oberste Textzeile exakt auf Augenhöhe.", fa:"مانیتور مستقیم روبه‌روی پنجره (نگاه رو به بیرون)، فاصله ۵۰ تا ۸۰ سانت و بالاترین خط دقیقاً هم‌تراز چشم."},
        {de:"Fenster direkt im Rücken des Mitarbeiters (Tageslicht frontal auf das Display), Sehabstand 50–80 cm und Arme/Beine im 90°-Winkel.", fa:"پنجره دقیقاً پشت سر کارمند (نور مستقیم روی صفحه نمایش)، فاصله ۵۰ تا ۸۰ سانت و زاویه ۹۰ درجه مفاصل."},
        {de:"Lichteinfall seitlich, jedoch Sehabstand 30–40 cm bei leicht über der Augenhöhe liegender oberster Textzeile und ca. 200 Lux Beleuchtungsstärke.", fa:"نور از پهلو، اما فاصله ۳۰ تا ۴۰ سانت با بالاترین خط کمی بالاتر از سطح چشم و روشنایی ۲۰۰ لوکس."}
      ], ans:0,
      deExp:"Ergonomie-Regeln (ArbStättV & ASR A3.4): Fenster seitlich (keine Blendung/Reflexion), Sehabstand 50–80 cm, leichter Blick nach unten (oberste Zeile unter Augenhöhe), 90°-Winkel Arme/Beine, entspiegeltes Display und mindestens 500 Lux Beleuchtungsstärke im Büro.",
      faExp:"پنج قاعده طلایی ارگونومی میز کار IT (۲۰۲۶): نور <strong>از پهلو</strong>، فاصله <strong>۵۰ تا ۸۰ سانت</strong>، خط بالا <strong>کمی زیر چشم</strong>، زاویه مفاصل <strong>۹۰ درجه</strong> و حداقل روشنایی <strong>500 Lux طبق ASR A3.4</strong>!",
      trapNote:"پنجره نه جلوی چشم (خیرگی) و نه پشت سر (بازتاب روی مانیتور) — فقط از پهلو!",
      hook:"ارگونومی = نور از پهلو + فاصله 50–80cm + زیر خط چشم + زاویه 90°!" },

    { id:"lf2_11", tier:1, topic:"Green IT & Stromkosten",
      deQ:"[IHK AP1 Rechnen!] Ein Büro-PC inkl. Monitor benötigt im Betrieb durchschnittlich 100 Watt. Er läuft 8 Stunden pro Tag an 250 Arbeitstagen im Jahr. Strompreis: 0,35 €/kWh. Wie hoch sind die jährlichen Stromkosten?",
      faQ:"[محاسبه برق — قطعی AP1!] یک سیستم + مانیتور میانگین ۱۰۰ وات مصرف داره و روزی ۸ ساعت در ۲۵۰ روز کاری سال روشنه. قیمت برق ۰.۳۵ €/kWh هست. هزینه برق سالانه هر میز چقدره؟",
      options:[
        {de:"70,00 € (100 W = 0,1 kW × 2.000 Std. = 200 kWh × 0,35 €/kWh = 70,00 €).", fa:"۷۰,۰۰ € (0.1 kW × 2.000 ساعت = 200 kWh × 0.35 = 70 €)."},
        {de:"70.000,00 € (100 × 2.000 × 0,35 – ohne Umrechnung von Watt in Kilowatt).", fa:"۷۰.۰۰۰ € (تله معروف: یادت رفته وات رو تقسیم بر ۱.۰۰۰ کنی!)."},
        {de:"7,00 € (Umrechnungsfehler durch Division durch 10.000 statt 1.000).", fa:"۷,۰۰ € (اشتباه یک رقم اعشار)."},
        {de:"140,00 € (doppelter Verbrauch durch falsche Jahresstunden-Berechnung).", fa:"۱۴۰,۰۰ €."}
      ], ans:0,
      deExp:"1) 100 W ÷ 1.000 = 0,1 kW | 2) 8 Std. × 250 Tage = 2.000 Std. | 3) 0,1 kW × 2.000 Std. = 200 kWh | 4) 200 kWh × 0,35 € = 70,00 €!",
      faExp:"از پرتکرارترین مسائل کل امتحان IHK AP1! همیشه اول <strong>وات رو تقسیم بر ۱۰۰۰ کن تا بشه کیلووات (kW)</strong>، بعد ضربدر کل ساعات سال، آخرش ضربدر قیمت هر kWh!",
      trapNote:"بزرگ‌ترین اشتباه سر جلسه: فراموش کردن تقسیم بر ۱.۰۰۰ (تبدیل Watt به kW)!",
      hook:"برق: (Watt ÷ 1000) × ساعات کل × قیمت kWh!" },

    { id:"lf2_12", tier:1, topic:"Green IT & Stromkosten",
      deQ:"Welche Bedeutung haben Umweltzeichen wie „Blauer Engel“ oder „TCO Certified“ sowie das „ElektroG / WEEE-Symbol“ (durchgestrichene Mülltonne) bei der IT-Beschaffung?",
      faQ:"نشان‌های زیست‌محیطی «Blauer Engel» و «TCO Certified» و علامت سطل زباله خط‌خورده (ElektroG / WEEE) در خرید IT چه معنی دارن؟",
      options:[
        {de:"Blauer Engel / TCO Certified kennzeichnen energieeffiziente, schadstoffarme und ergonomische IT-Geräte | Durchgestrichene Mülltonne (ElektroG/WEEE) verlangt getrenntes Recycling (kein Hausmüll).", fa:"Blauer Engel و TCO نشانه کم‌مصرفی، کم‌آلایندگی و ارگونومی‌اند | سطل زباله خط‌خورده (ElektroG/WEEE) الزام به بازیافت تخصصی زباله الکترونیکی را نشان می‌دهد."},
        {de:"Blauer Engel / TCO Certified bewerten ausschließlich die Rechenleistung unter Volllast | das WEEE-Symbol bestätigt lediglich die allgemeine CE-Konformität im EU-Binnenmarkt.", fa:"Blauer Engel و TCO فقط قدرت پردازش را می‌سنجند | علامت WEEE صرفاً تاییدیه عمومی CE در بازار اروپاست."},
        {de:"TCO Certified steht für die Total Cost of Ownership in Euro | ElektroG regelt ausschließlich die gesetzlichen Strompreis-Obergrenzen für Rechenzentren.", fa:"TCO Certified مخفف هزینه کل مالکیت به یورو است | قانون ElektroG صرفاً سقف قیمت برق مراکز داده را تنظیم می‌کند."},
        {de:"Beide Umweltzeichen basieren auf der EU-Energielabel-Skala A+ bis A+++ und ersetzen die gesetzliche Rücknahmepflicht nach dem ElektroG.", fa:"هر دو نشان بر پایه مقیاس A+ تا A+++ انرژی اروپا هستند و جایگزین تعهد بازپس‌گیری قانونی ElektroG می‌شوند."}
      ], ans:0,
      deExp:"Green IT (Stand 2026): Blauer Engel / TCO Certified (Energieeffizienz, Ergonomie, Langlebigkeit, geringe Schadstoffe), EU-Energielabel mit einheitlicher A–G-Skala (ohne alte A+++-Klassen!) sowie ElektroG/WEEE (fachgerechtes Recycling & Rücknahmepflicht).",
      faExp:"در مناقصه‌های بخش دولتی مثل <strong>Stadtverwaltung Trier</strong> داشتن گواهی‌های Green IT (مثل Blauer Engel، TCO Certified و رده‌بندی جدید <strong>A تا G</strong> در EU-Energielabel بدون A+++ قدیمی) اغلب شرط خرید مانیتور و کامپیوتر است!",
      trapNote:"تله گزینه ۳ خیلی زیرکانه‌ست: نشان <strong>TCO Certified</strong> (از سوئد) یک استاندارد ارگونومی و زیست‌محیطی سخت‌گیرانه‌ست و <strong>ElektroG</strong> قانون بازیافت زباله الکترونیکیه!",
      hook:"Blauer Engel / TCO = کم‌مصرف و سبز | سطل خط‌خورده (WEEE/ElektroG) = بازیافت تخصصی!" },

    // Client-Hardware & Lizenzen (lf2_13..lf2_18)
    { id:"lf2_13", tier:1, topic:"Client-Hardware & Lizenzen",
      deQ:"Warum werden moderne Büro-Notebooks für die Stadtverwaltung Trier heute standardmäßig mit M.2-NVMe-SSDs statt klassischer mechanischer HDDs ausgestattet?",
      faQ:"چرا امروز لپ‌تاپ‌های اداری به جای هارد دیسک مکانیکی (HDD) با حافظه M.2 NVMe SSD سفارش داده میشن؟",
      options:[
        {de:"Deutlich höhere Lese-/Schreibgeschwindigkeiten, geringerer Stromverbrauch, lautloser Betrieb und hohe Stoßunempfindlichkeit (keine beweglichen Teile).", fa:"سرعت خواندن/نوشتن بسیار بالاتر، مصرف برق کمتر، کاملاً بی‌صدا و مقاوم در برابر ضربه (بدون قطعات متحرک)."},
        {de:"Deutlich geringerer Preis pro Terabyte Speicherkapazität im Vergleich zu großen 3,5-Zoll-Archiv-HDDs.", fa:"قیمت بسیار کمتر به ازای هر ترابایت نسبت به هاردهای آرشیوی HDD (غلط — برعکسه!)."},
        {de:"Weil moderne Betriebssysteme wie Windows 11 oder Linux technisch ausschließlich auf M.2-NVMe-SSDs und nicht mehr auf SATA-Laufwerken booten können.", fa:"چون سیستم‌عامل‌های جدید اصلاً روی درایو SATA نصب نمی‌شوند."},
        {de:"Weil NVMe-SSDs magnetische Schreib-/Leseköpfe besitzen, die eine unbegrenzte Anzahl an Schreibzyklen ohne Verschleiß garantieren.", fa:"چون SSD دارای هد مغناطیسی بدون استهلاک است (هد مغناطیسی مال HDD است!)."}
      ], ans:0,
      deExp:"NVMe-SSD (PCIe): extrem schnell, leise, stromsparend (Green IT), stoßfest für mobile Laptops. Nachteil: höherer Preis pro TB als große HDDs.",
      faExp:"برای سیستم‌عامل و لپ‌تاپ موبایل SSD بی‌رقیبه (سرعت + سکوت + مصرف کم + ضدضربه)؛ اما برای آرشیو حجیم ارزون هنوز HDD به ازای هر ترابایت ارزون‌تره!",
      trapNote:"تله گزینه ۲: قیمت هر ترابایت HDD هنوز ارزون‌تر از SSD هست! و گزینه ۴: هد مغناطیسی مال HDD هست نه SSD!",
      hook:"NVMe SSD = سرعت بالا + بی‌صدا + کم‌مصرف + ضدضربه (ولی قیمت هر TB بالاتر از HDD)!" },

    { id:"lf2_14", tier:1, topic:"Client-Hardware & Lizenzen",
      deQ:"Welchen Hauptvorteil bietet ein moderner USB-C-Anschluss (mit Power Delivery & DisplayPort Alt Mode) an einem Docking-Arbeitsplatz?",
      faQ:"مزیت اصلی یک پورت مدرن USB-C (دارای Power Delivery و DisplayPort Alt Mode) روی میز کار با داکینگ چیه؟",
      options:[
        {de:"Über ein einziges verdrehsicheres Kabel werden gleichzeitig Stromversorgung (Laden), Bildsignale (Monitore), Daten und Netzwerk (via Dock) übertragen.", fa:"تنها از طریق یک کابل دوسویه، همزمان شارژ برق، تصویر مانیتورها، انتقال داده و شبکه (از طریق داک) برقرار می‌شود."},
        {de:"Er überträgt zwar digitale Bildsignale per DisplayPort Alt Mode, kann jedoch technisch keine Ladeleistung (Power Delivery) über dasselbe Kabel bereitstellen.", fa:"اگرچه تصویر دیجیتال را از طریق DisplayPort Alt Mode منتقل می‌کند، اما از نظر فنی نمی‌تواند همزمان توان شارژ (PD) را از همان کابل عبور دهد."},
        {de:"Er unterstützt bauartbedingt lediglich USB-2.0-Datenraten bis 480 Mbit/s und ist daher für Multi-Monitor-Dockingstationen ungeeignet.", fa:"به دلیل ساختار فیزیکی فقط سرعت USB 2.0 تا ۴۸۰ مگابیت را پشتیبانی می‌کند و برای داک چندمانیتوره مناسب نیست."},
        {de:"Er versorgt das Notebook zwar mit Strom, erfordert aber für Gigabit-LAN und externe Monitore stets getrennte HDMI- und RJ45-Direktkabel am Gerät.", fa:"اگرچه برق لپ‌تاپ را تأمین می‌کند، اما برای شبکه گیگابیتی و مانیتور خارجی همیشه کابل‌های جداگانه HDMI و RJ45 به خود لپ‌تاپ لازم است."}
      ], ans:0,
      deExp:"USB-C (Single-Cable-Docking): verdrehsicher, Power Delivery (bis 100/240 W), Video (DisplayPort Alt Mode), Daten & LAN über ein Kabel → ideal für Desk-Sharing!",
      faExp:"برای میزهای کاری مدرن و Desk-Sharing تو شرکت‌ها و ادارات، کابل تکی USB-C به داک (یا مانیتور USB-C Hub) یک انقلاب راحتیه!",
      trapNote:"پورت USB-C دوسویه‌ست (verdrehsicher) و دیجیتالِ همه‌کاره!",
      hook:"USB-C Dock = تک‌کابل: برق (PD) + تصویر + دیتا + شبکه!" },

    { id:"lf2_15", tier:1, topic:"Client-Hardware & Lizenzen",
      deQ:"Wie unterscheiden sich „Proprietäre Software“ (z. B. Windows / MS Office) und „Open-Source-Software“ (z. B. Linux / LibreOffice unter GPL)?",
      faQ:"تفاوت اصلی نرم‌افزارهای اختصاصی (Proprietär) و متن‌باز (Open Source مثل GPL) چیه؟",
      options:[
        {de:"Proprietär: Quellcode ist geschlossen, Nutzung streng über Lizenzvertrag (EULA) geregelt | Open Source: Quellcode ist öffentlich einsehbar und unter Lizenzbedingungen (z. B. GPL) anpassbar.", fa:"اختصاصی: کد منبع بسته است و استفاده محدود به لایسنس EULA | متن‌باز: کد منبع باز است و تحت شرایط لایسنس (مثل GPL) قابل بررسی و تغییر است."},
        {de:"Open-Source-Software besitzt rechtlich keinerlei Lizenz und darf ausschließlich privat, aber niemals in Unternehmen oder Behörden eingesetzt werden.", fa:"متن‌باز هیچ لایسنسی ندارد و استفاده از آن در شرکت‌ها و ادارات ممنوع است."},
        {de:"Proprietäre Software ist immer mit offenem Quellcode ausgestattet, während Open-Source-Software stets ohne professionellen Enterprise-Support auskommen muss.", fa:"اختصاصی کد باز دارد و متن‌باز هیچ پشتیبانی سازمانی ندارد."},
        {de:"Open Source bedeutet lediglich, dass eine proprietäre Software für 30 Tage kostenlos als Testversion (Shareware) genutzt werden darf.", fa:"Open Source همان نسخه آزمایشی ۳۰ روزه (Shareware) است."}
      ], ans:0,
      deExp:"Proprietär = geschlossener Quellcode (EULA). Open Source = offener Quellcode (hat aber trotzdem eine Lizenz wie GPL/MIT!). Auch für Open Source gibt es kostenpflichtigen Enterprise-Support (z. B. Red Hat / SUSE).",
      faExp:"خیلی از کارآموزها فکر می‌کنن Open Source یعنی «بی‌لایسنس» (گزینه ۲ غلطه!) — نه! متن‌باز هم لایسنس داره (مثل GPL یا MIT) و شرکت‌ها می‌تونن براش قرارداد پشتیبانی پولی بگیرن.",
      trapNote:"ملاک اصلی Open Source «باز بودن کد منبع (Quellcode)» هست، نه صرفاً رایگان بودن یا Shareware!",
      hook:"Proprietär = کد بسته (EULA) | Open Source = کد باز (مثل GPL)!" },

    { id:"lf2_16", tier:2, topic:"Client-Hardware & Lizenzen",
      deQ:"Welches Lizenzmodell eignet sich für die Stadtverwaltung Trier (z. B. 500 Arbeitsplätze) deutlich besser als 500 einzelne Retail-Einzelplatzlizenzen?",
      faQ:"کدام مدل لایسنس برای سازمانی مثل شهرداری تریر (مثلاً ۵۰۰ کامپیوتر) بسیار بهتر از خرید ۵۰۰ لایسنس تکی (Retail) هست؟",
      options:[
        {de:"Volumenlizenzen (zentrale Aktivierung via KMS/MAK, Re-Imaging-Recht & Mengenrabatt) oder zentral verwaltete Unternehmens-Abonnements (z. B. SaaS / Named-User).", fa:"لایسنس حجمی (Volumenlizenz با تخفیف تعداد، حق Re-Imaging و فعال‌سازی متمرکز KMS/MAK) یا اشتراک سازمانی متمرکز (SaaS)."},
        {de:"500 einzelne Retail-Lizenzen (FPP), da diese bei großen Stückzahlen grundsätzlich günstiger sind als Volumenlizenzen und immer einen zentralen KMS-Server enthalten.", fa:"۵۰۰ لایسنس تکی Retail (FPP)، چون در تعداد بالا همیشه ارزان‌تر از لایسنس حجمی هستند و سرور مرکزی KMS دارند."},
        {de:"500 vorinstallierte OEM-Einzellizenzen ohne Volumenvertrag, da diese automatisch ein unbeschränktes zentrales Re-Imaging-Recht mit identischem MAK-Key gewähren.", fa:"۵۰۰ لایسنس تکی OEM بدون قرارداد حجمی، چون خودکار حق Re-Imaging مرکزی با یک کلید مشترک MAK می‌دهند."},
        {de:"Zeitlich begrenzte Evaluation-/Trial-Lizenzen, die im öffentlichen Dienst nach Ablauf der Testphase ohne Nachlizenzierung dauerhaft weiterbetrieben werden dürfen.", fa:"لایسنس‌های آزمایشی محدود (Trial) که در ادارات دولتی پس از پایان دوره تست بدون خرید لایسنس قابل ادامه استفاده هستند."}
      ], ans:0,
      deExp:"Lizenzmodelle (IHK AP1): Volumenlizenz (zentrale Aktivierung via KMS/MAK, Re-Imaging-Recht, Mengenrabatt) oder SaaS (Abo mit laufenden Updates/OpEx) vs. OEM (an Neuhardware gekoppelt, kein Hersteller-Direktsupport, kein Re-Imaging) und Retail/FPP (Einzelkauf, übertragbar, hoher Verwaltungsaufwand bei 500 PCs).",
      faExp:"تفکیک ۴ مدل لایسنس در AP1: <strong>Volumenlizenz</strong> (تخفیف تعداد + فعال‌سازی متمرکز KMS/MAK + حق Re-Imaging) و <strong>SaaS</strong> (اشتراک ابری مستمر) برای ۵۰۰ سیستم ایده‌آل‌اند؛ در مقابل <strong>OEM</strong> (وابسته به سخت‌افزار جدید و بدون Re-Imaging) و <strong>Retail/FPP</strong> (تکی گران با مدیریت سخت) برای این مقیاس مناسب نیستند.",
      trapNote:"ادارات دولتی مثل شهرداری تریر هم کاملاً مشمول قانون کپی‌رایت (UrhG) هستند؛ و OEM بدون قرارداد حجمی حق Re-Imaging مرکزی نمی‌دهد!",
      hook:"۵۰۰ سیستم سازمانی = Volumenlizenz (ارزان‌تر + مدیریت متمرکز)!" },

    { id:"lf2_17", tier:2, topic:"Projektmanagement (DIN 69901)",
      deQ:"In welcher der vier klassischen Projektphasen werden der Projektstrukturplan (PSP), der Netzplan, der Ressourcenplan und die Kostenkalkulation erstellt?",
      faQ:"در کدام‌یک از ۴ فاز کلاسیک پروژه، ساختار PSP، نمودار Netzplan، برنامه منابع و برآورد هزینه ساخته میشن؟",
      options:[
        {de:"In der Planungsphase (Phase 2 – direkt nach der Projektdefinition / Initialisierung).", fa:"در فاز برنامه‌ریزی (Planungsphase — فاز ۲، بلافاصله بعد از تعریف پروژه)."},
        {de:"In der Initialisierungsphase (Phase 1 – noch vor der Klärung des groben Projektauftrags).", fa:"در فاز آغازین (فاز ۱، حتی قبل از مشخص شدن سفارش پروژه)."},
        {de:"In der Durchführungs- und Steuerungsphase (Phase 3 – erst während der laufenden Montage).", fa:"در فاز اجرا و کنترل (فاز ۳، حین نصب و اجرا)."},
        {de:"In der Abschlussphase (Phase 4 – gemeinsam mit dem Übergabeprotokoll und Lessons Learned).", fa:"در فاز پایان (فاز ۴، همراه با صورت‌جلسه تحویل)."}
      ], ans:0,
      deExp:"4 Phasen: 1. Initialisierung/Definition (Auftrag/Ziele/Ist-Analyse) → 2. Planung (PSP, Netzplan, Gantt, Kosten, Risiken) → 3. Durchführung/Steuerung (Umsetzung, Soll-Ist-Vergleich) → 4. Abschluss (Übergabe, Doku, Lessons Learned).",
      faExp:"طراحی PSP، Netzplan و Gantt دقیقاً قلب <strong>فاز ۲ (Planungsphase)</strong> هست! و مقایسه وضع واقعی با برنامه (Soll-Ist-Vergleich) تو فاز ۳ (Durchführung) انجام میشه.",
      trapNote:"گزارش Lessons Learned و Übergabeprotokoll مال فاز ۴ (Abschlussphase) هستن.",
      hook:"۱. تعریف ➔ ۲. برنامه‌ریزی (PSP/Netzplan/Gantt) ➔ ۳. اجرا/کنترل ➔ ۴. تحویل/بستن!" },

    { id:"lf2_18", tier:2, topic:"Angebotsvergleich & Bezugspreis",
      deQ:"Was bedeutet das Zahlungsziel „Zahlbar innerhalb von 10 Tagen abzüglich 2 % Skonto oder innerhalb von 30 Tagen rein netto“ auf einem IT-Angebot?",
      faQ:"جمله «قابل پرداخت ظرف ۱۰ روز با ۲٪ Skonto یا ظرف ۳۰ روز خالص (rein netto)» روی پیش‌فاکتور خرید IT یعنی چی؟",
      options:[
        {de:"Zahlt der Käufer binnen 10 Tagen, darf er 2 % abziehen; spätestens nach 30 Tagen muss der volle Rechnungsbetrag ohne Abzug gezahlt werden.", fa:"اگر خریدار ظرف ۱۰ روز پرداخت کند می‌تواند ۲٪ کم کند؛ حداکثر تا روز ۳۰ام باید کل مبلغ را بدون تخفیف بپردازد."},
        {de:"Zahlt der Käufer innerhalb von 10 Tagen, fallen 2 % Bearbeitungsgebühr an; erst nach 30 Tagen entfällt diese Gebühr.", fa:"در صورت پرداخت زیر ۱۰ روز ۲٪ کارمزد می‌گیرد."},
        {de:"Bei Zahlung innerhalb von 30 Tagen („rein netto“) entfällt die gesetzliche Mehrwertsteuer (19 %) vollständig vom Rechnungsbetrag.", fa:"در پرداخت ۳۰ روزه («rein netto») مالیات ارزش افزوده ۱۹٪ حذف می‌شود."},
        {de:"Der Käufer muss 2 % Anzahlung binnen 10 Tagen leisten und darf die restlichen 98 % unbefristet nach 30 Tagen begleichen.", fa:"باید ۲٪ پیش‌پرداخت ظرف ۱۰ روز بدهد و بقیه را هر وقت خواست."}
      ], ans:0,
      deExp:"Skonto = Preisnachlass für schnelle Zahlung (z. B. binnen 10 Tagen). „Rein netto“ nach 30 Tagen = voller Rechnungsbetrag ohne weiteren Abzug!",
      faExp:"خیلی پرکاربرد تو نامه‌های تجاری آلمان: <strong>Skonto</strong> جایزه خوش‌حسابیه (پرداخت زودهنگام ظرف ۱۰ روز)، و «rein netto» اینجا به معنی «بدون تخفیف بیشتر» هست (نه بدون مالیات!).",
      trapNote:"تله گزینه ۳: «rein netto» در شرط پرداخت به معنی «بدون کسر Skonto» هست، نه حذف مالیات ارزش افزوده!",
      hook:"Skonto = تخفیف خوش‌حسابی (۱۰ روزه) | rein netto = مبلغ کامل بدون تخفیف (۳۰ روزه)!" }
  ],

  MATCH_DECKS: [
    { name:"۱. مدیریت پروژه (PM) 🔴", pairs:[
      {id:"lf2m1", de:"Projekt (DIN 69901)", fa:"یکتا (einmalig)، هدفمند، محدود به زمان و بودجه"},
      {id:"lf2m2", de:"Magisches Dreieck", fa:"سه رأس به هم وابسته: زمان + هزینه + کیفیت/محدوده"},
      {id:"lf2m3", de:"SMART-Ziele", fa:"Spezifisch, Messbar, Attraktiv, Realistisch, Terminiert"},
      {id:"lf2m4", de:"PSP (Projektstrukturplan)", fa:"شکستن کل پروژه به بسته‌های کاری (Arbeitspakete)"},
      {id:"lf2m5", de:"Meilenstein", fa:"نقطه کنترل و رویداد مهم میانی با مدت زمان ۰"},
      {id:"lf2m6", de:"4 Projektphasen", fa:"Initialisierung ➔ Planung ➔ Durchführung ➔ Abschluss"}
    ]},
    { name:"۲. اسناد و خرید (AP1) 🔴", pairs:[
      {id:"lf2m7", de:"Lastenheft", fa:"تهیه توسط مشتری (Auftraggeber): WAS & WOFÜR?"},
      {id:"lf2m8", de:"Pflichtenheft", fa:"تهیه توسط مجری IT (Auftragnehmer): WIE & WOMIT?"},
      {id:"lf2m9", de:"Ist-Analyse vs. Soll-Konzept", fa:"وضعیت موجود فعلی در برابر راه‌حل مطلوب آینده"},
      {id:"lf2m10", de:"Übergabeprotokoll", fa:"صورت‌جلسه رسمی تست و تحویل نهایی پروژه"},
      {id:"lf2m11", de:"Bezugspreis-Schema", fa:"Listen − Rabatt = Ziel − Skonto = Bar + Versand"},
      {id:"lf2m12", de:"Nutzwertanalyse (NWA)", fa:"مقایسه کیفی+کمی: جمع (وزن × امتیاز) ➔ بالاترین برنده"}
    ]},
    { name:"۳. ارگونومی و Green IT 🔴", pairs:[
      {id:"lf2m13", de:"Lichteinfall (ArbStättV)", fa:"نور پنجره از پهلو (موازی با دید، بدون خیرگی و بازتاب)"},
      {id:"lf2m14", de:"Sehabstand Monitor", fa:"فاصله ۵۰ تا ۸۰ سانتی‌متر و خط اول زیر سطح چشم"},
      {id:"lf2m15", de:"Sitzhaltung (90°)", fa:"زاویه ۹۰ درجه آرنج و زانو، کف پا کامل روی زمین"},
      {id:"lf2m16", de:"Blauer Engel / TCO Certified", fa:"نشان‌های کم‌مصرفی، ارگونومی و کم‌آلایندگی IT"},
      {id:"lf2m17", de:"ElektroG / WEEE", fa:"الزام بازیافت تخصصی قطعات الکترونیکی (نه زباله خانگی)"},
      {id:"lf2m18", de:"Stromkosten-Formel", fa:"(Watt ÷ 1000) × Stunden × Preis (€/kWh)"}
    ]},
    { name:"۴. سخت‌افزار و لایسنس 🟡", pairs:[
      {id:"lf2m19", de:"M.2 NVMe SSD", fa:"بسیار سریع، بی‌صدا، کم‌مصرف و ضدضربه برای سیستم‌عامل"},
      {id:"lf2m20", de:"USB-C (PD + DP Alt Mode)", fa:"تک‌کابل دوسویه برای شارژ، تصویر، دیتا و شبکه"},
      {id:"lf2m21", de:"Proprietäre Software (EULA)", fa:"کد منبع بسته و استفاده محدود به قرارداد لایسنس"},
      {id:"lf2m22", de:"Open Source (z. B. GPL)", fa:"کد منبع باز، قابل بررسی و تغییر تحت لایسنس متن‌باز"},
      {id:"lf2m23", de:"Volumenlizenz", fa:"لایسنس تعداد بالا با تخفیف و فعال‌سازی متمرکز سازمانی"},
      {id:"lf2m24", de:"Skonto", fa:"تخفیف نقدی برای پرداخت زودهنگام (مثلاً ظرف ۱۰ روز)"}
    ]}
  ],

  CLOZE_QUESTIONS: [
    { id:"lf2cl1", tier:1, topic:"Projektmanagement (DIN 69901)", deBefore:"Die drei Ecken des Magischen Dreiecks sind Zeit, Kosten und ", deAfter:" (bzw. Leistung).", faHint:"رأس سوم مثلث جادویی در کنار زمان و هزینه؟ (کیفیت)", answer:"Qualität", accept:["qualität","qualitaet","leistung"], bank:["Qualität","Hardware","Strom","Urlaub"], faExp:"Magisches Dreieck = Zeit + Kosten + Qualität/Leistung." },
    { id:"lf2cl2", tier:1, topic:"Projektmanagement (DIN 69901)", deBefore:"Im Akronym SMART für Projektziele steht das T für ", deAfter:" (festes Enddatum).", faHint:"حرف T در SMART به چه معنیه؟ (دارای تاریخ پایان)", answer:"Terminiert", accept:["terminiert"], bank:["Terminiert","Technisch","Teuer","Teamfähig"], faExp:"S=Spezifisch, M=Messbar, A=Attraktiv, R=Realistisch, T=Terminiert." },
    { id:"lf2cl3", tier:1, topic:"Projektmanagement (DIN 69901)", deBefore:"Ein wichtiges Kontrollereignis im Projekt mit der Zeitdauer 0 nennt man ", deAfter:".", faHint:"نقطه کنترل میانی با مدت زمان صفر؟", answer:"Meilenstein", accept:["meilenstein"], bank:["Meilenstein","Arbeitspaket","Netzplan","Puffer"], faExp:"Meilenstein همیشه Dauer = 0 داره!" },
    { id:"lf2cl4", tier:1, topic:"Lastenheft & Pflichtenheft", deBefore:"Das Dokument, in dem der Auftraggeber (Kunde) beschreibt, WAS und WOFÜR er benötigt, heißt ", deAfter:".", faHint:"سند نیازهای مشتری (WAS & WOFÜR)؟", answer:"Lastenheft", accept:["lastenheft"], bank:["Lastenheft","Pflichtenheft","Übergabeprotokoll","Berichtsheft"], faExp:"مشتری می‌نویسه: Lastenheft (WAS & WOFÜR?)." },
    { id:"lf2cl5", tier:1, topic:"Lastenheft & Pflichtenheft", deBefore:"Das Dokument, in dem der Auftragnehmer (IT-Dienstleister) beschreibt, WIE und WOMIT er das Projekt umsetzt, heißt ", deAfter:".", faHint:"سند راه‌حل فنی مجری IT (WIE & WOMIT)؟", answer:"Pflichtenheft", accept:["pflichtenheft"], bank:["Pflichtenheft","Lastenheft","Handout","Zeugnis"], faExp:"مجری IT می‌نویسه: Pflichtenheft (WIE & WOMIT?)." },
    { id:"lf2cl6", tier:1, topic:"Angebotsvergleich & Bezugspreis", deBefore:"In der Bezugspreiskalkulation ergibt Zieleinkaufspreis minus ", deAfter:" den Bareinkaufspreis.", faHint:"چی از Zieleinkaufspreis کم میشه تا بشه Bareinkaufspreis؟", answer:"Skonto", accept:["skonto"], bank:["Skonto","Rabatt","Versand","Mehrwertsteuer"], faExp:"Listen − Rabatt = Ziel − Skonto = Bar + Bezugskosten = Bezugspreis." },
    { id:"lf2cl7", tier:1, topic:"Angebotsvergleich & Bezugspreis", deBefore:"Um qualitative und quantitative Kriterien gewichtet zu vergleichen, nutzt man die ", deAfter:" (NWA).", faHint:"نام کامل روش NWA برای مقایسه وزن‌دار گزینه‌ها؟", answer:"Nutzwertanalyse", accept:["nutzwertanalyse"], bank:["Nutzwertanalyse","Vorwärtsrechnung","Ist-Analyse","Sozialauswahl"], faExp:"Nutzwertanalyse = جمعِ (وزن × امتیاز)." },
    { id:"lf2cl8", tier:1, topic:"Ergonomie & ArbStättV", deBefore:"Um Blendung und Spiegelungen zu vermeiden, sollte das Tageslicht am Bildschirmarbeitsplatz ", deAfter:" einfallen.", faHint:"نور پنجره باید از کدام جهت نسبت به مانیتور بتابه؟ (از پهلو)", answer:"seitlich", accept:["seitlich"], bank:["seitlich","von hinten","frontal","von unten"], faExp:"نور همیشه باید از پهلو (seitlich) بتابه!" },
    { id:"lf2cl9", tier:1, topic:"Ergonomie & ArbStättV", deBefore:"Der ergonomische Sehabstand zum Monitor beträgt je nach Größe etwa 50 bis ", deAfter:" cm.", faHint:"فاصله استاندارد چشم تا مانیتور ۵۰ تا چند سانتی‌متره؟", answer:"80", accept:["80","achtzig"], bank:["20","40","80","150"], faExp:"فاصله استاندارد ۵۰ تا ۸۰ سانتی‌متر و خط اول کمی پایین‌تر از سطح چشم." },
    { id:"lf2cl10", tier:1, topic:"Green IT & Stromkosten", deBefore:"Um Leistung in Watt (W) für die Stromkostenberechnung in Kilowatt (kW) umzurechnen, teilt man durch ", deAfter:".", faHint:"برای تبدیل وات به کیلووات بر چه عددی تقسیم می‌کنیم؟", answer:"1000", accept:["1000","1.000","tausend"], bank:["10","100","1000","3600"], faExp:"1 kW = 1.000 Watt." },
    { id:"lf2cl11", tier:1, topic:"Green IT & Stromkosten", deBefore:"Das Symbol der durchgestrichenen Mülltonne auf IT-Geräten weist auf die getrennte Entsorgung nach dem ", deAfter:" (WEEE) hin.", faHint:"نام قانون بازیافت تجهیزات الکتریکی در آلمان؟", answer:"ElektroG", accept:["elektrog","weee"], bank:["ElektroG","BBiG","ArbZG","HGB"], faExp:"ElektroG (اجرای دستورالعمل WEEE اروپا)." },
    { id:"lf2cl12", tier:1, topic:"Client-Hardware & Lizenzen", deBefore:"Bei ", deAfter:"-Software ist der Quellcode öffentlich einsehbar und unter Lizenzen wie der GPL veränderbar.", faHint:"نرم‌افزار با کد منبع باز؟", answer:"Open-Source", accept:["open-source","open source","opensource"], bank:["Open-Source","Proprietärer","Retail","Analog"], faExp:"Open-Source = کد منبع باز." }
  ],

  OPEN_QUESTIONS: [
    { id:"lf2op1", tier:1, topic:"Projektmanagement (DIN 69901)", pts:6,
      deQ:"Nennen Sie vier Merkmale eines Projekts nach DIN 69901 und erklären Sie das „Magische Dreieck“ an einem konkreten IT-Beispiel!",
      faQ:"۴ ویژگی پروژه طبق DIN 69901 رو بنویس و «مثلث جادویی» رو با یک مثال IT توضیح بده!",
      deModel:"• 4 Merkmale (+3): Einmaligkeit, klare Zielvorgabe, zeitliche/finanzielle/personelle Begrenzung, Komplexität (Abgrenzung vom Tagesgeschäft).\n• Magisches Dreieck (+3): Zeit, Kosten, Qualität/Leistung hängen direkt zusammen. Beispiel: Soll ein PC-Rollout in der halben Zeit fertig werden, steigen die Kosten (mehr Personal/Überstunden) oder die Qualität sinkt (weniger Tests).",
      faModel:"۴ ویژگی: یکتایی، هدف مشخص، محدودیت زمان/بودجه، پیچیدگی. مثلث جادویی: زمان، هزینه، کیفیت؛ کوتاه کردن زمان باعث افزایش هزینه یا کاهش کیفیت میشه." },
    { id:"lf2op2", tier:1, topic:"Lastenheft & Pflichtenheft", pts:6,
      deQ:"Grenzen Sie Lastenheft und Pflichtenheft klar voneinander ab (Ersteller, Leitfragen, Verbindlichkeit) und nennen Sie ein Beispiel aus der Stadtverwaltung Trier!",
      faQ:"فرق دقیق Lastenheft و Pflichtenheft رو با مثال از شهرداری تریر توضیح بده!",
      deModel:"• Lastenheft (+2,5): Erstellt vom Auftraggeber (z. B. Fachamt der Stadtverwaltung Trier); beschreibt WAS und WOFÜR benötigt wird (z. B. 25 mobile Arbeitsplätze für Außendienst mit 8 Std. Akku).\n• Pflichtenheft (+2,5): Erstellt vom Auftragnehmer (IT-Abteilung / Systemhaus); beschreibt WIE und WOMIT umgesetzt wird (konkrete Hardware-Modelle, VPN, Image, Zeitplan) – nach Freigabe vertraglich verbindlich.\n• Zusammenhang (+1): Pflichtenheft baut auf dem Lastenheft auf.",
      faModel:"Lastenheft = مشتری (WAS & WOFÜR) | Pflichtenheft = تیم IT (WIE & WOMIT) که پس از تایید سند الزام‌آور قرارداده." },
    { id:"lf2op3", tier:1, topic:"Angebotsvergleich & Bezugspreis", pts:6,
      deQ:"Berechnen Sie schrittweise den Bezugspreis für 20 Büro-PCs: Listenpreis 800 €/Stück, 10 % Mengenrabatt, 3 % Skonto, 120 € Frachtkosten gesamt!",
      faQ:"قیمت تمام‌شده خرید (Bezugspreis) برای ۲۰ کامپیوتر (هر عدد ۸۰۰ €، ۱۰٪ Rabatt، ۳٪ Skonto و ۱۲۰ € حمل کل) رو پله‌به‌پله حساب کن!",
      deModel:"1. Listenpreis gesamt: 20 × 800 € = 16.000,00 €\n2. − 10 % Rabatt (1.600,00 €) = Zieleinkaufspreis 14.400,00 €\n3. − 3 % Skonto von 14.400 € (432,00 €) = Bareinkaufspreis 13.968,00 €\n4. + Bezugskosten (120,00 €) = Bezugspreis 14.088,00 €!",
      faModel:"کل لیست: ۱۶.۰۰۰ € ➔ منهای ۱۰٪ (۱.۶۰۰) = ۱۴.۴۰۰ € ➔ منهای ۳٪ (۴۳۲) = ۱۳.۹۶۸ € ➔ به علاوه ۱۲۰ حمل = ۱۴.۰۸۸,۰۰ €!" },
    { id:"lf2op4", tier:1, topic:"Ergonomie & ArbStättV", pts:5,
      deQ:"Nennen Sie fünf ergonomische Regeln für die Einrichtung eines IT-Bildschirmarbeitsplatzes (ArbStättV)!",
      faQ:"۵ قانون ارگونومی برای چیدمان میز کار و مانیتور IT رو بنویس!",
      deModel:"1. Tageslicht/Fenster seitlich (parallel zur Blickrichtung, keine Blendung/Spiegelung).\n2. Sehabstand zum Monitor ca. 50–80 cm.\n3. Oberste Textzeile leicht unterhalb der Augenhöhe (leicht abgesenkter Blick).\n4. Entspiegeltes, flimmerfreies Display & ausreichende Raumbeleuchtung (mindestens 500 Lux nach ASR A3.4).\n5. Sitzhaltung: Ober-/Unterarme und Ober-/Unterschenkel im ca. 90°-Winkel, Füße flach auf dem Boden.",
      faModel:"۱. نور پنجره از پهلو ۲. فاصله ۵۰ تا ۸۰ سانت ۳. خط اول کمی پایین‌تر از خط چشم ۴. صفحه ضدبازتاب و روشنایی حداقل ۵۰۰ لوکس (ASR A3.4) ۵. زاویه ۹۰ درجه آرنج و زانو." },
    { id:"lf2op5", tier:1, topic:"Green IT & Stromkosten", pts:5,
      deQ:"Berechnen Sie die jährlichen Stromkosten für 50 Arbeitsplätze: Leistungsaufnahme 80 W pro Platz, Betrieb 8 Std./Tag an 250 Tagen/Jahr, Strompreis 0,30 €/kWh – und nennen Sie 2 Green-IT-Maßnahmen!",
      faQ:"هزینه برق سالانه ۵۰ میز کار (هر میز ۸۰ وات، روزی ۸ ساعت، ۲۵۰ روز، برق ۰.۳۰ €/kWh) رو حساب کن و ۲ اقدام Green IT بنویس!",
      deModel:"• Strom pro Platz: (80 W ÷ 1.000) × 8 Std. × 250 Tage = 0,08 kW × 2.000 Std. = 160 kWh/Jahr → 160 × 0,30 € = 48,00 €/Platz.\n• Gesamt (50 Plätze): 50 × 48,00 € = 2.400,00 €/Jahr (8.000 kWh).\n• 2 Green-IT-Maßnahmen: Energiesparmodus/automatisches Abschalten, Geräte mit Blauer Engel / TCO Certified / gutem EU-Energielabel (Skala A–G), Virtualisierung/Thin Clients, fachgerechtes Recycling nach ElektroG.",
      faModel:"هر میز: 0.08 kW × 2000h = 160 kWh × 0.30 = 48 € ➔ کل ۵۰ میز = 2.400 € در سال! اقدامات: حالت صرفه‌جویی برق، خرید با نشان Blauer Engel/TCO و مقیاس A–G انرژی اروپا، Thin Client و بازیافت ElektroG." },
    { id:"lf2op6", tier:2, topic:"Nutzwertanalyse (NWA)", pts:5,
      deQ:"Erklären Sie Sinn und Ablauf einer Nutzwertanalyse (NWA) und nennen Sie ein mögliches Risiko bzw. einen Kritikpunkt dieses Verfahrens!",
      faQ:"کاربرد و مراحل Nutzwertanalyse (NWA) رو بنویس و یک عیب/نقد این روش رو بگو!",
      deModel:"• Sinn (+2): Macht neben dem Preis auch qualitative Kriterien (Service, Garantie, Ergonomie, Lieferzeit) objektiv vergleichbar.\n• Ablauf (+2): Kriterien festlegen → Gewichtungen vergeben (Summe = 100 %) → Angebote bewerten → Gewicht × Punkte je Kriterium addieren → höchster Wert gewinnt.\n• Kritikpunkt (+1): Die Wahl der Gewichtungen und Punkte bleibt teilweise subjektiv (Manipulationsrisiko!).",
      faModel:"کاربرد: مقایسه همزمان قیمت و کیفیت. مراحل: معیار ➔ وزن (جمع ۱۰۰٪) ➔ امتیاز ➔ ضرب و جمع. عیب: انتخاب وزن‌ها و امتیازها تا حدی سلیقه‌ای (subjektiv) هست." }
  ],

  FLASHCARDS: [
    {id:"lf2fc1", tier:1, de:"Projektmerkmale (DIN 69901)", fa:"ویژگی‌های یک پروژه", tip:"یکتا (einmalig)، هدف مشخص، محدودیت زمان/بودجه/نیرو، پیچیده (برخلاف کار روتین روزمره!)."},
    {id:"lf2fc2", tier:1, de:"Magisches Dreieck", fa:"مثلث جادویی مدیریت پروژه", tip:"Zeit (زمان) + Kosten (هزینه) + Qualität/Leistung (کیفیت) — هر تغییری بقیه را تحت تاثیر می‌گذارد."},
    {id:"lf2fc3", tier:1, de:"SMART-Regel", fa:"قانون نوشتن اهداف پروژه", tip:"Spezifisch, Messbar, Attraktiv/Akzeptiert, Realistisch, Terminiert."},
    {id:"lf2fc4", tier:1, de:"4 Projektphasen", fa:"۴ فاز کلاسیک پروژه", tip:"۱. Initialisierung ۲. Planung (PSP/Netzplan/Gantt) ۳. Durchführung/Steuerung ۴. Abschluss."},
    {id:"lf2fc5", tier:1, de:"PSP (Projektstrukturplan)", fa:"ساختار شکست پروژه", tip:"شکستن کل پروژه به زیرپروژه‌ها و بسته‌های کاری (Arbeitspakete) — پایه رسم Netzplan و Gantt!"},
    {id:"lf2fc6", tier:1, de:"Meilenstein", fa:"مایل‌استون / نقطه عطف", tip:"نقطه کنترل مهم در پروژه که مدت زمانش همیشه 0 (Dauer = 0) هست!"},
    {id:"lf2fc7", tier:1, de:"Lastenheft (Auftraggeber)", fa:"سند نیازهای مشتری", tip:"مشتری/کارفرما می‌نویسه: WAS & WOFÜR? (چی می‌خوایم و برای چی؟)."},
    {id:"lf2fc8", tier:1, de:"Pflichtenheft (Auftragnehmer)", fa:"سند اجرای فنی مجری IT", tip:"مجری IT می‌نویسه: WIE & WOMIT? (چطوری و با چه سخت‌افزار/نرم‌افزاری اجرا می‌کنیم؟)."},
    {id:"lf2fc9", tier:1, de:"Ist-Analyse vs. Soll-Konzept", fa:"تحلیل وضع موجود در برابر طرح مطلوب", tip:"اول وضع الان رو دقیق ثبت می‌کنیم (Ist)، بعد راه‌حل آینده رو طراحی می‌کنیم (Soll)."},
    {id:"lf2fc10", tier:1, de:"Übergabeprotokoll", fa:"صورت‌جلسه تحویل رسمی", tip:"در پایان پروژه پس از تست موفقیت‌آمیز و آموزش کاربر، توسط هر دو طرف امضا میشه."},
    {id:"lf2fc11", tier:1, de:"Bezugspreis-Kalkulation (AP1)", fa:"فرمول قیمت تمام‌شده خرید", tip:"Listenpreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis!"},
    {id:"lf2fc12", tier:1, de:"Skonto", fa:"تخفیف خوش‌حسابی نقدی", tip:"تخفیف برای پرداخت سریع (مثلاً ۲٪ ظرف ۱۰ روز)؛ همیشه روی Zieleinkaufspreis حساب میشه!"},
    {id:"lf2fc13", tier:1, de:"Nutzwertanalyse (NWA)", fa:"تحلیل ارزش سودمندی", tip:"مقایسه معیارهای کیفی و کمی با وزن (جمع ۱۰۰٪): جمعِ (وزن × امتیاز) ➔ بیشترین امتیاز برنده!"},
    {id:"lf2fc14", tier:1, de:"Ergonomie: Licht & Abstand", fa:"نور و فاصله استاندارد مانیتور", tip:"نور پنجره از پهلو (seitlich) + فاصله ۵۰ تا ۸۰ سانت + خط اول کمی پایین‌تر از سطح چشم."},
    {id:"lf2fc15", tier:1, de:"Ergonomie: 90°-Regel", fa:"قانون ۹۰ درجه نشستن", tip:"زاویه آرنج‌ها و زانوها حدود ۹۰ درجه و کف پاها کامل روی زمین یا زیرپایی."},
    {id:"lf2fc16", tier:1, de:"Stromkosten-Formel (AP1)", fa:"فرمول هزینه برق دستگاه IT", tip:"(Watt ÷ 1000) × Stunden = kWh ➔ kWh × €/kWh = هزینه! (تقسیم بر ۱۰۰۰ یادت نره!)."},
    {id:"lf2fc17", tier:1, de:"Blauer Engel & TCO Certified", fa:"نشان‌های Green IT", tip:"نشان‌های معتبر کم‌مصرفی، ارگونومی، کم‌آلایندگی و قابلیت بازیافت سخت‌افزار."},
    {id:"lf2fc18", tier:1, de:"ElektroG / WEEE", fa:"قانون بازیافت زباله الکترونیکی", tip:"علامت سطل زباله خط‌خورده = تحویل به مراکز بازیافت تخصصی (ممنوعیت زباله خانگی)."},
    {id:"lf2fc19", tier:1, de:"NVMe SSD vs. HDD", fa:"مقایسه حافظه‌ها", tip:"SSD: سریع، بی‌صدا، کم‌مصرف، ضدضربه | HDD: ارزان‌تر به ازای هر ترابایت برای آرشیو حجیم."},
    {id:"lf2fc20", tier:1, de:"Proprietär vs. Open Source", fa:"لایسنس بسته در برابر متن‌باز", tip:"Proprietär = کد بسته (EULA) | Open Source = کد باز (مثل GPL)؛ برای سازمان بزرگ = Volumenlizenz."}
  ],

  generateQuestion: function(mode) {
    const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
    const eur = n => n.toLocaleString("de-DE", { minimumFractionDigits:2, maximumFractionDigits:2 }) + " €";

    const genStrom = () => {
      const watt = pick([50, 80, 100, 120, 150, 200]);
      const hrs = pick([8, 10]);
      const days = pick([200, 250]);
      const price = pick([0.30, 0.35, 0.40]);
      const kwh = (watt / 1000) * hrs * days;
      const cost = +(kwh * price).toFixed(2);
      const raw = [
        { v:cost, ok:true },
        { v:+(cost * 10).toFixed(2), ok:false },
        { v:+(cost / 2).toFixed(2), ok:false },
        { v:+(cost * 2).toFixed(2), ok:false }
      ];
      const sh = shuffle(raw);
      return {
        id:"inf_lf2_"+Math.random().toString(36).slice(2,9), topic:"Green IT Stromkosten (AP1)",
        deQ:`[AP1-Stromkosten] Ein Arbeitsplatz (PC + Monitor) verbraucht ${watt} Watt und läuft ${hrs} Std./Tag an ${days} Arbeitstagen/Jahr. Strompreis: ${price.toFixed(2).replace(".",",")} €/kWh. Wie hoch sind die jährlichen Stromkosten?`,
        faQ:`[محاسبه برق AP1] یک میز کار ${watt} وات مصرف داره، روزی ${hrs} ساعت در ${days} روز سال روشنه (قیمت برق ${price.toFixed(2)} €/kWh). هزینه برق سالانه چقدره؟`,
        options:sh.map(x=>({de:eur(x.v), fa:eur(x.v)})), ans:sh.findIndex(x=>x.ok),
        deExp:`(${watt} W ÷ 1.000) × (${hrs} × ${days} Std.) = ${kwh} kWh × ${price.toFixed(2).replace(".",",")} € = ${eur(cost)}.`,
        faExp:`اول وات تقسیم بر ۱۰۰۰ = <strong>${watt/1000} kW</strong> ➔ ضربدر ${hrs*days} ساعت = <strong>${kwh} kWh</strong> ➔ ضربدر ${price.toFixed(2)} € = <strong>${eur(cost)}</strong>!`,
        trapNote:"حتماً حواست به تبدیل وات به کیلووات (÷ ۱۰۰۰) و جای اعشار باشه!",
        hook:"(Watt ÷ 1000) × ساعات کل × قیمت برق!"
      };
    };

    const genBezug = () => {
      const lp = pick([1000, 2000, 4000, 5000]);
      const rab = pick([10, 15, 20]);
      const sko = pick([2, 3]);
      const vers = pick([20, 35, 50, 60]);
      const ziel = lp * (1 - rab / 100);
      const bar = +(ziel * (1 - sko / 100)).toFixed(2);
      const bez = +(bar + vers).toFixed(2);
      const wrongSumPct = +(lp * (1 - (rab + sko) / 100) + vers).toFixed(2);
      const valSet = new Set([bez, wrongSumPct, bar, +(ziel + vers).toFixed(2)]);
      let step = 15;
      while (valSet.size < 4) { valSet.add(+(bez + step).toFixed(2)); step += 15; }
      const vals = shuffle([...valSet].slice(0, 4));
      const opts = vals.map(v => ({ de:eur(v), fa:eur(v) }));
      return {
        id:"inf_lf2_"+Math.random().toString(36).slice(2,9), topic:"Bezugspreis-Kalkulation (AP1)",
        deQ:`[AP1-Bezugspreis] Listenpreis = ${eur(lp)}, Rabatt = ${rab} %, Skonto = ${sko} %, Versandkosten = ${eur(vers)}. Wie hoch ist der genaue Bezugspreis?`,
        faQ:`[محاسبه Bezugspreis] قیمت لیست ${eur(lp)}، تخفیف ${rab}٪ Rabatt، تخفیف ${sko}٪ Skonto و هزینه ارسال ${eur(vers)}. قیمت تمام‌شده چقدره؟`,
        options:opts, ans:vals.indexOf(bez),
        deExp:`${eur(lp)} − ${rab}% = ${eur(ziel)} (Ziel) | − ${sko}% = ${eur(bar)} (Bar) | + ${eur(vers)} = ${eur(bez)}!`,
        faExp:`پله‌به‌پله: بعد از ${rab}٪ Rabatt میشه ${eur(ziel)} ➔ بعد از ${sko}٪ Skonto میشه ${eur(bar)} ➔ به علاوه ${eur(vers)} ارسال = <strong>${eur(bez)}</strong>!`,
        trapNote:`اگه ${eur(wrongSumPct)} زدی، یعنی اشتباهی درصد Rabatt و Skonto رو با هم جمع زدی!`,
        hook:"Listen − Rabatt = Ziel − Skonto = Bar + Versand = Bezugspreis!"
      };
    };

    const genNWA = () => {
      const w1 = 50, w2 = 30, w3 = 20;
      const p1 = randInt(5, 10), p2 = randInt(4, 10), p3 = randInt(3, 10);
      const res = +((w1*p1 + w2*p2 + w3*p3) / 100).toFixed(2);
      const avg = +((p1 + p2 + p3) / 3).toFixed(2);
      const valSet = new Set([res]);
      if (avg !== res) valSet.add(avg);
      valSet.add(+(res + 0.8).toFixed(2));
      valSet.add(+(Math.max(1, res - 0.7)).toFixed(2));
      let delta = 0.4;
      while (valSet.size < 4) { valSet.add(+(res + delta).toFixed(2)); delta += 0.35; }
      const vals = shuffle([...valSet].slice(0, 4));
      const opts = vals.map(v => ({ de:`${v.toFixed(2).replace(".",",")} Punkte`, fa:`${v.toFixed(2)} امتیاز` }));
      return {
        id:"inf_lf2_"+Math.random().toString(36).slice(2,9), topic:"Nutzwertanalyse (NWA)",
        deQ:"[NWA-Rechnen] Berechnen Sie anhand der Tabelle den gewichteten Gesamtnutzwert des Anbieters!",
        deTable:{ headers:["Kriterium","Gewichtung","Punkte"], rows:[["Preis","50 %",String(p1)],["Service / Garantie","30 %",String(p2)],["Green IT","20 %",String(p3)]] },
        faQ:`[محاسبه NWA] از روی جدول بالا، امتیاز کل وزن‌دار فروشنده چنده؟`,
        options:opts, ans:vals.indexOf(res),
        deExp:`0,5×${p1} (${(0.5*p1).toFixed(1)}) + 0,3×${p2} (${(0.3*p2).toFixed(1)}) + 0,2×${p3} (${(0.2*p3).toFixed(1)}) = ${res.toFixed(2).replace(".",",")} Punkte.`,
        faExp:`هر امتیاز ضربدر وزنش و جمع کل = <strong>${res.toFixed(2)} امتیاز</strong>!`,
        trapNote:"میانگین ساده غلطه — حتماً هر امتیاز رو در درصد وزنش ضرب کن!",
        hook:"NWA = (0,5×P1) + (0,3×P2) + (0,2×P3)!"
      };
    };

    const genHeft = () => {
      const items = [
        {t:"„Die neue Software muss 500 Benutzer gleichzeitig unterstützen und DSGVO-konform sein.“ (Kundenwunsch)", k:"last", fa:"درخواست مشتری درباره اینکه نرم‌افزار چی باید داشته باشه (WAS)"},
        {t:"„Wir realisieren die Datenbank auf einem redundanten PostgreSQL-16-Cluster mit täglichem verschlüsseltem Backup.“ (IT-Konzept)", k:"pfl", fa:"طرح فنی تیم IT درباره اینکه چطوری پیاده‌سازی می‌کنه (WIE)"},
        {t:"„Bestandsaufnahme: Aktuell laufen 40 PCs mit 4 GB RAM, HDD und abgelaufenem Betriebssystem.“", k:"ist", fa:"بررسی و ثبت وضعیت فعلی سیستم‌های قدیمی"},
        {t:"„Beide Parteien bestätigen, dass alle 40 Arbeitsplätze fehlerfrei getestet und die Mitarbeiter eingewiesen wurden.“", k:"ueb", fa:"تایید رسمی تحویل نهایی و تست کامل توسط دو طرف"}
      ];
      const it = pick(items);
      const pool = [
        {k:"last", de:"Lastenheft (Auftraggeber: WAS & WOFÜR?)", fa:"Lastenheft (کارفرما/مشتری: چی و برای چی؟)"},
        {k:"pfl", de:"Pflichtenheft (Auftragnehmer: WIE & WOMIT?)", fa:"Pflichtenheft (مجری IT: چطور و با چی؟)"},
        {k:"ist", de:"Ist-Analyse (Aufnahme des aktuellen Zustands)", fa:"Ist-Analyse (تحلیل وضعیت فعلی)"},
        {k:"ueb", de:"Übergabeprotokoll (offizielle Abnahme am Projektende)", fa:"Übergabeprotokoll (صورت‌جلسه تحویل نهایی)"}
      ];
      const sh = shuffle(pool);
      return {
        id:"inf_lf2_"+Math.random().toString(36).slice(2,9), topic:"Projektdokumente (AP1)",
        deQ:`[Projektdokumente] In welches Dokument gehört folgender Textauszug: ${it.t}?`,
        faQ:`[اسناد پروژه] این متن مربوط به کدام سند پروژه‌ست؟ (${it.fa})`,
        options:sh.map(x=>({de:x.de,fa:x.fa})), ans:sh.findIndex(x=>x.k===it.k),
        deExp:`Zugehöriges Dokument: ${pool.find(p=>p.k===it.k).de}.`,
        faExp:`این متن دقیقاً متعلق به <strong>${pool.find(p=>p.k===it.k).fa}</strong> هست.`,
        trapNote:"کلیدواژه طلایی: مشتری و WAS = Lastenheft | تکنولوژی دقیق و WIE = Pflichtenheft!",
        hook:"وضع فعلی=Ist | نیاز مشتری=Lastenheft | اجرا=Pflichtenheft | تحویل=Übergabeprotokoll!"
      };
    };

    const list = mode === "calc" ? [genStrom, genBezug, genNWA] : [genStrom, genBezug, genNWA, genHeft];
    return pick(list)();
  }
});
// END OF course_lf02_full.js