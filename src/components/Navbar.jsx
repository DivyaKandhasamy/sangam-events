"use client";

import { useEffect, useState } from "react";
import { business } from "@/data/business";
import { scrollToSection } from "@/hooks/scrollToSection";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = window.__lenis;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [open]);

  const go = (event, href) => {
    event.preventDefault();
    setOpen(false);
    // let the mobile menu release scroll lock before scrolling
    window.setTimeout(() => scrollToSection(href), open ? 60 : 0);
  };

  const onDark = !scrolled && !open;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        open
          ? "border-b border-line/10 bg-ivory"
          : scrolled
          ? "border-b border-line/10 bg-ivory/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10"
      >
        <a
          href="#home"
          onClick={(e) => go(e, "#home")}
          className={`text-2xl font-semibold tracking-tight transition-colors duration-500 md:text-[1.7rem] ${
            onDark ? "text-ivory" : "text-ink"
          }`}
        >
          {business.name}
        </a>

        <ul className="hidden items-center gap-10 lg:flex">
          {business.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className={`link-underline text-[0.8rem] tracking-[0.14em] uppercase transition-colors duration-500 ${
                  onDark ? "text-ivory/90" : "text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={business.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden border px-6 py-2.5 text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-300 sm:inline-block ${
              onDark
                ? "border-ivory/70 text-ivory hover:bg-ivory hover:text-ink"
                : "border-ink text-ink hover:bg-ink hover:text-ivory"
            }`}
          >
            WhatsApp
          </a>

          <button
            type="button"
            className="relative z-10 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span
              className={`absolute h-px w-6 transition-all duration-300 ${
                onDark ? "bg-ivory" : "bg-ink"
              } ${open ? "rotate-45" : "-translate-y-1.5"}`}
            />
            <span
              className={`absolute h-px w-6 transition-all duration-300 ${
                onDark ? "bg-ivory" : "bg-ink"
              } ${open ? "-rotate-45" : "translate-y-1.5"}`}
            />
          </button>
        </div>
      </nav>

    </header>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-ivory transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex h-full flex-col justify-center gap-7 px-8 pb-24">
          {business.nav.map((item, i) => (
            <li
              key={item.href}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
              className={`transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <a
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className="text-4xl font-medium text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-ink px-8 py-3.5 text-xs tracking-[0.2em] uppercase text-ink transition-colors hover:bg-ink hover:text-ivory"
            >
              Chat on WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
