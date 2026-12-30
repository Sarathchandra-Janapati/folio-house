import Link from "next/link";
import type { Topic } from "@/lib/topics";
import { topicPhoto } from "@/lib/topics";

// Big photo buttons. The whole card is one link.
const src = (slug: string, w: number, h: number) => `https://images.unsplash.com/${topicPhoto(slug)}?auto=format&fit=crop&crop=faces&w=${w}&h=${h}&q=72`;

const SHORT: Record<string, string> = { "sankranti-outfits": "Sankranti", "sankranti-office-wear": "Office wear", "small-home-decor-ideas": "Home" };

// Round photos for the first screen, like the shopping apps people already use.
export function TopicCircles({ topics }: { topics: Topic[] }) {
  return (
    <ul className="grid grid-cols-3 gap-x-3 gap-y-5 text-center md:grid-cols-6 md:gap-x-6">
      {topics.map((t) => (
        <li key={t.slug} className="min-w-0">
          <Link href={`/guides/${t.slug}/`} className="group block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(t.slug, 300, 300)} width={300} height={300} alt="" className="mx-auto block aspect-square w-full max-w-[104px] rounded-full bg-[var(--raised)] object-cover md:max-w-[128px]" />
            <span className="mt-2.5 block text-[17px] font-semibold leading-tight group-hover:underline group-hover:underline-offset-4 md:text-[18px]">{SHORT[t.slug] ?? t.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Plain rows, photo beside the words.
export function TopicCards({ topics }: { topics: Topic[] }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
      {topics.map((t) => (
        <li key={t.slug} className="border-t border-[var(--line)]">
          <Link href={`/guides/${t.slug}/`} className="group flex h-full items-center gap-4 py-4">
            {topicPhoto(t.slug) && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src(t.slug, 300, 300)} width={300} height={300} alt="" loading="lazy" className="block h-28 w-28 flex-none rounded-[var(--r)] bg-[var(--raised)] object-cover" />
            )}
            <span className="min-w-0">
              <span className="block text-[22px] font-semibold leading-[1.15] group-hover:underline group-hover:underline-offset-4">{t.name}</span>
              <span className="mt-1 block text-[17px] leading-snug text-muted">{t.line}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
