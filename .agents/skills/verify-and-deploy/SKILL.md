---
name: verify-and-deploy
description: >-
  Mandatory 4-step pre-push verification gate for Azubi Pro Studio (Exam repo):
  verify STORE_KEY and ID/ans immutability, DSGVO cleanliness in git status,
  JS syntax via node --check, and live browser check (0 console errors, Back button,
  German-only mode, netzplan_lab SVG), then commit and push to origin main.
---

# Skill: Verify and Deploy (`verify-and-deploy`)

قبل از هر `git push` در مخزن `Exam`، اجرای دقیق این ۴ مرحله الزامی است.

---

## مرحله ۱: بررسی حفظ `STORE_KEY`، IDها و اندیس `ans`
1. مطمئن شو در `index.html` مقدار دقیق زیر دست‌نخورده باقی مانده است:
   ```js
   const STORE_KEY = "bbs_gut_lf1_skwil_pro_v2";
   ```
2. مطمئن شو هیچ‌کدام از ID درس‌ها (`skwil_ausbildung`, `lf02_netzplan`, `skwil_extended`, `lf02_full`, `exam_tomorrow`, `lf1_full`) و ID سوالات موجود (`mc1..mc65`, `ex1..ex36`, `sk1..sk48`, `ske1..ske24`, `np1..np28`, `lf2_1..lf2_18` و سایر کلیدهای `CLOZE_QUESTIONS`, `OPEN_QUESTIONS`, `MATCH_DECKS`, `LEARN_MODULES`) تغییر نکرده یا حذف نشده‌اند.
3. مطمئن شو اندیس جواب صحیح (`ans`) در هیچ سوال قبلی عوض نشده است.

---

## مرحله ۲: بررسی پاکیزگی و حفاظت داده (`git status`)
در پوشه `Exam/` دستور `git status` را اجرا کن و بررسی کن:
- هیچ فایل PDF جزوه، تصویر اسکرین‌شات، فایل بکاپ JSON یا فایل موقت/تست داخل `Exam/` وجود نداشته باشد.
- فقط فایل‌های مجاز کد، مستندات و مهارت‌ها تغییر کرده باشند.

---

## مرحله ۳: تست سینتکس کامل فایل‌های جاوااسکریپت
در پوشه `Exam/` روی تمام فایل‌های `.js` تست سینتکس `node --check` اجرا کن (در PowerShell):

```powershell
Set-Location "c:\Users\Admin\Desktop\Azubi_Studio\Exam"
Get-ChildItem -Filter "*.js" | ForEach-Object {
  node --check $_.Name
  if ($LASTEXITCODE -ne 0) { throw "Syntax error in $($_.Name)" }
}
```

همچنین اگر در `index.html` کد جاوااسکریپت تغییر داده شده، اسکریپت inline آن را نیز با `node --check` یا بارگذاری مرورگر بررسی کن تا هیچ `SyntaxError` وجود نداشته باشد.

---

## مرحله ۴: تست زنده در مرورگر داخلی (`/browser`)
1. یک سرور HTTP محلی کوتاه روی پوشه `Exam/` اجرا کن (مثلاً `python -m http.server 8765` یا یک سرور ساده Node در پس‌زمینه).
2. اپ را در مرورگر داخلی (`/browser`) باز کن و این ۴ مورد را عملاً چک کن:
   - **صفر خطای کنسول**: هیچ `console.error` یا `pageerror` در طول کار با اپ نباشد.
   - **دکمه Back مرورگر**: پس از ورود به بخش‌ها و همچنین بعد از `finishSim` و `closeMistakeSession`، اولین کلیک Back دقیقاً یک مرحله به عقب برگردد (نه دو مرحله و نه گیر کردن).
   - **حالت «فقط آلمانی» (`body.de-only`)**: با روشن کردن حالت فقط آلمانی، تمام بخش‌های فارسی از جمله کادرهای فارسی داخل شبیه‌ساز آزمون (`renderSim`) مخفی شوند.
   - **نمودار SVG در `netzplan_lab.js`**: در تب آزمایشگاه نتس‌پلن (به‌ویژه **Übung 2**)، نمودار بدون خطا رندر شود و خط اتصال `D -> E` از وسط هیچ جعبه‌ای (نود دیگر) رد نشود.
3. سرور محلی تست را پس از اتمام بررسی ببند.

---

## مرحله ۵: Commit و Push به `origin main`
- **هرگز** از `git push --force`، `git reset --hard` یا `rm -rf` استفاده نکن.
- تغییرات تأییدشده را stage، با یک پیام انگلیسی/دوزبانه روشن `git commit` و سپس `git push origin main` کن.
- در پایان گزارش کوتاه و شفاف به فارسی برای کاربر بنویس.
