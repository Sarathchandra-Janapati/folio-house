import type { Metadata } from "next";
import Link from "next/link";
import { DISCLOSURE } from "@/lib/picks";
import { DISCIPLINES } from "@/lib/data";
import { GALLERY, shot } from "@/lib/gallery";
import { FindBox } from "@/components/FindBox";
import { TopicCards } from "@/components/TopicCards";
import { PLAIN, TOPIC_GROUPS } from "@/lib/topics";

export const metadata: Metadata = {
  title: "All topics",
  description: "All ideas in one place: festivals, weddings, birthdays, children, home, clothes, jewellery and gifts.",
};

export default function PicksPage() {
  return (
    <div className="wrap pt-[clamp(28px,5vw,64px)]">
      <section className="max-w-[860px]">
        <h1 className="display-l">All topics</h1>
        <p className="lede mt-4">Press any photo to see ideas.</p>
        <p className="muted mt-3 text-[16px]">{DISCLOSURE}</p>
        <div className="mt-7"><FindBox /></div>
      </section>

      {TOPIC_GROUPS.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`t-${g.id}`} className="pt-14">
          <h2 id={`t-${g.id}`} className="display-m">{g.title}</h2>
          <p className="muted mb-6 mt-2">{g.line}</p>
          <TopicCards topics={g.topics} />
        </section>
      ))}

      <section aria-labelledby="photos-title" className="pt-14">
        <h2 id="photos-title" className="display-m">Shop from photos</h2>
        <p className="muted mb-6 mt-2">See a photo you like, then press the name of the thing you want.</p>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {DISCIPLINES.map((d) => (
            <li key={d.slug}>
              <Link href={`/disciplines/${d.slug}/`} className="group block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot(GALLERY[d.slug][0].id, 600, 450)} width={600} height={450} alt="" loading="lazy" className="block h-auto w-full rounded-[var(--r)] bg-[var(--raised)]" />
                <span className="block pb-3 pt-2.5 text-[22px] font-bold leading-tight group-hover:underline group-hover:underline-offset-4">{PLAIN[d.slug].name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 flex flex-col items-start gap-4 rounded-[var(--r)] bg-[var(--surface)] p-6 md:p-10">
        <h2 className="display-m">Shopping list</h2>
        <p className="text-[18px]">Want to buy something for every day? See what to buy, why, and what to check first.</p>
        <Link href="/shopping-list/" className="btn btn-primary max-w-full whitespace-normal">Open the shopping list →</Link>
      </section>
    </div>
  );
}
