// Course 2: Complete LF1 & SkWil Archive (Organigramm, Grundfunktionen, IT-Software, Vollmachten, Kartellrecht, Präsentation — Stand 2026)
// 100% Backward Compatible with LF1_SkWil_Backup.json (id: "lf1_full", mc1..mc65, cl1..cl16, op1..op10 preserved!)
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "lf1_full",
  shortTitle: "📦 بسته کامل LF1 & SkWil (آرشیو کامل)",
  title: "📦 بسته جامع LF1 & SkWil (ساختار، IT، اختیارات، کارتل، ارائه + پیشرفت قبلی تو)",
  icon: "📦",
  badge: "🔵 آرشیو کامل ۶۵ تستی (به‌روز ۲۰۲۶)",
  isPriority: false,
  desc: "تمام مباحث تکمیلی LF1 و SkWil (ساختار سازمانی، کارکردهای پایه، نرم‌افزارهای ERP/CRM/DMS، اختیارات Prokura/i.V.، کارتل، ورشکستگی و اصول ارائه DeKomm) — پیشرفت قبلی و کل IDهای بکاپ اینجا کاملاً حفظ شده‌اند.",

  CHEAT_SHEET_HTML: `
    <h2>📋 خلاصه تک‌صفحه‌ای بسته کامل LF1 &amp; SkWil (آرشیو — به‌روز ۲۰۲۶)</h2>
    <div class="table-wrap">
      <table class="cheat-table">
        <tr><th style="width:24%;">موضوع</th><th>نکات کلیدی سر جلسه امتحان</th></tr>
        <tr>
          <td><strong>Prokura (ppa.) vs. i. V.</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>Prokura (§§ 48–53 HGB):</strong> ثبت در HR، امضا <code>ppa.</code>، حق وام/استخدام/دادگاه دارد؛ <u>فروش/رهن ملک، امضای ترازنامه، بستن شرکت و دادن Prokura ممنوع</u>.</li>
              <li><strong>Handlungsvollmacht (§ 54 HGB):</strong> بدون ثبت در HR، امضا <code>i. V.</code>، بدون مجوز ویژه حق وام و دادگاه ندارد.</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>ساختار سازمانی</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>Einlinie:</strong> ۱ رئیس، شفاف ولی مسیر اداری طولانی.</li>
              <li><strong>Stablinie (شهرداری تریر):</strong> واحد مشاور (Stabsstelle) <u>بدون Weisungsbefugnis</u>.</li>
              <li><strong>Mehrlinie / Matrix:</strong> دو رئیس (بخش = disziplinarisch، پروژه = fachlich) ➔ ریسک تضاد قدرت.</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>مواد و عوامل تولید</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>Rohstoffe:</strong> بدنه اصلی (فلز/شیشه) | <strong>Hilfsstoffe:</strong> فرعی ولی داخل محصول (پیچ/چسب).</li>
              <li><strong>Betriebsstoffe:</strong> خارج از محصول (برق/آب/روغن — تله IHK: جزو <strong>Werkstoffe</strong> است نه Betriebsmittel!).</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>اصل اقتصادی</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>Minimalprinzip:</strong> هدف ثابت + کمترین هزینه ممکن.</li>
              <li><strong>Maximalprinzip:</strong> بودجه/منبع ثابت + بیشترین نتیجه ممکن.</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>نرم‌افزار IT</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>ERP</strong> = کل منابع (SAP) | <strong>CRM</strong> = مشتری | <strong>SCM</strong> = کل زنجیره | <strong>SRM</strong> = تامین‌کننده.</li>
              <li><strong>DMS</strong> = اسناد دیجیتال (E-Akte) | <strong>PPS</strong> = تولید | <strong>BI</strong> = Data Mining &amp; Reports.</li>
            </ul>
          </td>
        </tr>
        <tr>
          <td><strong>ارائه BBS GuT (به‌روز ۲۰۲۶)</strong></td>
          <td>
            <ul class="clean-list">
              <li><strong>بارم:</strong> ۷۰ محتوا (شامل ۱۰ تعامل) + ۱۵ اجرا + ۱۵ اسلاید/زمان | نمره ۱ از <strong>۹۰ امتیاز</strong>.</li>
              <li><strong>قوانین:</strong> Handout بعد از ارائه؛ عکس با مجوز Creative Commons؛ Win11 Video-Editor قدیمی حداکثر 1080p بدون 4K (<strong>آپدیت ۲۰۲۶:</strong> در ویندوز ۱۱ جدید با <strong>Microsoft Clipchamp</strong> جایگزین شده است).</li>
            </ul>
          </td>
        </tr>
      </table>
    </div>
  `,

  LEARN_MODULES: [
    {
      id: "fl1",
      title: "۱. اختیارات تجاری: Prokura (ppa.) در برابر Handlungsvollmacht (i. V.) 🔴",
      blocks: [
        { h: "فرق دو اختیار بزرگ در شرکت‌های آلمانی", p: "<ul class='clean-list'><li><span class='chip'>Prokura (§§ 48–53 HGB)</span>: ثبت در دفتر تجاری (HR)، امضا با <strong>ppa.</strong>، اجازه تقریباً همه کارهای تجاری (حتی گرفتن وام و استخدام) <u>جز</u> فروش/رهن ملک بدون مجوز خاص، امضای ترازنامه سالانه، بستن شرکت و دادن Prokura به نفر دیگر.</li><li><span class='chip'>Handlungsvollmacht (§ 54 HGB)</span>: در ۳ سطح (General-, Art-, Einzelvollmacht)، <strong>بدون ثبت در HR</strong>، امضا با <strong>i. V.</strong>، بدون مجوز خاص حق گرفتن وام بانکی و دعوای دادگاهی ندارد.</li></ul>" }
      ],
      simpleAlt: "تصور کن رئیس شرکت ۲ ماه مسافرت می‌رود. اگر به معاونش «کارت طلایی» بدهد که حتی بتواند از بانک وام بگیرد و کارمند استخدام کند، می‌شود <strong>Prokura (ppa.)</strong> (ولی هنوز حق ندارد ساختمان شرکت را بفروشد). اگر فقط به کارمند خرید بگوید «فقط تا ۵ هزار یورو مانیتور بخر»، می‌شود <strong>Handlungsvollmacht (i. V.)</strong>.",
      storyAlt: "تله امتحان: هر وقت دیدی یک کارمند با امضای <code>i. V.</code> رفته بانک وام گرفته ➔ قراردادش بدون مجوز ویژه <strong>نامعتبر است</strong>! اما اگر <code>ppa.</code> رفته وام گرفته ➔ <strong>معتبر است</strong>."
    },
    {
      id: "fl2",
      title: "۲. ساختار سازمانی (Organigramm) و Stelle در برابر Instanz 🔴",
      blocks: [
        { h: "۴ سیستم رهبری + ساختار شهرداری تریر", p: "<ul class='clean-list'><li><span class='chip'>Stelle</span> = جایگاه کاری | <span class='chip'>Instanz</span> = جایگاهی که <strong>حق دستور دادن (<span class='chip'>Weisungsbefugnis</span>)</strong> دارد.</li><li><span class='chip'>Einliniensystem</span>: هر کارمند دقیقاً ۱ رئیس ➔ شفاف ولی کند.</li><li><span class='chip'>Stabliniensystem</span> (دقیقاً <strong>Stadtverwaltung Trier</strong>): واحد مشاور (<span class='chip'>Stabsstelle</span> مثل Datenschutz) کمک می‌کند ولی <strong>keine Weisungsbefugnis</strong> دارد.</li><li><span class='chip'>Matrixorganisation</span>: دو رئیس هم‌سطح — مدیر بخش (<strong>disziplinarisch</strong>: مرخصی/ارزیابی) + مدیر پروژه (<strong>fachlich</strong>: کار پروژه).</li></ul>" }
      ],
      simpleAlt: "فرق Stabsstelle با رئیس خیلی ساده است: مشاور حقوقی یا مسئول حفاظت داده (Stabsstelle) مثل کمک‌راننده با نقشه کنار رئیس می‌نشیند و مشورت می‌دهد، ولی خودش حق ندارد فرمان را بگیرد و به کارمندان دستور بدهد.",
      storyAlt: "تله ماتریس: بزرگ‌ترین عیب Matrixorganisation درگیری صلاحیت بین مدیر بخش و مدیر پروژه و فشار روی کارمند بین دو رئیس است."
    },
    {
      id: "fl3",
      title: "۳. کارکردهای پایه (ویدیوهای جسیکا)، مواد تولیدی و نرم‌افزارهای IT 🔴",
      blocks: [
        { h: "۴ مرحله کارخانه + Roh/Hilfs/Betriebsstoffe + اصل اقتصادی", p: "<ul class='clean-list'><li><strong>ترتیب:</strong> Planung ➔ ۱. Finanzierung (داخلی vs خارجی) ➔ ۲. Beschaffung (انبار «سرمایه مرده» vs Just-in-Time) ➔ ۳. Produktion (صنعت/کشاورزی/دستی/معدن؛ <strong>تجارت تولید نمی‌کند</strong>) ➔ ۴. Absatz/Vertrieb.</li><li><strong>مواد:</strong> <span class='chip'>Rohstoffe</span> (بدنه اصلی) | <span class='chip'>Hilfsstoffe</span> (پیچ/چسب داخل محصول) | <span class='chip'>Betriebsstoffe</span> (برق/آب/روغن خارج از محصول — تله IHK: جزو <strong>Werkstoffe</strong> است!).</li><li><strong>نرم‌افزارها:</strong> ERP (کل منابع)، CRM (مشتری)، SCM (کل زنجیره)، SRM (تامین‌کننده)، DMS (اسناد)، PPS (تولید)، BI (گزارش/Data Mining).</li></ul>" }
      ],
      simpleAlt: "برای تفکیک <strong>Minimalprinzip</strong> و <strong>Maximalprinzip</strong> فقط ببین «چی ثابت است؟»: اگر <strong>هدف ثابت است</strong> (۳۰ لپ‌تاپ با ارزان‌ترین قیمت) ➔ <strong>Minimal</strong>. اگر <strong>پول ثابت است</strong> (۱۵ هزار یورو برای بهترین سرور ممکن) ➔ <strong>Maximal</strong>.",
      storyAlt: "تفاوت انواع تولید: در <strong>Serienfertigung</strong> دستگاه برای هر سری دوباره تنظیم می‌شود (مبل/ماشین). در <strong>Sortenfertigung</strong> روی همان خط و ماده خام چند مدل می‌زنند (ورق فلزی با ضخامت مختلف یا نوشیدنی). در <strong>Massenfertigung</strong> سال‌ها یک چیز یکسان می‌زنند (میخ/کاغذ)."
    },
    {
      id: "fl4",
      title: "۴. مدل پورتر، تعارض اهداف، کارتل و ورشکستگی 🟡",
      blocks: [
        { h: "پورتر، کارتل ممنوع/مجاز و ورشکستگی", p: "<ul class='clean-list'><li><strong>پورتر:</strong> فعالیت‌های <strong>Primär</strong> (لجستیک ورودی، تولید، بازاریابی، لجستیک خروجی، خدمات) در برابر <strong>Unterstützend</strong> (زیرساخت، منابع انسانی، <strong>توسعه فناوری/IT</strong>، خرید).</li><li><strong>کارتل:</strong> تبانی قیمت/مقدار/منطقه/تولید ممنوع است؛ استثنا § 2 GWB (بهره‌وری + نفع مشتری + رقابت زنده + شروط ضروری).</li><li><strong>ادغام:</strong> Konzern (حقوقی مستقل) | Holding (فقط سهام‌داری) | Trust/Fusion (ادغام کامل).</li><li><strong>ورشکستگی:</strong> دادگاه <strong>Amtsgericht</strong> یک <strong>Insolvenzverwalter</strong> تعیین می‌کند برای نجات شرکت و شغل‌ها (Sanierung / Schutzschirmverfahren).</li></ul>" }
      ],
      simpleAlt: "در آلمان ورشکستگی یعنی «آژیر نجات»: دادگاه اول سعی می‌کند با Insolvenzplan یا چتر حمایتی (Schutzschirmverfahren) شرکت را زنده نگه دارد تا کارمندان بیکار نشوند.",
      storyAlt: "رابطه اهداف: اگر مصرف برق شرکت را کم کنی هم محیط‌زیست سود می‌برد هم پول کمتر می‌دهی = <strong>komplementär</strong>. ولی اگر فیلتر ۱۰۰ هزار یورویی بخری، سود امسال کم می‌شود = <strong>Zielkonflikt (konkurrierend)</strong>."
    },
    {
      id: "fl5",
      title: "۵. ارائه حرفه‌ای (DeKomm)، برگه BBS GuT و ابزارهای ۲۰۲۶ 🔵",
      blocks: [
        { h: "نکات امتحانی ارائه و ابزارها", p: "<ul class='clean-list'><li><strong>برگه BBS GuT:</strong> ۷۰ محتوا (شامل ۱۰ تعامل) + ۱۵ اجرا + ۱۵ اسلاید/زمان؛ نمره ۱ از ۹۰.</li><li><strong>DeKomm:</strong> سخنرانی آزاد با Moderationskarten (کلیدواژه)، افت تمرکز بعد ۵–۱۰ دقیقه، پخش <strong>Handout بعد از ارائه</strong>.</li><li><strong>پاورپوینت:</strong> اسلاید ۲ = Gliederung، بولت‌پوینت کوتاه، عدد بزرگ روی اسلاید، عکس با تیک <strong>Nur Creative Commons</strong>، تغییر اندازه عکس فقط از گوشه‌ها.</li><li><strong>تدوین ویدیو و Prezi (آپدیت ۲۰۲۶):</strong> Win11 Video-Editor کلاسیک رایگان با Storyboard و خروجی max 1080p (بدون 4K) بود که در نسخه‌های جدید ویندوز ۱۱ جای خود را به <strong>Microsoft Clipchamp</strong> داده است. <strong>Prezi:</strong> بوم زوم‌شونده غیرخطی.</li></ul>" }
      ],
      simpleAlt: "قانون طلایی پاورپوینت: اسلاید قرار است کمکت کند نه اینکه جای تو حرف بزند! اگر از روی اسلاید بخوانی یا عکس را از کناره‌ها بکشی که کج شود، نمره کم می‌شود.",
      storyAlt: "اگر کلاس بعد از ۷ دقیقه خسته شد، با یک سوال ساده یا مثال کوتاه هم توجه را برمی‌گردانی هم ۱۰ امتیاز تعامل را می‌گیری."
    }
  ],

  MC_QUESTIONS: [
    // mc1..mc44 keep exact original ans indices for 100% compatibility with LF1_SkWil_Backup.json!
    { id:"mc1", tier:1, topic:"Rechtsformen",
      deQ:"Welche Aussage zur Haftung der Gesellschafter in einer Offenen Handelsgesellschaft (OHG) gegenüber Gläubigern ist rechtlich zutreffend?",
      faQ:"کدام جمله درباره مسئولیت بدهی شرکای OHG در برابر طلبکاران درسته؟",
      options:[
        {de:"Alle Gesellschafter haften unmittelbar, unbeschränkt (auch mit ihrem Privatvermögen) und solidarisch für die Gesamtschulden.", fa:"همه شرکا مستقیم، نامحدود (حتی با دارایی شخصی) و تضامنی مسئول کل بدهی‌ها هستند."},
        {de:"Nur der geschäftsführende Gesellschafter haftet unbeschränkt privat, alle übrigen nur in Höhe ihrer Einlage.", fa:"فقط شریک مدیر با مال شخصی مسئول است و بقیه فقط به اندازه سرمایه‌شان."},
        {de:"Die Haftung der Gesellschafter ist kraft Gesetzes auf das eingezahlte Mindeststammkapital von 25.000 € beschränkt.", fa:"مسئولیت شرکا به حداقل ۲۵ هزار یورو سرمایه محدود می‌شود."},
        {de:"Jeder Gesellschafter haftet gegenüber Gläubigern grundsätzlich nur anteilig entsprechend seiner prozentualen Kapitaleinlage.", fa:"هر شریک فقط به نسبت درصد سرمایه خودش پاسخگوی طلبکاران است."}
      ], ans:0,
      deExp:"§ 126 HGB: OHG-Haftung ist unmittelbar, unbeschränkt (Privatvermögen) und solidarisch.",
      faExp:"در OHG طلبکار می‌تونه کل بدهی شرکت رو مستقیم از یک شریک بگیره (solidarisch) و حتی بره سراغ دارایی شخصیش!",
      trapNote:"مسئولیت در OHG درصدی نیست (گزینه ۴ غلطه) بلکه تضامنی (solidarisch) هست!",
      hook:"OHG = U-U-S (Unmittelbar, Unbeschränkt, Solidarisch)!" },

    { id:"mc2", tier:1, topic:"Rechtsformen",
      deQ:"Welche Rechte und Pflichten kennzeichnen die Rechtsstellung eines Kommanditisten in einer Kommanditgesellschaft (KG)?",
      faQ:"کدام حقوق و وظایف مربوط به شریک Kommanditist در شرکت KG هست؟",
      options:[
        {de:"Er ist zur alleinigen Geschäftsführung und Außenvertretung berechtigt und haftet unbeschränkt mit seinem Privatvermögen.", fa:"تنها مدیر شرکت است و با کل دارایی شخصی‌اش نامحدود مسئول است."},
        {de:"Er haftet beschränkt in Höhe seiner Einlage, ist von der Geschäftsführung ausgeschlossen, hat aber Kontroll- und Widerspruchsrechte bei außergewöhnlichen Geschäften.", fa:"مسئولیتش محدود به سرمایه‌اش است، مدیریت روزمره ندارد، اما حق کنترل و اعتراض در کارهای غیرعادی را دارد."},
        {de:"Er haftet beschränkt in Höhe seiner Einlage, darf aber gleichberechtigt neben dem Komplementär alle laufenden Geschäfte abschließen.", fa:"مسئولیتش محدود است ولی هم‌سطح Komplementär می‌تواند همه قراردادهای روزمره را ببندد."},
        {de:"Er bleibt nach außen rechtlich unerkennbar, wird nicht im Handelsregister eingetragen und erhält keine Kontrollrechte.", fa:"در بیرون کاملاً مخفی می‌ماند، ثبت تجاری ندارد و هیچ حق کنترلی ندارد."}
      ], ans:1,
      deExp:"Kommanditist = Teilhafter (Einlage), keine Geschäftsführung, aber Kontroll- und Widerspruchsrecht bei außergewöhnlichen Geschäften.",
      faExp:"Kommanditist فقط سرمایه‌گذاره (مسئولیت محدود به Einlage)، مدیریت روزمره نداره اما حق نظارت و اعتراض تو کارهای غیرعادی رو داره.",
      trapNote:"شریک کاملاً مخفی بدون ثبت تجاری (گزینه ۴) اسمش Stiller Gesellschafter هست نه Kommanditist!",
      hook:"Komplementär = مدیر و ضامن کامل | Kommanditist = سرمایه‌گذار محدود + حق کنترل!" },

    { id:"mc3", tier:1, topic:"Rechtsformen",
      deQ:"Aus welchem Hauptgrund wählen mittelständische Unternehmen häufig die Rechtsform der GmbH & Co. KG?",
      faQ:"دلیل اصلی انتخاب GmbH & Co. KG در شرکت‌های متوسط آلمان چیه؟",
      options:[
        {de:"Weil für die Gründung kein Mindestkapital erforderlich ist und die Eintragung ins Handelsregister vollständig entfällt.", fa:"چون هیچ سرمایه‌ای لازم نیست و ثبت تجاری هم ندارد."},
        {de:"Weil eine GmbH als Komplementär haftet (keine natürliche Person haftet privat) und die Gesellschaft steuerlich eine Personengesellschaft bleibt.", fa:"چون یک GmbH نقش Komplementär را می‌گیرد (هیچ آدمی با مال شخصی ضامن نیست) و از نظر مالیاتی هنوز Personengesellschaft می‌ماند."},
        {de:"Weil diese Mischform bei Banken grundsätzlich eine deutlich höhere Kreditwürdigkeit besitzt als eine klassische OHG.", fa:"چون پیش بانک‌ها اعتبار وام‌گیری خیلی بیشتری نسبت به OHG دارد."},
        {de:"Weil sie als Kapitalgesellschaft gilt und ohne Hauptversammlung Aktien an der Börse ausgeben darf.", fa:"چون شرکت سرمایه‌ای است و می‌تواند در بورس سهام بفروشد."}
      ], ans:1,
      deExp:"GmbH haftet als Komplementär beschränkt; steuerlich Personengesellschaft (keine Körperschaftsteuer).",
      faExp:"هم مال شخصی مالک‌ها در امانه، هم مالیات شرکتی (Körperschaftsteuer) نمیدن! فقط اعتبار بانکیش از OHG کمتره.",
      trapNote:"اعتبار بانکی OHG از GmbH & Co. KG بیشتره نه کمتر!",
      hook:"GmbH & Co. KG = امنیت مال شخصی + مالیات Personengesellschaft!" },

    { id:"mc4", tier:1, topic:"Rechtsformen",
      deQ:"Welche gesetzliche Mindestkapital-Vorschrift gilt für die Gründung einer regulären GmbH bzw. einer Aktiengesellschaft (AG)?",
      faQ:"حداقل سرمایه قانونی و اسم دقیقش برای GmbH و AG چیه؟",
      options:[
        {de:"GmbH: mindestens 50.000 € Grundkapital | AG: mindestens 25.000 € Stammkapital.", fa:"GmbH: ۵۰ هزار Grundkapital | AG: ۲۵ هزار Stammkapital."},
        {de:"GmbH: mindestens 25.000 € Stammkapital (§ 5 GmbHG) | AG: mindestens 50.000 € Grundkapital (§ 7 AktG).", fa:"GmbH: حداقل ۲۵.۰۰۰ € Stammkapital | AG: حداقل ۵۰.۰۰۰ € Grundkapital."},
        {de:"GmbH: mindestens 1 € Stammkapital ohne Rücklagenpflicht | AG: mindestens 25.000 € Grundkapital.", fa:"GmbH: ۱ یورو | AG: ۲۵ هزار یورو."},
        {de:"GmbH: mindestens 25.000 € Grundkapital | AG: mindestens 100.000 € Stammkapital.", fa:"GmbH: ۲۵ هزار Grundkapital | AG: ۱۰۰ هزار Stammkapital."}
      ], ans:1,
      deExp:"GmbH = mind. 25.000 € Stammkapital (§ 5 GmbHG). AG = mind. 50.000 € Grundkapital (§ 7 AktG).",
      faExp:"حواست به جفت عدد و اسم باشه: <strong>GmbH = ۲۵ هزار Stammkapital</strong> و <strong>AG = ۵۰ هزار Grundkapital</strong>!",
      trapNote:"گزینه ۴ هم اسم‌ها رو برعکس کرده هم سرمایه AG رو ۱۰۰ هزار نوشته (درستش ۵۰ هزاره)!",
      hook:"GmbH = 25k Stamm | AG = 50k Grund!" },

    { id:"mc5", tier:1, topic:"Rechtsformen",
      deQ:"Welche gesetzliche Regelung gilt für die Unternehmergesellschaft – UG (haftungsbeschränkt)?",
      faQ:"قانون دقیق درباره شرکت UG (haftungsbeschränkt) چیه؟",
      options:[
        {de:"Die Gesellschafter haften unbeschränkt mit ihrem Privatvermögen, bis das Stammkapital 25.000 € erreicht hat.", fa:"شرکا تا رسیدن به ۲۵ هزار یورو با مال شخصی نامحدود مسئول‌اند."},
        {de:"Sie kann ab 1 € Stammkapital gegründet werden, muss aber jährlich 25 % des Jahresgewinns als Rücklage ansparen, bis 25.000 € erreicht sind.", fa:"از ۱ یورو ممکن است ولی هر سال باید ۲۵٪ سود را ذخیره کند تا به ۲۵.۰۰۰ € برسد."},
        {de:"Sie erfordert mindestens drei Gründungsgesellschafter und schließt externe Geschäftsführer aus.", fa:"حداقل ۳ موسس می‌خواهد و مدیر خارجی مجاز نیست."},
        {de:"Sie wird als Personengesellschaft in Abteilung A ohne notariellen Vertrag eingetragen.", fa:"شرکت شخصی در HRA بدون محضر است."}
      ], ans:1,
      deExp:"§ 5a GmbHG: UG (haftungsbeschränkt) ab 1 €, beschränkte Haftung, 25 % Rücklagenpflicht bis 25.000 €.",
      faExp:"UG از روز اول مسئولیتش محدوده (گول غلط تایپی تیتر جزوه رو نخور!)، فقط سالانه ۲۵٪ سود رو باید پس‌انداز کنه.",
      trapNote:"UG مسئولیتش محدوده، نه نامحدود!",
      hook:"UG = ۱ یورو + ذخیره ۲۵٪ سود هر سال!" },

    { id:"mc6", tier:1, topic:"Rechtsformen",
      deQ:"Wie ist das rechtliche Verhältnis der drei Pflichtorgane einer Aktiengesellschaft (AG) geregelt?",
      faQ:"رابطه سه رکن اجباری شرکت سهامی (AG) چطوره؟",
      options:[
        {de:"Die Hauptversammlung bestellt direkt den Vorstand; der Vorstand wählt den Aufsichtsrat.", fa:"مجمع مستقیم هیئت مدیره را تعیین و هیئت مدیره ناظر را انتخاب می‌کند."},
        {de:"Die Hauptversammlung wählt den Aufsichtsrat; der Aufsichtsrat bestellt und überwacht den Vorstand; der Vorstand führt die Geschäfte.", fa:"مجمع عمومی هیئت نظارت را انتخاب می‌کند؛ هیئت نظارت هیئت مدیره را منصوب و کنترل می‌کند؛ هیئت مدیره شرکت را اداره می‌کند."},
        {de:"Der Aufsichtsrat führt das operative Tagesgeschäft, während der Vorstand nur die Dividende beschließt.", fa:"هیئت نظارت کار روزمره را می‌کند و هیئت مدیره فقط سود سهام را تصویب می‌کند."},
        {de:"Der Aufsichtsrat ist in einer AG optional und erst ab mehr als 500 Beschäftigten vorgeschrieben.", fa:"هیئت نظارت در AG اختیاری است و فقط بالای ۵۰۰ کارمند لازم است."}
      ], ans:1,
      deExp:"Hauptversammlung → Aufsichtsrat → Vorstand (alle 3 immer Pflicht in der AG).",
      faExp:"در AG هر سه رکن همیشه اجباری‌اند: مجمع ➔ ناظر ➔ مدیر اجرایی.",
      trapNote:"شرط ۵۰۰ کارمند فقط برای GmbH هست نه AG!",
      hook:"AG = HV ➔ AR ➔ Vorstand!" },

    { id:"mc7", tier:1, topic:"Rechtsformen",
      deQ:"Welche rechtliche Wirkung besitzt eine „Sperrminorität“ in der Hauptversammlung einer AG?",
      faQ:"اثر قانونی «Sperrminorität» در مجمع AG چیه؟",
      options:[
        {de:"Mit mehr als 50 % der Stimmen kann ein Aktionär sämtliche Satzungsänderungen allein beschließen.", fa:"با بالای ۵۰٪ می‌توان هر تغییر اساسنامه‌ای را تنها تصویب کرد."},
        {de:"Mit mehr als 25 % der Stimmen kann man Beschlüsse blockieren, die eine qualifizierte Mehrheit (> 75 %) erfordern.", fa:"با بیش از ۲۵٪ آرا می‌توان جلوی مصوباتی را گرفت که به اکثریت ویژه (بالای ۷۵٪) نیاز دارند."},
        {de:"Mit mindestens 10 % der Aktien darf man den Vorstand fristlos abberufen.", fa:"با ۱۰٪ سهام می‌توان هیئت مدیره را فوری عزل کرد."},
        {de:"Mit genau 75 % der Stimmen entfällt automatisch das Bezugsrecht aller Altaktionäre.", fa:"با ۷۵٪ حق تقدم سهامداران قدیمی خودکار حذف می‌شود."}
      ], ans:1,
      deExp:"Wichtige Beschlüsse brauchen > 75 %. Mit > 25 % blockiert man diese (Sperrminorität).",
      faExp:"وقتی بالای ۲۵٪ رای داری و مخالف باشی، بقیه دیگه نمی‌تونن به ۷۵٪ برسن!",
      trapNote:"عادی >50%، حساس >75%، مسدودکننده >25%.",
      hook:"Sperrminorität = بالای ۲۵٪ (جلوی ۷۵٪ رو می‌گیره)!" },

    { id:"mc8", tier:1, topic:"Rechtsformen",
      deQ:"Unter welcher Voraussetzung ist ein Aufsichtsrat in einer GmbH gesetzlich vorgeschrieben?",
      faQ:"چه زمانی در GmbH داشتن هیئت نظارت (Aufsichtsrat) اجباری میشه؟",
      options:[
        {de:"Bereits ab der Eintragung der GmbH unabhängig von der Mitarbeiterzahl.", fa:"از همان روز اول تاسیس بدون توجه به تعداد کارمند."},
        {de:"Erst bei mehr als 500 Beschäftigten (darunter ist ein Aufsichtsrat grundsätzlich optional).", fa:"فقط در صورت داشتن بیش از ۵۰۰ کارمند (زیر آن اختیاری است)."},
        {de:"Sobald mehr als zwei Gesellschafter beteiligt sind.", fa:"به محض داشتن بیش از ۲ شریک."},
        {de:"Sobald das Stammkapital über 50.000 € steigt.", fa:"به محض عبور سرمایه از ۵۰ هزار یورو."}
      ], ans:1,
      deExp:"GmbH-Aufsichtsrat erst ab > 500 Beschäftigten Pflicht.",
      faExp:"توی GmbH فقط بالای ۵۰۰ کارمند هیئت نظارت اجباری میشه!",
      trapNote:"برعکس AG که از روز اول اجباریه.",
      hook:"GmbH + Aufsichtsrat = فقط بالای ۵۰۰ کارمند!" },

    { id:"mc9", tier:1, topic:"Rechtsformen",
      deQ:"Welcher Kategorie von Rechtssubjekten ist die Stadtverwaltung Trier (Gemeinde) rechtlich zuzuordnen?",
      faQ:"شهرداری تریر از نظر حقوق آلمان چه نوع شخصی هست؟",
      options:[
        {de:"Juristische Person des privaten Rechts in Form einer gemeinnützigen GmbH.", fa:"شخص حقوقی حقوق خصوصی (gGmbH)."},
        {de:"Juristische Person des öffentlichen Rechts in Form einer Gebietskörperschaft.", fa:"شخص حقوقی حقوق عمومی در قالب Gebietskörperschaft."},
        {de:"Natürliche Person des öffentlichen Rechts.", fa:"شخص حقیقی حقوق عمومی."},
        {de:"Juristische Person des öffentlichen Rechts in Form einer Personalkörperschaft wie die IHK.", fa:"شخص حقوقی حقوق عمومی در قالب Personalkörperschaft مثل IHK."}
      ], ans:1,
      deExp:"Gemeinden (Stadtverwaltung Trier), Länder und Bund = Gebietskörperschaften öR.",
      faExp:"دولت، ایالت‌ها و شهرداری‌ها بر اساس قلمرو جغرافیایی هستن = <strong>Gebietskörperschaft des öffentlichen Rechts</strong>.",
      trapNote:"IHK میشه Personalkörperschaft، اما شهرداری تریر Gebietskörperschaft هست!",
      hook:"Stadtverwaltung Trier = Gebietskörperschaft öR!" },

    { id:"mc10", tier:1, topic:"Rechtsformen",
      deQ:"Welche Kombination stellt den rechtlichen Unterschied zwischen GbR und GmbH korrekt dar?",
      faQ:"کدام مقایسه بین GbR و GmbH کاملاً درسته؟",
      options:[
        {de:"GbR: kein Mindestkapital, Privathaftung, kein externer Geschäftsführer | GmbH: 25.000 € Stammkapital, beschränkte Haftung, Fremdgeschäftsführer möglich.", fa:"GbR: بی‌حداقل سرمایه، مال شخصی، بدون مدیر خارجی | GmbH: ۲۵ هزار یورو، محدود، مدیر خارجی مجاز."},
        {de:"GbR: Gründung durch 1 Person mit Notar | GmbH: mind. 2 Gründer ohne Bilanzpflicht.", fa:"GbR یک‌نفره با محضر | GmbH حداقل ۲ نفر بی‌ترازنامه."},
        {de:"GbR: Körperschaftsteuer | GmbH: ausschließlich Einkommensteuer.", fa:"GbR مالیات شرکتی | GmbH فقط مالیات شخصی."},
        {de:"GbR: Eintragung in HRB | GmbH: mündliche Gründung ohne HR.", fa:"GbR ثبت در HRB | GmbH شفاهی بی‌ثبت."}
      ], ans:0,
      deExp:"GbR = mind. 2 Personen, kein Mindestkapital/Notar, Privathaftung, nur Teilhaber führen. GmbH = ab 1 Person, 25.000 €, HRB, Fremdgeschäftsführer möglich.",
      faExp:"GbR ارزون و بی‌محضره ولی مال شخصی در خطره و مدیر خارجی نمیشه آورد!",
      trapNote:"GmbH تک‌نفره هم میشه ولی GbR حتماً حداقل ۲ نفر می‌خواد.",
      hook:"GbR = ۲+ نفر، مال شخصی، بی‌مدیر خارجی!" },

    { id:"mc11", tier:1, topic:"Organigramm",
      deQ:"Welches Merkmal unterscheidet das Stabliniensystem eindeutig vom reinen Einliniensystem und Mehrliniensystem?",
      faQ:"چه چیزی سیستم خطی-ستادی (Stabliniensystem) را از تک‌خطی و چندخطی جدا می‌کنه؟",
      options:[
        {de:"Leitungsinstanzen werden durch beratende Stabsstellen entlastet, die jedoch grundsätzlich keine Weisungsbefugnis gegenüber der Linie besitzen.", fa:"واحدهای ستادی به مدیران مشاوره می‌دهند و بارشان را کم می‌کنند، اما اصولاً هیچ حق دستوری (Weisungsbefugnis) ندارند."},
        {de:"Stabsstellen erhalten fachliche Weisungsbefugnis gegenüber sämtlichen Abteilungen.", fa:"واحدهای ستادی حق دستور تخصصی نسبت به تمام بخش‌ها دارند."},
        {de:"Jede ausführende Stelle erhält verbindliche Weisungen von mindestens zwei gleichberechtigten Instanzen.", fa:"هر کارمند از حداقل دو مدیر هم‌سطح دستور می‌گیرد."},
        {de:"Alle hierarchischen Dienstwege werden vollständig abgeschafft.", fa:"همه سلسله‌مراتب اداری حذف می‌شوند."}
      ], ans:0,
      deExp:"Stabsstellen (z. B. Datenschutz, Syndicus) beraten und informieren, haben aber KEINE Weisungsbefugnis!",
      faExp:"در Stabliniensystem (دقیقاً ساختار شهرداری تریر!) مشاورها کمک تخصصی می‌کنن ولی حق دستور دادن به کارمندان خط رو ندارن.",
      trapNote:"داشتن دو رئیس هم‌سطح (گزینه ۳) مال Matrix یا Mehrliniensystem هست نه Stabliniensystem!",
      hook:"Stabsstelle = مشاوره آره ✅، دستور دادن نه ❌ (keine Weisungsbefugnis)!" },

    { id:"mc12", tier:1, topic:"Organigramm",
      deQ:"Welches typische Organisationsproblem tritt bei einer Matrixorganisation besonders häufig auf?",
      faQ:"کدام مشکل سازمانی مخصوصاً تو ساختار ماتریسی زیاد پیش میاد؟",
      options:[
        {de:"Mangelnde fachliche Spezialisierung, da keine Fachabteilungen mehr existieren.", fa:"کمبود تخصص چون بخش‌های تخصصی حذف می‌شوند."},
        {de:"Kompetenzkonflikte zwischen Fach-/Abteilungsleitung und Projektleitung sowie hohe Abstimmungskosten und mögliche Überforderung.", fa:"تضاد صلاحیت بین مدیر بخش و مدیر پروژه، هزینه هماهنگی بالا و احتمال فشار بیش‌ازحد روی کارمندان."},
        {de:"Vollständige Isolation der Fachabteilungen ohne Projektarbeit.", fa:"ایزوله شدن بخش‌ها بدون کار پروژه‌ای."},
        {de:"Extreme Verlängerung der Dienstwege durch strenge Einlinien-Unterstellung.", fa:"طولانی شدن مسیر اداری به خاطر تک‌خطی بودن."}
      ], ans:1,
      deExp:"Matrix = zwei gleichberechtigte Vorgesetzte → Kompetenzkonflikte & mögliche Überforderung.",
      faExp:"چون کارمند همزمان زیر نظر مدیر بخش و مدیر پروژه‌ست، دعوای اولویت بین دو رئیس خیلی پیش میاد.",
      trapNote:"ماتریس بخش‌های تخصصی رو حذف نمی‌کنه بلکه با تیم پروژه ترکیب می‌کنه.",
      hook:"ماتریس = ۲ رئیس هم‌سطح ➔ ریسک درگیری قدرت!" },

    { id:"mc13", tier:1, topic:"Organigramm",
      deQ:"Welcher typische Nachteil ist laut Padlet 9.2 besonders charakteristisch für eine funktionale Organisationsstruktur?",
      faQ:"کدام عیب طبق جزوه 9.2 مخصوص ساختار عملکردی (Funktionale Struktur) هست؟",
      options:[
        {de:"Fehlende Skalierbarkeit und mangelnde Rollenspezialisierung.", fa:"عدم مقیاس‌پذیری و نبود تخصص."},
        {de:"Bildung isolierter Bereiche („Silos“) und dadurch erschwerte abteilungsübergreifende Kommunikation.", fa:"شکل‌گیری بخش‌های ایزوله («سیلوها») و سخت شدن ارتباط بین بخش‌های مختلف."},
        {de:"Verlust einer eindeutigen Unternehmensspitze.", fa:"نبود رأس مدیریت مشخص."},
        {de:"Unmöglichkeit, Mitarbeitern ein Fachgebiet zuzuweisen.", fa:"ناممکن بودن تعیین حوزه تخصصی برای کارمندان."}
      ], ans:1,
      deExp:"Funktionale Struktur = hohe Spezialisierung, aber Silobildung & schwache Kommunikation zwischen Abteilungen.",
      faExp:"هر بخش کار خودش رو خوب می‌کنه ولی مثل جزیره جدا (Silo) با بخش‌های دیگه درست حرف نمی‌زنه.",
      trapNote:"تخصص‌گرایی و مقیاس‌پذیری جزو مزایای این ساختارند نه معایبش!",
      hook:"Funktional = تخصص بالا ✅، ولی Silos (جزیره‌های جدا) ❌!" },

    { id:"mc14", tier:1, topic:"Grundfunktionen",
      deQ:"In welcher Reihenfolge greifen die vier betrieblichen Grundfunktionen in den Jessica-Videos nach der Planung ineinander?",
      faQ:"در ویدیوهای جسیکا، چهار کارکرد پایه شرکت بعد از Planung به چه ترتیبی میان؟",
      options:[
        {de:"1. Beschaffung → 2. Finanzierung → 3. Produktion → 4. Vertrieb", fa:"۱. خرید ← ۲. تامین مالی ← ۳. تولید ← ۴. فروش"},
        {de:"1. Finanzierung → 2. Beschaffung → 3. Produktion → 4. Vertrieb", fa:"۱. تامین مالی ← ۲. تدارکات ← ۳. تولید ← ۴. فروش"},
        {de:"1. Beschaffung → 2. Produktion → 3. Finanzierung → 4. Vertrieb", fa:"۱. خرید ← ۲. تولید ← ۳. تامین مالی ← ۴. فروش"},
        {de:"1. Finanzierung → 2. Produktion → 3. Beschaffung → 4. Vertrieb", fa:"۱. تامین مالی ← ۲. تولید ← ۳. خرید ← ۴. فروش"}
      ], ans:1,
      deExp:"Planung → 1. Finanzierung → 2. Beschaffung → 3. Produktion → 4. Vertrieb.",
      faExp:"اول پول (Finanzierung)، بعد خرید مواد (Beschaffung)، بعد ساخت (Produktion)، آخرش فروش (Vertrieb).",
      trapNote:"بدون پول نمیشه خرید کرد!",
      hook:"پول (۱) ➔ خرید (۲) ➔ تولید (۳) ➔ فروش (۴)!" },

    { id:"mc15", tier:1, topic:"Grundfunktionen",
      deQ:"Wie werden Strom, Wasser, Gas und Schmierstoffe für Produktionsmaschinen betriebswirtschaftlich eingeordnet?",
      faQ:"برق، آب، گاز و روغن ماشین‌آلات تولیدی جزو کدام دسته موادن؟",
      options:[
        {de:"Rohstoffe", fa:"مواد خام"},
        {de:"Hilfsstoffe", fa:"مواد کمکی"},
        {de:"Betriebsstoffe", fa:"مواد مصرفی تولید (Betriebsstoffe)"},
        {de:"Komponenten / Einbauteile", fa:"قطعات آماده"}
      ], ans:2,
      deExp:"Betriebsstoffe gehen nicht in das Endprodukt ein, sondern werden für Maschinen/Betrieb verbraucht.",
      faExp:"چون اصلاً داخل محصول نهایی نیستن، ۱۰۰٪ Betriebsstoffe هستن.",
      trapNote:"با Hilfsstoffe (مثل پیچ و چسب که داخل محصولن) قاطی نکن!",
      hook:"خارج از محصول (برق/آب/روغن) = Betriebsstoffe!" },

    { id:"mc16", tier:1, topic:"Grundfunktionen",
      deQ:"Zu welcher Materialart zählen Schrauben, Klebstoff, Leim und Gummi bei der Fertigung eines Produkts?",
      faQ:"پیچ، چسب و لاستیک در ساخت یک محصول جزو کدام دسته موادن؟",
      options:[
        {de:"Rohstoffe (Hauptbestandteil)", fa:"مواد خام (بدنه اصلی)"},
        {de:"Hilfsstoffe (Nebenbestandteil im Endprodukt)", fa:"مواد کمکی (جزء فرعی ولی داخل محصول)"},
        {de:"Betriebsstoffe (nicht im Produkt)", fa:"مواد مصرفی (خارج از محصول)"},
        {de:"Handelswaren (ohne Verarbeitung)", fa:"کالای بازرگانی"}
      ], ans:1,
      deExp:"Hilfsstoffe = Nebenbestandteile, die im fertigen Produkt enthalten sind.",
      faExp:"کوچیک‌اند اما داخل محصول نهایی وجود دارن = Hilfsstoffe.",
      trapNote:"بدنه اصلی نیستن (Rohstoff) و خارج از محصول هم نیستن (Betriebsstoff).",
      hook:"کوچیک + داخل محصول = Hilfsstoffe!" },

    { id:"mc17", tier:1, topic:"Grundfunktionen",
      deQ:"Welche Zuordnung zur Innen- bzw. Außenfinanzierung (Video Greta) ist korrekt?",
      faQ:"کدام دسته‌بندی برای تامین مالی داخلی و خارجی (ویدیوی گرتا) درسته؟",
      options:[
        {de:"Verkaufseinnahmen & Gewinnrücklagen = Innenfinanzierung | Bankdarlehen & Lieferantenkredite = Außenfinanzierung.", fa:"فروش و اندوخته سود = داخلی | وام بانکی و اعتبار تامین‌کننده = خارجی."},
        {de:"Verkaufseinnahmen & Lieferantenkredite = Innenfinanzierung | nur Bankdarlehen = Außenfinanzierung.", fa:"فروش و نسیه تامین‌کننده = داخلی | فقط وام بانکی = خارجی."},
        {de:"Gewinnrücklagen & Bankdarlehen = Außenfinanzierung | nur Verkaufseinnahmen = Innenfinanzierung.", fa:"اندوخته سود و وام = خارجی | فقط فروش = داخلی."},
        {de:"Bankdarlehen aus dem Inland = Innenfinanzierung | ausländische Banken = Außenfinanzierung.", fa:"بانک داخل کشور = داخلی | بانک خارج = خارجی."}
      ], ans:0,
      deExp:"Innenfinanzierung = Einnahmen & Gewinnrücklagen aus eigenem Betrieb. Außenfinanzierung = Bank- & Lieferantenkredite.",
      faExp:"هر پولی از بیرون شرکت بیاد (چه وام بانکی، چه خرید نسیه از تامین‌کننده) میشه Außenfinanzierung!",
      trapNote:"تله معروف: Lieferantenkredit (نسیه تامین‌کننده) خارجیه نه داخلی!",
      hook:"خود شرکت = Innen | بانک و تامین‌کننده = Außen!" },

    { id:"mc18", tier:1, topic:"Grundfunktionen",
      deQ:"Welche Bewertung trifft auf Lagerhaltung im Vergleich zur Just-in-Time-Beschaffung zu?",
      faQ:"کدام ارزیابی درباره انبارداری در برابر Just-in-Time درسته؟",
      options:[
        {de:"Große Lager bieten eine Pufferfunktion, binden aber „totes Kapital“ und verursachen Kosten; Just-in-Time spart Kapital, erhöht aber die Abhängigkeit von Zulieferern.", fa:"انبار بزرگ ضربه‌گیره ولی پول رو می‌خوابونه و هزینه داره؛ Just-in-Time پول آزاد می‌کنه اما وابستگی به تامین‌کننده رو بالا می‌بره."},
        {de:"Große Lager senken die laufenden Kosten; Just-in-Time macht unabhängig von Marktpreisen.", fa:"انبار هزینه رو کم می‌کنه و Just-in-Time شرکت رو از قیمت بازار مستقل می‌کنه."},
        {de:"Just-in-Time garantiert bei Streiks eine Produktion ohne Ausfallrisiko.", fa:"Just-in-Time هنگام اعتصاب تولید بدون توقف تضمین می‌کنه."},
        {de:"Lagerhaltung hat keinerlei Brückenfunktion zwischen Einkauf und Produktion.", fa:"انبار هیچ نقش پلی بین خرید و تولید نداره."}
      ], ans:0,
      deExp:"Lager = Puffer/Sicherheit, aber totes Kapital. Just-in-Time = Kapitaleinsparung, aber hohes Ausfallrisiko bei Lieferstörungen.",
      faExp:"انبار امنیت میده اما پول خوابیده‌ست (totes Kapital)؛ Just-in-Time ارزونه ولی اگه کامیون دیر برسه خط می‌خوابه!",
      trapNote:"توی Just-in-Time وابستگی به تامین‌کننده خیلی بالا میره نه کم!",
      hook:"انبار = امنیت ولی totes Kapital | Just-in-Time = ارزان ولی پرریسک!" },

    { id:"mc19", tier:2, topic:"Software & IT",
      deQ:"Welches integrierte Softwaresystem verwaltet zentral Lagerhaltung, Auftragsbearbeitung, Gehaltsabrechnung und Rechnungswesen?",
      faQ:"کدام نرم‌افزار یکپارچه انبار، سفارشات، حقوق و دستمزد و حسابداری را با هم مدیریت می‌کنه؟",
      options:[
        {de:"CRM (Customer-Relationship-Management)", fa:"CRM (مدیریت مشتری)"},
        {de:"ERP (Enterprise-Resource-Planning)", fa:"ERP (برنامه‌ریزی منابع سازمان)"},
        {de:"PPS (Produktionsplanung und -steuerung)", fa:"PPS (برنامه‌ریزی تولید)"},
        {de:"DMS (Dokumentenmanagementsystem)", fa:"DMS (مدیریت اسناد دیجیتال)"}
      ], ans:1,
      deExp:"ERP (z. B. SAP) steuert zentral Ressourcen: Lager, Aufträge, Personal/Gehalt, Rechnungswesen.",
      faExp:"کل منابع شرکت یکجا (انبار + سفارش + حقوق + مالی) = <strong>ERP</strong>!",
      trapNote:"DMS فقط برای بایگانی و مدیریت اسناد الکترونیکه (مثل E-Akte)، نه انبار و حقوق!",
      hook:"انبار + سفارش + حقوق + مالی = همیشه ERP (مثل SAP)!" },

    { id:"mc20", tier:2, topic:"Software & IT",
      deQ:"Welches System nutzt Data Mining und Data Warehouse für automatisierte Management-Reports?",
      faQ:"کدام سیستم با Data Mining و Data Warehouse گزارش‌های خودکار برای مدیران می‌سازه؟",
      options:[
        {de:"BI (Business-Intelligence-Software)", fa:"BI (هوش تجاری)"},
        {de:"SRM (Supplier-Relationship-Management)", fa:"SRM (مدیریت تامین‌کنندگان)"},
        {de:"BPM (Business-Process-Management)", fa:"BPM (مدیریت فرآیندها)"},
        {de:"E-P (E-Procurement)", fa:"E-P (خرید الکترونیکی)"}
      ], ans:0,
      deExp:"BI nutzt Data Mining & Data Warehouse für automatisierte Entscheidungs-Reports.",
      faExp:"هر جا Data Mining و Report مدیریتی دیدی = <strong>BI</strong>!",
      trapNote:"BPM برای بهینه‌سازی فرآیندهاست نه Data Mining.",
      hook:"Data Mining + Reports = BI!" },

    { id:"mc21", tier:2, topic:"Software & IT",
      deQ:"Welche Zuordnung der drei Abkürzungen SCM, SRM und DMS ist korrekt?",
      faQ:"معنی دقیق سه مخفف SCM، SRM و DMS چیه؟",
      options:[
        {de:"SCM = Verwaltung integrierter Logistikketten | SRM = Lieferantenbeziehungsmanagement | DMS = elektronische Dokumentenverwaltung.", fa:"SCM = مدیریت کل زنجیره تامین | SRM = مدیریت تامین‌کنندگان | DMS = مدیریت اسناد الکترونیک."},
        {de:"SCM = Kundenbeziehungsmanagement | SRM = elektronische Beschaffung | DMS = Management-Reports.", fa:"SCM = مشتری | SRM = خرید آنلاین | DMS = گزارش مدیران."},
        {de:"SCM = Geschäftsprozesse | SRM = Server-Ressourcen | DMS = Datenschutz-Monitoring.", fa:"SCM = فرآیند | SRM = سرور | DMS = پایش حریم خصوصی."},
        {de:"SCM = Produktionsplanung | SRM = Social Media | DMS = Datenbanksicherung.", fa:"SCM = تولید | SRM = شبکه اجتماعی | DMS = بکاپ دیتابیس."}
      ], ans:0,
      deExp:"SCM = Supply-Chain-Management, SRM = Supplier-Relationship-Management, DMS = Dokumentenmanagement.",
      faExp:"S<strong>C</strong>M = کل زنجیره تامین (Chain) | S<strong>R</strong>M = رابطه با تامین‌کننده (Supplier Relationship) | <strong>D</strong>MS = اسناد (Dokumente)!",
      trapNote:"تله گزینه ۳: این مخفف‌ها ربطی به Server یا Datenschutz-Monitoring ندارن!",
      hook:"SCM=Chain(زنجیره) | SRM=Supplier(تامین‌کننده) | DMS=Dokumente!" },

    { id:"mc22", tier:2, topic:"Grundfunktionen",
      deQ:"Welcher Wirtschaftszweig stellt laut dem Erklärvideo „Produktion“ KEINE physischen Erzeugnisse her, sondern bietet Dienstleistungen an?",
      faQ:"طبق ویدیوی «Produktion»، کدام بخش کالای فیزیکی تولید <u>نمی‌کنه</u> بلکه خدمات ارائه میده؟",
      options:[
        {de:"Industrie (Automobil-, Chemie-, Anlagenbau)", fa:"صنعت (خودرو، شیمی، ماشین‌سازی)"},
        {de:"Handwerk (Möbel, Fässer, Geschirr)", fa:"صنایع دستی (مبل، بشکه، ظروف)"},
        {de:"Handel (An- und Weiterverkauf von Waren)", fa:"بازرگانی / تجارت (Handel)"},
        {de:"Bergbau (Kohle, Salze, Pottasche)", fa:"معدن"}
      ], ans:2,
      deExp:"Industrie, Land-/Forstwirtschaft, Handwerk & Bergbau produzieren – der Handel produziert nicht, sondern bietet Dienstleistungen an.",
      faExp:"صنعت که بزرگ‌ترین تولیدکننده‌ست! این <strong>Handel (تجارت/فروشگاه)</strong> هست که تولید نمی‌کنه، فقط کالا رو می‌خره و می‌فروشه.",
      trapNote:"حواست به کلمه «KEINE» (نمی‌کنه) در سوال باشه!",
      hook:"Handel تولید نمی‌کنه ➔ خدماته (بخش سوم اقتصاد)!" },

    { id:"mc23", tier:2, topic:"Grundfunktionen",
      deQ:"Worin besteht der fachliche Unterschied zwischen Serienfertigung und Sortenfertigung?",
      faQ:"فرق تولید سری (Serienfertigung) و تولید گونه‌ای (Sortenfertigung) چیه؟",
      options:[
        {de:"Bei der Serienfertigung wird die Anlage für jede Serie umgestellt; bei der Sortenfertigung bleibt der Ablauf aus gleichem Rohstoff auf gleicher Anlage gleich (z. B. Bleche, Biersorten).", fa:"در Serienfertigung دستگاه برای هر سری تنظیم مجدد می‌شود؛ در Sortenfertigung خط و ماده خام ثابت می‌ماند (ورق فلز، نوشیدنی)."},
        {de:"Serienfertigung baut nur Einzelstücke; Sortenfertigung nur Millionen identische Nägel.", fa:"سری فقط تکی است و گونه‌ای فقط میلیون‌ها میخ یکسان."},
        {de:"Bei Sortenfertigung werden Maschinen nach jedem Stück neu konstruiert.", fa:"در گونه‌ای بعد هر قطعه دستگاه از نو ساخته می‌شود."},
        {de:"Autowerke arbeiten nach Einzelfertigung, Werften nach Massenfertigung.", fa:"کارخانه خودرو تکی است و کشتی‌سازی انبوه."}
      ], ans:0,
      deExp:"Serie = Umstellung je Serie (Möbel/Autos); Sorte = gleicher Rohstoff & Ablauf (Bleche/Bier); Masse = identisch (Nägel).",
      faExp:"توی Sortenfertigung خط تولید عوض نمیشه، فقط مدل‌های نزدیک به هم روی همون دستگاه زده میشن (مثل ضخامت ورق فلز یا انواع نوشیدنی).",
      trapNote:"خودرو = Großserienfertigung؛ کشتی = Einzelfertigung!",
      hook:"Serie=تنظیم مجدد | Sorte=همون خط و ماده خام | Masse=همیشه یکسان!" },

    { id:"mc24", tier:2, topic:"Grundfunktionen",
      deQ:"Warum kombinieren moderne Automobilwerke häufig Fließfertigung mit Gruppenfertigung?",
      faQ:"چرا کارخانه‌های مدرن خودرو خط مونتاژ رو با کار گروهی ترکیب می‌کنن؟",
      options:[
        {de:"Um kurze Fertigungszeiten und niedrige Stückkosten mit weniger Monotonie, höherer Motivation und geringerem Ausschuss zu verbinden.", fa:"برای ترکیب سرعت بالا و هزینه کم با یکنواختی کمتر، انگیزه بیشتر و ضایعات کمتر."},
        {de:"Weil bei Fließfertigung keine Arbeitsteilung möglich ist.", fa:"چون در خط مونتاژ تقسیم کار ممکن نیست."},
        {de:"Um ganz ohne Taktzeit in einzelnen Handwerkswerkstätten zu arbeiten.", fa:"برای کار بدون زمان‌بندی خط در کارگاه دستی."},
        {de:"Weil Gruppenfertigung jede Wartung automatisierter Anlagen überflüssig macht.", fa:"چون نگهداری دستگاه‌ها را حذف می‌کند."}
      ], ans:0,
      deExp:"Fließfertigung (schnell/günstig, aber monoton) + Gruppenfertigung (Abwechslung im Team, weniger Ausschuss).",
      faExp:"سرعت و ارزانی خط مونتاژ + روحیه و دقت بالاتر تیمی!",
      trapNote:"حتی در خودکارسازی کامل هم انسان برای نظارت و تعمیر لازمه.",
      hook:"خط مونتاژ + گروهی = سرعت بالا + کار کمتر خسته‌کننده!" },

    { id:"mc25", tier:2, topic:"Grundfunktionen",
      deQ:"Welche zeitliche Zuordnung der drei Methoden der Marktforschung ist korrekt?",
      faQ:"کدام دسته‌بندی زمانی برای سه روش تحقیقات بازار درسته؟",
      options:[
        {de:"Marktanalyse = gegenwärtiger Zustand (Zeitpunkt) | Marktbeobachtung = Entwicklung über Zeitraum | Marktprognose = Zukunft.", fa:"Analyse = الان (لحظه‌ای) | Beobachtung = تغییرات در بازه زمانی | Prognose = آینده."},
        {de:"Marktanalyse = Jahre | Marktbeobachtung = heute | Marktprognose = Vorjahr.", fa:"Analyse = چندساله | Beobachtung = امروز | Prognose = پارسال."},
        {de:"Marktanalyse = Zukunft | Marktbeobachtung = einmalig | Marktprognose = heute.", fa:"Analyse = آینده | Beobachtung = یک‌باره | Prognose = امروز."},
        {de:"Alle drei betrachten ausschließlich die Zukunft.", fa:"هر سه فقط آینده را می‌بینند."}
      ], ans:0,
      deExp:"Zeitpunkt (Jetzt) = Analyse; Zeitraum = Beobachtung; Zukunft = Prognose.",
      faExp:"خیلی شفاف: الان = Analyse | در طول زمان = Beobachtung | آینده = Prognose.",
      trapNote:"عکسبرداری لحظه‌ای میشه Analyse، فیلم‌برداری در طول زمان میشه Beobachtung.",
      hook:"الان=Analyse | طول زمان=Beobachtung | آینده=Prognose!" },

    { id:"mc26", tier:2, topic:"Grundfunktionen",
      deQ:"In welchem Fall liegen ein direkter Absatzweg UND eine Einzelwerbung vor?",
      faQ:"در کدام گزینه هم فروش مستقیم و هم تبلیغ فردی وجود داره؟",
      options:[
        {de:"Schuhfabrik verkauft direkt an Endverbraucher; Bank wirbt mit „Wenn’s um Geld geht – Sparkasse“.", fa:"کارخانه کفش مستقیم به مصرف‌کننده می‌فروشد + شعار برند Sparkasse."},
        {de:"Weinkellerei beliefert Supermarkt; Branche wirbt mit „Milch macht müde Männer munter“.", fa:"شراب‌سازی به سوپرمارکت + شعار عمومی شیر."},
        {de:"Brauerei liefert über Großhandel; Handel wirbt mit „Tapete – kleb dir eine!“.", fa:"کارخانه از طریق عمده‌فروش + شعار عمومی کاغذدیواری."},
        {de:"Bauer liefert über Genossenschaft an Supermärkte; Bäcker werben gemeinsam.", fa:"کشاورز با واسطه + تبلیغ مشترک نانواها."}
      ], ans:0,
      deExp:"Direkt = ohne Zwischenhandel. Einzelwerbung = konkrete Marke (Sparkasse, Mars).",
      faExp:"فروش مستقیم یعنی بدون مغازه/عمده‌فروشِ واسطه؛ تبلیغ فردی یعنی اسم برند مشخص تو شعار بیاد.",
      trapNote:"شعارهای شیر و کاغذدیواری بدون اسم برندن = Gemeinschaftswerbung.",
      hook:"بی‌واسطه = direkt | با اسم برند = Einzelwerbung!" },

    { id:"mc27", tier:2, topic:"Kartell & Insolvenz",
      deQ:"Wie grenzen sich Konzern, Holdinggesellschaft und Trust (Fusion) voneinander ab?",
      faQ:"تفاوت Konzern، Holding و Trust چیه؟",
      options:[
        {de:"Konzern: wirtschaftlich unter Mutter, Töchter bleiben rechtlich selbstständig | Holding: verwaltet nur Anteile ohne Produktion | Trust: wirtschaftliche und rechtliche Selbstständigkeit verloren.", fa:"Konzern: زیر نظر اقتصادی مادر ولی حقوقی مستقل | Holding: فقط سهام‌داری بدون تولید | Trust: هر دو استقلال از بین می‌رود."},
        {de:"Konzern: rechtlich unselbstständig | Holding: größte Fabriken | Trust: voll eigenständig.", fa:"Konzern بی‌استقلال حقوقی | Holding کارخانه‌دار | Trust مستقل."},
        {de:"Konzern und Holding zählen zur lockeren Kooperation wie Franchising.", fa:"کنسرن و هلدینگ همکاری ساده هستند."},
        {de:"Holding = Preiskartell | Konzern = Zwangsverwaltung.", fa:"هلدینگ = کارتل | کنسرن = اداره اجباری."}
      ], ans:0,
      deExp:"Konzern (rechtlich selbstständig), Holding (Verwaltungsdach ohne Produktion), Trust/Fusion (volle Verschmelzung).",
      faExp:"از سبک به سنگین: Konzern (حقوقی مستقل) ➔ Holding (فقط سهام) ➔ Trust (یکی شدن کامل).",
      trapNote:"هر سه جزو Konzentration هستن نه Kooperation!",
      hook:"Konzern=حقوقی جدا | Holding=بی‌کارخونه | Trust=ادغام کامل!" },

    { id:"mc28", tier:2, topic:"Kartell & Insolvenz",
      deQ:"Unter welchen Voraussetzungen sind Kartellabsprachen nach § 2 GWB ausnahmsweise legal?",
      faQ:"تحت چه شروطی طبق § 2 GWB یک کارتل استثنائاً مجازه؟",
      options:[
        {de:"Wenn einheitliche Mindestpreise gegen ruinösen Preiskampf festgelegt werden.", fa:"تعیین حداقل قیمت یکسان برای جلوگیری از رقابت قیمتی."},
        {de:"Wenn Effizienzgewinn entsteht, Verbraucher am Gewinn beteiligt werden, kein Wettbewerbsausschluss erfolgt und nur unerlässliche Auflagen gelten.", fa:"وقتی بهره‌وری بالا برود، مشتری هم سود ببرد، رقابت حذف نشود و فقط شروط ضروری باشد."},
        {de:"Wenn Absatzgebiete geografisch aufgeteilt werden, um Transportkosten zu sparen.", fa:"تقسیم جغرافیایی مناطق فروش."},
        {de:"Wenn Unternehmen ihre Produktpalette gemeinsam verknappen.", fa:"محدود کردن مشترک تنوع محصول."}
      ], ans:1,
      deExp:"Preis-, Gebiets-, Mengen-, Produktionskartelle sind verboten! § 2 GWB: Effizienzgewinn + Verbraucherbeteiligung + Restwettbewerb + Unerlässlichkeit.",
      faExp:"کارتل قیمت (گزینه ۱) و منطقه (گزینه ۳) همیشه ممنوعن! کارتل مجاز باید هم بهره‌وری بیاره، هم به نفع مشتری باشه و هم رقابت زنده بمونه.",
      trapNote:"توافق قیمت (Preiskartell) هرگز مجاز نیست — دقیقاً ممنوع‌ترین نوع کارتل هست!",
      hook:"کارتل مجاز §2 = بهره‌وری + نفع مشتری + رقابت زنده + ضرورت!" },

    { id:"mc29", tier:2, topic:"Kartell & Insolvenz",
      deQ:"Welche Aufgabe hat der vom Amtsgericht bestellte Insolvenzverwalter im Insolvenzverfahren?",
      faQ:"وظیفه مدیر تصفیه (Insolvenzverwalter) در فرآیند ورشکستگی چیه؟",
      options:[
        {de:"Er erfasst die Insolvenzmasse und erstellt einen Insolvenzplan mit dem Ziel, Gläubiger weitgehend zu befriedigen und das Unternehmen möglichst zu sanieren bzw. Arbeitsplätze zu sichern.", fa:"کل دارایی را ثبت می‌کند و طرح نجات می‌نویسد تا طلبکاران پول بگیرند و شرکت و شغل‌ها تا حد ممکن حفظ شود."},
        {de:"Er schließt den Betrieb zwingend in 14 Tagen und entlässt alle Mitarbeiter.", fa:"ظرف ۱۴ روز شرکت را می‌بندد و همه را اخراج می‌کند."},
        {de:"Er beantragt beim Bundeskartellamt eine volle Schuldenübernahme durch den Staat.", fa:"از اداره کارتل می‌خواهد دولت کل بدهی را بدهد."},
        {de:"Er vertritt nur die Gesellschafter; Gläubiger haben kein Mitspracherecht.", fa:"فقط نماینده شرکاست و طلبکاران نقشی ندارند."}
      ], ans:0,
      deExp:"Amtsgericht → Insolvenzverwalter → Insolvenzmasse & Insolvenzplan (Sanierung/Fortführung/Arbeitsplätze sichern).",
      faExp:"هدف اول ورشکستگی در آلمان بستن نیست، بلکه نجات شرکت و شغل‌هاست (Sanierung)!",
      trapNote:"دادگاه ورشکستگی Amtsgericht هست نه اداره کارتل.",
      hook:"Insolvenzverwalter = ثبت دارایی + طرح نجات شرکت و شغل‌ها!" },

    { id:"mc30", tier:2, topic:"Rechtsformen",
      deQ:"Wodurch unterscheidet sich das Stimmrecht in einer eingetragenen Genossenschaft (eG) von dem in einer AG?",
      faQ:"حق رأی در تعاونی (eG) چه فرقی با شرکت سهامی (AG) داره؟",
      options:[
        {de:"In der eG hat jeder Genosse unabhängig von der Höhe seiner Beteiligung genau eine Stimme; in der AG zählt die Anzahl der Aktien.", fa:"در تعاونی هر عضو دقیقاً ۱ رأی دارد (مستقل از سرمایه)؛ در AG تعداد سهام تعیین‌کننده است."},
        {de:"In der eG zählt streng das Kapital; in der AG hat jeder Aktionär nur eine Stimme.", fa:"در تعاونی بر اساس سرمایه است و در AG هر کس ۱ رأی دارد."},
        {de:"In der eG stimmen nur Vorstände ab.", fa:"در تعاونی فقط هیئت مدیره رأی می‌دهد."},
        {de:"Eine eG wird allein gegründet und hat keinen Aufsichtsrat.", fa:"تعاونی یک‌نفره است و هیئت نظارت ندارد."}
      ], ans:0,
      deExp:"eG = demokratisches Kopfstimmrecht (1 Genosse = 1 Stimme), mind. 3 Genossen.",
      faExp:"تعاونی دموکراتیکه: ۱ عضو = ۱ رأی! AG سرمایه‌محوره.",
      trapNote:"گزینه ۲ دقیقاً برعکس گفته!",
      hook:"eG = ۱ آدم = ۱ رأی!" },

    { id:"mc31", tier:2, topic:"Leitbild & Praxis",
      deQ:"Welches ökonomische Leitprinzip prägt öffentliche Verwaltungen (Stadtverwaltung Trier) und gemeinnützige GmbHs (gGmbH)?",
      faQ:"در شهرداری تریر و gGmbH کدام اصل اقتصادی حاکم هست؟",
      options:[
        {de:"Nicht primäre Gewinnmaximierung, sondern Bedarfsdeckung / Versorgung der Bevölkerung nach dem Minimalprinzip.", fa:"نه حداکثرسازی سود، بلکه تامین نیاز شهروندان با اصل صرفه‌جویی (Minimalprinzip)."},
        {de:"Maximale Dividende an private Börsenaktionäre.", fa:"حداکثر سود سهام برای بورس."},
        {de:"Vollständiger Verzicht auf Wirtschaftlichkeit und Budgets.", fa:"کنار گذاشتن کامل بودجه و صرفه‌جویی."},
        {de:"Pflicht zu höheren Körperschaftsteuersätzen als normale GmbHs.", fa:"مالیات شرکتی بیشتر از GmbH عادی."}
      ], ans:0,
      deExp:"Öffentlicher Dienst & gGmbH = Bedarfsdeckung + Minimalprinzip; gGmbH hat Steuervorteile.",
      faExp:"هدف اول شهرداری تریر و gGmbH خدمت به مردم با کمترین هدررفت بودجه‌ست (Minimalprinzip).",
      trapNote:"اتفاقاً gGmbH معافیت و مزایای مالیاتی داره!",
      hook:"شهرداری و gGmbH = Bedarfsdeckung + Minimalprinzip!" },

    { id:"mc32", tier:3, topic:"Präsentation & Tools",
      deQ:"Wie gewichtet der offizielle Bewertungsbogen der BBS GuT Trier die drei Bereiche, und ab wie vielen Punkten gibt es „Sehr gut“?",
      faQ:"در برگه ارزیابی مدرسه BBS GuT Trier تقسیم ۱۰۰ امتیاز چطوره و نمره ۱ از چند امتیازه؟",
      options:[
        {de:"Inhalt: 50 | Darstellung: 25 | Präsentation: 25 → Sehr gut ab 95.", fa:"۵۰ / ۲۵ / ۲۵ ← نمره ۱ از ۹۵."},
        {de:"Inhalt: 60 | Darstellung: 20 | Präsentation: 20 → Sehr gut ab 85.", fa:"۶۰ / ۲۰ / ۲۰ ← نمره ۱ از ۸۵."},
        {de:"Inhalt: 70 (inkl. 10 Pkt. Interaktion) | Darstellung: 15 | Präsentation: 15 → Sehr gut ab 90.", fa:"محتوا ۷۰ (با ۱۰ امتیاز تعامل) | اجرا ۱۵ | اسلاید ۱۵ ← نمره ۱ از ۹۰."},
        {de:"Inhalt: 80 | Darstellung: 10 | Präsentation: 10 → Sehr gut ab 92.", fa:"۸۰ / ۱۰ / ۱۰ ← نمره ۱ از ۹۲."}
      ], ans:2,
      deExp:"70 Inhalt (7×10 inkl. Interaktion) + 15 Darstellung + 15 Präsentation = 100 Pkt. Note 1 ab 90!",
      faExp:"۷۰٪ کل نمره مال محتواست (شامل ۱۰ امتیاز تعامل با کلاس)، ۱۵٪ اجرا و ۱۵٪ اسلاید/زمان. نمره ۱ از ۹۰ امتیاز!",
      trapNote:"یادت نره ۷۰-۱۵-۱۵ و نمره ۱ از ۹۰ (نه ۸۵ و نه ۹۵)!",
      hook:"BBS GuT = 70 / 15 / 15 و نمره ۱ از ۹۰!" },

    { id:"mc33", tier:3, topic:"Präsentation & Tools",
      deQ:"Welche Regel aus DeKomm 6.2 gilt für das Handout und die Konzentrationsspanne?",
      faQ:"قانون DeKomm 6.2 درباره زمان Handout و افت تمرکز چیه؟",
      options:[
        {de:"Handout vor Beginn; Konzentration sinkt erst nach 30–45 Minuten.", fa:"قبل شروع؛ افت تمرکز بعد ۳۰–۴۵ دقیقه."},
        {de:"Handout NACH der Präsentation (oder per E-Mail); Konzentration sinkt nach spätestens 5–10 Minuten.", fa:"Handout بعد از ارائه؛ افت تمرکز حداکثر بعد ۵ تا ۱۰ دقیقه."},
        {de:"Handout in der Mitte; Konzentration sinkt nach 60 Sekunden.", fa:"وسط ارائه؛ افت تمرکز بعد ۶۰ ثانیه."},
        {de:"Kein Handout; Konzentration bleibt 25 Minuten stabil.", fa:"بدون Handout؛ تمرکز ۲۵ دقیقه ثابت."}
      ], ans:1,
      deExp:"Handout erst am Ende! Nach 5–10 Min. Abwechslung/Anekdote/Interaktion einbauen.",
      faExp:"اگه Handout رو اول بدی همه سرشون میره تو برگه! و هر ۵ تا ۱۰ دقیقه یه تنوع بذار.",
      trapNote:"قبل از ارائه دادن Handout حواس کلاس رو پرت می‌کنه.",
      hook:"Handout آخر کار + تنوع هر ۵ تا ۱۰ دقیقه!" },

    { id:"mc34", tier:3, topic:"Präsentation & Tools",
      deQ:"Wie beurteilt DeKomm 6.3 Moderationskarten und Aufregung?",
      faQ:"جزوه DeKomm 6.3 درباره کارت‌های یادداشت و استرس چی میگه؟",
      options:[
        {de:"Moderationskarten wirken unvorbereitet; besser von der Folie ablesen.", fa:"کارت یادداشت نشانه ضعف است؛ بهتر است از اسلاید خواند."},
        {de:"Ganze Sätze auf Karten schreiben; Aufregung verschwindet nie.", fa:"جملات کامل روی کارت؛ استرس هرگز نمی‌رود."},
        {de:"Moderationskarten mit Stichwörtern sind professionell (Zwang zum freien Reden); Aufregung ist normal, sympathisch und verfliegt nach Sekunden.", fa:"کارت کلیدواژه نشانه حرفه‌ای بودن است؛ استرس طبیعی و دوست‌داشتنی است و بعد چند ثانیه می‌پرد."},
        {de:"Hilfsmittel lenken nur ab.", fa:"وسایل کمکی فقط حواس‌پرت‌کن‌اند."}
      ], ans:2,
      deExp:"Moderationskarten mit Stichwörtern = professionell; Ablesen = Disqualifikation.",
      faExp:"کارت با کلیدواژه عالیه و استرس اولش طبیعیه و زود میره.",
      trapNote:"روی کارت فقط کلیدواژه بنویس، نه جمله کامل!",
      hook:"کارت کلیدواژه = حرفه‌ای ✅ | روخوانی = رد ❌!" },

    { id:"mc35", tier:3, topic:"Präsentation & Tools",
      deQ:"Welche Regeln empfiehlt das PowerPoint-Tutorial („Die Ente“) für Bilder, Zahlen und Folien?",
      faQ:"ویدیوی پاورپوینت چه قوانینی برای عکس، اعداد و اسلاید گفت؟",
      options:[
        {de:"Folie 2 = Gliederung; Stichpunkte; Onlinebilder mit „Nur Creative Commons“, nur an Ecken skalieren; große Zahlen sichtbar schreiben.", fa:"اسلاید ۲ = فهرست؛ بولت‌پوینت؛ عکس با تیک Creative Commons و تغییر اندازه فقط از گوشه‌ها؛ نوشتن عددهای بزرگ روی اسلاید."},
        {de:"Folie 2 = Quellenverzeichnis; ausformulierte Fließtexte als Gedächtnisstütze; beliebige Webbilder ohne Lizenzfilter; Skalierung an den Seitenrändern.", fa:"اسلاید ۲ = منابع؛ متن‌های کامل پاراگرافی به عنوان یادآور؛ عکس‌های عمومی بدون فیلتر لایسنس؛ کشیدن از کناره‌ها."},
        {de:"Folie 2 = Gliederung; Stichpunkte ohne Zahlenangaben (Zahlen nur im Handout); kostenlose Suchmaschinenbilder ohne Quellenangabe im Unterricht.", fa:"اسلاید ۲ = فهرست؛ بولت‌پوینت بدون اعداد (اعداد فقط در Handout)؛ استفاده از عکس‌های موتور جستجو بدون منبع در کلاس."},
        {de:"Folie 2 = Fazit; vollständige Sätze in einheitlicher Schriftgröße 12 pt; getrennte Anpassung von Bildbreite und Bildhöhe an das Folienraster.", fa:"اسلاید ۲ = نتیجه‌گیری؛ جملات کامل با فونت ۱۲؛ تنظیم جداگانه عرض و ارتفاع عکس برای پر کردن کادر اسلاید."}
      ], ans:0,
      deExp:"Creative Commons (Urheberrecht), Ecken-Skalierung (Proportionen), Zahlen sichtbar, Endcheck in Bildschirmpräsentation.",
      faExp:"همه نکات عملی ویدیو پاورپوینت یکجا!",
      trapNote:"کشیدن عکس از کناره‌ها تناسب عکس رو خراب می‌کنه.",
      hook:"Creative Commons + گوشه‌ها + عدد بزرگ روی اسلاید!" },

    { id:"mc36", tier:3, topic:"Präsentation & Tools",
      deQ:"Welche Eigenschaften treffen auf den im Video gezeigten Windows 11 Video-Editor zu?",
      faQ:"کدام ویژگی درباره Windows 11 Video-Editor (ویدیوی معلم) درسته؟",
      options:[
        {de:"Kostenpflichtiges Abo mit 4K-Export, aber ohne Musik oder Text.", fa:"پولی با 4K اما بدون موزیک و متن."},
        {de:"Kostenlos integriert, Projektbibliothek & Storyboard, Zuschneiden, Aufteilen, Text, 3D-Effekte, Musik-Sync, Export bis max. 1080p Full HD (kein 4K).", fa:"رایگان داخل ویندوز، با Storyboard، برش/تقسیم/متن/افکت سه‌بعدی و موزیک، حداکثر خروجی 1080p Full HD (بدون 4K)."},
        {de:"Reines Browser-Tool ohne MP4-Export.", fa:"فقط تحت وب بدون خروجی MP4."},
        {de:"Kann nur Bilder aneinanderreihen ohne Filter oder Hardwarebeschleunigung.", fa:"فقط اسلایدشو بدون فیلتر و شتاب‌دهی سخت‌افزاری."}
      ], ans:1,
      deExp:"Win11 Video-Editor (Unterrichtsvideo): kostenlos, Storyboard, Filter, 3D-Effekte, Hardwarebeschleunigung, max. 1080p Full HD (kein 4K). Hinweis 2026: Microsoft hat den klassischen Windows-11-Video-Editor (Fotos-Legacy) inzwischen durch „Microsoft Clipchamp“ ersetzt.",
      faExp:"در ویدیوی کلاسی، فیلتر، افکت سه‌بعدی، موزیک، Hardwarebeschleunigung و خروجی حداکثر 1080p (بدون 4K) نشان داده شد. <strong>آپدیت ۲۰۲۶:</strong> در نسخه‌های جدید ویندوز ۱۱، مایکروسافت ویرایشگر کلاسیک «Video-Editor» را رسماً با <strong>Microsoft Clipchamp</strong> جایگزین کرده است.",
      trapNote:"گزینه ۴ غلطه چون فیلتر و Hardwarebeschleunigung هر دو داخل ویدیو نشون داده شدن!",
      hook:"Win11 Editor = رایگان + Storyboard + 3D + فیلتر + max 1080p (بی‌4K)!" },

    { id:"mc37", tier:3, topic:"Präsentation & Tools",
      deQ:"Was unterscheidet Prezi (prezi.com/de/) von klassischen PowerPoint-Folien?",
      faQ:"فرق Prezi با پاورپوینت خطی چیه؟",
      options:[
        {de:"Streng lineare Folienabfolge ohne Sprungmöglichkeit zwischen den Hauptthemen.", fa:"اسلایدهای کاملاً خطی بدون امکان پرش مستقیم بین موضوعات اصلی."},
        {de:"Nicht-lineare Zoom-Oberfläche (Canvas), um flexibel zwischen Gesamtüberblick und Details zu zoomen.", fa:"بوم زوم‌شونده غیرخطی (Canvas) برای جابه‌جایی منعطف بین نمای کلی و جزئیات."},
        {de:"Reines Tabellenkalkulations- und Diagramm-Werkzeug ohne visuelle Präsentationsansicht.", fa:"صرفاً ابزار صفحه‌گسترده و نمودارسازی بدون نمای ارائه تصویری."},
        {de:"Ausschließlich ein lokales PowerPoint-Add-in zur Umwandlung linearer Folien in PDF-Handouts.", fa:"صرفاً یک افزونه آفلاین پاورپوینت برای تبدیل اسلایدهای خطی به PDF."}
      ], ans:1,
      deExp:"Prezi = Zooming Canvas für Überblick & Details.",
      faExp:"بوم زوم‌شونده غیرخطی، عالی برای نشون دادن کل و جزء.",
      trapNote:"زیاد زوم کردنش سرگیجه میاره، باید با تعادل استفاده کرد.",
      hook:"Prezi = Zoom-Canvas غیرخطی!" },

    { id:"mc38", tier:3, topic:"Rechtsformen",
      deQ:"Wie definiert § 17 HGB den Begriff „Firma“ rechtlich exakt?",
      faQ:"ماده ۱۷ HGB کلمه «Firma» رو از نظر حقوقی چطور تعریف می‌کنه؟",
      options:[
        {de:"Das physische Betriebsgebäude bzw. der gewerbliche Standort eines Unternehmens.", fa:"ساختمان فیزیکی یا محل استقرار تجاری شرکت."},
        {de:"Der rechtliche Name des Kaufmanns, unter dem er Geschäfte betreibt sowie klagen und verklagt werden kann.", fa:"نام قانونی تاجر که زیر آن معامله، امضا و طرح دعوا/دفاع در دادگاه می‌کند."},
        {de:"Die interne Aufbauorganisation (Organigramm) einer Kapitalgesellschaft im Handelsregister B.", fa:"ساختار سازمانی داخلی (Organigramm) یک شرکت سرمایه‌ای در HRB."},
        {de:"Die beim Patent- und Markenamt eingetragene Bild- oder Wortmarke einzelner Produkte.", fa:"علامت تجاری (برند/لوگو) ثبت‌شده برای محصولات خاص در اداره ثبت اختراعات و علائم."}
      ], ans:1,
      deExp:"§ 17 HGB: Firma = rechtlicher Handelsname des Kaufmanns.",
      faExp:"توی قانون آلمان Firma فقط و فقط به معنی «اسم حقوقی تاجر» هست نه ساختمان!",
      trapNote:"گول معنی روزمره فارسی «فیرما = ساختمان شرکت» رو نخور!",
      hook:"Firma (§ 17 HGB) = اسم قانونی تاجر!" },

    { id:"mc39", tier:3, topic:"Rechtsformen",
      deQ:"Welche Rechtsänderung brachte das MoPeG ab 01.01.2024 für die OHG-Gewinnverteilung?",
      faQ:"قانون MoPeG از ۲۰۲۴ چه تغییری در تقسیم سود قانونی OHG داد؟",
      options:[
        {de:"Alt (Padlet 2021): 4 % auf Einlage + Rest nach Köpfen. Neu (2024): keine 4-%-Regel mehr, sondern nach Beteiligungsverhältnissen / Einlagenwerten / Köpfen.", fa:"قدیم (جزوه ۲۰۲۱): ۴٪ سرمایه + بقیه نفری. جدید (۲۰۲۴): حذف ۴٪؛ نسبت مشارکت / آورده / نفری."},
        {de:"Erhöhung der gesetzlichen Vorabverzinsung von 4 % auf verbindliche 8 % pro Geschäftsjahr.", fa:"افزایش سود پایه قانونی سرمایه از ۴٪ به ۸٪ اجباری در سال."},
        {de:"Gesetzliche Umwandlung aller bestehenden OHGs in eingetragene Gesellschaften bürgerlichen Rechts (eGbR).", fa:"تبدیل قانونی تمام شرکت‌های OHG موجود به شرکت مدنی ثبت‌شده (eGbR)."},
        {de:"Einführung einer Pflicht zu 25 % gesetzlicher Gewinnrücklage auch für die OHG.", fa:"الزام ذخیره اجباری ۲۵٪ سود سالانه در OHG (مشابه UG)."}
      ], ans:0,
      deExp:"MoPeG (seit 01.01.2024) strich die starre 4-%-Regel in der OHG und schuf zusätzlich das neue Gesellschaftsregister für die eGbR.",
      faExp:"قانون MoPeG از ۲۰۲۴ هم آن قانون قدیمی ۴٪ OHG را حذف کرد و هم امکان ثبت <strong>eGbR</strong> در <strong>Gesellschaftsregister</strong> را آورد.",
      trapNote:"ذخیره ۲۵٪ مال UG هست نه OHG!",
      hook:"MoPeG 2024 = حذف ۴٪ قدیمی OHG!" },

    { id:"mc40", tier:3, topic:"Grundfunktionen",
      deQ:"Wie gliedert das Schaubild „Betriebswirtschaftliche Produktionsfaktoren“ (PDF 1.2) die Faktoren in einem IT-Unternehmen?",
      faQ:"در نمودار عوامل تولید شرکت IT (جزوه ۱.۲)، دسته‌بندی عوامل چطوره؟",
      options:[
        {de:"Dispositiver Faktor (Geschäftsleitung) + Elementarfaktoren (Werkstoffe, Betriebsmittel, ausführende Arbeit) + Zusatzfaktor Information.", fa:"عامل مدیریتی (مدیریت) + عوامل پایه (مواد، تجهیزات، کار اجرایی) + عامل اضافی اطلاعات."},
        {de:"Dispositiver Faktor (Server) + Elementarfaktoren (Marketing, Steuern) + Zusatzfaktor Lager.", fa:"عامل مدیریتی (سرور) + عوامل پایه (بازاریابی، مالیات) + انبار."},
        {de:"Nur menschliche Arbeit und Fremdkapital.", fa:"فقط کار انسانی و وام."},
        {de:"Dispositiver Faktor (Rohstoffe) + nur Softwarelizenzen.", fa:"مواد خام + فقط لایسنس."}
      ], ans:0,
      deExp:"Dispositiv = Geschäftsleitung (Leitung, Planung, Organisation, Kontrolle); Elementarfaktoren = Werkstoffe, Betriebsmittel, Arbeit; + Information.",
      faExp:"حواست باشه: سرور و کامپیوتر میشن <strong>Betriebsmittel</strong> (عامل پایه)، ولی <strong>مدیریت شرکت</strong> میشه Dispositiver Faktor و <strong>Information</strong> عامل اضافیه!",
      trapNote:"سرورها عامل مدیریتی (Dispositiv) نیستن! فقط مدیریت شرکت (برنامه‌ریزی و رهبری) Dispositiv هست.",
      hook:"مدیریت (Dispositiv) + ۳ عامل پایه + Information!" },

    { id:"mc41", tier:1, topic:"Rechtsformen",
      deQ:"[IHK-Klassiker] In welche Abteilung des Handelsregisters werden e.K., OHG und KG eingetragen – und in welche GmbH, UG und AG?",
      faQ:"[سوال پرتکرار IHK] شرکت‌های e.K., OHG, KG در کدام بخش دفتر ثبت تجاری ثبت میشن و GmbH, UG, AG در کدام بخش؟",
      options:[
        {de:"Einzelkaufleute, OHG und KG in Abteilung A (HRA); Kapitalgesellschaften (GmbH, UG, AG) in Abteilung B (HRB).", fa:"تاجر انفرادی، OHG و KG در بخش A (HRA)؛ شرکت‌های سرمایه‌ای (GmbH, UG, AG) در بخش B (HRB)."},
        {de:"Einzelkaufleute und GbR in Abteilung B (HRB); OHG, KG, GmbH und AG in Abteilung A (HRA).", fa:"انفرادی و GbR در HRB؛ بقیه در HRA."},
        {de:"Alle einheitlich im Genossenschaftsregister.", fa:"همه در دفتر تعاونی‌ها."},
        {de:"GmbH und UG in HRA; nur börsennotierte AGs in HRB.", fa:"GmbH/UG در HRA و فقط AG در HRB."}
      ], ans:0,
      deExp:"HRA = e.K., OHG, KG, GmbH & Co. KG. HRB = GmbH, UG, AG.",
      faExp:"خیلی ساده حفظش کن: <strong>A</strong> = آدم‌ها/شخصی‌ها (e.K., OHG, KG) | <strong>B</strong> = بیزنس‌های سرمایه‌ای (GmbH, UG, AG)!",
      trapNote:"GbR اصلاً ثبت در HRB نداره، و GmbH/UG/AG همیشه تو HRB هستن!",
      hook:"HRA = شخصی‌ها (e.K., OHG, KG) | HRB = سرمایه‌ای‌ها (GmbH, UG, AG)!" },

    { id:"mc42", tier:1, topic:"Rechtsformen",
      deQ:"[IHK-Falle!] Welche Rechtsform ist rechtlich KEINE Kapitalgesellschaft, sondern eine Personengesellschaft?",
      faQ:"[تله معروف IHK!] کدام شکل حقوقی زیر Kapitalgesellschaft <u>نیست</u> بلکه Personengesellschaft هست؟",
      options:[
        {de:"Die Aktiengesellschaft (AG)", fa:"شرکت سهامی (AG)"},
        {de:"Die GmbH & Co. KG", fa:"شرکت GmbH & Co. KG"},
        {de:"Die Unternehmergesellschaft – UG (haftungsbeschränkt)", fa:"شرکت UG"},
        {de:"Die Europäische Gesellschaft – SE", fa:"شرکت اروپایی (SE)"}
      ], ans:1,
      deExp:"Trotz „GmbH“ im Namen ist die GmbH & Co. KG eine KG – also eine Personengesellschaft!",
      faExp:"AG، UG و SE همه سرمایه‌ای‌اند! فقط <strong>GmbH &amp; Co. KG</strong> با وجود اسم GmbH، در اصل یک <strong>KG (Personengesellschaft)</strong> هست!",
      trapNote:"AG کاملاً Kapitalgesellschaft هست؛ همیشه به کلمه آخر «GmbH & Co. KG» نگاه کن!",
      hook:"GmbH & Co. <strong>KG</strong> = Personengesellschaft!" },

    { id:"mc43", tier:1, topic:"Rechtsformen",
      deQ:"[IHK-Fall] In einer KG hat Kommanditist Herr Klein 40.000 € Hafteinlage vereinbart, aber erst 25.000 € eingezahlt. Die KG wird insolvent. Wie hoch haftet er noch privat?",
      faQ:"در یک KG، شریک Kommanditist ۴۰.۰۰۰ € تعهد کرده ولی هنوز ۲۵.۰۰۰ € ریخته. شرکت ورشکست میشه. او چقدر دیگه با مال شخصی مسئوله؟",
      options:[
        {de:"Gar nicht (0 €), weil ein Kommanditist niemals privat haftet.", fa:"۰ یورو."},
        {de:"Mit genau 15.000 € privat (der noch nicht eingezahlten Differenz).", fa:"دقیقاً ۱۵.۰۰۰ € از مال شخصی (بخش واریزنشده سرمایه)."},
        {de:"Unbeschränkt mit seinem gesamten Privatvermögen.", fa:"نامحدود با کل مال شخصی."},
        {de:"Mit zusätzlichen 40.000 €.", fa:"با ۴۰ هزار یوروی اضافه."}
      ], ans:1,
      deExp:"§ 171 Abs. 1 HGB: 40.000 € − 25.000 € = 15.000 € offene Privathaftung.",
      faExp:"تا وقتی کل پول تعهدشده رو نریخته، دقیقاً به اندازه مابه‌التفاوت (۱۵ هزار یورو) از جیب شخصیش مسئوله!",
      trapNote:"فقط وقتی کل ۴۰ هزار رو ریخته بود، بدهی شخصیش میشد ۰ €!",
      hook:"بدهی شخصی Kommanditist = تعهدشده منهای پرداخت‌شده!" },

    { id:"mc44", tier:1, topic:"Vollmachten",
      deQ:"[LF1 & IHK] Welche Handlung darf ein Prokurist (ppa.) OHNE besondere Zusatzvollmacht rechtlich NICHT vornehmen?",
      faQ:"یک Prokurist (با امضای ppa.) کدام کار زیر را <u>بدون مجوز ویژه اضافه</u> قانوناً اجازه <u>ندارد</u> انجام دهد؟",
      options:[
        {de:"Aufnahme eines betrieblichen Bankkredits für neue IT-Server.", fa:"گرفتن وام بانکی شرکتی برای سرورهای جدید."},
        {de:"Einstellung und Entlassung von Mitarbeitern im Geschäftsbetrieb.", fa:"استخدام و اخراج کارمندان در چارچوب شرکت."},
        {de:"Veräußerung (Verkauf) oder Belastung von Betriebsgrundstücken sowie Unterzeichnung der Jahresbilanz.", fa:"فروش یا رهن گذاشتن زمین/ملک شرکت و امضای ترازنامه سالانه."},
        {de:"Abschluss von Lieferverträgen und Führung von Gerichtsprozessen.", fa:"بستن قرارداد خرید و پیگیری دعوای دادگاهی."}
      ], ans:2,
      deExp:"§ 49 Abs. 2 HGB: Prokurist darf Kredite, Personal & Prozesse, aber NICHT Grundstücke verkaufen/belasten, Bilanz unterschreiben, Prokura erteilen oder Firma auflösen.",
      faExp:"Prokurist اختیارات فوق‌العاده زیادی داره (حتی استخدام/اخراج، وام بانکی و دادگاه!) — فقط <strong>فروش/رهن زمین و ملک، امضای ترازنامه سالانه، بستن شرکت و دادن Prokura</strong> بدون مجوز خاص براش ممنوعه!",
      trapNote:"استخدام و اخراج کارمند (گزینه ۲) برای Prokurist کاملاً مجازه!",
      hook:"خط قرمز Prokurist: زمین/ملک + ترازنامه سالانه + بستن شرکت!" },

    { id:"mc45", tier:1, topic:"Vollmachten",
      deQ:"[LF1 & IHK] Worin unterscheiden sich Prokura und Handlungsvollmacht (§ 54 HGB) in der Praxis?",
      faQ:"تفاوت دقیق Prokura و Handlungsvollmacht در محیط کار چیه؟",
      options:[
        {de:"Prokura wird ins HR eingetragen und mit „ppa.“ gezeichnet; Handlungsvollmacht wird NICHT ins HR eingetragen, mit „i. V.“ gezeichnet und erlaubt ohne Sonderbefugnis keine Kreditaufnahme.", fa:"Prokura ثبت در HR و امضای ppa. دارد؛ Handlungsvollmacht ثبت در HR ندارد، امضایش i. V. است و بدون مجوز ویژه حق وام ندارد."},
        {de:"Beide müssen im HRB eingetragen werden und erlauben Grundstücksverkäufe.", fa:"هر دو در HRB ثبت می‌شوند و فروش ملک دارند."},
        {de:"Handlungsvollmacht ist umfassender als Prokura.", fa:"Handlungsvollmacht گسترده‌تر از Prokura است."},
        {de:"Prokura wird mündlich vom Abteilungsleiter erteilt.", fa:"Prokura شفاهی توسط مدیر بخش داده می‌شود."}
      ], ans:0,
      deExp:"Prokura = HR-Eintrag, ppa., inkl. Kredite. Handlungsvollmacht = kein HR-Eintrag, i. V., keine Kredite/Prozesse ohne Sonderbefugnis.",
      faExp:"ppa. = Prokura (بزرگ‌تر، ثبت در HR) | i. V. = Handlungsvollmacht (کوچک‌تر، بدون ثبت در HR).",
      trapNote:"Prokura گسترده‌تر از Handlungsvollmacht هست نه برعکس!",
      hook:"ppa. = HR + وام ✅ | i. V. = بی‌HR + بی‌وام ❌!" },

    { id:"mc46", tier:1, topic:"Rechtsformen",
      deQ:"[IHK] Was bedeutet es, dass die Eintragung einer GmbH ins Handelsregister „konstitutiv“ wirkt?",
      faQ:"ثبت GmbH در دفتر تجاری اثر «konstitutiv» دارد یعنی چی؟",
      options:[
        {de:"Die GmbH entsteht als juristische Person mit Haftungsbeschränkung rechtlich ERST durch die Eintragung ins HRB.", fa:"شرکت GmbH با مسئولیت محدود قانوناً «فقط و فقط» با ثبت در HRB متولد می‌شود."},
        {de:"Die Eintragung dient nur der Information; die Haftungsbeschränkung gilt schon Monate vorher.", fa:"ثبت فقط اطلاع‌رسانی است و مسئولیت محدود قبلش برقرار بوده."},
        {de:"Alle Gesellschafter haften dadurch automatisch privat.", fa:"همه شرکا با مال شخصی ضامن می‌شوند."},
        {de:"Die GmbH zahlt erst nach der Eintragung Steuern.", fa:"فقط بعد از ثبت مالیات می‌دهد."}
      ], ans:0,
      deExp:"Konstitutiv = rechtsbegründend (erst mit Eintragung entsteht die GmbH/AG).",
      faExp:"konstitutiv یعنی «تاسیس‌کننده»: تا وقتی ثبت نشده، هنوز GmbH متولد نشده!",
      trapNote:"برعکسش میشه deklaratorisch (فقط اعلامی).",
      hook:"konstitutiv = تولد شرکت فقط با ثبت!" },

    { id:"mc47", tier:1, topic:"Grundfunktionen",
      deQ:"[Echte IHK-Falle!] Zu welcher Obergruppe der Elementarfaktoren zählen „Betriebsstoffe“ (Strom, Schmieröl)?",
      faQ:"[تله واقعی IHK!] «Betriebsstoffe» (برق و روغن دستگاه) در عوامل تولید جزو کدام گروه اصلی قرار می‌گیرن؟",
      options:[
        {de:"Zu den Betriebsmitteln (zusammen mit Gebäuden und Maschinen).", fa:"جزو تجهیزات و ماشین‌آلات (Betriebsmittel)."},
        {de:"Zu den Werkstoffen (zusammen mit Rohstoffen, Hilfsstoffen und Fertigteilen).", fa:"جزو مواد (Werkstoffe) همراه با Roh- و Hilfsstoffe."},
        {de:"Zum dispositiven Faktor.", fa:"جزو عامل مدیریتی."},
        {de:"Zur ausführenden Arbeit.", fa:"جزو کار اجرایی انسانی."}
      ], ans:1,
      deExp:"Klassische IHK-Falle! Betriebsstoffe gehören zu den WERKSTOFFEN (nicht Betriebsmitteln)!",
      faExp:"گول کلمه Betriebs رو نخور! Betriebsstoffe جزو <strong>Werkstoffe</strong> هست، ولی ماشین‌آلات و ساختمان میشن Betriebsmittel.",
      trapNote:"این دقیقاً یکی از معروف‌ترین تله‌های IHK هست!",
      hook:"Roh + Hilfs + Betriebsstoffe = همه جزو Werkstoffe!" },

    { id:"mc48", tier:1, topic:"Grundfunktionen",
      deQ:"[IHK & LF1] Eine IT-Abteilung soll exakt 30 identische PCs zum niedrigstmöglichen Preis beschaffen. Welches ökonomische Prinzip gilt?",
      faQ:"بخش IT باید دقیقاً ۳۰ تا PC یکسان رو با «کمترین هزینه ممکن» بخره. کدام اصل اقتصادیه؟",
      options:[
        {de:"Maximalprinzip", fa:"اصل حداکثری"},
        {de:"Minimalprinzip (festes Ziel mit geringstmöglichem Mitteleinsatz)", fa:"اصل حداقلی (هدف ثابت با کمترین هزینه ممکن)"},
        {de:"Gewinnmaximierungsprinzip", fa:"اصل سود حداکثری"},
        {de:"Solidaritätsprinzip", fa:"اصل همبستگی"}
      ], ans:1,
      deExp:"Festes Ziel (30 PCs) + geringster Einsatz = Minimalprinzip.",
      faExp:"تعداد هدف مشخصه (۳۰ تا PC) و می‌خوایم هزینه رو به حداقل برسونیم = Minimalprinzip.",
      trapNote:"اگه بودجه ثابت بود (مثلاً ۲۰ هزار یورو) میشد Maximalprinzip!",
      hook:"هدف ثابت + حداقل پول = Minimalprinzip!" },

    { id:"mc49", tier:1, topic:"Grundfunktionen",
      deQ:"[IHK & LF1] Mit exakt 15.000 € festem Budget soll die IT die höchstmögliche Server-Leistung beschaffen. Welches Prinzip liegt vor?",
      faQ:"با دقیقاً ۱۵.۰۰۰ € بودجه ثابت، تیم IT باید بالاترین قدرت سرور ممکن رو بگیره. این کدام اصله؟",
      options:[
        {de:"Minimalprinzip", fa:"اصل حداقلی"},
        {de:"Maximalprinzip (mit festem Mitteleinsatz größtmögliches Ergebnis erzielen)", fa:"اصل حداکثری (با بودجه ثابت، بیشترین خروجی ممکن)"},
        {de:"Just-in-Time-Prinzip", fa:"اصل تحویل فوری"},
        {de:"Kartellprinzip", fa:"اصل کارتل"}
      ], ans:1,
      deExp:"Fester Mitteleinsatz (15.000 €) + höchstes Ergebnis = Maximalprinzip.",
      faExp:"اینجا بودجه ثابته و می‌خوایم بیشترین نتیجه رو بگیریم = Maximalprinzip.",
      trapNote:"به این نگاه کن چی «ثابت» داده شده: پول ثابت ➔ Maximal!",
      hook:"پول ثابت + حداکثر نتیجه = Maximalprinzip!" },

    { id:"mc50", tier:1, topic:"Organigramm",
      deQ:"[IHK] Worin besteht der Unterschied zwischen einer „Stelle“ und einer „Instanz“ im Organigramm?",
      faQ:"تفاوت دقیق «Stelle» و «Instanz» در نمودار سازمانی چیه؟",
      options:[
        {de:"Eine Stelle ist die kleinste organisatorische Einheit; eine Instanz ist eine Stelle mit Leitungs- und Weisungsbefugnis.", fa:"Stelle کوچک‌ترین واحد کاری است؛ Instanz جایگاهی است که حق رهبری و دستور دادن (Weisungsbefugnis) هم دارد."},
        {de:"Eine Instanz ist eine beratende Stabsstelle ohne Weisungsrecht.", fa:"Instanz همان واحد مشاور بدون حق دستور است."},
        {de:"Stellen gibt es nur in GmbHs, Instanzen nur in Behörden.", fa:"Stelle فقط در GmbH و Instanz فقط در ادارات است."},
        {de:"Beide Begriffe bedeuten dasselbe.", fa:"هر دو یکی هستند."}
      ], ans:0,
      deExp:"Instanz = Stelle + Weisungsbefugnis.",
      faExp:"هر صندلی کاری میشه Stelle؛ اگه اون صندلی حق دستور به بقیه هم داشته باشه میشه Instanz!",
      trapNote:"Stabsstelle هیچ حق دستوری نداره، ولی Instanz دقیقاً به خاطر داشتن حق دستور اسمش Instanz هست.",
      hook:"Stelle + Weisungsbefugnis = Instanz!" },

    { id:"mc51", tier:1, topic:"Organigramm",
      deQ:"[IHK Matrix] Wie ist die Weisungsbefugnis für einen IT-Mitarbeiter in einem Digitalisierungsprojekt in der Matrixorganisation typischerweise aufgeteilt?",
      faQ:"در ساختار ماتریسی، حق دستور برای یک کارمند IT که تو پروژه کار می‌کنه چطور تقسیم میشه؟",
      options:[
        {de:"Abteilungsleiter = disziplinarische Verantwortung (Urlaub, Beurteilung) | Projektleiter = fachliche/projektbezogene Weisungsbefugnis.", fa:"مدیر بخش = مسئولیت اداری/انضباطی (مرخصی، ارزیابی) | مدیر پروژه = حق دستور تخصصی پروژه‌ای."},
        {de:"Nur der Projektleiter entscheidet über Gehalt, Urlaub und Kündigung.", fa:"فقط مدیر پروژه درباره حقوق و مرخصی تصمیم می‌گیرد."},
        {de:"Keiner von beiden hat Weisungsbefugnis.", fa:"هیچ‌کدام حق دستور ندارند."},
        {de:"Der Mitarbeiter wird extern bei einem Subunternehmen angestellt.", fa:"کارمند استخدام پیمانکار می‌شود."}
      ], ans:0,
      deExp:"Disziplinarisch (Linie/Abteilung) vs. fachlich (Projekt).",
      faExp:"مرخصی و ارزیابی و مسائل پرسنلی با مدیر بخشه (disziplinarisch)، ولی کارهای فنی پروژه با مدیر پروژه‌ست (fachlich)!",
      trapNote:"این تفکیک دوگانه دقیقاً قلب Matrixorganisation هست.",
      hook:"مدیر بخش=disziplinarisch | مدیر پروژه=fachlich!" },

    { id:"mc52", tier:1, topic:"Rechtsformen",
      deQ:"[Padlet 8.2] Frau Münch und Frau Heinz gründen eine Mode-Boutique als OHG. Bei welchen Stellen müssen sie das Unternehmen anmelden?",
      faQ:"دو شریک یک بوتیک OHG تاسیس می‌کنن. در کدام ادارات باید ثبتش کنن؟",
      options:[
        {de:"Gewerbeamt, Finanzamt, Amtsgericht (HRA), IHK und Berufsgenossenschaft (bei Personal auch Krankenkasse/Arbeitsagentur).", fa:"اداره کسب‌وکار (Gewerbeamt)، مالیات (Finanzamt)، دادگاه بخش (HRA)، IHK و بیمه حوادث شغلی (BG)."},
        {de:"Ausschließlich beim Bundeskartellamt, dem Finanzamt und dem Bundeswirtschaftsministerium.", fa:"فقط اداره کارتل، اداره مالیات و وزارت اقتصاد فدرال."},
        {de:"Ausschließlich beim Finanzamt und beim zuständigen Arbeitsgericht ohne Eintragung im Handelsregister.", fa:"فقط اداره مالیات و دادگاه کار بدون ثبت در دفتر ثبت تجاری."},
        {de:"Gewerbeamt, Finanzamt und Eintragung im Genossenschaftsregister (GnR) statt im Handelsregister.", fa:"اداره کسب‌وکار، مالیات و ثبت در دفتر تعاونی‌ها (GnR) به جای دفتر تجاری."}
      ], ans:0,
      deExp:"OHG-Gründung: Gewerbeamt, Finanzamt, Amtsgericht (HRA via Notar), IHK, Berufsgenossenschaft.",
      faExp:"۵ اداره اصلی تاسیس OHG: Gewerbeamt، Finanzamt، Amtsgericht (HRA)، IHK و Berufsgenossenschaft.",
      trapNote:"OHG در HRA ثبت میشه نه دفتر تعاونی‌ها!",
      hook:"۵ ثبت OHG: Gewerbe + Finanz + HRA + IHK + BG!" },

    { id:"mc53", tier:2, topic:"Leitbild & Praxis",
      deQ:"[IHK Leitbild] Ein Betrieb will kurzfristig Gewinn maximieren und gleichzeitig sehr teure Umwelt-Filteranlagen kaufen. Welche Zielbeziehung liegt vor?",
      faQ:"شرکت هم می‌خواد سود امسال رو ماکزیمم کنه هم فیلتر خیلی گرون محیط‌زیستی بخره. رابطه این دو هدف چیه؟",
      options:[
        {de:"Zielkomplementarität", fa:"اهداف مکمل (هم‌راستا)"},
        {de:"Zielkonflikt / Zielkonkurrenz", fa:"تعارض اهداف (Zielkonflikt)"},
        {de:"Zielneutralität", fa:"اهداف خنثی"},
        {de:"Zielidentität", fa:"اهداف یکسان"}
      ], ans:1,
      deExp:"Kurzfristig senken hohe Umweltkosten den Gewinn → Zielkonflikt (konkurrierend).",
      faExp:"یکی سود رو کم می‌کنه تا اون یکی برآورده بشه ➔ تعارض اهداف (Zielkonflikt)!",
      trapNote:"صرفه‌جویی برق که هم پول کم می‌کنه هم برای طبیعت خوبه میشه komplementär.",
      hook:"در تضاد = Zielkonflikt | هم‌راستا = komplementär!" },

    { id:"mc54", tier:2, topic:"Leitbild & Praxis",
      deQ:"[Porter – PDF 9.1] Welche Aktivitäten zählen nach Porter zu den „unterstützenden Aktivitäten“ (NICHT zu den primären)?",
      faQ:"در مدل پورتر (PDF 9.1)، کدام فعالیت‌ها «پشتیبان» (unterstützend) هستن؟",
      options:[
        {de:"Eingangslogistik, Operationen, Marketing & Vertrieb, Kundendienst.", fa:"لجستیک ورودی، عملیات، بازاریابی و خدمات مشتری."},
        {de:"Unternehmensinfrastruktur, Personalwirtschaft, Technologieentwicklung (IT) und Beschaffung.", fa:"زیرساخت شرکت، منابع انسانی، توسعه فناوری (IT) و خرید."},
        {de:"Ausgangslogistik und Direktvertrieb.", fa:"لجستیک خروجی و فروش مستقیم."},
        {de:"Nur die Gewinnspanne.", fa:"فقط حاشیه سود."}
      ], ans:1,
      deExp:"Unterstützend = Infrastruktur, Personal, Technologie (IT), Beschaffung.",
      faExp:"فناوری (IT)، منابع انسانی، زیرساخت و خرید تو مدل پورتر بالای جدول و جزو فعالیت‌های پشتیبانن!",
      trapNote:"تولید و فروش و لجستیک جزو فعالیت‌های اصلی (Primär) هستن.",
      hook:"پورتر پشتیبان = زیرساخت + منابع انسانی + IT + خرید!" },

    { id:"mc55", tier:2, topic:"Grundfunktionen",
      deQ:"[PDF 1.2] Woran unterscheidet man die Wertschöpfungsketten von Industrie-, Handels- und Dienstleistungsbetrieben?",
      faQ:"تفاوت زنجیره ارزش شرکت صنعتی، بازرگانی و خدماتی چیه؟",
      options:[
        {de:"Industrie hat „Herstellung“; Handel ersetzt sie durch „Lagerung“; Dienstleistungsbetriebe starten typischerweise mit Marketing & Verkauf vor der Dienstleistung.", fa:"صنعت «تولید» دارد؛ بازرگانی به جایش «انبارداری» دارد؛ خدماتی‌ها معمولاً اول بازاریابی و فروش دارند و بعد انجام خدمت."},
        {de:"Alle drei haben exakt dieselbe Reihenfolge inklusive Herstellung.", fa:"هر سه دقیقاً یکی‌اند و تولید دارند."},
        {de:"Handel hat weder Marketing noch Beschaffung.", fa:"بازرگانی نه بازاریابی دارد نه خرید."},
        {de:"Dienstleister haben nie Beschaffung oder Service.", fa:"خدماتی‌ها خرید و سرویس ندارند."}
      ], ans:0,
      deExp:"Industrie (Herstellung) | Handel (Lagerung) | Dienstleistung (Marketing→Verkauf→Beschaffung→Dienstleistung→Service).",
      faExp:"بازرگانی تولید نداره و انبار می‌کنه؛ خدماتی اول می‌فروشه بعد خدمت رو ارائه میده.",
      trapNote:"ببین چطور Handel کلمه Herstellung رو با Lagerung عوض می‌کنه!",
      hook:"صنعت=Herstellung | تجارت=Lagerung | خدمات=شروع با Marketing/Verkauf!" },

    { id:"mc56", tier:2, topic:"Grundfunktionen",
      deQ:"[PDF 1.2] Welche Zuordnung im „papierlosen Büro“ ist korrekt?",
      faQ:"در «دفتر بدون کاغذ» (جزوه ۱.۲) کدام دسته‌بندی درسته؟",
      options:[
        {de:"Arbeitsmittel: PC, vernetzte Peripherie, DMS/Office-Software | Digitale Gestaltungsmittel: digitale Organigramme, Formulare, Verzeichnisse.", fa:"وسایل کار: کامپیوتر، شبکه، DMS/آفیس | ابزار سازمانی دیجیتال: نمودارها، فرم‌ها و فهرست‌های دیجیتال."},
        {de:"Arbeitsmittel: digitale Organigramme, Formulare und Aktenpläne | Digitale Gestaltungsmittel: PC, vernetzte Peripherie und Scanner (Vertauschung).", fa:"وسایل کار: نمودارها، فرم‌ها و فهرست‌ها | ابزار سازمانی دیجیتال: کامپیوتر، شبکه و اسکنر (جابه‌جایی دو دسته)."},
        {de:"Arbeitsmittel: ausschließlich zentrale Rechenzentrums-Server | Kollaboration: getrennte Offline-Ablage auf lokalen Arbeitsplatz-Datenträgern.", fa:"وسایل کار: فقط سرور مرکزی | همکاری (Kollaboration): ذخیره آفلاین و جداگانه روی دیسک محلی هر کارمند."},
        {de:"Arbeitsmittel: DMS-Software als Elementarfaktor „Werkstoffe“ | Digitale Gestaltungsmittel: physische Aktenordner und Papierformulare.", fa:"وسایل کار: نرم‌افزار DMS به عنوان «مواد تولیدی» | ابزار سازمانی: زونکن و فرم‌های کاغذی."}
      ], ans:0,
      deExp:"Papierloses Büro = digitale Arbeitsmittel (PC/DMS) + digitale Gestaltungsmittel (digitale Pläne/Formulare) + Kollaboration.",
      faExp:"مرتبط با دیجیتالی‌سازی واقعی در شهرداری تریر (E-Akte)!",
      trapNote:"نرم‌افزار DMS جزو وسایل کار دیجیتال (Arbeitsmittel) هست نه ماده خام.",
      hook:"دفتر بی‌کاغذ = PC/DMS + فرم‌های دیجیتال + Kollaboration!" },

    { id:"mc57", tier:2, topic:"Grundfunktionen",
      deQ:"[PDF 1.2] Welche Aussage trifft auf das Fertigungsverfahren „Werkstattfertigung“ zu?",
      faQ:"کدام جمله درباره روش کارگاهی (Werkstattfertigung) درسته؟",
      options:[
        {de:"Hohe Flexibilität bei neuen Produkten, vielseitige Fachkräfte, Universalmaschinen und geringer Ausschuss.", fa:"انعطاف بالا برای محصولات جدید، نیروهای همه‌کاره، ماشین‌های عمومی و ضایعات کم."},
        {de:"Streng getaktetes Fließband mit monotonen Handgriffen.", fa:"نوار نقاله با سرعت ثابت و کار یکنواخت."},
        {de:"Immer die kürzesten Transportwege und niedrigsten Stückkosten.", fa:"همیشه کوتاه‌ترین مسیر و ارزان‌ترین قیمت هر قطعه."},
        {de:"Maschinen dürfen pro Produkt nur genau einmal benutzt werden.", fa:"هر دستگاه فقط یک‌بار روی قطعه کار می‌کند."}
      ], ans:0,
      deExp:"Werkstattfertigung = flexibel, Universalmaschinen, wenig Ausschuss – aber längere Transportwege.",
      faExp:"کارگاهی عالی برای سفارشی‌سازی و تنوع، ولی مسیر جابه‌جایی قطعه داخل کارگاهش طولانی‌تره.",
      trapNote:"نوار نقاله و ارزان‌ترین قطعه مال Fließfertigung هست.",
      hook:"کارگاهی = انعطاف بالا + ماشین عمومی + ضایعات کم!" },

    { id:"mc58", tier:2, topic:"Grundfunktionen",
      deQ:"[PDF 1.2] Worin liegt der Unterschied zwischen Eigenfinanzierung (Einlagen) und Selbstfinanzierung?",
      faQ:"تفاوت Eigenfinanzierung (آورده) و Selbstfinanzierung در جزوه ۱.۲ چیه؟",
      options:[
        {de:"Eigenfinanzierung stammt aus Einlagen des Inhabers/der Gesellschafter; Selbstfinanzierung nutzt im Betrieb belassene Gewinne und Abschreibungserlöse.", fa:"Eigen از جیب مالک/شرکا می‌آید؛ Selbst از سودهای حفظ‌شده در شرکت و درآمد استهلاک."},
        {de:"Eigenfinanzierung = Bankkredit; Selbstfinanzierung = Lieferantenkredit.", fa:"اولی وام بانک و دومی نسیه تامین‌کننده."},
        {de:"Selbstfinanzierung erhöht die Bankabhängigkeit stark.", fa:"Selbstfinanzierung وابستگی به بانک را زیاد می‌کند."},
        {de:"Beide zählen zum Fremdkapital.", fa:"هر دو جزو بدهی خارجی‌اند."}
      ], ans:0,
      deExp:"Eigenfinanzierung = Einlagen; Selbstfinanzierung = einbehaltene Gewinne/Abschreibungen; Fremdfinanzierung = Kredite.",
      faExp:"آورده از جیب شرکا = Eigenfinanzierung | سود مونده تو خود شرکت = Selbstfinanzierung.",
      trapNote:"وام بانکی و نسیه هردو میشن Fremdfinanzierung!",
      hook:"جیب شرکا=Eigen | سود مونده تو شرکت=Selbst | وام=Fremd!" },

    { id:"mc59", tier:2, topic:"Kartell & Insolvenz",
      deQ:"[IHK] Zwei IT-Großhändler vereinbaren schriftlich, dass Anbieter A nur Norddeutschland und Anbieter B nur Süddeutschland beliefert. Was liegt vor?",
      faQ:"دو عمده‌فروش IT کتباً توافق می‌کنن یکی فقط شمال آلمان و یکی فقط جنوب آلمان رو پوشش بده. این چیه؟",
      options:[
        {de:"Ein legales Effizienzkartell nach § 2 GWB.", fa:"کارتل مجاز بهره‌وری."},
        {de:"Ein grundsätzlich verbotenes Gebietskartell (Verstoß gegen GWB).", fa:"کارتل منطقه‌ای ممنوعه (Gebietskartell)."},
        {de:"Eine erlaubte Holdinggesellschaft.", fa:"هلدینگ مجاز."},
        {de:"Ein klassisches Franchising-System.", fa:"فرانچایز کلاسیک."}
      ], ans:1,
      deExp:"Aufteilung des Marktes nach Regionen = Gebietskartell (verboten!).",
      faExp:"تقسیم نقشه فروش بین رقبا = <strong>Gebietskartell</strong> (ممنوع و تحت پیگرد اداره کارتل!).",
      trapNote:"صرفه‌جویی در هزینه حمل هیچ‌وقت توجیه قانونی برای تقسیم جغرافیایی بازار نیست!",
      hook:"تقسیم جغرافیا بین رقبا = Gebietskartell (ممنوع!)!" },

    { id:"mc60", tier:2, topic:"Kartell & Insolvenz",
      deQ:"[IHK] Wann ist im Insolvenzverfahren ein „Schutzschirmverfahren“ (Eigenverwaltung) möglich?",
      faQ:"چه زمانی در ورشکستگی، «چتر حمایتی» (Schutzschirmverfahren) ممکنه؟",
      options:[
        {de:"Wenn realistische Aussicht auf Sanierung besteht, sodass der Betrieb in Eigenverantwortung weitergeführt werden kann.", fa:"وقتی امید واقعی به احیا (Sanierung) باشد تا شرکت با خودمدیریتی ادامه کار دهد."},
        {de:"Erst nach vollständiger Versteigerung aller Vermögenswerte.", fa:"فقط بعد از حراج کامل کل دارایی."},
        {de:"Nur bei betrügerischer Insolvenzverschleppung.", fa:"فقط در کلاهبرداری ورشکستگی."},
        {de:"Wenn das Unternehmen schuldenfrei ist.", fa:"وقتی شرکت بی‌بدهی باشد."}
      ], ans:0,
      deExp:"Aussicht auf Sanierung → Schutzschirmverfahren (Eigenverwaltung).",
      faExp:"اگه امیدی به نجات شرکت باشه، چتر حمایتی اجازه میده مدیریت خودش شرکت رو احیا کنه.",
      trapNote:"وقتی شرکت همه چیز رو حراج کرده دیگه جای احیا نمونده!",
      hook:"امید به احیا (Sanierung) = Schutzschirmverfahren!" },

    { id:"mc61", tier:2, topic:"Organigramm",
      deQ:"[Padlet 9.2] Welche Aussage trifft auf die „Netzwerk-Organisationsstruktur“ zu?",
      faQ:"کدام جمله درباره ساختار سازمانی شبکه‌ای (Netzwerk) درسته؟",
      options:[
        {de:"Sie vernetzt interne Teams mit Subunternehmen, Freelancern und externen Standorten; Vorteil ist hohe Agilität, Nachteil ist Komplexität und Unklarheit über das letzte Wort.", fa:"تیم‌های داخلی را با پیمانکاران و فریلنسرها وصل می‌کند؛ مزیتش چابکی و عیبش پیچیدگی و نامشخص بودن تصمیم‌گیرنده نهایی است."},
        {de:"Sie vereint alle Dienste starr unter einem Dach ohne externe Partner.", fa:"همه‌چیز زیر یک سقف بدون شریک بیرونی."},
        {de:"Sie garantiert eine einstufige Befehlskette von einem einzigen Chef.", fa:"یک رئیس با دستور مستقیم تک‌خطی."},
        {de:"Sie verbietet Eigeninitiative der Mitarbeiter.", fa:"ابتکار عمل را ممنوع می‌کند."}
      ], ans:0,
      deExp:"Netzwerkorganisation: flexibel & agil, aber komplex & unklar, wer das letzte Wort hat.",
      faExp:"همکاری باز با فریلنسرها و بیرون؛ خیلی چابک ولی گاهی معلوم نیست حرف آخر با کیه!",
      trapNote:"«همه زیر یک سقف» مال ساختار کلاسیکه نه شبکه‌ای.",
      hook:"شبکه‌ای = چابک با بیرون ✅، ولی پیچیده ❌!" },

    { id:"mc62", tier:3, topic:"Rechtsformen",
      deQ:"[Padlet 8.2 Schreinerei Kipper] Meister Kipper und Tochter führen den Betrieb; ein Freund will investieren, aber KEINESFALLS privat haften oder mitarbeiten. Welche Rechtsform passt direkt?",
      faQ:"تو کیس نجاری کیپر، دوست خانواده می‌خواد پول بذاره ولی نه کار کنه نه با مال شخصی ضامن شه. کدام شرکت دقیقا مناسبشه؟",
      options:[
        {de:"OHG", fa:"OHG"},
        {de:"KG (Freund als Kommanditist mit beschränkter Haftung ohne Mitarbeit)", fa:"KG (دوست به عنوان Kommanditist با مسئولیت محدود و بدون کار اجرایی)"},
        {de:"GbR", fa:"GbR"},
        {de:"Einzelunternehmen", fa:"شرکت انفرادی"}
      ], ans:1,
      deExp:"Schreinerei Kipper: Freund = Kommanditist in einer KG.",
      faExp:"دقیقاً کاربرد کلاسیک KG: یه نفر فقط پول میاره و مسئولیتش محدوده (Kommanditist)!",
      trapNote:"در OHG و GbR همه شرکا با مال شخصی ضامن میشن!",
      hook:"سرمایه‌گذار بی‌مدیریت و بی‌ریسک شخصی = Kommanditist در KG!" },

    { id:"mc63", tier:3, topic:"Software & IT",
      deQ:"[PDF 1.2 IT] Welche vier Teilaufgaben gehören laut Aufgabengliederungsplan zur Hauptaufgabe „Betreuung der EDV“?",
      faQ:"طبق جدول تقسیم وظایف IT (جزوه ۱.۲)، چهار زیربخش اصلی «Betreuung der EDV» کدامند؟",
      options:[
        {de:"Beschaffung, Installation, Wartung sowie Fortbildung und Beratung.", fa:"تدارکات (خرید)، نصب، نگهداری/پشتیبانی و آموزش/مشاوره."},
        {de:"Finanzbuchhaltung, Jahresabschlussprüfung, Lohnabrechnung und Rohstoffeinkauf.", fa:"حسابداری مالی، حسابرسی سالانه، صدور فیش حقوقی و خرید مواد خام تولید."},
        {de:"Industrielle Chip-Fertigung, Serienmontage von Hardware, Großhandel und Versandlogistik.", fa:"تولید صنعتی تراشه، مونتاژ سری سخت‌افزار، عمده‌فروشی و لجستیک ارسال."},
        {de:"Marktforschung, Preispolitik, Kartellrechtsprüfung und strategische Unternehmensfinanzierung.", fa:"تحقیقات بازار، قیمت‌گذاری، بررسی قانون کارتل و تامین مالی راهبردی."}
      ], ans:0,
      deExp:"Betreuung der EDV = Beschaffung, Installation, Wartung, Fortbildung & Beratung.",
      faExp:"دقیقاً ۴ کار اصلی یک FiSi در محل کار!",
      trapNote:"آموزش و مشاوره به کاربران هم جزو وظایف رسمی FiSi هست.",
      hook:"۴ کار FiSi: خرید + نصب + نگهداری + آموزش!" },

    { id:"mc64", tier:3, topic:"Präsentation & Tools",
      deQ:"[BBS GuT] Ein Azubi liest fast alles von überfüllten Folien ab und baut keine Interaktion mit dem Kurs ein. Wo verliert er laut Bewertungsbogen massiv Punkte?",
      faQ:"کارآموزی که از روی اسلاید شلوغ روخوانی می‌کنه و تعاملی با کلاس نداره، کجاها نمره سنگین از دست میده؟",
      options:[
        {de:"Nur bei der Zeitvorgabe (max. 5 Punkte).", fa:"فقط در زمان‌بندی (۵ نمره)."},
        {de:"Bei Interaktion (10 Pkt.), Freie Rede/Karten (5 Pkt.), Blickkontakt/Haltung (5 Pkt.) und Folienfüllung (5 Pkt.) – bis zu 25 Punkte!", fa:"تعامل (۱۰)، سخنرانی آزاد (۵)، ارتباط چشمی (۵) و اسلاید (۵) — تا ۲۵ امتیاز!"},
        {de:"Überhaupt nicht bei vollständigem Quellenverzeichnis.", fa:"اصلاً نمره کم نمی‌شود."},
        {de:"Nur bei der Fachsprache.", fa:"فقط در زبان تخصصی."}
      ], ans:1,
      deExp:"Bis zu 25 Punkte Verlust (= 1,5 bis 2 ganze Notenstufen!).",
      faExp:"همین دو تا اشتباه ساده می‌تونه نمره ۱ رو بیاره روی نمره ۳!",
      trapNote:"تعامل با کلاس به تنهایی ۱۰ امتیاز کامل داره!",
      hook:"روخوانی + بی‌تعاملی = تا ۲۵ امتیاز ضرر!" },

    { id:"mc65", tier:3, topic:"Software & IT",
      deQ:"[PDF 1.2 Software] Welches Paar aus Abkürzung und Beschreibung ist FALSCH zugeordnet?",
      faQ:"کدام جفت مخفف و توضیح زیر <u>غلط</u> نوشته شده؟",
      options:[
        {de:"E-P (E-Procurement) = Elektronische Beschaffung über Internetplattformen.", fa:"E-P = خرید آنلاین کالا."},
        {de:"BPM = Steuerung und Optimierung von Geschäftsprozessen.", fa:"BPM = مدیریت و بهینه‌سازی فرآیندها."},
        {de:"CPM = Kollaboratives Projektmanagement für verteilte Projekte.", fa:"CPM = مدیریت پروژه‌های توزیع‌شده."},
        {de:"EIM = Ausschließliche Steuerung von Produktionsmaschinen am Fließband.", fa:"EIM = صرفاً کنترل ماشین‌آلات روی خط مونتاژ."}
      ], ans:3,
      deExp:"EIM = ganzheitliche Informationsverwaltung (Big Data, Analysen). Produktionssteuerung = PPS!",
      faExp:"کنترل خط تولید کار <strong>PPS</strong> هست، نه EIM!",
      trapNote:"حواست به کلمه FALSCH در صورت سوال باشه!",
      hook:"خط تولید = PPS | اطلاعات کلان و Big Data = EIM!" }
  ],

  MATCH_DECKS: [
    { name:"۱. اختیارات و ثبت 🔴", pairs:[
      {id:"fp1", de:"Prokura (ppa.)", fa:"ثبت در HR + گسترده‌ترین اختیار (جز فروش ملک)"},
      {id:"fp2", de:"Handlungsvollmacht (i. V.)", fa:"بدون ثبت در HR + بدون حق گرفتن وام بانکی"},
      {id:"fp3", de:"HRA (Abteilung A)", fa:"دفتر ثبت تجاری برای e.K., OHG, KG"},
      {id:"fp4", de:"HRB (Abteilung B)", fa:"دفتر ثبت تجاری برای GmbH, UG, AG"},
      {id:"fp5", de:"Konstitutive Eintragung", fa:"شرکت (GmbH/AG) فقط با ثبت متولد می‌شود"},
      {id:"fp6", de:"Firma (§ 17 HGB)", fa:"نام قانونی تاجر برای معامله و شکایت"}
    ]},
    { name:"۲. ساختار سازمانی 🔴", pairs:[
      {id:"fp7", de:"Stelle vs. Instanz", fa:"جایگاه کاری در برابر جایگاه با حق دستور"},
      {id:"fp8", de:"Einliniensystem", fa:"هر نفر ۱ رئیس؛ شفاف ولی مسیر اداری طولانی"},
      {id:"fp9", de:"Stabliniensystem", fa:"واحد مشاور بدون حق دستور (شهرداری تریر)"},
      {id:"fp10", de:"Matrixorganisation", fa:"رئیس بخشی (disziplinarisch) + پروژه‌ای (fachlich)"},
      {id:"fp11", de:"Funktionale Struktur", fa:"تخصص بالا اما ایجاد سیلوهای ایزوله"},
      {id:"fp12", de:"Netzwerkstruktur", fa:"همکاری با پیمانکار/فریلنسر؛ چابک ولی پیچیده"}
    ]},
    { name:"۳. نرم‌افزار IT 🟡", pairs:[
      {id:"fp13", de:"ERP", fa:"مدیریت کل منابع (انبار، سفارش، حقوق، مالی)"},
      {id:"fp14", de:"CRM", fa:"مدیریت سیستماتیک روابط با مشتریان"},
      {id:"fp15", de:"SCM", fa:"مدیریت کل زنجیره تامین کالا و اطلاعات"},
      {id:"fp16", de:"SRM", fa:"مدیریت روابط با تامین‌کنندگان"},
      {id:"fp17", de:"DMS", fa:"بایگانی و مدیریت الکترونیکی اسناد (E-Akte)"},
      {id:"fp18", de:"BI", fa:"گزارش مدیریتی با Data Mining & Warehouse"}
    ]},
    { name:"۴. تولید و فروش 🔴", pairs:[
      {id:"fp19", de:"Rohstoffe", fa:"بدنه اصلی محصول (فلز، شیشه، چوب)"},
      {id:"fp20", de:"Hilfsstoffe", fa:"جزء فرعی داخل محصول (پیچ، چسب، لاستیک)"},
      {id:"fp21", de:"Betriebsstoffe", fa:"خارج از محصول (برق، آب، روغن) — جزو Werkstoffe!"},
      {id:"fp22", de:"Minimalprinzip", fa:"هدف ثابت با کمترین هزینه ممکن"},
      {id:"fp23", de:"Maximalprinzip", fa:"بودجه/منبع ثابت با بیشترین نتیجه ممکن"},
      {id:"fp24", de:"Just-in-Time", fa:"تحویل مستقیم پای خط بدون انبار بزرگ"}
    ]},
    { name:"۵. کارتل و ارائه 🔵", pairs:[
      {id:"fp25", de:"Konzern", fa:"زیرمجموعه‌ها حقوقی مستقل، اقتصادی زیر نظر مادر"},
      {id:"fp26", de:"Trust / Fusion", fa:"ادغام کامل؛ حذف استقلال اقتصادی و حقوقی"},
      {id:"fp27", de:"Insolvenzverwalter", fa:"تعیین از Amtsgericht برای احیا و نجات شغل‌ها"},
      {id:"fp28", de:"Bewertungsbogen BBS", fa:"۷۰ محتوا (۱۰ تعامل) + ۱۵ اجرا + ۱۵ اسلاید"},
      {id:"fp29", de:"Handout", fa:"برگه خلاصه که فقط بعد از پایان ارائه پخش می‌شود"},
      {id:"fp30", de:"Creative Commons", fa:"تیک مجوز قانونی عکس در پاورپوینت"}
    ]}
  ],

  CLOZE_QUESTIONS: [
    { id:"cl1", tier:1, topic:"Vollmachten", deBefore:"Die umfangreichste handelsrechtliche Vollmacht mit HR-Eintrag heißt ", deAfter:" (ppa.).", faHint:"گسترده‌ترین اختیار تجاری با امضای ppa.؟", answer:"Prokura", accept:["prokura"], bank:["Prokura","Handlungsvollmacht","Sperrminorität","Instanz"], faExp:"Prokura در HR ثبت میشه و با ppa. امضا میشه." },
    { id:"cl2", tier:1, topic:"Vollmachten", deBefore:"Ein Handlungsbevollmächtigter (§ 54 HGB) unterschreibt Geschäftsbriefe mit ", deAfter:".", faHint:"مخفف امضای Handlungsvollmacht؟", answer:"i. V.", accept:["i. v.","i.v.","iv","in vollmacht"], bank:["i. V.","ppa.","e.K.","HRB"], faExp:"Prokura = ppa. | Handlungsvollmacht = i. V." },
    { id:"cl3", tier:1, topic:"Organigramm", deBefore:"Stabsstellen beraten Instanzen, besitzen jedoch grundsätzlich keine ", deAfter:".", faHint:"واحدهای ستادی چه حقی ندارن؟", answer:"Weisungsbefugnis", accept:["weisungsbefugnis","weisungsrecht"], bank:["Weisungsbefugnis","Haftung","Dividende","Kreditwürdigkeit"], faExp:"Stabsstelle هیچ حق دستوری نداره!" },
    { id:"cl4", tier:1, topic:"Organigramm", deBefore:"Eine Stelle im Organigramm mit Leitungs- und Weisungsbefugnis heißt ", deAfter:".", faHint:"جایگاهی که حق دستور هم داره؟", answer:"Instanz", accept:["instanz"], bank:["Instanz","Stabsstelle","Silo","Holding"], faExp:"Stelle + Weisungsbefugnis = Instanz." },
    { id:"cl5", tier:1, topic:"Grundfunktionen", deBefore:"Strom, Wasser und Schmieröl gehen nicht ins Produkt ein und heißen ", deAfter:".", faHint:"برق و آب و روغن دستگاه؟", answer:"Betriebsstoffe", accept:["betriebsstoffe","betriebsstoffen"], bank:["Rohstoffe","Hilfsstoffe","Betriebsstoffe","Komponenten"], faExp:"خارج از محصول = Betriebsstoffe (جزو Werkstoffe!)." },
    { id:"cl6", tier:1, topic:"Grundfunktionen", deBefore:"Bankdarlehen und Lieferantenkredite gehören zur ", deAfter:".", faHint:"وام بانکی و نسیه تامین‌کننده جزو کدام تامین مالی‌اند؟", answer:"Außenfinanzierung", accept:["außenfinanzierung","aussenfinanzierung","fremdfinanzierung"], bank:["Innenfinanzierung","Außenfinanzierung","Selbstfinanzierung","Rationalisierung"], faExp:"از بیرون شرکت = Außenfinanzierung." },
    { id:"cl7", tier:1, topic:"Grundfunktionen", deBefore:"Ein festes Ziel mit möglichst geringen Kosten zu erreichen entspricht dem ", deAfter:".", faHint:"هدف ثابت + کمترین هزینه؟", answer:"Minimalprinzip", accept:["minimalprinzip"], bank:["Minimalprinzip","Maximalprinzip","Solidaritätsprinzip","Förderprinzip"], faExp:"هدف ثابت + حداقل هزینه = Minimalprinzip." },
    { id:"cl8", tier:1, topic:"Grundfunktionen", deBefore:"Mit einem festen Budget das höchstmögliche Ergebnis zu erzielen entspricht dem ", deAfter:".", faHint:"بودجه ثابت + بیشترین نتیجه؟", answer:"Maximalprinzip", accept:["maximalprinzip"], bank:["Minimalprinzip","Maximalprinzip","Minimalbudget","Kopfstimmrecht"], faExp:"منبع ثابت + حداکثر خروجی = Maximalprinzip." },
    { id:"cl9", tier:2, topic:"Software & IT", deBefore:"Ein System für Lager, Aufträge, Gehalt und Rechnungswesen heißt ", deAfter:".", faHint:"نرم‌افزار کل منابع شرکت (مثل SAP)؟", answer:"ERP", accept:["erp"], bank:["ERP","DMS","CRM","SMM"], faExp:"ERP = Enterprise-Resource-Planning." },
    { id:"cl10", tier:2, topic:"Software & IT", deBefore:"Elektronische Akten und Dokumente verwaltet man mit einem ", deAfter:".", faHint:"مخفف مدیریت اسناد دیجیتال (E-Akte)؟", answer:"DMS", accept:["dms","dokumentenmanagement"], bank:["DMS","CRM","PPS","SRM"], faExp:"DMS = Dokumentenmanagementsystem." },
    { id:"cl11", tier:2, topic:"Grundfunktionen", deBefore:"Die Untersuchung der Marktentwicklung über einen längeren Zeitraum heißt ", deAfter:".", faHint:"رصد بازار در طول یک بازه زمانی؟", answer:"Marktbeobachtung", accept:["marktbeobachtung"], bank:["Marktanalyse","Marktbeobachtung","Marktprognose","Werbung"], faExp:"الان=Analyse | بازه=Beobachtung | آینده=Prognose." },
    { id:"cl12", tier:2, topic:"Grundfunktionen", deBefore:"Material ohne Lagerung direkt an die Produktion zu liefern heißt ", deAfter:".", faHint:"تحویل فوری پای خط تولید؟", answer:"Just-in-Time", accept:["just-in-time","just in time","jit"], bank:["Just-in-Time","Data Mining","Minimalprinzip","E-Procurement"], faExp:"Just-in-Time سرمایه آزاد می‌کنه اما پرریسکه." },
    { id:"cl13", tier:2, topic:"Kartell & Insolvenz", deBefore:"Bei einem ", deAfter:" (Fusion) gehen wirtschaftliche und rechtliche Selbstständigkeit verloren.", faHint:"ادغام کامل شرکت‌ها؟", answer:"Trust", accept:["trust"], bank:["Konzern","Trust","Kartell","Holding"], faExp:"Trust = از بین رفتن هر دو استقلال." },
    { id:"cl14", tier:2, topic:"Kartell & Insolvenz", deBefore:"Bei Zahlungsunfähigkeit bestellt das Amtsgericht einen ", deAfter:".", faHint:"مدیر تصفیه در ورشکستگی؟", answer:"Insolvenzverwalter", accept:["insolvenzverwalter"], bank:["Insolvenzverwalter","Aufsichtsrat","Kommanditist","Prokurist"], faExp:"Insolvenzverwalter دارایی رو ثبت و طرح نجات می‌نویسه." },
    { id:"cl15", tier:3, topic:"Präsentation & Tools", deBefore:"Im Bewertungsbogen der BBS GuT Trier zählt der Inhalt genau ", deAfter:" von 100 Punkten.", faHint:"بارم بخش محتوا؟", answer:"70", accept:["70","siebzig"], bank:["50","60","70","80"], faExp:"۷۰ محتوا + ۱۵ اجرا + ۱۵ اسلاید." },
    { id:"cl16", tier:3, topic:"Präsentation & Tools", deBefore:"Bei PowerPoint-Onlinebildern setzt man wegen Urheberrecht den Haken bei „Nur ", deAfter:"“.", faHint:"تیک کپی‌رایت عکس در پاورپوینت؟", answer:"Creative Commons", accept:["creative commons"], bank:["Creative Commons","Full HD","Big Data","Minimalprinzip"], faExp:"Creative Commons مجوز قانونی عکس‌ها رو تضمین می‌کنه." }
  ],

  OPEN_QUESTIONS: [
    { id:"op1", tier:1, topic:"Vollmachten", pts:6,
      deQ:"Vergleichen Sie Prokura und Handlungsvollmacht (HR-Eintrag, Zeichnung, Umfang und 2 Grenzen der Prokura)!",
      faQ:"Prokura و Handlungsvollmacht رو مقایسه کن و ۲ محدودیت Prokura رو بنویس!",
      deModel:"• HR-Eintrag: Prokura = Pflicht | Handlungsvollmacht = nein.\n• Zeichnung: Prokura = ppa. | Handlungsvollmacht = i. V.\n• Umfang: Prokura inkl. Kredite/Prozesse; Handlungsvollmacht ohne Sonderbefugnis keine Kredite/Prozesse.\n• 2 Grenzen der Prokura: Kein Grundstücksverkauf/-belastung (ohne Sonderbefugnis), keine Bilanzunterzeichnung, keine neue Prokura, keine Firmenauflösung.",
      faModel:"Prokura: ثبت در HR، امضا ppa.، حق وام دارد ولی فروش ملک/ترازنامه/بستن شرکت ممنوع! Handlungsvollmacht: بی‌HR، امضا i.V.، حق وام و دادگاه ندارد." },
    { id:"op2", tier:1, topic:"Organigramm", pts:6,
      deQ:"Beschreiben Sie das Stabliniensystem am Beispiel der Stadtverwaltung Trier mit je 2 Vor- und Nachteilen!",
      faQ:"ساختار خطی-ستادی شهرداری تریر رو با ۲ مزیت و ۲ عیب توضیح بده!",
      deModel:"• Aufbau: Hierarchische Linie (Oberbürgermeister → Dezernate → Ämter) + beratende Stabsstellen OHNE Weisungsbefugnis (Datenschutz, Presse).\n• Vorteile: Klare Zuständigkeiten, fachliche Entlastung der Führung.\n• Nachteile: Lange Dienstwege (Bürokratie), mögliche Kompetenzkonflikte Linie vs. Stab.",
      faModel:"خطی-ستادی = سلسله‌مراتب شفاف + واحدهای مشاور بدون حق دستور. عیبش بوروکراسی و کندی تصمیم‌گیریه." },
    { id:"op3", tier:1, topic:"Grundfunktionen", pts:6,
      deQ:"Erklären Sie Rohstoffe, Hilfsstoffe und Betriebsstoffe mit je einem Beispiel aus der Automobilproduktion!",
      faQ:"مواد خام، کمکی و مصرفی رو با مثال از خودروسازی توضیح بده!",
      deModel:"• Rohstoffe: Hauptbestandteile (Metall, Glas, Lacke).\n• Hilfsstoffe: Nebenbestandteile im Produkt (Schrauben, Klebstoff, Gummi).\n• Betriebsstoffe: Nicht im Produkt, Verbrauch für Maschinen (Strom, Wasser, Gas, Schmieröl).",
      faModel:"خام=بدنه اصلی | کمکی=کوچیک ولی داخل محصول | مصرفی=خارج از محصول فقط برای دستگاه‌ها." },
    { id:"op4", tier:1, topic:"Grundfunktionen", pts:5,
      deQ:"Erklären Sie Minimalprinzip und Maximalprinzip mit je einem konkreten IT-Beispiel!",
      faQ:"تفاوت Minimalprinzip و Maximalprinzip رو با دو مثال IT بنویس!",
      deModel:"• Minimalprinzip: Festes Ziel mit geringsten Kosten (z. B. 25 PCs zum niedrigsten Preis).\n• Maximalprinzip: Festes Budget für größtes Ergebnis (z. B. für 20.000 € maximale Server-Leistung).",
      faModel:"هدف ثابت + حداقل هزینه = Minimal | بودجه ثابت + حداکثر خروجی = Maximal." },
    { id:"op5", tier:1, topic:"Grundfunktionen", pts:5,
      deQ:"Erläutern Sie Eigen-, Selbst- und Fremdfinanzierung sowie zwei Nachteile hoher Fremdfinanzierung!",
      faQ:"سه نوع تامین مالی و ۲ عیب وام زیاد رو توضیح بده!",
      deModel:"• Eigen: Einlagen Inhaber/Gesellschafter | Selbst: einbehaltene Gewinne/Abschreibungen | Fremd: Bank-/Lieferantenkredite.\n• Nachteile Fremdfinanzierung: Zinskosten, Sicherheiten nötig, wachsende Bankabhängigkeit.",
      faModel:"Eigen=جیب شرکا | Selbst=سود مونده تو شرکت | Fremd=وام (بهره، وثیقه، وابستگی به بانک)." },
    { id:"op6", tier:2, topic:"Organigramm", pts:5,
      deQ:"Vergleichen Sie Matrixorganisation und funktionale Organisation (je 1 Vorteil & 1 Nachteil)!",
      faQ:"ساختار ماتریسی و عملکردی رو با ۱ مزیت و ۱ عیب مقایسه کن!",
      deModel:"• Funktional: Vorteil = Spezialisierung/klare Zuständigkeit | Nachteil = Silobildung.\n• Matrix: Vorteil = starke Team-/Projektorientierung | Nachteil = Konflikte zwischen Abteilungs- und Projektleiter.",
      faModel:"عملکردی=تخصص بالا ولی سیلوهای جدا | ماتریسی=کار تیمی عالی ولی درگیری بین دو رئیس." },
    { id:"op7", tier:2, topic:"Grundfunktionen", pts:4,
      deQ:"Erklären Sie Marktanalyse, Marktbeobachtung und Marktprognose!",
      faQ:"سه بخش تحقیقات بازار رو توضیح بده!",
      deModel:"• Analyse: Zeitpunkt (Jetzt) | Beobachtung: Zeitraum (Entwicklung) | Prognose: Zukunftsvorhersage.",
      faModel:"الان=Analyse | طول زمان=Beobachtung | آینده=Prognose." },
    { id:"op8", tier:2, topic:"Kartell & Insolvenz", pts:4,
      deQ:"Warum sind Preis- und Gebietskartelle verboten, andere Kartelle nach § 2 GWB aber erlaubt?",
      faQ:"چرا کارتل قیمت/منطقه ممنوعه اما برخی کارتل‌ها طبق § 2 GWB مجازن؟",
      deModel:"• Verbot: Wettbewerb wird ausgeschaltet → höhere Preise, weniger Auswahl.\n• § 2 GWB: Effizienzgewinn + Verbraucherbeteiligung + Restwettbewerb + Unerlässlichkeit.",
      faModel:"ممنوعن چون رقابت رو می‌کشن؛ اما اگه بهره‌وری و نفع مشتری باشه و رقابت زنده بمونه مجاز میشن." },
    { id:"op9", tier:2, topic:"Kartell & Insolvenz", pts:4,
      deQ:"Beschreiben Sie den Ablauf und das Hauptziel eines Insolvenzverfahrens!",
      faQ:"مراحل و هدف اصلی ورشکستگی در آلمان رو بنویس!",
      deModel:"• Zahlungsunfähigkeit → Antrag beim Amtsgericht → Insolvenzverwalter erfasst Insolvenzmasse → Insolvenzplan.\n• Ziel: Sanierung/Fortführung (ggf. Schutzschirmverfahren), Gläubiger befriedigen, Arbeitsplätze sichern.",
      faModel:"دادگاه Amtsgericht مدیر تصفیه میذاره تا با طرح نجات، شرکت و شغل‌ها رو تا جای ممکن حفظ کنه." },
    { id:"op10", tier:3, topic:"Präsentation & Tools", pts:5,
      deQ:"Nennen Sie fünf Regeln aus DeKomm (6.2 & 6.3) und dem PowerPoint-Tutorial für eine Top-Präsentation!",
      faQ:"۵ قانون کلیدی برای گرفتن نمره ۱ در ارائه بنویس!",
      deModel:"1. Freie Rede mit Moderationskarten (Stichwörter).\n2. Roter Faden & Gliederung auf Folie 2.\n3. Folien schlicht (Stichpunkte, große Zahlen).\n4. Interaktion/Abwechslung alle 5–10 Min.\n5. Creative Commons, Ecken-Skalierung & Handout NACH dem Vortrag.",
      faModel:"۱. سخنرانی آزاد با کارت کلیدواژه ۲. فهرست اسلاید ۲ ۳. اسلاید خلوت + عدد بزرگ ۴. تعامل هر ۵–۱۰ دقیقه ۵. کپی‌رایت Creative Commons + پخش Handout آخر ارائه." }
  ],

  FLASHCARDS: [
    {id:"fc1", tier:1, de:"Prokura (ppa.) – §§ 48 ff. HGB", fa:"گسترده‌ترین اختیار تجاری", tip:"ثبت در HR؛ حق وام/استخدام/دادگاه داره؛ فروش ملک، امضای ترازنامه و بستن شرکت ممنوعه!"},
    {id:"fc2", tier:1, de:"Handlungsvollmacht (i. V.) – § 54 HGB", fa:"اختیار تجاری محدودتر", tip:"ثبت در HR نداره؛ General-/Art-/Einzelvollmacht؛ بدون مجوز خاص حق وام و دادگاه نداره."},
    {id:"fc3", tier:1, de:"Stelle vs. Instanz", fa:"جایگاه شغلی در برابر مدیر", tip:"Stelle = واحد کاری | Instanz = Stelle + Weisungsbefugnis (حق دستور)."},
    {id:"fc4", tier:1, de:"Stabliniensystem", fa:"ساختار خطی-ستادی (شهرداری تریر)", tip:"واحد مشاور (Stabsstelle) هیچ حق دستوری (keine Weisungsbefugnis) نداره!"},
    {id:"fc5", tier:1, de:"Matrixorganisation", fa:"ساختار ماتریسی", tip:"مدیر بخش (disziplinarisch) + مدیر پروژه (fachlich) ➔ ریسک درگیری قدرت."},
    {id:"fc6", tier:1, de:"Funktionale Struktur – Silos", fa:"عیب ساختار عملکردی", tip:"بخش‌ها از هم جدا میشن (Silobildung) و ارتباط بین‌بخشی ضعیف میشه."},
    {id:"fc7", tier:1, de:"4 Grundfunktionen (Jessica)", fa:"۴ کارکرد پایه بعد از Planung", tip:"۱. Finanzierung ← ۲. Beschaffung ← ۳. Produktion ← ۴. Vertrieb/Absatz."},
    {id:"fc8", tier:1, de:"Roh-, Hilfs- & Betriebsstoffe", fa:"سه دسته مواد تولیدی", tip:"خام=بدنه | کمکی=پیچ/چسب داخل محصول | مصرفی=برق/روغن خارج از محصول (جزو Werkstoffe!)."},
    {id:"fc9", tier:1, de:"Minimal- vs. Maximalprinzip", fa:"دو اصل اقتصادی", tip:"Minimal = هدف ثابت با کمترین پول | Maximal = پول ثابت با بیشترین نتیجه."},
    {id:"fc10", tier:1, de:"Innen- vs. Außenfinanzierung", fa:"تامین مالی داخلی و خارجی", tip:"داخلی=فروش و سود ذخیره | خارجی=وام بانک و Lieferantenkredit (نسیه)."},
    {id:"fc11", tier:1, de:"Lager („totes Kapital“) vs. Just-in-Time", fa:"انبار در برابر تحویل مستقیم", tip:"انبار=امنیت ولی پول خوابیده | Just-in-Time=صرفه‌جویی ولی وابستگی شدید به تامین‌کننده."},
    {id:"fc12", tier:2, de:"ERP / CRM / DMS / BI", fa:"۴ نرم‌افزار کلیدی IT", tip:"ERP=کل منابع | CRM=مشتری | DMS=اسناد (E-Akte) | BI=Data Mining & Reports."},
    {id:"fc13", tier:2, de:"SCM vs. SRM vs. E-Procurement", fa:"تامین و خرید دیجیتال", tip:"SCM=کل زنجیره | SRM=رابطه تامین‌کننده | E-P=خرید آنلاین."},
    {id:"fc14", tier:2, de:"PPS vs. BPM vs. EIM", fa:"تولید، فرآیند و کلان‌داده", tip:"PPS=کنترل تولید | BPM=بهینه‌سازی فرآیند | EIM=مدیریت کلان اطلاعات (Big Data)."},
    {id:"fc15", tier:2, de:"Wertschöpfungskette nach Porter", fa:"زنجیره ارزش پورتر", tip:"اصلی: لجستیک/تولید/فروش/سرویس | پشتیبان: زیرساخت/منابع انسانی/IT/خرید."},
    {id:"fc16", tier:2, de:"Serien- vs. Sorten- vs. Massenfertigung", fa:"انواع تولید", tip:"سری=تنظیم مجدد | گونه‌ای=همون خط (ورق/نوشیدنی) | انبوه=همیشه یکسان (میخ)."},
    {id:"fc17", tier:2, de:"Werkstatt- vs. Fließ- vs. Gruppenfertigung", fa:"روش‌های سازماندهی تولید", tip:"کارگاهی=انعطاف | خط مونتاژ=سرعت/ارزان | گروهی=انگیزه و کیفیت بالاتر."},
    {id:"fc18", tier:2, de:"Marktanalyse / -beobachtung / -prognose", fa:"۳ روش تحقیقات بازار", tip:"الان (Analyse) | طول زمان (Beobachtung) | آینده (Prognose)."},
    {id:"fc19", tier:2, de:"Einzel- vs. Gemeinschaftswerbung", fa:"تبلیغ فردی و صنفی", tip:"اسم برند مشخص (Sparkasse) = Einzel | کل صنف (شیر) = Gemeinschaft."},
    {id:"fc20", tier:2, de:"Zielbeziehungen (Leitbild)", fa:"رابطه بین اهداف شرکت", tip:"komplementär (هم‌راستا) | konkurrierend/Zielkonflikt (تعارض) | neutral (بی‌ربط)."},
    {id:"fc21", tier:2, de:"Konzern vs. Holding vs. Trust", fa:"تمرکز شرکتی", tip:"Konzern=حقوقی جدا | Holding=فقط سهام‌داری | Trust/Fusion=ادغام کامل."},
    {id:"fc22", tier:2, de:"Legale Kartelle (§ 2 GWB)", fa:"استثناهای قانونی کارتل", tip:"بهره‌وری + سود برای مشتری + زنده ماندن رقابت + فقط شروط ضروری."},
    {id:"fc23", tier:2, de:"Insolvenz & Schutzschirmverfahren", fa:"ورشکستگی و چتر حمایتی", tip:"دادگاه Amtsgericht ← Insolvenzverwalter ← هدف: احیا (Sanierung) و حفظ شغل‌ها."},
    {id:"fc24", tier:3, de:"Bewertungsbogen BBS GuT Trier", fa:"بارم‌بندی ارائه مدرسه", tip:"۷۰ محتوا (۱۰ تعامل!) + ۱۵ اجرا + ۱۵ اسلاید/زمان. نمره ۱ از ۹۰!"},
    {id:"fc25", tier:3, de:"Handout & Creative Commons", fa:"دو قانون طلایی ارائه", tip:"Handout فقط بعد از ارائه! عکس پاورپوینت فقط با تیک Creative Commons + کشیدن از گوشه‌ها."}
  ]
});