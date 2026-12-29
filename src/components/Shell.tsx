"use client";
import { usePathname } from "next/navigation";
import { Ambient } from "./Ambient";

const NIGHT = /^\/(showcase|designers|work|studio|join|saved)(\/|$)/;

// The designer showcase keeps its dark look; everything people shop from is bright.
export function Shell({ children }: { children: React.ReactNode }) {
  const night = NIGHT.test(usePathname() ?? "/");
  return night ? <div className="night relative">{<Ambient />}{children}</div> : <>{children}</>;
}
