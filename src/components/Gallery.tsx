"use client";
import { useRef, useState } from "react";
import { shot, type Shot } from "@/lib/gallery";

export function Gallery({ shots }: { shots: Shot[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const s = shots[i];
  const go = (n: number) => setI((v) => (v + n + shots.length) % shots.length);
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {shots.map((x, k) => (
          <li key={x.id}>
            <button type="button" onClick={() => { setI(k); ref.current?.showModal(); }} aria-label={`Open photo: ${x.alt}`} className="group block w-full overflow-hidden rounded-[20px] bg-[#141416]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot(x.id, 640, 720)} width={640} height={720} alt={x.alt} loading="lazy" className="block h-auto w-full transition-transform duration-700 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={ref}
        aria-label="Photo viewer"
        data-lenis-prevent
        onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="m-auto w-[min(1100px,94vw)] rounded-[24px] bg-[#141416] p-3 text-ink backdrop:bg-black/80"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://images.unsplash.com/photo-${s.id}?auto=format&fit=max&w=1600&q=80`} alt={s.alt} className="block max-h-[74vh] w-full rounded-[16px] object-contain" />
        <div className="flex flex-wrap items-center justify-between gap-3 p-3">
          <p className="text-[14px]">{s.alt}<span className="muted block text-[13px]">Photo by {s.by} on Unsplash ({i + 1} of {shots.length})</span></p>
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
