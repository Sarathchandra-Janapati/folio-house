import { FESTIVAL_DAYS } from "@/lib/full-looks";
import { shot } from "@/lib/gallery";
import type { Pick } from "@/lib/picks";
import { ItemList } from "./ItemList";
import { Film } from "./Film";

const url = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
const Img = ({ src, w, h, alt, className = "" }: { src: string; w: number; h: number; alt: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} width={w} height={h} alt={alt} loading="lazy" className={`block h-auto w-full bg-[var(--raised)] ${className}`} />
);

// Opening picture: a tall temple photo with a close-up laid over its corner.
export function FestivalCover() {
  return (
    <figure>
      <div className="relative pb-[14%] pl-[16%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url("1723816854784-2863a440613b", 1000, 1300)} width={1000} height={1300} alt="Woman in a cream saree holding a basket of flowers between stone pillars" className="block h-auto w-full bg-[var(--raised)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url("1762162089047-97e09435984d", 560, 700)} width={560} height={700} alt="Hands with gold bangles and mehndi resting on an orange silk saree" className="absolute bottom-0 left-0 block h-auto w-[44%] border-[10px] border-white bg-[var(--raised)] md:border-[14px]" />
      </div>
      <figcaption className="muted mt-2 text-[15px]">Photos: Arun Prakash and Sujeeth Potla, Unsplash. The products linked here will look different.</figcaption>
    </figure>
  );
}

const s = (name: string, query: string): Pick => ({ name, query, why: "", check: "" });
type FilmData = { id: string; file: string; label: string; credit: string; title: string; body: string; items: [string, Pick][] };
const FILMS: Record<string, FilmData[]> = {
  "sankranti-outfits": [{
    id: "swipe-look", file: "swipe-look", label: "AI-made video of one woman changing between eight festive outfits, from a purple half saree to a mustard kurta with jeans",
    credit: "AI-made model, clothes and video.", title: "Which look is yours?",
    body: "Eight looks, one for every taste. Find your number from the end of the video and see similar clothes.",
    items: [
      ["Look 1", s("Orange and pink dhoti set", "orange pink tie dye dhoti pants crop top jacket set women")],
      ["Look 2", s("Green lehenga, pink blouse", "green velvet lehenga choli pink blouse women")],
      ["Look 3", s("Red checked cotton saree", "red white checked cotton saree")],
      ["Look 4", s("Black printed dress with a long jacket", "black block print kurta dress with long jacket women")],
      ["Look 5", s("Mustard kurta for jeans", "mustard yellow mirror work short kurta women")],
      ["Look 6", s("Ivory chikankari set", "white chikankari kurta palazzo dupatta set women")],
      ["Look 7", s("Blue silk saree, silver border", "royal blue silk saree silver zari border")],
      ["Look 8", s("Purple half saree", "purple half saree lehenga silver border women")],
    ],
  }, {
    id: "saree-video", file: "red-saree", label: "AI-made video of a woman in a red silk saree walking, turning and opening the gold pallu",
    credit: "AI-made model and video. Saree photo: Souravi Sinha, Unsplash.", title: "See the red silk saree move",
    body: "Watch how it falls when she walks, how it looks from the back, and the gold pallu opened out.",
    items: [
      ["Saree", s("Red silk saree, wide gold border", "red kanjivaram silk saree wide gold zari border")],
      ["Blouse", s("Red blouse with gold sleeves", "red silk readymade blouse gold zari border sleeves")],
      ["Earrings", s("Gold jhumkas with pearls", "gold plated jhumka earrings pearls traditional")],
      ["Necklace", s("Gold chain with a round pendant", "gold plated long chain round pendant traditional women")],
      ["Hair", s("Jasmine string", "artificial jasmine gajra hair")],
    ],
  }],
  "sankranti-office-wear": [{
    id: "office-video", file: "office-kurta", label: "AI-made video of a woman in a red kurta set turning around in an office, then close-ups of the dupatta, bag, earrings and shoes",
    credit: "AI-made model, clothes and video.", title: "Office fit check: red kurta set",
    body: "One easy outfit for the office celebration, from the front, the back and up close.",
    items: [
      ["Kurta set", s("Red straight kurta with pants", "red cotton silk straight kurta pant set women gold border")],
      ["Dupatta", s("Cream block print dupatta", "cream red block print cotton dupatta tassels")],
      ["Bag", s("Beige work bag", "beige structured handbag women office")],
      ["Earrings", s("Small gold jhumkas", "small gold plated jhumka earrings")],
      ["Shoes", s("Tan juttis", "women tan leather juttis")],
    ],
  }],
};

// A short outfit video with everything she is wearing beside it.
export function OutfitFilm({ slug }: { slug: string }) {
  return FILMS[slug]?.map((f) => (
    <section key={f.id} id={f.id} aria-labelledby={`${f.id}-t`} className="scroll-mt-24 grid grid-cols-1 items-center gap-8 pt-16 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 md:pt-24">
      <figure className="mx-auto w-full max-w-[440px]">
        <Film name={f.file} label={f.label} />
        <figcaption className="muted mt-2 text-[15px]">{f.credit} The products linked here will look different.</figcaption>
      </figure>
      <div>
        <h2 id={`${f.id}-t`} className="display-l max-w-[12ch]">{f.title}</h2>
        <p className="mb-6 mt-4 max-w-[48ch]">{f.body}</p>
        <ItemList items={f.items} />
      </div>
    </section>
  ));
}

export function FestivalDays({ slug }: { slug: string }) {
  const days = FESTIVAL_DAYS[slug];
  if (!days) return null;
  const [a, b, c] = days;
  const head = (d: typeof a) => (
    <>
      <p className="text-[19px] font-semibold">{d.day}<span className="font-normal text-muted">, {d.date}</span></p>
      <h3 className="display-m mt-2">{d.title}</h3>
      <p className="mb-6 mt-4 max-w-[48ch]">{d.why}</p>
    </>
  );
  return (
    <section id="three-days" aria-labelledby="three-days-t" className="scroll-mt-24 pt-20 md:pt-28">
      <h2 id="three-days-t" className="display-l max-w-[12ch]">Three days, three outfits</h2>
      <p className="mt-4 max-w-[56ch] text-muted">Dates for 2027 in Andhra Pradesh and Telangana. Everything from the saree to the shoes. A few things aren&apos;t in the photos.</p>

      <div className="grid grid-cols-1 items-center gap-7 pt-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-14">
        <figure><Img src={shot(a.id, 1000, 1300)} w={1000} h={1300} alt={a.alt} /><figcaption className="muted mt-2 text-[15px]">Photo: {a.by}</figcaption></figure>
        <div>{head(a)}<ItemList items={a.items} /></div>
      </div>

      <div className="pt-20 md:pt-28">
        <figure className="bleed"><Img src={url(b.id, 1920, 1080)} w={1920} h={1080} alt={b.alt} className="aspect-[4/3] object-cover md:aspect-[16/8]" /></figure>
        <div className="grid grid-cols-1 gap-x-14 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"><div>{head(b)}<p className="muted mb-6 text-[15px]">Photo: {b.by}</p></div><ItemList items={b.items} two /></div>
      </div>

      <div className="grid grid-cols-1 items-center gap-7 pt-20 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14 md:pt-28">
        <figure className="md:order-2"><Img src={shot(c.id, 1000, 1300)} w={1000} h={1300} alt={c.alt} /><figcaption className="muted mt-2 text-[15px]">Photo: {c.by}</figcaption></figure>
        <div>{head(c)}<ItemList items={c.items} /></div>
      </div>
    </section>
  );
}

// Jasmine: three photos on different levels, one link list.
export function Jasmine() {
  return (
    <section id="flowers" aria-labelledby="flowers-t" className="scroll-mt-24 pt-20 md:pt-28">
      <div className="grid grid-cols-3 items-end gap-3 md:gap-5">
        <Img src={url("1783255166275-412695f76a2a", 760, 1140)} w={760} h={1140} alt="Two strings of white jasmine pinned in long dark hair" className="mb-10 md:mb-24" />
        <Img src={url("1783255166225-6890aee7381e", 760, 1000)} w={760} h={1000} alt="Jasmine flowers around a hair bun" />
        <Img src={url("1780247584867-d332ed89d423", 760, 1140)} w={760} h={1140} alt="Jasmine strings hanging at a flower stall" className="mb-5 md:mb-12" />
      </div>
      <div className="grid gap-x-14 pt-8 md:grid-cols-2">
        <div>
          <h2 id="flowers-t" className="display-m">Flowers for your hair</h2>
          <p className="mt-4 max-w-[46ch]">Buy fresh jasmine on the morning itself if you can. Artificial strings are useful for children, long journeys and allergies.</p>
          <p className="muted mt-4 text-[15px]">Photos: Thilina Alagiyawanna and Mr Catographer</p>
        </div>
        <div className="pt-6 md:pt-0">
          <ItemList items={[
            ["For a plait", { name: "Long jasmine string", query: "artificial jasmine gajra long hair string", why: "", check: "" }],
            ["For a bun", { name: "Round gajra", query: "artificial gajra juda bun flowers white", why: "", check: "" }],
            ["To hold it", { name: "Black hair pins", query: "black u shape hair pins juda set", why: "", check: "" }],
          ]} />
        </div>
      </div>
    </section>
  );
}

// The street outside the house, before the decoration ideas.
export function Muggu() {
  return (
    <figure className="bleed pt-20 md:pt-28">
      <div className="grid grid-cols-2 gap-1 md:grid-cols-[1fr_1fr_1.5fr]">
        <Img src={url("1739242895556-b1750c6f25de", 900, 1200)} w={900} h={1200} alt="Hand drawing a white and red muggu on the road with powder" className="aspect-[3/4] object-cover" />
        <Img src={url("1739242895622-ed842c09d596", 900, 1200)} w={900} h={1200} alt="Woman filling a flower muggu with bright powder" className="aspect-[3/4] object-cover" />
        <Img src={url("1789828882689-b223d5ee80a5", 1500, 1300)} w={1500} h={1300} alt="Heaps of orange and yellow marigolds" className="aspect-[16/9] object-cover max-md:col-span-2 md:aspect-auto md:h-full" />
      </div>
      <figcaption className="muted wrap mt-2 text-[15px]">Photos: Karthick Gislen and Sai Kumar</figcaption>
    </figure>
  );
}
