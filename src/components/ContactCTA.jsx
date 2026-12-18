"use client";

import { useRef } from "react";
import { business } from "@/data/business";
import { useReveal, revealOnScroll } from "@/hooks/useReveal";

export default function ContactCTA() {
  const scope = useRef(null);

  useReveal(scope, ({ gsap, mobile }) => {
    revealOnScroll(gsap, "[data-head]", scope.current, { mobile, stagger: 0.14, start: "top 78%" });
  });

  return (
    <section id="contact" ref={scope} className="glow-a px-6 py-24 md:px-10 md:py-40">
      <div className="mx-auto max-w-3xl text-center">
        <div>
          <p data-reveal data-head className="eyebrow">Let&apos;s Create Something Beautiful</p>
          <h2 data-reveal data-head className="mt-5 text-3xl font-medium md:text-5xl">
            Let&apos;s Make Your Celebration Unforgettable.
          </h2>
          <p data-reveal data-head className="mx-auto mt-6 max-w-md text-muted md:text-lg">
            Have an event in mind? Let&apos;s talk about your ideas and create an atmosphere worth
            remembering.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              data-head
              className="inline-block bg-night px-8 py-4 text-center text-[0.75rem] tracking-[0.2em] text-ivory uppercase transition-colors duration-300 hover:bg-gold hover:text-night"
            >
              Chat with us on WhatsApp
            </a>
            <a
              data-reveal
              data-head
              href={business.phoneHref}
              className="inline-block border border-ink px-8 py-4 text-center text-[0.75rem] tracking-[0.2em] text-ink uppercase transition-colors duration-300 hover:bg-ink hover:text-ivory"
            >
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
