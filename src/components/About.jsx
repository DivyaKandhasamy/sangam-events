"use client";

import { useRef } from "react";
import { useReveal, revealOnScroll } from "@/hooks/useReveal";

export default function About() {
  const scope = useRef(null);

  useReveal(scope, ({ gsap, mobile }) => {
    revealOnScroll(gsap, "[data-reveal]", scope.current, { mobile, stagger: 0.18, start: "top 78%" });
    gsap.fromTo(
      "[data-rule]",
      { scaleX: 0 },
      { scaleX: 1, duration: 1, ease: "power2.out", scrollTrigger: { trigger: scope.current, start: "top 78%", once: true } },
    );
  });

  return (
    <section id="about" ref={scope} className="glow-a px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-3xl text-center">
        <p data-reveal className="eyebrow">The Sangam Experience</p>
        <h2 data-reveal className="mt-6 text-3xl font-medium md:text-5xl">
          Every Celebration Deserves Something Beautiful.
        </h2>
        <span data-rule className="mx-auto mt-10 block h-px w-20 bg-gold" />
        <p data-reveal className="mt-10 text-base text-muted md:text-lg">
          At sangam events & weddings in Mysore, we believe that the atmosphere of a celebration is created through
          thoughtful design, beautiful spaces, and the right details. From decor and furniture to
          sound and lighting, we bring together the elements that make every event feel special.
        </p>
      </div>
    </section>
  );
}
