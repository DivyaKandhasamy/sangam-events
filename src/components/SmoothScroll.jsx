"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Safety net: if animations fail to initialise, show everything.
    const safety = window.setTimeout(() => root.classList.add("reveal-ready"), 6000);
    window.__sangamReady = () => window.clearTimeout(safety);
    const refreshScrollTrigger = () => ScrollTrigger.refresh();
    window.__sangamRefreshScrollTrigger = refreshScrollTrigger;
    window.addEventListener("load", refreshScrollTrigger, { once: true });
    if (document.readyState === "complete") refreshScrollTrigger();

    const cleanupRefresh = () => {
      window.removeEventListener("load", refreshScrollTrigger);
      if (window.__sangamRefreshScrollTrigger === refreshScrollTrigger) {
        window.__sangamRefreshScrollTrigger = undefined;
      }
    };

    if (reduced) {
      root.classList.add("reveal-ready");
      return () => {
        window.clearTimeout(safety);
        cleanupRefresh();
      };
    }

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.clearTimeout(safety);
      cleanupRefresh();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return children;
}
