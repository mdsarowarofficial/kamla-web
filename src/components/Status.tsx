import { statusLabel, type Service } from "@/config/services";
import { T } from "@/lib/i18n";

export function Status({ service }: { service: Service }) {
  return <span className={`badge badge--${service.status}`}><T {...statusLabel[service.status]} /></span>;
}
