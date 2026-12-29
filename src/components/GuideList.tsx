import Link from "next/link";
import { GUIDE_INDEX } from "@/lib/guides";

export function GuideList({ except }: { except?: string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {GUIDE_INDEX.filter((g) => g.slug !== except).map((g) => (
        <li key={g.slug}>
          <Link href={`/guides/${g.slug}/`} className="glass flex h-full flex-col gap-3 rounded-[22px] p-5">
            <span className="label">{g.topic}</span>
            <span className="text-[17px] font-semibold leading-snug">{g.title}</span>
            <span className="mt-auto pt-2 text-[14px]" style={{ color: "var(--accent)" }}>Read the guide →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
