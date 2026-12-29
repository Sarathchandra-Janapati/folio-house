import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { DISCLOSURE, PICKS, amazonUrl } from "@/lib/picks";
import { Reveal } from "@/components/Reveal";
import { SplitWords } from "@/components/SplitWords";

export const metadata: Metadata = {
  title: "Design picks",
  description: "Home decor, furniture, design books and design tools, with what to check before you buy.",
};

export default function PicksPage() {
  return (
    <div className="wrap pt-[clamp(28px,5vw,64px)]">
      <section className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
        <div>
          <p className="label">Design picks</p>
          <h1 className="display-xl mt-5"><SplitWords text="Good things for rooms and desks." accentFrom={3} /></h1>
        </div>
        <div className="grid gap-4">
          <p className="lede">Kinds of pieces, books and tools worth looking for, and what to check before you buy. These are buying notes, not product tests.</p>
          <p className="text-[15px]">{DISCLOSURE} Links on this page go to Amazon.in and are paid links.</p>
        </div>
      </section>

      <nav aria-label="Pick categories" className="mt-10 flex flex-wrap gap-2">
        {PICKS.map((g) => <a key={g.slug} href={`#${g.slug}`} className="chip">{g.title}</a>)}
      </nav>

      <Link href="/guides/design-student-desk/" className="glass mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[26px] p-6">
        <span><span className="label block">New guide</span><span className="display-s mt-2 block">Desk setup for design students: what to buy first</span></span>
        <span className="btn btn-primary btn-sm">Read the guide</span>
      </Link>

      {PICKS.map((g) => (
        <section key={g.slug} id={g.slug} aria-labelledby={`${g.slug}-title`} className="scroll-mt-24 pt-[clamp(48px,7vw,88px)]">
          <div className="grid gap-6 border-t pt-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)]" style={{ borderColor: "var(--line)" }}>
            <div className="grid content-start gap-3">
              <h2 id={`${g.slug}-title`} className="display-m">{g.title}</h2>
              <p className="muted max-w-[36ch]">{g.intro}</p>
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
