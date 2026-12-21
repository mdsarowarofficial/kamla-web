import { services } from "@/config/services";
import { ServiceIcon } from "./ServiceIcon";
import { T } from "@/lib/i18n";

/** Slow ticker of all services. The second copy is hidden from assistive tech. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {services.map((s) => (
        <li key={s.slug}><ServiceIcon name={s.icon} size={18} /><T {...s.name} /></li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-label="KAMLA services">
      <div className="marquee__track">{row(false)}{row(true)}</div>
    </div>
  );
}
