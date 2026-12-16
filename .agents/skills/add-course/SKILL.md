---
name: add-course
description: >-
  Convert study materials from Ausbildung_Unterlagen/<folder> into a new Exam/course_*.js
  file or safely extend an existing course without breaking STORE_KEY or existing IDs,
  register the script in index.html, verify, and deploy.
---

# Skill: Add or Extend a Course (`add-course`)

این مهارت روند استاندارد تبدیل جزوه‌های آموزشی داخل `Ausbildung_Unterlagen/<پوشه>` به محتوای جدید داخل **Azubi Pro Studio (`Exam/`)** را مشخص می‌کند.

---

## ۱. پیش‌نیازها و همگام‌سازی
1. ابتدا در پوشه `Exam/` دستورات `git status` و `git pull --rebase origin main` را اجرا کن.
2. فایل‌های منبع را از مسیر `Ausbildung_Unterlagen/<پوشه>` **فقط بخوان (Read-Only)**.
3. **هشدار DSGVO و Urheberrecht**: هرگز هیچ PDF، تصویر، اسکرین‌شات یا فایل خام معلم را وارد پوشه `Exam/` نکن. تمام محتوا را به شکل آموزشی، ساختاری و بازنویسی‌شده به کد JS تبدیل کن.

---

## ۲. انتخاب حالت: درس جدید یا توسعه درس موجود؟
- **حالت الف — درس جدید (`course_<slug>.js`)**:
  - نام فایل را شفاف و یکدست انتخاب کن (مثلاً `course_lf03_netzwerk.js`).
  - یک `id` منحصربه‌فرد و پایدار انتخاب کن (که هرگز در آینده تغییر نکند).
  - پسوند ID سوالات را یکتا بگذار (مثلاً `lf3_1`, `lf3_2`, ..., `lf3_cl1`, `lf3_op1`, `lf3_m1`).
- **حالت ب — اضافه کردن به درس موجود**:
  - **ممنوعیت مطلق**: هیچ‌کدام از `id`های موجود و اندیس‌های `ans` قبلی را تغییر نده یا حذف نکن.
  - سوالات جدید را فقط در انتهای آرایه‌های `MC_QUESTIONS`, `CLOZE_QUESTIONS`, `OPEN_QUESTIONS`, `MATCH_DECKS`, `FLASHCARDS`, `LEARN_MODULES` با شماره‌گذاری ادامه‌دار اضافه کن.

---

## ۳. ساختار استاندارد فایل `course_*.js`
هر فایل درس باید خود را به `window.COURSES` اضافه کند:

```js
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: "<unique_course_id>",
  shortTitle: "<عنوان کوتاه منو>",
  title: "<عنوان کامل درس>",
  icon: "<ایموجی مناسب>",
  badge: "<برچسب وضعیت>",
  isPriority: false, // یا true اگر اولویت امتحان نزدیک است
  desc: "<توضیح کوتاه فارسی>",
  CHEAT_SHEET_HTML: `...`,
  LEARN_MODULES: [
    { id: "...", title: "...", icon: "...", html: `...` }
  ],
  MC_QUESTIONS: [
    {
      id: "<prefix>1",
      tag: "...",
      deQ: "...",
      faQ: "...",
      opts: [
        { de: "...", fa: "..." },
        { de: "...", fa: "..." },
        { de: "...", fa: "..." },
        { de: "...", fa: "..." }
      ],
      ans: 0, // ایندکس ۰ تا ۳ — پس از انتشار هرگز تغییر نکند
      deExp: "...",
      faExp: "...",
      trapNote: "...",
      hook: "..."
    }
  ],
  MATCH_DECKS: [ /* { id, title, pairs: [{ de, fa }] } */ ],
  CLOZE_QUESTIONS: [ /* { id, deBefore, deAfter, answers: [...], faHint, faExp } */ ],
  OPEN_QUESTIONS: [ /* { id, tag, deQ, faQ, keywords: [...], deModel, faModel } */ ],
  FLASHCARDS: [ /* { de, fa, hint } */ ],
  generateQuestion: (mode) => { /* اختیاری: مولد تمرین نامحدود */ }
});
```

---

## ۴. استانداردهای کیفیت (الزامی)
1. **قوانین ۲۰۲۶ آلمان و استاندارد IHK**: دقت حقوقی و فنی کامل (`§ 11 BBiG` BVaDiG 2024، `§ 2 NachwG` BEG IV 2025، `§ 22 BBiG`/`§ 623 BGB` Schriftform، `§ 60 BetrVG` JAV بدون سقف ۲۵ سال برای Azubis، `MoPeG 2024` eGbR، تفکیک `Personalrat/TVöD` در Stadtverwaltung Trier با `Betriebsrat/BetrVG` در بخش خصوصی، مقیاس A–G در EU-Energielabel، روشنایی 500 Lux طبق ASR A3.4).
2. **۴ گزینه هم‌وزن و جدی**: همه ۴ گزینه هر تست باید واقعی، دقیق و دارای تله‌های امتحانی IHK باشند. هرگز گزینه شوخی، کارتونی یا تابلو ننویس.
3. **قالب‌بندی یکدست HTML**:
   - جداول حتماً با `<div class="table-wrap"><table class="cheat-table">...</table></div>`
   - لیست‌ها با `<ul class="clean-list">`
   - متن‌های فارسی داخل UI یا کادرهای سفارشی حتماً کلاس `.fa-hideable` داشته باشند تا دکمه «فقط آلمانی» درست عمل کند.
4. **Template Literals**: اگر در رشته از `${...}` استفاده می‌کنی، حتماً از بکتیک (`` `...` ``) استفاده کن نه کوتیشن معمولی.

---

## ۵. اتصال در `index.html`
اگر فایل `course_*.js` جدید ساخته‌ای، تگ `<script src="course_<slug>.js"></script>` را در کنار سایر اسکریپت‌های دروس در `index.html` (قبل از اسکریپت اصلی اپلیکیشن) اضافه کن. ترتیب تگ‌های `<script>` ترتیب نمایش درس‌ها را مشخص می‌کند (درس‌های اولویت‌دار بالاتر).

---

## ۶. تست و انتشار
پس از اتمام ویرایش، حتماً چک‌لیست مهارت **`verify-and-deploy`** را به صورت کامل اجرا کن (تست ID/STORE_KEY، بررسی `git status`، `node --check *.js`، تست زنده در `/browser` و سپس `git commit` و `git push origin main`).
