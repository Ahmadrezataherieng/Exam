// Course: LF03 — Clients in Netzwerke einbinden (KA 15.01.2027 — Plickers 40 Fragen / 60 Min / 100 Pkt)
// BBS GuT Trier (FiSi) — Verified against U14/U16/U17 & CISCO Kap. 3
// DSGVO-clean: No personal teacher contact details, internal quiz URLs, passwords, or student names.
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "lf03_netzwerk",
  shortTitle: "🌐 LF03: Clients in Netzwerke einbinden",
  title: "LF03: Clients in Netzwerke einbinden (KA 15.01.2027 — Plickers)",
  icon: "🌐",
  badge: "Aktiv · Plickers 40 Fragen (60 Min / 100 Pkt)",
  isPriority: true,
  desc: "پکیج کامل امتحان LF03 (۱۵.۰۱.۲۰۲۷ — فرمت Plickers ۴۰ تست در ۶۰ دقیقه / ۱۰۰ امتیاز): پرونده خانواده König و ۴ فاز مصاحبه مشتری، ۷ ویژگی تفکیک شبکه‌ها، مدل‌های ISO/OSI (۷ لایه) و TCP/IP (۴ لایه) + کپسوله‌سازی، تبدیل دودویی و عملگر بیتی UND در IPv4، مقایسه Hub و Switch + ARP/MAC/ICMP + پین‌بندی RJ45، آدرس APIPA و ۵ روش تست شبکه (ping).",

  CHEAT_SHEET_HTML: `
    <h2>📋 <span class="ltr" lang="de">Kompakt-Übersicht: LF03 — Clients in Netzwerke einbinden (KA 15.01.2027)</span></h2>
    <p class="fa-hideable" style="font-size:0.9rem;color:var(--muted);margin:6px 0 16px;">خلاصه کاملاً ساختاری، جدول‌بندی‌شده و آماده شب امتحان برای ۴۰ سوال Plickers (هر سوال ۲.۵ امتیاز = ۱۰۰ امتیاز در ۶۰ دقیقه، یعنی میانگین ۱.۵ دقیقه برای هر سوال).</p>

    <div class="callout callout-tip">
      <div class="callout-head">💡 Merksatz / استراتژی طلایی امتحان Plickers (40 Fragen · 60 Min · 100 Pkt)</div>
      <div class="de-line"><strong>Tempo:</strong> 40 Multiple-Choice-Fragen × 2,5 Punkte = <strong>100 Punkte</strong> in 60 Minuten (<strong>Ø 1,5 Min/Frage</strong>). Alle 4 Antworten (A–D) vor dem Hochhalten der Plickers-Karte genau auf Detail-Fallen prüfen (z. B. Pin 6 vs. Pin 4, ARP vs. MAC-Tabelle, APIPA 169.254.x.x)!</div>
      <div class="fa-line fa-hideable">در امتحان Plickers هر سوال دقیقاً <strong>۲.۵ امتیاز</strong> دارد. سریع ولی با دقت هر ۴ گزینه A تا D را چک کن؛ معلم دقیقاً روی تله‌های ظریف مثل <strong>Pin 6 در 100BASE-TX</strong>، فرق <strong>ARP-Tabelle</strong> و <strong>MAC-Adresstabelle</strong>، و ترتیب <strong>۵ روش تست ping</strong> دست می‌گذارد!</div>
    </div>

    <h3 style="margin-top:20px;color:var(--primary);">۱. <span class="ltr" lang="de">HS-G-01 (Familie König), Kundengespräch &amp; Checkliste</span></h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:26%;">Bereich / بخش</th><th>Prüfungsrelevante Fakten (DE + <span class="fa-hideable">FA</span>)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><div class="ltr"><strong>HS-G-01: Ist vs. Soll</strong></div><div class="fa-hideable" style="font-size:0.82rem;color:var(--muted);">پرونده خانواده König</div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><strong>Ist-Zustand:</strong> Veralteter <strong>10-Mbit-Hub</strong>, 1. TAE-Dose, unschöne/verstreute Verkabelung, kein flächendeckendes WLAN.</li>
                <li><strong>Soll-Zustand:</strong> Je Kind 1 PC (LAN), WLAN im gesamten Haus (Notebook, Tablet, Smartphone), gemeinsamer <strong>Netzwerkdrucker</strong>, Internet über <strong>DSL</strong> (noch kein Glasfaser), moderner <strong>Home-Router / Switch</strong>.</li>
                <li><strong>Skizzen-Pflicht:</strong> Immer <strong>zwei getrennte Skizzen</strong> (Ist-Zustand &amp; Soll-Zustand) + vollständige <strong>Legende</strong> anfertigen!</li>
              </ul>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">وضعیت فعلی (Ist): هاب قدیمی ۱۰ مگابیتی، پریز ۱. TAE و سیم‌کشی شلخته. وضعیت مطلوب (Soll): برای هر بچه یک PC، وای‌فای کل خانه، پرینتر شبکه مشترک و اینترنت DSL با روتر/سوئیچ جدید. همیشه <strong>دو نقشه جدا + Legende</strong> بکش!</div>
            </td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>4 Phasen Kundengespräch</strong></div><div class="fa-hideable" style="font-size:0.82rem;color:var(--muted);">۴ فاز مصاحبه مشتری</div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><strong>Vorbereitung:</strong> Gesprächsziel, Gesprächspartner, angemessenes Outfit/Auftreten &amp; Checkliste vorbereiten.</li>
                <li><strong>Phase 1:</strong> Positiver Ersteindruck, Sympathie &amp; Vertrauen aufbauen (kurz &amp; freundlich vorstellen).</li>
                <li><strong>Phase 2:</strong> <strong>Zuhören statt totquatschen</strong> + offene W-Fragen („<em>Wer richtig fragt, der führt!</em>“).</li>
                <li><strong>Phase 3:</strong> <strong>Kundenspezifische Lösung</strong> (bewährte Standardkomponenten + individuelle Anpassung; keinen Berg an Fachinformationen abladen).</li>
                <li><strong>Phase 4:</strong> <strong>Konkretes weiteres Vorgehen</strong> verbindlich vereinbaren (Termin, Angebot, nächste Schritte).</li>
              </ul>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">۴ فاز کلاسیک: ۱) تاثیر اولیه و اعتماد، ۲) گوش دادن به جای پرحرفی + سوالات باز (هرکس درست بپرسد، جلسه را رهبری می‌کند!)، ۳) راه‌حل اختصاصی با قطعات استاندارد بدون گیج‌کردن مشتری با کوهی از اطلاعات، ۴) توافق روی قدم بعدی دقیق.</div>
            </td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>4 Checklisten-Bereiche</strong></div><div class="fa-hideable" style="font-size:0.82rem;color:var(--muted);">۴ بخش چک‌لیست نیازسنجی</div></td>
            <td>
              <ul class="clean-list ltr" lang="de">
                <li><strong>1. Kontaktdaten:</strong> Name, Anschrift, Telefon/E-Mail, Ansprechpartner.</li>
                <li><strong>2. Ist-Zustand:</strong> Vorhandene Hardware/Software, Bausubstanz (Wände, Stahlbeton-Decken, Stockwerke, 1. TAE, bestehende Kabel).</li>
                <li><strong>3. Soll-Zustand:</strong> Gewünschte Endgeräte, WLAN-Abdeckung, benötigte Datenrate, Dienste (z. B. Netzwerkdrucker, NAS).</li>
                <li><strong>4. Rahmenbedingungen:</strong> <strong>Budget</strong>, <strong>Zeitplan/Termin</strong>, <strong>Personal/Zugang</strong>.</li>
              </ul>
              <div class="fa-panel rtl fa-hideable" style="margin-top:8px;">چک‌لیست حرفه‌ای ۴ ستون دارد: اطلاعات تماس، وضعیت فعلی (سخت‌افزار + دیوارها و طبقات ساختمان!)، وضعیت مطلوب (تعداد دستگاه‌ها، پوشش وای‌فای و سرعت) و چارچوب پروژه (بودجه، زمان، نیرو).</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style="margin-top:22px;color:var(--primary);">۲. <span class="ltr" lang="de">Die 7 Unterscheidungsmerkmale von Kommunikationsnetzen</span></h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:24%;">Merkmal / ویژگی</th><th>Ausprägungen &amp; Beispiele (DE + <span class="fa-hideable">FA</span>)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><div class="ltr"><strong>1. Ausdehnung</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">وسعت جغرافیایی</div></td>
            <td><div class="ltr"><strong>PAN</strong> (Bluetooth/USB, wenige Meter) &lt; <strong>LAN</strong> (Gebäude/Campus) &lt; <strong>MAN</strong> (Stadtgebiet) &lt; <strong>WAN</strong> (Länder/Kontinente) &lt; <strong>GAN</strong> (Global/Internet).</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">به ترتیب از کوچک به بزرگ: شخصی (PAN) ← محلی (LAN) ← شهری (MAN) ← گسترده (WAN) ← جهانی (GAN).</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>2. Topologie</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">توپولوژی (فیزیکی vs منطقی)</div></td>
            <td><div class="ltr"><strong>Stern</strong> (Standard heute mit Switch; Ausfall eines Endgeräts isoliert, Switch = Single Point of Failure), <strong>Bus</strong> (Koax, Terminatoren), <strong>Ring</strong> (Token), <strong>Baum</strong> (hierarchische Sterne), <strong>Vermascht / Mesh</strong> (höchste Ausfallsicherheit). <em>Physisch</em> (Kabelverlauf) vs. <em>Logisch</em> (Signalweg).</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">امروزه LANها معمولاً <strong>ستاره‌ای (Stern)</strong> هستند. Mesh بیشترین پایداری (Redundanz) را دارد. توپولوژی فیزیکی شکل کابل‌کشی است، منطقی مسیر واقعی عبور سیگنال!</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>3. Übertragungsmedium</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">رسانه انتقال</div></td>
            <td><div class="ltr"><strong>Twisted-Pair</strong> (Kupfer: Cat5e/6/6A/7, max. 100 m), <strong>Koaxialkabel</strong> (Kabel-Internet/historisch 10BASE2), <strong>Glasfaser / LWL</strong> (Lichtimpulse, EMV-unempfindlich, sehr hohe Reichweite &amp; Rate), <strong>WLAN / Funk</strong> (mobil, geteiltes Medium, störanfälliger).</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">کابل مسی زوج‌به‌هم‌تابیده تا ۱۰۰ متر، فیبر نوری (LWL) ضد نویز الکترومغناطیسی با برد و سرعت عالی، وای‌فای بی‌سیم ولی اشتراکی و حساس به دیوارها.</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>4. Übertragungsgeschwindigkeit</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">سرعت انتقال</div></td>
            <td><div class="ltr">Angabe in <strong>bit/s</strong>, <strong>Mbit/s</strong>, <strong>Gbit/s</strong> (1 Byte = 8 Bit!). Unterschied <strong>Bruttodatenrate</strong> (inkl. Protokoll-Overhead) vs. <strong>Nettodatenrate</strong> (echte Nutzdaten).</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">سرعت شبکه همیشه بر حسب <strong>بیت بر ثانیه (bit/s)</strong> است نه بایت! نرخ خالص (Netto) به خاطر هدر پروتکل‌ها همیشه کمتر از نرخ ناخالص (Brutto) است.</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>5. Betriebssystem / Architektur</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">ساختار شبکه‌ای</div></td>
            <td><div class="ltr"><strong>Peer-to-Peer (P2P)</strong>: gleichberechtigte Rechner (kleine Netze, dezentrale Verwaltung) vs. <strong>Client-Server</strong>: zentrale Dienste, Rechteverwaltung &amp; Backups (Unternehmen/Behörden).</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">در Peer-to-Peer همه هم‌سطح‌اند؛ در Client-Server یک سرور مرکزی احراز هویت، فایل و بکاپ را مدیریت می‌کند.</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>6. Zugriffsverfahren</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">روش دسترسی به رسانه</div></td>
            <td><div class="ltr"><strong>CSMA/CD</strong> (Collision Detection — klassisches Ethernet im Halbduplex), <strong>CSMA/CA</strong> (Collision Avoidance — WLAN, da Kollisionen im Funk nicht zuverlässig erkennbar), <strong>Token Passing</strong> (deterministisch im Ring).</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">تله امتحانی: اترنت سیمی نیمه‌دوطرفه = <strong>CD (تشخیص برخورد)</strong> | وای‌فای = <strong>CA (پرهیز از برخورد)</strong> | رینگ = <strong>Token Passing</strong>!</div></td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>7. Protokollstruktur</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">ساختار پروتکل‌ها</div></td>
            <td><div class="ltr">Schichtenmodelle &amp; Protokollfamilien: <strong>TCP/IP</strong> (Praxis-Standard im Internet, IETF/RFCs) &amp; <strong>ISO/OSI</strong> (7-Schichten-Referenzmodell).</div><div class="fa-panel rtl fa-hideable" style="margin-top:6px;">مجموعه قوانین و مدل‌های لایه‌بندی‌شده برای ارتباط استاندارد بین دستگاه‌های مختلف.</div></td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style="margin-top:22px;color:var(--primary);">۳. <span class="ltr" lang="de">ISO/OSI (7 Schichten) vs. TCP/IP (4 Schichten), PDUs &amp; Protokollfamilien</span></h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:12%;">OSI</th><th style="width:20%;">OSI-Schicht</th><th style="width:18%;">TCP/IP (4)</th><th style="width:12%;">PDU</th><th>Kernaufgaben, Protokolle &amp; Geräte (DE + <span class="fa-hideable">FA</span>)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td class="ltr"><strong>7</strong></td><td class="ltr"><strong>Anwendung</strong><br><small>Application</small></td>
            <td class="ltr" rowspan="3" style="vertical-align:middle;background:var(--primary-soft);"><strong>Anwendung</strong><br><small>(OSI 5–7)</small></td>
            <td class="ltr" rowspan="3" style="vertical-align:middle;"><strong>Daten</strong></td>
            <td><div class="ltr">Schnittstelle zu Benutzeranwendungen: <strong>HTTP/HTTPS, REST, DNS, DHCPv4/v6, SLAAC, SMTP, POP3, IMAP, FTP/SFTP/TFTP</strong>.</div><div class="fa-hideable" style="font-size:0.83rem;color:var(--muted);">لایه برنامه‌ها و سرویس‌های مستقیم کاربر (وب، ایمیل، DNS، DHCP).</div></td>
          </tr>
          <tr>
            <td class="ltr"><strong>6</strong></td><td class="ltr"><strong>Darstellung / Präsentation</strong></td>
            <td><div class="ltr">Datenformatierung, Zeichensätze (UTF-8), <strong>Komprimierung</strong> &amp; <strong>Verschlüsselung (TLS/SSL)</strong>.</div><div class="fa-hideable" style="font-size:0.83rem;color:var(--muted);">تبدیل فرمت، فشرده‌سازی و رمزنگاری داده‌ها.</div></td>
          </tr>
          <tr>
            <td class="ltr"><strong>5</strong></td><td class="ltr"><strong>Sitzung</strong><br><small>Session</small></td>
            <td><div class="ltr">Aufbau, Steuerung, Synchronisation &amp; Abbau von Kommunikationssitzungen (Dialogsteuerung).</div><div class="fa-hideable" style="font-size:0.83rem;color:var(--muted);">مدیریت نشست (Session) و همگام‌سازی گفتگو بین دو برنامه.</div></td>
          </tr>
          <tr>
            <td class="ltr"><strong>4</strong></td><td class="ltr"><strong>Transport</strong></td>
            <td class="ltr"><strong>Transport</strong></td>
            <td class="ltr"><strong>Segment</strong><br><small>(UDP: Datagramm)</small></td>
            <td><div class="ltr">Ende-zu-Ende-Kommunikation über <strong>Portnummern</strong> (z. B. <code>1025 ↔ 80</code>): <strong>TCP</strong> (verbindungsorientiert, zuverlässig) vs. <strong>UDP</strong> (verbindungslos, schnell).</div><div class="fa-hideable" style="font-size:0.83rem;color:var(--muted);">ارتباط برنامه به برنامه با پورت‌ها: TCP مطمئن و اتصال‌گرا | UDP سریع و بدون اتصال.</div></td>
          </tr>
          <tr>
            <td class="ltr"><strong>3</strong></td><td class="ltr"><strong>Vermittlung / Netzwerk</strong></td>
            <td class="ltr"><strong>Internet</strong></td>
            <td class="ltr"><strong>Paket</strong></td>
            <td><div class="ltr">Logische Adressierung (<strong>IPv4, IPv6</strong>) &amp; <strong>Routing</strong> (<strong>Router</strong>): <strong>NAT, ICMPv4/v6, ND, OSPF, EIGRP, BGP</strong>.</div><div class="fa-hideable" style="font-size:0.83rem;color:var(--muted);">آدرس‌دهی منطقی IP و مسیریابی بین شبکه‌ها (روتر + ICMP).</div></td>
          </tr>
          <tr>
            <td class="ltr"><strong>2</strong></td><td class="ltr"><strong>Sicherung</strong><br><small>Data Link</small></td>
            <td class="ltr" rowspan="2" style="vertical-align:middle;background:var(--accent-soft);"><strong>Netzwerkzugriff</strong><br><small>(OSI 1–2)</small></td>
            <td class="ltr"><strong>Frame</strong><br><small>(Rahmen)</small></td>
            <td><div class="ltr">Physische Adressierung (<strong>MAC-Adresse</strong>), Fehlererkennung (FCS/CRC), Medienzugriff: <strong>Switch, Bridge, NIC, ARP, Ethernet, WLAN</strong>.</div><div class="fa-hideable" style="font-size:0.83rem;color:var(--muted);">آدرس‌دهی فیزیکی MAC، تشخیص خطا و انتقال محلی با <strong>Switch</strong> و <strong>ARP</strong>.</div></td>
          </tr>
          <tr>
            <td class="ltr"><strong>1</strong></td><td class="ltr"><strong>Bitübertragung</strong><br><small>Physical</small></td>
            <td class="ltr"><strong>Bits</strong></td>
            <td><div class="ltr">Übertragung roher Bits als elektrische, optische oder Funksignale: <strong>Hub, Repeater, Kabel (RJ45/LWL), Stecker</strong>.</div><div class="fa-hideable" style="font-size:0.83rem;color:var(--muted);">انتقال بیت‌های خام (۰ و ۱) روی سیم، فیبر یا امواج — <strong>Hub</strong> و <strong>Repeater</strong> اینجایند.</div></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="callout callout-law">
      <div class="callout-head">📌 Formel &amp; Regel / فرمول‌های حیاتی IPv4، دودویی و عملگر UND (Tafelbild)</div>
      <div class="de-line"><strong>Stellenwerte (8 Bit / 1 Oktett):</strong> <code>128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</code> (Summe max. <code>255</code> = <code>1111 1111₂</code>; <code>192₁₀</code> = <code>1100 0000₂</code>).<br>
      <strong>Netz-ID berechnen (bitweises UND / ∧):</strong> <code>Netz-ID = IP-Adresse ∧ Subnetzmaske</code> (nur <code>1 ∧ 1 = 1</code>, sonst <code>0</code>).<br>
      <strong>Gleiches Netz?</strong> Zwei Hosts sind genau dann im selben Netz, wenn <strong>Netzanteil gleich (=)</strong> UND <strong>Hostanteil ungleich (≠ / != / &lt;&gt;)</strong> sind!</div>
      <div class="fa-line fa-hideable">برای چک کردن اینکه دو سیستم توی یک شبکه (Subnetz) هستند: اول هر دو IP را با Subnetzmaske عملگر بیتی <strong>UND (فقط ۱ و ۱ = ۱)</strong> بزن تا <strong>Netz-ID</strong> دربیاید. بخش شبکه باید <strong>برابر (=)</strong> و بخش هاست باید <strong>نابرابر (≠)</strong> باشد (وگرنه IP-Konflikt رخ می‌دهد!).</div>
    </div>

    <h3 style="margin-top:22px;color:var(--primary);">۴. <span class="ltr" lang="de">Hub vs. Switch, ARP vs. MAC-Tabelle &amp; 100BASE-TX (RJ45)</span></h3>
    <div class="table-wrap">
      <table class="cheat-table">
        <thead>
          <tr><th style="width:24%;">Thema / موضوع</th><th>Prüfungswissen (DE + <span class="fa-hideable">FA</span>)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><div class="ltr"><strong>Hub (L1) vs. Switch (L2)</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">هاب در برابر سوئیچ</div></td>
            <td>
              <div class="ltr"><strong>Hub (Layer 1):</strong> Sendet Signale blind an <em>alle</em> Ports, <strong>1 gemeinsame Kollisionsdomäne</strong>, Halbduplex, geteilte Bandbreite.<br><strong>Switch (Layer 2):</strong> Lernt Quell-MACs pro Port in der <strong>MAC-Adresstabelle (CAM-Table)</strong>, leitet Frames gezielt weiter (Unicast), <strong>trennt Kollisionsdomänen (je Port eine)</strong>, Vollduplex.</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">هاب (لایه ۱) داده‌ها را به همه پورت‌ها پخش می‌کند (یک حوزه برخورد و نیمه‌دوطرفه). سوئیچ (لایه ۲) جدول MAC می‌سازد، بسته‌ها را مستقیم به پورت مقصد می‌فرستد و برای هر پورت حوزه برخورد جدا و تمام‌دوطرفه دارد.</div>
            </td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>ARP vs. MAC-Tabelle</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">تله بسیار مهم امتحان!</div></td>
            <td>
              <div class="ltr"><strong>ARP (<code>arp -a</code>):</strong> Löst bekannte <strong>IPv4-Adresse</strong> lokal in unbekannte <strong>MAC-Adresse</strong> auf. Request = <strong>Broadcast</strong> (<code>FF:FF:FF:FF:FF:FF</code>), Reply = <strong>Unicast</strong>.<br><strong>Abgrenzung:</strong> Endgeräte/Router führen die <strong>ARP-Tabelle</strong> (<code>IP | MAC | Type</code>); ein Layer-2-Switch arbeitet primär mit der <strong>MAC-Adresstabelle</strong> (<code>Port | MAC</code>)!</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">حواست به این تفکیک باشد: کامپیوترها و روترها <strong>ARP-Tabelle (IP ↔ MAC)</strong> دارند، اما سوئیچ لایه ۲ با <strong>MAC-Adresstabelle (Port ↔ MAC)</strong> کار می‌کند!</div>
            </td>
          </tr>
          <tr>
            <td><div class="ltr"><strong>RJ45 &amp; 100BASE-TX</strong></div><div class="fa-hideable" style="font-size:0.8rem;color:var(--muted);">پین‌ها و کابل مستقیم/کراس</div></td>
            <td>
              <div class="ltr"><strong>100BASE-TX Belegung (4 Adern):</strong> <code>Pin 1 = TX+</code>, <code>Pin 2 = TX-</code>, <code>Pin 3 = RX+</code>, <code><strong>Pin 6 = RX-</strong></code> (<em>Prüfungsfalle: NICHT Pin 4!</em>).<br><strong>Straight-Through (1:1):</strong> Ungleiche Geräte (PC ↔ Switch/Hub).<br><strong>Crossover (1↔3, 2↔6):</strong> Gleiche Geräte (PC ↔ PC, Switch ↔ Switch) — heute meist automatisch via <strong>Auto-MDI-X</strong>.<br><strong>NIC-LEDs:</strong> <code>LNK</code> (Link/Verbindung), <code>ACT</code> (Aktivität/Daten), <code>100 TX</code> (100 Mbit/s). <strong>Tester:</strong> T568B, Shield/STP vs. UTP.</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;">پین‌های فعال 100BASE-TX دقیقاً <strong>۱، ۲، ۳ و ۶</strong> هستند (۱ و ۲ ارسال TX، ۳ و ۶ دریافت RX — هرگز پین ۴ را نزن!). مستقیم (1:1) برای دستگاه‌های ناهمسان (PC به Switch)، کراس‌اوور (۱↔۳ و ۲↔۶) برای همسان‌ها (PC به PC).</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="callout callout-trap">
      <div class="callout-head">⚠️ Prüfungsfalle / APIPA (169.254.x.x) &amp; Die 5 Netzwerk-Testverfahren (ping / ICMP)</div>
      <div class="de-line"><strong>APIPA (Zeroconf / IPAC):</strong> Kein DHCP-Server erreichbar → OS vergibt <code>169.254.1.0 – 169.254.254.255</code>, Maske <code>255.255.0.0</code>, Gateway <code>0.0.0.0</code> → nur lokal im Segment, <strong>kein Internet/Routing</strong>, sucht periodisch nach DHCP (Prüfung: <code>ipconfig</code>).<br>
      <strong>Die 5 Testverfahren (ICMP Echo Request / Reply):</strong><br>
      • <strong>TV 1 (Allgemeiner Verbindungstest):</strong> <code>ping &lt;Ziel-IP&gt;</code> (z. B. <code>192.168.100.10</code>)<br>
      • <strong>TV 2 (Segmentprüfung):</strong> <code>ping &lt;eigene IP&gt;</code> (z. B. <code>192.168.100.1</code>) → prüft NIC &amp; eigene IP<br>
      • <strong>TV 3 (TCP/IP-Stack-Prüfung):</strong> <code>ping 127.0.0.1</code> (<code>localhost</code>) → prüft OS-TCP/IP-Stack<br>
      • <strong>TV 4 (Gateway-Prüfung):</strong> <code>ping &lt;Gateway-IP&gt;</code> (z. B. <code>192.168.100.50</code>) → prüft Weg bis Netzgrenze<br>
      • <strong>TV 5 (Internetprüfung):</strong> <code>ping &lt;netzfremde IP&gt;</code> (z. B. <code>10.10.10.1</code>) → prüft Routing über Gateway</div>
      <div class="fa-line fa-hideable">اگر <code>ipconfig</code> آدرس <code>169.254.x.x</code> نشان داد یعنی <strong>DHCP در دسترس نبوده (APIPA)</strong> و گیت‌وی <code>0.0.0.0</code> است (اینترنت قطع!). و برای عیب‌یابی سیستماتیک، ۵ شماره TV را مثل ساعت حفظ کن: TV1=هدف محلی، TV2=IP خودت، TV3=<code>127.0.0.1</code>، TV4=گیت‌وی، TV5=IP خارج از شبکه!</div>
    </div>
  `,

  LEARN_MODULES: [
    {
      id: "lf3_l1",
      title: "۱. پرونده خانواده König (HS-G-01)، ۴ فاز مصاحبه مشتری و چک‌لیست 🔴",
      blocks: [
        {
          h: "HS-G-01: وضعیت فعلی (Ist) در برابر وضعیت مطلوب (Soll) + قانون ۲ نقشه",
          de: `<ul class="clean-list ltr">
            <li><strong>Ist-Zustand (Familie König):</strong> Veralteter <strong>10-Mbit-Hub</strong>, 1. TAE-Anschlussdose, unschöne/verstreute Kabelverlegung, keine ausreichende WLAN-Abdeckung.</li>
            <li><strong>Soll-Zustand:</strong> Je Kind 1 fester PC (LAN), flächendeckendes <strong>WLAN im gesamten Haus</strong> (Notebook, Tablet, Smartphone), ein gemeinsamer <strong>Netzwerkdrucker</strong>, Internetzugang über <strong>DSL</strong> (noch kein Glasfaseranschluss), moderner <strong>Home-Router / Switch</strong>.</li>
            <li><strong>Dokumentationspflicht:</strong> Immer <strong>zwei getrennte Netzwerkskizzen</strong> (1× Ist-Zustand, 1× Soll-Zustand) inklusive eindeutiger <strong>Legende</strong> (Symbole, Leitungstypen, Anschlüsse) erstellen!</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>در پروژه <span class="chip">HS-G-01</span> خانواده König یک هاب قدیمی ۱۰ مگابیتی و سیم‌کشی به‌هم‌ریخته دارند و می‌خواهند اینترنت DSL را به شکل تمیز و سریع با وای‌فای کل خانه، یک PC برای هر فرزند و یک پرینتر شبکه مشترک بازطراحی کنند.</li>
            <li>قانون طلایی نمره‌آور در کلاس و امتحان: هرگز Ist و Soll را در یک شکل قاطی نکن! همیشه <strong>دو نقشه کاملاً جدا + Legende (راهنمای نمادها)</strong> بکش.</li>
          </ul>`
        },
        {
          h: "۴ فاز مصاحبه حرفه‌ای مشتری (Kundengespräch) و آماده‌سازی",
          de: `<ul class="clean-list ltr">
            <li><strong>Vorbereitung:</strong> Gesprächsziel festlegen, Gesprächspartner kennen, gepflegtes/angemessenes Outfit, Unterlagen &amp; Checkliste mitnehmen.</li>
            <li><strong>Phase 1 — Ersteindruck, Sympathie &amp; Vertrauen:</strong> Freundliche Begrüßung, kurze Vorstellung von Person und Unternehmen, offene Körpersprache.</li>
            <li><strong>Phase 2 — Bedarfsanalyse (Zuhören statt totquatschen):</strong> Aktiv zuhören und gezielte <strong>offene W-Fragen</strong> stellen — Leitsatz: <em>„Wer richtig fragt, der führt!“</em></li>
            <li><strong>Phase 3 — Kundenspezifische Lösung:</strong> Bewährte <strong>Standardkomponenten</strong> individuell an den Bedarf anpassen; verständlich erklären und <strong>keinen Berg an Fachinformationen</strong> abladen.</li>
            <li><strong>Phase 4 — Konkretes weiteres Vorgehen:</strong> Verbindliche nächste Schritte vereinbaren (Angebot, Termin, Umsetzung, Ansprechpartner).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>تکنسین خوب کسی نیست که ۲۰ دقیقه یکسره با اصطلاحات پیچیده مشتری را گیج کند! در فاز ۲ باید <strong>گوش بدهی</strong> و با سوالات باز (<span class="chip">W-Fragen</span>) نیاز واقعی را کشف کنی.</li>
            <li>در فاز ۳ قطعات استاندارد بازار را دقیقاً متناسب با خانه و بودجه مشتری می‌چینی و در فاز ۴ با یک قرار یا زمان‌بندی مشخص جلسه را می‌بندی.</li>
          </ul>`
        },
        {
          h: "۴ بخش اصلی چک‌لیست نیازسنجی (Checkliste)",
          de: `<ul class="clean-list ltr">
            <li><strong>1. Kontaktdaten:</strong> Name, Adresse, Telefon, E-Mail, Erreichbarkeit.</li>
            <li><strong>2. Ist-Zustand:</strong> Bestehende Hardware/Software, Anschlüsse (1. TAE), <strong>Bausubstanz</strong> (Wände, Stahlbeton-Decken, Anzahl der Stockwerke).</li>
            <li><strong>3. Soll-Zustand:</strong> Anzahl und Art der Endgeräte, gewünschte WLAN-Abdeckung, benötigte Datenrate, zentrale Dienste (z. B. Netzwerkdrucker).</li>
            <li><strong>4. Rahmenbedingungen:</strong> <strong>Budget</strong>, <strong>Zeitrahmen/Fertigstellungstermin</strong>, <strong>Personal/Zugang</strong>.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>دقت کن چرا <strong>دیوارها، سقف‌ها و تعداد طبقات</strong> جزو بخش <span class="chip">Ist-Zustand</span> چک‌لیست هستند: چون سقف بتنی مسلح سیگنال WLAN را به‌شدت تضعیف می‌کند و شاید به Access Point یا کابل‌کشی بین طبقات نیاز باشد!</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>تصور کن پزشک هستی و یک بیمار (خانواده König) آمده مطب:</p>
      <ul class="clean-list">
        <li><strong>فاز ۱:</strong> خوش‌برخورد و مرتب سلام می‌کنی تا اعتمادش جلب بشه.</li>
        <li><strong>فاز ۲:</strong> قبل از نسخه نوشتن، خوب گوش میدی و سوال‌های باز می‌پرسی (کجاها وای‌فای قطع میشه؟ چند طبقه است؟).</li>
        <li><strong>فاز ۳:</strong> نسخه دقیق و قابل‌فهم میدی (روتر DSL + سوئیچ + پرینتر شبکه)، نه اینکه کل کتاب پزشکی رو براش بخونی!</li>
        <li><strong>فاز ۴:</strong> میگی «پس فردا پیش‌فاکتور می‌فرستم و دوشنبه نصب می‌کنیم».</li>
      </ul>`,
      storyAlt: `<p><strong>تله امتحانی Plickers در مصاحبه مشتری:</strong></p>
      <p>در یک گزینه می‌نویسند: «تکنسین باید در فاز ۲ تمام مشخصات فنی استانداردهای IEEE 802.11ax و جداول فرکانسی را کامل توضیح دهد تا تخصصش ثابت شود» — <strong>غلط!</strong> دقیقاً برعکس اصل جزوه است (<em>Zuhören statt totquatschen / kein Berg an Informationen</em>). و یادت نرود: <strong>Budget &amp; Zeit</strong> جزو <code>Rahmenbedingungen</code> هستند نه Ist-Zustand!</p>`
    },
    {
      id: "lf3_l2",
      title: "۲. هفت ویژگی تفکیک شبکه‌های ارتباطی (7 Unterscheidungsmerkmale) 🔴",
      blocks: [
        {
          h: "۱ تا ۴: وسعت (Ausdehnung)، توپولوژی، رسانه و سرعت انتقال",
          de: `<ul class="clean-list ltr">
            <li><strong>1. Ausdehnung (Reichweite):</strong> <strong>PAN</strong> (Personal Area Network, z. B. Bluetooth) → <strong>LAN</strong> (Local, Gebäude/Firma) → <strong>MAN</strong> (Metropolitan, Stadt) → <strong>WAN</strong> (Wide, Länder/Kontinente) → <strong>GAN</strong> (Global, z. B. Internet).</li>
            <li><strong>2. Topologie (physisch vs. logisch):</strong> <strong>Stern</strong> (Switch zentral), <strong>Bus</strong> (gemeinsames Koax-Kabel), <strong>Ring</strong> (geschlossener Kreis), <strong>Baum</strong> (mehrere Sterne hierarchisch), <strong>Vermascht / Mesh</strong> (viele Querverbindungen = maximale Redundanz).</li>
            <li><strong>3. Übertragungsmedium:</strong> Kupfer <strong>Twisted-Pair</strong> (Cat5e/6/6A/7, max. 100 m), <strong>Koaxial</strong>, <strong>Glasfaser (LWL)</strong> (Licht, abhörsicherer, EMV-immun, hohe Reichweite), <strong>WLAN / Funk</strong>.</li>
            <li><strong>4. Übertragungsgeschwindigkeit:</strong> Gemessen in <strong>bit/s</strong> (Mbit/s, Gbit/s). <strong>Brutto</strong> (inkl. Header/Steuerdaten) vs. <strong>Netto</strong> (echter Nutzdatendurchsatz).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>توپولوژی <strong>فیزیکی</strong> یعنی سیم‌ها روی زمین چطور کشیده شده‌اند؛ توپولوژی <strong>منطقی</strong> یعنی سیگنال واقعاً چطور حرکت می‌کند (مثلاً یک هاب ظاهرش ستاره‌ای است، ولی منطقاً مثل Bus کار می‌کند!).</li>
            <li>در کابل‌کشی شبکه، سرعت همیشه بر حسب <span class="chip">bit/s</span> است؛ برای تبدیل به بایت بر ثانیه باید تقسیم بر <strong>۸</strong> کنی.</li>
          </ul>`
        },
        {
          h: "۵ تا ۷: ساختار سیستم‌عامل، روش دسترسی (CSMA/CD vs. CA) و پروتکل‌ها",
          de: `<ul class="clean-list ltr">
            <li><strong>5. Betriebssystem / Netzarchitektur:</strong> <strong>Peer-to-Peer</strong> (gleichberechtigte Clients, einfach, aber dezentral) vs. <strong>Client-Server</strong> (zentrale Benutzerverwaltung, Sicherheit &amp; Backups, z. B. Windows Server / Active Directory).</li>
            <li><strong>6. Zugriffsverfahren:</strong>
              <br>• <strong>CSMA/CD</strong> (<em>Collision Detection</em>): klassisches kabelgebundenes Ethernet (Halbduplex) — lauschen, senden, Kollision erkennen, Backoff-Wartezeit.
              <br>• <strong>CSMA/CA</strong> (<em>Collision Avoidance</em>): WLAN — Kollisionen vorab vermeiden (RTS/CTS, ACK), weil Funkkarten beim Senden nicht gleichzeitig Kollisionen hören können.
              <br>• <strong>Token Passing:</strong> Berechtigungsmarke (Token) kreist im Ring → keine Kollisionen (deterministisch).</li>
            <li><strong>7. Protokollstruktur:</strong> Einheitliche Kommunikationsregeln in Schichtenmodellen (<strong>TCP/IP</strong> &amp; <strong>ISO/OSI</strong>).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>کلید طلایی حفظ کردن <span class="chip">CSMA/CD</span> در برابر <span class="chip">CSMA/CA</span>: حرف <strong>D</strong> یعنی Detection (تشخیص برخورد روی سیم اترنت)، حرف <strong>A</strong> یعنی Avoidance (پرهیز از برخورد در وای‌فای چون فرستنده رادیویی موقع حرف زدن نمی‌تواند همزمان بشنود!).</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>فرض کن ۶ نفر دور یک میز می‌خواهند حرف بزنند (روش دسترسی به رسانه):</p>
      <ul class="clean-list">
        <li><strong>CSMA/CD (اترنت نیمه‌دوطرفه):</strong> گوش می‌دی، اگر ساکت بود حرف می‌زنی؛ اگه همزمان با یکی دیگه حرف زدی، هر دو ساکت میشید و یک زمان تصادفی صبر می‌کنید!</li>
        <li><strong>CSMA/CA (وای‌فای):</strong> قبل از حرف زدن دست بلند می‌کنی و اجازه می‌گیری (پرهیز از وسط حرف هم پریدن) و بعدش منتظر تاییدیه (ACK) می‌مونی!</li>
        <li><strong>Token Passing:</strong> یک میکروفون چرخشی دست‌به‌دست میشه؛ فقط کسی که میکروفون (Token) دستشه حق صحبت داره → صفر برخورد!</li>
      </ul>`,
      storyAlt: `<p><strong>تله کلاسیک امتحان روی هاب و سوئیچ + توپولوژی و CSMA/CD:</strong></p>
      <p>در یک شبکه مدرن با <strong>Switch در حالت Vollduplex (تمام‌دوطرفه)</strong>، عملاً دیگر برخورد (Kollision) رخ نمی‌دهد چون سیم ارسال و دریافت جدا هستند؛ CSMA/CD مخصوص اترنت <strong>Halbduplex (مثل Hub)</strong> بود! همچنین بین <strong>MAN</strong> (شبکه شهری مثل اتصال شعب یک اداره در شهر تریر) و <strong>WAN</strong> (بین شهرها و کشورها) دقت کن.</p>`
    },
    {
      id: "lf3_l3",
      title: "۳. خانواده‌های پروتکل، مدل OSI (۷ لایه) در برابر TCP/IP (۴ لایه) و کپسوله‌سازی 🔴",
      blocks: [
        {
          h: "تکامل خانواده‌های پروتکل (CISCO Kap. 3)",
          de: `<ul class="clean-list ltr">
            <li><strong>TCP/IP:</strong> Offener Standard der <strong>IETF</strong>, dokumentiert in <strong>RFCs</strong> (Request for Comments) — weltweiter Standard des Internets.</li>
            <li><strong>ISO/OSI:</strong> 7-Schichten-Referenzmodell (ab <strong>1977</strong> von <strong>ISO / ITU</strong> entwickelt) — didaktisches &amp; herstellerneutrales Referenzmodell.</li>
            <li><strong>Historische proprietäre Familien:</strong> <strong>AppleTalk</strong> (1985 entwickelt → ab <strong>1995</strong> Wechsel zu TCP/IP) und <strong>Novell NetWare / IPX</strong> (1983 entwickelt → ab <strong>1995</strong> Wechsel zu TCP/IP).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>چرا امروز همه جا <span class="chip">TCP/IP</span> حاکم است؟ چون یک استاندارد باز (<span class="chip">offener Standard</span>) است که توسط <strong>IETF</strong> در اسناد <strong>RFC</strong> تعریف شده و شرکت‌های Apple و Novell هم از سال ۱۹۹۵ سیستم‌های اختصاصی خودشان را کنار گذاشتند و به TCP/IP مهاجرت کردند.</li>
          </ul>`
        },
        {
          h: "تطبیق ۷ لایه OSI با ۴ لایه TCP/IP و پروتکل‌های کلیدی",
          de: `<ul class="clean-list ltr">
            <li><strong>Anwendungsschicht (TCP/IP = OSI 5–7):</strong> DNS, DHCPv4/v6, SLAAC, SMTP, POP3, IMAP, FTP/SFTP/TFTP, HTTP/HTTPS, REST.</li>
            <li><strong>Transportschicht (TCP/IP = OSI 4):</strong> <strong>TCP</strong> (verbindungsorientiert, 3-Way-Handshake, Flusskontrolle, zuverlässig) vs. <strong>UDP</strong> (verbindungslos, geringerer Overhead, z. B. DNS, DHCP, VoIP/Streaming).</li>
            <li><strong>Internetschicht (TCP/IP = OSI 3):</strong> <strong>IPv4, IPv6, NAT, ICMPv4/v6, ND</strong> (Neighbor Discovery) sowie Routing-Protokolle <strong>OSPF, EIGRP, BGP</strong>.</li>
            <li><strong>Netzwerkzugriffsschicht (TCP/IP = OSI 1–2):</strong> <strong>ARP, Ethernet, WLAN</strong> (physischer Medienzugriff &amp; MAC-Adressierung).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>در امتحان Plickers خیلی می‌پرسند فلان پروتکل روی کدام لایه TCP/IP است! این ۴ کلید را حفظ باش: <strong>ARP</strong> لایه Netzwerkzugriff (OSI 2) | <strong>ICMP / NAT / OSPF / BGP</strong> لایه Internet (OSI 3) | <strong>TCP / UDP</strong> لایه Transport (OSI 4) | <strong>DNS / DHCP / HTTP / IMAP / SMTP</strong> لایه Anwendung (OSI 5–7).</li>
          </ul>`
        },
        {
          h: "کپسوله‌سازی (Kapselung / Encapsulation) و PDUs روی مثال HTTP",
          de: `<ul class="clean-list ltr">
            <li><strong>PDU-Reihenfolge (von oben nach unten):</strong> <strong>Daten</strong> (L5–7) → <strong>Segment</strong> (L4, TCP-Header mit Src/Dst Port z. B. <code>1025 → 80</code>) → <strong>Paket</strong> (L3, IP-Header mit Src/Dst IP) → <strong>Frame</strong> (L2, Ethernet-II-Header mit Src/Dst MAC + Trailer/FCS) → <strong>Bits</strong> (L1, Signale auf dem Medium).</li>
            <li><strong>Entkapselung (Empfänger):</strong> Umgekehrte Reihenfolge von Layer 1 nach Layer 7 — jede Schicht entfernt ihren eigenen Header und reicht die Nutzdaten nach oben weiter.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>وقتی در مرورگر یک صفحه وب (HTTP) باز می‌کنی، سیستم تو مثل گذاشتن نامه داخل چند پاکت تو در تو، در هر لایه یک Header اضافه می‌کند: اول پورت (<span class="chip">1025 → 80</span>) می‌شود <strong>Segment</strong>، بعد IP مبدأ/مقصد می‌شود <strong>Paket</strong>، بعد MAC مبدأ/مقصد + کد خطایابی FCS می‌شود <strong>Frame</strong> و در نهایت به صورت <strong>Bits</strong> روی کابل می‌رود!</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>رمز معروف آلمانی برای حفظ کردن ترتیب ۷ لایه OSI از پایین (۱) به بالا (۷):</p>
      <p class="ltr" style="font-weight:800;color:var(--primary);">1. Bitte — 2. Sende — 3. Neue — 4. Tolle — 5. Software — 6. Direkt — 7. An</p>
      <ul class="clean-list">
        <li><strong>B</strong>itübertragung (1) → <strong>S</strong>icherung (2) → <strong>N</strong>etzwerk/Vermittlung (3) → <strong>T</strong>ransport (4) → <strong>S</strong>itzung (5) → <strong>D</strong>arstellung (6) → <strong>A</strong>nwendung (7).</li>
        <li>و رمز PDU از بالا به پایین: <strong>D-S-P-F-B</strong> (<strong>D</strong>aten → <strong>S</strong>egment → <strong>P</strong>aket → <strong>F</strong>rame → <strong>B</strong>its)!</li>
      </ul>`,
      storyAlt: `<p><strong>تله مهم روی لایه‌های ۲ و ۳ در کپسوله‌سازی HTTP:</strong></p>
      <p>وقتی بسته HTTP از کلاینت از طریق یک <strong>Router</strong> به سرور وب در اینترنت می‌رود: <strong>IP مبدأ و مقصد</strong> در کل مسیر ثابت می‌مانند (به جز NAT)، اما <strong>MAC مبدأ و مقصد</strong> در هر Hop (از کلاینت به روتر، از روتر به روتر بعدی) عوض می‌شوند! این سوال محبوب CISCO Kap. 3 و امتحان LF03 است.</p>`
    },
    {
      id: "lf3_l4",
      title: "۴. آدرس‌دهی IPv4، تبدیل دودویی ↔ دهدهی و عملگر بیتی UND (تخته‌سیاه) 🔴",
      blocks: [
        {
          h: "ساختار ۳۲ بیتی IPv4 و جدول ارزش مکانی مبنای ۲",
          de: `<ul class="clean-list ltr">
            <li><strong>IPv4-Aufbau:</strong> Exakt <strong>32 Bit</strong> = <strong>4 Oktette à 8 Bit</strong>, geschrieben in <strong>Dezimal-Punkt-Schreibweise</strong> (z. B. <code>192.168.100.1</code>; jedes Oktett <code>0–255</code>).</li>
            <li><strong>Dualsystem (Basis 2):</strong> Stellenwerte eines Oktetts: <code>128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</code> (2⁷ bis 2⁰).</li>
            <li><strong>Tafelbild-Beispiele:</strong> <code>192₁₀ = 128 + 64 = 1100 0000₂</code> | <code>255₁₀ = 1111 1111₂</code> | <code>168₁₀ = 128 + 32 + 8 = 1010 1000₂</code>.</li>
            <li><strong>CIDR / Subnetzmaske:</strong> <code>/24</code> bedeutet <strong>24 Einsen</strong> gefolgt von 8 Nullen → <code>11111111.11111111.11111111.00000000₂</code> = <code>255.255.255.0</code> (Standardmaske Klasse C).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>همیشه بالای برگه چرک‌نویس ۸ عدد جادویی را بنویس: <span class="chip">128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</span>. برای تبدیل دهدهی به دودویی، از چپ (۱۲۸) ببین عدد توش جا میشه یا نه؛ اگر جا شد بگذار <strong>1</strong> و کمش کن، اگر نه بگذار <strong>0</strong>!</li>
            <li>نماد <span class="chip">/24</span> یعنی ۲۴ بیت اول (۳ اکتت اول) همگی ۱ هستند و بخش <strong>Netzanteil</strong> را مشخص می‌کنند و ۸ بیت آخر بخش <strong>Hostanteil</strong> هستند.</li>
          </ul>`
        },
        {
          h: "جدول درستی UND (· / ∧) در برابر ODER (+ / ∨) و تشخیص هم‌شبکه بودن",
          de: `<ul class="clean-list ltr">
            <li><strong>Logisches UND (· / ∧):</strong> Liefert <strong>nur bei <code>1 ∧ 1</code> eine <code>1</code></strong> (0∧0=0, 0∧1=0, 1∧0=0, 1∧1=1).</li>
            <li><strong>Logisches ODER (+ / ∨):</strong> Liefert <strong>immer <code>1</code>, sobald mindestens ein Operand <code>1</code> ist</strong> (nur 0∨0=0).</li>
            <li><strong>Netz-ID-Berechnung:</strong> <code>IP-Adresse ∧ Subnetzmaske = Netz-ID</code> (Bit für Bit verknüpfen!).</li>
            <li><strong>Bedingung „Selbes Netz“:</strong> Zwei Clients können direkt lokal kommunizieren, wenn ihr <strong>Netzanteil gleich (<code>=</code>)</strong> UND ihr <strong>Hostanteil ungleich (<code>≠</code> / <code>!=</code> / <code>&lt;&gt;</code>)</strong> ist!</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>چرا برای پیدا کردن آدرس شبکه (Netz-ID) حتماً از <strong>UND</strong> استفاده می‌کنیم نه ODER؟ چون هر جا در ماسک <code>1</code> است، بیت IP عیناً حفظ می‌شود، و هر جا در ماسک <code>0</code> است، بیت بخش Host صفر می‌شود!</li>
            <li>دو شرط همزمان برای ارتباط مستقیم دو کامپیوتر در یک شبکه: ۱) بخش شبکه <strong>مساوی (=)</strong>، ۲) بخش هاست <strong>نامساوی (≠)</strong>!</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>عملگر <strong>UND</strong> مثل یک فیلتر یا شابلون روی IP می‌نشیند:</p>
      <ul class="clean-list">
        <li>هر جا توی Subnetzmaske عدد <strong>255</strong> (یعنی همه‌اش 1) هست، اون اکتتِ IP عیناً کپی میشه پایین!</li>
        <li>هر جا توی Subnetzmaske عدد <strong>0</strong> (یعنی همه‌اش 0) هست، اون اکتتِ IP کلاً میشه <strong>0</strong>!</li>
        <li>مثلاً <code>192.168.100.42</code> با ماسک <code>255.255.255.0</code> میشه Netz-ID برابر <code>192.168.100.0</code>. فقط وقتی وسط یک اکتت عددی غیر از ۲۵۵ و ۰ باشه (مثل 192 یا 240)، اون اکتت رو می‌بری به باینری و بیت‌به‌بیت UND می‌زنی!</li>
      </ul>`,
      storyAlt: `<p><strong>دو تله کلاسیک امتحانی در IPv4:</strong></p>
      <p>۱) اگر دو کامپیوتر هم Netzanteil برابر داشته باشند و هم Hostanteil برابر (مثلاً هر دو <code>192.168.10.5</code>) ← این «هم‌شبکه سالم» نیست، بلکه یک <strong>IP-Adresskonflikt</strong> است!<br>
      ۲) در ماسک <code>255.255.255.0</code> (/24) تعداد آدرس‌های کل ۲۵۶ تا (۰ تا ۲۵۵) است، ولی تعداد <strong>Host-Adressen قابل استفاده فقط ۲۵۴ تا</strong> است چون آدرس اول (<code>.0</code> = Netz-ID) و آدرس آخر (<code>.255</code> = Broadcast) رزرو هستند!</p>`
    },
    {
      id: "lf3_l5",
      title: "۵. Hub در برابر Switch، پروتکل ARP، جدول MAC، ICMP و کابل‌کشی RJ45 🔴",
      blocks: [
        {
          h: "Hub (لایه ۱) در برابر Switch (لایه ۲) + تفکیک حیاتی ARP و MAC-Tabelle",
          de: `<ul class="clean-list ltr">
            <li><strong>Hub (OSI Layer 1):</strong> Elektrischer Multiport-Repeater — sendet jedes eingehende Signal an <strong>alle anderen Ports</strong>; <strong>1 gemeinsame Kollisionsdomäne</strong>; Halbduplex; Sicherheitsrisiko (Mithören möglich).</li>
            <li><strong>Switch (OSI Layer 2):</strong> Lernt beim Empfang die <strong>Quell-MAC-Adresse</strong> samt Eingangsport in seiner <strong>MAC-Adresstabelle (CAM-Table: <code>Port | MAC</code>)</strong> und leitet Frames anhand der Ziel-MAC gezielt weiter (Unicast). Nur unbekannte Ziele oder Broadcasts werden geflutet. Trennt Kollisionsdomänen (Vollduplex).</li>
            <li><strong>ARP (Address Resolution Protocol, <code>arp -a</code>):</strong> Löst eine bekannte <strong>IPv4-Adresse</strong> im lokalen Netz in die unbekannte <strong>MAC-Adresse</strong> auf. Ablauf: <strong>ARP-Request</strong> als <strong>Broadcast</strong> (<code>FF:FF:FF:FF:FF:FF</code>) → <strong>ARP-Reply</strong> als <strong>Unicast</strong> vom Zielhost.</li>
            <li><strong>Wichtige Abgrenzung:</strong> Endgeräte (PCs/Server) und Router pflegen eine <strong>ARP-Tabelle (<code>IP | MAC | Type</code>)</strong>; ein reiner Layer-2-Switch nutzt primär die <strong>MAC-Adresstabelle (<code>Port | MAC</code>)</strong>!</li>
            <li><strong>ICMP (OSI Layer 3):</strong> Internet Control Message Protocol — Diagnose- &amp; Fehlermeldungsprotokoll auf Vermittlungsschicht (<code>ping</code> nutzt <em>Echo Request</em> &amp; <em>Echo Reply</em>).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>نحوه یادگیری سوئیچ یک تله خیلی ظریف دارد: سوئیچ همیشه از روی <strong>MAC مبدأ (Quell-MAC)</strong> بسته ورودی یاد می‌گیرد کدام دستگاه به کدام پورت وصل است، و بعد برای ارسال به <strong>MAC مقصد (Ziel-MAC)</strong> نگاه می‌کند!</li>
            <li>پروتکل <strong>ARP</strong> مثل داد زدن توی یک کلاس است (Request = Broadcast به همه): «آقای 192.168.10.20 کیه؟ MACت رو بده!» و فقط همان نفر جواب خصوصی (Reply = Unicast) می‌دهد.</li>
          </ul>`
        },
        {
          h: "کابل‌کشی RJ45، پین‌بندی 100BASE-TX، کابل مستقیم/کراس و تستر کابل",
          de: `<ul class="clean-list ltr">
            <li><strong>Stecker &amp; NIC-LEDs:</strong> Heute <strong>RJ45</strong> (8P8C); historisch <strong>BNC</strong> (10BASE2 Koax) &amp; <strong>AUI</strong> (15-polig). Typische LEDs an der Netzwerkkarte: <code>LNK</code> (Link/physische Verbindung), <code>ACT</code> (Aktivität/Datenverkehr), <code>100 TX</code> (100-Mbit/s-Modus).</li>
            <li><strong>100BASE-TX Pinbelegung (nur 4 Adern genutzt!):</strong> <code>Pin 1 = TX+</code>, <code>Pin 2 = TX-</code>, <code>Pin 3 = RX+</code>, <code><strong>Pin 6 = RX-</strong></code> (Pins 4, 5, 7, 8 bei 100BASE-TX ungenutzt; erst ab 1000BASE-T/Gigabit alle 8 Adern!).</li>
            <li><strong>Straight-Through (1:1-Patchkabel):</strong> Für <strong>ungleiche Geräte</strong> (z. B. PC ↔ Switch/Hub, Router ↔ Switch).</li>
            <li><strong>Crossover (gekreuztes Kabel: <code>1↔3</code> und <code>2↔6</code>):</strong> Für <strong>gleiche Geräte</strong> (z. B. PC ↔ PC, Switch ↔ Switch). <em>Praxis-Hinweis:</em> Moderne Gigabit-Ports erkennen dies automatisch über <strong>Auto-MDI-X</strong>!</li>
            <li><strong>Kabeltester &amp; Schirmung:</strong> Durchgangsprüfung nach <strong>T568B</strong> (1–8 + <code>G</code>/Shield); <strong>STP/S-FTP</strong> (geschirmt, <code>G</code> leuchtet mit) vs. <strong>UTP</strong> (ungeschirmt, <code>G</code> bleibt dunkel).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>تله معروف پین‌های RJ45 در 100BASE-TX: زوج ارسال روی پین‌های <strong>۱ و ۲</strong> است، اما زوج دریافت روی پین‌های <strong>۳ و ۶</strong> قرار می‌گیرد (پین‌های ۴ و ۵ وسطش هستند و مال تلفن بودند!).</li>
            <li>قانون ساده کابل: دستگاه‌های <strong>ناهمسان = Straight-Through (۱ به ۱)</strong> | دستگاه‌های <strong>همسان = Crossover (۱ به ۳ و ۲ به ۶)</strong>. در دستگاه‌های جدید قابلیت <span class="chip">Auto-MDI-X</span> خودش TX و RX را جابه‌جا می‌کند.</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>فرق <strong>Hub</strong> و <strong>Switch</strong> مثل فرق بلندگوی عمومی با تلفن مستقیمه:</p>
      <ul class="clean-list">
        <li><strong>Hub (لایه ۱):</strong> هر کی حرف بزنه، تو بلندگوی کل ساختمان پخش میشه! هم امنیت نداره، هم اگه دو نفر همزمان حرف بزنن صداشون قاطی میشه (Kollision).</li>
        <li><strong>Switch (لایه ۲):</strong> دفترچه تلفن پورت‌ها رو داره (MAC-Adresstabelle)؛ پیام علی رو مستقیم فقط به پورت سارا می‌فرسته!</li>
        <li>و برای <strong>پین‌های 100BASE-TX</strong> این شماره رو مثل رمز کارت بانکی حفظ کن: <strong>1-2-3-6</strong> (۱ و ۲ ارسال = TX | ۳ و ۶ دریافت = RX).</li>
      </ul>`,
      storyAlt: `<p><strong>تله طلایی Plickers:</strong> «در یک سوئیچ لایه ۲ کدام جدول نگهداری می‌شود؟»</p>
      <p>خیلی‌ها به اشتباه گزینه <em>ARP-Tabelle</em> را می‌زنند! یادت باشد: سوئیچ لایه ۲ اصلاً IP را نمی‌فهمد، پس جدولش <strong>MAC-Adresstabelle (Port | MAC)</strong> است. جدول <strong>ARP (IP | MAC | Type)</strong> روی <strong>کلاینت‌ها (PC) و روترها</strong> ذخیره می‌شود و با دستور <code>arp -a</code> دیده می‌شود!</p>`
    },
    {
      id: "lf3_l6",
      title: "۶. آدرس APIPA، هوم‌روتر/DHCP و ۵ روش تست شبکه (ping) 🔴",
      blocks: [
        {
          h: "APIPA (Zeroconf / IPAC) و عملکرد Home-Router / DHCP",
          de: `<ul class="clean-list ltr">
            <li><strong>APIPA (Automatic Private IP Addressing / Zeroconf / IPAC):</strong> Ist kein DHCP-Server erreichbar (z. B. DHCP-Dienst aus, Kabel/Switch-Problem), weist sich das Betriebssystem automatisch eine IP aus dem Bereich <strong><code>169.254.1.0 – 169.254.254.255</code></strong> mit Subnetzmaske <strong><code>255.255.0.0</code></strong> (/16) und Standardgateway <strong><code>0.0.0.0</code></strong> (kein Gateway) zu.</li>
            <li><strong>Folge &amp; Diagnose:</strong> Lokale Kommunikation mit anderen APIPA-Clients im selben Segment ist möglich, aber <strong>kein Routing / kein Internetzugriff</strong>! Der Client sucht periodisch weiter nach einem DHCP-Server. Prüfung unter Windows mit <code>ipconfig</code> (bzw. <code>ipconfig /all</code>).</li>
            <li><strong>Home-Router-Aufbau:</strong> <strong>WAN-Port</strong> (Verbindung zum ISP, bezieht öffentliche IP meist per DHCP/PPPoE vom Provider) vs. <strong>LAN-Ports + integrierter WLAN-Access-Point</strong> + <strong>interner DHCP-Server</strong> (vergibt private IPs aus Pool, z. B. <code>192.168.178.20–200</code>, inkl. Subnetzmaske, Standardgateway &amp; DNS).</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>هر وقت توی عیب‌یابی دیدی کامپیوتر با دستور <span class="chip">ipconfig</span> آدرس <strong><code>169.254.x.x</code></strong> گرفته، بلافاصله بفهم که <strong>پاسخی از DHCP-Server نیامده</strong> و سیستم رفته روی حالت <strong>APIPA</strong>! چون Gateway ندارد (<code>0.0.0.0</code>)، اینترنت قطع است.</li>
            <li>روی یک Home-Router دو سمت کاملاً جداست: پورت <strong>WAN</strong> رو به بیرون (ISP/اینترنت) و پورت‌های <strong>LAN + WLAN</strong> رو به شبکه داخلی که DHCP داخلی روتر به آن‌ها IP خصوصی می‌دهد.</li>
          </ul>`
        },
        {
          h: "۵ روش استاندارد تست شبکه با ping (Die 5 Netzwerk-Testverfahren)",
          de: `<ul class="clean-list ltr">
            <li><strong>TV 1 — Allgemeiner Verbindungstest:</strong> <code>ping &lt;Ziel-IP im eigenen Netz&gt;</code> (z. B. <code>ping 192.168.100.10</code>) → prüft die Gesamtverbindung zu einem anderen Host im lokalen Netz.</li>
            <li><strong>TV 2 — Segmentprüfung:</strong> <code>ping &lt;eigene IP-Adresse&gt;</code> (z. B. <code>ping 192.168.100.1</code>) → prüft eigene Netzwerkkarte (NIC) und korrekte IP-Konfiguration.</li>
            <li><strong>TV 3 — TCP/IP-Stack-Prüfung:</strong> <code>ping 127.0.0.1</code> (<code>localhost</code> / Loopback) → prüft, ob der lokale TCP/IP-Protokollstack im Betriebssystem korrekt funktioniert (funktioniert sogar ohne Netzwerkkabel!).</li>
            <li><strong>TV 4 — Gateway-Prüfung:</strong> <code>ping &lt;Standardgateway-IP&gt;</code> (z. B. <code>ping 192.168.100.50</code>) → prüft Erreichbarkeit des Routers bzw. den Weg bis zur eigenen Netzgrenze.</li>
            <li><strong>TV 5 — Internetprüfung (externe Erreichbarkeit):</strong> <code>ping &lt;netzfremde IP&gt;</code> (z. B. <code>ping 10.10.10.1</code>) → prüft, ob das Routing über das Gateway in fremde Netze funktioniert.</li>
          </ul>`,
          p: `<ul class="clean-list">
            <li>این ۵ تست مثل یک نردبان از درون سیستم خودت تا بیرون اینترنت هستند: اگر <strong>TV 3 (127.0.0.1)</strong> جواب داد ولی <strong>TV 2 (IP خودت)</strong> نه ← مشکل از کارت شبکه یا تنظیمات IP است. اگر <strong>TV 4 (Gateway)</strong> جواب داد ولی <strong>TV 5 (IP خارجی)</strong> نه ← مشکل از <strong>Routing روی روتر یا اتصال WAN/ISP</strong> است!</li>
          </ul>`
        }
      ],
      simpleAlt: `<p>تصور کن می‌خوای از اتاقت با دوستت تو شهر دیگه تماس بگیری (۵ تست شبکه):</p>
      <ul class="clean-list">
        <li><strong>TV 3 (<code>127.0.0.1</code>):</strong> آیا گوشی خودت روشن میشه و سیستم‌عاملش سالمه؟</li>
        <li><strong>TV 2 (IP خودت):</strong> آیا سیم‌کارت و آنتن گوشی خودت فعاله؟</li>
        <li><strong>TV 1 (IP هم‌اتاقی):</strong> آیا می‌تونی به همکار تو همین شبکه محلی زنگ بزنی؟</li>
        <li><strong>TV 4 (Gateway):</strong> آیا به دروازه خروجی (روتر) دسترسی داری؟</li>
        <li><strong>TV 5 (IP خارج شبکه):</strong> آیا از دروازه رد میشی و به شبکه خارجی/اینترنت می‌رسی؟</li>
      </ul>`,
      storyAlt: `<p><strong>تله امتحانی TV 4 در برابر TV 5 و APIPA:</strong></p>
      <p>۱) اگر در سوال آمد «<code>ping 127.0.0.1</code> و <code>ping 192.168.100.1</code> و <code>ping 192.168.100.50</code> (Gateway) هر سه موفق‌اند، اما <code>ping 10.10.10.1</code> ناموفق است» → شبکه محلی (کابل، NIC، Switch، Gateway) کاملاً سالم است! خطا در <strong>Routing / WAN-Verbindung / ISP</strong> (یا Firewall خروجی) است.<br>
      ۲) حواست به بازه دقیق APIPA باشد: <strong><code>169.254.1.0 – 169.254.254.255</code></strong> با ماسک <strong><code>255.255.0.0</code></strong> (نه <code>192.168.x.x</code> و نه <code>255.255.255.0</code>!).</p>`
    }
  ],

  MC_QUESTIONS: [
    // ==================== TOPIC 1: HS-G-01, Kundengespräch & Checkliste (lf3_1 .. lf3_8) ====================
    { id:"lf3_1", tier:1, topic:"1. HS-G-01, Kundengespräch & Checkliste",
      deQ:"Wie muss die zeichnerische Dokumentation der Netzwerkanalyse und -planung (z. B. im Projekt HS-G-01 „Heimnetzwerk Familie König“) korrekt aufgebaut sein?",
      faQ:"مستندسازی تصویری تحلیل و طراحی شبکه (مثلاً در پروژه HS-G-01 خانواده König) باید دقیقاً چطور انجام شود؟",
      options:[
        {de:"Es werden immer zwei getrennte Skizzen (Ist-Zustand und Soll-Zustand) jeweils mit einer vollständigen Legende angefertigt.", fa:"همیشه دو نقشه کاملاً جداگانه (وضعیت فعلی Ist و وضعیت مطلوب Soll) همراه با راهنمای نمادها (Legende) کشیده می‌شود."},
        {de:"Ist- und Soll-Zustand werden aus Platzgründen immer in einer einzigen Skizze übereinandergelegt, sodass keine Legende nötig ist.", fa:"وضعیت Ist و Soll به خاطر صرفه‌جویی در فضا همیشه در یک نقشه روی هم کشیده می‌شوند و نیازی به Legende نیست."},
        {de:"Es genügt eine reine Skizze des Soll-Zustands; der Ist-Zustand wird ausschließlich mündlich im Kundengespräch festgehalten.", fa:"فقط یک نقشه از وضعیت مطلوب Soll کافی است و وضعیت فعلی صرفاً شفاهی بیان می‌شود."},
        {de:"Es wird ausschließlich der physische Grundriss des Hauses ohne Netzwerkkomponenten gezeichnet, da Hardware nur in der Stückliste steht.", fa:"فقط پلان معماری خانه بدون تجهیزات شبکه کشیده می‌شود و سخت‌افزارها فقط در لیست قطعات می‌آیند."}
      ], ans:0,
      deExp:"Standardregel aus HS-G-01: Immer zwei getrennte Netzwerkskizzen (1. Ist-Zustand, 2. Soll-Zustand) plus eindeutige Legende (Symbole, Leitungstypen, Anschlüsse).",
      faExp:"یکی از نکات کلیدی که معلم روی آن تاکید داشته: برای شفافیت برای مشتری و تیم فنی، همیشه <strong>دو نقشه جدا (Ist و Soll) + Legende</strong> الزامی است.",
      trapNote:"گزینه ۲ وسوسه‌کننده است، اما قاطی کردن Ist و Soll در یک شکل خوانایی را از بین می‌برد و در ارزیابی نمره کم می‌کند!",
      hook:"HS-G-01 = همیشه ۲ نقشه جدا (Ist & Soll) + Legende!" },

    { id:"lf3_2", tier:1, topic:"1. HS-G-01, Kundengespräch & Checkliste",
      deQ:"Welches typische Problem kennzeichnet den Ist-Zustand im Fallbeispiel HS-G-01 (Familie König) im Vergleich zum angestrebten Soll-Zustand?",
      faQ:"کدام مشکل مشخص وضعیت فعلی (Ist-Zustand) پروژه HS-G-01 (خانواده König) را در مقایسه با وضعیت مطلوب (Soll) توصیف می‌کند؟",
      options:[
        {de:"Im Ist-Zustand existiert bereits ein symmetrischer Glasfaseranschluss mit 10-Gbit-Core-Switch, der nur noch durch WLAN-Repeater ergänzt wird.", fa:"در وضعیت فعلی از قبل فیبر نوری و سوئیچ ۱۰ گیگابیتی دارند و فقط ریپیتر وای‌فای می‌خواهند."},
        {de:"Im Ist-Zustand sind ein veralteter 10-Mbit-Hub an der 1. TAE sowie unschöne Verkabelung vorhanden; im Soll-Zustand sollen je Kind 1 PC, WLAN im ganzen Haus, ein gemeinsamer Netzwerkdrucker und Internet über DSL mit modernem Router/Switch realisiert werden.", fa:"در وضعیت فعلی یک هاب قدیمی ۱۰ مگابیتی، پریز ۱. TAE و سیم‌کشی نامرتب دارند؛ در وضعیت مطلوب برای هر فرزند یک PC، وای‌فای کل خانه، پرینتر شبکه مشترک و اینترنت DSL با روتر/سوئیچ جدید می‌خواهند."},
        {de:"Im Ist-Zustand nutzt die Familie einen Windows-Domain-Controller im Keller, der im Soll-Zustand durch einen 10-Mbit-Hub ersetzt werden soll.", fa:"در وضعیت فعلی دامین کنترلر دارند که در وضعیت مطلوب قرار است با هاب ۱۰ مگابیتی جایگزین شود."},
        {de:"Im Ist-Zustand ist bereits flächendeckendes WLAN vorhanden; im Soll-Zustand soll sämtliches WLAN abgeschaltet und auf BNC-Koaxialkabel umgestellt werden.", fa:"در وضعیت فعلی وای‌فای کامل دارند و می‌خواهند آن را خاموش کرده و کابل BNC بکشند."}
      ], ans:1,
      deExp:"HS-G-01 (Familie König): Ist = alter 10-Mbit-Hub, 1. TAE, unschöne Verkabelung; Soll = je Kind 1 PC, WLAN im ganzen Haus (Notebook/Tablet/Smartphone), gemeinsamer Netzwerkdrucker, Internet über DSL (noch kein Glasfaser), moderner Home-Router/Switch.",
      faExp:"حواست به دو جزئیات مهم پرونده خانواده König باشد: ۱) هاب قدیمی ۱۰ مگابیتی دارند که باید جایگزین شود، ۲) هنوز فیبر نوری ندارند و اینترنتشان روی <strong>DSL</strong> (پریز 1. TAE) است!",
      trapNote:"گزینه ۱ تله Glasfaser دارد — در پرونده Familie König صراحتاً گفته شده هنوز Glasfaser ندارند و اینترنتشان DSL است.",
      hook:"خانواده König: Ist = 10-Mbit-Hub + 1. TAE | Soll = DSL + Router/Switch + کل خانه WLAN + پرینتر شبکه!" },

    { id:"lf3_3", tier:1, topic:"1. HS-G-01, Kundengespräch & Checkliste",
      deQ:"Wie lautet die korrekte Reihenfolge der 4 Phasen eines professionellen Kundengesprächs laut LF03-Unterricht?",
      faQ:"ترتیب صحیح ۴ فاز یک مصاحبه حرفه‌ای مشتری (Kundengespräch) طبق درس LF03 کدام است؟",
      options:[
        {de:"1. Konkretes weiteres Vorgehen → 2. Kundenspezifische Lösung → 3. Ersteindruck & Vertrauen → 4. Zuhören & offene Fragen.", fa:"۱. اقدام بعدی ← ۲. راه‌حل ← ۳. تاثیر اولیه ← ۴. گوش دادن."},
        {de:"1. Produktpräsentation mit allen technischen Details → 2. Preisverhandlung → 3. Checkliste ausfüllen → 4. Vorstellung des Technikers.", fa:"۱. ارائه جزئیات فنی ← ۲. مذاکره قیمت ← ۳. چک‌لیست ← ۴. معرفی تکنسین."},
        {de:"1. Ersteindruck, Sympathie & Vertrauen → 2. Zuhören statt totquatschen & offene Fragen → 3. Kundenspezifische Lösung → 4. Konkretes weiteres Vorgehen vereinbaren.", fa:"۱. تاثیر اولیه، صمیمیت و اعتماد ← ۲. گوش دادن به جای پرحرفی و سوالات باز ← ۳. راه‌حل اختصاصی مشتری ← ۴. توافق روی گام‌های بعدی مشخص."},
        {de:"1. Ersteindruck & Vertrauen → 2. Kundenspezifische Lösung sofort festlegen → 3. Zuhören & Bedarfsanalyse → 4. Konkretes weiteres Vorgehen.", fa:"۱. تاثیر اولیه ← ۲. تعیین فوری راه‌حل ← ۳. گوش دادن و نیازسنجی ← ۴. گام بعدی."}
      ], ans:2,
      deExp:"4 Phasen des Kundengesprächs (nach Vorbereitung): 1. Ersteindruck, Sympathie & Vertrauen (kurz vorstellen), 2. Zuhören statt totquatschen + offene Fragen, 3. Kundenspezifische Lösung, 4. Konkretes weiteres Vorgehen vereinbaren.",
      faExp:"ترتیب منطقی مثل پله‌هاست: اول <strong>اعتمادسازی</strong>، دوم <strong>گوش دادن و سوال باز</strong>، سوم <strong>ارائه راه‌حل متناسب</strong> و چهارم <strong>توافق روی اقدام بعدی</strong>.",
      trapNote:"گزینه ۴ خیلی زیرکانه جای فاز ۲ و ۳ را عوض کرده! هرگز قبل از نیازسنجی و گوش دادن، راه‌حل تجویز نکن.",
      hook:"۴ فاز مصاحبه: ۱. اعتماد → ۲. گوش دادن/سوال باز → ۳. راه‌حل → ۴. قرار گام بعدی!" },

    { id:"lf3_4", tier:1, topic:"1. HS-G-01, Kundengespräch & Checkliste",
      deQ:"Was bedeutet der Leitsatz „Wer richtig fragt, der führt!“ in Phase 2 des Kundengesprächs konkret?",
      faQ:"شعار معروف «Wer richtig fragt, der führt!» (هرکس درست بپرسد، جلسه را رهبری می‌کند!) در فاز ۲ مصاحبه مشتری دقیقاً به چه معناست؟",
      options:[
        {de:"Der IT-Techniker soll möglichst viele geschlossene Ja/Nein-Fragen stellen, damit der Kunde kaum zu Wort kommt.", fa:"تکنسین باید فقط سوالات بسته بله/خیر بپرسد تا مشتری اصلاً نتواند توضیح بدهد."},
        {de:"Der Techniker lenkt das Gespräch durch gezielte offene Fragen und aktives Zuhören, um den echten Kundenbedarf strukturiert zu ermitteln (statt den Kunden „totzuquatschen“).", fa:"تکنسین با سوالات باز هدفمند و گوش دادن فعال، گفتگو را هدایت می‌کند تا نیاز واقعی مشتری را منظم کشف کند (به جای پرحرفی یک‌طرفه)."},
        {de:"Der Techniker überlässt dem Kunden die gesamte Gesprächsführung und stellt erst nach Vertragsabschluss fachliche Rückfragen.", fa:"تکنسین کل هدایت جلسه را رها می‌کند و سوالات فنی را می‌گذارد برای بعد از عقد قرارداد."},
        {de:"Der Techniker prüft im Gespräch mit Fachfragen ab, ob der Kunde selbst über ausreichendes Netzwerkwissen verfügt.", fa:"تکنسین با سوالات تخصصی امتحان می‌کند ببیند آیا خود مشتری به اندازه کافی شبکه بلد است یا نه."}
      ], ans:1,
      deExp:"Phase 2: Zuhören statt totquatschen! Mit offenen W-Fragen („Welche Geräte sollen wo genutzt werden?“) steuert der Berater das Gespräch professionell und erhält alle Infos für die Bedarfsanalyse.",
      faExp:"وقتی سوال باز (مثل «کدام دستگاه‌ها در کدام طبقه‌ها استفاده می‌شوند؟») می‌پرسی، هم مشتری حس می‌کند شنیده می‌شود و هم تو دقیقا اطلاعات لازم برای طراحی را می‌گیری.",
      trapNote:"سوالات بسته (بله/خیر) در نیازسنجی اطلاعات کمی می‌دهند؛ اصل کلیدی فاز ۲ ترکیب <strong>سوالات باز + گوش دادن فعال</strong> است.",
      hook:"فاز ۲ = Zuhören statt totquatschen + سوالات باز (W-Fragen)!" },

    { id:"lf3_5", tier:2, topic:"1. HS-G-01, Kundengespräch & Checkliste",
      deQ:"Wie sollte die Lösungspräsentation in Phase 3 des Kundengesprächs („Kundenspezifische Lösung“) gestaltet werden?",
      faQ:"ارائه راه‌حل در فاز ۳ مصاحبه مشتری («راه‌حل اختصاصی مشتری») چطور باید باشد؟",
      options:[
        {de:"Mit einem möglichst großen Berg an technischen Spezifikationen, Protokoll-Details und allen am Markt existierenden Alternativen.", fa:"با کوهی از مشخصات فنی، جزئیات پروتکل‌ها و تمام جایگزین‌های موجود در بازار."},
        {de:"Mit bewährten Standardkomponenten, die gezielt an den individuellen Kundenbedarf angepasst und verständlich ohne Informationsüberflutung erklärt werden.", fa:"با قطعات استاندارد و مطمئن بازار که دقیقاً متناسب با نیاز مشتری تنظیم شده و بدون بمباران اطلاعاتی، ساده و شفاف توضیح داده شوند."},
        {de:"Ausschließlich mit maßgefertigten Spezialanfertigungen, da Standardkomponenten für Privathaushalte grundsätzlich ungeeignet sind.", fa:"فقط با تجهیزات سفارشی دست‌ساز، چون قطعات استاندارد برای خانه مناسب نیستند."},
        {de:"Ohne Rücksicht auf das zuvor genannte Budget, da ausschließlich die maximal mögliche Bandbreite zählt.", fa:"بدون توجه به بودجه اعلام‌شده، چون فقط حداکثر سرعت ممکن مهم است."}
      ], ans:1,
      deExp:"Phase 3 (Kundenspezifische Lösung): Standardkomponenten sinnvoll kombinieren & individuell anpassen, klar und kundenorientiert erklären — ausdrücklich keinen Berg an Informationen abladen!",
      faExp:"نکته طلایی فاز ۳: <strong>Standardkomponenten + Anpassung</strong> و <strong>kein Berg an Informationen</strong>! مشتری دنبال راه‌حل کارآمد و قابل‌فهم است نه سخنرانی آکادمیک.",
      trapNote:"گزینه ۱ دقیقاً همان اشتباهی است که در جزوه زیر عنوان «kein Berg an Informationen» رد شده است.",
      hook:"فاز ۳ = قطعات استاندارد + تنظیم اختصاصی + توضیح ساده (بدون کوهی از اطلاعات)!" },

    { id:"lf3_6", tier:1, topic:"1. HS-G-01, Kundengespräch & Checkliste",
      deQ:"Welche vier Hauptbereiche umfasst eine strukturierte Checkliste zur Aufnahme eines Netzwerkprojekts beim Kunden?",
      faQ:"یک چک‌لیست استاندارد برای ثبت اطلاعات پروژه شبکه نزد مشتری شامل کدام ۴ بخش اصلی است؟",
      options:[
        {de:"Kontaktdaten, Ist-Zustand, Soll-Zustand und Rahmenbedingungen (Budget, Zeit, Personal).", fa:"اطلاعات تماس، وضعیت فعلی (Ist)، وضعیت مطلوب (Soll) و شرایط چارچوبی (بودجه، زمان، پرسنل)."},
        {de:"Kontaktdaten, IP-Adressplan, MAC-Adresstabelle und Kündigungsfristen.", fa:"اطلاعات تماس، نقشه IP، جدول MAC و مهلت‌های فسخ."},
        {de:"Ist-Zustand, Soll-Zustand, OSI-Schichtenmodell und Verkabelungsnorm T568A.", fa:"وضعیت فعلی، وضعیت مطلوب، مدل OSI و استاندارد T568A."},
        {de:"Hardwarepreise, Lieferantenliste, Steuer-ID des Kunden und Baupläne.", fa:"قیمت سخت‌افزار، لیست تامین‌کنندگان، شماره مالیاتی مشتری و نقشه ساختمان."}
      ], ans:0,
      deExp:"Die 4 Checklisten-Bereiche in LF03: 1. Kontaktdaten, 2. Ist-Zustand (HW/SW/Bausubstanz), 3. Soll-Zustand (Geräte/WLAN/Datenrate), 4. Rahmenbedingungen (Budget, Zeit, Personal).",
      faExp:"این ۴ تیتر اصلی چک‌لیست را همیشه کنار هم به یاد داشته باش: <strong>Kontaktdaten · Ist-Zustand · Soll-Zustand · Rahmen</strong>.",
      trapNote:"نقشه IP و جدول MAC بعداً در مرحله پیاده‌سازی ساخته می‌شوند، نه به عنوان ۴ بخش اصلی چک‌لیست اولیه!",
      hook:"۴ بخش چک‌لیست: Kontaktdaten | Ist | Soll | Rahmen (Budget/Zeit/Personal)!" },

    { id:"lf3_7", tier:2, topic:"1. HS-G-01, Kundengespräch & Checkliste",
      deQ:"In welchen Bereich der Kunden-Checkliste gehören Angaben zu Wänden, Stahlbeton-Decken, Stockwerken sowie bereits vorhandener Hardware und Software?",
      faQ:"اطلاعات مربوط به جنس دیوارها، سقف‌های بتنی، تعداد طبقات و سخت‌افزار/نرم‌افزار موجود در کدام بخش از چک‌لیست قرار می‌گیرند؟",
      options:[
        {de:"In den Bereich „Rahmenbedingungen“, da bauliche Gegebenheiten rechtliche Fristen bestimmen.", fa:"در بخش شرایط چارچوبی (Rahmenbedingungen)."},
        {de:"In den Bereich „Soll-Zustand“, da die Decken erst für das neue WLAN berücksichtigt werden.", fa:"در بخش وضعیت مطلوب (Soll-Zustand)."},
        {de:"In den Bereich „Kontaktdaten“, weil sie die Gebäudebezeichnung ergänzen.", fa:"در بخش اطلاعات تماس (Kontaktdaten)."},
        {de:"In den Bereich „Ist-Zustand“, da sie die aktuell vorgefundene technische und bauliche Ausgangssituation beschreiben.", fa:"در بخش وضعیت فعلی (Ist-Zustand)، چون شرایط فنی و ساختمانی موجود در محل را توصیف می‌کنند."}
      ], ans:3,
      deExp:"Zum Ist-Zustand gehören sowohl vorhandene Hardware/Software & Anschlüsse (z. B. 1. TAE) als auch die baulichen Gegebenheiten (Wände, Decken, Stockwerke) — entscheidend für WLAN-Dämpfung und Kabelwege!",
      faExp:"ساختمان، دیوارها، سقف‌ها و تجهیزات فعلی همگی چیزهایی هستند که «الان وجود دارند» ← پس دقیقاً جزو <strong>Ist-Zustand</strong> هستند!",
      trapNote:"حواست باشد: Budget/Zeit/Personal جزو Rahmen هستند، تعداد دستگاه‌های جدید و پوشش وای‌فای مورد انتظار جزو Soll، ولی دیوارها و طبقات ساختمان جزو Ist-Zustand!",
      hook:"دیوارها، سقف‌ها، طبقات و HW/SW فعلی = Ist-Zustand!" },

    { id:"lf3_8", tier:2, topic:"1. HS-G-01, Kundengespräch & Checkliste",
      deQ:"Was gehört ausdrücklich zur professionellen VORBEREITUNG noch vor Phase 1 eines Kundengesprächs?",
      faQ:"کدام موارد صراحتاً جزو «آماده‌سازی حرفه‌ای» (Vorbereitung) پیش از شروع فاز ۱ مصاحبه مشتری هستند؟",
      options:[
        {de:"Gesprächsziel klären, Gesprächspartner recherchieren, angemessenes Outfit/Auftreten wählen und Checkliste bereithalten.", fa:"مشخص کردن هدف جلسه، شناخت طرف گفتگو، انتخاب پوشش/ظاهر مناسب و آماده داشتن چک‌لیست."},
        {de:"Bereits vor dem Termin verbindliche Hardware-Bestellungen beim Großhändler auslösen, um Zeit zu sparen.", fa:"سفارش قطعی سخت‌افزار از عمده‌فروش پیش از دیدن مشتری برای صرفه‌جویی در زمان."},
        {de:"Eine fertige Soll-Skizze zeichnen, ohne das Gebäude oder die Wünsche des Kunden zu kennen.", fa:"کشیدن نقشه نهایی Soll بدون دیدن ساختمان یا شنیدن خواسته‌های مشتری."},
        {de:"Das Gespräch ohne Vorbereitung beginnen, um im Termin besonders spontan und flexibel zu wirken.", fa:"شروع جلسه بدون هیچ آماده‌سازی برای اینکه برخورد صمیمی و خودجوش به نظر برسد."}
      ], ans:0,
      deExp:"Vorbereitung eines Kundengesprächs: Gesprächsziel festlegen, Gesprächspartner kennen, gepflegtes/angemessenes Outfit und Checkliste/Unterlagen vorbereiten.",
      faExp:"قبل از زدن زنگ درِ مشتری باید ۳ چیز را آماده کرده باشی: <strong>Ziel (هدف)، Partner (مخاطب) و Outfit + Checkliste</strong>.",
      trapNote:"سفارش قطعی یا نقشه Soll قبل از نیازسنجی کاملاً غیرحرفه‌ای است!",
      hook:"Vorbereitung = Ziel + Partner + Outfit + Checkliste!" },

    // ==================== TOPIC 2: 7 Unterscheidungsmerkmale (lf3_9 .. lf3_16) ====================
    { id:"lf3_9", tier:1, topic:"2. 7 Unterscheidungsmerkmale",
      deQ:"Welche Auflistung nennt ALLE 7 Unterscheidungsmerkmale von Kommunikationsnetzen aus dem LF03-Unterricht vollständig?",
      faQ:"کدام گزینه هر ۷ ویژگی تفکیک شبکه‌های ارتباطی (7 Unterscheidungsmerkmale) در درس LF03 را کامل نام می‌برد؟",
      options:[
        {de:"Ausdehnung, Topologie, Übertragungsmedium, Übertragungsgeschwindigkeit, Betriebssystem, Zugriffsverfahren und Protokollstruktur.", fa:"وسعت، توپولوژی، رسانه انتقال، سرعت انتقال، سیستم‌عامل/معماری، روش دسترسی و ساختار پروتکل."},
        {de:"Ausdehnung, Topologie, IP-Klasse, Subnetzmaske, MAC-Adresse, DHCP-Lease und Firewall-Typ.", fa:"وسعت، توپولوژی، کلاس IP، سابنت‌ماسک، آدرس MAC، مدت DHCP و نوع فایروال."},
        {de:"PAN, LAN, MAN, WAN, GAN, Ethernet und WLAN.", fa:"PAN، LAN، MAN، WAN، GAN، اترنت و وای‌فای."},
        {de:"Ausdehnung, Topologie, Kabelfarbe, Stromverbrauch, Betriebssystem, Druckermodell und Raumtemperatur.", fa:"وسعت، توپولوژی، رنگ کابل، مصرف برق، سیستم‌عامل، مدل پرینتر و دمای اتاق."}
      ], ans:0,
      deExp:"Die 7 Unterscheidungsmerkmale von Kommunikationsnetzen: 1. Ausdehnung, 2. Topologie, 3. Übertragungsmedium, 4. Übertragungsgeschwindigkeit, 5. Betriebssystem (P2P/Client-Server), 6. Zugriffsverfahren, 7. Protokollstruktur.",
      faExp:"این ۷ عنوان اصلی را یک‌بار با هم مرور کن تا در سوالات دسته‌بندی Plickers هرگز اشتباه نگیری؛ گزینه ۳ فقط زیرمجموعه‌های Ausdehnung و رسانه است!",
      trapNote:"PAN/LAN/MAN/WAN/GAN خودِ «۷ ویژگی» نیستند، بلکه فقط زیرمجموعه ویژگی اول (Ausdehnung) هستند!",
      hook:"۷ ویژگی شبکه: وسعت · توپولوژی · رسانه · سرعت · سیستم‌عامل · روش دسترسی · پروتکل!" },

    { id:"lf3_10", tier:1, topic:"2. 7 Unterscheidungsmerkmale",
      deQ:"Wie werden Kommunikationsnetze nach ihrer räumlichen Ausdehnung vom kleinsten zum größten Netz korrekt sortiert?",
      faQ:"شبکه‌های ارتباطی از نظر وسعت جغرافیایی (Ausdehnung) از کوچک‌ترین به بزرگ‌ترین چطور مرتب می‌شوند؟",
      options:[
        {de:"LAN → PAN → MAN → WAN → GAN", fa:"LAN ← PAN ← MAN ← WAN ← GAN"},
        {de:"PAN → LAN → MAN → WAN → GAN", fa:"PAN ← LAN ← MAN ← WAN ← GAN"},
        {de:"PAN → MAN → LAN → GAN → WAN", fa:"PAN ← MAN ← LAN ← GAN ← WAN"},
        {de:"PAN → LAN → WAN → MAN → GAN", fa:"PAN ← LAN ← WAN ← MAN ← GAN"}
      ], ans:1,
      deExp:"Ausdehnung aufsteigend: PAN (Personal, wenige Meter, z. B. Bluetooth) < LAN (Local, Gebäude/Standort) < MAN (Metropolitan, Stadtgebiet) < WAN (Wide, überregional/Länder) < GAN (Global, weltweit wie das Internet).",
      faExp:"ترتیب صعودی از چند متر تا کل کره زمین: <strong>PAN (شخصی) → LAN (ساختمان) → MAN (شهر) → WAN (کشور/قاره) → GAN (جهانی)</strong>.",
      trapNote:"حواست به جای <strong>PAN</strong> (کوچک‌تر از LAN!) و <strong>MAN</strong> (کوچک‌تر از WAN!) باشد.",
      hook:"ترتیب وسعت: P - L - M - W - G (شخصی → محلی → شهری → گسترده → جهانی)!" },

    { id:"lf3_11", tier:1, topic:"2. 7 Unterscheidungsmerkmale",
      deQ:"Welches Zugriffsverfahren verwendet klassisches kabelgebundenes Ethernet (Halbduplex) im Vergleich zu WLAN (IEEE 802.11)?",
      faQ:"اترنت سیمی کلاسیک (نیمه‌دوطرفه) در مقایسه با وای‌فای (WLAN) از کدام روش دسترسی به رسانه (Zugriffsverfahren) استفاده می‌کند؟",
      options:[
        {de:"Ethernet nutzt CSMA/CA (Collision Avoidance) und WLAN nutzt CSMA/CD (Collision Detection).", fa:"اترنت از CSMA/CA و وای‌فای از CSMA/CD استفاده می‌کند."},
        {de:"Beide nutzen ausschließlich Token Passing, damit Kollisionen vollständig ausgeschlossen sind.", fa:"هر دو فقط از Token Passing استفاده می‌کنند تا هیچ برخوردی رخ ندهد."},
        {de:"Ethernet nutzt CSMA/CD (Collision Detection) und WLAN nutzt CSMA/CA (Collision Avoidance).", fa:"اترنت از CSMA/CD (تشخیص برخورد) و وای‌فای از CSMA/CA (پرهیز از برخورد) استفاده می‌کند."},
        {de:"Ethernet nutzt DHCP-Polling und WLAN nutzt ARP-Collision-Control.", fa:"اترنت از DHCP-Polling و وای‌فای از ARP-Collision-Control استفاده می‌کند."}
      ], ans:2,
      deExp:"Klassisches Ethernet (Halbduplex) = CSMA/CD (Collision Detection: erkennt Kollision auf dem Kabel und wartet Backoff-Zeit). WLAN = CSMA/CA (Collision Avoidance: vermeidet Kollisionen im Voraus, da Funk-Transceiver beim Senden keine Kollisionen mithören können).",
      faExp:"یکی از پرتکرارترین سوالات IHK و LF03! سیمی اترنت = <strong>CD (Detection)</strong> | بی‌سیم وای‌فای = <strong>CA (Avoidance)</strong>.",
      trapNote:"گزینه ۱ دقیقاً جای CD و CA را عوض کرده — حواست به حرف آخر (D در برابر A) باشد!",
      hook:"کابل اترنت = CSMA/CD (تشخیص) | وای‌فای = CSMA/CA (پرهیز) | رینگ = Token!" },

    { id:"lf3_12", tier:1, topic:"2. 7 Unterscheidungsmerkmale",
      deQ:"Welche Aussage beschreibt den Unterschied zwischen physischer und logischer Topologie korrekt?",
      faQ:"کدام جمله تفاوت توپولوژی فیزیکی (physisch) و توپولوژی منطقی (logisch) را دقیق توصیف می‌کند؟",
      options:[
        {de:"Die physische Topologie beschreibt die tatsächliche Verkabelung und Geräteanordnung, während die logische Topologie den tatsächlichen Signal-/Datenfluss beschreibt.", fa:"توپولوژی فیزیکی شکل واقعی سیم‌کشی و چیدمان تجهیزات است، در حالی که توپولوژی منطقی مسیر واقعی حرکت سیگنال و داده را نشان می‌دهد."},
        {de:"Die physische Topologie gilt nur für Glasfaserkabel, während die logische Topologie ausschließlich für WLAN-Netze existiert.", fa:"توپولوژی فیزیکی فقط برای فیبر نوری و منطقی فقط برای وای‌فای است."},
        {de:"Physische und logische Topologie sind technisch stets identisch und können niemals voneinander abweichen.", fa:"توپولوژی فیزیکی و منطقی همیشه یکسانند و هرگز با هم فرق ندارند."},
        {de:"Die physische Topologie beschreibt die IP-Subnetzstruktur, während die logische Topologie den Kabeldurchmesser angibt.", fa:"توپولوژی فیزیکی ساختار IP و منطقی قطر کابل را مشخص می‌کند."}
      ], ans:0,
      deExp:"Physisch = räumliche Kabel-/Geräteanordnung; Logisch = Art der Signalübertragung. Klassisches Beispiel: Ein Hub ist physisch ein Stern, arbeitet aber logisch als Bus (gemeinsame Kollisionsdomäne)!",
      faExp:"مثال معروف برای اثبات تفاوتشان: شبکه وصل‌شده به <strong>Hub</strong> از نظر فیزیکی <strong>ستاره‌ای (Stern)</strong> است، اما از نظر منطقی مثل <strong>Bus</strong> رفتار می‌کند چون سیگنال همزمان به همه پورت‌ها می‌رود!",
      trapNote:"گزینه ۳ تله کلاسیک است — هاب دقیقاً ثابت می‌کند که فیزیکی و منطقی می‌توانند متفاوت باشند.",
      hook:"فیزیکی = شکل سیم‌کشی روی زمین | منطقی = مسیر حرکت واقعی سیگنال!" },

    { id:"lf3_13", tier:2, topic:"2. 7 Unterscheidungsmerkmale",
      deQ:"Welche Topologie bietet durch vielfache Querverbindungen zwischen den Knoten die höchste Ausfallsicherheit (Redundanz), verursacht aber auch den höchsten Verkabelungs- und Verwaltungsaufwand?",
      faQ:"کدام توپولوژی به دلیل اتصالات متعدد بین گره‌ها بیشترین پایداری در برابر قطعی (Ausfallsicherheit) را دارد، اما هزینه سیم‌کشی و مدیریت آن نیز از همه بیشتر است؟",
      options:[
        {de:"Bustopologie", fa:"توپولوژی باس (Bus)"},
        {de:"Sterntopologie mit einem einzelnen Switch", fa:"توپولوژی ستاره‌ای با یک سوئیچ تکی"},
        {de:"Ringtopologie ohne zweiten Gegenring", fa:"توپولوژی حلقه‌ای ساده"},
        {de:"Vermaschte Topologie (Mesh)", fa:"توپولوژی توری / مش (Vermascht / Mesh)"}
      ], ans:3,
      deExp:"Vermaschte Topologie (Mesh): Bei Ausfall einer Leitung oder eines Knotens existieren alternative Wege → höchste Ausfallsicherheit (z. B. Internet-Backbone, WLAN-Mesh), aber hoher Kosten- und Konfigurationsaufwand.",
      faExp:"در توپولوژی <strong>Mesh (Vermascht)</strong> اگر یک لینک یا گره از کار بیفتد، داده‌ها از مسیر جایگزین می‌روند (حداکثر Redundanz)، ولی به دلیل تعداد زیاد اتصالات گران‌تر و پیچیده‌تر است.",
      trapNote:"در ستاره‌ای تکی (گزینه ۲)، خودِ Switch یک Single Point of Failure است و اگر بسوزد کل شبکه قطع می‌شود!",
      hook:"حداکثر پایداری + هزینه بالا = Vermascht (Mesh) | استاندارد LAN = Stern!" },

    { id:"lf3_14", tier:2, topic:"2. 7 Unterscheidungsmerkmale",
      deQ:"Welcher entscheidende physikalische Vorteil zeichnet Glasfaser (LWL) gegenüber Kupfer-Twisted-Pair-Kabeln (z. B. Cat6A) aus?",
      faQ:"کدام مزیت فیزیکی تعیین‌کننده، فیبر نوری (Glasfaser / LWL) را نسبت به کابل مسی Twisted-Pair (مثل Cat6A) متمایز می‌کند؟",
      options:[
        {de:"Glasfaser kann über Power over Ethernet (PoE) problemlos Access Points und IP-Telefone mit elektrischem Strom versorgen.", fa:"فیبر نوری می‌تواند از طریق PoE برق اکسس‌پوینت و تلفن IP را تامین کند."},
        {de:"Glasfaser überträgt Lichtimpulse, ist dadurch unempfindlich gegen elektromagnetische Störungen (EMV) und ermöglicht deutlich größere Übertragungsstrecken über 100 m hinaus.", fa:"فیبر نوری پالس نوری منتقل می‌کند، در برابر تداخل الکترومغناطیسی (EMV) کاملاً مصون است و برد بسیار بیشتری فراتر از ۱۰۰ متر دارد."},
        {de:"Glasfaser ist deutlich biegsamer und unempfindlicher gegen scharfe Knicke als einfache Patchkabel aus Kupfer.", fa:"فیبر نوری نسبت به خم شدن شدید و تاخوردن بسیار مقاوم‌تر از کابل مسی است."},
        {de:"Glasfaser arbeitet mit niedrigeren Datenraten, lässt sich aber ohne Spezialwerkzeug direkt auf RJ45-Stecker crimpen.", fa:"فیبر نوری سرعت کمتری دارد ولی بدون ابزار خاص روی سوکت RJ45 پرس می‌شود."}
      ], ans:1,
      deExp:"Glasfaser (LWL): Lichtübertragung → 100 % immun gegen elektromagnetische Störungen (EMV), galvanische Trennung, hohe Abhörsicherheit, Reichweiten von mehreren hundert Metern bis vielen Kilometern (Kupfer-TP: max. 100 m).",
      faExp:"فیبر نوری به جای برق، <strong>نور</strong> می‌فرستد؛ پس نویز کابل‌های برق (EMV) روی آن صفر اثر دارد و محدودیت ۱۰۰ متری کابل مسی را ندارد (البته شکننده است و PoE هم ندارد!).",
      trapNote:"تله گزینه ۱: فیبر نوری جریان برق منتقل نمی‌کند، پس <strong>PoE فقط روی کابل مسی Twisted-Pair</strong> کار می‌کند!",
      hook:"LWL (فیبر نوری) = نور + ضد EMV + برد کیلومتری + بدون PoE!" },

    { id:"lf3_15", tier:2, topic:"2. 7 Unterscheidungsmerkmale",
      deQ:"Worin liegt der Unterschied zwischen Brutto- und Nettodatenrate bei der Übertragungsgeschwindigkeit eines Netzwerks?",
      faQ:"تفاوت نرخ داده ناخالص (Bruttodatenrate) و نرخ داده خالص (Nettodatenrate) در سرعت انتقال شبکه چیست؟",
      options:[
        {de:"Die Bruttodatenrate umfasst alle übertragenen Bits inklusive Protokoll-Overhead (Header, Steuer- und Prüfdaten); die Nettodatenrate entspricht den tatsächlich nutzbaren Anwenderdaten und ist stets niedriger.", fa:"نرخ Brutto کل بیت‌های ارسالی شامل هدرها و داده‌های کنترلی پروتکل (Overhead) است؛ نرخ Netto فقط داده‌های مفید واقعی کاربر بوده و همیشه کمتر است."},
        {de:"Die Nettodatenrate ist immer genau 8-mal höher als die Bruttodatenrate, weil sie in Byte statt in Bit gerechnet wird.", fa:"نرخ خالص همیشه ۸ برابر نرخ ناخالص است."},
        {de:"Die Bruttodatenrate gilt ausschließlich für kabelgebundene LANs, während die Nettodatenrate nur bei WLAN gemessen wird.", fa:"نرخ Brutto فقط برای شبکه سیمی و نرخ Netto فقط برای وای‌فای است."},
        {de:"Brutto- und Nettodatenrate unterscheiden sich nur durch die Mehrwertsteuer des Internetproviders.", fa:"تفاوت Brutto و Netto فقط به مالیات بر ارزش افزوده اینترنت مربوط است."}
      ], ans:0,
      deExp:"Bruttodatenrate = Gesamtbits/s auf dem Medium (inkl. Header, Quittungen, Kollisions-/WLAN-Overhead). Nettodatenrate (Nutzdatenrate) = real beim Anwender ankommende Nutzdaten/s (< Brutto).",
      faExp:"درست مثل حقوق Brutto و Netto! سرعتی که روی جعبه روتر نوشته‌اند <strong>Brutto</strong> است؛ ولی چون هر بسته هدر TCP/IP/Ethernet و تاییدیه دارد، سرعت واقعی دانلود فایل (<strong>Netto</strong>) همیشه کمتر است (به‌ویژه در WLAN).",
      trapNote:"همیشه یادت باشد: <strong>Netto < Brutto</strong> به خاطر <strong>Protokoll-Overhead</strong>!",
      hook:"Brutto = کل بیت‌ها با Header/Overhead | Netto = سرعت واقعی فایل کاربر (< Brutto)!" },

    { id:"lf3_16", tier:2, topic:"2. 7 Unterscheidungsmerkmale",
      deQ:"Wann ist eine Client-Server-Architektur (Merkmal „Betriebssystem“) einem Peer-to-Peer-Netzwerk klar überlegen?",
      faQ:"چه زمانی معماری Client-Server (در ویژگی سیستم‌عامل شبکه) برتری قاطع بر شبکه Peer-to-Peer دارد؟",
      options:[
        {de:"Nur wenn genau zwei Rechner ohne gemeinsame Benutzerrechte direkt über ein Crossover-Kabel verbunden werden.", fa:"فقط وقتی دقیقاً دو کامپیوتر بدون مدیریت کاربر با کابل کراس به هم وصل شوند."},
        {de:"Sobald in größeren Netzen zentrale Benutzer- und Rechteverwaltung, zentrale Datensicherung (Backup) und hohe Sicherheit erforderlich sind.", fa:"زمانی که در شبکه‌های بزرگ‌تر به مدیریت متمرکز کاربران و دسترسی‌ها، بکاپ مرکزی و امنیت بالا نیاز باشد."},
        {de:"Ausschließlich dann, wenn gar kein Betriebssystem auf den Endgeräten installiert ist.", fa:"فقط زمانی که روی دستگاه‌ها هیچ سیستم‌عاملی نصب نباشد."},
        {de:"Nur wenn alle Rechner abwechselnd gleichzeitig Server- und Client-Aufgaben ohne Administrator übernehmen sollen.", fa:"فقط وقتی همه کامپیوترها به صورت هم‌سطح بدون ادمین کار کنند."}
      ], ans:1,
      deExp:"Client-Server (z. B. in Behörden wie der Stadtverwaltung oder Unternehmen): Zentrale Benutzer-/Rechteverwaltung, zentrale Backups, Skalierbarkeit und Sicherheit. Peer-to-Peer eignet sich nur für sehr kleine Netze (< ca. 10 Geräte).",
      faExp:"در Peer-to-Peer هر دستگاه جداگانه مدیریت می‌شود و در شبکه‌های بزرگ کابوس امنیتی است؛ در <strong>Client-Server</strong> همه‌چیز متمرکز و ایمن مدیریت می‌شود.",
      trapNote:"گزینه ۴ دقیقاً تعریف <strong>Peer-to-Peer</strong> است نه Client-Server!",
      hook:"Peer-to-Peer = هم‌سطح و کوچک | Client-Server = مدیریت، امنیت و بکاپ متمرکز!" },

    // ==================== TOPIC 3: Protokollfamilien, OSI (7) vs. TCP/IP (4) & Kapselung (lf3_17 .. lf3_24) ====================
    { id:"lf3_17", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung",
      deQ:"Wie lautet die korrekte Zuordnung der 7 Schichten des ISO/OSI-Modells von Schicht 1 (unten) nach Schicht 7 (oben)?",
      faQ:"ترتیب دقیق ۷ لایه مدل ISO/OSI از لایه ۱ (پایین) به لایه ۷ (بالا) کدام است؟",
      options:[
        {de:"1 Bitübertragung → 2 Sicherung → 3 Vermittlung → 4 Transport → 5 Sitzung → 6 Darstellung → 7 Anwendung", fa:"۱ انتقال بیت → ۲ پیوند داده (Sicherung) → ۳ شبکه (Vermittlung) → ۴ انتقال → ۵ نشست → ۶ نمایش → ۷ کاربرد"},
        {de:"1 Sicherung → 2 Bitübertragung → 3 Transport → 4 Vermittlung → 5 Sitzung → 6 Darstellung → 7 Anwendung", fa:"جابه‌جایی لایه ۱ با ۲ و لایه ۳ با ۴."},
        {de:"1 Bitübertragung → 2 Vermittlung → 3 Sicherung → 4 Transport → 5 Darstellung → 6 Sitzung → 7 Anwendung", fa:"جابه‌جایی لایه ۲ با ۳ و لایه ۵ با ۶."},
        {de:"1 Anwendung → 2 Darstellung → 3 Sitzung → 4 Transport → 5 Vermittlung → 6 Sicherung → 7 Bitübertragung", fa:"نوشتن ترتیب کاملاً برعکس (شروع از ۷ به جای ۱)!"}
      ], ans:0,
      deExp:"ISO/OSI (1→7): 1 Bitübertragung (Physical), 2 Sicherung (Data Link), 3 Vermittlung/Netzwerk (Network), 4 Transport, 5 Sitzung (Session), 6 Darstellung/Präsentation (Presentation), 7 Anwendung (Application).",
      faExp:"یادت باشه همیشه شماره‌گذاری از پایین (سخت‌افزار/کابل = لایه ۱) شروع میشه تا بالا (کاربر/برنامه = لایه ۷)!",
      trapNote:"تله گزینه ۴: جهت سوال را دقیق بخوان — پرسیده <strong>از ۱ به ۷</strong> (نه از ۷ به ۱)!",
      hook:"OSI 1→7: Bitübertragung · Sicherung · Vermittlung · Transport · Sitzung · Darstellung · Anwendung!" },

    { id:"lf3_18", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung",
      deQ:"Wie werden die 7 Schichten des ISO/OSI-Modells auf die 4 Schichten des TCP/IP-Modells abgebildet?",
      faQ:"۷ لایه مدل ISO/OSI دقیقاً چطور روی ۴ لایه مدل TCP/IP نگاشت (Mapping) می‌شوند؟",
      options:[
        {de:"OSI 1–3 = Netzwerkzugriff | OSI 4 = Internet | OSI 5–6 = Transport | OSI 7 = Anwendung", fa:"لایه ۱ تا ۳ = Netzwerkzugriff | لایه ۴ = Internet | ۵ تا ۶ = Transport | ۷ = Anwendung"},
        {de:"OSI 1–2 = Netzwerkzugriff | OSI 3 = Internet | OSI 4 = Transport | OSI 5–7 = Anwendung", fa:"لایه ۱ و ۲ = Netzwerkzugriff | لایه ۳ = Internet | لایه ۴ = Transport | لایه‌های ۵ تا ۷ = Anwendung"},
        {de:"OSI 1 = Netzwerkzugriff | OSI 2–3 = Internet | OSI 4–5 = Transport | OSI 6–7 = Anwendung", fa:"لایه ۱ = Netzwerkzugriff | ۲ و ۳ = Internet | ۴ و ۵ = Transport | ۶ و ۷ = Anwendung"},
        {de:"OSI 1–2 = Internet | OSI 3–4 = Netzwerkzugriff | OSI 5 = Transport | OSI 6–7 = Anwendung", fa:"جابه‌جایی Internet و Netzwerkzugriff."}
      ], ans:1,
      deExp:"Exaktes Mapping: OSI 5–7 → TCP/IP Anwendung | OSI 4 → TCP/IP Transport | OSI 3 → TCP/IP Internet | OSI 1–2 → TCP/IP Netzwerkzugriff.",
      faExp:"دوتا در پایین جمع میشن (<strong>۱+۲ = Netzwerkzugriff</strong>)، دوتا وسط تک می‌مونن (<strong>۳ = Internet</strong>، <strong>۴ = Transport</strong>) و سه‌تا بالا جمع میشن (<strong>۵+۶+۷ = Anwendung</strong>)!",
      trapNote:"حواست باشد لایه ۳ (IP) هرگز داخل Netzwerkzugriff نیست؛ لایه ۳ به تنهایی معادل <strong>Internetschicht</strong> است.",
      hook:"TCP/IP (4) = [1–2 Netzwerkzugriff] + [3 Internet] + [4 Transport] + [5–7 Anwendung]!" },

    { id:"lf3_19", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung",
      deQ:"Wie heißen die Protokolldateneinheiten (PDUs) bei der Kapselung vom Sender von oben (Anwendung) nach unten (Bitübertragung) in der richtigen Reihenfolge?",
      faQ:"نام واحدهای داده (PDU) هنگام کپسوله‌سازی در فرستنده از بالا (کاربرد) به پایین (انتقال بیت) به ترتیب صحیح کدام است؟",
      options:[
        {de:"Daten → Paket → Segment → Frame → Bits", fa:"Daten → Paket → Segment → Frame → Bits (جابه‌جایی Paket و Segment!)"},
        {de:"Bits → Frame → Paket → Segment → Daten", fa:"برعکس (این ترتیب Entkapselung در گیرنده از پایین به بالاست!)"},
        {de:"Daten → Frame → Paket → Segment → Bits", fa:"Daten → Frame → Paket → Segment → Bits"},
        {de:"Daten → Segment → Paket → Frame → Bits", fa:"Daten → Segment → Paket → Frame → Bits"}
      ], ans:3,
      deExp:"Kapselung (Sender, L7 → L1): Daten (L5–7) → Segment (L4, TCP) → Paket (L3, IP) → Frame (L2, Ethernet) → Bits (L1, Medium).",
      faExp:"از بالا به پایین: اول <strong>Daten</strong>، در لایه ۴ (TCP) تکه میشه به <strong>Segment</strong>، در لایه ۳ (IP) میشه <strong>Paket</strong>، در لایه ۲ (Ethernet) قاب می‌گیره و میشه <strong>Frame</strong> و در لایه ۱ میشه <strong>Bits</strong>!",
      trapNote:"تله گزینه ۱: خیلی‌ها Paket (لایه ۳) و Segment (لایه ۴) را جابه‌جا می‌کنند! و گزینه ۲ ترتیب برعکس (گیرنده) است.",
      hook:"کپسوله‌سازی (بالا→پایین): D-S-P-F-B (Daten → Segment → Paket → Frame → Bits)!" },

    { id:"lf3_20", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung",
      deQ:"Welche Protokollgruppe gehört im TCP/IP-Modell AUSSCHLIESSLICH zur Internetschicht (entspricht OSI-Schicht 3)?",
      faQ:"کدام گروه از پروتکل‌ها در مدل TCP/IP منحصراً متعلق به لایه Internet (معادل لایه ۳ OSI) هستند؟",
      options:[
        {de:"IPv4, IPv6, NAT, ICMPv4/v6, ND sowie die Routing-Protokolle OSPF, EIGRP und BGP.", fa:"IPv4، IPv6، NAT، ICMPv4/v6، ND و پروتکل‌های مسیریابی OSPF، EIGRP و BGP."},
        {de:"HTTP, HTTPS, DNS, DHCPv4, SMTP, IMAP und FTP.", fa:"HTTP، HTTPS، DNS، DHCPv4، SMTP، IMAP و FTP."},
        {de:"TCP, UDP, ARP, Ethernet und WLAN.", fa:"TCP، UDP، ARP، Ethernet و WLAN."},
        {de:"IPv4, TCP, HTTP, ARP und Ethernet.", fa:"ترکیبی از هر ۴ لایه TCP/IP."}
      ], ans:0,
      deExp:"Internetschicht (TCP/IP / OSI L3, CISCO Kap. 3): IPv4, IPv6, NAT, ICMPv4/v6, ND (Neighbor Discovery) und Routing-Protokolle (OSPF, EIGRP, BGP). ARP gehört zur Netzwerkzugriffsschicht!",
      faExp:"به جزئیات CISCO Kap. 3 دقت کن: علاوه بر IPv4 و IPv6، پروتکل‌های <strong>NAT، ICMP، ND</strong> و پروتکل‌های روتینگ (<strong>OSPF, EIGRP, BGP</strong>) همگی در لایه Internet هستند.",
      trapNote:"تله معروف: <strong>ARP</strong> متعلق به لایه Netzwerkzugriff (لایه ۲) است و <strong>DHCP/DNS</strong> متعلق به لایه Anwendung هستند — هیچ‌کدام در Internetschicht نیستند!",
      hook:"لایه Internet (L3) = IPv4/IPv6 + NAT + ICMP + ND + OSPF/EIGRP/BGP!" },

    { id:"lf3_21", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung",
      deQ:"Worin liegt der wesentliche Unterschied zwischen den beiden Protokollen der Transportschicht (TCP und UDP)?",
      faQ:"تفاوت اصلی بین دو پروتکل لایه انتقال (Transport) یعنی TCP و UDP چیست؟",
      options:[
        {de:"TCP arbeitet verbindungslos ohne Empfangsbestätigung, während UDP über einen 3-Way-Handshake eine gesicherte Verbindung aufbaut.", fa:"TCP بدون اتصال و بدون تاییدیه است و UDP اتصال‌گرا با ۳-Way-Handshake است (کاملاً برعکس!)."},
        {de:"TCP ist verbindungsorientiert und zuverlässig (Reihenfolge, Bestätigung, Fehlerkorrektur), während UDP verbindungslos, schneller und mit geringerem Overhead arbeitet.", fa:"TCP اتصال‌گرا و مطمئن است (ترتیب، تاییدیه و ارسال مجدد)، در حالی که UDP بدون اتصال، سریع‌تر و کم‌سربارتر است."},
        {de:"TCP wird ausschließlich für IPv4 verwendet und UDP ausschließlich für IPv6.", fa:"TCP فقط برای IPv4 و UDP فقط برای IPv6 به کار می‌رود."},
        {de:"TCP nutzt MAC-Adressen zur Adressierung, während UDP auf Schicht 3 das Routing übernimmt.", fa:"TCP از آدرس MAC استفاده می‌کند و UDP در لایه ۳ مسیریابی انجام می‌دهد."}
      ], ans:1,
      deExp:"Transportschicht (OSI 4): TCP = verbindungsorientiert, zuverlässig (z. B. HTTP/HTTPS, SMTP, FTP). UDP = verbindungslos, schnell, geringer Overhead (z. B. DNS-Anfragen, DHCP, Streaming/VoIP).",
      faExp:"TCP مثل پست سفارشی با رسید است (مطمئن ولی کمی کندتر)؛ UDP مثل کارت‌پستال سریع است (مناسب ویدیو، تماس صوتی، DNS و DHCP که سرعت مهم‌تر از ارسال مجدد است).",
      trapNote:"هر دو پروتکل TCP و UDP از <strong>شماره پورت (Portnummern)</strong> روی لایه ۴ استفاده می‌کنند؛ هیچ‌کدام با MAC یا Routing کاری ندارند!",
      hook:"TCP = verbindungsorientiert & zuverlässig | UDP = verbindungslos & schnell!" },

    { id:"lf3_22", tier:2, topic:"3. OSI (7), TCP/IP (4) & Kapselung",
      deQ:"Welche Aussagen zur geschichtlichen Entwicklung der Protokollfamilien (CISCO Kap. 3) sind zutreffend?",
      faQ:"کدام جمله درباره تاریخچه و تکامل خانواده‌های پروتکل (CISCO فصل ۳) کاملاً صحیح است؟",
      options:[
        {de:"TCP/IP ist ein offener Standard der IETF (RFCs); sowohl AppleTalk (1985) als auch Novell NetWare/IPX (1983) stellten ab ca. 1995 auf TCP/IP um, während ISO/OSI (ab 1977) als 7-Schichten-Referenzmodell dient.", fa:"TCP/IP یک استاندارد باز از IETF (مستند در RFCها) است؛ هر دو سیستم AppleTalk (۱۹۸۵) و Novell NetWare/IPX (۱۹۸۳) حدود ۱۹۹۵ به TCP/IP مهاجرت کردند و ISO/OSI (از ۱۹۷۷) به عنوان مدل مرجع ۷ لایه به کار می‌رود."},
        {de:"AppleTalk und Novell NetWare/IPX sind die heutigen offenen Internetstandards der IETF, während TCP/IP seit 1995 nicht mehr genutzt wird.", fa:"AppleTalk و Novell امروز استاندارد باز اینترنت هستند و TCP/IP از ۱۹۹۵ منسوخ شده است."},
        {de:"Das ISO/OSI-Modell wurde 1995 von Apple entwickelt und hat im praktischen Internet das TCP/IP-Protokoll vollständig verdrängt.", fa:"مدل OSI در ۱۹۹۵ توسط اپل ساخته شد و جای TCP/IP را در اینترنت گرفت."},
        {de:"TCP/IP ist ein geschlossenes proprietäres Protokoll der ITU ohne öffentlich zugängliche RFC-Dokumentation.", fa:"TCP/IP یک پروتکل بسته و اختصاصی ITU بدون اسناد RFC است."}
      ], ans:0,
      deExp:"CISCO Kap. 3 Protokollfamilien: TCP/IP = offener Standard (IETF, RFCs); ISO/OSI = 7 Schichten (1977 ISO/ITU); AppleTalk (1985 → 1995 TCP/IP); Novell NetWare/IPX (1983 → 1995 TCP/IP).",
      faExp:"اعداد و نام‌های کلیدی اسلاید CISCO فصل ۳: <strong>IETF / RFC = TCP/IP</strong> | <strong>ISO/ITU 1977 = OSI</strong> | <strong>Novell 1983</strong> و <strong>AppleTalk 1985</strong> ← هر دو در <strong>۱۹۹۵</strong> رفتند روی TCP/IP!",
      trapNote:"بین <strong>IETF</strong> (سازنده استاندارد باز TCP/IP و RFC) و <strong>ISO/ITU</strong> (سازنده مدل مرجع ۷ لایه OSI) تفکیک دقیق قائل شو.",
      hook:"TCP/IP = IETF/RFC (باز) | OSI = 1977 ISO/ITU | AppleTalk (85) & Novell (83) → 1995 TCP/IP!" },

    { id:"lf3_23", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung",
      deQ:"Bei einer HTTP-Anfrage von einem Client an einen Webserver werden im Kapselungsbeispiel folgende Adressen/Header ergänzt. Welche Kombination ordnet die Felder den richtigen Schichten zu?",
      faQ:"در مثال کپسوله‌سازی یک درخواست HTTP از کلاینت به وب‌سرور، کدام ترکیب هدرها و آدرس‌ها را به لایه درستشان نسبت می‌دهد؟",
      options:[
        {de:"Layer 4 (TCP): Src-IP / Dst-IP | Layer 3 (IP): Src-MAC / Dst-MAC | Layer 2 (Ethernet II): Src-Port 1025 / Dst-Port 80", fa:"نسبت دادن IP به لایه ۴، MAC به لایه ۳ و پورت به لایه ۲ (کاملاً جابه‌جا!)."},
        {de:"Layer 4 (TCP): Src-Port 1025 / Dst-Port 80 | Layer 3 (IP): Src-IP / Dst-IP | Layer 2 (Ethernet II): Src-MAC / Dst-MAC", fa:"لایه ۴ (TCP): پورت مبدأ ۱۰۲۵ / مقصد ۸۰ | لایه ۳ (IP): IP مبدأ/مقصد | لایه ۲ (Ethernet II): MAC مبدأ/مقصد."},
        {de:"Layer 7 (HTTP): Src-MAC / Dst-MAC | Layer 4 (TCP): Src-Port 80 / Dst-Port 1025 | Layer 1 (Bits): Src-IP / Dst-IP", fa:"نسبت دادن MAC به لایه ۷ و IP به لایه ۱."},
        {de:"Layer 4 (TCP): Src-Port 1025 / Dst-Port 80 | Layer 3 (IP): Src-MAC / Dst-MAC | Layer 2 (Ethernet II): Src-IP / Dst-IP", fa:"پورت درست، اما جابه‌جایی IP و MAC در لایه ۳ و ۲!"}
      ], ans:1,
      deExp:"HTTP-Kapselung (CISCO Kap. 3): L4 TCP-Header = Src-Port (dynamisch, z. B. 1025) & Dst-Port (Well-Known Port 80 für HTTP); L3 IP-Header = Src-IP & Dst-IP; L2 Ethernet-II-Frame = Src-MAC & Dst-MAC (+ FCS-Trailer).",
      faExp:"نگاه کن چقدر منظم است: لایه ۴ = <strong>Port (1025 → 80)</strong> | لایه ۳ = <strong>IP</strong> | لایه ۲ = <strong>MAC (Ethernet II)</strong>! یادت نرود پورت ۸۰ مال HTTP است (پورت ۴۴۳ مال HTTPS).",
      trapNote:"گزینه ۴ خیلی شبیه درست است ولی جای IP و MAC را در لایه ۳ و ۲ برعکس کرده است!",
      hook:"L4 = Port (1025↔80) | L3 = IP | L2 = MAC (Ethernet II)!" },

    { id:"lf3_24", tier:2, topic:"3. OSI (7), TCP/IP (4) & Kapselung",
      deQ:"Welche Aufgabe übernimmt speziell OSI-Schicht 6 (Darstellungsschicht / Präsentation) im ISO/OSI-Referenzmodell?",
      faQ:"لایه ۶ مدل ISO/OSI (لایه نمایش / Darstellungsschicht) مشخصاً چه وظیفه‌ای بر عهده دارد؟",
      options:[
        {de:"Physische Übertragung der elektrischen oder optischen Bits über Kabel und Stecker.", fa:"انتقال فیزیکی بیت‌های الکتریکی یا نوری روی کابل و سوکت."},
        {de:"Logische Wegfindung (Routing) von Paketen anhand von IPv4- oder IPv6-Adressen.", fa:"مسیریابی منطقی بسته‌ها بر اساس آدرس‌های IPv4 یا IPv6."},
        {de:"Datenformatierung, Zeichensatz-Konvertierung (z. B. UTF-8), Komprimierung und Verschlüsselung der Nutzdaten.", fa:"فرمت‌بندی داده‌ها، تبدیل کدگذاری کاراکتر (مثل UTF-8)، فشرده‌سازی و رمزنگاری داده‌ها."},
        {de:"Aufbau der MAC-Adresstabelle und Trennung von Kollisionsdomänen durch einen Switch.", fa:"ساخت جدول MAC و جداسازی حوزه‌های برخورد توسط سوئیچ."}
      ], ans:2,
      deExp:"OSI-Schicht 6 (Darstellung / Presentation): Übersetzt Daten in ein einheitliches Format — inkl. Zeichensätze, Komprimierung (z. B. ZIP/JPEG) und Verschlüsselung (TLS/SSL).",
      faExp:"هر وقت در سوال کلمات <strong>Verschlüsselung (رمزنگاری)</strong>، <strong>Komprimierung (فشرده‌سازی)</strong> یا <strong>Datenformat/Zeichensatz</strong> دیدی، مستقیم بزن لایه <strong>۶ (Darstellung / Präsentation)</strong>!",
      trapNote:"در مدل ۴ لایه TCP/IP، لایه‌های ۵، ۶ و ۷ هر سه داخل <strong>Anwendungsschicht</strong> ادغام شده‌اند.",
      hook:"لایه ۶ (Darstellung) = فرمت + فشرده‌سازی + رمزنگاری!" },

    // ==================== TOPIC 4: IPv4, Binär & UND-Verknüpfung (lf3_25 .. lf3_32) ====================
    { id:"lf3_25", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung",
      deQ:"Wie ist eine IPv4-Adresse aufgebaut und wie lautet ihre übliche Schreibweise für Menschen?",
      faQ:"ساختار دقیق یک آدرس IPv4 چطور است و روش رایج نوشتن آن برای انسان چه نام دارد؟",
      options:[
        {de:"32 Bit aufgeteilt in 4 Oktette zu je 8 Bit (Werte 0–255), dargestellt in Dezimal-Punkt-Schreibweise (z. B. 192.168.100.1).", fa:"۳۲ بیت تقسیم‌شده به ۴ اکتت ۸ بیتی (مقادیر ۰ تا ۲۵۵) که به صورت Dezimal-Punkt-Schreibweise نوشته می‌شود."},
        {de:"48 Bit aufgeteilt in 6 Hexadezimal-Paare mit Doppelpunkten (z. B. AA:BB:CC:11:22:33).", fa:"۴۸ بیت در ۶ جفت هگزادسیمال با دو نقطه (این آدرس MAC است!)."},
        {de:"128 Bit aufgeteilt in 8 Blöcke à 16 Bit in hexadezimaler Schreibweise.", fa:"۱۲۸ بیت در ۸ بلوک ۱۶ بیتی هگزادسیمال (این آدرس IPv6 است!)."},
        {de:"64 Bit aufgeteilt in 4 Oktette zu je 16 Bit mit Werten von 0 bis 1024.", fa:"۶۴ بیت در ۴ اکتت ۱۶ بیتی تا عدد ۱۰۲۴."}
      ], ans:0,
      deExp:"IPv4 = 32 Bit = 4 Oktette à 8 Bit (je 0..255), Dezimal-Punkt-Schreibweise. (48 Bit = MAC-Adresse; 128 Bit = IPv6-Adresse!)",
      faExp:"این سه عدد را مثل ساعت حفظ کن: <strong>IPv4 = ۳۲ بیت (۴ اکتت ۸ بیتی)</strong> | <strong>MAC = ۴۸ بیت</strong> | <strong>IPv6 = ۱۲۸ بیت</strong>.",
      trapNote:"گزینه ۲ ساختار MAC و گزینه ۳ ساختار IPv6 است — تله استاندارد سوالات پایه!",
      hook:"IPv4 = 32 Bit (4×8 Bit, Dezimal-Punkt) | MAC = 48 Bit | IPv6 = 128 Bit!" },

    { id:"lf3_26", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung",
      deQ:"Wie lautet die korrekte 8-Bit-Binärdarstellung (Dualsystem, Basis 2) der Dezimalzahl 192₁₀?",
      faQ:"نمایش دودویی ۸ بیتی صحیح عدد دهدهی 192 در مبنای ۲ کدام است؟",
      deTable:{ headers:["Stellenwert","128","64","32","16","8","4","2","1"], rows:[["Dual (2ⁿ)","2⁷","2⁶","2⁵","2⁴","2³","2²","2¹","2⁰"]] },
      options:[
        {de:"1010 1000₂", fa:"1010 1000₂ (= 128 + 32 + 8 = 168)"},
        {de:"1100 0000₂", fa:"1100 0000₂ (= 128 + 64 = 192)"},
        {de:"1110 0000₂", fa:"1110 0000₂ (= 128 + 64 + 32 = 224)"},
        {de:"1100 0001₂", fa:"1100 0001₂ (= 128 + 64 + 1 = 193)"}
      ], ans:1,
      deExp:"192₁₀ = 128 + 64 → Bit 7 (128) = 1, Bit 6 (64) = 1, alle übrigen 6 Bits = 0 → 1100 0000₂.",
      faExp:"از چپ می‌شماریم: ۱۲۸ + ۶۴ = <strong>۱۹۲</strong>! پس فقط دو بیت اول ۱ هستند و بقیه ۶ بیت ۰ می‌شوند: <code>1100 0000₂</code>.",
      trapNote:"حواست به گزینه ۴ (<code>1100 0001</code>) باشد — آن بیت ۱ آخر عدد را فرد و برابر ۱۹۳ می‌کند!",
      hook:"192 = 128 + 64 = 1100 0000₂ | 168 = 1010 1000₂ | 255 = 1111 1111₂!" },

    { id:"lf3_27", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung",
      deQ:"Welcher Dezimalwert entspricht dem 8-Bit-Binäroktett 1010 1000₂ (häufig das 2. Oktett privater Heimnetze)?",
      faQ:"عدد دودویی ۸ بیتی 1010 1000₂ (اکتت دوم پرکاربرد در شبکه‌های خانگی) برابر کدام عدد دهدهی است؟",
      options:[
        {de:"160₁₀", fa:"۱۶۰ (فقط 128 + 32)"},
        {de:"172₁₀", fa:"۱۷۲ (128 + 32 + 8 + 4)"},
        {de:"168₁₀", fa:"۱۶۸ (128 + 32 + 8)"},
        {de:"192₁₀", fa:"۱۹۲ (128 + 64)"}
      ], ans:2,
      deExp:"1010 1000₂ = 1·128 + 0·64 + 1·32 + 0·16 + 1·8 + 0·4 + 0·2 + 0·1 = 128 + 32 + 8 = 168₁₀.",
      faExp:"جایگاه‌های دارای رقم ۱ در <code>1010 1000</code> عبارتند از ۱۲۸، ۳۲ و ۸ که جمعشان می‌شود <strong>۱۶۸</strong> (همان ۱۶۸ در <code>192.168.x.x</code>!).",
      trapNote:"اگر بیت ۴ هم ۱ بود می‌شد ۱۷۲ (<code>1010 1100₂</code>) — حتماً جایگاه‌ها را یکی‌یکی از چپ روی جدول 128..1 بگذار!",
      hook:"1010 1000₂ = 128 + 32 + 8 = 168!" },

    { id:"lf3_28", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung",
      deQ:"Wofür steht die CIDR-Kurzschreibweise „/24“ bei einer IPv4-Adresse (z. B. 192.168.100.1/24)?",
      faQ:"نماد CIDR برابر «/24» در کنار یک آدرس IPv4 (مثل 192.168.100.1/24) دقیقاً به چه معناست؟",
      options:[
        {de:"Die Subnetzmaske besteht aus 24 führenden Einsen und 8 Nullen → 255.255.255.0 (Standardmaske Klasse C; 24 Bit Netzanteil, 8 Bit Hostanteil).", fa:"سابنت‌ماسک شامل ۲۴ عدد یک پشت سر هم و ۸ عدد صفر است ← 255.255.255.0 (ماسک کلاس C؛ ۲۴ بیت شبکه، ۸ بیت هاست)."},
        {de:"In diesem Subnetz dürfen maximal 24 Hosts gleichzeitig mit dem Router verbunden sein.", fa:"در این شبکه حداکثر ۲۴ هاست می‌توانند همزمان به روتر وصل شوند."},
        {de:"Die Subnetzmaske lautet 255.255.0.0 und teilt die Adresse in 24 Bit Hostanteil und 8 Bit Netzanteil.", fa:"ماسک برابر 255.255.0.0 است و ۲۴ بیت هاست و ۸ بیت شبکه دارد."},
        {de:"Die IP-Adresse wird alle 24 Stunden vom DHCP-Server automatisch neu vergeben.", fa:"آدرس IP هر ۲۴ ساعت یک‌بار توسط DHCP عوض می‌شود."}
      ], ans:0,
      deExp:"/24 = 24×„1“ + 8×„0“ = 11111111.11111111.11111111.00000000₂ = 255.255.255.0 (Klasse C Standardmaske). Damit bleiben 2⁸ − 2 = 254 nutzbare Host-Adressen.",
      faExp:"عدد بعد از اسلش همیشه تعداد <strong>بیت‌های ۱ در Subnetzmaske (یعنی طول Netzanteil)</strong> را نشان می‌دهد؛ پس <code>/24</code> یعنی ۳ اکتت اول کامل ۱ هستند = <code>255.255.255.0</code>.",
      trapNote:"گزینه ۲ یک تله خیلی رایج است: <code>/24</code> تعداد هاست نیست، بلکه تعداد بیت‌های شبکه در ماسک است!",
      hook:"/24 = ۲۴ تا «۱» در ماسک = 255.255.255.0 (کلاس C، ۲۵۴ هاست قابل استفاده)!" },

    { id:"lf3_29", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung",
      deQ:"Welche logische Operation wird bitweise zwischen IPv4-Adresse und Subnetzmaske angewendet, um die Netz-ID (Netzadresse) zu ermitteln – und wie lautet ihre Wahrheitstabelle?",
      faQ:"برای به دست آوردن آدرس شبکه (Netz-ID) چه عملگر منطقی بیت‌به‌بیت بین IPv4 و Subnetzmaske اعمال می‌شود و جدول درستی آن چیست؟",
      deTable:{ headers:["A","B","UND (∧ / ·)","ODER (∨ / +)"], rows:[["0","0","0","0"],["0","1","0","1"],["1","0","0","1"],["1","1","1","1"]] },
      options:[
        {de:"Bitweises ODER (∨ / +): Ergebnis ist 1, sobald mindestens ein Bit 1 ist.", fa:"عملگر بیتی ODER: به محض اینکه یکی از بیت‌ها ۱ باشد نتیجه ۱ می‌شود."},
        {de:"Bitweises XOR: Ergebnis ist nur dann 1, wenn beide Bits unterschiedlich sind.", fa:"عملگر بیتی XOR: فقط وقتی دو بیت متفاوت باشند نتیجه ۱ می‌شود."},
        {de:"Bitweises UND (∧ / ·): Ergebnis ist ausschließlich dann 1, wenn beide Bits 1 sind (1 ∧ 1 = 1, sonst 0).", fa:"عملگر بیتی UND (∧ / ·): نتیجه فقط و فقط زمانی ۱ است که هر دو بیت ۱ باشند (1 ∧ 1 = 1 و بقیه حالات 0)."},
        {de:"Bitweise Negation (NICHT): Jedes Bit der IP-Adresse wird einfach umgekehrt.", fa:"نقیض بیتی (NOT): همه بیت‌های IP برعکس می‌شوند."}
      ], ans:2,
      deExp:"Netz-ID = IP-Adresse ∧ Subnetzmaske (bitweises UND / · / ∧). Nur 1 ∧ 1 = 1! Überall wo die Maske 1 ist, bleibt der Netzanteil erhalten; wo die Maske 0 ist, wird der Hostanteil auf 0 gesetzt.",
      faExp:"از جدول درستی بالا ببین: <strong>UND (· / ∧)</strong> سخت‌گیر است و فقط در حالت <code>1 ∧ 1</code> خروجی <code>1</code> می‌دهد؛ در مقابل <strong>ODER (+ / ∨)</strong> فقط در <code>0 ∨ 0</code> صفر می‌دهد.",
      trapNote:"حواست باشد اگر به اشتباه ODER بزنی، بخش 1های ماسک همه را 1 (255) می‌کند و اصلاً Netz-ID درنمی‌آید!",
      hook:"Netz-ID = IP ∧ Subnetzmaske (UND: فقط 1 ∧ 1 = 1)!" },

    { id:"lf3_30", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung",
      deQ:"Welche zwei Bedingungen müssen gleichzeitig erfüllt sein, damit zwei Clients (z. B. PC 1 und PC 2) fehlerfrei im SELBEN IPv4-Netz direkt miteinander kommunizieren können?",
      faQ:"کدام دو شرط باید همزمان برقرار باشند تا دو کلاینت بدون خطا در «یک شبکه IPv4 مشترک» مستقیم با هم ارتباط بگیرند؟",
      options:[
        {de:"Der Netzanteil muss gleich (=) sein UND der Hostanteil muss ebenfalls gleich (=) sein.", fa:"هم بخش شبکه برابر (=) باشد و هم بخش هاست برابر (=) باشد."},
        {de:"Der Netzanteil muss ungleich (≠) sein UND der Hostanteil muss gleich (=) sein.", fa:"بخش شبکه نابرابر (≠) و بخش هاست برابر (=) باشد."},
        {de:"Der Netzanteil muss gleich (=) sein UND der Hostanteil muss ungleich (≠ / != / <>) sein (bei gleicher Subnetzmaske).", fa:"بخش شبکه برابر (=) باشد و بخش هاست نابرابر (≠ / != / <>) باشد (با سابنت‌ماسک یکسان)."},
        {de:"Beide Clients müssen lediglich dieselbe MAC-Adresse besitzen; Netz- und Hostanteil spielen keine Rolle.", fa:"فقط کافی است MAC یکسان داشته باشند و IP مهم نیست."}
      ], ans:2,
      deExp:"Tafelbild-Regel „Selbes Netz“: Netzanteil muss gleich (=) sein, damit beide im selben Subnetz liegen, UND Hostanteil muss ungleich (≠ / != / <>) sein, sonst entsteht ein IP-Adresskonflikt!",
      faExp:"عیناً قاعده تخته‌سیاه کلاس! هر دو باید آدرس خیابانشان یکی باشد (<strong>Netzanteil =</strong>)، ولی پلاک خانه‌شان حتماً متفاوت باشد (<strong>Hostanteil ≠</strong>)!",
      trapNote:"گزینه ۱ تله کلاسیک است: اگر هر دو بخش مساوی باشند یعنی هر دو سیستم دقیقاً یک IP دارند ← <strong>IP-Konflikt</strong>!",
      hook:"هم‌شبکه سالم: Netzanteil = (برابر) و Hostanteil ≠ (نابرابر)!" },

    { id:"lf3_31", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung",
      deQ:"[Rechenaufgabe] Gegeben sind PC A (192.168.10.25 / 255.255.255.0) und PC B (192.168.10.140 / 255.255.255.0). Wie lautet die gemeinsame Netz-ID und befinden sich beide im selben Netz?",
      faQ:"[مسئله محاسباتی] برای PC A (192.168.10.25) و PC B (192.168.10.140) با ماسک 255.255.255.0، آدرس شبکه (Netz-ID) چیست و آیا در یک شبکه هستند؟",
      options:[
        {de:"Netz-ID = 192.168.10.0 → Ja, beide sind im selben Netz (Netzanteil 192.168.10 ist gleich, Hostanteil 25 ≠ 140).", fa:"Netz-ID = 192.168.10.0 ← بله، در یک شبکه‌اند (بخش شبکه برابر و بخش هاست ۲۵ ≠ ۱۴۰)."},
        {de:"Netz-ID = 192.168.0.0 → Nein, weil 25 unter 128 liegt und 140 über 128.", fa:"Netz-ID = 192.168.0.0 ← خیر، چون ۲۵ زیر ۱۲۸ و ۱۴۰ بالای ۱۲۸ است."},
        {de:"Netz-ID = 192.168.10.255 → Ja, beide sind im selben Netz.", fa:"Netz-ID = 192.168.10.255 ← بله (این آدرس Broadcast است نه Netz-ID!)."},
        {de:"Netz-ID = 255.255.255.0 → Nein, sie benötigen zwingend einen Router zur Kommunikation.", fa:"Netz-ID = 255.255.255.0 ← خیر، حتماً روتر می‌خواهند."}
      ], ans:0,
      deExp:"192.168.10.25 ∧ 255.255.255.0 = 192.168.10.0 | 192.168.10.140 ∧ 255.255.255.0 = 192.168.10.0 → Netzanteil identisch (=), Hostanteil 25 ≠ 140 → selbes Netz!",
      faExp:"چون ماسک <code>255.255.255.0</code> (/24) است، ۳ اکتت اول حفظ و اکتت چهارم صفر می‌شود: هر دو Netz-ID برابر <code>192.168.10.0</code> دارند و هاست ۲۵ ≠ ۱۴۰ است ← پس در یک شبکه‌اند!",
      trapNote:"گزینه ۲ تله ماسک <code>/25</code> (<code>255.255.255.128</code>) است! همیشه اول خودِ Subnetzmaske داده‌شده در سوال را دقیق بخوان.",
      hook:"با /24 (255.255.255.0) فقط اکتت ۴ صفر میشه برای Netz-ID!" },

    { id:"lf3_32", tier:2, topic:"4. IPv4, Binär & UND-Verknüpfung",
      deQ:"[Rechenaufgabe UND] Berechnen Sie die Netz-ID für die IPv4-Adresse 192.168.10.195 mit der Subnetzmaske 255.255.255.192 (/26)!",
      faQ:"[محاسبه دقیق UND] آدرس شبکه (Netz-ID) برای IP برابر 192.168.10.195 با سابنت‌ماسک 255.255.255.192 (/26) چند است؟",
      deTable:{ headers:["Oktett 4","128","64","32","16","8","4","2","1","Dezimal"], rows:[["IP (.195)","1","1","0","0","0","0","1","1","195"],["Maske (.192)","1","1","0","0","0","0","0","0","192"],["UND (∧)","1","1","0","0","0","0","0","0","?"]] },
      options:[
        {de:"192.168.10.0", fa:"192.168.10.0"},
        {de:"192.168.10.128", fa:"192.168.10.128"},
        {de:"192.168.10.192", fa:"192.168.10.192"},
        {de:"192.168.10.195", fa:"192.168.10.195"}
      ], ans:2,
      deExp:"Oktett 4: 195 = 1100 0011₂ UND 192 = 1100 0000₂ ergibt 1100 0000₂ = 192₁₀ → Netz-ID = 192.168.10.192!",
      faExp:"از جدول بالا خیلی شفاف می‌بینی: در اکتت چهارم <code>1100 0011 ∧ 1100 0000 = 1100 0000 = 192</code>! پس آدرس شبکه برابر <strong>192.168.10.192</strong> است.",
      trapNote:"فقط وقتی اکتت چهارم ماسک 0 باشد Netz-ID به <code>.0</code> ختم می‌شود؛ اینجا ماسک <code>.192</code> است پس باید بیت‌به‌بیت UND بزنی!",
      hook:"وقتی اکتت ماسک بین 0 و 255 بود ← فقط همان اکتت را باینری کن و UND بزن!" },

    // ==================== TOPIC 5: Hub/Switch, ARP, MAC, ICMP & RJ45 (lf3_33 .. lf3_40) ====================
    { id:"lf3_33", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45",
      deQ:"Worin liegt der grundlegende technische Unterschied zwischen einem Hub (Layer 1) und einem Switch (Layer 2)?",
      faQ:"تفاوت فنی بنیادین بین یک Hub (لایه ۱) و یک Switch (لایه ۲) چیست؟",
      options:[
        {de:"Ein Hub sendet jedes Signal an alle Ports (1 Kollisionsdomäne, Halbduplex); ein Switch lernt Quell-MACs pro Port in einer MAC-Adresstabelle, leitet Frames gezielt weiter (Unicast) und trennt Kollisionsdomänen (Vollduplex).", fa:"هاب هر سیگنال را به همه پورت‌ها می‌فرستد (۱ حوزه برخورد، نیمه‌دوطرفه)؛ سوئیچ MAC مبدأ هر پورت را در جدول MAC یاد می‌گیرد، فریم را هدفمند به مقصد می‌فرستد و حوزه‌های برخورد را جدا می‌کند (تمام‌دوطرفه)."},
        {de:"Ein Hub arbeitet auf Layer 3 mit IP-Routingtabellen, während ein Switch auf Layer 1 lediglich elektrische Signale verstärkt.", fa:"هاب روی لایه ۳ مسیریابی IP می‌کند و سوئیچ روی لایه ۱ فقط سیگنال را تقویت می‌کند (کاملاً برعکس!)."},
        {de:"Ein Switch erzeugt absichtlich eine gemeinsame Kollisionsdomäne für alle Ports, während ein Hub jeden Port im Vollduplex-Modus trennt.", fa:"سوئیچ یک حوزه برخورد مشترک می‌سازد و هاب پورت‌ها را تمام‌دوطرفه جدا می‌کند."},
        {de:"Hub und Switch sind technisch identisch; der Begriff „Switch“ wird lediglich für Geräte mit mehr als 24 Ports verwendet.", fa:"هاب و سوئیچ از نظر فنی یکی هستند و فقط از ۲۴ پورت به بالا سوئیچ نامیده می‌شوند."}
      ], ans:0,
      deExp:"Hub = OSI Layer 1, Multiport-Repeater, 1 Kollisionsdomäne, Halbduplex, flutet alle Ports. Switch = OSI Layer 2, MAC-Adresstabelle (CAM-Table), gezielte Unicast-Weiterleitung, je Port eine eigene Kollisionsdomäne, Vollduplex.",
      faExp:"این تفاوت یکی از ستون‌های اصلی LF03 است: هاب روی <strong>لایه ۱</strong> کورکورانه به همه پورت‌ها پخش می‌کند؛ سوئیچ روی <strong>لایه ۲</strong> هوشمندانه با <strong>MAC-Adresstabelle</strong> به پورت دقیق مقصد می‌فرستد.",
      trapNote:"حواست به لایه باشد: Hub = Layer 1 | Switch = Layer 2 | Router = Layer 3!",
      hook:"Hub = L1 + به همه + ۱ حوزه برخورد | Switch = L2 + جدول MAC + Unicast + Vollduplex!" },

    { id:"lf3_34", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45",
      deQ:"Wie lernt ein Layer-2-Switch die Einträge für seine MAC-Adresstabelle (CAM-Table)?",
      faQ:"یک سوئیچ لایه ۲ چطور ورودی‌های جدول آدرس MAC خودش (MAC-Adresstabelle / CAM-Table) را یاد می‌گیرد؟",
      options:[
        {de:"Er liest beim Eintreffen eines Frames die Ziel-IP-Adresse aus dem IP-Header und speichert sie mit dem Zielport.", fa:"از روی IP مقصد در هدر لایه ۳ یاد می‌گیرد."},
        {de:"Er liest beim Eintreffen eines Frames die Quell-MAC-Adresse (Source MAC) aus und speichert sie zusammen mit dem Eingangsport.", fa:"هنگام ورود هر Frame، آدرس MAC مبدأ (Quell-MAC) را می‌خواند و همراه با شماره پورت ورودی ذخیره می‌کند."},
        {de:"Er fragt nach dem Einschalten einmalig den DNS-Server nach allen MAC-Adressen im Gebäude.", fa:"بعد از روشن شدن یک‌بار از سرور DNS لیست همه MACها را می‌پرسد."},
        {de:"Alle MAC-Adressen müssen vor Inbetriebnahme zwingend manuell vom Administrator eingetippt werden.", fa:"ادمین باید همه MACها را دستی وارد کند."}
      ], ans:1,
      deExp:"Switch-Lernprozess: Eingehender Frame → Switch prüft die QUELL-MAC-Adresse und trägt „Eingangsport | Quell-MAC“ in seine MAC-Adresstabelle ein. Für die Weiterleitung schlägt er anschließend die ZIEL-MAC nach!",
      faExp:"تله ظریف ولی عالی! یادگیری سوئیچ همیشه از روی <strong>Quell-MAC (مبدأ)</strong> بسته ورودی انجام می‌شود، و تصمیم ارسال (Forwarding) از روی <strong>Ziel-MAC (مقصد)</strong>!",
      trapNote:"اگر هدف (Ziel-MAC) هنوز در جدول سوئیچ نباشد، سوئیچ آن Frame را به همه پورت‌ها به جز پورت ورودی Flood می‌کند.",
      hook:"سوئیچ: یادگیری از Quell-MAC + پورت ورودی | ارسال بر اساس Ziel-MAC!" },

    { id:"lf3_35", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45",
      deQ:"[Prüfungsfalle ARP vs. MAC-Tabelle] Welche Aussage grenzt die ARP-Tabelle korrekt von der MAC-Adresstabelle eines Layer-2-Switches ab?",
      faQ:"[تله طلایی امتحان] کدام گزینه جدول ARP را به‌درستی از جدول MAC یک سوئیچ لایه ۲ تفکیک می‌کند؟",
      deTable:{ headers:["Tabelle","Typischer Inhalt","Geführt auf"], rows:[["ARP-Tabelle (arp -a)","IPv4-Adresse | MAC-Adresse | Type","Endgeräte (PC/Server) & Router"],["MAC-Adresstabelle (CAM)","Switch-Port | MAC-Adresse","Layer-2-Switch"]] },
      options:[
        {de:"Endgeräte (PCs) und Router führen die ARP-Tabelle (Zuordnung IP ↔ MAC, einsehbar per „arp -a“); ein reiner Layer-2-Switch arbeitet primär mit seiner MAC-Adresstabelle (Port ↔ MAC).", fa:"دستگاه‌های پایانی (PC) و روترها جدول ARP (تطبیق IP ↔ MAC، قابل مشاهده با arp -a) را نگه می‌دارند؛ اما یک سوئیچ لایه ۲ اساساً با جدول MAC (Port ↔ MAC) کار می‌کند."},
        {de:"Ausschließlich Layer-2-Switches besitzen eine ARP-Tabelle, während Windows-PCs lediglich eine Port-MAC-Tabelle verwalten.", fa:"فقط سوئیچ‌های لایه ۲ جدول ARP دارند و کامپیوترهای ویندوزی فقط جدول Port-MAC دارند (کاملاً برعکس!)."},
        {de:"ARP-Tabelle und MAC-Adresstabelle sind lediglich zwei verschiedene Namen für exakt dieselbe Tabelle auf jedem Switch.", fa:"جدول ARP و جدول MAC دو اسم مختلف برای دقیقاً یک جدول واحد روی سوئیچ هستند."},
        {de:"Die ARP-Tabelle übersetzt Domainnamen (z. B. www.example.de) in IPv4-Adressen und läuft ausschließlich auf DNS-Servern.", fa:"جدول ARP نام دامنه را به IP تبدیل می‌کند و فقط روی DNS است."}
      ], ans:0,
      deExp:"Präzise Abgrenzung: ARP-Tabelle (IP | MAC | Type) = auf Endgeräten (PCs, Servern) und Routern (Befehl: arp -a). MAC-Adresstabelle / CAM-Table (Port | MAC) = auf dem Layer-2-Switch!",
      faExp:"نگاه به جدول بالا همه چیز را یک‌عمر در ذهنت قفل می‌کند: <strong>PC/Router = ARP-Tabelle (IP ↔ MAC)</strong> | <strong>Layer-2-Switch = MAC-Adresstabelle (Port ↔ MAC)</strong>!",
      trapNote:"این دقیقاً همان تفکیکی است که بسیاری از دانش‌آموزان سر جلسه اشتباه می‌گیرند — گزینه ۳ را هرگز نزن!",
      hook:"Endgerät (arp -a) = IP↔MAC (ARP) | L2-Switch = Port↔MAC (CAM/MAC-Tabelle)!" },

    { id:"lf3_36", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45",
      deQ:"Wie läuft eine ARP-Auflösung im lokalen Netzwerk ab, wenn Client A die IPv4-Adresse von Client B kennt, aber dessen MAC-Adresse noch nicht in seinem ARP-Cache steht?",
      faQ:"وقتی کلاینت A آدرس IPv4 کلاینت B را می‌داند ولی MAC او هنوز در ARP-Cache نیست، فرآیند ARP در شبکه محلی چطور اجرا می‌شود؟",
      options:[
        {de:"Client A sendet einen ARP-Request als Unicast direkt an die MAC-Adresse von Client B; Client B antwortet per Broadcast.", fa:"کلاینت A درخواست را Unicast به MAC کلاینت B می‌فرستد و B به صورت Broadcast جواب می‌دهد."},
        {de:"Client A sendet einen ARP-Request als Broadcast (FF:FF:FF:FF:FF:FF) an alle im LAN; nur Client B antwortet mit einem ARP-Reply als Unicast mit seiner MAC-Adresse.", fa:"کلاینت A یک ARP-Request را به صورت Broadcast (FF:FF:FF:FF:FF:FF) به همه در LAN می‌فرستد؛ فقط کلاینت B با یک ARP-Reply به صورت Unicast همراه با MAC خود جواب می‌دهد."},
        {de:"Client A fragt zuerst einen externen DNS-Server im Internet nach der MAC-Adresse von Client B.", fa:"کلاینت A اول از یک سرور DNS در اینترنت MAC کلاینت B را می‌پرسد."},
        {de:"Client A nutzt das Protokoll ICMP (ping 127.0.0.1), um die MAC-Adresse von Client B zu berechnen.", fa:"کلاینت A با ping 127.0.0.1 آدرس MAC کلاینت B را محاسبه می‌کند."}
      ], ans:1,
      deExp:"ARP (Address Resolution Protocol): Bekannte IPv4 → unbekannte MAC. 1. ARP-Request = Broadcast (FF:FF:FF:FF:FF:FF) an alle im Subnetz. 2. ARP-Reply = Unicast nur vom gesuchten Zielhost zurück an den Absender.",
      faExp:"چون کلاینت A هنوز MAC کلاینت B را نمی‌داند، مجبور است فریاد بزند (<strong>Request = Broadcast</strong> به <code>FF:FF:FF:FF:FF:FF</code>)؛ اما کلاینت B هم IP و هم MAC کلاینت A را از داخل همان درخواست خوانده، پس خصوصی جواب می‌دهد (<strong>Reply = Unicast</strong>)!",
      trapNote:"گزینه ۱ دقیقاً Broadcast و Unicast را جابه‌جا کرده است!",
      hook:"ARP: Request = Broadcast (FF:FF:FF:FF:FF:FF) → Reply = Unicast!" },

    { id:"lf3_37", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45",
      deQ:"[Prüfungsfalle 100BASE-TX] Welche vier Pins eines RJ45-Steckers werden bei Fast Ethernet (100BASE-TX) für Senden (TX) und Empfangen (RX) verwendet?",
      faQ:"[تله معروف 100BASE-TX] کدام ۴ پین سوکت RJ45 در Fast Ethernet (100BASE-TX) برای ارسال (TX) و دریافت (RX) استفاده می‌شوند؟",
      options:[
        {de:"Pin 1 (TX+), Pin 2 (TX-), Pin 3 (RX+) und Pin 4 (RX-).", fa:"پین ۱، ۲، ۳ و ۴ (تله کلاسیک Pin 4!)."},
        {de:"Pin 1 (TX+), Pin 2 (TX-), Pin 3 (RX+) und Pin 6 (RX-).", fa:"پین ۱ (TX+)، پین ۲ (TX-)، پین ۳ (RX+) و پین ۶ (RX-)."},
        {de:"Pin 4 (TX+), Pin 5 (TX-), Pin 7 (RX+) und Pin 8 (RX-).", fa:"پین‌های ۴، ۵، ۷ و ۸ (این ۴ پین در 100BASE-TX اصلاً استفاده نمی‌شوند!)."},
        {de:"Bei 100BASE-TX werden zwingend alle 8 Pins gleichzeitig für 100 Mbit/s benötigt.", fa:"در 100BASE-TX هر ۸ پین همزمان برای ۱۰۰ مگابیت لازمند."}
      ], ans:1,
      deExp:"100BASE-TX Pinbelegung (RJ45): TX+ = Pin 1, TX- = Pin 2, RX+ = Pin 3, RX- = Pin 6! (Pins 4, 5, 7, 8 sind bei 100 Mbit/s ungenutzt; erst ab Gigabit Ethernet 1000BASE-T werden alle 8 Adern genutzt.)",
      faExp:"حواست صددرصد به <strong>Pin 6</strong> باشد! در استاندارد T568A/B جفت وسط (پین ۴ و ۵) بین پین ۳ و ۶ قرار گرفته (میراث خطوط تلفن)، به همین دلیل RX- روی <strong>پین ۶</strong> است نه پین ۴!",
      trapNote:"گزینه ۱ مشهورترین تله کل درس LF03 است — هرگز 1-2-3-4 نزن! فقط <strong>1-2-3-6</strong>!",
      hook:"100BASE-TX = 1-2-3-6 (TX+ = 1, TX- = 2 | RX+ = 3, RX- = 6 — نه پین ۴)!" },

    { id:"lf3_38", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45",
      deQ:"Wann wird klassisch ein Straight-Through-Kabel (1:1) und wann ein Crossover-Kabel (gekreuzt: 1↔3, 2↔6) eingesetzt – und welche moderne Technik automatisiert dies heute?",
      faQ:"در حالت کلاسیک چه زمانی از کابل Straight-Through (۱:۱) و چه زمانی از Crossover (متقاطع ۱↔۳، ۲↔۶) استفاده می‌شود و چه فناوری مدرنی امروز این را خودکار کرده است؟",
      options:[
        {de:"Straight-Through (1:1) für gleiche Geräte (PC ↔ PC), Crossover für ungleiche Geräte (PC ↔ Switch); automatisiert durch ARP.", fa:"مستقیم برای همسان‌ها و کراس برای ناهمسان‌ها؛ خودکارسازی با ARP (برعکس!)."},
        {de:"Straight-Through (1:1) für ungleiche Geräte (z. B. PC ↔ Switch/Hub), Crossover (1↔3, 2↔6) für gleiche Geräte (z. B. PC ↔ PC, Switch ↔ Switch); heute meist automatisch durch Auto-MDI-X.", fa:"Straight-Through (۱:۱) برای دستگاه‌های ناهمسان (PC ↔ Switch/Hub) و Crossover (۱↔۳، ۲↔۶) برای دستگاه‌های همسان (PC ↔ PC، Switch ↔ Switch)؛ امروز معمولاً خودکار با Auto-MDI-X."},
        {de:"Straight-Through funktioniert nur bei 10 Mbit/s, Crossover zwingend ab 1000 Mbit/s; automatisiert durch DHCP.", fa:"مستقیم فقط برای ۱۰ مگابیت و کراس برای گیگابیت؛ خودکار با DHCP."},
        {de:"Beide Kabeltypen sind nur für BNC-Koaxialnetze relevant und werden bei RJ45 nicht unterschieden.", fa:"هر دو فقط برای کابل BNC هستند و در RJ45 فرقی ندارند."}
      ], ans:1,
      deExp:"Klassische Kabelregel: Ungleiche Geräte (PC ↔ Switch/Hub) = Straight-Through (1:1). Gleiche Geräte (PC ↔ PC, Switch ↔ Switch) = Crossover (Adernpaare 1↔3 und 2↔6 gekreuzt, damit TX auf RX trifft). Heute übernimmt Auto-MDI-X die automatische Anpassung.",
      faExp:"منطقش خیلی ساده است: دو دستگاه همسان (مثل دو PC) هر دو روی پین ۱ و ۲ ارسال (TX) می‌کنند؛ پس باید سیم‌ها ضربدری (۱↔۳ و ۲↔۶) شوند تا ارسال یکی به دریافت (RX) دیگری وصل شود! امروزه <strong>Auto-MDI-X</strong> خودش پورت را تنظیم می‌کند.",
      trapNote:"تله گزینه ۱ دقیقاً جای «همسان» و «ناهمسان» را برعکس نوشته است.",
      hook:"ناهمسان (PC↔Switch) = 1:1 Straight-Through | همسان (PC↔PC) = Crossover (1↔3, 2↔6) | مدرن = Auto-MDI-X!" },

    { id:"lf3_39", tier:2, topic:"5. Hub/Switch, ARP, ICMP & RJ45",
      deQ:"Was zeigen die drei typischen Status-LEDs „LNK“, „ACT“ und „100 TX“ an einer Netzwerkkarte (NIC) bzw. einem Switch-Port an?",
      faQ:"سه چراغ وضعیت رایج «LNK»، «ACT» و «100 TX» روی کارت شبکه (NIC) یا پورت سوئیچ دقیقاً چه چیزی را نشان می‌دهند؟",
      options:[
        {de:"LNK = aktive physische Verbindung (Link), ACT = aktueller Datenverkehr (Aktivität/Blinken), 100 TX = Verbindung mit 100 Mbit/s (Fast Ethernet).", fa:"LNK = برقراری اتصال فیزیکی (Link)، ACT = تبادل داده و فعالیت (چشمک‌زن)، 100 TX = سرعت اتصال ۱۰۰ مگابیت بر ثانیه."},
        {de:"LNK = Lizenzfehler, ACT = aktive Firewall-Sperre, 100 TX = maximal 100 Meter Kabellänge überschritten.", fa:"LNK = خطای لایسنس، ACT = مسدودسازی فایروال، 100 TX = رد شدن از ۱۰۰ متر کابل."},
        {de:"LNK = DHCP-Server aktiv, ACT = APIPA-Modus eingeschaltet, 100 TX = 100 angeschlossene Clients.", fa:"LNK = فعال بودن DHCP، ACT = حالت APIPA، 100 TX = صد کلاینت متصل."},
        {de:"LNK = Stromversorgung des Monitors, ACT = CPU-Auslastung, 100 TX = Temperatur 100 °C.", fa:"LNK = برق مانیتور، ACT = مصرف CPU، 100 TX = دمای ۱۰۰ درجه."}
      ], ans:0,
      deExp:"NIC-LEDs: LNK (Link) leuchtet bei intakter physischer Schicht-1-Verbindung (Kabel/Port ok); ACT (Activity) blinkt bei Datenübertragung; 100 TX zeigt den 100-Mbit/s-Betrieb (100BASE-TX) an.",
      faExp:"در عیب‌یابی واقعی سر کار در شهرداری تریر هم اولین نگاه به همین چراغ‌هاست: اگر <strong>LNK خاموش</strong> بود یعنی کابل قطعه یا پورت سوئیچ خاموشه (مشکل لایه ۱)!",
      trapNote:"اگر LNK روشن است ولی ACT اصلاً چشمک نمی‌زند، اتصال فیزیکی برقرار است اما هیچ ترافیک داده‌ای رد و بدل نمی‌شود.",
      hook:"LNK = اتصال فیزیکی سالم | ACT = چشمک‌زدن ترافیک داده | 100 TX = سرعت 100 Mbit/s!" },

    { id:"lf3_40", tier:2, topic:"5. Hub/Switch, ARP, ICMP & RJ45",
      deQ:"Welcher Schicht ist das Protokoll ICMP zuzuordnen, wofür wird es eingesetzt – und was unterscheidet STP von UTP beim Kabeltester (T568B)?",
      faQ:"پروتکل ICMP متعلق به کدام لایه و برای چه کاری است — و در تستر کابل (T568B) تفاوت STP و UTP چطور دیده می‌شود؟",
      options:[
        {de:"ICMP arbeitet auf Schicht 2 zur MAC-Auflösung; beim Kabeltester leuchtet „G“ (Shield) nur bei UTP-Kabeln.", fa:"ICMP در لایه ۲ برای کشف MAC است و چراغ G فقط در کابل UTP روشن می‌شود."},
        {de:"ICMP arbeitet auf Schicht 3 (Vermittlung/Internet) als Diagnose- und Fehlermeldungsprotokoll (z. B. ping: Echo Request/Reply); beim Kabeltester zeigt „G“ (Ground/Shield) eine durchgehende Schirmung bei STP-Kabeln (bei UTP bleibt „G“ aus).", fa:"ICMP در لایه ۳ به عنوان پروتکل عیب‌یابی و خطا (مثل ping: Echo Request/Reply) کار می‌کند؛ در تستر کابل چراغ G (شیلد) وجود شیلد متصل در کابل STP را نشان می‌دهد (در UTP خاموش می‌ماند)."},
        {de:"ICMP arbeitet auf Schicht 4 als verschlüsseltes Dateiübertragungsprotokoll; STP bedeutet „Standard Twisted Pair“ ohne Schirmung.", fa:"ICMP در لایه ۴ برای انتقال فایل رمزنگاری‌شده است و STP یعنی بدون شیلد."},
        {de:"ICMP arbeitet auf Schicht 7 im Browser; UTP-Kabel dürfen ausschließlich mit historischen BNC- und AUI-Steckern betrieben werden.", fa:"ICMP در لایه ۷ مرورگر است و UTP فقط روی BNC و AUI کار می‌کند."}
      ], ans:1,
      deExp:"ICMP (Internet Control Message Protocol) = OSI-Schicht 3 / TCP/IP-Internetschicht (Diagnose: ping = Echo Request & Echo Reply). Kabeltester (T568B): 1–8 prüft Adern-Durchgang; „G“ (Ground/Shield) leuchtet bei geschirmten STP-Kabeln, bei ungeschirmten UTP-Kabeln bleibt „G“ aus.",
      faExp:"دو نکته امتحانی یکجا: ۱) <strong>ICMP = لایه ۳</strong> (پشت صحنه دستور <code>ping</code>)، ۲) <strong>STP = Shielded</strong> (شیلددار ← چراغ <code>G</code> تستر روشن می‌شود) در برابر <strong>UTP = Unshielded</strong> (بی‌شیلد ← <code>G</code> خاموش)!",
      trapNote:"حواست باشد: S در STP یعنی <strong>Shielded</strong> (شیلددار) و U در UTP یعنی <strong>Unshielded</strong> (بدون شیلد)!",
      hook:"ICMP = L3 (ping Echo Request/Reply) | STP = Shielded (G روشن) | UTP = Unshielded (G خاموش)!" },

    // ==================== TOPIC 6: APIPA, Home-Router/DHCP & 5 Testverfahren (lf3_41 .. lf3_48) ====================
    { id:"lf3_41", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren",
      deQ:"Ein Windows-Client erhält beim Prüfen mit „ipconfig“ die IPv4-Adresse 169.254.47.12, Subnetzmaske 255.255.0.0 und Standardgateway 0.0.0.0 (leer). Was ist passiert?",
      faQ:"یک کلاینت ویندوز هنگام اجرای دستور ipconfig آدرس 169.254.47.12، ماسک 255.255.0.0 و گیت‌وی 0.0.0.0 (خالی) نشان می‌دهد. دقیقاً چه اتفاقی افتاده است؟",
      options:[
        {de:"Der Client hat eine reguläre öffentliche IPv4-Adresse direkt vom Internetprovider (ISP) per PPPoE erhalten.", fa:"کلاینت یک آدرس عمومی واقعی از ISP گرفته است."},
        {de:"Es war kein DHCP-Server erreichbar; das Betriebssystem hat sich per APIPA (Zeroconf/IPAC) selbst eine lokale Adresse aus 169.254.1.0–169.254.254.255 zugewiesen (kein Routing/Internet).", fa:"هیچ DHCP-Server در دسترس نبوده؛ سیستم‌عامل با مکانیزم APIPA (Zeroconf/IPAC) به صورت خودکار یک آدرس محلی از بازه 169.254.1.0 تا 169.254.254.255 به خود داده (بدون روتینگ/اینترنت)."},
        {de:"Der Client befindet sich im Loopback-Modus (localhost), weil der TCP/IP-Stack defekt ist.", fa:"کلاینت در حالت Loopback است چون TCP/IP-Stack خراب شده."},
        {de:"Der Switch hat die MAC-Adresse des Clients gesperrt und ihm eine feste Klasse-C-Adresse zugewiesen.", fa:"سوئیچ آدرس MAC را قفل کرده و یک IP کلاس C داده است."}
      ], ans:1,
      deExp:"APIPA (Automatic Private IP Addressing / Zeroconf / IPAC): Kein DHCP-Server erreichbar → automatische Selbstzuweisung aus 169.254.1.0 – 169.254.254.255, Maske 255.255.0.0 (/16), kein Gateway (0.0.0.0) → nur lokal im Segment, kein Internet!",
      faExp:"به محض اینکه عدد <strong><code>169.254.x.x</code></strong> را در سوال دیدی، بلافاصله آژیر <strong>APIPA = نبود DHCP</strong> در ذهنت روشن شود! اینترنت قطع است چون Gateway ندارد.",
      trapNote:"حواست به بازه دقیق APIPA باشد: <code>169.254.1.0 – 169.254.254.255</code> با ماسک <code>255.255.0.0</code>!",
      hook:"169.254.x.x + 255.255.0.0 + Gateway 0.0.0.0 = APIPA (DHCP پیدا نشد → اینترنت قطع)!" },

    { id:"lf3_42", tier:2, topic:"6. APIPA, Router/DHCP & 5 Testverfahren",
      deQ:"Welche Aussage zum Verhalten eines Clients im APIPA-Modus (169.254.x.x) ist korrekt?",
      faQ:"کدام جمله درباره رفتار یک کلاینت در حالت APIPA (169.254.x.x) صحیح است؟",
      options:[
        {de:"Der Client kann lokal mit anderen APIPA-Clients im selben Netzsegment kommunizieren, hat aber kein Routing/Internet und sucht periodisch weiter nach einem DHCP-Server.", fa:"کلاینت می‌تواند به صورت محلی با سایر کلاینت‌های APIPA در همان سگمنت ارتباط بگیرد، اما روتینگ و اینترنت ندارد و به صورت دوره‌ای همچنان دنبال DHCP-Server می‌گردد."},
        {de:"Der Client kann überhaupt nicht mehr kommunizieren und bleibt bis zur kompletten Windows-Neuinstallation im APIPA-Modus.", fa:"کلاینت اصلاً نمی‌تواند با هیچ دستگاهی حرف بزند و تا نصب مجدد ویندوز در APIPA می‌ماند."},
        {de:"Der Client erreicht über die APIPA-Adresse problemlos das Internet, kann aber keine lokalen Drucker ansprechen.", fa:"با APIPA به اینترنت وصل می‌شود اما پرینتر محلی را نمی‌بیند (برعکس!)."},
        {de:"APIPA vergibt automatisch die Subnetzmaske 255.255.255.0 und trägt 169.254.0.1 als Internet-Gateway ein.", fa:"APIPA ماسک 255.255.255.0 و گیت‌وی 169.254.0.1 تنظیم می‌کند."}
      ], ans:0,
      deExp:"APIPA-Verhalten: Lokale Kommunikation im selben Segment mit anderen APIPA-Hosts möglich; KEIN Routing/Internet (Gateway 0.0.0.0); Client prüft periodisch (ca. alle paar Minuten), ob wieder ein DHCP-Server erreichbar ist.",
      faExp:"نکته خیلی ظریف که در تست‌ها می‌آید: در حالت APIPA شبکه کاملاً مُرده نیست — ارتباط <strong>محلی</strong> بین دو سیستم APIPA کار می‌کند و سیستم <strong>دوره‌ای (periodisch)</strong> چک می‌کند ببیند DHCP برگشته یا نه!",
      trapNote:"تله گزینه ۲: اگر کابل یا سرور DHCP دوباره وصل شود، کلاینت خودکار از APIPA خارج شده و IP واقعی DHCP می‌گیرد.",
      hook:"APIPA: محلی ✅ | اینترنت/Routing ❌ | جستجوی دوره‌ای DHCP ✅!" },

    { id:"lf3_43", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren",
      deQ:"Was wird mit Testverfahren 3 (TV 3: „ping 127.0.0.1“ bzw. „ping localhost“) im Rahmen der 5 Netzwerk-Testverfahren gezielt überprüft?",
      faQ:"در چارچوب ۵ روش تست شبکه، با روش تست شماره ۳ (TV 3: ping 127.0.0.1 یا localhost) دقیقاً چه چیزی بررسی می‌شود؟",
      options:[
        {de:"Die Funktionsfähigkeit des lokalen TCP/IP-Protokollstacks im eigenen Betriebssystem (Loopback-Test).", fa:"سلامت کارکرد پشته پروتکل TCP/IP (TCP/IP-Stack) در خود سیستم‌عامل (تست Loopback)."},
        {de:"Die Erreichbarkeit des Standardgateways (Home-Router) an der eigenen Netzgrenze.", fa:"دسترسی به Standardgateway (روتر خانگی) در مرز شبکه."},
        {de:"Das Routing über das Gateway hinaus in ein netzfremdes Zielnetz (Internet).", fa:"مسیریابی از طریق گیت‌وی به یک شبکه خارجی (اینترنت)."},
        {de:"Die physische Durchgängigkeit des RJ45-Patchkabels zwischen PC und Switch.", fa:"سلامت فیزیکی کابل RJ45 بین کامپیوتر و سوئیچ."}
      ], ans:0,
      deExp:"TV 3 (TCP/IP-Stack-Prüfung): ping 127.0.0.1 (localhost) testet rein softwareseitig den TCP/IP-Stack des Betriebssystems — es verlässt den PC nicht und funktioniert sogar bei gezogenem Netzwerkkabel!",
      faExp:"حواست باشد: <code>ping 127.0.0.1</code> حتی وقتی کابل شبکه را کشیده‌ای هم جواب می‌دهد، چون فقط سلامت نرم‌افزاری <strong>TCP/IP-Stack</strong> داخل خود ویندوز/لینوکس را چک می‌کند!",
      trapNote:"کابل و کارت شبکه در TV 3 تست نمی‌شوند؛ برای کارت شبکه و IP خود سیستم، <strong>TV 2 (ping eigene IP)</strong> به کار می‌رود.",
      hook:"TV 3 = ping 127.0.0.1 (localhost) = بررسی TCP/IP-Stack سیستم‌عامل!" },

    { id:"lf3_44", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren",
      deQ:"Wie werden die 5 Netzwerk-Testverfahren (TV 1 bis TV 5) im LF03-Unterricht ihren jeweiligen ping-Zielen korrekt zugeordnet?",
      faQ:"تطبیق دقیق ۵ روش تست شبکه (TV 1 تا TV 5) با دستور ping مربوط به هرکدام در درس LF03 کدام است؟",
      deTable:{ headers:["Testverfahren","Bezeichnung","Beispiel-Befehl"], rows:[["TV 1","Allgemeiner Verbindungstest","ping 192.168.100.10 (Ziel-IP)"],["TV 2","Segmentprüfung","ping 192.168.100.1 (eigene IP)"],["TV 3","TCP/IP-Stack-Prüfung","ping 127.0.0.1 (localhost)"],["TV 4","Gateway-Prüfung","ping 192.168.100.50 (Gateway)"],["TV 5","Internetprüfung","ping 10.10.10.1 (netzfremd)"]] },
      options:[
        {de:"TV 1 = 127.0.0.1 | TV 2 = Gateway | TV 3 = eigene IP | TV 4 = netzfremde IP | TV 5 = Ziel-IP im LAN", fa:"جابه‌جا کردن شماره تمام تست‌ها."},
        {de:"TV 1 = Ziel-IP (Allg. Verbindungstest) | TV 2 = eigene IP (Segmentprüfung) | TV 3 = 127.0.0.1 (TCP/IP-Stack) | TV 4 = Gateway-IP (Gateway-Prüfung) | TV 5 = netzfremde IP (Internetprüfung).", fa:"TV 1 = IP مقصد محلی | TV 2 = IP خودت | TV 3 = 127.0.0.1 | TV 4 = IP گیت‌وی | TV 5 = IP خارج شبکه (اینترنت)."},
        {de:"TV 1 = eigene IP | TV 2 = 127.0.0.1 | TV 3 = Gateway-IP | TV 4 = Ziel-IP im LAN | TV 5 = APIPA-Adresse", fa:"شروع از IP خودت و گذاشتن APIPA در TV 5."},
        {de:"TV 1 = arp -a | TV 2 = ipconfig | TV 3 = ping 127.0.0.1 | TV 4 = Kabeltester | TV 5 = DNS-Lookup", fa:"ترکیب دستورات دیگر به جای ۵ تست ping."}
      ], ans:1,
      deExp:"Exakte Zuordnung der 5 Testverfahren: TV 1 = Allgemeiner Verbindungstest (Ziel-IP), TV 2 = Segmentprüfung (eigene IP), TV 3 = TCP/IP-Stack (127.0.0.1), TV 4 = Gateway-Prüfung (Gateway-IP), TV 5 = Internetprüfung (netzfremde IP z. B. 10.10.10.1).",
      faExp:"این ۵ شماره را عیناً از جدول بالا در ذهنت ثبت کن؛ معلم دقیقاً با همین شماره‌گذاری (TV 1 تا TV 5) و مثال‌های IP سوال می‌دهد!",
      trapNote:"حواست باشد در کلاس ما <strong>TV 1 تست کلی مقصد محلی</strong> است و <strong>TV 3 تست 127.0.0.1</strong> (برعکس ترتیب کتاب‌های دیگر که از 127.0.0.1 شروع می‌کنند)!",
      hook:"TV1=Ziel | TV2=Eigene IP | TV3=127.0.0.1 | TV4=Gateway | TV5=Netzfremd (10.10.10.1)!" },

    { id:"lf3_45", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren",
      deQ:"[Fehlerdiagnose 5 Testverfahren] Ein Techniker führt auf PC 1 (IP: 192.168.100.1, GW: 192.168.100.50) die Tests durch: TV 3 (127.0.0.1) = OK, TV 2 (192.168.100.1) = OK, TV 4 (192.168.100.50) = OK, aber TV 5 (10.10.10.1) = Zeitüberschreitung. Wo liegt die wahrscheinlichste Fehlerursache?",
      faQ:"[عیب‌یابی با ۵ روش تست] روی PC 1 تست‌های TV 3 (127.0.0.1)، TV 2 (IP خودت) و TV 4 (گیت‌وی 192.168.100.50) همگی موفق‌اند، اما TV 5 (10.10.10.1) خطای Timeout می‌دهد. محتمل‌ترین علت خطا کجاست؟",
      options:[
        {de:"Der lokale TCP/IP-Stack auf PC 1 ist beschädigt und muss neu installiert werden.", fa:"TCP/IP-Stack روی PC 1 خراب است (اما TV 3 موفق بوده!)."},
        {de:"Die Netzwerkkarte (NIC) von PC 1 oder das Patchkabel zum lokalen Switch ist defekt.", fa:"کارت شبکه یا کابل PC 1 تا سوئیچ قطع است (اما TV 4 تا گیت‌وی موفق بوده!)."},
        {de:"Das lokale LAN bis zum Gateway funktioniert; der Fehler liegt beim Routing am Router, an der WAN-/ISP-Verbindung oder an einer Firewall hinter dem Gateway.", fa:"شبکه محلی تا خود گیت‌وی سالم است؛ خطا در Routing روتر، اتصال WAN/ISP یا فایروال بعد از گیت‌وی است."},
        {de:"PC 1 hat keine IP-Adresse und befindet sich im APIPA-Modus (169.254.x.x).", fa:"PC 1 در حالت APIPA است (اما IP 192.168.100.1 دارد و گیت‌وی را پینگ کرده!)."}
      ], ans:2,
      deExp:"Da TV 4 (Gateway-Prüfung) erfolgreich war, funktionieren OS-Stack, NIC, Kabel, Switch und die LAN-Schnittstelle des Routers einwandfrei! Erst beim Verlassen des eigenen Netzes (TV 5) scheitert es → Routing/WAN/ISP/Firewall.",
      faExp:"منطق عیب‌یابی مرحله‌به‌مرحله فوق‌العاده است: وقتی تا <strong>دروازه (Gateway = TV 4)</strong> پینگ جواب داد، یعنی کل شبکه داخلی خودت سالمه؛ پس مشکل دقیقاً <strong>بیرون از دروازه</strong> (Routing / WAN / ISP) است!",
      trapNote:"هر وقت TV 4 موفق بود، گزینه‌های مربوط به خرابی کابل محلی، NIC یا TCP/IP-Stack را فوراً خط بزن!",
      hook:"TV 4 (Gateway) ✅ + TV 5 (Fremd) ❌ ➔ خطا در Routing / WAN / ISP!" },

    { id:"lf3_46", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren",
      deQ:"[Fehlerdiagnose 5 Testverfahren] Auf einem Client ist TV 3 (ping 127.0.0.1) erfolgreich, aber bereits TV 2 (ping eigene IP 192.168.100.1) schlägt fehl. Was deutet dieses Ergebnis an?",
      faQ:"[عیب‌یابی با ۵ روش تست] روی یک کلاینت TV 3 (ping 127.0.0.1) موفق است، اما همین TV 2 (ping IP خود سیستم 192.168.100.1) شکست می‌خورد. این نتیجه نشانه چیست؟",
      options:[
        {de:"Der Internetprovider (ISP) hat eine Großstörung am WAN-Anschluss.", fa:"ISP در سمت WAN دچار قطعی گسترده شده است."},
        {de:"Der TCP/IP-Stack im OS ist intakt, aber es liegt ein Problem an der eigenen Netzwerkkarte (NIC/Treiber/deaktiviert) oder der eigenen IP-Konfiguration vor.", fa:"TCP/IP-Stack سالم است، اما مشکل از کارت شبکه خود سیستم (NIC/درایور/غیرفعال بودن) یا تنظیمات IP خود سیستم است."},
        {de:"Das Zielgerät 192.168.100.10 im Nachbarraum ist ausgeschaltet.", fa:"دستگاه مقصد در اتاق بغلی خاموش است."},
        {de:"Der DNS-Server im Internet kann Domainnamen nicht auflösen.", fa:"سرور DNS در اینترنت نام دامنه‌ها را ترجمه نمی‌کند."}
      ], ans:1,
      deExp:"TV 3 OK → Betriebssystem-TCP/IP-Stack läuft. TV 2 (Segmentprüfung: ping eigene IP) fehlgeschlagen → Problem direkt an der eigenen Netzwerkkarte (NIC defekt/deaktiviert/Treiber) oder fehlerhafte lokale IP-Konfiguration!",
      faExp:"از خودت شروع کن: TV 3 (127.0.0.1) سالمه پس ویندوز و پروتکل TCP/IP سالمن؛ اما چون <strong>TV 2 (IP خود کارت شبکه)</strong> جواب نمی‌ده، مشکل دقیقاً روی <strong>کارت شبکه (NIC/درایور) یا تنظیم IP خود سیستم</strong> است!",
      trapNote:"تا وقتی سیستم نتواند IP خودش را پینگ کند، اصلاً نوبت به بررسی روتر، ISP یا DNS نمی‌رسد!",
      hook:"TV 3 (127.0.0.1) ✅ + TV 2 (Eigene IP) ❌ ➔ مشکل از NIC / درایور / تنظیم IP خود سیستم!" },

    { id:"lf3_47", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren",
      deQ:"Welche Funktionen vereint ein typischer Home-Router (z. B. für Familie König) an der Grenze zwischen ISP und Heimnetzwerk?",
      faQ:"یک Home-Router معمولی (مثلاً برای خانه خانواده König) در مرز بین شرکت اینترنت (ISP) و شبکه خانگی کدام نقش‌ها را همزمان انجام می‌دهد؟",
      options:[
        {de:"WAN-Port zum ISP (öffentliche IP per DHCP/PPPoE), NAT/Routing ins Internet, LAN-Switch-Ports + WLAN-Access-Point sowie interner DHCP-Server für private Client-IPs.", fa:"پورت WAN به سمت ISP (دریافت IP عمومی)، NAT و مسیریابی به اینترنت، پورت‌های LAN (سوئیچ) + اکسس‌پوینت وای‌فای و سرور DHCP داخلی برای دادن IP خصوصی به کلاینت‌ها."},
        {de:"Er arbeitet ausschließlich als Layer-1-Hub ohne eigene IP-Adressen und leitet alle privaten IP-Adressen unverändert ohne NAT ins Internet.", fa:"فقط مثل هاب لایه ۱ بدون IP کار می‌کند و آدرس‌های خصوصی را بدون NAT به اینترنت می‌فرستد."},
        {de:"Er ersetzt die 1. TAE-Dose durch eine BNC-Steckverbindung und weist allen Geräten ausschließlich APIPA-Adressen (169.254.x.x) zu.", fa:"پریز TAE را به BNC تبدیل کرده و به همه آدرس APIPA می‌دهد."},
        {de:"Er dient ausschließlich als Netzwerkdrucker-Spooler und benötigt keinen eigenen DHCP-Adresspool.", fa:"فقط برای صف پرینتر است و پول آدرس DHCP ندارد."}
      ], ans:0,
      deExp:"Home-Router (Multifunktionsgerät): 1. WAN-Port (Verbindung zum ISP, öffentliche IP), 2. Router + NAT/Firewall (Schicht 3), 3. Integrierter LAN-Switch (Schicht 2) + WLAN-AP, 4. Interner DHCP-Server (vergibt private IPs aus Pool inkl. Maske, Gateway & DNS).",
      faExp:"روتر خانگی در واقع «چند دستگاه در یک جعبه» است: <strong>مودم/پورت WAN</strong> رو به ISP، <strong>روتر + NAT</strong> روی لایه ۳، <strong>سوئیچ LAN + وای‌فای</strong> روی لایه ۲ و <strong>DHCP-Server</strong> برای توزیع خودکار IP به کلاینت‌های خانه!",
      trapNote:"یادت باشد آدرس‌های خصوصی (مثل <code>192.168.x.x</code>) در اینترنت قابل مسیریابی نیستند؛ روتر با <strong>NAT</strong> آن‌ها را پشت IP عمومی سمت WAN ترجمه می‌کند!",
      hook:"Home-Router = WAN (ISP) + Routing/NAT (L3) + LAN-Switch/WLAN (L2) + interner DHCP-Pool!" },

    { id:"lf3_48", tier:2, topic:"6. APIPA, Router/DHCP & 5 Testverfahren",
      deQ:"Welche vier Netzwerkparameter teilt ein interner DHCP-Server im Home-Router einem Client im LAN typischerweise automatisch zu?",
      faQ:"یک سرور DHCP داخلی در Home-Router معمولاً کدام ۴ پارامتر شبکه را به‌طور خودکار به یک کلاینت در LAN اختصاص می‌دهد؟",
      options:[
        {de:"Private IPv4-Adresse (aus dem DHCP-Pool), Subnetzmaske, Standardgateway und DNS-Server-Adresse.", fa:"آدرس IPv4 خصوصی (از DHCP-Pool)، سابنت‌ماسک، Standardgateway و آدرس سرور DNS."},
        {de:"MAC-Adresse der Netzwerkkarte, RJ45-Pinbelegung (T568B), WLAN-Passwort und BIOS-Version.", fa:"آدرس MAC کارت شبکه، پین‌بندی RJ45، رمز وای‌فای و نسخه BIOS."},
        {de:"APIPA-Adresse (169.254.x.x), Loopback-Adresse (127.0.0.1), Broadcast-MAC und Kabelschirmung.", fa:"آدرس APIPA، آدرس Loopback، MAC برادکست و شیلد کابل."},
        {de:"Öffentliche ISP-IP-Adresse für jeden einzelnen Drucker, TAE-Dosennummer, Switch-Port-Nummer und HTTP-Port 80.", fa:"IP عمومی ISP برای هر پرینتر، شماره پریز TAE، شماره پورت سوئیچ و پورت ۸۰."}
      ], ans:0,
      deExp:"Ein DHCP-Server liefert dem Client automatisch: 1. IPv4-Adresse (aus dem konfigurierten Pool), 2. Subnetzmaske, 3. Standardgateway (LAN-IP des Routers), 4. DNS-Server. (Die MAC-Adresse ist fest auf der NIC eingebrannt!)",
      faExp:"این ۴ مورد دقیقاً همان خروجی‌هایی هستند که بعد از اتصال به شبکه با دستور <code>ipconfig /all</code> می‌بینی: <strong>IP + Subnetzmaske + Standardgateway + DNS-Server</strong>!",
      trapNote:"تله گزینه ۲: آدرس <strong>MAC</strong> روی سخت‌افزار کارت شبکه حک شده و هرگز توسط DHCP ساخته یا توزیع نمی‌شود!",
      hook:"DHCP می‌دهد: IP (از Pool) + Subnetzmaske + Standardgateway + DNS!" }
  ],

  MATCH_DECKS: [
    { name:"۱. OSI-Schichten ↔ Aufgaben (۷ لایه) 🔴", pairs:[
      {id:"lf3_m1", de:"Schicht 7: Anwendung (Application)", fa:"رابط مستقیم برنامه‌های کاربر: HTTP/HTTPS، DNS، DHCP، SMTP، FTP"},
      {id:"lf3_m2", de:"Schicht 6: Darstellung (Präsentation)", fa:"فرمت‌بندی داده، کدگذاری (UTF-8)، فشرده‌سازی و رمزنگاری (TLS)"},
      {id:"lf3_m3", de:"Schicht 5: Sitzung (Session)", fa:"برقراری، مدیریت، همگام‌سازی و پایان نشست‌های ارتباطی"},
      {id:"lf3_m4", de:"Schicht 4: Transport (PDU: Segment)", fa:"ارتباط برنامه به برنامه با پورت‌ها (TCP اتصال‌گرا / UDP بدون اتصال)"},
      {id:"lf3_m5", de:"Schicht 3: Vermittlung (PDU: Paket)", fa:"آدرس‌دهی منطقی IPv4/IPv6، مسیریابی (Router) و ICMP"},
      {id:"lf3_m6", de:"Schicht 2: Sicherung (PDU: Frame)", fa:"آدرس‌دهی فیزیکی MAC، کنترل خطا (FCS)، Switch و ARP"},
      {id:"lf3_m7", de:"Schicht 1: Bitübertragung (PDU: Bits)", fa:"انتقال سیگنال الکتریکی/نوری/رادیویی روی کابل، Hub و Repeater"}
    ]},
    { name:"۲. Protokolle ↔ TCP/IP-Schicht 🔴", pairs:[
      {id:"lf3_m8", de:"HTTP/HTTPS, DNS, DHCP, SMTP, IMAP, FTP", fa:"Anwendungsschicht (لایه کاربرد TCP/IP = OSI 5–7)"},
      {id:"lf3_m9", de:"TCP (verbindungsorientiert) & UDP (verbindungslos)", fa:"Transportschicht (لایه انتقال TCP/IP = OSI 4)"},
      {id:"lf3_m10", de:"IPv4, IPv6, NAT, ICMPv4/v6, ND", fa:"Internetschicht (لایه اینترنت TCP/IP = OSI 3)"},
      {id:"lf3_m11", de:"OSPF, EIGRP, BGP (Routing-Protokolle)", fa:"Internetschicht — مسیریابی بین شبکه‌ها (OSI 3)"},
      {id:"lf3_m12", de:"ARP (IP → MAC), Ethernet, WLAN", fa:"Netzwerkzugriffsschicht (لایه دسترسی شبکه = OSI 1–2)"},
      {id:"lf3_m13", de:"IETF & RFCs (TCP/IP-Standardisierung)", fa:"استاندارد باز اینترنت (AppleTalk و Novell در ۱۹۹۵ به آن پیوستند)"}
    ]},
    { name:"۳. ۵ روش تست شبکه ↔ Ping-Ziel 🔴", pairs:[
      {id:"lf3_m14", de:"TV 1: Allgemeiner Verbindungstest", fa:"ping <Ziel-IP> (مثلاً 192.168.100.10) ← تست کل ارتباط در LAN"},
      {id:"lf3_m15", de:"TV 2: Segmentprüfung", fa:"ping <eigene IP> (مثلاً 192.168.100.1) ← بررسی NIC و IP خود سیستم"},
      {id:"lf3_m16", de:"TV 3: TCP/IP-Stack-Prüfung", fa:"ping 127.0.0.1 (localhost) ← بررسی سلامت نرم‌افزاری TCP/IP-Stack"},
      {id:"lf3_m17", de:"TV 4: Gateway-Prüfung", fa:"ping <Gateway-IP> (مثلاً 192.168.100.50) ← بررسی مسیر تا مرز شبکه"},
      {id:"lf3_m18", de:"TV 5: Internetprüfung", fa:"ping <netzfremde IP> (مثلاً 10.10.10.1) ← بررسی Routing از گیت‌وی به بیرون"}
    ]},
    { name:"۴. ۷ ویژگی شبکه ↔ Beispiele 🟡", pairs:[
      {id:"lf3_m19", de:"1. Ausdehnung", fa:"PAN < LAN < MAN < WAN < GAN (وسعت جغرافیایی)"},
      {id:"lf3_m20", de:"2. Topologie", fa:"Stern، Bus، Ring، Baum، Vermascht/Mesh (فیزیکی در برابر منطقی)"},
      {id:"lf3_m21", de:"3. Übertragungsmedium", fa:"Twisted-Pair (Cat5e–7)، Koaxial، Glasfaser (LWL)، WLAN"},
      {id:"lf3_m22", de:"4. Übertragungsgeschwindigkeit", fa:"bit/s، Mbit/s، Gbit/s (نرخ Brutto در برابر نرخ واقعی Netto)"},
      {id:"lf3_m23", de:"5. Betriebssystem / Architektur", fa:"Peer-to-Peer (هم‌سطح) در برابر Client-Server (متمرکز)"},
      {id:"lf3_m24", de:"6. Zugriffsverfahren", fa:"CSMA/CD (اترنت)، CSMA/CA (وای‌فای)، Token Passing (رینگ)"},
      {id:"lf3_m25", de:"7. Protokollstruktur", fa:"مدل‌های لایه‌بندی‌شده TCP/IP (۴ لایه) و ISO/OSI (۷ لایه)"}
    ]},
    { name:"۵. Kabel & Geräte ↔ Funktion 🔴", pairs:[
      {id:"lf3_m26", de:"Hub (OSI Layer 1)", fa:"ارسال سیگنال به همه پورت‌ها، ۱ حوزه برخورد مشترک، نیمه‌دوطرفه"},
      {id:"lf3_m27", de:"Switch (OSI Layer 2)", fa:"جدول MAC (Port ↔ MAC)، ارسال هدفمند Unicast، تمام‌دوطرفه"},
      {id:"lf3_m28", de:"100BASE-TX Pinbelegung (RJ45)", fa:"Pin 1 (TX+)، Pin 2 (TX-)، Pin 3 (RX+) و Pin 6 (RX-) — نه پین ۴!"},
      {id:"lf3_m29", de:"Straight-Through vs. Crossover", fa:"۱:۱ برای دستگاه ناهمسان (PC↔Switch) | متقاطع ۱↔۳، ۲↔۶ برای همسان (PC↔PC)"},
      {id:"lf3_m30", de:"APIPA (169.254.1.0 – 169.254.254.255)", fa:"آدرس خودکار هنگام نبود DHCP (ماسک 255.255.0.0، گیت‌وی 0.0.0.0)"},
      {id:"lf3_m31", de:"Home-Router (WAN vs. LAN)", fa:"مرز ISP و خانه: پورت WAN + NAT/Routing + LAN/WLAN + DHCP-Pool"}
    ]}
  ],

  CLOZE_QUESTIONS: [
    { id:"lf3_cl1", tier:1, topic:"1. HS-G-01, Kundengespräch & Checkliste", deBefore:"Bei der Netzwerkplanung (z. B. HS-G-01 Familie König) müssen immer zwei getrennte Skizzen für Ist- und Soll-Zustand jeweils mit einer ", deAfter:" erstellt werden.", faHint:"راهنمای نمادها و خطوط که زیر هر نقشه شبکه الزامی است؟", answer:"Legende", accept:["legende"], bank:["Legende","MAC-Tabelle","Subnetzmaske","Checkliste"], faExp:"هر دو نقشه Ist و Soll حتماً باید <strong>Legende</strong> کامل داشته باشند تا نماد تجهیزات و نوع کابل‌ها شفاف باشد." },
    { id:"lf3_cl2", tier:1, topic:"1. HS-G-01, Kundengespräch & Checkliste", deBefore:"In Phase 2 des Kundengesprächs gilt der Leitsatz: Zuhören statt totquatschen und gezielte ", deAfter:" Fragen stellen („Wer richtig fragt, der führt!“).", faHint:"چه نوع سوالاتی در فاز ۲ مصاحبه مشتری پرسیده می‌شود؟ (باز)", answer:"offene", accept:["offene","offenen"], bank:["offene","geschlossene","technische","rhetorische"], faExp:"سوالات باز (offene W-Fragen) مشتری را به توضیح نیازهای واقعی‌اش تشویق می‌کند و هدایت جلسه را دست تکنسین نگه می‌دارد." },
    { id:"lf3_cl3", tier:2, topic:"1. HS-G-01, Kundengespräch & Checkliste", deBefore:"Budget, Zeitplan und Personal gehören in der Kunden-Checkliste in den Bereich ", deAfter:".", faHint:"نام بخش چهارم چک‌لیست مشتری (شرایط چارچوبی)؟", answer:"Rahmenbedingungen", accept:["rahmenbedingungen","rahmen"], bank:["Rahmenbedingungen","Ist-Zustand","Soll-Zustand","Kontaktdaten"], faExp:"۴ بخش چک‌لیست: Kontaktdaten، Ist-Zustand، Soll-Zustand و <strong>Rahmenbedingungen</strong> (Budget, Zeit, Personal)." },
    { id:"lf3_cl4", tier:1, topic:"2. 7 Unterscheidungsmerkmale", deBefore:"Ein Funknetz im persönlichen Nahbereich (z. B. Bluetooth-Headset, wenige Meter) nennt man nach der Ausdehnung ein ", deAfter:" (Abkürzung).", faHint:"مخفف کوچک‌ترین شبکه از نظر وسعت (شخصی)؟", answer:"PAN", accept:["pan","personal area network"], bank:["PAN","LAN","MAN","WAN"], faExp:"ترتیب وسعت: <strong>PAN</strong> (شخصی) < LAN < MAN < WAN < GAN." },
    { id:"lf3_cl5", tier:1, topic:"2. 7 Unterscheidungsmerkmale", deBefore:"Im kabelgebundenen Halbduplex-Ethernet kommt das Zugriffsverfahren CSMA/CD zum Einsatz, im WLAN hingegen ", deAfter:".", faHint:"روش دسترسی در وای‌فای برای پرهیز از برخورد چیست؟", answer:"CSMA/CA", accept:["csma/ca","csmaca","collision avoidance"], bank:["CSMA/CA","CSMA/CD","Token Passing","APIPA"], faExp:"اترنت سیمی = CSMA/CD (تشخیص برخورد) | وای‌فای = <strong>CSMA/CA</strong> (پرهیز از برخورد)." },
    { id:"lf3_cl6", tier:2, topic:"2. 7 Unterscheidungsmerkmale", deBefore:"Die Topologie mit den meisten Querverbindungen und der höchsten Ausfallsicherheit (Redundanz) heißt ", deAfter:" Topologie (Mesh).", faHint:"نام آلمانی توپولوژی مش / توری؟", answer:"vermaschte", accept:["vermaschte","vermascht","mesh"], bank:["vermaschte","Stern","Bus","Ring"], faExp:"توپولوژی <strong>vermaschte (Mesh)</strong> بیشترین پایداری در برابر قطعی را دارد چون مسیرهای جایگزین متعدد فراهم می‌کند." },
    { id:"lf3_cl7", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung", deBefore:"Im ISO/OSI-Modell ist Schicht 3 die ", deAfter:" (zuständig für IP-Adressierung und Routing).", faHint:"نام آلمانی لایه ۳ مدل OSI (مسیریابی / شبکه)؟", answer:"Vermittlungsschicht", accept:["vermittlungsschicht","vermittlung","netzwerkschicht","netzwerk"], bank:["Vermittlungsschicht","Sicherungsschicht","Transportschicht","Darstellungsschicht"], faExp:"لایه ۳ در OSI نامش <strong>Vermittlungsschicht (Netzwerkschicht)</strong> و در TCP/IP معادل Internetschicht است." },
    { id:"lf3_cl8", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung", deBefore:"Die Protokolldateneinheit (PDU) auf OSI-Schicht 2 (Sicherungsschicht, z. B. Ethernet II) heißt ", deAfter:".", faHint:"نام PDU روی لایه ۲ (ساخته‌شده با آدرس‌های MAC)؟", answer:"Frame", accept:["frame","rahmen","datenrahmen"], bank:["Frame","Paket","Segment","Bits"], faExp:"ترتیب PDU از بالا به پایین: Daten (L5–7) → Segment (L4) → Paket (L3) → <strong>Frame (L2)</strong> → Bits (L1)." },
    { id:"lf3_cl9", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung", deBefore:"Die OSI-Schichten 5, 6 und 7 werden im 4-Schichten-TCP/IP-Modell zur ", deAfter:" zusammengefasst.", faHint:"نام لایه بالایی مدل ۴ لایه TCP/IP که لایه‌های ۵ تا ۷ OSI را پوشش می‌دهد؟", answer:"Anwendungsschicht", accept:["anwendungsschicht","anwendung"], bank:["Anwendungsschicht","Transportschicht","Internetschicht","Netzwerkzugriffsschicht"], faExp:"در TCP/IP: لایه ۱–۲ = Netzwerkzugriff | لایه ۳ = Internet | لایه ۴ = Transport | لایه ۵–۷ = <strong>Anwendungsschicht</strong>." },
    { id:"lf3_cl10", tier:2, topic:"3. OSI (7), TCP/IP (4) & Kapselung", deBefore:"Auf der Transportschicht arbeitet TCP verbindungsorientiert und zuverlässig, während ", deAfter:" verbindungslos und mit geringerem Overhead arbeitet.", faHint:"پروتکل دوم لایه ۴ (بدون اتصال و سریع)؟", answer:"UDP", accept:["udp","user datagram protocol"], bank:["UDP","ICMP","ARP","HTTP"], faExp:"<strong>UDP</strong> بدون اتصال (verbindungslos) و سریع است؛ برای DNS، DHCP، VoIP و استریم ایده‌آل است." },
    { id:"lf3_cl11", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung", deBefore:"Eine IPv4-Adresse ist insgesamt genau ", deAfter:" Bit lang (4 Oktette zu je 8 Bit).", faHint:"طول کل یک آدرس IPv4 چند بیت است؟", answer:"32", accept:["32","zweiunddreißig"], bank:["16","32","48","128"], faExp:"IPv4 = <strong>32 Bit</strong> (4 × 8 Bit). یادت باشد 48 Bit مال MAC و 128 Bit مال IPv6 است!" },
    { id:"lf3_cl12", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung", deBefore:"Die Dezimalzahl 192 lautet im 8-Bit-Dualsystem (Basis 2) ohne Leerzeichen ", deAfter:".", faHint:"معادل دودویی ۸ بیتی عدد ۱۹۲ (۱۲۸ + ۶۴)؟", answer:"11000000", accept:["11000000","1100 0000"], bank:["11000000","10101000","11100000","11111111"], faExp:"192 = 128 + 64 → فقط دو بیت سمت چپ ۱ هستند: <strong>11000000₂</strong>." },
    { id:"lf3_cl13", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung", deBefore:"Um aus einer IPv4-Adresse und der Subnetzmaske die Netz-ID zu berechnen, werden beide bitweise mit dem logischen ", deAfter:" verknüpft.", faHint:"نام عملگر منطقی که فقط در 1 و 1 نتیجه 1 می‌دهد؟", answer:"UND", accept:["und","and","∧"], bank:["UND","ODER","XOR","NICHT"], faExp:"<strong>bitweises UND (∧ / ·)</strong>: فقط <code>1 ∧ 1 = 1</code>؛ بخش شبکه را نگه می‌دارد و بخش هاست را صفر می‌کند." },
    { id:"lf3_cl14", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung", deBefore:"Zwei Hosts befinden sich genau dann fehlerfrei im selben Netz, wenn der Netzanteil gleich (=) und der Hostanteil ", deAfter:" (≠) ist.", faHint:"بخش Host دو کامپیوتر در یک شبکه باید چطور باشد؟ (نابرابر)", answer:"ungleich", accept:["ungleich","verschieden","unterschiedlich"], bank:["ungleich","gleich","null","identisch"], faExp:"بخش شبکه برابر (=) + بخش هاست <strong>نابرابر (ungleich / ≠)</strong>؛ وگرنه IP-Konflikt رخ می‌دهد." },
    { id:"lf3_cl15", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45", deBefore:"Das Protokoll, das im lokalen Netz eine bekannte IPv4-Adresse in die unbekannte MAC-Adresse auflöst, heißt ", deAfter:" (Abkürzung).", faHint:"مخفف پروتکل تبدیل IP محلی به MAC (دستور arp -a)؟", answer:"ARP", accept:["arp","address resolution protocol"], bank:["ARP","DNS","ICMP","DHCP"], faExp:"<strong>ARP</strong> با Request (Broadcast) و Reply (Unicast) آدرس MAC متناظر با یک IPv4 محلی را پیدا می‌کند." },
    { id:"lf3_cl16", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45", deBefore:"Bei 100BASE-TX (RJ45) liegen TX+ auf Pin 1, TX- auf Pin 2, RX+ auf Pin 3 und RX- auf Pin ", deAfter:".", faHint:"شماره پین دوم دریافت (RX-) در 100BASE-TX؟ (تله: نه ۴!)", answer:"6", accept:["6","sechs"], bank:["4","5","6","8"], faExp:"شماره‌های طلایی 100BASE-TX: <strong>1, 2, 3, 6</strong>! پین ۶ برای RX- است نه پین ۴." },
    { id:"lf3_cl17", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45", deBefore:"Ein Layer-2-Switch leitet Frames anhand seiner ", deAfter:" (Port | MAC) gezielt an den richtigen Port weiter.", faHint:"نام جدول داخلی سوئیچ لایه ۲ (نه ARP-Tabelle!)؟", answer:"MAC-Adresstabelle", accept:["mac-adresstabelle","mac adresstabelle","mac-tabelle","cam-table","cam table"], bank:["MAC-Adresstabelle","ARP-Tabelle","Routing-Tabelle","DHCP-Tabelle"], faExp:"Endgeräte/Router = ARP-Tabelle (IP ↔ MAC) | Layer-2-Switch = <strong>MAC-Adresstabelle (Port ↔ MAC)</strong>!" },
    { id:"lf3_cl18", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren", deBefore:"Wenn kein DHCP-Server erreichbar ist, vergibt das Betriebssystem automatisch eine Adresse aus 169.254.1.0–169.254.254.255; dieses Verfahren heißt ", deAfter:".", faHint:"مخفف مکانیزم آدرس‌دهی خودکار 169.254.x.x هنگام نبود DHCP؟", answer:"APIPA", accept:["apipa","zeroconf","ipac"], bank:["APIPA","DHCP","NAT","ICMP"], faExp:"<strong>APIPA</strong> (Automatic Private IP Addressing / Zeroconf / IPAC) با ماسک 255.255.0.0 و بدون گیت‌وی (0.0.0.0)." },
    { id:"lf3_cl19", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren", deBefore:"Bei den 5 Netzwerk-Testverfahren prüft TV 3 mittels „ping ", deAfter:"“ die Funktionsfähigkeit des lokalen TCP/IP-Stacks.", faHint:"آدرس IPv4 لوپ‌بک (localhost) در TV 3 چیست؟", answer:"127.0.0.1", accept:["127.0.0.1","localhost"], bank:["127.0.0.1","169.254.1.1","192.168.100.1","0.0.0.0"], faExp:"TV 3 (TCP/IP-Stack-Prüfung) با <strong>ping 127.0.0.1</strong> (localhost) سلامت نرم‌افزاری استک شبکه را بررسی می‌کند." },
    { id:"lf3_cl20", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren", deBefore:"Mit TV 4 (Gateway-Prüfung) wird die Erreichbarkeit des Routers an der Netzgrenze geprüft, mit TV 5 (Internetprüfung) hingegen das Routing zu einer ", deAfter:" IP-Adresse (z. B. 10.10.10.1).", faHint:"در TV 5 چه نوع آدرس IP پینگ می‌شود؟ (خارج از شبکه = netzfremde)", answer:"netzfremden", accept:["netzfremden","netzfremde","externen","externe"], bank:["netzfremden","lokalen","eigenen","statischen"], faExp:"در TV 5 یک آدرس <strong>خارج از شبکه (netzfremde IP)</strong> پینگ می‌شود تا مطمئن شویم مسیریابی از طریق گیت‌وی کار می‌کند." }
  ],


  OPEN_QUESTIONS: [
    { id:"lf3_op1", tier:1, topic:"1. HS-G-01, Kundengespräch & Checkliste", pts:6,
      deQ:"[HS-G-01 Familie König] Beschreiben Sie den Ist- und Soll-Zustand des Heimnetzwerks der Familie König und nennen Sie die verbindliche Regel für die zeichnerische Dokumentation.",
      faQ:"[پرونده HS-G-01] وضعیت فعلی (Ist) و وضعیت مطلوب (Soll) شبکه خانگی خانواده König را شرح بده و قانون الزامی کشیدن نقشه‌های آن را بنویس.",
      keywords:["10-Mbit-Hub","1. TAE","DSL","WLAN","Netzwerkdrucker","Switch","getrennte Skizzen","Legende"],
      deModel:"• Ist-Zustand (+2 Pkt.): Veralteter 10-Mbit-Hub, 1. TAE-Dose, unschöne/verstreute Verkabelung und unzureichende WLAN-Abdeckung.\n• Soll-Zustand (+2,5 Pkt.): Je Kind 1 fester PC (LAN), flächendeckendes WLAN im ganzen Haus (Notebook, Tablet, Smartphone), gemeinsamer Netzwerkdrucker, Internetzugang über DSL (noch kein Glasfaser), moderner Home-Router / Switch.\n• Dokumentation (+1,5 Pkt.): Immer zwei getrennte Skizzen (Ist-Zustand & Soll-Zustand) jeweils mit vollständiger Legende erstellen.",
      faModel:"• Ist-Zustand: هاب قدیمی ۱۰ مگابیتی، پریز ۱. TAE و سیم‌کشی شلخته.\n• Soll-Zustand: برای هر فرزند ۱ PC، وای‌فای کل خانه، پرینتر شبکه مشترک، اینترنت DSL (هنوز فیبر نوری نیست) و Home-Router/Switch جدید.\n• مستندسازی: همیشه دو نقشه کاملاً جداگانه (Ist و Soll) به همراه Legende." },

    { id:"lf3_op2", tier:1, topic:"1. HS-G-01, Kundengespräch & Checkliste", pts:6,
      deQ:"Nennen Sie die 4 Phasen eines professionellen Kundengesprächs inklusive der wichtigsten Verhaltensregeln sowie die 4 Bereiche der Kunden-Checkliste.",
      faQ:"۴ فاز مصاحبه حرفه‌ای مشتری (با نکات کلیدی رفتاری هر فاز) و ۴ بخش چک‌لیست مشتری را نام ببر.",
      keywords:["Ersteindruck","Vertrauen","Zuhören","offene Fragen","Kundenspezifische Lösung","weiteres Vorgehen","Kontaktdaten","Rahmenbedingungen"],
      deModel:"• Vorbereitung: Ziel, Gesprächspartner, angemessenes Outfit und Checkliste.\n• 4 Phasen (+4 Pkt.): 1. Positiver Ersteindruck, Sympathie & Vertrauen (kurz vorstellen); 2. Zuhören statt totquatschen + offene W-Fragen („Wer richtig fragt, der führt!“); 3. Kundenspezifische Lösung (Standardkomponenten + Anpassung, kein Berg an Informationen); 4. Konkretes weiteres Vorgehen vereinbaren.\n• 4 Checklisten-Bereiche (+2 Pkt.): 1. Kontaktdaten, 2. Ist-Zustand (HW/SW/Wände/Decken/Stockwerke), 3. Soll-Zustand (Geräte/WLAN/Datenrate), 4. Rahmenbedingungen (Budget, Zeit, Personal).",
      faModel:"۴ فاز مصاحبه: ۱) تاثیر اولیه، صمیمیت و اعتماد، ۲) گوش دادن + سوالات باز (هرکس درست بپرسد رهبری می‌کند)، ۳) راه‌حل اختصاصی با قطعات استاندارد بدون کوهی از اطلاعات، ۴) توافق روی قدم بعدی. ۴ بخش چک‌لیست: Kontaktdaten، Ist-Zustand، Soll-Zustand و Rahmenbedingungen (بودجه، زمان، نیرو)." },

    { id:"lf3_op3", tier:1, topic:"2. 7 Unterscheidungsmerkmale", pts:7,
      deQ:"Nennen Sie alle 7 Unterscheidungsmerkmale von Kommunikationsnetzen und geben Sie zu jedem Merkmal mindestens ein konkretes Beispiel an.",
      faQ:"هر ۷ ویژگی تفکیک شبکه‌های ارتباطی را نام ببر و برای هرکدام حداقل یک مثال دقیق بنویس.",
      keywords:["Ausdehnung","Topologie","Übertragungsmedium","Übertragungsgeschwindigkeit","Betriebssystem","Zugriffsverfahren","Protokollstruktur"],
      deModel:"1. Ausdehnung: PAN, LAN, MAN, WAN, GAN.\n2. Topologie (physisch/logisch): Stern, Bus, Ring, Baum, Vermascht (Mesh).\n3. Übertragungsmedium: Twisted-Pair (Cat5e/6/6A/7), Koaxial, Glasfaser (LWL), WLAN/Funk.\n4. Übertragungsgeschwindigkeit: bit/s, Mbit/s, Gbit/s (Brutto vs. Netto).\n5. Betriebssystem / Architektur: Peer-to-Peer vs. Client-Server.\n6. Zugriffsverfahren: CSMA/CD (Ethernet), CSMA/CA (WLAN), Token Passing.\n7. Protokollstruktur: TCP/IP, ISO/OSI.",
      faModel:"۱) وسعت (PAN..GAN)، ۲) توپولوژی (Stern/Mesh...)، ۳) رسانه انتقال (Twisted-Pair/LWL/WLAN)، ۴) سرعت (bit/s، Brutto/Netto)، ۵) سیستم‌عامل/معماری (P2P/Client-Server)، ۶) روش دسترسی (CSMA/CD، CSMA/CA، Token)، ۷) ساختار پروتکل (TCP/IP، OSI)." },

    { id:"lf3_op4", tier:2, topic:"2. 7 Unterscheidungsmerkmale", pts:4,
      deQ:"Erklären Sie den Unterschied zwischen CSMA/CD (Ethernet) und CSMA/CA (WLAN) und begründen Sie, warum im WLAN kein CSMA/CD eingesetzt wird.",
      faQ:"تفاوت CSMA/CD در اترنت و CSMA/CA در وای‌فای را توضیح بده و بگو چرا در وای‌فای نمی‌توان از CSMA/CD استفاده کرد.",
      keywords:["CSMA/CD","Collision Detection","CSMA/CA","Collision Avoidance","Ethernet","WLAN","Kollision"],
      deModel:"• CSMA/CD (Collision Detection, +1,5 Pkt.): Im kabelgebundenen Halbduplex-Ethernet lauscht der Sender das Medium ab, sendet und erkennt Kollisionen während des Sendens; nach einer Kollision warten die Stationen eine zufällige Backoff-Zeit.\n• CSMA/CA (Collision Avoidance, +1,5 Pkt.): Im WLAN werden Kollisionen im Voraus vermieden (Wartezeiten, RTS/CTS, Empfangsbestätigung ACK).\n• Begründung (+1 Pkt.): Im Funkmedium überstrahlt das eigene Sendesignal die Antenne, sodass ein WLAN-Adapter beim Senden keine fremden Kollisionen zuverlässig mithören kann.",
      faModel:"CSMA/CD روی سیم اترنت برخورد را حین ارسال تشخیص می‌دهد و بعد از صبر تصادفی دوباره می‌فرستد؛ CSMA/CA در وای‌فای از قبل از برخورد پرهیز می‌کند چون فرستنده رادیویی حین ارسال نمی‌تواند همزمان برخورد امواج را تشخیص دهد." },

    { id:"lf3_op5", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung", pts:7,
      deQ:"Stellen Sie die 7 Schichten des ISO/OSI-Modells den 4 Schichten des TCP/IP-Modells gegenüber und ordnen Sie jeder Stufe die passende PDU sowie typische Protokolle zu.",
      faQ:"۷ لایه مدل OSI را در برابر ۴ لایه مدل TCP/IP قرار بده و برای هر سطح، PDU و پروتکل‌های شاخصش را بنویس.",
      keywords:["Anwendung","Transport","Internet","Netzwerkzugriff","Segment","Paket","Frame","Bits"],
      deModel:"• OSI 7 Anwendung / 6 Darstellung / 5 Sitzung → TCP/IP Anwendungsschicht | PDU: Daten | Protokolle: HTTP/HTTPS, DNS, DHCP, SMTP, IMAP, FTP.\n• OSI 4 Transport → TCP/IP Transportschicht | PDU: Segment | Protokolle: TCP (verbindungsorientiert), UDP (verbindungslos).\n• OSI 3 Vermittlung/Netzwerk → TCP/IP Internetschicht | PDU: Paket | Protokolle: IPv4, IPv6, NAT, ICMP, OSPF, BGP.\n• OSI 2 Sicherung (PDU: Frame) & OSI 1 Bitübertragung (PDU: Bits) → TCP/IP Netzwerkzugriffsschicht | Protokolle: ARP, Ethernet, WLAN.",
      faModel:"لایه ۵ تا ۷ OSI = Anwendung (Daten: HTTP/DNS/DHCP) | لایه ۴ = Transport (Segment: TCP/UDP) | لایه ۳ = Internet (Paket: IP/ICMP/NAT) | لایه ۲ و ۱ = Netzwerkzugriff (Frame و Bits: ARP/Ethernet/WLAN)." },

    { id:"lf3_op6", tier:1, topic:"3. OSI (7), TCP/IP (4) & Kapselung", pts:5,
      deQ:"[Anwendung Kapselung] Beschreiben Sie schrittweise die Kapselung einer HTTP-Anfrage vom Client (Quellport 1025) an einen Webserver (Zielport 80) von oben nach unten.",
      faQ:"[کاربردی کپسوله‌سازی] مراحل کپسوله‌سازی یک درخواست HTTP از کلاینت (پورت ۱۰۲۵) به وب‌سرور (پورت ۸۰) را از بالا به پایین گام‌به‌گام بنویس.",
      keywords:["Daten","Segment","1025","80","Paket","Frame","MAC","Bits"],
      deModel:"1. Anwendung (L5–7): Der Browser erzeugt die HTTP-Nutzdaten (PDU: Daten).\n2. Transport (L4): TCP ergänzt den TCP-Header mit Src-Port 1025 und Dst-Port 80 (PDU: Segment).\n3. Vermittlung/Internet (L3): IP ergänzt den IP-Header mit Quell-IP und Ziel-IP (PDU: Paket).\n4. Sicherung (L2): Ethernet II ergänzt Quell-MAC, Ziel-MAC und Trailer/FCS zur Fehlererkennung (PDU: Frame).\n5. Bitübertragung (L1): Der Frame wird in einen Bitstrom (PDU: Bits) umgewandelt und über Kabel/WLAN übertragen.",
      faModel:"۱) داده‌های HTTP (Daten) ← ۲) اضافه شدن هدر TCP با پورت ۱۰۲۵ به ۸۰ (Segment) ← ۳) اضافه شدن هدر IP با IP مبدأ و مقصد (Paket) ← ۴) اضافه شدن هدر Ethernet II با MAC مبدأ/مقصد و FCS (Frame) ← ۵) ارسال به صورت Bits روی رسانه." },

    { id:"lf3_op7", tier:1, topic:"4. IPv4, Binär & UND-Verknüpfung", pts:6,
      deQ:"[Rechenaufgabe Tafelbild] Wandeln Sie 192.168.10.200 in Binär um (mindestens 1. und 4. Oktett), berechnen Sie mittels bitweiser UND-Verknüpfung die Netz-ID für die Subnetzmaske 255.255.255.192 (/26) und nennen Sie die beiden Bedingungen für „Selbes Netz“.",
      faQ:"[محاسباتی تخته‌سیاه] عدد 192.168.10.200 را به باینری ببر (حداقل اکتت اول و چهارم)، با عملگر بیتی UND برای ماسک 255.255.255.192 (/26) آدرس شبکه (Netz-ID) را حساب کن و دو شرط «هم‌شبکه بودن» را بنویس.",
      keywords:["11000000","11001000","UND","192.168.10.192","Netzanteil","gleich","Hostanteil","ungleich"],
      deModel:"• Binär-Umwandlung (+2 Pkt.): 192₁₀ = 11000000₂ (128+64) | 200₁₀ = 11001000₂ (128+64+8) | 192₁₀ (Maske) = 11000000₂.\n• Bitweises UND (+2 Pkt.): Oktette 1–3 bleiben (192.168.10); Oktett 4: 11001000 ∧ 11000000 = 11000000₂ = 192₁₀ → Netz-ID = 192.168.10.192.\n• Bedingung „Selbes Netz“ (+2 Pkt.): Zwei Clients sind im selben Netz, wenn ihr Netzanteil gleich (=) UND ihr Hostanteil ungleich (≠) ist.",
      faModel:"اکتت ۱: 192 = 11000000 | اکتت ۴: 200 = 11001000. با عملگر UND روی اکتت چهارم (200 ∧ 192) نتیجه 192 می‌شود، پس Netz-ID برابر 192.168.10.192 است. شرط هم‌شبکه بودن: Netzanteil برابر (=) و Hostanteil نابرابر (≠)." },

    { id:"lf3_op8", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45", pts:6,
      deQ:"Vergleichen Sie Hub (Layer 1) und Switch (Layer 2) anhand von 4 Kriterien und grenzen Sie die MAC-Adresstabelle eines Switches sauber von der ARP-Tabelle eines Endgeräts ab.",
      faQ:"هاب (لایه ۱) و سوئیچ (لایه ۲) را در ۴ معیار مقایسه کن و فرق دقیق MAC-Adresstabelle روی سوئیچ را با ARP-Tabelle روی کامپیوتر توضیح بده.",
      keywords:["Layer 1","Layer 2","Kollisionsdomäne","Vollduplex","MAC-Adresstabelle","Port","ARP-Tabelle","arp -a"],
      deModel:"• Vergleich Hub vs. Switch (+4 Pkt.):\n  1. OSI-Schicht: Hub = Layer 1 | Switch = Layer 2.\n  2. Weiterleitung: Hub = an alle Ports (Flooding) | Switch = gezielt (Unicast) anhand Ziel-MAC.\n  3. Kollisionsdomänen: Hub = 1 gemeinsame Kollisionsdomäne | Switch = trennt Kollisionsdomänen (je Port eine).\n  4. Duplex: Hub = Halbduplex | Switch = Vollduplex.\n• Abgrenzung (+2 Pkt.): Endgeräte/Router führen die ARP-Tabelle (IP | MAC | Type, abrufbar mit „arp -a“); ein Layer-2-Switch arbeitet primär mit der MAC-Adresstabelle / CAM-Table (Port | MAC).",
      faModel:"هاب (لایه ۱): ارسال به همه، ۱ حوزه برخورد، نیمه‌دوطرفه. سوئیچ (لایه ۲): ارسال هدفمند Unicast، هر پورت حوزه برخورد جدا، تمام‌دوطرفه. تفکیک کلیدی: کامپیوتر/روتر = ARP-Tabelle (IP ↔ MAC با arp -a) | سوئیچ لایه ۲ = MAC-Adresstabelle (Port ↔ MAC)." },

    { id:"lf3_op9", tier:1, topic:"5. Hub/Switch, ARP, ICMP & RJ45", pts:5,
      deQ:"[Verkabelung RJ45 / 100BASE-TX] Nennen Sie die exakte Pinbelegung von 100BASE-TX, erklären Sie den Unterschied zwischen Straight-Through und Crossover (inkl. Auto-MDI-X) und was die LEDs LNK/ACT/100 TX anzeigen.",
      faQ:"[کابل‌کشی RJ45] پین‌بندی دقیق 100BASE-TX، تفاوت کابل Straight-Through و Crossover (با اشاره به Auto-MDI-X) و معنی چراغ‌های LNK / ACT / 100 TX را بنویس.",
      keywords:["Pin 1","Pin 2","Pin 3","Pin 6","Straight-Through","Crossover","Auto-MDI-X","LNK"],
      deModel:"• 100BASE-TX Pinbelegung (+2 Pkt.): Pin 1 = TX+, Pin 2 = TX-, Pin 3 = RX+, Pin 6 = RX- (Prüfungsfalle: nicht Pin 4!).\n• Kabeltypen (+2 Pkt.): Straight-Through (1:1) für ungleiche Geräte (PC ↔ Switch/Hub); Crossover (1↔3, 2↔6) für gleiche Geräte (PC ↔ PC, Switch ↔ Switch). Praxis: Moderne Ports passen sich via Auto-MDI-X automatisch an.\n• NIC-LEDs (+1 Pkt.): LNK = physische Verbindung (Link), ACT = Datenverkehr (Aktivität), 100 TX = 100-Mbit/s-Betrieb.",
      faModel:"پین‌های 100BASE-TX: پین ۱ (TX+)، ۲ (TX-)، ۳ (RX+) و ۶ (RX-). مستقیم (۱:۱) برای ناهمسان‌ها (PC↔Switch)؛ کراس (۱↔۳، ۲↔۶) برای همسان‌ها (PC↔PC) — امروزه Auto-MDI-X خودکار انجامش می‌دهد. چراغ‌ها: LNK (لینک فیزیکی)، ACT (ترافیک داده)، 100 TX (سرعت ۱۰۰ مگابیت)." },

    { id:"lf3_op10", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren", pts:5,
      deQ:"[Fehlerbild APIPA] Ein Mitarbeiter meldet: „Kein Internet am Arbeitsplatz!“ Sie prüfen mit „ipconfig“ und sehen: IPv4 169.254.12.88, Subnetzmaske 255.255.0.0, Standardgateway leer (0.0.0.0). Analysieren Sie Ursache, Funktionsweise und Folgen.",
      faQ:"[کیس عیب‌یابی APIPA] کارمندی می‌گوید اینترنت ندارد و در ipconfig آدرس 169.254.12.88، ماسک 255.255.0.0 و گیت‌وی خالی (0.0.0.0) می‌بینی. علت، مکانیزم و پیامد آن را تحلیل کن.",
      keywords:["APIPA","DHCP","169.254","255.255.0.0","0.0.0.0","lokal","Routing","periodisch"],
      deModel:"• Diagnose & Ursache (+2 Pkt.): Der Client befindet sich im APIPA-Modus (Zeroconf/IPAC), weil beim Start kein DHCP-Server erreichbar war (z. B. DHCP-Dienst ausgefallen, Switchport/Kabel gestört).\n• Funktionsweise (+1,5 Pkt.): Das OS weist sich selbst eine Adresse aus 169.254.1.0 – 169.254.254.255 (Maske 255.255.0.0, Gateway 0.0.0.0) zu und sucht periodisch weiter nach einem DHCP-Server.\n• Folgen (+1,5 Pkt.): Lokale Kommunikation mit anderen APIPA-Clients im selben Segment ist möglich, aber kein Routing und kein Internetzugriff (da kein Gateway!).",
      faModel:"علت: در دسترس نبودن DHCP-Server باعث فعال شدن APIPA شده است. سیستم‌عامل خودکار IP از 169.254.1.0–169.254.254.255 با ماسک 255.255.0.0 و بدون گیت‌وی (0.0.0.0) می‌گیرد؛ ارتباط محلی با APIPAهای دیگر ممکن است ولی اینترنت/Routing قطع است و سیستم دوره‌ای دنبال DHCP می‌گردد." },

    { id:"lf3_op11", tier:1, topic:"6. APIPA, Router/DHCP & 5 Testverfahren", pts:6,
      deQ:"[Fehlerdiagnose 5 Testverfahren] Beschreiben Sie die 5 Netzwerk-Testverfahren (TV 1 bis TV 5) mit je einem Beispiel-ping und deuten Sie das Ergebnis: TV 3 OK, TV 2 OK, TV 4 OK, aber TV 5 schlägt fehl.",
      faQ:"[عیب‌یابی ۵ روش تست] هر ۵ روش تست شبکه (TV 1 تا TV 5) را با مثال ping بنویس و بگو اگر TV 3، TV 2 و TV 4 موفق ولی TV 5 ناموفق باشد مشکل کجاست؟",
      keywords:["TV 1","TV 2","127.0.0.1","Gateway","TV 5","netzfremde","Routing","WAN"],
      deModel:"• Die 5 Testverfahren (+4 Pkt.):\n  - TV 1 (Allg. Verbindungstest): ping <Ziel-IP> (z. B. 192.168.100.10)\n  - TV 2 (Segmentprüfung): ping <eigene IP> (z. B. 192.168.100.1) → NIC & eigene IP\n  - TV 3 (TCP/IP-Stack-Prüfung): ping 127.0.0.1 (localhost) → OS-Stack\n  - TV 4 (Gateway-Prüfung): ping <Gateway-IP> (z. B. 192.168.100.50) → Weg bis Netzgrenze\n  - TV 5 (Internetprüfung): ping <netzfremde IP> (z. B. 10.10.10.1) → Routing über Gateway\n• Diagnose (+2 Pkt.): Da TV 3, TV 2 und TV 4 erfolgreich sind, funktionieren PC, NIC, Kabel, Switch und LAN-Interface des Routers fehlerfrei. Der Fehler liegt im Routing des Routers, an der WAN-/ISP-Verbindung oder einer Firewall hinter dem Gateway.",
      faModel:"TV1=پینگ مقصد محلی، TV2=پینگ IP خودت، TV3=پینگ 127.0.0.1، TV4=پینگ گیت‌وی، TV5=پینگ IP خارج شبکه. وقتی تا TV4 جواب می‌دهد ولی TV5 قطع است، شبکه داخلی کاملاً سالم است و مشکل در Routing روتر یا سمت WAN/ISP است." },

    { id:"lf3_op12", tier:2, topic:"6. APIPA, Router/DHCP & 5 Testverfahren", pts:5,
      deQ:"Erläutern Sie den Aufbau eines Home-Routers (WAN vs. LAN/WLAN) und welche Aufgaben der integrierte DHCP-Server übernimmt.",
      faQ:"ساختار یک Home-Router (تفکیک WAN از LAN/WLAN) و وظایف سرور DHCP داخلی آن را توضیح بده.",
      keywords:["WAN","ISP","LAN","WLAN","DHCP","Pool","Subnetzmaske","Standardgateway"],
      deModel:"• WAN-Seite (+1,5 Pkt.): Der WAN-Port verbindet den Router mit dem Internetprovider (ISP) und bezieht dort in der Regel dynamisch per DHCP/PPPoE eine öffentliche IP-Adresse.\n• LAN-/WLAN-Seite (+1,5 Pkt.): Die integrierten LAN-Switch-Ports und der WLAN-Access-Point verbinden alle lokalen Heimgeräte im privaten Netz; NAT/Routing vermittelt zwischen LAN und WAN.\n• Interner DHCP-Server (+2 Pkt.): Vergibt automatisch private IPv4-Adressen aus einem definierten DHCP-Pool (z. B. 192.168.178.20–200) zusammen mit Subnetzmaske, Standardgateway und DNS-Server.",
      faModel:"پورت WAN رو به ISP است (دریافت IP عمومی)؛ پورت‌های LAN + وای‌فای برای دستگاه‌های داخلی هستند و NAT/Routing بین این دو پل می‌زند. سرور DHCP داخلی از یک Pool مشخص به‌طور خودکار IP خصوصی، Subnetzmaske، Standardgateway و DNS به کلاینت‌ها می‌دهد." }
  ],

  FLASHCARDS: [
    {id:"lf3_fc1", tier:1, de:"HS-G-01: Familie König (Ist vs. Soll)", fa:"وضعیت فعلی در برابر مطلوب خانه خانواده König", tip:"Ist: هاب قدیمی 10-Mbit، 1. TAE، سیم‌کشی شلخته | Soll: هر فرزند ۱ PC، وای‌فای کل خانه، پرینتر شبکه، اینترنت DSL (هنوز فیبر نیست)، روتر/سوئیچ جدید."},
    {id:"lf3_fc2", tier:1, de:"Skizzen-Regel (Ist & Soll)", fa:"قانون کشیدن نقشه‌های شبکه", tip:"همیشه دو نقشه کاملاً جداگانه (۱ نقشه Ist + ۱ نقشه Soll) همراه با Legende کامل بکش!"},
    {id:"lf3_fc3", tier:1, de:"4 Phasen des Kundengesprächs", fa:"۴ فاز مصاحبه مشتری (+ آماده‌سازی)", tip:"Vorbereitung (Ziel/Partner/Outfit) → ۱. اعتماد و تاثیر اولیه → ۲. گوش دادن + سوالات باز → ۳. راه‌حل اختصاصی (بدون کوهی از اطلاعات) → ۴. قرار گام بعدی."},
    {id:"lf3_fc4", tier:1, de:"„Wer richtig fragt, der führt!“", fa:"شعار طلایی فاز ۲ مصاحبه مشتری", tip:"Zuhören statt totquatschen! با سوالات باز (W-Fragen) نیاز واقعی مشتری را دقیق کشف کن و جلسه را هدایت کن."},
    {id:"lf3_fc5", tier:1, de:"4 Checklisten-Bereiche", fa:"۴ بخش اصلی چک‌لیست نیازسنجی", tip:"۱. Kontaktdaten ۲. Ist-Zustand (HW/SW/دیوارها و طبقات!) ۳. Soll-Zustand (دستگاه‌ها/وای‌فای/سرعت) ۴. Rahmenbedingungen (Budget/Zeit/Personal)."},
    {id:"lf3_fc6", tier:1, de:"7 Unterscheidungsmerkmale", fa:"۷ ویژگی تفکیک شبکه‌های ارتباطی", tip:"۱. Ausdehnung ۲. Topologie ۳. Übertragungsmedium ۴. Geschwindigkeit ۵. Betriebssystem ۶. Zugriffsverfahren ۷. Protokollstruktur."},
    {id:"lf3_fc7", tier:1, de:"Ausdehnung: PAN < LAN < MAN < WAN < GAN", fa:"ترتیب وسعت جغرافیایی شبکه‌ها", tip:"PAN (چند متر/بلوتوث) < LAN (ساختمان) < MAN (شهر) < WAN (کشور/قاره) < GAN (جهانی/اینترنت)."},
    {id:"lf3_fc8", tier:1, de:"Physische vs. logische Topologie", fa:"توپولوژی فیزیکی در برابر منطقی", tip:"فیزیکی = شکل سیم‌کشی روی زمین | منطقی = مسیر واقعی سیگنال (مثال: هاب فیزیکی Stern ولی منطقی Bus است!)."},
    {id:"lf3_fc9", tier:1, de:"CSMA/CD vs. CSMA/CA vs. Token Passing", fa:"روش‌های دسترسی به رسانه (Zugriffsverfahren)", tip:"CSMA/CD = اترنت سیمی Halbduplex (تشخیص برخورد) | CSMA/CA = وای‌فای (پرهیز از برخورد) | Token Passing = حلقه (بدون برخورد)."},
    {id:"lf3_fc10", tier:2, de:"Glasfaser (LWL) vs. Twisted-Pair", fa:"مقایسه فیبر نوری و کابل مسی", tip:"LWL: پالس نوری، کاملاً ضد EMV، برد کیلومتری ولی بدون PoE | Twisted-Pair (Cat5e–7): حداکثر ۱۰۰ متر، ارزان‌تر و پشتیبان PoE."},
    {id:"lf3_fc11", tier:2, de:"Brutto- vs. Nettodatenrate", fa:"سرعت ناخالص در برابر سرعت خالص", tip:"واحد شبکه: bit/s (1 Byte = 8 Bit). نرخ Netto به دلیل هدرها و سربار پروتکل (Overhead) همیشه کمتر از Brutto است."},
    {id:"lf3_fc12", tier:1, de:"Protokollfamilien (CISCO Kap. 3)", fa:"تکامل خانواده‌های پروتکل", tip:"TCP/IP = استاندارد باز IETF (RFC) | ISO/OSI = ۷ لایه (۱۹۷۷ ISO/ITU) | AppleTalk (۱۹۸۵) و Novell IPX (۱۹۸۳) ← از ۱۹۹۵ روی TCP/IP."},
    {id:"lf3_fc13", tier:1, de:"ISO/OSI 7 Schichten (1 → 7)", fa:"۷ لایه مدل OSI از پایین به بالا", tip:"۱ Bitübertragung → ۲ Sicherung → ۳ Vermittlung → ۴ Transport → ۵ Sitzung → ۶ Darstellung → ۷ Anwendung."},
    {id:"lf3_fc14", tier:1, de:"TCP/IP (4) ↔ ISO/OSI (7) Mapping", fa:"تطبیق ۴ لایه TCP/IP با ۷ لایه OSI", tip:"Netzwerkzugriff = OSI 1–2 | Internet = OSI 3 | Transport = OSI 4 | Anwendung = OSI 5–7."},
    {id:"lf3_fc15", tier:1, de:"PDUs & Kapselung (L7 → L1)", fa:"واحدهای داده هنگام کپسوله‌سازی", tip:"D-S-P-F-B: Daten (L5–7) → Segment (L4) → Paket (L3) → Frame (L2) → Bits (L1)."},
    {id:"lf3_fc16", tier:1, de:"TCP vs. UDP (Transportschicht)", fa:"مقایسه TCP و UDP در لایه ۴", tip:"TCP = اتصال‌گرا (verbindungsorientiert) و مطمئن | UDP = بدون اتصال (verbindungslos)، سریع و کم‌سربار (DNS, DHCP, VoIP)."},
    {id:"lf3_fc17", tier:1, de:"HTTP-Kapselungsbeispiel", fa:"آدرس‌ها در مثال HTTP", tip:"L4 (TCP): Src-Port 1025 → Dst-Port 80 | L3 (IP): Src-IP / Dst-IP | L2 (Ethernet II): Src-MAC / Dst-MAC + FCS."},
    {id:"lf3_fc18", tier:1, de:"IPv4-Struktur & Dualsystem", fa:"ساختار IPv4 و ارزش مکانی باینری", tip:"32 Bit = 4×8 Bit (Dezimal-Punkt). جدول اکتت: 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1. مثال: 192 = 1100 0000₂ | 255 = 1111 1111₂."},
    {id:"lf3_fc19", tier:1, de:"CIDR /24 = 255.255.255.0", fa:"معنی اسلش ۲۴ در IPv4", tip:"۲۴ بیت اول = ۱ (Netzanteil)، ۸ بیت آخر = ۰ (Hostanteil) ← کلاس C با ۲۵۴ آدرس هاست قابل استفاده (.0 = Netz-ID، .255 = Broadcast)."},
    {id:"lf3_fc20", tier:1, de:"Bitweises UND (∧) vs. ODER (∨)", fa:"جدول درستی UND و فرمول Netz-ID", tip:"Netz-ID = IP ∧ Subnetzmaske. در UND فقط 1 ∧ 1 = 1 است (بقیه 0)؛ در ODER فقط 0 ∨ 0 = 0 است."},
    {id:"lf3_fc21", tier:1, de:"Bedingung: Selbes Netz", fa:"دو شرط ارتباط مستقیم دو کلاینت در یک شبکه", tip:"Netzanteil باید برابر (=) باشد و Hostanteil باید نابرابر (≠ / != / <>) باشد (وگرنه IP-Konflikt!)."},
    {id:"lf3_fc22", tier:1, de:"Hub (L1) vs. Switch (L2)", fa:"مقایسه فنی هاب و سوئیچ", tip:"Hub (L1): ارسال به همه، ۱ حوزه برخورد، نیمه‌دوطرفه | Switch (L2): یادگیری Quell-MAC، ارسال هدفمند Unicast، جداسازی حوزه‌های برخورد، تمام‌دوطرفه."},
    {id:"lf3_fc23", tier:1, de:"ARP-Tabelle vs. MAC-Adresstabelle", fa:"تفکیک طلایی دو جدول شبکه", tip:"Endgeräte/Router: جدول ARP (IP | MAC | Type با arp -a) | Layer-2-Switch: جدول MAC / CAM-Table (Port | MAC)."},
    {id:"lf3_fc24", tier:1, de:"ARP-Ablauf (Request & Reply)", fa:"نحوه کار پروتکل ARP", tip:"IPv4 معلوم → MAC مجهول! Request به صورت Broadcast (FF:FF:FF:FF:FF:FF) به همه ← Reply به صورت Unicast فقط از هدف."},
    {id:"lf3_fc25", tier:1, de:"100BASE-TX RJ45 Pinbelegung", fa:"پین‌های فعال Fast Ethernet", tip:"TX+ = Pin 1 | TX- = Pin 2 | RX+ = Pin 3 | RX- = Pin 6! (تله امتحانی: هرگز Pin 4 نزن!)."},
    {id:"lf3_fc26", tier:1, de:"Straight-Through vs. Crossover", fa:"کابل مستقیم در برابر کراس‌اوور", tip:"ناهمسان (PC ↔ Switch/Hub) = 1:1 Straight-Through | همسان (PC ↔ PC, Switch ↔ Switch) = Crossover (1↔3, 2↔6) | مدرن = Auto-MDI-X."},
    {id:"lf3_fc27", tier:2, de:"NIC-LEDs & Kabeltester (STP/UTP)", fa:"چراغ‌های کارت شبکه و تستر کابل", tip:"LNK = لینک فیزیکی | ACT = ترافیک داده | 100 TX = سرعت ۱۰۰ مگابیت. تستر T568B: چراغ G (شیلد) در STP روشن و در UTP خاموش است."},
    {id:"lf3_fc28", tier:1, de:"ICMP (Layer 3 / ping)", fa:"پروتکل عیب‌یابی ICMP", tip:"روی لایه ۳ (Internet/Vermittlung) کار می‌کند؛ دستور ping از ICMP Echo Request و ICMP Echo Reply استفاده می‌کند."},
    {id:"lf3_fc29", tier:1, de:"APIPA (Zeroconf / IPAC)", fa:"آدرس اضطراری هنگام نبود DHCP", tip:"بازه 169.254.1.0 – 169.254.254.255، ماسک 255.255.0.0، گیت‌وی 0.0.0.0 → محلی ✅، اینترنت ❌، جستجوی دوره‌ای DHCP (بررسی: ipconfig)."},
    {id:"lf3_fc30", tier:1, de:"Die 5 Netzwerk-Testverfahren (ping)", fa:"۵ روش تست استاندارد شبکه", tip:"TV1: Ziel-IP | TV2: Eigene IP (NIC) | TV3: 127.0.0.1 (Stack) | TV4: Gateway-IP | TV5: Netzfremde IP (Routing/Internet)."}
  ],

  // Unlimited Course-Specific LF03 Generator (4 Serious Engines: Binär↔Dezimal, IPv4 ∧ Subnetzmaske, OSI/PDU/TCP-IP, 5-Testverfahren Diagnosis)
  generateQuestion: function(mode) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
    const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const toBin8 = n => {
      const s = n.toString(2).padStart(8, "0");
      return s.slice(0, 4) + " " + s.slice(4);
    };

    // 1. Binär ↔ Dezimal (0..255)
    const genBinaryDecimal = () => {
      const interesting = [10, 12, 24, 32, 42, 48, 64, 85, 96, 100, 115, 127, 128, 130, 144, 150, 168, 170, 172, 192, 195, 200, 212, 224, 240, 248, 252, 254, 255];
      const n = Math.random() < 0.7 ? pick(interesting) : randInt(5, 254);
      const binStr = toBin8(n);
      const weights = [128, 64, 32, 16, 8, 4, 2, 1];
      const activeWeights = weights.filter((w) => (n & w) !== 0);
      const sumExpr = activeWeights.join(" + ");

      // Build 3 realistic bit-flip distractors
      const distSet = new Set([n]);
      let guard = 0;
      while (distSet.size < 4 && guard < 40) {
        guard++;
        const bit = pick([1, 2, 4, 8, 16, 32, 64, 128]);
        const cand = n ^ bit;
        if (cand >= 0 && cand <= 255) distSet.add(cand);
      }
      const vals = shuffle([...distSet]);

      if (Math.random() < 0.5) {
        // Dezimal → Binär
        const opts = vals.map(v => ({ de: `${toBin8(v)}₂`, fa: `${toBin8(v)}₂` }));
        return {
          id: "inf_lf3_" + Math.random().toString(36).slice(2, 9),
          topic: "4. IPv4, Binär & UND-Verknüpfung",
          deQ: `[Binär-Trainer] Wandeln Sie das Dezimal-Oktett ${n}₁₀ in die korrekte 8-Bit-Binärdarstellung (Basis 2) um!`,
          faQ: `[تمرین تبدیل دودویی] عدد دهدهی ${n} را به نمایش دودویی ۸ بیتی (مبنای ۲) تبدیل کن!`,
          deTable: { headers: ["Stellenwert", "128", "64", "32", "16", "8", "4", "2", "1"], rows: [["Potenz", "2⁷", "2⁶", "2⁵", "2⁴", "2³", "2²", "2¹", "2⁰"]] },
          options: opts,
          ans: vals.indexOf(n),
          deExp: `${n}₁₀ = ${sumExpr} → 8-Bit-Dualzahl: ${binStr}₂.`,
          faExp: `ارزش‌های مکانی که جمعشان برابر <strong>${n}</strong> می‌شود: <code>${sumExpr}</code> ← پس باینری دقیقش می‌شود <strong>${binStr}₂</strong>!`,
          trapNote: "حتماً جایگاه هر ۸ بیت (از ۱۲۸ تا ۱) را دقیق جمع بزن؛ حتی جابه‌جایی یک بیت (مثلاً 8 با 16 یا 1 با 2) عدد را عوض می‌کند!",
          hook: "جدول طلایی Oktett: 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1"
        };
      } else {
        // Binär → Dezimal
        const opts = vals.map(v => ({ de: `${v}₁₀`, fa: `عدد دهدهی ${v}` }));
        return {
          id: "inf_lf3_" + Math.random().toString(36).slice(2, 9),
          topic: "4. IPv4, Binär & UND-Verknüpfung",
          deQ: `[Binär-Trainer] Welcher Dezimalzahl (0–255) entspricht das 8-Bit-Binäroktett ${binStr}₂?`,
          faQ: `[تمرین تبدیل دودویی] عدد باینری ۸ بیتی ${binStr}₂ معادل کدام عدد دهدهی است؟`,
          deTable: { headers: ["Stellenwert", "128", "64", "32", "16", "8", "4", "2", "1"], rows: [["Bits", ...n.toString(2).padStart(8, "0").split("")]] },
          options: opts,
          ans: vals.indexOf(n),
          deExp: `${binStr}₂ = ${sumExpr} = ${n}₁₀.`,
          faExp: `فقط ستون‌هایی که رقم <strong>1</strong> دارند را جمع می‌زنیم: <code>${sumExpr} = ${n}</code>!`,
          trapNote: "ستون‌های با رقم 0 را نادیده بگیر و حواست باشد آخرین بیت سمت راست (2⁰ = 1) را اگر 1 بود فراموش نکنی!",
          hook: "هرجا ۱ است جمع بزن: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1!"
        };
      }
    };

    // 2. IPv4 ∧ Subnetzmaske (Netz-ID & Gleiches-Netz-Check)
    const genIpv4AndSubnet = () => {
      const oct1 = pick([192, 172, 10]);
      const oct2 = oct1 === 192 ? 168 : (oct1 === 172 ? randInt(16, 31) : randInt(1, 50));
      const oct3 = randInt(1, 120);
      const maskChoices = [
        { cidr: 24, m4: 0, maskStr: "255.255.255.0" },
        { cidr: 25, m4: 128, maskStr: "255.255.255.128" },
        { cidr: 26, m4: 192, maskStr: "255.255.255.192" },
        { cidr: 27, m4: 224, maskStr: "255.255.255.224" }
      ];
      const mc = pick(maskChoices);

      if (Math.random() < 0.55) {
        // Compute Netz-ID via bitwise AND
        const hostOct = randInt(1, 250);
        const netOct = hostOct & mc.m4;
        const ipStr = `${oct1}.${oct2}.${oct3}.${hostOct}`;
        const netStr = `${oct1}.${oct2}.${oct3}.${netOct}`;
        const blockSize = 256 - mc.m4;
        const cands = new Set([netOct]);
        [0, 64, 128, 192, 224, (netOct + blockSize) % 256, hostOct].forEach(x => {
          if (cands.size < 4 && x >= 0 && x <= 255) cands.add(x);
        });
        while (cands.size < 4) cands.add(randInt(1, 254));
        const vals = shuffle([...cands]);
        const opts = vals.map(v => ({ de: `${oct1}.${oct2}.${oct3}.${v}`, fa: `Netz-ID: ${oct1}.${oct2}.${oct3}.${v}` }));
        return {
          id: "inf_lf3_" + Math.random().toString(36).slice(2, 9),
          topic: "4. IPv4, Binär & UND-Verknüpfung",
          deQ: `[UND-Rechner] Berechnen Sie die Netz-ID für die IPv4-Adresse ${ipStr} mit der Subnetzmaske ${mc.maskStr} (/${mc.cidr})!`,
          faQ: `[محاسبه Netz-ID با UND] آدرس شبکه (Netz-ID) برای IP برابر ${ipStr} با سابنت‌ماسک ${mc.maskStr} (/${mc.cidr}) چیست؟`,
          deTable: {
            headers: ["Oktett 4 (Binär)", "Wert", "Dezimal"],
            rows: [
              ["IP-Adresse", toBin8(hostOct), String(hostOct)],
              ["Subnetzmaske", toBin8(mc.m4), String(mc.m4)],
              ["Ergebnis (IP ∧ Maske)", "bitweise UND (nur 1∧1=1)", "?"]
            ]
          },
          options: opts,
          ans: vals.indexOf(netOct),
          deExp: `Oktette 1–3 bleiben (Maske 255). Oktett 4: ${toBin8(hostOct)} ∧ ${toBin8(mc.m4)} = ${toBin8(netOct)} = ${netOct} → Netz-ID = ${netStr}.`,
          faExp: `۳ اکتت اول چون ماسکشان ۲۵۵ است عیناً می‌مانند (<code>${oct1}.${oct2}.${oct3}</code>). در اکتت ۴ عملگر <strong>UND</strong> بین <code>${hostOct}</code> و <code>${mc.m4}</code> می‌شود <strong>${netOct}</strong> ← پس Netz-ID برابر <strong>${netStr}</strong> است!`,
          trapNote: "فقط جایی که هر دو بیت (IP و Maske) برابر 1 باشند نتیجه 1 می‌شود — با ODER قاطی نکن!",
          hook: "Netz-ID = IP ∧ Subnetzmaske (فقط 1 ∧ 1 = 1)!"
        };
      } else {
        // Gleiches-Netz-Check (Netzanteil = und Hostanteil ≠)
        const scenario = pick(["same", "diffNet", "conflict"]);
        const m4 = mc.m4 === 0 ? 192 : mc.m4;
        const cidr = m4 === 128 ? 25 : (m4 === 192 ? 26 : 27);
        const maskStr = `255.255.255.${m4}`;
        const step = 256 - m4;
        const baseA = pick([0, step]);
        const hA = baseA + randInt(2, step - 3);
        let hB;
        if (scenario === "same") {
          hB = baseA + randInt(2, step - 3);
          if (hB === hA) hB = baseA + ((hA - baseA + 1) % (step - 2)) + 1;
        } else if (scenario === "diffNet") {
          const baseB = baseA === 0 ? step : 0;
          hB = baseB + randInt(2, step - 3);
        } else {
          hB = hA;
        }
        const ipA = `${oct1}.${oct2}.${oct3}.${hA}`;
        const ipB = `${oct1}.${oct2}.${oct3}.${hB}`;
        const netA = `${oct1}.${oct2}.${oct3}.${hA & m4}`;
        const netB = `${oct1}.${oct2}.${oct3}.${hB & m4}`;
        const pool = [
          { k: "same", de: `Ja, fehlerfrei im selben Netz (gemeinsame Netz-ID ${netA}, Hostanteil ${hA} ≠ ${hB}).`, fa: `بله، بدون خطا در یک شبکه‌اند (Netz-ID مشترک ${netA} و هاست نابرابر).` },
          { k: "diffNet", de: `Nein, unterschiedliche Netze (PC A: ${netA} ≠ PC B: ${netB}) → Kommunikation nur über Router.`, fa: `خیر، در دو شبکه متفاوتند (${netA} ≠ ${netB}) ← ارتباط فقط از طریق روتر.` },
          { k: "conflict", de: `Nein, IP-Adresskonflikt! Netzanteil UND Hostanteil sind identisch (${ipA} = ${ipB}).`, fa: `خیر، IP-Konflikt! هم بخش شبکه و هم بخش هاست دقیقاً یکسانند.` },
          { k: "apipa", de: `Beide Clients befinden sich automatisch im APIPA-Bereich (169.254.x.x) ohne Routing.`, fa: `هر دو کلاینت در محدوده APIPA هستند و مسیریابی ندارند.` }
        ];
        const sh = shuffle(pool);
        return {
          id: "inf_lf3_" + Math.random().toString(36).slice(2, 9),
          topic: "4. IPv4, Binär & UND-Verknüpfung",
          deQ: `[Selbes-Netz-Check] Prüfen Sie für Subnetzmaske ${maskStr} (/${cidr}): Können PC A (${ipA}) und PC B (${ipB}) fehlerfrei direkt im selben Netz kommunizieren?`,
          faQ: `[بررسی هم‌شبکه بودن] با ماسک ${maskStr} (/${cidr})، آیا PC A (${ipA}) و PC B (${ipB}) بدون خطا در یک شبکه مشترک هستند؟`,
          options: sh.map(x => ({ de: x.de, fa: x.fa })),
          ans: sh.findIndex(x => x.k === scenario),
          deExp: `PC A ∧ Maske = ${netA} | PC B ∧ Maske = ${netB}. Regel: Netzanteil gleich (=) UND Hostanteil ungleich (≠).`,
          faExp: `با عملگر UND: شبکه PC A برابر <code>${netA}</code> و شبکه PC B برابر <code>${netB}</code> است. ${scenario === "same" ? "بخش شبکه برابر (=) و بخش هاست نابرابر (≠) ← پس هم‌شبکه و سالم!" : (scenario === "diffNet" ? "چون Netz-ID متفاوت است، هم‌شبکه نیستند و به روتر نیاز دارند!" : "هر دو دقیقاً یک IP دارند ← خطای IP-Adresskonflikt!")}`,
          trapNote: "فقط برابر بودن بخش شبکه کافی نیست — باید بخش Host حتماً نابرابر (≠) باشد!",
          hook: "هم‌شبکه سالم = Netzanteil (=) UND Hostanteil (≠)!"
        };
      }
    };

    // 3. OSI-Schicht / PDU / TCP-IP-Zuordnung
    const genOsiTcpPdu = () => {
      const bank = [
        { ask: "Übertragung roher elektrischer/optischer Signale über Kabel, Hub oder Repeater", ans: "OSI-Schicht 1: Bitübertragung (PDU: Bits · TCP/IP: Netzwerkzugriff)", fa: "لایه ۱ (Bitübertragung) — PDU: Bits" },
        { ask: "Physische MAC-Adressierung, Fehlererkennung (FCS), Layer-2-Switch und ARP", ans: "OSI-Schicht 2: Sicherung (PDU: Frame · TCP/IP: Netzwerkzugriff)", fa: "لایه ۲ (Sicherung) — PDU: Frame" },
        { ask: "Logische IPv4-/IPv6-Adressierung, Routing (Router), NAT, ICMP und OSPF/BGP", ans: "OSI-Schicht 3: Vermittlung/Netzwerk (PDU: Paket · TCP/IP: Internet)", fa: "لایه ۳ (Vermittlung) — PDU: Paket" },
        { ask: "Ende-zu-Ende-Kommunikation über Portnummern (z. B. 1025 ↔ 80) mit TCP oder UDP", ans: "OSI-Schicht 4: Transport (PDU: Segment · TCP/IP: Transport)", fa: "لایه ۴ (Transport) — PDU: Segment" },
        { ask: "Aufbau, Steuerung, Synchronisation und Abbau von Kommunikationssitzungen", ans: "OSI-Schicht 5: Sitzung (PDU: Daten · TCP/IP: Anwendung)", fa: "لایه ۵ (Sitzung) — PDU: Daten" },
        { ask: "Datenformatierung (UTF-8), Komprimierung und Verschlüsselung (TLS/SSL)", ans: "OSI-Schicht 6: Darstellung/Präsentation (PDU: Daten · TCP/IP: Anwendung)", fa: "لایه ۶ (Darstellung) — PDU: Daten" },
        { ask: "Direkte Benutzerdienste wie HTTP/HTTPS, DNS, DHCPv4/v6, SMTP, IMAP und FTP", ans: "OSI-Schicht 7: Anwendung (PDU: Daten · TCP/IP: Anwendung)", fa: "لایه ۷ (Anwendung) — PDU: Daten" }
      ];
      const target = pick(bank);
      const dist = shuffle(bank.filter(x => x.ans !== target.ans)).slice(0, 3);
      const sh = shuffle([target, ...dist]);
      return {
        id: "inf_lf3_" + Math.random().toString(36).slice(2, 9),
        topic: "3. OSI (7), TCP/IP (4) & Kapselung",
        deQ: `[OSI / TCP-IP Zuordnung] Welcher Schicht (inkl. PDU & TCP/IP-Ebene) ist folgende Aufgabe zuzuordnen: „${target.ask}“?`,
        faQ: `[تطبیق OSI / TCP-IP] وظیفه زیر به کدام لایه (به همراه PDU و لایه معادل TCP/IP) تعلق دارد؟`,
        options: sh.map(x => ({ de: x.ans, fa: x.fa })),
        ans: sh.findIndex(x => x.ans === target.ans),
        deExp: `Exakte Zuordnung: ${target.ans}.`,
        faExp: `این وظیفه دقیقاً مربوط به <strong>${target.fa}</strong> است.`,
        trapNote: "حواست به PDU هر لایه باشد: L4=Segment | L3=Paket | L2=Frame | L1=Bits!",
        hook: "D-S-P-F-B و ۴ لایه TCP/IP: [1–2 Netzwerkzugriff] [3 Internet] [4 Transport] [5–7 Anwendung]!"
      };
    };

    // 4. 5-Testverfahren-Fehlerdiagnose & APIPA
    const genFiveTestsDiagnosis = () => {
      const scenarios = [
        {
          de: "TV 3 (ping 127.0.0.1) schlägt bereits fehl.",
          fa: "همین اول کار TV 3 (ping 127.0.0.1) شکست می‌خورد.",
          k: "stack",
          exp: "Wenn schon 127.0.0.1 (localhost) nicht antwortet, liegt ein Defekt bzw. eine Fehlkonfiguration im lokalen TCP/IP-Stack des Betriebssystems vor."
        },
        {
          de: "TV 3 (ping 127.0.0.1) ist OK, aber TV 2 (ping eigene IP 192.168.100.1) schlägt fehl.",
          fa: "TV 3 (127.0.0.1) موفق است، ولی TV 2 (IP خود سیستم) ناموفق است.",
          k: "nic",
          exp: "Der OS-Stack läuft, aber die eigene Netzwerkkarte (NIC/Treiber/deaktiviert) oder lokale IP-Konfiguration ist gestört."
        },
        {
          de: "TV 3 (127.0.0.1) OK, TV 2 (192.168.100.1) OK, aber TV 4 (Gateway 192.168.100.50) und TV 1 (192.168.100.10) schlagen fehl; LNK-LED ist aus.",
          fa: "TV 3 و TV 2 موفق‌اند، اما پینگ گیت‌وی (TV 4) و هدف محلی (TV 1) قطع است و چراغ LNK خاموش است.",
          k: "lan",
          exp: "Eigener PC & NIC-Software arbeiten, aber die physische LAN-Verbindung (Patchkabel, Switch-Port oder falscher Kabeltyp) ist unterbrochen."
        },
        {
          de: "TV 3 (127.0.0.1) OK, TV 2 (192.168.100.1) OK, TV 4 (Gateway 192.168.100.50) OK, aber TV 5 (netzfremde IP 10.10.10.1) schlägt fehl.",
          fa: "تست‌های TV 3، TV 2 و TV 4 (گیت‌وی) همگی موفق‌اند، ولی TV 5 (IP خارج شبکه 10.10.10.1) ناموفق است.",
          k: "wan",
          exp: "Das interne LAN bis zum Router ist komplett intakt — der Fehler liegt beim Routing am Router, am WAN-/ISP-Anschluss oder einer Firewall."
        },
        {
          de: "ipconfig zeigt IPv4 169.254.88.14, Subnetzmaske 255.255.0.0 und kein Standardgateway (0.0.0.0); Internet ist nicht erreichbar.",
          fa: "دستور ipconfig آدرس 169.254.88.14 با ماسک 255.255.0.0 و گیت‌وی خالی 0.0.0.0 نشان می‌دهد.",
          k: "apipa",
          exp: "APIPA-Modus (169.254.1.0–169.254.254.255): Kein DHCP-Server erreichbar → nur lokale Segment-Kommunikation, kein Gateway/Routing!"
        }
      ];
      const sc = pick(scenarios);
      const pool = [
        { k: "stack", de: "Fehler im lokalen TCP/IP-Protokollstack des Betriebssystems (OS-Ebene).", fa: "خطا در TCP/IP-Stack خود سیستم‌عامل." },
        { k: "nic", de: "Fehler an der eigenen Netzwerkkarte (NIC/Treiber/deaktiviert) oder der eigenen IP-Konfiguration.", fa: "خطا در کارت شبکه (NIC/درایور) یا تنظیمات IP خود سیستم." },
        { k: "lan", de: "Unterbrechung auf der physischen LAN-Strecke (RJ45-Kabel, Switch-Port oder LNK-Ausfall).", fa: "قطعی در مسیر فیزیکی LAN (کابل RJ45 یا پورت سوئیچ)." },
        { k: "wan", de: "Fehler beim Routing am Router, an der WAN-/ISP-Verbindung oder an einer Firewall hinter dem Gateway.", fa: "خطا در Routing روتر، اتصال WAN/ISP یا فایروال بعد از گیت‌وی." },
        { k: "apipa", de: "Kein DHCP-Server erreichbar → Client nutzt APIPA (169.254.x.x, Maske 255.255.0.0, kein Gateway/Internet).", fa: "نبود DHCP-Server ← فعال شدن APIPA (169.254.x.x بدون گیت‌وی و اینترنت)." }
      ];
      const right = pool.find(p => p.k === sc.k);
      const others = shuffle(pool.filter(p => p.k !== sc.k)).slice(0, 3);
      const sh = shuffle([right, ...others]);
      return {
        id: "inf_lf3_" + Math.random().toString(36).slice(2, 9),
        topic: "6. APIPA, Router/DHCP & 5 Testverfahren",
        deQ: `[Fehlerdiagnose 5 Testverfahren] Analysieren Sie folgenden Befund am Client: „${sc.de}“ Was ist die wahrscheinlichste Ursache?`,
        faQ: `[عیب‌یابی با ۵ تست شبکه] این نتیجه تست را تحلیل کن: «${sc.fa}» محتمل‌ترین علت چیست؟`,
        options: sh.map(x => ({ de: x.de, fa: x.fa })),
        ans: sh.findIndex(x => x.k === sc.k),
        deExp: sc.exp,
        faExp: `تحلیل دقیق مرحله‌به‌مرحله: <strong>${right.fa}</strong>.`,
        trapNote: "همیشه ببین آخرین تستی که موفق بوده کدام است — خطا دقیقاً در پله بعدی بعد از آخرین تست موفق رخ داده است!",
        hook: "نردبان عیب‌یابی: 127.0.0.1 (Stack) → Eigene IP (NIC) → Kabel/Switch → Gateway (TV4) → Fremd/WAN (TV5)!"
      };
    };

    const generators = mode === "calc"
      ? [genBinaryDecimal, genIpv4AndSubnet]
      : [genBinaryDecimal, genIpv4AndSubnet, genOsiTcpPdu, genFiveTestsDiagnosis];
    return pick(generators)();
  }
});
// END OF course_lf03_netzwerk.js
