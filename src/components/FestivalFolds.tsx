import type { ReactNode } from "react";
import { Plus } from "@phosphor-icons/react/ssr";
import { Clips } from "./Clips";
import { FestivalDays, Jasmine, Muggu } from "./Festival";
import { FoldLinks } from "./FoldLinks";
import { LookGrid, lookId } from "./LookGrid";
import { QuickShop } from "./QuickShop";
import { BackToList } from "./BackToList";
import { CLIPS } from "@/lib/clips";
import { FESTIVAL_DAYS } from "@/lib/full-looks";
import { shot } from "@/lib/gallery";
import { LOOKS, QUICK_SHOP } from "@/lib/looks";

function Fold({ title, count, ids, children }: { title: string; count: string; ids: string[]; children: ReactNode }) {
  return (
    <details className="fold border-b border-[var(--line)]">
      <summary className="flex min-h-[104px] cursor-pointer items-center gap-4 py-3 md:gap-6">
        <span className="flex shrink-0 gap-1.5" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {ids.slice(0, 3).map((id, i) => <img key={id} src={shot(id, 160, 200)} width={64} height={80} alt="" loading="lazy" className={`h-20 w-16 bg-[var(--raised)] object-cover ${i ? "max-md:hidden" : ""}`} />)}
        </span>
        <span className="min-w-0 flex-1">
          <span role="heading" aria-level={3} className="block text-[21px] font-semibold leading-snug md:text-[24px]">{title}</span>
          <span className="block text-[17px] text-muted">{count}</span>
        </span>
        <Plus size={26} className="fold-mark shrink-0" aria-hidden />
      </summary>
      <div className="fold-body pb-14">{children}</div>
    </details>
  );
}

const PARTS: [string, string[]][] = [
  ["Clothes for women", ["Sarees", "Silk sarees with a bright blouse", "New saree designs", "Blouse back designs", "Kurta sets and Anarkalis", "Half sarees", "Lehengas"]],
  ["Jewellery and shoes", ["Jhumkas and earrings", "Necklaces", "Hair jewellery and flowers", "Bangles and anklets", "Footwear"]],
  ["Men and home", ["For men", "Decorate the house"]],
];

// The long festival guide, folded into sections that open one at a time.
export function FestivalFolds({ slug }: { slug: string }) {
  const groups = LOOKS[slug];
  const days = FESTIVAL_DAYS[slug];
  const Head = ({ children }: { children: ReactNode }) => <h2 className="display-m border-b border-[var(--ink)] pb-4 pt-16">{children}</h2>;
  return (
    <div id="list" className="scroll-mt-24">
      <FoldLinks />
      <p className="pt-16 text-[20px] font-semibold">What do you want to see? Press a row to open it.</p>
      {PARTS.map(([name, titles], n) => (
        <div key={name} className={n ? "" : "-mt-8"}>
          <Head>{name}</Head>
          {!n && days && <Fold title="Three days, three full outfits" count="From saree to shoes" ids={days.map((d) => d.id)}><FestivalDays slug={slug} /><BackToList close /></Fold>}
          {titles.map((t) => {
            const g = groups.find((x) => x.title === t);
            if (!g) throw new Error(`Missing collection: ${t}`);
            return (
              <Fold key={t} title={t} count={`${g.looks.length} ideas`} ids={g.looks.map((x) => x.id)}>
                {t === "Decorate the house" && <Muggu />}
                {t === "Hair jewellery and flowers" && <Jasmine />}
                <LookGrid group={g} feature />
              </Fold>
            );
          })}
        </div>
      ))}
      <Head>Videos and shopping list</Head>
      {CLIPS[slug] && <Fold title="Videos" count={`${CLIPS[slug].length} short videos`} ids={["1610189012906-4c0aa9b9781e"]}><Clips slug={slug} /><BackToList close /></Fold>}
      {QUICK_SHOP[slug] && <Fold title="Shopping list" count={`${QUICK_SHOP[slug].length} products`} ids={["1589095053205"].flatMap((p) => groups.flatMap((g) => g.looks).filter((x) => x.id.startsWith(p)).map((x) => x.id))}><QuickShop slug={slug} /><BackToList close /></Fold>}
    </div>
  );
}
