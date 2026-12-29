"use client";
import { useEffect, useState } from "react";

// Makes the page content larger and remembers the choice on this device.
export function TextSize({ className = "" }: { className?: string }) {
  const [big, setBig] = useState(false);
  useEffect(() => {
    try { setBig(localStorage.getItem("fh-big") === "1"); } catch {}
    const on = () => setBig(document.documentElement.classList.contains("big-text"));
    window.addEventListener("fh-big", on);
    return () => window.removeEventListener("fh-big", on);
  }, []);
  useEffect(() => { document.documentElement.classList.toggle("big-text", big); }, [big]);
  const flip = () => {
    const v = !big;
    setBig(v);
    document.documentElement.classList.toggle("big-text", v);
    try { localStorage.setItem("fh-big", v ? "1" : "0"); } catch {}
    window.dispatchEvent(new Event("fh-big"));
  };
  return (
    <button type="button" onClick={flip} aria-pressed={big} className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-[4px] bg-[var(--surface-strong)] px-4 text-[16px] font-semibold ${className}`}>
      <span aria-hidden className="text-[20px] leading-none">A{big ? "−" : "+"}</span>{big ? "Normal text" : "Bigger text"}
    </button>
  );
}
