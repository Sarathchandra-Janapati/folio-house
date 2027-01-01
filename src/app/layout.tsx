import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { Shell } from "@/components/Shell";
import { Count } from "@/components/Count";

const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";

export const metadata: Metadata = {
  other: { "p:domain_verify": "47492111fdcf79ade6fa08e3c7415532" }, // Pinterest website claim; keep
  ...(PREVIEW ? { robots: { index: false, follow: false } } : {}),
  title: { default: "Folio House · What to wear and buy, with photos", template: "%s · Folio House" },
  description:
    "Simple ideas with photos for sarees, wedding and birthday outfits, jewellery, children's clothes and home decor in India, with links to buy on Amazon.",
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="shop">
        <Providers>
          <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90]">Skip to content</a>
          <Nav />
          <main id="main" className="pt-[72px]"><Shell><div className="relative z-10">{children}<div className="h-24" /></div></Shell></main>
          {PREVIEW && <p className="fixed inset-x-0 bottom-0 z-50 bg-accent px-4 py-2 text-center text-[16px] font-semibold text-white">Preview of the new look. The real site hasn’t changed yet.</p>}
          <Footer />
        </Providers>
        {!PREVIEW && <><Count /><script data-goatcounter="https://foliohouse-in.goatcounter.com/count" async src="https://gc.zgo.at/count.js" /></>}
      </body>
    </html>
  );
}
