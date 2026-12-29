import Link from "next/link";
import { FindBox } from "@/components/FindBox";
import { HowTo } from "@/components/HowTo";
import { TopicCards } from "@/components/TopicCards";
import { LOOKS } from "@/lib/looks";
import { shot } from "@/lib/gallery";
import { TOPIC_GROUPS } from "@/lib/topics";
import { DISCLOSURE } from "@/lib/picks";
import { STUDIO } from "@/lib/studio";

const FIRST = ["sankranti-outfits", "wedding-guest-outfits", "birthday-outfits", "small-home-decor-ideas", "gen-alpha-kids-outfits", "gen-z-outfits"];

const HELP: [string, string][] = [
  ["Do I pay on this website?", "No. We only show ideas. You buy and pay on Amazon.in."],
  ["Will I get the same thing as in the photo?", "Not always. Photos are for ideas. \u201cSee this on Amazon\u201d opens one product. \u201cSee similar on Amazon\u201d opens a list to choose from. Always look at Amazon\u2019s own photo before you buy."],
  ["What should I check before buying?", "The price, the size, the star rating, a few recent reviews and the return rules. All of these are on the Amazon page."],
  ["What if I want to return something?", "Returns are handled by Amazon, from the Orders page of your Amazon account. We can\u2019t see your order."],
  ["How does this website earn money?", `If you buy after pressing our button, Amazon may pay us a small commission. ${DISCLOSURE}`],
  ["The letters are too small. What can I do?", "Press \u201cBigger text\u201d. On a computer it\u2019s at the top. On a phone, press Menu first."],
];

const LEAD = LOOKS["sankranti-outfits"][0].looks[0];
const HERO = shot(LEAD.id, 1000, 1100);

export default function Home() {
  const all = TOPIC_GROUPS.flatMap((g) => g.topics);
  return (
    <div>
      <section className="bg-[var(--haldi)]">
        <div className="wrap grid items-stretch gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-14">
          <div className="pt-9 md:py-16">
            <h1 className="display-l">Find nice things to wear and for your home</h1>
            <p className="mt-4 max-w-[34ch] text-[20px] leading-snug md:text-[22px]">See photos and simple tips. When you like something, press the red button to see it on Amazon.</p>
            <div className="mt-7"><FindBox /></div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={HERO} width={1000} height={1100} alt={LEAD.alt} className="block aspect-[4/3] w-full bg-[var(--raised)] object-cover object-[50%_20%] md:aspect-auto md:h-full md:min-h-[520px]" />
        </div>
      </section>

      <div className="wrap">
      <section aria-labelledby="choose" className="pt-14">
        <h2 id="choose" className="display-m mb-6">Or choose a topic</h2>
        <TopicCards big topics={FIRST.map((s) => all.find((t) => t.slug === s)!)} />
        <Link href="/picks/" className="btn btn-primary mt-7 w-full sm:w-auto">See all topics →</Link>
      </section>

      <section aria-labelledby="how" className="pt-16">
        <h2 id="how" className="display-m mb-6">How it works</h2>
        <HowTo />
      </section>

      <section id="help" aria-labelledby="help-title" className="scroll-mt-24 pt-16">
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
  );
}
