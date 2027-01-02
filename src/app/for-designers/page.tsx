import type { Metadata } from "next";
import { DesignerForm } from "@/components/DesignerForm";
import { Film } from "@/components/Film";
import { STUDIO } from "@/lib/studio";

const url = "https://sarathchandra-janapati.github.io/folio-house/for-designers/";
const desc = "Clothes, jewellery, shoes, furniture, lamps or ceramics: send photos of your own designs and we show them on Folio House with your name and shop link.";
export const metadata: Metadata = { title: "For designers", description: desc, alternates: { canonical: url }, openGraph: { title: "Designers, this room is yours", description: desc, url } };

const HOW: [string, string][] = [
  ["You send photos", "Three to five clear photos in daylight. They must be your own designs."],
  ["We choose the right page", "A saree goes in a saree guide, a lamp goes with the lights. We reply and show you the page before it goes live."],
  ["People see your name", "Your design appears with your brand name and a link to your shop, Instagram or WhatsApp. They buy from you, not from us. Want it removed? Write to us and we take it down."],
];

export default function ForDesigners() {
  return (
    <article className="wrap pt-[clamp(28px,5vw,64px)]">
      <header className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-14">
        <div>
          <h1 className="display-l">Designers, this room is yours</h1>
          <p className="lede mt-5 max-w-[44ch]">Clothes, jewellery, shoes, furniture, lamps or ceramics. Show your work here with your name and your shop, Instagram or WhatsApp link. It is free, and you don&apos;t need a website.</p>
          <p className="mt-7"><a href="#send" className="btn btn-primary">Send your designs</a></p>
        </div>
        <figure className="mx-auto w-full max-w-[400px]">
          <Film name="designers-reel" label="A pencil sketch of a lehenga turns into the real outfit, then sketched earrings and a chair become real, and a blouse is hung in an empty room" />
          <figcaption className="muted mt-2 text-[15px]">AI-made pictures and video.</figcaption>
        </figure>
      </header>

      <section aria-labelledby="how" className="pt-20 md:pt-28">
        <h2 id="how" className="display-m">How it works</h2>
        <dl className="mt-8 max-w-[900px]">
          {HOW.map(([t, b]) => (
            <div key={t} className="grid gap-2 border-t border-[var(--line)] py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
              <dt className="text-[22px] font-semibold">{t}</dt>
              <dd className="m-0 max-w-[52ch]">{b}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="send" aria-labelledby="send-t" className="scroll-mt-24 max-w-[900px] pt-20 md:pt-28">
        <h2 id="send-t" className="display-m">Send your designs</h2>
        <p className="mb-8 mt-4 max-w-[56ch]">Fill this in, or write to <a href={`mailto:${STUDIO.email}`} className="underline underline-offset-4 [overflow-wrap:anywhere]">{STUDIO.email}</a>.</p>
        <DesignerForm />
      </section>
    </article>
  );
}
