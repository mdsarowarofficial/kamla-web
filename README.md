# KAMLA ল্যান্ডিং ওয়েবসাইট

KAMLA-র পাবলিক ল্যান্ডিং সাইট: Next.js 16 (static export), React 19, TypeScript, হাতে লেখা CSS। ব্যাকএন্ড, ডেটাবেস বা লগইন নেই। ইংরেজি ডিফল্ট, বাংলা সুইচ আছে।

## চালানো

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # স্ট্যাটিক সাইট তৈরি হয় ./out ফোল্ডারে
```

`out` ফোল্ডারটা যেকোনো স্ট্যাটিক হোস্টে (Vercel, Netlify, Cloudflare Pages, cPanel) দেওয়া যায়। `/contact`-এর মতো লিংক কাজ করতে হোস্টকে `contact.html` দেখাতে হয়; Vercel, Netlify, Cloudflare এটা নিজেই করে। সিকিউরিটি হেডার `public/_headers` ফাইলে (Netlify ও Cloudflare পড়ে)।

## কোথায় কী বদলাবেন

| কী | কোথায় |
|---|---|
| ব্র্যান্ড রং | `src/app/globals.css`-এর `:root` |
| ১৫টি সেবা, তাদের অবস্থা, সুবিধার তালিকা | `src/config/services.ts` |
| সব লেখা (ইংরেজি + বাংলা) | `src/content/copy.ts` |
| ফোন, ইমেইল, ঠিকানা, সোশ্যাল লিংক | `src/config/site.ts` (ফাঁকা থাকলে সাইটে দেখায় না) |
| সাইটের ঠিকানা, ফর্মের গন্তব্য | `.env.example` দেখুন |

### সেবার অবস্থা

`services.ts`-এ প্রতিটা সেবার `status` তিন রকম: `"available"`, `"coming"`, `"planned"`। এখন কোনোটাই `available` নয়। কোনো সেবা সত্যিই চালু হলে শুধু তখন বদলান।

### যোগাযোগ ফর্ম

`NEXT_PUBLIC_FORM_ENDPOINT` ফাঁকা থাকলে ফর্মের জায়গায় "নিবন্ধন এখনো শুরু হয়নি" দেখায়। Formspree, Google Apps Script বা নিজের API-র URL বসালে ফর্ম চালু হবে (সাধারণ form POST যায়)।

## লাইভে দেওয়ার আগে

1. `site.ts`-এ আসল যোগাযোগের তথ্য ও সোশ্যাল লিংক দিন, না থাকলে ফাঁকা রাখুন।
2. `NEXT_PUBLIC_SITE_URL` ঠিক করুন।
3. শর্তাবলি, গোপনীয়তা ও কুকি নীতি খসড়া। আইনজীবী দিয়ে যাচাই করান।
4. `copy.ts`-এর বাংলা অনুবাদ একজন বাংলাভাষী দিয়ে পড়িয়ে নিন।
5. FAQ-এর উত্তর প্রকল্পের আসল অবস্থার সাথে মিলিয়ে নিন।

ফন্ট: Plus Jakarta Sans (ইংরেজি) ও Hind Siliguri (বাংলা), Google Fonts থেকে।
