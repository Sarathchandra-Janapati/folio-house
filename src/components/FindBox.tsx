"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MagnifyingGlass } from "@phosphor-icons/react";
import { amazonUrl } from "@/lib/picks";
import { TOPIC_GROUPS, searchIndex } from "@/lib/topics";

const SAME: Record<string, string> = { sari: "saree", saris: "saree", sarees: "saree", jhumki: "jhumka", jhumkas: "jhumka", jumka: "jhumka", jumkas: "jhumka", jumkha: "jhumka", jumkhas: "jhumka", gents: "men", mens: "men", ladies: "women", womens: "women", kids: "kids", children: "kids", child: "kids", lights: "lamp", light: "lamp", lamps: "lamp", chappal: "sandal", chappals: "sandal", slippers: "sandal", shoes: "shoe", bangle: "bangles", kurtas: "kurta", watches: "watch", bags: "bag", vases: "vase", cushions: "cushion", jewelry: "jewellery", slipper: "sandal", heels: "heel", glasses: "sunglasses", specs: "sunglasses", purse: "bag", handbag: "bag", tshirt: "shirt", earring: "earrings", marriage: "wedding", pongal: "sankranti", curtains: "curtain", plants: "plant", dresses: "dress", necklaces: "necklace" };
const TRY = ["saree", "jhumka", "kurta", "lamp", "kids shoes", "watch"];
const SKIP = new Set(["a", "an", "the", "for", "to", "and", "of", "my", "in", "with", "i", "want", "need", "buy"]);

export function FindBox() {
  const [q, setQ] = useState("");
  const all = useMemo(() => searchIndex(), []);
  const topics = useMemo(() => TOPIC_GROUPS.flatMap((g) => g.topics), []);
  const words = q.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w && !SKIP.has(w)).map((w) => SAME[w] ?? w);
  const on = words.length > 0 && words.join("").length > 1;
  const starts = (text: string, w: string) => (" " + text.replace(/[^a-z0-9]+/g, " ")).includes(" " + w);
  const hitT = on ? topics.filter((t) => words.every((w) => starts(`${t.name} ${t.line} ${t.slug}`.toLowerCase(), w))).slice(0, 3) : [];
  const inName = (x: { name: string }) => words.filter((w) => starts(x.name.toLowerCase(), w)).length;
  const hits = on ? all.filter((x) => words.every((w) => starts(x.words, w))).sort((a, b) => inName(b) - inName(a)) : [];
  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2 rounded-[var(--r)] bg-white px-4 text-ink ring-1 ring-[var(--ink)]">
        <MagnifyingGlass size={24} className="flex-none" aria-hidden />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search for something to buy" placeholder="Example: saree" className="min-w-0 flex-1 bg-transparent py-4 text-[20px] text-ink outline-none placeholder:text-muted" />
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[17px]">Try:</span>
        {TRY.map((t) => <button key={t} type="button" onClick={() => setQ(t)} className="chip">{t}</button>)}
      </div>
      <div aria-live="polite">
        {on && (
          <div className="mt-5 rounded-[var(--r)] bg-white p-4 text-ink ring-1 ring-[var(--ink)] md:p-6">
            <p className="text-[18px] font-semibold">{hits.length + hitT.length === 0 ? `Nothing found for “${q}”. Try one simple word, or search on Amazon.` : `Found for “${q}”`}</p>
            {hitT.map((t) => (
              <Link key={t.slug} href={`/guides/${t.slug}/`} className="mt-3 block rounded-[var(--r)] bg-[var(--surface)] p-4 text-[18px] font-semibold">See all ideas: {t.name} →</Link>
            ))}
            <ul className="mt-2">
              {hits.slice(0, 8).map((x) => (
                <li key={x.href} className="flex flex-col gap-3 border-t border-[var(--line)] py-4 first:border-t-0 sm:flex-row sm:items-center sm:justify-between">
                  <span className="min-w-0"><span className="block text-[18px] font-medium">{x.name}</span><span className="block text-[16px] text-muted">{x.where}</span></span>
                  <a href={x.href} target="_blank" rel="sponsored nofollow noopener" aria-label={`${x.name}, opens Amazon in a new tab, paid link`} className="btn btn-accent btn-sm w-fit max-w-full whitespace-normal sm:flex-none">{x.exact ? "See this on Amazon" : "See similar on Amazon"} <ArrowUpRight size={16} weight="bold" /></a>
                </li>
              ))}
            </ul>
            <a href={amazonUrl({ name: q, query: q.trim(), why: "", check: "" })} target="_blank" rel="sponsored nofollow noopener" className="btn btn-primary mt-4 max-w-full whitespace-normal">Search “{q.trim()}” on Amazon <ArrowUpRight size={18} weight="bold" className="flex-none" /></a>
          </div>
        )}
      </div>
    </div>
  );
}
