import Link from "next/link";
import { TOPIC_GROUPS } from "@/lib/topics";
import { STUDIO } from "@/lib/studio";
import { DISCLOSURE } from "@/lib/picks";

export function Footer() {
  return (
    <footer className="relative z-10 mt-32 overflow-hidden border-t" style={{ borderColor: "var(--line)" }}>
      <div className="wrap grid grid-cols-1 gap-10 py-14 text-[18px] md:grid-cols-3">
        <div className="grid content-start gap-3">
          <p className="text-[22px] font-semibold">Folio House</p>
          <p className="text-muted">Simple ideas for clothes, jewellery and home. You buy on Amazon, not here.</p>
          <p className="text-[16px] text-muted">{DISCLOSURE} Photos: Unsplash. Videos: Pexels. Designers and projects in the showcase are made-up samples.</p>
        </div>
        <div>
          <p className="mb-2 text-[20px] font-semibold">Topics</p>
          <ul>
            {TOPIC_GROUPS.map((g) => <li key={g.id}><Link href={`/picks/#${g.id}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{g.title}</Link></li>)}
            <li><Link href="/#help" className="inline-flex min-h-11 items-center underline underline-offset-4">Help</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-2 text-[20px] font-semibold">Made by {STUDIO.name}, {STUDIO.city}</p>
          <ul>
            <li><a href={`mailto:${STUDIO.email}`} className="inline-flex min-h-11 items-center underline underline-offset-4">Send an email</a></li>
            <li><Link href="/studio/" className="inline-flex min-h-11 items-center underline underline-offset-4">Get a website like this</Link></li>
            <li><Link href="/showcase/" className="inline-flex min-h-11 items-center underline underline-offset-4">Designer showcase (sample)</Link></li>
          </ul>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none -mb-[0.18em] select-none whitespace-nowrap text-center text-[12.6vw] font-[780] leading-none tracking-[-0.06em] text-gradient opacity-[0.16]" style={{ fontStretch: "125%" }}>
        Folio House
      </p>
    </footer>
  );
}
