import Link from "next/link";
import {
  ArrowRight, BarChart3, Bell, Blocks, BriefcaseBusiness, ClipboardCheck, CircleCheckBig, Compass, CreditCard, FileCheck2,
  Handshake, Layers, LineChart, Link2, MapPin, MousePointerClick, Network, Percent, Plug, Search, ShieldCheck, ShoppingBag,
  Smartphone, Store, Truck, UserCheck, Users, Wallet, Wrench,
} from "lucide-react";
import { Ecosystem, CourierMockup, VisionArt } from "@/components/Visuals";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Marquee } from "@/components/Marquee";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Status } from "@/components/Status";
import { services } from "@/config/services";
import * as c from "@/content/copy";
import { T, type L } from "@/lib/i18n";

const audienceIcons = [Users, Store, Wrench];
const stepIcons = [Compass, Link2, MousePointerClick, CircleCheckBig];
const coreIcons = [UserCheck, ShieldCheck, FileCheck2, Wallet, CreditCard, Percent, Bell, MapPin, Search, ClipboardCheck, Users, BarChart3, ShieldCheck, Plug];
const everyoneArt = [[Smartphone, ShoppingBag], [Store, LineChart], [Wrench, BriefcaseBusiness], [Truck, MapPin]];
const whyIcons = [Blocks, Smartphone, Layers, Handshake, MousePointerClick, MapPin, Network];
const partnerIcons = [Store, Wrench, Handshake];

function Head({ title, text, center }: { title: L; text?: L; center?: boolean }) {
  return (
    <div className={`head${center ? " head--center" : ""}`} data-reveal>
      <h2><T {...title} /></h2>
      {text && <p><T {...text} /></p>}
    </div>
  );
}

export default function Home() {
  const courierService = services.find((s) => s.slug === "courier")!;
  return (
    <>
      <section className="hero" id="home">
        <div className="wrap hero__in">
          <div className="hero__text">
            <span className="pill"><T {...c.hero.status} /></span>
            <h1><T {...c.hero.title1} /> <span><T {...c.hero.title2} /></span></h1>
            <p><T {...c.hero.text} /></p>
            <div className="row">
              <Link href="#services" className="btn btn--accent btn--lg"><T {...c.ui.exploreServices} /> <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/contact" className="btn btn--line btn--lg"><T {...c.ui.join} /></Link>
            </div>
          </div>
          <Ecosystem />
        </div>
      </section>

      <Marquee />

      <section className="section" id="about">
        <div className="wrap">
          <Head title={c.intro.title} text={c.intro.text} center />
          <ul className="grid grid--3">
            {c.intro.cards.map((x, i) => {
              const Icon = audienceIcons[i];
              return <li key={x.t.en} className="box" data-reveal><span className="ico"><Icon size={22} aria-hidden="true" /></span><h3><T {...x.t} /></h3><p><T {...x.d} /></p></li>;
            })}
          </ul>
        </div>
      </section>

      <section className="section section--soft" id="services">
        <div className="wrap">
          <Head title={c.servicesCopy.title} text={c.servicesCopy.text} />
          <p className="notice"><T {...c.servicesCopy.note} /></p>
          <ServiceGrid />
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap">
          <Head title={c.how.title} text={c.how.note} center />
          <ol className="timeline">
            {c.how.steps.map((s, i) => {
              const Icon = stepIcons[i];
              return <li key={s.t.en} data-reveal><span className="timeline__dot"><Icon size={24} aria-hidden="true" /></span><small>0{i + 1}</small><h3><T {...s.t} /></h3><p><T {...s.d} /></p></li>;
            })}
          </ol>
        </div>
      </section>

      <section className="section section--mint" id="courier">
        <div className="wrap spot">
          <div className="spot__text" data-reveal>
            <Status service={courierService} />
            <h2><T {...c.courier.title} /></h2>
            <p><T {...c.courier.text} /></p>
            <h3><T {...c.courier.planned} /></h3>
            <ul className="ticks">
              {courierService.plan.map((x) => <li key={x.en}><CircleCheckBig size={17} aria-hidden="true" /><span><T {...x} /></span></li>)}
            </ul>
            <Link href="/services/courier" className="btn btn--dark"><T {...c.courier.cta} /> <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <CourierMockup />
        </div>
      </section>

      <section className="section section--dark" id="foundation">
        <div className="wrap">
          <Head title={c.core.title} text={c.core.text} center />
          <div className="core" data-reveal>
            <p className="core__label"><T {...c.core.modules} /></p>
            <ul className="core__modules">
              {services.map((s) => <li key={s.slug}><ServiceIcon name={s.icon} size={15} /><T {...s.name} /></li>)}
            </ul>
            <div className="core__hub"><T {...c.core.center} /></div>
            <ul className="core__items">
              {c.core.items.map((x, i) => {
                const Icon = coreIcons[i];
                return <li key={x.en}><Icon size={19} aria-hidden="true" /><span><T {...x} /></span></li>;
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="everyone">
        <div className="wrap">
          <Head title={c.everyone.title} />
          <ul className="grid grid--4">
            {c.everyone.cards.map((x, i) => {
              const [Big, Small] = everyoneArt[i];
              return (
                <li key={x.t.en} className="box box--art" data-reveal>
                  <div className={`art art--${i}`} aria-hidden="true"><Big size={46} strokeWidth={1.4} /><span><Small size={20} /></span></div>
                  <h3><T {...x.t} /></h3>
                  <p><T {...x.d} /></p>
                  <Link href={x.href} className="more"><T {...x.cta} /> <ArrowRight size={16} aria-hidden="true" /></Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section--soft" id="why">
        <div className="wrap">
          <Head title={c.why.title} />
          <ul className="why">
            {c.why.items.map((x, i) => {
              const Icon = whyIcons[i];
              return <li key={x.t.en} data-reveal><span className="ico"><Icon size={20} aria-hidden="true" /></span><h3><T {...x.t} /></h3><p><T {...x.d} /></p></li>;
            })}
          </ul>
        </div>
      </section>

      <section className="section section--navy" id="vision">
        <div className="wrap vision">
          <div data-reveal>
            <h2><T {...c.vision.title} /></h2>
            <p><T {...c.vision.p1} /></p>
            <p><T {...c.vision.p2} /></p>
          </div>
          <VisionArt />
        </div>
      </section>

      <section className="section" id="business">
        <div className="wrap">
          <Head title={c.business.title} text={c.business.text} />
          <ul className="grid grid--3">
            {c.business.cards.map((x, i) => {
              const Icon = partnerIcons[i];
              return (
                <li key={x.t.en} data-reveal>
                  <Link href={x.href} className="box box--link">
                    <span className="ico"><Icon size={22} aria-hidden="true" /></span>
                    <h3><T {...x.t} /></h3>
                    <p><T {...x.d} /></p>
                    <ArrowRight size={20} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="center"><Link href="/contact?topic=partnership" className="btn btn--dark btn--lg"><T {...c.business.cta} /></Link></p>
        </div>
      </section>

      <section className="section section--soft" id="faq">
        <div className="wrap narrow">
          <Head title={c.faqTitle} center />
          <div className="faq">
            {c.faqs.map((f) => (
              <details key={f.q.en} name="faq"><summary><T {...f.q} /></summary><p><T {...f.a} /></p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cta" data-reveal>
            <h2><T {...c.finalCta.title} /></h2>
            <p><T {...c.finalCta.text} /></p>
            <div className="row">
              <Link href="/contact" className="btn btn--accent btn--lg"><T {...c.ui.join} /></Link>
              <Link href="/contact?topic=general" className="btn btn--white btn--lg"><T {...c.ui.contact} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
