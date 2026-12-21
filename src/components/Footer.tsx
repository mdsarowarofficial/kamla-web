import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/config/site";
import { footer, ui } from "@/content/copy";
import { services } from "@/config/services";
import { T } from "@/lib/i18n";

const featured = ["courier", "ride", "food", "shop", "doctor"];

export function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <b lang="en">{site.tagline}</b>
            <p><T {...footer.about} /></p>
          </div>
          <div className="footer__cols">
            <div>
              <h2><T {...footer.explore} /></h2>
              <Link href="/#home"><T en="Home" bn="হোম" /></Link>
              <Link href="/#services"><T en="Services" bn="সেবা" /></Link>
              <Link href="/#how"><T en="How It Works" bn="যেভাবে কাজ করে" /></Link>
              <Link href="/#about"><T en="About Us" bn="আমাদের সম্পর্কে" /></Link>
            </div>
            <div>
              <h2><T {...footer.services} /></h2>
              {featured.map((slug) => {
                const s = services.find((x) => x.slug === slug)!;
                return <Link key={slug} href={`/services/${slug}`}><T {...s.name} /></Link>;
              })}
              <Link href="/#services"><T {...ui.all} /></Link>
            </div>
            <div>
              <h2><T {...footer.connect} /></h2>
              <Link href="/contact"><T en="Contact" bn="যোগাযোগ" /></Link>
              <Link href="/contact?topic=business"><T {...footer.business} /></Link>
              <Link href="/contact?topic=provider"><T {...footer.partner} /></Link>
              <Link href="/contact?topic=support"><T {...footer.support} /></Link>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
              {site.phone && <a href={`tel:${site.phone}`}>{site.phone}</a>}
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>Copyright © 2026 KAMLA.</span>
          <span className="footer__links">
            <Link href="/privacy"><T {...footer.privacy} /></Link>
            <Link href="/terms"><T {...footer.terms} /></Link>
            <Link href="/cookies"><T {...footer.cookies} /></Link>
            {social.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener">{name}</a>)}
          </span>
        </div>
      </div>
    </footer>
  );
}
