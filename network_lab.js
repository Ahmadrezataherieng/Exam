// Interactive Graphical Network Lab V5.2 — BBS GuT Trier (LF03: Clients in Netzwerke einbinden)
// 4 Engineering-Grade Interactive Stations:
//   1. ISO/OSI (7 Schichten) <-> TCP/IP (4 Schichten) + Live HTTP Encapsulation Stepper + Mini Drill
//   2. IPv4 8-Bit Binary Ruler & Trainer + Live Bitwise UND (^) Subnet Comparator
//   3. Die 5 Testverfahren (ping / ICMP) + Familie Koenig LAN SVG Topology + Live CMD + 6 Faults & Mystery Mode
//   4. RJ45 100BASE-TX (Straight vs. Crossover SVG + Quiz) + Hub (L1) vs. Switch (L2) Live ARP & MAC-Table Simulator
// DSGVO-clean: No personal data, teacher contacts, passwords, or internal URLs.
(function () {
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  // =========================================================================
  // DATA: STATION 1 — ISO/OSI (7) <-> TCP/IP (4) & ENCAPSULATION
  // =========================================================================
  const OSI_LAYERS = [
    {
      num: 7, nameDe: "Anwendung", nameEn: "Application", color: "#3b82f6",
      tcpId: "app", tcpName: "4 · Anwendung (OSI 5–7)", pdu: "Daten",
      protocols: ["HTTP / HTTPS", "DNS", "DHCPv4 / v6", "SMTP / IMAP / POP3", "FTP / SFTP", "SSH", "REST"],
      hardware: ["Endgerät / Anwendungssoftware", "Proxy / Application Gateway"],
      addr: "URL, Domainname, E-Mail-Adresse",
      deDef: "Schnittstelle zwischen Benutzeranwendungen (Browser, Mail-Client) und dem Netzwerk. Stellt konkrete Netzwerkdienste wie Webseitenabruf, Namensauflösung (DNS) und dynamische IP-Vergabe (DHCP) bereit.",
      faExp: "بالاترین لایه که کاربر مستقیم با آن کار می‌کند! مرورگر (HTTP/HTTPS)، ایمیل (SMTP/IMAP)، تبدیل نام به IP (DNS) و گرفتن خودکار IP (DHCP) همگی اینجا هستند."
    },
    {
      num: 6, nameDe: "Präsentation (Darstellung)", nameEn: "Presentation", color: "#6366f1",
      tcpId: "app", tcpName: "4 · Anwendung (OSI 5–7)", pdu: "Daten",
      protocols: ["TLS / SSL", "UTF-8 / ASCII", "JPEG / PNG / MP4", "GZIP / ZIP", "MIME"],
      hardware: ["Software / Betriebssystem"],
      addr: "Datenformat & Zeichensatz",
      deDef: "Übersetzt Daten in ein einheitliches Format, übernimmt Zeichensatzcodierung (z. B. UTF-8), Datenkomprimierung sowie Verschlüsselung (TLS/SSL) für sichere Übertragung.",
      faExp: "مترجم و رمزنگار شبکه! اینجا داده‌ها به فرمت استاندارد (مثل UTF-8 یا JSON) درمی‌آیند، فشرده می‌شوند و با TLS/SSL رمزنگاری می‌شوند تا سر راه شنود نشوند."
    },
    {
      num: 5, nameDe: "Sitzung", nameEn: "Session", color: "#8b5cf6",
      tcpId: "app", tcpName: "4 · Anwendung (OSI 5–7)", pdu: "Daten",
      protocols: ["NetBIOS", "RPC", "SIP", "SMB-Session", "Sockets / Dialogsteuerung"],
      hardware: ["Software / Betriebssystem"],
      addr: "Session-ID / Dialogpunkte",
      deDef: "Steuert den geordneten Auf-, Um- und Abbau von Kommunikationssitzungen (Dialogsteuerung) und setzt Synchronisationspunkte (Checkpoints) bei Verbindungsabbrüchen.",
      faExp: "مدیر نشست و هماهنگ‌کننده گفتگو بین دو برنامه! مشخص می‌کند مکالمه کی شروع شود، در صورت قطعی از کجا ادامه یابد و کی تمیز بسته شود."
    },
    {
      num: 4, nameDe: "Transport", nameEn: "Transport", color: "#06b6d4",
      tcpId: "trans", tcpName: "3 · Transport (OSI 4)", pdu: "Segment (TCP) / Datagramm (UDP)",
      protocols: ["TCP (verbindungsorientiert)", "UDP (verbindungslos)"],
      hardware: ["Betriebssystem-Stack", "Stateful Firewall"],
      addr: "Portnummern (z. B. Client 1025 ↔ Server 80)",
      deDef: "Sichert die Ende-zu-Ende-Kommunikation zwischen Anwendungen mittels Portnummern. TCP arbeitet zuverlässig mit 3-Wege-Handshake und Flusskontrolle; UDP ist schnell und verbindungslos (z. B. Streaming, DNS).",
      faExp: "لایه پورت‌ها! یک سیستم ممکن است همزمان مرورگر و ایمیل باز داشته باشد؛ لایه ۴ با شماره پورت (مثلاً 80 برای وب) بسته را به برنامه دقیق می‌رساند. TCP مطمئن و اتصال‌گراست، UDP سریع و بدون اتصال."
    },
    {
      num: 3, nameDe: "Vermittlung (Netzwerk)", nameEn: "Network", color: "#10b981",
      tcpId: "net", tcpName: "2 · Internet (OSI 3)", pdu: "Paket",
      protocols: ["IPv4", "IPv6", "ICMPv4 / v6 (ping)", "NAT", "OSPF", "BGP", "IPsec"],
      hardware: ["Router (Layer 3)", "Layer-3-Switch"],
      addr: "Logische IP-Adresse (z. B. 192.168.100.1)",
      deDef: "Zuständig für logische Adressierung (IPv4/IPv6) und Wegfindung (Routing) über Netzwerkgrenzen hinweg. Router lesen die Ziel-IP im Paket-Header und entscheiden anhand ihrer Routing-Tabelle über den nächsten Hop.",
      faExp: "قلب آدرس‌دهی منطقی (IP) و مسیریابی (Routing)! هر وقت بسته باید از شبکه محلی خارج شود و به شبکه دیگری (مثل اینترنت) برود، Router روی لایه ۳ تصمیم می‌گیرد از کدام مسیر برود. دستور ping (ICMP) هم همین‌جاست!"
    },
    {
      num: 2, nameDe: "Sicherung", nameEn: "Data Link", color: "#f59e0b",
      tcpId: "access", tcpName: "1 · Netzwerkzugriff (OSI 1–2)", pdu: "Frame (Rahmen)",
      protocols: ["Ethernet II (IEEE 802.3)", "WLAN (IEEE 802.11)", "ARP", "VLAN (802.1Q)", "CSMA/CD & CA"],
      hardware: ["Switch (Layer 2)", "Bridge", "Netzwerkkarte (NIC)", "Access Point"],
      addr: "Physische MAC-Adresse (48 Bit, z. B. AA:11:00:00:00:01)",
      deDef: "Regelt die fehlerfreie Übertragung innerhalb eines lokalen Netzsegments (LAN) mittels 48-Bit-MAC-Adressen, Medienzugriff (CSMA/CD bzw. CSMA/CA) und Prüfsumme (FCS/CRC) im Frame-Trailer.",
      faExp: "لایه شبکه محلی (LAN)! اینجا Switch و کارت شبکه (NIC) با آدرس فیزیکی MAC کار می‌کنند، خطای انتقال را با FCS چک می‌کنند و پروتکل ARP آدرس IP محلی را به MAC تبدیل می‌کند."
    },
    {
      num: 1, nameDe: "Bitübertragung", nameEn: "Physical", color: "#ef4444",
      tcpId: "access", tcpName: "1 · Netzwerkzugriff (OSI 1–2)", pdu: "Bits",
      protocols: ["100BASE-TX", "1000BASE-T", "DSL", "LWL / Glasfaser", "Funksignale"],
      hardware: ["Hub (Layer 1)", "Repeater", "Twisted-Pair-Kabel", "RJ45-Stecker", "LWL-Kabel"],
      addr: "Keine Adressierung (nur elektrische/optische/Funk-Signale)",
      deDef: "Überträgt den rohen Bitstrom (0 und 1) über das physikalische Medium als elektrische Spannungsimpulse (Kupfer), Lichtimpulse (Glasfaser/LWL) oder Funkwellen (WLAN). Definiert Stecker, Pinbelegung und Pegel.",
      faExp: "پایین‌ترین لایه کاملاً فیزیکی! اینجا دیگر خبری از IP یا MAC نیست — فقط تبدیل صفر و یک‌ها به پالس برق (کابل مسی)، نور (فیبر نوری) یا موج رادیویی (وای‌فای). هاب، ریپیتر و کابل RJ45 روی این لایه هستند."
    }
  ];

  const TCPIP_LAYERS = [
    {
      id: "app", num: 4, nameDe: "Anwendung", osiRange: "OSI 5–7", osiNums: [7, 6, 5],
      color: "#6366f1", pdu: "Daten",
      protocols: ["HTTP/HTTPS", "DNS", "DHCP", "SMTP/IMAP", "FTP", "TLS/SSL"],
      hardware: ["Endgeräte / Server / Proxy"],
      deDef: "Fasst die OSI-Schichten 5 (Sitzung), 6 (Präsentation) und 7 (Anwendung) zusammen. Bietet anwendungsnahe Dienste, Datenkodierung, Verschlüsselung und Sitzungssteuerung.",
      faExp: "در مدل عملی ۴لایه TCP/IP، سه لایه بالای OSI (یعنی ۵، ۶ و ۷) با هم یکی شده‌اند و «لایه کاربرد (Anwendung)» را می‌سازند."
    },
    {
      id: "trans", num: 3, nameDe: "Transport", osiRange: "OSI 4", osiNums: [4],
      color: "#06b6d4", pdu: "Segment / Datagramm",
      protocols: ["TCP", "UDP"],
      hardware: ["OS-Transport-Stack", "Firewall"],
      deDef: "Entspricht direkt OSI-Schicht 4. Regelt die Ende-zu-Ende-Kommunikation über Ports sowie Zuverlässigkeit (TCP) oder Geschwindigkeit (UDP).",
      faExp: "دقیقاً معادل لایه ۴ OSI است! ارتباط برنامه به برنامه با شماره پورت (TCP مطمئن vs UDP سریع)."
    },
    {
      id: "net", num: 2, nameDe: "Internet", osiRange: "OSI 3", osiNums: [3],
      color: "#10b981", pdu: "Paket",
      protocols: ["IPv4", "IPv6", "ICMP", "NAT", "OSPF"],
      hardware: ["Router"],
      deDef: "Entspricht direkt OSI-Schicht 3 (Vermittlung). Übernimmt logische IP-Adressierung und Routing zwischen verschiedenen Netzwerken.",
      faExp: "دقیقاً معادل لایه ۳ OSI است! آدرس‌دهی منطقی IPv4/IPv6، مسیریابی با Router و تست با ICMP (ping)."
    },
    {
      id: "access", num: 1, nameDe: "Netzwerkzugriff", osiRange: "OSI 1–2", osiNums: [2, 1],
      color: "#f59e0b", pdu: "Frame / Bits",
      protocols: ["Ethernet (IEEE 802.3)", "WLAN (802.11)", "ARP", "100BASE-TX"],
      hardware: ["Switch (L2)", "NIC", "Hub (L1)", "Kabel / RJ45"],
      deDef: "Fasst OSI-Schicht 2 (Sicherung / MAC / Frame) und OSI-Schicht 1 (Bitübertragung / Kabel / Signale) zusammen — zuständig für den physischen Netzzugang im LAN.",
      faExp: "دو لایه پایین OSI (لایه ۱ فیزیکی و لایه ۲ MAC/Switch) در مدل TCP/IP یکجا «دسترسی شبکه (Netzwerkzugriff)» نام دارند."
    }
  ];

  const ENCAP_STEPS = [
    {
      dir: "send", side: "Sender (Web Client)", osi: 7, layerLabel: "Sender · L7–L5 (Anwendung)",
      pdu: "Daten", actionDe: "HTTP-Anfrage erzeugen (Nutzdaten)",
      actionFa: "مرورگر درخواست وب (HTTP GET) را به عنوان داده خام می‌سازد.",
      layers: ["data"],
      meta: { srcPort: "—", dstPort: "—", srcIp: "—", dstIp: "—", srcMac: "—", dstMac: "—" },
      wire: false
    },
    {
      dir: "send", side: "Sender (Web Client)", osi: 4, layerLabel: "Sender · L4 (Transport)",
      pdu: "Segment", actionDe: "Kapselung: TCP-Header voranstellen (Src-Port 1025 → Dst-Port 80)",
      actionFa: "کپسوله‌سازی لایه ۴: هدر TCP با پورت مبدا 1025 و پورت مقصد 80 (HTTP) اضافه می‌شود → تبدیل به Segment!",
      layers: ["tcp", "data"],
      meta: { srcPort: "1025 (Client)", dstPort: "80 (HTTP)", srcIp: "—", dstIp: "—", srcMac: "—", dstMac: "—" },
      wire: false
    },
    {
      dir: "send", side: "Sender (Web Client)", osi: 3, layerLabel: "Sender · L3 (Vermittlung)",
      pdu: "Paket", actionDe: "Kapselung: IPv4-Header hinzufügen (Src-IP 192.168.100.1 → Dst-IP 10.10.10.1)",
      actionFa: "کپسوله‌سازی لایه ۳: هدر IPv4 با IP مبدا و مقصد به Segment اضافه می‌شود → تبدیل به Paket!",
      layers: ["ip", "tcp", "data"],
      meta: { srcPort: "1025", dstPort: "80", srcIp: "192.168.100.1", dstIp: "10.10.10.1", srcMac: "—", dstMac: "—" },
      wire: false
    },
    {
      dir: "send", side: "Sender (Web Client)", osi: 2, layerLabel: "Sender · L2 (Sicherung)",
      pdu: "Frame", actionDe: "Kapselung: Ethernet-II-Header (MAC) + FCS-Prüfsumme am Ende anhängen",
      actionFa: "کپسوله‌سازی لایه ۲: هدر Ethernet II (آدرس MAC مبدا و مقصد) در ابتدا و کد خطایابی FCS در انتها اضافه می‌شود → تبدیل به Frame!",
      layers: ["eth", "ip", "tcp", "data", "fcs"],
      meta: { srcPort: "1025", dstPort: "80", srcIp: "192.168.100.1", dstIp: "10.10.10.1", srcMac: "AA:11:00:00:00:01", dstMac: "BB:22:00:00:00:80" },
      wire: false
    },
    {
      dir: "send", side: "Sender (Web Client)", osi: 1, layerLabel: "Sender · L1 (Bitübertragung)",
      pdu: "Bits", actionDe: "Serialisierung des Frames in rohe Bits (0/1) auf der Netzwerkkarte (NIC)",
      actionFa: "کارت شبکه کل Frame را به رشته‌ای از بیت‌های خام (۰ و ۱) تبدیل می‌کند تا آماده ارسال روی سیم شود.",
      layers: ["bits"],
      meta: { srcPort: "1025", dstPort: "80", srcIp: "192.168.100.1", dstIp: "10.10.10.1", srcMac: "AA:11:00:00:00:01", dstMac: "BB:22:00:00:00:80" },
      wire: false
    },
    {
      dir: "wire", side: "Übertragungsmedium", osi: 1, layerLabel: "Medium · Kabel / LWL / WLAN",
      pdu: "Bits (Signal)", actionDe: "Übertragung über das Medium als elektrische, optische oder Funksignale",
      actionFa: "بیت‌ها به شکل پالس الکتریکی، نور یا موج رادیویی از فرستنده به سمت گیرنده (وب‌سرور) حرکت می‌کنند.",
      layers: ["bits"],
      meta: { srcPort: "1025", dstPort: "80", srcIp: "192.168.100.1", dstIp: "10.10.10.1", srcMac: "AA:11:00:00:00:01", dstMac: "BB:22:00:00:00:80" },
      wire: true
    },
    {
      dir: "recv", side: "Empfänger (Webserver)", osi: 1, layerLabel: "Empfänger · L1 (Bitübertragung)",
      pdu: "Bits", actionDe: "Empfang der Signale und Rückwandlung in einen Bitstrom durch die Server-NIC",
      actionFa: "کارت شبکه وب‌سرور سیگنال‌ها را دریافت می‌کند و دوباره به بیت‌های ۰ و ۱ برمی‌گرداند.",
      layers: ["bits"],
      meta: { srcPort: "1025", dstPort: "80", srcIp: "192.168.100.1", dstIp: "10.10.10.1", srcMac: "AA:11:00:00:00:01", dstMac: "BB:22:00:00:00:80" },
      wire: false
    },
    {
      dir: "recv", side: "Empfänger (Webserver)", osi: 2, layerLabel: "Empfänger · L2 (Sicherung)",
      pdu: "Frame → Paket", actionDe: "Entkapselung: FCS prüfen, Ziel-MAC verifizieren, Ethernet-Header entfernen",
      actionFa: "باز کردن بسته در لایه ۲: صحت FCS و آدرس MAC مقصد چک می‌شود، سپس هدر Ethernet و FCS جدا می‌شوند.",
      layers: ["ip", "tcp", "data"],
      meta: { srcPort: "1025", dstPort: "80", srcIp: "192.168.100.1", dstIp: "10.10.10.1", srcMac: "✓ entfernt", dstMac: "✓ BB:22.. geprüft" },
      wire: false
    },
    {
      dir: "recv", side: "Empfänger (Webserver)", osi: 3, layerLabel: "Empfänger · L3 (Vermittlung)",
      pdu: "Paket → Segment", actionDe: "Entkapselung: Ziel-IP 10.10.10.1 bestätigen, IPv4-Header entfernen",
      actionFa: "باز کردن بسته در لایه ۳: آدرس IP مقصد (10.10.10.1) تأیید می‌شود و هدر IPv4 برداشته می‌شود.",
      layers: ["tcp", "data"],
      meta: { srcPort: "1025", dstPort: "80", srcIp: "✓ entfernt", dstIp: "✓ 10.10.10.1 geprüft", srcMac: "—", dstMac: "—" },
      wire: false
    },
    {
      dir: "recv", side: "Empfänger (Webserver)", osi: 4, layerLabel: "Empfänger · L4 (Transport)",
      pdu: "Segment → Daten", actionDe: "Entkapselung: Ziel-Port 80 dem Webserver-Dienst zuordnen, TCP-Header entfernen",
      actionFa: "باز کردن بسته در لایه ۴: با توجه به پورت مقصد 80، داده تحویل سرویس وب می‌شود و هدر TCP حذف می‌گردد.",
      layers: ["data"],
      meta: { srcPort: "✓ entfernt", dstPort: "✓ Port 80 (HTTP)", srcIp: "—", dstIp: "—", srcMac: "—", dstMac: "—" },
      wire: false
    },
    {
      dir: "recv", side: "Empfänger (Webserver)", osi: 7, layerLabel: "Empfänger · L7–L5 (Anwendung)",
      pdu: "Daten (HTTP)", actionDe: "Auslieferung der HTTP-Anfrage „GET /index.html“ an den Webserver-Prozess!",
      actionFa: "پایان موفق! وب‌سرور درخواست اصلی GET /index.html را کامل و سالم تحویل می‌گیرد و صفحه را ارسال می‌کند.",
      layers: ["data"],
      meta: { srcPort: "—", dstPort: "HTTP-Server", srcIp: "—", dstIp: "—", srcMac: "—", dstMac: "—" },
      wire: false
    }
  ];

  const OSI_DRILL_POOL = [
    {
      qDe: "Wie heißt die PDU (Protocol Data Unit) auf OSI-Schicht 3 (Vermittlung)?",
      qFa: "نام واحد داده (PDU) در لایه ۳ مدل OSI (لایه Vermittlung) چیست؟",
      opts: ["Frame", "Paket", "Segment", "Bits"], ans: 1,
      expDe: "OSI-Schicht 3 (Vermittlung / IP) arbeitet mit Paketen.",
      expFa: "در لایه ۳ (IP و روتر)، واحد داده همیشه Paket است. (لایه ۴ = Segment، لایه ۲ = Frame)."
    },
    {
      qDe: "Welche OSI-Schichten fasst die TCP/IP-Schicht „Netzwerkzugriff“ zusammen?",
      qFa: "لایه «Netzwerkzugriff» در مدل ۴لایه TCP/IP معادل کدام لایه‌های OSI است؟",
      opts: ["OSI 1 und 2", "OSI 2 und 3", "OSI 3 und 4", "OSI 5, 6 und 7"], ans: 0,
      expDe: "Netzwerkzugriff = OSI 1 (Bitübertragung) + OSI 2 (Sicherung).",
      expFa: "لایه Netzwerkzugriff دو لایه پایین OSI یعنی ۱ (فیزیکی) و ۲ (Sicherung/MAC) را در بر می‌گیرد."
    },
    {
      qDe: "Auf welcher OSI-Schicht arbeitet ein klassischer Switch mit seiner MAC-Adresstabelle?",
      qFa: "یک Switch کلاسیک با جدول MAC-Adresse خود روی کدام لایه OSI کار می‌کند؟",
      opts: ["Schicht 1 (Bitübertragung)", "Schicht 2 (Sicherung)", "Schicht 3 (Vermittlung)", "Schicht 4 (Transport)"], ans: 1,
      expDe: "Switches arbeiten auf Layer 2 (Sicherung / Data Link) anhand von MAC-Adressen und Frames.",
      expFa: "سوئیچ دستگاه لایه ۲ (Sicherung) است؛ هاب لایه ۱ و روتر لایه ۳ است!"
    },
    {
      qDe: "Welche PDU wird auf OSI-Schicht 2 (Sicherung) inkl. FCS-Prüfsumme gebildet?",
      qFa: "کدام PDU در لایه ۲ مدل OSI (همراه با کد خطایابی FCS) ساخته می‌شود؟",
      opts: ["Daten", "Segment", "Paket", "Frame"], ans: 3,
      expDe: "Auf Layer 2 (Ethernet / WLAN) heißt die PDU Frame (Rahmen).",
      expFa: "در لایه ۲ (Ethernet/MAC) به بسته داده Frame می‌گویند."
    },
    {
      qDe: "Welche TCP/IP-Schicht entspricht direkt OSI-Schicht 3 (Vermittlung)?",
      qFa: "کدام لایه در مدل TCP/IP دقیقاً معادل لایه ۳ OSI (Vermittlung) است؟",
      opts: ["Anwendung", "Transport", "Internet", "Netzwerkzugriff"], ans: 2,
      expDe: "OSI 3 (Vermittlung) entspricht exakt der Internet-Schicht im 4-Schichten-TCP/IP-Modell.",
      expFa: "لایه ۳ OSI (Vermittlung) در مدل TCP/IP دقیقاً «Internet» نامیده می‌شود."
    },
    {
      qDe: "Auf welcher OSI-Schicht werden Portnummern (TCP/UDP) zur Ende-zu-Ende-Zuordnung verwendet?",
      qFa: "شماره پورت‌ها (TCP/UDP) در کدام لایه OSI برای ارتباط برنامه به برنامه استفاده می‌شوند؟",
      opts: ["Schicht 2 (Sicherung)", "Schicht 3 (Vermittlung)", "Schicht 4 (Transport)", "Schicht 5 (Sitzung)"], ans: 2,
      expDe: "Ports (z. B. 80, 443, 53) gehören zu TCP/UDP auf OSI-Schicht 4 (Transport).",
      expFa: "پورت‌ها و پروتکل‌های TCP و UDP دقیقاً مال لایه ۴ (Transport) هستند."
    },
    {
      qDe: "Welches Gerät arbeitet rein auf OSI-Schicht 1 (Bitübertragung) ohne MAC- oder IP-Kenntnis?",
      qFa: "کدام دستگاه صرفاً روی لایه ۱ OSI (Bitübertragung) کار می‌کند و نه MAC می‌فهمد نه IP؟",
      opts: ["Hub / Repeater", "Layer-2-Switch", "Home-Router", "DNS-Server"], ans: 0,
      expDe: "Ein Hub verstärkt/verteilt nur elektrische Signale (Bits) auf Layer 1.",
      expFa: "هاب و ریپیتر دستگاه‌های لایه ۱ هستند و سیگنال را کورکورانه به همه پورت‌ها می‌فرستند."
    },
    {
      qDe: "Auf welcher OSI-Schicht ist die Verschlüsselung (TLS/SSL) und Zeichensatzkodierung (UTF-8) angesiedelt?",
      qFa: "رمزنگاری (TLS/SSL) و تبدیل فرمت/کدینگ کاراکترها (UTF-8) روی کدام لایه OSI قرار دارد؟",
      opts: ["Schicht 4 (Transport)", "Schicht 5 (Sitzung)", "Schicht 6 (Präsentation)", "Schicht 7 (Anwendung)"], ans: 2,
      expDe: "Schicht 6 (Präsentation / Darstellung) übernimmt Formatierung, Komprimierung und Verschlüsselung.",
      expFa: "لایه ۶ (Präsentation / Darstellung) مسئول فرمت، فشرده‌سازی و رمزنگاری است."
    },
    {
      qDe: "Welcher Schicht im OSI-Modell gehört das Diagnoseprotokoll ICMP (ping) an?",
      qFa: "پروتکل عیب‌یابی ICMP (که دستور ping از آن استفاده می‌کند) متعلق به کدام لایه OSI است؟",
      opts: ["Schicht 1 (Bitübertragung)", "Schicht 2 (Sicherung)", "Schicht 3 (Vermittlung)", "Schicht 7 (Anwendung)"], ans: 2,
      expDe: "ICMPv4/v6 arbeitet direkt auf OSI-Schicht 3 (Vermittlung / Internet-Schicht).",
      expFa: "ICMP و دستور ping جزو لایه ۳ (Vermittlung / Internet) هستند — سوال پرتکرار امتحان!"
    },
    {
      qDe: "Welche drei OSI-Schichten werden im TCP/IP-Modell zur Anwendungsschicht gebündelt?",
      qFa: "کدام سه لایه OSI در مدل TCP/IP با هم در «لایه Anwendung» ترکیب می‌شوند؟",
      opts: ["Schichten 1, 2 und 3", "Schichten 3, 4 und 5", "Schichten 4, 5 und 6", "Schichten 5, 6 und 7"], ans: 3,
      expDe: "OSI 5 (Sitzung), 6 (Präsentation) und 7 (Anwendung) = TCP/IP Anwendungsschicht.",
      expFa: "لایه‌های ۵، ۶ و ۷ مدل OSI در مدل TCP/IP یکجا لایه Anwendung را می‌سازند."
    }
  ];

  // =========================================================================
  // DATA: STATION 3 — 5 TESTVERFAHREN & FAULT DIAGNOSIS SCENARIOS
  // =========================================================================
  const FAULT_SCENARIOS = [
    {
      id: "normal",
      shortDe: "1. Normalbetrieb",
      shortFa: "۱. حالت سالم",
      titleDe: "Alles funktionsfähig (Normalbetrieb — Familie König LAN)",
      titleFa: "همه چیز سالم است (عملکرد عادی شبکه خانواده König)",
      ip: "192.168.100.1", mask: "255.255.255.0", gw: "192.168.100.50", dhcpOk: true, wanOk: true,
      failAt: null,
      diagDe: "Alle 5 Testverfahren (TV 1–TV 5) liefern Echo-Replies. Stack, NIC, LAN, Gateway und Internet sind voll funktionsfähig.",
      diagFa: "هر ۵ تست ping بدون خطا جواب می‌دهند: استک، کارت شبکه، کابل محلی، روتر/گیت‌وی و اینترنت همگی ۱۰۰٪ سالم هستند.",
      results: {
        "127.0.0.1": { ok: true, ms: "<1", ttl: 128 },
        "192.168.100.1": { ok: true, ms: "<1", ttl: 128 },
        "192.168.100.10": { ok: true, ms: "1", ttl: 128 },
        "192.168.100.50": { ok: true, ms: "2", ttl: 64 },
        "10.10.10.1": { ok: true, ms: "18", ttl: 54 }
      }
    },
    {
      id: "stack",
      shortDe: "2. TCP/IP-Stack defekt",
      shortFa: "۲. خرابی استک TCP/IP",
      titleDe: "TCP/IP-Protokollstack im Betriebssystem defekt",
      titleFa: "خرابی نرم‌افزاری استک TCP/IP داخل سیستم‌عامل",
      ip: "192.168.100.1", mask: "255.255.255.0", gw: "192.168.100.50", dhcpOk: true, wanOk: true,
      failAt: "stack",
      diagDe: "Bereits TV 3 (ping 127.0.0.1) schlägt mit „Allgemeiner Fehler“ fehl → Der lokale TCP/IP-Stack im Betriebssystem (oder Netzwerktreiber) ist defekt/deaktiviert.",
      diagFa: "حتی TV 3 یعنی ping 127.0.0.1 (لوپ‌بک خود سیستم) هم خطا می‌دهد! یعنی مشکل اصلاً از کابل یا روتر نیست؛ خود استک TCP/IP ویندوز یا درایور شبکه خراب است.",
      results: {
        "127.0.0.1": { ok: false, err: "PING: Fehler bei der Übertragung. Allgemeiner Fehler." },
        "192.168.100.1": { ok: false, err: "PING: Fehler bei der Übertragung. Allgemeiner Fehler." },
        "192.168.100.10": { ok: false, err: "PING: Fehler bei der Übertragung. Allgemeiner Fehler." },
        "192.168.100.50": { ok: false, err: "PING: Fehler bei der Übertragung. Allgemeiner Fehler." },
        "10.10.10.1": { ok: false, err: "PING: Fehler bei der Übertragung. Allgemeiner Fehler." }
      }
    },
    {
      id: "cable",
      shortDe: "3. Kabel / Switch-Port",
      shortFa: "۳. قطعی کابل / پورت سوئیچ",
      titleDe: "Netzwerkkabel getrennt oder Switch-Port defekt (Layer 1)",
      titleFa: "کابل شبکه قطع شده یا پورت سوئیچ خراب است (لایه ۱)",
      ip: "192.168.100.1", mask: "255.255.255.0", gw: "192.168.100.50", dhcpOk: true, wanOk: true,
      mediaDisconnected: true,
      failAt: "cable",
      diagDe: "TV 3 (127.0.0.1) und TV 2 (192.168.100.1) funktionieren lokal, aber TV 1 (LAN), TV 4 (GW) und TV 5 (Internet) scheitern → Physische Verbindung (Patchkabel / RJ45 / Switch-Port, LNK-LED aus!) unterbrochen.",
      diagFa: "پینگ 127.0.0.1 و IP خود سیستم سالم‌اند، ولی هیچ دستگاه دیگری (نه PC کناری، نه روتر) جواب نمی‌دهد! پس کابل شبکه کنده شده یا پورت سوئیچ خراب است (چراغ LNK خاموش!).",
      results: {
        "127.0.0.1": { ok: true, ms: "<1", ttl: 128 },
        "192.168.100.1": { ok: true, ms: "<1", ttl: 128 },
        "192.168.100.10": { ok: false, err: "Antwort von 192.168.100.1: Zielhost nicht erreichbar." },
        "192.168.100.50": { ok: false, err: "Antwort von 192.168.100.1: Zielhost nicht erreichbar." },
        "10.10.10.1": { ok: false, err: "PING: Fehler bei der Übertragung. Allgemeiner Fehler." }
      }
    },
    {
      id: "apipa",
      shortDe: "4. DHCP aus → APIPA",
      shortFa: "۴. قطعی DHCP (APIPA)",
      titleDe: "DHCP-Server ausgefallen → APIPA aktiv (169.254.x.x / 255.255.0.0)",
      titleFa: "سرور DHCP قطع شده و ویندوز آدرس اضطراری APIPA گرفته!",
      ip: "169.254.42.17", mask: "255.255.0.0", gw: "0.0.0.0", dhcpOk: false, wanOk: true,
      failAt: "apipa",
      diagDe: "ipconfig zeigt eine APIPA-Adresse (169.254.42.17), Subnetzmaske 255.255.0.0 und Standardgateway 0.0.0.0! Der DHCP-Server war nicht erreichbar → kein Zugriff auf 192.168.100.0/24 und kein Internet-Routing.",
      diagFa: "به محض زدن ipconfig مچش گرفته می‌شود! آدرس 169.254.42.17 با ماسک 255.255.0.0 و گیت‌وی 0.0.0.0 نشانه ۱۰۰٪ APIPA است: کلاینت نتوانسته DHCP را پیدا کند، بنابراین نه به شبکه 192.168.100.x وصل می‌شود و نه به اینترنت!",
      results: {
        "127.0.0.1": { ok: true, ms: "<1", ttl: 128 },
        "169.254.42.17": { ok: true, ms: "<1", ttl: 128 },
        "192.168.100.1": { ok: false, err: "Zeitüberschreitung der Anforderung." },
        "192.168.100.10": { ok: false, err: "Zeitüberschreitung der Anforderung." },
        "192.168.100.50": { ok: false, err: "Zeitüberschreitung der Anforderung." },
        "10.10.10.1": { ok: false, err: "PING: Fehler bei der Übertragung. Allgemeiner Fehler. (Kein Standardgateway: 0.0.0.0)" }
      }
    },
    {
      id: "wrong_gw",
      shortDe: "5. Falsches Gateway",
      shortFa: "۵. گیت‌وی اشتباه",
      titleDe: "Falsches Standardgateway konfiguriert (LAN OK, Gateway/Internet fail)",
      titleFa: "تنظیم اشتباه Default Gateway (شبکه محلی سالم، خروج به اینترنت قطع)",
      ip: "192.168.100.1", mask: "255.255.255.0", gw: "192.168.100.99", dhcpOk: true, wanOk: true,
      gwNote: "Client nutzt falsches Standardgateway 192.168.100.99 statt 192.168.100.50",
      failAt: "gateway",
      diagDe: "ipconfig zeigt falsches Standardgateway 192.168.100.99 (Soll: 192.168.100.50)! TV 3 (127.0.0.1), TV 2 (192.168.100.1) und TV 1 (LAN 192.168.100.10) funktionieren, aber Gateway (TV 4) und Internet (TV 5) scheitern.",
      diagFa: "توی ipconfig می‌بینی Standardgateway اشتباهی روی 192.168.100.99 تنظیم شده (به جای .50)! پینگ 127.0.0.1، سیستم خودت و PC اتاق کودک (.10) همگی سالم‌اند، اما Gateway (TV 4) و اینترنت (TV 5) قطع می‌شوند.",
      results: {
        "127.0.0.1": { ok: true, ms: "<1", ttl: 128 },
        "192.168.100.1": { ok: true, ms: "<1", ttl: 128 },
        "192.168.100.10": { ok: true, ms: "1", ttl: 128 },
        "192.168.100.99": { ok: false, err: "Antwort von 192.168.100.1: Zielhost nicht erreichbar." },
        "192.168.100.50": { ok: false, err: "Zeitüberschreitung der Anforderung. (Falsches Gateway konfiguriert)" },
        "10.10.10.1": { ok: false, err: "Zeitüberschreitung der Anforderung." }
      }
    },
    {
      id: "wan",
      shortDe: "6. WAN / ISP-Störung",
      shortFa: "۶. قطعی اینترنت (WAN/ISP)",
      titleDe: "WAN- / DSL-Störung beim Internetprovider (Gateway OK, Internet fail)",
      titleFa: "اختلال خط اینترنت / ISP (روتر جواب می‌دهد اما اینترنت قطع است)",
      ip: "192.168.100.1", mask: "255.255.255.0", gw: "192.168.100.50", dhcpOk: true, wanOk: false,
      failAt: "wan",
      diagDe: "TV 1 bis TV 4 (inkl. Gateway 192.168.100.50!) liefern Echo-Replies. Nur TV 5 (netzfremde IP 10.10.10.1) läuft in einen Timeout → Das lokale Netz ist fehlerfrei, die Störung liegt an der DSL/WAN-Verbindung oder beim ISP.",
      diagFa: "تا خود روتر/گیت‌وی (192.168.100.50) همه چیز سبز و عالی است! فقط TV 5 (آدرس بیرونی 10.10.10.1) Timeout می‌دهد؛ یعنی کل شبکه داخلی خانه سالم است و مشکل از خط DSL یا مخابرات (ISP) است.",
      results: {
        "127.0.0.1": { ok: true, ms: "<1", ttl: 128 },
        "192.168.100.1": { ok: true, ms: "<1", ttl: 128 },
        "192.168.100.10": { ok: true, ms: "1", ttl: 128 },
        "192.168.100.50": { ok: true, ms: "2", ttl: 64 },
        "10.10.10.1": { ok: false, err: "Zeitüberschreitung der Anforderung." }
      }
    }
  ];

  // =========================================================================
  // DATA: STATION 4 — RJ45 T568B PINS & CABLE CHOICE QUIZ
  // =========================================================================
  const RJ45_PINS = [
    { pin: 1, colorDe: "Weiß-Orange", hex: "#fb923c", stripe: true,  sig: "TX+", active: true },
    { pin: 2, colorDe: "Orange",      hex: "#ea580c", stripe: false, sig: "TX-", active: true },
    { pin: 3, colorDe: "Weiß-Grün",   hex: "#4ade80", stripe: true,  sig: "RX+", active: true },
    { pin: 4, colorDe: "Blau",        hex: "#3b82f6", stripe: false, sig: "—",   active: false },
    { pin: 5, colorDe: "Weiß-Blau",   hex: "#93c5fd", stripe: true,  sig: "—",   active: false },
    { pin: 6, colorDe: "Grün",        hex: "#16a34a", stripe: false, sig: "RX-", active: true },
    { pin: 7, colorDe: "Weiß-Braun",  hex: "#d97706", stripe: true,  sig: "—",   active: false },
    { pin: 8, colorDe: "Braun",       hex: "#78350f", stripe: false, sig: "—",   active: false }
  ];

  const CABLE_QUIZ = [
    {
      pair: "PC ↔ Switch", ans: "straight",
      deExp: "Ungleiche Geräte (MDI ↔ MDI-X): Der Switch kreuzt intern bereits TX/RX → Straight-Through (1:1 Patchkabel).",
      faExp: "دستگاه‌های ناهمسان (PC به Switch) ← کابل مستقیم (Straight-Through 1:1)، چون سوئیچ خودش داخل پورت جابه‌جایی TX/RX را انجام می‌دهد."
    },
    {
      pair: "PC ↔ PC", ans: "crossover",
      deExp: "Gleiche Geräte (MDI ↔ MDI): Beide senden auf Pin 1/2 → Crossover (1↔3, 2↔6) nötig (ohne Auto-MDI-X).",
      faExp: "دو دستگاه همسان (PC به PC) ← هر دو روی پین ۱ و ۲ ارسال می‌کنند، پس باید کابل Crossover (۱↔۳ و ۲↔۶) وصل شود!"
    },
    {
      pair: "Switch ↔ Switch", ans: "crossover",
      deExp: "Gleiche Geräte (MDI-X ↔ MDI-X): Klassisch Crossover (1↔3, 2↔6) — moderne Switches nutzen Auto-MDI-X.",
      faExp: "دو دستگاه همسان (Switch به Switch) ← در تئوری امتحان بدون Auto-MDI-X حتماً کابل Crossover لازم است."
    },
    {
      pair: "PC ↔ Router", ans: "crossover",
      deExp: "Prüfungsfalle! Router-LAN-Ports gelten wie PCs als MDI (gleiche Schnittstelle) → klassisch Crossover (1↔3, 2↔6).",
      faExp: "تله طلایی امتحان! پورت روتر هم مثل کارت شبکه PC از نوع MDI است؛ بنابراین اتصال مستقیم PC به Router (بدون سوئیچ وسط) در تئوری کابل Crossover می‌خواهد!"
    },
    {
      pair: "Switch ↔ Hub", ans: "crossover",
      deExp: "Beide sind Koppelgeräte (MDI-X ↔ MDI-X) → klassisch Crossover (1↔3, 2↔6) ohne Uplink-Port / Auto-MDI-X.",
      faExp: "هر دو (سوئیچ و هاب) از نوع تجهیزات اتصال MDI-X هستند؛ پس بدون پورت Uplink یا Auto-MDI-X کابل Crossover لازم دارند."
    }
  ];

  const SIM_HOSTS = [
    { id: "pc1", port: 1, label: "PC1", ip: "192.168.0.1", mac: "00-1A-2B-00-AA-01", shortMac: "AA:01", x: 110, y: 58 },
    { id: "pc2", port: 2, label: "PC2", ip: "192.168.0.2", mac: "00-1A-2B-00-BB-02", shortMac: "BB:02", x: 650, y: 58 },
    { id: "pc3", port: 3, label: "PC3", ip: "192.168.0.3", mac: "00-1A-2B-00-CC-03", shortMac: "CC:03", x: 110, y: 222 },
    { id: "pc4", port: 4, label: "PC4", ip: "192.168.0.4", mac: "00-1A-2B-00-DD-04", shortMac: "DD:04", x: 650, y: 222 }
  ];

  // =========================================================================
  // LAB STATE
  // =========================================================================
  const ST = {
    station: "osi", // "osi" | "ipv4" | "ping" | "cable"
    // Station 1
    selOsi: 7,
    selTcp: null,
    encapStep: 0,
    encapTimer: null,
    drillIdx: 0,
    drillPicked: null,
    drillScore: 0,
    drillTotal: 0,
    // Station 2
    bits: [0, 0, 0, 0, 0, 0, 0, 0],
    trainerActive: false,
    trainerTarget: 192,
    trainerStatus: null, // null | "ok" | "bad"
    trainerStreak: 0,
    ip1: "192.168.100.1",
    ip2: "192.168.100.10",
    mask: "255.255.255.0",
    // Station 3
    faultId: "normal",
    mysteryMode: false,
    mysteryRealId: "apipa",
    mysteryGuess: "",
    mysteryResult: null, // null | { ok, picked }
    cmdLogs: [
      { kind: "sys", text: "Microsoft Windows [Version 10.0.22631] — Azubi Pro Diagnose-Terminal" },
      { kind: "sys", text: "Tipp: Klicke auf einen Befehl (ipconfig / TV 1–5) oder gib ihn unten ein." }
    ],
    lastPing: null, // { cmd, target, ok, failAt, ts }
    // Station 4
    cableMode: "straight", // "straight" | "crossover"
    cableQuizIdx: 0,
    cableQuizPicked: null,
    simDevice: "hub", // "hub" | "switch"
    simStep: 0, // 0=idle, 1=arp_req, 2=arp_rep, 3=icmp_unicast (or hub_flood)
    simTimer: null,
    simArpTable: [], // [{ ip, mac, type }]
    simMacTable: [], // [{ port, mac, label }]
    simLogDe: "Bereit. Wähle Hub oder Switch und starte „Ping PC1 → PC2“.",
    simLogFa: "آماده اجرا! بین Hub (لایه ۱) و Switch (لایه ۲) انتخاب کن و دکمه «Ping PC1 → PC2» را بزن."
  };

  function stopAnimations() {
    if (ST.encapTimer) { clearInterval(ST.encapTimer); ST.encapTimer = null; }
    if (ST.simTimer) { clearTimeout(ST.simTimer); ST.simTimer = null; }
  }

  // =========================================================================
  // IPv4 MATH HELPERS (STATION 2)
  // =========================================================================
  function parseIPv4(str) {
    const parts = String(str || "").trim().split(".");
    if (parts.length !== 4) return null;
    const nums = [];
    for (const p of parts) {
      if (!/^\d{1,3}$/.test(p)) return null;
      const n = Number(p);
      if (n < 0 || n > 255) return null;
      nums.push(n);
    }
    return nums;
  }

  function isValidMask(octs) {
    if (!octs) return false;
    const bin = octs.map(o => o.toString(2).padStart(8, "0")).join("");
    return /^1*0*$/.test(bin) && bin.includes("1") && bin.includes("0");
  }

  function toBin8(n) { return (n & 255).toString(2).padStart(8, "0"); }

  function maskCidr(octs) {
    return octs.map(toBin8).join("").replace(/0/g, "").length;
  }

  function renderColoredBits(octVal, maskVal) {
    const b = toBin8(octVal);
    const m = toBin8(maskVal);
    let out = "";
    for (let i = 0; i < 8; i++) {
      const cls = m[i] === "1" ? "nl-bit-net" : "nl-bit-host";
      out += `<span class="${cls}">${b[i]}</span>`;
      if (i === 3) out += `<span class="nl-bit-gap"> </span>`;
    }
    return out;
  }

  // =========================================================================
  // STATION 1 RENDERER: OSI <-> TCP/IP + ENCAPSULATION + DRILL
  // =========================================================================
  function renderStation1() {
    const activeTcp = ST.selTcp ? TCPIP_LAYERS.find(t => t.id === ST.selTcp) : null;
    const activeOsi = !activeTcp ? (OSI_LAYERS.find(l => l.num === ST.selOsi) || OSI_LAYERS[0]) : null;
    const hiOsiNums = activeTcp ? activeTcp.osiNums : [activeOsi.num];
    const hiTcpId = activeTcp ? activeTcp.id : activeOsi.tcpId;

    // Build synchronized 7-row CSS Grid (OSI left | Mapping band | TCP/IP right)
    const osiButtonsHtml = OSI_LAYERS.map((l, idx) => {
      const isActive = hiOsiNums.includes(l.num);
      const isDirect = activeOsi && activeOsi.num === l.num;
      return `
        <button class="nl-osi-row ${isActive ? "is-hi" : ""} ${isDirect ? "is-selected" : ""}"
                data-osi="${l.num}" style="grid-row:${idx + 1}; --lcol:${l.color};"
                onclick="NETWORK_LAB.selectOsi(${l.num})">
          <span class="nl-layer-num" style="background:${l.color};">L${l.num}</span>
          <span class="nl-layer-main">
            <strong>${esc(l.nameDe)}</strong>
            <small>${esc(l.nameEn)}</small>
          </span>
          <span class="nl-pdu-pill">${esc(l.pdu.split(" ")[0])}</span>
        </button>`;
    }).join("");

    const tcpSpans = { app: "1 / 4", trans: "4 / 5", net: "5 / 6", access: "6 / 8" };
    const tcpButtonsHtml = TCPIP_LAYERS.map(t => {
      const isActive = hiTcpId === t.id;
      const isDirect = activeTcp && activeTcp.id === t.id;
      return `
        <div class="nl-map-band ${isActive ? "is-hi" : ""}" style="grid-row:${tcpSpans[t.id]}; --lcol:${t.color};" aria-hidden="true">
          <span>⇄</span>
        </div>
        <button class="nl-tcp-box ${isActive ? "is-hi" : ""} ${isDirect ? "is-selected" : ""}"
                data-tcp="${t.id}" style="grid-row:${tcpSpans[t.id]}; --lcol:${t.color};"
                onclick="NETWORK_LAB.selectTcp('${t.id}')">
          <span class="nl-tcp-num" style="background:${t.color};">TCP/IP ${t.num}</span>
          <strong>${esc(t.nameDe)}</strong>
          <small>${esc(t.osiRange)}</small>
          <span class="nl-pdu-pill">${esc(t.pdu)}</span>
        </button>`;
    }).join("");

    // Inspector card content
    const insp = activeTcp ? {
      badge: `TCP/IP Schicht ${activeTcp.num} (${activeTcp.osiRange})`,
      title: `${activeTcp.nameDe} (TCP/IP-Modell)`,
      color: activeTcp.color,
      pdu: activeTcp.pdu,
      counterpart: `OSI-Schichten ${activeTcp.osiNums.join(", ")}`,
      protocols: activeTcp.protocols,
      hardware: activeTcp.hardware,
      addr: activeTcp.id === "net" ? "IPv4 / IPv6" : activeTcp.id === "trans" ? "TCP / UDP Ports" : activeTcp.id === "access" ? "MAC-Adresse / Signale" : "Anwendungsdaten / URLs",
      deDef: activeTcp.deDef,
      faExp: activeTcp.faExp
    } : {
      badge: `OSI-Schicht ${activeOsi.num}`,
      title: `${activeOsi.num}. ${activeOsi.nameDe} (${activeOsi.nameEn})`,
      color: activeOsi.color,
      pdu: activeOsi.pdu,
      counterpart: activeOsi.tcpName,
      protocols: activeOsi.protocols,
      hardware: activeOsi.hardware,
      addr: activeOsi.addr,
      deDef: activeOsi.deDef,
      faExp: activeOsi.faExp
    };

    // Encapsulation Stepper
    const step = ENCAP_STEPS[ST.encapStep];
    const renderPacketParts = (parts) => parts.map(p => {
      if (p === "eth") return `<div class="nl-pkt-seg nl-pkt-eth"><strong>Eth-Hdr</strong><small>MAC AA:11→BB:22</small></div>`;
      if (p === "ip") return `<div class="nl-pkt-seg nl-pkt-ip"><strong>IPv4-Hdr</strong><small>192.168.100.1→10.10.10.1</small></div>`;
      if (p === "tcp") return `<div class="nl-pkt-seg nl-pkt-tcp"><strong>TCP-Hdr</strong><small>1025 → 80</small></div>`;
      if (p === "data") return `<div class="nl-pkt-seg nl-pkt-data"><strong>HTTP Daten</strong><small>GET /index.html</small></div>`;
      if (p === "fcs") return `<div class="nl-pkt-seg nl-pkt-fcs"><strong>FCS</strong><small>CRC-32</small></div>`;
      if (p === "bits") return `<div class="nl-pkt-seg nl-pkt-bits"><strong>01011001 11000000 10101000 01100100 00000001 ...</strong><small>Physischer Bitstrom (Layer 1)</small></div>`;
      return "";
    }).join("");

    // Mini Drill
    const dq = OSI_DRILL_POOL[ST.drillIdx % OSI_DRILL_POOL.length];

    return `
      <div class="card">
        <div class="nl-sec-head">
          <div>
            <h3>🌐 <span class="ltr" lang="de">Station 1: ISO/OSI (7 Schichten) ⇄ TCP/IP (4 Schichten)</span></h3>
            <p class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">روی هر لایه از مدل OSI یا TCP/IP کلیک کن تا هم‌ارز آن، واحد داده (PDU)، پروتکل‌ها، سخت‌افزار و نکته امتحانی‌اش را دقیق ببینی.</p>
          </div>
          <span class="tag tag-t3 ltr">Click any Layer</span>
        </div>

        <div class="nl-osi-grid ltr" lang="de">
          <div class="nl-col-head" style="grid-column:1;">ISO/OSI-Modell (7 Schichten)</div>
          <div class="nl-col-head" style="grid-column:2;">⇄</div>
          <div class="nl-col-head" style="grid-column:3;">TCP/IP-Modell (4 Schichten)</div>
          <div class="nl-osi-rows-wrap" style="grid-column:1 / 4;">
            ${osiButtonsHtml}
            ${tcpButtonsHtml}
          </div>
        </div>

        <div id="netlabOsiInspector" class="nl-inspector" style="border-top:4px solid ${insp.color};">
          <div class="nl-insp-top ltr" lang="de">
            <span class="nl-layer-num" style="background:${insp.color};padding:4px 10px;width:auto;">${esc(insp.badge)}</span>
            <h4 style="margin:0;color:var(--text);">${esc(insp.title)}</h4>
            <span class="tag tag-t2" style="margin-left:auto;">PDU: ${esc(insp.pdu)}</span>
          </div>
          <div class="nl-insp-meta ltr" lang="de">
            <div><span class="nl-meta-k">Zuordnung:</span> <strong>${esc(insp.counterpart)}</strong></div>
            <div><span class="nl-meta-k">Adressierung:</span> <strong>${esc(insp.addr)}</strong></div>
            <div><span class="nl-meta-k">Protokolle:</span> ${insp.protocols.map(p => `<span class="chip">${esc(p)}</span>`).join("")}</div>
            <div><span class="nl-meta-k">Hardware / Geräte:</span> ${insp.hardware.map(h => `<span class="chip" style="border-color:var(--ok);color:var(--ok);background:var(--ok-bg);">${esc(h)}</span>`).join("")}</div>
          </div>
          <div class="dual-block" style="margin-top:10px;">
            <div class="de-panel ltr" lang="de"><span class="de-panel-title">🇩🇪 Prüfungsdefinition (LF03 / IHK)</span>${esc(insp.deDef)}</div>
            <div class="fa-panel rtl fa-hideable" lang="fa"><span class="fa-panel-title">🇮🇷 توضیح خودمونی مربی</span>${esc(insp.faExp)}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="nl-sec-head">
          <div>
            <h3>📦 <span class="ltr" lang="de">Live HTTP-Kapselung &amp; Entkapselung</span> <span class="fa-hideable">(شبیه‌ساز کپسوله‌سازی بسته)</span></h3>
            <div class="ltr" style="font-size:0.82rem;color:var(--muted);margin-top:4px;">Web Client <code>192.168.100.1:1025</code> → Webserver <code>10.10.10.1:80</code></div>
          </div>
          <span class="tag tag-inf ltr" id="nlEncapStepBadge">Schritt ${ST.encapStep + 1} / ${ENCAP_STEPS.length}</span>
        </div>

        <div class="nl-encap-controls">
          <button class="pill pill-sm" onclick="NETWORK_LAB.encapReset()">⏮️ Reset</button>
          <button class="pill pill-sm" id="nlEncapPrev" onclick="NETWORK_LAB.encapStepBy(-1)" ${ST.encapStep === 0 ? "disabled" : ""}>⬅️ Prev</button>
          <button class="btn" style="padding:7px 14px;min-height:38px;font-size:0.84rem;" id="nlEncapNext" onclick="NETWORK_LAB.encapStepBy(1)" ${ST.encapStep === ENCAP_STEPS.length - 1 ? "disabled" : ""}>Next ➡️</button>
          <button class="pill pill-sm ${ST.encapTimer ? "active" : ""}" id="nlEncapPlay" onclick="NETWORK_LAB.encapTogglePlay()">${ST.encapTimer ? "⏸️ Pause" : "▶️ Auto-Play"}</button>
        </div>

        <div class="nl-encap-stage ltr" lang="de" id="nlEncapStage">
          <div class="nl-encap-head">
            <span class="tag ${step.dir === "send" ? "tag-t3" : (step.dir === "wire" ? "tag-t2" : "tag-inf")}">${esc(step.layerLabel)}</span>
            <strong style="color:var(--primary);">PDU: ${esc(step.pdu)}</strong>
          </div>

          <div class="nl-encap-visual ${step.wire ? "is-wire" : ""}" id="nlEncapVisual">
            ${renderPacketParts(step.layers)}
          </div>

          <div class="nl-encap-meta-grid">
            <div><small>Src / Dst Port (L4)</small><code>${esc(step.meta.srcPort)} → ${esc(step.meta.dstPort)}</code></div>
            <div><small>Src / Dst IP (L3)</small><code>${esc(step.meta.srcIp)} → ${esc(step.meta.dstIp)}</code></div>
            <div><small>Src / Dst MAC (L2)</small><code>${esc(step.meta.srcMac)} → ${esc(step.meta.dstMac)}</code></div>
          </div>

          <div class="dual-block" style="margin-top:10px;">
            <div class="de-panel ltr" lang="de" style="padding:10px 13px;"><strong>${esc(step.side)}:</strong> ${esc(step.actionDe)}</div>
            <div class="fa-panel rtl fa-hideable" lang="fa" style="padding:10px 13px;">${esc(step.actionFa)}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="nl-sec-head">
          <div>
            <h3>🎯 <span class="ltr" lang="de">Mini-Drill: Schicht, PDU &amp; TCP/IP-Zuordnung</span> <span class="fa-hideable">(تمرین سریع)</span></h3>
          </div>
          <span class="tag tag-t3 ltr">Score: ${ST.drillScore} / ${ST.drillTotal}</span>
        </div>
        <div class="de-box ltr" lang="de" style="margin-top:8px;"><div class="de-box-inner">${esc(dq.qDe)}</div></div>
        <div class="fa-box rtl fa-hideable" lang="fa">${esc(dq.qFa)}</div>
        <div class="nl-drill-opts ltr" lang="de">
          ${dq.opts.map((opt, i) => {
            let cls = "";
            if (ST.drillPicked !== null) {
              if (i === dq.ans) cls = "correct";
              else if (i === ST.drillPicked) cls = "wrong";
            }
            return `<button class="opt-btn ${cls}" ${ST.drillPicked !== null ? "disabled" : ""} onclick="NETWORK_LAB.pickDrill(${i})" style="min-height:46px;padding:11px 14px;">
              <div class="opt-de ltr"><span class="opt-letter">${["A","B","C","D"][i]}</span><span>${esc(opt)}</span></div>
            </button>`;
          }).join("")}
        </div>
        ${ST.drillPicked !== null ? `
          <div class="explain-box show ${ST.drillPicked === dq.ans ? "is-ok" : "is-bad"}" style="margin-top:12px;padding:14px;">
            <div class="ltr" lang="de" style="font-weight:700;">${ST.drillPicked === dq.ans ? "✅ Richtig!" : "❌ Falsch!"} ${esc(dq.expDe)}</div>
            <div class="fa-panel rtl fa-hideable" style="margin-top:8px;padding:9px 12px;">${esc(dq.expFa)}</div>
            <button class="btn" style="margin-top:10px;min-height:40px;" onclick="NETWORK_LAB.nextDrill()">🎲 Nächste Frage / سوال بعدی</button>
          </div>` : ""}
      </div>`;
  }

  // =========================================================================
  // STATION 2 RENDERER: 8-BIT RULER + TRAINER + IPv4 BITWISE UND (^)
  // =========================================================================
  function renderStation2() {
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    const decVal = ST.bits.reduce((acc, b, i) => acc + (b ? weights[i] : 0), 0);
    const activeWeights = weights.filter((_, i) => ST.bits[i] === 1);
    const eqStr = activeWeights.length ? `${activeWeights.join(" + ")} = ${decVal}₁₀` : `0 = 0₁₀`;
    const binStr = `${ST.bits.slice(0, 4).join("")} ${ST.bits.slice(4, 8).join("")}₂`;

    // IPv4 Comparator computation
    const o1 = parseIPv4(ST.ip1);
    const o2 = parseIPv4(ST.ip2);
    const om = parseIPv4(ST.mask);
    const maskValid = isValidMask(om);

    let compHtml = "";
    if (!o1 || !o2 || !om || !maskValid) {
      compHtml = `
        <div class="callout callout-trap">
          <div class="callout-head">⚠️ Ungültige Eingabe / ورودی نامعتبر</div>
          <div class="de-line">Bitte gültige IPv4-Adressen (je Oktett 0–255) und eine zusammenhängende Subnetzmaske (z. B. 255.255.255.0) eingeben.</div>
          <div class="fa-line fa-hideable">لطفاً دو IP معتبر (هر بخش بین ۰ تا ۲۵۵) و یک Subnetzmaske استاندارد (مثل 255.255.255.0) وارد کن.</div>
        </div>`;
    } else {
      const nid1 = o1.map((v, i) => v & om[i]);
      const nid2 = o2.map((v, i) => v & om[i]);
      const host1 = o1.map((v, i) => v & (~om[i] & 255));
      const host2 = o2.map((v, i) => v & (~om[i] & 255));
      const sameNet = nid1.every((v, i) => v === nid2[i]);
      const sameHost = host1.every((v, i) => v === host2[i]);
      const cidr = maskCidr(om);

      const nid1Str = nid1.join(".");
      const nid2Str = nid2.join(".");

      let verdictCls = "callout-tip", verdictDe = "", verdictFa = "", verdictCode = "";
      if (sameNet && !sameHost) {
        verdictCls = "callout-tip";
        verdictCode = "SELBES_NETZ";
        verdictDe = `✅ Selbes Netz! (Netz-ID identisch: ${nid1Str}/${cidr}, Hostanteil verschieden: ≠) → Direkter LAN-Verkehr über Switch ohne Gateway möglich.`;
        verdictFa = `✅ هر دو سیستم در یک شبکه (Selbes Netz) هستند! بخش شبکه دقیقاً برابر (${nid1Str}/${cidr}) و بخش هاست نابرابر است ← ارتباط مستقیم داخل LAN بدون نیاز به روتر/گیت‌وی!`;
      } else if (sameNet && sameHost) {
        verdictCls = "callout-trap";
        verdictCode = "IP_KONFLIKT";
        verdictDe = `⚠️ IP-Konflikt! (Netzanteil = ${nid1Str}/${cidr} UND Hostanteil identisch!) → Beide Hosts nutzen exakt dieselbe IPv4-Adresse (${o1.join(".")})!`;
        verdictFa = `⚠️ تداخل آدرس (IP-Konflikt)! بخش شبکه برابر است اما بخش هاست هم دقیقاً یکسان شده! دو دستگاه در یک شبکه هرگز نباید IP تکراری داشته باشند.`;
      } else {
        verdictCls = "callout-law";
        verdictCode = "FREMDES_NETZ";
        verdictDe = `🔀 Fremdes Netz! (Netz-ID 1 = ${nid1Str}/${cidr} ≠ Netz-ID 2 = ${nid2Str}/${cidr}) → Direkte LAN-Kommunikation nicht möglich; Routing über Default Gateway (Router) erforderlich!`;
        verdictFa = `🔀 دو شبکه مجزا (Fremdes Netz)! شناسه شبکه PC1 برابر ${nid1Str} و PC2 برابر ${nid2Str} است ← برای ارتباط حتماً باید از طریق Default Gateway (Router) مسیریابی شود!`;
      }

      const buildAndTable = (label, octs, nid) => `
        <div class="table-wrap" style="margin:10px 0;">
          <table class="cheat-table ltr nl-and-table" lang="de">
            <thead>
              <tr>
                <th style="text-align:left;min-width:118px;">${esc(label)}</th>
                <th style="text-align:left;">Oktett 1</th>
                <th style="text-align:left;">Oktett 2</th>
                <th style="text-align:left;">Oktett 3</th>
                <th style="text-align:left;">Oktett 4</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>IP</strong> <small>(${octs.join(".")})</small></td>
                ${octs.map((v, i) => `<td><div class="nl-bin-cell">${renderColoredBits(v, om[i])}</div><small class="nl-oct-dec">${v}</small></td>`).join("")}
              </tr>
              <tr>
                <td><strong>Maske</strong> <small>(/${cidr})</small></td>
                ${om.map(v => `<td><div class="nl-bin-cell">${renderColoredBits(v, v)}</div><small class="nl-oct-dec">${v}</small></td>`).join("")}
              </tr>
              <tr class="nl-and-res-row">
                <td><strong>UND (∧) → Netz-ID</strong></td>
                ${nid.map((v, i) => `<td><div class="nl-bin-cell">${renderColoredBits(v, om[i])}</div><strong class="nl-oct-res">${v}</strong></td>`).join("")}
              </tr>
            </tbody>
          </table>
        </div>`;

      compHtml = `
        <div id="netlabIpv4Verdict" class="callout ${verdictCls}" data-verdict="${verdictCode}" style="margin-top:12px;">
          <div class="callout-head ltr" lang="de">🔍 Ergebnis: Netz-ID 1 = ${nid1Str}/${cidr} | Netz-ID 2 = ${nid2Str}/${cidr}</div>
          <div class="de-line">${esc(verdictDe)}</div>
          <div class="fa-line fa-hideable">${esc(verdictFa)}</div>
        </div>
        <div class="nl-bit-legend ltr" lang="de">
          <span><i class="nl-leg-swatch nl-leg-net"></i> <strong>Netzanteil</strong> (Masken-Bit = 1)</span>
          <span><i class="nl-leg-swatch nl-leg-host"></i> <strong>Hostanteil</strong> (Masken-Bit = 0)</span>
          <span><strong>UND (∧):</strong> <code>0∧0=0</code> · <code>0∧1=0</code> · <code>1∧0=0</code> · <code style="background:var(--ok-bg);color:var(--ok);">1∧1=1</code></span>
        </div>
        ${buildAndTable("PC1 ∧ Maske", o1, nid1)}
        ${buildAndTable("PC2 ∧ Maske", o2, nid2)}
      `;
    }

    return `
      <div class="card">
        <div class="nl-sec-head">
          <div>
            <h3>🔢 <span class="ltr" lang="de">8-Bit-Stellenwerttafel (Binär ↔ Dezimal)</span></h3>
            <p class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">روی هر بیت کلیک کن تا بین ۰ و ۱ تغییر کند و جمع ده‌دهی آن را زنده ببینی.</p>
          </div>
          <button class="pill pill-sm ${ST.trainerActive ? "active" : ""}" id="nlBinTrainerToggle" onclick="NETWORK_LAB.toggleBinTrainer()">
            🧪 ${ST.trainerActive ? "خروج از حالت تمرین" : "حالت تمرین باینری"}
          </button>
        </div>

        ${ST.trainerActive ? `
          <div class="block-box" style="margin:10px 0 14px;border-color:var(--accent);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div class="ltr" lang="de"><strong>🧪 Binär-Trainer:</strong> Stelle den Dezimalwert <span class="chip" style="font-size:1.05rem;">${ST.trainerTarget}₁₀</span> binär ein!</div>
              <span class="tag tag-inf ltr">Streak: 🔥 ${ST.trainerStreak}</span>
            </div>
            <p class="fa-hideable" style="font-size:0.85rem;color:var(--muted);margin-top:4px;">بیت‌های زیر را طوری روشن (۱) کن که جمعشان دقیقاً برابر <strong>${ST.trainerTarget}</strong> شود، بعد «بررسی» را بزن!</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button class="btn btn-ok" style="min-height:38px;padding:7px 14px;" onclick="NETWORK_LAB.checkBinTrainer()">✔️ بررسی (Prüfen)</button>
              <button class="btn btn-outline" style="min-height:38px;padding:7px 14px;" onclick="NETWORK_LAB.newBinTarget()">🎲 عدد تصادفی جدید</button>
            </div>
            ${ST.trainerStatus === "ok" ? `<div class="ltr" style="margin-top:8px;color:var(--ok);font-weight:800;">✅ Perfekt! ${ST.trainerTarget}₁₀ = ${toBin8(ST.trainerTarget).slice(0,4)} ${toBin8(ST.trainerTarget).slice(4)}₂</div>` : ""}
            ${ST.trainerStatus === "bad" ? `<div class="ltr" style="margin-top:8px;color:var(--bad);font-weight:800;">❌ Aktuell ${decVal}₁₀ — Ziel ist ${ST.trainerTarget}₁₀ (Differenz: ${ST.trainerTarget - decVal}). Tipp: Größte passende Zweierpotenz zuerst!</div>` : ""}
          </div>` : ""}

        <div class="nl-bits-grid ltr" lang="de">
          ${weights.map((w, i) => `
            <button class="nl-bit-tile ${ST.bits[i] ? "is-one" : ""}" data-bit-idx="${i}" data-weight="${w}" onclick="NETWORK_LAB.toggleBit(${i})">
              <span class="nl-bit-pow">2<sup>${7 - i}</sup></span>
              <span class="nl-bit-w">${w}</span>
              <span class="nl-bit-val">${ST.bits[i]}</span>
            </button>`).join("")}
        </div>

        <div class="nl-ruler-readout ltr" lang="de">
          <div class="nl-readout-eq">
            <small>Binär (8 Bit)</small>
            <code id="nlBinOut" style="font-size:1rem;">${binStr}</code>
          </div>
          <div class="nl-readout-eq">
            <small>Rechnung</small>
            <span id="nlEqOut" style="font-weight:700;">${eqStr}</span>
          </div>
          <div class="nl-readout-dec">
            <small>Dezimal</small>
            <strong id="netlabDecVal">${decVal}</strong>
          </div>
        </div>

        <div class="nl-presets-row ltr" lang="de">
          <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">Presets:</span>
          ${[192, 168, 255, 10, 0].map(v => `<button class="pill pill-sm ${decVal === v ? "active" : ""}" onclick="NETWORK_LAB.setBytePreset(${v})">${v}</button>`).join("")}
        </div>
      </div>

      <div class="card">
        <div class="nl-sec-head">
          <div>
            <h3>🔍 <span class="ltr" lang="de">IPv4 ∧ Subnetzmaske: Netz-ID &amp; Host-Vergleich</span> <span class="fa-hideable">(تست هم‌شبکه بودن PC1 و PC2)</span></h3>
            <p class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">دو آدرس IP و Subnetzmaske را وارد کن تا عملگر بیتی <code>UND (∧)</code> را بیت‌به‌بیت ببینی و تشخیص دهی در یک شبکه‌اند یا نیاز به روتر دارند.</p>
          </div>
          <button class="pill pill-sm" onclick="NETWORK_LAB.randomIpv4Case()">🎲 مثال تصادفی</button>
        </div>

        <div class="nl-ip-inputs ltr" lang="de">
          <label class="nl-ip-field">
            <span>PC1 IP-Adresse</span>
            <input type="text" class="text-input" id="nlIp1" value="${esc(ST.ip1)}" oninput="NETWORK_LAB.setIpv4Input('ip1', this.value)" placeholder="192.168.100.1" />
          </label>
          <label class="nl-ip-field">
            <span>PC2 IP-Adresse</span>
            <input type="text" class="text-input" id="nlIp2" value="${esc(ST.ip2)}" oninput="NETWORK_LAB.setIpv4Input('ip2', this.value)" placeholder="192.168.100.10" />
          </label>
          <label class="nl-ip-field">
            <span>Subnetzmaske</span>
            <input type="text" class="text-input" id="nlMask" value="${esc(ST.mask)}" oninput="NETWORK_LAB.setIpv4Input('mask', this.value)" placeholder="255.255.255.0" />
          </label>
        </div>

        <div class="nl-presets-row ltr" lang="de" style="margin-top:10px;">
          <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">Masken-Presets:</span>
          ${[
            { l: "/24 (255.255.255.0)", v: "255.255.255.0" },
            { l: "/16 (255.255.0.0)", v: "255.255.0.0" },
            { l: "/8 (255.0.0.0)", v: "255.0.0.0" },
            { l: "/26 (255.255.255.192)", v: "255.255.255.192" }
          ].map(p => `<button class="pill pill-sm ${ST.mask === p.v ? "active" : ""}" onclick="NETWORK_LAB.setMaskPreset('${p.v}')">${p.l}</button>`).join("")}
        </div>

        ${compHtml}
      </div>`;
  }

  // =========================================================================
  // STATION 3 RENDERER: 5 TESTVERFAHREN (PING) + SVG TOPOLOGY + CMD + MYSTERY
  // =========================================================================
  function getActiveFault() {
    const id = ST.mysteryMode ? ST.mysteryRealId : ST.faultId;
    return FAULT_SCENARIOS.find(f => f.id === id) || FAULT_SCENARIOS[0];
  }

  function buildPingSvg(sc) {
    const hideFault = ST.mysteryMode && (!ST.mysteryResult || !ST.mysteryResult.ok);
    const showFail = (key) => !hideFault && sc.failAt === key;
    const lp = ST.lastPing;

    // Determine packet path & endpoint marker
    let animPath = "";
    let endMarker = null;
    if (lp && lp.target) {
      if (lp.target === "127.0.0.1") {
        animPath = "M 92 92 C 55 55, 130 55, 92 92";
        endMarker = { x: 92, y: 74, ok: lp.ok };
      } else if (lp.target === sc.ip || lp.target === "192.168.100.1") {
        animPath = "M 92 108 L 166 108";
        endMarker = { x: 166, y: 108, ok: lp.ok };
      } else if (lp.target === "192.168.100.10") {
        if (sc.failAt === "stack") { animPath = "M 92 108 L 122 108"; endMarker = { x: 122, y: 108, ok: false }; }
        else if (sc.failAt === "cable") { animPath = "M 166 108 L 222 108"; endMarker = { x: 222, y: 108, ok: false }; }
        else if (sc.failAt === "apipa") { animPath = "M 166 108 L 295 108"; endMarker = { x: 295, y: 108, ok: false }; }
        else { animPath = "M 166 108 L 320 108 L 320 205 L 385 205"; endMarker = { x: 385, y: 205, ok: lp.ok }; }
      } else if (lp.target === "192.168.100.50") {
        if (sc.failAt === "stack") { animPath = "M 92 108 L 122 108"; endMarker = { x: 122, y: 108, ok: false }; }
        else if (sc.failAt === "cable") { animPath = "M 166 108 L 222 108"; endMarker = { x: 222, y: 108, ok: false }; }
        else if (sc.failAt === "apipa") { animPath = "M 166 108 L 295 108"; endMarker = { x: 295, y: 108, ok: false }; }
        else if (sc.failAt === "gateway") { animPath = "M 166 108 L 468 108"; endMarker = { x: 468, y: 108, ok: false }; }
        else { animPath = "M 166 108 L 495 108"; endMarker = { x: 495, y: 108, ok: lp.ok }; }
      } else {
        // 10.10.10.1 Internet
        if (sc.failAt === "stack") { animPath = "M 92 108 L 122 108"; endMarker = { x: 122, y: 108, ok: false }; }
        else if (sc.failAt === "cable") { animPath = "M 166 108 L 222 108"; endMarker = { x: 222, y: 108, ok: false }; }
        else if (sc.failAt === "apipa") { animPath = "M 166 108 L 295 108"; endMarker = { x: 295, y: 108, ok: false }; }
        else if (sc.failAt === "gateway") { animPath = "M 166 108 L 468 108"; endMarker = { x: 468, y: 108, ok: false }; }
        else if (sc.failAt === "wan") { animPath = "M 166 108 L 642 108"; endMarker = { x: 642, y: 108, ok: false }; }
        else { animPath = "M 166 108 L 690 108"; endMarker = { x: 690, y: 108, ok: lp.ok }; }
      }
    }

    const pcIpLabel = hideFault ? "IP via ipconfig prüfen" : `${sc.ip}/${sc.mask === "255.255.0.0" ? "16" : "24"}`;
    const dhcpBadgeColor = hideFault ? "#64748b" : (sc.dhcpOk ? "#10b981" : "#ef4444");
    const dhcpBadgeText = hideFault ? "DHCP: ?" : (sc.dhcpOk ? "DHCP: ON" : "DHCP: AUS!");
    const wanBadgeColor = hideFault ? "#64748b" : (sc.wanOk ? "#10b981" : "#ef4444");
    const wanBadgeText = hideFault ? "WAN: ?" : (sc.wanOk ? "DSL/WAN: OK" : "WAN: STÖRUNG!");

    return `
      <div class="nl-svg-wrap ltr" lang="de">
        <svg viewBox="0 0 820 264" class="nl-svg" role="img" aria-label="Familie König LAN Topologie">
          <defs>
            <marker id="nlArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"></path>
            </marker>
          </defs>

          <!-- LAN Zone Backdrop -->
          <rect x="12" y="14" width="600" height="238" rx="16" fill="rgba(59,130,246,0.06)" stroke="rgba(59,130,246,0.28)" stroke-dasharray="6 5" />
          <text x="26" y="34" fill="#60a5fa" font-size="11.5" font-weight="800">LAN Familie König (192.168.100.0/24)</text>

          <!-- WAN Zone Backdrop -->
          <rect x="650" y="14" width="158" height="238" rx="16" fill="rgba(139,92,246,0.07)" stroke="rgba(139,92,246,0.3)" stroke-dasharray="6 5" />
          <text x="664" y="34" fill="#a78bfa" font-size="11.5" font-weight="800">WAN / Internet</text>

          <!-- Orthogonal Links -->
          <!-- PC1 <-> Switch -->
          <path d="M 166 108 L 266 108" fill="none" stroke="${showFail("cable") ? "#ef4444" : "#38bdf8"}" stroke-width="3.2" stroke-dasharray="${showFail("cable") ? "6 5" : ""}" />
          <!-- Switch <-> PC Kinderzimmer -->
          <path d="M 320 142 L 320 198 Q 320 206 328 206 L 385 206" fill="none" stroke="#38bdf8" stroke-width="3" />
          <!-- Switch <-> Router -->
          <path d="M 374 108 L 484 108" fill="none" stroke="${showFail("gateway") ? "#f59e0b" : "#38bdf8"}" stroke-width="3.2" stroke-dasharray="${showFail("gateway") ? "6 4" : ""}" />
          <!-- Router <-> Internet -->
          <path d="M 604 108 L 672 108" fill="none" stroke="${showFail("wan") ? "#ef4444" : "#a78bfa"}" stroke-width="3.2" stroke-dasharray="${showFail("wan") ? "6 5" : ""}" />

          <!-- Status Badges on links -->
          <rect x="500" y="168" width="96" height="24" rx="12" fill="${dhcpBadgeColor}" fill-opacity="0.18" stroke="${dhcpBadgeColor}" />
          <text x="548" y="184" text-anchor="middle" fill="${dhcpBadgeColor}" font-size="11" font-weight="800">${dhcpBadgeText}</text>

          <rect x="658" y="168" width="142" height="24" rx="12" fill="${wanBadgeColor}" fill-opacity="0.18" stroke="${wanBadgeColor}" />
          <text x="729" y="184" text-anchor="middle" fill="${wanBadgeColor}" font-size="11" font-weight="800">${wanBadgeText}</text>

          <!-- Node: PC Arbeitszimmer -->
          <g class="nl-node">
            <rect x="24" y="68" width="142" height="82" rx="13" fill="var(--card)" stroke="${showFail("stack") || showFail("apipa") ? "#ef4444" : "#3b82f6"}" stroke-width="2.4" />
            <text x="95" y="90" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="800">🖥️ PC Arbeitszimmer</text>
            <text x="95" y="110" text-anchor="middle" fill="#60a5fa" font-size="11.5" font-weight="700">${esc(pcIpLabel)}</text>
            <text x="95" y="128" text-anchor="middle" fill="var(--muted)" font-size="10.2">Loopback: 127.0.0.1</text>
            <text x="95" y="142" text-anchor="middle" fill="var(--muted)" font-size="9.5">TV 3 (Stack) · TV 2 (NIC)</text>
          </g>

          <!-- Node: Switch (L2) -->
          <g class="nl-node">
            <rect x="266" y="76" width="108" height="66" rx="12" fill="var(--card)" stroke="#06b6d4" stroke-width="2.2" />
            <text x="320" y="102" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="800">🔀 Switch</text>
            <text x="320" y="120" text-anchor="middle" fill="#22d3ee" font-size="10.5" font-weight="700">Layer 2 (MAC)</text>
            <text x="320" y="134" text-anchor="middle" fill="var(--muted)" font-size="9.5">Vollduplex</text>
          </g>

          <!-- Node: PC Kinderzimmer -->
          <g class="nl-node">
            <rect x="385" y="170" width="154" height="68" rx="12" fill="var(--card)" stroke="#10b981" stroke-width="2.2" />
            <text x="462" y="194" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">💻 PC Kinderzimmer</text>
            <text x="462" y="213" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">192.168.100.10/24</text>
            <text x="462" y="229" text-anchor="middle" fill="var(--muted)" font-size="9.8">TV 1 (LAN-Verbindung)</text>
          </g>

          <!-- Node: Home-Router / Gateway -->
          <g class="nl-node">
            <rect x="484" y="68" width="120" height="82" rx="13" fill="var(--card)" stroke="${showFail("gateway") ? "#f59e0b" : "#10b981"}" stroke-width="2.4" />
            <text x="544" y="92" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">📡 Home-Router</text>
            <text x="544" y="111" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">192.168.100.50</text>
            <text x="544" y="128" text-anchor="middle" fill="var(--muted)" font-size="9.8">Gateway + DHCP</text>
            <text x="544" y="142" text-anchor="middle" fill="var(--muted)" font-size="9.5">TV 4 (Gateway)</text>
          </g>

          <!-- Node: Internet / Webserver -->
          <g class="nl-node">
            <rect x="672" y="68" width="124" height="82" rx="13" fill="var(--card)" stroke="${showFail("wan") ? "#ef4444" : "#8b5cf6"}" stroke-width="2.4" />
            <text x="734" y="92" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">🌍 Webserver</text>
            <text x="734" y="111" text-anchor="middle" fill="#c4b5fd" font-size="11.5" font-weight="700">10.10.10.1 / 8</text>
            <text x="734" y="128" text-anchor="middle" fill="var(--muted)" font-size="9.8">Netzfremdes Ziel</text>
            <text x="734" y="142" text-anchor="middle" fill="var(--muted)" font-size="9.5">TV 5 (Internet)</text>
          </g>

          <!-- Static Fault Callout Badge (only when not hidden in Mystery mode) -->
          ${showFail("cable") ? `<g><circle cx="216" cy="108" r="14" fill="#ef4444"/><text x="216" y="113" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">✕</text></g>` : ""}
          ${showFail("wan") ? `<g><circle cx="638" cy="108" r="14" fill="#ef4444"/><text x="638" y="113" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">✕</text></g>` : ""}
          ${showFail("gateway") ? `<g><circle cx="430" cy="108" r="14" fill="#f59e0b"/><text x="430" y="113" text-anchor="middle" fill="#111" font-size="13" font-weight="900">!</text></g>` : ""}

          <!-- Animated Ping Packet & End Result Marker -->
          ${animPath ? `
            <path d="${animPath}" fill="none" stroke="${lp.ok ? "#10b981" : "#ef4444"}" stroke-width="4" stroke-opacity="0.32" stroke-linecap="round" />
            <circle r="7" fill="${lp.ok ? "#10b981" : "#ef4444"}" stroke="#fff" stroke-width="2">
              <animateMotion dur="0.85s" repeatCount="2" path="${animPath}" />
            </circle>
          ` : ""}
          ${endMarker ? `
            <g class="nl-ping-badge" data-ping-ok="${endMarker.ok ? "true" : "false"}">
              <circle cx="${endMarker.x}" cy="${endMarker.y}" r="12" fill="${endMarker.ok ? "#10b981" : "#ef4444"}" stroke="#fff" stroke-width="2" />
              <text x="${endMarker.x}" y="${endMarker.y + 4.5}" text-anchor="middle" fill="#fff" font-size="12" font-weight="900">${endMarker.ok ? "✓" : "✕"}</text>
            </g>` : ""}
        </svg>
      </div>`;
  }

  function renderStation3() {
    const sc = getActiveFault();
    const showSolution = !ST.mysteryMode || (ST.mysteryResult && ST.mysteryResult.ok);

    return `
      <div class="card">
        <div class="nl-sec-head">
          <div>
            <h3>🩺 <span class="ltr" lang="de">Station 3: Die 5 Testverfahren (ping) &amp; Fehlerdiagnose-Lab</span></h3>
            <p class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">یک سناریوی خرابی انتخاب کن (یا حالت <strong>سناریوی مخفی</strong> را روشن کن!) و با دستورهای <code>ipconfig</code> و ۵ روش تست <code>ping</code> دقیقاً عیب شبکه خانواده König را پیدا کن.</p>
          </div>
          <button class="pill pill-sm ${ST.mysteryMode ? "active" : ""}" id="nlMysteryToggle" onclick="NETWORK_LAB.toggleMystery()">
            🎲 ${ST.mysteryMode ? "خروج از حالت مخفی" : "سناریوی مخفی (Mystery Fault)"}
          </button>
        </div>

        ${!ST.mysteryMode ? `
          <div class="nl-scenario-pills">
            ${FAULT_SCENARIOS.map(f => `
              <button class="pill pill-sm ${ST.faultId === f.id ? "active" : ""}" data-fault="${f.id}" onclick="NETWORK_LAB.selectFault('${f.id}')">
                <span class="ltr">${esc(f.shortDe)}</span>
              </button>`).join("")}
          </div>
          <div class="dual-block" style="margin:10px 0 12px;">
            <div class="de-panel ltr" lang="de" style="padding:10px 14px;"><strong>Aktives Szenario:</strong> ${esc(sc.titleDe)}</div>
            <div class="fa-panel rtl fa-hideable" lang="fa" style="padding:10px 14px;">${esc(sc.titleFa)}</div>
          </div>
        ` : `
          <div class="callout callout-law" style="margin:10px 0 12px;">
            <div class="callout-head">🎲 Mystery Fault Aktiv! / سناریوی مخفی فعال است</div>
            <div class="de-line">Ein unbekannter Fehler stört das Netzwerk der Familie König. Nutze <code>ipconfig</code> und die 5 Testverfahren (<code>ping</code>), um die Ursache einzugrenzen, und gib unten deine Diagnose ab!</div>
            <div class="fa-line fa-hideable">یک ایراد تصادفی داخل شبکه مخفی شده! اول با <code>ipconfig</code> و دستورهای <code>ping</code> پایین بررسی کن ببین کدام تست رد می‌شود، بعد تشخیص خودت را انتخاب و ثبت کن.</div>
          </div>
        `}

        ${buildPingSvg(sc)}

        <!-- Quick Command Buttons -->
        <div class="nl-cmd-bar ltr" lang="de">
          <button class="pill pill-sm" data-cmd="ipconfig" onclick="NETWORK_LAB.runCmd('ipconfig')">📋 ipconfig</button>
          <button class="pill pill-sm" data-cmd="ping 127.0.0.1" onclick="NETWORK_LAB.runCmd('ping 127.0.0.1')">TV 3: ping 127.0.0.1</button>
          <button class="pill pill-sm" data-cmd="ping 192.168.100.1" onclick="NETWORK_LAB.runCmd('ping 192.168.100.1')">TV 2: ping 192.168.100.1</button>
          <button class="pill pill-sm" data-cmd="ping 192.168.100.10" onclick="NETWORK_LAB.runCmd('ping 192.168.100.10')">TV 1: ping 192.168.100.10</button>
          <button class="pill pill-sm" data-cmd="ping 192.168.100.50" onclick="NETWORK_LAB.runCmd('ping 192.168.100.50')">TV 4: ping 192.168.100.50</button>
          <button class="pill pill-sm" data-cmd="ping 10.10.10.1" onclick="NETWORK_LAB.runCmd('ping 10.10.10.1')">TV 5: ping 10.10.10.1</button>
          <button class="pill pill-sm" onclick="NETWORK_LAB.runCmd('cls')">🧹 cls</button>
        </div>

        <!-- Mini Windows CMD Terminal -->
        <div class="nl-terminal ltr" lang="de" id="nlTerminalBox">
          <div class="nl-term-head">
            <span class="nl-term-dots"><i></i><i></i><i></i></span>
            <span>Eingabeaufforderung — C:\Windows\System32\cmd.exe</span>
          </div>
          <pre class="nl-term-body" id="nlTerminalOut">${ST.cmdLogs.map(l => `<span class="nl-log-${l.kind}">${esc(l.text)}</span>`).join("\n")}</pre>
          <form class="nl-term-input-row" onsubmit="event.preventDefault(); NETWORK_LAB.submitCmdInput();">
            <span class="nl-prompt">C:\Users\Azubi&gt;</span>
            <input type="text" id="nlCmdInput" class="nl-cmd-inp" placeholder="ipconfig oder ping 192.168.100.50 ..." autocomplete="off" />
            <button type="submit" class="pill pill-sm">Enter ↵</button>
          </form>
        </div>

        <!-- Mystery Fault Diagnosis Submission -->
        ${ST.mysteryMode ? `
          <div class="block-box" style="margin-top:14px;border-color:var(--accent);" id="nlMysteryBox">
            <h4>🔎 <span class="ltr" lang="de">Deine Diagnose einreichen</span> <span class="fa-hideable">(ثبت تشخیص نهایی)</span></h4>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;">
              <select id="nlMysterySelect" class="topic-select ltr" onchange="NETWORK_LAB.setMysteryGuess(this.value)" style="flex:1;min-width:220px;">
                <option value="">-- Ursache auswählen / علت خرابی را انتخاب کن --</option>
                ${FAULT_SCENARIOS.filter(f => f.id !== "normal").map(f => `<option value="${f.id}" ${ST.mysteryGuess === f.id ? "selected" : ""}>${esc(f.titleDe)}</option>`).join("")}
              </select>
              <button class="btn btn-ok" id="nlMysterySubmit" onclick="NETWORK_LAB.checkMysteryGuess()">✔️ Diagnose prüfen</button>
              <button class="btn btn-outline" onclick="NETWORK_LAB.newMystery()">🎲 Neuer Fall</button>
            </div>
            ${ST.mysteryResult ? `
              <div class="explain-box show ${ST.mysteryResult.ok ? "is-ok" : "is-bad"}" style="margin-top:12px;padding:14px;" id="nlMysteryFeedback">
                <div class="ltr" lang="de" style="font-weight:800;">
                  ${ST.mysteryResult.ok ? "✅ Treffer! Fehler korrekt diagnostiziert!" : "❌ Noch nicht ganz — führe weitere Tests (ipconfig / TV 1–5) durch oder probiere es erneut!"}
                </div>
                ${ST.mysteryResult.ok ? `
                  <div class="de-panel ltr" style="margin-top:8px;padding:10px 13px;">${esc(sc.diagDe)}</div>
                  <div class="fa-panel rtl fa-hideable" style="margin-top:8px;padding:10px 13px;">${esc(sc.diagFa)}</div>
                ` : `<div class="fa-hideable" style="margin-top:6px;font-size:0.88rem;">نکته: ترتیب طلایی عیب‌یابی ← اول <code>ipconfig</code> (چک کردن APIPA 169.254 و گیت‌وی)، بعد <code>127.0.0.1</code> (استک)، بعد LAN (<code>.10</code>)، بعد Gateway (<code>.50</code>) و در آخر Internet (<code>10.10.10.1</code>)!</div>`}
              </div>` : ""}
          </div>
        ` : ""}

        ${showSolution && !ST.mysteryMode ? `
          <div class="callout callout-tip" style="margin-top:14px;">
            <div class="callout-head">🩺 Diagnose-Auflösung / تحلیل عیب‌یابی این سناریو</div>
            <div class="de-line">${esc(sc.diagDe)}</div>
            <div class="fa-line fa-hideable">${esc(sc.diagFa)}</div>
          </div>` : ""}
      </div>`;
  }

  // =========================================================================
  // STATION 4 RENDERER: RJ45 PINOUT + HUB VS SWITCH (ARP / MAC-TABLE)
  // =========================================================================
  function buildRj45Svg() {
    const isCross = ST.cableMode === "crossover";
    // Crossover mapping: 1<->3, 2<->6, 3<->1, 6<->2, others 1:1
    const mapRight = p => {
      if (!isCross) return p;
      if (p === 1) return 3;
      if (p === 2) return 6;
      if (p === 3) return 1;
      if (p === 6) return 2;
      return p;
    };
    const pinY = p => 44 + (p - 1) * 34;

    const wiresSvg = RJ45_PINS.map(lp => {
      const rp = mapRight(lp.pin);
      const y1 = pinY(lp.pin);
      const y2 = pinY(rp);
      const x1 = 216, x2 = 544;
      const d = y1 === y2
        ? `M ${x1} ${y1} L ${x2} ${y2}`
        : `M ${x1} ${y1} C ${x1 + 110} ${y1}, ${x2 - 110} ${y2}, ${x2} ${y2}`;
      const sw = lp.active ? 4.4 : 2;
      const op = lp.active ? 0.96 : 0.28;
      const dash = lp.active ? "" : "5 5";
      return `
        <path data-wire="${lp.pin}-${rp}" data-active="${lp.active}" d="${d}" fill="none"
              stroke="${lp.hex}" stroke-width="${sw}" stroke-opacity="${op}"
              stroke-dasharray="${dash}" stroke-linecap="round" />`;
    }).join("");

    const leftPinsSvg = RJ45_PINS.map(p => {
      const y = pinY(p.pin);
      return `
        <g>
          <rect x="24" y="${y - 12}" width="192" height="24" rx="6" fill="var(--card)" stroke="${p.active ? p.hex : "var(--border)"}" stroke-width="${p.active ? 1.8 : 1}" />
          <circle cx="40" cy="${y}" r="6" fill="${p.hex}" stroke="${p.stripe ? "#ffffff" : "none"}" stroke-width="${p.stripe ? 2 : 0}" />
          <text x="54" y="${y + 4}" fill="var(--text)" font-size="11" font-weight="${p.active ? 800 : 500}">Pin ${p.pin} · ${esc(p.colorDe)}</text>
          <text x="206" y="${y + 4}" text-anchor="end" fill="${p.active ? "#38bdf8" : "var(--muted)"}" font-size="10.5" font-weight="800">${p.sig}</text>
        </g>`;
    }).join("");

    const rightPinsSvg = RJ45_PINS.map(p => {
      const y = pinY(p.pin);
      // In Crossover, right plug receives TX on RX pins (3 & 6)
      const rightSig = p.pin === 1 ? "TX+" : p.pin === 2 ? "TX-" : p.pin === 3 ? "RX+" : p.pin === 6 ? "RX-" : "—";
      const wireSrc = RJ45_PINS.find(x => mapRight(x.pin) === p.pin) || p;
      return `
        <g>
          <rect x="544" y="${y - 12}" width="192" height="24" rx="6" fill="var(--card)" stroke="${p.active ? wireSrc.hex : "var(--border)"}" stroke-width="${p.active ? 1.8 : 1}" />
          <text x="554" y="${y + 4}" fill="${p.active ? "#34d399" : "var(--muted)"}" font-size="10.5" font-weight="800">${rightSig}</text>
          <text x="588" y="${y + 4}" fill="var(--text)" font-size="11" font-weight="${p.active ? 800 : 500}">Pin ${p.pin} · ${esc(wireSrc.colorDe)}</text>
          <circle cx="720" cy="${y}" r="6" fill="${wireSrc.hex}" stroke="${wireSrc.stripe ? "#ffffff" : "none"}" stroke-width="${wireSrc.stripe ? 2 : 0}" />
        </g>`;
    }).join("");

    return `
      <div class="nl-svg-wrap ltr" lang="de">
        <svg viewBox="0 0 760 314" class="nl-svg" id="nlRj45Svg" data-mode="${ST.cableMode}" role="img" aria-label="RJ45 T568B Pinout">
          <text x="120" y="20" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="800">RJ45 Stecker A (T568B)</text>
          <text x="380" y="20" text-anchor="middle" fill="${isCross ? "#f59e0b" : "#10b981"}" font-size="12" font-weight="800">
            ${isCross ? "Crossover: 1↔3 (TX+→RX+) · 2↔6 (TX-→RX-)" : "Straight-Through: 1:1 (Patchkabel)"}
          </text>
          <text x="640" y="20" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="800">RJ45 Stecker B</text>
          ${wiresSvg}
          ${leftPinsSvg}
          ${rightPinsSvg}
        </svg>
      </div>`;
  }

  function buildHubSwitchSvg() {
    const isHub = ST.simDevice === "hub";
    const step = ST.simStep;
    const cx = 380, cy = 140;

    // Determine active lines & packet visual per step
    const lineColor = (port) => {
      if (step === 0) return "#475569";
      if (isHub) return "#f97316"; // Hub floods ALL ports!
      if (step === 1) return port === 1 ? "#3b82f6" : "#f59e0b"; // ARP Request Broadcast (all other ports)
      if (step === 2) return (port === 1 || port === 2) ? "#10b981" : "#334155"; // ARP Reply Unicast
      if (step === 3) return (port === 1 || port === 2) ? "#06b6d4" : "#334155"; // ICMP Unicast strictly P1<->P2
      return "#475569";
    };
    const lineWidth = (port) => {
      if (step === 0) return 2.5;
      if (isHub) return 3.8;
      if (step === 1) return 3.6;
      return (port === 1 || port === 2) ? 4 : 2;
    };

    const hostLinks = SIM_HOSTS.map(h => {
      const col = lineColor(h.port);
      const sw = lineWidth(h.port);
      const x1 = h.x < cx ? h.x + 86 : h.x - 86;
      const y1 = h.y;
      const x2 = h.x < cx ? cx - 72 : cx + 72;
      const y2 = h.y < cy ? cy - 22 : cy + 22;
      const path = `M ${x1} ${y1} L ${x2} ${y2}`;
      const revPath = `M ${x2} ${y2} L ${x1} ${y1}`;

      // Packet dot animation logic
      let anim = "";
      if (step > 0) {
        if (isHub) {
          const p = h.port === 1 ? path : revPath;
          anim = `<circle r="6.5" fill="#f97316" stroke="#fff" stroke-width="1.8"><animateMotion dur="0.9s" repeatCount="indefinite" path="${p}" /></circle>`;
        } else if (step === 1) {
          const p = h.port === 1 ? path : revPath;
          anim = `<circle r="6.5" fill="#f59e0b" stroke="#fff" stroke-width="1.8"><animateMotion dur="0.9s" repeatCount="indefinite" path="${p}" /></circle>`;
        } else if (step === 2 && (h.port === 1 || h.port === 2)) {
          const p = h.port === 2 ? path : revPath;
          anim = `<circle r="6.5" fill="#10b981" stroke="#fff" stroke-width="1.8"><animateMotion dur="0.9s" repeatCount="indefinite" path="${p}" /></circle>`;
        } else if (step === 3 && (h.port === 1 || h.port === 2)) {
          const p = h.port === 1 ? path : revPath;
          anim = `<circle r="6.5" fill="#06b6d4" stroke="#fff" stroke-width="1.8"><animateMotion dur="0.85s" repeatCount="indefinite" path="${p}" /></circle>`;
        }
      }

      const untouched = !isHub && step >= 2 && (h.port === 3 || h.port === 4);
      return `
        <path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-dasharray="${untouched ? "4 5" : ""}" />
        ${anim}
        <g opacity="${untouched ? 0.55 : 1}">
          <rect x="${h.x - 86}" y="${h.y - 32}" width="172" height="64" rx="12" fill="var(--card)" stroke="${col}" stroke-width="2.2" />
          <text x="${h.x}" y="${h.y - 10}" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">🖥️ ${h.label} (Port ${h.port})</text>
          <text x="${h.x}" y="${h.y + 8}" text-anchor="middle" fill="#60a5fa" font-size="11" font-weight="700">${h.ip}</text>
          <text x="${h.x}" y="${h.y + 23}" text-anchor="middle" fill="var(--muted)" font-size="10">MAC: ${h.shortMac}</text>
        </g>`;
    }).join("");

    return `
      <div class="nl-svg-wrap ltr" lang="de">
        <svg viewBox="0 0 760 280" class="nl-svg" id="nlHubSwitchSvg" data-device="${ST.simDevice}" data-step="${step}" role="img" aria-label="Hub vs Switch Simulator">
          ${hostLinks}
          <!-- Central Device: Hub or Switch -->
          <rect x="${cx - 76}" y="${cy - 46}" width="152" height="92" rx="15" fill="var(--card)" stroke="${isHub ? "#f97316" : "#10b981"}" stroke-width="3" />
          <text x="${cx}" y="${cy - 18}" text-anchor="middle" fill="var(--text)" font-size="13.5" font-weight="800">${isHub ? "🟠 Hub" : "🟢 Switch"}</text>
          <text x="${cx}" y="${cy + 1}" text-anchor="middle" fill="${isHub ? "#fb923c" : "#34d399"}" font-size="11" font-weight="800">${isHub ? "OSI Layer 1 (Bits)" : "OSI Layer 2 (Frames)"}</text>
          <text x="${cx}" y="${cy + 19}" text-anchor="middle" fill="var(--muted)" font-size="10">${isHub ? "1 Kollisionsdomäne" : "4 Kollisionsdomänen"}</text>
          <text x="${cx}" y="${cy + 34}" text-anchor="middle" fill="var(--muted)" font-size="10">${isHub ? "Halbduplex · Flood ALL" : "Vollduplex · CAM-Table"}</text>
        </svg>
      </div>`;
  }

  function renderStation4() {
    const cq = CABLE_QUIZ[ST.cableQuizIdx % CABLE_QUIZ.length];
    const isHub = ST.simDevice === "hub";

    return `
      <div class="card">
        <div class="nl-sec-head">
          <div>
            <h3>🔌 <span class="ltr" lang="de">RJ45 Verkabelung (100BASE-TX · T568B): Straight vs. Crossover</span></h3>
            <p class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">بین کابل مستقیم (Straight-Through) و کراس‌اوور (Crossover) جابه‌جا شو و مسیر دقیق پین‌های <code>1, 2, 3, 6</code> را ببین.</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="pill pill-sm ${ST.cableMode === "straight" ? "active" : ""}" data-cable-mode="straight" onclick="NETWORK_LAB.setCableMode('straight')">Straight-Through (1:1)</button>
            <button class="pill pill-sm ${ST.cableMode === "crossover" ? "active" : ""}" data-cable-mode="crossover" onclick="NETWORK_LAB.setCableMode('crossover')">Crossover (1↔3, 2↔6)</button>
          </div>
        </div>

        ${buildRj45Svg()}

        <div class="callout callout-trap" style="margin-top:12px;">
          <div class="callout-head">⚠️ Prüfungsfalle 100BASE-TX &amp; Auto-MDI-X / تله بسیار پرتکرار امتحان!</div>
          <div class="de-line"><strong>Aktive Adern (4 von 8):</strong> <code>Pin 1 = TX+</code>, <code>Pin 2 = TX-</code>, <code>Pin 3 = RX+</code>, <code><strong>Pin 6 = RX- (NICHT Pin 4!)</strong></code>.<br>
          <strong>Praxis-Hinweis (Auto-MDI-X):</strong> Moderne Gigabit-Switches und NICs erkennen die Aderbelegung automatisch — in der IHK-/LF03-Prüfung muss die klassische Regel (ungleich = Straight, gleich = Crossover) trotzdem sicher sitzen!</div>
          <div class="fa-line fa-hideable">در استاندارد 100BASE-TX (اترنت ۱۰۰ مگابیت) فقط ۴ سیم فعال‌اند: <strong>پین ۱ و ۲ ارسال (TX)</strong> و <strong>پین ۳ و ۶ دریافت (RX)</strong> — حواست باشد <strong>پین ۶</strong> است نه پین ۴! امروزه با فناوری <code>Auto-MDI-X</code> دستگاه‌های جدید خودکار تشخیص می‌دهند، ولی سر امتحان قانون کلاسیک Straight و Crossover حتماً می‌آید!</div>
        </div>

        <!-- Mini Cable Choice Quiz -->
        <div class="block-box" style="margin-top:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <h4 style="margin:0;">🎯 <span class="ltr" lang="de">Kabel-Wahl-Quiz (ohne Auto-MDI-X)</span> <span class="fa-hideable">(کدام کابل لازم است؟)</span></h4>
            <span class="tag tag-t3 ltr">${(ST.cableQuizIdx % CABLE_QUIZ.length) + 1} / ${CABLE_QUIZ.length}</span>
          </div>
          <div class="ltr" style="font-size:1.18rem;font-weight:800;margin:10px 0;color:var(--text);">Verbindung: <span class="chip" style="font-size:1.05rem;">${esc(cq.pair)}</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn ${ST.cableQuizPicked === "straight" ? (cq.ans === "straight" ? "btn-ok" : "btn-bad") : "btn-outline"}" onclick="NETWORK_LAB.pickCableQuiz('straight')">Straight-Through (1:1)</button>
            <button class="btn ${ST.cableQuizPicked === "crossover" ? (cq.ans === "crossover" ? "btn-ok" : "btn-bad") : "btn-outline"}" onclick="NETWORK_LAB.pickCableQuiz('crossover')">Crossover (1↔3, 2↔6)</button>
            <button class="pill pill-sm" onclick="NETWORK_LAB.nextCableQuiz()">Nächstes Paar ➡️</button>
          </div>
          ${ST.cableQuizPicked ? `
            <div class="explain-box show ${ST.cableQuizPicked === cq.ans ? "is-ok" : "is-bad"}" style="margin-top:10px;padding:12px;">
              <div class="ltr" lang="de" style="font-weight:700;">${ST.cableQuizPicked === cq.ans ? "✅ Richtig!" : "❌ Falsch!"} ${esc(cq.deExp)}</div>
              <div class="fa-panel rtl fa-hideable" style="margin-top:6px;padding:8px 11px;">${esc(cq.faExp)}</div>
            </div>` : ""}
        </div>
      </div>

      <div class="card">
        <div class="nl-sec-head">
          <div>
            <h3>🔀 <span class="ltr" lang="de">Hub (L1) vs. Switch (L2) + Live ARP- &amp; MAC-Tabelle</span></h3>
            <p class="fa-hideable" style="font-size:0.86rem;color:var(--muted);margin-top:4px;">ببین چطور <strong>Hub</strong> بسته را به همه پورت‌ها پخش (Flood) می‌کند، اما <strong>Switch</strong> در جدول MAC یاد می‌گیرد و پینگ را فقط مستقیم (Unicast) بین PC1 و PC2 می‌فرستد!</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="pill pill-sm ${isHub ? "active" : ""}" data-sim-dev="hub" onclick="NETWORK_LAB.setSimDevice('hub')">🟠 Hub (Layer 1)</button>
            <button class="pill pill-sm ${!isHub ? "active" : ""}" data-sim-dev="switch" onclick="NETWORK_LAB.setSimDevice('switch')">🟢 Switch (Layer 2)</button>
          </div>
        </div>

        <div class="nl-encap-controls" style="margin-top:10px;">
          <button class="btn btn-ok" id="nlRunPingSim" onclick="NETWORK_LAB.runHubSwitchPing()">▶ Ping PC1 → PC2 ausführen</button>
          ${!isHub ? `<button class="pill pill-sm" id="nlStepPingSim" onclick="NETWORK_LAB.stepHubSwitchPing()">⏭️ Einzelschritt (Schritt ${ST.simStep}/3)</button>` : ""}
          <button class="pill pill-sm" id="nlResetPingSim" onclick="NETWORK_LAB.resetHubSwitchSim()">🔄 Tabellen leeren (Reset)</button>
        </div>

        ${buildHubSwitchSvg()}

        <div class="dual-block" style="margin-top:10px;">
          <div class="de-panel ltr" lang="de" style="padding:10px 14px;" id="nlSimLogDe">${esc(ST.simLogDe)}</div>
          <div class="fa-panel rtl fa-hideable" lang="fa" style="padding:10px 14px;">${esc(ST.simLogFa)}</div>
        </div>

        <!-- Side-by-side Live ARP Table (PC1) & Switch MAC Table (CAM) -->
        <div class="grid-2" style="margin-top:14px;">
          <div class="block-box" style="margin-top:0;">
            <h4 class="ltr" lang="de">📋 PC1 ARP-Tabelle (<code>arp -a</code>)</h4>
            <p class="fa-hideable" style="font-size:0.82rem;color:var(--muted);margin-bottom:8px;">روی کامپیوتر/روتر نگهداری می‌شود: تبدیل <strong>IP ↔ MAC</strong></p>
            <div class="table-wrap" style="margin:0;">
              <table class="cheat-table ltr" id="nlArpTable" lang="de">
                <thead><tr><th style="text-align:left;">IP-Adresse</th><th style="text-align:left;">MAC-Adresse</th><th style="text-align:left;">Typ</th></tr></thead>
                <tbody>
                  ${ST.simArpTable.length ? ST.simArpTable.map(r => `
                    <tr>
                      <td style="text-align:left;font-weight:700;color:var(--primary);">${esc(r.ip)}</td>
                      <td style="text-align:left;"><code>${esc(r.mac)}</code></td>
                      <td style="text-align:left;color:var(--ok);font-weight:700;">${esc(r.type)}</td>
                    </tr>`).join("") : `<tr><td colspan="3" style="text-align:center;color:var(--muted);">(leer — noch kein ARP aufgelöst)</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>

          <div class="block-box" style="margin-top:0;">
            <h4 class="ltr" lang="de">📋 Switch MAC-Adresstabelle (CAM-Table)</h4>
            <p class="fa-hideable" style="font-size:0.82rem;color:var(--muted);margin-bottom:8px;">فقط روی Switch لایه ۲ نگهداری می‌شود: نگاشت <strong>Port ↔ MAC</strong></p>
            ${isHub ? `
              <div class="callout callout-trap" style="margin:0;padding:11px 13px;">
                <div class="de-line" style="font-size:0.85rem;">⚠️ Ein <strong>Hub (Layer 1)</strong> besitzt <strong>KEINE MAC-Adresstabelle</strong>! Er sendet jedes Signal blind an alle Ports (1 gemeinsame Kollisionsdomäne, Halbduplex).</div>
                <div class="fa-line fa-hideable" style="font-size:0.84rem;">هاب روی لایه ۱ است و اصلاً جدول MAC ندارد! هر سیگنالی را به همه پورت‌ها پخش می‌کند.</div>
              </div>
            ` : `
              <div class="table-wrap" style="margin:0;">
                <table class="cheat-table ltr" id="nlMacTable" lang="de">
                  <thead><tr><th style="text-align:left;">Port</th><th style="text-align:left;">MAC-Adresse</th><th style="text-align:left;">Host</th></tr></thead>
                  <tbody>
                    ${ST.simMacTable.length ? ST.simMacTable.map(r => `
                      <tr>
                        <td style="text-align:left;font-weight:800;color:var(--ok);">Port ${r.port}</td>
                        <td style="text-align:left;"><code>${esc(r.mac)}</code></td>
                        <td style="text-align:left;">${esc(r.label)}</td>
                      </tr>`).join("") : `<tr><td colspan="3" style="text-align:center;color:var(--muted);">(leer — Switch lernt Quell-MACs beim Empfang)</td></tr>`}
                  </tbody>
                </table>
              </div>`}
          </div>
        </div>
      </div>`;
  }

  // =========================================================================
  // MAIN RENDERER
  // =========================================================================
  function render() {
    const root = document.getElementById("networkLabRoot");
    if (!root) return;

    const tabs = [
      { id: "osi",   label: "🌐 ۱. OSI ⇄ TCP/IP & PDU" },
      { id: "ipv4",  label: "🔢 ۲. IPv4 Binär & UND (∧)" },
      { id: "ping",  label: "🩺 ۳. 5 Testverfahren & APIPA" },
      { id: "cable", label: "🔌 ۴. RJ45 & Hub vs. Switch" }
    ];

    let bodyHtml = "";
    if (ST.station === "osi") bodyHtml = renderStation1();
    else if (ST.station === "ipv4") bodyHtml = renderStation2();
    else if (ST.station === "ping") bodyHtml = renderStation3();
    else if (ST.station === "cable") bodyHtml = renderStation4();

    root.innerHTML = `
      <div class="card nl-hero-card">
        <div class="nl-sec-head">
          <div>
            <h2>🔬 <span class="ltr" lang="de">Interaktives Netzwerk-Labor (LF03)</span> <span class="fa-hideable">— آزمایشگاه گرافیکی شبکه</span></h2>
            <p class="fa-hideable" style="font-size:0.89rem;color:var(--text-soft);margin-top:6px;">
              ۴ ایستگاه تعاملی مهندسی برای تسلط ۱۰۰٪ روی مباحث کلیدی امتحان <strong>LF03 — Clients in Netzwerke einbinden</strong>: مدل لایه‌ای و کپسوله‌سازی، تبدیل دودویی و عملگر <code>UND (∧)</code>، عیب‌یابی <code>ping / APIPA</code> و پین‌بندی <code>RJ45</code> + شبیه‌ساز زنده <strong>Hub vs. Switch</strong>.
            </p>
          </div>
          <span class="tag tag-t1 ltr">LF03 · 4 Stationen</span>
        </div>
        <div class="nl-station-tabs" role="tablist">
          ${tabs.map(t => `
            <button class="pill ${ST.station === t.id ? "active" : ""}" data-station="${t.id}" onclick="NETWORK_LAB.setStation('${t.id}')">${t.label}</button>`).join("")}
        </div>
      </div>
      ${bodyHtml}
    `;

    // Keep terminal scrolled to bottom when in Station 3
    if (ST.station === "ping") {
      const tb = document.getElementById("nlTerminalOut");
      if (tb) tb.scrollTop = tb.scrollHeight;
    }
  }

  // =========================================================================
  // STATION 3 CMD ENGINE
  // =========================================================================
  function executeCommand(rawCmd) {
    const cmd = String(rawCmd || "").trim();
    if (!cmd) return;
    const low = cmd.toLowerCase().replace(/\s+/g, " ");
    const sc = getActiveFault();

    if (low === "cls" || low === "clear") {
      ST.cmdLogs = [{ kind: "sys", text: "Konsole geleert. Bereit für neue Diagnosebefehle." }];
      ST.lastPing = null;
      render();
      return;
    }

    ST.cmdLogs.push({ kind: "cmd", text: `C:\\Users\\Azubi> ${cmd}` });

    if (low === "help") {
      ST.cmdLogs.push({ kind: "out", text: "Verfügbare Befehle: ipconfig | ping 127.0.0.1 | ping 192.168.100.1 | ping 192.168.100.10 | ping 192.168.100.50 | ping 10.10.10.1 | cls" });
    } else if (low === "ipconfig" || low === "ipconfig /all") {
      if (sc.mediaDisconnected) {
        ST.cmdLogs.push({ kind: "err", text: "Windows-IP-Konfiguration\n\nEthernet-Adapter Ethernet:\n   Medienstatus. . . . . . . . . . . : Medium getrennt\n   IPv4-Adresse (konfiguriert) . . . : " + sc.ip + "\n   Subnetzmaske  . . . . . . . . . . : " + sc.mask + "\n   Standardgateway . . . . . . . . . : " + sc.gw });
      } else if (sc.id === "apipa") {
        ST.cmdLogs.push({ kind: "warn", text: "Windows-IP-Konfiguration\n\nEthernet-Adapter Ethernet:\n   IPv4-Adresse (Auto. Konfiguration): 169.254.42.17 (APIPA)\n   Subnetzmaske  . . . . . . . . . . : 255.255.0.0\n   Standardgateway . . . . . . . . . : 0.0.0.0\n   DHCP-Server . . . . . . . . . . . : nicht erreichbar!" });
      } else {
        ST.cmdLogs.push({ kind: "ok", text: `Windows-IP-Konfiguration\n\nEthernet-Adapter Ethernet:\n   IPv4-Adresse  . . . . . . . . . . : ${sc.ip}\n   Subnetzmaske  . . . . . . . . . . : ${sc.mask}\n   Standardgateway . . . . . . . . . : ${sc.gw}` });
      }
    } else if (low.startsWith("ping ")) {
      const target = cmd.split(/\s+/)[1] || "";
      const res = sc.results[target];
      if (!res) {
        ST.cmdLogs.push({ kind: "err", text: `Ping-Anforderung konnte Host „${target}“ nicht finden. Nutze z. B. 127.0.0.1, 192.168.100.1, 192.168.100.10, 192.168.100.50 oder 10.10.10.1.` });
        ST.lastPing = { cmd, target, ok: false, ts: Date.now() };
      } else if (res.ok) {
        const lines = [
          `Ping wird ausgeführt für ${target} mit 32 Bytes Daten:`,
          `Antwort von ${target}: Bytes=32 Zeit=${res.ms}ms TTL=${res.ttl}`,
          `Antwort von ${target}: Bytes=32 Zeit=${res.ms}ms TTL=${res.ttl}`,
          `Ping-Statistik für ${target}: Pakete: Gesendet = 2, Empfangen = 2, Verloren = 0 (0% Verlust)`
        ].join("\n");
        ST.cmdLogs.push({ kind: "ok", text: lines });
        ST.lastPing = { cmd, target, ok: true, ts: Date.now() };
      } else {
        const lines = [
          `Ping wird ausgeführt für ${target} mit 32 Bytes Daten:`,
          res.err,
          res.err,
          `Ping-Statistik für ${target}: Pakete: Gesendet = 2, Empfangen = 0, Verloren = 2 (100% Verlust)`
        ].join("\n");
        ST.cmdLogs.push({ kind: "err", text: lines });
        ST.lastPing = { cmd, target, ok: false, ts: Date.now() };
      }
    } else {
      ST.cmdLogs.push({ kind: "err", text: `Der Befehl „${cmd}“ ist nicht bekannt. Tippe „help“ für alle Diagnosebefehle.` });
    }

    if (ST.cmdLogs.length > 26) ST.cmdLogs = ST.cmdLogs.slice(-26);
    render();
  }

  // =========================================================================
  // STATION 4 HUB/SWITCH SIMULATION STEPS
  // =========================================================================
  function applySwitchStep(stepNum) {
    ST.simStep = stepNum;
    if (stepNum === 1) {
      // ARP Request Broadcast -> Switch learns Port 1
      if (!ST.simMacTable.some(r => r.port === 1)) {
        ST.simMacTable.push({ port: 1, mac: "00-1A-2B-00-AA-01", label: "PC1" });
      }
      ST.simLogDe = "Schritt 1 (ARP-Request Broadcast → FF:FF:FF:FF:FF:FF): PC1 fragt „Wer hat 192.168.0.2?“. Der Switch flutet den Broadcast an Port 2, 3, 4 und LERNT sofort Quell-MAC AA:01 auf Port 1!";
      ST.simLogFa = "گام ۱ (درخواست ARP به شکل Broadcast): PC1 می‌پرسد «IP 192.168.0.2 مال کیست؟». سوئیچ این Broadcast را به پورت ۲، ۳ و ۴ می‌فرستد و همزمان آدرس MAC مبدا (AA:01) را برای Port 1 در جدول MAC ثبت می‌کند!";
    } else if (stepNum === 2) {
      // ARP Reply Unicast -> Switch learns Port 2, PC1 writes ARP table
      if (!ST.simMacTable.some(r => r.port === 1)) {
        ST.simMacTable.push({ port: 1, mac: "00-1A-2B-00-AA-01", label: "PC1" });
      }
      if (!ST.simMacTable.some(r => r.port === 2)) {
        ST.simMacTable.push({ port: 2, mac: "00-1A-2B-00-BB-02", label: "PC2" });
      }
      if (!ST.simArpTable.some(r => r.ip === "192.168.0.2")) {
        ST.simArpTable.push({ ip: "192.168.0.2", mac: "00-1A-2B-00-BB-02", type: "dynamisch" });
      }
      ST.simLogDe = "Schritt 2 (ARP-Reply Unicast): PC2 antwortet gezielt an PC1. Der Switch LERNT MAC BB:02 auf Port 2 — und PC1 speichert 192.168.0.2 → BB:02 in seiner ARP-Tabelle (arp -a)!";
      ST.simLogFa = "گام ۲ (پاسخ ARP به شکل Unicast): PC2 مستقیم به PC1 جواب می‌دهد. سوئیچ حالا MAC دستگاه PC2 را برای Port 2 یاد می‌گیرد و PC1 نیز رکورد 192.168.0.2 → BB:02 را در ARP-Tabelle خود ذخیره می‌کند!";
    } else if (stepNum === 3) {
      if (!ST.simMacTable.some(r => r.port === 1)) ST.simMacTable.push({ port: 1, mac: "00-1A-2B-00-AA-01", label: "PC1" });
      if (!ST.simMacTable.some(r => r.port === 2)) ST.simMacTable.push({ port: 2, mac: "00-1A-2B-00-BB-02", label: "PC2" });
      if (!ST.simArpTable.some(r => r.ip === "192.168.0.2")) ST.simArpTable.push({ ip: "192.168.0.2", mac: "00-1A-2B-00-BB-02", type: "dynamisch" });
      ST.simLogDe = "Schritt 3 (ICMP Echo Request & Reply — reiner Unicast!): Switch leitet Frames gezielt nur zwischen Port 1 ↔ Port 2 weiter. PC3 & PC4 erhalten KEINEN Traffic!";
      ST.simLogFa = "گام ۳ (پینگ ICMP کاملاً اختصاصی Unicast!): سوئیچ دیگر پورت‌های PC1 و PC2 را می‌شناسد و بسته‌ها را فقط مستقیم بین Port 1 و Port 2 ردوبدل می‌کند — PC3 و PC4 اصلاً ترافیک اضافی نمی‌بینند!";
    }
    render();
  }

  // =========================================================================
  // PUBLIC API
  // =========================================================================
  window.NETWORK_LAB = {
    render,
    stopAnimations,

    setStation(st) {
      stopAnimations();
      ST.station = st;
      render();
    },

    // Station 1
    selectOsi(num) {
      ST.selOsi = Number(num);
      ST.selTcp = null;
      render();
    },
    selectTcp(id) {
      ST.selTcp = id;
      render();
    },
    encapStepBy(delta) {
      ST.encapStep = Math.max(0, Math.min(ENCAP_STEPS.length - 1, ST.encapStep + delta));
      render();
    },
    encapReset() {
      if (ST.encapTimer) { clearInterval(ST.encapTimer); ST.encapTimer = null; }
      ST.encapStep = 0;
      render();
    },
    encapTogglePlay() {
      if (ST.encapTimer) {
        clearInterval(ST.encapTimer);
        ST.encapTimer = null;
        render();
        return;
      }
      if (ST.encapStep >= ENCAP_STEPS.length - 1) ST.encapStep = 0;
      ST.encapTimer = setInterval(() => {
        if (ST.encapStep >= ENCAP_STEPS.length - 1) {
          clearInterval(ST.encapTimer);
          ST.encapTimer = null;
          render();
          return;
        }
        ST.encapStep++;
        render();
      }, 1150);
      render();
    },
    pickDrill(idx) {
      if (ST.drillPicked !== null) return;
      const dq = OSI_DRILL_POOL[ST.drillIdx % OSI_DRILL_POOL.length];
      ST.drillPicked = idx;
      ST.drillTotal++;
      if (idx === dq.ans) ST.drillScore++;
      render();
    },
    nextDrill() {
      ST.drillIdx = (ST.drillIdx + 1) % OSI_DRILL_POOL.length;
      ST.drillPicked = null;
      render();
    },

    // Station 2
    toggleBit(idx) {
      ST.bits[idx] = ST.bits[idx] ? 0 : 1;
      ST.trainerStatus = null;
      render();
    },
    setBytePreset(val) {
      const b = toBin8(val);
      ST.bits = b.split("").map(Number);
      ST.trainerStatus = null;
      render();
    },
    toggleBinTrainer() {
      ST.trainerActive = !ST.trainerActive;
      ST.trainerStatus = null;
      if (ST.trainerActive) {
        ST.trainerTarget = randInt(1, 254);
        ST.bits = [0, 0, 0, 0, 0, 0, 0, 0];
      }
      render();
    },
    newBinTarget() {
      ST.trainerTarget = randInt(1, 254);
      ST.trainerStatus = null;
      ST.bits = [0, 0, 0, 0, 0, 0, 0, 0];
      render();
    },
    checkBinTrainer() {
      const weights = [128, 64, 32, 16, 8, 4, 2, 1];
      const cur = ST.bits.reduce((acc, b, i) => acc + (b ? weights[i] : 0), 0);
      if (cur === ST.trainerTarget) {
        ST.trainerStatus = "ok";
        ST.trainerStreak++;
      } else {
        ST.trainerStatus = "bad";
        ST.trainerStreak = 0;
      }
      render();
    },
    setIpv4Input(field, val) {
      ST[field] = val;
      // Preserve input focus & cursor position cleanly without jarring rerender
      const focusId = field === "ip1" ? "nlIp1" : field === "ip2" ? "nlIp2" : "nlMask";
      const active = document.getElementById(focusId);
      const pos = active ? active.selectionStart : null;
      render();
      const next = document.getElementById(focusId);
      if (next) {
        next.focus();
        if (pos !== null) try { next.setSelectionRange(pos, pos); } catch (e) {}
      }
    },
    setMaskPreset(m) {
      ST.mask = m;
      render();
    },
    randomIpv4Case() {
      const cases = [
        { ip1: "192.168.100.1", ip2: "192.168.100.45", mask: "255.255.255.0" },
        { ip1: "192.168.100.1", ip2: "192.168.200.2",  mask: "255.255.255.0" },
        { ip1: "172.16.10.5",   ip2: "172.16.25.99",   mask: "255.255.0.0" },
        { ip1: "192.168.10.50", ip2: "192.168.10.70",  mask: "255.255.255.192" },
        { ip1: "192.168.10.50", ip2: "192.168.10.60",  mask: "255.255.255.192" },
        { ip1: "10.20.30.40",   ip2: "10.20.30.40",    mask: "255.0.0.0" }
      ];
      const chosen = pick(cases.filter(c => c.ip1 !== ST.ip1 || c.ip2 !== ST.ip2 || c.mask !== ST.mask)) || cases[0];
      ST.ip1 = chosen.ip1; ST.ip2 = chosen.ip2; ST.mask = chosen.mask;
      render();
    },

    // Station 3
    selectFault(id) {
      ST.mysteryMode = false;
      ST.faultId = id;
      ST.lastPing = null;
      ST.cmdLogs = [
        { kind: "sys", text: `Szenario gewechselt → Führe ipconfig oder ping (TV 1–5) aus.` }
      ];
      render();
    },
    toggleMystery() {
      ST.mysteryMode = !ST.mysteryMode;
      ST.lastPing = null;
      ST.mysteryGuess = "";
      ST.mysteryResult = null;
      if (ST.mysteryMode) {
        const pool = FAULT_SCENARIOS.filter(f => f.id !== "normal");
        ST.mysteryRealId = pick(pool).id;
        ST.cmdLogs = [{ kind: "sys", text: "🎲 Mystery Fault gestartet! Nutze ipconfig & ping, um den versteckten Fehler zu finden." }];
      }
      render();
    },
    newMystery() {
      const pool = FAULT_SCENARIOS.filter(f => f.id !== "normal" && f.id !== ST.mysteryRealId);
      ST.mysteryRealId = pick(pool).id;
      ST.mysteryGuess = "";
      ST.mysteryResult = null;
      ST.lastPing = null;
      ST.cmdLogs = [{ kind: "sys", text: "🎲 Neuer Mystery Fault geladen! Starte mit ipconfig & ping." }];
      render();
    },
    setMysteryGuess(val) {
      ST.mysteryGuess = val;
    },
    checkMysteryGuess() {
      const selEl = document.getElementById("nlMysterySelect");
      if (selEl) ST.mysteryGuess = selEl.value;
      if (!ST.mysteryGuess) {
        if (typeof showToast === "function") showToast("اول یک علت خرابی از لیست انتخاب کن!");
        return;
      }
      ST.mysteryResult = { ok: ST.mysteryGuess === ST.mysteryRealId, picked: ST.mysteryGuess };
      render();
    },
    runCmd(cmd) {
      executeCommand(cmd);
    },
    submitCmdInput() {
      const inp = document.getElementById("nlCmdInput");
      if (!inp) return;
      const val = inp.value;
      inp.value = "";
      executeCommand(val);
    },

    // Station 4
    setCableMode(mode) {
      ST.cableMode = mode;
      render();
    },
    pickCableQuiz(choice) {
      ST.cableQuizPicked = choice;
      render();
    },
    nextCableQuiz() {
      ST.cableQuizIdx = (ST.cableQuizIdx + 1) % CABLE_QUIZ.length;
      ST.cableQuizPicked = null;
      render();
    },
    setSimDevice(dev) {
      if (ST.simTimer) { clearTimeout(ST.simTimer); ST.simTimer = null; }
      ST.simDevice = dev;
      ST.simStep = 0;
      ST.simArpTable = [];
      ST.simMacTable = [];
      ST.simLogDe = dev === "hub"
        ? "Hub (Layer 1) gewählt. Starte „Ping PC1 → PC2“, um Broadcast-Flooding & gemeinsame Kollisionsdomäne zu sehen."
        : "Switch (Layer 2) gewählt. Starte „Ping PC1 → PC2“, um ARP-Auflösung, MAC-Learning und gezielten Unicast zu sehen!";
      ST.simLogFa = dev === "hub"
        ? "هاب (لایه ۱) انتخاب شد. دکمه Ping را بزن تا پخش کورکورانه به همه پورت‌ها را ببینی."
        : "سوئیچ (لایه ۲) انتخاب شد. دکمه Ping را بزن تا یادگیری جدول MAC و ارسال اختصاصی Unicast را زنده ببینی!";
      render();
    },
    resetHubSwitchSim() {
      if (ST.simTimer) { clearTimeout(ST.simTimer); ST.simTimer = null; }
      ST.simStep = 0;
      ST.simArpTable = [];
      ST.simMacTable = [];
      ST.simLogDe = "ARP-Tabelle und Switch MAC-Tabelle wurden geleert (Reset).";
      ST.simLogFa = "جدول ARP و جدول MAC سوئیچ هر دو پاک شدند — آماده اجرای مجدد!";
      render();
    },
    stepHubSwitchPing() {
      if (ST.simTimer) { clearTimeout(ST.simTimer); ST.simTimer = null; }
      if (ST.simDevice === "hub") {
        this.runHubSwitchPing();
        return;
      }
      const next = ST.simStep >= 3 ? 3 : ST.simStep + 1;
      applySwitchStep(next);
    },
    runHubSwitchPing() {
      if (ST.simTimer) { clearTimeout(ST.simTimer); ST.simTimer = null; }
      if (ST.simDevice === "hub") {
        ST.simStep = 1;
        if (!ST.simArpTable.some(r => r.ip === "192.168.0.2")) {
          ST.simArpTable.push({ ip: "192.168.0.2", mac: "00-1A-2B-00-BB-02", type: "dynamisch" });
        }
        ST.simLogDe = "Hub-Betrieb (Layer 1): Das Signal von PC1 wird blind an ALLE Ports (PC2, PC3, PC4) geflutet! Gemeinsame Kollisionsdomäne (Halbduplex) — PC3 & PC4 müssen fremde Frames verwerfen.";
        ST.simLogFa = "عملکرد هاب (لایه ۱): سیگنال ارسالی از PC1 کورکورانه به همه پورت‌ها (PC2 و PC3 و PC4) فرستاده می‌شود! یک حوزه برخورد مشترک (نیمه‌دوطرفه) و امنیت کمتر.";
        render();
        return;
      }
      // Switch mode: if tables already learned, go straight to Step 3 Unicast!
      const alreadyLearned = ST.simMacTable.some(r => r.port === 1) && ST.simMacTable.some(r => r.port === 2) && ST.simArpTable.some(r => r.ip === "192.168.0.2");
      if (alreadyLearned) {
        applySwitchStep(3);
        return;
      }
      // Step 1 -> Step 2 -> Step 3 automatically with snappy visual sequence
      applySwitchStep(1);
      ST.simTimer = setTimeout(() => {
        applySwitchStep(2);
        ST.simTimer = setTimeout(() => {
          applySwitchStep(3);
          ST.simTimer = null;
        }, 650);
      }, 650);
    }
  };
})();
// END OF network_lab.js V5.2
