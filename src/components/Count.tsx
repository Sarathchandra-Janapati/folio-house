"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Goat = { count?: (v: Record<string, unknown>) => void };
const goat = () => (window as unknown as { goatcounter?: Goat }).goatcounter;

// GoatCounter counts the first page by itself. This adds later in-site pages and taps on Amazon links.
export function Count() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = setTimeout(() => goat()?.count?.({ path: location.pathname, referrer: "" }), 300);
    return () => clearTimeout(t);
  }, [path]);
  useEffect(() => {
    const on = (e: Event) => {
      if (e.type === "auxclick" && (e as MouseEvent).button !== 1) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !/(^|\.)amazon\.in$/.test(a.hostname)) return;
      const page = location.pathname.split("/").filter(Boolean).pop() ?? "home";
      const item = new URL(a.href).searchParams.get("k") ?? a.pathname.split("/").filter(Boolean).pop() ?? "link";
      goat()?.count?.({ path: `amazon-tap/${page}/${item.replace(/\s+/g, "-")}`, title: `Amazon tap: ${item}`, event: true });
    };
    document.addEventListener("click", on);
    document.addEventListener("auxclick", on);
    return () => { document.removeEventListener("click", on); document.removeEventListener("auxclick", on); };
  }, []);
  return null;
}
