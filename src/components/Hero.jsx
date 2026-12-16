"use client";

import { useRef, useState } from "react";
import { media } from "@/data/media";
import { useReveal } from "@/hooks/useReveal";
import { scrollToSection } from "@/hooks/scrollToSection";
import Img from "@/components/Img";

export default function Hero() {
  const scope = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = Boolean(media.heroVideo) && !videoFailed;

  useReveal(scope, ({ gsap, mobile }) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo("[data-overlay]", { opacity: 0.9 }, { opacity: 1, duration: 1.2 }, 0)
      .fromTo("[data-hero='eyebrow']", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7 }, 0.35)
      .fromTo("[data-hero='line']", { opacity: 0, y: mobile ? 28 : 44 }, { opacity: 1, y: 0, duration: 1, stagger: 0.18 }, 0.55)
      .fromTo("[data-hero='text']", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, 1.15)
      .fromTo("[data-hero='cta']", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 }, 1.4)
      .fromTo("[data-hero='strip']", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 1.7)
      .fromTo("[data-hero='cue']", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 2.1);
  });

  return (
    <section
      id="home"
      ref={scope}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-night text-ivory"
    >
      <div className="absolute inset-0">
        {showVideo ? (
          <video
            className="h-full w-full object-cover"
            src={media.heroVideo}
            poster={media.heroFallback}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <Img src={media.heroFallback} alt="" eager aria-hidden="true" />
        )}
        <div
          data-overlay
          className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/45 to-night/80"
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-6 pt-28 pb-28 md:px-10 md:pb-10">
        <p data-reveal data-hero="eyebrow" className="eyebrow !text-gold-soft">
          Event Design • Decor • Production
        </p>

        <h1 className="mt-6 text-[2.6rem] leading-[1.04] font-light sm:text-5xl lg:text-[3.6rem] xl:text-[4.2rem]">
          <span data-reveal data-hero="line" className="block lg:whitespace-nowrap">Creating Beautiful Moments,</span>
          <span data-reveal data-hero="line" className="block italic text-gold-soft lg:whitespace-nowrap">Designed to Be Remembered.</span>
        </h1>

        <p data-reveal data-hero="text" className="mt-7 max-w-xl text-base text-ivory/85 md:text-lg">
          From thoughtfully designed spaces to beautiful lighting and sound, Sangam Events brings
          every celebration to life with creativity, elegance, and attention to detail.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            data-reveal data-hero="cta"
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#work");
            }}
            className="inline-block bg-gold px-8 py-4 text-center text-[0.75rem] tracking-[0.2em] text-night uppercase transition-colors duration-300 hover:bg-gold-soft"
          >
            Discover Our Work
          </a>
          <button
            type="button"
            disabled
            data-reveal data-hero="cta"
            className="inline-block border border-ivory/70 px-8 py-4 text-center text-[0.75rem] tracking-[0.2em] text-ivory uppercase transition-colors duration-300 hover:bg-ivory hover:text-night"
          >
            Let&apos;s Plan Your Event
          </button>
        </div>
      </div>

      <div className="relative mx-auto hidden w-full max-w-[1400px] px-10 pb-24 md:block">
        <ul className="flex gap-4">
          {media.heroStrip.map((src, i) => (
            <li
              key={src}
              data-reveal data-hero="strip"
              className="aspect-[4/3] w-36 overflow-hidden border border-ivory/30 lg:w-44"
            >
              <Img src={src} alt={`Event decor preview ${i + 1}`} eager />
            </li>
          ))}
        </ul>
      </div>

      <div
        data-reveal data-hero="cue"
        className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-[0.62rem] tracking-[0.3em] text-ivory/70 uppercase">Scroll</span>
        <span className="scroll-cue block h-9 w-px bg-ivory/70" />
      </div>
    </section>
  );
}
