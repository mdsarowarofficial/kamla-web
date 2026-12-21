"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LangSwitch } from "./LangSwitch";
import { nav, ui } from "@/content/copy";
import { useLang } from "@/lib/i18n";

export function Header() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { p } = useLang();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Highlight the home page section currently in view.
  useEffect(() => {
    if (pathname !== "/") return setSection("");
    const onScroll = () => {
      // The section whose top is closest above the header line.
      let current = "home", best = -Infinity;
      for (const n of nav) {
        const el = document.getElementById(n.id);
        const top = el ? el.getBoundingClientRect().top : Infinity;
        if (top <= 140 && top > best) { best = top; current = n.id; }
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const active = (id: string, href: string) => (href === pathname || (pathname === "/" && id === section) ? "true" : undefined);

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}`}>
      <div className="progress" aria-hidden="true" />
      <div className="wrap header__in">
        <Logo />
        <nav id="main-nav" className={`nav${open ? " nav--open" : ""}`} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.id} href={n.href} onClick={() => setOpen(false)} aria-current={active(n.id, n.href)}>{p(n.label)}</Link>
          ))}
          <Link href="/contact" className="btn btn--accent nav__join" onClick={() => setOpen(false)}>{p(ui.join)}</Link>
        </nav>
        <div className="header__actions">
          <LangSwitch />
          <Link href="/contact" className="btn btn--accent header__join">{p(ui.join)}</Link>
          <button className="icon-btn burger" type="button" aria-controls="main-nav" aria-expanded={open}
            aria-label={p(open ? ui.menuClose : ui.menuOpen)} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
