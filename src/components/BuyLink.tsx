import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { amazonUrl, type Pick } from "@/lib/picks";

export function BuyLink({ p }: { p: Pick }) {
  return (
    <a href={amazonUrl(p)} target="_blank" rel="sponsored nofollow noopener" aria-label={`${p.url ? "See" : "See similar:"} ${p.name} on Amazon, paid link, opens in a new tab`} className={`btn btn-accent btn-sm w-fit max-w-full whitespace-normal text-left`}>
      {p.url ? "See this on Amazon" : "See similar on Amazon"} <ArrowUpRight size={16} className="flex-none" weight="bold" />
    </a>
  );
}
