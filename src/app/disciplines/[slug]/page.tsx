import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { DISCIPLINES, getDiscipline, worksByDiscipline } from "@/lib/data";
import { photoFor, videoFor } from "@/lib/media";
import { GALLERY, LINKS, shot } from "@/lib/gallery";
import { Gallery } from "@/components/Gallery";
import { PLAIN } from "@/lib/topics";
import { GuideList } from "@/components/GuideList";
import { BgVideo } from "@/components/BgVideo";

export function generateStaticParams() {
  return DISCIPLINES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDiscipline(slug);
  return { title: `${PLAIN[d.slug].name}: photos and ideas`, description: PLAIN[d.slug].line };
}

export default async function DisciplinePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDiscipline(slug);
  const works = worksByDiscipline(slug);

  return (
    <div className="disc-accent" style={{ ["--accent-l" as string]: d.accent, ["--accent-d" as string]: d.accentDark }}>
      <section className="relative overflow-hidden">
        <BgVideo src={videoFor(d.slug)} poster={photoFor(works[0].id, 1600) ?? undefined} className="opacity-60" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(11,11,12,0.35), rgba(11,11,12,0.92))" }} />
        <div className="wrap relative flex min-h-[380px] flex-col justify-end pb-10 pt-16">
          <p className="mb-auto"><Link href="/picks/" className="inline-flex min-h-11 items-center text-[18px] underline underline-offset-4">← All topics</Link></p>
          <h1 className="display-xl">{PLAIN[d.slug].name}</h1>
          <p className="lede mt-4">{PLAIN[d.slug].line}</p>
        </div>
      </section>

      <section id="explore" className="wrap scroll-mt-24 pt-[clamp(56px,8vw,112px)]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
                        <h2 className="display-l">Photos</h2>
          </div>
          <p className="muted max-w-[40ch]">Press a photo to make it bigger. Photos are from Unsplash.</p>
        </div>
        <Gallery shots={GALLERY[d.slug]} />
      </section>

      <section className="wrap pt-[clamp(56px,8vw,112px)]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
                        <h2 className="display-l">Ideas and advice</h2>
          </div>
          <Link href={`/shopping-list/#${LINKS[d.slug].picks}`} className="btn btn-accent">Go to the shopping list <ArrowRight size={14} className="arrow" /></Link>
        </div>
        <GuideList only={LINKS[d.slug].guides} />
      </section>

      <section className="wrap pt-16">
        <h2 className="display-m mb-6">More photos</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {DISCIPLINES.filter((x) => x.slug !== d.slug).slice(0, 4).map((x) => (
            <li key={x.slug}>
              <Link href={`/disciplines/${x.slug}/`} className="block overflow-hidden rounded-[22px] bg-[#1b1b1e] ring-1 ring-white/15 hover:ring-[#e9cf9f]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot(GALLERY[x.slug][0].id, 600, 450)} width={600} height={450} alt="" loading="lazy" className="block h-auto w-full" />
                <span className="block p-4 text-[19px] font-semibold leading-tight">{PLAIN[x.slug].name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/picks/" className="btn btn-primary mt-6">See all topics →</Link>
      </section>
    </div>
  );
}
