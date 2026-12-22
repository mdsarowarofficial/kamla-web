"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services } from "@/config/services";
import { courier, hero } from "@/content/copy";
import { ui } from "@/content/copy";
import { useLang, type L } from "@/lib/i18n";

/** Short names for the hero orbit (the full names are too long to sit under an icon). */
const short: Record<string, L> = {
  ride: { en: "Ride", bn: "রাইড" },
  food: { en: "Food", bn: "খাবার" },
  courier: { en: "Courier", bn: "কুরিয়ার" },
  shop: { en: "Shopping", bn: "শপিং" },
  grocery: { en: "Grocery", bn: "বাজার" },
  "home-service": { en: "Home", bn: "হোম সার্ভিস" },
  worker: { en: "Workers", bn: "শ্রমিক" },
  agriculture: { en: "Agriculture", bn: "কৃষি" },
  livestock: { en: "Livestock", bn: "পশুপাখি" },
  medicine: { en: "Medicine", bn: "ওষুধ" },
  doctor: { en: "Doctor", bn: "ডাক্তার" },
  hotel: { en: "Hotel", bn: "হোটেল" },
  matrimonial: { en: "Matrimony", bn: "ম্যাট্রিমোনি" },
  jobs: { en: "Jobs", bn: "চাকরি" },
  future: { en: "More", bn: "আরও" },
};

// Two rings that turn in opposite directions: 7 services inside, 8 outside.
const rings: { slugs: string[]; r: number; offset: number; cls: string }[] = [
  { slugs: ["ride", "food", "courier", "shop", "grocery", "home-service", "worker"], r: 25, offset: 0, cls: "eco__orbit--in" },
  { slugs: ["agriculture", "livestock", "medicine", "doctor", "hotel", "matrimonial", "jobs", "future"], r: 40, offset: 22.5, cls: "eco__orbit--out" },
];

/** Hero illustration: every KAMLA service orbiting the core. Pauses on hover so a service can be clicked. */
export function Ecosystem() {
  const { p } = useLang();
  return (
    <div className="eco" role="group" aria-label={p(hero.visual)}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="25" className="eco__ring eco__ring--dash" />
        <circle cx="50" cy="50" r="40" className="eco__ring eco__ring--dash eco__ring--rev" />
      </svg>
      <div className="eco__core" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/Kamla.jpg" alt="" />
      </div>
      {rings.map((ring) => (
        <div key={ring.cls} className={`eco__orbit ${ring.cls}`}>
          {ring.slugs.map((slug, i) => {
            const svc = services.find((x) => x.slug === slug)!;
            const a = ((ring.offset + (360 / ring.slugs.length) * i) * Math.PI) / 180;
            return (
              <div key={slug} className="eco__node" style={{ left: `${50 + ring.r * Math.sin(a)}%`, top: `${50 - ring.r * Math.cos(a)}%` }}>
                <Link href={`/services/${slug}`} className="eco__chip" style={{ ["--i" as string]: i }} aria-label={p(svc.name)}>
                  <span><ServiceIcon name={svc.icon} size={20} /></span>
                  <small>{p(short[slug])}</small>
                </Link>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** Courier concept: desktop dashboard and phone. All values are demo data. */
export function CourierMockup() {
  const { p } = useLang();
  const rows: [string, L, number][] = [
    ["DEMO-0001", { en: "Area A", bn: "এলাকা ক" }, 2],
    ["DEMO-0002", { en: "Area B", bn: "এলাকা খ" }, 3],
    ["DEMO-0003", { en: "Area C", bn: "এলাকা গ" }, 1],
  ];
  return (
    <figure className="mock">
      <div className="mock__desk" aria-hidden="true">
        <div className="mock__bar"><i /><i /><i /><span>{p(courier.dashboard)}</span><em>{p(ui.demo)}</em></div>
        <div className="mock__head"><span>{p(courier.parcel)}</span><span>{p(courier.area)}</span><span>{p(courier.state)}</span></div>
        {rows.map(([id, area, stage]) => (
          <div key={id} className="mock__row"><b>{id}</b><span>{p(area)}</span><em className={`s${stage}`}>{p(courier.stages[stage])}</em></div>
        ))}
        <div className="mock__chart">{[35, 55, 45, 70, 60, 85, 75, 95].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      </div>
      <div className="mock__phone" aria-hidden="true">
        <small>{p(ui.demo)}</small>
        <b>DEMO-0001</b>
        <ol>
          {courier.stages.map((s, i) => (
            <li key={s.en} className={i <= 2 ? "done" : ""}><i>{i <= 2 && <Check size={11} />}</i>{p(s)}</li>
          ))}
        </ol>
      </div>
      <figcaption>{p(courier.caption)}</figcaption>
    </figure>
  );
}

/** Flat riverside town with connected points. */
export function VisionArt() {
  const { p } = useLang();
  return (
    <svg className="vision__art" viewBox="0 0 520 380" role="img" aria-label={p({ en: "Homes, shops, fields and a river joined by one digital network", bn: "এক ডিজিটাল নেটওয়ার্কে যুক্ত ঘর, দোকান, মাঠ আর নদী" })}>
      <rect width="520" height="380" rx="24" fill="#16263f" />
      <path d="M0 292c90-34 150 26 250 0s170-42 270-6v70a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24z" fill="#12503d" />
      <path d="M-10 350c110-50 190 6 280-24s150-50 260-30" fill="none" stroke="#3d6ea8" strokeWidth="18" strokeLinecap="round" />
      <g fill="#243a5e"><rect x="56" y="196" width="66" height="84" rx="6" /><rect x="132" y="162" width="52" height="118" rx="6" /><rect x="330" y="176" width="60" height="104" rx="6" /><rect x="400" y="212" width="70" height="66" rx="6" /></g>
      <g fill="#f6c66b">{[[70, 212], [96, 212], [70, 238], [146, 180], [146, 206], [146, 232], [346, 194], [346, 222], [416, 228], [444, 228]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="12" height="14" rx="2" />)}</g>
      <path d="M214 280v-46l38-30 38 30v46z" fill="#fff" /><path d="M205 238l47-38 47 38" fill="none" stroke="#f28c28" strokeWidth="10" strokeLinecap="round" /><rect x="240" y="246" width="24" height="34" rx="3" fill="#0f1b2d" />
      <g stroke="#2fbf85" strokeWidth="2" strokeDasharray="5 6" fill="none"><path d="M90 130Q170 40 260 92" /><path d="M260 92Q350 40 434 140" /><path d="M90 130L158 120L260 92L360 130L434 140" /><path d="M260 92V190" /></g>
      <g fill="#2fbf85">{[[90, 130], [158, 120], [360, 130], [434, 140]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" />)}</g>
      <circle cx="260" cy="92" r="30" fill="#fff" /><circle cx="260" cy="95" r="15" fill="#f28c28" /><path d="M260 80c4-6 10-7 14-6-3 5-7 7-14 6z" fill="#2fbf85" />
    </svg>
  );
}
