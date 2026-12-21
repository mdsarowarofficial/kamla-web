import { ArrowRight, Check, PackageCheck, PackageOpen, Route, Truck } from "lucide-react";
import type { Service } from "@/config/services";
import { svcPage as c, ui } from "@/content/copy";
import { ServiceIcon } from "./ServiceIcon";
import { Status } from "./Status";
import { T } from "@/lib/i18n";

/** Hero side card: a stylised app screen listing the planned capabilities. Concept only. */
export function ConceptCard({ service: s }: { service: Service }) {
  return (
    <figure className="concept" aria-label="Concept preview">
      <div className="concept__screen">
        <div className="concept__bar">
          <span className="concept__logo"><ServiceIcon name={s.icon} size={18} /></span>
          <b><T {...s.name} /></b>
          <em><T {...ui.demo} /></em>
        </div>
        <ul>
          {s.plan.slice(0, 5).map((x, i) => (
            <li key={x.en} style={{ ["--i" as string]: i }}>
              <span className="concept__tick"><Check size={13} aria-hidden="true" /></span>
              <span className="concept__label"><T {...x} /></span>
              <i className="concept__bar-fill" style={{ width: `${46 + ((i * 17) % 40)}%` }} />
            </li>
          ))}
        </ul>
        <div className="concept__foot">
          <Status service={s} />
          <span className="concept__btn"><T en="Not open yet" bn="এখনো চালু হয়নি" /> <ArrowRight size={14} aria-hidden="true" /></span>
        </div>
      </div>
      <figcaption><T {...c.conceptNote} /></figcaption>
    </figure>
  );
}

const flowIcons = [PackageOpen, Truck, Route, PackageCheck];

/** Four-step courier concept with a line that draws itself on scroll. */
export function CourierFlow() {
  return (
    <ol className="flow">
      {c.flowSteps.map((s, i) => {
        const Icon = flowIcons[i];
        return (
          <li key={s.t.en} data-reveal>
            <span className="flow__ico"><Icon size={26} aria-hidden="true" /></span>
            <small>0{i + 1}</small>
            <h3><T {...s.t} /></h3>
            <p><T {...s.d} /></p>
          </li>
        );
      })}
    </ol>
  );
}


