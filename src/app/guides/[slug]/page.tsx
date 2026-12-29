import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyLink } from "@/components/BuyLink";
import { MoreTopics } from "@/components/MoreTopics";
import { Clips } from "@/components/Clips";
import { CLIPS } from "@/lib/clips";
import { QuickShop } from "@/components/QuickShop";
import { LookGrid, lookId } from "@/components/LookGrid";
import { LOOKS, QUICK_SHOP } from "@/lib/looks";
import { GUIDES } from "@/lib/guides";
import { DISCLOSURE } from "@/lib/picks";

const SITE = "https://sarathchandra-janapati.github.io/folio-house";
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) return {};
  const url = `${SITE}/guides/${g.slug}/`;
  return {
    title: g.title, description: g.desc, alternates: { canonical: url },
    openGraph: { type: "article", title: g.title, description: g.desc, url, images: [{ url: `${SITE}/guides/${g.pin}.png`, width: 1000, height: 1500 }] },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  const src = (w: number) => `https://images.unsplash.com/${g.photo?.id}?auto=format&fit=crop&w=${w}&h=${Math.round((w * 2) / 3)}&q=78`;
  return (
    <article className="wrap pt-[clamp(28px,5vw,64px)]">
      <header className="grid max-w-[900px] gap-5">
        <p><Link href="/picks/" className="inline-flex min-h-11 items-center text-[18px] underline underline-offset-4">← All topics</Link></p>
        <h1 className="display-l">{g.title}</h1>
        <p className="lede">{g.lede}</p>
        <p className="muted text-[16px]">{DISCLOSURE}{LOOKS[g.slug]?.some((x) => x.search) && " Links to other stores earn nothing."}</p>
      </header>

      {g.photo && (
        <figure className="mt-10 max-w-[900px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src(1200)} srcSet={`${src(600)} 600w, ${src(1200)} 1200w, ${src(1800)} 1800w`} sizes="(max-width: 948px) 100vw, 900px" width={1200} height={800} alt={g.photo.alt} className="block h-auto w-full rounded-[var(--r)]" />
          <figcaption className="muted mt-3 text-[16px]">
            Photo by {g.photo.by} on {g.photo.page ? <a href={g.photo.page} target="_blank" rel="noopener" className="ulink">Unsplash</a> : "Unsplash"}. For illustration, not the product linked below.
          </figcaption>
        </figure>
      )}

      <div className="mt-[clamp(40px,6vw,72px)] grid max-w-[900px] gap-14">
        <section className="grid grid-cols-1 gap-4 rounded-[var(--r)] bg-[var(--surface)] p-6 md:p-9">
          <p className="text-[17px] font-semibold">Our simple advice</p>
          <h2 className="display-s">{g.top.title}</h2>
          {g.top.p.product && <p className="text-[17px]">{g.top.p.product}</p>}
          <p>{g.top.body}</p>
          <BuyLink p={g.top.p} />
        </section>

      </div>

      {LOOKS[g.slug] && (
        <div className="pt-14">
          <p className="muted max-w-[68ch] text-[17px]">Photos are only for ideas (from Unsplash). The product on Amazon will look different, so check its photo there.</p>
          <p className="mt-8 text-[20px] font-semibold">What do you want to see? Press one:</p>
          <nav id="list" aria-label="Sections" className="scroll-mt-32 mt-3 flex flex-wrap gap-2">
            {CLIPS[g.slug] && <a href="#watch-and-shop" className="chip">Videos ({CLIPS[g.slug].length})</a>}
            {LOOKS[g.slug].map((x) => <a key={x.title} href={`#${lookId(x.title)}`} className="chip">{x.title} ({x.looks.length})</a>)}
            {QUICK_SHOP[g.slug] && <a href="#quick-shop" className="chip">Shopping list ({QUICK_SHOP[g.slug].length})</a>}
          </nav>
          <Clips slug={g.slug} />
          {LOOKS[g.slug].map((x) => <LookGrid key={x.title} group={x} />)}
          <QuickShop slug={g.slug} />
        </div>
      )}

      <div className="mt-14 grid max-w-[900px] gap-14">
        <section className="grid gap-9">
          {g.steps.map((x) => (
            <div key={x.title} className="grid gap-3 border-t pt-6" style={{ borderColor: "var(--line)" }}>
              <h2 className="display-s">{x.title}</h2>
              {x.p?.product && <p className="text-[16px] text-muted">{x.p.product}</p>}
              <p className="max-w-[68ch]">{x.body}</p>
              {x.skip && <p className="muted max-w-[68ch]">{x.skip}</p>}
              {x.p && <BuyLink p={x.p} />}
            </div>
          ))}
        </section>

        {g.notes.map((n) => (
          <section key={n.title} className="grid gap-3">
            <h2 className="display-m">{n.title}</h2>
            {n.body.map((b) => <p key={b} className="max-w-[68ch]">{b}</p>)}
          </section>
        ))}
      </div>

      <MoreTopics slug={g.slug} />
    </article>
  );
}
