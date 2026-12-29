import type { Metadata } from "next";
import Link from "next/link";
import { DISCLOSURE, PICKS } from "@/lib/picks";
import { GALLERY, LINKS, shot } from "@/lib/gallery";
import { BuyLink } from "@/components/BuyLink";
import { BackToList } from "@/components/BackToList";

export const metadata: Metadata = {
  title: "Shopping list",
  description: "What to buy for home, clothes, shoes and jewellery, and what to check before you pay.",
};

const BY_PICKS: Record<string, string> = Object.fromEntries(Object.entries(LINKS).map(([d, l]) => [l.picks, d]));

export default function ShoppingListPage() {
  return (
    <div className="wrap pt-[clamp(28px,5vw,64px)]">
      <section className="max-w-[860px]">
        <h1 className="display-l">Shopping list</h1>
        <p className="lede mt-4">What to buy, why it&apos;s useful, and what to check before you pay.</p>
        <p className="muted mt-3 text-[16px]">{DISCLOSURE}</p>
      </section>
      <p className="mt-8 text-[20px] font-semibold">What do you want to buy? Press one:</p>
      <nav id="list" aria-label="Types" className="mt-3 flex scroll-mt-32 flex-wrap gap-2">
        {PICKS.map((g) => <a key={g.slug} href={`#${g.slug}`} className="chip">{g.title}</a>)}
      </nav>

      {PICKS.map((g) => (
        <section key={g.slug} id={g.slug} aria-labelledby={`${g.slug}-title`} className="scroll-mt-24 pt-[clamp(48px,7vw,88px)]">
          <div className="grid gap-6 border-t pt-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)]" style={{ borderColor: "var(--line)" }}>
            <div className="grid content-start gap-3">
              <h2 id={`${g.slug}-title`} className="display-m">{g.title}</h2>
              <p className="muted max-w-[36ch]">{g.intro}</p>
              {BY_PICKS[g.slug] && (
                <Link href={`/disciplines/${BY_PICKS[g.slug]}/#explore`} aria-label={`See more ${g.title.toLowerCase()} photos`} className="group mt-2 grid max-w-[420px] grid-cols-3 gap-2">
                  {GALLERY[BY_PICKS[g.slug]].slice(1, 4).map((x) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={x.id} src={shot(x.id, 300, 360)} width={300} height={360} alt={x.alt} loading="lazy" className="block h-auto w-full rounded-[14px]" />
                  ))}
                  <span className="col-span-3 text-[17px]" style={{ color: "var(--accent)" }}>See more photos →</span>
                </Link>
              )}
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {g.picks.map((p) => (
                <li key={p.name}>
                  <div className="h-full">
                    <article className="glass flex h-full flex-col gap-4 rounded-[26px] p-6">
                      <div>
                        <h3 className="display-s">{p.name}</h3>
                        {p.product && <p className="mt-2 text-[16px] text-muted">{p.product}</p>}
                      </div>
                      <p className="text-[17px]">{p.why}</p>
                      <p className="muted text-[17px]"><span className="font-semibold text-ink">Check: </span>{p.check}</p>
                      <div className="mt-auto"><BuyLink p={p} /></div>
                    </article>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <BackToList />
        </section>
      ))}
    </div>
  );
}
