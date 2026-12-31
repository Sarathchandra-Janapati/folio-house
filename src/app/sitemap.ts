import type { MetadataRoute } from "next";
import { DISCIPLINES } from "@/lib/data";
import { GUIDE_INDEX } from "@/lib/guides";

export const dynamic = "force-static";

const SITE = "https://sarathchandra-janapati.github.io/folio-house";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work/", "/designers/", "/picks/", "/shopping-list/", "/for-designers/", "/showcase/", "/studio/", ...DISCIPLINES.map((d) => `/disciplines/${d.slug}/`), ...GUIDE_INDEX.map((g) => `/guides/${g.slug}/`)].map((p) => ({ url: SITE + p }));
}
