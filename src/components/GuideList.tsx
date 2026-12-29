import Link from "next/link";
import { GUIDE_INDEX } from "@/lib/guides";
import { topicName } from "@/lib/topics";

export function GuideList({ except, only, four = false }: { except?: string; only?: string[]; four?: boolean }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${four ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {GUIDE_INDEX.filter((g) => g.slug !== except && (!only || only.includes(g.slug))).map((g) => (
        <li key={g.slug}>
          <Link href={`/guides/${g.slug}/`} className="glass flex h-full flex-col gap-3 overflow-hidden rounded-[22px] p-5">
            {g.img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`https://images.unsplash.com/${g.img}?auto=format&fit=crop&crop=faces&w=720&h=${four ? 900 : 450}&q=70`} width={720} height={four ? 900 : 450} alt="" loading="lazy" className="-mx-5 -mt-5 mb-1 block h-auto w-[calc(100%+2.5rem)] max-w-none" />
            )}
            
            <span className="text-[20px] font-semibold leading-snug">{topicName(g.slug)}</span>
            <span className="mt-auto pt-2 text-[17px]" style={{ color: "var(--accent)" }}>See ideas →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
