"use client";
import { useEffect } from "react";

// Opens the folded section a link points to, and closes it again from the link at its end.
export function FoldLinks() {
  useEffect(() => {
    const open = () => {
      const el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      const d = el?.closest("details");
      if (!el || !d) return;
      d.open = true;
      requestAnimationFrame(() => el.scrollIntoView());
    };
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href^='#']");
      if (!a) return;
      const d = a.closest("details");
      if (d && a.getAttribute("href") === "#list") { e.preventDefault(); d.open = false; d.scrollIntoView({ block: "center" }); d.querySelector("summary")?.focus({ preventScroll: true }); }
      else if (a.getAttribute("href") === location.hash) open();
    };
    open();
    window.addEventListener("hashchange", open);
    document.addEventListener("click", click);
    return () => { window.removeEventListener("hashchange", open); document.removeEventListener("click", click); };
  }, []);
  return null;
}
