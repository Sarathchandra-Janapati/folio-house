import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { DISCIPLINES, getDiscipline } from "@/lib/data";
import { DISCLOSURE } from "@/lib/picks";
import { GALLERY, LINKS, shot } from "@/lib/gallery";
import { Gallery } from "@/components/Gallery";
import { PLAIN } from "@/lib/topics";
import { GuideList } from "@/components/GuideList";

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

  return (
    <div className="disc-accent" style={{ ["--accent-l" as string]: d.accent, ["--accent-d" as string]: d.accentDark }}>
      <section className="wrap pt-[clamp(20px,3vw,40px)]">
        <p><Link href="/picks/" className="inline-flex min-h-11 items-center text-[18px] underline underline-offset-4">← All topics</Link></p>
        <h1 className="display-l mt-3">{PLAIN[d.slug].name}</h1>
        <p className="lede mt-3">Like something in a photo? Press its name to see similar ones on Amazon.</p>
        <p className="mt-3 text-[16px] text-muted">{DISCLOSURE} Photos are for ideas, so the product will look different.</p>
      </section>

      <section id="explore" aria-label="Photos" className="wrap scroll-mt-24 pt-8">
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
              <Link href={`/disciplines/${x.slug}/`} className="group block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot(GALLERY[x.slug][0].id, 600, 450)} width={600} height={450} alt="" loading="lazy" className="block h-auto w-full rounded-[var(--r)] bg-[var(--raised)]" />
                <span className="block pb-3 pt-2.5 text-[22px] font-bold leading-tight group-hover:underline group-hover:underline-offset-4">{PLAIN[x.slug].name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/picks/" className="btn btn-primary mt-6">See all topics →</Link>
      </section>
    </div>
  );
}
