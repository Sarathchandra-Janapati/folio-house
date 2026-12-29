"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { TextSize } from "./TextSize";

const LINKS = [
  ["/picks/#occasions", "Occasions"],
  ["/picks/#family", "Children and youth"],
  ["/picks/#home", "For your home"],
  ["/picks/", "All topics"],
  ["/shopping-list/", "Shopping list"],
  ["/#help", "Help"],
] as const;

// Always visible, words instead of icons, same choices everywhere.
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-white">
      <div className="wrap flex h-[72px] items-center gap-3">
        <Link href="/" aria-label="Folio House, go to the first page" className="flex flex-none items-center wordmark">
          Folio House
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 text-[17px] min-[1200px]:flex">
          {LINKS.map(([h, t]) => <Link key={h} href={h} className="whitespace-nowrap px-2.5 py-3 text-[18px] font-medium hover:underline hover:underline-offset-8">{t}</Link>)}
        </nav>
        <div className="hidden min-[1200px]:block"><TextSize /></div>
        <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)} className="ml-auto inline-flex min-h-12 items-center gap-2 bg-ink px-5 text-[18px] font-semibold text-white min-[1200px]:hidden">
          {open ? <X size={20} weight="bold" aria-hidden /> : <List size={22} weight="bold" aria-hidden />}{open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Menu" className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-[var(--line)] bg-white pb-6 min-[1200px]:hidden">
          <ul className="wrap">
            {([["/", "First page"], ...LINKS] as const).map(([h, t]) => (
              <li key={h} className="border-b border-[var(--line)]"><Link href={h} onClick={() => setOpen(false)} className="flex min-h-[60px] items-center justify-between text-[21px] font-semibold">{t}<span aria-hidden>→</span></Link></li>
            ))}
          </ul>
          <div className="wrap pt-5"><TextSize /></div>
        </nav>
      )}
    </header>
  );
}
