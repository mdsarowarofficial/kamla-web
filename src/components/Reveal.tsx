"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades in [data-reveal] blocks as they scroll into view. Without JS everything is simply visible. */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.remove("is-hidden");
        io.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      // Only hide what is still below the screen, so nothing visible flickers.
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add("is-hidden");
        io.observe(el);
      }
    });
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
