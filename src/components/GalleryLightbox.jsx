"use client";

import Image from "next/image";

export default function GalleryLightbox({ current, close, step }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-night/95 p-4 md:p-10"
      onClick={close}
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close image viewer"
        className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center text-3xl text-ivory/80 transition-colors hover:text-gold-soft md:top-6 md:right-8"
      >
        ×
      </button>
      <button
        type="button"
        onClick={(event) => { event.stopPropagation(); step(-1); }}
        aria-label="Previous image"
        className="absolute left-2 flex h-11 w-11 items-center justify-center text-3xl text-ivory/80 transition-colors hover:text-gold-soft md:left-8"
      >
        ‹
      </button>
      <figure className="max-h-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
        <Image
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          sizes="(max-width: 768px) 90vw, 1024px"
          quality={70}
          loading="lazy"
          className="max-h-[82vh] w-auto max-w-full rounded-[15px] object-contain"
        />
        <figcaption className="mt-3 text-center text-sm text-ivory/70">{current.alt}</figcaption>
      </figure>
      <button
        type="button"
        onClick={(event) => { event.stopPropagation(); step(1); }}
        aria-label="Next image"
        className="absolute right-2 flex h-11 w-11 items-center justify-center text-3xl text-ivory/80 transition-colors hover:text-gold-soft md:right-8"
      >
        ›
      </button>
    </div>
  );
}
