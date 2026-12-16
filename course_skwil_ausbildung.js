// Course: SK WiL BS G V3 Pro — Ausbildung, Ausbildungsvertrag, Arbeitsvertrag & Gesetzeszuordnung (Herr Gent / BBS GuT Trier)
// 100% Backward Compatible with LF1_SkWil_Backup.json (sk1..sk36 preserved) + 12 New KA Questions (sk37..sk48)
// Verified against 2026 German Law: BBiG (BVaDiG 2024), NachwG (BEG IV 2025), ArbZG, BUrlG, EFZG, JArbSchG, BGB, KSchG, TVG, BetrVG/LPersVG
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "skwil_ausbildung",
  shortTitle: "🔥 SK WiL: Ausbildung & Arbeitsvertrag",
  title: "🔥 SK WiL (Herr Gent) — Ausbildung, Ausbildungsvertrag, Arbeitsvertrag & Gesetze",
  icon: "⚖️",
  badge: "🔴 اولویت اول — قفل‌شده روی محدوده KA",
  isPriority: true,
  desc: "نسخه V3 Pro دقیقاً مطابق پیام Herr Gent و جزوه‌های 1.1 تا 1.3 + قانون به‌روز ۲۰۲۶: الزامات کارآموز (Anforderungen)، حقوق و وظایف هر دو قرارداد، § 11 BBiG (۹ بند جزوه در برابر ۱۲ بند و Textform قانون ۲۰۲۴/۲۰۲۶)، حداقل حقوق ۲۰۲۶ (§ 17 BBiG)، جدول کامل تطبیق قوانین، ۵۱ تست استاندارد و ۱۸ سوال تشریحی.",

  CHEAT_SHEET_HTML: `
    <h2>📋 <span class="ltr" lang="de">Kompakt-Übersicht: SK WiL (Ausbildung, Arbeitsvertrag &amp; Gesetze)</span></h2>
    <p class="fa-hideable" style="font-size:0.9rem;color:var(--muted);margin:6px 0 16px;">خلاصه کاملاً ساختاری، تمیز و بدون شلوغی مطابق محورهای Herr Gent و قوانین به‌روز ۲۰۲۶ آلمان.</p>

    <div class="callout callout-trap">
      <div class="callout-head">⚠️ Prüfungsfalle / تله دوگانه فرم قرارداد و فسخ (۲۰۲۶)</div>
      <div class="de-line"><strong>Vertrag:</strong> § 11 BBiG (BVaDiG 2024) &amp; § 2 NachwG (BEG IV 2025) erlauben <strong>Textform</strong> (PDF + Empfangsnachweis, Ausnahme § 2a SchwarzArbG). <strong>Kündigung:</strong> § 22 BBiG &amp; § 623 BGB fordern zwingend <strong>Schriftform auf Papier mit eigenhändiger Unterschrift</strong>!</div>
      <div class="fa-line fa-hideable">بستن قرارداد آوسبیلدونگ (از ۰۱.۰۸.۲۰۲۴) و ابلاغ شروط قرارداد کار (از ۲۰۲۵) در قالب <strong>Textform</strong> (مثل PDF دیجیتال) مجاز است؛ <u>اما هرگونه فسخ (Kündigung)</u> همچنان اکیداً روی کاغذ با امضای دستی (<strong>Schriftform</strong>) لازم است و ایمیل/واتساپ باطل است!</div>
    </div>

    <h3 style="margin-top:20px;color:var(--primary);">۱. <span class="ltr" lang="de">Berufsausbildung &amp; Anforderungen an Azubis (1.1)</span></h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:24%;">Thema / موضوع</th><th>Prüfungsrelevante Fakten (DE + <span class="fa-hideable">FA</span>)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><div class="ltr"><strong>5 Vorteile der Ausbildung</strong></div><div class="fa-hideable" style="font-size:0.82rem;color:var(--muted);">۵ مزیت آوسبیلدونگ</div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li>Fundierte Basis &amp; <strong>Schlüsselqualifikationen</strong> (Aufstiegschancen)</li>
                <li>Höhere <strong>berufliche Mobilität</strong> (leichterer Arbeitsplatzwechsel)</li>
                <li>Deutlich geringeres Risiko für Arbeitslosigkeit, Langzeitarbeitslosigkeit &amp; Armut (<strong>Armutsrisiko</strong>)</li>
              </ul>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">پایه شغلی مطمئن، تحرک شغلی بالاتر و ریسک به‌شدت کمتر بیکاری، بیکاری طولانی‌مدت و فقر.</div>
            </td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>Anforderungen (DIHK)</strong></div><div class="fa-hideable" style="font-size:0.82rem;color:var(--muted);">الزامات کارآموز</div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><strong>DIHK-Umfrage (12.467 Betriebe – häufigste Defizite):</strong> 1) Leistungsbereitschaft/Motivation (<strong>63 %</strong>), 2) Belastbarkeit (58 %), 3) Ausdrucksvermögen (57 %), 4) Disziplin (52 %), 5) Grundrechenarten (46 %) — geringstes Defizit: <strong>Teamfähigkeit (10 %)</strong>.</li>
                <li><strong>4 Säulen der Schlüsselqualifikationen:</strong> Fach-, Methoden-, Sozial- &amp; Selbstkompetenz.</li>
              </ul>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">بیشترین ضعف دانش‌آموزان: انگیزه و تلاش (۶۳٪)؛ کمترین ضعف: کار تیمی (۱۰٪). چهار ستون شایستگی: تخصصی، روشی، اجتماعی (مثل Helpdesk) و فردی (وقت‌شناسی و انضباط).</div>
            </td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>Kennzahlen (1.1)</strong></div><div class="fa-hideable" style="font-size:0.82rem;color:var(--muted);">آمارهای کلیدی</div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><strong>Arbeitslosenquote (IAB 2018):</strong> Ohne Abschluss <strong>17,4 %</strong> | Gesamt <strong>5,3 %</strong> | Mit Ausbildung <strong>3,0 %</strong>.</li>
                <li><strong>Bruttoverdienst (2019):</strong> Studium 5.235 € &gt; Ausbildung 3.280 € &gt; Ungelernt 2.513 €.</li>
                <li><strong>Relative Armut (iwd 2023):</strong> &lt; <strong>60 % Median</strong>; Spitzenrisiko: Arbeitslose 50,7 %, Alleinerziehende 41,0 %, Ausländer 35,5 %.</li>
              </ul>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">بیکاری با آوسبیلدونگ تقریباً ۶ برابر کمتر از بی‌مدرک است (۳٪ در برابر ۱۷.۴٪)؛ خط فقر نسبی = زیر ۶۰٪ درآمد میانه.</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style="margin-top:22px;color:var(--primary);">۲. <span class="ltr" lang="de">Gesetzeszuordnung (Wer regelt was? — KA-Pflichtwissen!)</span></h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:24%;">Gesetz / قانون</th><th>Regelungsinhalt (DE) &amp; <span class="fa-hideable">نکته فارسی</span></th></tr>
        </thead>
        <tbody>
          <tr>
            <td class="ltr"><strong>BBiG</strong><div style="font-size:0.78rem;color:var(--muted);">Berufsbildungsgesetz</div></td>
            <td>
              <div class="ltr">Grundgesetz der Berufsausbildung: Vertrag (§ 11: 9 Punkte Skript / <strong>12 Angaben &amp; Textform seit 01.08.2024</strong>), Pflichten (§§ 13–14), Freistellung (§ 15), Zeugnis (§ 16), <strong>Mindestvergütung 2026 (§ 17): 724 / 854 / 977 / 1.014 €</strong>, Probezeit 1–4 Mon. (§ 20), Verlängerung max. 1 Jahr / 2× Wiederholung (§§ 21, 37), Schriftform-Kündigung (§ 22).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">قانون مادر آوسبیلدونگ (قرارداد، حقوق و وظایف، دوره آزمایشی ۱–۴ ماه، کف حقوق ۲۰۲۶ و فسخ کتبی). در بخش دولتی (<strong>TVAöD</strong>) حقوق بالاتر از کف قانونی است.</div>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>HwO</strong><div style="font-size:0.78rem;color:var(--muted);">Handwerksordnung</div></td>
            <td>
              <div class="ltr">Ausbildung im Handwerk, Eintragung in die <strong>Lehrlingsrolle</strong> (HWK), Meisterpflicht in zulassungspflichtigen Handwerken.</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">مقررات آموزش در صنایع دستی، ثبت در Lehrlingsrolle و شرط Meisterprüfung.</div>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>JArbSchG</strong><div style="font-size:0.78rem;color:var(--muted);">Jugendarbeitsschutz</div></td>
            <td>
              <div class="ltr">Jugendliche (15 bis &lt; 18 J.): max. <strong>8 Std./Tag</strong>, <strong>40 Std./Woche</strong>; Pause &gt; 6 Std. = <strong>60 Min.</strong>; Nachtruhe 20–06 Uhr; Urlaub 30 / 27 / 25 Werktage; <strong>Erstuntersuchung</strong>.</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">حمایت از نوجوانان ۱۵ تا زیر ۱۸ سال (حداکثر ۴۰ ساعت، استراحت ۶۰ دقیقه بالای ۶ ساعت، ممنوعیت شب و معاینه پزشکی اولیه).</div>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>BGB</strong><div style="font-size:0.78rem;color:var(--muted);">§§ 611a, 613, 622, 623</div></td>
            <td>
              <div class="ltr">Arbeitsvertrag &amp; Hauptpflichten (§ 611a), höchstpersönliche Leistung (§ 613), Kündigungsfristen (§ 622: 2 Wo. Probezeit / 4 Wo. zum 15. oder Monatsende), zwingende <strong>Schriftform</strong> (§ 623).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">پایه حقوقی قرارداد کار، انجام شخصی کار، مهلت‌های فسخ و الزام فرم کاغذی با امضای دستی برای هر فسخ.</div>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>NachwG</strong><div style="font-size:0.78rem;color:var(--muted);">§ 2 Nachweisgesetz</div></td>
            <td>
              <div class="ltr">Dokumentationspflicht wesentlicher Vertragsbedingungen (seit BEG IV 2025 auch in <strong>Textform</strong>, Ausnahme § 2a SchwarzArbG; Schriftform auf Verlangen).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">الزام کارفرما به ارائه مستند شروط اصلی قرارداد کار (از ۲۰۲۵ در Textform نیز مجاز است، مگر کارمند فرم کاغذی بخواهد).</div>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>ArbZG</strong><div style="font-size:0.78rem;color:var(--muted);">Arbeitszeitgesetz</div></td>
            <td>
              <div class="ltr">Erwachsene: max. <strong>48 Std./Woche</strong>, <strong>8 Std./Tag</strong> (bis 10 Std. bei Ausgleich in 6 Mon./24 Wo.); Pause &gt; 6 Std. = <strong>30 Min.</strong>, &gt; 9 Std. = <strong>45 Min.</strong>; <strong>Ruhezeit (§ 5): mind. 11 Std.</strong></div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">ساعت کار بزرگسالان، استراحت روزانه ۳۰/۴۵ دقیقه و حداقل ۱۱ ساعت استراحت پیوسته بین دو روز کاری.</div>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>BUrlG &amp; EFZG</strong><div style="font-size:0.78rem;color:var(--muted);">Urlaub &amp; Krankheit</div></td>
            <td>
              <div class="ltr"><strong>BUrlG:</strong> mind. <strong>24 Werktage</strong> (6-Tage-Woche = 20 Arbeitstage bei 5-Tage-Woche). | <strong>EFZG:</strong> volle Entgeltfortzahlung bei Krankheit bis <strong>6 Wochen</strong> (nach 4 Wo. Wartezeit).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">حداقل مرخصی سالانه بزرگسالان (۲۴ Werktag = ۲۰ روز در هفته ۵ روزه) و پرداخت کامل حقوق بیماری تا ۶ هفته.</div>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>KSchG &amp; § 109 GewO</strong><div style="font-size:0.78rem;color:var(--muted);">Schutz &amp; Zeugnis</div></td>
            <td>
              <div class="ltr"><strong>KSchG:</strong> Betrieb &gt; 10 Vollzeit-MA &amp; &gt; 6 Mon. Zugehörigkeit → nur personen-, verhaltens- oder betriebsbedingt; Klagefrist <strong>3 Wochen</strong>. | <strong>§ 109 GewO:</strong> Arbeitszeugnis für Arbeitnehmer (Azubi: § 16 BBiG).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">حمایت عمومی در برابر اخراج عادی (شرکت بالای ۱۰ نفر + بالای ۶ ماه سابقه؛ مهلت شکایت فقط ۳ هفته) و حق دریافت گواهی کار.</div>
            </td>
          </tr>
          <tr>
            <td class="ltr"><strong>TVG / BetrVG / LPersVG</strong><div style="font-size:0.78rem;color:var(--muted);">Tarif &amp; Mitbestimmung</div></td>
            <td>
              <div class="ltr"><strong>TVG:</strong> Tarifverträge (z. B. TVöD / TVAöD) | <strong>BetrVG:</strong> Betriebsrat (Privatwirtschaft) | <strong>LPersVG RLP:</strong> <strong>Personalrat</strong> im öffentlichen Dienst (<strong>Stadtverwaltung Trier</strong>).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">تفکیک حیاتی: بخش خصوصی = Betriebsrat (BetrVG) | بخش دولتی مثل شهرداری تریر = <strong>Personalrat</strong> (LPersVG RLP) و تعرفه <strong>TVöD / TVAöD</strong>.</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style="margin-top:22px;color:var(--primary);">۳. <span class="ltr" lang="de">Direktvergleich: Ausbildungsvertrag vs. Arbeitsvertrag</span></h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:20%;">Kriterium</th><th style="width:40%;">Berufsausbildungsvertrag (BBiG)</th><th style="width:40%;">Arbeitsvertrag (BGB / NachwG)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><div class="ltr"><strong>Form &amp; Freiheit</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">شکل و آزادی</div></td>
            <td>
              <div class="ltr">Stark eingeschränkt. Skript 2021: Schriftform (9 Angaben) | <strong>Gesetz 2024/2026 (BVaDiG): Textform</strong> (PDF + Empfangsnachweis, 3 J. Aufbewahrung, <strong>12 Mindestangaben</strong>).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">آزادی محدود؛ قانون جدید Textform و ۱۲ بند اجباری دارد.</div>
            </td>
            <td>
              <div class="ltr">Hohe Vertragsfreiheit (im Rahmen von Gesetz &amp; Tarif). Auch <strong>mündlich</strong> wirksam; Nachweispflicht nach <strong>§ 2 NachwG</strong> (Textform seit 2025).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">آزادی بالا؛ حتی شفاهی هم معتبر است ولی کارفرما باید مستندش کند.</div>
            </td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>Probezeit</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">دوره آزمایشی</div></td>
            <td>
              <div class="ltr"><strong>Pflicht:</strong> mind. <strong>1 Monat</strong>, max. <strong>4 Monate</strong> (§ 20 BBiG).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">اجباری: ۱ تا ۴ ماه.</div>
            </td>
            <td>
              <div class="ltr"><strong>Freiwillig:</strong> max. <strong>6 Monate</strong> (§ 622 Abs. 3 BGB).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">اختیاری: حداکثر ۶ ماه.</div>
            </td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>Kündigung in Probezeit</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">فسخ در آزمایشی</div></td>
            <td>
              <div class="ltr">Beidseitig <strong>fristlos, ohne Grund</strong>, zwingend schriftlich (§ 22 BBiG).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">دوطرفه، فوری، بدون دلیل و کتبی کاغذی.</div>
            </td>
            <td>
              <div class="ltr">Beidseitig mit <strong>2 Wochen Frist</strong>, ohne Grund, zwingend schriftlich (§ 623 BGB).</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">دوطرفه با مهلت ۲ هفته، بدون دلیل و کتبی کاغذی.</div>
            </td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>Kündigung nach Probezeit</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">فسخ بعد از آزمایشی</div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><strong>Betrieb:</strong> nur fristlos aus <em>wichtigem Grund</em>.</li>
                <li><strong>Azubi:</strong> fristlos aus wichtigem Grund ODER <strong>4 Wochen</strong> nur bei Aufgabe / Berufswechsel (nicht bloßer Betriebswechsel!).</li>
                <li>Immer <strong>schriftlich &amp; begründet</strong>.</li>
              </ul>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">شرکت حق اخراج عادی ندارد؛ کارآموز فقط برای ترک آموزش یا تغییر رشته مهلت ۴ هفته دارد (نه عوض کردن شرکت در همان رشته!).</div>
            </td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><strong>Ordentlich:</strong> 4 Wochen zum 15. oder Monatsende (§ 622 BGB; länger bei langer Betriebszugehörigkeit).</li>
                <li><strong>Fristlos:</strong> aus wichtigem Grund (§ 626 BGB).</li>
                <li>Ggf. Schutz durch <strong>KSchG</strong>.</li>
              </ul>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">فسخ عادی با مهلت ۴ هفته به ۱۵ام یا آخر ماه (محدود به KSchG) یا فوری با دلیل سنگین.</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="callout callout-law">
      <div class="callout-head">📌 Normenpyramide &amp; Günstigkeitsprinzip / هرم قوانین کار</div>
      <div class="de-line"><strong>1. Gesetze</strong> → <strong>2. Tarifverträge (TVöD / TVAöD)</strong> → <strong>3. Betriebs-/Dienstvereinbarung</strong> → <strong>4. Einzelarbeitsvertrag</strong>. Abweichungen nach unten sind nur <strong>zugunsten des Arbeitnehmers</strong> zulässig (Günstigkeitsprinzip)!</div>
      <div class="fa-line fa-hideable">در هرم حقوق کار، هر لایه پایین‌تر فقط می‌تواند شرایط را به نفع کارمند <strong>بهتر</strong> کند و هرگز حق بدتر کردن حداقل‌های لایه‌های بالاتر را ندارد!</div>
    </div>
  `,

  LEARN_MODULES: [
    {
      id: "sk_l1",
      title: "۱. آوسبیلدونگ یا کار ساده؟ (1.1) + آمارها و کیس Ralf 🔴",
      blocks: [
        {
          h: "۵ دلیل طلایی برای «Ausbildung lohnt sich!»",
          de: `<ul class="clean-list ltr">
            <li>Sichere berufliche Basis &amp; Erwerb von <strong>Schlüsselqualifikationen</strong> (Aufstiegschancen).</li>
            <li>Höhere <strong>berufliche Mobilität</strong> (leichterer Wechsel zwischen Betrieben und Branchen).</li>
            <li>Deutlich geringeres Risiko für Arbeitslosigkeit, Langzeitarbeitslosigkeit und Armut (<strong>Armutsrisiko</strong>).</li>
            <li><strong>IAB-Arbeitslosenquote (2018):</strong> ohne Berufsabschluss <strong>17,4 %</strong> | Durchschnitt <strong>5,3 %</strong> | mit Ausbildung nur <strong>3,0 %</strong>.</li>
            <li><strong>Bruttoverdienst (2019):</strong> Studium 5.235 € &gt; Ausbildung 3.280 € &gt; ohne Abschluss 2.513 €.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>با آوسبیلدونگ هم پایه شغلی محکم و مهارت‌های کلیدی (<span class="chip">Schlüsselqualifikationen</span>) به دست می‌آوری و هم راحت‌تر شغل عوض می‌کنی (<span class="chip">berufliche Mobilität</span>).</li>
            <li>نرخ بیکاری افراد با آوسبیلدونگ فقط <strong>۳٪</strong> است (تقریباً ۶ برابر کمتر از افراد بی‌مدرک با ۱۷.۴٪!).</li>
          </ul>`
        },
        {
          h: "فقر نسبی (iwd 2023) و نمودار OECD",
          de: `<ul class="clean-list ltr">
            <li><strong>Relative Einkommensarmut:</strong> Einkommen unter <strong>60 % des Medians</strong> der Gesellschaft.</li>
            <li><strong>Höchste Risikogruppen (iwd 2023):</strong> Arbeitslose <strong>50,7 %</strong>, Alleinerziehende <strong>41,0 %</strong>, Ausländer <strong>35,5 %</strong>.</li>
            <li><strong>OECD-Vergleich (Skript 1.1):</strong> Deutschland zählt bei Steuern &amp; Sozialabgaben zu den <strong>Hochsteuerländern</strong> (geringerer Nettoanteil als z. B. Schweiz oder Niederlande).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>تعریف قطعی فقر نسبی در امتحان: درآمد کمتر از <strong>۶۰٪ درآمد میانه (Median)</strong>.</li>
            <li>در نمودار OECD آلمان یک <span class="chip">Hochsteuerland</span> است و سهم خالص (Netto) حقوق نسبت به سوئیس و هلند پایین‌تر است.</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>کیس <strong>Ralf (۲۸ ساله)</strong> بهترین مثال برای درک این فصله: رالف بدون مدرک تو رستوران لوکزامبورگ با انعام ماهی ۲.۵۰۰ یورو می‌گیره. اولش پول نقدش وسوسه‌کننده‌ست، ولی:</p>
      <ul class="clean-list">
        <li>انعام (Trinkgeld) تو بیمه بازنشستگی (Rente) و Krankengeld ثبت نمیشه.</li>
        <li>کارش فیزیکی و فرسایشیه و با بالا رفتن سن دوام نمیاره.</li>
        <li>مدرک رسمی نداره؛ پس اگر رستوران بسته شه، هیچ شرکت دیگه‌ای با اون حقوق استخدامش نمی‌کنه.</li>
      </ul>`,
      storyAlt: `<p><strong>تله امتحان روی ضرب‌المثل «Lehrjahre sind keine Herrenjahre»:</strong></p>
      <p>نه بگو ۱۰۰٪ درسته، نه بگو ۱۰۰٪ غلطه! جواب نمره ۱ دوطرفه‌ست: بله، کارآموز باید از پایه یاد بگیره و کارهای ساده هم انجام بده، <u>اما</u> کارها باید با احترام و دقیقاً مرتبط با هدف آموزشی (<span class="chip">Ausbildungszweck</span>) باشن؛ نه بیگاری و قهوه‌آوردن!</p>`
    },
    {
      id: "sk_l2",
      title: "۲. سیستم دوگانه (Duales System) و نقش اتاق‌ها (IHK / HWK) 🔴",
      blocks: [
        {
          h: "دو مکان یادگیری + نقش نظارتی اتاق‌ها",
          de: `<ul class="clean-list ltr">
            <li><strong>Ausbildungsbetrieb</strong> (z. B. Stadtverwaltung Trier): fachpraktische Ausbildung im realen Arbeitsalltag.</li>
            <li><strong>Berufsschule</strong> (z. B. BBS GuT Trier): Fachtheorie &amp; Allgemeinbildung.</li>
            <li><strong>Zuständige Stellen (IHK / HWK):</strong> 1) Überwachung der Ausbildung &amp; Verzeichnis der Ausbildungsverträge (Handwerk: <strong>Lehrlingsrolle</strong>), 2) Organisation überbetrieblicher Lehrgänge, 3) Durchführung von Zwischen-/AP1- und Abschlussprüfungen.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>آموزش دوگانه روی دو ستون می‌چرخد: <strong>محل کار</strong> (کار عملی در شهرداری تریر) + <strong>مدرسه حرفه‌ای</strong> (تئوری تخصصی در BBS GuT Trier).</li>
            <li>اتاق‌ها (<strong>IHK / HWK</strong>) ناظر، ثبت‌کننده قرارداد و برگزارکننده امتحانات رسمی هستند.</li>
          </ul>`
        },
        {
          h: "تفکیک ۳ اسم شبیه هم (تله پرتکرار!)",
          de: `<ul class="clean-list ltr">
            <li><strong>Ausbildender:</strong> Vertragspartner (Betrieb bzw. Behörde, z. B. Stadtverwaltung Trier).</li>
            <li><strong>Ausbilder:</strong> Fachlich &amp; persönlich geeignete Person mit <strong>AEVO</strong>-Nachweis (im Handwerk meist Meisterprüfung), die praktisch ausbildet.</li>
            <li><strong>Auszubildender (Azubi):</strong> Lernender (bei Minderjährigen unter 18 J. Zustimmung der gesetzlichen Vertreter zwingend).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li><span class="chip">Ausbildender</span> = خود شرکت/شهرداری طرف قرارداد | <span class="chip">Ausbilder</span> = مربی دارای مدرک AEVO | <span class="chip">Auszubildender</span> = خود کارآموز.</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>سیستم دوگانه مثل گرفتن گواهینامه رانندگیه: تو <strong>مدرسه (BBS GuT)</strong> قانون و تئوری رو می‌خونی، تو <strong>محل کار (شهرداری تریر)</strong> واقعاً می‌شینی پشت فرمون، و <strong>IHK</strong> افسر ممتحن و ناظره که مطمئن میشه استاندارد رعایت شه و آخرش امتحان می‌گیره.</p>`,
      storyAlt: `<p><strong>تله IHK:</strong> حقوق کارآموز (Vergütung) رو همیشه خود شرکت می‌ده نه IHK؛ و امتحان نهایی رو IHK برگزار می‌کنه نه شرکت یا مدرسه!</p>`
    },
    {
      id: "sk_l3",
      title: "۳. قرارداد آوسبیلدونگ (§ 11 BBiG) + حقوق و وظایف دو طرف 🔴",
      blocks: [
        {
          h: "بندهای اجباری قرارداد (§ 11 BBiG)، تله Textform و حداقل حقوق ۲۰۲۶ (§ 17 BBiG)",
          de: `<ul class="clean-list ltr">
            <li><strong>§ 11 BBiG (Skript 2021 vs. BVaDiG ab 01.08.2024 / 2026):</strong> 9 Kernangaben im Skript (Art/Ziel/Gliederung, Beginn/Dauer, Maßnahmen außerhalb, tägliche Arbeitszeit, Probezeit, Vergütung, Urlaub, Kündigung, Tarif-/Betriebs-/Dienstvereinbarung) — aktuell <strong>12 Mindestangaben</strong> auch in <strong>Textform</strong> (PDF + Empfangsnachweis + 3 Jahre Aufbewahrung).</li>
            <li><strong>Wichtige Ausnahme:</strong> Kündigung (<strong>§ 22 BBiG</strong>) bleibt zwingend <strong>Schriftform auf Papier</strong>!</li>
            <li><strong>Mindestausbildungsvergütung 2026 (§ 17 BBiG):</strong> 1. Jahr <strong>724 €</strong> | 2. Jahr <strong>854 €</strong> | 3. Jahr <strong>977 €</strong> | 4. Jahr <strong>1.014 €</strong> (TVAöD im öffentlichen Dienst liegt deutlich darüber).</li>
            <li><strong>3 Bestandteile der Ausbildungsordnung:</strong> Berufsbild, Ausbildungsrahmenplan, Prüfungsanforderungen.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>تله دوگانه را بلد باش: در جزوه ۲۰۲۱ آمده Schriftform و ۹ بند؛ ولی از ۲۰۲۴ با قانون <strong>BVaDiG</strong> قرارداد می‌تواند در <strong>Textform</strong> (با رسید دریافت و نگهداری ۳ ساله) و ۱۲ بند باشد. <u>اما فسخ هنوز فقط کاغذی است!</u></li>
            <li>کف حقوق کارآموزی ۲۰۲۶: <strong>724 / 854 / 977 / 1.014 €</strong> (در شهرداری تریر <strong>TVAöD</strong> خیلی بالاتر می‌پردازد).</li>
          </ul>`
        },
        {
          h: "قاعده آینه‌ای: حقوق کارآموز = وظایف شرکت!",
          de: `<ul class="clean-list ltr">
            <li><strong>Pflichten des Azubis (§ 13 BBiG):</strong> Lernpflicht, Besuch der Berufsschule, Weisungsgebundenheit, Betriebsordnung, pfleglicher Umgang mit Arbeitsmitteln, <strong>Schweigepflicht</strong>, Führen des <strong>Berichtshefts</strong>.</li>
            <li><strong>Pflichten des Ausbildenden (§ 14 BBiG):</strong> Ausbildungspflicht, Bestellung geeigneter Ausbilder, <strong>kostenlose Ausbildungsmittel</strong>, <strong>Freistellung</strong> für Berufsschule &amp; Prüfungen, nur Aufgaben gemäß <strong>Ausbildungszweck</strong>, Vergütung &amp; <strong>Zeugnis (§ 16 BBiG)</strong>.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>هر وظیفه‌ای که شرکت دارد (§ 14)، دقیقاً حق توست: وسایل آموزشی رایگان، آزاد کردن برای مدرسه/امتحان، پرهیز از کارهای بی‌ربط، پرداخت حقوق و صدور گواهی پایان دوره.</li>
            <li>وظایف کلیدی تو (§ 13): یادگیری، حضور در مدرسه، رازداری (<span class="chip">Schweigepflicht</span>) و نوشتن <span class="chip">Berichtsheft</span>.</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>کاریکاتور صفحه ۴ جزوه 1.2 دقیقاً نقض وظیفه شرکت رو مسخره می‌کنه: شاگرد (Stift) زیر روشویی زمین رو می‌شوره و با طنز به استادکار (Meister) دستور میده «برو شوفاژ رو درست کن و قهوه ببر!» — یعنی سوءاستفاده از کارآموز برای کارهای بی‌ربط به آموزش (ausbildungsfremde Tätigkeiten) که طبق § 14 BBiG ممنوعه.</p>`,
      storyAlt: `<p><strong>مدرک اضافه برای زیر ۱۸ سال:</strong> شرکت هنگام ثبت قرارداد کارآموز زیر ۱۸ سال در IHK، باید گواهی معاینه پزشکی اولیه (<span class="chip">Erstuntersuchung</span> طبق JArbSchG) را هم ضمیمه کند!</p>`
    },
    {
      id: "sk_l4",
      title: "۴. دوره آزمایشی (Probezeit)، فسخ (Kündigung) و پایان آموزش 🔴",
      blocks: [
        {
          h: "قواعد دقیق §§ 20–22 BBiG (صددرصد سوال امتحان!)",
          de: `<ul class="clean-list ltr">
            <li><strong>Probezeit (§ 20 BBiG):</strong> zwingend mind. <strong>1 Monat</strong>, max. <strong>4 Monate</strong> → Kündigung beidseitig <strong>fristlos, ohne Grund, schriftlich</strong>.</li>
            <li><strong>Nach der Probezeit – Betrieb:</strong> KEINE ordentliche Kündigung! Nur <strong>fristlos aus wichtigem Grund</strong> (z. B. Diebstahl, Gewalt).</li>
            <li><strong>Nach der Probezeit – Azubi:</strong> fristlos aus wichtigem Grund ODER mit <strong>4 Wochen Frist</strong> ausschließlich bei <strong>Aufgabe der Berufsausbildung</strong> oder <strong>Berufswechsel</strong> (nicht bloßer Betriebswechsel!).</li>
            <li><strong>Formpflicht (§ 22 Abs. 3 BBiG):</strong> nach der Probezeit stets <strong>schriftlich (Papier + Unterschrift) und unter Angabe der Gründe</strong>.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>دوره آزمایشی آوسبیلدونگ اجباری و ۱ تا ۴ ماه است (فسخ فوری و بدون دلیل، ولی کتبی).</li>
            <li>بعد از دوره آزمایشی، شرکت اصلاً حق اخراج عادی ندارد؛ کارآموز هم مهلت ۴ هفته‌ای را <u>فقط</u> برای ترک آموزش یا تغییر رشته دارد (نه رفتن به شرکت دیگر در همان رشته!).</li>
          </ul>`
        },
        {
          h: "پایان، ورود به امتحان، تکرار و ادامه همکاری (Übernahme)",
          de: `<ul class="clean-list ltr">
            <li><strong>Beendigung (§ 21 BBiG):</strong> endet sofort mit Bekanntgabe des bestandenen Prüfungsergebnisses (auch vor Vertragsdatum).</li>
            <li><strong>Zulassung (§ 43 BBiG):</strong> Ausbildungszeit erfüllt, Zwischenprüfung/AP1 absolviert, <strong>Berichtsheft</strong> geführt.</li>
            <li><strong>Nichtbestehen (§ 21 Abs. 3 &amp; § 37 BBiG):</strong> Verlängerung auf Verlangen des Azubis um <strong>höchstens 1 Jahr</strong>; Prüfung max. <strong>2× wiederholbar</strong> (insgesamt 3 Versuche).</li>
            <li><strong>Übernahmevereinbarung:</strong> reguläre Azubis in den letzten <strong>6 Monaten</strong> (§ 12 Abs. 1 BBiG); JAV-Mitglieder schriftlicher Antrag in den letzten <strong>3 Monaten</strong> (§ 78a BetrVG).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>با قبولی در امتحان نهایی، آوسبیلدونگ فوراً تمام می‌شود؛ در صورت مردودی حداکثر ۱ سال تمدید و ۲ بار تکرار (جمعاً ۳ شانس) داری.</li>
            <li>تفاوت ۳ ماه و ۶ ماه در ادامه همکاری: ۶ ماه برای همه کارآموزان (§ 12 BBiG) و ۳ ماه آخر برای درخواست کتبی اعضای JAV (§ 78a BetrVG).</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>حواست به مقایسه Probezeit دو قرارداد باشه:</p>
      <ul class="clean-list">
        <li><strong>Ausbildungsvertrag:</strong> اجباری ۱ تا ۴ ماه ➔ فسخ فوری بدون مهلت (fristlos).</li>
        <li><strong>Arbeitsvertrag:</strong> اختیاری تا ۶ ماه ➔ فسخ با مهلت ۲ هفته (2 Wochen).</li>
      </ul>`,
      storyAlt: `<p><strong>تله طلایی IHK:</strong> اگر کارآموز سال دوم بخواهد فقط شرکتش را عوض کند و همان رشته FiSi را جای دیگر بخواند، فسخ ۴ هفته‌ای <u>مجاز نیست</u>! تنها راه قانونی، توافق دوطرفه (<span class="chip">Aufhebungsvertrag</span>) است.</p>`
    },
    {
      id: "sk_l5",
      title: "۵. قرارداد کار (1.3)، حداقل‌های قانونی و هرم قوانین کار 🔴",
      blocks: [
        {
          h: "آزادی قرارداد، بندهای اصلی و حداقل‌های اجباری",
          de: `<ul class="clean-list ltr">
            <li><strong>Vertragsfreiheit:</strong> Arbeitsvertrag ist auch <strong>mündlich</strong> wirksam; Arbeitgeber muss jedoch wesentliche Bedingungen nach <strong>§ 2 NachwG</strong> dokumentieren (seit BEG IV 2025 auch in Textform, außer § 2a SchwarzArbG).</li>
            <li><strong>8 Kerninhalte (Skript 1.3):</strong> Art der Tätigkeit, Beginn, Probezeit, Entgelt (Lohn/Gehalt), Arbeitszeit, Urlaub, Kündigungsfristen, Sonderleistungen.</li>
            <li><strong>ArbZG (Erwachsene):</strong> max. <strong>48 Std./Woche</strong>, <strong>8 Std./Tag</strong> (bis 10 Std. mit Ausgleich in 6 Mon./24 Wo.); Pause &gt; 6 Std. = <strong>30 Min.</strong>, &gt; 9 Std. = <strong>45 Min.</strong>; <strong>Ruhezeit (§ 5): mind. 11 Std.</strong></li>
            <li><strong>BUrlG &amp; EFZG:</strong> mind. <strong>24 Werktage</strong> Urlaub (20 Arbeitstage bei 5-Tage-Woche) | Entgeltfortzahlung bei Krankheit bis <strong>6 Wochen</strong>.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>قرارداد کار آزادی بالایی دارد و حتی شفاهی هم معتبر است، ولی کارفرما باید شروط اصلی را طبق <strong>NachwG</strong> مکتوب/متنی تحویل دهد.</li>
            <li>اعداد قطعی بزرگسالان: حداکثر ۴۸ ساعت/هفته، استراحت ۳۰/۴۵ دقیقه، حداقل ۱۱ ساعت Ruhezeit بین دو شیفت، حداقل ۲۴ Werktag مرخصی و ۶ هفته حقوق بیماری.</li>
          </ul>`
        },
        {
          h: "هرم قوانین کار و اصل Günstigkeitsprinzip",
          de: `<ul class="clean-list ltr">
            <li><strong>Normenpyramide (von oben nach unten):</strong> 1) Gesetze → 2) Tarifverträge (z. B. <strong>TVöD</strong>) → 3) Betriebs-/Dienstvereinbarung → 4) Einzelarbeitsvertrag.</li>
            <li><strong>Günstigkeitsprinzip:</strong> Nachrangige Regelungen dürfen nur <strong>Verbesserungen</strong>, niemals Verschlechterungen gegenüber höherrangigem Recht enthalten!</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>اصل طلایی هرم: هرچه پایین‌تر می‌آییم، فقط بهتر شدن به نفع کارمند مجاز است (<span class="chip">nur Verbesserungen, keine Verschlechterungen</span>).</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>۴ مدرکی که کارمند قبل از شروع کار باید تحویل دهد (صفحه ۱ جزوه 1.3): ۱) <strong>Arbeitszeugnis</strong> ۲) <strong>Steuer-ID</strong> ۳) <strong>Sozialversicherungsnachweis</strong> ۴) <strong>Urlaubsnachweis</strong> کارفرمای قبلی (برای اینکه وسط سال دو بار مرخصی سالانه نگیرد).</p>`,
      storyAlt: `<p>اگر در قرارداد فردی بنویسند ۱۸ روز مرخصی (در هفته ۵ روزه)، در حالی که قانون ۲۰ روز و TVöD سی روز تعیین کرده: <strong>کل قرارداد باطل نمی‌شود!</strong> فقط همان بندِ بدتر کنار می‌رود و بهترین عدد (۳۰ روزِ TVöD) جایش می‌نشیند.</p>`
    },
    {
      id: "sk_l6",
      title: "۶. وظایف کارفرما و کارمند (Haupt-/Nebenpflichten) و کاریکاتور Arbeitsrecht 🟡",
      blocks: [
        {
          h: "تفکیک وظایف اصلی و فرعی در قرارداد کار",
          de: `<ul class="clean-list ltr">
            <li><strong>Hauptpflichten (§ 611a BGB):</strong> Arbeitnehmer = höchstpersönliche Arbeitspflicht (<strong>§ 613 BGB</strong>) | Arbeitgeber = Zahlung der vereinbarten Vergütung.</li>
            <li><strong>Fürsorgepflicht (Arbeitgeber):</strong> Arbeitsschutz &amp; Sicherheit, Sozialversicherungsmeldung, Datenschutz, Ausstellung eines <strong>Arbeitszeugnisses (§ 109 GewO)</strong>.</li>
            <li><strong>Treuepflicht (Arbeitnehmer):</strong> Verschwiegenheit, Wettbewerbsverbot, keine Schwarzarbeit; Schadensersatz bei Vorsatz oder Fahrlässigkeit.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>وظایف اصلی: انجام <strong>شخصی</strong> کار در برابر پرداخت حقوق.</li>
            <li>وظایف فرعی: مراقبت کارفرما (<span class="chip">Fürsorgepflicht</span>) در برابر وفاداری و رازداری کارمند (<span class="chip">Treuepflicht</span>).</li>
          </ul>`
        },
        {
          h: "تحلیل کاریکاتور گوتس ویدنروت (صفحه ۲ جزوه 1.3)",
          de: `<ul class="clean-list ltr">
            <li><strong>Beschreibung:</strong> Ein Mann betrachtet verwirrt mit einer Lupe einen Blumentopf mit der Aufschrift <strong>ARBEITSRECHT</strong>, aus dem ein verworrenes Dickicht einzelner Gesetze wächst (Tarif-, Kündigungs-, Urlaubs-, Betriebsverfassungsrecht).</li>
            <li><strong>Interpretation:</strong> Kritik an der Zersplitterung des deutschen Arbeitsrechts – es existiert kein einheitliches „Arbeitsgesetzbuch“, sondern ein unübersichtlicher <strong>Paragrafendschungel</strong>.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>تفسیر نمره ۱: حقوق کار آلمان یک کتاب قانون واحد ندارد، بلکه از ده‌ها قانون پراکنده («جنگل قوانین / Paragrafendschungel») تشکیل شده است.</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>خیلی ساده: <strong>Fürsorgepflicht</strong> یعنی کارفرما مراقب سلامت، ایمنی و بیمه تو باشد؛ در مقابل <strong>Treuepflicht</strong> یعنی تو هم پشت شرکت را خالی نکنی، اسرار را لو ندهی و کار سیاه/رقابتی نکنی.</p>`,
      storyAlt: `<p><strong>تله رایج:</strong> کارمند نمی‌تواند وقتی خسته است برادرش را بفرستد سر کار! چون طبق <strong>§ 613 BGB</strong> وظیفه انجام کار (Arbeitspflicht) یک وظیفه <strong>کاملاً شخصی</strong> (höchstpersönlich) است.</p>`
    },
    {
      id: "sk_l7",
      title: "۷. نقشه کامل «Anforderungen an Azubis» و «کدام قانون چی رو تنظیم می‌کنه؟» 🔴",
      blocks: [
        {
          h: "۴ دسته شایستگی‌های کلیدی (Schlüsselqualifikationen) برای Azubiها",
          de: `<ul class="clean-list ltr">
            <li><strong>Fachkompetenz:</strong> Berufliches Basiswissen (IT-Hardware, Netzwerke, Grundrechenarten, Fachdeutsch).</li>
            <li><strong>Methodenkompetenz:</strong> Arbeitsplanung, strukturierte Problemlösung, Recherche &amp; Dokumentation (Berichtsheft).</li>
            <li><strong>Sozialkompetenz:</strong> Teamfähigkeit, respektvolle Kommunikation (z. B. Helpdesk bei der Stadtverwaltung Trier), Umgangsformen, Konfliktlösung.</li>
            <li><strong>Selbst-/Personalkompetenz:</strong> Motivation, Zuverlässigkeit, Pünktlichkeit, Disziplin, Belastbarkeit &amp; Lernbereitschaft.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>در سوالات کیس عملی، رفتار هر کارآموز را به یکی از این ۴ ستون وصل کن: دانش فنی = Fach | برنامه‌ریزی و مستندسازی = Methoden | تعامل و کار تیمی = Sozial | نظم، وقت‌شناسی و انگیزه = Selbstkompetenz.</li>
          </ul>`
        },
        {
          h: "نقشه سریع تشخیص قوانین در تست‌های Ankreuzaufgaben",
          de: `<ul class="clean-list ltr">
            <li>Ausbildung, Probezeit 1–4 Mon., Berichtsheft, kostenlose Mittel → <strong>BBiG</strong> (Handwerk + <strong>HwO</strong>)</li>
            <li>Unter 18 Jahre, 60 Min. Pause, max. 40 Std., Erstuntersuchung → <strong>JArbSchG</strong></li>
            <li>Erwachsene: 48 Std./Wo., 8–10 Std./Tag, 30/45 Min. Pause, 11 Std. Ruhezeit → <strong>ArbZG</strong></li>
            <li>24 Werktage Urlaub → <strong>BUrlG</strong> | 6 Wochen Lohnfortzahlung krank → <strong>EFZG</strong></li>
            <li>Schriftform Kündigung (§ 623) &amp; Grundfristen (§ 622) → <strong>BGB</strong> | Schutz &gt; 10 MA &amp; &gt; 6 Mon. / 3 Wo. Klage → <strong>KSchG</strong></li>
            <li>Nachweis Vertragsbedingungen → <strong>NachwG</strong> | Arbeitszeugnis AN → <strong>§ 109 GewO</strong></li>
            <li>Betriebsrat (privat) → <strong>BetrVG</strong> | Personalrat (Stadtverwaltung Trier) → <strong>LPersVG RLP</strong></li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>این جدول دقیقاً چک‌لیست ۵ ثانیه‌ای برای زدن تیک درست در سوالات تطبیق قوانین Herr Gent است!</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>توی امتحان Herr Gent ممکنه ۸ جمله بده و بگه جلوی هر کدوم تیک بزن کدوم قانونه! فقط دنبال <strong>کلیدواژه طلایی</strong> بگرد: «17-jährig» دیدی ➔ JArbSchG | «6 Wochen krank» ➔ EFZG | «24 Werktage» ➔ BUrlG | «30 Min. Pause nach 6 Std.» ➔ ArbZG | «Berichtsheft / 4 Monate Probezeit» ➔ BBiG!</p>`,
      storyAlt: `<p><strong>تله مقایسه دو قانون:</strong> حق دریافت گواهی پایان دوره برای کارآموز در <strong>§ 16 BBiG</strong> است، ولی برای کارمند رسمی در <strong>§ 109 GewO</strong>! و ممنوعیت فسخ با ایمیل/واتساپ برای کارآموز در <strong>§ 22 Abs. 3 BBiG</strong> و برای کارمند در <strong>§ 623 BGB</strong> آمده است.</p>`
    }
  ],

  MC_QUESTIONS: [
    // --- 1.1 BERUFSAUSBILDUNG ODER JOBBEN? (sk1..sk8) ---
    { id:"sk1", tier:1, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"Welches Defizit bei Schulabgängern nannten die Betriebe in der DIHK-Umfrage (2019, 12.467 Unternehmen) am HÄUFIGSTEN – und welches am SELTENSTEN?",
      faQ:"در نظرسنجی DIHK (۲۰۱۹ از ۱۲.۴۶۷ شرکت)، بیشترین کمبود دانش‌آموزان کدام مورد بود و کمترین کمبود کدام مورد؟",
      options:[
        {de:"Am häufigsten: Leistungsbereitschaft und Motivation (63 %) | Am seltensten: Teamfähigkeit (10 %).", fa:"بیشترین: انگیزه و آمادگی عملکرد (۶۳٪) | کمترین: کار تیمی (۱۰٪)."},
        {de:"Am häufigsten: Belastbarkeit (63 %) | Am seltensten: Interesse und Aufgeschlossenheit (10 %).", fa:"بیشترین: تاب‌آوری (۶۳٪) | کمترین: علاقه و گشودگی (۱۰٪)."},
        {de:"Am häufigsten: mündliches und schriftliches Ausdrucksvermögen (63 %) | Am seltensten: Umgangsformen (10 %).", fa:"بیشترین: بیان گفتاری و نوشتاری (۶۳٪) | کمترین: آداب معاشرت (۱۰٪)."},
        {de:"Am häufigsten: Disziplin (63 %) | Am seltensten: elementare Rechenfertigkeiten (10 %).", fa:"بیشترین: انضباط (۶۳٪) | کمترین: مهارت‌های پایه محاسبه (۱۰٪)."}
      ], ans:0,
      deExp:"DIHK-Umfrage 2019: Platz 1 = Leistungsbereitschaft & Motivation (63 %), Platz 2 = Belastbarkeit (58 %), Platz 3 = Ausdrucksvermögen (57 %), Platz 4 = Disziplin (52 %); Schlusslicht = Teamfähigkeit (10 %).",
      faExp:"تو نمودار مدادهای DIHK، بلندترین میله مال <strong>انگیزه و تلاش (۶۳٪)</strong> و کوتاه‌ترینش مال <strong>کار تیمی (۱۰٪)</strong> بود.",
      trapNote:"همه این ۸ مورد واقعی توی نمودار DIHK هستند! تله این سوال جابه‌جایی رتبه‌هاست: تاب‌آوری دوم (۵۸٪)، بیان سوم (۵۷٪) و کار تیمی آخر (۱۰٪) است.",
      hook:"DIHK: اول = Motivation (63%) | دوم = Belastbarkeit (58%) | آخر = Teamfähigkeit (10%)!" },

    { id:"sk2", tier:1, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"Welche langfristigen Vorteile sprechen laut Unterrichtsübersicht 1.1 konkret für eine abgeschlossene Facharbeiterausbildung statt bloßem Jobben?",
      faQ:"طبق برگه خلاصه 1.1، کدام مجموعه دقیقاً مزایای بلندمدت آوسبیلدونگ به جای کار ساده (Jobben) را نشان می‌دهد؟",
      options:[
        {de:"Schlüsselqualifikationen mit Aufstiegsmöglichkeiten, höhere berufliche Mobilität sowie geringeres Risiko für Arbeitslosigkeit, Langzeitarbeitslosigkeit und Armut.", fa:"مهارت‌های کلیدی با فرصت ارتقا، تحرک شغلی بالاتر و ریسک کمتر بیکاری، بیکاری طولانی‌مدت و فقر."},
        {de:"Höhere Einstiegsvergütung als ungelernte Vollzeitjobs bereits im 1. Lehrjahr sowie tariflicher Anspruch auf unbefristete Übernahme im Betrieb.", fa:"درآمد بیشتر از کار تمام‌وقت ساده از همان سال اول و حق تعرفه‌ای برای استخدام دائمی در شرکت."},
        {de:"Automatische Gleichstellung mit einem Hochschulabschluss beim Durchschnittsverdienst sowie Befreiung von der Probezeit im späteren Arbeitsvertrag.", fa:"برابری خودکار حقوق با دانشگاهیان و معافیت از دوره آزمایشی در قراردادهای کار بعدی."},
        {de:"Gesetzlicher Schutz vor jeder betriebsbedingten Kündigung sowie Anspruch auf mindestens 30 Werktage Mindesturlaub nach dem BUrlG.", fa:"حمایت قانونی در برابر هرگونه اخراج اقتصادی و حداقل ۳۰ روز مرخصی طبق BUrlG."}
      ], ans:0,
      deExp:"Ausbildung lohnt sich (Padlet 1.1): 1. Schlüsselqualifikationen & Aufstieg, 2. berufliche Mobilität, 3. geringeres Arbeitslosigkeitsrisiko, 4. geringeres Risiko langer Arbeitslosigkeit, 5. geringeres Armutsrisiko.",
      faExp:"آوسبیلدونگ در سال اول درآمدش کمتر از کار ساده‌ست و تضمین استخدام دائمی یا عدم اخراج هم نداره؛ ارزشش در مهارت کلیدی، تحرک شغلی و امنیت بلندمدته.",
      trapNote:"گزینه ۲ (درآمد بیشتر در سال اول و استخدام تضمینی) و گزینه ۴ (۳۰ روز در BUrlG) تله‌های رایجند؛ BUrlG فقط ۲۴ Werktag دارد و درآمد سال اول آوسبیلدونگ معمولاً کمتر از کار تمام‌وقت ساده است.",
      hook:"۵ مزیت آوسبیلدونگ: ارتقا + تحرک شغلی + بیکاری کمتر + بیکاری طولانی کمتر + فقر کمتر!" },

    { id:"sk3", tier:1, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"Welche Aussage gibt die Zahlen im IAB-Liniendiagramm „Bildung schützt vor Arbeitslosigkeit“ (2008–2018, Padlet 1.1) korrekt wieder?",
      faQ:"کدام جمله آمار نمودار خطی «آموزش از بیکاری محافظت می‌کند» (IAB، ۲۰۰۸ تا ۲۰۱۸) را دقیق بیان می‌کند؟",
      options:[
        {de:"2018 lag die Arbeitslosenquote ohne Ausbildung bei 17,4 %, insgesamt bei 5,3 % und mit abgeschlossener Ausbildung bei nur 3,0 % (fast sechsmal niedriger).", fa:"در ۲۰۱۸ نرخ بیکاری بدون آوسبیلدونگ ۱۷.۴٪، کل جامعه ۵.۳٪ و با آوسبیلدونگ فقط ۳.۰٪ بود (تقریباً ۶ برابر کمتر)."},
        {de:"2018 lag die Arbeitslosenquote ohne Ausbildung bei 20,1 %, insgesamt bei 7,7 % und mit abgeschlossener Ausbildung bei 5,2 %.", fa:"در ۲۰۱۸ بدون آوسبیلدونگ ۲۰.۱٪، کل جامعه ۷.۷٪ و با آوسبیلدونگ ۵.۲٪ بود."},
        {de:"Zwischen 2008 und 2018 sank die Arbeitslosenquote ohne Ausbildung auf 5,3 %, während der Gesamtdurchschnitt auf 3,0 % fiel.", fa:"بین ۲۰۰۸ تا ۲۰۱۸ بیکاری بدون آوسبیلدونگ به ۵.۳٪ و کل جامعه به ۳.۰٪ رسید."},
        {de:"Im Jahr 2009 erreichte die Quote ohne Ausbildung 17,4 % und stieg bis 2018 kontinuierlich auf 21,9 % an.", fa:"در ۲۰۰۹ بیکاری بی‌مدرک ۱۷.۴٪ بود و تا ۲۰۱۸ به ۲۱.۹٪ افزایش یافت."}
      ], ans:0,
      deExp:"IAB-Graph: 2008 = 20,1 % / 7,7 % / 5,2 % (Höchststand 2009: 21,9 %) → 2018 = 17,4 % (ohne) / 5,3 % (insgesamt) / 3,0 % (mit Ausbildung).",
      faExp:"تو سال ۲۰۱۸: بی‌مدرک <strong>17,4 %</strong>، کل جامعه <strong>5,3 %</strong> و با آوسبیلدونگ <strong>3,0 %</strong> بود.",
      trapNote:"تله خیلی دقیق گزینه ۲: عددهای ۲۰.۱٪، ۷.۷٪ و ۵.۲٪ واقعی‌اند، اما مال سال <strong>۲۰۰۸</strong> هستند نه سال <strong>۲۰۱۸</strong>! و ۲۱.۹٪ اوج سال ۲۰۰۹ بود.",
      hook:"IAB 2008: 20,1 / 7,7 / 5,2 ➔ IAB 2018: 17,4 / 5,3 / 3,0!" },

    { id:"sk4", tier:2, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"Ralf (28, ohne Abschluss) verdient in der Gastronomie in Luxemburg mit Trinkgeld zeitweise 2.500 €. Welches sachliche Gegenargument wiegt in einer Pro-/Contra-Diskussion am schwersten?",
      faQ:"رالف ۲۸ ساله بدون مدرک تو رستوران لوکزامبورگ با انعام گاهی ۲.۵۰۰ یورو می‌گیرد. قوی‌ترین استدلال منطقی علیه تصمیمش چیست؟",
      options:[
        {de:"Trinkgeld ist schwankend und zählt nicht für Rente oder Krankengeld; ohne Abschluss bleiben Aufstieg, Mobilität und Absicherung bei Krankheit oder Jobverlust schwach.", fa:"انعام ناپایدار است و در بازنشستگی/بیماری حساب نمی‌شود؛ بدون مدرک رسمی، ارتقا، تحرک شغلی و امنیت هنگام بیماری یا بیکاری ضعیف است."},
        {de:"Ein Auszubildender im dualen System verdient ab dem 2. Lehrjahr tariflich mehr als 2.500 € netto und sammelt zusätzlich steuerfreies Trinkgeld.", fa:"کارآموز از سال دوم تعرفه‌ای بیش از ۲.۵۰۰ یورو خالص می‌گیرد."},
        {de:"Ohne abgeschlossene Ausbildung darf man in Deutschland ab dem 30. Lebensjahr keinen unbefristeten Arbeitsvertrag mehr abschließen.", fa:"بدون مدرک رسمی از ۳۰ سالگی به بعد نمی‌توان قرارداد کار دائمی در آلمان بست."},
        {de:"Die Tätigkeit als Grenzpendler in Luxemburg schließt Ansprüche auf gesetzliche Renten- oder Krankenversicherung vollständig aus.", fa:"کار مرزی در لوکزامبورگ به‌طور کامل بیمه بازنشستگی و درمان را از بین می‌برد."}
      ], ans:0,
      deExp:"Fall Ralf (Padlet 1.1): Kurzfristig ordentliches Geld, aber langfristig riskant (Trinkgeld nicht rentenwirksam, körperliche Belastung, fehlender Abschluss → hohes Arbeitslosigkeits- und Armutsrisiko).",
      faExp:"کار مرزی در لوکزامبورگ قانونی است و بیمه پایه خودش را دارد، اما انعام تو بیمه حساب نمی‌شود و نبود مدرک رسمی در بلندمدت ریسک بیکاری و فقر را بالا می‌برد.",
      trapNote:"گزینه‌های ۳ و ۴ اطلاعات حقوقی غلط می‌دهند؛ کار بدون مدرک بالای ۳۰ سال و کار مرزی لوکزامبورگ هر دو قانونی‌اند، ولی مشکل اصلی رالف ناامنی بلندمدت و بی‌مدرکی است.",
      hook:"کیس Ralf = کوتاه‌مدت پول نقد خوب، بلندمدت بی‌بازنشستگی روی انعام + بی‌مدرک و پرریسک!" },

    { id:"sk5", tier:2, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"Wie ist „relative Einkommensarmut“ im Padlet 1.1 (iwd 2023 / Katapult) definiert, und welche Reihenfolge der gefährdeten Gruppen stimmt?",
      faQ:"«فقر درآمدی نسبی» در جزوه 1.1 چطور تعریف شده و ترتیب گروه‌های پرریسک طبق آمار iwd (۲۰۲۳) کدام است؟",
      options:[
        {de:"Weniger als 60 % des mittleren Äquivalenzeinkommens (Median); Reihenfolge: 1. Erwerbslose (50,7 %), 2. Alleinerziehende (41,0 %), 3. ohne dt. Staatsangehörigkeit (35,5 %).", fa:"کمتر از ۶۰٪ درآمد میانه (Median)؛ ترتیب: ۱) بیکاران (۵۰.۷٪)، ۲) تک‌والدها (۴۱.۰٪)، ۳) غیراتباع آلمان (۳۵.۵٪)."},
        {de:"Weniger als 50 % des durchschnittlichen Bruttoeinkommens; Reihenfolge: 1. Alleinerziehende (50,7 %), 2. Erwerbslose (41,0 %), 3. ohne dt. Staatsangehörigkeit (35,5 %).", fa:"کمتر از ۵۰٪ میانگین ناخالص؛ رتبه ۱ تک‌والدها و رتبه ۲ بیکاران."},
        {de:"Weniger als 60 % des mittleren Äquivalenzeinkommens (Median); Reihenfolge: 1. Alleinerziehende (50,7 %), 2. ohne dt. Staatsangehörigkeit (41,0 %), 3. Erwerbslose (35,5 %).", fa:"کمتر از ۶۰٪ میانه، اما با جابه‌جایی رتبه‌ها (تک‌والدها اول و بیکاران سوم)."},
        {de:"Weniger als 60 % des gesetzlichen Mindestlohns; Reihenfolge: 1. Erwerbslose (50,7 %), 2. ohne dt. Staatsangehörigkeit (41,0 %), 3. Alleinerziehende (35,5 %).", fa:"کمتر از ۶۰٪ حداقل دستمزد قانونی با جابه‌جایی رتبه ۲ و ۳."}
      ], ans:0,
      deExp:"iwd / Stat. Bundesamt 2023: Relative Armut = < 60 % des Medians. Gefährdete Gruppen: Erwerbslose 50,7 % > Alleinerziehende 41,0 % > ohne deutsche Staatsangehörigkeit 35,5 %.",
      faExp:"آستانه فقر نسبی دقیقاً کمتر از <strong>60 % Median</strong> است و ترتیب ریسک: ۱) بیکاران ۵۰.۷٪، ۲) تک‌والدها ۴۱.۰٪، ۳) غیراتباع ۳۵.۵٪.",
      trapNote:"حواست به دو تله هم‌زمان باشد: اول معیار (۶۰٪ِ <u>Median</u> نه میانگین و نه Mindestlohn)، دوم ترتیب (بیکاران اولند با ۵۰.۷٪، نه تک‌والدها!).",
      hook:"فقر نسبی = < 60 % Median | ترتیب iwd: بیکار (50,7%) > تک‌والد (41,0%) > غیراتباع (35,5%)!" },

    { id:"sk6", tier:2, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"Welche Aussage zum monatlichen Durchschnittsverdienst 2019 (Text „Eine gute Ausbildung ist wichtig“, Padlet 1.1) ist korrekt?",
      faQ:"طبق متن «یک آموزش خوب مهم است» در جزوه 1.1، آمار درآمد ناخالص ماهانه در سال ۲۰۱۹ کدام است؟",
      options:[
        {de:"Akademiker: 5.235 € brutto | Vollzeitbeschäftigte mit Berufsausbildung (unterhalb Abitur): 3.280 € brutto | ohne Berufsausbildung: 2.513 € brutto.", fa:"دانشگاهیان ۵.۲۳۵ € | شاغلان تمام‌وقت با آوسبیلدونگ ۳.۲۸۰ € | بدون آوسبیلدونگ ۲.۵۱۳ € ناخالص."},
        {de:"Akademiker: 5.235 € netto | Vollzeitbeschäftigte mit Berufsausbildung: 3.280 € netto | ohne Berufsausbildung: 2.513 € netto.", fa:"همان سه عدد اما به صورت خالص (Netto) به جای ناخالص (Brutto)."},
        {de:"Akademiker: 4.235 € brutto | Vollzeitbeschäftigte mit Berufsausbildung: 2.980 € brutto | ohne Berufsausbildung: 2.513 € brutto.", fa:"دانشگاهیان ۴.۲۳۵ € و با آوسبیلدونگ ۲.۹۸۰ € ناخالص."},
        {de:"Akademiker: 5.235 € brutto | Vollzeitbeschäftigte mit Berufsausbildung: 2.513 € brutto | ohne Berufsausbildung: 3.280 € brutto.", fa:"جابه‌جا کردن عدد افراد با آوسبیلدونگ و بی‌مدرک."}
      ], ans:0,
      deExp:"Padlet 1.1 S. 2 (2019, BRUTTO!): Akademiker 5.235 € > Berufsausbildung 3.280 € > ohne Ausbildung 2.513 € (Differenz Ausbildung vs. ungelernt = +767 €/Monat).",
      faExp:"دقت کن هر سه عدد <strong>Brutto (ناخالص)</strong> هستند! داشتن آوسبیلدونگ به طور میانگین ماهی ۷۶۷ یورو بیشتر از بی‌مدرکی درآمد دارد.",
      trapNote:"گزینه ۲ دقیقاً همان اعداد درست را گذاشته اما کلمه <strong>netto</strong> را جایگزین <strong>brutto</strong> کرده است — تله بسیار ظریف!",
      hook:"2019 BRUTTO: بی‌مدرک 2.513 € < آوسبیلدونگ 3.280 € < دانشگاهی 5.235 €!" },

    { id:"sk7", tier:2, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"Wie ist der Sinnspruch „Lehrjahre sind keine Herrenjahre“ im Lichte des heutigen Berufsbildungsgesetzes (§ 14 BBiG) differenziert zu bewerten?",
      faQ:"ضرب‌المثل «سال‌های شاگردی، سال‌های اربابی نیست» از نگاه قانون فعلی آموزش حرفه‌ای (§ 14 BBiG) چطور ارزیابی می‌شود؟",
      options:[
        {de:"Azubis müssen von Grund auf lernen und auch einfache Übungsaufgaben übernehmen, haben aber Anspruch auf respektvollen Umgang und ausschließlich ausbildungszweckdienliche Tätigkeiten.", fa:"کارآموز باید از پایه یاد بگیرد و کارهای ساده تمرینی را بپذیرد، اما حق برخورد محترمانه دارد و فقط باید کارهای مرتبط با هدف آموزشی بگیرد."},
        {de:"Azubis müssen im 1. Lehrjahr zunächst allgemeine betriebsfremde Hilfsdienste (z. B. Reinigung, Kaffeekochen) leisten und erst ab dem 2. Lehrjahr Fachaufgaben übernehmen.", fa:"کارآموز در سال اول باید کارهای عمومی بی‌ربط به رشته (نظافت، قهوه) انجام دهد و از سال دوم وارد کار تخصصی شود."},
        {de:"Der Spruch ist rechtlich vollständig überholt, da Auszubildende ab dem ersten Tag genau dieselben Entscheidungsbefugnisse und Arbeitsaufgaben wie Fachkräfte besitzen.", fa:"ضرب‌المثل کاملاً منسوخ است چون کارآموز از روز اول دقیقاً همان اختیارات و وظایف متخصصان را دارد."},
        {de:"Nach § 14 BBiG dürfen Auszubildenden grundsätzlich keinerlei einfache oder wiederholende Routinetätigkeiten übertragen werden.", fa:"طبق § 14 BBiG سپردن هرگونه کار ساده یا روتین به کارآموز ممنوع است."}
      ], ans:0,
      deExp:"§ 14 Abs. 3 BBiG: Nur Aufgaben übertragen, die dem Ausbildungszweck dienen und den körperlichen Kräften angemessen sind. Einfache fachliche Routine (z. B. Tickets erfassen, Patchkabel verlegen) ist zulässig, sachfremdes Ausnutzen nicht!",
      faExp:"جواب حرفه‌ای دوطرفه است: کارهای سادهِ <u>مرتبط با شغل</u> (مثل ثبت تیکت یا مرتب‌سازی کابل شبکه) کاملاً مجاز و بخشی از یادگیری است، ولی کارهای بی‌ربط به شغل (مثل نظافت عمومی یا کار شخصی رئیس) ممنوع!",
      trapNote:"گزینه ۴ هم اشتباه است چون کارهای ساده روتین اگر مرتبط با رشته باشند کاملاً مجازند!",
      hook:"کار ساده مرتبط با Ausbildungszweck ✅ | کار بی‌ربط به شغل ❌!" },

    { id:"sk8", tier:3, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"Welche Kernaussage lässt sich aus dem OECD-Diagramm „Was vom Bruttoeinkommen übrig bleibt“ (Padlet 1.1 Seite 4) für alleinstehende Arbeitnehmer in Deutschland ableiten?",
      faQ:"از نمودار OECD صفحه ۴ جزوه 1.1 («چقدر از درآمد ناخالص می‌ماند») چه نتیجه‌ای برای کارمندان مجرد در آلمان می‌گیریم؟",
      options:[
        {de:"Deutschland weist bei Arbeitseinkommen eine sehr hohe Steuer- und Abgabenlast auf; der prozentuale Nettoanteil liegt im OECD-Vergleich ganz unten (um ca. 50–55 %).", fa:"آلمان بار مالیات و بیمه بسیار بالایی روی دستمزد کار دارد و سهم خالص (Netto) در مقایسه OECD در پایین‌ترین رده‌ها (حدود ۵۰ تا ۵۵٪) قرار دارد."},
        {de:"Deutschland liegt beim prozentualen Nettoanteil im oberen Mittelfeld direkt hinter der Schweiz und den Niederlanden (rund 70–75 %).", fa:"آلمان از نظر درصد حقوق خالص در نیمه بالایی جدول دقیقاً پشت سوئیس و هلند قرار دارد."},
        {de:"In Deutschland steigt der prozentuale Nettoanteil bei doppeltem Durchschnittslohn deutlich über den Anteil bei halbem Durchschnittslohn.", fa:"در آلمان با دو برابر شدن میانگین حقوق، درصد سهم خالص بیشتر از نصف میانگین می‌شود."},
        {de:"Das Diagramm vergleicht ausschließlich die Unternehmenssteuern (Körperschaft- und Gewerbesteuer) von Kapitalgesellschaften.", fa:"این نمودار فقط مالیات شرکت‌های سرمایه‌ای را مقایسه می‌کند."}
      ], ans:0,
      deExp:"OECD-Grafik (Padlet 1.1 S. 4): Deutschland = Hochsteuerland auf Arbeit und abhängige Beschäftigung (Schweiz ganz oben ~75–80 %, Deutschland unten ~50–55 %; wegen Steuerprogression sinkt der prozentuale Nettoanteil bei höherem Lohn).",
      faExp:"تو نمودار نقطه‌ای، آلمان نزدیک ته جدول بود (در برابر سوئیس در صدر) و به خاطر مالیات تصاعدی، با دو برابر شدن حقوق درصد خالصِ باقی‌مانده کمتر هم می‌شود (نه بیشتر!).",
      trapNote:"تله گزینه ۳: در مالیات تصاعدی (Steuerprogression) وقتی حقوق دو برابر می‌شود، درصد مالیات بیشتر می‌شود پس <u>درصد</u> خالصِ باقی‌مانده پایین‌تر می‌آید!",
      hook:"OECD = آلمان ته جدول (Hochsteuerland روی کارمندی) + مالیات تصاعدی!" },

    // --- 1.2 DUALES SYSTEM & BERUFSAUSBILDUNGSVERTRAG (sk9..sk22) ---
    { id:"sk9", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Wie sind im „Dualen System der Berufsausbildung“ die Aufgaben zwischen Ausbildungsbetrieb, Berufsschule und Kammern (IHK/HWK) verteilt?",
      faQ:"در سیستم دوگانه آوسبیلدونگ آلمان، تقسیم وظایف بین شرکت، مدرسه حرفه‌ای و اتاق‌ها (IHK/HWK) دقیقاً چطور است؟",
      options:[
        {de:"Betrieb: fachpraktische Ausbildung | Berufsschule: Fachtheorie & Allgemeinbildung | Kammern: Überwachung, Vertragseintragung, überbetriebliche Ausbildung & Prüfungen.", fa:"محل کار: آموزش عملی تخصصی | مدرسه: تئوری تخصصی و عمومی | اتاق‌ها: نظارت، ثبت قرارداد، آموزش فراشرکتی و برگزاری امتحانات."},
        {de:"Betrieb: fachpraktische Ausbildung & Abschlussprüfung | Berufsschule: Fachtheorie & Vertragsregistrierung | Kammern: Zahlung der Ausbildungsvergütung.", fa:"محل کار: عملی و امتحان نهایی | مدرسه: ثبت قرارداد | اتاق‌ها: پرداخت حقوق کارآموز."},
        {de:"Betrieb: Fachtheorie & Allgemeinbildung | Berufsschule: fachpraktische Ausbildung & Prüfungsabnahme | Kammern: Erstellung des schulischen Stundenplans.", fa:"جابه‌جا کردن نقش شرکت و مدرسه، و تعیین برنامه کلاسی توسط اتاق‌ها."},
        {de:"Betrieb & Berufsschule überwachen sich gegenseitig ohne externe Instanz; Kammern treten nur bei Rechtsstreitigkeiten vor dem Arbeitsgericht auf.", fa:"نظارت متقابل بدون نقش اتاق‌ها در ثبت قرارداد و امتحان."}
      ], ans:0,
      deExp:"Duales System (Padlet 1.2 S. 1): 2 Lernorte (Betrieb = Praxis, Berufsschule = Fachtheorie & Allgemeinbildung) + Kammern (IHK/HWK: Überwachung, Verzeichnis/Lehrlingsrolle, überbetriebliche Ausbildung, Prüfungen).",
      faExp:"دقیقاً ساختار نمودار صفحه ۱ جزوه 1.2: دو مکان یادگیری (محل کار + مدرسه) به همراه نظارت، ثبت قرارداد و امتحانات توسط IHK/HWK.",
      trapNote:"مراقب گزینه ۲ باش: ثبت قرارداد و برگزاری امتحان نهایی هر دو کار <strong>IHK/HWK</strong> است، و پرداخت حقوق کارآموز وظیفه <strong>شرکت</strong> است!",
      hook:"Betrieb=عملی | Berufsschule=تئوری و عمومی | IHK/HWK=نظارت + ثبت + امتحان!" },

    { id:"sk10", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Welche Gesetze bilden die zentrale bundeseinheitliche Rechtsgrundlage für die duale Berufsausbildung in Deutschland?",
      faQ:"کدام قوانین پایه حقوقی اصلی و سراسری آوسبیلدونگ دوگانه در آلمان هستند؟",
      options:[
        {de:"Das Berufsbildungsgesetz (BBiG) – sowie für Ausbildungsberufe im Handwerk ergänzend die Handwerksordnung (HwO).", fa:"قانون آموزش حرفه‌ای (BBiG) — و برای مشاغل صنایع دستی به‌طور تکمیلی قانون اصناف (HwO)."},
        {de:"Das Bürgerliche Gesetzbuch (BGB §§ 611a ff.) als Hauptgesetz – ergänzt durch das Handelsgesetzbuch (HGB) im Handwerk.", fa:"قانون مدنی (BGB) به عنوان قانون اصلی و قانون تجارت (HGB) در صنایع دستی."},
        {de:"Das Kündigungsschutzgesetz (KSchG) – sowie für jugendliche Auszubildende ausschließlich das Arbeitszeitgesetz (ArbZG).", fa:"قانون حمایت از اخراج (KSchG) و برای جوانان فقط قانون ساعات کار بزرگسالان (ArbZG)."},
        {de:"Das Betriebsverfassungsgesetz (BetrVG) – sowie im öffentlichen Dienst ausschließlich das Tarifvertragsgesetz (TVG).", fa:"قانون شورای کارمندان (BetrVG) و در بخش دولتی فقط قانون تعرفه‌ها (TVG)."}
      ], ans:0,
      deExp:"Padlet 1.2 S. 3: BBiG gilt bundeseinheitlich für die Berufsausbildung; im Handwerk gelten zusätzlich die Bestimmungen der Handwerksordnung (HwO).",
      faExp:"برای هر رشته آوسبیلدونگ در کل آلمان قانون مادر <strong>BBiG</strong> است (و برای رشته‌های صنایع دستی مثل برق‌کار ساختمان یا نانوا، <strong>HwO</strong> هم کنارش اعمال می‌شود).",
      trapNote:"BGB قانون پایه <u>قرارداد کار عادی</u> است نه قانون اصلی آوسبیلدونگ؛ و برای جوانان زیر ۱۸ سال JArbSchG حاکم است نه ArbZG.",
      hook:"قانون مادر آوسبیلدونگ = BBiG (+ HwO برای صنایع دستی)!" },

    { id:"sk11", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Wer schließt den Berufsausbildungsvertrag rechtlich ab – und wodurch unterscheidet sich der „Ausbildende“ vom „Ausbilder“?",
      faQ:"چه کسانی طرفین قانونی قرارداد آوسبیلدونگ هستند و تفاوت دقیق «Ausbildender» با «Ausbilder» چیست؟",
      options:[
        {de:"Vertragspartner sind Ausbildender (Betrieb) und Auszubildender (bei Minderjährigen + gesetzliche Vertreter); der Ausbilder ist die persönlich/fachlich geeignete Person (mit AEVO), die ausbildet.", fa:"طرفین قرارداد «Ausbildender» (شرکت/شهرداری) و کارآموز (زیر ۱۸ + والدین) هستند؛ «Ausbilder» فرد واجد صلاحیت (دارای AEVO) است که آموزش می‌دهد."},
        {de:"Vertragspartner sind Ausbilder (Abteilungsleiter) und Auszubildender; der Ausbildende ist der zuständige Ausbildungsberater der IHK.", fa:"طرفین قرارداد مربی و کارآموز هستند و Ausbildender مشاور IHK است."},
        {de:"Ausbildender bezeichnet den minderjährigen Auszubildenden im 1. Lehrjahr, während Ausbilder den Ausbildungsbetrieb als juristische Person bezeichnet.", fa:"Ausbildender یعنی کارآموز سال اول و Ausbilder یعنی خود شرکت."},
        {de:"Vertragspartner sind Ausbildender und IHK; jeder Facharbeiter mit mindestens 3 Jahren Berufserfahrung ist automatisch ohne Prüfung Ausbilder.", fa:"طرفین قرارداد شرکت و IHK هستند و هر متخصص با ۳ سال سابقه بدون امتحان Ausbilder می‌شود."}
      ], ans:0,
      deExp:"Vertragspartner = Ausbildender (Betrieb, z. B. Stadtverwaltung Trier) + Auszubildender (+ Eltern unter 18). Ausbilder braucht fachliche & persönliche Eignung (AEVO; im zulassungspflichtigen Handwerk i. d. R. Meisterprüfung).",
      faExp:"این سه کلمه خیلی شبیه هم‌اند ولی کاملاً فرق دارند: <strong>Ausbildender</strong> = شرکت/شهرداری | <strong>Ausbilder</strong> = مربی با مدرک AEVO | <strong>Auszubildender</strong> = کارآموز.",
      trapNote:"حتی یک متخصص با ۱۰ سال سابقه هم بدون مدرک صلاحیت آموزشی (<strong>AEVO</strong>) نمی‌تواند رسمی Ausbilder شود (گزینه ۴ غلط است)!",
      hook:"Ausbildender = شرکت | Ausbilder = مربی با AEVO | Auszubildender = کارآموز!" },

    { id:"sk12", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Welche Angaben gehören gemäß § 11 BBiG (Padlet 1.2) zwingend zu den gesetzlichen Mindestangaben eines Berufsausbildungsvertrages?",
      faQ:"طبق § 11 BBiG (جزوه 1.2)، کدام مجموعه اجباراً جزو بندهای پایه قرارداد آوسبیلدونگ است؟",
      options:[
        {de:"Art/Gliederung/Ziel der Ausbildung, Beginn & Dauer, Maßnahmen außerhalb, tägliche Zeit, Probezeit, Vergütung, Urlaub, Kündigungsvoraussetzungen und Tarif-/Betriebsvereinbarungshinweis.", fa:"نوع/برنامه/هدف آموزش، شروع و مدت، آموزش خارج از محل کار، ساعت کار روزانه، Probezeit، حقوق Vergütung، مرخصی، شرایط فسخ و اشاره به تعرفه/توافق‌نامه."},
        {de:"Art/Ziel der Ausbildung, Beginn & Dauer, Probezeit, Vergütung sowie eine verbindliche unbefristete Übernahmegarantie nach der Abschlussprüfung.", fa:"نوع و هدف، شروع و مدت، Probezeit، حقوق و یک تضمین اجباری استخدام دائمی پس از امتحان نهایی."},
        {de:"Ausbildungsberuf, tägliche Ausbildungszeit, Steuer-Identifikationsnummer, Sozialversicherungsnachweis sowie Urlaubsnachweis der bisherigen Schule.", fa:"رشته، ساعت روزانه، شماره مالیاتی، مدرک بیمه اجتماعی و گواهی مرخصی مدرسه قبلی."},
        {de:"Beginn & Dauer, Vergütung und Urlaub; Probezeit und Kündigungsvoraussetzungen werden im Ausbildungsvertrag erst nach dem 1. Lehrjahr schriftlich ergänzt.", fa:"شروع، حقوق و مرخصی؛ اما Probezeit و شرایط فسخ بعد از سال اول اضافه می‌شوند."}
      ], ans:0,
      deExp:"§ 11 BBiG (9 Punkte im Padlet 1.2): Art/Gliederung/Ziel, Beginn/Dauer, Maßnahmen außerhalb, tägliche Ausbildungszeit, Probezeit, Zahlung/Höhe Vergütung, Urlaub, Kündigungsvoraussetzungen, Hinweis auf Tarif-/Betriebs-/Dienstvereinbarungen.",
      faExp:"دقیقاً ۹ بند قانونی صفحه ۳ جزوه 1.2! تضمین استخدام دائمی (گزینه ۲) در شروع آموزش ممنوع/غیرالزامی است و Steuer-ID هم جزو مدارک جداگانه منابع انسانی است نه بند قرارداد.",
      trapNote:"تله گزینه ۲ خیلی رایج است: توافق الزام‌آور برای ماندن/ادامه کار اصلاً در شروع قرارداد آوسبیلدونگ نوشته نمی‌شود (طبق § 12 BBiG فقط در ۶ ماه آخر معتبر است)!",
      hook:"§ 11 BBiG = هدف + مدت + مکان خارجی + ساعت + Probezeit + Vergütung + مرخصی + فسخ + تعرفه!" },

    { id:"sk13", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Welche drei Kernbestandteile legt die staatliche „Ausbildungsordnung“ für jeden anerkannten Ausbildungsberuf verbindlich fest (Padlet 1.2)?",
      faQ:"طبق جزوه 1.2، «مقررات آموزشی» (Ausbildungsordnung) برای هر رشته رسمی کدام ۳ بخش را در سراسر آلمان یکسان تعیین می‌کند؟",
      options:[
        {de:"Das Berufsbild (Kenntnisse & Fertigkeiten), den Ausbildungsrahmenplan (sachliche/zeitliche Gliederung) und die Prüfungsanforderungen (Zwischen- und Abschlussprüfung).", fa:"تصویر شغلی (دانش و مهارت‌ها)، برنامه چارچوب آموزشی (روند محتوایی/زمانی) و الزامات امتحانات میان‌دوره و پایانی."},
        {de:"Die Höhe der monatlichen Ausbildungsvergütung, die Anzahl der jährlichen Urlaubstage sowie die Länge der Probezeit im Betrieb.", fa:"مبلغ حقوق ماهانه کارآموزی، تعداد روزهای مرخصی سالانه و مدت دوره آزمایشی در شرکت."},
        {de:"Den individuellen Stundenplan der Berufsschule, die Schulferien des Bundeslandes sowie die Sitzverteilung im Personalrat.", fa:"برنامه کلاسی مدرسه حرفه‌ای، تعطیلات ایالت و ترکیب شورای کارمندان."},
        {de:"Die fachliche Eignung des Ausbilders (AEVO), die Kammergebühren der IHK sowie die betriebliche Kündigungsfrist nach der Probezeit.", fa:"صلاحیت مربی (AEVO)، هزینه‌های اتاق IHK و مهلت فسخ بعد از دوره آزمایشی."}
      ], ans:0,
      deExp:"Padlet 1.2 S. 3: Ausbildungsordnung umfasst: 1. Berufsbild, 2. Ausbildungsrahmenplan, 3. Prüfungsanforderungen (Zwischen- und Abschlussprüfung).",
      faExp:"Ausbildungsordnung استاندارد ملی یک رشته (مثلاً FiSi) در کل آلمان است تا همه یک مهارت واحد یاد بگیرند؛ اما پول (Vergütung) و مرخصی در قرارداد یا Tarifvertrag (مثل TVAöD) تعیین می‌شوند.",
      trapNote:"گزینه ۲ تله کلاسیک است: حقوق کارآموزی و روزهای مرخصی هرگز در Ausbildungsordnung نیستند!",
      hook:"Ausbildungsordnung = Berufsbild + Ausbildungsrahmenplan + Prüfung!" },

    { id:"sk14", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Welche der folgenden Kombinationen umfasst AUSSCHLIESSLICH gesetzliche Pflichten des Ausbildenden (Betriebs) – also Rechte des Azubis?",
      faQ:"کدام مجموعه فقط و فقط شامل وظایف قانونی شرکت (Ausbildender) — یعنی حقوق کارآموز — است؟",
      options:[
        {de:"Ausbildungsmittel kostenlos bereitstellen, für Berufsschule und Prüfungen freistellen, nur ausbildungszweckdienliche Aufgaben übertragen und ein Zeugnis ausstellen.", fa:"تامین رایگان وسایل آموزشی، آزاد کردن برای مدرسه و امتحانات، سپردن فقط کارهای مرتبط با هدف آموزش و صدور گواهی پایان دوره."},
        {de:"Ausbildungsmittel kostenlos bereitstellen, den Ausbildungsnachweis (Berichtsheft) wöchentlich selbst führen und die Berufsschulnoten festlegen.", fa:"تامین رایگان وسایل، نوشتن هفتگی دفترچه گزارش توسط خود شرکت و تعیین نمرات مدرسه."},
        {de:"Kenntnisse vermitteln, für Prüfungen freistellen, über Betriebsgeheimnisse Stillschweigen bewahren und Werkzeuge pfleglich behandeln.", fa:"آموزش دادن، آزاد کردن برای امتحان، رازداری درباره اسرار شرکت و مراقبت از ابزارها."},
        {de:"Vergütung zahlen, geeigneten Ausbilder stellen und die privaten Wohnungs- sowie Fahrtkosten des Auszubildenden zur Berufsschule vollständig erstatten.", fa:"پرداخت حقوق، تعیین مربی و پرداخت قانونی کل هزینه اجاره خانه و رفت‌وآمد مدرسه."}
      ], ans:0,
      deExp:"Pflichten des Ausbildenden (§ 14 BBiG = Rechte des Azubis): Kenntnisse vermitteln, Ausbilder stellen, Ausbildungsmittel kostenlos, Freistellung, charakterliche/gesundheitliche Fürsorge, nur Ausbildungszweck-Aufgaben, Vergütung, Zeugnis.",
      faExp:"خیلی دقت کن: تو گزینه ۳ «رازداری و مراقبت از ابزار» وظیفه کارآموز است نه شرکت؛ تو گزینه ۲ نوشتن Berichtsheft وظیفه کارآموز است (شرکت فقط کنترل و امضا می‌کند).",
      trapNote:"اینجا گزینه‌های ۲ و ۳ دو تا وظیفه درست شرکت را با یک وظیفه کارآموز قاطی کرده‌اند تا حواست پرت شود!",
      hook:"وظیفه شرکت = آموزش + مربی + وسایل رایگان + Freistellung + کار مرتبط + حقوق + Zeugnis!" },

    { id:"sk15", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Welche Kombination enthält AUSSCHLIESSLICH gesetzliche Pflichten des Auszubildenden nach § 13 BBiG (blaue Box, Padlet 1.2)?",
      faQ:"کدام مجموعه فقط و فقط شامل وظایف قانونی کارآموز (§ 13 BBiG — کادر آبی جزوه 1.2) است؟",
      options:[
        {de:"Aufgaben sorgfältig ausführen, an Berufsschule/Maßnahmen teilnehmen, Weisungen folgen, Betriebsordnung beachten, Werkzeuge pfleglich behandeln, Schweigepflicht und Berichtsheft führen.", fa:"انجام دقیق وظایف، شرکت در مدرسه و دوره‌ها، پیروی از دستورات، رعایت نظم محیط کار، مراقبت از ابزارها، رازداری و نوشتن Berichtsheft."},
        {de:"Aufgaben sorgfältig ausführen, Weisungen folgen, Schweigepflicht wahren und die erforderlichen Fachbücher/Werkzeuge für die Prüfung auf eigene Kosten beschaffen.", fa:"انجام دقیق وظایف، پیروی از دستورات، رازداری و خرید ابزار و کتاب‌های آزمون با هزینه شخصی."},
        {de:"Berufsschule besuchen, Berichtsheft führen, den Ausbildungsvertrag selbst bei der IHK eintragen lassen und die Prüfungsgebühren zahlen.", fa:"شرکت در مدرسه، نوشتن گزارش، ثبت قرارداد در IHK و پرداخت هزینه‌های امتحان توسط کارآموز."},
        {de:"Werkzeuge pfleglich behandeln, Betriebsordnung beachten, ein Abschlusszeugnis selbst entwerfen und die ärztliche Erstuntersuchung der IHK einreichen.", fa:"مراقبت از ابزار، رعایت مقررات، نوشتن گواهی پایان دوره و ارسال قرارداد به IHK."}
      ], ans:0,
      deExp:"§ 13 BBiG (blaue Box Padlet 1.2): Lern-/Sorgfaltspflicht, Berufsschulbesuch, Weisungsgebundenheit, Betriebsordnung, pflegliche Behandlung von Arbeitsmitteln, Schweigepflicht, Berichtsheft.",
      faExp:"تو گزینه‌های ۲ و ۳ تله‌های واقعی IHK قایم شده: خرید ابزار آزمون (Ausbildungsmittel kostenlos) و ثبت قرارداد و پرداخت هزینه امتحان IHK هر دو بر عهده <strong>شرکت</strong> هستند نه کارآموز!",
      trapNote:"کارآموز فقط <u>Berichtsheft</u> را می‌نویسد، ولی ثبت قرارداد و هزینه امتحان و ابزار رایگان وظیفه Ausbildender است.",
      hook:"وظیفه کارآموز = یادگیری + مدرسه + دستور + نظم + مراقبت ابزار + رازداری + Berichtsheft!" },

    { id:"sk16", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Welche gesetzlichen Regeln gelten für Dauer und Kündigung während der Probezeit im Berufsausbildungsverhältnis (§§ 20, 22 BBiG)?",
      faQ:"قانون دقیق درباره مدت دوره آزمایشی (Probezeit) و نحوه فسخ در طول آن در قرارداد آوسبیلدونگ چیست؟",
      options:[
        {de:"Zwingend mindestens 1 Monat und höchstens 4 Monate; beide Vertragspartner können schriftlich, jederzeit fristlos und ohne Angabe von Gründen kündigen.", fa:"اجباراً حداقل ۱ ماه و حداکثر ۴ ماه؛ هر دو طرف می‌توانند کتبی، هر زمان فوری (بدون مهلت) و بدون ذکر دلیل فسخ کنند."},
        {de:"Mindestens 1 Monat und höchstens 4 Monate; beide Vertragspartner müssen dabei jedoch eine Kündigungsfrist von 2 Wochen einhalten.", fa:"۱ تا ۴ ماه؛ اما هر دو طرف باید مهلت ۲ هفته‌ای فسخ را رعایت کنند."},
        {de:"Freiwillig vereinbar bis höchstens 6 Monate; während dieser Zeit gilt eine beiderseitige Kündigungsfrist von 2 Wochen ohne Grund.", fa:"اختیاری تا حداکثر ۶ ماه با مهلت فسخ دوطرفه ۲ هفته بدون ذکر دلیل."},
        {de:"Mindestens 1 Monat und höchstens 4 Monate; der Betrieb braucht zur Kündigung einen wichtigen Grund, während der Azubi ohne Grund fristlos kündigen darf.", fa:"۱ تا ۴ ماه؛ ولی شرکت دلیل سنگین می‌خواهد و فقط کارآموز می‌تواند بی‌دلیل فسخ کند."}
      ], ans:0,
      deExp:"§§ 20, 22 Abs. 1 BBiG: Probezeit zwingend 1–4 Monate! Beidseitige Kündigung jederzeit fristlos, ohne Angabe von Gründen, aber zwingend schriftlich (§ 22 Abs. 3).",
      faExp:"خیلی‌ها گزینه ۲ و ۳ را اشتباه می‌زنند چون مهلت «۲ هفته» و «۶ ماه» مال <strong>قرارداد کار عادی (§ 622 Abs. 3 BGB)</strong> است! در آوسبیلدونگ Probezeit اجباری (۱ تا ۴ ماه) و فسخش <strong>بدون مهلت (fristlos)</strong> برای هر دو طرف است.",
      trapNote:"تله گزینه ۲: در Probezeit آوسبیلدونگ اصلاً مهلت ۲ هفته‌ای وجود ندارد (فوری = fristlos)!",
      hook:"Probezeit آوسبیلدونگ = ۱–۴ ماه اجباری + کتبی + فوری + بی‌دلیل برای هر دو طرف!" },

    { id:"sk17", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"[IHK-Klassiker] Ein FiSi-Azubi im 2. Lehrjahr (nach der Probezeit) möchte den Ausbildungsbetrieb wechseln, um genau denselben Beruf (FiSi) woanders fortzusetzen. Darf er ordentlich mit 4 Wochen Frist kündigen?",
      faQ:"[تله معروف IHK] کارآموز FiSi در سال دوم (بعد از Probezeit) می‌خواهد شرکتش را عوض کند و همان رشته FiSi را در شرکت دیگری ادامه دهد. آیا می‌تواند با ۴ هفته مهلت فسخ عادی بدهد؟",
      options:[
        {de:"Nein – die 4-Wochen-Frist (§ 22 Abs. 2 Nr. 2 BBiG) gilt nur bei Aufgabe der Berufsausbildung oder Wechsel in einen ANDEREN Beruf; für einen reinen Betriebswechsel braucht er einen Aufhebungsvertrag.", fa:"خیر — مهلت ۴ هفته فقط برای ترک کامل آموزش یا تغییر به یک رشته شغلی دیگر است؛ برای صرفاً عوض کردن شرکت در همان رشته باید توافق دوطرفه (Aufhebungsvertrag) بگیرد."},
        {de:"Ja – nach Ablauf der Probezeit darf ein Auszubildender jederzeit schriftlich und begründet mit 4 Wochen Frist zu einem anderen Betrieb im selben Beruf wechseln.", fa:"بله — بعد از Probezeit می‌تواند کتبی و با دلیل و ۴ هفته مهلت به شرکت دیگری در همان رشته برود."},
        {de:"Nein – nach der Probezeit kann auch der Auszubildende ausschließlich fristlos aus einem wichtigen Grund kündigen; eine 4-Wochen-Frist existiert im BBiG nicht.", fa:"خیر — کارآموز هم بعد از Probezeit فقط با دلیل سنگین می‌تواند فسخ کند و مهلت ۴ هفته در BBiG وجود ندارد."},
        {de:"Ja – sofern die zuständige IHK dem Betriebswechsel zustimmt und der neue Ausbildungsbetrieb bereits einen Vertrag vorgelegt hat.", fa:"بله — به شرطی که IHK موافقت کند و شرکت جدید قرارداد داده باشد."}
      ], ans:0,
      deExp:"§ 22 Abs. 2 Nr. 2 BBiG: Ordentliche Kündigung mit 4 Wochen Frist (schriftlich & begründet) NUR bei Berufsaufgabe oder Wechsel in eine ANDERE Berufstätigkeit! Reiner Betriebswechsel im selben Beruf → Aufhebungsvertrag.",
      faExp:"یکی از مهم‌ترین تله‌های امتحان! مهلت ۴ هفته کارآموز <strong>فقط</strong> برای انصراف یا عوض کردن <u>رشته شغلی</u> است، نه عوض کردن شرکت در همان رشته FiSi.",
      trapNote:"حواست به گزینه ۲ باشد — دقیقاً همان دامی که در بکاپ قبلی توش افتادی! IHK هم نمی‌تواند به جای شرکت رضایت بدهد (گزینه ۴ غلط است).",
      hook:"۴ هفته کارآموز = فقط ترک آموزش یا رشته جدید | تعویض شرکت در همان رشته = Aufhebungsvertrag!" },

    { id:"sk18", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Unter welcher gesetzlichen Voraussetzung darf der Ausbildungsbetrieb (Ausbildender) einem Auszubildenden NACH Ablauf der Probezeit kündigen?",
      faQ:"شرکت یا شهرداری (Ausbildender) پس از پایان دوره آزمایشی تحت چه شرط قانونی می‌تواند کارآموز را اخراج کند؟",
      options:[
        {de:"Ausschließlich fristlos aus einem wichtigen Grund (z. B. Diebstahl, Tätlichkeit, schwerer Vertrauensbruch) – zwingend schriftlich und mit Angabe der Gründe.", fa:"فقط و فقط به‌طور فوری با دلیل موجه سنگین (مثل سرقت، خشونت یا خیانت شدید) — اجباراً کتبی و با ذکر دلیل."},
        {de:"Ordentlich mit einer Frist von 4 Wochen zum Monatsende, sofern zuvor mindestens zwei schriftliche Abmahnungen ausgesprochen wurden.", fa:"به‌طور عادی با مهلت ۴ هفته تا پایان ماه، پس از دادن حداقل دو تذکر کتبی (Abmahnung)."},
        {de:"Betriebsbedingt mit 4 Wochen Frist nach § 622 BGB, wenn die Auftragslage im Ausbildungsbetrieb stark zurückgeht.", fa:"به دلیل اقتصادی با مهلت ۴ هفته طبق § 622 BGB در صورت کاهش شدید سفارش‌های شرکت."},
        {de:"Entweder fristlos aus wichtigem Grund oder ordentlich mit 4 Wochen Frist bei dauerhaft mangelhaften Leistungen in der Berufsschule.", fa:"یا فوری با دلیل سنگین، یا عادی با ۴ هفته مهلت در صورت نمرات ضعیف مداوم در مدرسه."}
      ], ans:0,
      deExp:"§ 22 Abs. 2 Nr. 1 BBiG: Nach der Probezeit besitzt der Betrieb KEIN ordentliches Kündigungsrecht mehr – ausschließlich fristlos aus wichtigem Grund (schriftlich & begründet)!",
      faExp:"بعد از Probezeit، کارآموز عملاً اخراج عادی نمی‌شود؛ شرکت <strong>حتی با ۴ هفته مهلت یا کمبود سفارش یا نمره بد مدرسه</strong> هم حق اخراج عادی ندارد — فقط و فقط <strong>فوری با دلیل بسیار سنگین (wichtiger Grund)</strong>!",
      trapNote:"گزینه‌های ۲، ۳ و ۴ هر سه تلاش می‌کنند «اخراج عادی ۴ هفته‌ای» را به شرکت نسبت دهند؛ در حالی که مهلت ۴ هفته بعد از Probezeit فقط مال کارآموز (برای تغییر رشته/انصراف) است!",
      hook:"اخراج توسط شرکت بعد از Probezeit = فقط fristlos aus wichtigem Grund (کتبی + با دلیل)!" },

    { id:"sk19", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"Wann endet das Berufsausbildungsverhältnis, und welche Regelung gilt bei Nichtbestehen der Abschlussprüfung (§§ 21, 37 BBiG)?",
      faQ:"قرارداد آوسبیلدونگ چه زمانی تمام می‌شود و در صورت مردودی در امتحان نهایی چه قانونی حاکم است؟",
      options:[
        {de:"Mit Ablauf der Ausbildungszeit oder früher mit Bekanntgabe der bestandenen Prüfung; bei Nichtbestehen Verlängerung auf Verlangen des Azubis (Prüfung max. 2× wiederholbar).", fa:"با پایان تاریخ قرارداد یا زودتر با اعلام قبولی امتحان نهایی؛ در صورت مردودی تمدید به درخواست کارآموز (امتحان حداکثر ۲ بار قابل تکرار است)."},
        {de:"Immer erst mit Ablauf des vertraglich vereinbarten Enddatums (auch bei früherem Bestehen); bei Nichtbestehen verlängert sich der Vertrag automatisch ohne Antrag.", fa:"همیشه تا تاریخ پایان قرارداد ادامه دارد (حتی پس از قبولی زودتر)؛ در مردودی هم خودکار بدون درخواست تمدید می‌شود."},
        {de:"Mit Bestehen der Prüfung oder Ablauf der Zeit; bei Nichtbestehen kann die Prüfung höchstens 1× wiederholt werden, danach endet das Verhältnis zwingend.", fa:"با قبولی یا پایان تاریخ؛ در مردودی حداکثر ۱ بار تکرار ممکن است."},
        {de:"Bei Nichtbestehen verlängert sich der Vertrag auf Verlangen des Betriebs um genau 6 Monate; die Prüfung ist höchstens 3× wiederholbar.", fa:"در مردودی به درخواست شرکت ۶ ماه تمدید می‌شود و ۳ بار قابل تکرار است."}
      ], ans:0,
      deExp:"§ 21 & § 37 BBiG (Padlet 1.2 S. 3): Früheres Ende mit Mitteilung des Bestehens; bei Nichtbestehen Verlängerung auf Verlangen des Azubis (bis zur nächsten Wiederholungsprüfung, höchstens 1 Jahr); Prüfung 2× wiederholbar (= 3 Versuche insgesamt).",
      faExp:"سه نکته دقیق این سوال: ۱) با اعلام قبولی، قرارداد همان روز تمام است (زودتر از تاریخ). ۲) در مردودی تمدید <strong>به درخواست کارآموز</strong> است نه خودکار! ۳) حداکثر <strong>۲ بار تکرار</strong> (جمعاً ۳ شانس).",
      trapNote:"تله گزینه ۲ و ۴: تمدید نه خودکار است و نه به درخواست شرکت — دقیقاً «auf Verlangen des Auszubildenden» است و ۲ بار تکرار (نه ۳ بار تکرار!).",
      hook:"قبولی = پایان فوری | مردودی = تمدید به درخواست Azubi + max 2× تکرار (۳ شانس)!" },

    { id:"sk20", tier:2, topic:"1.2 Duales System & BBiG",
      deQ:"Welche Unterlage muss der Ausbildungsbetrieb bei einem MINDERJÄHRIGEN Auszubildenden (unter 18 Jahren) zusätzlich zum Vertrag bei der Kammer vorlegen (Padlet 1.2)?",
      faQ:"برای یک کارآموز زیر ۱۸ سال، شرکت علاوه بر قرارداد باید چه مدرک اجباری دیگری را تحویل اتاق (IHK/HWK) بدهد؟",
      options:[
        {de:"Die ärztliche Bescheinigung über die Erstuntersuchung (gemäß JArbSchG) sowie ggf. Nachweise über die Vorbildung bei Verkürzung der Ausbildungsdauer.", fa:"گواهی پزشکی معاینه اولیه (Erstuntersuchung طبق JArbSchG) و در صورت کوتاه کردن دوره، مدارک تحصیلی پیشین."},
        {de:"Den Urlaubsnachweis der zuletzt besuchten Schule sowie die Steuer-Identifikationsnummer und den Sozialversicherungsnachweis.", fa:"گواهی مرخصی مدرسه قبلی، شماره مالیاتی و مدرک بیمه اجتماعی."},
        {de:"Ein polizeiliches Führungszeugnis des Auszubildenden sowie eine schriftliche Genehmigung des örtlichen Arbeitsgerichts.", fa:"گواهی سوءپیشینه کارآموز و تاییدیه کتبی دادگاه کار."},
        {de:"Den vollständigen betrieblichen Urlaubsplan für das gesamte 1. Lehrjahr sowie eine schriftliche Stellungnahme der Berufsschule.", fa:"برنامه مرخصی کل سال اول و نظر کتبی مدرسه حرفه‌ای."}
      ], ans:0,
      deExp:"Padlet 1.2 S. 3 & § 32 JArbSchG: Vorlage bei der Kammer inkl. ärztlicher Bescheinigung über die Erstuntersuchung (bei Jugendlichen unter 18) und ggf. Nachweisen über Vorbildung.",
      faExp:"برای زیر ۱۸ سال بدون گواهی سلامت اولیه پزشک (<strong>Erstuntersuchung</strong>) اصلاً اجازه شروع کارآموزی وجود ندارد و باید تحویل IHK داده شود.",
      trapNote:"تله گزینه ۲: Steuer-ID و Sozialversicherungsnachweis مدارک شروع کارِ کارمند در جزوه 1.3 هستند، نه مدارک ثبت قرارداد زیر ۱۸ سال در IHK!",
      hook:"کارآموز زیر ۱۸ + IHK = گواهی پزشک Erstuntersuchung (JArbSchG)!" },

    { id:"sk21", tier:2, topic:"1.2 Duales System & BBiG",
      deQ:"Welche Aussage vergleicht Vertragsfreiheit und Formvorschrift von Berufsausbildungsvertrag und Arbeitsvertrag korrekt (Unterrichtsübersicht + aktuelle Rechtslage)?",
      faQ:"کدام گزینه آزادی قرارداد و شکل قانونی قرارداد آوسبیلدونگ را با قرارداد کار دقیق مقایسه می‌کند؟",
      options:[
        {de:"Ausbildungsvertrag: stark reduzierte Vertragsfreiheit & Formzwang (Padlet: Schriftform zwingend; § 11 BBiG neu erlaubt für Vertragsabfassung auch Textform, Kündigung aber stets Schriftform) | Arbeitsvertrag: große Vertragsfreiheit, auch mündlich möglich.", fa:"آوسبیلدونگ: آزادی به‌شدت محدود و الزام شکل (جزوه: Schriftform؛ قانون جدید § 11: Textform هم مجاز، ولی فسخ همیشه Schriftform کاغذی) | قرارداد کار: آزادی زیاد، حتی شفاهی معتبر است."},
        {de:"Ausbildungsvertrag: große Vertragsfreiheit, auch mündlich wirksam | Arbeitsvertrag: stark reduzierte Vertragsfreiheit und zwingende notarielle Beurkundung.", fa:"آوسبیلدونگ آزادی زیاد و شفاهی | قرارداد کار محدود و محضری."},
        {de:"Beide Vertragsarten unterliegen demselben strengen Formzwang: Sowohl Abschluss als auch Änderung sind ohne eigenhändige Papier-Unterschrift stets nichtig.", fa:"هر دو قرارداد برای انعقاد و تغییر بدون امضای کاغذی همیشه باطل هستند."},
        {de:"Arbeitsverträge sind nur in Textform per E-Mail wirksam, während Ausbildungsverträge formlos mündlich abgeschlossen und erst zur Prüfung verschriftlicht werden.", fa:"قرارداد کار فقط با ایمیل معتبر است و آوسبیلدونگ شفاهی است."}
      ], ans:0,
      deExp:"Übersicht Herr Gent: Ausbildungsvertrag = stark reduzierte Vertragsfreiheit, Schriftform zwingend (Update BVaDiG 08/2024: § 11 BBiG erlaubt Textform für Vertragsniederschrift; § 22 BBiG Kündigung bleibt zwingend Schriftform!). Arbeitsvertrag = sehr große Vertragsfreiheit, Abschluss auch mündlich möglich (NachwG beachten!).",
      faExp:"تفاوت کلیدی که سر جلسه باید دقیق بدانی: قرارداد کار حتی شفاهی هم منعقد می‌شود (گرچه کتبی توصیه می‌شود و NachwG دارد)، ولی در آوسبیلدونگ آزادی به‌شدت محدود است و شکل رسمی الزامی است.",
      trapNote:"گزینه ۳ تله جدی است: قرارداد کار بدون امضای کاغذی باطل <u>نیست</u> (فقط <strong>فسخ</strong> آن طبق § 623 BGB بدون امضای کاغذی باطل است)!",
      hook:"آوسبیلدونگ = آزادی کم + الزام شکل | قرارداد کار = آزادی زیاد (شفاهی هم معتبر، ولی فسخ فقط کاغذی)!" },

    { id:"sk22", tier:2, topic:"1.2 Duales System & BBiG",
      deQ:"Welche Kritik drückt die Karikatur „He Meister, steh nicht dumm rum… / Aber ja, Stift!“ (Padlet 1.2 Seite 4) durch die satirische Rollenumkehr aus?",
      faQ:"کاریکاتور صفحه ۴ جزوه 1.2 (که شاگرد حین تی‌کشیدن زمین به استادکار دستور می‌دهد!) با وارونه‌سازی نقش‌ها دقیقاً چه نقدی را مطرح می‌کند؟",
      options:[
        {de:"Sie kritisiert Betriebe, die Auszubildende entgegen dem BBiG für ausbildungsfremde Hilfstätigkeiten (Putzen, Kaffee holen) ausnutzen, statt sie fachlich auszubilden.", fa:"شرکت‌هایی را نقد می‌کند که برخلاف قانون BBiG به جای آموزش تخصصی، از کارآموز برای کارهای بی‌ربط (نظافت، قهوه‌آوردن) سوءاستفاده می‌کنند."},
        {de:"Sie kritisiert das gesetzliche Weisungsrecht im BBiG, weil Auszubildende danach überhaupt keinen Anweisungen des Meisters folgen müssten.", fa:"حق دستور در BBiG را نقد می‌کند چون گویا کارآموز نباید از استادکار دستور بگیرد."},
        {de:"Sie stellt das mangelnde Interesse von Betrieben an der Berufsschule dar und fordert die Abschaffung des dualen Systems.", fa:"بی‌علاقگی شرکت‌ها به مدرسه و درخواست حذف سیستم دوگانه را نشان می‌دهد."},
        {de:"Sie veranschaulicht den Fachkräftemangel, durch den Auszubildende im 3. Lehrjahr bereits die volle Betriebsleitung übernehmen müssen.", fa:"کمبود نیروی متخصص را نشان می‌دهد که باعث شده کارآموز سال سوم مدیریت کل کارگاه را بگیرد."}
      ], ans:0,
      deExp:"Karikatur-Analyse (Padlet 1.2 S. 4): Satirische Rollenumkehr (Stift putzt, kommandiert aber den Meister) → Kritik an ausbildungsfremden Tätigkeiten und Verletzung der Ausbildungspflicht (§ 14 BBiG).",
      faExp:"نکته کلیدی تحلیل کاریکاتور: شاگرد زیر روشویی زمین می‌شوید (نشانه بیگاری واقعی!) ولی به طنز به استادکار دستور می‌دهد «تو شوفاژ را درست کن و قهوه ببر» — نقد مستقیم سپردن کارهای بی‌ربط به آموزش!",
      trapNote:"گزینه ۴ وسوسه‌کننده است اما کل طنز تصویر روی سطل تی و زمین‌شستن شاگرد (کار بی‌ربط به آموزش) می‌چرخد نه مدیریت کارگاه!",
      hook:"کاریکاتور Stift/Meister = وارونگی نقش طنزآمیز ➔ نقد کارهای بی‌ربط به Ausbildungszweck!" },

    // --- 1.3 DER ARBEITSVERTRAG (sk23..sk36) ---
    { id:"sk23", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Worin liegen die wesentlichen rechtlichen Unterschiede zwischen einem Berufsausbildungsvertrag und einem Arbeitsvertrag (Padlet 1.3)?",
      faQ:"تفاوت‌های اصلی حقوقی بین قرارداد آوسبیلدونگ و قرارداد کار عادی (جزوه 1.3) کدامند؟",
      options:[
        {de:"Ausbildungsvertrag: Ziel Berufsausbildung (BBiG), stark reduzierte Vertragsfreiheit, Probezeit 1–4 Mon., Vergütung | Arbeitsvertrag: Arbeitsleistung gegen Lohn/Gehalt (BGB), große Vertragsfreiheit (auch mündlich), Probezeit bis 6 Mon.", fa:"آوسبیلدونگ: هدف آموزش (BBiG)، آزادی محدود، Probezeit ۱–۴ ماه، Vergütung | قرارداد کار: کار در برابر Lohn/Gehalt (BGB)، آزادی زیاد (حتی شفاهی)، Probezeit تا ۶ ماه."},
        {de:"Ausbildungsvertrag: Ziel Arbeitsleistung gegen Gehalt, Probezeit bis 6 Monate | Arbeitsvertrag: Ziel Berufsausbildung (BBiG), Probezeit 1–4 Monate und Vergütung.", fa:"جابه‌جا کردن ویژگی‌های دو قرارداد با هم."},
        {de:"Ausbildungsvertrag: große Vertragsfreiheit, auch mündlich wirksam, kein Zeugnisanspruch | Arbeitsvertrag: stark reduzierte Vertragsfreiheit, Schriftform zwingend, Zeugnisanspruch.", fa:"نسبت دادن آزادی زیاد به آوسبیلدونگ و محدودیت به قرارداد کار."},
        {de:"Beide Verträge unterliegen dem BBiG und derselben Probezeit von 1–4 Monaten, unterscheiden sich aber darin, dass Arbeitnehmer Lohn/Gehalt statt Vergütung erhalten.", fa:"هر دو تحت BBiG و با Probezeit ۱–۴ ماهه هستند و فقط اسم دستمزدشان فرق دارد."}
      ], ans:0,
      deExp:"Padlet 1.3 S. 1: Ausbildungsvertrag (BBiG, Ausbildung, Vergütung, reduzierte Vertragsfreiheit, 1–4 Mon. Probezeit) vs. Arbeitsvertrag (BGB, Arbeitsleistung, Lohn/Gehalt, große Vertragsfreiheit, auch mündlich, max. 6 Mon. Probezeit).",
      faExp:"۴ محور مقایسه را همیشه کنار هم داشته باش: ۱) هدف و قانون (آموزش/BBiG در برابر کار/BGB) ۲) آزادی و شکل ۳) اسم پول (Vergütung در برابر Lohn/Gehalt) ۴) Probezeit و فسخ.",
      trapNote:"گزینه ۴ خیلی شبیه جواب درست شروع می‌شود ولی قرارداد کار عادی نه زیر BBiG است و نه Probezeit ۱–۴ ماهه دارد!",
      hook:"Azubi = BBiG + Vergütung + ۱–۴ ماه | Arbeitnehmer = BGB + Lohn/Gehalt + تا ۶ ماه!" },

    { id:"sk24", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Was bedeutet „Vertragsfreiheit“ beim Abschluss eines Arbeitsvertrages – und wodurch wird sie rechtlich begrenzt (Teste dein Wissen 2a/2b)?",
      faQ:"«آزادی قرارداد» (Vertragsfreiheit) در قرارداد کار یعنی چه و دقیقاً چه چیزهایی محدودش می‌کنند؟",
      options:[
        {de:"Form (schriftlich/mündlich) und Inhalte sind grundsätzlich frei vereinbar, müssen aber zwingende Gesetze (z. B. ArbZG, BUrlG, JArbSchG, KSchG), Tarifverträge und Betriebsvereinbarungen einhalten.", fa:"شکل (کتبی/شفاهی) و محتوا در اصل آزادند، اما باید قوانین اجباری (ArbZG، BUrlG، JArbSchG، KSchG)، تعرفه‌ها و توافق‌نامه‌های سازمانی رعایت شوند."},
        {de:"Arbeitgeber und Arbeitnehmer dürfen jede gesetzliche Mindestregelung – auch Urlaub und Pausen – einvernehmlich unterschreiten, solange der Vertrag schriftlich unterschrieben ist.", fa:"طرفین با رضایت و امضای کتبی می‌توانند زیر حداقل‌های قانونی (مثل مرخصی و استراحت) هم توافق کنند."},
        {de:"Vertragsfreiheit bedeutet, dass nur der Abschluss freiwillig ist; Gehalt, Arbeitszeit und Urlaub werden für alle Berufe einheitlich durch Bundesgesetze festgelegt.", fa:"فقط اصل استخدام آزاد است ولی حقوق و مرخصی همه شغل‌ها را دولت یکسان تعیین می‌کند."},
        {de:"Tarifverträge und Betriebsvereinbarungen gelten nur als unverbindliche Empfehlungen, von denen der Einzelarbeitsvertrag jederzeit auch zu Ungunsten des Arbeitnehmers abweichen darf.", fa:"تعرفه‌ها و توافق‌نامه‌ها فقط توصیه‌اند و قرارداد فردی می‌تواند به ضرر کارمند از آن‌ها عدول کند."}
      ], ans:0,
      deExp:"Padlet 1.3 S. 1: Vertragsfreiheit heißt freie Wahl von Form & Inhalt, aber begrenzt durch gesetzliche Mindestregelungen, Tarifverträge und Betriebs-/Dienstvereinbarungen!",
      faExp:"آزادی قرارداد یعنی هر توافقی که به نفع یا در چارچوب قانون است آزاد است، ولی حتی با امضای خود کارمند هم نمی‌توان زیر کف قانون یا Tarifvertrag رفت.",
      trapNote:"تله گزینه ۲ و ۴: رضایت کتبی کارمند هرگز اجازه نقض کف قانون (مثل ۲۰ روز مرخصی) یا Tarifvertrag را نمی‌دهد!",
      hook:"Vertragsfreiheit = آزاد در چارچوب Gesetze + Tarifverträge + Betriebsvereinbarungen!" },

    { id:"sk25", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Wie lautet die korrekte Hierarchie im Schaubild „Vom Kollektivvertrag zum Arbeitsvertrag“ (Padlet 1.3 Seite 2) – und welche Grundregel gilt dabei?",
      faQ:"ترتیب درست هرم قوانین در نمودار صفحه ۲ جزوه 1.3 چیست و چه قانونی بر آن حاکم است؟",
      options:[
        {de:"Gesetze → Tarifverträge → Betriebs-/Dienstvereinbarung → Einzelarbeitsvertrag | Regel: „nur Verbesserungen, keine Verschlechterungen“ (Günstigkeitsprinzip).", fa:"قوانین دولت ← تعرفه‌ها ← توافق‌نامه سازمانی ← قرارداد فردی | قانون: فقط بهتر شدن به نفع کارمند، نه بدتر شدن."},
        {de:"Gesetze → Betriebs-/Dienstvereinbarung → Tarifverträge → Einzelarbeitsvertrag | Regel: „nur Verbesserungen, keine Verschlechterungen“.", fa:"قرار دادن توافق‌نامه سازمانی بالاتر از تعرفه (جابه‌جایی پله ۲ و ۳!)."},
        {de:"Tarifverträge → Gesetze → Betriebsvereinbarung → Einzelarbeitsvertrag | Regel: Tarifverträge stehen wegen der Tarifautonomie immer über Bundesgesetzen.", fa:"قرار دادن تعرفه بالاتر از قانون دولت."},
        {de:"Gesetze → Tarifverträge → Betriebsvereinbarung → Einzelarbeitsvertrag | Regel: der jeweils speziellere Vertrag (Einzelvertrag) verdrängt stets den allgemeineren, auch bei Verschlechterungen.", fa:"ترتیب درست، اما با قانون غلط (برتری قرارداد فردی حتی به ضرر کارمند!)."}
      ], ans:0,
      deExp:"Normenpyramide (Padlet 1.3 S. 2): 1. Gesetze (Staat) → 2. Tarifverträge (Gewerkschaften & Arbeitgeberverbände) → 3. Betriebsvereinbarung (Betriebsrat & Geschäftsleitung) → 4. Einzelarbeitsvertrag. Grundsatz: nur Verbesserungen, keine Verschlechterungen!",
      faExp:"دقت کن هم ترتیب ۴ پله درست باشد (قانون ➔ تعرفه ➔ توافق‌نامه ➔ فردی) و هم اصل <strong>Günstigkeitsprinzip</strong> (فقط بهتر شدن به نفع کارمند).",
      trapNote:"گزینه ۲ خیلی زیرکانه فقط جای پله ۲ (Tarifvertrag) و پله ۳ (Betriebsvereinbarung) را عوض کرده؛ گزینه ۴ ترتیب را درست نوشته ولی اصل را برعکس کرده!",
      hook:"قانون (۱) ➔ تعرفه (۲) ➔ توافق‌نامه (۳) ➔ قرارداد فردی (۴) | فقط بهتر شدن ✅!" },

    { id:"sk26", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Welche gesetzlichen Mindestregelungen nennt Padlet 1.3 für Arbeitszeit, Pausen (ArbZG) und Mindesturlaub (BUrlG) eines VOLLJÄHRIGEN Arbeitnehmers?",
      faQ:"جزوه 1.3 چه حداقل‌ها و سقف‌های قانونی برای ساعت کار، استراحت و مرخصی کارمند بالغ (۱۸ سال به بالا) ذکر کرده است؟",
      options:[
        {de:"Max. 48 Std./Woche und max. 10 Std./Tag (mit Ausgleich); nach mehr als 6 Std. mind. 30 Min. Pause; Mindesturlaub 24 Werktage (bei 6-Tage-Woche = 20 Arbeitstage).", fa:"حداکثر ۴۸ ساعت/هفته و ۱۰ ساعت/روز (با جبران)؛ پس از بیش از ۶ ساعت حداقل ۳۰ دقیقه استراحت؛ حداقل ۲۴ Werktag مرخصی (= ۲۰ روز کاری در هفته ۵ روزه)."},
        {de:"Max. 40 Std./Woche und max. 8 Std./Tag; nach mehr als 6 Std. mind. 60 Min. Pause; Mindesturlaub 25 Werktage.", fa:"حداکثر ۴۰ ساعت/هفته، ۸ ساعت/روز، ۶۰ دقیقه استراحت پس از بیش از ۶ ساعت و حداقل ۲۵ Werktag مرخصی."},
        {de:"Max. 48 Std./Woche und max. 10 Std./Tag; nach mehr als 6 Std. mind. 45 Min. Pause; Mindesturlaub 24 Arbeitstage (bei 5-Tage-Woche).", fa:"۴۵ دقیقه استراحت پس از ۶ ساعت و ۲۴ Arbeitstag به جای ۲۴ Werktag!"},
        {de:"Max. 48 Std./Woche und max. 8 Std./Tag ohne Ausnahmen; nach mehr als 4,5 Std. mind. 30 Min. Pause; Mindesturlaub 20 Werktage.", fa:"حداکثر ۸ ساعت بی‌استثنا، استراحت بعد از ۴.۵ ساعت و ۲۰ Werktag."}
      ], ans:0,
      deExp:"Padlet 1.3 S. 1: ArbZG (Volljährige) = max. 48 Std./Woche, max. 10 Std./Tag; nach > 6 Std. mind. 30 Min. Pause (> 9 Std. = 45 Min.). BUrlG = mind. 24 Werktage (Mo–Sa = 4 Wochen = 20 Arbeitstage bei 5-Tage-Woche).",
      faExp:"دقیقاً به ۲ کلمه حساس دقت کن: بعد از ۶ ساعت <strong>۳۰ دقیقه</strong> استراحت (۴۵ دقیقه از بالای ۹ ساعت است) و مرخصی <strong>24 Werktage</strong> (تقویم ۶ روزه = ۲۰ روز در هفته ۵ روزه).",
      trapNote:"اینجا هر سه گزینه غلط تله‌های واقعی امتحانند: گزینه ۲ مال زیر ۱۸ سال (JArbSchG) است؛ گزینه ۳ کلمه <u>Arbeitstage</u> را جای <u>Werktage</u> گذاشته؛ گزینه ۴ مرز ۴.۵ ساعت جوانان را با بزرگسال قاطی کرده!",
      hook:"بزرگسال (ArbZG/BUrlG): 48h/Woche • max 10h/Tag • >6h=30 Min • 24 Werktage (=20 AT)!" },

    { id:"sk27", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Wie lange hat ein Arbeitnehmer im Krankheitsfall gesetzlich Anspruch auf Lohnfortzahlung durch den Arbeitgeber (§ 3 EFZG / Padlet 1.3)?",
      faQ:"طبق § 3 EFZG و جزوه 1.3، کارمند در صورت بیماری قانوناً تا چه مدت حق دریافت کامل حقوق از کارفرما (Lohnfortzahlung) دارد؟",
      options:[
        {de:"Für die Dauer von bis zu sechs Wochen (6 Wochen, danach zahlt bei fortbestehender Arbeitsunfähigkeit i. d. R. die Krankenkasse Krankengeld).", fa:"تا مدت ۶ هفته کامل توسط کارفرما (پس از آن در صورت ادامه بیماری معمولاً بیمه درمان Krankengeld می‌پردازد)."},
        {de:"Für die Dauer von vier Wochen (4 Wochen durch den Arbeitgeber; ab der 5. Woche übernimmt die gesetzliche Krankenkasse).", fa:"به مدت ۴ هفته توسط کارفرما و از هفته پنجم توسط بیمه درمان."},
        {de:"Für die Dauer von sechs Wochen, allerdings nur zu 70 % des Bruttogehalts; die vollen 100 % zahlt erst die Krankenkasse.", fa:"به مدت ۶ هفته اما فقط ۷۰٪ حقوق ناخالص (برعکس قانون واقعی!)."},
        {de:"Für die Dauer von zwölf Wochen pro Kalenderjahr durch den Arbeitgeber, unabhängig von der Art der Erkrankung.", fa:"به مدت ۱۲ هفته در سال تقویمی مستقیم توسط کارفرما."}
      ], ans:0,
      deExp:"§ 3 EFZG (Padlet 1.3 S. 1): 100 % Entgeltfortzahlung durch den Arbeitgeber für bis zu 6 Wochen (nach 4-wöchiger Wartezeit); danach Krankengeld (ca. 70 % Brutto) von der Krankenkasse.",
      faExp:"تا <strong>۶ هفته</strong> اول ۱۰۰٪ حقوق را خود کارفرما می‌دهد؛ از هفته هفتم به بعد بیمه درمان (Krankenkasse) مبلغ Krankengeld (حدود ۷۰٪ ناخالص) را می‌پردازد.",
      trapNote:"گزینه ۳ عدد ۷۰٪ِ Krankengeld را به ۶ هفته اول نسبت داده، و گزینه ۲ مدت ۴ هفته انتظار اولیه (Wartezeit) را با ۶ هفته پرداخت حقوق قاطی کرده!",
      hook:"بیماری = ۶ هفته اول ۱۰۰٪ از کارفرما (EFZG) ➔ از هفته ۷ Krankengeld از بیمه!" },

    { id:"sk28", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Was versteht man im Arbeitsverhältnis unter der „Fürsorgepflicht“ des Arbeitgebers (Teste dein Wissen Frage 5b, Padlet 1.3)?",
      faQ:"منظور از «وظیفه مراقبت کارفرما» (Fürsorgepflicht — سوال 5b جزوه 1.3) دقیقاً چیست؟",
      options:[
        {de:"Die Pflicht des Arbeitgebers, für Sicherheit und Gesundheit am Arbeitsplatz, geeignete Aufenthaltsräume, Arbeitsschutz und die Anmeldung bei den Sozialversicherungen zu sorgen.", fa:"وظیفه کارفرما برای تامین ایمنی و سلامت محیط کار، اتاق استراحت مناسب، رعایت حفاظت کار و ثبت‌نام کارمند در بیمه‌های اجتماعی."},
        {de:"Die Pflicht des Arbeitnehmers, keine Schwarzarbeit zu verrichten, innerbetriebliche Verschwiegenheit zu wahren und dem Betrieb keine Konkurrenz zu machen.", fa:"وظیفه کارمند برای نداشتن کار سیاه، حفظ رازداری داخلی و عدم رقابت با شرکت."},
        {de:"Die ausschließliche Hauptpflicht des Arbeitgebers, den vereinbarten Lohn pünktlich zu zahlen und im Krankheitsfall Lohnfortzahlung zu leisten.", fa:"تنها وظیفه اصلی کارفرما یعنی پرداخت به موقع حقوق و حقوق ایام بیماری."},
        {de:"Die Pflicht des Arbeitgebers, jedem Mitarbeiter nach der Probezeit einen unbefristeten Arbeitsvertrag und regelmäßige Lohnerhöhungen zu garantieren.", fa:"وظیفه کارفرما برای تضمین قرارداد دائمی و افزایش حقوق منظم پس از دوره آزمایشی."}
      ], ans:0,
      deExp:"Padlet 1.3 S. 1: Fürsorgepflicht (Nebenpflicht des Arbeitgebers) = Arbeitssicherheit, Gesundheitsschutz, geeignete Aufenthaltsräume, Sozialversicherungsanmeldung. Gegenstück beim Arbeitnehmer = Treuepflicht!",
      faExp:"حواست باشد Fürsorgepflicht (مراقبت <strong>کارفرما</strong>) را نه با Treuepflicht (وفاداری <strong>کارمند</strong> — گزینه ۲) قاطی کنی و نه با وظیفه اصلی پرداخت حقوق (گزینه ۳)!",
      trapNote:"در بکاپ قبلی دقیقاً گزینه ۲ (Treuepflicht) را زدی! همیشه صاحب وظیفه را چک کن: Fürsorge = کارفرما | Treue = کارمند.",
      hook:"کارفرما = Fürsorgepflicht (ایمنی/سلامت/اتاق استراحت/بیمه) | کارمند = Treuepflicht!" },

    { id:"sk29", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Welche Pflichten gehören konkret zur „Treuepflicht“ des Arbeitnehmers (Padlet 1.3 Seite 1)?",
      faQ:"کدام موارد دقیقاً جزو «وظیفه وفاداری کارمند» (Treuepflicht) در جزوه 1.3 هستند؟",
      options:[
        {de:"Keine Schwarzarbeit zu verrichten, Verschwiegenheit über innerbetriebliche Vorgänge zu wahren sowie betriebsschädigende oder konkurrierende Handlungen zu unterlassen.", fa:"انجام ندادن کار سیاه، رازداری درباره امور داخلی شرکت و پرهیز از هر کار زیان‌آور یا رقابتی علیه شرکت."},
        {de:"Arbeitssicherheit einzuhalten, geeignete Aufenthaltsräume bereitzustellen und die rechtzeitige Anmeldung bei den Sozialversicherungsträgern vorzunehmen.", fa:"تامین ایمنی کار، فراهم کردن اتاق استراحت و ثبت‌نام در بیمه‌های اجتماعی."},
        {de:"Ausschließlich die pünktliche Erbringung der vertraglich vereinbarten Arbeitsstunden; alles Verhalten außerhalb der Arbeitszeit fällt nicht unter die Treuepflicht.", fa:"فقط انجام به موقع ساعت کاری؛ هیچ رفتاری بیرون از ساعت کار شامل Treuepflicht نیست."},
        {de:"Den Ausbildungsnachweis (Berichtsheft) wöchentlich zu führen, die Berufsschule zu besuchen und die Erstuntersuchung nach dem JArbSchG vorzulegen.", fa:"نوشتن Berichtsheft، رفتن به مدرسه و ارائه گواهی Erstuntersuchung."}
      ], ans:0,
      deExp:"Padlet 1.3 S. 1: Treuepflicht (Arbeitnehmer) = 1. keine Schwarzarbeit, 2. Verschwiegenheit über innerbetriebliche Vorgänge, 3. keine betriebsschädigenden/konkurrierenden Handlungen.",
      faExp:"حتی بعد از ساعت کاری هم کارمند نمی‌تواند کار سیاه کند، اسرار شرکت را لو بدهد یا با کارفرما رقابت کند (بنابراین گزینه ۳ غلط است!).",
      trapNote:"گزینه ۲ مال کارفرما (Fürsorgepflicht) و گزینه ۴ مال کارآموز (BBiG/JArbSchG) است.",
      hook:"Treuepflicht کارمند = بی‌کار سیاه + رازداری + بی‌رقابت و آسیب به شرکت!" },

    { id:"sk30", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Worin besteht der Unterschied zwischen einem Einzelarbeitsvertrag und einem Kollektivarbeitsvertrag / Tarifvertrag (Teste dein Wissen 2c)?",
      faQ:"تفاوت قرارداد کار فردی (Einzelarbeitsvertrag) و قرارداد کار جمعی / تعرفه‌ای (Kollektivarbeitsvertrag / Tarifvertrag) چیست؟",
      options:[
        {de:"Einzelarbeitsvertrag: individuell zwischen Arbeitnehmer und Arbeitgeber | Tarifvertrag (Kollektivvertrag): zwischen Gewerkschaften und Arbeitgeberverbänden/Arbeitgebern als gemeinsame Grundlage.", fa:"فردی: میان یک کارمند و یک کارفرما | تعرفه‌ای (جمعی): میان اتحادیه‌های کارگری و انجمن‌های کارفرمایی (یا یک کارفرما) به عنوان چارچوب مشترک."},
        {de:"Einzelarbeitsvertrag: gilt nur in Kleinbetrieben unter 10 Mitarbeitern | Tarifvertrag: wird vom Betriebsrat und der Geschäftsleitung auf Betriebsebene abgeschlossen.", fa:"فردی فقط در شرکت‌های زیر ۱۰ نفر است | تعرفه‌ای بین شورای کارمندان و مدیریت در سطح شرکت بسته می‌شود."},
        {de:"Einzelarbeitsvertrag: regelt ausschließlich die Probezeit | Tarifvertrag: wird vom Bundesarbeitsministerium per Gesetz für alle Branchen erlassen.", fa:"فردی فقط برای Probezeit است و تعرفه را وزارت کار با قانون تصویب می‌کند."},
        {de:"Sobald für einen Betrieb ein Tarifvertrag (z. B. TVöD) gilt, ersetzt er den Einzelarbeitsvertrag vollständig, sodass kein individueller Vertrag mehr geschlossen wird.", fa:"با وجود TVöD دیگر اصلاً قرارداد کار فردی بسته نمی‌شود."}
      ], ans:0,
      deExp:"Padlet 1.3 S. 1–2: Einzelvertrag (AN ↔ AG) vs. Kollektivvertrag/Tarifvertrag (Gewerkschaften ↔ Arbeitgeberverbände, z. B. ver.di & VKA → TVöD bei Stadtverwaltung Trier). Betriebsrat + Geschäftsleitung schließen Betriebsvereinbarungen!",
      faExp:"توجه کن به تله خیلی خوب گزینه ۲: توافق بین Betriebsrat و مدیریت اسمش <strong>Betriebsvereinbarung</strong> است نه Tarifvertrag! و با وجود TVöD همچنان هر کارمند یک Einzelarbeitsvertrag شخصی دارد.",
      trapNote:"سه سطح را قاطی نکن: دولت = Gesetz | اتحادیه + کارفرمایان = Tarifvertrag | شورا + مدیریت = Betriebsvereinbarung.",
      hook:"Einzel = ۱ کارمند + ۱ کارفرما | Tarifvertrag = اتحادیه + کارفرمایان (مثل TVöD)!" },

    { id:"sk31", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Welche vier Unterlagen muss der Arbeitnehmer laut Padlet 1.3 vor Beginn des Arbeitsverhältnisses dem Arbeitgeber vorlegen?",
      faQ:"طبق صفحه ۱ جزوه 1.3، کارمند قبل از شروع کار باید دقیقاً کدام ۴ مدرک را تحویل کارفرما بدهد؟",
      options:[
        {de:"Arbeitszeugnis, Steuer-Identifikationsnummer, Sozialversicherungsnachweis und Urlaubsnachweis des bisherigen Arbeitgebers.", fa:"گواهی کار قبلی، شماره شناسایی مالیاتی، مدرک بیمه اجتماعی و گواهی مرخصی کارفرمای قبلی."},
        {de:"Arbeitszeugnis, Steuer-Identifikationsnummer, ärztliche Erstuntersuchung (JArbSchG) und unterschriebenes Berichtsheft.", fa:"گواهی کار، شماره مالیاتی، معاینه پزشکی جوانان و دفترچه گزارش."},
        {de:"Lebenslauf, polizeiliches Führungszeugnis, Schufa-Selbstauskunft und Kopie des bisherigen Einzelarbeitsvertrags.", fa:"رزومه، سوءپیشینه، استعلام Schufa و کپی قرارداد کار قبلی."},
        {de:"Steuer-Identifikationsnummer, Mitgliedsbescheinigung der Gewerkschaft, Prüfungszeugnis der IHK und Meldebescheinigung.", fa:"شماره مالیاتی، کارت عضویت اتحادیه، مدرک IHK و برگه ثبت محل سکونت."}
      ], ans:0,
      deExp:"Padlet 1.3 S. 1: 1. Arbeitszeugnis, 2. Steuer-Identifikationsnummer, 3. Sozialversicherungsnachweis, 4. Urlaubsnachweis des bisherigen Arbeitgebers.",
      faExp:"این ۴ مدرک دقیقاً به ترتیب تو جزوه 1.3 آمده‌اند. گواهی مرخصی قبلی (Urlaubsnachweis) برای این است که وسط سال دو بار مرخصی سالانه گرفته نشود.",
      trapNote:"عضویت در اتحادیه کاملاً محرمانه و اختیاری است (گزینه ۴ غلط!) و Erstuntersuchung/Berichtsheft مربوط به آوسبیلدونگ است (گزینه ۲ غلط!).",
      hook:"۴ مدرک شروع کار: Arbeitszeugnis + Steuer-ID + Sozialversicherungsnachweis + Urlaubsnachweis!" },

    { id:"sk32", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Welche acht Punkte sollten laut Padlet 1.3 (Tafelbild / Teste dein Wissen Frage 3) in der Regel in einem Arbeitsvertrag geregelt werden?",
      faQ:"طبق فهرست ۸ موردی جزوه 1.3 (جدول Tafelbild)، چه مواردی معمولاً باید در قرارداد کار مشخص شوند؟",
      options:[
        {de:"Art der Tätigkeit, Eintrittstermin, Probezeit, Art und Höhe der Entlohnung, Arbeitszeit, Urlaub, Kündigungsfristen und sonstige Leistungen.", fa:"نوع فعالیت، تاریخ شروع، دوره آزمایشی، نوع و مبلغ حقوق، ساعت کاری، مرخصی، مهلت‌های فسخ و مزایای جانبی."},
        {de:"Art/Gliederung/Ziel der Ausbildung, Ausbildungsrahmenplan, Berufsschultage, Ausbildungsvergütung, Probezeit und Eintragung bei der IHK.", fa:"نوع/برنامه/هدف آموزش، برنامه چارچوب، روزهای مدرسه، حقوق کارآموزی، دوره آزمایشی و ثبت در IHK."},
        {de:"Art der Tätigkeit, Eintrittstermin, Steuer-Identifikationsnummer, Sozialversicherungsnachweis, Arbeitszeugnis und Urlaubsnachweis.", fa:"مخلوط کردن بندهای قرارداد با ۴ مدرکی که کارمند جداگانه تحویل می‌دهد!"},
        {de:"Art der Tätigkeit, Höhe des gesetzlichen Mindestlohns, Zusammensetzung des Betriebsrats, Tarifautonomie und Friedenspflicht.", fa:"نوع کار به همراه مفاهیم حقوق کار جمعی که در قرارداد فردی نوشته نمی‌شوند."}
      ], ans:0,
      deExp:"Padlet 1.3 S. 1 (8 Inhalte): 1. Art der Tätigkeit, 2. Eintrittstermin, 3. Probezeit, 4. Art & Höhe der Entlohnung, 5. Arbeitszeit, 6. Urlaub, 7. Kündigungsfristen, 8. Sonstige Leistungen.",
      faExp:"در بکاپ قبلی اینجا گزینه ۲ (بندهای Ausbildungsvertrag) را زده بودی! همیشه اول چک کن سوال درباره <strong>Arbeitsvertrag</strong> است یا <strong>Ausbildungsvertrag</strong>.",
      trapNote:"گزینه ۲ محتوای قرارداد آوسبیلدونگ (§ 11 BBiG) است و گزینه ۳ مدارک تحویلی قبل از شروع کار!",
      hook:"۸ بند Arbeitsvertrag: شغل + شروع + Probezeit + حقوق + ساعت + مرخصی + فسخ + مزایا!" },

    { id:"sk33", tier:2, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Ein Einzelarbeitsvertrag (5-Tage-Woche) sieht 18 Arbeitstage Urlaub vor, obwohl das BUrlG 20 Arbeitstage (= 24 Werktage) und der geltende Tarifvertrag 30 Arbeitstage vorsehen. Was gilt rechtlich?",
      faQ:"در یک قرارداد فردی (هفته ۵ روزه) ۱۸ روز مرخصی نوشته شده، در حالی که قانون ۲۰ روز و Tarifvertrag ۳۰ روز مقرر کرده است. کدام اجرا می‌شود؟",
      options:[
        {de:"Die 18-Tage-Klausel ist wegen Verstoßes gegen Gesetz, Tarifvertrag und Günstigkeitsprinzip unwirksam; dem Arbeitnehmer stehen die 30 Tage aus dem Tarifvertrag zu.", fa:"بند ۱۸ روز به دلیل نقض قانون، تعرفه و اصل Günstigkeitsprinzip باطل است و کارمند حق دریافت ۳۰ روز مرخصی تعرفه را دارد."},
        {de:"Die 18-Tage-Klausel wird lediglich auf das gesetzliche Minimum von 20 Arbeitstagen nach BUrlG angehoben, da der Einzelvertrag den Tarifvertrag abbedungen hat.", fa:"فقط به حداقل قانون (۲۰ روز) اصلاح می‌شود و تعرفه ۳۰ روزه کنار می‌رود."},
        {de:"Durch den Gesetzesverstoß wird der gesamte Einzelarbeitsvertrag nach § 134 BGB von Anfang an nichtig und muss komplett neu abgeschlossen werden.", fa:"به دلیل تخلف قانونی، کل قرارداد کار از اساس باطل می‌شود و باید از نو بسته شود."},
        {de:"Es gelten die 18 Arbeitstage, sofern der Arbeitnehmer den Vertrag freiwillig unterschrieben hat (Grundsatz der Vertragsfreiheit).", fa:"همان ۱۸ روز معتبر است چون کارمند با رضایت خودش قرارداد را امضا کرده است."}
      ], ans:0,
      deExp:"Normenpyramide & Günstigkeitsprinzip: Ungünstige Einzelklausel ist teilunwirksam (der restliche Vertrag bleibt gültig!); stattdessen greift die günstigere tarifliche Regelung (30 Arbeitstage).",
      faExp:"دو نکته خیلی مهم در این کیس: ۱) کل قرارداد باطل نمی‌شود، فقط همان بند بدتر کنار می‌رود. ۲) چون Tarifvertrag بر قرارداد حاکم است، نمی‌شود به ۲۰ روز قانون بسنده کرد — بهترین عدد یعنی <strong>۳۰ روز</strong> اجرا می‌شود.",
      trapNote:"گزینه ۲ (۲۰ روز) و گزینه ۳ (بطلان کل قرارداد) دو تا از قوی‌ترین تله‌های IHK هستند!",
      hook:"بند بدتر = فقط همان بند باطل ❌ | بهترین شرط بالاتر (۳۰ روز تعرفه) جایش می‌نشیند ✅!" },

    { id:"sk34", tier:2, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Unter welcher Voraussetzung haftet ein Arbeitnehmer gegenüber seinem Arbeitgeber für entstandene Schäden im Betrieb (Padlet 1.3)?",
      faQ:"طبق جزوه 1.3، کارمند چه زمانی در برابر کارفرما بابت خسارت‌های واردشده در محل کار مسئول جبران (Haftung) است؟",
      options:[
        {de:"Wenn er den Schaden im Betrieb fahrlässig (abgestuft nach Grad der Fahrlässigkeit) oder vorsätzlich verursacht hat.", fa:"وقتی خسارت را از روی سهل‌انگاری (fahrlässig، متناسب با شدت آن) یا عمدی (vorsätzlich) ایجاد کرده باشد."},
        {de:"Ausschließlich bei vorsätzlicher (absichtlicher) Sachbeschädigung; bei grober Fahrlässigkeit haftet ein Arbeitnehmer grundsätzlich nie.", fa:"فقط در صورت تخریب عمدی؛ در سهل‌انگاری شدید (grobe Fahrlässigkeit) هیچ مسئولیتی ندارد."},
        {de:"Unabhängig vom eigenen Verschulden für jeden Defekt oder normalen Verschleiß der ihm überlassenen betrieblichen IT-Geräte.", fa:"حتی بدون تقصیر برای هر خرابی یا استهلاک عادی تجهیزات IT."},
        {de:"Grundsätzlich überhaupt nicht, weil im Arbeitsverhältnis jegliches Schadensrisiko gesetzlich durch die Unfallversicherung (UV) abgedeckt ist.", fa:"اصلاً هیچ‌وقت، چون بیمه حوادث (UV) تمام خسارت‌های اموال را می‌پردازد."}
      ], ans:0,
      deExp:"Padlet 1.3 S. 1: „Der Arbeitnehmer haftet für Schäden, die er fahrlässig oder vorsätzlich verursacht hat.“ (Innerbetrieblicher Schadensausgleich: leichteste Fahrlässigkeit meist 0 %, mittlere anteilig, grobe Fahrlässigkeit & Vorsatz i. d. R. voll).",
      faExp:"تو جزوه صریحاً آمده: کارمند بابت خسارت ناشی از سهل‌انگاری (<strong>fahrlässig</strong>) یا عمد (<strong>vorsätzlich</strong>) مسئول است. بیمه حوادث (UV) هم فقط برای آسیب بدنی انسان است نه خسارت به اموال شرکت!",
      trapNote:"گزینه ۲ تله است چون در سهل‌انگاری شدید (grobe Fahrlässigkeit) هم کارمند معمولاً کامل یا بخش عمده خسارت را می‌پردازد!",
      hook:"خسارت کارمند = fahrlässig (متناسب با شدت) یا vorsätzlich (عمد)!" },

    { id:"sk35", tier:2, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Welchen gesetzlichen Anspruch hat jeder Arbeitnehmer (wie auch jeder Auszubildende) bei Beendigung des Vertragsverhältnisses?",
      faQ:"هر کارمند (و همچنین هر کارآموز) هنگام پایان قرارداد چه حق قانونی قطعی نسبت به کارفرما دارد؟",
      options:[
        {de:"Einen gesetzlichen Anspruch auf Ausstellung eines schriftlichen Arbeitszeugnisses (§ 109 GewO) bzw. Ausbildungszeugnisses (§ 16 BBiG).", fa:"حق قانونی دریافت گواهی کار مکتوب (Arbeitszeugnis طبق § 109 GewO یا Ausbildungszeugnis طبق § 16 BBiG)."},
        {de:"Einen automatischen gesetzlichen Anspruch auf eine Abfindung von einem halben Bruttomonatsgehalt pro Beschäftigungsjahr bei jeder Kündigung.", fa:"حق خودکار دریافت پاداش پایان کار (Abfindung) معادل نصف حقوق هر سال سابقه در هر فسخی."},
        {de:"Einen gesetzlichen Anspruch auf eine bezahlte Freistellung von zwei Wochen nach Vertragsende zur Arbeitssuche.", fa:"حق دریافت ۲ هفته مرخصی با حقوق پس از پایان قرارداد برای جستجوی کار."},
        {de:"Einen Anspruch auf Aushändigung eines Zeugnisses nur dann, wenn das Arbeitsverhältnis mindestens sechs Monate bestanden hat und nicht selbst gekündigt wurde.", fa:"حق دریافت گواهی کار فقط در صورتی که بالای ۶ ماه کار کرده باشد و خودش استعفا نداده باشد."}
      ], ans:0,
      deExp:"§ 109 GewO / § 16 BBiG (Padlet 1.2 & 1.3): Uneingeschränkter gesetzlicher Anspruch auf ein schriftliches Zeugnis bei Beendigung – unabhängig von Dauer oder Kündigungsgrund!",
      faExp:"حتی اگر کارمند خودش استعفا داده باشد یا فقط ۲ ماه کار کرده باشد، حق قانونی دریافت <strong>Arbeitszeugnis</strong> را دارد. اما Abfindung (گزینه ۲) حق خودکار قانونی در همه فسخ‌ها نیست.",
      trapNote:"گزینه ۴ خیلی شبیه قانون واقعی به نظر می‌رسد، اما حق Arbeitszeugnis هیچ شرط ۶ ماهه یا شرط «عدم استعفا» ندارد!",
      hook:"پایان کار یا آوسبیلدونگ = حق قطعی و بی‌قیدوشرط Arbeits-/Ausbildungszeugnis!" },

    { id:"sk36", tier:2, topic:"1.3 Der Arbeitsvertrag",
      deQ:"Welche Interpretation der Karikatur „ARBEITSRECHT“ von Götz Wiedenroth (Mann mit Lupe vor verwuchertem Strauch, Padlet 1.3 Seite 2) trifft zu?",
      faQ:"کدام تفسیر از کاریکاتور «ARBEITSRECHT» گوتس ویدنروت (مرد با ذره‌بین جلوی بوته درهم‌پیچیده در جزوه 1.3) دقیق‌تر است؟",
      options:[
        {de:"Sie kritisiert, dass es in Deutschland kein einheitliches Arbeitsgesetzbuch gibt, sondern ein unübersichtliches Geflecht aus vielen Einzelgesetzen (Tarif-, Urlaubs-, Kündigungsrecht usw.).", fa:"نقد می‌کند که در آلمان یک کتاب قانون کار واحد وجود ندارد و به جای آن شبکه‌ای پیچیده و گیج‌کننده از قوانین پراکنده شکل گرفته است."},
        {de:"Sie kritisiert, dass Tarifverträge und Betriebsvereinbarungen die gesetzlichen Schutzrechte der Arbeitnehmer schrittweise überwuchern und außer Kraft setzen.", fa:"نقد می‌کند که تعرفه‌ها و توافق‌نامه‌های سازمانی قوانین حمایتی دولت را از بین می‌برند."},
        {de:"Sie würdigt die große Vielfalt des deutschen Arbeitsrechts als transparentes und leicht verständliches Schutzsystem für Laien.", fa:"تنوع قوانین کار آلمان را به عنوان سیستمی شفاف و ساده برای افراد عادی تحسین می‌کند."},
        {de:"Sie zeigt, dass im Arbeitsrecht ausschließlich das Kündigungsschutzgesetz gilt und alle übrigen Rechtsgebiete keine praktische Bedeutung besitzen.", fa:"نشان می‌دهد فقط قانون حمایت از اخراج اهمیت دارد و بقیه قوانین بی‌اثرند."}
      ], ans:0,
      deExp:"Karikatur Wiedenroth (Padlet 1.3 S. 2): Blumentopf „ARBEITSRECHT“ + chaotische Ranken (Tarifrecht, Kündigungsrecht, Kündigungsschutz, Urlaubsrecht, Arbeitsvertragsrecht, BetrVG) + Mann mit Lupe → Kritik am „Paragrafendschungel“ durch fehlendes einheitliches Arbeitsgesetzbuch!",
      faExp:"ذره‌بین تو دست مرد دقیقاً نشان می‌دهد که حتی با ذره‌بین هم به سختی می‌توان در این شاخ‌وبرگ‌های درهم‌پیچیده (جنگل قوانین کار آلمان) راه پیدا کرد.",
      trapNote:"گزینه ۲ تله هوشمندانه‌ای است؛ اما شاخه‌های روی گلدان اسم <u>قوانین مختلف</u> (Urlaubsrecht، Kündigungsrecht، BetrVG و...) هستند، نه لغو شدن قانون توسط تعرفه!",
      hook:"کاریکاتور گلدان Arbeitsrecht = نبود Arbeitsgesetzbuch واحد ➔ جنگل قوانین پراکنده!" },

    // --- NEW KA-SPECIFIC QUESTIONS (sk37..sk48): ANFORDERUNGEN, GESETZESZUORDNUNG, NACHWG & ANWENDUNG ---
    { id:"sk37", tier:1, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"[Anforderungen an Azubis] Ein FiSi-Azubi der Stadtverwaltung Trier beantwortet im Helpdesk täglich über 50 Anrufe, hört genau zu, fragt gezielt nach und erklärt Lösungen ruhig auf Deutsch. Welche Kompetenzbereiche der Schlüsselqualifikationen stehen dabei im Vordergrund?",
      faQ:"[الزامات کارآموز] کارآموز FiSi در Helpdesk شهرداری تریر روزانه بیش از ۵۰ تماس را پاسخ می‌دهد، دقیق گوش می‌دهد، هدفمند سوال می‌پرسد و راه‌حل را آرام به آلمانی توضیح می‌دهد. کدام مهارت‌های کلیدی در مرکز این کارند؟",
      options:[
        {de:"Ausschließlich reine Fachkompetenz (Hardware- und Netzwerkkenntnisse), da soziale Fähigkeiten im IT-Support keine Rolle spielen.", fa:"فقط مهارت تخصصی (سخت‌افزار و شبکه)، چون مهارت اجتماعی در پشتیبانی IT نقشی ندارد."},
        {de:"Vor allem Sozialkompetenz (Kommunikationsfähigkeit, Umgangsformen, Empathie) in Verbindung mit Methodenkompetenz (gezielte Fehleranalyse) und Selbstkompetenz (Belastbarkeit, Zuverlässigkeit).", fa:"به‌ویژه مهارت اجتماعی (ارتباط و آداب معاشرت) همراه با مهارت روشی (عیب‌یابی هدفمند) و فردی (تاب‌آوری و قابلیت اعتماد)."},
        {de:"Ausschließlich Selbstkompetenz (Pünktlichkeit und Disziplin), während Kommunikations- und Problemlösungsfähigkeiten erst nach der Ausbildung gefordert werden.", fa:"فقط مهارت فردی (وقت‌شناسی و انضباط)، در حالی که ارتباط و حل مسئله بعد از آموزش لازم است."},
        {de:"Vor allem juristische Fachkompetenz im Arbeits- und Tarifrecht, da rechtliche Prüfungen den Hauptanteil im IT-Helpdesk ausmachen.", fa:"به‌ویژه دانش تخصصی حقوق کار و تعرفه، چون بررسی‌های حقوقی بخش اصلی کار Helpdesk را تشکیل می‌دهند."}
      ], ans:1,
      deExp:"Schlüsselqualifikationen für Azubis (Fach-, Methoden-, Sozial- & Selbstkompetenz): Gerade im IT-Helpdesk treffen Kommunikation/Umgangsformen (Sozial-), strukturiertes Nachfragen (Methoden-) und Belastbarkeit/Motivation (Selbstkompetenz) direkt aufeinander!",
      faExp:"توی پیام Herr Gent دقیقاً پرسیده «Welche Anforderungen an Azubis?»! کارفرما فقط دانش فنی نمی‌خواهد؛ ۴ ستون <strong>Schlüsselqualifikationen</strong> (تخصصی، روشی، اجتماعی، فردی) را با هم می‌خواهد.",
      trapNote:"هرگز نگو در IT فقط Fachkompetenz مهم است! در نظرسنجی DIHK انگیزه، تاب‌آوری و بیان (Ausdrucksvermögen) هر سه بالای ۵۷٪ کمبود گزارش شدند.",
      hook:"۴ ستون Anforderungen an Azubis: Fach + Methoden + Sozial + Selbstkompetenz!" },

    { id:"sk38", tier:1, topic:"1.1 Ausbildung & Anforderungen",
      deQ:"[DIHK-Diagramm Detail] Welche vier Eigenschaften liegen in der DIHK-Umfrage „Wo Schulabgänger Defizite haben“ (Padlet 1.1) alle ÜBER 50 % der Nennungen?",
      faQ:"[جزئیات نمودار DIHK] کدام ۴ ویژگی در نظرسنجی DIHK جزوه 1.1 همگی بالای ۵۰٪ کمبود گزارش شده‌اند؟",
      options:[
        {de:"Leistungsbereitschaft/Motivation (63 %), Belastbarkeit (58 %), mündl./schriftl. Ausdrucksvermögen (57 %) und elementare Rechenfertigkeiten (52 %).", fa:"انگیزه (۶۳٪)، تاب‌آوری (۵۸٪)، بیان (۵۷٪) و مهارت محاسبه پایه (۵۲٪)."},
        {de:"Leistungsbereitschaft/Motivation (63 %), Belastbarkeit (58 %), Umgangsformen (57 %) und Interesse/Aufgeschlossenheit (52 %).", fa:"انگیزه، تاب‌آوری، آداب معاشرت و علاقه."},
        {de:"Leistungsbereitschaft/Motivation (63 %), Belastbarkeit (58 %), mündl./schriftl. Ausdrucksvermögen (57 %) und Disziplin (52 %).", fa:"انگیزه و تلاش (۶۳٪)، تاب‌آوری (۵۸٪)، بیان گفتاری و نوشتاری (۵۷٪) و انضباط (۵۲٪)."},
        {de:"Belastbarkeit (63 %), Disziplin (58 %), elementare Rechenfertigkeiten (57 %) und Teamfähigkeit (52 %).", fa:"تاب‌آوری، انضباط، محاسبه و کار تیمی."}
      ], ans:2,
      deExp:"DIHK-Umfrage 2019 (über 50 %): 1. Leistungsbereitschaft & Motivation (63 %), 2. Belastbarkeit (58 %), 3. mündl./schriftl. Ausdrucksvermögen (57 %), 4. Disziplin (52 %). Darunter liegen: Rechnen (46 %), Umgangsformen (38 %), Interesse (32 %), Teamfähigkeit (10 %).",
      faExp:"خیلی تله دقیقی بود! مهارت محاسبه (Rechnen) روی <strong>46 %</strong> است یعنی زیر ۵۰٪؛ این <strong>Disziplin (52 %)</strong> است که چهارمین مورد بالای ۵۰٪ است.",
      trapNote:"مراقب گزینه ۱ باش: ۳ تای اولش دقیقاً درست بود ولی به جای Disziplin (52%) کلمه Rechnen (که ۴۶٪ است) را گذاشته بود!",
      hook:"بالای ۵۰٪ در DIHK: انگیزه (63) + تاب‌آوری (58) + بیان (57) + انضباط (52)!" },

    { id:"sk39", tier:1, topic:"1.4 Gesetze: Was regelt was?",
      deQ:"[Welche Gesetze regeln was?] Welches Gesetz regelt jeweils a) die Höchstarbeitszeit und Pausen eines 21-jährigen Angestellten und b) die strengeren Arbeitszeit-, Pausen- und Erstuntersuchungsregeln eines 16-jährigen Azubis?",
      faQ:"[تطبیق قوانین — سوال حتمی KA!] کدام قانون الف) حداکثر ساعت کار و استراحت کارمند ۲۱ ساله و ب) مقررات سخت‌گیرانه‌تر ساعت کار، استراحت و معاینه اولیه کارآموز ۱۶ ساله را تنظیم می‌کند؟",
      options:[
        {de:"a) Berufsbildungsgesetz (BBiG) | b) Bundesurlaubsgesetz (BUrlG).", fa:"الف) BBiG | ب) BUrlG."},
        {de:"a) Arbeitszeitgesetz (ArbZG) | b) Jugendarbeitsschutzgesetz (JArbSchG).", fa:"الف) قانون ساعات کار (ArbZG) | ب) قانون حمایت از کار جوانان (JArbSchG)."},
        {de:"a) Bürgerliches Gesetzbuch (BGB) | b) Berufsbildungsgesetz (BBiG).", fa:"الف) BGB | ب) BBiG."},
        {de:"a) Jugendarbeitsschutzgesetz (JArbSchG) | b) Arbeitszeitgesetz (ArbZG).", fa:"جابه‌جا کردن ArbZG و JArbSchG."}
      ], ans:1,
      deExp:"Volljährige (≥ 18): Arbeitszeitgesetz (ArbZG: max. 48 Std./Woche, > 6 Std. = 30 Min. Pause). Jugendliche (15 bis < 18): Jugendarbeitsschutzgesetz (JArbSchG: max. 40 Std./Woche, > 6 Std. = 60 Min. Pause, Erstuntersuchung § 32).",
      faExp:"قانون ساعت کار و استراحت بزرگسالان = <strong>ArbZG</strong> | قانون ساعت کار، استراحت، مرخصی بیشتر و معاینه اولیه زیر ۱۸ سال = <strong>JArbSchG</strong>.",
      trapNote:"حواست باشد معاینه پزشکی اولیه (Erstuntersuchung) و سقف ۴۰ ساعت زیر ۱۸ سال در JArbSchG است نه در BBiG!",
      hook:"بالای ۱۸ ساعت/استراحت = ArbZG | زیر ۱۸ ساعت/استراحت/پزشک = JArbSchG!" },

    { id:"sk40", tier:1, topic:"1.4 Gesetze: Was regelt was?",
      deQ:"[Welche Gesetze regeln was?] Welche Gesetzeszuordnung für a) gesetzlichen Mindesturlaub (24 Werktage), b) 6 Wochen Lohnfortzahlung bei Krankheit und c) schriftliche/textförmliche Dokumentation wesentlicher Arbeitsbedingungen stimmt exakt?",
      faQ:"[تطبیق قوانین] کدام ترکیب قانون برای الف) حداقل مرخصی (۲۴ Werktag)، ب) ۶ هفته حقوق کامل بیماری و ج) الزام مستندسازی شروط قرارداد کار دقیقاً درست است؟",
      options:[
        {de:"a) ArbZG | b) BGB | c) BBiG.", fa:"الف) ArbZG | ب) BGB | ج) BBiG."},
        {de:"a) BUrlG | b) KSchG | c) TVG.", fa:"الف) BUrlG | ب) KSchG | ج) TVG."},
        {de:"a) Bundesurlaubsgesetz (BUrlG) | b) Entgeltfortzahlungsgesetz (EFZG) | c) Nachweisgesetz (NachwG).", fa:"الف) قانون مرخصی (BUrlG) | ب) قانون ادامه پرداخت حقوق (EFZG) | ج) قانون اثبات/مستندسازی شروط کار (NachwG)."},
        {de:"a) Bundesurlaubsgesetz (BUrlG) | b) Arbeitszeitgesetz (ArbZG) | c) Gewerbeordnung (GewO).", fa:"الف) BUrlG | ب) ArbZG | ج) GewO."}
      ], ans:2,
      deExp:"Urlaub = BUrlG (§ 3: 24 Werktage) | Krankheit = EFZG (§ 3: 6 Wochen Entgeltfortzahlung) | Dokumentation Arbeitsbedingungen = NachwG (§ 2).",
      faExp:"این سه مخفف را مثل اسم خودت حفظ باش: مرخصی = <strong>BUrlG</strong> | ۶ هفته بیماری = <strong>EFZG</strong> | مستندسازی شروط کار = <strong>NachwG</strong>!",
      trapNote:"خیلی‌ها پرداخت ۶ هفته بیماری را اشتباهاً به BGB یا ArbZG نسبت می‌دهند، ولی قانون اختصاصیش <strong>Entgeltfortzahlungsgesetz (EFZG)</strong> است.",
      hook:"مرخصی = BUrlG | بیماری ۶ هفته = EFZG | مستندسازی قرارداد کار = NachwG!" },

    { id:"sk41", tier:1, topic:"1.4 Gesetze: Was regelt was?",
      deQ:"[Welche Gesetze regeln was?] Wo sind jeweils a) die Kündigungsregeln für Auszubildende, b) die Grundkündigungsfrist (4 Wochen) & Schriftform für Arbeitsverträge und c) der allgemeine Kündigungsschutz (> 10 MA, > 6 Monate) geregelt?",
      faQ:"[تطبیق قوانین] هر یک از موارد زیر در کدام قانون آمده: الف) فسخ آوسبیلدونگ، ب) مهلت پایه ۴ هفته و الزام کاغذی فسخ قرارداد کار، ج) حمایت عمومی اخراج (بالای ۱۰ نفر و ۶ ماه)؟",
      options:[
        {de:"a) § 22 BBiG | b) §§ 622, 623 BGB | c) Kündigungsschutzgesetz (KSchG).", fa:"الف) § 22 BBiG | ب) §§ 622, 623 BGB | ج) قانون حمایت از اخراج (KSchG)."},
        {de:"a) § 622 BGB | b) § 22 BBiG | c) Nachweisgesetz (NachwG).", fa:"جابه‌جا کردن BBiG و BGB و گذاشتن NachwG."},
        {de:"a) KSchG | b) ArbZG | c) BetrVG.", fa:"الف) KSchG | ب) ArbZG | ج) BetrVG."},
        {de:"a) § 22 BBiG | b) KSchG | c) § 109 GewO.", fa:"الف) BBiG | ب) KSchG | ج) GewO."}
      ], ans:0,
      deExp:"Kündigung Azubi = § 22 BBiG | Grundfristen & Schriftform im Arbeitsvertrag = §§ 622, 623 BGB | Allgemeiner Kündigungsschutz (> 10 MA, > 6 Mon., 3 Wochen Klagefrist) = KSchG!",
      faExp:"تفکیک طلایی ۳ قانون فسخ: کارآموز ➔ <strong>BBiG (§ 22)</strong> | مهلت پایه و شکل کاغذی قرارداد کار ➔ <strong>BGB (§§ 622, 623)</strong> | حمایت اجتماعی از اخراج عادی ➔ <strong>KSchG</strong>.",
      trapNote:"تله گزینه ۴: شکل کاغذی فسخ و مهلت ۴ هفته در BGB (§§ 622–623) است نه در KSchG!",
      hook:"فسخ کارآموز = §22 BBiG | مهلت و فرم کاغذی کار = §§622–623 BGB | حمایت اخراج = KSchG!" },

    { id:"sk42", tier:1, topic:"1.4 Gesetze: Was regelt was?",
      deQ:"[Welche Gesetze regeln was?] Welches Gesetz regelt a) Tarifverträge (z. B. TVöD), b) den Betriebsrat in Privatunternehmen und c) den Personalrat bei der Stadtverwaltung Trier?",
      faQ:"[تطبیق قوانین] کدام قانون الف) قراردادهای تعرفه‌ای (مثل TVöD)، ب) Betriebsrat در شرکت خصوصی و ج) Personalrat در شهرداری تریر را تنظیم می‌کند؟",
      options:[
        {de:"a) BetrVG | b) TVG | c) BBiG.", fa:"الف) BetrVG | ب) TVG | ج) BBiG."},
        {de:"a) Tarifvertragsgesetz (TVG) | b) Betriebsverfassungsgesetz (BetrVG) | c) Landespersonalvertretungsgesetz RLP (LPersVG).", fa:"الف) قانون قرارداد تعرفه‌ای (TVG) | ب) قانون شوراهای خصوصی (BetrVG) | ج) قانون شورای کارمندان ایالتی راینلاند-فالتس (LPersVG)."},
        {de:"a) Bürgerliches Gesetzbuch (BGB) | b) Handelsgesetzbuch (HGB) | c) Gewerbeordnung (GewO).", fa:"الف) BGB | ب) HGB | ج) GewO."},
        {de:"a) Tarifvertragsgesetz (TVG) | b) Kündigungsschutzgesetz (KSchG) | c) Betriebsverfassungsgesetz (BetrVG).", fa:"نسبت دادن Betriebsverfassungsgesetz به شهرداری تریر!"}
      ], ans:1,
      deExp:"Tarifverträge = TVG | Betriebsrat (Privatwirtschaft) = BetrVG | Personalrat im öffentlichen Dienst in Trier (RLP) = LPersVG RLP!",
      faExp:"خیلی کاربردی برای تو که تو <strong>Stadtverwaltung Trier</strong> کار می‌کنی: بخش خصوصی = <strong>BetrVG (Betriebsrat)</strong>، ولی شهرداری تریر = <strong>LPersVG RLP (Personalrat)</strong>!",
      trapNote:"تله گزینه ۴: BetrVG برای بخش خصوصی است و در ادارات دولتی مثل شهرداری تریر اعمال نمی‌شود!",
      hook:"تعرفه = TVG | بخش خصوصی = BetrVG (Betriebsrat) | شهرداری تریر = LPersVG (Personalrat)!" },

    { id:"sk43", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"[Nachweisgesetz – aktuell 2025/2026!] Ein Arbeitgeber stellt eine IT-Kraft rein mündlich ein; es gibt keinen unterschriebenen Papiervertrag. Welche Rechtsfolge gilt nach BGB und § 2 NachwG?",
      faQ:"[قانون NachwG به‌روز ۲۰۲۵/۲۰۲۶] کارفرمایی یک نیروی IT را صرفاً شفاهی استخدام می‌کند و قرارداد کاغذی امضا نمی‌شود. وضعیت قانونی طبق BGB و § 2 NachwG چیست؟",
      options:[
        {de:"Der mündliche Arbeitsvertrag ist von Anfang an nichtig; die IT-Kraft hat keinerlei Anspruch auf Lohn oder Urlaub.", fa:"قرارداد شفاهی از اساس باطل است و کارمند هیچ حق حقوق یا مرخصی ندارد."},
        {de:"Der Arbeitsvertrag ist wirksam zustande gekommen; der Arbeitgeber ist jedoch nach § 2 NachwG verpflichtet, die wesentlichen Vertragsbedingungen (seit 2025 auch in Textform, auf Wunsch in Schriftform) auszuhändigen.", fa:"قرارداد کار کاملاً معتبر منعقد شده است؛ اما کارفرما طبق § 2 NachwG موظف است شروط اصلی را مکتوب (از ۲۰۲۵ در Textform هم مجاز، به درخواست کارمند در Schriftform) تحویل دهد."},
        {de:"Der Vertrag gilt nur für maximal 4 Wochen als Probearbeit und endet danach automatisch, falls kein Papiervertrag folgt.", fa:"فقط ۴ هفته آزمایشی است و بعد خودکار تمام می‌شود."},
        {de:"Ein mündlicher Arbeitsvertrag ist nur bei Minijobs zulässig; Vollzeitverträge erfordern nach § 611a BGB zwingend die notarielle Beurkundung.", fa:"قرارداد شفاهی فقط برای مینی‌جاب مجاز است و تمام‌وقت محضر می‌خواهد."}
      ], ans:1,
      deExp:"Arbeitsvertrag ist formfrei (auch mündlich wirksam!), ABER § 2 NachwG (reformiert durch BEG IV ab 01.01.2025) verpflichtet den Arbeitgeber zur Dokumentation der wesentlichen Bedingungen – in Textform (zugänglich, speicher-/ausdruckbar mit Empfangsnachweis) oder auf Verlangen des AN in Schriftform!",
      faExp:"نکته طلایی و دقیق: قرارداد کار شفاهی <strong>معتبر است</strong> (باطل نمی‌شود!)، اما کارفرما طبق <strong>Nachweisgesetz (§ 2 NachwG)</strong> موظف است شروط اصلی را مستند تحویل دهد تا کارمند مدرک داشته باشد.",
      trapNote:"فرق مهم: برای <u>بستن</u> قرارداد کار شکل شفاهی معتبر است (به همراه الزام NachwG)، اما برای <u>فسخ</u> (§ 623 BGB) شکل کاغذی با امضای دستی اجباری است!",
      hook:"بستن قرارداد کار = شفاهی هم معتبر + الزام مستندسازی کارفرما (§ 2 NachwG)!" },

    { id:"sk44", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"[Rechte & Pflichten] Wie werden Hauptpflichten und Nebenpflichten im regulären Arbeitsvertrag (§§ 611a, 613 BGB) korrekt voneinander abgegrenzt?",
      faQ:"[حقوق و وظایف] وظایف اصلی (Hauptpflichten) و وظایف فرعی (Nebenpflichten) در قرارداد کار (§§ 611a, 613 BGB) چطور از هم جدا می‌شوند؟",
      options:[
        {de:"Hauptpflichten: Fürsorgepflicht (AG) und Treuepflicht (AN) | Nebenpflichten: Zahlung des Lohns (AG) und Arbeitsleistung (AN).", fa:"اصلی: Fürsorgepflicht و Treuepflicht | فرعی: پرداخت حقوق و انجام کار (برعکس!)."},
        {de:"Hauptpflichten: persönliche Erbringung der vereinbarten Arbeitsleistung (AN, § 613 BGB) und Zahlung der Vergütung/Lohn (AG, § 611a BGB) | Nebenpflichten: u. a. Treuepflicht (AN) und Fürsorgepflicht/Zeugnis (AG).", fa:"اصلی: انجام شخصی کار (کارمند، § 613) و پرداخت حقوق (کارفرما، § 611a) | فرعی: از جمله Treuepflicht (کارمند) و Fürsorgepflicht/گواهی کار (کارفرما)."},
        {de:"Nur der Arbeitnehmer hat Hauptpflichten; der Arbeitgeber hat lediglich gesetzliche Nebenpflichten gegenüber den Sozialversicherungen.", fa:"فقط کارمند وظیفه اصلی دارد و کارفرما فقط وظیفه فرعی بیمه‌ای دارد."},
        {de:"Die Arbeitspflicht ist nicht persönlich gebunden – ein Arbeitnehmer darf bei Krankheit jederzeit ohne Zustimmung eine geeignete Ersatzperson schicken.", fa:"وظیفه کار شخصی نیست و کارمند هنگام بیماری می‌تواند فرد جایگزین بفرستد."}
      ], ans:1,
      deExp:"§ 611a BGB: Hauptpflichten = Arbeitsleistung (persönlich nach § 613 BGB!) ↔ Vergütungspflicht. Nebenpflichten = Treuepflicht (AN: Verschwiegenheit, Wettbewerbsverbot) & Fürsorgepflicht/Urlaub/Zeugnis (AG).",
      faExp:"ستون اصلی قرارداد کار «کار شخصی در برابر پول» (Hauptpflichten) است، و محافظت و وفاداری (Fürsorgepflicht / Treuepflicht) وظایف فرعی (Nebenpflichten) هستند.",
      trapNote:"تله گزینه ۴: طبق § 613 BGB کارمند موظف است کار را <strong>شخصاً</strong> انجام دهد و نمی‌تواند جایگزین بفرستد!",
      hook:"Hauptpflichten = کار شخصی (§613) ⇄ حقوق (§611a) | Nebenpflichten = Treue & Fürsorge!" },

    { id:"sk45", tier:1, topic:"1.4 Gesetze: Was regelt was?",
      deQ:"[Vergleich Vertragsarten] Welche Pflichten gelten SPEZIELL im Berufsausbildungsvertrag (BBiG), NICHT aber im regulären Arbeitsvertrag?",
      faQ:"[مقایسه دو قرارداد] کدام وظایف به‌طور خاص فقط در قرارداد آوسبیلدونگ (BBiG) وجود دارند و نه در قرارداد کار عادی؟",
      options:[
        {de:"Pflicht zur Verschwiegenheit über Betriebsgeheimnisse, Anspruch auf ein Zeugnis bei Beendigung sowie Anspruch auf 6 Wochen Entgeltfortzahlung bei Krankheit.", fa:"وظیفه رازداری درباره اسرار شرکت، حق دریافت گواهی پایان کار و حق ۶ هفته حقوق کامل در بیماری."},
        {de:"Einhaltung der gesetzlichen Arbeitszeiten, Anspruch auf bezahlten Mindesturlaub sowie Fürsorgepflicht des Betriebs für Arbeitssicherheit.", fa:"رعایت ساعت‌های کار قانونی، حق مرخصی با حقوق و وظیفه ایمنی محیط کار."},
        {de:"Pflicht zum Führen des Ausbildungsnachweises (Berichtsheft), kostenlose Bereitstellung von Ausbildungsmitteln, Berufsschulpflicht/Freistellung und Beschränkung auf ausbildungszweckdienliche Aufgaben.", fa:"نوشتن Berichtsheft، تامین رایگان وسایل آموزشی، اجبار و Freistellung مدرسه حرفه‌ای و محدودیت به کارهای مرتبط با هدف آموزش."},
        {de:"Anspruch auf Zahlung von Lohn oder Gehalt, Pflicht zur Unterlassung von Schwarzarbeit sowie Haftung bei vorsätzlichen Schäden.", fa:"دریافت Lohn/Gehalt، عدم کار سیاه و مسئولیت خسارت عمدی."}
      ], ans:2,
      deExp:"Speziell BBiG (Ausbildung): Berichtsheft, Ausbildungsmittel kostenlos, Berufsschulpflicht & Freistellung, Vermittlung von Kenntnissen, nur ausbildungszweckdienliche Aufgaben. Gemeinsam in beiden Verträgen: Schweigepflicht, Fürsorge, Zeugnis, Urlaub, 6 Wochen EFZG.",
      faExp:"Herr Gent پرسیده «Welche Rechte und Pflichten resultieren aus den Vertragsarten?» — اگر بگوید چی‌ها <u>مخصوص آوسبیلدونگ</u> هستند، دقیقاً همین ۴ مورد گزینه ۳ را بنویس!",
      trapNote:"گزینه‌های ۱ و ۲ کاملاً درست به نظر می‌رسند، اما اشتباهشان این است که در <u>هر دو</u> نوع قرارداد وجود دارند نه فقط در آوسبیلدونگ!",
      hook:"فقط در آوسبیلدونگ (BBiG): Berichtsheft + ابزار رایگان + مدرسه/Freistellung + Ausbildungszweck!" },

    { id:"sk46", tier:2, topic:"1.2 Duales System & BBiG",
      deQ:"[Übernahme nach der Ausbildung – § 12 BBiG & § 78a BetrVG] Wann dürfen Ausbildender und Auszubildender rechtlich wirksam eine verbindliche Weiterbeschäftigung nach der Ausbildung vereinbaren?",
      faQ:"[توافق استخدام پس از آوسبیلدونگ] شرکت و کارآموز از چه زمانی قانوناً می‌توانند توافق الزام‌آور برای ادامه کار بعد از آوسبیلدونگ ببندند؟",
      options:[
        {de:"Bereits bei Unterschrift des Berufsausbildungsvertrages vor Beginn des 1. Lehrjahres, um Planungssicherheit zu schaffen.", fa:"از همان روز امضای قرارداد آوسبیلدونگ قبل از شروع سال اول."},
        {de:"Erst innerhalb der letzten sechs Monate des Berufsausbildungsverhältnisses (§ 12 Abs. 1 Satz 2 BBiG; für den Übernahmeantrag von JAV-Mitgliedern nach § 78a BetrVG gilt die 3-Monats-Frist vor Ausbildungsende).", fa:"فقط در ۶ ماه آخر آوسبیلدونگ (§ 12 BBiG؛ و برای درخواست کتبی استخدام اعضای JAV طبق § 78a BetrVG مهلت ۳ ماه آخر اعمال می‌شود)."},
        {de:"Gar nicht – nach dem BBiG muss jeder Auszubildende nach der Abschlussprüfung zunächst mindestens ein Jahr in einem anderen Betrieb arbeiten.", fa:"اصلاً مجاز نیست و کارآموز باید ۱ سال جای دیگر کار کند."},
        {de:"Nur in den ersten 4 Monaten während der Probezeit; danach ist eine Übernahmevereinbarung bis zur Prüfung unzulässig.", fa:"فقط در ۴ ماه اول دوره آزمایشی و بعد از آن ممنوع است."}
      ], ans:1,
      deExp:"§ 12 Abs. 1 BBiG schützt Azubis vor verfrühter Bindung: Eine verbindliche Arbeitsvertrags-Vereinbarung für die Zeit nach der Ausbildung ist erst in den letzten 6 Monaten wirksam (Hinweis: Padlet 1.2 S. 3 nennt ältere 3 Monate – 3 Monate ist heute exakt die Frist für das Weiterbeschäftigungsverlangen von JAV-Mitgliedern nach § 78a BetrVG!).",
      faExp:"چرا روز اول اجازه نمی‌دهند کارآموز را مجبور کنند بعد آموزش ۳ سال بماند؟ چون قانون (§ 12 BBiG) می‌خواهد کارآموز اول شغل و شرکت را بشناسد و تازه در <strong>۶ ماه آخر</strong> تصمیم بگیرد! (نکته: عدد ۳ ماه در جزوه قدیمی از قانون قبل اصلاحیه مانده و الان دقیقاً مال درخواست اعضای <strong>JAV</strong> است).",
      trapNote:"توافق اجباری ماندن در شرکت که روز اول امضا شود طبق § 12 Abs. 1 BBiG <strong>باطل (nichtig)</strong> است!",
      hook:"§ 12 BBiG (کارآموز عادی) = ۶ ماه آخر | § 78a BetrVG (JAV) = درخواست کتبی در ۳ ماه آخر!" },

    { id:"sk47", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"[Zulassung zur Abschlussprüfung – § 43 BBiG / Padlet 1.2] Welche drei Voraussetzungen müssen erfüllt sein, damit ein Auszubildender zur IHK-Abschlussprüfung zugelassen wird?",
      faQ:"[شرط ورود به امتحان نهایی IHK] طبق § 43 BBiG و صفحه ۳ جزوه 1.2، کدام ۳ شرط برای ورود کارآموز به امتحان نهایی الزامی است؟",
      options:[
        {de:"Mindestens Notendurchschnitt 3,0 in der Berufsschule, Nachweis über alle Urlaubstage sowie schriftliche Empfehlung des Betriebsrats.", fa:"معدل حداقل ۳ در مدرسه، گواهی مرخصی‌ها و توصیه‌نامه شورای کارمندان."},
        {de:"Ordnungsgemäß zurückgelegte Ausbildungszeit, Teilnahme an der vorgeschriebenen Zwischenprüfung (bzw. AP1) sowie ordnungsgemäß geführte Ausbildungsnachweise (Berichtsheft).", fa:"طی کردن صحیح مدت آموزش، شرکت در امتحان میان‌دوره (یا AP1) و نوشتن منظم دفترچه گزارش (Berichtsheft)."},
        {de:"Ununterbrochene Anwesenheit ohne einen einzigen Krankheitstag, Nachweis der Mitgliedschaft in einer Gewerkschaft sowie Zahlung der Prüfungsgebühr durch den Azubi.", fa:"غیبت صفر، عضویت در اتحادیه و پرداخت هزینه امتحان توسط کارآموز."},
        {de:"Abschluss eines unbefristeten Anschluss-Arbeitsvertrags mit dem Ausbildungsbetrieb, bestandene Zwischenprüfung mit Note 2 sowie Erstuntersuchung.", fa:"بستن قرارداد کار دائمی، قبولی میان‌دوره با نمره ۲ و معاینه پزشکی."}
      ], ans:1,
      deExp:"§ 43 Abs. 1 BBiG (Padlet 1.2 S. 3): 1. Ausbildungszeit zurückgelegt (oder endet innerhalb von 2 Monaten), 2. an Zwischenprüfung (bzw. Teil 1 der gestreckten AP) teilgenommen, 3. vorgeschriebene Ausbildungsnachweise (Berichtsheft) geführt!",
      faExp:"نکته خیلی مهم برای خودت در FiSi: برای ورود به امتحان نهایی IHK، نمره مدرسه یا معدل شرط نیست، ولی <strong>شرکت در AP1</strong> و <strong>کامل بودن Berichtsheft</strong> شرط اجباری قانون است!",
      trapNote:"دقت کن: «شرکت در میان‌دوره» (Teilnahme) شرط است نه قبولی با نمره خاص، و معدل مدرسه شرط ورود به امتحان IHK نیست!",
      hook:"۳ شرط ورود به امتحان IHK (§ 43 BBiG): مدت آموزش + شرکت در میان‌دوره/AP1 + Berichtsheft!" },

    { id:"sk48", tier:1, topic:"1.4 Gesetze: Was regelt was?",
      deQ:"[Anwendungsfall KA] Ein 19-jähriger FiSi-Azubi im 2. Lehrjahr soll regelmäßig privat das Auto seines Chefs waschen und zusätzlich eine Vereinbarung über nur 16 Arbeitstage Urlaub (5-Tage-Woche) unterschreiben. Wie ist beides rechtlich zu beurteilen?",
      faQ:"[کیس کاربردی امتحان] از یک کارآموز ۱۹ ساله FiSi در سال دوم خواسته شده مرتب ماشین شخصی رئیس را بشوید و یک توافق‌نامه با فقط ۱۶ روز مرخصی (در هفته ۵ روزه) امضا کند. وضعیت قانونی هر دو چیست؟",
      options:[
        {de:"Beides ist rechtlich zulässig, weil der Azubi volljährig ist und im Rahmen der Vertragsfreiheit wirksam zustimmen kann.", fa:"هر دو مجازند چون کارآموز بالای ۱۸ سال است و آزادی قرارداد دارد."},
        {de:"Das Autowaschen ist unzulässig (Verstoß gegen § 14 BBiG – kein Ausbildungszweck); die 16 Urlaubstage sind dagegen wirksam, weil für Azubis das BUrlG nicht gilt.", fa:"شستن ماشین ممنوع است، اما ۱۶ روز مرخصی معتبر است چون گویا BUrlG شامل کارآموزان نمی‌شود."},
        {de:"Das Autowaschen ist zulässig (Weisungsrecht nach § 13 BBiG); nur die 16 Urlaubstage sind wegen Verstoßes gegen das BUrlG unwirksam.", fa:"شستن ماشین به خاطر حق دستور مجاز است و فقط ۱۶ روز مرخصی باطل است."},
        {de:"Beides ist unzulässig: Das private Autowaschen verstößt gegen § 14 BBiG (nur ausbildungszweckdienliche Aufgaben), und 16 Urlaubstage verstoßen gegen § 3 BUrlG (mind. 24 Werktage = 20 Arbeitstage bei 5-Tage-Woche) sowie das Günstigkeitsprinzip.", fa:"هر دو غیرقانونی‌اند: شستن ماشین شخصی نقض § 14 BBiG (کار بی‌ربط به هدف آموزش) است و ۱۶ روز مرخصی نقض § 3 BUrlG (حداقل ۲۰ روز کاری در هفته ۵ روزه) و اصل Günstigkeitsprinzip است."}
      ], ans:3,
      deExp:"Doppelter Rechtsverstoß: 1. § 14 Abs. 3 BBiG verbietet ausbildungsfremde Privatdienste (Autoputzen). 2. BUrlG gilt auch für volljährige Azubis (§ 2 BUrlG) → mind. 24 Werktage (= 20 Arbeitstage bei 5-Tage-Woche); 16 Tage sind wegen Verstoß gegen Gesetz & Günstigkeitsprinzip unwirksam!",
      faExp:"دقیقاً سبک سوالات کاربردی (Anwendung von Wissen) که Herr Gent گفته! همیشه کیس را روی <strong>دو قانون دقیق</strong> بررسی کن: شستن ماشین شخصی ➔ نقض <strong>§ 14 BBiG</strong> | ۱۶ روز مرخصی در هفته ۵ روزه ➔ نقض <strong>§ 3 BUrlG</strong> (حداقل ۲۰ روز).",
      trapNote:"تله گزینه ۲: قانون مرخصی (BUrlG) شامل کارآموزان بالای ۱۸ سال هم می‌شود (و زیر ۱۸ سال حتی مرخصی بیشترِ JArbSchG دارند)!",
      hook:"کار شخصی رئیس ➔ نقض § 14 BBiG | زیر ۲۰ روز مرخصی (هفته ۵ روزه) ➔ نقض § 3 BUrlG!" },

    // --- 3 NEW EXAM-CRITICAL QUESTIONS (sk49..sk51): § 11 BBiG BVaDiG 2024/2026, § 17 BBiG 2026, ArbZG Ausgleich & Ruhezeit ---
    { id:"sk49", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"[Aktuelles Recht 2024/2026 – § 11 BBiG vs. § 22 BBiG] Was gilt seit dem 01.08.2024 (BVaDiG) für die Abfassung des Berufsausbildungsvertrages im Vergleich zur Kündigung?",
      faQ:"[تله دوگانه قانون به‌روز ۲۰۲۴/۲۰۲۶] از ۰۱.۰۸.۲۰۲۴ (قانون BVaDiG) درباره شکل و بندهای قرارداد آوسبیلدونگ (§ 11 BBiG) در مقایسه با فسخ (§ 22 BBiG) چه حکمی برقرار است؟",
      options:[
        {de:"Vertragsniederschrift (§ 11 BBiG): Textform zulässig (z. B. PDF + Empfangsnachweis, 3 Jahre Aufbewahrung) & 12 Mindestangaben (im älteren Padlet 2021 noch Schriftform & 9 Angaben) | Kündigung (§ 22 BBiG / § 623 BGB): weiterhin zwingend Schriftform mit eigenhändiger Unterschrift!", fa:"ثبت قرارداد (§ 11 BBiG): قالب Textform مجاز است (مثل PDF + رسید دریافت، ۳ سال نگهداری) و ۱۲ بند اجباری دارد (در جزوه ۲۰۲۱ هنوز Schriftform و ۹ بند بود) | فسخ (§ 22 BBiG / § 623 BGB): همچنان اکیداً Schriftform کاغذی با امضای دستی!"},
        {de:"Sowohl der Abschluss des Ausbildungsvertrages als auch die Kündigung (§ 22 BBiG) sind seit dem 01.08.2024 vollständig formfrei per E-Mail oder Messenger ohne Empfangsnachweis wirksam.", fa:"هم انعقاد قرارداد و هم فسخ (§ 22 BBiG) از اوت ۲۰۲۴ کاملاً بدون فرم و از طریق ایمیل یا پیام‌رسان معتبرند."},
        {de:"Der Ausbildungsvertrag bedarf weiterhin zwingend der Papier-Schriftform mit 9 Mindestangaben, während eine Kündigung seit 2024 elektronisch in Textform ausgesprochen werden darf.", fa:"قرارداد آوسبیلدونگ همچنان اجباراً کاغذی با ۹ بند است، اما فسخ از ۲۰۲۴ به صورت الکترونیکی (Textform) مجاز شده است."},
        {de:"Die Textform nach § 11 BBiG gilt nur für volljährige Auszubildende im öffentlichen Dienst; private Betriebe müssen den Vertrag 10 Jahre lang notariell beglaubigt aufbewahren.", fa:"قالب Textform فقط برای کارآموزان بالغ بخش دولتی مجاز است و شرکت‌های خصوصی باید قرارداد را ۱۰ سال محضری نگه دارند."}
      ], ans:0,
      deExp:"§ 11 BBiG (BVaDiG seit 01.08.2024, gültig 2026): Abfassung in Textform (PDF/elektronisch + Empfangsnachweis, 3 Jahre Aufbewahrung) & 12 Mindestangaben (ältere Schulunterlagen 2021 nennen noch 9 Angaben & Schriftform). ABER: Kündigung (§ 22 BBiG & § 623 BGB) bleibt zwingend Schriftform (Papier + eigenhändige Unterschrift)!",
      faExp:"این دقیقاً تله دوگانه جزوه ۲۰۲۱ در برابر قانون ۲۰۲۶ است! سر جلسه مدرسه اگر بندهای جزوه را پرسید ۹ بند اصلی را بلدی، و اگر قانون به‌روز ۲۰۲۶ را پرسید می‌دانی الان <strong>۱۲ بند</strong> و <strong>Textform (با رسید دریافت و ۳ سال نگهداری)</strong> مجاز شده — ولی <strong>فسخ همیشه کاغذی + امضای دستی</strong> می‌ماند!",
      trapNote:"گزینه ۳ دقیقاً جای Textform قرارداد و Schriftform فسخ را برعکس کرده است — هرگز در فسخ به Textform یا ایمیل رای نده!",
      hook:"§ 11 BBiG (۲۰۲۴/۲۰۲۶): Textform + 3 Jahre + 12 Angaben | Kündigung (§ 22 / § 623): همیشه Schriftform کاغذی!" },

    { id:"sk50", tier:1, topic:"1.2 Duales System & BBiG",
      deQ:"[Aktuelles Recht 2026 – § 17 BBiG] Wie hoch ist die gesetzliche Mindestausbildungsvergütung für Auszubildende mit Ausbildungsbeginn im Jahr 2026 – und was gilt bei tarifgebundenen Betrieben (z. B. Stadtverwaltung Trier)?",
      faQ:"[قانون به‌روز ۲۰۲۶ — § 17 BBiG] حداقل حقوق قانونی کارآموزی (Mindestausbildungsvergütung) برای شروع آوسبیلدونگ در سال ۲۰۲۶ چقدر است و در سازمان‌های دارای تعرفه (مثل شهرداری تریر) چه وضعی حاکم است؟",
      options:[
        {de:"2026: 1. LJ = 649 € | 2. LJ = 766 € | 3. LJ = 876 € | 4. LJ = 909 €; im öffentlichen Dienst darf der TVAöD diese Sätze um bis zu 20 % unterschreiten.", fa:"سال ۱ تا ۴ به ترتیب ۶۴۹ / ۷۶۶ / ۸۷۶ / ۹۰۹ یورو، و TVAöD می‌تواند تا ۲۰٪ کمتر بپردازد."},
        {de:"2026: 1. LJ = 724 € | 2. LJ = 854 € | 3. LJ = 977 € | 4. LJ = 1.014 € brutto/Monat; tarifgebundene Arbeitgeber wie die Stadtverwaltung Trier (TVöD / TVAöD) zahlen deutlich höher.", fa:"سال ۱: ۷۲۴ € | سال ۲: ۸۵۴ € | سال ۳: ۹۷۷ € | سال ۴: ۱.۰۱۴ € ناخالص در ماه؛ کارفرمایان دارای تعرفه مثل شهرداری تریر (TVöD / TVAöD) مبلغ بسیار بالاتری می‌پردازند."},
        {de:"Für Auszubildende gilt im Jahr 2026 statt § 17 BBiG der reguläre allgemeine gesetzliche Stunden-Mindestlohn nach dem MiLoG für sämtliche Berufsschul- und Betriebsstunden.", fa:"در سال ۲۰۲۶ به جای § 17 BBiG، حداقل دستمزد ساعتی عادی کارمندان (MiLoG) برای کارآموزان اعمال می‌شود."},
        {de:"2026 gilt ein einheitlicher Festbetrag von 724 € brutto in allen vier Ausbildungsjahren ohne jährliche Steigerung.", fa:"در سال ۲۰۲۶ مبلغ ثابت ۷۲۴ یورو در هر ۴ سال بدون افزایش سالانه اعمال می‌شود."}
      ], ans:1,
      deExp:"§ 17 BBiG (Ausbildungsbeginn 2026): 1. Jahr = 724 €, 2. Jahr = 854 € (+18 %), 3. Jahr = 977 € (+35 %), 4. Jahr = 1.014 € (+40 %). Die Vergütung muss jährlich ansteigen! Tarifverträge wie TVAöD/TVöD liegen deutlich darüber.",
      faExp:"اعداد رسمی حداقل حقوق کارآموزی برای شروع در ۲۰۲۶: <strong>724 € / 854 € / 977 € / 1.014 €</strong> (و طبق § 17 BBiG حقوق کارآموز باید هر سال بیشتر شود). در شهرداری تریر (TVAöD) حقوق کارآموزان خیلی بالاتر از این کف قانونی است!",
      trapNote:"حواست به گزینه ۳ باشد: قانون حداقل دستمزد عمومی (MiLoG) شامل کارآموزان نمی‌شود؛ آن‌ها کف اختصاصی خودشان یعنی <strong>§ 17 BBiG</strong> را دارند! و اعداد گزینه ۱ مال سال ۲۰۲۴ بودند نه ۲۰۲۶.",
      hook:"§ 17 BBiG (شروع ۲۰۲۶): 724 € → 854 € → 977 € → 1.014 € (و TVAöD بسیار بالاتر)!" },

    { id:"sk51", tier:1, topic:"1.3 Der Arbeitsvertrag",
      deQ:"[ArbZG §§ 3–5 Detail] Welche drei Regeln gelten für volljährige Arbeitnehmer zu täglicher Höchstarbeitszeit (Ausgleich), Pausen und Ruhezeit zwischen zwei Arbeitstagen?",
      faQ:"[جزئیات دقیق §§ 3–5 ArbZG] کدام ۳ قاعده برای کارمندان بالغ درباره سقف ساعت روزانه (با جبران)، استراحت‌ها و زمان استراحت بین دو روز کاری (Ruhezeit) دقیقاً برقرار است؟",
      options:[
        {de:"Max. 8 Std./Werktag (bis 10 Std. nur bei Ausgleich auf Ø 8 Std. innerhalb von 6 Monaten / 24 Wochen) | Pausen: > 6 Std. = 30 Min., > 9 Std. = 45 Min. | Ruhezeit (§ 5): mind. 11 Stunden ununterbrochen.", fa:"حداکثر ۸ ساعت/روز کاری (تا ۱۰ ساعت فقط با جبران به میانگین ۸ ساعت ظرف ۶ ماه / ۲۴ هفته) | استراحت: بالای ۶ ساعت = ۳۰ دقیقه، بالای ۹ ساعت = ۴۵ دقیقه | استراحت بین دو شیفت (Ruhezeit): حداقل ۱۱ ساعت پیوسته."},
        {de:"Max. 8 Std./Werktag (bis 10 Std. bei Ausgleich innerhalb von 12 Monaten) | Pausen: > 6 Std. = 45 Min., > 9 Std. = 60 Min. | Ruhezeit: mind. 9 Stunden.", fa:"جبران ظرف ۱۲ ماه، استراحت ۴۵ و ۶۰ دقیقه و Ruhezeit حداقل ۹ ساعت."},
        {de:"Max. 8 Std./Werktag (bis 10 Std. ohne zeitlichen Ausgleich) | Pausen: > 4,5 Std. = 30 Min., > 6 Std. = 60 Min. | Ruhezeit: mind. 12 Stunden.", fa:"تا ۱۰ ساعت بدون نیاز به جبران، استراحت ۳۰ و ۶۰ دقیقه (بالای ۴.۵ و ۶ ساعت) و Ruhezeit حداقل ۱۲ ساعت."},
        {de:"Max. 10 Std./Werktag dauerhaft (60 Std./Woche) | Pausen: > 6 Std. = 30 Min., > 9 Std. = 45 Min. | Ruhezeit: mind. 8 Stunden.", fa:"۱۰ ساعت دائمی در روز (۶۰ ساعت/هفته) و Ruhezeit حداقل ۸ ساعت."}
      ], ans:0,
      deExp:"ArbZG (§§ 3, 4, 5): Regelmäßig max. 8 Std./Werktag (48 Std./Woche); Ausweitung auf max. 10 Std. nur, wenn innerhalb von 6 Kalendermonaten bzw. 24 Wochen im Durchschnitt 8 Std. nicht überschritten werden. Pausen: > 6 Std. = 30 Min., > 9 Std. = 45 Min. Ununterbrochene Ruhezeit nach Arbeitsende: mind. 11 Std.!",
      faExp:"سه عدد طلایی که در امتحان IHK و کلاس SkWil خیلی می‌پرسند: ۱) جبران ۱۰ ساعت به میانگین ۸ ساعت ظرف <strong>۶ ماه یا ۲۴ هفته</strong>، ۲) استراحت بالای ۶ ساعت <strong>۳۰ دقیقه</strong> و بالای ۹ ساعت <strong>۴۵ دقیقه</strong>، ۳) استراحت شبانه بین دو شیفت (<strong>Ruhezeit</strong>) حداقل <strong>۱۱ ساعت</strong>!",
      trapNote:"گزینه ۳ استراحت ۶۰ دقیقه (بالای ۶ ساعت) و ۱۲ ساعت Freizeitِ قانون جوانان (JArbSchG) را قاطی کرده؛ برای بزرگسالان (ArbZG) استراحت بین دو شیفت دقیقاً <strong>11 Stunden</strong> است!",
      hook:"ArbZG بزرگسال: 8h (تا 10h با جبران ۶ ماه/۲۴ هفته) | Pause >6h=30, >9h=45 | Ruhezeit = 11h!" }
  ],

  MATCH_DECKS: [
    { name:"۱. آموزش و الزامات (1.1) 🔴", pairs:[
      {id:"skm1", de:"DIHK Platz 1 Defizit (63 %)", fa:"بیشترین ضعف دانش‌آموزان: انگیزه و Leistungsbereitschaft"},
      {id:"skm2", de:"DIHK kleinstes Defizit (10 %)", fa:"کمترین مشکل دانش‌آموزان: کار تیمی (Teamfähigkeit)"},
      {id:"skm3", de:"IAB-Quote 2018 (3,0 % vs. 17,4 %)", fa:"بیکاری با آوسبیلدونگ تقریباً ۶ برابر کمتر از بی‌مدرک"},
      {id:"skm4", de:"Relative Einkommensarmut", fa:"درآمد کمتر از ۶۰٪ میانه (Median)؛ بیکاران ۵۰.۷٪"},
      {id:"skm5", de:"Schlüsselqualifikationen", fa:"۴ ستون: Fach-, Methoden-, Sozial- و Selbstkompetenz"},
      {id:"skm6", de:"Fall Ralf (28, Gastronomie)", fa:"پول نقد کوتاه‌مدت، ولی بی‌بازنشستگی و پرریسک در آینده"}
    ]},
    { name:"۲. سیستم دوگانه (1.2) 🔴", pairs:[
      {id:"skm7", de:"Duales System (2 Lernorte)", fa:"آموزش همزمان در Betrieb (عملی) و Berufsschule (تئوری)"},
      {id:"skm8", de:"Kammern (IHK / HWK)", fa:"نظارت بر آموزش، ثبت قرارداد (Lehrlingsrolle) و امتحانات"},
      {id:"skm9", de:"BBiG & HwO", fa:"قانون مادر آوسبیلدونگ + قانون تکمیلی صنایع دستی"},
      {id:"skm10", de:"Ausbildender vs. Ausbilder", fa:"شرکت طرف قرارداد در برابر مربی دارای مدرک AEVO"},
      {id:"skm11", de:"Ausbildungsordnung", fa:"شامل Berufsbild + Ausbildungsrahmenplan + Prüfung"},
      {id:"skm12", de:"Erstuntersuchung (JArbSchG)", fa:"گواهی معاینه اولیه پزشک برای کارآموز زیر ۱۸ سال"}
    ]},
    { name:"۳. حقوق و فسخ آوسبیلدونگ 🔴", pairs:[
      {id:"skm13", de:"Probezeit (§ 20 BBiG)", fa:"۱ تا ۴ ماه اجباری؛ هر دو طرف کتبی، فوری و بی‌دلیل"},
      {id:"skm14", de:"Kündigung Betrieb (nach Probezeit)", fa:"فقط فوری با دلیل موجه سنگین (wichtiger Grund)"},
      {id:"skm15", de:"Kündigung Azubi (4 Wochen)", fa:"فقط برای ترک آموزش یا تغییر رشته (کتبی و با دلیل)"},
      {id:"skm16", de:"Ausbildungsmittel kostenlos", fa:"وظیفه شرکت: تامین رایگان ابزار و وسایل آموزشی"},
      {id:"skm17", de:"Berichtsheft & Schweigepflicht", fa:"وظیفه کارآموز: دفترچه گزارش و رازداری شرکتی"},
      {id:"skm18", de:"Wiederholung Abschlussprüfung", fa:"حداکثر ۲ بار قابل تکرار (تمدید به درخواست کارآموز)"}
    ]},
    { name:"۴. قرارداد کار و هرم قوانین (1.3) 🔴", pairs:[
      {id:"skm19", de:"Vertragsfreiheit (Arbeitsvertrag)", fa:"آزادی زیاد (حتی شفاهی) در چارچوب قانون و تعرفه"},
      {id:"skm20", de:"Günstigkeitsprinzip", fa:"هرم قوانین: فقط بهتر شدن به نفع کارمند، نه بدتر شدن"},
      {id:"skm21", de:"ArbZG (Arbeitszeit & Pause)", fa:"حداکثر ۴۸ ساعت/هفته، ۱۰ ساعت/روز؛ بالای ۶ ساعت ➔ ۳۰ دقیقه"},
      {id:"skm22", de:"BUrlG (Mindesturlaub)", fa:"حداقل ۲۴ Werktag (۶ روزه) = ۲۰ روز در هفته ۵ روزه"},
      {id:"skm23", de:"Lohnfortzahlung (§ 3 EFZG)", fa:"پرداخت کامل حقوق تا ۶ هفته توسط کارفرما هنگام بیماری"},
      {id:"skm24", de:"Kollektivvertrag (Tarifvertrag)", fa:"توافق اتحادیه‌ها و کارفرمایان (مثل TVöD شهرداری تریر)"}
    ]},
    { name:"۵. وظایف و کاریکاتورها 🟡", pairs:[
      {id:"skm25", de:"Fürsorgepflicht (Arbeitgeber)", fa:"ایمنی و سلامت محیط کار، اتاق استراحت و ثبت بیمه اجتماعی"},
      {id:"skm26", de:"Treuepflicht (Arbeitnehmer)", fa:"بدون کار سیاه، رازداری و عدم رقابت یا ضرر به شرکت"},
      {id:"skm27", de:"4 Unterlagen vor Arbeitsbeginn", fa:"Zeugnis + Steuer-ID + Sozialversicherung + Urlaubsnachweis"},
      {id:"skm28", de:"Vergütung vs. Lohn/Gehalt", fa:"دستمزد کارآموز در برابر دستمزد کارمند رسمی"},
      {id:"skm29", de:"Karikatur „Meister & Stift“", fa:"طنز وارونگی نقش: نقد سپردن کارهای بی‌ربط به کارآموز"},
      {id:"skm30", de:"Karikatur „Arbeitsrecht-Strauch“", fa:"نقد پراکندگی و پیچیدگی قوانین کار (Paragrafendschungel)"}
    ]},
    { name:"۶. کدام قانون چی رو تنظیم می‌کنه؟ 🔥", pairs:[
      {id:"skm31", de:"BBiG (§§ 11, 13, 14, 20, 22)", fa:"بندهای قرارداد، وظایف، Probezeit ۱–۴ ماه و فسخ آوسبیلدونگ"},
      {id:"skm32", de:"JArbSchG (§§ 8, 11, 19, 32)", fa:"زیر ۱۸ سال: ۴۰ ساعت/هفته، ۶۰ دقیقه استراحت، Erstuntersuchung"},
      {id:"skm33", de:"NachwG (§ 2)", fa:"الزام کارفرما به مستندسازی شروط اصلی قرارداد کار (Text-/Schriftform)"},
      {id:"skm34", de:"BGB (§§ 611a, 613, 622, 623)", fa:"کار شخصی در برابر حقوق، مهلت ۴ هفته و الزام کاغذی فسخ کار"},
      {id:"skm35", de:"KSchG (§§ 1, 4)", fa:"حمایت اخراج (>۱۰ نفر، >۶ ماه، ۳ دلیل) + مهلت شکایت ۳ هفته"},
      {id:"skm36", de:"BetrVG vs. LPersVG RLP", fa:"Betriebsrat در بخش خصوصی در برابر Personalrat شهرداری تریر"}
    ]}
  ],

  CLOZE_QUESTIONS: [
    { id:"skcl1", tier:1, topic:"1.1 Ausbildung & Anforderungen", deBefore:"In der DIHK-Umfrage nannten 63 % der Betriebe Defizite bei Leistungsbereitschaft und ", deAfter:".", faHint:"رتبه ۱ ضعف دانش‌آموزان در نظرسنجی DIHK (انگیزه)؟", answer:"Motivation", accept:["motivation"], bank:["Motivation","Belastbarkeit","Disziplin","Teamfähigkeit"], faExp:"انگیزه (Motivation) با ۶۳٪ رتبه اول، تاب‌آوری ۵۸٪ دوم و کار تیمی با ۱۰٪ کمترین بود." },
    { id:"skcl2", tier:1, topic:"1.1 Ausbildung & Anforderungen", deBefore:"Relative Einkommensarmut liegt vor, wenn weniger als ", deAfter:" % des mittleren Äquivalenzeinkommens (Median) zur Verfügung stehen.", faHint:"آستانه فقر نسبی چند درصد میانه (Median) است؟", answer:"60", accept:["60","60%","sechzig"], bank:["40","50","60","70"], faExp:"کمتر از ۶۰٪ درآمد میانه = فقر نسبی (بیکاران ۵۰.۷٪، تک‌والدها ۴۱.۰٪)." },
    { id:"skcl3", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Die Berufsausbildung an den zwei Lernorten Betrieb und Berufsschule nennt man das ", deAfter:" System.", faHint:"نام سیستم دو مکان یادگیری در آلمان؟", answer:"Duale", accept:["duale","dualen"], bank:["Duale","Zentrale","Schulische","Tarifliche"], faExp:"Duales System = Betrieb (عملی) + Berufsschule (تئوری)." },
    { id:"skcl4", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Die gesetzliche Grundlage der Berufsausbildung in Deutschland ist das ", deAfter:" (Abkürzung).", faHint:"مخفف قانون آموزش حرفه‌ای آلمان؟", answer:"BBiG", accept:["bbig","berufsbildungsgesetz"], bank:["BBiG","BGB","ArbZG","BUrlG"], faExp:"BBiG = Berufsbildungsgesetz (در صنایع دستی همراه با HwO)." },
    { id:"skcl5", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Die Probezeit im Berufsausbildungsvertrag dauert mindestens einen und höchstens ", deAfter:" Monate.", faHint:"حداکثر مدت دوره آزمایشی آوسبیلدونگ چند ماه است؟", answer:"4", accept:["4","vier"], bank:["2","3","4","6"], faExp:"آوسبیلدونگ: ۱ تا ۴ ماه (§ 20 BBiG). عدد ۶ ماه مال قرارداد کار عادی است!" },
    { id:"skcl6", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Die Rechte des Auszubildenden sind gleichzeitig die ", deAfter:" des Ausbildungsbetriebs.", faHint:"حقوق کارآموز دقیقاً چیِ شرکت محسوب می‌شوند؟", answer:"Pflichten", accept:["pflichten"], bank:["Pflichten","Vollmachten","Fristen","Weisungen"], faExp:"قاعده آینه‌ای برگه Übersicht معلمت: Rechte des Azubis = Pflichten des Ausbildungsbetriebs!" },
    { id:"skcl7", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Nach der Probezeit darf der Auszubildende mit einer Frist von ", deAfter:" Wochen kündigen, wenn er die Ausbildung aufgibt oder den Beruf wechselt.", faHint:"مهلت فسخ کارآموز بعد از Probezeit برای تغییر رشته یا انصراف چند هفته است؟", answer:"4", accept:["4","vier"], bank:["2","3","4","6"], faExp:"۴ هفته مهلت (§ 22 Abs. 2 Nr. 2 BBiG) — فقط برای انصراف یا تغییر شغل، کتبی و با دلیل!" },
    { id:"skcl8", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Nach der Probezeit darf der Ausbildungsbetrieb nur noch fristlos aus einem ", deAfter:" Grund kündigen.", faHint:"شرکت بعد از Probezeit فقط با چه نوع دلیلی می‌تواند فوری اخراج کند؟", answer:"wichtigen", accept:["wichtigen","wichtiger"], bank:["wichtigen","betrieblichen","persönlichen","tariflichen"], faExp:"فقط aus wichtigem Grund (مثل سرقت یا خشونت) — شرکت حق اخراج عادی ندارد." },
    { id:"skcl9", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Eine nicht bestandene Abschlussprüfung kann laut BBiG höchstens ", deAfter:" wiederholt werden.", faHint:"امتحان نهایی چند بار قابل تکرار است؟ (دو بار)", answer:"zweimal", accept:["zweimal","2","2x","2 mal","zwei mal"], bank:["einmal","zweimal","dreimal","viermal"], faExp:"حداکثر ۲ بار تکرار (§ 37 BBiG) یعنی جمعاً ۳ بار شرکت در امتحان." },
    { id:"skcl10", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Der Ausbildungsbetrieb muss die erforderlichen Ausbildungsmittel ", deAfter:" zur Verfügung stellen.", faHint:"شرکت وسایل آموزشی را چطور باید در اختیار کارآموز بگذارد؟ (رایگان)", answer:"kostenlos", accept:["kostenlos","unentgeltlich","gratis"], bank:["kostenlos","anteilig","befristet","tariflich"], faExp:"تامین رایگان وسایل آموزشی (Ausbildungsmittel kostenlos) وظیفه قانونی شرکت طبق § 14 BBiG است." },
    { id:"skcl11", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Im Handwerk heißt das Verzeichnis der Berufsausbildungsverhältnisse bei der Handwerkskammer ", deAfter:".", faHint:"اسم فهرست ثبت کارآموزان در اتاق اصناف (Handwerk)؟", answer:"Lehrlingsrolle", accept:["lehrlingsrolle"], bank:["Lehrlingsrolle","Ausbildungsordnung","Betriebsordnung","Normenpyramide"], faExp:"در Handwerk (HwO) به فهرست ثبت قراردادهای کارآموزی می‌گویند Lehrlingsrolle." },
    { id:"skcl12", tier:1, topic:"1.3 Der Arbeitsvertrag", deBefore:"Während Auszubildende eine Vergütung erhalten, bekommen Arbeitnehmer für ihre Tätigkeit Lohn oder ", deAfter:".", faHint:"کارمندان در ازای کار Lohn یا چه چیزی می‌گیرند؟", answer:"Gehalt", accept:["gehalt"], bank:["Gehalt","Abfindung","Krankengeld","Zuschlag"], faExp:"Azubi = Ausbildungsvergütung | Arbeitnehmer = Lohn / Gehalt." },
    { id:"skcl13", tier:1, topic:"1.3 Der Arbeitsvertrag", deBefore:"Im Arbeitszeitgesetz gilt für Volljährige: Nach mehr als 6 Stunden Arbeit muss eine Pause von mindestens ", deAfter:" Minuten gewährt werden.", faHint:"بعد از ۶ ساعت کارِ بزرگسالان، حداقل چند دقیقه استراحت اجباری است؟", answer:"30", accept:["30","dreißig"], bank:["15","30","45","60"], faExp:"بزرگسالان (ArbZG): بالای ۶ ساعت ➔ ۳۰ دقیقه | بالای ۹ ساعت ➔ ۴۵ دقیقه. (۶۰ دقیقه مال زیر ۱۸ سال است!)." },
    { id:"skcl14", tier:1, topic:"1.3 Der Arbeitsvertrag", deBefore:"Der gesetzliche Mindesturlaub beträgt nach dem Bundesurlaubsgesetz mindestens ", deAfter:" Werktage (bei 6-Tage-Woche).", faHint:"حداقل مرخصی قانونی بر مبنای Werktag چقدر است؟", answer:"24", accept:["24","vierundzwanzig"], bank:["20","24","25","30"], faExp:"۲۴ Werktag در هفته ۶ روزه (= ۲۰ Arbeitstag در هفته ۵ روزه)." },
    { id:"skcl15", tier:1, topic:"1.3 Der Arbeitsvertrag", deBefore:"Im Krankheitsfall hat ein Arbeitnehmer nach dem EFZG Anspruch auf Lohnfortzahlung für bis zu ", deAfter:" Wochen.", faHint:"پرداخت کامل حقوق در بیماری تا چند هفته است؟", answer:"6", accept:["6","sechs"], bank:["3","4","6","12"], faExp:"تا ۶ هفته کامل توسط کارفرما (§ 3 EFZG)؛ پس از آن Krankengeld از بیمه درمان." },
    { id:"skcl16", tier:1, topic:"1.3 Der Arbeitsvertrag", deBefore:"Die Pflicht des Arbeitgebers für Arbeitssicherheit, Aufenthaltsräume und Sozialversicherung heißt ", deAfter:".", faHint:"اسم وظیفه مراقبت کارفرما از کارمندان؟", answer:"Fürsorgepflicht", accept:["fürsorgepflicht","fuersorgepflicht"], bank:["Fürsorgepflicht","Treuepflicht","Schweigepflicht","Lernpflicht"], faExp:"کارفرما = Fürsorgepflicht | کارمند = Treuepflicht." },
    { id:"skcl17", tier:1, topic:"1.3 Der Arbeitsvertrag", deBefore:"Keine Schwarzarbeit, Verschwiegenheit und kein Wettbewerb gegen den Betrieb gehören zur ", deAfter:" des Arbeitnehmers.", faHint:"اسم وظیفه وفاداری کارمند در برابر کارفرما؟", answer:"Treuepflicht", accept:["treuepflicht"], bank:["Treuepflicht","Fürsorgepflicht","Sorgfaltspflicht","Begründungspflicht"], faExp:"عدم کار سیاه + رازداری + عدم رقابت = Treuepflicht کارمند." },
    { id:"skcl18", tier:1, topic:"1.3 Der Arbeitsvertrag", deBefore:"Tarifverträge werden zwischen Arbeitgeberverbänden (oder Arbeitgebern) und ", deAfter:" ausgehandelt.", faHint:"طرف مقابل کارفرما در مذاکره قرارداد تعرفه‌ای کیست؟ (اتحادیه‌ها)", answer:"Gewerkschaften", accept:["gewerkschaften","gewerkschaft"], bank:["Gewerkschaften","Betriebsräten","Kammern","Arbeitsgerichten"], faExp:"اتحادیه‌های کارگری (مثل ver.di) و انجمن‌های کارفرمایی (مثل VKA برای TVöD)." },
    // 6 NEW Cloze Questions (skcl19..skcl24)
    { id:"skcl19", tier:1, topic:"1.4 Gesetze: Was regelt was?", deBefore:"Die Pflicht des Arbeitgebers, die wesentlichen Bedingungen eines (auch mündlichen) Arbeitsvertrags schriftlich oder in Textform auszuhändigen, steht im ", deAfter:" (Abkürzung).", faHint:"مخفف قانون الزام مستندسازی شروط قرارداد کار؟", answer:"NachwG", accept:["nachwg","nachweisgesetz"], bank:["NachwG","BUrlG","EFZG","HwO"], faExp:"§ 2 NachwG (Nachweisgesetz) کارفرما را موظف به تحویل مستند شروط اصلی قرارداد کار می‌کند." },
    { id:"skcl20", tier:1, topic:"1.4 Gesetze: Was regelt was?", deBefore:"Arbeitszeit (max. 40 Std.), Pausen (60 Min. bei > 6 Std.) und die ärztliche Erstuntersuchung für unter 18-Jährige regelt das ", deAfter:" (Abkürzung).", faHint:"مخفف قانون حمایت از کار جوانان؟", answer:"JArbSchG", accept:["jarbschg","jugendarbeitsschutzgesetz"], bank:["JArbSchG","ArbZG","KSchG","BBiG"], faExp:"همه مقررات حمایتی کارآموزان ۱۵ تا زیر ۱۸ سال در JArbSchG آمده است." },
    { id:"skcl21", tier:1, topic:"1.4 Gesetze: Was regelt was?", deBefore:"Jede Kündigung eines Arbeitsverhältnisses bedarf gemäß § 623 BGB zwingend der ", deAfter:" (Papier mit eigenhändiger Unterschrift).", faHint:"فرم اجباری کاغذی برای فسخ قرارداد کار و آوسبیلدونگ؟", answer:"Schriftform", accept:["schriftform"], bank:["Schriftform","Textform","Einzelform","Tarifform"], faExp:"فسخ قرارداد (§ 623 BGB و § 22 BBiG) فقط با Schriftform کاغذی و امضای دستی معتبر است — ایمیل و واتساپ باطل‌اند!" },
    { id:"skcl22", tier:1, topic:"1.4 Gesetze: Was regelt was?", deBefore:"Das Prinzip, dass ein Einzelarbeitsvertrag gegenüber Gesetz oder Tarifvertrag nur Verbesserungen und keine Verschlechterungen enthalten darf, heißt ", deAfter:".", faHint:"نام اصل «فقط بهتر شدن به نفع کارمند» در هرم قوانین کار؟", answer:"Günstigkeitsprinzip", accept:["günstigkeitsprinzip","guenstigkeitsprinzip"], bank:["Günstigkeitsprinzip","Minimalprinzip","Weisungsrecht","Tarifautonomie"], faExp:"Günstigkeitsprinzip: از بالا به پایین هرم قوانین کار فقط بهتر شدن به نفع کارمند مجاز است." },
    { id:"skcl23", tier:1, topic:"1.1 Ausbildung & Anforderungen", deBefore:"Überfachliche Fähigkeiten wie Teamfähigkeit, Zuverlässigkeit, Belastbarkeit und Kommunikationsfähigkeit nennt man ", deAfter:".", faHint:"نام مهارت‌های کلیدی فراتر از دانش فنی صرف؟", answer:"Schlüsselqualifikationen", accept:["schlüsselqualifikationen","schluesselqualifikationen"], bank:["Schlüsselqualifikationen","Mindestangaben","Nebenpflichten","Lernorte"], faExp:"Schlüsselqualifikationen (Fach-, Methoden-, Sozial- و Selbstkompetenz) کلید موفقیت در آوسبیلدونگ و ارتقای شغلی هستند." },
    { id:"skcl24", tier:1, topic:"1.4 Gesetze: Was regelt was?", deBefore:"Bei der Stadtverwaltung Trier vertritt nicht der Betriebsrat (BetrVG), sondern der ", deAfter:" (LPersVG RLP) die Interessen der Beschäftigten.", faHint:"نام شورای نمایندگان کارمندان در شهرداری تریر (بخش دولتی)؟", answer:"Personalrat", accept:["personalrat"], bank:["Personalrat","Betriebsrat","Aufsichtsrat","Tarifrat"], faExp:"بخش خصوصی = Betriebsrat (BetrVG) | بخش دولتی مثل شهرداری تریر = Personalrat (LPersVG RLP)." },
    // 3 NEW Cloze Questions (skcl25..skcl27)
    { id:"skcl25", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Seit dem 01.08.2024 (BVaDiG) darf die Niederschrift des Berufsausbildungsvertrages nach § 11 BBiG auch elektronisch in ", deAfter:" erfolgen (Kündigung bleibt aber zwingend Schriftform!).", faHint:"قالب دیجیتال مجاز برای ثبت قرارداد آوسبیلدونگ از اوت ۲۰۲۴ (در برابر Schriftform)؟", answer:"Textform", accept:["textform"], bank:["Textform","Schriftform","Mündlich","Notarform"], faExp:"قانون BVaDiG از اوت ۲۰۲۴ برای ثبت قرارداد Textform (مثل PDF + رسید دریافت + ۳ سال نگهداری) را مجاز کرد، ولی فسخ همچنان Schriftform کاغذی است!" },
    { id:"skcl26", tier:1, topic:"1.2 Duales System & BBiG", deBefore:"Die gesetzliche Mindestausbildungsvergütung nach § 17 BBiG beträgt bei Ausbildungsbeginn 2026 im 1. Lehrjahr mindestens ", deAfter:" € brutto pro Monat.", faHint:"حداقل حقوق کارآموزی سال اول برای شروع در سال ۲۰۲۶ چند یورو است؟", answer:"724", accept:["724","724 €","724€"], bank:["649","724","854","977"], faExp:"اعداد ۲۰۲۶ طبق § 17 BBiG: سال ۱ = ۷۲۴ € | سال ۲ = ۸۵۴ € | سال ۳ = ۹۷۷ € | سال ۴ = ۱.۰۱۴ € (TVAöD بسیار بالاتر است)." },
    { id:"skcl27", tier:1, topic:"1.3 Der Arbeitsvertrag", deBefore:"Nach Beendigung der täglichen Arbeitszeit müssen volljährige Arbeitnehmer gemäß § 5 ArbZG eine ununterbrochene Ruhezeit von mindestens ", deAfter:" Stunden haben.", faHint:"حداقل زمان استراحت پیوسته بین دو روز کاری بزرگسالان (§ 5 ArbZG) چند ساعت است؟", answer:"11", accept:["11","elf"], bank:["8","9","11","12"], faExp:"طبق § 5 ArbZG برای بزرگسالان حداقل ۱۱ ساعت Ruhezeit بین پایان کار امروز و شروع کار فردا اجباری است (برای جوانان زیر ۱۸ سال در JArbSchG حداقل ۱۲ ساعت)." }
  ],

  OPEN_QUESTIONS: [
    { id:"skop1", tier:1, topic:"1.1 Ausbildung & Anforderungen", pts:6,
      deQ:"Ralf (28) hat keine Ausbildung, verdient aber in Luxemburg in der Gastronomie mit Trinkgeld bis zu 2.500 €. Diskutieren Sie (Pro & Contra), ob Ralf recht hat!",
      faQ:"کیس Ralf (جزوه 1.1): ۲۸ ساله بدون مدرک تو رستوران لوکزامبورگ با انعام ۲.۵۰۰ یورو می‌گیرد. موافق و مخالفش را بررسی و جمع‌بندی کن.",
      deModel:"• Pro Ralf (kurzfristig, +1,5 Pkt.): Sofort deutlich höheres verfügbares Einkommen als eine Ausbildungsvergütung; keine Berufsschule oder Prüfungen.\n• Contra Ralf (langfristig, +3,5 Pkt.): Trinkgeld ist unsicher und fließt nicht in Rente oder Krankengeld ein; körperlich stark belastende Tätigkeit; ohne anerkannten Berufsabschluss kaum Aufstiegschancen oder berufliche Mobilität; deutlich höheres Arbeitslosigkeits- (17,4 % vs. 3,0 %) und Armutsrisiko im Alter.\n• Fazit (+1 Pkt.): Kurzfristig bequem, langfristig sehr riskant – eine abgeschlossene Ausbildung lohnt sich klar mehr.",
      faModel:"• کوتاه‌مدت (Pro): الان پول نقد بیشتری از حقوق کارآموزی دارد.\n• بلندمدت (Contra): انعام تو بازنشستگی حساب نمی‌شود، کار فیزیکی سنگین است، بدون مدرک امکان ارتقا و تغییر شغل ندارد و ریسک بیکاری (۱۷.۴٪ در برابر ۳٪) و فقرش بسیار بالاست.\n• نتیجه: رالف در بلندمدت ضرر می‌کند." },
    { id:"skop2", tier:1, topic:"1.1 Ausbildung & Anforderungen", pts:5,
      deQ:"Nennen Sie fünf Vorteile einer abgeschlossenen Berufsausbildung und belegen Sie das Arbeitslosigkeitsrisiko mit den Zahlen aus dem IAB-Liniendiagramm!",
      faQ:"۵ مزیت آوسبیلدونگ را بنویس و با آمار نمودار IAB ثابت کن چرا از بیکاری محافظت می‌کند.",
      deModel:"• 5 Vorteile (+3 Pkt.): 1. Schlüsselqualifikationen & Aufstiegsmöglichkeiten, 2. größere berufliche Mobilität, 3. geringeres Risiko, arbeitslos zu werden, 4. geringeres Risiko längerfristiger Arbeitslosigkeit, 5. geringeres Armutsrisiko.\n• IAB-Daten (+2 Pkt.): 2018 lag die Arbeitslosenquote von Personen ohne Abschluss bei 17,4 %, insgesamt bei 5,3 % und mit abgeschlossener Ausbildung bei nur 3,0 % (fast 6× niedriger!).",
      faModel:"۵ مزیت: مهارت‌های کلیدی/ارتقا، تحرک شغلی، ریسک کمتر بیکاری، بیکاری طولانی و فقر. آمار IAB سال ۲۰۱۸: بی‌مدرک ۱۷.۴٪، کل جامعه ۵.۳٪، با آوسبیلدونگ فقط ۳.۰٪." },
    { id:"skop3", tier:1, topic:"1.2 Duales System & BBiG", pts:6,
      deQ:"Erklären Sie das Duale System der Berufsausbildung (Lernorte + Inhalte) sowie drei zentrale Aufgaben der Kammern (z. B. IHK Trier)!",
      faQ:"سیستم دوگانه آوسبیلدونگ (دو مکان یادگیری و محتوایشان) + ۳ وظیفه اصلی اتاق‌ها (IHK/HWK) را توضیح بده.",
      deModel:"• Zwei Lernorte (+3 Pkt.): 1. Ausbildungsbetrieb (fachpraktische Ausbildung am realen Arbeitsplatz, z. B. Stadtverwaltung Trier); 2. Berufsschule (Fachtheorie und Allgemeinbildung, z. B. BBS GuT Trier).\n• Aufgaben der Kammern (+3 Pkt.): 1. Überwachung der Berufsausbildung inkl. Registrierung der Verträge (im Handwerk: Lehrlingsrolle), 2. Organisation der überbetrieblichen Ausbildung, 3. Durchführung der Zwischen- und Abschlussprüfungen.",
      faModel:"دو مکان: محل کار (عملی) + مدرسه حرفه‌ای (تئوری تخصصی و عمومی). ۳ وظیفه IHK/HWK: نظارت و ثبت قراردادها، آموزش فراشرکتی، برگزاری امتحانات." },
    { id:"skop4", tier:1, topic:"1.2 Duales System & BBiG", pts:6,
      deQ:"Was muss in einem Berufsausbildungsvertrag drinstehen? Nennen Sie mindestens sechs gesetzliche Mindestangaben nach § 11 BBiG!",
      faQ:"چه چیزهایی باید در قرارداد آوسبیلدونگ نوشته شود؟ حداقل ۶ مورد از بندهای اجباری § 11 BBiG را بنویس.",
      deModel:"1. Art, sachliche/zeitliche Gliederung sowie Ziel der Berufsausbildung,\n2. Beginn und Dauer der Berufsausbildung,\n3. Ausbildungsmaßnahmen außerhalb der Ausbildungsstätte,\n4. Dauer der regelmäßigen täglichen Ausbildungszeit,\n5. Dauer der Probezeit (1–4 Monate),\n6. Zahlung und Höhe der Vergütung,\n7. Dauer des Urlaubs,\n8. Voraussetzungen, unter denen gekündigt werden kann,\n9. Hinweis auf geltende Tarifverträge, Betriebs- oder Dienstvereinbarungen.",
      faModel:"هر ۶ تا از این ۹ مورد را بنویسی نمره کامل می‌گیری: نوع و هدف، شروع و مدت، آموزش بیرون شرکت، ساعت روزانه، Probezeit، حقوق Vergütung، مرخصی، شرایط فسخ و اشاره به Tarifvertrag." },
    { id:"skop5", tier:1, topic:"1.2 Duales System & BBiG", pts:6,
      deQ:"Welche Rechte und Pflichten resultieren aus dem Berufsausbildungsvertrag? Stellen Sie je vier Pflichten des Auszubildenden und des Ausbildenden gegenüber!",
      faQ:"از قرارداد آوسبیلدونگ چه حقوق و وظایفی ناشی می‌شود؟ ۴ وظیفه کارآموز و ۴ وظیفه شرکت (Ausbildender) را روبه‌روی هم بنویس.",
      deModel:"• Pflichten Auszubildender (§ 13 BBiG, +3 Pkt.): Aufgaben sorgfältig ausführen (Lernpflicht), Berufsschule besuchen, Weisungen folgen & Betriebsordnung beachten, Werkzeuge pfleglich behandeln, Schweigepflicht wahren, Berichtsheft führen.\n• Pflichten Ausbildender (§ 14 BBiG = Rechte des Azubis, +3 Pkt.): Kenntnisse & Fertigkeiten vermitteln, geeigneten Ausbilder (AEVO) stellen, Ausbildungsmittel kostenlos bereitstellen, für Berufsschule/Prüfung freistellen, nur ausbildungszweckdienliche Aufgaben übertragen, Vergütung zahlen, Zeugnis ausstellen.",
      faModel:"کارآموز: یادگیری دقیق، مدرسه، پیروی از دستورات/نظم، مراقبت ابزار، رازداری، Berichtsheft | شرکت (= حقوق کارآموز): آموزش، مربی با AEVO، وسایل رایگان، Freistellung، کار مرتبط با آموزش، حقوق و Zeugnis." },
    { id:"skop6", tier:1, topic:"1.2 Duales System & BBiG", pts:6,
      deQ:"Erläutern Sie die Kündigungsregeln im Berufsausbildungsverhältnis a) während der Probezeit und b) nach Ablauf der Probezeit für beide Seiten!",
      faQ:"قوانین فسخ قرارداد آوسبیلدونگ را الف) در طول Probezeit و ب) پس از پایان Probezeit برای هر دو طرف دقیق بنویس.",
      deModel:"• a) Während der Probezeit (1–4 Monate, § 20 & § 22 Abs. 1 BBiG, +2 Pkt.): Beide Vertragspartner können schriftlich, jederzeit fristlos und ohne Angabe von Gründen kündigen.\n• b) Nach der Probezeit (§ 22 Abs. 2–3 BBiG, +4 Pkt.):\n  - Ausbildender (Betrieb): NUR fristlos aus wichtigem Grund (z. B. Diebstahl, Tätlichkeit).\n  - Auszubildender: Entweder fristlos aus wichtigem Grund ODER ordentlich mit 4 Wochen Frist bei Aufgabe der Ausbildung oder Wechsel in einen anderen Beruf (NICHT für reinen Betriebswechsel im selben Beruf!).\n  - Form: Nach der Probezeit zwingend schriftlich (Papier) UND begründet!",
      faModel:"الف) Probezeit (۱–۴ ماه): هر دو طرف کتبی، فوری و بی‌دلیل.\nب) بعد از Probezeit: شرکت فقط فوری با دلیل سنگین؛ کارآموز فوری با دلیل سنگین یا ۴ هفته مهلت فقط برای انصراف یا تغییر رشته (برای عوض کردن شرکت در همان رشته: Aufhebungsvertrag). همیشه کتبی و با دلیل!" },
    { id:"skop7", tier:1, topic:"1.3 Der Arbeitsvertrag", pts:6,
      deQ:"[Teste dein Wissen 1 – Padlet 1.3] Erläutern Sie die wesentlichen Unterschiede zwischen einem Arbeitsvertrag und einem Berufsausbildungsvertrag!",
      faQ:"[سوال ۱ تمرین 1.3] تفاوت‌های اصلی قرارداد کار و قرارداد آوسبیلدونگ را روی ۴ محور توضیح بده.",
      deModel:"• Zweck & Gesetz (+1,5): Ausbildungsvertrag = Vermittlung einer Berufsausbildung (BBiG); Arbeitsvertrag = Arbeitsleistung gegen Entgelt (BGB).\n• Vertragsfreiheit & Form (+1,5): Ausbildungsvertrag = stark reduzierte Vertragsfreiheit & Formzwang (Padlet: Schriftform; neu § 11 BBiG auch Textform); Arbeitsvertrag = große Vertragsfreiheit, auch mündlich möglich (+ NachwG).\n• Entlohnung (+1,5): Ausbildungsvertrag = Ausbildungsvergütung; Arbeitsvertrag = Lohn / Gehalt.\n• Probezeit & Kündigung (+1,5): Ausbildungsvertrag = 1–4 Monate zwingend, danach keine ordentliche Kündigung durch Betrieb; Arbeitsvertrag = bis 6 Monate optional, ordentliche Kündigung beidseitig (4 Wochen, ggf. KSchG).",
      faModel:"روی ۴ محور مقایسه کن: ۱) هدف و قانون ۲) آزادی و شکل قرارداد ۳) اسم پول (Vergütung vs Lohn/Gehalt) ۴) Probezeit و قوانین فسخ." },
    { id:"skop8", tier:1, topic:"1.3 Der Arbeitsvertrag", pts:5,
      deQ:"[Teste dein Wissen 2a/2b – Padlet 1.3] Was bedeutet „Vertragsfreiheit“ beim Arbeitsvertrag, und welche gesetzlichen/kollektiven Grenzen gelten dabei?",
      faQ:"[سوال ۲ تمرین 1.3] آزادی قرارداد در Arbeitsvertrag یعنی چه و چه محدودیت‌هایی دارد؟",
      deModel:"• Vertragsfreiheit (+2 Pkt.): Arbeitgeber und Arbeitnehmer können Abschluss, Form (schriftlich/mündlich) und Inhalte grundsätzlich frei vereinbaren.\n• Grenzen (+3 Pkt.): Der Vertrag darf nicht gegen zwingende Gesetze (ArbZG, BUrlG, JArbSchG, KSchG, EFZG, MiLoG), geltende Tarifverträge (z. B. TVöD) oder Betriebs-/Dienstvereinbarungen verstoßen (Günstigkeitsprinzip: nur Verbesserungen, keine Verschlechterungen).",
      faModel:"آزادی یعنی شکل و شروط را آزادانه توافق می‌کنید، ولی هرگز نمی‌توان بدتر از قوانین کار، Tarifvertrag یا Betriebsvereinbarung نوشت." },
    { id:"skop9", tier:1, topic:"1.3 Der Arbeitsvertrag", pts:5,
      deQ:"[Teste dein Wissen 2c – Padlet 1.3] Erklären Sie den Unterschied zwischen Einzelarbeitsvertrag und Kollektivarbeitsvertrag (Tarifvertrag) anhand der Normenpyramide!",
      faQ:"[سوال 2c تمرین 1.3] تفاوت قرارداد فردی و جمعی (Tarifvertrag) و هرم قوانین کار را توضیح بده.",
      deModel:"• Einzelarbeitsvertrag (+1,5): Individueller Vertrag zwischen einem Arbeitnehmer und einem Arbeitgeber.\n• Kollektivarbeitsvertrag / Tarifvertrag (+2): Vertrag zwischen Gewerkschaften (z. B. ver.di) und Arbeitgeberverbänden (z. B. VKA → TVöD bei Stadtverwaltung Trier) über gemeinsame Arbeitsbedingungen.\n• Normenpyramide & Günstigkeitsprinzip (+1,5): Gesetze → Tarifverträge → Betriebs-/Dienstvereinbarung → Einzelarbeitsvertrag: Nach unten sind nur Verbesserungen zulässig.",
      faModel:"فردی میان ۱ کارمند و ۱ کارفرماست؛ جمعی میان اتحادیه و کارفرمایان (مثل TVöD شهرداری تریر). از بالای هرم به پایین فقط بهتر شدن به نفع کارمند مجاز است." },
    { id:"skop10", tier:1, topic:"1.3 Der Arbeitsvertrag", pts:5,
      deQ:"[Teste dein Wissen 4 – Padlet 1.3] Nennen Sie die gesetzlichen Mindestregelungen (inkl. genauem Gesetz!) für a) Arbeitszeit, b) Pausen, c) Urlaub und d) Krankheit!",
      faQ:"[سوال ۴ تمرین 1.3 + تطبیق قانون] حداقل‌ها و سقف‌های قانونی را (با نام دقیق قانون!) برای ساعت کار، استراحت، مرخصی و بیماری بنویس.",
      deModel:"• a) Arbeitszeit (ArbZG, +1,5): Volljährige max. 48 Std./Woche; täglich 8 Std. (vorübergehend bis 10 Std. mit Ausgleich).\n• b) Pausen (ArbZG, +1): Nach > 6 Std. mind. 30 Min. Pause (nach > 9 Std. 45 Min.).\n• c) Urlaub (BUrlG, +1,5): Mind. 24 Werktage (6-Tage-Woche = 20 Arbeitstage bei 5-Tage-Woche).\n• d) Krankheit (EFZG, +1): Bis zu 6 Wochen 100 % Lohnfortzahlung durch den Arbeitgeber.",
      faModel:"الف) ArbZG: max 48h/هفته و ۸ تا ۱۰ ساعت/روز | ب) ArbZG: بالای ۶ ساعت ۳۰ دقیقه استراحت | ج) BUrlG: ۲۴ Werktag (= ۲۰ روز در هفته ۵ روزه) | د) EFZG: ۶ هفته کامل حقوق بیماری." },
    { id:"skop11", tier:1, topic:"1.3 Der Arbeitsvertrag", pts:5,
      deQ:"[Teste dein Wissen 5a/5b – Padlet 1.3] Nennen Sie zentrale Pflichten von Arbeitgeber und Arbeitnehmer im Arbeitsvertrag und erklären Sie „Fürsorgepflicht“ und „Treuepflicht“!",
      faQ:"[سوال ۵ تمرین 1.3] وظایف اصلی و فرعی کارفرما و کارمند را بنویس و دو مفهوم Fürsorgepflicht و Treuepflicht را توضیح بده.",
      deModel:"• Arbeitgeber (+2,5): Hauptpflicht = Lohn/Gehalt zahlen (inkl. 6 Wochen EFZG); Urlaub gewähren; Zeugnis ausstellen (§ 109 GewO); Fürsorgepflicht (Sicherheit & Gesundheit am Arbeitsplatz, geeignete Aufenthaltsräume, Arbeitsschutz, Sozialversicherungsanmeldung).\n• Arbeitnehmer (+2,5): Hauptpflicht = vereinbarte Arbeit persönlich & sorgfältig leisten (§§ 611a, 613 BGB); betriebliche Regeln beachten; Treuepflicht (keine Schwarzarbeit, Verschwiegenheit, kein Wettbewerb/keine betriebsschädigenden Handlungen).",
      faModel:"کارفرما: حقوق، مرخصی، گواهی کار و Fürsorgepflicht (ایمنی، سلامت، اتاق استراحت، بیمه). کارمند: کار شخصی دقیق و Treuepflicht (بی‌کار سیاه، رازداری، بی‌رقابت)." },
    { id:"skop12", tier:2, topic:"1.3 Der Arbeitsvertrag", pts:6,
      deQ:"[Karikatur-Analyse – Padlet 1.3] Beschreiben und interpretieren Sie die Karikatur „ARBEITSRECHT“ von Götz Wiedenroth (Mann mit Lupe vor verwuchertem Strauch)!",
      faQ:"[تحلیل کاریکاتور جزوه 1.3] کاریکاتور گوتس ویدنروت («ARBEITSRECHT» و مرد با ذره‌بین) را اول توصیف و سپس تفسیر کن.",
      deModel:"• Beschreibung (+2,5 Pkt.): Ein Mann blickt ratlos mit einer Lupe auf einen Blumentopf mit der Aufschrift „ARBEITSRECHT“. Aus dem Topf wächst ein dichtes, chaotisch verschlungenes Geflecht aus Ranken, beschriftet mit Einzelgesetzen (Tarifrecht, Kündigungsrecht, Kündigungsschutz, Urlaubsrecht, Arbeitsvertragsrecht, Betriebsverfassungsrecht).\n• Interpretation (+3,5 Pkt.): Kritik an der Unübersichtlichkeit und Zersplitterung des deutschen Arbeitsrechts. Es gibt kein einheitliches Arbeitsgesetzbuch; stattdessen herrscht ein schwer durchschaubarer „Paragrafendschungel“ für Laien.",
      faModel:"۱) توصیف: مردی با ذره‌بین مات به گلدانی با نوشته ARBEITSRECHT نگاه می‌کند که شاخه‌های درهم‌پیچیده با نام قوانین مختلف از آن بیرون زده.\n۲) تفسیر: نقد نبود یک کتاب قانون کار واحد در آلمان و پیچیدگی بیش‌ازحد قوانین پراکنده." },
    // 4 NEW OPEN QUESTIONS (skop13..skop16) — ANFORDERUNGEN, GESETZESZUORDNUNG & ANWENDUNG VON WISSEN!
    { id:"skop13", tier:1, topic:"1.1 Ausbildung & Anforderungen", pts:6,
      deQ:"[KA-Schwerpunkt: Anforderungen an Azubis] Welche Anforderungen stellen Ausbildungsbetriebe heute an Auszubildende? Gliedern Sie Ihre Antwort sinnvoll (z. B. nach Schlüsselqualifikationen & DIHK-Umfrage) und geben Sie ein Beispiel aus der FiSi-Praxis!",
      faQ:"[سوال مستقیم پیام Herr Gent: الزامات کارآموز] شرکت‌ها امروز چه انتظاراتی از کارآموزها دارند؟ پاسخ را منظم (بر اساس Schlüsselqualifikationen و آمار DIHK) دسته‌بندی کن و یک مثال از کار FiSi بزن.",
      deModel:"• 4 Kompetenzbereiche (+3 Pkt.):\n  1. Fachkompetenz (grundlegende IT-, Rechen- & Sprachkenntnisse),\n  2. Methodenkompetenz (strukturiertes Arbeiten, Informationsbeschaffung, Dokumentation),\n  3. Sozialkompetenz (Teamfähigkeit, Umgangsformen, kundenorientierte Kommunikation),\n  4. Selbstkompetenz (Leistungsbereitschaft/Motivation, Belastbarkeit, Disziplin, Zuverlässigkeit, Lernbereitschaft).\n• DIHK-Bezug (+1,5 Pkt.): Betriebe vermissen besonders Motivation (63 %), Belastbarkeit (58 %) und Ausdrucksvermögen (57 %); Teamfähigkeit (10 %) ist selten ein Problem.\n• FiSi-Praxisbeispiel (+1,5 Pkt.): Im IT-Helpdesk (z. B. Stadtverwaltung Trier) müssen Azubis täglich viele Anrufe freundlich entgegennehmen, ruhig nachfragen, Probleme logisch eingrenzen und verständlich erklären.",
      faModel:"جواب عالی در ۳ بخش: ۱) نام بردن ۴ ستون Schlüsselqualifikationen با مثال کلمات کلیدی ۲) اشاره به آمار DIHK (انگیزه ۶۳٪، تاب‌آوری ۵۸٪، بیان ۵۷٪، انضباط ۵۲٪) ۳) مثال واقعی Helpdesk شهرداری تریر (پاسخ‌گویی محترمانه، پرسش هدفمند و توضیح شفاف به کاربر)." },
    { id:"skop14", tier:1, topic:"1.4 Gesetze: Was regelt was?", pts:6,
      deQ:"[KA-Schwerpunkt: Welche Gesetze regeln was genau?] Ordnen Sie den folgenden sechs Sachverhalten jeweils das genau zuständige Gesetz (Abkürzung + volle Bezeichnung) und die konkrete Regelung zu:\n1. Probezeit eines Azubis | 2. Pause eines 17-jährigen Azubis bei 7 Std. Arbeit | 3. Mindesturlaub eines 22-jährigen Angestellten | 4. Lohnfortzahlung bei Krankheit | 5. Form einer Kündigung | 6. Dokumentation mündlicher Arbeitsbedingungen.",
      faQ:"[سوال مستقیم پیام Herr Gent: تطبیق قوانین] برای هر ۶ مورد زیر، قانون دقیق (مخفف و نام کامل) و قاعده عددی/حقوقی آن را بنویس.",
      deModel:"1. Probezeit Azubi: BBiG (Berufsbildungsgesetz, § 20) → zwingend 1 bis 4 Monate.\n2. Pause 17-Jähriger (7 Std.): JArbSchG (Jugendarbeitsschutzgesetz, § 11) → bei > 6 Std. mind. 60 Min. Pause.\n3. Mindesturlaub 22-Jähriger: BUrlG (Bundesurlaubsgesetz, § 3) → mind. 24 Werktage (bei 6-Tage-Woche = 20 Arbeitstage bei 5-Tage-Woche).\n4. Krankheit: EFZG (Entgeltfortzahlungsgesetz, § 3) → bis zu 6 Wochen 100 % Entgeltfortzahlung durch Arbeitgeber.\n5. Kündigungsform: BGB (§ 623) bzw. BBiG (§ 22 Abs. 3) → zwingend Schriftform (Papier mit eigenhändiger Unterschrift; E-Mail/WhatsApp nichtig).\n6. Mündlicher Arbeitsvertrag: NachwG (Nachweisgesetz, § 2) → Arbeitgeber muss wesentliche Arbeitsbedingungen dokumentieren (seit 2025 in Textform, auf Wunsch Schriftform).",
      faModel:"هر ۶ مورد دقیقاً با قانون و عددش: ۱) BBiG: ۱–۴ ماه | ۲) JArbSchG: ۶۰ دقیقه | ۳) BUrlG: ۲۴ Werktag (=۲۰ AT) | ۴) EFZG: ۶ هفته | ۵) § 623 BGB / § 22 BBiG: Schriftform کاغذی | ۶) § 2 NachwG: تحویل مستند شروط اصلی." },
    { id:"skop15", tier:1, topic:"1.4 Gesetze: Was regelt was?", pts:6,
      deQ:"[Anwendungsfall 1 – Ausbildungsvertrag] Lukas (20, FiSi-Azubi im 2. Lehrjahr) hat zwei Probleme:\na) Sein Ausbilder teilt ihm per WhatsApp mit, er werde wegen schlechter Berufsschulnoten mit 4 Wochen Frist ordentlich gekündigt.\nb) Lukas selbst möchte stattdessen mit 4 Wochen Frist kündigen, um seine FiSi-Ausbildung bei einem besser zahlenden IT-Betrieb fortzusetzen.\nPrüfen Sie a) und b) rechtlich mit Gesetzesbezug!",
      faQ:"[کیس کاربردی ۱ — قرارداد آوسبیلدونگ] لوکاس ۲۰ ساله سال دوم FiSi دو مشکل دارد: الف) مربی در واتساپ گفته به خاطر نمره بد مدرسه با ۴ هفته مهلت اخراج است. ب) خود لوکاس می‌خواهد با ۴ هفته مهلت فسخ کند تا FiSi را در شرکت پردرآمدتری ادامه دهد. هر دو را با قانون بررسی کن.",
      deModel:"• Fall a) Kündigung durch Betrieb (+3 Pkt.): Doppelter Verstoß gegen § 22 BBiG → UNWIRKSAM!\n  1. Nach der Probezeit hat der Betrieb KEIN ordentliches Kündigungsrecht (§ 22 Abs. 2 Nr. 1 BBiG) – zulässig ist nur eine fristlose Kündigung aus wichtigem Grund (schlechte Noten allein reichen nicht).\n  2. Formverstoß: Eine Kündigung per WhatsApp ist nichtig (§ 22 Abs. 3 BBiG verlangt zwingend Schriftform auf Papier mit Begründung).\n• Fall b) Kündigung durch Lukas (+3 Pkt.): EBENFALLS UNZULÄSSIG!\n  - Die 4-Wochen-Frist (§ 22 Abs. 2 Nr. 2 BBiG) gilt nur bei Aufgabe der Ausbildung oder Wechsel in einen ANDEREN Beruf.\n  - Für einen Betriebswechsel im selben Beruf (FiSi) benötigt Lukas einen einvernehmlichen Aufhebungsvertrag mit seinem aktuellen Betrieb.",
      faModel:"الف) اخراج شرکت به ۲ دلیل باطل است: ۱) بعد از Probezeit شرکت اصلاً حق اخراج عادی ۴ هفته‌ای ندارد (فقط فوری با دلیل سنگین) ۲) فسخ در واتساپ باطل است (اجبار Schriftform کاغذی).\nب) فسخ ۴ هفته‌ای لوکاس هم غیرمجاز است چون برای همان رشته FiSi است نه تغییر رشته/انصراف ➔ باید Aufhebungsvertrag بگیرد." },
    { id:"skop16", tier:1, topic:"1.4 Gesetze: Was regelt was?", pts:6,
      deQ:"[Anwendungsfall 2 – Arbeitsvertrag] Nach erfolgreicher Abschlussprüfung erhält Silvia ihren ersten Arbeitsvertrag (5-Tage-Woche, tarifgebundener Betrieb mit 30 Tagen Tarifurlaub). Im Einzelvertrag stehen folgende Klauseln:\n1) „Die tägliche Arbeitszeit beträgt dauerhaft 11 Stunden bei 20 Minuten Pause.“\n2) „Der Jahresurlaub beträgt 18 Arbeitstage.“\n3) „Bei Krankheit zahlt der Arbeitgeber maximal 2 Wochen Lohn.“\nPrüfen Sie alle drei Klauseln rechtlich (Gesetz + Rechtsfolge)!",
      faQ:"[کیس کاربردی ۲ — قرارداد کار] سیلویا بعد از قبولی، قرارداد کارش را (در شرکت دارای Tarifvertrag با ۳۰ روز مرخصی) می‌گیرد. این ۳ بند داخلش نوشته شده: ۱) روزی ۱۱ ساعت کار و ۲۰ دقیقه استراحت ۲) ۱۸ روز مرخصی ۳) حداکثر ۲ هفته حقوق بیماری. هر ۳ بند را با ذکر قانون و نتیجه بررسی کن.",
      deModel:"• Klausel 1 (+2 Pkt.): Unwirksam – Verstoß gegen das ArbZG (§§ 3, 4): Höchstarbeitszeit max. 8 Std. (vorübergehend bis 10 Std. mit Ausgleich, niemals dauerhaft 11 Std.) und nach > 6 Std. mind. 30 Min. Pause (nach > 9 Std. 45 Min.).\n• Klausel 2 (+2 Pkt.): Unwirksam – Verstoß gegen BUrlG (mind. 20 Arbeitstage bei 5-Tage-Woche), Tarifvertrag und Günstigkeitsprinzip. Es gelten die günstigeren 30 Arbeitstage aus dem Tarifvertrag.\n• Klausel 3 (+2 Pkt.): Unwirksam – Verstoß gegen § 3 EFZG (Anspruch auf bis zu 6 Wochen Lohnfortzahlung).\n• Gesamtwirkung: Nicht der ganze Arbeitsvertrag ist nichtig – nur die rechtswidrigen Klauseln werden durch die zwingenden gesetzlichen bzw. tariflichen Regeln ersetzt.",
      faModel:"بند ۱: باطل (نقض ArbZG: سقف روزانه ۸ و نهایتاً ۱۰ ساعت؛ استراحت بالای ۶ ساعت حداقل ۳۰ دقیقه و بالای ۹ ساعت ۴۵ دقیقه).\nبند ۲: باطل (نقض BUrlG، تعرفه و Günstigkeitsprinzip ➔ ۳۰ روز تعرفه اجرا می‌شود).\nبند ۳: باطل (نقض EFZG ➔ تا ۶ هفته حقوق بیماری).\nکل قرارداد باطل نمی‌شود، فقط این ۳ بند با قانون/تعرفه جایگزین می‌شوند." },
    // 2 NEW OPEN QUESTIONS (skop17..skop18) — § 11/17 BBiG 2026 UPDATE & KARIKATUR MEISTER/STIFT
    { id:"skop17", tier:1, topic:"1.2 Duales System & BBiG", pts:6,
      deQ:"[Aktuelles Recht 2026 – § 11 & § 17 BBiG] a) Erklären Sie die Neuerung bei der Vertragsform des Berufsausbildungsvertrages seit 01.08.2024 (BVaDiG) im Vergleich zur Kündigungsform!\nb) Nennen Sie die gesetzliche Mindestausbildungsvergütung für den Ausbildungsbeginn 2026 (1.–4. Lehrjahr) und ordnen Sie den TVöD/TVAöD ein!",
      faQ:"[آپدیت قانون ۲۰۲۶] الف) تغییر شکل قرارداد آوسبیلدونگ (§ 11 BBiG) از ۲۰۲۴ را با شکل فسخ مقایسه کن.\nب) حداقل حقوق کارآموزی ۲۰۲۶ (§ 17 BBiG) را برای سال ۱ تا ۴ بنویس و جایگاه TVöD/TVAöD را بگو.",
      deModel:"• a) Form § 11 vs. § 22 BBiG (+3 Pkt.): Seit 01.08.2024 (BVaDiG) kann die Niederschrift des Ausbildungsvertrages elektronisch in Textform erfolgen (speicher-/ausdruckbar, z. B. PDF mit Empfangsnachweis, 3 Jahre Aufbewahrung; inzwischen 12 Mindestangaben statt früher 9 im Padlet 2021). WICHTIG: Jede Kündigung (§ 22 BBiG / § 623 BGB) bedarf weiterhin zwingend der Schriftform (Papier mit eigenhändiger Unterschrift – E-Mail/PDF sind nichtig!).\n• b) Mindestausbildungsvergütung 2026 (§ 17 BBiG, +3 Pkt.): 1. LJ = 724 €, 2. LJ = 854 €, 3. LJ = 977 €, 4. LJ = 1.014 € brutto/Monat (muss jährlich steigen). Tarifverträge wie der TVAöD/TVöD (z. B. Stadtverwaltung Trier) zahlen deutlich höhere Vergütungen.",
      faModel:"الف) قرارداد آوسبیلدونگ (§ 11 BBiG، از ۰۱.۰۸.۲۰۲۴): قالب Textform (PDF + رسید دریافت + ۳ سال نگهداری) و ۱۲ بند اجباری (در جزوه ۲۰۲۱ هنوز ۹ بند و Schriftform بود). ولی فسخ (§ 22 BBiG و § 623 BGB) همچنان اکیداً Schriftform کاغذی با امضای دستی است!\nب) حداقل حقوق ۲۰۲۶ (§ 17 BBiG): 724 € / 854 € / 977 € / 1.014 € ناخالص؛ و در بخش دولتی (TVAöD/TVöD) حقوق کارآموزان خیلی بالاتر است." },
    { id:"skop18", tier:2, topic:"1.2 Duales System & BBiG", pts:5,
      deQ:"[Karikatur-Analyse – Padlet 1.2] Beschreiben und interpretieren Sie die Karikatur „He Meister, steh nicht dumm rum… / Aber ja, Stift!“ und stellen Sie den Bezug zu § 14 BBiG sowie dem Spruch „Lehrjahre sind keine Herrenjahre“ her!",
      faQ:"[تحلیل کاریکاتور جزوه 1.2] کاریکاتور «استادکار و شاگرد» (Meister/Stift) را توصیف و تفسیر کن و به § 14 BBiG و ضرب‌المثل «Lehrjahre sind keine Herrenjahre» ربطش بده!",
      deModel:"• Beschreibung (+1,5 Pkt.): Ein Auszubildender („Stift“) putzt mit Eimer und Schrubber unter einem Waschbecken den Boden, kommandiert dabei aber ironisch den Meister herum („reparier die Heizung, hol Kaffee“), der unterwürfig „Aber ja, Stift!“ antwortet.\n• Interpretation (+2 Pkt.): Durch die satirische Rollenumkehr kritisiert die Karikatur Betriebe, die Azubis als billige Hilfskräfte für ausbildungsfremde Tätigkeiten (Putzen, Kaffee holen) ausnutzen, statt sie fachlich auszubilden.\n• Rechtsbezug & Bewertung (+1,5 Pkt.): Verstoß gegen § 14 Abs. 3 BBiG (nur Aufgaben übertragen, die dem Ausbildungszweck dienen). „Lehrjahre sind keine Herrenjahre“ gilt heute nur insoweit, als Azubis einfache fachliche Grundaufgaben erlernen müssen – nicht aber respektlose Behandlung oder sachfremde Hilfsdienste.",
      faModel:"۱) توصیف: شاگرد زیر روشویی زمین می‌شوید اما به طنز به استادکار دستور می‌دهد شوفاژ را تعمیر کند و قهوه بیاورد.\n۲) تفسیر: با وارونه‌سازی نقش، شرکت‌هایی را نقد می‌کند که از کارآموز برای کارهای بی‌ربط (نظافت و قهوه) سوءاستفاده می‌کنند.\n۳) ربط به قانون: نقض § 14 BBiG (فقط کار مرتبط با Ausbildungszweck) و تفسیر درست ضرب‌المثل (کار ساده تخصصی بله، بیگاری بی‌ربط خیر)." }
  ],

  FLASHCARDS: [
    {id:"skfc1", tier:1, de:"DIHK-Umfrage 2019 (Defizite)", fa:"بیشترین و کمترین ضعف دانش‌آموزان", tip:"بالای ۵۰٪: انگیزه (63%)، تاب‌آوری (58%)، بیان (57%)، انضباط (52%) | کمترین: کار تیمی (10%)."},
    {id:"skfc2", tier:1, de:"5 Vorteile: Ausbildung lohnt sich!", fa:"۵ مزیت کلیدی آوسبیلدونگ", tip:"۱. Schlüsselqualifikationen/ارتقا ۲. تحرک شغلی ۳. بیکاری کمتر ۴. بیکاری طولانی کمتر ۵. فقر کمتر."},
    {id:"skfc3", tier:1, de:"IAB Arbeitslosenquote (2018)", fa:"آمار بیکاری با و بدون آوسبیلدونگ", tip:"سال ۲۰۱۸: بدون آوسبیلدونگ 17,4 % | کل جامعه 5,3 % | با آوسبیلدونگ فقط 3,0 % (۶ برابر کمتر!)."},
    {id:"skfc4", tier:1, de:"Relative Einkommensarmut", fa:"تعریف فقر نسبی (iwd 2023)", tip:"کمتر از 60 % درآمد میانه (Median). ترتیب ریسک: بیکاران (50,7 %) > تک‌والدها (41,0 %) > غیراتباع (35,5 %)."},
    {id:"skfc5", tier:1, de:"Duales System (2 Lernorte)", fa:"سیستم دوگانه آوسبیلدونگ", tip:"محل کار (عملی) + مدرسه حرفه‌ای (تئوری/عمومی) + نظارت و امتحان توسط Kammern (IHK / HWK)."},
    {id:"skfc6", tier:1, de:"Aufgaben der Kammern (IHK/HWK)", fa:"وظایف اتاق‌های بازرگانی و اصناف", tip:"۱. نظارت بر آموزش و ثبت قراردادها (Lehrlingsrolle) ۲. آموزش فراشرکتی ۳. برگزاری امتحانات."},
    {id:"skfc7", tier:1, de:"Ausbildender vs. Ausbilder", fa:"شرکت آموزش‌دهنده در برابر مربی", tip:"Ausbildender = شرکت/شهرداری طرف قرارداد | Ausbilder = مربی دارای مدرک AEVO (یا Meister)."},
    {id:"skfc8", tier:1, de:"BBiG & Ausbildungsordnung", fa:"قانون مادر و مقررات آموزشی", tip:"Ausbildungsordnung شامل ۳ بخش است: Berufsbild + Ausbildungsrahmenplan + شرایط Prüfung."},
    {id:"skfc9", tier:1, de:"9 Mindestangaben (§ 11 BBiG)", fa:"موارد اجباری قرارداد آوسبیلدونگ", tip:"هدف/برنامه، شروع/مدت، مکان خارجی، ساعت روزانه، Probezeit، حقوق Vergütung، مرخصی، فسخ، اشاره به Tarifvertrag."},
    {id:"skfc10", tier:1, de:"Rechte Azubi = Pflichten Betrieb", fa:"قاعده آینه‌ای حقوق و وظایف", tip:"هر حقی که کارآموز دارد، دقیقاً وظیفه شرکت است (آموزش، ابزار رایگان، Freistellung، کار مرتبط، گواهی، حقوق)."},
    {id:"skfc11", tier:1, de:"Pflichten des Auszubildenden (§ 13)", fa:"وظایف کارآموز", tip:"یادگیری با دقت، مدرسه، پیروی از دستورات و نظم، مراقبت از ابزار، رازداری (Schweigepflicht)، Berichtsheft."},
    {id:"skfc12", tier:1, de:"Ausbildungsmittel kostenlos", fa:"وسایل آموزشی رایگان", tip:"وظیفه شرکت (Ausbildender، § 14 BBiG) است که ابزار و وسایل مورد نیاز آموزش و امتحان را رایگان بدهد."},
    {id:"skfc13", tier:1, de:"Probezeit im BBiG (§ 20)", fa:"دوره آزمایشی آوسبیلدونگ", tip:"اجباری ۱ تا ۴ ماه! هر دو طرف کتبی، فوری (fristlos) و بدون دلیل می‌توانند فسخ کنند."},
    {id:"skfc14", tier:1, de:"Kündigung Betrieb nach Probezeit", fa:"اخراج توسط شرکت بعد از دوره آزمایشی", tip:"شرکت حق اخراج عادی ندارد! فقط و فقط فوری با دلیل سنگین (wichtiger Grund، کتبی و با دلیل)."},
    {id:"skfc15", tier:1, de:"Kündigung Azubi nach Probezeit", fa:"فسخ توسط کارآموز بعد از دوره آزمایشی", tip:"فوری با دلیل سنگین، یا ۴ هفته مهلت فقط برای ترک آموزش یا تغییر رشته (تعویض شرکت در همان رشته = Aufhebungsvertrag)."},
    {id:"skfc16", tier:1, de:"Ende & Wiederholung der Prüfung", fa:"پایان قرارداد و تکرار امتحان (§§ 21, 37 BBiG)", tip:"با اعلام قبولی فوری تمام می‌شود؛ در مردودی به درخواست کارآموز تا حداکثر ۱ سال تمدید می‌شود و امتحان حداکثر ۲ بار قابل تکرار است."},
    {id:"skfc17", tier:1, de:"Erstuntersuchung (§ 32 JArbSchG)", fa:"معاینه اولیه پزشک برای زیر ۱۸ سال", tip:"برای کارآموز زیر ۱۸ سال، شرکت باید گواهی پزشک Erstuntersuchung را به IHK تحویل دهد."},
    {id:"skfc18", tier:1, de:"Vertragsfreiheit (Arbeitsvertrag)", fa:"آزادی قرارداد در قرارداد کار", tip:"بسیار زیاد (حتی شفاهی معتبر است!)، اما محدود به قوانین کار، Tarifvertrag و Betriebsvereinbarung."},
    {id:"skfc19", tier:1, de:"Normenpyramide & Günstigkeitsprinzip", fa:"هرم قوانین کار و اصل به نفع کارمند", tip:"Gesetze ➔ Tarifverträge ➔ Betriebsvereinbarung ➔ Einzelvertrag | فقط بهتر شدن مجاز است، نه بدتر شدن!"},
    {id:"skfc20", tier:1, de:"ArbZG: Arbeitszeit, Pause & Ruhezeit", fa:"ساعت کار، استراحت و Ruhezeit بزرگسالان", tip:"حداکثر ۴۸ ساعت/هفته، ۸ ساعت/روز (تا ۱۰ ساعت با جبران ظرف ۶ ماه/۲۴ هفته)؛ بالای ۶ ساعت ➔ ۳۰ دقیقه، بالای ۹ ساعت ➔ ۴۵ دقیقه؛ Ruhezeit = حداقل ۱۱ ساعت!"},
    {id:"skfc21", tier:1, de:"BUrlG: Gesetzlicher Mindesturlaub", fa:"حداقل مرخصی قانونی بزرگسالان", tip:"حداقل ۲۴ Werktage (هفته ۶ روزه) = ۲۰ Arbeitstage در هفته ۵ روزه."},
    {id:"skfc22", tier:1, de:"Lohnfortzahlung (§ 3 EFZG)", fa:"پرداخت حقوق در بیماری", tip:"تا ۶ هفته ۱۰۰٪ توسط کارفرما؛ از هفته هفتم به بعد Krankengeld از بیمه درمان."},
    {id:"skfc23", tier:1, de:"Fürsorgepflicht vs. Treuepflicht", fa:"مراقبت کارفرما در برابر وفاداری کارمند", tip:"کارفرما = ایمنی، سلامت، اتاق استراحت، بیمه | کارمند = بی‌کار سیاه، رازداری، بی‌رقابت."},
    {id:"skfc24", tier:1, de:"4 Unterlagen vor Arbeitsbeginn", fa:"۴ مدرک قبل از شروع کار", tip:"۱. Arbeitszeugnis ۲. Steuer-ID ۳. Sozialversicherungsnachweis ۴. Urlaubsnachweis کارفرمای قبلی."},
    {id:"skfc25", tier:2, de:"Einzel- vs. Kollektivarbeitsvertrag", fa:"قرارداد فردی در برابر جمعی (تعرفه‌ای)", tip:"Einzel = کارمند+کارفرما | Tarifvertrag (TVG) = اتحادیه (ver.di) + کارفرمایان (مثل TVöD شهرداری تریر)."},
    // 5 NEW Flashcards (skfc26..skfc30)
    {id:"skfc26", tier:1, de:"4 Säulen Schlüsselqualifikationen", fa:"۴ ستون الزامات کارآموز (Anforderungen)", tip:"Fach- (تخصصی)، Methoden- (حل مسئله)، Sozial- (کار تیمی و ارتباط)، Selbstkompetenz (انگیزه، انضباط، قابلیت اعتماد)."},
    {id:"skfc27", tier:1, de:"Nachweisgesetz (§ 2 NachwG – 2025)", fa:"الزام مستندسازی شروط قرارداد کار", tip:"قرارداد کار شفاهی معتبر است، اما کارفرما باید شروط اصلی را مستند (از ۲۰۲۵ Textform یا به درخواست کارمند Schriftform) تحویل دهد."},
    {id:"skfc28", tier:1, de:"Schriftform (§ 623 BGB / § 22 BBiG)", fa:"شکل اجباری کاغذی برای فسخ", tip:"هر فسخ قرارداد کار یا آوسبیلدونگ باید روی کاغذ با امضای دستی باشد؛ ایمیل، PDF و واتساپ کاملاً باطل‌اند!"},
    {id:"skfc29", tier:1, de:"Haupt- vs. Nebenpflichten (§ 611a/613 BGB)", fa:"وظایف اصلی در برابر فرعی قرارداد کار", tip:"اصلی = انجام شخصی کار (§ 613) در برابر پرداخت حقوق (§ 611a) | فرعی = Treuepflicht و Fürsorgepflicht."},
    {id:"skfc30", tier:1, de:"Zulassung Abschlussprüfung (§ 43 BBiG)", fa:"۳ شرط ورود به امتحان نهایی IHK", tip:"۱) طی کردن مدت آموزش ۲) شرکت در میان‌دوره/AP1 ۳) نوشتن منظم Berichtsheft!"},
    // 4 NEW Flashcards (skfc31..skfc34)
    {id:"skfc31", tier:1, de:"§ 11 BBiG (BVaDiG 2024/2026) vs. Kündigung", fa:"تله دوگانه Textform در برابر Schriftform", tip:"ثبت قرارداد (§ 11): از اوت ۲۰۲۴ قالب Textform (PDF + رسید دریافت + ۳ سال نگهداری) و ۱۲ بند (جزوه ۲۰۲۱: ۹ بند و Schriftform) | فسخ (§ 22 / § 623): همیشه Schriftform کاغذی!"},
    {id:"skfc32", tier:1, de:"§ 17 BBiG: Mindestvergütung 2026", fa:"حداقل حقوق کارآموزی برای شروع ۲۰۲۶", tip:"سال ۱: 724 € | سال ۲: 854 € | سال ۳: 977 € | سال ۴: 1.014 € ناخالص (در شهرداری تریر TVAöD بسیار بالاتر می‌پردازد!)."},
    {id:"skfc33", tier:1, de:"ArbZG (§§ 3, 5): Ausgleich & Ruhezeit", fa:"جبران ۱۰ ساعت و ۱۱ ساعت استراحت بین دو شیفت", tip:"تا ۱۰ ساعت کار روزانه فقط با جبران به میانگین ۸ ساعت ظرف ۶ ماه یا ۲۴ هفته مجاز است | Ruhezeit بین دو روز کاری = حداقل ۱۱ ساعت پیوسته!"},
    {id:"skfc34", tier:2, de:"2 Karikaturen (Meister/Stift & Wiedenroth)", fa:"دو کاریکاتور امتحانی جزوه 1.2 و 1.3", tip:"Meister/Stift = نقد کارهای بی‌ربط به آموزش (§ 14 BBiG) | گلدان Wiedenroth (Arbeitsrecht + ذره‌بین) = نقد پراکندگی و نبود کتاب قانون کار واحد!"}
  ],

  // Course-specific Infinite Question Generator (5 Serious Generators, Guaranteed 4 Unique Balanced Options!)
  generateQuestion: function(mode) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
    const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    // 1. NEW: Gesetzeszuordnung (Welche Gesetze regeln was genau?)
    const genGesetzZuordnung = () => {
      const bank = [
        { s:"Mindestangaben im Berufsausbildungsvertrag, Probezeit (1–4 Monate) und Kündigung des Azubis", g:"BBiG (Berufsbildungsgesetz)", fa:"بندهای اجباری قرارداد، دوره آزمایشی ۱–۴ ماه و فسخ آوسبیلدونگ" },
        { s:"Höchstarbeitszeit von 40 Std./Woche, 60 Min. Pause (> 6 Std.) und Erstuntersuchung für 16-jährige Azubis", g:"JArbSchG (Jugendarbeitsschutzgesetz)", fa:"حداکثر ۴۰ ساعت/هفته، ۶۰ دقیقه استراحت و معاینه پزشکی اولیه برای کارآموز ۱۶ ساله" },
        { s:"Höchstarbeitszeit (max. 48 Std./Woche, 8–10 Std./Tag) und Pausen (30/45 Min.) für volljährige Arbeitnehmer", g:"ArbZG (Arbeitszeitgesetz)", fa:"سقف ۴۸ ساعت/هفته، روزانه ۸–۱۰ ساعت و استراحت ۳۰/۴۵ دقیقه‌ای بزرگسالان" },
        { s:"Gesetzlicher Mindesturlaub von mindestens 24 Werktagen (bei 6-Tage-Woche = 20 Arbeitstage) für Volljährige", g:"BUrlG (Bundesurlaubsgesetz)", fa:"حداقل مرخصی سالانه ۲۴ Werktag (= ۲۰ روز کاری در هفته ۵ روزه) برای بزرگسالان" },
        { s:"Anspruch auf 100 % Entgeltfortzahlung durch den Arbeitgeber für bis zu 6 Wochen im Krankheitsfall", g:"EFZG (Entgeltfortzahlungsgesetz)", fa:"دریافت ۱۰۰٪ حقوق بیماری از کارفرما تا حداکثر ۶ هفته" },
        { s:"Verpflichtung des Arbeitgebers zur Dokumentation der wesentlichen Bedingungen eines (auch mündlichen) Arbeitsvertrags", g:"NachwG (Nachweisgesetz)", fa:"الزام کارفرما به تحویل مستند شروط اصلی قرارداد کار (حتی وقتی قرارداد شفاهی بسته شده)" },
        { s:"Grundkündigungsfrist im Arbeitsvertrag (4 Wochen zum 15./Monatsende) und zwingende Schriftform jeder Kündigung", g:"BGB (§§ 622, 623 Bürgerliches Gesetzbuch)", fa:"مهلت پایه ۴ هفته و الزام کاغذی (Schriftform) برای هر فسخ قرارداد کار" },
        { s:"Allgemeiner Kündigungsschutz (> 10 Vollzeit-MA, > 6 Monate Zugehörigkeit) und 3-Wochen-Klagefrist beim Arbeitsgericht", g:"KSchG (Kündigungsschutzgesetz)", fa:"حمایت عمومی اخراج (بالای ۱۰ نفر و ۶ ماه) و مهلت شکایت ۳ هفته‌ای به دادگاه کار" },
        { s:"Aushandlung und Wirkung von Tarifverträgen (z. B. TVöD) zwischen Gewerkschaften und Arbeitgeberverbänden", g:"TVG (Tarifvertragsgesetz)", fa:"مذاکره و اعتبار قراردادهای تعرفه‌ای (مثل TVöD) بین اتحادیه‌ها و کارفرمایان" },
        { s:"Wahl und Mitbestimmungsrechte des Personalrats bei der Stadtverwaltung Trier (öffentlicher Dienst RLP)", g:"LPersVG RLP (Landespersonalvertretungsgesetz)", fa:"انتخاب و اختیارات Personalrat در شهرداری تریر (بخش دولتی راینلاند-فالتس)" },
        { s:"Wahl und Mitbestimmungsrechte des Betriebsrats in privaten Unternehmen ab 5 wahlberechtigten Arbeitnehmern", g:"BetrVG (Betriebsverfassungsgesetz)", fa:"انتخاب و اختیارات Betriebsrat در شرکت‌های خصوصی از ۵ کارمند واجد شرایط" },
        { s:"Anspruch eines regulären Arbeitnehmers auf Ausstellung eines schriftlichen Arbeitszeugnisses bei Beendigung", g:"GewO (§ 109 Gewerbeordnung)", fa:"حق کارمند رسمی برای دریافت گواهی کار مکتوب (Arbeitszeugnis) هنگام پایان کار" }
      ];
      const it = pick(bank);
      const distractors = shuffle(bank.filter(x => x.g !== it.g)).slice(0, 3);
      const opts = shuffle([it, ...distractors]).map(x => ({ de:x.g, fa:`قانون: ${x.g.split(" ")[0]}` }));
      return {
        id:"inf_sk_"+Math.random().toString(36).slice(2,9), topic:"1.4 Gesetze: Was regelt was?",
        deQ:`[Gesetzeszuordnung KA] Welches Gesetz regelt genau folgenden Sachverhalt: „${it.s}“?`,
        faQ:`[تطبیق قانون — سبک KA] کدام قانون دقیقاً این موضوع را تنظیم می‌کند؟ «${it.fa}»`,
        options:opts, ans:opts.findIndex(o => o.de === it.g),
        deExp:`Zuständiges Gesetz: ${it.g}.`,
        faExp:`این مورد دقیقاً توسط قانون <strong>${it.g}</strong> تنظیم شده است.`,
        trapNote:"کلیدواژه اصلی جمله را ببین: زیر ۱۸ سال = JArbSchG | آوسبیلدونگ = BBiG | ۶ هفته بیماری = EFZG | ۲۴ Werktag = BUrlG | مهلت/شکل فسخ کار = BGB | حمایت اخراج = KSchG!",
        hook:"هر قانون یک کار دقیق دارد — این ۱۲ مخفف را از روی جدول خلاصه شب امتحان مرور کن!"
      };
    };

    const genKuendigung = () => {
      const cases = [
        { txt:"Ein Azubi im 2. Monat seiner 4-monatigen Probezeit kündigt schriftlich fristlos ohne Angabe von Gründen.", fa:"کارآموز در ماه ۲ از Probezeit چهارماهه کتبی، فوری و بی‌دلیل فسخ کرده.", k:"ok",
          why:"در طول دوره آزمایشی (۱ تا ۴ ماه) هر دو طرف می‌توانند کتبی، فوری و بدون ذکر دلیل فسخ کنند (§ 22 Abs. 1 BBiG)." },
        { txt:"Ein Ausbildungsbetrieb vereinbart im Ausbildungsvertrag eine Probezeit von 6 Monaten mit 2 Wochen Kündigungsfrist.", fa:"شرکت در قرارداد آوسبیلدونگ دوره آزمایشی ۶ ماهه با مهلت ۲ هفته نوشته.", k:"bad",
          why:"غیرقانونی! طبق § 20 BBiG دوره آزمایشی آوسبیلدونگ حداکثر ۴ ماه و فسخش فوری است (۶ ماه و ۲ هفته فقط مال قرارداد کار عادی است)." },
        { txt:"Ein Betrieb kündigt einem Azubi im 2. Lehrjahr (nach der Probezeit) ordentlich mit 4 Wochen Frist wegen Auftragsmangels.", fa:"شرکت در سال دوم (بعد از Probezeit) کارآموز را به خاطر کمبود سفارش با ۴ هفته مهلت اخراج عادی کرده.", k:"bad",
          why:"نامعتبر! بعد از Probezeit شرکت اصلاً حق اخراج عادی ندارد — فقط فوری با دلیل بسیار سنگین (wichtiger Grund)." },
        { txt:"Ein Azubi im 2. Lehrjahr kündigt schriftlich mit 4 Wochen Frist und Begründung, weil er die FiSi-Ausbildung abbricht und stattdessen Industriekaufmann lernen möchte.", fa:"کارآموز سال دوم کتبی، با دلیل و ۴ هفته مهلت فسخ داده چون می‌خواهد رشته‌اش را عوض کند.", k:"ok",
          why:"کاملاً معتبر! طبق § 22 Abs. 2 Nr. 2 BBiG کارآموز می‌تواند برای ترک آموزش یا تغییر به یک رشته دیگر با ۴ هفته مهلت (کتبی و با دلیل) فسخ کند." },
        { txt:"Ein Azubi im 2. Lehrjahr kündigt mit 4 Wochen Frist, um genau dieselbe FiSi-Ausbildung bei einem besser zahlenden Betrieb fortzusetzen.", fa:"کارآموز سال دوم با ۴ هفته مهلت فسخ داده که دقیقاً همین رشته FiSi را در شرکت دیگری ادامه دهد.", k:"bad",
          why:"تله معروف IHK! فسخ ۴ هفته‌ای فقط برای انصراف یا تغییر رشته است، نه تعویض شرکت در همان رشته (باید Aufhebungsvertrag بگیرد)." },
        { txt:"Ein Azubi kündigt nach der Probezeit wegen Berufswechsels per E-Mail mit unterschriebenem PDF-Anhang.", fa:"کارآموز بعد از Probezeit برای تغییر رشته، فسخ را با ایمیل و فایل PDF امضاشده فرستاده.", k:"bad",
          why:"نامعتبر! هر فسخی طبق § 22 Abs. 3 BBiG (و § 623 BGB) اجباراً باید در <strong>Schriftform کاغذی با امضای دستی</strong> باشد؛ ایمیل و PDF باطل‌اند!" }
      ];
      const c = pick(cases);
      const pool = [
        {k:"ok", de:"Rechtlich zulässig und wirksam gemäß §§ 20–22 BBiG.", fa:"از نظر §§ 20–22 BBiG کاملاً مجاز و معتبر است."},
        {k:"bad", de:"Rechtlich unzulässig bzw. unwirksam wegen Verstoßes gegen das BBiG.", fa:"به دلیل نقض مقررات اجباری BBiG غیرمجاز یا باطل است."},
        {k:"ihk", de:"Zunächst schwebend unwirksam; wird erst durch schriftliche Genehmigung der IHK wirksam.", fa:"فعلاً معلق است و فقط با تایید کتبی IHK معتبر می‌شود."},
        {k:"arb", de:"Es gelten hier vorrangig die ordentlichen Kündigungsfristen des § 622 BGB statt des BBiG.", fa:"مهلت‌های عادی قرارداد کار (§ 622 BGB) جایگزین BBiG می‌شوند."}
      ];
      const sh = shuffle(pool);
      return {
        id:"inf_sk_"+Math.random().toString(36).slice(2,9), topic:"1.2 Probezeit & Kündigung (BBiG)",
        deQ:`[Prüfungsfall BBiG] Beurteilen Sie die Rechtslage: „${c.txt}“`,
        faQ:`[پرونده واقعی BBiG] وضعیت قانونی این مورد چیست؟ «${c.fa}»`,
        options:sh.map(x=>({de:x.de,fa:x.fa})), ans:sh.findIndex(x=>x.k===c.k),
        deExp:c.k==="ok"?"Dieser Vorgang entspricht vollständig den Vorschriften der §§ 20–22 BBiG.":"Hier liegt ein direkter Verstoß gegen zwingende Vorschriften der §§ 20–22 BBiG vor.",
        faExp:c.why, trapNote:"همیشه ۳ چیز را چک کن: ۱) داخل Probezeit (۱–۴ ماه) است یا بعدش؟ ۲) کی فسخ کرده و با چه دلیلی؟ ۳) آیا روی کاغذ با امضای دستی (Schriftform) بوده؟",
        hook:"Probezeit ۱–۴ ماه | بعدش شرکت فقط دلیل سنگین | کارآموز ۴ هفته فقط انصراف/تغییر رشته | همیشه Schriftform کاغذی!"
      };
    };

    const genGuenstig = () => {
      const tarif = pick([28, 30, 32]), einzBad = randInt(16, 25), einzGood = tarif + pick([2, 3, 4]);
      const isBetter = Math.random() < 0.5;
      const einz = isBetter ? einzGood : einzBad;
      const corr = isBetter ? einz : tarif;
      const valSet = new Set([corr, isBetter ? tarif : einz, 20, Math.round((tarif + einz) / 2)]);
      let extra = 22;
      while (valSet.size < 4) { valSet.add(extra); extra += 2; }
      const vals = shuffle([...valSet].slice(0, 4));
      const opts = vals.map(v => ({ de:`${v} Arbeitstage Urlaub pro Jahr`, fa:`${v} روز کاری مرخصی در سال` }));
      return {
        id:"inf_sk_"+Math.random().toString(36).slice(2,9), topic:"1.3 Normenpyramide & Günstigkeitsprinzip",
        deQ:`[Fall Günstigkeitsprinzip] Für eine 5-Tage-Woche gelten: BUrlG = 20 Arbeitstage Urlaub, Tarifvertrag = ${tarif} Tage, Einzelarbeitsvertrag = ${einz} Tage. Wie viele Urlaubstage stehen dem Arbeitnehmer rechtlich zu?`,
        faQ:`[هرم قوانین کار] در هفته ۵ روزه: قانون ۲۰ روز، Tarifvertrag برابر ${tarif} روز و قرارداد فردی ${einz} روز مرخصی نوشته. قانوناً چند روز به کارمند می‌رسد؟`,
        options:opts, ans:vals.indexOf(corr),
        deExp:`Günstigkeitsprinzip (nur Verbesserungen, keine Verschlechterungen): Zwischen Tarifvertrag (${tarif}) und Einzelvertrag (${einz}) gilt die für den Arbeitnehmer günstigere Regelung = ${corr} Arbeitstage.`,
        faExp: isBetter
          ? `چون قرارداد فردی (${einz} روز) از تعرفه (${tarif} روز) <strong>بهتر است</strong>، همان ${einz} روز اجرا می‌شود.`
          : `چون قرارداد فردی (${einz} روز) از تعرفه (${tarif} روز) <strong>بدتر است</strong>، آن بند باطل می‌شود و همان ${tarif} روز تعرفه اجرا می‌شود.`,
        trapNote:`هرگز میانگین نگیر و هرگز به ۲۰ روز حداقل قانون قناعت نکن وقتی تعرفه بهتر (${tarif} روز) حاکم است!`,
        hook:"Günstigkeitsprinzip = همیشه بهترین عدد به نفع کارمند برنده می‌شود!"
      };
    };

    const genArbZG = () => {
      const isMinor = Math.random() < 0.4;
      const age = isMinor ? pick([16, 17]) : pick([19, 24, 30]);
      const hrs = isMinor ? pick([5, 7]) : pick([5.5, 7.5, 9.5]);
      const need = isMinor ? (hrs > 6 ? 60 : 30) : (hrs <= 6 ? 0 : (hrs <= 9 ? 30 : 45));
      const pool = [
        {n:0, de:"0 Minuten gesetzliche Pflichtpause", fa:"۰ دقیقه اجبار قانونی استراحت"},
        {n:30, de:"Mindestens 30 Minuten gesetzliche Ruhepause", fa:"حداقل ۳۰ دقیقه استراحت قانونی"},
        {n:45, de:"Mindestens 45 Minuten gesetzliche Ruhepause", fa:"حداقل ۴۵ دقیقه استراحت قانونی"},
        {n:60, de:"Mindestens 60 Minuten gesetzliche Ruhepause", fa:"حداقل ۶۰ دقیقه استراحت قانونی"}
      ];
      const sh = shuffle(pool);
      return {
        id:"inf_sk_"+Math.random().toString(36).slice(2,9), topic:"ArbZG vs. JArbSchG (Pausen)",
        deQ:`[Pausen-Check] Ein ${age}-jähriger Beschäftigter arbeitet heute exakt ${String(hrs).replace(".",",")} Stunden. Wie viel gesetzliche Pause muss mindestens gewährt werden?`,
        faQ:`[محاسبه استراحت قانونی] فردی ${age} ساله امروز دقیقاً ${String(hrs).replace(".",",")} ساعت کار می‌کند. حداقل چند دقیقه استراحت قانونی اجباری است؟`,
        options:sh.map(x=>({de:x.de,fa:x.fa})), ans:sh.findIndex(x=>x.n===need),
        deExp: isMinor
          ? `§ 11 JArbSchG (< 18 Jahre): > 4,5–6 Std. = 30 Min., > 6 Std. = 60 Min. Pause → hier ${need} Min.!`
          : `§ 4 ArbZG (≥ 18 Jahre): bis 6 Std. = 0 Min., > 6–9 Std. = 30 Min., > 9 Std. = 45 Min. Pause → hier ${need} Min.!`,
        faExp:`اول سن را چک کن (${age} سال ➔ ${isMinor ? "قانون جوانان JArbSchG" : "قانون بزرگسالان ArbZG"})! برای ${String(hrs).replace(".",",")} ساعت کار دقیقاً <strong>${need} دقیقه</strong> استراحت لازم است.`,
        trapNote:"بزرگ‌ترین تله: برای بالای ۶ ساعت، بزرگسالان ۳۰ دقیقه ولی زیر ۱۸ سال ۶۰ دقیقه استراحت دارند!",
        hook:"بالای ۱۸ (ArbZG): >6h=30 | >9h=45 || زیر ۱۸ (JArbSchG): >4,5h=30 | >6h=60!"
      };
    };

    const genPflicht = () => {
      const items = [
        {t:"Ausbildungsmittel kostenlos zur Verfügung stellen (§ 14 BBiG)", who:"betr", fa:"تامین رایگان وسایل آموزشی"},
        {t:"Für Berufsschule und Prüfungen freistellen (§ 15 BBiG)", who:"betr", fa:"آزاد کردن برای مدرسه حرفه‌ای و امتحانات"},
        {t:"Nur Aufgaben übertragen, die dem Ausbildungszweck dienen (§ 14 BBiG)", who:"betr", fa:"سپردن فقط کارهای مرتبط با هدف آموزش"},
        {t:"Ausbildungs- und Tätigkeitsnachweis (Berichtsheft) führen (§ 13 BBiG)", who:"azubi", fa:"نوشتن دفترچه گزارش (Berichtsheft)"},
        {t:"Werkzeug, Maschinen und Einrichtungen pfleglich behandeln (§ 13 BBiG)", who:"azubi", fa:"مراقبت از ابزار و تجهیزات کارآموزی"},
        {t:"Für Arbeitssicherheit, Aufenthaltsräume und Sozialversicherung sorgen (Fürsorgepflicht)", who:"ag", fa:"تامین ایمنی محیط کار، اتاق استراحت و ثبت بیمه (Fürsorgepflicht)"},
        {t:"Lohn/Gehalt zahlen inkl. 6 Wochen Entgeltfortzahlung bei Krankheit", who:"ag", fa:"پرداخت حقوق و ۶ هفته حقوق ایام بیماری"},
        {t:"Keine Schwarzarbeit verrichten und keine Konkurrenz machen (Treuepflicht)", who:"an", fa:"نداشتن کار سیاه و عدم رقابت با کارفرما (Treuepflicht)"},
        {t:"Die vereinbarte Arbeitsleistung persönlich und sorgfältig erbringen (§ 613 BGB)", who:"an", fa:"انجام شخصی و دقیق کار توافق‌شده"}
      ];
      const it = pick(items);
      const pool = [
        {k:"betr", de:"Gesetzliche Pflicht des Ausbildenden (Ausbildungsbetriebs) im Ausbildungsvertrag", fa:"وظیفه شرکت آموزش‌دهنده (Ausbildender) در قرارداد آوسبیلدونگ"},
        {k:"azubi", de:"Gesetzliche Pflicht des Auszubildenden (Azubis) im Ausbildungsvertrag", fa:"وظیفه کارآموز (Auszubildender) در قرارداد آوسبیلدونگ"},
        {k:"ag", de:"Pflicht des Arbeitgebers im regulären Arbeitsvertrag", fa:"وظیفه کارفرما (Arbeitgeber) در قرارداد کار عادی"},
        {k:"an", de:"Pflicht des Arbeitnehmers im regulären Arbeitsvertrag", fa:"وظیفه کارمند (Arbeitnehmer) در قرارداد کار عادی"}
      ];
      const sh = shuffle(pool);
      return {
        id:"inf_sk_"+Math.random().toString(36).slice(2,9), topic:"Rechte & Pflichten (BBiG / Arbeitsvertrag)",
        deQ:`[Zuordnung Pflichten] Welcher Vertragspartei ist folgende Pflicht direkt zuzuordnen: „${it.t}“?`,
        faQ:`[تفکیک حقوق و وظایف] این وظیفه قانونی مستقیماً بر عهده کدام طرف قرارداد است؟ «${it.fa}»`,
        options:sh.map(x=>({de:x.de,fa:x.fa})), ans:sh.findIndex(x=>x.k===it.who),
        deExp:`„${it.t}“ gehört zu: ${pool.find(p=>p.k===it.who).de}.`,
        faExp:`این مورد دقیقاً جزو <strong>${pool.find(p=>p.k===it.who).fa}</strong> است.`,
        trapNote:"حواست به دو تفکیک باشد: آوسبیلدونگ (Ausbildender/Azubi) در برابر قرارداد کار (Arbeitgeber/Arbeitnehmer)؛ و Fürsorge = کارفرما در برابر Treue = کارمند.",
        hook:"ابزار رایگان/Freistellung=شرکت | Berichtsheft=کارآموز | Fürsorge=کارفرما | Treue=کارمند!"
      };
    };

    const genAll = mode === "calc"
      ? [genGuenstig, genArbZG, genKuendigung]
      : [genGesetzZuordnung, genGesetzZuordnung, genKuendigung, genGuenstig, genArbZG, genPflicht];
    return pick(genAll)();
  }
});
// END OF course_skwil_ausbildung.js