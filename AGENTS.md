# AGENTS.md — Azubi Pro Studio (Exam Repo)

این مخزن (`Exam`) سورس‌کد وب‌اپ **Azubi Pro Studio** برای آمادگی امتحان‌های **Fachinformatiker für Systemintegration (FiSi)** در **Stadtverwaltung Trier** و مدرسه **BBS GuT Trier (کلاس IuK26b)** است.

---

## ۱. زبان و سبک گفتگو
- زبان گفتگو با کاربر: **فارسی روان، ساده و خودمونی**.
- **استقلال کامل در کارهای فنی**: کدنویسی، ویرایش فایل‌ها، تست سینتکس (`node --check`)، تست زنده مرورگر (`/browser`)، و کارهای گیت (`git pull/add/commit/push`) را بدون سوال اضافه و به صورت خودکار انجام بده.
- فقط زمانی کوتاه به فارسی سوال بپرس که به یک **تصمیم طراحی UI**، **ساختار آموزشی** یا **ابهام واقعی** برخورد کنی.

---

## ۲. ایمنی در حالت Turbo
- **محدوده مجاز ویرایش**: فقط و فقط داخل پوشه `Exam/` فایل بساز، ویرایش کن یا تغییر بده. هرگز بیرون از `Exam/` چیزی را پاک یا تغییر نده.
- پوشه `Ausbildung_Unterlagen/` **فقط برای خواندن (Read-Only)** است.
- **دستورات اکیداً ممنوع**: هرگز دستورات `git push --force`، `git reset --hard` یا `rm -rf` را اجرا نکن.

---

## ۳. حفاظت داده و کپی‌رایت (DSGVO & Urheberrecht)
- مخزن `Exam` روی گیت‌هاب **عمومی (Public)** است.
- هرگز هیچ فایل PDF جزوه معلم، اسکرین‌شات، تصویر برگه امتحان یا فایل بکاپ JSON کاربر (مثل `LF1_SkWil_Backup.json`) را داخل پوشه `Exam/` کپی، ذخیره یا Commit نکن.
- محتوای آموزشی را به صورت بازنویسی‌شده، ساختاری و استاندارد امتحانی تولید کن.

---

## ۴. همگام‌سازی خودکار دو لپ‌تاپ (محل کار ⇄ خانه)
- **شروع هر تسک جدید**: حتماً اول در پوشه `Exam/` دستورات `git status` و `git pull --rebase origin main` را اجرا کن تا آخرین نسخه از گیت‌هاب دریافت شود.
- **پایان هر تسک**: پس از انجام کامل تست‌ها (مهارت `verify-and-deploy`)، حتماً تغییرات را با پیام شفاف `git commit` و `git push origin main` کن.

---

## ۵. قوانین ضدخرابی بکاپ (100% Backward Compatibility)
بسیاری از پیشرفت‌ها و بکاپ‌های کاربر در `localStorage` و فایل بکاپ JSON به کلیدهای زیر گره خورده‌اند؛ تغییر آن‌ها باعث از دست رفتن سابقه پیشرفت می‌شود:
- **هرگز** مقدار `STORE_KEY = "bbs_gut_lf1_skwil_pro_v2"` در `index.html` را تغییر نده.
- **هرگز** ID درس‌های موجود (`skwil_ausbildung`, `lf02_netzplan`, `skwil_extended`, `lf02_full`, `exam_tomorrow`, `lf1_full`) را تغییر نده.
- **هرگز** ID سوالات موجود (`mc1..mc65`, `ex1..ex36`, `sk1..sk48`, `ske1..ske24`/`ske28`, `np1..np28`, `lf2_1..lf2_18` و تمامی IDهای `CLOZE_QUESTIONS`، `OPEN_QUESTIONS`، `MATCH_DECKS` و `LEARN_MODULES`) را تغییر نده یا حذف نکن.
- **هرگز** اندیس جواب صحیح (`ans`) سوالات قبلی را تغییر نده (در صورت اصلاح متن گزینه‌ها، جواب درست باید دقیقاً در همان اندیس `ans` قبلی باقی بماند).
- برای اضافه کردن سوال جدید به درس موجود، فقط با IDهای جدید در انتهای آرایه اضافه کن.

---

## ۶. استاندارد کیفیت امتحانی و طراحی (به‌روز ۲۰۲۶ آلمان)
- **آلمانی ۱۰۰٪ رسمی IHK / Klassenarbeit** مطابق قوانین به‌روز ۲۰۲۶ آلمان:
  - **`§ 11 BBiG` (BVaDiG 2024)**: امکان ثبت و ابلاغ قرارداد آوسبیلدونگ در قالب Textform (دیجیتال).
  - **`§ 2 NachwG` (BEG IV 2025)**: امکان ارائه شروط اصلی قرارداد کار در قالب Textform (قابل ذخیره و چاپ)، به جز بخش‌های حساس `§ 2a SchwarzArbG`.
  - **`§ 22 BBiG` / `§ 623 BGB`**: فسخ قرارداد کار و آوسبیلدونگ همچنان الزامی به **Schriftform** کاغذی با امضای دستی دارد (ایمیل/واتساپ باطل است).
  - **`§ 60 BetrVG` (JAV)**: برای کارآموزان (Auszubildende) سقف سنی ۲۵ سال برداشته شده است (همه کارآموزان در هر سنی شامل JAV می‌شوند؛ سقف سنی زیر ۲۵ سال برای سایر کارمندان جوان است).
  - **`MoPeG 2024`**: امکان ثبت `GbR` به عنوان **`eGbR`** (eingetragene GbR) در **`Gesellschaftsregister`** با اهلیت ثبتی (مثلاً خرید ملک).
  - **تفکیک بخش دولتی و خصوصی**: در محیط کاری کاربر (**Stadtverwaltung Trier**) ساختار **Personalrat / LPersVG RLP / TVöD (TVAöD)** حاکم است؛ در بخش خصوصی **Betriebsrat / BetrVG** و تعرفه‌های خصوصی. این تفکیک را دقیق رعایت کن.
- **کیفیت گزینه‌های تست**: تمام ۴ گزینه هر سوال تستی باید **جدی، هم‌وزن، منطقی و دارای تله‌های واقعی IHK/Klassenarbeit** باشند. هرگز گزینه مسخره، کارتونی یا تابلو ننویس.
- **حالت فقط آلمانی (`body.de-only`)**: تمام متن‌ها، راهنماها، توضیح‌ها و کادرهای فارسی داخل اپ باید کلاس `.fa-hideable` داشته باشند.
- **استاندارد HTML در محتوای درسی**:
  - تمام جداول داخل `<div class="table-wrap"><table class="cheat-table">...</table></div>` قرار بگیرند.
  - تمام لیست‌ها با `<ul class="clean-list">` نوشته شوند.

---

## ۷. مهارت‌های دائمی پروژه (`.agents/skills/`)
- `add-course`: تبدیل جزوه‌های پوشه `Ausbildung_Unterlagen/<پوشه>` به فایل `course_*.js` جدید یا توسعه درس موجود با رعایت کامل قوانین بالا.
- `verify-and-deploy`: چک‌لیست اجباری ۴مرحله‌ای قبل از هر `git push` (سلامت بکاپ/IDها، پاک بودن از فایل‌های خصوصی، تست سینتکس، و تست زنده در مرورگر).

---

## ۸. پوشه جزوه‌ها (`Ausbildung_Unterlagen/`)، رصد هوشمند و تمیزی ریپو
- **۸ زیرپوشه خصوصی (فقط خواندنی / کاملاً خارج از Git)**:
  1. `SkWil_Michael Gent`
  2. `LF01_Michael Gent`
  3. `LF02_Stefan Schmitz`
  4. `LF03_Olaf Wulbrand`
  5. `LF4_Mathis Maier`
  6. `LF5_Andreas Weber`
  7. `Dkom_Larissa Backes`
  8. `ReEt_Larissa Backes`
- **قانون رصد پوشه‌ها (مدیریت کانتکست)**: هر بار کاربر درخواست بررسی جزوه‌ها را داد، **اول فقط لیست نام فایل‌های `Ausbildung_Unterlagen/`** را بخوان و نشان بده؛ سپس **فقط فایل‌های همان یک درسی** را که کاربر انتخاب می‌کند باز کن و بخوان تا حافظه چت بیهوده پر نشود.
- PDF + Diagram Rule (Windows v2.41.1): NEVER open multi-page `.pdf` files directly with the built-in viewer. First run a Python `pymupdf` (`fitz`) script into `$env:TEMP` to extract all text AND export pages containing images/diagrams as compressed JPEGs (max width 1000px, quality 75). Inspect at most 6–8 JPEG pages per conversation so context never overflows.
- **قانون تمیزی ریپو**: هیچ فایل موقت یا اسکریپت آزمایشی (مثل `inspect_courses.js` یا `serve_exam.js`) نباید در ریشه `Exam/` باقی بماند؛ پس از اتمام کار بلافاصله پاکشان کن. در صورت نیاز به اسکریپت دائمی بررسی سلامت ساختار/بکاپ، فقط `verify_integrity.js` در مسیر `.agents/scripts/` نگهداری شود.
- **نقشه راه (Roadmap)**: فهرست ویژگی‌های آینده اپ در فایل `.agents/roadmap.md` نگهداری می‌شود.
- **Real-Effect QA Rule**: Never mark a UI/feature fix as PASS based only on 0 console errors or `localStorage` changes. Always verify real computed visual effects (`getComputedStyle`, bounding boxes, DOM state before -> after) and real end-to-end clicks.
