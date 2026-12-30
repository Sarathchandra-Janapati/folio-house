import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyLink } from "@/components/BuyLink";
import { FestivalCover, FestivalDays, FestivalFilm, Jasmine, Muggu } from "@/components/Festival";
import { FullLooks } from "@/components/FullLooks";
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
    openGraph: { type: "article", title: g.title, description: g.desc, url, images: [{ url: g.pin.startsWith("http") ? g.pin : `${SITE}/guides/${g.pin}.png`, width: 1000, height: 1500 }] },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  const office = g.slug === "sankranti-office-wear";
  const fest = g.slug === "sankranti-outfits";
  const src = (w: number) => `https://images.unsplash.com/${g.photo?.id}?auto=format&fit=crop&crop=faces&w=${w}&h=${Math.round(w * 1.1)}&q=78`;
  return (
    <article className="wrap pt-[clamp(28px,5vw,64px)]">
      <header className={g.photo ? "grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14" : "max-w-[900px]"}>
        <div>
          <p><Link href="/picks/" className="inline-flex min-h-11 items-center text-[18px] underline underline-offset-4">All topics</Link></p>
          <h1 className="display-l mt-4">{g.title.replace(/: \d+ (?!things).*$/, "")}</h1>
          <p className="lede mt-5">{g.lede}</p>
          {fest && <p className="mt-4"><Link href="/guides/sankranti-office-wear/" className="inline-flex min-h-11 items-center text-[18px] font-medium underline underline-offset-4">Celebrating at office? See 12 office outfits</Link></p>}
          {office && <p className="mt-6"><a href={`https://wa.me/?text=${encodeURIComponent(`What to wear to office for Sankranti, 12 outfits for women and men: ${SITE}/guides/${g.slug}/`)}`} target="_blank" rel="noopener" className="btn btn-primary">Send to your team on WhatsApp</a></p>}
          <p className="muted mt-5 text-[16px]">{DISCLOSURE}{LOOKS[g.slug]?.some((x) => x.search) && " Links to other stores earn nothing."}</p>
        </div>
        {fest ? <FestivalCover /> : g.photo && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(1000)} srcSet={`${src(600)} 600w, ${src(1000)} 1000w, ${src(1500)} 1500w`} sizes="(max-width: 767px) 100vw, 50vw" width={1000} height={1100} alt={g.photo.alt} className="block h-auto w-full bg-[var(--raised)]" />
            <figcaption className="muted mt-2 text-[15px]">
              Photo: {g.photo.by}, {g.photo.page ? <a href={g.photo.page} target="_blank" rel="noopener" className="ulink">Unsplash</a> : "Unsplash"}. The products linked here will look different.
            </figcaption>
          </figure>
        )}
      </header>

      {fest && <FestivalFilm />}

      <section aria-labelledby="first" className="mt-16 max-w-[900px] border-t border-[var(--ink)] pt-6">
        <p className="text-[17px] text-muted">If you buy only one thing</p>
        <h2 id="first" className="display-m mt-2">{g.top.title}</h2>
        {g.top.p.product && <p className="mt-2 text-[17px] text-muted">{g.top.p.product}</p>}
        <p className="mb-5 mt-3 max-w-[60ch]">{g.top.body}</p>
        <BuyLink p={g.top.p} />
      </section>

      <FestivalDays slug={g.slug} />
      <FullLooks slug={g.slug} />

      {LOOKS[g.slug] && (
        <div className="pt-14">
          <p className="text-[20px] font-semibold">What do you want to see? Press one:</p>
          <nav id="list" aria-label="Sections" className="scroll-mt-32 mt-3 flex flex-wrap gap-2">
            {fest && <a href="#saree-video" className="chip">Red saree video</a>}
            {fest && <a href="#three-days" className="chip">Three full outfits</a>}
            {CLIPS[g.slug] && <a href="#watch-and-shop" className="chip">Videos ({CLIPS[g.slug].length})</a>}
            {LOOKS[g.slug].map((x) => <a key={x.title} href={`#${lookId(x.title)}`} className="chip">{x.title} ({x.looks.length})</a>)}
            {QUICK_SHOP[g.slug] && <a href="#quick-shop" className="chip">Shopping list ({QUICK_SHOP[g.slug].length})</a>}
          </nav>
          <Clips slug={g.slug} />
          {LOOKS[g.slug].map((x) => (
            <div key={x.title}>
              {fest && x.title === "Decorate the house" && <Muggu />}
              <LookGrid group={x} feature={fest} />
              {fest && x.title === "New saree designs" && <Jasmine />}
            </div>
          ))}
          <QuickShop slug={g.slug} />
        </div>
      )}

      <div className="mt-14 grid max-w-[900px] gap-14">
        <section className="grid gap-9">
          {g.steps.map((x) => (
            <div key={x.title} className="grid gap-3 border-t pt-6" style={{ borderColor: "var(--line)" }}>
              <h2 className="display-s">{x.title.replace(/^\d+\. /, "")}</h2>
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
