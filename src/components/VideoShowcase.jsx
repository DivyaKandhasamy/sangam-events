"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { media } from "@/data/media";
import { useReveal, revealOnScroll } from "@/hooks/useReveal";

const ImageCarousel = dynamic(() => import("@/components/ImageCarousel"));

export default function VideoShowcase() {
  const scope = useRef(null);
  const frame = useRef(null);
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const hasVideo = Boolean(media.showcase.video) && !videoFailed;

  useReveal(scope, ({ gsap, mobile }) => {
    revealOnScroll(gsap, "[data-head]", "[data-head]", { mobile, stagger: 0.14, start: "top 85%" });
    revealOnScroll(gsap, "[data-frame]", "[data-frame]", { mobile, stagger: 0, start: "top 88%" });
  });

  useEffect(() => {
    const updateFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === frame.current);
    };

    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  useEffect(() => {
    const target = frame.current;
    const video = videoRef.current;
    if (!target || !video || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [videoFailed]);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      setIsMuted(false);
      try {
        await video.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const toggleFullscreen = async () => {
    const frameElement = frame.current;
    if (!frameElement) return;

    try {
      if (document.fullscreenElement === frameElement) {
        await document.exitFullscreen();
      } else {
        await frameElement.requestFullscreen();
      }
    } catch (error) {
      console.error("Unable to change showcase fullscreen mode.", error);
    }
  };

  return (
    <section id="showcase" ref={scope} className="glow-a px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1280px]">
        <header className="mx-auto max-w-2xl text-center">
          <p data-reveal data-head className="eyebrow">See It Come Alive</p>
          <h2 data-reveal data-head className="mt-5 text-3xl font-medium md:text-5xl">
            A Celebration, Brought to Life.
          </h2>
          <p data-reveal data-head className="mt-6 text-muted">
            A glimpse of the atmosphere we create, from the first detail to the final light.
          </p>
        </header>

        {hasVideo ? (
          <div
            ref={frame}
            data-reveal
            data-frame
            className={`relative w-full overflow-hidden bg-night ${
              isFullscreen
                ? "h-screen w-screen aspect-auto border-0"
                : "mt-14 aspect-[16/10] border border-line md:mt-20"
            }`}
          >
            <video
              ref={videoRef}
              className="h-full w-full cursor-pointer object-contain"
              src={`${media.showcase.video}#t=0.1`}
              muted={isMuted}
              controls={isPlaying}
              playsInline
              preload="metadata"
              aria-label="sangam events & weddings celebration showcase"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onClick={togglePlayback}
              onError={() => {
                videoRef.current?.pause();
                setVideoFailed(true);
                setIsPlaying(false);
              }}
            />
            {!isPlaying && (
              <button
                type="button"
                aria-label="Play video"
                className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/70 bg-night/65 text-ivory transition-colors hover:bg-night/85 focus-visible:outline-2 focus-visible:outline-gold-soft focus-visible:outline-offset-2"
                onClick={(event) => {
                  event.stopPropagation();
                  togglePlayback();
                }}
              >
                <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            )}
            <div className="absolute right-3 bottom-3 flex gap-2 sm:right-4 sm:bottom-4">
              <button
                type="button"
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="flex h-11 w-11 items-center justify-center bg-night/65 text-ivory transition-colors hover:bg-night/85 focus-visible:outline-2 focus-visible:outline-gold-soft focus-visible:outline-offset-2"
                onClick={(event) => {
                  event.stopPropagation();
                  togglePlayback();
                }}
              >
                {isPlaying ? (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                    <path d="M7 5h4v14H7zM15 5h4v14h-4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="flex h-11 w-11 items-center justify-center bg-night/65 text-ivory transition-colors hover:bg-night/85 focus-visible:outline-2 focus-visible:outline-gold-soft focus-visible:outline-offset-2"
                onClick={(event) => {
                  event.stopPropagation();
                  toggleMute();
                }}
              >
                {isMuted ? (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className="flex h-11 w-11 items-center justify-center bg-night/65 text-ivory transition-colors hover:bg-night/85 focus-visible:outline-2 focus-visible:outline-gold-soft focus-visible:outline-offset-2"
                onClick={(event) => {
                  event.stopPropagation();
                  toggleFullscreen();
                }}
              >
                {isFullscreen ? (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 3v5H3m13-5v5h5M3 16h5v5m13-5h-5v5" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div
              ref={frame}
              data-reveal
              data-frame
              className="mt-14 flex aspect-[16/10] w-full items-center justify-center border border-line bg-gradient-to-br from-champagne via-gold-soft/60 to-gold/50 md:mt-20"
              aria-label="Video showcase placeholder"
              role="img"
            >
              <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor" className="text-ivory/90" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="mt-6 text-center text-xs tracking-[0.14em] text-muted">
              Placeholder frame. sangam events & weddings video coming soon.
            </p>
          </>
        )}

        <ImageCarousel />
      </div>
    </section>
  );
}
