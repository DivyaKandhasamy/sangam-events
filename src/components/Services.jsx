"use client";

import { useRef } from "react";
import { media } from "@/data/media";
import { useReveal, revealOnScroll } from "@/hooks/useReveal";
import Img from "@/components/Img";

const services = [
  {
    title: "Decor",
    text: "Beautifully styled settings that transform spaces and create a memorable atmosphere.",
    image: media.decor,
    alt: "Wedding stage decoration with flowers and drapes",
    tone: "bg-ivory",
  },
  {
    title: "Furniture",
    text: "Carefully selected furniture and seating arrangements that bring comfort and character to an event.",
    image: media.furniture,
    alt: "Elegant event seating and lounge furniture",
    tone: "bg-champagne",
  },
  {
    title: "Sounds",
    text: "Sound solutions that bring energy, clarity, and atmosphere to every celebration.",
    image: media.sounds,
    alt: "Professional event sound system on stage",
    tone: "bg-ivory",
  },
  {
    title: "Lightings",
    text: "Thoughtful lighting that enhances the setting and creates the right mood for every moment.",
    image: media.lighting,
    alt: "Illuminated event stage with warm lighting",
    tone: "bg-champagne",
  },
];

// Every card sticks at the same spot and has the same fixed height, so each
// new card fully covers the previous one and nothing shows behind it.
const STICKY_TOP = 96;

export default function Services() {
  const scope = useRef(null);

  useReveal(scope, ({ gsap, mobile }) => {
    revealOnScroll(gsap, "[data-head]", "[data-head]", { mobile, stagger: 0.14, start: "top 85%" });
  });

  return (
    <section id="services" ref={scope} className="glow-a px-4 pt-24 pb-32 md:px-10 md:pt-36 md:pb-48">
      <div className="mx-auto max-w-[1180px]">
        <header className="mx-auto max-w-2xl text-center">
          <p data-reveal data-head className="eyebrow">What We Create</p>
          <h2 data-reveal data-head className="mt-5 text-4xl font-light md:text-5xl">
            Everything Comes Together Beautifully.
          </h2>
          <p data-reveal data-head className="mt-6 text-muted">
            Thoughtfully brought together to create the right atmosphere for every celebration.
          </p>
        </header>

        <div className="mt-14 md:mt-24">
          {services.map((service, i) => {
            const imageFirst = i % 2 === 1;
            return (
              <article
                key={service.title}
                data-card
                style={{ top: `${STICKY_TOP}px` }}
                className="sticky mb-[14vh] md:mb-[18vh]"
              >
                <div
                  data-inner
                  className={`grid h-[min(600px,calc(100svh-8rem))] grid-rows-[auto_1fr] overflow-hidden rounded-[15px] border border-line ${service.tone} md:h-[520px] md:grid-cols-2 md:grid-rows-1`}
                >
                  <div
                    className={`flex flex-col justify-center p-6 sm:p-8 md:p-14 lg:p-16 ${
                      imageFirst ? "md:order-2" : ""
                    }`}
                  >
                    <p className="eyebrow">{String(i + 1).padStart(2, "0")} / 04</p>
                    <h3 className="mt-4 text-4xl font-light md:text-5xl">{service.title}</h3>
                    <span className="mt-6 block h-px w-14 bg-gold" />
                    <p className="mt-6 max-w-sm text-[0.95rem] text-muted md:text-base">{service.text}</p>
                  </div>

                  <div
                    className={`hover-zoom min-h-0 overflow-hidden ${
                      imageFirst ? "md:order-1" : ""
                    }`}
                  >
                    <Img src={service.image} alt={service.alt} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
