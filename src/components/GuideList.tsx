import Link from "next/link";
import { GUIDE_INDEX } from "@/lib/guides";
import { topicName } from "@/lib/topics";

export function GuideList({ except, only, four = false }: { except?: string; only?: string[]; four?: boolean }) {
  return (
    <ul className={`grid gap-x-5 gap-y-9 sm:grid-cols-2 ${four ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {GUIDE_INDEX.filter((g) => g.slug !== except && (!only || only.includes(g.slug))).map((g) => (
        <li key={g.slug}>
          <Link href={`/guides/${g.slug}/`} className="group flex h-full flex-col gap-3">
            {g.img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`https://images.unsplash.com/${g.img}?auto=format&fit=crop&crop=faces&w=720&h=${four ? 900 : 450}&q=70`} width={720} height={four ? 900 : 450} alt="" loading="lazy" className="block h-auto w-full rounded-[var(--r)] bg-[var(--raised)]" />
            )}
            
            <span className="text-[23px] font-semibold leading-[1.15] group-hover:underline group-hover:underline-offset-4">{topicName(g.slug)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
