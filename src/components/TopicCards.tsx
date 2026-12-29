import Link from "next/link";
import type { Topic } from "@/lib/topics";
import { topicPhoto } from "@/lib/topics";

// Big photo buttons. The whole card is one link.
export function TopicCards({ topics, big = false }: { topics: Topic[]; big?: boolean }) {
  return (
    <ul className={`grid gap-4 md:gap-5 ${big ? "grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {topics.map((t) => (
        <li key={t.slug}>
          <Link href={`/guides/${t.slug}/`} className={`group flex h-full overflow-hidden rounded-[22px] bg-[#1b1b1e] ring-1 ring-white/15 hover:ring-[#e9cf9f] ${big ? "flex-col" : "items-stretch"}`}>
            {topicPhoto(t.slug) && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`https://images.unsplash.com/${topicPhoto(t.slug)}?auto=format&fit=crop&crop=faces&w=${big ? 720 : 300}&h=${big ? 540 : 300}&q=70`} width={big ? 720 : 300} height={big ? 540 : 300} alt="" loading="lazy" className={big ? "block aspect-[4/3] w-full object-cover" : "block w-28 flex-none object-cover sm:w-32"} />
            )}
            <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 p-4 md:p-5">
              <span className={`font-semibold leading-tight ${big ? "text-[20px] md:text-[26px]" : "text-[19px]"}`}>{t.name}</span>
              <span className="text-[16px] leading-snug text-muted">{t.line}</span>
              {big && <span className="mt-2 text-[17px] font-semibold" style={{ color: "var(--accent)" }}>See ideas →</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
