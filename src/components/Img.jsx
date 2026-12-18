"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Plain <img> with lazy loading, fixed aspect handled by the parent, and a
 * soft champagne placeholder if the temporary remote photo fails to load.
 */
export default function Img({ src, alt, className = "", eager = false, onLoad, ...rest }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);

  // The error event can fire before hydration, so check an already-failed load.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`h-full w-full bg-gradient-to-br from-champagne via-gold-soft/40 to-champagne ${className}`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      onLoad={(event) => {
        onLoad?.(event);
        window.__sangamRefreshScrollTrigger?.();
      }}
      className={`h-full w-full object-cover ${className}`}
      {...rest}
    />
  );
}
