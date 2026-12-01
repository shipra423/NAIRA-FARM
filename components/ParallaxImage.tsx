"use client";

import { useEffect, useRef } from "react";

// Image that drifts slower than the page while scrolling.
// The parent should have `overflow-hidden`.
export default function ParallaxImage({
  src,
  alt,
  className = "",
  speed = 0.07,
}: {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY, 1200) * speed;
      img.style.transform = `translate3d(0, ${y}px, 0) scale(1.15)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      fetchPriority="high"
      style={{ transform: "scale(1.15)" }}
      className={`will-change-transform ${className}`}
    />
  );
}
