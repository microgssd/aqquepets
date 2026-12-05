"use client";
import { useEffect, useRef } from "react";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) ref.current?.pause();
  }, []);
  return (
    <video ref={ref} autoPlay muted loop playsInline className="hero-bg" poster="/hero/puppy-hero.jpg" aria-hidden="true" width={1280} height={596}>
      <source src="/hero/puppy-hero.webm" type="video/webm" />
      <source src="/hero/puppy-hero.mp4" type="video/mp4" />
    </video>
  );
}
