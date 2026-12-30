import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { amazonUrl, type Pick } from "@/lib/picks";

export function ItemList({ items, two = false }: { items: [string, Pick][]; two?: boolean }) {
  return (
    <ul className={`border-t border-[var(--ink)] ${two ? "md:columns-2 md:gap-14" : ""}`}>
      {items.map(([part, p]) => (
        <li key={part} className="break-inside-avoid border-b border-[var(--line)]">
          <a href={amazonUrl(p)} target="_blank" rel="sponsored nofollow noopener" aria-label={`${part}: ${p.url ? "see" : "see similar to"} ${p.name} on Amazon, paid link, opens in a new tab`} className="group grid min-h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-2.5">
            <span className="min-w-0"><span className="block text-[16px] leading-snug text-muted">{part}</span><span className="block text-[19px] font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">{p.name}</span></span>
            <span className="flex items-center gap-1.5 text-[17px] font-semibold text-accent"><span className={two ? "max-xl:sr-only" : "max-sm:sr-only"}>{p.url ? "See this on Amazon" : "See similar on Amazon"}</span><span className={two ? "xl:hidden" : "sm:hidden"} aria-hidden>Amazon</span><ArrowUpRight size={16} weight="bold" /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
