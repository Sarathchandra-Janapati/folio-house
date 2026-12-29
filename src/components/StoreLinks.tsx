import { FASHION_STORES, GENERAL_STORES } from "@/lib/stores";

export function StoreLinks({ q, fashion = false }: { q: string; fashion?: boolean }) {
  return (
    <p className="muted text-[13px]">
      Also on{" "}
      {(fashion ? FASHION_STORES : GENERAL_STORES).map((s, i) => (
        <span key={s.name}>
          {i > 0 && " · "}
          <a href={s.url(q)} target="_blank" rel="nofollow noopener" aria-label={`Search ${q} on ${s.name}, opens in a new tab`} className="ulink inline-block py-1 text-ink">{s.name}</a>
        </span>
      ))}
    </p>
  );
}
