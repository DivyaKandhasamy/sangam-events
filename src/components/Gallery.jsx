"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { media } from "@/data/media";
import { useReveal, revealOnScroll } from "@/hooks/useReveal";
import Img from "@/components/Img";

const spanFor = (ratio) =>
  ratio === "wide" ? "md:col-span-7 aspect-[3/2]" : "md:col-span-5 aspect-[4/5]";

export default function Gallery() {
  const scope = useRef(null);
  const [active, setActive] = useState(null);
  const total = media.gallery.length;

  useReveal(scope, ({ gsap, mobile }) => {
    revealOnScroll(gsap, "[data-head]", "[data-head]", { mobile, stagger: 0.14, start: "top 85%" });
    // Scroll-linked: odd photos travel left to right, even photos right to left,
    // and each settles into place as it reaches the middle of the screen.
    scope.current.querySelectorAll("[data-tile]").forEach((tile, i) => {
      const fromLeft = i % 2 === 0;
      gsap.fromTo(
        tile,
        { opacity: 0.2, xPercent: (fromLeft ? -1 : 1) * (mobile ? 70 : 28) },
        {
          opacity: 1,
          xPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: tile, start: "top 98%", end: "top 40%", scrub: 0.6 },
        },
      );
    });
  });

  const close = useCallback(() => setActive(null), []);
  const step = useCallback((dir) => setActive((i) => (i === null ? i : (i + dir + total) % total)), [total]);

  useEffect(() => {
    if (active === null) return undefined;
    const lenis = window.__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [active, close, step]);

  const current = active === null ? null : media.gallery[active];

  return (
    <section id="work" ref={scope} className="overflow-x-clip px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1280px]">
        <header className="mx-auto max-w-2xl text-center">
          <p data-reveal data-head className="eyebrow">A Collection of Moments</p>
          <h2 data-reveal data-head className="mt-5 text-4xl font-light md:text-5xl">
            Spaces That Stay With You.
          </h2>
          <p data-reveal data-head className="mt-6 text-muted">
            A glimpse into the details, atmosphere, and creative settings that make every
            celebration special.
          </p>
        </header>

        <ul className="mt-14 grid gap-5 md:mt-20 md:grid-cols-12 md:items-center md:gap-8">
          {media.gallery.map((item, i) => (
            <li key={item.src} data-tile className={spanFor(item.ratio)}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View larger: ${item.alt}`}
                className="hover-zoom block h-full w-full cursor-zoom-in overflow-hidden rounded-[15px]"
              >
                <Img src={item.src} alt={item.alt} />
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-xs tracking-[0.14em] text-muted uppercase">
          Placeholder photography. Sangam Events project photos coming soon.
        </p>
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-night/95 p-4 md:p-10"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close image viewer"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center text-3xl text-ivory/80 transition-colors hover:text-gold-soft md:top-6 md:right-8"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Previous image"
            className="absolute left-2 flex h-11 w-11 items-center justify-center text-3xl text-ivory/80 transition-colors hover:text-gold-soft md:left-8"
          >
            ‹
          </button>
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[82vh] w-auto max-w-full rounded-[15px] object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-ivory/70">{current.alt}</figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Next image"
            className="absolute right-2 flex h-11 w-11 items-center justify-center text-3xl text-ivory/80 transition-colors hover:text-gold-soft md:right-8"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
