# KAMLA ল্যান্ডিং পেজ: বিল্ড প্রম্পট

নিচের প্রম্পটটা যেকোনো AI কোডিং টুলে (Claude Code, Cursor, v0, Bolt ইত্যাদি) দিলে এই প্রজেক্টের মতো সাইট বানানো যাবে। এই zip-এর কোড ঠিক এই প্রম্পট থেকেই বানানো।

---

```
Build the public website for KAMLA (kamla.com), a Bangladeshi super-app that launches with a courier
service and adds more services over time. The site must be production-ready, fully functional, and
must NOT look AI-generated.

STACK
- Next.js 16 App Router, React 19, TypeScript (strict). No UI kit, no Tailwind: one hand-written
  globals.css with CSS variables. Icons: lucide-react only. Fonts via next/font/google:
  Hind Siliguri (Bangla, 400–700) and Inter (numbers/Latin, 400–800).
- Language: Bangla (lang="bn"). Write natural, everyday Bangla copy as a Dhaka business would,
  short sentences, concrete details. Numbers, phone numbers and tracking IDs in Inter with tabular
  figures. Money as "৳ 1,24,560" (South Asian grouping).

DESIGN (avoid the "AI look")
- No purple/blue gradients, no glassmorphism, no glowing blobs, no emoji, no stock 3D
  illustrations, no fake statistics or fake testimonials, no "Unlock / Seamless / Revolutionize" copy.
- Brand colours: green 900 #073D2E, green 700 #0A5C45 (primary), green 600 #0E7556 (hover),
  green 100 #E3F1EA, orange 500 #F08A24 (main CTA, dark text on it), orange 700 #A6550F (orange
  text on light), orange 100 #FDEBD6, cream #FBF8F2 (page bg), sand #F3EDE2, line #E6DFD2,
  ink #17211D, ink-2 #3E4A44, muted #5E6A64.
- Radius: input 8, button 12, card 16, section 24. Shadow: 0 24px 48px -24px rgba(7,61,46,.25).
- Local touches: a dashed "nakshi kantha stitch" divider in orange, and an alpona-style SVG
  ornament (concentric circles + petals) faded behind the hero. Flat colour blocks, thin borders.
- Logo: green rounded square with an orange circle (kamla = orange) and a small green leaf, plus
  the word KAMLA in Inter 800 with letter spacing.
- Accessible: 44px min touch targets, visible orange focus ring, skip link, keyboard-operable
  tabs, aria-live on results, WCAG AA contrast, prefers-reduced-motion respected. Mobile first;
  services become a 2-column compact grid on phones.

CONFIG (single source of truth)
- src/config/site.ts: phone, WhatsApp, email, address, hours, social links, and delivery rates:
  inside Dhaka base 60 + 15/kg, Dhaka suburbs 90 + 20/kg, other districts 120 + 20/kg, COD 1%,
  max 10 kg. Mark these as "CONFIRM before launch".
- src/data/services.ts: 14 services, each with slug, Bangla name, English name, icon, status
  (live | next | planned), one-line summary, intro paragraph, 3–6 features, and "for whom":
  courier (live); ride, food, e-commerce, grocery, home service, worker/labour (next);
  medicine, doctor & diagnostics, agriculture & fisheries, livestock & poultry, hotel & tourism,
  matrimonial, jobs (planned).
- src/data/faq.ts: 6 real questions (account, when COD money arrives, why OTP, refused parcels,
  prohibited items, when other services launch).

PAGES
1. Home "/":
   - Sticky header: logo, nav (services, tracking, pricing, merchant, join, contact),
     "merchant account" ghost button, orange "send parcel" button, mobile slide-in menu
     (Esc closes, body scroll locked, phone number inside).
   - Hero: pill "KAMLA courier launching", H1 "ঘরে বসেই পার্সেল পাঠান, ঠিক সময়ে পৌঁছে যাবে
     দরজায়" with the key words highlighted by an orange-100 underline band, paragraph, two CTAs,
     three ticks (OTP delivery, live tracking, bKash & Nagad). Right side: a white card with two
     tabs: "track parcel" (input → /track?id=) and "know the charge" (compact calculator).
   - Services: filter chips (all / live / next / planned with counts) and a card grid; the live
     card has a 2px green border; each card links to /services/[slug].
   - How it works: 4 numbered steps with icons and dashed connectors.
   - Merchant: 3 benefits (bulk Excel upload, clear COD statement, return-reduction report) and a
     realistic dashboard mock (browser bar "merchant.kamla.com", 3 stat tiles, bar chart, 3
     parcel rows with status pills, caption "sample image").
   - Pricing: 3 zone cards (base price + per-kg) and a full calculator: zone radio cards, weight,
     optional COD amount → delivery charge, COD charge, total, and "amount credited to your wallet".
     Accept Bangla digits.
   - Book pickup: copy for one-off senders + 4 trust points (OTP, verified riders, ledger,
     human support) and a pickup request form.
   - Join: 3 CTA blocks (rider = green, agent = peach, merchant = dashed outline).
   - FAQ with <details>, plus FAQPage JSON-LD.
   - Footer: dark green, brand, phone, hours, 3 link columns, stitch divider, social links.
2. /services/[slug]: statically generated for all 14; back link, big icon, status badge,
   name + English name, intro, features, "for whom" tags; live → pickup form + calculator;
   not live → waitlist form ("tell me when it launches"); 4 other services at the bottom.
   Per-page metadata and canonical.
3. /track: input + timeline card (status badge, from/to, masked receiver, COD, ETA, events with
   done/pending dots). Shows sample IDs when no backend is configured.
4. /join?type=merchant|rider|agent: segmented control, requirements list, matching form.
5. /contact: helpline, WhatsApp, email, hours, address + contact/complaint form.
6. /terms and /privacy: short Bangla drafts marked "draft, have a lawyer review".
7. Custom 404, sitemap.ts, robots.ts (disallow /api/), Organization JSON-LD, Open Graph metadata,
   theme colour #0A5C45.

FORMS (one reusable <LeadForm type=...>)
- Types: pickup, rider, agent, merchant, contact, waitlist; each with its own fields, submit label
  and success message. Client validation feedback per field, loading spinner, success state with
  "send another", hidden honeypot field.
- POST /api/lead: validate (Bangladeshi mobile normalised to 01XXXXXXXXX from +880 / Bangla
  digits; required fields by type), honeypot, in-memory rate limit 5 per IP per 10 min, then
  forward JSON to LEAD_WEBHOOK_URL if set (8 s timeout, 502 on failure) or console.log it.
  Return Bangla error messages and a `fields` map on 422.

TRACKING API
- GET /api/track?id=: normalise "kml 24d 88213" → "KML-24D-88213", validate format.
  If KAMLA_API_URL is set, proxy to {KAMLA_API_URL}/parcels/track/{id}; otherwise return one of
  3 demo parcels (out for delivery, delivered, returning) with realistic Bangla events.

QUALITY
- `npm run build` passes with no type errors. Security headers in next.config.ts
  (nosniff, SAMEORIGIN, referrer policy, permissions policy), poweredByHeader off.
- README in Bangla: run, configure, connect forms (Google Sheet / Zapier / own API), connect
  tracking backend, deploy to Vercel or a VPS with pm2 + Nginx, and note that plain cPanel
  without Node cannot run the API routes.
```
