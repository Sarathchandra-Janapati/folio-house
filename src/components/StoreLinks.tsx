import { FASHION_STORES } from "@/lib/stores";

export function StoreLinks({ q }: { q: string }) {
  return (
    <p className="muted text-[13px]">
      Compare on other stores:{" "}
      {FASHION_STORES.map((s, i) => (
        <span key={s.name}>
          {i > 0 && " · "}
          <a href={s.url(q)} target="_blank" rel="nofollow noopener" aria-label={`Search ${q} on ${s.name}, opens in a new tab`} className="ulink inline-block py-1 text-ink">{s.name}</a>
        </span>
      ))}
    </p>
  );
}
