import Link from "next/link";
import { Film } from "@/components/Film";
import { FindBox } from "@/components/FindBox";
import { HowTo } from "@/components/HowTo";
import { TopicCircles } from "@/components/TopicCards";
import { LOOKS } from "@/lib/looks";
import { GALLERY, shot } from "@/lib/gallery";
import { PLAIN, TOPIC_GROUPS } from "@/lib/topics";
import { DISCLOSURE, amazonUrl, type Pick } from "@/lib/picks";
import { STUDIO } from "@/lib/studio";

const FIRST = ["sankranti-outfits", "sankranti-office-wear", "wedding-guest-outfits", "birthday-outfits", "gen-alpha-kids-outfits", "small-home-decor-ideas"];

const HELP: [string, string][] = [
  ["Do I pay on this website?", "No. We only show ideas. You buy and pay on Amazon.in."],
  ["Will I get the same thing as in the photo?", "Not always. Photos are for ideas. \u201cSee this on Amazon\u201d opens one product. \u201cSee similar on Amazon\u201d opens a list to choose from. Always look at Amazon\u2019s own photo before you buy."],
  ["What should I check before buying?", "The price, the size, the star rating, a few recent reviews and the return rules. All of these are on the Amazon page."],
  ["What if I want to return something?", "Returns are handled by Amazon, from the Orders page of your Amazon account. We can\u2019t see your order."],
  ["How does this website earn money?", `If you buy after pressing our button, Amazon may pay us a small commission. ${DISCLOSURE}`],
  ["The letters are too small. What can I do?", "Press \u201cBigger text\u201d. On a computer it\u2019s at the top. On a phone, press Menu first."],
];

const LEAD = LOOKS["sankranti-outfits"][0].looks[1];

const START: Pick[] = [
  ["Navy saree, zari border", "navy blue zari border silk saree"],
  ["Purple and gold saree", "purple gold silk saree"],
  ["Temple jhumkas", "temple jewellery jhumka earrings"],
  ["Coloured bangles", "silk thread bangles multicolour set"],
  ["Embroidered juttis", "embroidered juttis women"],
  ["Yellow kurta for men", "yellow kurta for men"],
].map(([name, query]) => ({ name, query, why: "", check: "" }));

const WALL = ["sustainable-fashion", "jewellery", "footwear", "interior-design", "furniture", "textiles"];

const TASTES: [string, string][] = [
  ["Silk", "/guides/sankranti-outfits/#silk-sarees-with-a-bright-blouse"],
  ["Jewellery", "/disciplines/jewellery/"],
  ["Denim", "/guides/gen-z-outfits/"],
  ["Interiors", "/disciplines/interior-design/"],
  ["Shoes", "/disciplines/footwear/"],
  ["Lighting", "/guides/light-a-rented-flat/"],
  ["Furniture", "/disciplines/furniture/"],
  ["Ceramics", "/disciplines/ceramics/"],
  ["Children", "/guides/gen-alpha-kids-outfits/"],
];

export default function Home() {
  const all = TOPIC_GROUPS.flatMap((g) => g.topics);
  return (
    <div>
      <section aria-label="Search and topics" className="wrap grid grid-cols-1 gap-7 pb-9 pt-6 md:pb-10 md:pt-8">
        <FindBox />
        <TopicCircles topics={FIRST.map((s) => all.find((t) => t.slug === s)!)} />
      </section>

      <section className="grid grid-cols-1 md:h-[clamp(480px,64vh,640px)] md:grid-cols-[1.35fr_1fr]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot(LEAD.id, 1300, 1300)} width={1300} height={1300} alt={LEAD.alt} className="block aspect-square w-full bg-[var(--raised)] object-cover object-[50%_20%] md:aspect-auto md:h-full md:min-h-0" />
        <div className="flex min-w-0 flex-col items-start justify-center gap-5 px-[var(--gutter)] pt-8 md:py-8">
          <h1 className="display-l">What to wear this Sankranti</h1>
          <p className="max-w-[36ch] text-[20px]">Sarees, jhumkas and bangles, with photos. When you like something, press the red button to see it on Amazon.</p>
          <Link href="/guides/sankranti-outfits/" className="btn btn-primary">See all ideas</Link>
          <Link href="/guides/sankranti-office-wear/" className="inline-flex min-h-11 items-center text-[18px] font-medium underline underline-offset-4">Celebrating at office? See 12 office outfits</Link>
        </div>
      </section>

      <div className="wrap">
      <section aria-labelledby="taste" className="grid grid-cols-1 items-center gap-10 pt-[clamp(64px,9vw,130px)] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-[5vw]">
        <div>
          <h2 id="taste" className="display-l max-w-[10ch]">Every taste lives here</h2>
          <p className="mb-6 mt-5 text-[20px]">What do you love? Press a word.</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-1 md:gap-x-10">
            {TASTES.map(([t, h]) => <li key={t}><Link href={h} className="display-m inline-flex min-h-14 items-center underline decoration-1 underline-offset-8 hover:decoration-[3px]">{t}</Link></li>)}
          </ul>
          <p className="mt-8"><Link href="/for-designers/" className="btn btn-primary">Designers, show your work</Link></p>
        </div>
        <figure className="mx-auto w-full max-w-[420px]">
          <Film name="folio-ad" label="Folio House film: silk, cotton, jewellery, denim, interiors, shoes, lamps and more, each in its own colour, then all shown as windows of one house" />
          <figcaption className="muted mt-2 text-[15px]">AI-made pictures and video. Products on Amazon will look different.</figcaption>
        </figure>
      </section>

      <section aria-labelledby="start" className="grid grid-cols-1 items-center gap-8 pt-[clamp(64px,9vw,130px)] md:grid-cols-2 md:gap-[5vw]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot("1653227907877-e097195908fb", 1000, 1100)} width={1000} height={1100} alt="Large antique gold jhumkas with red and green stones" loading="lazy" className="block h-auto w-full bg-[var(--raised)]" />
        <div>
          <h2 id="start" className="display-m mb-6">Start with these</h2>
          <ul className="border-b border-[var(--ink)]">
            {START.map((p) => (
              <li key={p.name} className="border-t border-[var(--ink)]">
                <a href={amazonUrl(p)} target="_blank" rel="sponsored nofollow noopener" aria-label={`See similar on Amazon: ${p.name}, paid link, opens in a new tab`} className="group flex flex-wrap items-center justify-between gap-x-4 py-4">
                  <span className="text-[21px] font-medium">{p.name}</span>
                  <span className="text-[17px] font-semibold text-accent group-hover:underline group-hover:underline-offset-4">See similar on Amazon</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[16px] text-muted">{DISCLOSURE}</p>
        </div>
      </section>

      <section aria-labelledby="wall" className="pt-[clamp(64px,9vw,130px)]">
        <h2 id="wall" className="display-m mb-8">Shop from photos</h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 lg:grid-cols-6">
          {WALL.map((d) => (
            <li key={d} className="lg:even:mt-14">
              <Link href={`/disciplines/${d}/`} className="group block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot(GALLERY[d][0].id, 480, 800)} width={480} height={800} alt="" loading="lazy" className="block h-auto w-full bg-[var(--raised)]" />
                <span className="block pt-3 text-[21px] font-semibold group-hover:underline group-hover:underline-offset-4">{PLAIN[d].name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/picks/" className="btn btn-primary mt-9 w-full sm:w-auto">See all topics</Link>
      </section>

      <div className="grid gap-16 pt-[clamp(64px,9vw,130px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-[6vw]">
      <section aria-labelledby="how">
        <h2 id="how" className="display-m mb-8">How it works</h2>
        <HowTo />
      </section>

      <section id="help" aria-labelledby="help-title" className="scroll-mt-24">
        <h2 id="help-title" className="display-m mb-4">Help</h2>
        <div className="max-w-[860px]">
          {HELP.map(([q, a]) => (
            <details key={q} className="group border-t border-[var(--line)] last:border-b">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[20px] font-semibold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden className="text-[28px] leading-none transition-transform group-open:rotate-45">+</span></summary>
              <p className="pb-5 text-[18px] text-[var(--lede)]">{a}</p>
            </details>
          ))}
          <p className="pt-5 text-[18px]">Need more help? Write to {STUDIO.short} at <a href={`mailto:${STUDIO.email}`} className="underline underline-offset-4 [overflow-wrap:anywhere]">{STUDIO.email}</a></p>
        </div>
      </section>
      </div>
      </div>
    </div>
  );
}
