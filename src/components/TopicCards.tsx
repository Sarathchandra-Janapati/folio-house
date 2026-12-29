import Link from "next/link";
import type { Topic } from "@/lib/topics";
import { topicPhoto } from "@/lib/topics";

// Big photo buttons. The whole card is one link.
// Big: an uneven photo wall (first topic takes a double-size spot). Small: plain rows, photo beside the words.
export function TopicCards({ topics, big = false }: { topics: Topic[]; big?: boolean }) {
  const src = (slug: string, w: number, h: number) => `https://images.unsplash.com/${topicPhoto(slug)}?auto=format&fit=crop&crop=faces&w=${w}&h=${h}&q=72`;
  if (big)
    return (
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5 md:gap-y-9">
        {topics.map((t, i) => {
          const lead = i === 0;
          const wide = i === topics.length - 1;
          const [w, h] = lead ? [1100, 1100] : wide ? [1100, 520] : [560, 560];
          return (
            <li key={t.slug} className={lead ? "col-span-2 md:row-span-2" : wide ? "col-span-2 md:col-span-4" : ""}>
              <Link href={`/guides/${t.slug}/`} className={`group flex h-full flex-col gap-3 ${wide ? "md:flex-row md:items-center md:gap-8" : ""}`}>
                {topicPhoto(t.slug) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src(t.slug, w, h)} width={w} height={h} alt="" loading={lead ? "eager" : "lazy"} className={`block w-full rounded-[var(--r)] bg-[var(--raised)] object-cover ${lead ? "aspect-square md:aspect-auto md:min-h-0 md:flex-1 md:basis-0" : wide ? "aspect-[2/1] md:w-1/2" : "aspect-square"}`} />
                )}
                <span className="block">
                  <span className={`block font-bold leading-[1.1] underline decoration-[var(--haldi)] decoration-[4px] underline-offset-[5px] group-hover:decoration-[var(--accent)] ${lead || wide ? "text-[28px] md:text-[38px]" : "text-[22px] md:text-[25px]"}`}>{t.name}</span>
                  <span className="mt-2.5 block text-[17px] leading-snug text-muted">{t.line}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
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
              <span className="block text-[22px] font-bold leading-[1.15] group-hover:text-accent">{t.name}</span>
              <span className="mt-1 block text-[17px] leading-snug text-muted">{t.line}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
