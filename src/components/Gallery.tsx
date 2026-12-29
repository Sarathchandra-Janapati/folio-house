"use client";
import { useRef, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { shot, type Shot } from "@/lib/gallery";
import { PHOTO_ITEMS } from "@/lib/photo-items";
import { amazonUrl } from "@/lib/picks";

function Similar({ id }: { id: string }) {
  const items = PHOTO_ITEMS[id];
  if (!items) return null;
  return (
    <div>
      <p className="text-[16px] text-muted">Buy similar on Amazon:</p>
      <ul>
        {items.map((p) => (
          <li key={p.name} className="border-b border-[var(--line)] last:border-b-0">
            <a href={amazonUrl(p)} target="_blank" rel="sponsored nofollow noopener" aria-label={`See similar on Amazon: ${p.name}, paid link, opens in a new tab`} className="flex min-h-12 items-center justify-between gap-2 py-2 text-[18px] font-semibold leading-snug" style={{ color: "var(--accent)" }}>
              {p.name}<ArrowUpRight size={18} weight="bold" className="flex-none" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Gallery({ shots }: { shots: Shot[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const s = shots[i];
  const go = (n: number) => setI((v) => (v + n + shots.length) % shots.length);
  return (
    <>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
        {shots.map((x, k) => (
          <li key={x.id} className="flex min-w-0 flex-col gap-3">
            <button type="button" onClick={() => { setI(k); ref.current?.showModal(); }} aria-label={`Open photo: ${x.alt}`} className="group block w-full overflow-hidden rounded-[var(--r)] bg-[var(--raised)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot(x.id, 640, 720)} width={640} height={720} alt={x.alt} loading="lazy" className="block h-auto w-full transition-transform duration-700 group-hover:scale-105" />
            </button>
            <Similar id={x.id} />
          </li>
        ))}
      </ul>
      <dialog
        ref={ref}
        aria-label="Photo viewer"
        data-lenis-prevent
        onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="m-auto w-[min(1100px,94vw)] rounded-[var(--r)] bg-white p-3 text-ink backdrop:bg-black/80"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://images.unsplash.com/photo-${s.id}?auto=format&fit=max&w=1600&q=80`} alt={s.alt} className="block max-h-[52vh] w-full rounded-[var(--r)] object-contain" />
        <div className="px-3 pt-3"><Similar id={s.id} /></div>
        <div className="flex flex-wrap items-center justify-between gap-3 p-3">
          <p className="text-[17px]">{s.alt}<span className="muted block text-[16px]">Photo by {s.by} on Unsplash ({i + 1} of {shots.length})</span></p>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} className="btn btn-ghost btn-sm">Previous</button>
            <button type="button" onClick={() => go(1)} className="btn btn-ghost btn-sm">Next</button>
            <button type="button" onClick={() => ref.current?.close()} className="btn btn-primary btn-sm">Close</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
