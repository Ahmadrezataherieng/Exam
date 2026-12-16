// Course: LF02 Projektmanagement — Netzplantechnik V3 Pro (IHK AP1 Audited, Balanced Options, Real Vorgangsliste Tables)
// 100% Backward Compatible (id: "lf02_netzplan", np1..np28, npcl1..npcl16, npop1..npop8 preserved)
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "lf02_netzplan",
  shortTitle: "🕸️ LF02: Netzplantechnik",
  title: "🕸️ LF02 Projektmanagement — Netzplantechnik (۵ قانون رسم، تمرین‌های ۱ تا ۳ + آزمایشگاه ۴-حالته)",
  icon: "🕸️",
  badge: "📘 ماژول کلیدی — LF02 Projektmanagement",
  isPriority: true,
  desc: "مرجع کامل Netzplantechnik مطابق جزوه کلاسی Stefan Schmitz (LF02) و استاندارد IHK AP1 (هر ۵ قانون رسم و محاسبه، FAZ/FEZ/SAZ/SEZ، قانون Max/Min، GP و FP، مسیر بحرانی، تحلیل تأخیرها + Übung 1، Übung 2 و Übung 3 Prüfungs-Endboss + آزمایشگاه تعاملی ۴-حالته و مولد نامحدود).",

  CHEAT_SHEET_HTML: `
    <h2>📋 <span class="ltr" lang="de">Kompakt-Übersicht: LF02 Netzplantechnik (IHK AP1 &amp; Stefan Schmitz)</span></h2>
    <p class="fa-hideable" style="font-size:0.9rem;color:var(--muted);margin:6px 0 14px;">هر ۵ قانون رسمی رسم و محاسبه، ساختار جعبه، فرمول‌های قطعی و کلید مرجع تمرین‌های ۱، ۲ و ۳.</p>

    <div class="callout callout-law">
      <div class="callout-head">📌 Goldene Rechenregeln / فرمول طلایی رفت و برگشت</div>
      <div class="de-line"><strong>Vorwärts (→):</strong> <code>FEZ = FAZ + D</code> | Bei Zusammenführung: <strong>MAX(FEZ Vorgänger)</strong> &nbsp;•&nbsp; <strong>Rückwärts (←):</strong> <code>SAZ = SEZ − D</code> | Bei Verzweigung: <strong>MIN(SAZ Nachfolger)</strong></div>
      <div class="fa-line fa-hideable">رفت از چپ به راست = جمع با D و انتخاب <strong>بزرگ‌ترین (MAX)</strong> | برگشت از راست به چپ = تفریق D و انتخاب <strong>کوچک‌ترین (MIN)</strong> | تست سلامت: گره اول حتماً باید <code>SAZ = 0</code> شود!</div>
    </div>

    <h3 style="margin-top:16px;color:var(--primary);">۱. <span class="ltr" lang="de">5 Zeichen- &amp; Rechenvorgaben (LF02 – Stefan Schmitz)</span></h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:26%;">Vorgabe / قانون</th><th>Regel (DE) &amp; <span class="fa-hideable">نکته فارسی</span></th></tr>
        </thead>
        <tbody>
          <tr>
            <td><div class="ltr"><strong>1. Querformat</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">کاغذ افقی</div></td>
            <td><div class="ltr"><code>DIN-A4-Blatt im Querformat</code> verwenden.</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">برگه A4 حتماً افقی (Landscape) باشد.</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>2. In einer Zeile</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">یک ردیف پیوسته</div></td>
            <td><div class="ltr">Kompletter Netzplan <code>in einer Zeile</code> von links nach rechts (kein Zeilenumbruch!).</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">کل نمودار در یک ردیف از چپ به راست کشیده شود و وسط صفحه نشکند.</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>3. Abstand Parallel</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">فاصله موازی‌ها</div></td>
            <td><div class="ltr"><code>Parallele Arbeitspakete</code> mit genügend vertikalem Abstand zeichnen.</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">فاصله کافی بین کارهای موازی تا اعداد بیرون جعبه (FAZ/FEZ/SAZ/SEZ) قاطی نشوند.</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>4. Nur seitlich!</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">اتصال فقط از طرفین</div></td>
            <td><div class="ltr"><code>Verbindungslinien werden nur seitlich eingezeichnet</code> (rechts raus → links rein, nie oben/unten).</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">خط اتصال فقط از ضلع راست به ضلع چپ جعبه بعدی می‌رود؛ هرگز از بالا یا پایین نه!</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>5. Max / Min</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">قانون رفت و برگشت</div></td>
            <td><div class="ltr">Vorwärtsrechnung: <strong>größerer FEZ (Max)</strong> | Rückwärtsrechnung: <strong>kleinerer SAZ (Min)</strong>.</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">در تلاقی رفت بزرگ‌ترین FEZ و در انشعاب برگشت کوچک‌ترین SAZ منتقل می‌شود.</div></td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style="margin-top:20px;color:var(--primary);">۲. <span class="ltr" lang="de">Aufbau Vorgangsknoten &amp; 7 Kernformeln</span></h3>
    <div style="display:flex;justify-content:center;margin:14px 0;">
      <div style="direction:ltr;font-family:'Inter',sans-serif;width:248px;text-align:center;">
        <div style="display:flex;justify-content:space-between;font-weight:800;color:#60a5fa;font-size:0.82rem;padding:0 4px;">
          <span>FAZ <span class="fa-hideable" style="font-weight:600;">(بالا چپ)</span></span><span>FEZ <span class="fa-hideable" style="font-weight:600;">(بالا راست)</span></span>
        </div>
        <div style="border:2px solid var(--primary);border-radius:10px;overflow:hidden;background:var(--bg-elev);margin:4px 0;box-shadow:0 6px 18px rgba(0,0,0,0.2);">
          <div style="padding:8px;font-weight:800;border-bottom:2px solid var(--border);background:var(--card-2);">Vorgang (z. B. A)</div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;font-weight:800;font-size:0.86rem;">
            <div style="padding:8px;border-right:1px solid var(--border);">D</div>
            <div style="padding:8px;border-right:1px solid var(--border);color:#fbbf24;">GP</div>
            <div style="padding:8px;color:#34d399;">FP</div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;font-weight:800;color:#f87171;font-size:0.82rem;padding:0 4px;">
          <span>SAZ <span class="fa-hideable" style="font-weight:600;">(پایین چپ)</span></span><span>SEZ <span class="fa-hideable" style="font-weight:600;">(پایین راست)</span></span>
        </div>
      </div>
    </div>

    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:16%;">Kürzel</th><th style="width:28%;">Bezeichnung (DE)</th><th>Formel &amp; Bedeutung</th></tr>
        </thead>
        <tbody>
          <tr><td class="ltr"><strong>FAZ</strong></td><td class="ltr">Frühester Anfangszeitpunkt</td><td><div class="ltr">Start = <code>0</code> | Nachfolger = <code>max(FEZ Vorgänger)</code></div><div class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">شروع = ۰؛ در تلاقی چند کار قبلی، بزرگ‌ترین FEZ.</div></td></tr>
          <tr><td class="ltr"><strong>FEZ</strong></td><td class="ltr">Frühester Endzeitpunkt</td><td><div class="ltr"><code>FEZ = FAZ + D</code> (Vorwärtsrechnung →)</div><div class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">زودترین پایان = زودترین شروع + مدت کار.</div></td></tr>
          <tr><td class="ltr"><strong>SEZ</strong></td><td class="ltr">Spätester Endzeitpunkt</td><td><div class="ltr">Ende: <code>SEZ = FEZ</code> | Vorgänger = <code>min(SAZ Nachfolger)</code></div><div class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">کار آخر برابر FEZ؛ در انشعاب چند کار بعدی، کوچک‌ترین SAZ.</div></td></tr>
          <tr><td class="ltr"><strong>SAZ</strong></td><td class="ltr">Spätester Anfangszeitpunkt</td><td><div class="ltr"><code>SAZ = SEZ − D</code> (Rückwärtsrechnung ←; Probe: Startknoten <code>SAZ = 0</code>)</div><div class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">دیرترین شروع = دیرترین پایان منهای مدت کار.</div></td></tr>
          <tr><td class="ltr"><strong>GP</strong></td><td class="ltr"><strong>Gesamtpuffer</strong></td><td><div class="ltr"><code>GP = SAZ − FAZ</code> (bzw. <code>SEZ − FEZ</code>) — max. Verzögerung ohne Verschiebung des Projektendes.</div><div class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">حداکثر تأخیر بدون تغییر تاریخ پایان کل پروژه.</div></td></tr>
          <tr><td class="ltr"><strong>FP</strong></td><td class="ltr"><strong>Freier Puffer</strong></td><td><div class="ltr"><code>FP = min(FAZ Nachfolger) − FEZ</code> — max. Verzögerung ohne Verschiebung eines Nachfolger-FAZ.</div><div class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">حداکثر تأخیر بدون هل دادن شروع زودترین کار بعدی.</div></td></tr>
          <tr><td class="ltr"><strong>KP</strong></td><td class="ltr"><strong>Kritischer Pfad</strong></td><td><div class="ltr">Durchgehender Pfad von Start bis Ende mit <code>GP = 0</code> (und <code>FP = 0</code>).</div><div class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">مسیر پیوسته بدون پوفر؛ هر تأخیر روی آن ۱:۱ پروژه را عقب می‌اندازد.</div></td></tr>
        </tbody>
      </table>
    </div>

    <h3 style="margin-top:20px;color:var(--primary);">۳. <span class="ltr" lang="de">Lösungsschlüssel: Übung 1, Übung 2 &amp; Übung 3 (Endboss)</span></h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:18%;">Übung</th><th style="width:30%;">Kritischer Pfad &amp; Dauer</th><th>Nicht-kritische Vorgänge (Puffer-Fälle)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td class="ltr"><strong>Übung 1</strong></td>
            <td class="ltr"><code>A − B − C − F − G</code><div style="margin-top:4px;">Gesamtdauer: <strong>18</strong></div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><code>D</code> (D=2): FAZ=6, FEZ=8, SAZ=10, SEZ=12 → <strong>GP=4, FP=1</strong></li>
                <li><code>E</code> (D=1): FAZ=9, FEZ=10, SAZ=12, SEZ=13 → <strong>GP=3, FP=3</strong></li>
              </ul>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>Übung 2</strong></td>
            <td class="ltr"><code>A − B − C − E − G − H</code><div style="margin-top:4px;">Gesamtdauer: <strong>19</strong></div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><code>D</code> (D=2): FAZ=3, FEZ=5, SAZ=8, SEZ=10 → <strong>GP=5, FP=0</strong> <em>(IHK-Falle: GP&gt;0, FP=0!)</em></li>
                <li><code>F</code> (D=4): FAZ=5, FEZ=9, SAZ=10, SEZ=14 → <strong>GP=5, FP=5</strong></li>
              </ul>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>Übung 3</strong><div style="font-size:0.78rem;color:var(--muted);">Endboss</div></td>
            <td class="ltr"><code>A − B − E − G − H</code><div style="margin-top:4px;">Gesamtdauer: <strong>18</strong></div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><code>C</code> (D=2): FAZ=2, FEZ=4, SAZ=6, SEZ=8 → <strong>GP=4, FP=0</strong> (Typ 2)</li>
                <li><code>D</code> (D=2): FAZ=4, FEZ=6, SAZ=8, SEZ=10 → <strong>GP=4, FP=1</strong> (Typ 3)</li>
                <li><code>F</code> (D=2): FAZ=7, FEZ=9, SAZ=10, SEZ=12 → <strong>GP=3, FP=3</strong> (Typ 4)</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,

  LEARN_MODULES: [
    {
      id: "np_l1",
      title: "۱. اصلاً Netzplan چیه و چطوری باید رسمش کنیم؟ (قوانین رسمی LF02) 🔴",
      blocks: [
        {
          h: "چرا Netzplan توی پروژه‌های IT و امتحان AP1 اینقدر مهمه؟",
          de: `<ul class="clean-list ltr">
            <li>Ein <strong>Netzplan (DIN 69900)</strong> visualisiert logische Abhängigkeiten, zeitliche Abläufe und parallele Arbeitspakete in IT-Projekten (z. B. Client-Rollout bei der Stadtverwaltung Trier).</li>
            <li>Er beantwortet exakt 3 Kernfragen: 1) Wie hoch ist die <strong>Gesamtprojektdauer</strong>? 2) Welche Vorgänge liegen auf dem <strong>Kritischen Pfad</strong>? 3) Wo bestehen <strong>Pufferzeiten (GP / FP)</strong>?</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>نمودار <span class="chip">Netzplan</span> نشان می‌دهد کدام کارها باید پشت سر هم و کدام‌ها موازی انجام شوند، کل پروژه حداقل چقدر طول می‌کشد، مسیر بحرانی کجاست و کجا فضای تأخیر داریم.</li>
          </ul>`
        },
        {
          h: "۵ قانون رسمی رسم و محاسبه (Stefan Schmitz / LF02)",
          de: `<ul class="clean-list ltr">
            <li>1) <strong>DIN-A4-Blatt im Querformat</strong> (Landscape).</li>
            <li>2) Kompletter Netzplan <strong>in einer Zeile</strong> von links nach rechts.</li>
            <li>3) <strong>Parallele Arbeitspakete</strong> mit genügend vertikalem Abstand.</li>
            <li>4) Verbindungslinien <strong>nur seitlich</strong> (rechts aus dem Vorgänger → links in den Nachfolger).</li>
            <li>5) Vorwärtsrechnung: <strong>größerer FEZ (Max)</strong> | Rückwärtsrechnung: <strong>kleinerer SAZ (Min)</strong>.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>دلیل قانون «فقط از طرفین (<span class="chip">nur seitlich</span>)»: چون بیرون بالا و پایین هر جعبه اعداد FAZ/FEZ و SAZ/SEZ نوشته می‌شوند، اگر خط از بالا/پایین برود اعداد ناخوانا می‌شوند!</li>
          </ul>`
        }
      ],
      simpleAlt: "تصور کن می‌خواهی پاستا با سس درست کنی: جوشیدن پاستا ۱۰ دقیقه طول می‌کشد، پختن سس ۱۵ دقیقه. هر دو را همزمان می‌گذاری روی گاز (موازی). غذا کی آماده می‌شود؟ دقیقه ۱۵ (بزرگ‌تره!). پس سس روی <strong>مسیر بحرانی</strong> قرار دارد (اگر ۵ دقیقه دیر شود، شام ۵ دقیقه دیر می‌شود). ولی پاستا ۵ دقیقه <strong>پوفر (Puffer)</strong> دارد: حتی اگر ۵ دقیقه دیرتر بگذاری روی گاز، باز هم دقیقه ۱۵ شام حاضر است!",
      storyAlt: "در امتحان‌های مدرسه، بعضی دانش‌آموزها برای جا شدن نقاشی روی کاغذ عمودی، بعد از گره D خط می‌کشند می‌روند سطر پایین صفحه! دقیقاً به همین خاطر در جزوه LF02 تأکید شده: <strong>DIN-A4 im Querformat + kompletter Netzplan in einer Zeile + Linien nur seitlich!</strong>"
    },
    {
      id: "np_l2",
      title: "۲. رمزگشایی جعبه (Vorgangsknoten) + محاسبه رفت (Vorwärtsrechnung) 🔴",
      blocks: [
        {
          h: "رفت از چپ به راست: پیدا کردن FAZ و FEZ",
          de: `<ul class="clean-list ltr">
            <li>Der Startvorgang beginnt stets bei <strong><code>FAZ = 0</code></strong>.</li>
            <li>Für jeden Vorgang gilt: <strong><code>FEZ = FAZ + D</code></strong> (links → rechts addieren).</li>
            <li><strong>Zusammenführung (mehrere Vorgänger):</strong> Es wird stets der <strong>GRÖSSTE FEZ-Wert (Maximum)</strong> als neuer FAZ übernommen, da ein Arbeitspaket erst starten kann, wenn alle Vorgänger abgeschlossen sind.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>از چپ به راست حرکت کن: <code>FEZ = FAZ + D</code>.</li>
            <li>هرجا دو یا چند فلش به یک جعبه وارد شد (مثل <code>E</code> یا <code>G</code> در Übung 1)، همیشه <strong>بزرگ‌ترین FEZ (MAX)</strong> را بردار!</li>
          </ul>`
        }
      ],
      simpleAlt: "فرض کن برای نصب ویندوز روی سرور هم باید <strong>سخت‌افزار</strong> برسد (روز ۹) و هم <strong>لایسنس</strong> آماده شود (روز ۶). کی می‌توانی نصب را شروع کنی؟ روز ۶ که هنوز سرور نیامده! پس باید صبر کنی تا دیرتره تمام شود = <strong>روز ۹ (بزرگ‌ترین عدد / Maximum)</strong>.",
      storyAlt: "در <strong>Übung 1</strong> ببین: به گره <code>E</code> هم <code>C</code> وارد می‌شود (FEZ=9) هم <code>D</code> (FEZ=8). کدام را برمی‌داریم؟ <strong>9 (بزرگ‌تره)</strong>. بعد به <code>G</code> هم <code>F</code> وارد می‌شود (13) هم <code>E</code> (10) ➔ باز هم بزرگ‌تره یعنی <strong>13</strong>."
    },
    {
      id: "np_l3",
      title: "۳. محاسبه برگشت (Rückwärtsrechnung): پیدا کردن SEZ و SAZ 🔴",
      blocks: [
        {
          h: "برگشت از راست به چپ + تست سلامت محاسبه",
          de: `<ul class="clean-list ltr">
            <li>Am Endknoten gilt: <strong><code>SEZ = FEZ</code></strong> (Projektende = Gesamtdauer).</li>
            <li>Für jeden Vorgang gilt: <strong><code>SAZ = SEZ − D</code></strong> (rechts → links subtrahieren!).</li>
            <li><strong>Verzweigung (mehrere Nachfolger):</strong> Es wird stets der <strong>KLEINSTE SAZ-Wert (Minimum)</strong> der direkten Nachfolger als SEZ übernommen.</li>
            <li><strong>Selbstkontrolle:</strong> Am Startknoten muss zwingend <strong><code>SAZ = 0</code></strong> herauskommen!</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>در برگشت از راست به چپ، مدت <code>D</code> را <strong>کم</strong> کن (<code>SAZ = SEZ − D</code>) و هرجا چند خروجی بود <strong>کوچک‌ترین SAZ (MIN)</strong> را بردار.</li>
            <li><strong>تست سلامت قطعی سر جلسه:</strong> اگر در گره اول <code>SAZ = 0</code> نشد، حتماً وسط راه اشتباه محاسباتی داشته‌ای!</li>
          </ul>`
        }
      ],
      simpleAlt: "حفظش خیلی ساده است:<ul class='clean-list'><li><strong>رفت (از چپ به راست ➔) = بزرگ‌ترین (MAX)</strong></li><li><strong>برگشت (از راست به چپ ⬅) = کوچک‌ترین (MIN)</strong></li></ul>چرا در برگشت کوچک‌ترین؟ فرض کن کار <code>D</code> هم برای <code>F</code> لازم است (دیرترین شروعش روز ۱۰) و هم برای <code>E</code> (دیرترین شروعش روز ۱۱). پس <code>D</code> نهایتاً تا کی باید تمام شود تا هیچ‌کدام لنگ نمانند؟ تا روز ۱۰ (کوچک‌تره).",
      storyAlt: "در <strong>Übung 2</strong> این دقیقاً روی گره <code>D</code> اتفاق می‌افتد: از <code>D</code> دو خط می‌رود به <code>E</code> (SAZ=11) و <code>F</code> (SAZ=10). در برگشت، کوچک‌ترین را برمی‌داریم یعنی <strong>10</strong> ➔ پس <code>SEZ(D)=10</code> و <code>SAZ(D)=10−2=8</code>."
    },
    {
      id: "np_l4",
      title: "۴. فرق حیاتی Gesamtpuffer (GP) و Freier Puffer (FP) + مسیر بحرانی 🔴",
      blocks: [
        {
          h: "تله محبوب IHK: تفاوت GP و FP چیست؟",
          de: `<ul class="clean-list ltr">
            <li><strong>Gesamtpuffer (GP):</strong> <code>GP = SAZ − FAZ</code> (oder <code>SEZ − FEZ</code>) — maximale Verzögerung ohne Gefährdung des Projektendes.</li>
            <li><strong>Freier Puffer (FP):</strong> <code>FP = min(FAZ Nachfolger) − FEZ</code> — maximale Verzögerung ohne Verschiebung des frühesten Beginns (FAZ) eines Nachfolgers.</li>
            <li><strong>Immer gültig:</strong> <code>0 ≤ FP ≤ GP</code>.</li>
            <li><strong>Kritischer Pfad:</strong> Durchgehende Kette aller Vorgänge mit <strong><code>GP = 0</code></strong> (und <code>FP = 0</code>).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li><strong>GP</strong> یعنی چقدر جا داری بدون اینکه <u>کل پروژه</u> دیر شود؛ <strong>FP</strong> یعنی چقدر جا داری بدون اینکه حتی <u>کار بعدی</u> از وقت زودش عقب بیفتد!</li>
            <li>قانون همیشه درست: <code>0 ≤ FP ≤ GP</code> — پوفر آزاد هیچ‌وقت از پوفر کل بزرگ‌تر نمی‌شود.</li>
          </ul>`
        }
      ],
      simpleAlt: "تفاوت <strong>GP</strong> و <strong>FP</strong> را با <strong>Übung 2 گره D</strong> برای همیشه بفهم! در Übung 2، برای گره <code>D</code> می‌شود <code>GP = 5</code> ولی <code>FP = 0</code>! چرا؟ چون کار <code>F</code> دقیقاً به محض تمام شدن <code>D</code> (روز ۵) می‌خواهد شروع شود. اگر <code>D</code> حتی ۱ روز دیر شود، کار <code>F</code> مجبور است به جای روز ۵، روز ۶ شروع شود (پس <strong>FP = 0</strong>). اما کل پروژه دیر نمی‌شود چون <code>F</code> خودش ۵ روز فضا دارد (پس <strong>GP = 5</strong>)!",
      storyAlt: "قانون طلایی سوال‌های «تأخیر (Verzögerung)» در امتحان:<ul class='clean-list'><li>اگر کار روی <strong>مسیر بحرانی (GP=0)</strong> به اندازه X روز دیر شود ➔ پایان کل پروژه دقیقاً <strong>X روز</strong> دیر می‌شود.</li><li>اگر کار <strong>غیربحرانی (دارای GP)</strong> به اندازه X روز دیر شود و <code>X ≤ GP</code> باشد ➔ کل پروژه <strong>هیچ تأخیری</strong> ندارد.</li><li>اگر <code>X > GP</code> باشد ➔ کل پروژه دقیقاً <strong><code>X − GP</code> روز</strong> دیر می‌شود!</li></ul>"
    }
  ],

  MC_QUESTIONS: [
    { id:"np1", tier:1, topic:"Grundlagen & Zeichenregeln",
      deQ:"Welche formalen Vorgaben zur Erstellung eines Netzplans gelten laut Unterrichtsmitschrieb (LF02)?",
      faQ:"طبق صفحه ۱ جزوه دست‌نویست، کدام قوانین رسمی برای رسم Netzplan باید رعایت بشه؟",
      options:[
        {de:"DIN-A4-Blatt im Querformat, kompletter Netzplan in einer Zeile, parallele Arbeitspakete mit genügend Abstand und Verbindungslinien ausschließlich seitlich.", fa:"کاغذ A4 افقی، کل Netzplan در یک ردیف پیوسته، فاصله کافی برای کارهای موازی و خطوط اتصال فقط از طرفین."},
        {de:"DIN-A4-Blatt im Querformat, Darstellung in einer Zeile mit Abstand für parallele Vorgänge, jedoch mit vertikalen Verbindungslinien an Ober- und Unterkante.", fa:"کاغذ A4 افقی در یک ردیف با فاصله کارهای موازی، اما با خطوط اتصال عمودی از لبه بالا و پایین جعبه‌ها."},
        {de:"DIN-A4-Blatt im Hochformat, strukturierter Zeilenumbruch nach jeder Verzweigung und Verbindungslinien seitlich von links nach rechts.", fa:"کاغذ A4 عمودی با شکستن منظم سطر پس از هر انشعاب و خطوط اتصال جانبی از چپ به راست."},
        {de:"DIN-A4-Blatt im Querformat, getrennte Darstellung kritischer und nicht-kritischer Vorgänge in zwei Zeilenblöcken mit Verbindungslinien an allen vier Knotenseiten.", fa:"کاغذ A4 افقی با تفکیک کارهای بحرانی و غیربحرانی در دو بلوک سطری و خطوط اتصال از هر چهار ضلع جعبه."}
      ], ans:0,
      deExp:"Vorgaben aus LF02: DIN-A4 Querformat, kompletter Netzplan in einer Zeile, parallele Arbeitspakete mit genügend Abstand, Verbindungslinien nur seitlich!",
      faExp:"دقیقاً ۴ خط اول صفحه ۱ دفتر خودت! دلیلش اینه که بیرون بالا و پایین هر جعبه عددهای FAZ/FEZ/SAZ/SEZ نوشته میشن، پس خط اتصال فقط باید از طرفین وصل بشه تا شلوغ نشه.",
      trapNote:"حواست باشه هم جهت کاغذ (Querformat) و هم جهت اتصال خط (nur seitlich) هر دو جزو قوانین اصلی معلمتن!",
      hook:"Querformat + 1 Zeile + فاصله موازی‌ها + Linien nur seitlich!" },

    { id:"np2", tier:1, topic:"Grundlagen & Zeichenregeln",
      deQ:"Wofür stehen die sechs Zeit- und Puffer-Abkürzungen FAZ, FEZ, SAZ, SEZ, GP und FP im Netzplan exakt?",
      faQ:"شش مخفف FAZ، FEZ، SAZ، SEZ، GP و FP در Netzplan دقیقاً مخفف چی هستن؟",
      options:[
        {de:"FAZ = Frühester Anfangszeitpunkt, FEZ = Frühester Endzeitpunkt, SAZ = Spätester Anfangszeitpunkt, SEZ = Spätester Endzeitpunkt, GP = Gesamtpuffer, FP = Freier Puffer.", fa:"FAZ = زودترین شروع، FEZ = زودترین پایان، SAZ = دیرترین شروع، SEZ = دیرترین پایان، GP = پوفر کل (Gesamtpuffer)، FP = پوفر آزاد (Freier Puffer)."},
        {de:"FAZ = Frühester Arbeitszeitpunkt, FEZ = Frühester Endzeitraum, SAZ = Spätester Arbeitsbeginn, SEZ = Spätester Endzeitraum, GP = Gesamtpunkte, FP = Folgepuffer.", fa:"FAZ = زودترین زمان کار، FEZ = زودترین بازه پایان، SAZ = دیرترین شروع کار، SEZ = دیرترین بازه پایان، GP = مجموع امتیازات (Gesamtpunkte)، FP = پوفر بعدی."},
        {de:"FAZ = Freier Anfangszeitpunkt, FEZ = Freier Endzeitpunkt, SAZ = Standard-Anfangszeitpunkt, SEZ = Standard-Endzeitpunkt, GP = Grundpuffer, FP = Finaler Puffer.", fa:"FAZ = زمان شروع آزاد، FEZ = زمان پایان آزاد، SAZ = زمان شروع استاندارد، SEZ = زمان پایان استاندارد، GP = پوفر پایه، FP = پوفر نهایی."},
        {de:"FAZ = Fixer Anfangszeitpunkt, FEZ = Fixer Endzeitpunkt, SAZ = Sicherheitsanfangszeit, SEZ = Sicherheitsendzeit, GP = Gesamtprojektdauer, FP = Freie Projektdauer.", fa:"FAZ = شروع ثابت، FEZ = پایان ثابت، SAZ = زمان شروع ایمنی، SEZ = زمان پایان ایمنی، GP = کل مدت پروژه، FP = مدت آزاد پروژه."}
      ], ans:0,
      deExp:"Standard-Legende (DIN 69900 / IHK AP1): FAZ, FEZ, SAZ, SEZ, GP (Gesamtpuffer – NICHT Gesamtpunkte!), FP (Freier Puffer).",
      faExp:"یادت باشه تو صفحه ۲ دفترت هم خودت اول اشتباهی نوشته بودی Gesamtpunkte و بعد درستش کردی به <strong>Gesamtpuffer</strong>! تو امتحان حتماً حواست به این کلمه باشه.",
      trapNote:"حرف F در FAZ/FEZ یعنی Frühester (زودترین) نه Freier یا Fixer؛ و GP یعنی Gesamtpuffer نه Gesamtpunkte!",
      hook:"F=Frühester | S=Spätester | A=Anfang | E=Ende | GP=Gesamtpuffer | FP=Freier Puffer!" },

    { id:"np3", tier:1, topic:"Grundlagen & Zeichenregeln",
      deQ:"An welcher Position des Vorgangsknotens (wie im LF02-Unterricht gezeichnet) stehen FAZ, FEZ, SAZ, SEZ sowie D, GP und FP?",
      faQ:"طبق شکل جعبه‌های جزوه LF02، جای دقیق FAZ، FEZ، SAZ، SEZ و سه خانه پایین (D، GP، FP) کجاست؟",
      options:[
        {de:"Außen oben: links FAZ, rechts FEZ | Außen unten: links SAZ, rechts SEZ | Innen untere Zeile von links nach rechts: D, GP, FP.", fa:"بیرون بالا: چپ FAZ، راست FEZ | بیرون پایین: چپ SAZ، راست SEZ | داخل ردیف پایین از چپ به راست: D، GP، FP."},
        {de:"Außen oben: links SAZ, rechts SEZ | Außen unten: links FAZ, rechts FEZ | Innen untere Zeile von links nach rechts: FP, GP, D.", fa:"بیرون بالا SAZ/SEZ و بیرون پایین FAZ/FEZ و داخل پایین برعکس (FP، GP، D)."},
        {de:"Außen links: oben FAZ, unten FEZ | Außen rechts: oben SAZ, unten SEZ | Innen untere Zeile von links nach rechts: GP, D, FP.", fa:"سمت چپ FAZ/FEZ و سمت راست SAZ/SEZ."},
        {de:"Außen oben: links FEZ, rechts FAZ | Außen unten: links SEZ, rechts SAZ | Innen untere Zeile von links nach rechts: D, FP, GP.", fa:"شروع‌ها سمت راست و پایان‌ها سمت چپ و جای GP و FP برعکس."}
      ], ans:0,
      deExp:"Merkhilfe Knoten: Oben = Frühest (FAZ links, FEZ rechts), Unten = Spätest (SAZ links, SEZ rechts), Links = Anfang, Rechts = Ende; unten innen = D | GP | FP.",
      faExp:"خیلی منظم و منطقیه: <strong>چپ = شروع (A)</strong>، <strong>راست = پایان (E)</strong>، <strong>بالا = زودترین (F)</strong>، <strong>پایین = دیرترین (S)</strong>، و داخل جعبه پایین از چپ به راست: <code>D | GP | FP</code>!",
      trapNote:"اگه جای بالا و پایین یا GP و FP رو برعکس بنویسی، هم محاسباتت قاطی میشه هم مصحح نمره کم می‌کنه!",
      hook:"بالا=F (زود) | پایین=S (دیر) | چپ=A (شروع) | راست=E (پایان) | داخل = D | GP | FP!" },

    { id:"np4", tier:1, topic:"Vorwärts- & Rückwärtsrechnung",
      deQ:"Welche Regel gilt bei der Vorwärtsrechnung (von links nach rechts), wenn mehrere Vorgänger in einem Arbeitspaket zusammengeführt werden?",
      faQ:"در محاسبه رفت (از چپ به راست)، وقتی دو یا چند کار قبلی به یک کار وارد میشن (Zusammenführung)، کدام عدد به عنوان FAZ جدید انتخاب میشه؟",
      options:[
        {de:"Es wird stets der GRÖSSTE FEZ-Wert (Maximum) aller direkten Vorgänger als neuer FAZ übernommen.", fa:"همیشه بزرگ‌ترین مقدار FEZ (ماکزیمم) بین همه پیش‌نیازهای مستقیم به عنوان FAZ جدید برداشته می‌شود."},
        {de:"Es wird stets der KLEINSTE FEZ-Wert (Minimum) aller direkten Vorgänger als neuer FAZ übernommen.", fa:"همیشه کوچک‌ترین مقدار FEZ (مینیمم) بین پیش‌نیازها به عنوان FAZ جدید برداشته می‌شود."},
        {de:"Die FEZ-Werte aller direkten Vorgänger werden zusammenaddiert und ergeben gemeinsam den neuen FAZ.", fa:"مقادیر FEZ همه پیش‌نیازهای مستقیم با هم جمع می‌شوند تا FAZ جدید به دست بیاید."},
        {de:"Es wird der arithmetische Mittelwert aller Vorgänger-FEZ berechnet und kaufmännisch gerundet.", fa:"میانگین حسابی همه FEZهای پیش‌نیازها حساب و گرد می‌شود."}
      ], ans:0,
      deExp:"Vorwärtsrechnung: Bei Zusammenführung gilt das MAXIMUM (größter FEZ), weil der Nachfolger erst starten kann, wenn ALLE Vorgänger fertig sind!",
      faExp:"تو دفترت هم دقیق زیرش خط کشیدی: <strong>größerer FEZ-Wert übernommen</strong>! چون کار بعدی نمی‌تونه شروع بشه تا دیرترین پیش‌نیازش هم کامل تموم شده باشه.",
      trapNote:"جمع زدن FEZها (گزینه ۳) و انتخاب مینیمم (گزینه ۲) دو تا از رایج‌ترین اشتباهات سر جلسه هستن!",
      hook:"رفت (چپ ➔ راست) = MAX (بزرگ‌ترین FEZ)!" },

    { id:"np5", tier:1, topic:"Vorwärts- & Rückwärtsrechnung",
      deQ:"Welche Regel gilt bei der Rückwärtsrechnung (von rechts nach links), wenn ein Arbeitspaket mehrere Nachfolger besitzt?",
      faQ:"در محاسبه برگشت (از راست به چپ)، وقتی یک کار به چند کار بعدی وصل میشه، کدام عدد به عنوان SEZ آن انتخاب میشه؟",
      options:[
        {de:"Es wird stets der KLEINSTE SAZ-Wert (Minimum) aller direkten Nachfolger als SEZ übernommen.", fa:"همیشه کوچک‌ترین مقدار SAZ (مینیمم) بین همه کارهای بعدی به عنوان SEZ برداشته می‌شود."},
        {de:"Es wird stets der GRÖSSTE SAZ-Wert (Maximum) aller direkten Nachfolger als SEZ übernommen.", fa:"همیشه بزرگ‌ترین مقدار SAZ (ماکزیمم) بین کارهای بعدی به عنوان SEZ برداشته می‌شود."},
        {de:"Es wird stets der kleinste FEZ-Wert der direkten Nachfolger als SEZ übernommen.", fa:"همیشه کوچک‌ترین مقدار FEZ کارهای بعدی به عنوان SEZ برداشته می‌شود."},
        {de:"Die SAZ-Werte aller direkten Nachfolger werden addiert und durch die Dauer D geteilt.", fa:"مقادیر SAZ کارهای بعدی با هم جمع و بر مدت D تقسیم می‌شوند."}
      ], ans:0,
      deExp:"Rückwärtsrechnung: Bei mehreren Nachfolgern gilt das MINIMUM (kleinster SAZ), damit kein Nachfolger seinen spätesten Start verpasst!",
      faExp:"دقیقاً خط آخر صفحه ۱ دفترت: <strong>der kleinere SAZ-Wert übernommen</strong>! چون کار فعلی باید طوری تموم بشه که حتی زودترین ددلاینِ (کوچک‌ترین SAZ) کارهای بعدی هم جا نمونه.",
      trapNote:"حواست باشه هم «کوچک‌ترین (Min)» باشه هم از روی «SAZ» کارهای بعدی (نه FEZ در گزینه ۳)!",
      hook:"برگشت (چپ ⬅ راست) = MIN (کوچک‌ترین SAZ)!" },

    { id:"np6", tier:1, topic:"Vorwärts- & Rückwärtsrechnung",
      deQ:"Woran erkennst du sofort bei einer schnellen Selbstkontrolle nach der Rückwärtsrechnung, dass ein Rechenfehler vorliegt?",
      faQ:"بعد از تموم کردن محاسبه برگشت (Rückwärtsrechnung)، با چه تست سریع و قطعی می‌فهمی یه جای کار اشتباه حساب کردی؟",
      options:[
        {de:"Beim ersten Startvorgang (FAZ = 0) kommt am Ende NICHT SAZ = 0 heraus, oder bei einem Knoten entsteht ein negativer Puffer.", fa:"در اولین کار پروژه (FAZ=0) در نهایت SAZ برابر ۰ درنمی‌آید، یا در یک گره پوفر منفی به دست می‌آید."},
        {de:"Beim letzten Endvorgang stimmen die beiden Werte FEZ und SEZ am Projektende exakt überein.", fa:"در آخرین کار پروژه دو عدد FEZ و SEZ دقیقاً با هم برابر شده‌اند."},
        {de:"Auf mindestens einem durchgehenden Weg von Start bis Ende besitzen alle Vorgänge den Wert GP = 0.", fa:"روی حداقل یک مسیر پیوسته از شروع تا پایان همه کارها دارای GP=0 هستند."},
        {de:"Bei einem nicht-kritischen Vorgang ist der Gesamtpuffer (GP) größer als der Freie Puffer (FP).", fa:"در یک کار غیربحرانی، پوفر کل (GP) از پوفر آزاد (FP) بزرگ‌تر شده است."}
      ], ans:0,
      deExp:"Kontrollprobe: Beim Startknoten muss SAZ = 0 gelten (und 0 ≤ FP ≤ GP überall). Ist SAZ ≠ 0, steckt garantiert ein Rechen- oder Min/Max-Fehler im Netzplan!",
      faExp:"این بهترین تست ضدخطا سر جلسه امتحانه! به محض اینکه رسیدی به گره A و دیدی <code>SAZ = 0</code> نشده، ۱۰۰٪ بدون یه جا وسط راه جمع/تفریق یا Min رو اشتباه کردی!",
      trapNote:"گزینه‌های ۲، ۳ و ۴ هر سه ویژگی‌های کاملاً طبیعی و درست یک Netzplan سالم هستن نه نشانه خطا!",
      hook:"تست سلامت Netzplan: در گره اول همیشه SAZ = 0 و همه‌جا 0 ≤ FP ≤ GP!" },

    { id:"np7", tier:1, topic:"Vorwärts- & Rückwärtsrechnung",
      deQ:"Wie werden FEZ (in der Vorwärtsrechnung) und SAZ (in der Rückwärtsrechnung) für einen Vorgang mit Dauer D berechnet?",
      faQ:"فرمول دقیق محاسبه FEZ (در رفت) و SAZ (در برگشت) برای هر کار با مدت D چیه؟",
      options:[
        {de:"In der Vorwärtsrechnung gilt FEZ = FAZ + D; in der Rückwärtsrechnung gilt SAZ = SEZ − D.", fa:"در رفت FEZ = FAZ + D و در برگشت SAZ = SEZ − D."},
        {de:"In der Vorwärtsrechnung gilt FEZ = FAZ − D; in der Rückwärtsrechnung gilt SAZ = SEZ + D.", fa:"در رفت FEZ = FAZ − D و در برگشت SAZ = SEZ + D."},
        {de:"In der Vorwärtsrechnung gilt FEZ = SAZ + D; in der Rückwärtsrechnung gilt SAZ = FAZ − D.", fa:"در رفت FEZ = SAZ + D و در برگشت SAZ = FAZ − D."},
        {de:"In der Vorwärtsrechnung gilt FEZ = FAZ + D + GP; in der Rückwärtsrechnung gilt SAZ = SEZ − D − FP.", fa:"اضافه و کم کردن پوفرها داخل فرمول FEZ و SAZ."}
      ], ans:0,
      deExp:"Vorwärts addieren: FEZ = FAZ + D. Rückwärts subtrahieren: SAZ = SEZ − D (ohne Puffer einzurechnen!).",
      faExp:"خیلی شفاف: تو رفت <strong>جمع (+ D)</strong> می‌زنیم تا پایان کار دربیاد؛ تو برگشت <strong>منها (− D)</strong> می‌کنیم تا شروع کار دربیاد!",
      trapNote:"تحت استرس امتحان گاهی اوقات دانش‌آموز تو برگشت هم به اشتباه جمع می‌زنه — حتماً حواست باشه برگشت همیشه منهاست!",
      hook:"رفت (+ D) | برگشت (− D)!" },

    { id:"np8", tier:1, topic:"Puffer & Kritischer Pfad",
      deQ:"Welche Formeln zur Berechnung von Gesamtpuffer (GP) und Freiem Puffer (FP) sind im Netzplan korrekt?",
      faQ:"کدام فرمول‌ها برای محاسبه پوفر کل (GP) و پوفر آزاد (FP) کاملاً درسته؟",
      options:[
        {de:"GP = SAZ − FAZ (oder SEZ − FEZ)  |  FP = kleinster FAZ der direkten Nachfolger − FEZ des aktuellen Vorgangs.", fa:"GP = SAZ − FAZ (یا SEZ − FEZ) | FP = کوچک‌ترین FAZ کارهای بعدی منهای FEZ کار فعلی."},
        {de:"GP = SEZ − FAZ (einschließlich Dauer D)  |  FP = größter SAZ der direkten Nachfolger − FAZ des aktuellen Vorgangs.", fa:"GP = SEZ − FAZ و FP با بزرگ‌ترین SAZ بعدی منهای FAZ."},
        {de:"GP = kleinster FAZ der direkten Nachfolger − FEZ  |  FP = SAZ − FAZ (oder SEZ − FEZ).", fa:"جابه‌جا کردن فرمول GP و FP با یکدیگر."},
        {de:"GP = FAZ − SAZ (oder FEZ − SEZ)  |  FP = kleinster SEZ der direkten Nachfolger − FEZ des aktuellen Vorgangs.", fa:"کم کردن پایین از بالا (منفی!) و استفاده از SEZ برای FP."}
      ], ans:0,
      deExp:"GP = SAZ − FAZ = SEZ − FEZ. FP = min(FAZ_Nachfolger) − FEZ_aktuell (beim Endvorgang ist FP = 0).",
      faExp:"برای <strong>GP</strong> همیشه <strong>پایین منهای بالا</strong> (<code>SAZ − FAZ</code> یا <code>SEZ − FEZ</code> — هر دو باید یک عدد بدن!). برای <strong>FP</strong> هم همیشه <strong>کوچک‌ترین FAZ کارهای بعدی منهای FEZ همین کار</strong>!",
      trapNote:"تله گزینه ۲: هیچ‌وقت <code>SEZ − FAZ</code> نگیر چون مدت D رو کم نکردی! تله گزینه ۳: جای GP و FP رو برعکس کرده!",
      hook:"GP = پایین منهای بالا (SAZ−FAZ) | FP = min(FAZ بعدی) − FEZ!" },

    { id:"np9", tier:1, topic:"Puffer & Kritischer Pfad",
      deQ:"Wie ist der „Kritische Pfad“ im Netzplan definiert, und welche praktische Konsequenz hat er für das Projekt?",
      faQ:"«مسیر بحرانی» (Kritischer Pfad) در Netzplan چطور تعریف میشه و چه اثر عملی‌ای روی پروژه داره؟",
      options:[
        {de:"Durchgehender Weg von Start bis Ende, auf dem alle Vorgänge GP = 0 haben; jede Verzögerung hier verschiebt das Projektende direkt.", fa:"مسیر پیوسته از شروع تا پایان که تمام کارهایش GP=0 دارند؛ هر تأخیری روی آن مستقیماً پایان پروژه را عقب می‌اندازد."},
        {de:"Kürzester zeitlicher Weg durch den Netzplan, auf dem die Vorgänge den größten Gesamtpuffer für unvorhergesehene Probleme besitzen.", fa:"کوتاه‌ترین مسیر زمانی در Netzplan که کارهایش بیشترین پوفر کل را برای حوادث غیرمنتظره دارند."},
        {de:"Weg mit den meisten einzelnen Arbeitspaketen, unabhängig davon, wie lang deren jeweilige Zeitdauer oder Pufferzeit ausfällt.", fa:"مسیری که بیشترین تعداد جعبه و کار را دارد، بدون توجه به مدت زمان یا پوفرها."},
        {de:"Durchgehender Weg aller Vorgänge mit FP = 0, unabhängig davon, ob bei einzelnen Knoten noch ein positiver Gesamtpuffer (GP > 0) besteht.", fa:"مسیر پیوسته تمام کارهایی که FP=0 دارند، بدون توجه به اینکه در برخی گره‌ها هنوز پوفر کل مثبت (GP > 0) وجود دارد یا نه."}
      ], ans:0,
      deExp:"Kritischer Pfad: alle Vorgänge mit GP = 0; er ist zeitlich der LÄNGSTE Pfad und bestimmt die Gesamtprojektdauer!",
      faExp:"تله خیلی معروف گزینه ۳: ممکنه یه مسیر فقط ۳ تا کار ۱۰ روزه داشته باشه (جمعاً ۳۰ روز) و مسیر موازیش ۵ تا کار ۲ روزه (جمعاً ۱۰ روز) ➔ مسیر بحرانی <strong>طولانی‌ترین مسیر از نظر زمانه</strong>، نه تعداد جعبه‌ها!",
      trapNote:"مسیر بحرانی کوتاه‌ترین مسیر نیست (گزینه ۲ غلطه) و الزاماً پرجعبه‌ترین مسیر هم نیست (گزینه ۳ غلطه)!",
      hook:"Kritischer Pfad = همه GP=0 = زمان‌برترین مسیر = صفر تحمل تأخیر!" },

    { id:"np10", tier:1, topic:"Puffer & Kritischer Pfad",
      deQ:"Worin liegt der inhaltliche Unterschied zwischen Gesamtpuffer (GP) und Freiem Puffer (FP)?",
      faQ:"تفاوت مفهومی بین Gesamtpuffer (GP) و Freier Puffer (FP) دقیقاً چیه؟",
      options:[
        {de:"GP zeigt die maximale Verschiebung ohne Gefährdung des Projektendes; FP zeigt die maximale Verschiebung ohne den FAZ direkter Nachfolger zu verschieben.", fa:"GP حداکثر تأخیر بدون عقب انداختن پایان کل پروژه است؛ FP حداکثر تأخیر بدون جابه‌جایی FAZ کارهای بعدی است."},
        {de:"FP zeigt die maximale Verschiebung ohne Gefährdung des Projektendes; GP zeigt die maximale Verschiebung ohne den FAZ direkter Nachfolger zu verschieben.", fa:"جابه‌جا کردن تعریف GP و FP با هم."},
        {de:"GP wird ausschließlich für Vorgänge auf dem kritischen Pfad berechnet; FP wird ausschließlich für parallele Vorgänge ohne Nachfolger ermittelt.", fa:"GP فقط برای کارهای بحرانی و FP فقط برای کارهای بدون بعدی حساب می‌شود."},
        {de:"FP ist mathematisch immer mindestens so groß wie GP, weil der freie Puffer den Puffer aller folgenden Vorgänge mit einschließt.", fa:"FP همیشه بزرگ‌تر یا مساوی GP است چون پوفر بعدی‌ها را هم شامل می‌شود."}
      ], ans:0,
      deExp:"GP schützt das Projektende; FP schützt zusätzlich den frühesten Start (FAZ) des direkten Nachfolgers. Es gilt stets: 0 ≤ FP ≤ GP!",
      faExp:"مثلاً تو <strong>Übung 2 گره D</strong> دیدی که <code>GP = 5</code> ولی <code>FP = 0</code> شد! یعنی کار <code>D</code> می‌تونه ۵ روز دیر بشه بدون اینکه کل پروژه دیر بشه (GP=5)، ولی حتی ۱ روز دیر بشه کار بعدی <code>F</code> رو هل میده عقب (FP=0)!",
      trapNote:"گزینه ۲ تعریف‌ها رو برعکس کرده و گزینه ۴ رابطه <code>FP ≤ GP</code> رو نقض کرده!",
      hook:"GP حافظ پایان پروژه‌ست | FP حافظ FAZ کار بعدی‌ست | همیشه FP ≤ GP!" },

    { id:"np11", tier:1, topic:"Puffer & Kritischer Pfad",
      deQ:"Kann ein Netzplan auch MEHRERE kritische Pfade gleichzeitig besitzen?",
      faQ:"آیا یک Netzplan ممکنه همزمان چند مسیر بحرانی (mehrere kritische Pfade) داشته باشه؟",
      options:[
        {de:"Ja – wenn zwei oder mehr parallele Zweige exakt dieselbe maximale Zeitdauer benötigen, besitzen alle Vorgänge beider Zweige GP = 0.", fa:"بله — اگر دو یا چند شاخه موازی دقیقاً هم‌زمان و برابر حداکثر مدت زمان باشند، تمام کارهای هر دو شاخه GP=0 می‌گیرند."},
        {de:"Nein – mathematisch darf in jedem korrekt berechneten Netzplan grundsätzlich immer nur genau ein einziger kritischer Pfad existieren.", fa:"خیر — از نظر ریاضی در هر Netzplan سالم همیشه فقط دقیقاً یک مسیر بحرانی وجود دارد."},
        {de:"Ja – jedoch ausschließlich dann, wenn der Netzplan mehrere getrennte Start- und Endknoten ohne gemeinsame Zusammenführung enthält.", fa:"بله — اما فقط وقتی نمودار چند گره شروع و پایان کاملاً جداگانه بدون تلاقی مشترک داشته باشد."},
        {de:"Nein – bei zwei gleich langen parallelen Zweigen erhält der später beginnende Zweig automatisch einen Gesamtpuffer von einem Tag.", fa:"خیر — در دو شاخه موازی هم‌طول، شاخه‌ای که دیرتر شروع می‌شود خودکار یک روز پوفر کل می‌گیرد."}
      ], ans:0,
      deExp:"Wenn zwei parallele Teilpfade exakt gleich lang sind (und den längsten Weg bilden), sind beide Zweige kritisch (alle GP = 0)!",
      faExp:"بله کاملاً ممکنه! دقیقاً تو آزمایشگاه Netzplan پروژه <strong>WLAN-Ausbau BBS</strong> رو برات طوری طراحی کردم که دو مسیر بحرانی همزمان داشته باشه تا به چشم خودت ببینی!",
      trapNote:"اگه سر جلسه دیدی دو شاخه موازی هر دو GP=0 شدن، نترس — درست حساب کردی و هر دو شاخه مسیر بحرانی‌اند!",
      hook:"دو شاخه هم‌طولِ ماکزیمم = دو مسیر بحرانی همزمان ✅!" },

    { id:"np12", tier:1, topic:"Puffer & Kritischer Pfad",
      deQ:"Welche mathematische Beziehung zwischen Gesamtpuffer (GP) und Freiem Puffer (FP) ist in einem korrekt berechneten Netzplan IMMER wahr?",
      faQ:"کدام رابطه ریاضی بین GP و FP در هر Netzplan درست‌محاسبه‌شده‌ای «همیشه» برقراره؟",
      options:[
        {de:"0 ≤ FP ≤ GP – der Freie Puffer kann niemals negativ sein und niemals größer als der Gesamtpuffer ausfallen.", fa:"0 ≤ FP ≤ GP — پوفر آزاد هرگز منفی نمی‌شود و هرگز از پوفر کل بزرگ‌تر نمی‌شود."},
        {de:"0 ≤ GP ≤ FP – der Gesamtpuffer ist bei nicht-kritischen Vorgängen stets kleiner oder gleich dem Freien Puffer.", fa:"0 ≤ GP ≤ FP — پوفر کل همیشه کوچک‌تر یا مساوی پوفر آزاد است."},
        {de:"GP + FP = D – die Summe aus Gesamtpuffer und Freiem Puffer entspricht bei jedem Vorgang genau seiner Dauer D.", fa:"مجموع GP و FP همیشه برابر مدت زمان D کار است."},
        {de:"FP = GP ÷ 2 – bei jedem nicht-kritischen Vorgang beträgt der Freie Puffer stets exakt die Hälfte des Gesamtpuffers.", fa:"در هر کار غیربحرانی، پوفر آزاد همیشه دقیقاً نصف پوفر کل است."}
      ], ans:0,
      deExp:"Wichtige Plausibilitätsprüfung in der Klausur: 0 ≤ FP ≤ GP! Ist irgendwo FP > GP, liegt garantiert ein Rechenfehler vor.",
      faExp:"این یکی از بهترین تست‌های ضدخطا سر جلسه امتحانه! اگه جایی بهت دراومد <code>GP = 2</code> ولی <code>FP = 4</code>، همون لحظه می‌فهمی یه اشتباه محاسباتی داری.",
      trapNote:"گزینه ۲ دقیقاً علامت نامساوی رو برعکس کرده تا گولت بزنه!",
      hook:"قانون ضدخطا: 0 ≤ FP ≤ GP!" },

    { id:"np13", tier:1, topic:"Übung 1 (Heft)",
      deQ:"[Übung 1 aus deinem Heft] Berechne anhand der Vorgangsliste die minimale Gesamtprojektdauer und bestimme den kritischen Pfad!",
      deTable:{ headers:["Vorgang","Dauer","Vorgänger"], rows:[["A","2","—"],["B","4","A"],["C","3","B"],["D","2","B"],["E","1","C, D"],["F","4","C"],["G","5","F, E"]] },
      faQ:"[تمرین ۱ دفترت] از روی جدول بالا، کمترین مدت کل پروژه و مسیر بحرانی در Übung 1 چیه؟",
      options:[
        {de:"Gesamtdauer = 18 | Kritischer Pfad: A − B − C − F − G.", fa:"مدت کل = ۱۸ | مسیر بحرانی: A − B − C − F − G."},
        {de:"Gesamtdauer = 15 | Kritischer Pfad: A − B − D − E − G.", fa:"مدت کل = ۱۵ | مسیر بحرانی: A − B − D − E − G."},
        {de:"Gesamtdauer = 18 | Kritischer Pfad: A − B − C − E − G.", fa:"مدت کل = ۱۸ | مسیر بحرانی: A − B − C − E − G."},
        {de:"Gesamtdauer = 21 | Kritischer Pfad: alle Vorgänge A bis G.", fa:"مدت کل = ۲۱ | همه کارهای A تا G بحرانی‌اند."}
      ], ans:0,
      deExp:"Übung 1: A(0–2) → B(2–6) → C(6–9) → F(9–13) → G(13–18). Summe = 2+4+3+4+5 = 18, überall GP = 0!",
      faExp:"دقیقاً مطابق حل خودت تو عکس ۳: شاخه <code>A(2)+B(4)+C(3)+F(4)+G(5) = <strong>18</strong></code> طولانی‌ترین مسیره و روی همه‌شون GP=0 هست!",
      trapNote:"جمع کل همه عددها (۲۱ در گزینه ۴) اشتباهه چون D و E به صورت موازی اجرا میشن!",
      hook:"Übung 1 = A-B-C-F-G (مدت ۱۸)!" },

    { id:"np14", tier:1, topic:"Übung 1 (Heft)",
      deQ:"[Übung 1] In Vorgang E (D = 1) werden C (FEZ = 9) und D (FEZ = 8) zusammengeführt; einziger Nachfolger von E ist G (FAZ = 13, SAZ = 13). Wie lauten alle Werte für E?",
      faQ:"[تمرین ۱] برای گره E (مدت ۱) که پیش‌نیازهاش C (FEZ=9) و D (FEZ=8) و بعدیش G (FAZ/SAZ=13) هست، کل اعداد E چنده؟",
      options:[
        {de:"FAZ = 9, FEZ = 10 | SAZ = 12, SEZ = 13 | GP = 3, FP = 3.", fa:"FAZ=9, FEZ=10 | SAZ=12, SEZ=13 | GP=3, FP=3."},
        {de:"FAZ = 8, FEZ = 9 | SAZ = 12, SEZ = 13 | GP = 4, FP = 4.", fa:"FAZ=8, FEZ=9 | SAZ=12, SEZ=13 | GP=4, FP=4."},
        {de:"FAZ = 9, FEZ = 10 | SAZ = 9, SEZ = 10 | GP = 0, FP = 0.", fa:"FAZ=9, FEZ=10 | SAZ=9, SEZ=10 | GP=0, FP=0."},
        {de:"FAZ = 9, FEZ = 10 | SAZ = 12, SEZ = 13 | GP = 3, FP = 0.", fa:"FAZ=9, FEZ=10 | SAZ=12, SEZ=13 | GP=3, FP=0."}
      ], ans:0,
      deExp:"FAZ(E) = max(9, 8) = 9; FEZ(E) = 9+1 = 10; SEZ(E) = SAZ(G) = 13; SAZ(E) = 13−1 = 12; GP = 12−9 = 3; FP = 13−10 = 3.",
      faExp:"از 9 و 8 بزرگ‌تره (9) رو برمی‌داریم ➔ FEZ=10. تو برگشت از G میاد 13 ➔ SAZ=12. پس <code>GP = 12−9 = 3</code> و <code>FP = 13−10 = 3</code>!",
      trapNote:"گزینه ۲ اشتباهی تو رفت Min (عدد ۸) برداشته بود و گزینه ۴ فرمول FP رو اشتباهی ۰ گرفته بود!",
      hook:"E در تمرین ۱: FAZ=max(9,8)=9 ➔ [9,10 | 12,13 | GP=3, FP=3]!" },

    { id:"np15", tier:1, topic:"Übung 1 (Heft)",
      deQ:"[Übung 1] Für Vorgang D (D = 2, Vorgänger B mit FEZ = 6, einziger Nachfolger E mit FAZ = 9 und SAZ = 12): Welche Werte ergeben sich für GP und FP von D?",
      faQ:"[تمرین ۱] برای گره D (مدت ۲، FAZ=6، FEZ=8، تنها بعدیش E با FAZ=9 و SAZ=12)، مقادیر GP و FP چنده؟",
      options:[
        {de:"GP = 4 (SAZ 10 − FAZ 6) und FP = 1 (FAZ von E 9 − FEZ von D 8).", fa:"GP = 4 (یعنی 10−6) و FP = 1 (یعنی 9−8)."},
        {de:"GP = 1 (FAZ von E 9 − FEZ von D 8) und FP = 4 (SAZ 10 − FAZ 6).", fa:"GP = 1 (۹ منهای ۸) و FP = 4 (۱۰ منهای ۶)."},
        {de:"GP = 4 (SAZ 10 − FAZ 6) und FP = 4 (SEZ 12 − FEZ 8).", fa:"GP = 4 (۱۰ منهای ۶) و FP = 4 (۱۲ منهای ۸)."},
        {de:"GP = 6 (SEZ 12 − FAZ 6) und FP = 1 (FAZ von E 9 − FEZ von D 8).", fa:"GP = 6 (۱۲ منهای ۶) و FP = 1 (۹ منهای ۸)."}
      ], ans:0,
      deExp:"D: FAZ=6, FEZ=8; SEZ=SAZ(E)=12, SAZ=12−2=10 → GP = 10−6 = 4; FP = FAZ(E)−FEZ(D) = 9−8 = 1!",
      faExp:"ببین چقدر زیباست: <code>D</code> می‌تونه ۱ روز دیر بشه بدون اینکه حتی <code>E</code> تکون بخوره (FP=1)، و تا ۴ روز دیر بشه بدون اینکه کل پروژه دیر بشه (GP=4)!",
      trapNote:"گزینه ۲ غیرممکنه چون FP از GP بزرگ‌تره! گزینه ۳ هم اشتباهی FP رو مساوی GP گرفته!",
      hook:"D در تمرین ۱: GP = 10−6 = 4 | FP = 9−8 = 1!" },

    { id:"np16", tier:1, topic:"Übung 1 (Heft)",
      deQ:"[Übung 1 – Verzögerungsanalyse!] Angenommen, Vorgang D (D = 2, GP = 4, FP = 1) verzögert sich um 3 Tage (neue Dauer = 5). Welche Auswirkungen hat das?",
      faQ:"[تحلیل تأخیر روی تمرین ۱!] فرض کن گره D (با GP=4 و FP=1) به اندازه ۳ روز تأخیر بخوره. دقیقاً چه اتفاقی میفته؟",
      options:[
        {de:"Der früheste Start (FAZ) von E verschiebt sich um 2 Tage nach hinten (von 9 auf 11), aber das Projektende bleibt bei 18 (da 3 ≤ GP 4).", fa:"شروع زودترین کار بعدی E به اندازه ۲ روز عقب میفته (از ۹ به ۱۱)، اما پایان کل پروژه روی ۱۸ ثابت می‌مونه (چون ۳ ≤ GP=4)."},
        {de:"Das gesamte Projektende verschiebt sich sofort um 3 Tage nach hinten (von 18 auf 21), weil D direkt mit E und G verknüpft ist.", fa:"پایان کل پروژه فوراً ۳ روز عقب می‌افتد (از ۱۸ به ۲۱) چون D به E و G وصل است."},
        {de:"Weder der früheste Start von Nachfolger E noch das Projektende werden irgendwie beeinflusst, da die Verzögerung kleiner als GP = 4 ist.", fa:"نه شروع E و نه پایان پروژه اصلاً تکون نمی‌خوره چون تأخیر از GP=4 کمتره."},
        {de:"Das Projektende verschiebt sich um genau 2 Tage auf 20, weil die Verzögerung (3) den Freien Puffer (1) um 2 Tage überschreitet.", fa:"پایان کل پروژه ۲ روز عقب می‌افتد (به ۲۰) چون تأخیر از FP به اندازه ۲ روز بیشتر شده."}
      ], ans:0,
      deExp:"Verzögerung (3) > FP (1) → Nachfolger E verschiebt sich um 3−1 = 2 Tage (FAZ_E neu = 11, FEZ_E neu = 12). Da 3 ≤ GP (4) (12 ≤ 13), bleibt das Projektende bei 18!",
      faExp:"این دقیقاً سوال طلایی IHK AP1 هست! چون تأخیر ۳ روز از FP (1) بیشتره، کار بعدی E به اندازه <code>3 − 1 = 2</code> روز هل داده میشه عقب؛ اما چون هنوز از GP (4) رد نشده، پایان کل پروژه همون ۱۸ می‌مونه!",
      trapNote:"تله گزینه ۳: خیلی‌ها می‌گن «چون از GP کمتره پس هیچ اثری نداره» — نه! روی کار بعدی E اثر میذاره چون FP فقط ۱ بود! و تله گزینه ۴: عبور از FP فقط کار بعدی رو تکون میده نه کل پروژه رو!",
      hook:"عبور از FP ➔ کار بعدی جابه‌جا میشه | عبور از GP ➔ کل پروژه جابه‌جا میشه!" },

    { id:"np17", tier:1, topic:"Übung 2 (Heft)",
      deQ:"[Übung 2 aus deinem Heft] Berechne anhand der Vorgangsliste die minimale Gesamtprojektdauer und bestimme den kritischen Pfad!",
      deTable:{ headers:["Vorgang","Dauer","Vorgänger"], rows:[["A","3","—"],["B","5","A"],["D","2","A"],["C","3","B"],["E","3","C, D"],["F","4","D"],["G","3","E, F"],["H","2","G"]] },
      faQ:"[تمرین ۲ دفترت] از روی جدول بالا، کل مدت پروژه و مسیر بحرانی در Übung 2 چنده؟",
      options:[
        {de:"Gesamtdauer = 19 | Kritischer Pfad: A − B − C − E − G − H.", fa:"مدت کل = ۱۹ | مسیر بحرانی: A − B − C − E − G − H."},
        {de:"Gesamtdauer = 14 | Kritischer Pfad: A − D − F − G − H.", fa:"مدت کل = ۱۴ | مسیر بحرانی: A − D − F − G − H."},
        {de:"Gesamtdauer = 19 | Kritischer Pfad: A − D − E − G − H.", fa:"مدت کل = ۱۹ | مسیر بحرانی: A − D − E − G − H."},
        {de:"Gesamtdauer = 25 | Kritischer Pfad: alle Vorgänge A bis H.", fa:"مدت کل = ۲۵ | همه کارهای A تا H بحرانی‌اند."}
      ], ans:0,
      deExp:"Übung 2: A(3) + B(5) + C(3) + E(3) + G(3) + H(2) = 19. Alle Vorgänge dieses Pfads haben GP = 0!",
      faExp:"دقیقاً مطابق عکس ۴ دفترت: <code>3+5+3+3+3+2 = <strong>19</strong></code> روی مسیر <code>A-B-C-E-G-H</code>!",
      trapNote:"شاخه <code>A-D-F-G-H</code> فقط <code>3+2+4+3+2 = 14</code> روزه و شاخه <code>A-D-E-G-H</code> فقط ۱۳ روزه!",
      hook:"Übung 2 = A-B-C-E-G-H (مدت ۱۹)!" },

    { id:"np18", tier:1, topic:"Übung 2 (Heft)",
      deQ:"[Übung 2 – Top-IHK-Fall!] Vorgang D (D = 2, FAZ = 3, FEZ = 5) hat ZWEI Nachfolger: E (FAZ = 11, SAZ = 11) und F (FAZ = 5, SAZ = 10). Wie lauten SEZ, SAZ, GP und FP für D?",
      faQ:"[تمرین ۲ — عالی‌ترین تله امتحان!] گره D (FAZ=3، FEZ=5) دو کار بعدی داره: E (FAZ/SAZ=11) و F (FAZ=5، SAZ=10). مقادیر SEZ، SAZ، GP و FP برای D چنده؟",
      options:[
        {de:"SEZ = 10 (min aus 11 & 10), SAZ = 8 | GP = 5 | FP = 0 (min FAZ 5 − FEZ 5).", fa:"SEZ=10 (مینیمم ۱۱ و ۱۰)، SAZ=8 | GP=5 | FP=0 (مینیمم FAZ یعنی ۵ منهای FEZ یعنی ۵)."},
        {de:"SEZ = 11 (max aus 11 & 10), SAZ = 9 | GP = 6 | FP = 6 (FAZ von E 11 − FEZ 5).", fa:"SEZ=11 (ماکزیمم ۱۱ و ۱۰)، SAZ=9 | GP=6 | FP=6 (۱۱ منهای ۵)."},
        {de:"SEZ = 10 (min aus 11 & 10), SAZ = 8 | GP = 5 | FP = 5 (identisch mit GP).", fa:"SEZ=10 (مینیمم ۱۱ و ۱۰)، SAZ=8 | GP=5 | FP=5."},
        {de:"SEZ = 10 (min aus 11 & 10), SAZ = 8 | GP = 5 | FP = 6 (FAZ von E 11 − FEZ 5).", fa:"SEZ=10 (مینیمم ۱۱ و ۱۰)، SAZ=8 | GP=5 | FP=6 (۱۱ منهای ۵)."}
      ], ans:0,
      deExp:"D in Übung 2: SEZ = min(SAZ_E=11, SAZ_F=10) = 10; SAZ = 10−2 = 8; GP = 8−3 = 5; FP = min(FAZ_E=11, FAZ_F=5) − FEZ_D(5) = 5 − 5 = 0!",
      faExp:"خیلی قشنگ بود که تو دفترت هم دقیقاً <code>2 | 5 | 0</code> درآوردی! برای FP هم وقتی دو تا کار بعدی داری باید <strong>کوچک‌ترین FAZ</strong> (یعنی ۵ مال F) رو منهای FEZ کنی ➔ <code>5 − 5 = 0</code>!",
      trapNote:"گزینه ۳ خیلی وسوسه‌کننده‌ست — ولی چون F بلافاصله روی روز ۵ بعد از D شروع میشه، D اصلاً پوفر آزاد (FP) نداره! گزینه ۴ هم چون FP > GP شده غیرممکنه!",
      hook:"برای FP با چند بعدی: همیشه min(FAZ بعدی‌ها) − FEZ فعلی!" },

    { id:"np19", tier:1, topic:"Übung 2 (Heft)",
      deQ:"[Übung 2 – Verzögerungsanalyse!] Was passiert in Übung 2, wenn Vorgang D (GP = 5, FP = 0) um 7 Tage länger dauert als geplant (neue Dauer = 9 statt 2)?",
      faQ:"[تحلیل تأخیر تمرین ۲] اگه گره D (با GP=5 و FP=0) به اندازه ۷ روز بیشتر از برنامه طول بکشه، چه بلایی سر پایان کل پروژه (۱۹) میاد؟",
      options:[
        {de:"Das Projektende verschiebt sich um genau 2 Tage nach hinten (von 19 auf 21), weil 7 − GP(5) = 2 Tage Überschreitung ergibt.", fa:"پایان کل پروژه دقیقاً ۲ روز عقب میفته (از ۱۹ به ۲۱)، چون تأخیر ۷ روزه از پوفر کل (۵) به اندازه ۲ روز عبور کرده!"},
        {de:"Das Projektende verschiebt sich um volle 7 Tage nach hinten (von 19 auf 26), weil Vorgang D einen Freien Puffer von FP = 0 besitzt.", fa:"پایان کل پروژه کل ۷ روز عقب میفته (از ۱۹ به ۲۶) چون FP کار D برابر ۰ هست."},
        {de:"Das Projektende bleibt unverändert bei 19 Tagen, weil D nicht auf dem ursprünglichen kritischen Pfad lag und F noch Puffer hat.", fa:"پایان پروژه روی ۱۹ می‌مونه چون D اول بحرانی نبود و F پوفر داره."},
        {de:"Das Projektende verschiebt sich um genau 5 Tage auf 24, da zuerst der gesamte Gesamtpuffer von D zum Endtermin addiert wird.", fa:"پایان پروژه ۵ روز (به اندازه GP) عقب می‌افتد و می‌شود ۲۴."}
      ], ans:0,
      deExp:"Rechnung: Neue FEZ(D) = 3+9 = 12 → F(12–16) → G(max(15,16)=16 bis 19) → H(19–21). Schneller: Verzögerung (7) − GP (5) = +2 Tage am Projektende (19+2 = 21)!",
      faExp:"فرمول جادویی ۵ ثانیه‌ای سر جلسه: وقتی تأخیر از GP بیشتر شد، کافیه بگی <strong><code>تأخیر − GP = تأخیر کل پروژه</code></strong> ➔ <code>7 − 5 = 2</code> روز! پس ۱۹ میشه ۲۱!",
      trapNote:"تله گزینه ۲: صفر بودن FP باعث نمیشه کل ۷ روز به پایان پروژه اضافه بشه — اول ۵ روز GP مصرف میشه و فقط ۲ روز اضافه‌اش به پایان پروژه ضربه می‌زنه!",
      hook:"تأخیر کل پروژه = تأخیر − GP (وقتی تأخیر > GP)!" },

    { id:"np20", tier:2, topic:"Übung 2 (Heft)",
      deQ:"[Übung 2 – Profi-Frage!] Welcher neue kritische Pfad entsteht in Übung 2, nachdem Vorgang D um 7 Tage verzögert wurde (neue Dauer D = 9, neues Projektende = 21)?",
      faQ:"[تمرین ۲ — سوال سطح Senior!] بعد از اینکه D به اندازه ۷ روز تأخیر خورد (D=9 و پایان جدید ۲۱)، مسیر بحرانی جدید و پوفرهای جدید B، C و E چطور میشن؟",
      options:[
        {de:"Neuer kritischer Pfad: A − D − F − G − H (Dauer 21) | B und C erhalten nun GP = 2, während E wegen der Abhängigkeit von D (FEZ = 12) nur noch GP = 1 besitzt!", fa:"مسیر بحرانی جدید: A − D − F − G − H (مدت ۲۱) | حالا B و C دو روز پوفر (GP=2) می‌گیرن، اما E چون به D (با FEZ=12) هم وصله فقط ۱ روز پوفر (GP=1) می‌گیره!"},
        {de:"Neuer kritischer Pfad: A − D − F − G − H (Dauer 21) | B, C und E erhalten alle gleichermaßen GP = 2, da sie auf dem alten 19er-Pfad lagen.", fa:"مسیر بحرانی جدید: A − D − F − G − H (مدت ۲۱) | B و C و E هر سه به طور یکسان ۲ روز پوفر می‌گیرن."},
        {de:"Der kritische Pfad bleibt unverändert bei A − B − C − E − G − H, weil ein einmal berechneter kritischer Pfad im Projektverlauf nie wechseln kann.", fa:"مسیر بحرانی روی A − B − C − E − G − H ثابت می‌ماند چون مسیر بحرانی هرگز عوض نمی‌شود."},
        {de:"Es entstehen zwei gleich lange kritische Pfade (A − B − C − E − G − H und A − D − F − G − H) mit jeweils exakt 21 Tagen Dauer.", fa:"دو مسیر بحرانی هم‌طول ۲۱ روزه ایجاد می‌شود."}
      ], ans:0,
      deExp:"Exakte Nachrechnung: D(3–12) → F(12–16), E hat Vorgänger C(FEZ=11) & D(FEZ=12) → FAZ(E)=max(11,12)=12, FEZ(E)=15! Rückwärts ab G(SAZ=16): SEZ(E)=16, SAZ(E)=13 → GP(E) = 13−12 = 1! Für C: SEZ(C)=SAZ(E)=13, SAZ(C)=10 → GP(C)=10−8=2, GP(B)=2!",
      faExp:"آفرین اگه این جزئیات فوق‌العاده دقیق رو گرفتی! چون <code>E</code> علاوه بر <code>C</code> به <strong><code>D</code></strong> هم وصله، وقتی <code>D</code> روی ۱۲ تموم میشه، <code>FAZ(E)</code> میره روی <strong>۱۲</strong> (و <code>FEZ(E)=15</code>)، در حالی که <code>SEZ(E)=16</code> و <code>SAZ(E)=13</code> هست ➔ پس <code>GP(E) = 1</code> و فقط <code>B</code> و <code>C</code> دارای <code>GP = 2</code> میشن!",
      trapNote:"تله گزینه ۲ دقیقاً همون اشتباهیه که اگه خط اتصال <code>D ➔ E</code> رو فراموش کنی به دامش میفتی!",
      hook:"در تغییر مدت یک گره، همیشه همه فلش‌های خروجیِ آن گره (هم D➔F و هم D➔E!) رو دوباره چک کن!" },

    { id:"np21", tier:1, topic:"IHK AP1 Praxis & Rechnen",
      deQ:"[IHK AP1-Rechenfall] Ein IT-Vorgang „Firewall-Konfiguration“ hat FAZ = 10, Dauer D = 4 und SEZ = 18. Wie hoch ist sein Gesamtpuffer (GP)?",
      faQ:"[محاسبه AP1] کار «تنظیم فایروال» دارای FAZ=10، مدت D=4 و SEZ=18 هست. پوفر کل (GP) آن چقدره؟",
      options:[
        {de:"GP = 4 (FEZ = 10 + 4 = 14 → GP = SEZ 18 − FEZ 14 = 4).", fa:"GP = 4 (چون FEZ=14 و 18−14=4)."},
        {de:"GP = 8 (direkte Differenz SEZ 18 − FAZ 10 = 8).", fa:"GP = 8 (اختلاف مستقیم SEZ منهای FAZ)."},
        {de:"GP = 14 (SEZ 18 − Dauer 4 = 14).", fa:"GP = 14 (تفریق D از SEZ)."},
        {de:"GP = 0 (da SEZ größer als FAZ ist und somit kein Puffer vorliegt).", fa:"GP = 0."}
      ], ans:0,
      deExp:"Schritt 1: FEZ = FAZ + D = 10 + 4 = 14 (bzw. SAZ = SEZ − D = 18 − 4 = 14). Schritt 2: GP = SEZ − FEZ = 18 − 14 = 4.",
      faExp:"حواست باشه تله گزینه ۲ رو نخوری! نمیشه مستقیم <code>SEZ − FAZ</code> رو حساب کنی (چون مدت ۴ روزه کار رو کم نکردی!). اول FEZ رو حساب کن (۱۴) بعد <code>18 − 14 = 4</code>!",
      trapNote:"عدد ۱۴ در گزینه ۳ در واقع <code>SAZ</code> هست نه GP!",
      hook:"GP = SEZ − FEZ یا SAZ − FAZ (هرگز SEZ − FAZ نگیر!)." },

    { id:"np22", tier:1, topic:"IHK AP1 Praxis & Rechnen",
      deQ:"[IHK AP1-Rechenfall] Bei einem Server-Umzug der Stadtverwaltung Trier enden drei parallele Vorarbeiten: „Verkabelung“ (FEZ = 6), „Hardware-Lieferung“ (FEZ = 11) und „Datensicherung“ (FEZ = 8). Wann kann der Nachfolger „Installation“ frühestens beginnen (FAZ)?",
      faQ:"[کیس واقعی شهرداری تریر] قبل از «نصب سرور»، سه کار موازی داریم: کابل‌کشی (FEZ=6)، تحویل سخت‌افزار (FEZ=11) و بکاپ (FEZ=8). نصب سرور زودترین حالت کی می‌تونه شروع بشه (FAZ)؟",
      options:[
        {de:"Am Zeitpunkt 11 (Maximum aus 6, 11 und 8, da alle drei Vorgänger abgeschlossen sein müssen).", fa:"در زمان ۱۱ (بزرگ‌ترین عدد از ۶، ۱۱ و ۸ چون هر سه پیش‌نیاز باید تمام شوند)."},
        {de:"Am Zeitpunkt 6 (Minimum aus 6, 11 und 8, sobald die erste Vorarbeit erledigt ist).", fa:"در زمان ۶ (کوچک‌ترین عدد، به محض اتمام اولین کار)."},
        {de:"Am Zeitpunkt 25 (Summe 6 + 11 + 8 aller drei parallelen Vorarbeiten).", fa:"در زمان ۲۵ (مجموع هر سه کار موازی)."},
        {de:"Am Zeitpunkt 8 (gerundeter Durchschnittswert aus 6, 11 und 8).", fa:"در زمان ۸ (میانگین سه عدد)."}
      ], ans:0,
      deExp:"Vorwärtsrechnung bei Zusammenführung: FAZ = max(6, 11, 8) = 11 – ohne Hardware kann man nicht installieren!",
      faExp:"تا روز ۱۱ که سخت‌افزار برسه اصلاً سروری وجود نداره که نصب کنی! پس <strong>FAZ = max(6, 11, 8) = 11</strong>!",
      trapNote:"هر سه کار موازی‌اند پس جمع ۲۵ کاملاً غلطه.",
      hook:"چند پیش‌نیاز موازی ➔ FAZ = MAX!" },

    { id:"np23", tier:1, topic:"IHK AP1 Praxis & Rechnen",
      deQ:"[IHK AP1-Rechenfall] Nach Vorgang X („Anforderungsanalyse“, D = 3) folgen zwei parallele Vorgänge: Y (SAZ = 12) und Z (SAZ = 9). Wie lauten SEZ und SAZ von Vorgang X?",
      faQ:"[محاسبه برگشت AP1] بعد از کار X (مدت ۳)، دو کار موازی Y (با SAZ=12) و Z (با SAZ=9) میان. SEZ و SAZ کار X چنده؟",
      options:[
        {de:"SEZ = 9 (Minimum aus 12 und 9) und SAZ = 6 (SEZ 9 − Dauer 3).", fa:"SEZ = 9 (کوچک‌ترین از ۱۲ و ۹) و SAZ = 6 (9 − 3)."},
        {de:"SEZ = 12 (Maximum aus 12 und 9) und SAZ = 9 (SEZ 12 − Dauer 3).", fa:"SEZ = 12 (بزرگ‌ترین از ۱۲ و ۹) و SAZ = 9 (12 − 3)."},
        {de:"SEZ = 9 (Minimum aus 12 und 9) und SAZ = 12 (SEZ 9 + Dauer 3).", fa:"SEZ = 9 (کوچک‌ترین از ۱۲ و ۹) و SAZ = 12 (9 + 3)."},
        {de:"SEZ = 21 (Summe 12 + 9) und SAZ = 18 (SEZ 21 − Dauer 3).", fa:"SEZ = 21 و SAZ = 18."}
      ], ans:0,
      deExp:"Rückwärtsrechnung: SEZ(X) = min(12, 9) = 9; SAZ(X) = 9 − 3 = 6.",
      faExp:"تو برگشت همیشه <strong>کوچک‌ترین (Min)</strong> یعنی ۹ رو برمی‌داریم، بعد مدت کار (۳) رو <strong>کم</strong> می‌کنیم ➔ <code>SAZ = 6</code>!",
      trapNote:"توی گزینه ۳ به جای کم کردن ۳، جمع زده — تو برگشت همیشه منها می‌کنی!",
      hook:"برگشت: اول MIN (9)، بعد منها (−3 = 6)!" },

    { id:"np24", tier:2, topic:"IHK AP1 Praxis & Rechnen",
      deQ:"In einem IT-Projekt liegt ein Vorgang auf dem kritischen Pfad und verzögert sich um 4 Arbeitstage. Welche Maßnahme kann das geplante Projektende trotzdem noch retten?",
      faQ:"در یک پروژه IT، یکی از کارهای روی مسیر بحرانی ۴ روز تأخیر خورده. چه اقدامی هنوز می‌تونه تاریخ تحویل پروژه رو نجات بده؟",
      options:[
        {de:"Verkürzung nachfolgender Vorgänge auf dem kritischen Pfad (z. B. mehr Personal, Überstunden oder Parallelisierung/Fast-Tracking).", fa:"کوتاه کردن زمان کارهای بعدیِ روی مسیر بحرانی (مثلاً اضافه کردن نیرو، اضافه‌کاری یا موازی‌سازی / Fast-Tracking)."},
        {de:"Verkürzung eines nicht-kritischen parallelen Vorgangs, der ohnehin 6 Arbeitstage Gesamtpuffer besitzt.", fa:"کوتاه کردن یک کار موازی غیربحرانی که همین الان هم ۶ روز پوفر کل دارد."},
        {de:"Rechnerische Übertragung von 4 Tagen Gesamtpuffer aus einem parallelen nicht-kritischen Zweig direkt auf den verzögerten kritischen Vorgang.", fa:"انتقال محاسباتی ۴ روز پوفر کل از یک شاخه موازی غیربحرانی به صورت مستقیم روی کار بحرانیِ تأخیرخورده."},
        {de:"Erneute Durchführung der Rückwärtsrechnung mit unverändertem SEZ am Endknoten, damit sich der fehlende Puffer auf alle Vorgänge verteilt.", fa:"تکرار محاسبه برگشت با SEZ ثابت در کار آخر تا کمبود زمان به طور مساوی بین همه کارها تقسیم شود."}
      ], ans:0,
      deExp:"Nur Maßnahmen AUF dem kritischen Pfad (Crashing = mehr Ressourcen, Fast-Tracking = Parallelisierung) verkürzen die Gesamtprojektdauer!",
      faExp:"اگه بری یه کار غیربحرانی رو تندتر کنی (گزینه ۲)، هیچ فرقی به حال پایان کل پروژه نمی‌کنه! برای نجات پروژه باید حتماً <strong>روی کارهای بعدیِ مسیر بحرانی</strong> زمان ذخیره کنی.",
      trapNote:"این سوال دقیقاً منطق واقعی یک مدیر پروژه (و سوال محبوب IHK AP1) هست!",
      hook:"نجات زمان پروژه = فقط کار روی مسیر بحرانی (نیروی بیشتر یا موازی‌سازی)!" },

    { id:"np25", tier:2, topic:"IHK AP1 Praxis & Rechnen",
      deQ:"Welchen Vorteil hat ein Netzplan gegenüber einem Balkendiagramm (Gantt-Diagramm), und welchen Nachteil hat er in der Praxis?",
      faQ:"مزیت اصلی Netzplan نسبت به نمودار میله‌ای (Gantt) چیه و چه عیبی در عمل داره؟",
      options:[
        {de:"Vorteil: Abhängigkeiten, Pufferzeiten (GP/FP) und Kritischer Pfad exakt berechenbar | Nachteil: bei vielen Vorgängen unübersichtlich und keine direkte Kalender-Zeitachse.", fa:"مزیت: وابستگی‌ها، پوفرها (GP/FP) و مسیر بحرانی دقیق محاسبه می‌شوند | عیب: در پروژه‌های بزرگ شلوغ می‌شود و محور تقویمی مستقیم ندارد."},
        {de:"Vorteil: direkte Darstellung von Kalenderwochen und Balkenlängen für das Management | Nachteil: logische Vorgänger-Nachfolger-Abhängigkeiten sind gar nicht darstellbar.", fa:"مزیت: نمایش مستقیم هفته‌های تقویمی و طول میله‌ها برای مدیریت | عیب: وابستگی‌های منطقی پیش‌نیاز و بعدی اصلاً قابل نمایش نیست."},
        {de:"Vorteil: direkte Darstellung von Budgetverbrauch, Stundensätzen und Meilensteinkosten im Knoten | Nachteil: parallele Arbeitspakete lassen sich nicht eindeutig abbilden.", fa:"مزیت: نمایش مستقیم مصرف بودجه، نرخ ساعتی و هزینه مایلستون‌ها در گره | عیب: کارهای موازی را نمی‌توان دقیق نمایش داد."},
        {de:"Vorteil: geringerer Pflege- und Rechenaufwand als ein Gantt-Diagramm | Nachteil: der kritische Pfad kann nur geschätzt und nicht mathematisch eindeutig bestimmt werden.", fa:"مزیت: زحمت نگهداری و محاسبه کمتر نسبت به Gantt | عیب: مسیر بحرانی فقط تخمینی است و دقیقاً قابل محاسبه نیست."}
      ], ans:0,
      deExp:"Netzplan = stark bei Abhängigkeiten, Puffern & kritischem Pfad; Gantt = visuell übersichtlicher mit direkter Zeitachse (Kalenderwochen/Tage) für Kunden/Management.",
      faExp:"تو پروژه‌های واقعی (هم شهرداری تریر هم شرکت‌های بزرگ) معمولاً هر دو رو کنار هم استفاده می‌کنن: محاسبه دقیق با <strong>Netzplan</strong>، نمایش زمان‌بندی تقویمی برای مدیران با <strong>Gantt</strong>!",
      trapNote:"گزینه ۲ در واقع مزیت Gantt رو به جای Netzplan نوشته!",
      hook:"Netzplan = وابستگی + GP/FP + مسیر بحرانی | Gantt = میله زمانی تقویمی و خوانا!" },

    { id:"np26", tier:2, topic:"Puffer & Kritischer Pfad",
      deQ:"Wie lautet der Freie Puffer (FP) des allerletzten Vorgangs (einzelner Endknoten) in einem Netzplan grundsätzlich?",
      faQ:"مقدار پوفر آزاد (FP) برای آخرین کار پروژه (Endknoten تکی) همیشه چنده؟",
      options:[
        {de:"Immer 0, weil beim Endknoten SEZ = FEZ (also GP = 0) gilt und kein weiterer Nachfolger existiert.", fa:"همیشه ۰، چون در کار آخر SEZ=FEZ (یعنی GP=0) است و کار بعدی وجود ندارد."},
        {de:"Immer gleich dem Gesamtpuffer (GP) des direkten Vorgängers, da der Endknoten dessen restliche Zeitreserve übernimmt.", fa:"همیشه برابر پوفر کل (GP) پیش‌نیاز مستقیم خود، چون گره پایانی ذخیره زمانی آن را به ارث می‌برد."},
        {de:"Immer gleich der eigenen Dauer D des Endknotens, da zwischen SEZ und FAZ genau diese Zeitspanne als Reserve liegt.", fa:"همیشه برابر مدت D خود گره پایانی، چون بین SEZ و FAZ دقیقاً همین بازه به عنوان ذخیره وجود دارد."},
        {de:"Immer gleich der Differenz zwischen dem größten und dem kleinsten FEZ der einlaufenden Vorgänger.", fa:"همیشه برابر اختلاف بزرگ‌ترین و کوچک‌ترین FEZ پیش‌نیازهای ورودی به گره آخر."}
      ], ans:0,
      deExp:"Endvorgang: SEZ = FEZ → GP = 0 und da 0 ≤ FP ≤ GP gilt (und kein Nachfolger existiert), ist auch FP = 0!",
      faExp:"چون آخرین کار نه کار بعدی داره و نه پوفر کل (GP=0)، پس همیشه <code>GP = 0</code> و <code>FP = 0</code> هست (دقیقاً مثل <code>G</code> در Übung 1 و <code>H</code> در Übung 2!).",
      trapNote:"هم کار اول (تک‌شروع) و هم کار آخر (تک‌پایان) همیشه روی مسیر بحرانی‌اند (0 | 0)!",
      hook:"کار اول و کار آخر (تکی) = همیشه GP=0 و FP=0!" },

    { id:"np27", tier:2, topic:"IHK AP1 Praxis & Rechnen",
      deQ:"Ein IT-Projekt startet am Montag (Tag 0) und hat eine Gesamtdauer von 12 Arbeitstagen (5-Tage-Woche, Mo–Fr, keine Feiertage). Wann endet das Projekt?",
      faQ:"یک پروژه روز دوشنبه شروع میشه و کل مدتش ۱۲ روز کاری (Arbeitstage، هفته ۵ روزه دوشنبه تا جمعه) هست. پروژه دقیقاً کی تموم میشه؟",
      options:[
        {de:"Nach 2 vollen Arbeitswochen (10 Arbeitstage) plus 2 weiteren Arbeitstagen – also am Dienstagabend der 3. Woche.", fa:"بعد از ۲ هفته کاری کامل (۱۰ روز کاری) به علاوه ۲ روز کاری دیگر — یعنی پایان سه‌شنبه هفته سوم."},
        {de:"Nach 1 vollen Woche (7 Tage) plus 5 weiteren Tagen – also am Freitag der 2. Woche (inklusive Wochenende).", fa:"بعد از ۱ هفته و ۵ روز یعنی جمعه هفته دوم (با احتساب شنبه و یکشنبه)."},
        {de:"Nach genau 12 Kalendertagen ab Montag – also am Samstag der 2. Woche.", fa:"دقیقاً ۱۲ روز تقویمی از دوشنبه یعنی شنبه هفته دوم."},
        {de:"Nach genau 3 vollen Arbeitswochen – also am Freitagabend der 3. Woche.", fa:"بعد از ۳ هفته کاری کامل یعنی جمعه هفته سوم."}
      ], ans:0,
      deExp:"Wichtige IHK-Praxis: 1 Arbeitswoche = 5 Arbeitstage (Mo–Fr). 12 Arbeitstage = 2 Wochen (10 AT) + Mo & Di der 3. Woche!",
      faExp:"خیلی از کارآموزها سر امتحان AP1 بین <strong>Arbeitstage (روز کاری، ۵ روزه)</strong> و <strong>Kalendertage (روز تقویمی، ۷ روزه)</strong> گول می‌خورن! ۱۲ روز کاری یعنی ۲ هفته کامل + دوشنبه و سه‌شنبه هفته سوم.",
      trapNote:"همیشه تو صورت سوال ببین واحد D چیه: Arbeitstage (AT) یا Kalendertage (KT)!",
      hook:"۵ روز کاری = ۱ هفته | ۱۲ AT = ۲ هفته + ۲ روز (سه‌شنبه هفته ۳)!" },

    { id:"np28", tier:2, topic:"Vorwärts- & Rückwärtsrechnung",
      deQ:"Wann werden zwei Vorgänge aus einer Vorgangsliste im Netzplan parallel (übereinander) angeordnet?",
      faQ:"چه زمانی در رسم Netzplan دو کار رو به صورت موازی (بالا و پایین هم) می‌کشیم؟",
      options:[
        {de:"Wenn beide Vorgänge fachlich nicht voneinander abhängen (keiner ist Vorgänger des anderen), z. B. bei identischem Vorgänger.", fa:"وقتی هیچ‌کدام پیش‌نیاز دیگری نباشند (مثلاً هر دو پیش‌نیاز مشترک یکسانی داشته باشند)."},
        {de:"Nur dann, wenn beide Vorgänge exakt dieselbe Zeitdauer D besitzen und gleichzeitig enden.", fa:"فقط وقتی مدت D هر دو دقیقاً برابر باشد و همزمان تمام شوند."},
        {de:"Immer dann, wenn beide Vorgänge denselben Nachfolger haben, auch wenn der zweite Vorgang direkt vom ersten abhängt.", fa:"هر زمان هر دو کار یک بعدی مشترک داشته باشند، حتی اگر کار دوم مستقیماً به کار اول وابسته باشد."},
        {de:"Sobald beide Vorgänge denselben Gesamtpuffer (GP = 0) auf dem kritischen Pfad aufweisen.", fa:"فقط وقتی هر دو روی مسیر بحرانی دارای GP=0 باشند."}
      ], ans:0,
      deExp:"Parallelität hängt ausschließlich von den Vorgänger-/Nachfolger-Beziehungen ab – NICHT von der Dauer!",
      faExp:"مثلاً در Übung 1، هم <code>C</code> (مدت ۳) و هم <code>D</code> (مدت ۲) پیش‌نیازشون <code>B</code> بود و به هم ربطی نداشتن ➔ پس زیر هم (موازی) کشیدیمشون، با اینکه مدتشون فرق داشت!",
      trapNote:"مدت زمان مساوی (گزینه ۲) هیچ ربطی به موازی بودن نداره!",
      hook:"پیش‌نیاز یکسان و بی‌ربط به هم ➔ موازی زیر هم!" },

    // --- 3 NEW EXAM-CRITICAL QUESTIONS (np29..np31): 5 REGELN STEFAN SCHMITZ & ÜBUNG 3 ENDBOSS ---
    { id:"np29", tier:1, topic:"Grundlagen & Zeichenregeln",
      deQ:"Welche fünf Vorgaben und Grundregeln aus dem LF02-Unterricht (Stefan Schmitz) fassen das korrekte Zeichnen und Berechnen eines Netzplans vollständig zusammen?",
      faQ:"کدام ۵ قانون و قاعده اصلی از جزوه LF02 (Stefan Schmitz) رسم و محاسبه صحیح یک Netzplan را به طور کامل جمع‌بندی می‌کنند؟",
      options:[
        {de:"1. DIN-A4 Querformat, 2. kompletter Netzplan in einer Zeile, 3. parallele Pakete mit genügend Abstand, 4. Verbindungslinien nur seitlich, 5. Vorwärts = größerer FEZ / Rückwärts = kleinerer SAZ.", fa:"۱) A4 افقی، ۲) کل نمودار در یک ردیف، ۳) فاصله کافی کارهای موازی، ۴) خطوط اتصال فقط از طرفین، ۵) رفت = بزرگ‌ترین FEZ / برگشت = کوچک‌ترین SAZ."},
        {de:"1. DIN-A4 Querformat, 2. kompletter Netzplan in einer Zeile, 3. parallele Pakete mit genügend Abstand, 4. Verbindungslinien nur seitlich, 5. Vorwärts = kleinerer FEZ / Rückwärts = größerer SAZ.", fa:"۱) A4 افقی، ۲) یک ردیف، ۳) فاصله کافی، ۴) خطوط فقط از طرفین، ۵) رفت = کوچک‌ترین FEZ / برگشت = بزرگ‌ترین SAZ."},
        {de:"1. DIN-A4 Hochformat, 2. Zeilenumbruch nach parallelen Zweigen, 3. parallele Pakete direkt aneinander, 4. Verbindungslinien von oben nach unten, 5. Vorwärts = größerer FEZ / Rückwärts = kleinerer SAZ.", fa:"۱) A4 عمودی، ۲) شکستن سطر پس از انشعاب، ۳) چسباندن کارهای موازی، ۴) خطوط از بالا به پایین، ۵) رفت = Max / برگشت = Min."},
        {de:"1. DIN-A4 Querformat, 2. kompletter Netzplan in einer Zeile, 3. parallele Pakete mit genügend Abstand, 4. Verbindungslinien von oben und seitlich, 5. Vorwärts = Summe der FEZ / Rückwärts = Differenz der SAZ.", fa:"۱) A4 افقی، ۲) یک ردیف، ۳) فاصله کافی، ۴) خطوط از بالا و طرفین، ۵) رفت = جمع FEZها / برگشت = تفاضل SAZها."}
      ], ans:0,
      deExp:"Alle 5 Regeln (LF02): DIN-A4 Querformat, eine Zeile, genügend Abstand für parallele Pakete, Verbindungslinien nur seitlich, Vorwärts = größerer FEZ (Max) / Rückwärts = kleinerer SAZ (Min)!",
      faExp:"این ۵ قانون دقیقاً چک‌لیست کامل نمره ۱ سر جلسه LF02 هستند: ۴ قانون رسم + قانون طلایی رفت (Max) و برگشت (Min)!",
      trapNote:"مراقب گزینه ۲ باش: ۴ قانون اولش کاملاً درست بود ولی در قانون ۵ جای Max و Min را برعکس کرده بود!",
      hook:"۵ قانون LF02: A4 افقی + ۱ ردیف + فاصله موازی‌ها + خطوط فقط seitlich + رفت Max / برگشت Min!" },

    { id:"np30", tier:1, topic:"Übung 3 (Prüfungs-Endboss)",
      deQ:"[Übung 3 – Prüfungs-Endboss] Berechnen Sie anhand der Vorgangsliste die minimale Gesamtprojektdauer und den kritischen Pfad!",
      deTable:{ headers:["Vorgang","Dauer","Vorgänger"], rows:[["A","2","—"],["B","5","A"],["C","2","A"],["D","2","C"],["E","5","B"],["F","2","B, D"],["G","4","E, F"],["H","2","G"]] },
      faQ:"[تمرین ۳ — غول آخر امتحان] از روی جدول بالا، کمترین مدت کل پروژه و مسیر بحرانی در Übung 3 چیست؟",
      options:[
        {de:"Gesamtdauer = 18 | Kritischer Pfad: A − B − E − G − H.", fa:"مدت کل = ۱۸ | مسیر بحرانی: A − B − E − G − H."},
        {de:"Gesamtdauer = 15 | Kritischer Pfad: A − B − F − G − H.", fa:"مدت کل = ۱۵ | مسیر بحرانی: A − B − F − G − H."},
        {de:"Gesamtdauer = 14 | Kritischer Pfad: A − C − D − F − G − H.", fa:"مدت کل = ۱۴ | مسیر بحرانی: A − C − D − F − G − H."},
        {de:"Gesamtdauer = 18 | Kritischer Pfad: A − B − F − G − H.", fa:"مدت کل = ۱۸ | مسیر بحرانی: A − B − F − G − H."}
      ], ans:0,
      deExp:"Übung 3: Pfad A(2)+B(5)+E(5)+G(4)+H(2) = 18 (kritisch, überall GP=0!). Pfad A-B-F-G-H = 15, Pfad A-C-D-F-G-H = 14.",
      faExp:"طولانی‌ترین مسیر زمانی: <code>A(2) + B(5) + E(5) + G(4) + H(2) = <strong>18</strong></code> (مسیر بحرانی: <code>A − B − E − G − H</code>). حتماً این تمرین را در تب «🕸️ آزمایشگاه Netzplan» هم حل کن!",
      trapNote:"گره F به دو پیش‌نیاز B (FEZ=7) و D (FEZ=6) وصل است، پس <code>FAZ(F)=7</code> و <code>FEZ(F)=9</code> می‌شود؛ ولی E تا ۱۲ طول می‌کشد، پس شاخه E بحرانی است!",
      hook:"Übung 3 Endboss = A − B − E − G − H (مدت کل ۱۸)!" },

    { id:"np31", tier:1, topic:"Übung 3 (Prüfungs-Endboss)",
      deQ:"[Übung 3 – Alle 4 Puffer-Typen!] Wie lauten Gesamtpuffer (GP) und Freier Puffer (FP) der drei nicht-kritischen Vorgänge C, D und F in Übung 3?",
      deTable:{ headers:["Vorgang","D","FAZ","FEZ","SAZ","SEZ","Nachfolger (FAZ)"], rows:[["C","2","2","4","6","8","D (FAZ = 4)"],["D","2","4","6","8","10","F (FAZ = 7)"],["F","2","7","9","10","12","G (FAZ = 12)"]] },
      faQ:"[تمرین ۳ — هر ۴ نوع پوفر یکجا!] مقادیر GP و FP برای سه گره غیربحرانی C، D و F در Übung 3 دقیقاً کدام است؟",
      options:[
        {de:"C: GP = 4, FP = 0 (GP > 0, FP = 0) | D: GP = 4, FP = 1 (0 < FP < GP) | F: GP = 3, FP = 3 (GP = FP > 0).", fa:"C: GP=4, FP=0 | D: GP=4, FP=1 | F: GP=3, FP=3."},
        {de:"C: GP = 4, FP = 4 | D: GP = 4, FP = 4 | F: GP = 3, FP = 3.", fa:"C: GP=4, FP=4 | D: GP=4, FP=4 | F: GP=3, FP=3."},
        {de:"C: GP = 4, FP = 0 | D: GP = 4, FP = 0 | F: GP = 3, FP = 0.", fa:"C: GP=4, FP=0 | D: GP=4, FP=0 | F: GP=3, FP=0."},
        {de:"C: GP = 6, FP = 0 | D: GP = 6, FP = 1 | F: GP = 5, FP = 3.", fa:"C: GP=6, FP=0 | D: GP=6, FP=1 | F: GP=5, FP=3."}
      ], ans:0,
      deExp:"Alle 4 Puffer-Typen in einem Netzplan: Kritisch (A,B,E,G,H: GP=0, FP=0) | C: GP=6−2=4, FP=4−4=0 | D: GP=8−4=4, FP=7−6=1 | F: GP=10−7=3, FP=12−9=3!",
      faExp:"زیبایی Übung 3 این است که هر ۴ حالت ممکن در کل علم Netzplan را یکجا تمرین می‌کنی: ۱) بحرانی <code>GP=FP=0</code>، ۲) گره C با <code>GP=4, FP=0</code>، ۳) گره D با <code>GP=4, FP=1</code> (بین ۰ و GP)، ۴) گره F با <code>GP=FP=3</code>!",
      trapNote:"تله گزینه ۴: به جای <code>SAZ − FAZ</code> رفته <code>SEZ − FAZ</code> گرفته (مدت D=2 را اضافه حساب کرده)! و گزینه ۲ همه FPها را مساوی GP گرفته است!",
      hook:"Übung 3 = C(4|0), D(4|1), F(3|3) + بحرانی‌ها(0|0) — هر ۴ نوع پوفر!" }
  ],

  MATCH_DECKS: [
    { name:"۱. مخفف‌های Netzplan 🔴", pairs:[
      {id:"npm1", de:"FAZ", fa:"زودترین زمان شروع (Frühester Anfangszeitpunkt)"},
      {id:"npm2", de:"FEZ", fa:"زودترین زمان پایان (FAZ + D)"},
      {id:"npm3", de:"SAZ", fa:"دیرترین زمان شروع (SEZ − D)"},
      {id:"npm4", de:"SEZ", fa:"دیرترین زمان پایان (Spätester Endzeitpunkt)"},
      {id:"npm5", de:"GP (Gesamtpuffer)", fa:"پوفر کل: SAZ − FAZ (بدون تغییر پایان پروژه)"},
      {id:"npm6", de:"FP (Freier Puffer)", fa:"پوفر آزاد: min(FAZ بعدی) − FEZ فعلی"}
    ]},
    { name:"۲. قوانین طلایی محاسبه 🔴", pairs:[
      {id:"npm7", de:"Vorwärtsrechnung", fa:"از چپ به راست برای FAZ و FEZ (جمع + D)"},
      {id:"npm8", de:"Rückwärtsrechnung", fa:"از راست به چپ برای SEZ و SAZ (منها − D)"},
      {id:"npm9", de:"Zusammenführung (vorwärts)", fa:"انتخاب بزرگ‌ترین FEZ (Maximum!)"},
      {id:"npm10", de:"Verzweigung (rückwärts)", fa:"انتخاب کوچک‌ترین SAZ (Minimum!)"},
      {id:"npm11", de:"Kontrollprobe Startknoten", fa:"در گره اول حتماً باید SAZ = 0 دربیاد!"},
      {id:"npm12", de:"Plausibilität Puffer", fa:"همیشه 0 ≤ FP ≤ GP (هرگز منفی یا FP > GP نیست!)"}
    ]},
    { name:"۳. مسیر بحرانی و تأخیرها 🔴", pairs:[
      {id:"npm13", de:"Kritischer Pfad", fa:"مسیر پیوسته با GP = 0 (طولانی‌ترین مسیر زمانی)"},
      {id:"npm14", de:"Verzögerung auf Kritischem Pfad", fa:"مستقیماً پایان کل پروژه را به همان اندازه عقب می‌اندازد"},
      {id:"npm15", de:"Verzögerung ≤ FP", fa:"نه کار بعدی جابه‌جا می‌شود، نه پایان پروژه"},
      {id:"npm16", de:"FP < Verzögerung ≤ GP", fa:"FAZ کار بعدی جابه‌جا می‌شود، ولی پایان پروژه ثابت است"},
      {id:"npm17", de:"Verzögerung > GP", fa:"پایان کل پروژه به اندازه (تأخیر − GP) عقب می‌افتد"},
      {id:"npm18", de:"Endknoten (letzter Vorgang)", fa:"SEZ = FEZ و همیشه GP = 0 و FP = 0"}
    ]},
    { name:"۴. قوانین رسم و تمرین‌های ۱ و ۲ 🟡", pairs:[
      {id:"npm19", de:"DIN-A4 Querformat", fa:"کاغذ افقی (Landscape) برای رسم کل نمودار در ۱ ردیف"},
      {id:"npm20", de:"Verbindungslinien", fa:"فقط از طرفین (سمت راست به سمت چپ جعبه بعد)"},
      {id:"npm21", de:"Übung 1 (Kritischer Pfad)", fa:"A − B − C − F − G با مدت کل ۱۸"},
      {id:"npm22", de:"Übung 1 (Knoten D)", fa:"D=2 | FAZ=6, FEZ=8, SAZ=10, SEZ=12 | GP=4, FP=1"},
      {id:"npm23", de:"Übung 2 (Kritischer Pfad)", fa:"A − B − C − E − G − H با مدت کل ۱۹"},
      {id:"npm24", de:"Übung 2 (Knoten D)", fa:"D=2 | GP=5 ولی FP=0 (چون F دقیقاً روی ۵ شروع میشه!)"}
    ]}
  ],

  CLOZE_QUESTIONS: [
    { id:"npcl1", tier:1, topic:"Grundlagen & Zeichenregeln", deBefore:"Ein Netzplan wird auf einem DIN-A4-Blatt im ", deAfter:" (Landscape) und in einer Zeile abgebildet.", faHint:"جهت کاغذ A4 برای رسم Netzplan؟ (افقی)", answer:"Querformat", accept:["querformat","landscape"], bank:["Querformat","Hochformat","Dreiecksformat","Quadrat"], faExp:"همیشه افقی (Querformat) تا کل نمودار در یک ردیف جا بشه." },
    { id:"npcl2", tier:1, topic:"Grundlagen & Zeichenregeln", deBefore:"Verbindungslinien zwischen den Vorgangsknoten werden im Netzplan ausschließlich ", deAfter:" eingezeichnet.", faHint:"خطوط اتصال فقط از کجای جعبه‌ها وصل میشن؟ (از طرفین)", answer:"seitlich", accept:["seitlich"], bank:["seitlich","von oben","von unten","diagonal"], faExp:"خط فقط از طرفین (سمت راست به سمت چپ جعبه بعد) وصل میشه!" },
    { id:"npcl3", tier:1, topic:"Vorwärts- & Rückwärtsrechnung", deBefore:"Bei der Vorwärtsrechnung (links nach rechts) berechnet man den FEZ mit der Formel FEZ = FAZ + ", deAfter:".", faHint:"در محاسبه FEZ چی به FAZ اضافه میشه؟ (مدت = D)", answer:"D", accept:["d","dauer"], bank:["D","GP","FP","SEZ"], faExp:"FEZ = FAZ + D (Dauer)." },
    { id:"npcl4", tier:1, topic:"Vorwärts- & Rückwärtsrechnung", deBefore:"Bei der Zusammenführung mehrerer Vorgänger in der Vorwärtsrechnung wird immer der ", deAfter:" FEZ-Wert übernommen.", faHint:"در رفت، بین چند FEZ کدوم انتخاب میشه؟ (بزرگ‌تره)", answer:"größere", accept:["größere","groessere","größte","groesste","maximale"], bank:["größere","kleinere","mittlere","negative"], faExp:"در رفت (چپ به راست) = بزرگ‌ترین (Max)!" },
    { id:"npcl5", tier:1, topic:"Vorwärts- & Rückwärtsrechnung", deBefore:"Bei der Rückwärtsrechnung (rechts nach links) berechnet man den SAZ mit der Formel SAZ = SEZ − ", deAfter:".", faHint:"در محاسبه برگشت، چی از SEZ کم میشه؟", answer:"D", accept:["d","dauer"], bank:["D","FAZ","GP","FP"], faExp:"SAZ = SEZ − D." },
    { id:"npcl6", tier:1, topic:"Vorwärts- & Rückwärtsrechnung", deBefore:"Bei der Zusammenführung mehrerer Nachfolger in der Rückwärtsrechnung wird immer der ", deAfter:" SAZ-Wert übernommen.", faHint:"در برگشت، بین چند SAZ کدوم انتخاب میشه؟ (کوچک‌تره)", answer:"kleinere", accept:["kleinere","kleinste","minimale"], bank:["kleinere","größere","doppelte","höchste"], faExp:"در برگشت (راست به چپ) = کوچک‌ترین (Min)!" },
    { id:"npcl7", tier:1, topic:"Vorwärts- & Rückwärtsrechnung", deBefore:"Zur Selbstkontrolle muss beim allerersten Startvorgang (FAZ = 0) am Ende der Rückwärtsrechnung SAZ = ", deAfter:" herauskommen.", faHint:"تست سلامت محاسبه برگشت: SAZ کار اول باید چند بشه؟", answer:"0", accept:["0","null"], bank:["0","1","D","FEZ"], faExp:"اگه روی کار اول SAZ=0 درنیاد، قطعاً یه جای محاسبه اشتباه شده!" },
    { id:"npcl8", tier:1, topic:"Puffer & Kritischer Pfad", deBefore:"Die Abkürzung GP im Netzplan steht für ", deAfter:" (SAZ − FAZ).", faHint:"کلمه کامل آلمانی GP چیه؟ (یادت باشه Gesamtpunkte غلطه!)", answer:"Gesamtpuffer", accept:["gesamtpuffer"], bank:["Gesamtpuffer","Gesamtpunkte","Grundplan","Gesamtprojekt"], faExp:"GP = Gesamtpuffer!" },
    { id:"npcl9", tier:1, topic:"Puffer & Kritischer Pfad", deBefore:"Die Abkürzung FP im Netzplan steht für ", deAfter:" Puffer.", faHint:"کلمه کامل آلمانی F در FP چیه؟ (آزاد)", answer:"Freier", accept:["freier","freier puffer","freien"], bank:["Freier","Fester","Früher","Falscher"], faExp:"FP = Freier Puffer!" },
    { id:"npcl10", tier:1, topic:"Puffer & Kritischer Pfad", deBefore:"Der Pfad von Start bis Ende, auf dem alle Vorgänge GP = 0 haben, heißt ", deAfter:" Pfad.", faHint:"اسم مسیر بدون پوفر (GP=0) چیه؟", answer:"kritischer", accept:["kritischer","kritische","kritischen"], bank:["kritischer","paralleler","freier","kürzester"], faExp:"Kritischer Pfad = کل کارهایش GP=0 دارند." },
    { id:"npcl11", tier:1, topic:"Puffer & Kritischer Pfad", deBefore:"Der Gesamtpuffer wird mit GP = SAZ − ", deAfter:" (oder SEZ − FEZ) berechnet.", faHint:"در فرمول GP = SAZ − ؟", answer:"FAZ", accept:["faz"], bank:["FAZ","FEZ","SEZ","D"], faExp:"GP = SAZ − FAZ = SEZ − FEZ." },
    { id:"npcl12", tier:1, topic:"Puffer & Kritischer Pfad", deBefore:"Der Freie Puffer wird mit FP = min(FAZ der Nachfolger) − ", deAfter:" des aktuellen Vorgangs berechnet.", faHint:"در فرمول FP، چی از FAZ بعدی کم میشه؟", answer:"FEZ", accept:["fez"], bank:["FEZ","SAZ","SEZ","FAZ"], faExp:"FP = min(FAZ_Nachfolger) − FEZ_aktuell." },
    { id:"npcl13", tier:1, topic:"Übung 1 (Heft)", deBefore:"In Übung 1 beträgt die Gesamtprojektdauer auf dem kritischen Pfad (A-B-C-F-G) genau ", deAfter:".", faHint:"کل مدت زمان Übung 1 چقدر بود؟", answer:"18", accept:["18"], bank:["15","18","19","21"], faExp:"A(2)+B(4)+C(3)+F(4)+G(5) = 18." },
    { id:"npcl14", tier:1, topic:"Übung 2 (Heft)", deBefore:"In Übung 2 beträgt die Gesamtprojektdauer auf dem kritischen Pfad (A-B-C-E-G-H) genau ", deAfter:".", faHint:"کل مدت زمان Übung 2 چقدر بود؟", answer:"19", accept:["19"], bank:["14","18","19","22"], faExp:"A(3)+B(5)+C(3)+E(3)+G(3)+H(2) = 19." },
    { id:"npcl15", tier:1, topic:"Übung 2 (Heft)", deBefore:"In Übung 2 hat Vorgang D einen Gesamtpuffer von 5, aber einen Freien Puffer von ", deAfter:", weil F direkt bei 5 startet.", faHint:"مقدار FP برای گره D در Übung 2؟", answer:"0", accept:["0","null"], bank:["0","2","5","8"], faExp:"FAZ(F)=5 و FEZ(D)=5 ➔ FP = 5 − 5 = 0!" },
    { id:"npcl16", tier:2, topic:"Puffer & Kritischer Pfad", deBefore:"Wenn ein Vorgang mit GP = 4 sich um 6 Tage verzögert, verschiebt sich das Projektende um genau ", deAfter:" Tage.", faHint:"اگر کاری با GP=4 به اندازه ۶ روز تأخیر بخوره، کل پروژه چند روز دیر میشه؟", answer:"2", accept:["2","zwei"], bank:["0","2","4","6"], faExp:"6 − 4 = 2 روز تأخیر در پایان کل پروژه!" },
    // 2 NEW Cloze Questions for Übung 3 (npcl17..npcl18)
    { id:"npcl17", tier:1, topic:"Übung 3 (Prüfungs-Endboss)", deBefore:"In Übung 3 (Prüfungs-Endboss) beträgt die minimale Gesamtprojektdauer auf dem kritischen Pfad (A-B-E-G-H) genau ", deAfter:".", faHint:"مدت کل پروژه در Übung 3 (مسیر A-B-E-G-H) چقدر است؟", answer:"18", accept:["18"], bank:["14","15","18","20"], faExp:"A(2) + B(5) + E(5) + G(4) + H(2) = 18." },
    { id:"npcl18", tier:1, topic:"Übung 3 (Prüfungs-Endboss)", deBefore:"In Übung 3 hat Vorgang D (FEZ = 6, Nachfolger F mit FAZ = 7) einen Gesamtpuffer von 4 und einen Freien Puffer von genau ", deAfter:".", faHint:"مقدار Freier Puffer برای گره D در Übung 3 چقدر است؟ (7 − 6)", answer:"1", accept:["1","eins"], bank:["0","1","3","4"], faExp:"FP(D) = FAZ(F) − FEZ(D) = 7 − 6 = 1 (در حالی که GP = 4 است ➔ نمونه کلاسیک 0 < FP < GP!)." }
  ],

  OPEN_QUESTIONS: [
    { id:"npop1", tier:1, topic:"Grundlagen & Zeichenregeln", pts:4,
      deQ:"Nennen Sie die vier Vorgaben zur formal korrekten Erstellung eines Netzplans (LF02) und erklären Sie die Abkürzungen FAZ, FEZ, SAZ, SEZ, GP und FP!",
      faQ:"۴ قانون رسم Netzplan (صفحه ۱ دفترت) و معنی کامل هر ۶ مخفف را بنویس!",
      deModel:"• 4 Vorgaben (+2 Pkt.): 1. DIN-A4-Blatt im Querformat, 2. Kompletter Netzplan in einer Zeile, 3. Parallele Arbeitspakete mit genügend Abstand, 4. Verbindungslinien nur seitlich einzeichnen.\n• 6 Abkürzungen (+2 Pkt.): FAZ = Frühester Anfangszeitpunkt, FEZ = Frühester Endzeitpunkt, SAZ = Spätester Anfangszeitpunkt, SEZ = Spätester Endzeitpunkt, GP = Gesamtpuffer, FP = Freier Puffer.",
      faModel:"۴ قانون: A4 افقی، یک ردیف پیوسته، فاصله کافی کارهای موازی، خط اتصال فقط از طرفین. ۶ مخفف: FAZ، FEZ، SAZ، SEZ، GP (Gesamtpuffer)، FP (Freier Puffer)." },
    { id:"npop2", tier:1, topic:"Vorwärts- & Rückwärtsrechnung", pts:6,
      deQ:"Beschreiben Sie Schritt für Schritt die Vorwärtsrechnung und die Rückwärtsrechnung im Netzplan – inklusive der Regeln bei Zusammenführungen/Verzweigungen!",
      faQ:"محاسبه رفت (Vorwärtsrechnung) و برگشت (Rückwärtsrechnung) را گام‌به‌گام با قانون Max/Min توضیح بده!",
      deModel:"• Vorwärtsrechnung (links → rechts, +3 Pkt.): Startknoten beginnt mit FAZ = 0; für jeden Knoten gilt FEZ = FAZ + D; FEZ wird als nächster FAZ übertragen; bei Zusammenführung mehrerer Vorgänger wird der GRÖSSTE FEZ-Wert (Maximum) übernommen.\n• Rückwärtsrechnung (rechts → links, +3 Pkt.): Beim Endknoten wird SEZ = FEZ gesetzt; für jeden Knoten gilt SAZ = SEZ − D; SAZ wird als vorheriger SEZ übertragen; bei mehreren Nachfolgern wird der KLEINSTE SAZ-Wert (Minimum) übernommen. Kontrollprobe: Am Startknoten muss SAZ = 0 stehen!",
      faModel:"رفت: شروع FAZ=0، جمع (+D)، در تلاقی چند پیش‌نیاز ➔ بزرگ‌ترین FEZ (Max). برگشت: پایان SEZ=FEZ، تفریق (−D)، در انشعاب به چند بعدی ➔ کوچک‌ترین SAZ (Min). تست صحت: در شروع SAZ=0." },
    { id:"npop3", tier:1, topic:"Puffer & Kritischer Pfad", pts:6,
      deQ:"Erklären Sie den Unterschied zwischen Gesamtpuffer (GP) und Freiem Puffer (FP) mit Formeln und definieren Sie den „Kritischen Pfad“!",
      faQ:"تفاوت GP و FP رو با فرمول بنویس و مسیر بحرانی (Kritischer Pfad) رو تعریف کن!",
      deModel:"• Gesamtpuffer (GP = SAZ − FAZ oder SEZ − FEZ, +2 Pkt.): Maximale Verschiebung eines Vorgangs, ohne das Gesamtprojektende zu verzögern.\n• Freier Puffer (FP = min(FAZ der Nachfolger) − FEZ, +2 Pkt.): Maximale Verschiebung eines Vorgangs, ohne den frühesten Beginn (FAZ) eines direkten Nachfolgers zu verschieben. Immer gilt 0 ≤ FP ≤ GP.\n• Kritischer Pfad (+2 Pkt.): Der durchgehende Weg von Start bis Ende, auf dem alle Vorgänge GP = 0 (und FP = 0) haben; jede Verzögerung hier verschiebt das Projektende unmittelbar.",
      faModel:"GP = SAZ−FAZ (حداکثر تأخیر بدون تغییر پایان کل پروژه) | FP = min(FAZ بعدی)−FEZ (حداکثر تأخیر بدون جابه‌جایی FAZ بعدی) | مسیر بحرانی = مسیر پیوسته با GP=0 که هر تأخیری روی آن کل پروژه را عقب می‌اندازد." },
    { id:"npop4", tier:1, topic:"Übung 1 (Heft)", pts:8,
      deQ:"[Vollständige Rechenaufgabe – Übung 1] Berechnen Sie für alle Vorgänge (A:2, B:4←A, C:3←B, D:2←B, E:1←C,D, F:4←C, G:5←F,E) FAZ, FEZ, SAZ, SEZ, GP, FP und benennen Sie den kritischen Pfad!",
      faQ:"[تمرین کامل ۱ روی کاغذ یا در آزمایشگاه Netzplan!] کل جدول Übung 1 رو بدون نگاه کردن به دفترت حل کن و با پاسخ نمونه چک کن!",
      deModel:"• A (D=2): FAZ=0, FEZ=2, SAZ=0, SEZ=2, GP=0, FP=0\n• B (D=4): FAZ=2, FEZ=6, SAZ=2, SEZ=6, GP=0, FP=0\n• C (D=3): FAZ=6, FEZ=9, SAZ=6, SEZ=9, GP=0, FP=0\n• D (D=2): FAZ=6, FEZ=8, SAZ=10, SEZ=12, GP=4, FP=1\n• E (D=1): FAZ=9, FEZ=10, SAZ=12, SEZ=13, GP=3, FP=3\n• F (D=4): FAZ=9, FEZ=13, SAZ=9, SEZ=13, GP=0, FP=0\n• G (D=5): FAZ=13, FEZ=18, SAZ=13, SEZ=18, GP=0, FP=0\n→ Kritischer Pfad: A − B − C − F − G | Gesamtdauer: 18.",
      faModel:"روی کاغذ افقی یا داخل تب «🕸️ آزمایشگاه Netzplan» حل کن و چک کن: مسیر بحرانی A-B-C-F-G (مدت ۱۸) | D دارای GP=4, FP=1 | E دارای GP=3, FP=3." },
    { id:"npop5", tier:1, topic:"Übung 2 (Heft)", pts:8,
      deQ:"[Vollständige Rechenaufgabe – Übung 2] Berechnen Sie alle Werte für A:3, B:5←A, D:2←A, C:3←B, E:3←C,D, F:4←D, G:3←E,F, H:2←G und benennen Sie den kritischen Pfad!",
      faQ:"[تمرین کامل ۲ روی کاغذ یا در آزمایشگاه Netzplan!] کل جدول Übung 2 رو حل کن و چک کن!",
      deModel:"• A (D=3): 0–3 | 0–3 | GP=0, FP=0\n• B (D=5): 3–8 | 3–8 | GP=0, FP=0\n• D (D=2): 3–5 | 8–10 | GP=5, FP=0\n• C (D=3): 8–11 | 8–11 | GP=0, FP=0\n• E (D=3): 11–14 | 11–14 | GP=0, FP=0\n• F (D=4): 5–9 | 10–14 | GP=5, FP=5\n• G (D=3): 14–17 | 14–17 | GP=0, FP=0\n• H (D=2): 17–19 | 17–19 | GP=0, FP=0\n→ Kritischer Pfad: A − B − C − E − G − H | Gesamtdauer: 19.",
      faModel:"نکته طلایی: برای D در برگشت min(11,10)=10 و برای FP می‌شود min(11,5)−5 = 0! مسیر بحرانی: A-B-C-E-G-H (مدت ۱۹)." },
    { id:"npop6", tier:1, topic:"IHK AP1 Praxis & Rechnen", pts:6,
      deQ:"[IHK AP1 Klassiker – Verzögerungen] Ein IT-Projekt (Dauer 20 Tage) hat Vorgang M (GP = 3, FP = 1) und Vorgang K (auf dem kritischen Pfad). Prüfen Sie drei Fälle: a) M verzögert sich um 2 Tage, b) M verzögert sich um 5 Tage, c) K verzögert sich um 2 Tage!",
      faQ:"[سوال پرتکرار AP1 — تحلیل تأخیر] یک پروژه ۲۰ روزه با کار M (GP=3, FP=1) و کار بحرانی K داریم. هر ۳ حالت تأخیر را تحلیل کن!",
      deModel:"• Fall a) M +2 Tage (+2 Pkt.): 2 > FP (1), also verschiebt sich der früheste Start (FAZ) des Nachfolgers um 1 Tag. Da 2 ≤ GP (3), bleibt das Projektende unverändert bei 20 Tagen.\n• Fall b) M +5 Tage (+2 Pkt.): 5 > GP (3), also verschiebt sich das Projektende um 5 − 3 = 2 Tage auf neu 22 Tage (und M wird kritisch!).\n• Fall c) K +2 Tage (+2 Pkt.): K liegt auf dem kritischen Pfad (GP = 0) → Projektende verschiebt sich unmittelbar um 2 Tage auf neu 22 Tage.",
      faModel:"الف) M +2 روز: کار بعدی ۱ روز عقب میفته (2−1)، ولی کل پروژه ثابت (20) چون 2≤3.\nب) M +5 روز: از GP=3 عبور کرد ➔ کل پروژه 2 روز (5−3) دیر میشه = 22!\nج) K +2 روز: بحرانی بود (GP=0) ➔ کل پروژه فوری 2 روز دیر میشه = 22!" },
    { id:"npop7", tier:2, topic:"IHK AP1 Praxis & Rechnen", pts:8,
      deQ:"[Neues IHK-Übungsprojekt „Client-Rollout Stadtverwaltung Trier“] Vorgänge: A (Bedarf, 2), B (Beschaffung, 6←A), C (Image-Bau, 4←A), D (Installation, 3←B,C), E (Schulung vorbereiten, 2←C), F (Übergabe, 1←D,E). Erstellen und berechnen Sie den Netzplan!",
      faQ:"[تمرین جدید شبیه امتحان واقعی!] پروژه «نصب سیستم‌های جدید در شهرداری تریر» رو از صفر حل کن (توی آزمایشگاه Netzplan هم آماده هست!).",
      deModel:"• A (2): 0–2 | 0–2 | GP=0, FP=0\n• B (6): 2–8 | 2–8 | GP=0, FP=0\n• C (4): 2–6 | 4–8 | GP=2, FP=0 (Nachfolger D: FAZ 8/SAZ 8, E: FAZ 6/SAZ 9 → SEZ=min(8,9)=8, FP=min(8,6)−6=0!)\n• D (3): 8–11 | 8–11 | GP=0, FP=0\n• E (2): 6–8 | 9–11 | GP=3, FP=3 (Nachfolger F: FAZ 11/SAZ 11)\n• F (1): 11–12 | 11–12 | GP=0, FP=0\n→ Kritischer Pfad: A − B − D − F | Gesamtdauer: 12 Tage!",
      faModel:"روی C دقت کن که مثل D در Übung 2 دوباره GP=2 ولی FP=0 میشه! مسیر بحرانی: A-B-D-F (۱۲ روز)." },
    { id:"npop8", tier:2, topic:"IHK AP1 Praxis & Rechnen", pts:4,
      deQ:"Vergleichen Sie Netzplan und Gantt-Diagramm (Balkendiagramm) im IT-Projektmanagement (je 1 Vorteil & 1 Nachteil)!",
      faQ:"مقایسه Netzplan با نمودار Gantt (هر کدوم ۱ مزیت و ۱ عیب) رو بنویس!",
      deModel:"• Netzplan: Vorteil = exakte Berechnung von Abhängigkeiten, Puffern (GP/FP) und kritischem Pfad | Nachteil = bei großen Projekten schnell unübersichtlich, keine direkte Kalender-Zeitachse.\n• Gantt-Diagramm: Vorteil = sehr anschauliche Zeitachse (Tage/Kalenderwochen) für Kunden und Management | Nachteil = Pufferzeiten und komplexe Abhängigkeiten sind weniger exakt ersichtlich.",
      faModel:"Netzplan عالی برای محاسبه دقیق وابستگی‌ها، پوفرها و مسیر بحرانی (ولی در پروژه‌های بزرگ شلوغ) | Gantt عالی برای نمایش تقویمی و خوانا برای مدیرها." },
    { id:"npop9", tier:1, topic:"Übung 3 (Prüfungs-Endboss)", pts:10,
      deQ:"[Vollständige Rechenaufgabe – Übung 3 Prüfungs-Endboss] Berechnen Sie für A:2 (—), B:5 (←A), C:2 (←A), D:2 (←C), E:5 (←B), F:2 (←B,D), G:4 (←E,F), H:2 (←G) sämtliche FAZ, FEZ, SAZ, SEZ, GP, FP sowie Gesamtdauer und kritischen Pfad – und ordnen Sie alle 4 Puffer-Typen zu!",
      faQ:"[تمرین کامل ۳ — غول آخر امتحان!] کل جدول Übung 3 را از صفر (روی کاغذ یا در آزمایشگاه Netzplan) حل کن و هر ۴ نوع پوفر را مشخص کن!",
      deModel:"• A (D=2): 0–2 | 0–2 | GP=0, FP=0 (kritisch)\n• B (D=5): 2–7 | 2–7 | GP=0, FP=0 (kritisch)\n• C (D=2): 2–4 | 6–8 | GP=4, FP=0 (Typ 2: GP > 0, FP = 0)\n• D (D=2): 4–6 | 8–10 | GP=4, FP=1 (Typ 3: 0 < FP < GP)\n• E (D=5): 7–12 | 7–12 | GP=0, FP=0 (kritisch)\n• F (D=2): 7–9 | 10–12 | GP=3, FP=3 (Typ 4: GP = FP > 0)\n• G (D=4): 12–16 | 12–16 | GP=0, FP=0 (kritisch)\n• H (D=2): 16–18 | 16–18 | GP=0, FP=0 (kritisch)\n→ Kritischer Pfad: A − B − E − G − H | Gesamtdauer: 18.",
      faModel:"مسیر بحرانی: A-B-E-G-H (مدت کل ۱۸) | هر ۴ نوع پوفر یکجا: بحرانی (0|0)، C دارای GP=4 و FP=0، D دارای GP=4 و FP=1، و F دارای GP=3 و FP=3!" }
  ],

  FLASHCARDS: [
    {id:"npfc1", tier:1, de:"FAZ (Frühester Anfangszeitpunkt)", fa:"زودترین زمان شروع کار", tip:"بالا چپ بیرون جعبه! برای کار اول = 0 | در تلاقی چند کار: بزرگ‌ترین FEZ (Max)."},
    {id:"npfc2", tier:1, de:"FEZ (Frühester Endzeitpunkt)", fa:"زودترین زمان پایان کار", tip:"بالا راست بیرون جعبه! فرمول: FEZ = FAZ + D."},
    {id:"npfc3", tier:1, de:"SEZ (Spätester Endzeitpunkt)", fa:"دیرترین زمان پایان کار", tip:"پایین راست بیرون جعبه! برای کار آخر SEZ = FEZ | در برگشت چند کار: کوچک‌ترین SAZ (Min)."},
    {id:"npfc4", tier:1, de:"SAZ (Spätester Anfangszeitpunkt)", fa:"دیرترین زمان شروع کار", tip:"پایین چپ بیرون جعبه! فرمول: SAZ = SEZ − D. تست صحت: کار اول باید SAZ = 0 بشه!"},
    {id:"npfc5", tier:1, de:"GP (Gesamtpuffer)", fa:"پوفر کل", tip:"فرمول: GP = SAZ − FAZ (یا SEZ − FEZ). حداکثر تأخیر بدون عقب انداختن پایان کل پروژه!"},
    {id:"npfc6", tier:1, de:"FP (Freier Puffer)", fa:"پوفر آزاد", tip:"فرمول: FP = min(FAZ کارهای بعدی) − FEZ فعلی. حداکثر تأخیر بدون تغییر FAZ کار بعدی!"},
    {id:"npfc7", tier:1, de:"Kritischer Pfad", fa:"مسیر بحرانی", tip:"مسیر پیوسته از شروع تا پایان که همه کارهایش GP = 0 دارند (زمان‌برترین مسیر!)."},
    {id:"npfc8", tier:1, de:"Vorwärtsrechnung (Max-Regel)", fa:"محاسبه رفت (چپ به راست)", tip:"FEZ = FAZ + D | هر جا چند فلش وارد یک جعبه شدن ➔ بزرگ‌ترین FEZ (MAX)!"},
    {id:"npfc9", tier:1, de:"Rückwärtsrechnung (Min-Regel)", fa:"محاسبه برگشت (راست به چپ)", tip:"SAZ = SEZ − D | هر جا از یک جعبه چند فلش خارج شدن ➔ در برگشت کوچک‌ترین SAZ (MIN)!"},
    {id:"npfc10", tier:1, de:"4 Vorgaben zum Zeichnen (LF02)", fa:"۴ قانون رسم Netzplan", tip:"۱. A4 Querformat ۲. کل نمودار در ۱ ردیف ۳. فاصله کافی کارهای موازی ۴. خط اتصال فقط از طرفین!"},
    {id:"npfc11", tier:1, de:"Kontrollprobe 1: SAZ = 0", fa:"تست صحت اول سر جلسه", tip:"وقتی برگشت رو تموم کردی و رسیدی به گره A، حتماً باید SAZ = 0 دربیاد!"},
    {id:"npfc12", tier:1, de:"Kontrollprobe 2: 0 ≤ FP ≤ GP", fa:"تست صحت دوم سر جلسه", tip:"هیچ‌وقت FP از GP بزرگ‌تر نمیشه و هیچ پوفری منفی نمیشه!"},
    {id:"npfc13", tier:1, de:"Verzögerung auf Kritischem Pfad", fa:"تأخیر روی مسیر بحرانی", tip:"چون GP = 0 هست، هر X روز تأخیر دقیقاً X روز پایان کل پروژه را عقب می‌اندازد!"},
    {id:"npfc14", tier:1, de:"Verzögerung > GP", fa:"تأخیر بیشتر از پوفر کل", tip:"پایان کل پروژه به اندازه (تأخیر − GP) روز عقب می‌افتد و مسیر بحرانی ممکنه عوض بشه!"},
    {id:"npfc15", tier:1, de:"FP < Verzögerung ≤ GP", fa:"تأخیر بین FP و GP", tip:"شروع زودترین کار بعدی (FAZ) به اندازه (تأخیر − FP) عقب میفته، ولی پایان کل پروژه ثابت می‌مونه!"},
    {id:"npfc16", tier:1, de:"Mehrere kritische Pfade", fa:"چند مسیر بحرانی همزمان", tip:"کاملاً ممکنه! وقتی دو شاخه موازی دقیقاً هم‌زمان و بیشترین طول زمانی رو داشته باشن."},
    {id:"npfc17", tier:1, de:"Übung 1 (Heft-Referenz)", fa:"مرجع تمرین ۱ دفترت", tip:"مسیر بحرانی: A-B-C-F-G (مدت ۱۸) | D: GP=4, FP=1 | E: GP=3, FP=3."},
    {id:"npfc18", tier:1, de:"Übung 2 (Heft-Referenz)", fa:"مرجع تمرین ۲ دفترت", tip:"مسیر بحرانی: A-B-C-E-G-H (مدت ۱۹) | D: GP=5, FP=0 | F: GP=5, FP=5."},
    {id:"npfc19", tier:2, de:"Endknoten im Netzplan", fa:"آخرین کار در Netzplan", tip:"همیشه SEZ = FEZ و GP = 0 و FP = 0 (چون کار بعدی ندارد)."},
    {id:"npfc20", tier:2, de:"Netzplan vs. Gantt-Diagramm", fa:"مقایسه Netzplan و Gantt", tip:"Netzplan برای وابستگی‌ها/پوفر/مسیر بحرانی؛ Gantt برای نمایش میله‌ای تقویمی (هفته‌ها/روزها)."},
    {id:"npfc21", tier:1, de:"5 Regeln Netzplan (Stefan Schmitz)", fa:"هر ۵ قانون رسم و محاسبه LF02", tip:"۱. DIN-A4 افقی ۲. یک ردیف ۳. فاصله کافی موازی‌ها ۴. خطوط فقط seitlich ۵. رفت = Max FEZ / برگشت = Min SAZ!"},
    {id:"npfc22", tier:1, de:"Übung 3 (Endboss – 4 Puffer-Typen)", fa:"مرجع تمرین ۳ (غول آخر امتحان)", tip:"مسیر بحرانی: A-B-E-G-H (کل ۱۸) | C: GP=4, FP=0 | D: GP=4, FP=1 | F: GP=3, FP=3 (هر ۴ نوع پوفر!)."}
  ],

  // REAL PROCEDURAL NETZPLAN DAG SOLVER (WITH CLEAN Vorgangsliste TABLE!)
  generateQuestion: function(mode) {
    const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

    const d = { A:randInt(2,5), B:randInt(3,8), C:randInt(2,9), D:randInt(3,8), E:randInt(2,7), F:randInt(2,5) };
    if (d.B === d.C) d.C += 2;
    if (d.D === d.E) d.D += 2;

    const FAZ = {}, FEZ = {}, SAZ = {}, SEZ = {}, GP = {}, FP = {};
    FAZ.A = 0; FEZ.A = d.A;
    FAZ.B = FEZ.A; FEZ.B = FAZ.B + d.B;
    FAZ.C = FEZ.A; FEZ.C = FAZ.C + d.C;
    FAZ.D = FEZ.B; FEZ.D = FAZ.D + d.D;
    FAZ.E = Math.max(FEZ.B, FEZ.C); FEZ.E = FAZ.E + d.E;
    FAZ.F = Math.max(FEZ.D, FEZ.E); FEZ.F = FAZ.F + d.F;

    SEZ.F = FEZ.F; SAZ.F = SEZ.F - d.F;
    SEZ.D = SAZ.F; SAZ.D = SEZ.D - d.D;
    SEZ.E = SAZ.F; SAZ.E = SEZ.E - d.E;
    SEZ.C = SAZ.E; SAZ.C = SEZ.C - d.C;
    SEZ.B = Math.min(SAZ.D, SAZ.E); SAZ.B = SEZ.B - d.B;
    SEZ.A = Math.min(SAZ.B, SAZ.C); SAZ.A = SEZ.A - d.A;

    ["A","B","C","D","E","F"].forEach(k => { GP[k] = SAZ[k] - FAZ[k]; });
    FP.A = Math.min(FAZ.B, FAZ.C) - FEZ.A;
    FP.B = Math.min(FAZ.D, FAZ.E) - FEZ.B;
    FP.C = FAZ.E - FEZ.C;
    FP.D = FAZ.F - FEZ.D;
    FP.E = FAZ.F - FEZ.E;
    FP.F = 0;

    const projTable = {
      headers: ["Vorgang", "Dauer (Tage)", "Vorgänger"],
      rows: [["A", String(d.A), "—"], ["B", String(d.B), "A"], ["C", String(d.C), "A"], ["D", String(d.D), "B"], ["E", String(d.E), "B, C"], ["F", String(d.F), "D, E"]]
    };

    const makeUniqueNums = (corr, cands) => {
      const s = new Set([corr]);
      cands.forEach(x => { if (x >= 0 && Number.isFinite(x)) s.add(x); });
      let step = 1;
      while (s.size < 4) { s.add(corr + step); step++; }
      return shuffle([...s].slice(0, 4));
    };

    const qt = pick(["total", "maxE", "minB", "buffer", "delay"]);

    if (qt === "total") {
      const corr = FEZ.F;
      const sumAll = d.A+d.B+d.C+d.D+d.E+d.F;
      const alt1 = d.A + Math.min(d.B, d.C) + Math.min(d.D, d.E) + d.F;
      const vals = makeUniqueNums(corr, [sumAll, alt1, corr + 3, Math.max(1, corr - 2)]);
      const opts = vals.map(v => ({ de:`${v} Arbeitstage (FEZ von F = ${v})`, fa:`${v} روز کاری (مدت کل پروژه = ${v})` }));
      return {
        id:"inf_np_"+Math.random().toString(36).slice(2,9), topic:"Netzplan-Gesamtdauer (Rechnen)",
        deQ:"[Netzplan-Generator] Berechnen Sie anhand der Vorgangsliste die minimale Gesamtprojektdauer (FEZ von Vorgang F)!",
        deTable: projTable,
        faQ:"[محاسبه کل مدت پروژه] از روی جدول بالا، کمترین زمان پایان کل پروژه (FEZ گره F) چنده؟",
        options:opts, ans:vals.indexOf(corr),
        deExp:`A(0–${FEZ.A}) → B(${FAZ.B}–${FEZ.B}), C(${FAZ.C}–${FEZ.C}) → D(${FAZ.D}–${FEZ.D}), E(max(${FEZ.B},${FEZ.C})=${FAZ.E} bis ${FEZ.E}) → F(max(${FEZ.D},${FEZ.E})=${FAZ.F} bis ${FEZ.F}).`,
        faExp:`مسیرها رو حساب کن: D تموم میشه روی <strong>${FEZ.D}</strong> و E تموم میشه روی <strong>${FEZ.E}</strong> ➔ بزرگ‌تره میشه <code>FAZ(F) = ${FAZ.F}</code> + مدت F (${d.F}) = <strong>${FEZ.F} روز</strong>!`,
        trapNote:"هرگز کل عددهای D رو با هم جمع نزن (چون کارها موازی‌اند)! فقط طولانی‌ترین مسیر رو حساب کن.",
        hook:"در هر تلاقی رفت (E و F): همیشه بزرگ‌ترین FEZ (Max)!"
      };
    }

    if (qt === "maxE") {
      const minE = Math.min(FEZ.B, FEZ.C);
      const raw = [
        { de:`FAZ = ${FAZ.E}, FEZ = ${FEZ.E}`, fa:`FAZ = ${FAZ.E} و FEZ = ${FEZ.E}`, ok:true },
        { de:`FAZ = ${minE}, FEZ = ${minE + d.E}`, fa:`FAZ = ${minE} و FEZ = ${minE + d.E}`, ok:false },
        { de:`FAZ = ${FEZ.B + FEZ.C}, FEZ = ${FEZ.B + FEZ.C + d.E}`, fa:`FAZ = ${FEZ.B + FEZ.C} و FEZ = ${FEZ.B + FEZ.C + d.E}`, ok:false },
        { de:`FAZ = ${FAZ.E}, FEZ = ${Math.max(0, FAZ.E - d.E)}`, fa:`FAZ = ${FAZ.E} و FEZ = ${Math.max(0, FAZ.E - d.E)}`, ok:false }
      ];
      const sh = shuffle(raw);
      return {
        id:"inf_np_"+Math.random().toString(36).slice(2,9), topic:"Vorwärtsrechnung (Max-Regel)",
        deQ:`[Vorwärtsrechnung] In Vorgang E (D = ${d.E}) treffen die Vorgänger B (FEZ = ${FEZ.B}) und C (FEZ = ${FEZ.C}) zusammen. Wie lauten FAZ und FEZ von E?`,
        faQ:`[محاسبه رفت — قانون Max] به کار E (مدت ${d.E}) دو پیش‌نیاز B (با FEZ=${FEZ.B}) و C (با FEZ=${FEZ.C}) وارد میشن. FAZ و FEZ کار E چنده؟`,
        options:sh.map(x=>({de:x.de,fa:x.fa})), ans:sh.findIndex(x=>x.ok),
        deExp:`Zusammenführung vorwärts = Maximum! FAZ(E) = max(${FEZ.B}, ${FEZ.C}) = ${FAZ.E}; FEZ(E) = ${FAZ.E} + ${d.E} = ${FEZ.E}.`,
        faExp:`توی رفت همیشه <strong>بزرگ‌تره</strong> یعنی <strong>${FAZ.E}</strong> رو برمی‌داریم و با مدت E (${d.E}) جمع می‌کنیم ➔ FEZ = <strong>${FEZ.E}</strong>!`,
        trapNote:"نه کوچک‌تره رو بردار و نه با هم جمعشون کن — فقط MAX!",
        hook:"رفت (چپ ➔ راست) = MAX، بعد + D!"
      };
    }

    if (qt === "minB") {
      const maxB = Math.max(SAZ.D, SAZ.E);
      const altSEZ = SAZ.D === SAZ.E ? SEZ.B + 2 : maxB;
      const raw = [
        { de:`SEZ = ${SEZ.B}, SAZ = ${SAZ.B}`, fa:`SEZ = ${SEZ.B} و SAZ = ${SAZ.B}`, ok:true },
        { de:`SEZ = ${altSEZ}, SAZ = ${altSEZ - d.B}`, fa:`SEZ = ${altSEZ} و SAZ = ${altSEZ - d.B}`, ok:false },
        { de:`SEZ = ${SEZ.B}, SAZ = ${SEZ.B + d.B}`, fa:`SEZ = ${SEZ.B} و SAZ = ${SEZ.B + d.B}`, ok:false },
        { de:`SEZ = ${SAZ.D + SAZ.E}, SAZ = ${SAZ.D + SAZ.E - d.B}`, fa:`SEZ = ${SAZ.D + SAZ.E} و SAZ = ${SAZ.D + SAZ.E - d.B}`, ok:false }
      ];
      const sh = shuffle(raw);
      return {
        id:"inf_np_"+Math.random().toString(36).slice(2,9), topic:"Rückwärtsrechnung (Min-Regel)",
        deQ:`[Rückwärtsrechnung] Vorgang B (D = ${d.B}) hat zwei Nachfolger: D (SAZ = ${SAZ.D}) und E (SAZ = ${SAZ.E}). Wie lauten SEZ und SAZ von B?`,
        faQ:`[محاسبه برگشت — قانون Min] کار B (مدت ${d.B}) دو کار بعدی داره: D (با SAZ=${SAZ.D}) و E (با SAZ=${SAZ.E}). مقادیر SEZ و SAZ کار B چنده؟`,
        options:sh.map(x=>({de:x.de,fa:x.fa})), ans:sh.findIndex(x=>x.ok),
        deExp:`Rückwärts bei mehreren Nachfolgern = Minimum! SEZ(B) = min(${SAZ.D}, ${SAZ.E}) = ${SEZ.B}; SAZ(B) = ${SEZ.B} − ${d.B} = ${SAZ.B}.`,
        faExp:`تو برگشت همیشه <strong>کوچک‌تره</strong> یعنی <strong>${SEZ.B}</strong> رو برمی‌داریم و مدت B (${d.B}) رو کم می‌کنیم ➔ SAZ = <strong>${SAZ.B}</strong>!`,
        trapNote:"حواست باشه تو برگشت اول MIN می‌گیریم بعد منها (−D) می‌کنیم!",
        hook:"برگشت (چپ ⬅ راست) = MIN، بعد − D!"
      };
    }

    if (qt === "buffer") {
      const nonCrit = ["C","D","E","B"].filter(k => GP[k] > 0);
      const node = nonCrit.length ? pick(nonCrit) : "C";
      const nextFAZ = node === "C" ? FAZ.E : (node === "D" || node === "E" ? FAZ.F : Math.min(FAZ.D, FAZ.E));
      const gp = GP[node], fp = FP[node];
      const raw = [
        { de:`GP = ${gp} und FP = ${fp}`, fa:`GP = ${gp} و FP = ${fp}`, ok:true },
        { de:`GP = ${gp + 2} und FP = ${fp + 2}`, fa:`GP = ${gp + 2} و FP = ${fp + 2}`, ok:false },
        { de:`GP = ${fp} und FP = ${gp + 1}`, fa:`GP = ${fp} و FP = ${gp + 1}`, ok:false },
        { de:`GP = ${Math.max(0, gp - 1)} und FP = ${Math.max(0, gp - 1)}`, fa:`GP = ${Math.max(0, gp - 1)} و FP = ${Math.max(0, gp - 1)}`, ok:false }
      ];
      const seen = new Set([raw[0].de]);
      for (let i = 1; i < 4; i++) {
        let extra = i + 3;
        while (seen.has(raw[i].de)) { raw[i].de = `GP = ${gp + extra} und FP = ${fp}`; raw[i].fa = `GP = ${gp + extra} و FP = ${fp}`; extra++; }
        seen.add(raw[i].de);
      }
      const sh = shuffle(raw);
      return {
        id:"inf_np_"+Math.random().toString(36).slice(2,9), topic:"GP & FP berechnen",
        deQ:`[Puffer-Rechnen] Für Vorgang ${node} (D = ${d[node]}) gilt: FAZ = ${FAZ[node]}, FEZ = ${FEZ[node]}, SAZ = ${SAZ[node]}, SEZ = ${SEZ[node]}; kleinster FAZ der direkten Nachfolger = ${nextFAZ}. Wie lauten GP und FP von ${node}?`,
        faQ:`[محاسبه GP و FP] برای کار ${node} داریم: FAZ=${FAZ[node]}، FEZ=${FEZ[node]}، SAZ=${SAZ[node]}، SEZ=${SEZ[node]} و کوچک‌ترین FAZ کارهای بعدی برابر ${nextFAZ} هست. GP و FP چنده؟`,
        options:sh.map(x=>({de:x.de,fa:x.fa})), ans:sh.findIndex(x=>x.ok),
        deExp:`GP = SAZ − FAZ = ${SAZ[node]} − ${FAZ[node]} = ${gp} | FP = min(FAZ_Nachfolger) − FEZ = ${nextFAZ} − ${FEZ[node]} = ${fp}.`,
        faExp:`پوفر کل: <code>${SAZ[node]} − ${FAZ[node]} = <strong>${gp}</strong></code> | پوفر آزاد: <code>${nextFAZ} − ${FEZ[node]} = <strong>${fp}</strong></code> (و ببین که همیشه FP ≤ GP هست!).`,
        trapNote:"گزینه‌ای که توش FP بزرگ‌تر از GP باشه همون لحظه خط می‌خوره!",
        hook:"GP = SAZ − FAZ | FP = min(FAZ بعدی) − FEZ!"
      };
    }

    const gp = randInt(2, 6);
    const exceed = Math.random() < 0.55;
    const delay = exceed ? gp + randInt(1, 4) : randInt(1, gp);
    const projShift = exceed ? (delay - gp) : 0;
    const baseEnd = randInt(16, 30);
    const newEnd = baseEnd + projShift;
    const raw = [
      { de: exceed ? `Das Projektende verschiebt sich um ${projShift} Tage auf neu ${newEnd} Tage (${delay} − GP ${gp} = ${projShift}).` : `Das Projektende bleibt unverändert bei ${baseEnd} Tagen, da die Verzögerung (${delay}) innerhalb von GP (${gp}) liegt.`,
        fa: exceed ? `پایان کل پروژه ${projShift} روز عقب می‌افتد (از ${baseEnd} به ${newEnd}).` : `پایان کل پروژه روی ${baseEnd} روز ثابت می‌ماند (چون تأخیر ${delay} از GP=${gp} کمتر یا مساوی است).`, ok:true },
      { de:`Das Projektende verschiebt sich um volle ${delay} Tage nach hinten auf neu ${baseEnd + delay} Tage.`, fa:`پایان پروژه کل ${delay} روز عقب می‌افتد (${baseEnd + delay}).`, ok:false },
      { de: exceed ? `Das Projektende verschiebt sich um ${delay + gp} Tage auf neu ${baseEnd + delay + gp} Tage (Verzögerung + GP).` : `Das Projektende verschiebt sich um ${Math.max(1, gp - delay + 1)} Tage auf neu ${baseEnd + Math.max(1, gp - delay + 1)} Tage (Restpuffer).`,
        fa: exceed ? `پایان پروژه به اندازه مجموع تأخیر و GP (${delay + gp} روز) عقب می‌افتد (${baseEnd + delay + gp}).` : `پایان پروژه به اندازه ${Math.max(1, gp - delay + 1)} روز عقب می‌افتد (${baseEnd + Math.max(1, gp - delay + 1)}).`, ok:false },
      { de: exceed ? `Das Projektende bleibt trotz Überschreitung des Gesamtpuffers unverändert bei ${baseEnd} Tagen.` : `Das Projektende verschiebt sich um genau ${gp} Tage auf neu ${baseEnd + gp} Tage.`,
        fa: exceed ? `پایان پروژه با وجود عبور از GP ثابت می‌ماند.` : `پایان پروژه ${gp} روز عقب می‌افتد.`, ok:false }
    ];
    const sh = shuffle(raw);
    return {
      id:"inf_np_"+Math.random().toString(36).slice(2,9), topic:"Verzögerungsanalyse (IHK AP1)",
      deQ:`[Verzögerungsfall] Ein Projekt hat eine geplante Gesamtdauer von ${baseEnd} Tagen. Ein nicht-kritischer Vorgang mit GP = ${gp} verzögert sich um ${delay} Tage. Welche Folge hat dies für das Projektende?`,
      faQ:`[تحلیل تأخیر AP1] یک پروژه ${baseEnd} روزه داریم. یک کار غیربحرانی با GP=${gp} به اندازه ${delay} روز تأخیر می‌خوره. چه اتفاقی برای پایان کل پروژه میفته؟`,
      options:sh.map(x=>({de:x.de,fa:x.fa})), ans:sh.findIndex(x=>x.ok),
      deExp: exceed ? `Verzögerung (${delay}) > GP (${gp}) → Überschreitung = ${delay} − ${gp} = ${projShift} Tage → neues Projektende = ${baseEnd} + ${projShift} = ${newEnd} Tage!` : `Verzögerung (${delay}) ≤ GP (${gp}) → der Puffer fängt die Verspätung komplett auf → Projektende bleibt ${baseEnd} Tage!`,
      faExp: exceed ? `تأخیر (${delay}) از پوفر کل (${gp}) عبور کرده ➔ تفاوتش (${delay} − ${gp} = <strong>${projShift} روز</strong>) به کل پروژه اضافه میشه = <strong>${newEnd} روز</strong>!` : `تأخیر (${delay}) داخل محدوده پوفر کل (${gp}) هست ➔ پس پایان کل پروژه هیچ تکونی نمی‌خوره و همون <strong>${baseEnd} روز</strong> می‌مونه!`,
      trapNote:"هرگز کل تأخیر رو روی پایان پروژه اضافه نکن — اول پوفر (GP) مصرف میشه!",
      hook:"تأخیر ≤ GP ➔ پروژه ثابت | تأخیر > GP ➔ تأخیر پروژه = (تأخیر − GP)!"
    };
  }
});
// END OF course_lf02_netzplan.js