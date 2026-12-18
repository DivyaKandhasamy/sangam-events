"use client";

import { useRef } from "react";
import { useReveal, revealOnScroll } from "@/hooks/useReveal";

const points = [
  { title: "Thoughtful Design", text: "Every space is approached with care, creativity, and attention to its overall atmosphere." },
  { title: "Beautiful Presentation", text: "We focus on the details that make an event feel refined, inviting, and memorable." },
  { title: "A Complete Visual Experience", text: "Decor, furniture, sound, and lighting work together to create a cohesive setting." },
  { title: "Attention to Detail", text: "From the overall arrangement to the finishing touches, every element matters." },
];

export default function WhyChooseUs() {
  const scope = useRef(null);

  useReveal(scope, ({ gsap, mobile }) => {
    revealOnScroll(gsap, "[data-head]", "[data-head]", { mobile, stagger: 0.14, start: "top 85%" });

    const list = scope.current.querySelector("[data-steps]");

    // The gold line draws down the rail as the visitor scrolls the steps.
    gsap.fromTo(
      "[data-progress]",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        transformOrigin: "top",
        scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 60%", scrub: true },
      },
    );

    scope.current.querySelectorAll("[data-step]").forEach((step) => {
      const dot = step.querySelector("[data-dot]");
      const parts = step.querySelectorAll("[data-part]");
      const trigger = { trigger: step, start: "top 75%", once: true };

      gsap.fromTo(
        parts,
        { opacity: 0, y: mobile ? 20 : 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.12, scrollTrigger: trigger },
      );
      gsap.fromTo(
        dot,
        { scale: 0.6, backgroundColor: "#fcf9ee", color: "#c9a43b" },
        { scale: 1, backgroundColor: "#c9a43b", color: "#211d17", duration: 0.6, ease: "power2.out", scrollTrigger: trigger },
      );
    });
  });

  return (
    <section ref={scope} className="glow-b bg-champagne/50 px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[900px]">
        <header className="max-w-3xl">
          <p data-reveal data-head className="eyebrow">The Difference Is in the Details</p>
          <h2 data-reveal data-head className="mt-5 text-3xl font-medium md:text-5xl">
            Thoughtfully Created. Beautifully Brought Together.
          </h2>
        </header>

        <ol data-steps className="relative mt-16 md:mt-24">
          <span aria-hidden="true" className="absolute top-3 bottom-3 left-[19px] w-px bg-line/20 md:left-[27px]" />
          <span
            data-progress
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[19px] w-px origin-top bg-gold md:left-[27px]"
          />

          {points.map((point, i) => (
            <li key={point.title} data-step className="relative pb-16 pl-16 last:pb-0 md:pb-24 md:pl-24">
              <span
                data-dot
                className="absolute top-0 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-ivory text-xs font-medium tracking-widest text-gold md:h-14 md:w-14 md:text-sm"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 data-reveal data-part className="text-2xl font-medium md:text-4xl">{point.title}</h3>
              <p data-reveal data-part className="mt-4 max-w-lg text-[0.98rem] text-muted md:text-lg">
                {point.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
