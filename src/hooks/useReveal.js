"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const isReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isMobile = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

/**
 * Runs `build(context)` inside a scoped gsap context once the ref mounts.
 * Everything is reverted on unmount. Skipped entirely for reduced motion.
 */
export const useReveal = (scopeRef, build) => {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;
    if (isReduced()) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const ctx = gsap.context(() => {
      build({ gsap, mobile: isMobile() });
    }, scope);

    window.__sangamReady?.();
    ScrollTrigger.refresh();

    return () => ctx.revert();
    // build is intentionally excluded: it is defined inline per component
    // and only needs to run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeRef]);
};

/** Fade + rise for a list of elements, triggered once when `trigger` enters view. */
export const revealOnScroll = (gsapInstance, targets, trigger, { mobile = false, stagger = 0.12, start = "top 85%" } = {}) =>
  gsapInstance.fromTo(
    targets,
    { opacity: 0, y: mobile ? 22 : 34 },
    {
      opacity: 1,
      y: 0,
      duration: mobile ? 0.7 : 0.9,
      ease: "power2.out",
      stagger,
      scrollTrigger: { trigger, start, once: true },
    },
  );

/** Clip-path + scale reveal for an image wrapper. */
export const revealImage = (gsapInstance, wrapper, trigger, { mobile = false, start = "top 85%" } = {}) => {
  const img = wrapper.querySelector("img");
  gsapInstance.fromTo(
    wrapper,
    { opacity: 1, clipPath: "inset(0 0 100% 0)" },
    {
      clipPath: "inset(0 0 0% 0)",
      duration: mobile ? 1 : 1.25,
      ease: "expo.out",
      scrollTrigger: { trigger, start, once: true },
    },
  );
  if (img) {
    gsapInstance.fromTo(
      img,
      { scale: 1.09 },
      {
        scale: 1,
        duration: mobile ? 1.1 : 1.4,
        ease: "power3.out",
        scrollTrigger: { trigger, start, once: true },
      },
    );
  }
};
