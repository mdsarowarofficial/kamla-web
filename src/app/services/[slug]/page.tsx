import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, CircleCheckBig, Layers } from "lucide-react";
import { categories, services, type Service } from "@/config/services";
import { details } from "@/config/service-details";
import { site } from "@/config/site";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Status } from "@/components/Status";
import { ConceptCard, CourierFlow } from "@/components/ServiceVisuals";
import { core, courier, svcPage as c, ui } from "@/content/copy";
import { T } from "@/lib/i18n";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => services.find((s) => s.slug === slug);
const stageIndex = { planned: 0, coming: 1, available: 2 } as const;

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = find((await params).slug);
  if (!s) return {};
  return {
    title: s.name.en,
    description: s.short.en,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name.en} · ${site.name}`, description: s.short.en },
  };
}

function Card({ s }: { s: Service }) {
  return (
    <Link href={`/services/${s.slug}`} className="rel" data-cat={s.categories[0]}>
      <span className="ico"><ServiceIcon name={s.icon} /></span>
      <b><T {...s.name} /></b>
      <span className="rel__text"><T {...s.short} /></span>
      <Status service={s} />
    </Link>
  );
}

export default async function ServicePage({ params }: Props) {
  const s = find((await params).slug);
  if (!s) notFound();
  const detail = details[s.slug];
  const index = services.indexOf(s);
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];
  const related = services.filter((x) => x.slug !== s.slug && x.categories.some((cat) => s.categories.includes(cat))).slice(0, 3);
  const current = stageIndex[s.status];
  const faq = c.faq(s.name, s.status);
  const isCourier = s.slug === "courier";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
      { "@type": "ListItem", position: 3, name: s.name.en, item: `${site.url}/services/${s.slug}` },
    ],
  };

  return (
    <>
      <section className="shero" data-cat={s.categories[0]}>
        <div className="wrap shero__in">
          <div className="shero__text">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/"><T {...c.crumbHome} /></Link><ChevronRight size={14} aria-hidden="true" />
              <Link href="/#services"><T {...c.crumbServices} /></Link><ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page"><T {...s.name} /></span>
            </nav>
            <span className="shero__ico"><ServiceIcon name={s.icon} size={34} /></span>
            <div className="shero__tags">
              <Status service={s} />
              {s.note && <span className="tag"><T {...s.note} /></span>}
              {s.categories.map((cat) => <span key={cat} className="tag"><T {...categories[cat]} /></span>)}
            </div>
            <h1><T {...s.name} /></h1>
            <p className="shero__lead"><T {...s.short} /></p>
            <div className="row">
              <Link href={`/contact?topic=${s.slug}`} className="btn btn--accent btn--lg"><T {...c.interest} /> <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/#services" className="btn btn--ghost-light btn--lg"><ArrowLeft size={18} aria-hidden="true" /> <T {...c.backAll} /></Link>
            </div>
          </div>
          <ConceptCard service={s} />
        </div>
      </section>

      <section className="section">
        <div className="wrap overview">
          <div className="overview__main" data-reveal>
            <h2><T {...c.overview} /></h2>
            <p className="overview__long"><T {...detail.long} /></p>
            <p className="notice"><T {...(s.status === "available" ? c.availableNote : c.overviewNote)} /></p>
          </div>
          <aside className="overview__who" data-reveal>
            <h3><T {...c.who} /></h3>
            <ul>{detail.who.map((w) => <li key={w.en}><CircleCheckBig size={17} aria-hidden="true" /><span><T {...w} /></span></li>)}</ul>
          </aside>
        </div>
      </section>

      <section className="section section--soft">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2><T {...c.capabilities} /></h2>
            <p><T {...c.capabilitiesText} /></p>
          </div>
          <ul className="caps">
            {s.plan.map((x, i) => (
              <li key={x.en} data-reveal>
                <span className="caps__n">{String(i + 1).padStart(2, "0")}</span>
                <h3><T {...x} /></h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {isCourier && (
        <section className="section">
          <div className="wrap">
            <div className="head" data-reveal>
              <h2><T {...c.flow} /></h2>
              <p><T {...c.flowText} /></p>
            </div>
            <CourierFlow />
            <p className="muted-note"><T {...courier.caption} /></p>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <div className="head" data-reveal><h2><T {...c.stage} /></h2></div>
          <ol className="stages">
            {c.stages.map((st, i) => (
              <li key={st.t.en} className={i < current ? "is-past" : i === current ? "is-current" : ""} data-reveal>
                <span className="stages__dot">{i < current ? <CircleCheckBig size={18} aria-hidden="true" /> : i + 1}</span>
                <h3><T {...st.t} /></h3>
                <p><T {...st.d} /></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2><T {...c.foundation} /></h2>
            <p><T {...c.foundationText} /></p>
          </div>
          <ul className="uses">
            {detail.core.map((i) => (
              <li key={i} data-reveal><Layers size={18} aria-hidden="true" /><span><T {...core.items[i]} /></span></li>
            ))}
          </ul>
          <p><Link href="/#foundation" className="more more--light"><T {...c.seeCore} /> <ArrowRight size={16} aria-hidden="true" /></Link></p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <div className="head" data-reveal><h2><T {...c.faqTitle} /></h2></div>
          <div className="faq">
            {faq.map((f) => <details key={f.q.en} name="faq"><summary><T {...f.q} /></summary><p><T {...f.a} /></p></details>)}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--soft">
          <div className="wrap">
            <div className="head" data-reveal><h2><T {...c.related} /></h2></div>
            <ul className="related">{related.map((r) => <li key={r.slug} data-reveal><Card s={r} /></li>)}</ul>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <div className="cta" data-reveal>
            <h2><T {...c.ctaTitle} /></h2>
            <p><T {...c.ctaText} /></p>
            <div className="row">
              <Link href={`/contact?topic=${s.slug}`} className="btn btn--accent btn--lg"><T {...c.interest} /></Link>
              <Link href="/contact?topic=general" className="btn btn--white btn--lg"><T {...ui.contact} /></Link>
            </div>
          </div>
          <nav className="pager" aria-label="Services">
            <Link href={`/services/${prev.slug}`} rel="prev"><small><ArrowLeft size={14} aria-hidden="true" /> <T {...c.prev} /></small><b><T {...prev.name} /></b></Link>
            <Link href={`/services/${next.slug}`} rel="next"><small><T {...c.next} /> <ArrowRight size={14} aria-hidden="true" /></small><b><T {...next.name} /></b></Link>
          </nav>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
