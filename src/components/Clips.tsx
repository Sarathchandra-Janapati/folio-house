"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "@phosphor-icons/react";
import { CLIPS, type Clip } from "@/lib/clips";
import { amazonUrl } from "@/lib/picks";

// Silent loop. Plays only while on screen, can be paused, and waits for a tap if reduced motion is on.
function ClipCard({ c }: { c: Clip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [want, setWant] = useState(true);
  const [near, setNear] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setWant(false);
    const el = ref.current;
    if (!el) return;
    const load = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "300px" });
    const see = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 });
    load.observe(el); see.observe(el);
    return () => { load.disconnect(); see.disconnect(); };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !near) return;
    if (on && want) el.play().catch(() => {}); else el.pause();
  }, [on, want, near]);

  return (
    <li className="flex min-w-0 flex-col gap-3">
      <div className="relative overflow-hidden rounded-[var(--r)] bg-[var(--raised)]">
        <video ref={ref} src={near ? `https://videos.pexels.com/video-files/${c.id}/${c.file}` : undefined} muted loop playsInline preload="metadata" aria-label={c.alt} className="block aspect-[3/4] w-full object-cover" />
        <button type="button" onClick={() => setWant((v) => !v)} aria-label={`${want ? "Pause" : "Play"} clip: ${c.title}`} className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-black/60 text-white">
          {want ? <Pause size={18} weight="fill" /> : <Play size={18} weight="fill" />}
        </button>
      </div>
      <h3 className="text-[20px] font-semibold leading-snug">{c.title}</h3>
      <ul>
        {c.items.map((p) => (
          <li key={p.name} className="border-t border-[var(--line)]">
            <a href={amazonUrl(p)} target="_blank" rel="sponsored nofollow noopener" aria-label={`Shop ${p.name} on Amazon.in, paid link, opens in a new tab`} className="flex min-h-11 items-center justify-between gap-2 py-2 text-[17px]">
              <span className="ulink">{p.name}</span><ArrowUpRight size={14} weight="bold" className="shrink-0" style={{ color: "var(--accent)" }} />
            </a>
          </li>
        ))}
      </ul>
      <p className="muted mt-auto text-[15px]"><a href={`https://www.pexels.com/video/${c.page}/`} target="_blank" rel="noopener" className="ulink">Video from Pexels</a></p>
    </li>
  );
}

export function Clips({ slug }: { slug: string }) {
  const list = CLIPS[slug];
  if (!list) return null;
  return (
    <section id="watch-and-shop" className="scroll-mt-24 pt-12">
      <h2 className="display-m">Videos</h2>
      <p className="muted mt-3 max-w-[60ch]">Press a name under the video to see something similar on Amazon. It won&apos;t be the exact same piece.</p>
      <ul className={`mt-7 grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 ${list.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
        {list.map((c) => <ClipCard key={c.id} c={c} />)}
      </ul>
    </section>
  );
}
