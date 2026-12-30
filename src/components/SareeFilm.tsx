"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Loads near the viewport, plays silently while on screen, stays on the poster for reduced motion.
export function SareeFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true); if (e.isIntersecting && !reduce) el.play().catch(() => {}); else el.pause(); }, { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, [reduce, near]);
  return (
    <video ref={ref} src={near ? `${BASE}/media/red-saree.mp4` : undefined} poster={`${BASE}/media/red-saree.jpg`} width={720} height={1280} controls muted loop playsInline preload="none"
      aria-label="AI-made video of a woman in a red silk saree walking, turning and opening the gold pallu" className="block aspect-[9/16] h-auto w-full bg-[var(--raised)] object-cover" />
  );
}
