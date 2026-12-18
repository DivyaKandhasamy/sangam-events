"use client";

import { useRef } from "react";
import { media } from "@/data/media";
import { useReveal, revealOnScroll } from "@/hooks/useReveal";
import Img from "@/components/Img";

export default function ImageCarousel() {
  const scope = useRef(null);

  useReveal(scope, ({ gsap, mobile }) => {
    revealOnScroll(gsap, "[data-carousel-reveal]", scope.current, {
      mobile,
      stagger: 0,
      start: "top 88%",
    });
  });

  return (
    <div ref={scope} className="mt-14 md:mt-24">
      <div
        data-carousel-reveal
        role="region"
        aria-label="Event photos"
        tabIndex={0}
        className="marquee-wrapper overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="marquee-track flex w-max">
          {[false, true].map((isDuplicate) => (
            <ul
              key={String(isDuplicate)}
              aria-hidden={isDuplicate || undefined}
              className="flex w-max shrink-0 gap-4 pr-4"
            >
              {media.carousel.map((image, index) => (
                <li
                  key={`${image.src}-${index}`}
                  className="h-[267px] w-[200px] shrink-0 overflow-hidden rounded-[20px] border border-black/10 sm:h-[320px] sm:w-[240px] lg:h-[347px] lg:w-[260px]"
                >
                  <Img
                    src={image.src}
                    alt={isDuplicate ? "" : image.alt}
                    eager={!isDuplicate && index < 3}
                    sizes="(max-width: 639px) 200px, (max-width: 1023px) 240px, 260px"
                    className="h-full w-full object-cover"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
