import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { DISCLOSURE, PICKS, amazonUrl, type Pick } from "@/lib/picks";

const TITLE = "Desk setup for design students: what to buy first";
const DESC = "Three things worth buying first for a design student's desk, how to choose them, where to put the lamp, and what can wait.";
const URL_ = "https://sarathchandra-janapati.github.io/folio-house/guides/design-student-desk/";
const IMG = "https://sarathchandra-janapati.github.io/folio-house/guides/design-student-desk.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL_ },
  openGraph: { type: "article", title: TITLE, description: DESC, url: URL_, images: [{ url: IMG, width: 1000, height: 1500 }] },
};

const pick = (name: string): Pick => {
  const p = PICKS.flatMap((g) => g.picks).find((x) => x.name === name);
  if (!p) throw new Error(`Unknown pick: ${name}`);
  return p;
};
const TASK_LIGHT: Pick = { name: "Adjustable desk lamp", query: "adjustable arm LED desk lamp study", why: "", check: "" };

const photo = (w: number) => `https://images.unsplash.com/photo-1617850332221-2c039479d407?auto=format&fit=crop&crop=bottom&w=${w}&h=${Math.round((w * 2) / 3)}&q=78`;

function Buy({ p }: { p: Pick }) {
  return (
    <a href={amazonUrl(p)} target="_blank" rel="sponsored nofollow noopener" aria-label={`${p.url ? "View" : "Browse"} ${p.name} on Amazon.in, paid link, opens in a new tab`} className={`btn ${p.url ? "btn-accent" : "btn-ghost"} btn-sm w-fit`}>
      {p.url ? "View on Amazon.in" : "Browse on Amazon.in"} <ArrowUpRight size={14} weight="bold" />
    </a>
  );
}

const FIRST: { p: Pick; title: string; body: string; skip: string }[] = [
  { p: pick("Dot grid sketchbook"), title: "1. A dot grid sketchbook", body: "This is the one to buy first. Dots help you keep proportions and line up a layout, then fade behind the drawing. Paper weight matters more than the cover: at 120 gsm, ink is less likely to show through than on ordinary notebook paper.", skip: "Skip it if you mostly paint. You need watercolour paper instead." },
  { p: pick("Fineliner set"), title: "2. Fineliners in three weights", body: "You can draw almost anything with three: about 0.5 mm for outlines, 0.3 mm for detail and 0.1 mm for texture. A set lets you find the widths you like. Pigment ink matters if you add marker or watercolour on top.", skip: "Skip the full set if you already know your three sizes. Buy those singly." },
  { p: TASK_LIGHT, title: "3. A lamp you can aim", body: "Look for an arm that moves and a head that tilts. Neutral white, around 4000K, suits drawing. If you match colours, look for a CRI of 90 or higher in the listing.", skip: "Skip it if your desk already gets good light at the hours you work." },
];

export default function DeskGuide() {
  return (
    <article className="wrap pt-[clamp(28px,5vw,64px)]">
      <header className="grid max-w-[900px] gap-5">
        <p className="label"><Link href="/picks/" className="ulink">Design picks</Link> / Guide</p>
        <h1 className="display-l">{TITLE}</h1>
        <p className="lede">You need less than most desk setup videos suggest. Start with paper, pens and light. Add the rest when a project asks for it.</p>
        <p className="text-[15px]">{DISCLOSURE} Amazon.in links here are paid links. These are buying notes, not product tests.</p>
      </header>

      <figure className="mt-10 max-w-[900px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo(1200)}
          srcSet={`${photo(600)} 600w, ${photo(1200)} 1200w, ${photo(1800)} 1800w`}
          sizes="(max-width: 948px) 100vw, 900px"
          width={1200}
          height={800}
          alt="Open sketchbook with ink drawings beside fineliner pens, a steel ruler and a green cutting mat"
          className="block h-auto w-full rounded-[26px]"
        />
        <figcaption className="muted mt-3 text-[13px]">
          Photo by Charles Etoroma on <a href="https://unsplash.com/photos/text--2OX6WHRXSg" target="_blank" rel="noopener" className="ulink">Unsplash</a>
        </figcaption>
      </figure>

      <div className="mt-[clamp(40px,6vw,72px)] grid max-w-[900px] gap-14">
        <section className="glass grid gap-4 rounded-[26px] p-7">
          <p className="label">If you buy one thing</p>
          <h2 className="display-s">A 120 gsm dot grid sketchbook</h2>
          <p>It works for notes, wireframes, floor plans and sketches, so you will use it whatever you specialise in.</p>
          <Buy p={pick("Dot grid sketchbook")} />
        </section>

        <section className="grid gap-10">
          <h2 className="display-m">Buy these three first</h2>
          {FIRST.map((x) => (
            <div key={x.title} className="grid gap-3 border-t pt-6" style={{ borderColor: "var(--line)" }}>
              <h3 className="display-s">{x.title}</h3>
              {x.p.product && <p className="mono text-muted">{x.p.product}</p>}
              <p className="max-w-[68ch]">{x.body}</p>
              <p className="muted max-w-[68ch]">{x.skip}</p>
              <Buy p={x.p} />
            </div>
          ))}
        </section>

        <section id="lamp" className="grid scroll-mt-24 gap-4">
          <h2 className="display-m">Where to put the lamp</h2>
          <p className="max-w-[68ch]">Put it on the side opposite your drawing hand. If you draw with your right hand, the lamp goes on the left. That way your hand&apos;s shadow falls away from the line you are drawing.</p>
          <p className="max-w-[68ch]">Keep the bulb below eye level or behind the shade, and tilt it so it doesn&apos;t reflect in your screen.</p>
        </section>

        <section id="later" className="grid scroll-mt-24 gap-4">
          <h2 className="display-m">What can wait</h2>
          <ul className="grid gap-3">
            <li><strong>A laser measure.</strong> A tape is fine until you are measuring whole rooms for interior or architecture projects.</li>
            <li><strong>Large marker sets.</strong> Start with two or three greys. They teach shading without colour decisions.</li>
            <li><strong>Desk organisers.</strong> Work for a month first, then buy for the mess you actually make.</li>
          </ul>
        </section>

        <section className="grid gap-4">
          <h2 className="display-m">One book to keep on it</h2>
          <p className="max-w-[68ch]"><em>The Design of Everyday Things</em> by Don Norman. It explains why some objects are obvious to use and others aren&apos;t, which helps in every branch of design. Check your college library before buying.</p>
          <Buy p={pick("The Design of Everyday Things")} />
        </section>

        <p><Link href="/picks/" className="btn btn-ghost">See all design picks</Link></p>
      </div>
    </article>
  );
}
