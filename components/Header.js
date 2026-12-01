"use client";

import { useState, useEffect } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why Us" },
  { href: "#process", label: "Process" },
  { href: "#gallery", label: "Our Work" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled ? "bg-cream/95 shadow-sm backdrop-blur" : "bg-cream/80 backdrop-blur"
      }`}
    >
      <div className="container-x flex items-center justify-between py-3">
        <a href="#top" className="flex items-center gap-2 font-extrabold text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-cream">E</span>
          <span className="leading-tight">
            <span className="block text-[15px]">Espinoza</span>
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-clay">
              Drywall &amp; Painting
            </span>
          </span>
        </a>

        {/* desktop nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-semibold text-ink/80 hover:text-clay">
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${site.phoneHref}`}
            className="text-sm font-bold text-ink hover:text-clay"
          >
            {site.phoneDisplay}
          </a>
          <a
            href="#quote"
            className="rounded-full bg-clay px-5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-clayDark"
          >
            Get a Free Quote
          </a>
        </nav>

        {/* mobile toggle */}
        <button
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-lg text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-2xl leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="border-t border-ink/10 bg-cream md:hidden">
          <nav className="container-x flex flex-col gap-1 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 text-base font-semibold text-ink/80 hover:bg-sand"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <a
                href={`tel:${site.phoneHref}`}
                className="flex-1 rounded-full border border-ink/15 px-4 py-2 text-center text-sm font-bold text-ink"
              >
                Call {site.phoneDisplay}
              </a>
              <a
                href="#quote"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full bg-clay px-4 py-2 text-center text-sm font-bold text-white"
              >
                Free Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
