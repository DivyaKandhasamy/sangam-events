"use client";

import { useEffect, useRef, useState } from "react";
import { media } from "@/data/media";
import { business } from "@/data/business";
import { useReveal } from "@/hooks/useReveal";
import { scrollToSection } from "@/hooks/scrollToSection";
import Img from "@/components/Img";

export default function Hero() {
  const scope = useRef(null);
  const [canPlayVideo, setCanPlayVideo] = useState(false);
  const [windowLoaded, setWindowLoaded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = canPlayVideo && windowLoaded && Boolean(media.heroVideo) && !videoFailed;

  useEffect(() => {
    const connection = navigator.connection;
    const updateVideoEligibility = () => {
      const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
      setCanPlayVideo(!isSmallScreen && !connection?.saveData);
    };

    updateVideoEligibility();
    window.addEventListener("resize", updateVideoEligibility);
    connection?.addEventListener?.("change", updateVideoEligibility);
    return () => {
      window.removeEventListener("resize", updateVideoEligibility);
      connection?.removeEventListener?.("change", updateVideoEligibility);
    };
  }, []);

  useEffect(() => {
    const markWindowLoaded = () => setWindowLoaded(true);
    if (document.readyState === "complete") {
      markWindowLoaded();
      return undefined;
    }

    window.addEventListener("load", markWindowLoaded, { once: true });
    return () => window.removeEventListener("load", markWindowLoaded);
  }, []);

  useReveal(scope, ({ gsap, mobile }) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo("[data-overlay]", { opacity: 0.9 }, { opacity: 1, duration: 1.2 }, 0)
      .fromTo("[data-hero='eyebrow']", { y: 8 }, { y: 0, duration: 0.7 }, 0.35)
      .fromTo("[data-hero='line']", { y: mobile ? 10 : 16 }, { y: 0, duration: 1, stagger: 0.18 }, 0.55)
      .fromTo("[data-hero='text']", { y: 8 }, { y: 0, duration: 0.8 }, 1.15)
      .fromTo("[data-hero='cta']", { y: 8 }, { y: 0, duration: 0.7, stagger: 0.12 }, 1.4)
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
          <Img
            src={media.heroFallback}
            alt=""
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={60}
            aria-hidden="true"
          />
        )}
        <div
          data-overlay
          className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/45 to-night/80"
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-6 pt-28 pb-28 md:px-10">
        <p data-hero="eyebrow" className="eyebrow !text-gold-soft">
          Event Design • Decor • Production
        </p>

        <h1 className="mt-6 text-[2.4rem] font-medium sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
          <span data-hero="line" className="block lg:whitespace-nowrap">Creating Beautiful Moments,</span>
          <span data-hero="line" className="block text-gold-soft lg:whitespace-nowrap">Designed to Be Remembered.</span>
        </h1>

        <p data-hero="text" className="mt-7 max-w-xl text-base text-ivory/85 md:text-lg">
          From thoughtfully designed spaces to beautiful lighting and sound, sangam events & weddings brings
          every celebration to life with creativity, elegance, and attention to detail.
        </p>
        <p data-hero="text" className="mt-2 text-base text-ivory/85 md:text-lg">
          Wedding and event decor in Mysore.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            data-hero="cta"
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#work");
            }}
            className="inline-block bg-gold px-8 py-4 text-center text-[0.75rem] tracking-[0.2em] text-night uppercase transition-colors duration-300 hover:bg-gold-soft"
          >
            Discover Our Work
          </a>
          <a
            href={business.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-hero="cta"
            className="inline-block border border-ivory/70 px-8 py-4 text-center text-[0.75rem] tracking-[0.2em] text-ivory uppercase transition-colors duration-300 hover:bg-ivory hover:text-night"
          >
            Let&apos;s Plan Your Event
          </a>
        </div>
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
