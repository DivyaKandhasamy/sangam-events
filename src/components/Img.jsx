"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Responsive image with a soft champagne placeholder if the photo fails.
 */
export default function Img({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  quality = 70,
  onLoad,
  onError,
  fetchPriority,
  ...rest
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setFailed(false);
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative h-full w-full bg-gradient-to-br from-champagne via-gold-soft/40 to-champagne ${className}`}
      />
    );
  }

  return (
    <span className="relative block h-full w-full">
      <Image
        ref={ref}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        fetchPriority={fetchPriority || (priority ? "high" : "auto")}
        onError={(event) => {
          setFailed(true);
          onError?.(event);
        }}
        onLoad={(event) => {
          onLoad?.(event);
          window.__sangamRefreshScrollTrigger?.();
        }}
        className={`object-cover ${className}`}
        {...rest}
      />
    </span>
  );
}
