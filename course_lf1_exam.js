// Course 1: Archive Pack — Herr Gent's 6 Exact Topics (BBS GuT Trier / IHK WiSo — Stand 2026 inkl. MoPeG eGbR)
// 100% Backward Compatible (id: "exam_tomorrow", ex1..ex36, ex_cl1..ex_cl18, ex_op1..ex_op12 preserved)
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "exam_tomorrow",
  shortTitle: "🎯 ویژه امتحان فردا (۶ موضوع Herr Gent)",
  title: "🎯 بسته اختصاصی امتحان فردا (۶ موضوع دقیق Herr Gent)",
  icon: "🔥",
  badge: "📦 آرشیو LF1 — ۶ موضوع Herr Gent (به‌روز ۲۰۲۶)",
  isPriority: false,
  desc: "مرجع کامل ۶ موضوع دقیق Herr Gent (به‌روزرسانی‌شده مطابق قانون ۲۰۲۶ و MoPeG 2024): اشخاص حقیقی/حقوقی، Rechts- & Geschäftsfähigkeit (BGB)، Körperschaften öR/Privatrecht، سه بخش اقتصاد، شرکت انفرادی و مقایسه همه اشکال حقوقی (از جمله eGbR).",

  CHEAT_SHEET_HTML: `
    <h2>📋 خلاصه تک‌صفحه‌ای ۶ موضوع دقیق Herr Gent (آرشیو LF1 — به‌روز ۲۰۲۶)</h2>
    <p style="font-size:0.86rem;color:var(--muted);margin-bottom:12px;">جمع‌بندی کامل ۶ محور حقوقی و اقتصادی با آپدیت قانونی MoPeG 2024 (eGbR).</p>

    <h3 style="margin-top:14px;color:var(--primary);">۱ و ۲. اشخاص و اهلیت‌ها (Rechtsfähigkeit vs. Geschäftsfähigkeit)</h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <tr><th>مفهوم</th><th>تعریف خیلی ساده</th><th>ماده قانون و نکته امتحان</th></tr>
        <tr><td><strong>Natürliche Person</strong></td><td>انسان واقعی (از تولد تا مرگ)</td><td>§ 1 BGB — حتی نوزاد ۱ روزه هم Rechtsfähig است (می‌تواند ارث ببرد).</td></tr>
        <tr><td><strong>Juristische Person</strong></td><td>سازمان یا شرکت با شخصیت قانونی مستقل (توسط مدیر/ارکانش عمل می‌کند)</td><td>خصوصی (با ثبت: GmbH, AG, eG, e.V.) | عمومی (با قانون: شهرداری تریر، IHK).</td></tr>
        <tr><td><strong>Rechtsfähigkeit</strong></td><td>توانایی داشتن حق و تکلیف (صاحب ملک شدن، ارث بردن)</td><td>هر انسانی از لحظه تولد کامل دارد (هیچ ربطی به سن ندارد).</td></tr>
        <tr><td><strong>Geschäftsfähigkeit</strong></td><td>توانایی بستن قرارداد معتبر به تنهایی</td><td>بستگی به سن دارد؛ سه پله: زیر ۷ سال / ۷ تا ۱۷ سال / بالای ۱۸ سال.</td></tr>
      </table>
    </div>

    <div class="table-wrap">
      <table class="cheat-table">
        <tr><th>سن</th><th>وضعیت (BGB)</th><th>وضعیت قرارداد بدون والدین</th><th>استثناهای مهم امتحان</th></tr>
        <tr><td><strong>۰ تا ۶ سال</strong> (زیر ۷)</td><td><strong>geschäftsunfähig</strong> (§ 104)</td><td><strong>nichtig</strong> (از اساس باطل — § 105)</td><td>هیچ استثنایی ندارد؛ حتی خرید ۱ یورویی هم قانوناً باطل است.</td></tr>
        <tr>
          <td><strong>۷ تا ۱۷ سال</strong></td>
          <td><strong>beschränkt geschäftsfähig</strong> (§ 106)</td>
          <td><strong>schwebend unwirksam</strong> (معلق تا تایید والدین: Einwilligung قبل / Genehmigung بعد)</td>
          <td>
            <ul class="clean-list">
              <li>هدیه خالص بدون شرط (§ 107)</li>
              <li>پول توجیبی نقدی <strong>Taschengeldparagraph</strong> (§ 110 — <u>قسطی و آبونمان ممنوع</u>)</li>
              <li>کار با اجازه والدین (§ 113 — <u>آوسبیلدونگ نیاز به امضای والدین دارد</u>)</li>
            </ul>
          </td>
        </tr>
        <tr><td><strong>۱۸ سال به بالا</strong></td><td><strong>voll geschäftsfähig</strong> (§ 2)</td><td><strong>voll wirksam</strong> (فوراً کاملاً معتبر)</td><td>تنها استثنا: اختلال روانی دائمی (§ 104 Nr. 2).</td></tr>
      </table>
    </div>

    <h3 style="margin-top:18px;color:var(--primary);">۳. Körperschaften des öffentlichen Rechts در برابر Privatrecht</h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <tr><th>دسته</th><th>چطور به وجود می‌آید؟</th><th>مثال‌های قطعی امتحان</th></tr>
        <tr>
          <td><strong>Körperschaft des öffentlichen Rechts</strong></td>
          <td>با قانون یا اقدام دولتی (Gesetz / Verwaltungsakt)</td>
          <td>
            <ul class="clean-list">
              <li><strong>Gebietskörperschaft:</strong> Bund, Länder, Gemeinden (مثل <strong>Stadtverwaltung Trier</strong>)</li>
              <li><strong>Personalkörperschaft:</strong> <strong>IHK Trier</strong>, HWK, Ärztekammer</li>
              <li><em>تله:</em> بیمارستان دولتی و ARD/ZDF می‌شوند <strong>Anstalt</strong>، نه Körperschaft!</li>
            </ul>
          </td>
        </tr>
        <tr><td><strong>Körperschaft des Privatrechts</strong></td><td>با ثبت در دفتر ثبت (Registereintragung)</td><td><strong>e.V.</strong> (انجمن ثبت‌شده)، <strong>GmbH</strong>، <strong>UG</strong>، <strong>AG</strong>، <strong>eG</strong></td></tr>
      </table>
    </div>

    <h3 style="margin-top:18px;color:var(--primary);">۴. سه بخش اقتصاد (Drei-Sektoren-Modell)</h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <tr><th>بخش</th><th>کارش چیست؟</th><th>مثال‌ها</th></tr>
        <tr><td><strong>Primärer Sektor</strong> (بخش اول)</td><td>برداشت مستقیم مواد خام از طبیعت (Urproduktion)</td><td>کشاورزی (Landwirtschaft)، جنگلداری (Forstwirtschaft)، ماهیگیری (Fischerei)</td></tr>
        <tr><td><strong>Sekundärer Sektor</strong> (بخش دوم)</td><td>فرآوری مواد خام و ساخت کالا (Produzierendes Gewerbe)</td><td>صنعت (کارخانه ماشین)، صنایع دستی (نجاری/نانوایی)، ساخت‌وساز (Bau)</td></tr>
        <tr><td><strong>Tertiärer Sektor</strong> (بخش سوم)</td><td>خدمات (Dienstleistungssektor — بزرگ‌ترین بخش در آلمان، بالای ۷۰٪)</td><td>تجارت/فروشگاه (Handel)، بانک/بیمه، <strong>خدمات IT</strong>، <strong>شهرداری تریر (Verwaltung)</strong></td></tr>
      </table>
    </div>

    <h3 style="margin-top:18px;color:var(--primary);">۵ و ۶. مقایسه فشرده اشکال حقوقی شرکت‌ها (Rechtsformen — آپدیت MoPeG 2024)</h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <tr><th>شرکت</th><th>دسته و ثبت</th><th>سرمایه و موسس</th><th>مسئولیت (Haftung)</th><th>نکته طلایی امتحان (۲۰۲۶)</th></tr>
        <tr><td><strong>Einzelunternehmen</strong></td><td>انفرادی (e.K. ➔ HRA)</td><td>۱ نفر، بدون حداقل</td><td>نامحدود (کل مال شخصی)</td><td>سریع‌ترین تاسیس؛ کل سود و کل ریسک مال یک نفر.</td></tr>
        <tr><td><strong>GbR / eGbR</strong> (§ 705 BGB)</td><td>شخصی (اختیاری <strong>eGbR در Gesellschaftsregister</strong>)</td><td>حداقل ۲ نفر، ۰ €</td><td>نامحدود شخصی</td><td>محضر نمی‌خواهد و مدیر خارجی مجاز نیست؛ <strong>آپدیت MoPeG 2024:</strong> امکان ثبت به عنوان <strong>eGbR</strong> در <em>Gesellschaftsregister</em> (الزامی برای خرید ملک/ثبت دارایی در دفاتر رسمی).</td></tr>
        <tr><td><strong>OHG</strong></td><td>شخصی (HRA)</td><td>حداقل ۲ نفر، ۰ €</td><td>unmittelbar, unbeschränkt, solidarisch</td><td>اعتبار بانکی بالا؛ آپدیت MoPeG 2024: تقسیم سود جدید بر اساس سهم سرمایه (حذف نرخ ثابت ۴٪ قدیمی).</td></tr>
        <tr><td><strong>KG</strong></td><td>شخصی (HRA)</td><td>حداقل ۲ نفر، ۰ €</td><td>Komplementär نامحدود / Kommanditist محدود به Einlage</td><td>Kommanditist مدیریت ندارد (فقط کنترل)؛ تا واریز کامل Einlage به اندازه مابه‌التفاوت ضامن شخصی است.</td></tr>
        <tr><td><strong>GmbH &amp; Co. KG</strong></td><td><strong>شخصی</strong> (HRA)</td><td>GmbH + شریک محدود</td><td>هیچ آدمی با مال شخصی ضامن نیست</td><td>تله IHK: با وجود اسم GmbH، این شرکت <strong>Personengesellschaft</strong> است.</td></tr>
        <tr><td><strong>GmbH</strong></td><td>سرمایه‌ای (HRB)</td><td>از ۱ نفر، <strong>25.000 € Stammkapital</strong></td><td>محدود به دارایی شرکت</td><td>مدیر خارجی مجاز؛ Aufsichtsrat فقط بالای <strong>500 کارمند</strong> اجباری.</td></tr>
        <tr><td><strong>UG (haftungsb.)</strong></td><td>سرمایه‌ای (HRB)</td><td>از ۱ نفر، <strong>1 €</strong></td><td>محدود به دارایی شرکت</td><td>هر سال <strong>۲۵٪ سود</strong> ذخیره اجباری تا رسیدن به ۲۵.۰۰۰ €.</td></tr>
        <tr><td><strong>AG</strong></td><td>سرمایه‌ای (HRB)</td><td>از ۱ نفر، <strong>50.000 € Grundkapital</strong></td><td>محدود به دارایی شرکت</td><td>۳ رکن (HV ➔ AR ➔ Vorstand)؛ حساس >75%؛ <strong>Sperrminorität >25%</strong>.</td></tr>
        <tr><td><strong>eG</strong> (تعاونی)</td><td>تعاونی (GnR)</td><td>حداقل <strong>۳ عضو</strong></td><td>دارایی تعاونی</td><td>هدف: حمایت از اعضا؛ <strong>هر عضو دقیقاً ۱ رأی</strong> مستقل از سرمایه.</td></tr>
      </table>
    </div>
  `,

  LEARN_MODULES: [
    {
      id: "ex_l1",
      title: "۱. شخص حقیقی و شخص حقوقی (Natürliche vs. Juristische Person) 🔴",
      blocks: [
        { h: "فرق این دوتا چیه؟", p: "<ul class='clean-list'><li><span class='chip'>Natürliche Person</span> (شخص حقیقی): هر انسان زنده‌ای از لحظه تکمیل تولد تا مرگ (<span class='chip'>§ 1 BGB</span>).</li><li><span class='chip'>Juristische Person</span> (شخص حقوقی): یک سازمان یا شرکت که قانون به او هویت مستقل می‌دهد تا بتواند خودش صاحب حساب بانکی شود، قرارداد ببندد و شکایت کند (مثل GmbH، AG یا <strong>Stadtverwaltung Trier</strong>). چون خودش دست و پا ندارد، از طریق مدیرانش (<span class='chip'>Organe</span> مثل Geschäftsführer، Vorstand یا Oberbürgermeister) عمل می‌کند.</li></ul>" }
      ],
      simpleAlt: "تصور کن تو (انسان واقعی) می‌شوی شخص حقیقی. حالا شرکت BMW خودش یک ساختمان و یک نام است و نمی‌تواند خودش خودکار بگیرد دستش امضا کند، ولی از نظر قانون مثل یک آدم مستقل است: خودش حساب بانکی دارد، مالیات می‌دهد و اگر محصول خراب بسازد از خود BMW شکایت می‌کنند نه از کارگرش! به این شخصیت قانونی می‌گویند <strong>Juristische Person</strong>.",
      storyAlt: "تله امتحان: همیشه یادت باشد شخص حقوقی فقط از طریق <strong>Organe</strong> (مدیرعامل در GmbH، هیئت مدیره در AG، یا شهردار در Stadtverwaltung Trier) قرارداد می‌بندد."
    },
    {
      id: "ex_l2",
      title: "۲. تفاوت طلایی Rechtsfähigkeit و Geschäftsfähigkeit (§§ 1, 2, 104–113 BGB) 🔴",
      blocks: [
        { h: "اصلاً این دو تا کلمه چه فرقی با هم دارن؟", p: "<ul class='clean-list'><li><span class='chip'>Rechtsfähigkeit</span> (اهلیت تمتع / صاحب حق بودن): یعنی بتوانی صاحب حق و تکلیف شوی (مثلاً صاحب یک خانه شوی یا ارث ببری). <strong>هر انسانی از لحظه تولد تا مرگ ۱۰۰٪ این را دارد</strong> — حتی یک نوزاد ۲ روزه!</li><li><span class='chip'>Geschäftsfähigkeit</span> (اهلیت معامله / قرارداد بستن): یعنی بتوانی <strong>خودت به تنهایی</strong> قرارداد قانونی معتبر ببندی. این یکی کاملاً به <strong>سن</strong> بستگی دارد.</li></ul>" },
        { h: "سه پله سنی Geschäftsfähigkeit در قانون BGB آلمان", p: "<ul class='clean-list'><li><strong>زیر ۷ سال</strong> (<span class='chip'>geschäftsunfähig, § 104</span>): هر قراردادی ببندد از اساس باطل است (<span class='chip'>nichtig, § 105</span>).</li><li><strong>۷ تا ۱۷ سال</strong> (<span class='chip'>beschränkt geschäftsfähig, § 106</span>): قراردادش بدون اجازه والدین معلق و بی‌اعتبار است (<span class='chip'>schwebend unwirksam</span>). اجازه <strong>قبل از کار</strong> می‌شود <span class='chip'>Einwilligung</span>، تایید <strong>بعد از کار</strong> می‌شود <span class='chip'>Genehmigung</span>.</li><li><strong>۱۸ سال تمام به بالا</strong> (<span class='chip'>voll geschäftsfähig, § 2</span>): هر قراردادی ببندد فوراً کاملاً معتبر است.</li></ul>" },
        { h: "استثناهای خیلی مهم ۷ تا ۱۷ ساله‌ها (تله‌های قطعی امتحان)", p: "<ul class='clean-list'><li><span class='chip'>§ 107 BGB</span> (فقط نفع قانونی / <em>lediglich rechtlich vorteilhaft</em>): مثلاً هدیه نقدی بدون شرط ➔ بدون والدین هم معتبر است.</li><li><span class='chip'>§ 110 BGB</span> (<strong>Taschengeldparagraph</strong>): اگر نوجوان با پول توجیبی خودش چیزی را <strong>نقدی و کامل</strong> بخرد معتبر است. <strong>تله بزرگ:</strong> خرید <u>قسطی (Ratenkauf)</u> یا <u>قرارداد اشتراک ماهانه (Handyvertrag)</u> اصلاً شامل § 110 نمی‌شود!</li><li><span class='chip'>§ 113 BGB</span> (قرارداد کار با اجازه والدین): <strong>تله بزرگ:</strong> قرارداد کارآموزی (<strong>Ausbildungsvertrag</strong>) استثناست و حتماً امضای والدین را می‌خواهد!</li></ul>" }
      ],
      simpleAlt: "فرض کن یک نوزاد ۱ ماهه از پدربزرگش خانه ارث می‌برد. آیا می‌تواند صاحب آن خانه شود؟ <strong>بله!</strong> چون <strong>Rechtsfähig</strong> است. آیا آن نوزاد می‌تواند فردا برود بنگاه آن خانه را بفروشد؟ <strong>نه!</strong> چون <strong>Geschäftsunfähig</strong> است. فرق Rechtsfähigkeit و Geschäftsfähigkeit دقیقاً همین است.",
      storyAlt: "دو کلمه را قاطی نکن:<ul class='clean-list'><li><strong>Einwilligung</strong> = اجازه <u>قبل</u> از معامله (اولش E مثل Erste = اول).</li><li><strong>Genehmigung</strong> = تایید <u>بعد</u> از معامله.</li></ul>"
    },
    {
      id: "ex_l3",
      title: "۳. Körperschaften des öffentlichen Rechts در برابر Privatrecht 🔴",
      blocks: [
        { h: "فرق حقوق عمومی و خصوصی در اشخاص حقوقی", p: "<ul class='clean-list'><li><strong>حقوق عمومی (<span class='chip'>öffentliches Recht</span>):</strong> با قانون یا دستور دولتی ساخته می‌شوند و وظایف عمومی دارند: <span class='chip'>Gebietskörperschaft</span> (دولت فدرال، ایالت‌ها، شهرداری‌ها مثل <strong>Stadtverwaltung Trier</strong>) و <span class='chip'>Personalkörperschaft</span> (<strong>IHK Trier</strong>، HWK، نظام پزشکی). <em>مراقب تله باش:</em> بیمارستان دولتی و ARD/ZDF می‌شوند <span class='chip'>Anstalt</span> نه Körperschaft!</li><li><strong>حقوق خصوصی (<span class='chip'>Privatrecht / Zivilrecht</span>):</strong> با ثبت در دفتر ثبت (Register) ساخته می‌شوند: <span class='chip'>e.V.</span> (انجمن)، <span class='chip'>GmbH</span>، <span class='chip'>UG</span>، <span class='chip'>AG</span>، <span class='chip'>eG</span>.</li></ul>" }
      ],
      simpleAlt: "اگر یک سازمان کار «دولتی/شهری/عمومی» می‌کند و نمی‌توانی هر وقت خواستی خودت یکی شبیهش بسازی (مثل شهرداری تریر یا IHK)، می‌شود <strong>öffentliches Recht</strong>. ولی اگر بتوانی فردا بروی محضر و بسازی (مثل باشگاه ورزشی e.V. یا شرکت GmbH)، می‌شود <strong>Privatrecht</strong>.",
      storyAlt: "سه مثال کلیدی نمودار صفحه ۱ جزوه 8.2:<ul class='clean-list'><li><strong>Stadtverwaltung Trier</strong> ➔ Gebietskörperschaft des öffentlichen Rechts</li><li><strong>IHK</strong> ➔ Personalkörperschaft des öffentlichen Rechts</li><li><strong>GmbH / AG / e.V.</strong> ➔ Körperschaft des Privatrechts</li></ul>"
    },
    {
      id: "ex_l4",
      title: "۴. سه بخش اقتصاد: Primärer, Sekundärer & Tertiärer Sektor 🔴",
      blocks: [
        { h: "مدل سه‌بخشی اقتصاد (Drei-Sektoren-Modell)", p: "<ul class='clean-list'><li><span class='chip'>Primärer Sektor</span> (بخش اول / استخراجی — <em>Urproduktion</em>): برداشت مستقیم مواد خام از طبیعت ➔ کشاورزی، جنگلداری، ماهیگیری.</li><li><span class='chip'>Sekundärer Sektor</span> (بخش دوم / تولیدی — <em>Produzierendes Gewerbe</em>): تبدیل مواد خام به کالای فیزیکی ➔ کارخانه‌ها (خودرو، شیمی)، صنایع دستی (نجاری، نانوایی)، ساخت‌وساز.</li><li><span class='chip'>Tertiärer Sektor</span> (بخش سوم / خدماتی — <em>Dienstleistungen</em>): فروش، پشتیبانی و خدمات ➔ فروشگاه‌ها (Handel)، بانک و بیمه، <strong>شرکت‌های IT</strong>، آموزش و <strong>شهرداری تریر (öffentliche Verwaltung)</strong>.</li></ul>" }
      ],
      simpleAlt: "مسیر یک تکه چوب:<ul class='clean-list'><li>درخت را در جنگل قطع می‌کنند ➔ <strong>بخش ۱ (Primär)</strong>.</li><li>در کارگاه از آن چوب میز می‌سازند ➔ <strong>بخش ۲ (Sekundär)</strong>.</li><li>در فروشگاه میز را می‌فروشند و با نرم‌افزار IT فاکتور می‌زنند ➔ <strong>بخش ۳ (Tertiär)</strong>.</li></ul>",
      storyAlt: "در آلمان امروز بالای ۷۰٪ شاغلان در <strong>Tertiärer Sektor</strong> کار می‌کنند. به این تحول از کشاورزی به صنعت و سپس خدمات می‌گویند <span class='chip'>Strukturwandel / Tertiärisierung</span>."
    },
    {
      id: "ex_l5",
      title: "۵. شرکت انفرادی (Einzelunternehmung) در برابر شرکت‌های شخصی و سرمایه‌ای 🔴",
      blocks: [
        { h: "سه دسته بزرگ دنیای کسب‌وکار", p: "<ul class='clean-list'><li><span class='chip'>Einzelunternehmung</span>: فقط <strong>یک نفر</strong> مالک و مدیر است. ساده و ارزان تاسیس می‌شود، کل سود مال خودش است، ولی با <strong>کل دارایی شخصی‌اش</strong> مسئول است.</li><li><span class='chip'>Personengesellschaften</span> (مثل GbR/eGbR, OHG, KG, GmbH &amp; Co. KG): حداقل <strong>۲ نفر</strong> شریک می‌شوند؛ محور اصلی «شخص شرکا» است که خودشان کار و مدیریت می‌کنند؛ شخصیت حقوقی مستقل (Juristische Person) ندارند.</li><li><span class='chip'>Kapitalgesellschaften</span> (مثل GmbH, UG, AG): محور اصلی «سرمایه» است؛ خودشان یک <strong>Juristische Person</strong> مستقل هستند؛ حداقل سرمایه قانونی دارند (جز UG با ۱ €)؛ مسئولیتشان <strong>محدود به دارایی شرکت</strong> است و می‌توان مدیر خارجی استخدام کرد.</li></ul>" }
      ],
      simpleAlt: "<strong>انفرادی</strong> = یک مغازه که فقط خودتی و هر سود و بدهی پای خودت است. <strong>Personengesellschaft</strong> = چند دوست کنار هم با مال شخصی پشت هم می‌ایستند. <strong>Kapitalgesellschaft</strong> = یک گاوصندوق قانونی (مثل GmbH با ۲۵ هزار یورو)؛ طلبکار فقط به دارایی داخل شرکت دسترسی دارد نه خانه شخصی تو!",
      storyAlt: "دلایل تبدیل شرکت انفرادی به شرکت چندنفره: نیاز به سرمایه بیشتر، تقسیم کار/تخصص، برنامه‌ریزی جانشینی و کاهش ریسک شخصی."
    },
    {
      id: "ex_l6",
      title: "۶. همه اشکال حقوقی بخش خصوصی (Rechtsformen) + آپدیت MoPeG 2024 🔴",
      blocks: [
        { h: "نکات مقایسه سریع (به‌روز ۲۰۲۶)", p: "<ul class='clean-list'><li><strong>GbR / eGbR (آپدیت MoPeG 2024):</strong> حداقل ۲ نفر، بدون حداقل سرمایه و بدون مدیر خارجی، مسئولیت شخصی نامحدود. طبق اصلاحیه <strong>MoPeG (از ۱ ژانویه ۲۰۲۴)</strong>، یک GbR می‌تواند به صورت اختیاری به عنوان <strong><span class='chip'>eGbR</span> (eingetragene GbR)</strong> در دفتر جدید <strong><span class='chip'>Gesellschaftsregister</span></strong> ثبت شود (و اگر بخواهد ملک بخرد یا سهام شرکتی را ثبت کند، ثبت eGbR الزامی است!).</li><li><strong>OHG:</strong> برای تاجران (Handelsgewerbe) در HRA ثبت می‌شود؛ مسئولیت <strong>unmittelbar, unbeschränkt, solidarisch</strong>. (طبق MoPeG 2024، تقسیم سود پیش‌فرض ۴٪ قدیمی حذف شده و بر اساس سهم مشارکت است).</li><li><strong>KG vs. GmbH &amp; Co. KG:</strong> در KG شریک Komplementär ضامن کامل و Kommanditist محدود است. در GmbH &amp; Co. KG یک GmbH جای Komplementär می‌نشیند تا هیچ انسانی با مال شخصی ضامن نشود — اما هنوز <strong>Personengesellschaft</strong> است.</li><li><strong>GmbH vs. UG vs. AG:</strong> سرمایه ۲۵هزار (Stammkapital) / ۱ یورو (+۲۵٪ ذخیره) / ۵۰هزار (Grundkapital). در AG سه رکن (HV ➔ AR ➔ Vorstand) و Sperrminorität >25%. در GmbH هیئت نظارت فقط بالای ۵۰۰ کارمند اجباری است.</li><li><strong>eG (تعاونی):</strong> حداقل ۳ عضو، هدف حمایت از اعضا (Förderzweck)، <strong>۱ عضو = ۱ رأی</strong>.</li></ul>" }
      ],
      simpleAlt: "۴ کلیدواژه سریع سر جلسه:<ul class='clean-list'><li>سرمایه: GmbH=25k | AG=50k | UG=1€(+25%).</li><li>دو مدل شریک: KG (Komplementär ضامن، Kommanditist محدود).</li><li>هر نفر ۱ رأی: فقط تعاونی (eG).</li><li>ثبت اختیاری در Gesellschaftsregister (MoPeG 2024): <strong>eGbR</strong>!</li></ul>",
      storyAlt: "تله آخر: UG همیشه <strong>haftungsbeschränkt</strong> (مسئولیت محدود) است؛ و با وجود MoPeG 2024، مسئولیت شرکای eGbR همچنان شخصی و نامحدود باقی می‌ماند!"
    }
  ],

  MC_QUESTIONS: [
    // --- TOPIC 1 & 2: NATÜRLICHE/JURISTISCHE PERSON & RECHTS-/GESCHÄFTSFÄHIGKEIT (ex1..ex14) ---
    { id:"ex1", tier:1, topic:"Rechts- & Geschäftsfähigkeit",
      deQ:"Wann beginnt und wann endet die Rechtsfähigkeit einer natürlichen Person gemäß § 1 BGB?",
      faQ:"طبق ماده ۱ قانون مدنی آلمان (BGB)، اهلیت تمتع (Rechtsfähigkeit) یک انسان از کی شروع میشه و کی تموم میشه؟",
      options:[
        {de:"Sie beginnt mit der Vollendung der Geburt und endet mit dem Tod.", fa:"از لحظه تکمیل تولد شروع می‌شود و با مرگ پایان می‌یابد."},
        {de:"Sie beginnt mit der Vollendung des 7. Lebensjahres und endet mit dem Renteneintritt.", fa:"از ۷ سالگی شروع می‌شود و با بازنشستگی پایان می‌یابد."},
        {de:"Sie beginnt mit der Volljährigkeit (18 Jahre) und endet mit dem Verlust der Geschäftsfähigkeit.", fa:"از ۱۸ سالگی (سن قانونی) شروع می‌شود و با از دست دادن اهلیت معامله پایان می‌یابد."},
        {de:"Sie beginnt erst mit der Eintragung des Namens beim Einwohnermeldeamt bzw. Handelsregister.", fa:"فقط با ثبت رسمی نام در اداره ثبت احوال یا دفتر تجاری شروع می‌شود."}
      ], ans:0,
      deExp:"§ 1 BGB: Die Rechtsfähigkeit des Menschen beginnt mit der Vollendung der Geburt (und endet mit dem Tod). Auch ein Säugling ist bereits voll rechtsfähig!",
      faExp:"حواست باشه Rechtsfähigkeit رو با Geschäftsfähigkeit قاطی نکنی! هر نوزادی از همون لحظه‌ای که به دنیا میاد، صاحب حق و تکلیفه (مثلاً می‌تونه ارث ببره یا صاحب ملک بشه).",
      trapNote:"۷ سالگی و ۱۸ سالگی مربوط به Geschäftsfähigkeit (اهلیت بستن قرارداد) هستن، نه Rechtsfähigkeit!",
      hook:"تولد تا مرگ = Rechtsfähigkeit (§ 1 BGB) | سن ۷ و ۱۸ = Geschäftsfähigkeit!" },

    { id:"ex2", tier:1, topic:"Rechts- & Geschäftsfähigkeit",
      deQ:"Worin besteht der genaue rechtliche Unterschied zwischen Rechtsfähigkeit und Geschäftsfähigkeit?",
      faQ:"فرق دقیق قانونی بین Rechtsfähigkeit و Geschäftsfähigkeit چیه؟",
      options:[
        {de:"Rechtsfähigkeit ist die Fähigkeit, Träger von Rechten und Pflichten zu sein; Geschäftsfähigkeit ist die Fähigkeit, selbstständig wirksame Rechtsgeschäfte (Willenserklärungen) abzuschließen.", fa:"Rechtsfähigkeit یعنی توانایی داشتن حق و تکلیف (مثلاً مالک شدن)؛ Geschäftsfähigkeit یعنی توانایی بستن قرارداد معتبر به تنهایی."},
        {de:"Rechtsfähigkeit besitzen ausschließlich volljährige Personen ab 18 Jahren; Geschäftsfähigkeit besitzt dagegen jeder Mensch ab der Geburt.", fa:"فقط افراد بالای ۱۸ سال Rechtsfähig هستند و هر نوزادی از بدو تولد Geschäftsfähig است."},
        {de:"Rechtsfähigkeit gilt nur für juristische Personen wie eine GmbH; Geschäftsfähigkeit gilt ausschließlich für natürliche Personen.", fa:"Rechtsfähigkeit فقط برای شرکت‌هاست و Geschäftsfähigkeit فقط برای انسان‌ها."},
        {de:"Beide Begriffe bedeuten juristisch dasselbe und bezeichnen die Erlaubnis, ein Gewerbe anzumelden.", fa:"هر دو مفهوم از نظر حقوقی یکسان‌اند و به معنی اجازه ثبت کسب‌وکار هستند."}
      ], ans:0,
      deExp:"Rechtsfähigkeit = Rechte & Pflichten haben (z. B. Eigentümer sein, erben). Geschäftsfähigkeit = selbst wirksame Verträge schließen (altersabhängig).",
      faExp:"به زبون ساده: یه بچه ۲ ساله می‌تونه صاحب یه خونه باشه (Rechtsfähig هست)، ولی خودش نمی‌تونه بره اون خونه رو بفروشه (Geschäftsfähig نیست)!",
      trapNote:"گزینه ۲ دقیقاً تعریف این دو تا رو جابه‌جا کرده تا سر جلسه گولت بزنه!",
      hook:"Rechtsfähigkeit = صاحب حق بودن | Geschäftsfähigkeit = قرارداد بستن!" },

    { id:"ex3", tier:1, topic:"Rechts- & Geschäftsfähigkeit",
      deQ:"Ein 6-jähriges Kind kauft ohne Wissen seiner Eltern im Kiosk eine Zeitschrift für 3,50 €. Wie ist die Rechtslage nach dem BGB?",
      faQ:"یک کودک ۶ ساله بی‌خبر از پدر و مادرش از دکه یک مجله ۳.۵۰ یورویی می‌خره. وضعیت قانونی این خرید طبق BGB چیه؟",
      options:[
        {de:"Der Kaufvertrag ist voll wirksam, weil 3,50 € unter die Bagatellgrenze des Taschengeldparagraphen (§ 110 BGB) fallen.", fa:"خرید کاملاً معتبر است چون ۳.۵۰ یورو مبلغ کمی است و شامل قانون پول توجیبی می‌شود."},
        {de:"Das Kind ist geschäftsunfähig (§ 104 BGB); seine Willenserklärung ist daher von Anfang an nichtig (§ 105 BGB).", fa:"کودک زیر ۷ سال فاقد اهلیت معامله (§ 104) است؛ بنابراین معامله او از همان ابتدا کاملاً باطل (nichtig) است."},
        {de:"Der Kaufvertrag ist schwebend unwirksam und wird sofort wirksam, sobald die Eltern ihn nachträglich genehmigen.", fa:"قرارداد معلق است و با تایید بعدی والدین (Genehmigung) معتبر می‌شود."},
        {de:"Das Kind ist beschränkt geschäftsfähig und darf nur bei Bargeschäften unter 10 € allein Verträge schließen.", fa:"کودک اهلیت محدود دارد و برای خریدهای نقدی زیر ۱۰ یورو مجاز است."}
      ], ans:1,
      deExp:"Unter 7 Jahren = geschäftsunfähig (§ 104 Nr. 1 BGB) → Willenserklärung ist nichtig (§ 105 BGB)! Eine Genehmigung durch Eltern ist NICHT möglich, und § 110 gilt erst ab 7 Jahren.",
      faExp:"این از معروف‌ترین تله‌های امتحانه! قانون پول توجیبی (§ 110) و تایید بعدی والدین فقط برای <strong>۷ تا ۱۷ سال</strong> هست. زیر ۷ سال قرارداد کلاً <strong>nichtig (باطل)</strong> هست حتی برای ۱ یورو!",
      trapNote:"خیلی‌ها گول مبلغ کم (۳.۵۰ €) رو می‌خورن و Taschengeldparagraph می‌زنن — ولی زیر ۷ سال اصلاً Taschengeldparagraph نداریم!",
      hook:"زیر ۷ سال = geschäftsunfähig = همیشه nichtig (باطل محض)!" },

    { id:"ex4", tier:1, topic:"Rechts- & Geschäftsfähigkeit",
      deQ:"Die 15-jährige Hannah schließt ohne Wissen ihrer Eltern einen 24-monatigen Fitnessstudio-Vertrag (30 €/Monat) ab. Wie ist der Vertrag rechtlich zu bewerten?",
      faQ:"هانا ۱۵ سالشه و بی‌خبر از والدینش یک قرارداد ۲۴ ماهه باشگاه (ماهی ۳۰ یورو) امضا می‌کنه. وضعیت این قرارداد چیه؟",
      options:[
        {de:"Sofort wirksam nach § 110 BGB, sofern Hannah jeden Monat genug Taschengeld erhält.", fa:"فوراً معتبر طبق قانون پول توجیبی، به شرطی که هر ماه پول توجیبی کافی بگیرد."},
        {de:"Von Anfang an unheilbar nichtig (§ 105 BGB), sodass selbst die Eltern den Vertrag nicht mehr retten können.", fa:"از ابتدا کاملاً باطل است و حتی والدین هم نمی‌توانند تاییدش کنند."},
        {de:"Schwebend unwirksam (§ 108 BGB), da Hannah beschränkt geschäftsfähig ist; der Vertrag wird erst durch Genehmigung der Eltern wirksam.", fa:"معلق و بی‌اعتبار (schwebend unwirksam) است چون هانا اهلیت محدود دارد؛ فقط با تایید بعدی والدین (Genehmigung) معتبر می‌شود."},
        {de:"Sofort wirksam nach § 107 BGB, weil Sport gesundheitlich vorteilhaft für Jugendliche ist.", fa:"فوراً معتبر طبق ماده ۱۰۷ چون ورزش برای سلامتی نوجوانان مفید است."}
      ], ans:2,
      deExp:"7–17 Jahre = beschränkt geschäftsfähig (§ 106). Langfristige Verträge/Abos/Ratenkäufe fallen NICHT unter § 110! Sie sind schwebend unwirksam (§ 108) bis zur Genehmigung der Eltern.",
      faExp:"حواست باشه! قرارداد باشگاه و قرارداد موبایل چون تعهد ماهانه و بدهی میاره، نه شامل § 110 (پول توجیبی) میشه نه § 107 (نفع خالص قانونی). پس میشه <strong>schwebend unwirksam</strong> تا والدین بگن آره یا نه!",
      trapNote:"تله گزینه ۴: تو § 107 منظور «نفع <u>قانونی</u>» (یعنی نداشتن هیچ تعهد پرداختی) هست، نه نفع ورزشی/سلامتی!",
      hook:"۷ تا ۱۷ سال + قرارداد قسطی/ماهانه = همیشه schwebend unwirksam!" },

    { id:"ex5", tier:1, topic:"Rechts- & Geschäftsfähigkeit",
      deQ:"Wann ist ein Kaufvertrag eines 16-Jährigen OHNE Zustimmung der Eltern nach dem „Taschengeldparagraphen“ (§ 110 BGB) ausnahmsweise wirksam?",
      faQ:"چه زمانی خرید یک نوجوان ۱۶ ساله بدون اجازه والدین طبق «قانون پول توجیبی» (§ 110 BGB) استثنائاً معتبره؟",
      options:[
        {de:"Wenn er die vertragsmäßige Leistung sofort vollständig mit Mitteln bewirkt, die ihm zu diesem Zweck oder zur freien Verfügung von den Eltern überlassen wurden.", fa:"وقتی کل مبلغ خرید را کامل و نقدی از پولی بپردازد که والدین برای همین کار یا به اختیار خودش به او داده‌اند."},
        {de:"Auch bei einem Ratenkauf über 12 Monate, solange die einzelne Monatsrate kleiner als sein monatliches Taschengeld ist.", fa:"حتی در خرید قسطی ۱۲ ماهه، تا وقتی هر قسط کمتر از پول توجیبی ماهانه‌اش باشد."},
        {de:"Nur bei Käufen unter einem gesetzlichen Höchstbetrag von exakt 50 € pro Einkauf.", fa:"فقط برای خریدهای زیر سقف قانونی دقیقاً ۵۰ یورو."},
        {de:"Wenn er die Ware auf Rechnung kauft und verspricht, sie in drei Monaten vom nächsten Geburtstagsgeld zu bezahlen.", fa:"وقتی نسیه بخرد و قول بدهد ۳ ماه بعد از پول تولدش بدهد."}
      ], ans:0,
      deExp:"§ 110 BGB verlangt, dass die Leistung bereits vollständig bewirkt (bezahlt) ist – aus überlassenen Mitteln. Eine feste Euro-Grenze (wie 50 €) gibt es im Gesetz NICHT! Ratenkauf/Rechnung sind ausgeschlossen.",
      faExp:"دو تا تله کلاسیک رو همین الان یاد بگیر: اول اینکه قانون هیچ سقف ثابتی مثل ۵۰ یورو نداره! دوم اینکه باید <strong>کل پول همون موقع نقدی پرداخت شده باشه</strong> (قسطی و نسیه ممنوع!).",
      trapNote:"خیلیا فکر می‌کنن § 110 یه سقف ۵۰ یورویی داره — کاملاً غلطه! مهم کامل پرداخت شدن از پول توجیبی بدون قسطه.",
      hook:"§ 110 = پول توجیبی + پرداخت کامل همون لحظه (هیچ سقف ثابتی نداره، قسطی ممنوع!)." },

    { id:"ex6", tier:1, topic:"Rechts- & Geschäftsfähigkeit",
      deQ:"Wie unterscheiden sich im BGB die Begriffe „Einwilligung“ und „Genehmigung“ der Eltern bei einem 16-Jährigen?",
      faQ:"در قانون BGB، تفاوت دقیق دو کلمه «Einwilligung» و «Genehmigung» والدین چیه؟",
      options:[
        {de:"Einwilligung ist die vorherige Zustimmung (§ 183 BGB); Genehmigung ist die nachträgliche Zustimmung (§ 184 BGB).", fa:"Einwilligung یعنی رضایت قبل از معامله؛ Genehmigung یعنی تایید بعد از معامله."},
        {de:"Genehmigung ist die vorherige Zustimmung; Einwilligung ist die nachträgliche Bestätigung nach Vertragsabschluss.", fa:"Genehmigung یعنی رضایت قبل از معامله و Einwilligung یعنی تایید بعدی."},
        {de:"Einwilligung gilt ausschließlich für Kinder unter 7 Jahren; Genehmigung gilt nur für Erwachsene ab 18 Jahren.", fa:"Einwilligung فقط برای زیر ۷ سال است و Genehmigung فقط برای بالای ۱۸ سال."},
        {de:"Einwilligung muss immer notariell beurkundet werden, während eine Genehmigung nur beim Amtsgericht erfolgen darf.", fa:"Einwilligung همیشه باید محضری باشد و Genehmigung فقط در دادگاه بخش."}
      ], ans:0,
      deExp:"§ 183 BGB: Einwilligung = vorherige Zustimmung. § 184 BGB: Genehmigung = nachträgliche Zustimmung. Der Oberbegriff für beides heißt „Zustimmung“.",
      faExp:"خیلی قشنگ و کاربردی! هر دو زیرمجموعه Zustimmung هستن: قبلش اجازه بدن = <strong>Einwilligung</strong> | بعدش که خریدی تایید کنن = <strong>Genehmigung</strong>.",
      trapNote:"گزینه ۲ دقیقاً برعکس کرده تا تو رو تو دام بندازه!",
      hook:"Einwilligung (اولش E مثل Erst = اول/قبل) | Genehmigung = بعد!" },

    { id:"ex7", tier:1, topic:"Rechts- & Geschäftsfähigkeit",
      deQ:"Welches Rechtsgeschäft eines 15-Jährigen ist nach § 107 BGB „lediglich rechtlich vorteilhaft“ und daher OHNE Zustimmung der Eltern sofort wirksam?",
      faQ:"کدام کار زیر برای یک نوجوان ۱۵ ساله فقط «نفع خالص قانونی» (§ 107) داره و بدون اجازه والدین فوراً معتبره؟",
      options:[
        {de:"Der Kauf eines hochwertigen Fahrrads zum extrem günstigen Schnäppchenpreis von nur 20 €.", fa:"خرید یک دوچرخه گران‌قیمت به قیمت استثنایی فقط ۲۰ یورو."},
        {de:"Die Annahme einer bedingungslosen Geldschenkung von 150 € durch die Großeltern (ohne Auflagen).", fa:"قبول یک هدیه نقدی ۱۵۰ یورویی بی‌قیدوشرط از طرف پدربزرگ و مادربزرگ."},
        {de:"Die Unterzeichnung eines Berufsausbildungsvertrags mit sehr hoher monatlicher Ausbildungsvergütung.", fa:"امضای قرارداد آوسبیلدونگ با حقوق کارآموزی ماهانه بسیار بالا."},
        {de:"Die kostenlose Übernahme eines vermieteten Wohnhauses inklusive bestehender Hypotheken und Pflichten.", fa:"قبول رایگان یک خانه که وام رهنی و تعهدات مستاجر دارد."}
      ], ans:1,
      deExp:"Lediglich rechtlich vorteilhaft (§ 107) heißt: KEINE eigene rechtliche Verpflichtung entsteht! Selbst ein 20-€-Schnäppchen erzeugt eine Zahlungspflicht; ein Ausbildungsvertrag erzeugt Arbeitspflichten.",
      faExp:"این سوال طلایی امتحان آلمانه! حتی دوچرخه ۲۰ یورویی هم چون تو رو «متعهد به پرداخت ۲۰ یورو» می‌کنه، از نظر <u>قانونی</u> فقط نفع نیست! فقط هدیه نقدی بی‌شرط هیچ تعهدی برات نمیاره.",
      trapNote:"اگه گزینه ۱ (دوچرخه ارزون) رو زدی، دقیقاً افتادی تو تله فرق «نفع اقتصادی» و «نفع قانونی»! تو قانون هر وقت حتی ۱ سنت تعهد پرداخت داشته باشی، دیگه § 107 نیست.",
      hook:"§ 107 = صفر تعهد! (فقط هدیه بی‌شرط؛ حتی معامله خیلی ارزون تعهد پرداخت داره!)" },

    { id:"ex8", tier:1, topic:"Rechts- & Geschäftsfähigkeit",
      deQ:"[IHK-Klassiker!] Ein 17-jähriger Schüler möchte seinen Berufsausbildungsvertrag als Fachinformatiker bei der Stadtverwaltung Trier allein unterschreiben. Gilt hier die Ausnahme des § 113 BGB?",
      faQ:"[سوال پرتکرار IHK!] یک دانش‌آموز ۱۷ ساله می‌خواد قرارداد آوسبیلدونگ FiSi در شهرداری تریر رو تنهایی امضا کنه. آیا استثنای ماده ۱۱۳ (قرارداد کار) اینجا جواب میده؟",
      options:[
        {de:"Ja, weil ein Ausbildungsvertrag rechtlich genauso wie ein regulärer Nebenjob behandelt wird.", fa:"بله، چون قرارداد آوسبیلدونگ دقیقاً مثل یک کار عادی حساب می‌شود."},
        {de:"Nein – § 113 BGB gilt nur für reguläre Arbeits-/Dienstverhältnisse; für einen Berufsausbildungsvertrag ist zwingend die Zustimmung der Eltern (gesetzlichen Vertreter) nötig.", fa:"خیر — ماده ۱۱۳ فقط برای کار عادی است؛ برای قرارداد آوسبیلدونگ اجباراً امضا و رضایت والدین لازم است."},
        {de:"Ja, sofern der 17-Jährige bereits das 16. Lebensjahr vollendet hat und die IHK zustimmt.", fa:"بله، به شرطی که بالای ۱۶ سال باشد و IHK موافقت کند."},
        {de:"Nein, weil Jugendliche unter 18 Jahren in Deutschland überhaupt keine Ausbildung beginnen dürfen.", fa:"خیر، چون افراد زیر ۱۸ سال اصلاً در آلمان حق شروع آوسبیلدونگ ندارند."}
      ], ans:1,
      deExp:"§ 113 BGB gilt NICHT für Ausbildungsverträge! Minderjährige Azubis brauchen zwingend die Unterschrift der gesetzlichen Vertreter (Eltern).",
      faExp:"قانون آلمان به خاطر اهمیت آینده شغلی نوجوان‌ها، قرارداد <strong>Ausbildung</strong> رو از ماده ۱۱۳ جدا کرده؛ پس زیر ۱۸ سال حتماً امضای پدر و مادر لازمه!",
      trapNote:"خیلی‌ها فکر می‌کنن چون آوسبیلدونگ حقوق داره پس زیر § 113 میره — دقیقاً همین تله امتحان IHK هست!",
      hook:"Ausbildungsvertrag unter 18 = حتماً با امضای والدین (§ 113 شاملش نمیشه!)." },

    { id:"ex9", tier:1, topic:"Natürliche & Juristische Personen",
      deQ:"Wie handelt eine juristische Person (z. B. GmbH, AG oder Stadtverwaltung Trier) im Rechtsverkehr, da sie selbst keine natürliche Handlungsfähigkeit besitzt?",
      faQ:"یک شخص حقوقی (مثل GmbH، AG یا شهرداری تریر) چون خودش دست و پا نداره، در دنیای واقعی و قراردادها چطور عمل می‌کنه؟",
      options:[
        {de:"Sie ist dauerhaft geschäftsunfähig und darf daher überhaupt keine eigenen Verträge abschließen.", fa:"برای همیشه فاقد اهلیت معامله است و اصلاً نمی‌تواند قرارداد ببندد."},
        {de:"Sie wird durch ihre gesetzlichen Organe vertreten (z. B. Geschäftsführer der GmbH, Vorstand der AG, Oberbürgermeister der Stadt).", fa:"از طریق ارکان قانونی خود نمایندگی و اداره می‌شود (مثل مدیرعامل در GmbH، هیئت مدیره در AG و شهردار در شهرداری)."},
        {de:"Jeder unbefristet angestellte Mitarbeiter besitzt automatisch gesetzliche Einzelvertretungsmacht für alle Rechtsgeschäfte.", fa:"هر کارمند با قرارداد نامحدود خودکار اختیار قانونی نمایندگی منفرد برای تمام معاملات شرکت دارد."},
        {de:"Jeder geschäftliche Vertrag muss vorab durch das Handelsregister bzw. die zuständige IHK genehmigt werden.", fa:"هر قرارداد تجاری باید پیشاپیش توسط دفتر ثبت تجاری یا IHK تایید و امضا شود."}
      ], ans:1,
      deExp:"Juristische Personen sind selbst rechtsfähig und handeln geschäftsfähig durch ihre Organe (Geschäftsführer, Vorstand, Oberbürgermeister).",
      faExp:"شخص حقوقی خودش صاحب حق و تکلیفه، ولی دست و زبانش <strong>ارکان قانونی‌اش (Organe)</strong> هستن که به نمایندگی ازش امضا می‌زنن!",
      trapNote:"شخص حقوقی Geschäftsunfähig نیست؛ از طریق ارکانش (Organe) کاملاً قرارداد معتبر می‌بنده.",
      hook:"شخص حقوقی = هویت مستقل + اجرا از طریق Organe!" },

    { id:"ex10", tier:1, topic:"Körperschaften öR vs. Privatrecht",
      deQ:"Wie entstehen juristische Personen des Privatrechts im Gegensatz zu juristischen Personen des öffentlichen Rechts (PDF 8.2 Seite 1)?",
      faQ:"طبق نمودار صفحه ۱ جزوه 8.2، اشخاص حقوقی حقوق خصوصی و اشخاص حقوقی حقوق عمومی چطور به وجود میان؟",
      options:[
        {de:"Privatrecht: durch Eintragung in ein öffentliches Register (z. B. Handels-, Vereins-, Genossenschaftsregister) | Öffentliches Recht: durch Gesetz oder staatlichen Verwaltungsakt.", fa:"حقوق خصوصی: با ثبت در دفتر ثبت (تجاری/انجمن/تعاونی) | حقوق عمومی: با قانون یا اقدام اداری دولت."},
        {de:"Privatrecht: durch notariellen Vertrag ohne Registereintragung | Öffentliches Recht: durch Beschluss einer privaten Hauptversammlung.", fa:"حقوق خصوصی: صرفاً با قرارداد محضری بدون ثبت | حقوق عمومی: با مصوبه مجمع عمومی سهامداران."},
        {de:"Privatrecht: durch Gesetz des Bundestages | Öffentliches Recht: durch Eintragung im Handelsregister B.", fa:"حقوق خصوصی: با قانون پارلمان | حقوق عمومی: با ثبت در HRB."},
        {de:"Beide entstehen formlos ohne staatliche Mitwirkung oder Registereintragung.", fa:"هر دو بی‌تشریفات و بدون ثبت یا قانون به وجود می‌آیند."}
      ], ans:0,
      deExp:"PDF 8.2 S. 1: Natürliche Personen = Geburt/Tod | Juristische Personen des privaten Rechts = Eintragung/Streichung | Juristische Personen des öffentlichen Rechts = Gesetz oder Verwaltungsakt.",
      faExp:"دقیقاً از روی همون جدول سبز و آبی صفحه ۱ جزوه معلمت! خصوصی = ثبت در Register | عمومی = قانون یا اقدام دولتی (Gesetz / Verwaltungsakt).",
      trapNote:"گزینه ۳ دقیقاً جای این دو تا رو برعکس کرده!",
      hook:"انسان=تولد | خصوصی=ثبت (Eintragung) | عمومی=قانون (Gesetz)!" },

    { id:"ex11", tier:1, topic:"Körperschaften öR vs. Privatrecht",
      deQ:"Welche drei Beispiele sind ausschließlich Körperschaften des ÖFFENTLICHEN Rechts?",
      faQ:"کدام گزینه فقط و فقط شامل Körperschaften حقوق عمومی (öffentliches Recht) هست؟",
      options:[
        {de:"Stadtverwaltung Trier (Gemeinde), Bundesland Rheinland-Pfalz und IHK Trier.", fa:"شهرداری تریر (Gemeinde)، ایالت راینلاند-فالتس و اتاق بازرگانی IHK تریر."},
        {de:"Stadtverwaltung Trier, Siemens AG und ein eingetragener Sportverein (e.V.).", fa:"شهرداری تریر، شرکت زیمنس AG و یک باشگاه ورزشی ثبت‌شده e.V."},
        {de:"GmbH, eingetragene Genossenschaft (eG) und Offene Handelsgesellschaft (OHG).", fa:"شرکت GmbH، تعاونی eG و شرکت OHG."},
        {de:"Sparkasse (Anstalt), öffentliches Krankenhaus (Anstalt) und Volkswagen AG.", fa:"اشپارکاسه (Anstalt)، بیمارستان دولتی (Anstalt) و فولکس‌واگن AG."}
      ], ans:0,
      deExp:"Gemeinden & Länder = Gebietskörperschaften öR; IHK = Personalkörperschaft öR. AG, GmbH, e.V., eG gehören zum Privatrecht; Krankenhäuser sind Anstalten öR.",
      faExp:"شهرداری تریر و ایالت = Gebietskörperschaft؛ IHK = Personalkörperschaft؛ هر سه جزو Körperschaften des öffentlichen Rechts هستن!",
      trapNote:"توی گزینه ۴، بیمارستان دولتی و Sparkasse میشن Anstalt، و VW که اصلاً خصوصی (AG) هست!",
      hook:"Körperschaft öR = دولت، ایالت، شهرداری (Gebiet) + IHK/HWK/کلیسا (Personal)!" },

    { id:"ex12", tier:1, topic:"Körperschaften öR vs. Privatrecht",
      deQ:"Worin besteht der Unterschied zwischen einer Gebietskörperschaft und einer Personalkörperschaft des öffentlichen Rechts?",
      faQ:"تفاوت بین Gebietskörperschaft و Personalkörperschaft در حقوق عمومی چیه؟",
      options:[
        {de:"Gebietskörperschaften umfassen alle Bewohner eines bestimmten Hoheitsgebiets (z. B. Bund, Land, Stadt Trier); Personalkörperschaften umfassen bestimmte Personen-/Berufsgruppen (z. B. IHK, Ärztekammer).", fa:"Gebietskörperschaft همه ساکنان یک محدوده جغرافیایی را در بر می‌گیرد (دولت، ایالت، شهر تریر)؛ Personalkörperschaft اعضای یک صنف یا گروه مشخص را (مثل IHK، نظام پزشکی)."},
        {de:"Gebietskörperschaften sind gewinnorientierte GmbHs; Personalkörperschaften sind Personengesellschaften wie OHG und KG.", fa:"اولی GmbH سودمحور است و دومی شرکت شخصی مثل OHG و KG."},
        {de:"Gebietskörperschaften haben keine eigene Rechtsfähigkeit; nur Personalkörperschaften sind juristische Personen.", fa:"Gebietskörperschaft شخصیت حقوقی ندارد و فقط Personalkörperschaft شخص حقوقی است."},
        {de:"Beide Begriffe gehören zum Zivilrecht (Privatrecht) und werden im Handelsregister A eingetragen.", fa:"هر دو جزو حقوق خصوصی هستند و در HRA ثبت می‌شوند."}
      ], ans:0,
      deExp:"PDF 8.2 S. 1: Gebietskörperschaft (Gebiet: Bund, Länder, Gemeinden, Landkreise) vs. Personalkörperschaft (Mitglieder: IHK, Ärztekammer, Religionsgemeinschaften).",
      faExp:"از خود اسمش معلومه! <strong>Gebiet</strong> = قلمرو جغرافیایی (مثل شهر تریر) | <strong>Personal</strong> = اعضای یک گروه/صنف (مثل IHK برای شرکت‌ها و کارآموزها).",
      trapNote:"هیچ‌کدوم از این دوتا خصوصی نیستن و در Handelsregister ثبت نمیشن!",
      hook:"Gebiet = نقشه و خاک (شهر/ایالت) | Personal = اعضا و صنف (IHK)!" },

    { id:"ex13", tier:1, topic:"Körperschaften öR vs. Privatrecht",
      deQ:"Welche der folgenden Einrichtungen ist eine Körperschaft des PRIVATRECHTS (Zivilrechts)?",
      faQ:"کدام‌یک از موارد زیر یک Körperschaft حقوق خصوصی (Privatrecht) هست؟",
      options:[
        {de:"Die Industrie- und Handelskammer (IHK)", fa:"اتاق بازرگانی (IHK)"},
        {de:"Ein eingetragener Verein (e.V.) oder eine GmbH / AG / eG", fa:"یک انجمن ثبت‌شده (e.V.) یا شرکت GmbH / AG / eG"},
        {de:"Ein öffentliches städtisches Krankenhaus (Anstalt öR)", fa:"یک بیمارستان دولتی شهری (Anstalt)"},
        {de:"Eine Offene Handelsgesellschaft (OHG) oder GbR", fa:"شرکت OHG یا GbR"}
      ], ans:1,
      deExp:"PDF 8.2 S. 1: Körperschaften des Zivilrechts/Privatrechts = e.V., AG, GmbH, eG. OHG und GbR sind KEINE juristischen Personen!",
      faExp:"تله خیلی خفن گزینه ۴ رو ببین! OHG و GbR هرچند تو بخش خصوصی‌اند، ولی <strong>شخص حقوقی (Juristische Person / Körperschaft) نیستن</strong> بلکه Personengesellschaft هستن!",
      trapNote:"OHG و GbR شرکت شخصی‌اند نه Körperschaft! فقط e.V., GmbH, UG, AG, eG میشن Körperschaft des Privatrechts.",
      hook:"Körperschaft Privatrecht = e.V. + GmbH + AG + eG (نه OHG/GbR!)." },

    { id:"ex14", tier:2, topic:"Rechts- & Geschäftsfähigkeit",
      deQ:"Wie unterscheiden sich im BGB die Folgen „nichtig“ (§ 105) und „schwebend unwirksam“ (§ 108)?",
      faQ:"تفاوت دو عبارت «nichtig» و «schwebend unwirksam» در قانون قراردادهای آلمان چیه؟",
      options:[
        {de:"„Nichtig“ bedeutet von Anfang an endgültig ungültig (unheilbar); „schwebend unwirksam“ bedeutet vorläufig ungültig, kann aber durch nachträgliche Genehmigung der Eltern wirksam werden.", fa:"nichtig یعنی از اساس برای همیشه باطل و غیرقابل اصلاح؛ schwebend unwirksam یعنی فعلاً معلق است اما با تایید بعدی والدین می‌تواند معتبر شود."},
        {de:"„Nichtig“ kann jederzeit von den Eltern geheilt werden; „schwebend unwirksam“ ist für immer unheilbar ungültig.", fa:"nichtig هر وقت والدین بخواهند اصلاح می‌شود و schwebend برای همیشه باطل است."},
        {de:"Beide Begriffe bedeuten, dass der Vertrag erst nach genau 14 Tagen automatisch gültig wird.", fa:"هر دو یعنی قرارداد بعد از دقیقاً ۱۴ روز خودکار معتبر می‌شود."},
        {de:"„Schwebend unwirksam“ gilt ausschließlich für Verträge von Volljährigen ab 18 Jahren.", fa:"schwebend unwirksam فقط برای بزرگسالان بالای ۱۸ سال است."}
      ], ans:0,
      deExp:"Nichtig = tot von Anfang an (z. B. Kind unter 7). Schwebend unwirksam = im Schwebezustand (7–17 Jahre), Eltern können genehmigen oder verweigern.",
      faExp:"مثل دو وضعیت چراغ راهنمایی: <strong>nichtig</strong> = قرمز دائمی و تمام! <strong>schwebend unwirksam</strong> = زرد و منتظر تا پدر و مادر بگن سبز بشه یا قرمز!",
      trapNote:"گزینه ۲ دقیقاً برعکس گفته!",
      hook:"nichtig = مرده از اول (زیر ۷) | schwebend = رو هوا منتظر والدین (۷ تا ۱۷)!" },

    // --- TOPIC 4: DIE DREI WIRTSCHAFTSSEKTOREN (ex15..ex20) ---
    { id:"ex15", tier:1, topic:"3 Wirtschaftssektoren",
      deQ:"Wie sind die drei Wirtschaftssektoren (Drei-Sektoren-Modell) fachlich korrekt definiert?",
      faQ:"تعریف دقیق سه بخش اقتصاد در مدل سه‌بخشی چیه؟",
      options:[
        {de:"Primär = Urproduktion (Rohstoffgewinnung aus Natur) | Sekundär = Produzierendes Gewerbe (Industrie/Handwerk/Bau) | Tertiär = Dienstleistungen (Handel, IT, Banken, Verwaltung).", fa:"بخش ۱ = استخراج از طبیعت (کشاورزی/جنگلداری) | بخش ۲ = تولید کالا (صنعت/صنایع دستی/ساختمان) | بخش ۳ = خدمات (تجارت، IT، بانک، ادارات)."},
        {de:"Primär = Großindustrie und Maschinenbau | Sekundär = Handel und Banken | Tertiär = Landwirtschaft und Fischerei.", fa:"بخش ۱ = صنعت بزرگ | بخش ۲ = تجارت و بانک | بخش ۳ = کشاورزی و ماهیگیری."},
        {de:"Primär = öffentliche Verwaltung | Sekundär = private Dienstleister | Tertiär = reine Rohstoffgewinnung.", fa:"بخش ۱ = ادارات دولتی | بخش ۲ = خدمات خصوصی | بخش ۳ = استخراج مواد خام."},
        {de:"Primär = Einzelunternehmen | Sekundär = Personengesellschaften | Tertiär = Kapitalgesellschaften.", fa:"بخش ۱ = شرکت انفرادی | بخش ۲ = شرکت شخصی | بخش ۳ = شرکت سرمایه‌ای."}
      ], ans:0,
      deExp:"Drei-Sektoren-Modell: 1. Primär (Urproduktion), 2. Sekundär (Industrie/Handwerk/Bau), 3. Tertiär (Dienstleistungen inkl. Handel, IT, Staat).",
      faExp:"مسیر طبیعی ساخت یک محصول: ۱) از طبیعت میاد (Primär) ➔ ۲) تو کارخونه ساخته میشه (Sekundär) ➔ ۳) فروخته و پشتیبانی میشه (Tertiär)!",
      trapNote:"گزینه ۴ بخش‌های اقتصاد رو با اشکال حقوقی قاطی کرده — هیچ ربطی به هم ندارن!",
      hook:"۱=طبیعت | ۲=کارخانه/ساخت | ۳=خدمات/فروش/IT/شهرداری!" },

    { id:"ex16", tier:1, topic:"3 Wirtschaftssektoren",
      deQ:"Welchem Wirtschaftssektor gehören ein IT-Systemhaus (Support/Cloud), ein Supermarkt (Einzelhandel) und die Stadtverwaltung Trier an?",
      faQ:"یک شرکت خدمات IT، یک سوپرمارکت و شهرداری تریر همگی جزو کدام بخش اقتصاد هستن؟",
      options:[
        {de:"Alle drei gehören zum primären Sektor.", fa:"هر سه جزو بخش اول (Primär) هستند."},
        {de:"Alle drei gehören zum sekundären Sektor.", fa:"هر سه جزو بخش دوم (Sekundär) هستند."},
        {de:"Alle drei gehören zum tertiären Sektor (Dienstleistungssektor).", fa:"هر سه جزو بخش سوم (Tertiärer Sektor / بخش خدمات) هستند."},
        {de:"IT gehört zum sekundären Sektor, Supermarkt und Stadtverwaltung zum primären Sektor.", fa:"IT جزو بخش دوم و بقیه بخش اول هستند."}
      ], ans:2,
      deExp:"Handel, IT-Dienstleistungen, Banken, Verkehr und öffentliche Verwaltung (Stadtverwaltung Trier) bilden alle den tertiären Sektor!",
      faExp:"نه سوپرمارکت چیزی تولید می‌کنه، نه خدمات IT و نه شهرداری تریر — همه این‌ها خدمات ارائه میدن، پس ۱۰۰٪ <strong>Tertiärer Sektor</strong>!",
      trapNote:"خیلیا به اشتباه فکر می‌کنن IT چون با کامپیوتره میشه صنعت (بخش ۲) — نه! فقط کارخانه تولید چیپ/سخت‌افزار بخش ۲ هست، ولی خدمات شبکه و پشتیبانی FiSi بخش ۳ هست!",
      hook:"خدمات IT + فروشگاه (Handel) + شهرداری = همه بخش ۳ (Tertiär)!" },

    { id:"ex17", tier:1, topic:"3 Wirtschaftssektoren",
      deQ:"Welches Trio besteht ausschließlich aus Betrieben des SEKUNDÄREN Sektors (Produzierendes Gewerbe)?",
      faQ:"کدام مجموعه فقط و فقط شامل کسب‌وکارهای بخش دوم (Sekundärer Sektor) هست؟",
      options:[
        {de:"Automobilwerk, Möbelschreinerei (Handwerk) und Hochbauunternehmen.", fa:"کارخانه خودروسازی، کارگاه نجاری مبل‌سازی (Handwerk) و شرکت ساختمان‌سازی."},
        {de:"Weinbaubetrieb, Forstbetrieb und Hochseefischerei.", fa:"تاکستان کشاورزی، جنگلداری و ماهیگیری."},
        {de:"Sparkasse Trier, Logistikspedition und Software-Beratungsfirma.", fa:"بانک Sparkasse، شرکت باربری و شرکت مشاوره نرم‌افزار."},
        {de:"Automobilwerk, Einzelhandels-Supermarkt und Stadtverwaltung.", fa:"کارخانه خودرو، سوپرمارکت و شهرداری."}
      ], ans:0,
      deExp:"Sekundärer Sektor = Weiterverarbeitung von Rohstoffen zu Sachgütern: Industrie (Auto), Handwerk (Schreinerei), Baugewerbe.",
      faExp:"هر جا مواد خام رو می‌گیرن و یک کالای فیزیکی می‌سازن (ماشین، مبل، ساختمان) = <strong>Sekundärer Sektor</strong>!",
      trapNote:"گزینه ۲ همش بخش اوله، گزینه ۳ همش بخش سومه!",
      hook:"صنعت + صنایع دستی (Handwerk) + ساخت‌وساز = بخش ۲ (Sekundär)!" },

    { id:"ex18", tier:2, topic:"3 Wirtschaftssektoren",
      deQ:"Was versteht man im Drei-Sektoren-Modell unter dem langfristigen „Strukturwandel“ (Tertiärisierung) in Deutschland?",
      faQ:"منظور از «Strukturwandel / Tertiärisierung» (تحول ساختاری اقتصاد) در آلمان چیه؟",
      options:[
        {de:"Die historische Verschiebung der Beschäftigten: weg von der Landwirtschaft (Primär) über die Industrie (Sekundär) hin zur Dienstleistungsgesellschaft (Tertiär, heute über 70 %).", fa:"جابه‌جایی تاریخی شاغلان از کشاورزی (بخش ۱) به صنعت (بخش ۲) و امروز به جامعه خدماتی (بخش ۳ با بیش از ۷۰٪ شاغلان)."},
        {de:"Die langfristige Verlagerung der Mehrheit der Beschäftigten aus dem Dienstleistungsbereich zurück in die industrielle Fertigung (Re-Industrialisierung über 70 %).", fa:"بازگشت اکثریت شاغلان از بخش خدمات به تولید صنعتی (صنعتی‌شدن مجدد بالای ۷۰٪)."},
        {de:"Die gesetzliche Trennung von Handwerk und Großindustrie innerhalb des sekundären Sektors zur Förderung des Mittelstands.", fa:"تفکیک قانونی صنایع دستی و صنایع بزرگ درون بخش دوم برای حمایت از کسب‌وکارهای متوسط."},
        {de:"Die vollständige Umwandlung öffentlich-rechtlicher Körperschaften in börsennotierte Aktiengesellschaften des Privatrechts.", fa:"تبدیل کامل نهادهای حقوق عمومی به شرکت‌های سهامی بورسی حقوق خصوصی."}
      ], ans:0,
      deExp:"Tertiärisierung = starkes Wachstum des tertiären Sektors (Dienstleistungen/IT/Verwaltung > 70 % der Erwerbstätigen in Deutschland).",
      faExp:"قدیما بیشتر مردم تو مزرعه کار می‌کردن (بخش ۱)، بعد رفتن کارخونه (بخش ۲)، الان بالای ۷۰٪ آلمان تو خدمات و IT و ادارات (بخش ۳) کار می‌کنن!",
      trapNote:"کلمه Tertiärisierung از همون Tertiär (بخش سوم) میاد — خیلی راحت از روی اسمش معلومه!",
      hook:"Tertiärisierung = حرکت کل اقتصاد به سمت بخش ۳ (خدمات و IT)!" },

    { id:"ex19", tier:2, topic:"3 Wirtschaftssektoren",
      deQ:"Wie wird der Bergbau (Gewinnung von Kohle/Salz) in Schulbüchern und amtlicher Statistik im Drei-Sektoren-Modell eingeordnet?",
      faQ:"معدن (Bergbau) در کتاب‌های درسی و آمار رسمی آلمان چطور دسته‌بندی میشه؟ (نکته تیزهوشان برای امتحان!)",
      options:[
        {de:"Klassisch oft als Urproduktion im primären Sektor; in der deutschen amtlichen Statistik (Statistisches Bundesamt) wird er wegen industrieller Technik jedoch meist dem sekundären Sektor zugerechnet.", fa:"در کتاب‌های کلاسیک معمولاً بخش ۱ (استخراج از طبیعت)، اما در آمار رسمی آلمان به خاطر ماشین‌آلات صنعتی اغلب بخش ۲ حساب می‌شود."},
        {de:"Er gehört eindeutig zum tertiären Dienstleistungssektor, weil dort keine Rohstoffe weiterverarbeitet werden.", fa:"قطعاً جزو بخش سوم (خدمات) است چون مواد خام فرآوری نمی‌شوند."},
        {de:"Er wird wegen der langen Transportwege und des Rohstoffhandels einheitlich dem Handel im tertiären Sektor zugeordnet.", fa:"به دلیل زنجیره حمل‌ونقل و فروش مواد خام، به طور یکپارچه در بخش سوم (تجارت) قرار می‌گیرد."},
        {de:"Er bildet im klassischen Drei-Sektoren-Modell einen eigenständigen vierten Sektor außerhalb der drei Hauptsektoren.", fa:"در مدل کلاسیک سه‌بخشی، بخش چهارم مستقلی خارج از سه بخش اصلی تشکیل می‌دهد."}
      ], ans:0,
      deExp:"Wichtige Feinheit: Klassisch = Urproduktion (Primär); amtliche Statistik (Destatis) = Produzierendes Gewerbe (Sekundär). In der Klausur kurz begründen!",
      faExp:"اگه فردا معلم درباره Bergbau پرسید، دونستن این نکته دقیق نمره کامل رو برات تضمین می‌کنه: ذاتاً استخراج از طبیعته (Primär)، اما آمار رسمی آلمان تو بخش ۲ (Produzierendes Gewerbe) میذارتش!",
      trapNote:"قطعاً بخش سوم (خدمات) نیست!",
      hook:"Bergbau = کلاسیک بخش ۱ (Urproduktion)، آمار رسمی آلمان بخش ۲!" },

    { id:"ex20", tier:2, topic:"3 Wirtschaftssektoren",
      deQ:"Ordne die Wertschöpfungskette eines Holztisches den drei Wirtschaftssektoren in der richtigen Reihenfolge zu:",
      faQ:"مسیر تولید یک میز چوبی رو به ترتیب به سه بخش اقتصاد وصل کن:",
      options:[
        {de:"Forstbetrieb fällt Baum (Primär) → Schreinerei baut Tisch (Sekundär) → Möbelhaus verkauft Tisch & liefert aus (Tertiär).", fa:"جنگلداری درخت را قطع می‌کند (۱) ← نجاری میز می‌سازد (۲) ← فروشگاه مبل می‌فروشد و تحویل می‌دهد (۳)."},
        {de:"Schreinerei baut Tisch (Primär) → Forstbetrieb fällt Baum (Sekundär) → Möbelhaus verkauft Tisch (Tertiär).", fa:"نجاری (۱) ← جنگلداری (۲) ← فروشگاه (۳)."},
        {de:"Möbelhaus verkauft Tisch (Primär) → Forstbetrieb fällt Baum (Sekundär) → Schreinerei baut Tisch (Tertiär).", fa:"فروشگاه (۱) ← جنگلداری (۲) ← نجاری (۳)."},
        {de:"Alle drei Stufen gehören gemeinsam zum sekundären Sektor.", fa:"هر سه مرحله جزو بخش دوم هستند."}
      ], ans:0,
      deExp:"Natur/Rohstoff (Primär) → Verarbeitung/Herstellung (Sekundär) → Handel/Service (Tertiär).",
      faExp:"عالی‌ترین مثال برای تشریحی امتحان فردا! اگه معلم مثال خواست، دقیقاً همین مثال میز چوبی رو بنویس.",
      trapNote:"ترتیب ۱ ➔ ۲ ➔ ۳ همیشه از طبیعت شروع میشه و به فروش/خدمات ختم میشه.",
      hook:"درخت (۱) ➔ میز (۲) ➔ فروشگاه IKEA (۳)!" },

    // --- TOPIC 5 & 6: EINZELUNTERNEHMEN, PERSONEN- & KAPITALGESELLSCHAFTEN (ex21..ex36) ---
    { id:"ex21", tier:1, topic:"Einzelunternehmen vs. Gesellschaften",
      deQ:"Was kennzeichnet eine Einzelunternehmung (Einzelunternehmen) im Vergleich zu Personen- und Kapitalgesellschaften?",
      faQ:"ویژگی اصلی شرکت انفرادی (Einzelunternehmung) در مقایسه با شرکت‌های شخصی و سرمایه‌ای چیه؟",
      options:[
        {de:"Nur eine natürliche Person ist alleiniger Inhaber, trägt allein Entscheidung, Gewinn und Verlust und haftet unbeschränkt mit Geschäfts- und Privatvermögen.", fa:"فقط یک شخص حقیقی مالک تنهاست، تصمیم و سود و زیان کاملاً با اوست و با کل دارایی شرکتی و شخصی مسئولیت نامحدود دارد."},
        {de:"Sie erfordert mindestens zwei Gesellschafter und ein gesetzliches Stammkapital von 25.000 €.", fa:"حداقل دو شریک و ۲۵ هزار یورو سرمایه پایه می‌خواهد."},
        {de:"Sie ist automatisch eine juristische Person des privaten Rechts mit beschränkter Haftung.", fa:"خودکار یک شخص حقوقی با مسئولیت محدود است."},
        {de:"Die Geschäftsführung muss zwingend durch einen angestellten Vorstand erfolgen.", fa:"مدیریت اجباراً باید توسط هیئت مدیره استخدام‌شده باشد."}
      ], ans:0,
      deExp:"Einzelunternehmen (PDF 8.2 S. 2): häufigste Rechtsform, 1 Inhaber, kein Mindestkapital, volle Entscheidungsfreiheit, aber unbeschränkte Privathaftung und begrenztes Eigenkapital.",
      faExp:"یک نفر همه‌کاره: سود ۱۰۰٪ مال خودت، ولی اگه ورشکست بشی کل دارایی شخصیت میره!",
      trapNote:"گزینه ۲ و ۳ تعریف GmbH هستن و گزینه ۴ مال AG!",
      hook:"Einzelunternehmen = ۱ نفر + ۰ € حداقل سرمایه + مسئولیت کل مال شخصی!" },

    { id:"ex22", tier:1, topic:"Einzelunternehmen vs. Gesellschaften",
      deQ:"Aus welchen praktischen Gründen wandelt ein wachsendes Einzelunternehmen (wie Schreinerei Kipper) oft seine Rechtsform in eine Gesellschaft um?",
      faQ:"چرا یک شرکت انفرادی در حال رشد (مثل نجاری کیپر در جزوه) معمولاً شکل حقوقیش رو به یک شرکت چندنفره تبدیل می‌کنه؟",
      options:[
        {de:"Um zusätzliches Eigenkapital zu beschaffen, Fachkompetenz/Arbeitslast auf weitere Mitinhaber zu verteilen und ggf. die persönliche Haftung zu begrenzen.", fa:"برای جذب سرمایه بیشتر، تقسیم کار و تخصص بین شرکا و در صورت نیاز محدود کردن مسئولیت شخصی."},
        {de:"Weil ein Einzelunternehmen nach dem HGB ab einem Jahresumsatz von 50.000 € zwingend in eine GmbH umgewandelt werden muss.", fa:"چون طبق HGB هر شرکت انفرادی با فروش بالای ۵۰ هزار یورو اجباراً باید به GmbH تبدیل شود."},
        {de:"Weil ein Einzelunternehmer rechtlich weder Auszubildende noch Prokuristen im Betrieb beschäftigen darf.", fa:"چون مالک شرکت انفرادی حق استخدام کارآموز یا دادن وکالت تجاری (Prokura) ندارد."},
        {de:"Weil Kapitalgesellschaften im Gegensatz zu Einzelunternehmen grundsätzlich von der Gewerbesteuer befreit sind.", fa:"چون شرکت‌های سرمایه‌ای برخلاف شرکت‌های انفرادی کلاً از مالیات کسب‌وکار معاف‌اند."}
      ], ans:0,
      deExp:"PDF 8.2 S. 1–2: Gründe für Umwandlung = höherer Kapitalbedarf, Verteilung von Arbeit/Verantwortung/Risiko, Nachfolge (z. B. Tochter) oder Haftungsbegrenzung.",
      faExp:"وقتی کسب‌وکار بزرگ میشه، نه پول یک نفر کفاف میده و نه وقتش، و ریسک از دست دادن خونه و ماشین هم خیلی زیاد میشه!",
      trapNote:"شرکت انفرادی هم می‌تونه کارمند استخدام کنه و هیچ محدودیت ۳ ساله‌ای نداره.",
      hook:"دلایل تبدیل انفرادی به شرکت = پول بیشتر + کمک در مدیریت + کاهش ریسک شخصی!" },

    { id:"ex23", tier:1, topic:"Einzelunternehmen vs. Gesellschaften",
      deQ:"Worin liegt der grundlegende strukturelle Unterschied zwischen einer Personengesellschaft (z. B. OHG, KG) und einer Kapitalgesellschaft (z. B. GmbH, AG)?",
      faQ:"تفاوت ساختاری بنیادی بین یک شرکت شخصی (Personengesellschaft) و یک شرکت سرمایه‌ای (Kapitalgesellschaft) چیه؟",
      options:[
        {de:"In Personengesellschaften stehen persönliche Mitarbeit und persönliche Haftung im Vordergrund; Kapitalgesellschaften sind selbst juristische Personen mit auf das Gesellschaftsvermögen beschränkter Haftung und gesetzlichem Mindestkapital.", fa:"در شرکت‌های شخصی همکاری و مسئولیت شخصی شرکا محور است؛ اما شرکت‌های سرمایه‌ای خودشان شخص حقوقی مستقل با مسئولیت محدود به دارایی شرکت و حداقل سرمایه قانونی هستند."},
        {de:"Personengesellschaften haben immer mindestens 50.000 € Grundkapital; Kapitalgesellschaften benötigen niemals Kapital.", fa:"شرکت‌های شخصی همیشه ۵۰ هزار یورو سرمایه دارند و سرمایه‌ای‌ها اصلاً سرمایه نمی‌خواهند."},
        {de:"In Kapitalgesellschaften haften alle Anteilseigner stets unbeschränkt privat; in Personengesellschaften haftet niemals jemand privat.", fa:"در شرکت‌های سرمایه‌ای همه با مال شخصی مسئول‌اند و در شخصی‌ها هیچ‌کس."},
        {de:"Personengesellschaften dürfen ausschließlich im primären Sektor arbeiten; Kapitalgesellschaften nur im tertiären Sektor.", fa:"شرکت‌های شخصی فقط در بخش ۱ و سرمایه‌ای‌ها فقط در بخش ۳ کار می‌کنند."}
      ], ans:0,
      deExp:"Personengesellschaft = persönliche Bindung/Haftung (keine juristische Person). Kapitalgesellschaft = juristische Person, Kapitalbeteiligung, beschränkte Haftung.",
      faExp:"از اسمشون همه‌چیز معلومه! <strong>Personen</strong>gesellschaft = محوریت آدم‌ها (کار و مسئولیت شخصی) | <strong>Kapital</strong>gesellschaft = محوریت پول/سرمایه (شخص حقوقی مستقل با مسئولیت محدود).",
      trapNote:"گزینه ۳ دقیقاً برعکس کرده!",
      hook:"Personengesellschaft = آدم‌ها ضامنن | Kapitalgesellschaft = فقط سرمایه شرکت ضامنه!" },

    { id:"ex24", tier:1, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Welche Rechtsform der Privatwirtschaft ist rechtlich eine Personengesellschaft, obwohl in ihrem Namen „GmbH“ steht?",
      faQ:"کدام شکل حقوقی بخش خصوصی با اینکه در اسمش «GmbH» هست، از نظر قانونی یک Personengesellschaft حساب میشه؟",
      options:[
        {de:"Die gemeinnützige GmbH (gGmbH)", fa:"شرکت غیرانتفاعی gGmbH"},
        {de:"Die Unternehmergesellschaft – UG (haftungsbeschränkt)", fa:"شرکت UG (haftungsbeschränkt)"},
        {de:"Die GmbH & Co. KG", fa:"شرکت GmbH & Co. KG"},
        {de:"Die Europäische Aktiengesellschaft (SE)", fa:"شرکت سهامی اروپایی (SE)"}
      ], ans:2,
      deExp:"Die GmbH & Co. KG ist eine Sonderform der KG – also handels- und steuerrechtlich eine Personengesellschaft (keine Körperschaftsteuer!).",
      faExp:"تله شماره یک امتحانات اقتصاد آلمان! آخرش <strong>KG</strong> هست، پس در اصل یک KG یعنی <strong>Personengesellschaft</strong> هست!",
      trapNote:"gGmbH و UG و SE همگی Kapitalgesellschaft هستن!",
      hook:"به کلمه آخرش نگاه کن: GmbH & Co. <strong>KG</strong> ➔ پس Personengesellschaft!" },

    { id:"ex25", tier:1, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Wie haften die Gesellschafter einer Offenen Handelsgesellschaft (OHG) gegenüber den Gläubigern des Unternehmens?",
      faQ:"مسئولیت شرکای شرکت OHG در برابر طلبکاران دقیقاً چطوره؟",
      options:[
        {de:"Unmittelbar (direkt), unbeschränkt (auch mit Privatvermögen) und solidarisch (jeder für die gesamte Schuld).", fa:"مستقیم (unmittelbar)، نامحدود با کل مال شخصی (unbeschränkt) و تضامنی برای کل بدهی (solidarisch)."},
        {de:"Nur anteilig entsprechend ihrer Einlage und ausschließlich mit dem Betriebsvermögen.", fa:"فقط به نسبت درصد سرمایه و فقط با دارایی شرکت."},
        {de:"Nur der älteste Gesellschafter haftet privat, alle übrigen sind Kommanditisten.", fa:"فقط مسن‌ترین شریک با مال شخصی ضامن است و بقیه Kommanditist هستند."},
        {de:"Beschränkt auf ein gesetzliches Stammkapital von 25.000 €.", fa:"محدود به سرمایه پایه ۲۵ هزار یورویی."}
      ], ans:0,
      deExp:"OHG: unmittelbar, unbeschränkt, solidarisch → deshalb hohe Kreditwürdigkeit bei Banken, aber großes Vertrauensverhältnis zwischen Gesellschaftern nötig!",
      faExp:"این سه تا صفت رو مثل رمز گوشی حفظ کن: <strong>unmittelbar, unbeschränkt, solidarisch</strong>! به همین خاطر هم بانک‌ها به OHG خیلی راحت‌تر وام میدن.",
      trapNote:"توی OHG طلبکار مجبور نیست سهم هر شریک رو جدا حساب کنه؛ کل بدهی رو مستقیم از یک نفر می‌گیره (solidarisch)!",
      hook:"OHG = U-U-S (Unmittelbar, Unbeschränkt, Solidarisch)!" },

    { id:"ex26", tier:1, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"In einer KG gibt es zwei Arten von Gesellschaftern. Welche Aussage beschreibt Komplementär und Kommanditist richtig?",
      faQ:"در شرکت KG دو نوع شریک وجود داره. کدام گزینه Komplementär و Kommanditist رو دقیق توصیف می‌کنه؟",
      options:[
        {de:"Komplementär = Vollhafter (Privatvermögen) & Geschäftsführung/Vertretung | Kommanditist = Teilhafter (nur Einlage), keine Geschäftsführung, nur Kontroll-/Widerspruchsrecht.", fa:"Komplementär = ضامن کامل با مال شخصی + مدیریت و نمایندگی | Kommanditist = مسئولیت محدود به سرمایه، بدون مدیریت روزمره، فقط حق کنترل و اعتراض در امور غیرعادی."},
        {de:"Kommanditist = Vollhafter & Geschäftsführer | Komplementär = stiller Geldgeber ohne Vertretungsmacht.", fa:"Kommanditist ضامن کامل و مدیر است و Komplementär فقط سرمایه‌گذار مخفی."},
        {de:"Beide Gesellschafterarten haften vollständig privat und führen gemeinsam das Tagesgeschäft.", fa:"هر دو نوع شریک با مال شخصی مسئول‌اند و مشترکاً مدیریت روزمره دارند."},
        {de:"Beide haften nur bis 1 € und werden im Handelsregister B eingetragen.", fa:"هر دو تا ۱ یورو مسئول‌اند و در HRB ثبت می‌شوند."}
      ], ans:0,
      deExp:"KG (HRA): Komplementär (Vollhafter, Geschäftsführung) + Kommanditist (Teilhafter mit Einlage, Kontrollrecht, Widerspruchsrecht bei außergewöhnlichen Geschäften).",
      faExp:"از خود کلمه‌ش حفظ کن: <strong>Komple</strong>mentär شبیه <strong>Komplett</strong> (کامل!) هست ➔ مسئولیتش کامله و کل مدیریت دستشه!",
      trapNote:"خیلی‌ها جای Komplementär و Kommanditist رو تو امتحان قاطی می‌کنن!",
      hook:"Komple-mentär = Komplett (ضامن کامل + مدیر) | Kommanditist = فقط پول!" },

    { id:"ex27", tier:1, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Welche Aussage zur GbR (Gesellschaft bürgerlichen Rechts, § 705 BGB) im Vergleich zur GmbH trifft zu?",
      faQ:"کدام مقایسه بین شرکت GbR و GmbH کاملاً درسته؟",
      options:[
        {de:"GbR: mind. 2 Personen, kein Mindestkapital, kein Notar nötig, Privathaftung, kein externer Geschäftsführer | GmbH: ab 1 Person, 25.000 € Stammkapital, Notar/HRB, Fremdgeschäftsführer möglich.", fa:"GbR: حداقل ۲ نفر، بدون حداقل سرمایه و محضر، مسئولیت شخصی، عدم امکان مدیر خارجی | GmbH: از ۱ نفر، ۲۵ هزار یورو، محضر/HRB، امکان مدیر خارجی."},
        {de:"GbR: Gründung ab 1 Person mit 25.000 € | GmbH: mind. 2 Personen ohne Mindestkapital.", fa:"GbR از ۱ نفر با ۲۵ هزار یورو | GmbH حداقل ۲ نفر بدون حداقل سرمایه."},
        {de:"In der GbR kann jederzeit ein unbeteiligter Dritter als externer Geschäftsführer angestellt werden.", fa:"در GbR هر زمان می‌توان یک فرد غریبه را به عنوان مدیرعامل خارجی استخدام کرد."},
        {de:"Die GbR unterliegt stets der Körperschaftsteuer und der strengen Bilanzierungspflicht.", fa:"GbR همیشه مشمول مالیات شرکتی و الزام ترازنامه است."}
      ], ans:0,
      deExp:"PDF 8.2 S. 4–6 & MoPeG-Update (seit 01.01.2024): GbR = günstig & formlos, aber unbeschränkte Privathaftung, kein externer Geschäftsführer, Einkommensteuer. Seit MoPeG 2024 kann sich eine GbR optional als „eGbR“ im neuen Gesellschaftsregister eintragen lassen (Pflicht z. B. für Grundstückserwerb / Grundbuch).",
      faExp:"دو نکته کلیدی GbR: ۱) حداقل ۲ نفر می‌خواهد و ۲) مدیرعامل خارجی مجاز نیست. <strong>آپدیت قانونی MoPeG 2024:</strong> از ژانویه ۲۰۲۴ یک GbR می‌تواند به صورت اختیاری به عنوان <strong>eGbR</strong> در دفتر جدید <strong>Gesellschaftsregister</strong> ثبت شود (و برای خرید ملک در دفتر املاک الزامی است؛ اما مسئولیت شرکا همچنان شخصی و نامحدود می‌ماند).",
      trapNote:"گزینه ۳ دقیقاً یکی از «معایب GbR» توی صفحه ۵ جزوه 8.2 رو برعکس کرده!",
      hook:"GbR = ارزون و سریع، ولی ۲ نفر + مال شخصی + بدون مدیر خارجی!" },

    { id:"ex28", tier:1, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Welche Kombination aus Mindestkapital und Fachbegriff gilt für GmbH, UG (haftungsbeschränkt) und AG?",
      faQ:"کدام ترکیب از حداقل سرمایه و اسم تخصصی برای GmbH، UG و AG درسته؟",
      options:[
        {de:"GmbH: 25.000 € Stammkapital | UG: 1 € Stammkapital (+ 25 % Gewinnrücklage/Jahr) | AG: 50.000 € Grundkapital.", fa:"GmbH: ۲۵.۰۰۰ € Stammkapital | UG: ۱ € (+ ذخیره اجباری ۲۵٪ سود سالانه) | AG: ۵۰.۰۰۰ € Grundkapital."},
        {de:"GmbH: 50.000 € Grundkapital | UG: 25.000 € Stammkapital | AG: 100.000 € Grundkapital.", fa:"GmbH: ۵۰ هزار | UG: ۲۵ هزار | AG: ۱۰۰ هزار."},
        {de:"GmbH: 25.000 € Grundkapital | UG: 1 € mit unbeschränkter Privathaftung | AG: 25.000 € Stammkapital.", fa:"GmbH: ۲۵ هزار Grundkapital | UG: ۱ یورو نامحدود | AG: ۲۵ هزار Stammkapital."},
        {de:"Alle drei Kapitalgesellschaften können ohne jegliches Mindestkapital gegründet werden.", fa:"هر سه بدون هیچ حداقل سرمایه‌ای تاسیس می‌شوند."}
      ], ans:0,
      deExp:"GmbH = 25.000 € Stammkapital (§ 5 GmbHG); UG = ab 1 € + 25 % Rücklage (§ 5a GmbHG); AG = 50.000 € Grundkapital (§ 7 AktG).",
      faExp:"این سه تا عدد رو از بر باش: GmbH=25k Stamm | UG=1€(+25%) | AG=50k Grund!",
      trapNote:"تله گزینه ۳: گول غلط تایپی تیتر جزوه برای UG (unbeschränkt) رو نخور — UG مسئولیتش محدوده!",
      hook:"25.000 Stamm (GmbH) • 1€+25% (UG) • 50.000 Grund (AG)!" },

    { id:"ex29", tier:1, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Welche Organe hat eine Aktiengesellschaft (AG) und wie kontrollieren sie einander?",
      faQ:"شرکت سهامی (AG) چه ارکانی داره و چطور همدیگه رو انتخاب و کنترل می‌کنن؟",
      options:[
        {de:"Hauptversammlung (Aktionäre) wählt Aufsichtsrat → Aufsichtsrat bestellt und überwacht Vorstand → Vorstand führt die Geschäfte.", fa:"مجمع عمومی (سهامداران) هیئت نظارت را انتخاب می‌کند ← هیئت نظارت هیئت مدیره را منصوب و کنترل می‌کند ← هیئت مدیره مدیریت اجرایی دارد."},
        {de:"Vorstand wählt Aufsichtsrat → Aufsichtsrat ernennt Aktionäre der Hauptversammlung.", fa:"هیئت مدیره ناظر را انتخاب می‌کند و ناظر سهامداران را."},
        {de:"Hauptversammlung bestellt direkt den Vorstand; ein Aufsichtsrat ist nur ab 500 Beschäftigten nötig.", fa:"مجمع مستقیم هیئت مدیره را تعیین می‌کند و هیئت نظارت فقط بالای ۵۰۰ نفر لازم است."},
        {de:"Gesellschafterversammlung wählt Geschäftsführer; ein Vorstand existiert nicht.", fa:"مجمع شرکا مدیرعامل را انتخاب می‌کند و هیئت مدیره وجود ندارد."}
      ], ans:0,
      deExp:"AG hat zwingend 3 Organe: Hauptversammlung (beschlussfassend), Aufsichtsrat (überwachend), Vorstand (geschäftsführend).",
      faExp:"از پایین به بالا: سهامدارها (Hauptversammlung) ➔ ناظرها رو انتخاب می‌کنن (Aufsichtsrat) ➔ ناظرها مدیرها (Vorstand) رو استخدام و کنترل می‌کنن.",
      trapNote:"گزینه ۴ ارکان GmbH هست، و شرط ۵۰۰ نفر تو گزینه ۳ هم مال GmbH هست نه AG!",
      hook:"AG = HV ➔ AR ➔ Vorstand (همیشه هر سه اجباری)!" },

    { id:"ex30", tier:1, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Wann ist bei einer GmbH ein Aufsichtsrat verpflichtend, und welche beiden Organe sind immer zwingend vorhanden?",
      faQ:"توی GmbH کدام دو رکن همیشه اجباری‌اند و هیئت نظارت از کی اجباری میشه؟",
      options:[
        {de:"Pflichtorgane: Gesellschafterversammlung und Geschäftsführer | Aufsichtsrat ab mehr als 500 Beschäftigten zwingend (sonst optional).", fa:"اجباری: مجمع شرکا و مدیرعامل | هیئت نظارت فقط از بالای ۵۰۰ کارمند اجباری است (زیر آن اختیاری)."},
        {de:"Pflichtorgane: Hauptversammlung und Vorstand | Aufsichtsrat ab 10 Beschäftigten zwingend.", fa:"اجباری: مجمع عمومی و هیئت مدیره | هیئت نظارت از ۱۰ نفر."},
        {de:"Pflichtorgane: nur ein einzelner Geschäftsführer ohne Gesellschafterversammlung; Aufsichtsrat ist verboten.", fa:"فقط مدیرعامل بدون مجمع؛ هیئت نظارت ممنوع است."},
        {de:"Alle drei Organe sind bereits ab dem ersten Beschäftigten zwingend vorgeschrieben.", fa:"هر سه رکن از اولین کارمند اجباری هستند."}
      ], ans:0,
      deExp:"GmbH: Gesellschafterversammlung + Geschäftsführer immer Pflicht; Aufsichtsrat grundsätzlich optional, Pflicht erst ab > 500 Beschäftigten.",
      faExp:"اسامی ارکان GmbH و AG رو قاطی نکن: GmbH = <strong>Gesellschafterversammlung &amp; Geschäftsführer</strong> (ناظر بالای ۵۰۰ نفر).",
      trapNote:"Hauptversammlung و Vorstand فقط مال AG هستن!",
      hook:"GmbH = Gesellschafterversammlung + Geschäftsführer (+ AR بالای ۵۰۰ نفر)!" },

    { id:"ex31", tier:1, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Wie unterscheiden sich einfache Mehrheit, qualifizierte Mehrheit und Sperrminorität in einer AG-Hauptversammlung?",
      faQ:"تفاوت اکثریت ساده، اکثریت ویژه و اقلیت مسدودکننده (Sperrminorität) در مجمع AG چیه؟",
      options:[
        {de:"Einfache Mehrheit: > 50 % (normale Beschlüsse) | Qualifizierte Mehrheit: > 75 % (z. B. Satzungsänderung, Auflösung, Fusion) | Sperrminorität: > 25 % (kann 75-%-Beschlüsse blockieren).", fa:"ساده: بالای ۵۰٪ | ویژه: بالای ۷۵٪ (تغییر اساسنامه، انحلال، ادغام) | اقلیت مسدودکننده: بالای ۲۵٪ (جلوی تصمیم‌های ۷۵٪ را می‌گیرد)."},
        {de:"Einfache Mehrheit: > 25 % | Qualifizierte Mehrheit: > 50 % | Sperrminorität: > 75 %.", fa:"ساده بالای ۲۵٪ | ویژه بالای ۵۰٪ | مسدودکننده بالای ۷۵٪."},
        {de:"Für jede Satzungsänderung genügt stets eine einfache Mehrheit von 50,1 %.", fa:"برای هر تغییر اساسنامه‌ای ۵۰.۱٪ کافی است."},
        {de:"Sperrminorität bedeutet, dass Aktionäre unter 25 % überhaupt kein Stimmrecht besitzen.", fa:"یعنی سهامداران زیر ۲۵٪ حق رأی ندارند."}
      ], ans:0,
      deExp:"PDF 8.2 S. 7: > 50 % (§ 133 AktG), > 75 % (§§ 179, 222, 103, 262, 319 AktG), Sperrminorität = > 25 %.",
      faExp:"خیلی منطقیه: چون تصمیم حساس بالای ۷۵٪ رای می‌خواد، کسی که بالای ۲۵٪ داره با رأی منفی نمی‌ذاره اونا به ۷۵٪ برسن!",
      trapNote:"گزینه ۲ درصدها رو کاملاً جابه‌جا کرده!",
      hook:"عادی >50% | حساس >75% | قفل‌کن (Sperrminorität) >25%!" },

    { id:"ex32", tier:1, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Was sind die entscheidenden Merkmale einer eingetragenen Genossenschaft (eG, z. B. Volksbank, EDEKA)?",
      faQ:"ویژگی‌های اصلی تعاونی ثبت‌شده (eG مثل Volksbank یا EDEKA) چیه؟",
      options:[
        {de:"Mindestens 3 Genossen, Förderzweck (Unterstützung der Mitglieder statt reiner Gewinnmaximierung), 3 Organe (Generalversammlung, Aufsichtsrat, Vorstand) und 1 Stimme pro Genosse unabhängig vom Kapital.", fa:"حداقل ۳ عضو، هدف حمایت از اعضا (نه سود محض)، ۳ رکن و هر عضو دقیقاً ۱ رأی مستقل از سرمایه‌اش."},
        {de:"Mindestens 1 Gründer, 50.000 € Grundkapital und Stimmrecht streng nach Aktienanzahl.", fa:"از ۱ موسس، ۵۰ هزار یورو سرمایه و رأی بر اساس تعداد سهام."},
        {de:"Keine eigene Rechtspersönlichkeit, unbeschränkte Privathaftung aller Mitglieder und Eintragung in HRA.", fa:"بدون شخصیت حقوقی، مسئولیت نامحدود شخصی و ثبت در HRA."},
        {de:"Ausschließlich öffentlich-rechtliche Behörden dürfen eine Genossenschaft gründen.", fa:"فقط ادارات دولتی حق تاسیس تعاونی دارند."}
      ], ans:0,
      deExp:"PDF 8.2 S. 8: eG = mind. 3 Genossen, Förderzweck, Genossenschaftsregister, demokratisches Kopfstimmrecht (1 Genosse = 1 Stimme).",
      faExp:"سه تا علامت قطعی تعاونی تو امتحان: حداقل <strong>۳ عضو</strong>، هدف <strong>حمایت از اعضا (Förderzweck)</strong> و <strong>۱ آدم = ۱ رأی</strong>!",
      trapNote:"اسم مجمعش هم Generalversammlung هست (در AG میشه Hauptversammlung)!",
      hook:"eG = حداقل ۳ نفر + حمایت از اعضا + ۱ نفر = ۱ رأی!" },

    { id:"ex33", tier:2, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Welche Besonderheit gilt für die „Stille Gesellschaft“ (PDF 8.2 Seite 4)?",
      faQ:"ویژگی خاص «شراکت مخفی» (Stille Gesellschaft) در جزوه 8.2 چیه؟",
      options:[
        {de:"Ein Kapitalgeber beteiligt sich finanziell am Betrieb eines Inhabers, tritt nach außen aber NICHT in Erscheinung (kein HR-Eintrag); er haftet nur mit seiner Einlage.", fa:"سرمایه‌گذار پولش را وارد کسب‌وکار مالک می‌کند اما در بیرون اصلاً ظاهر نمی‌شود (ثبت تجاری ندارد) و فقط تا سقف سرمایه خودش مسئول است."},
        {de:"Der stille Gesellschafter übernimmt die gesamte Außenvertretung und haftet mit seinem gesamten Privatvermögen.", fa:"شریک مخفی کل مدیریت بیرونی را می‌گیرد و با کل مال شخصی مسئول است."},
        {de:"Sie ist eine börsennotierte Kapitalgesellschaft mit mindestens 50.000 € Grundkapital.", fa:"یک شرکت سرمایه‌ای بورسی با ۵۰ هزار یورو سرمایه است."},
        {de:"Der stille Gesellschafter darf überhaupt keinen Anteil am Gewinn erhalten.", fa:"شریک مخفی هیچ سهمی از سود نمی‌گیرد."}
      ], ans:0,
      deExp:"Stille Gesellschaft = reine Innengesellschaft, Einlage geht ins Vermögen des Geschäftsinhabers über, nach außen nicht sichtbar.",
      faExp:"از اسمش معلومه: <strong>still</strong> (بی‌صدا/مخفی)! کسی از بیرون نمی‌فهمه شریک شده، اما تو سود (طبق قرارداد) شریکه.",
      trapNote:"با Kommanditist قاطی نکن: اسم Kommanditist در دفتر تجاری (HRA) ثبت میشه و همه می‌بینن، اما Stiller Gesellschafter کاملاً مخفیه!",
      hook:"Stille Gesellschaft = سرمایه‌گذار مخفی بدون ثبت در Handelsregister!" },

    { id:"ex34", tier:2, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Wie wirkt die Eintragung einer GmbH oder AG in Abteilung B des Handelsregisters (HRB), und was ist der Unterschied zu Abteilung A (HRA)?",
      faQ:"ثبت GmbH و AG در بخش B دفتر تجاری (HRB) چه اثری داره و فرقش با HRA چیه؟",
      options:[
        {de:"HRB (GmbH, UG, AG) wirkt konstitutiv – die Kapitalgesellschaft entsteht erst durch die Eintragung; HRA gilt für Einzelkaufleute (e.K.), OHG, KG und GmbH & Co. KG.", fa:"ثبت در HRB (برای GmbH, UG, AG) اثر تاسیس‌کننده (konstitutiv) دارد یعنی شرکت فقط با ثبت متولد می‌شود؛ HRA برای e.K., OHG, KG و GmbH & Co. KG است."},
        {de:"HRA gilt ausschließlich für Aktiengesellschaften; HRB ausschließlich für GbR und Vereine.", fa:"HRA فقط برای AG است و HRB فقط برای GbR و انجمن‌ها."},
        {de:"Die Eintragung in HRB ist nur deklaratorisch (freiwillig zur Information).", fa:"ثبت در HRB فقط اعلامی و اختیاری است."},
        {de:"Einzelkaufleute und OHGs werden grundsätzlich im Genossenschaftsregister eingetragen.", fa:"تاجر انفرادی و OHG در دفتر تعاونی‌ها ثبت می‌شوند."}
      ], ans:0,
      deExp:"HRA = Einzelkaufleute & Personengesellschaften. HRB = Kapitalgesellschaften (konstitutiv = rechtsbegründend!).",
      faExp:"یه بار برای همیشه: <strong>A</strong> = آدم‌ها (Personen/e.K.) | <strong>B</strong> = بیزنس‌های سرمایه‌ای (GmbH, UG, AG) که فقط با ثبت متولد میشن (konstitutiv)!",
      trapNote:"گول گزینه ۳ رو نخور: ثبت GmbH/AG هرگز اختیاری نیست بلکه konstitutiv هست!",
      hook:"HRA = شخصی‌ها | HRB = سرمایه‌ای‌ها (konstitutiv)!" },

    { id:"ex35", tier:2, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Warum ist eine OHG bei Banken in der Regel kreditwürdiger als eine GmbH oder GmbH & Co. KG?",
      faQ:"چرا شرکت OHG پیش بانک‌ها معمولاً اعتبار وام‌گیری بیشتری نسبت به GmbH یا GmbH & Co. KG داره؟",
      options:[
        {de:"Weil in der OHG alle Gesellschafter unmittelbar, unbeschränkt (mit ihrem Privatvermögen) und solidarisch haften – die Bank hat dadurch deutlich höhere Sicherheiten.", fa:"چون در OHG همه شرکا با کل دارایی شخصی‌شان به‌طور نامحدود و تضامنی ضامن هستند و بانک امنیت بسیار بیشتری دارد."},
        {de:"Weil eine OHG gesetzlich mindestens 100.000 € Stammkapital auf einem Sperrkonto hinterlegen muss.", fa:"چون OHG قانوناً باید ۱۰۰ هزار یورو در حساب مسدود بگذارد."},
        {de:"Weil eine OHG durch ihre Eintragung im Handelsregister A eine staatliche Ausfallbürgschaft der IHK erhält.", fa:"چون OHG با ثبت در HRA از ضمانت‌نامه دولتی IHK برخوردار می‌شود."},
        {de:"Weil eine GmbH aufgrund ihrer Haftungsbeschränkung rechtlich keine langfristigen Bankdarlehen aufnehmen darf.", fa:"چون GmbH به خاطر مسئولیت محدود حق گرفتن وام بانکی بلندمدت ندارد."}
      ], ans:0,
      deExp:"PDF 8.2 S. 4 & 11: Je breiter die persönliche Haftung (OHG), desto höher die Sicherheit für die Bank → höhere Kreditwürdigkeit als bei stark haftungsbeschränkten Formen.",
      faExp:"از دید بانک نگاه کن: وقتی کل خانه، ماشین و حساب شخصی همه شرکای OHG پشت وام است، بانک خیلی راحت‌تر وام می‌دهد تا یک GmbH که فقط ۲۵ هزار یورو سرمایه پایه دارد.",
      trapNote:"OHG اصلاً حداقل سرمایه قانونی ندارد (گزینه ۲ غلط است) — قدرتش در مسئولیت مال شخصی شرکاست!",
      hook:"مسئولیت شخصی نامحدود (OHG) = امنیت بیشتر بانک = Kreditwürdigkeit بالاتر!" },

    { id:"ex36", tier:2, topic:"Rechtsformen der Privatwirtschaft",
      deQ:"Welche Entscheidungsfaktoren nennt das Video „Merkhilfe Wirtschaft – Rechtsformen“ für die Wahl der passenden Unternehmensform?",
      faQ:"طبق ویدیوی Merkhilfe Wirtschaft، هنگام انتخاب شکل حقوقی مناسب یک شرکت، کدام ۵ عامل تعیین‌کننده هستن؟",
      options:[
        {de:"Unternehmensleitung, Haftung, Kapitalbeschaffung, Steuerbelastung sowie Publizitäts- und Prüfungspflichten.", fa:"نحوه مدیریت، مسئولیت بدهی، تامین سرمایه، بار مالیاتی و تعهدات انتشار گزارش مالی و حسابرسی."},
        {de:"Branchentarifvertrag, Zugehörigkeit zu einem der drei Wirtschaftssektoren, Standort der Hausbank sowie Anzahl der Ausbildungsplätze.", fa:"قرارداد تعرفه‌ای صنفی، تعلق به یکی از سه بخش اقتصاد، محل شعبه بانک و تعداد ظرفیت کارآموز."},
        {de:"Ausschließlich die einmaligen Notarkosten, die monatliche Büromiete, die geplante Teamgröße im ersten Monat und das Mindestalter der Gründer.", fa:"صرفاً هزینه‌های یک‌باره محضر، اجاره ماهانه دفتر، اندازه تیم در ماه اول و حداقل سن بنیان‌گذاران."},
        {de:"Rechtsfähigkeit der Lieferanten, Entfernung zum zuständigen Amtsgericht, Zahlungsziel der Kunden sowie Anzahl der Geschäftskonten.", fa:"اهلیت حقوقی تامین‌کنندگان، فاصله تا دادگاه ثبت، مهلت پرداخت مشتریان و تعداد حساب‌های بانکی."}
      ], ans:0,
      deExp:"Video Merkhilfe (Min. 3:43): Entscheidungsfaktoren = Unternehmensleitung, Haftung, Kapitalbeschaffung, Steuerbelastung, Publizitäts-/Prüfungspflichten.",
      faExp:"این ۵ عامل دقیقاً تو ویدیوی Merkhilfe اومده بودن و برای سوال تشریحی «بر چه اساسی شکل حقوقی انتخاب می‌کنیم؟» عالی‌ان!",
      trapNote:"این ۵ تا کلیدواژه آلمانی رو برای تشریحی حتماً یادت باشه.",
      hook:"۵ عامل انتخاب: Leitung + Haftung + Kapital + Steuern + Publizität!" }
  ],

  MATCH_DECKS: [
    { name:"۱. اهلیت‌ها (BGB) 🔴", pairs:[
      {id:"em1", de:"Rechtsfähigkeit (§ 1 BGB)", fa:"توانایی داشتن حق و تکلیف از تولد تا مرگ (حتی نوزاد!)"},
      {id:"em2", de:"Geschäftsunfähig (< 7 J., § 104)", fa:"قرارداد از اساس باطل (nichtig) است"},
      {id:"em3", de:"Beschränkt geschäftsfähig (7–17)", fa:"قرارداد بدون والدین معلق (schwebend unwirksam)"},
      {id:"em4", de:"Taschengeldparagraph (§ 110)", fa:"خرید نقدی کامل از پول توجیبی (قسطی ممنوع!)"},
      {id:"em5", de:"Einwilligung (§ 183 BGB)", fa:"اجازه والدین قبل از بستن قرارداد"},
      {id:"em6", de:"Genehmigung (§ 184 BGB)", fa:"تایید والدین بعد از بستن قرارداد"}
    ]},
    { name:"۲. اشخاص حقوقی 🔴", pairs:[
      {id:"em7", de:"Natürliche Person", fa:"انسان واقعی از تکمیل تولد تا مرگ"},
      {id:"em8", de:"Gebietskörperschaft öR", fa:"دولت، ایالت، شهرداری (مثل Stadtverwaltung Trier)"},
      {id:"em9", de:"Personalkörperschaft öR", fa:"بر پایه اعضا مثل IHK Trier، HWK و نظام پزشکی"},
      {id:"em10", de:"Anstalt des öff. Rechts", fa:"موسسه عمومی مثل بیمارستان دولتی و ARD/ZDF"},
      {id:"em11", de:"Körperschaft des Privatrechts", fa:"شخص حقوقی خصوصی با ثبت: e.V., GmbH, AG, eG"},
      {id:"em12", de:"Organe juristischer Personen", fa:"ارکان اجرایی: Geschäftsführer، Vorstand، شهردار"}
    ]},
    { name:"۳. سه بخش اقتصاد 🔴", pairs:[
      {id:"em13", de:"Primärer Sektor", fa:"برداشت مستقیم از طبیعت (کشاورزی، جنگلداری، ماهیگیری)"},
      {id:"em14", de:"Sekundärer Sektor", fa:"تولید و فرآوری کالا (کارخانه، نجاری، ساخت‌وساز)"},
      {id:"em15", de:"Tertiärer Sektor", fa:"خدمات: فروشگاه (Handel)، IT، بانک، شهرداری تریر"},
      {id:"em16", de:"Urproduktion", fa:"نام تخصصی بخش اول (استخراج مواد خام)"},
      {id:"em17", de:"Produzierendes Gewerbe", fa:"نام تخصصی بخش دوم (صنعت و صنایع دستی)"},
      {id:"em18", de:"Tertiärisierung", fa:"تحول ساختاری اقتصاد به سمت جامعه خدماتی (>۷۰٪)"}
    ]},
    { name:"۴. شخصی و انفرادی 🔴", pairs:[
      {id:"em19", de:"Einzelunternehmen (e.K.)", fa:"۱ مالک؛ کل سود مال خودشه ولی با مال شخصی ضامنه"},
      {id:"em20", de:"GbR (§ 705 BGB)", fa:"حداقل ۲ نفر، بی‌محضر، مال شخصی، بدون مدیر خارجی"},
      {id:"em21", de:"OHG (HRA)", fa:"مسئولیت unmittelbar, unbeschränkt, solidarisch"},
      {id:"em22", de:"Komplementär (KG)", fa:"شریک ضامن کامل + مدیریت و نمایندگی بیرونی"},
      {id:"em23", de:"Kommanditist (KG)", fa:"مسئولیت محدود به Einlage + فقط حق کنترل"},
      {id:"em24", de:"GmbH & Co. KG", fa:"تله IHK: شرکت شخصی (KG) با GmbH به عنوان ضامن!"}
    ]},
    { name:"۵. سرمایه‌ای و تعاونی 🔴", pairs:[
      {id:"em25", de:"GmbH (§ 5 GmbHG)", fa:"25.000 € Stammkapital | Aufsichtsrat بالای ۵۰۰ نفر"},
      {id:"em26", de:"UG (haftungsbeschränkt)", fa:"از ۱ یورو + ذخیره اجباری ۲۵٪ سود سالانه"},
      {id:"em27", de:"AG (§ 7 AktG)", fa:"50.000 € Grundkapital | HV ➔ AR ➔ Vorstand"},
      {id:"em28", de:"Sperrminorität (AG)", fa:"بالای ۲۵٪ رأی برای جلوگیری از مصوبات ۷۵٪"},
      {id:"em29", de:"eG (Genossenschaft)", fa:"حداقل ۳ عضو + حمایت از اعضا + ۱ عضو = ۱ رأی"},
      {id:"em30", de:"Firma (§ 17 HGB)", fa:"نام قانونی تاجر برای معامله و شکایت"}
    ]}
  ],

  CLOZE_QUESTIONS: [
    { id:"ex_cl1", tier:1, topic:"Rechts- & Geschäftsfähigkeit", deBefore:"Nach § 1 BGB beginnt die Rechtsfähigkeit des Menschen mit der Vollendung der ", deAfter:".", faHint:"اهلیت تمتع انسان از چه لحظه‌ای شروع میشه؟ (تولد)", answer:"Geburt", accept:["geburt"], bank:["Geburt","Volljährigkeit","Einschulung","Eintragung"], faExp:"از لحظه تکمیل تولد (§ 1 BGB) حتی نوزاد هم rechtsfähig هست!" },
    { id:"ex_cl2", tier:1, topic:"Rechts- & Geschäftsfähigkeit", deBefore:"Kinder unter 7 Jahren sind nach § 104 BGB geschäftsunfähig; ihre Willenserklärungen sind von Anfang an ", deAfter:".", faHint:"قرارداد کودک زیر ۷ سال از اساس چیه؟ (باطل)", answer:"nichtig", accept:["nichtig"], bank:["nichtig","wirksam","schwebend unwirksam","genehmigt"], faExp:"زیر ۷ سال = geschäftsunfähig = همیشه nichtig (§ 105 BGB)." },
    { id:"ex_cl3", tier:1, topic:"Rechts- & Geschäftsfähigkeit", deBefore:"Verträge von Jugendlichen (7–17 Jahre) ohne Zustimmung der Eltern sind zunächst ", deAfter:" (§ 108 BGB).", faHint:"وضعیت قرارداد نوجوان ۷ تا ۱۷ سال بدون اجازه والدین؟ (معلق و بی‌اعتبار)", answer:"schwebend unwirksam", accept:["schwebend unwirksam"], bank:["schwebend unwirksam","nichtig","voll wirksam","strafbar"], faExp:"تا وقتی والدین تایید یا رد نکردن، قرارداد رو هوا معلقه = schwebend unwirksam!" },
    { id:"ex_cl4", tier:1, topic:"Rechts- & Geschäftsfähigkeit", deBefore:"Die vorherige Zustimmung der Eltern zu einem Vertrag heißt ", deAfter:" (§ 183 BGB).", faHint:"اجازه والدین «قبل» از معامله؟", answer:"Einwilligung", accept:["einwilligung"], bank:["Einwilligung","Genehmigung","Vollmacht","Kündigung"], faExp:"قبل از معامله = Einwilligung | بعد از معامله = Genehmigung." },
    { id:"ex_cl5", tier:1, topic:"Rechts- & Geschäftsfähigkeit", deBefore:"Die nachträgliche Zustimmung der Eltern zu einem Vertrag heißt ", deAfter:" (§ 184 BGB).", faHint:"تایید والدین «بعد» از معامله؟", answer:"Genehmigung", accept:["genehmigung"], bank:["Genehmigung","Einwilligung","Satzung","Haftung"], faExp:"تایید بعدی = Genehmigung (§ 184 BGB)." },
    { id:"ex_cl6", tier:1, topic:"Rechts- & Geschäftsfähigkeit", deBefore:"Kauft ein 15-Jähriger etwas bar und vollständig von seinem eigenen Geld, greift der sogenannte ", deAfter:" (§ 110 BGB).", faHint:"اسم معروف ماده ۱۱۰ قانون BGB (بند پول توجیبی)؟", answer:"Taschengeldparagraph", accept:["taschengeldparagraph","taschengeldparagraf"], bank:["Taschengeldparagraph","Kündigungsschutz","Kartellparagraph","Handelsregister"], faExp:"Taschengeldparagraph (§ 110) فقط برای پرداخت کامل نقدی هست، نه قسطی!" },
    { id:"ex_cl7", tier:1, topic:"Rechts- & Geschäftsfähigkeit", deBefore:"Die volle Geschäftsfähigkeit erreicht eine natürliche Person mit der Vollendung des ", deAfter:". Lebensjahres (§ 2 BGB).", faHint:"اهلیت کامل معامله از چند سالگیه؟", answer:"18", accept:["18","achtzehnten"], bank:["7","14","16","18"], faExp:"از ۱۸ سال تمام (§ 2 BGB) فرد voll geschäftsfähig هست." },
    { id:"ex_cl8", tier:1, topic:"Körperschaften öR vs. Privatrecht", deBefore:"Die Stadtverwaltung Trier ist eine juristische Person des öffentlichen Rechts in Form einer ", deAfter:".", faHint:"شهرداری تریر چه نوع Körperschaft هست؟ (منطقه‌ای)", answer:"Gebietskörperschaft", accept:["gebietskörperschaft"], bank:["Gebietskörperschaft","Personalkörperschaft","Kapitalgesellschaft","Einzelunternehmung"], faExp:"دولت، ایالت‌ها و شهرداری‌ها = Gebietskörperschaft." },
    { id:"ex_cl9", tier:1, topic:"Körperschaften öR vs. Privatrecht", deBefore:"Die Industrie- und Handelskammer (IHK) zählt zu den ", deAfter:" des öffentlichen Rechts.", faHint:"IHK چه نوع Körperschaft هست؟ (عضویتی/صنفی)", answer:"Personalkörperschaften", accept:["personalkörperschaften","personalkörperschaft"], bank:["Personalkörperschaften","Gebietskörperschaften","Kapitalgesellschaften","Stiftungen"], faExp:"IHK و نظام پزشکی بر پایه اعضا هستن = Personalkörperschaft." },
    { id:"ex_cl10", tier:1, topic:"3 Wirtschaftssektoren", deBefore:"Landwirtschaft, Forstwirtschaft und Fischerei (Urproduktion) bilden den ", deAfter:" Sektor.", faHint:"کشاورزی، جنگلداری و ماهیگیری کدام بخش اقتصادن؟", answer:"primären", accept:["primären","primaeren","primärer","ersten"], bank:["primären","sekundären","tertiären","öffentlichen"], faExp:"استخراج مستقیم از طبیعت = Primärer Sektor." },
    { id:"ex_cl11", tier:1, topic:"3 Wirtschaftssektoren", deBefore:"Industrie, Handwerk und Baugewerbe (Produzierendes Gewerbe) bilden den ", deAfter:" Sektor.", faHint:"صنعت، صنایع دستی و ساختمان‌سازی کدام بخش اقتصادن؟", answer:"sekundären", accept:["sekundären","sekundaeren","sekundärer","zweiten"], bank:["primären","sekundären","tertiären","privaten"], faExp:"ساخت و فرآوری کالای فیزیکی = Sekundärer Sektor." },
    { id:"ex_cl12", tier:1, topic:"3 Wirtschaftssektoren", deBefore:"Handel, Banken, IT-Dienstleistungen und die Stadtverwaltung Trier gehören zum ", deAfter:" Sektor.", faHint:"فروشگاه‌ها، بانک، خدمات IT و شهرداری کدام بخش اقتصادن؟", answer:"tertiären", accept:["tertiären","tertiaeren","tertiärer","dritten"], bank:["primären","sekundären","tertiären","industriellen"], faExp:"همه خدمات، تجارت و ادارات = Tertiärer Sektor." },
    { id:"ex_cl13", tier:1, topic:"Rechtsformen der Privatwirtschaft", deBefore:"Der Alleininhaber einer Einzelunternehmung haftet unbeschränkt mit seinem Geschäfts- und ", deAfter:".", faHint:"مالک شرکت انفرادی علاوه بر دارایی شرکت، با چی مسئوله؟ (دارایی شخصی)", answer:"Privatvermögen", accept:["privatvermögen","privatvermoegen"], bank:["Privatvermögen","Stammkapital","Grundkapital","Taschengeld"], faExp:"در شرکت انفرادی کل دارایی شخصی (Privatvermögen) در خطره." },
    { id:"ex_cl14", tier:1, topic:"Rechtsformen der Privatwirtschaft", deBefore:"In einer KG haftet der ", deAfter:" unbeschränkt und führt die Geschäfte, während der Kommanditist nur mit seiner Einlage haftet.", faHint:"شریک ضامن و مدیر در KG کیه؟", answer:"Komplementär", accept:["komplementär","komplementaer"], bank:["Komplementär","Vorstand","Aufsichtsrat","Genosse"], faExp:"Komplementär = Vollhafter + مدیریت." },
    { id:"ex_cl15", tier:1, topic:"Rechtsformen der Privatwirtschaft", deBefore:"Das gesetzliche Mindestkapital einer GmbH heißt ", deAfter:" und beträgt 25.000 €.", faHint:"نام سرمایه پایه ۲۵ هزار یورویی GmbH؟", answer:"Stammkapital", accept:["stammkapital"], bank:["Stammkapital","Grundkapital","Eigenlohn","Dividende"], faExp:"GmbH = Stammkapital (25.000 €) | AG = Grundkapital (50.000 €)." },
    { id:"ex_cl16", tier:1, topic:"Rechtsformen der Privatwirtschaft", deBefore:"Eine UG (haftungsbeschränkt) muss jedes Jahr ", deAfter:" % ihres Jahresgewinns als Rücklage ansparen, bis 25.000 € erreicht sind.", faHint:"شرکت UG چند درصد سودش رو باید سالانه ذخیره کنه؟", answer:"25", accept:["25","25%","fünfundzwanzig"], bank:["10","25","50","75"], faExp:"یک‌چهارم (۲۵٪) سود سالانه تا رسیدن به ۲۵.۰۰۰ €." },
    { id:"ex_cl17", tier:1, topic:"Rechtsformen der Privatwirtschaft", deBefore:"In einer AG benötigt man mehr als 25 % der Stimmen für eine ", deAfter:", um 75-%-Beschlüsse zu blockieren.", faHint:"اسم اقلیت مسدودکننده بالای ۲۵٪ در AG؟", answer:"Sperrminorität", accept:["sperrminorität","sperrminoritaet"], bank:["Sperrminorität","Genehmigung","Einwilligung","Dividende"], faExp:"بالای ۲۵٪ = Sperrminorität (قفل کردن تصمیمات بالای ۷۵٪)." },
    { id:"ex_cl18", tier:1, topic:"Rechtsformen der Privatwirtschaft", deBefore:"Die GmbH & Co. KG ist rechtlich keine Kapitalgesellschaft, sondern eine ", deAfter:".", faHint:"تله IHK: GmbH & Co. KG در واقع چه نوع شرکتیه؟", answer:"Personengesellschaft", accept:["personengesellschaft"], bank:["Personengesellschaft","Kapitalgesellschaft","Anstalt","Stiftung"], faExp:"در اصل یک KG هست، پس Personengesellschaft محسوب میشه!" }
  ],

  OPEN_QUESTIONS: [
    { id:"ex_op1", tier:1, topic:"Rechts- & Geschäftsfähigkeit", pts:6,
      deQ:"Erklären Sie den Unterschied zwischen Rechtsfähigkeit und Geschäftsfähigkeit am Beispiel eines 5-jährigen Kindes!",
      faQ:"تفاوت Rechtsfähigkeit و Geschäftsfähigkeit رو با مثال یک کودک ۵ ساله توضیح بده! (احتمال اومدنش فردا ۹۹٪!)",
      deModel:"• Rechtsfähigkeit (+2 Pkt.): Fähigkeit, Träger von Rechten und Pflichten zu sein (§ 1 BGB, ab Geburt bis Tod). Das 5-jährige Kind ist voll rechtsfähig – es kann z. B. ein Haus oder Geld erben.\n• Geschäftsfähigkeit (+2 Pkt.): Fähigkeit, selbstständig wirksame Rechtsgeschäfte/Verträge abzuschließen.\n• Anwendung 5-jähriges Kind (+2 Pkt.): Das Kind ist unter 7 Jahren → geschäftsunfähig (§ 104 BGB). Seine eigenen Kaufverträge sind nichtig (§ 105 BGB); stattdessen handeln die Eltern als gesetzliche Vertreter.",
      faModel:"• Rechtsfähigkeit یعنی صاحب حق و تکلیف بودن (از بدو تولد، § 1 BGB). پس کودک ۵ ساله کاملاً Rechtsfähig هست و می‌تونه مثلاً یه خونه یا پول ارث ببره.\n• Geschäftsfähigkeit یعنی توانایی بستن قرارداد معتبر به تنهایی.\n• چون کودک ۵ ساله زیر ۷ ساله ➔ geschäftsunfähig (§ 104) هست و هر قراردادی خودش ببنده باطله (nichtig)؛ والدین به جاش تصمیم می‌گیرن." },
    { id:"ex_op2", tier:1, topic:"Rechts- & Geschäftsfähigkeit", pts:6,
      deQ:"Nennen Sie die drei Altersstufen der Geschäftsfähigkeit nach dem BGB (mit Rechtsfolge) und erklären Sie zwei Ausnahmen für beschränkt Geschäftsfähige!",
      faQ:"سه پله سنی Geschäftsfähigkeit رو با نتیجه قانونی‌شون بنویس و ۲ استثنا برای ۷ تا ۱۷ ساله‌ها توضیح بده!",
      deModel:"1. Unter 7 Jahre (§ 104): geschäftsunfähig → Willenserklärungen sind nichtig (§ 105).\n2. 7 bis unter 18 Jahre (§ 106): beschränkt geschäftsfähig → ohne Eltern schwebend unwirksam (§ 108); Einwilligung (vorher) / Genehmigung (nachher).\n3. Ab 18 Jahre (§ 2): voll geschäftsfähig → Verträge sofort voll wirksam.\n• Zwei Ausnahmen (je +1,5 Pkt.): § 107 (lediglich rechtlich vorteilhaft, z. B. reine Geldschenkung) und § 110 (Taschengeldparagraph: vollständige Barzahlung aus überlassenen Mitteln, KEIN Ratenkauf!).",
      faModel:"۱) زیر ۷ سال: geschäftsunfähig ← باطل (nichtig).\n۲) ۷ تا ۱۷ سال: beschränkt geschäftsfähig ← معلق (schwebend unwirksam).\n۳) ۱۸ به بالا: voll geschäftsfähig ← معتبر.\nدو استثنا: هدیه بی‌شرط (§ 107) و خرید نقدی کامل با پول توجیبی (§ 110 — بدون قسط!)." },
    { id:"ex_op3", tier:1, topic:"Rechts- & Geschäftsfähigkeit", pts:5,
      deQ:"Fallstudie: Der 16-jährige Kevin kauft a) eine Jeans für 70 € bar von seinem Taschengeld und schließt b) ohne Eltern einen 24-Monats-Handyvertrag (25 €/Monat) ab. Prüfen Sie beide Fälle rechtlich!",
      faQ:"کیس واقعی: کوین ۱۶ ساله الف) یه شلوار ۷۰ یورویی نقدی از پول توجیبی می‌خره ب) بی‌اجازه والدین قرارداد ۲۴ ماهه موبایل می‌بنده. هردو رو بررسی کن!",
      deModel:"• Grundsatz (+1 Pkt.): Kevin (16) ist nach § 106 BGB beschränkt geschäftsfähig.\n• Fall a) Jeans 70 € bar (+2 Pkt.): Wirksam nach § 110 BGB (Taschengeldparagraph), da er den vollen Kaufpreis sofort aus Mitteln zur freien Verfügung bezahlt hat.\n• Fall b) Handyvertrag (+2 Pkt.): Schwebend unwirksam (§ 108 BGB), da Dauerschuldverhältnisse / Ratenzahlungen NICHT unter § 110 BGB fallen. Wirksamkeit nur bei Genehmigung der Eltern.",
      faModel:"کوین ۱۶ سالشه پس beschränkt geschäftsfähig هست.\nالف) شلوار ۷۰ یورویی نقدی از پول توجیبی: طبق § 110 BGB کاملاً معتبره.\nب) قرارداد ۲۴ ماهه موبایل: تعهد ماهانه و قسطی شامل § 110 نمیشه، پس schwebend unwirksam هست تا وقتی والدین تایید (Genehmigung) کنن." },
    { id:"ex_op4", tier:1, topic:"Körperschaften öR vs. Privatrecht", pts:6,
      deQ:"Was sind Körperschaften des öffentlichen Rechts und Körperschaften des Privatrechts? Nennen Sie je zwei Beispiele und erklären Sie den Unterschied in der Entstehung!",
      faQ:"تفاوت Körperschaften حقوق عمومی و حقوق خصوصی چیه؟ برای هر کدوم ۲ مثال بزن و بگو چطور به وجود میان!",
      deModel:"• Körperschaften des öffentlichen Rechts (+3 Pkt.): Juristische Personen, die durch Gesetz oder Verwaltungsakt entstehen und öffentliche Aufgaben erfüllen. Beispiele: Gebietskörperschaften (Stadtverwaltung Trier, Land RLP, Bund) und Personalkörperschaften (IHK, HWK, Ärztekammer).\n• Körperschaften des Privatrechts (+3 Pkt.): Juristische Personen des Zivilrechts, die durch Eintragung in ein Register entstehen. Beispiele: GmbH, AG, eG, eingetragener Verein (e.V.).",
      faModel:"• حقوق عمومی: با قانون یا دستور دولتی ساخته میشن برای کار عمومی. مثال: شهرداری تریر (Gebietskörperschaft) و IHK (Personalkörperschaft).\n• حقوق خصوصی: با ثبت در دفتر ثبت (Register) ساخته میشن. مثال: GmbH، AG، eG، e.V." },
    { id:"ex_op5", tier:1, topic:"3 Wirtschaftssektoren", pts:6,
      deQ:"Beschreiben Sie das Drei-Sektoren-Modell (primärer, sekundärer und tertiärer Sektor) mit je zwei Beispielen und erklären Sie kurz den Strukturwandel in Deutschland!",
      faQ:"مدل سه بخش اقتصاد رو با ۲ مثال برای هر بخش توضیح بده و بگو تحول ساختاری (Strukturwandel) در آلمان یعنی چی!",
      deModel:"• Primärer Sektor (+1,5): Urproduktion / Rohstoffgewinnung aus der Natur (z. B. Landwirtschaft, Forstwirtschaft, Fischerei).\n• Sekundärer Sektor (+1,5): Produzierendes Gewerbe / Verarbeitung von Rohstoffen (z. B. Automobilindustrie, Handwerk/Schreinerei, Baugewerbe).\n• Tertiärer Sektor (+1,5): Dienstleistungen (z. B. Handel, Banken, IT-Dienstleister, Stadtverwaltung Trier).\n• Strukturwandel / Tertiärisierung (+1,5): Verschiebung der Beschäftigten von der Landwirtschaft über die Industrie hin zum Dienstleistungssektor (heute über 70 % in Deutschland).",
      faModel:"۱) Primär: طبیعت (کشاورزی/جنگلداری) | ۲) Sekundär: ساخت کالا (خودروسازی/نجاری) | ۳) Tertiär: خدمات (IT، فروشگاه، شهرداری تریر). تحول ساختاری یعنی امروز بالای ۷۰٪ مردم آلمان در بخش ۳ (خدمات) کار می‌کنن!" },
    { id:"ex_op6", tier:1, topic:"Einzelunternehmen vs. Gesellschaften", pts:6,
      deQ:"Was ist eine Einzelunternehmung? Nennen Sie je zwei Vor- und Nachteile und erklären Sie den Hauptunterschied zu Personen- und Kapitalgesellschaften!",
      faQ:"شرکت انفرادی (Einzelunternehmung) چیه؟ ۲ مزیت، ۲ عیب و فرق اصلیش با شرکت شخصی و سرمایه‌ای رو بنویس!",
      deModel:"• Definition (+1): Nur eine natürliche Person als Alleininhaber.\n• Vorteile (+1,5): Einfache/günstige Gründung ohne Mindestkapital, alleinige Entscheidungsfreiheit, gesamter Gewinn gehört dem Inhaber.\n• Nachteile (+1,5): Unbeschränkte Privathaftung, begrenztes Eigenkapital, hohe Arbeitsbelastung/Ausfallrisiko.\n• Unterschied (+2): Personengesellschaften haben mind. 2 persönlich haftende/mitarbeitende Gesellschafter (GbR, OHG, KG); Kapitalgesellschaften sind eigene juristische Personen mit beschränkter Haftung und Mindestkapital (GmbH, UG, AG).",
      faModel:"انفرادی = یک مالک تنها؛ مزایا: تاسیس سریع/آزادی کامل/کل سود مال خودت؛ معایب: مسئولیت کل مال شخصی و سرمایه کم. فرقش: شرکت شخصی حداقل ۲ شریک داره؛ سرمایه‌ای شخص حقوقی مستقل با مسئولیت محدود و حداقل سرمایه‌ست." },
    { id:"ex_op7", tier:1, topic:"Rechtsformen der Privatwirtschaft", pts:6,
      deQ:"Vergleichen Sie die OHG und die KG hinsichtlich Gesellschafterarten, Geschäftsführung und Haftung!",
      faQ:"شرکت OHG و KG رو از نظر نوع شرکا، مدیریت و مسئولیت بدهی مقایسه کن!",
      deModel:"• OHG (+3 Pkt.): Nur gleichberechtigte Vollhafter; alle sind zur Geschäftsführung/Vertretung berechtigt; alle haften unmittelbar, unbeschränkt (Privatvermögen) und solidarisch.\n• KG (+3 Pkt.): Zwei Arten – Komplementär (Vollhafter mit Geschäftsführung/Vertretung) und Kommanditist (Teilhafter nur mit Einlage, keine Geschäftsführung, nur Kontroll-/Widerspruchsrecht).",
      faModel:"توی OHG همه یک‌جورن (همه مدیر، همه با مال شخصی ضامن کل بدهی). توی KG دو مدلن: Komplementär (مدیر + ضامن نامحدود) و Kommanditist (فقط پول میاره، مدیر نیست، مسئولیت محدود)." },
    { id:"ex_op8", tier:1, topic:"Rechtsformen der Privatwirtschaft", pts:6,
      deQ:"Warum ist die GmbH & Co. KG im deutschen Mittelstand so beliebt, und warum stufen Banken sie oft weniger kreditwürdig ein als eine OHG?",
      faQ:"چرا GmbH & Co. KG بین شرکت‌های متوسط آلمان محبوبه و چرا بانک‌ها معمولاً اعتبار کمتری نسبت به OHG بهش میدن؟",
      deModel:"• Beliebtheit (+3 Pkt.): Die GmbH übernimmt die Komplementär-Rolle → keine natürliche Person haftet mit ihrem Privatvermögen; gleichzeitig bleibt sie steuerlich eine Personengesellschaft (keine Körperschaftsteuer) und hat keine Nachfolgeprobleme beim Tod eines Komplementärs.\n• Kreditwürdigkeit (+3 Pkt.): Durch die Haftungsbeschränkung auf das GmbH-Vermögen (mind. 25.000 €) und die Kommanditeinlagen fehlen der Bank private Haftungsmassen – anders als in der OHG.",
      faModel:"محبوبه چون هم مال شخصی مالک‌ها امنه و هم مالیات شرکتی نمیدن! اما بانک‌ها چون هیچ مال شخصی پشت بدهی نمی‌بینن (برعکس OHG)، اعتبار کمتری بهش میدن." },
    { id:"ex_op9", tier:1, topic:"Rechtsformen der Privatwirtschaft", pts:6,
      deQ:"Vergleichen Sie GmbH, UG (haftungsbeschränkt) und AG anhand von Mindestkapital, Organen und Besonderheiten!",
      faQ:"سه شرکت GmbH، UG و AG رو از نظر حداقل سرمایه، ارکان و ویژگی خاصشون مقایسه کن!",
      deModel:"• GmbH (+2): Mind. 25.000 € Stammkapital; Organe: Gesellschafterversammlung & Geschäftsführer (Aufsichtsrat erst ab > 500 Mitarbeiter Pflicht).\n• UG (+2): Ab 1 € Stammkapital („Mini-GmbH“); Haftung beschränkt, aber Pflicht zur jährlichen Rücklage von 25 % des Gewinns bis 25.000 € erreicht sind.\n• AG (+2): Mind. 50.000 € Grundkapital (in Aktien zerlegt); zwingend 3 Organe: Hauptversammlung, Aufsichtsrat, Vorstand; Sperrminorität ab > 25 %.",
      faModel:"GmbH: ۲۵ هزار + مجمع شرکا/مدیرعامل (ناظر بالای ۵۰۰ نفر) | UG: ۱ یورو + ذخیره اجباری ۲۵٪ سود | AG: ۵۰ هزار + ۳ رکن اجباری (HV/AR/Vorstand) + Sperrminorität >25%." },
    { id:"ex_op10", tier:1, topic:"Rechtsformen der Privatwirtschaft", pts:5,
      deQ:"Vergleichen Sie die GbR (§ 705 BGB) mit der GmbH anhand von vier Kriterien (Gründungsaufwand, Haftung, Geschäftsführung, Besteuerung)!",
      faQ:"شرکت GbR رو با GmbH بر اساس ۴ معیار (هزینه تاسیس، مسئولیت، مدیرعامل، مالیات) مقایسه کن!",
      deModel:"• Gründungsaufwand: GbR = formlos, kein Notar/HR, kein Mindestkapital (MoPeG 2024: optionale Eintragung als eGbR im Gesellschaftsregister, Pflicht z. B. bei Grundstückserwerb) | GmbH = Notar, HRB, 25.000 € Stammkapital.\n• Haftung: GbR/eGbR = unbeschränkt privat | GmbH = auf Gesellschaftsvermögen beschränkt.\n• Geschäftsführung: GbR = nur Teilhaber (kein externer GF) | GmbH = Fremdgeschäftsführer möglich.\n• Besteuerung: GbR = Einkommensteuer der Gesellschafter | GmbH = Körperschaft- & Gewerbesteuer.",
      faModel:"GbR: بی‌محضر و ارزان، مال شخصی، بدون مدیر خارجی، مالیات درآمد شخصی (آپدیت MoPeG 2024: امکان ثبت اختیاری به عنوان eGbR در Gesellschaftsregister، الزامی برای خرید ملک) | GmbH: محضر و ۲۵ هزار یورو، مسئولیت محدود، مدیر خارجی مجاز، مالیات شرکتی." },
    { id:"ex_op11", tier:2, topic:"Rechtsformen der Privatwirtschaft", pts:5,
      deQ:"Wie unterscheidet sich eine eingetragene Genossenschaft (eG) von einer Aktiengesellschaft (AG) in Bezug auf Zweck, Mindestgründerzahl und Stimmrecht?",
      faQ:"تعاونی (eG) با شرکت سهامی (AG) از نظر هدف، حداقل موسس و حق رأی چه فرقی داره؟",
      deModel:"• Zweck (+1,5): eG = Förderung der Mitglieder (Förderzweck, nicht primär Gewinnmaximierung) | AG = Gewinn-/Renditeorientierung (Dividende, Kursgewinn).\n• Mindestgründer (+1,5): eG = mind. 3 Genossen | AG = ab 1 Person.\n• Stimmrecht (+2): eG = 1 Genosse = 1 Stimme (Kopfstimmrecht, unabhängig vom Kapital) | AG = Stimmrecht nach Aktienanteilen (Kapitalstimmrecht).",
      faModel:"تعاونی: هدف کمک به اعضا، حداقل ۳ عضو، هر نفر ۱ رأی | AG: هدف سود و سهام، از ۱ نفر، رأی به نسبت تعداد سهام." },
    { id:"ex_op12", tier:2, topic:"Rechtsformen der Privatwirtschaft", pts:5,
      deQ:"Erklären Sie anhand des Zeitungsauszugs (Padlet 8.2): „Die Hauptversammlung hat dem Vorstand Entlastung erteilt. Streitpunkte waren Dividende und Kapitalerhöhung mit Bezugsrecht 3:1.“ Welche Rechtsform liegt vor und was bedeuten die fettgedruckten Begriffe?",
      faQ:"از روی خبر روزنامه جزوه 8.2 بگو چه نوع شرکتیه و معنی Dividende و Bezugsrecht رو بنویس!",
      deModel:"• Rechtsform (+1): Aktiengesellschaft (AG).\n• Hauptversammlung / Vorstand (+1): Beschlussorgan der Aktionäre / geschäftsführendes Organ.\n• Dividende (+1,5): Gewinnanteil, der pro Aktie an die Aktionäre ausgeschüttet wird.\n• Bezugsrecht (+1,5): Recht der bisherigen Aktionäre, bei einer Kapitalerhöhung zuerst neue Aktien (hier 1 neue für 3 alte) zu erwerben, damit ihr Stimmrechtsanteil erhalten bleibt.",
      faModel:"شرکت AG؛ Dividende = سود هر سهم؛ Bezugsrecht = اولویت سهامدار قدیمی در خرید سهام جدید برای حفظ درصد مالکیت و رأی." }
  ],

  FLASHCARDS: [
    {id:"ex_fc1", tier:1, de:"Natürliche Person (§ 1 BGB)", fa:"شخص حقیقی (انسان)", tip:"از لحظه تکمیل تولد تا مرگ؛ از همان لحظه تولد کامل rechtsfähig هست!"},
    {id:"ex_fc2", tier:1, de:"Juristische Person", fa:"شخص حقوقی (سازمان/شرکت)", tip:"هویت قانونی مستقل؛ از طریق ارکانش (Organe مثل Geschäftsführer/Vorstand/شهردار) عمل می‌کنه."},
    {id:"ex_fc3", tier:1, de:"Rechtsfähigkeit", fa:"اهلیت تمتع (صاحب حق و تکلیف بودن)", tip:"هر انسانی از تولد تا مرگ داره (حتی نوزاد می‌تونه ارث ببره و صاحب خونه بشه!)."},
    {id:"ex_fc4", tier:1, de:"Geschäftsfähigkeit", fa:"اهلیت معامله (بستن قرارداد معتبر)", tip:"وابسته به سنه: زیر ۷ (نداره) | ۷–۱۷ (محدود) | ۱۸ به بالا (کامل)."},
    {id:"ex_fc5", tier:1, de:"Geschäftsunfähig (§ 104 BGB)", fa:"فاقد اهلیت معامله (زیر ۷ سال)", tip:"هر قراردادی ببنده از اساس باطله (nichtig, § 105)؛ حتی با تایید والدین هم درست نمیشه!"},
    {id:"ex_fc6", tier:1, de:"Beschränkt geschäftsfähig (§ 106 BGB)", fa:"اهلیت محدود (۷ تا ۱۷ سال)", tip:"بدون اجازه والدین = schwebend unwirksam (§ 108)؛ با تایید والدین معتبر میشه."},
    {id:"ex_fc7", tier:1, de:"Einwilligung vs. Genehmigung", fa:"اجازه قبلی در برابر تایید بعدی", tip:"Einwilligung (§ 183) = قبل از معامله | Genehmigung (§ 184) = بعد از معامله."},
    {id:"ex_fc8", tier:1, de:"Lediglich rechtlich vorteilhaft (§ 107)", fa:"فقط نفع خالص قانونی (۷–۱۷ سال)", tip:"مثل هدیه نقدی بدون شرط ➔ بدون والدین معتبره! اما خرید ارزون ۲۰ یورویی تعهد پرداخت داره، پس § 107 نیست!"},
    {id:"ex_fc9", tier:1, de:"Taschengeldparagraph (§ 110 BGB)", fa:"قانون پول توجیبی", tip:"پرداخت کامل و نقدی از پول توجیبی ➔ معتبر! تله: هیچ سقف ثابتی نداره و قسطی/آبونمان ممنوعه!"},
    {id:"ex_fc10", tier:1, de:"Ausbildungsvertrag & § 113 BGB", fa:"قرارداد آوسبیلدونگ زیر ۱۸ سال", tip:"تله IHK: ماده ۱۱۳ فقط برای کار عادیه؛ قرارداد Ausbildung زیر ۱۸ سال حتماً امضای والدین می‌خواد!"},
    {id:"ex_fc11", tier:1, de:"Voll geschäftsfähig (§ 2 BGB)", fa:"اهلیت کامل معامله", tip:"از ۱۸ سال تمام؛ تمام قراردادها فوراً کاملاً معتبرند."},
    {id:"ex_fc12", tier:1, de:"Gebietskörperschaft öR", fa:"نهاد منطقه‌ای حقوق عمومی", tip:"بر پایه قلمرو جغرافیایی: Bund، Länder، Gemeinden (مثل Stadtverwaltung Trier)، Landkreise."},
    {id:"ex_fc13", tier:1, de:"Personalkörperschaft öR", fa:"نهاد صنفی/عضویتی حقوق عمومی", tip:"بر پایه اعضا: IHK Trier، HWK، Ärztekammer، کلیساها."},
    {id:"ex_fc14", tier:1, de:"Anstalt des öffentlichen Rechts", fa:"موسسه حقوق عمومی (تله نمودار!)", tip:"بیمارستان دولتی، ARD/ZDF، Sparkasse — این‌ها Anstalt هستن نه Körperschaft!"},
    {id:"ex_fc15", tier:1, de:"Körperschaft des Privatrechts", fa:"شخص حقوقی حقوق خصوصی", tip:"با ثبت رسمی ساخته میشن: e.V.، GmbH، UG، AG، eG. (تله: OHG و GbR جزوش نیستن!)"},
    {id:"ex_fc16", tier:1, de:"Primärer Sektor (Urproduktion)", fa:"بخش اول اقتصاد (طبیعت)", tip:"برداشت مستقیم مواد خام از طبیعت: کشاورزی، جنگلداری، ماهیگیری."},
    {id:"ex_fc17", tier:1, de:"Sekundärer Sektor", fa:"بخش دوم اقتصاد (تولید کالا)", tip:"Produzierendes Gewerbe: صنعت، کارخانه خودرو، صنایع دستی (Handwerk)، ساخت‌وساز."},
    {id:"ex_fc18", tier:1, de:"Tertiärer Sektor", fa:"بخش سوم اقتصاد (خدمات)", tip:"بزرگ‌ترین بخش در آلمان (>۷۰٪): فروشگاه (Handel)، بانک، IT-Support، شهرداری تریر."},
    {id:"ex_fc19", tier:1, de:"Tertiärisierung / Strukturwandel", fa:"تحول ساختاری به سمت خدمات", tip:"حرکت تاریخی شاغلان از کشاورزی (۱) ➔ صنعت (۲) ➔ خدمات و IT (۳)."},
    {id:"ex_fc20", tier:1, de:"Einzelunternehmung (e.K.)", fa:"شرکت انفرادی", tip:"۱ نفر، بدون حداقل سرمایه، کل سود مال خودشه، ولی مسئولیت نامحدود با کل مال شخصی!"},
    {id:"ex_fc21", tier:1, de:"Personen- vs. Kapitalgesellschaft", fa:"تفاوت شرکت شخصی و سرمایه‌ای", tip:"شخصی = محوریت آدم‌ها + مال شخصی (HRA) | سرمایه‌ای = شخص حقوقی مستقل + مسئولیت محدود (HRB)."},
    {id:"ex_fc22", tier:1, de:"GbR / eGbR (§ 705 BGB & MoPeG 2024)", fa:"شرکت مدنی ۲ نفره + آپدیت eGbR", tip:"ارزان و بی‌محضر، حداقل ۲ نفر، مسئولیت شخصی نامحدود، بدون مدیر خارجی؛ از ۲۰۲۴ (MoPeG) قابل ثبت به عنوان eGbR در Gesellschaftsregister (الزامی برای خرید ملک)!"},
    {id:"ex_fc23", tier:1, de:"OHG (Haftung)", fa:"مسئولیت در OHG", tip:"unmittelbar (مستقیم) + unbeschränkt (با مال شخصی) + solidarisch (تضامنی) ➔ اعتبار بانکی بالا!"},
    {id:"ex_fc24", tier:1, de:"KG: Komplementär vs. Kommanditist", fa:"دو نوع شریک در KG", tip:"Komplementär = ضامن کامل + مدیر | Kommanditist = محدود به Einlage + فقط حق کنترل."},
    {id:"ex_fc25", tier:1, de:"GmbH & Co. KG (IHK-Falle!)", fa:"تله معروف IHK", tip:"با وجود اسم GmbH، این شرکت یک Personengesellschaft (در HRA) هست نه Kapitalgesellschaft!"},
    {id:"ex_fc26", tier:1, de:"GmbH (§ 5 GmbHG)", fa:"شرکت با مسئولیت محدود", tip:"25.000 € Stammkapital | مدیرعامل (میتونه خارجی باشه) | Aufsichtsrat فقط بالای ۵۰۰ کارمند اجباری."},
    {id:"ex_fc27", tier:1, de:"UG (haftungsbeschränkt)", fa:"مینی-GmbH", tip:"از ۱ €، مسئولیت محدود (گول غلط تایپی جزوه رو نخور!)، ذخیره اجباری ۲۵٪ سود سالانه."},
    {id:"ex_fc28", tier:1, de:"AG (§ 7 AktG) & 3 Organe", fa:"شرکت سهامی", tip:"50.000 € Grundkapital | HV ➔ AR ➔ Vorstand | حساس >75% | Sperrminorität >25%."},
    {id:"ex_fc29", tier:1, de:"eG (Genossenschaft)", fa:"تعاونی ثبت‌شده", tip:"حداقل ۳ عضو، هدف حمایت از اعضا، ۳ رکن، هر عضو دقیقاً ۱ رأی مستقل از سرمایه!"},
    {id:"ex_fc30", tier:2, de:"HRA vs. HRB & Konstitutiv", fa:"ثبت تجاری در آلمان", tip:"HRA = e.K., OHG, KG, GmbH & Co. KG | HRB = GmbH, UG, AG (ثبت konstitutiv یعنی شرکت با ثبت متولد میشه!)."}
  ]
});