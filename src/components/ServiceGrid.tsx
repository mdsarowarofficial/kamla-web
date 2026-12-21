"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { categories, services, type Category } from "@/config/services";
import { ui } from "@/content/copy";
import { useLang } from "@/lib/i18n";
import { ServiceIcon } from "./ServiceIcon";
import { Status } from "./Status";

export function ServiceGrid() {
  const [cat, setCat] = useState<Category | "all">("all");
  const { p, lang } = useLang();
  const list = cat === "all" ? services : services.filter((s) => s.categories.includes(cat));

  return (
    <>
      <div className="chips" role="group" aria-label={p({ en: "Filter services", bn: "সেবা বাছাই" })}>
        {(["all", ...Object.keys(categories)] as (Category | "all")[]).map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {p(c === "all" ? ui.all : categories[c])}
          </button>
        ))}
      </div>
      <ul className="cards">
        {list.map((s, n) => (
          <li key={`${cat}-${s.slug}`} style={{ ["--n" as string]: n }}>
            <Link href={`/services/${s.slug}`} className="svc" data-cat={s.categories[0]}>
              <span className="svc__top">
                <span className="ico"><ServiceIcon name={s.icon} /></span>
                <span className="svc__no">{(services.indexOf(s) + 1).toLocaleString(lang === "bn" ? "bn-BD" : "en-US", { minimumIntegerDigits: 2 })}</span>
              </span>
              <h3>{p(s.name)}</h3>
              <p>{p(s.short)}</p>
              {s.note && <span className="svc__note">{p(s.note)}</span>}
              <span className="svc__foot">
                <Status service={s} />
                <span className="svc__go">{p(ui.explore)} <ArrowRight size={16} aria-hidden="true" /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
