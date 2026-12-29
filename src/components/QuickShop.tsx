import { BuyLink } from "@/components/BuyLink";
import { QUICK_SHOP } from "@/lib/looks";

export function QuickShop({ slug }: { slug: string }) {
  const items = QUICK_SHOP[slug];
  if (!items) return null;
  return (
    <section id="quick-shop" className="scroll-mt-24 pt-12">
      <h2 className="display-m">Quick shop</h2>
      <p className="muted mt-3 max-w-[60ch]">Links that open one product directly. I haven&apos;t tried these, so read the latest reviews and check the size, price and return terms first.</p>
      {[...new Set(items.map((x) => x.group))].map((g) => (
        <div key={g} className="mt-8">
          <h3 className="text-[19px] font-semibold">{g}</h3>
          <ul className="mt-2">
            {items.filter((x) => x.group === g).map((x) => (
              <li key={x.url} className="flex flex-col gap-3 border-t border-white/10 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="font-medium">{x.name}</p>
                  <p className="muted text-[14px]">{x.note}</p>
                </div>
                <div className="shrink-0"><BuyLink p={{ name: x.name, query: x.name, url: x.url, why: "", check: "" }} /></div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
