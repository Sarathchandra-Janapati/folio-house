import { BackToList } from "@/components/BackToList";
import { BuyLink } from "@/components/BuyLink";
import { shot } from "@/lib/gallery";
import { StoreLinks } from "@/components/StoreLinks";
import type { LookGroup } from "@/lib/looks";

export const lookId = (t: string) => t.toLowerCase().replace(/[^a-z]+/g, "-");

// feature: the first photo takes a double-size spot.
export function LookGrid({ group, feature = false }: { group: LookGroup; feature?: boolean }) {
  const big = feature && group.looks.length > 4;
  return (
    <section id={lookId(group.title)} className="scroll-mt-24 pt-16 md:pt-20">
      <h2 className="display-m">{group.title}</h2>
      <p className="muted mt-3 max-w-[60ch]">{group.intro}</p>
      <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
        {group.looks.map((x, i) => (
          <li key={x.id} className={`flex min-w-0 flex-col gap-2 ${big && !i ? "col-span-2 md:row-span-2" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={big && !i ? shot(x.id, 1100, 1375) : shot(x.id, 640, 800)} width={640} height={800} alt={x.alt} loading="lazy" className={`block h-auto w-full bg-[var(--raised)] ${big && !i ? "object-cover md:min-h-0 md:flex-1 md:basis-0" : ""}`} />
            <h3 className={`mt-2 font-semibold leading-snug ${big && !i ? "text-[24px] md:text-[28px]" : "text-[20px]"}`}>{x.title}</h3>
            {x.p.product && <p className="text-[16px] text-muted">{x.p.product}</p>}
            <p className="text-[17px]">{x.note}</p>
            <div className="mt-auto pt-1 max-sm:[&_a]:w-full max-sm:[&_a]:gap-1 max-sm:[&_a]:whitespace-normal max-sm:[&_a]:px-3 max-sm:[&_a]:text-[16px]"><BuyLink p={x.p} /></div>
          </li>
        ))}
      </ul>
      <p className="muted mt-8 text-[15px]">Photos: {[...new Set(group.looks.map((x) => x.by.trim()))].join(", ")}</p>
      {group.search && <div className="mt-6"><StoreLinks q={group.search} /></div>}
      <BackToList close={feature} />
    </section>
  );
}
