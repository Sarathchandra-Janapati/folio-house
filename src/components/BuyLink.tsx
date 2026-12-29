import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { amazonUrl, type Pick } from "@/lib/picks";

export function BuyLink({ p }: { p: Pick }) {
  return (
    <a href={amazonUrl(p)} target="_blank" rel="sponsored nofollow noopener" aria-label={`${p.url ? "View" : "Shop"} ${p.name} on Amazon.in, paid link, opens in a new tab`} className={`btn btn-accent btn-sm w-fit`}>
      {p.url ? "View on Amazon.in" : "Shop on Amazon.in"} <ArrowUpRight size={14} weight="bold" />
    </a>
  );
}
