# bdkit 🇧🇩

[English](README.md) · **বাংলা**

[![CI](https://github.com/mominbot999/bdkit/actions/workflows/ci.yml/badge.svg)](https://github.com/mominbot999/bdkit/actions/workflows/ci.yml)
![zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![license](https://img.shields.io/badge/license-MIT-blue)

**বাংলাদেশের জন্য সফটওয়্যার তৈরির একটি ছোট টুলকিট, যার কোনো রানটাইম ডিপেন্ডেন্সি নেই।**

- 💰 চালান, চেক ও রসিদের জন্য **টাকা কথায়** — `এক লক্ষ পঁচিশ হাজার টাকা মাত্র`
- 🔢 **লক্ষ/কোটি অনুযায়ী সংখ্যা বিন্যাস** — `12,34,567.50`, `৳১২,৩৪,৫৬৭`
- ০১২ **বাংলা ⇄ ইংরেজি অঙ্ক**
- 📱 **বাংলাদেশি মোবাইল নম্বর** — যাচাই, মানসম্মত বিন্যাস, `+880` বিন্যাস ও অপারেটর শনাক্তকরণ
- 📅 **বাংলা বর্ষপঞ্জি (বঙ্গাব্দ)** — বাংলাদেশের ২০১৯ সালের সংশোধিত সরকারি বর্ষপঞ্জি
- 🔁 **কথায় লেখা সংখ্যা → অঙ্কে সংখ্যা** — `"এক লক্ষ পঁচিশ হাজার"` → `125000`
- 🥇 **ক্রমবাচক সংখ্যা** — `১ম`, `৪র্থ`, `দ্বিতীয়` এবং তারিখের রূপ `১লা`, `২১শে`
- ⏱️ **কতক্ষণ আগে** — `৫ মিনিট আগে`
- 🗺️ **৮টি বিভাগ ও ৬৪টি জেলা** — বাংলা ও সরকারি ইংরেজি নাম; পুরোনো বানানও সমর্থিত
- 🚗 **গাড়ির নিবন্ধন নম্বর** — বিশ্লেষণ `ঢাকা মেট্রো-গ ১২-৩৪৫৬`
- 🪪 **জাতীয় পরিচয়পত্র (NID) ও পোস্টকোডের** বিন্যাস যাচাই

Node.js (ESM + CommonJS), ব্রাউজার, Deno ও Bun-এ কাজ করে। সম্পূর্ণ TypeScript টাইপ সমর্থন রয়েছে।

## ইনস্টলেশন

```bash
npm install bdkit
```

## ব্যবহার

### টাকা কথায়

```js
import { takaInWords, numberToWords } from "bdkit";

takaInWords(125000);            // "এক লক্ষ পঁচিশ হাজার টাকা মাত্র"
takaInWords(1250.5);            // "এক হাজার দুইশত পঞ্চাশ টাকা পঞ্চাশ পয়সা মাত্র"
takaInWords("১,২৫০.৫০");        // Bangla digits and commas are fine
takaInWords(1250.5, { lang: "en" });
// "One Thousand Two Hundred Fifty Taka and Fifty Paisa Only"
takaInWords(500, { only: false }); // "পাঁচশত টাকা"

numberToWords(1234567890);
// "একশত তেইশ কোটি পঁয়তাল্লিশ লক্ষ সাতষট্টি হাজার আটশত নব্বই"
```

ভেতরে টাকার পরিমাণ স্ট্রিং হিসেবে বিশ্লেষণ করা হয়। তাই `0.1 + 0.2` থেকে রাউন্ডিংজনিত ভুলের বদলে `ত্রিশ পয়সা` পাওয়া যায়।
খুব বড় সংখ্যার জন্য `bigint` অথবা স্ট্রিং দিন।

### লক্ষ/কোটি অনুযায়ী সংখ্যা বিন্যাস

```js
import { formatTaka } from "bdkit";

formatTaka(1234567.5);                                // "12,34,567.50"
formatTaka(1234567, { bangla: true, symbol: true });  // "৳১২,৩৪,৫৬৭"
formatTaka(5000, { decimals: 2 });                    // "5,000.00"
```

### অঙ্ক

```js
import { toBanglaDigits, toEnglishDigits } from "bdkit";

toBanglaDigits(2026);              // "২০২৬"
toEnglishDigits("০১৭১২-৩৪৫৬৭৮");   // "01712-345678"
```

### মোবাইল নম্বর

```js
import { normalizePhone, isValidPhone, toInternational, getOperator } from "bdkit";

normalizePhone("+880 1712-345678");  // "01712345678"
normalizePhone("০১৭১২৩৪৫৬৭৮");        // "01712345678"
isValidPhone("01212345678");         // false
toInternational("01812345678");      // "+8801812345678"
getOperator("01912345678");          // "Banglalink"
```

> নম্বরের শুরুর অংশ দেখে অপারেটর শনাক্ত করা হয়। নম্বর অপরিবর্তিত রেখে অপারেটর বদলানোর সুবিধা থাকায় বর্তমান অপারেটর অন্য হতে পারে।

### বাংলা বর্ষপঞ্জি / বঙ্গাব্দ

```js
import { toBanglaDate, formatBanglaDate, fromBanglaDate } from "bdkit";

formatBanglaDate(new Date(2026, 3, 14));                    // "১ বৈশাখ ১৪৩৩ বঙ্গাব্দ"
formatBanglaDate(new Date(), { weekday: true });            // "শুক্রবার, ১২ অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ"
toBanglaDate(new Date(2025, 1, 21));
// { year: 1431, month: 10, day: 8, monthName: "ফাল্গুন", weekday: "শুক্রবার", season: "বসন্ত" }
fromBanglaDate(1433, 0, 1);                                 // Date: 14 April 2026
```

বাংলা একাডেমির ২০১৯ সালে সংশোধিত এবং বাংলাদেশে সরকারি ব্যবহারের বর্ষপঞ্জি অনুসরণ করে:
পহেলা বৈশাখ সব সময় ১৪ এপ্রিল। বৈশাখ থেকে আশ্বিন পর্যন্ত প্রতি মাসে ৩১ দিন, ফাল্গুনে ২৯ দিন (অধিবর্ষে ৩০ দিন)
এবং বাকি মাসে ৩০ দিন। তাই ২১ ফেব্রুয়ারি সব সময় ৮ ফাল্গুন এবং ১৬ ডিসেম্বর সব সময় ১ পৌষ।

### কথায় লেখা সংখ্যা → অঙ্কে সংখ্যা

```js
import { wordsToNumber } from "bdkit";

wordsToNumber("এক লক্ষ পঁচিশ হাজার");           // 125000
wordsToNumber("পাঁচশো টাকা মাত্র");               // 500
wordsToNumber("৫ হাজার");                         // 5000
wordsToNumber("One Lakh Twenty-Five Thousand");   // 125000
```

### ক্রমবাচক সংখ্যা ও সময়

```js
import { toBanglaOrdinal, toBanglaDayOrdinal, timeAgo, formatBanglaTime } from "bdkit";

toBanglaOrdinal(4);                    // "৪র্থ"
toBanglaOrdinal(2, { words: true });   // "দ্বিতীয়"
toBanglaDayOrdinal(21);                // "২১শে"  (২১শে ফেব্রুয়ারি)
toBanglaDayOrdinal(1);                 // "১লা"
const date = new Date(2026, 3, 14, 10, 30);
formatBanglaTime(date);                     // "সকাল ১০টা ৩০ মিনিট"
formatBanglaTime(date, { digits: "en" });   // "সকাল 10টা 30 মিনিট"
timeAgo(Date.now() - 5 * 60 * 1000);   // "৫ মিনিট আগে"
```

### বিভাগ ও জেলা

```js
import { DIVISIONS, DISTRICTS, getDistrict, getDistrictsByDivision } from "bdkit";

getDistrict("কুষ্টিয়া");    // { id: "kushtia", name: "Kushtia", bn: "কুষ্টিয়া", division: "khulna" }
getDistrict("Chittagong");  // old spelling → { name: "Chattogram", bn: "চট্টগ্রাম", ... }
getDistrictsByDivision("খুলনা").length;  // 10
```

ঠিকানার ফর্ম ও ড্রপডাউন তালিকার জন্য উপযোগী।

### গাড়ির নিবন্ধন নম্বর, NID ও পোস্টকোড

```js
import { parsePlate, isValidNIDFormat, isValidPostcode } from "bdkit";

parsePlate("ঢাকা মেট্রো-গ ১২-৩৪৫৬");
// { area: "ঢাকা", metro: true, classLetter: "গ", series: "12", number: "3456" }
isValidNIDFormat("1234567890");  // true  (10, 13 or 17 digits — format only)
isValidPostcode("৭০০০");          // true
```

## API

| ফাংশন | বিবরণ |
| --- | --- |
| `takaInWords(amount, { lang?, only? })` | টাকার পরিমাণ কথায়, টাকা ও পয়সা |
| `numberToWords(n, { lang? })` | পূর্ণসংখ্যা কথায় (লক্ষ/কোটি পদ্ধতি) |
| `formatTaka(amount, { bangla?, decimals?, symbol? })` | লক্ষ/কোটি অনুযায়ী অঙ্কের বিভাজন |
| `parseAmount(amount)` | নিরাপদ বিশ্লেষণ → `{ negative, whole, paisa }` |
| `toBanglaDigits(x)` / `toEnglishDigits(s)` | অঙ্ক রূপান্তর |
| `normalizePhone(s)` / `isValidPhone(s)` / `toInternational(s)` / `getOperator(s)` | বাংলাদেশি মোবাইল নম্বর |
| `toBanglaDate(date)` / `fromBanglaDate(y, m, d)` / `formatBanglaDate(date, opts)` | বাংলা বর্ষপঞ্জি |
| `wordsToNumber(text, { bigint? })` | বাংলা/ইংরেজি কথায় লেখা সংখ্যা → অঙ্কে সংখ্যা |
| `toBanglaOrdinal(n, { words? })` / `toBanglaDayOrdinal(day)` | ক্রমবাচক সংখ্যা |
| `formatBanglaTime(date, { digits? })` | ১২ ঘণ্টার ঘড়িতে বাংলায় স্থানীয় সময় |
| `timeAgo(date, { now?, digits? })` | বাংলায় আপেক্ষিক সময় |
| `DIVISIONS` / `DISTRICTS` / `getDistrict` / `getDivision` / `getDistrictsByDivision` | প্রশাসনিক এলাকা |
| `parsePlate` / `isValidPlate` / `formatPlate` | গাড়ির নিবন্ধন নম্বর |
| `isValidNIDFormat` / `isValidPostcode` | পরিচয়পত্র ও পোস্টকোডের বিন্যাস যাচাই |

## অবদান রাখুন

নতুন অবদানকারীদের স্বাগতম। বাংলায় বা ইংরেজিতে, যেভাবে সুবিধা, অবদান রাখুন।
[CONTRIBUTING.md](CONTRIBUTING.md) ও
[`good first issue`](https://github.com/mominbot999/bdkit/labels/good%20first%20issue) লেবেলযুক্ত ইস্যুগুলো দেখুন।

ভবিষ্যৎ পরিকল্পনা: উপজেলার তথ্য, পোস্টকোড থেকে এলাকা খোঁজা, বাংলায় সময়ের বিন্যাস (`সকাল ১০টা`),
ব্যাংক রাউটিং নম্বর, একটি **Python সংস্করণ** ও একটি **PHP সংস্করণ** (বিভিন্ন ভাষার জন্য brazilian-utils-এর মতো)।

[persian-tools](https://github.com/persian-tools/persian-tools) ও
[brazilian-utils](https://github.com/brazilian-utils/brazilian-utils) থেকে অনুপ্রাণিত।

## লাইসেন্স

MIT © Momin
