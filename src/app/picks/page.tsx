import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { DISCLOSURE, PICKS, amazonUrl } from "@/lib/picks";
import { DISCIPLINES } from "@/lib/data";
import { GALLERY, LINKS, shot } from "@/lib/gallery";
import { GuideList } from "@/components/GuideList";
import { Reveal } from "@/components/Reveal";
import { StoreLinks } from "@/components/StoreLinks";
import { FASHION_TOPICS } from "@/lib/stores";
import { SplitWords } from "@/components/SplitWords";

export const metadata: Metadata = {
  title: "Design picks",
  description: "Fashion, footwear, jewellery, ceramics, textiles, furniture, decor, books and tools, with what to check before you buy.",
};

const BY_PICKS: Record<string, string> = Object.fromEntries(Object.entries(LINKS).map(([d, l]) => [l.picks, d]));

export default function PicksPage() {
  return (
    <div className="wrap pt-[clamp(28px,5vw,64px)]">
      <section className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
        <div>
          <p className="label">Design picks</p>
          <h1 className="display-xl mt-5"><SplitWords text="Good things to wear, use and live with." accentFrom={3} /></h1>
        </div>
        <div className="grid gap-4">
          <p className="lede">Picks across every discipline on Folio House, and what to check before you buy.</p>
          <p className="muted text-[13px]">{DISCLOSURE} I don&apos;t earn from the other store links.</p>
        </div>
      </section>

      <nav aria-label="Pick categories" className="mt-10 flex flex-wrap gap-2">
        {PICKS.map((g) => <a key={g.slug} href={`#${g.slug}`} className="chip">{g.title}</a>)}
      </nav>

      <section aria-labelledby="explore-title" className="mt-12">
        <h2 id="explore-title" className="display-m mb-6">Explore by discipline</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {DISCIPLINES.map((d) => (
            <li key={d.slug}>
              <Link href={`/disciplines/${d.slug}/#explore`} className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-[#141416]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot(GALLERY[d.slug][0].id, 600, 750)} width={600} height={750} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 45%, rgba(0,0,0,0.85))" }} />
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="display-s block">{d.short}</span>
                  <span className="mt-1 block text-[13px] text-[#d6d1c7]">{GALLERY[d.slug].length} photos</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="guides-title" className="mt-12">
        <h2 id="guides-title" className="display-m mb-6">Start with a guide</h2>
        <GuideList />
      </section>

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
                  <span className="col-span-3 text-[14px]" style={{ color: "var(--accent)" }}>See more photos →</span>
                </Link>
              )}
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {g.picks.map((p) => (
                <li key={p.name}>
                  <Reveal className="h-full">
                    <article className="glass flex h-full flex-col gap-4 rounded-[26px] p-6">
                      <div>
                        <h3 className="display-s">{p.name}</h3>
                        {p.product && <p className="mono mt-2 text-muted">{p.product}</p>}
                      </div>
                      <p className="text-[15px]">{p.why}</p>
                      <p className="muted text-[14px]"><span className="font-semibold text-ink">Check: </span>{p.check}</p>
                      <a href={amazonUrl(p)} target="_blank" rel="sponsored nofollow noopener" aria-label={`${p.url ? "View" : "Browse"} ${p.name} on Amazon.in, paid link, opens in a new tab`} className={`btn ${p.url ? "btn-accent" : "btn-ghost"} btn-sm mt-auto w-fit`}>
                        {p.url ? "View on Amazon.in" : "Browse on Amazon.in"} <ArrowUpRight size={14} weight="bold" />
                      </a>
                      <StoreLinks q={p.query} fashion={FASHION_TOPICS.includes(g.slug)} />
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
