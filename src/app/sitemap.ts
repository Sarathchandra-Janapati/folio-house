import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE = "https://sarathchandra-janapati.github.io/folio-house";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work/", "/designers/", "/picks/", "/guides/design-student-desk/", "/studio/"].map((p) => ({ url: SITE + p }));
}
