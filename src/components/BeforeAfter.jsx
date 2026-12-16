"use client";

import { useEffect, useRef, useState } from "react";
import { media } from "@/data/media";
import { useReveal, revealOnScroll } from "@/hooks/useReveal";

const { before, after, beforePoster, afterPoster } = media.beforeAfter;

function Pane({ src, poster, label, videoRef }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    // Before reads as muted and bare, After as warm and finished.
    const tone =
      label === "Before"
        ? "from-[#ddd6c6] via-[#c9bfa8] to-[#b5aa92]"
        : "from-champagne via-gold-soft/60 to-gold/50";
    return (
      <div
        className={`h-full w-full bg-gradient-to-br ${tone}`}
        role="img"
        aria-label={`${label} decoration video placeholder`}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      className="h-full w-full object-cover"
      src={src}
      poster={poster || undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={`${label} decoration`}
      onError={() => setFailed(true)}
    />
  );
}

export default function BeforeAfter() {
  const scope = useRef(null);
  const beforeRef = useRef(null);
  const afterRef = useRef(null);
  const [pos, setPos] = useState(50);

  useReveal(scope, ({ gsap, mobile }) => {
    revealOnScroll(gsap, "[data-head]", "[data-head]", { mobile, stagger: 0.14, start: "top 85%" });
    revealOnScroll(gsap, "[data-stage]", "[data-stage]", { mobile, stagger: 0, start: "top 88%" });
  });

  // Keep the two clips in step so the reveal line compares the same moment.
  useEffect(() => {
    const a = afterRef.current;
    const b = beforeRef.current;
    if (!a || !b) return undefined;
    const sync = () => {
      if (Math.abs(a.currentTime - b.currentTime) > 0.3) b.currentTime = a.currentTime;
    };
    a.addEventListener("timeupdate", sync);
    return () => a.removeEventListener("timeupdate", sync);
  }, []);

  const hasVideo = Boolean(before && after);

  return (
    <section id="transformation" ref={scope} className="glow-a px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1100px]">
        <header className="mx-auto max-w-2xl text-center">
          <p data-reveal data-head className="eyebrow">Before &amp; After</p>
          <h2 data-reveal data-head className="mt-5 text-4xl font-light md:text-5xl">
            Watch a Space Transform.
          </h2>
          <p data-reveal data-head className="mt-6 text-muted">
            Drag the line to see an empty venue become a beautifully finished celebration.
          </p>
        </header>

        <div
          data-reveal
          data-stage
          className="relative mt-14 aspect-[4/5] w-full overflow-hidden border border-line bg-night sm:aspect-[16/10] md:mt-20"
        >
          <div className="absolute inset-0">
            <Pane src={after} poster={afterPoster} label="After" videoRef={afterRef} />
          </div>

          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Pane src={before} poster={beforePoster} label="Before" videoRef={beforeRef} />
          </div>

          <span className="pointer-events-none absolute top-4 left-4 bg-night/70 px-3 py-1.5 text-[0.65rem] tracking-[0.24em] text-ivory uppercase">
            Before
          </span>
          <span className="pointer-events-none absolute top-4 right-4 bg-night/70 px-3 py-1.5 text-[0.65rem] tracking-[0.24em] text-ivory uppercase">
            After
          </span>

          <div
            className="pointer-events-none absolute inset-y-0 w-px bg-ivory"
            style={{ left: `${pos}%` }}
            aria-hidden="true"
          >
            <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory bg-night/70 text-ivory backdrop-blur-sm">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
              </svg>
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            step="0.5"
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Drag to compare before and after"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            style={{ touchAction: "pan-y" }}
          />
        </div>

        {!hasVideo && (
          <p className="mt-6 text-center text-xs tracking-[0.14em] text-muted uppercase">
            Placeholder frames. Sangam Events before and after videos coming soon.
          </p>
        )}
      </div>
    </section>
  );
}
