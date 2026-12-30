import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { FULL_LOOKS } from "@/lib/full-looks";
import { shot } from "@/lib/gallery";
import { amazonUrl } from "@/lib/picks";
import { BackToList } from "./BackToList";
import { lookId } from "./LookGrid";

export function FullLooks({ slug }: { slug: string }) {
  const looks = FULL_LOOKS[slug];
  if (!looks) return null;
  return (
    <div className="pt-14">
      <p className="text-[20px] font-semibold">Which one do you like? Press one:</p>
      <nav id="list" aria-label="Outfits" className="mt-3 flex scroll-mt-32 flex-wrap gap-2">
        {looks.map((l) => <a key={l.id} href={`#${lookId(l.short)}`} className="chip">{l.short}</a>)}
      </nav>
      <p className="muted mt-5 max-w-[68ch] text-[17px]">Every outfit has everything you need, from jewellery to shoes. A few things aren&apos;t in the photo. I added them to finish the outfit.</p>
      {looks.map((l) => (
        <section key={l.id} id={lookId(l.short)} aria-labelledby={`${lookId(l.short)}-t`} className="grid scroll-mt-24 grid-cols-1 items-start gap-7 pt-16 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot(l.id, 900, 1200)} width={900} height={1200} alt={l.alt} loading="lazy" className="block h-auto w-full bg-[var(--raised)]" />
            <figcaption className="muted mt-2 text-[15px]">Photo: {l.by}</figcaption>
          </figure>
          <div>
            <h2 id={`${lookId(l.short)}-t`} className="display-m">{l.title}</h2>
            <p className="mb-6 mt-4 max-w-[52ch]">{l.why}</p>
            <ul className="border-t border-[var(--ink)]">
              {l.items.map(([part, p]) => (
                <li key={part} className="border-b border-[var(--line)]">
                  <a href={amazonUrl(p)} target="_blank" rel="sponsored nofollow noopener" aria-label={`${part}: ${p.url ? "see" : "see similar to"} ${p.name} on Amazon, paid link, opens in a new tab`} className="group grid min-h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-2.5">
                    <span className="min-w-0"><span className="block text-[16px] leading-snug text-muted">{part}</span><span className="block text-[19px] font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">{p.name}</span></span>
                    <span className="flex items-center gap-1.5 text-[17px] font-semibold text-accent"><span className="max-sm:sr-only">{p.url ? "See this on Amazon" : "See similar on Amazon"}</span><span className="sm:hidden" aria-hidden>Amazon</span><ArrowUpRight size={16} weight="bold" /></span>
                  </a>
                </li>
              ))}
            </ul>
            <BackToList />
          </div>
        </section>
      ))}
    </div>
  );
}
