import { GUIDE_INDEX } from "./guides";
import { CLIPS } from "./clips";
import { LOOKS, QUICK_SHOP } from "./looks";
import { FESTIVAL_DAYS, FULL_LOOKS } from "./full-looks";
import { GALLERY } from "./gallery";
import { PHOTO_ITEMS } from "./photo-items";
import { PICKS, amazonUrl } from "./picks";

// Plain names for every guide, grouped the way a visitor thinks about them.
export type Topic = { slug: string; name: string; line: string };
export type TopicGroup = { id: string; title: string; line: string; topics: Topic[] };

export const TOPIC_GROUPS: TopicGroup[] = [
  { id: "occasions", title: "For an occasion", line: "Festivals, weddings and birthdays.", topics: [
    { slug: "sankranti-outfits", name: "Sankranti and Pongal", line: "Sarees, jhumkas, bangles, kurtas" },
    { slug: "sankranti-office-wear", name: "Sankranti at office", line: "12 ethnic outfits for women and men" },
    { slug: "wedding-guest-outfits", name: "Weddings", line: "Haldi, mehndi and wedding day clothes" },
    { slug: "ethnic-outfits-2027", name: "Full ethnic outfits", line: "Saree or lehenga, with jewellery, bag and shoes" },
    { slug: "birthday-outfits", name: "Birthdays", line: "Dresses, blazers, watches and gifts" },
  ] },
  { id: "family", title: "For young people and children", line: "Clothes, shoes and small extras.", topics: [
    { slug: "gen-z-outfits", name: "Young people", line: "Jeans, tops, bags and sunglasses" },
    { slug: "gen-alpha-kids-outfits", name: "Children", line: "Everyday clothes, party wear, shoes" },
  ] },
  { id: "home", title: "For your home", line: "Small changes, no big repairs.", topics: [
    { slug: "small-home-decor-ideas", name: "Make your home look nice", line: "Lamps, cushions, plants, frames" },
    { slug: "home-decor-trends-2027", name: "New home styles for 2027", line: "Five easy changes" },
    { slug: "light-a-rented-flat", name: "Lights for a rented flat", line: "No drilling needed" },
    { slug: "measure-before-buying-furniture", name: "Measure before buying furniture", line: "So it fits through the door" },
    { slug: "buying-handmade-mugs", name: "Handmade cups and mugs", line: "What to check before buying" },
  ] },
  { id: "clothes", title: "Clothes and jewellery advice", line: "How to choose well and avoid mistakes.", topics: [
    { slug: "indian-fashion-trends-2027", name: "New clothes styles for 2027", line: "Five looks to try" },
    { slug: "handloom-or-powerloom", name: "Is it real handloom?", line: "How to check before you pay" },
    { slug: "how-to-check-925-silver", name: "Is it real silver?", line: "How to check 925 silver" },
    { slug: "linen-vs-cotton-summer", name: "Linen or cotton for summer?", line: "Which one is cooler" },
    { slug: "first-leather-shoes", name: "Buying leather shoes", line: "What to look for" },
  ] },
  { id: "study", title: "Gifts and study", line: "Useful things for students and designers.", topics: [
    { slug: "gifts-for-designers", name: "Useful gifts", line: "Six gifts for creative people" },
    { slug: "design-student-desk", name: "A good study desk", line: "What to buy first" },
    { slug: "architecture-student-kit", name: "Architecture students", line: "What to buy in first year" },
    { slug: "first-design-books", name: "Books about design", line: "Good first books" },
  ] },
];

export const topicPhoto = (slug: string) => GUIDE_INDEX.find((g) => g.slug === slug)?.img;
export const topicName = (slug: string) => TOPIC_GROUPS.flatMap((g) => g.topics).find((t) => t.slug === slug)?.name ?? slug;

// Plain names for the eight photo pages.
export const PLAIN: Record<string, { name: string; line: string }> = {
  "sustainable-fashion": { name: "Clothes", line: "Photos and advice for sarees, dresses and everyday clothes." },
  footwear: { name: "Shoes", line: "Photos and advice for juttis, sandals, sneakers and leather shoes." },
  "interior-design": { name: "Rooms", line: "Photos and advice for living rooms, bedrooms and balconies." },
  architecture: { name: "Houses and buildings", line: "Beautiful buildings, and help for architecture students." },
  jewellery: { name: "Jewellery", line: "Photos and advice for gold, silver, earrings and necklaces." },
  furniture: { name: "Furniture", line: "Photos and advice for chairs, tables and more." },
  ceramics: { name: "Cups, bowls and vases", line: "Photos and advice for pottery and handmade cups." },
  textiles: { name: "Fabrics", line: "Photos and advice for handloom, cotton, linen and rugs." },
};

export type Found = { name: string; where: string; href: string; words: string; exact: boolean };
export function searchIndex(): Found[] {
  const out: Found[] = [];
  const seen = new Set<string>();
  const add = (f: Found) => { if (!seen.has(f.href)) { seen.add(f.href); out.push(f); } };
  for (const [slug, items] of Object.entries(QUICK_SHOP))
    for (const x of items)
      add({ name: x.name, where: `${topicName(slug)}: ${x.group}`, href: amazonUrl({ name: x.name, query: x.name, url: x.url, why: "", check: "" }), words: `${x.name} ${x.note} ${x.group} ${topicName(slug)}`.toLowerCase(), exact: true });
  for (const [slug, groups] of Object.entries(LOOKS))
    for (const g of groups) for (const x of g.looks)
      add({ name: x.p.product ?? x.title, where: `${topicName(slug)}: ${g.title}`, href: amazonUrl(x.p), words: `${x.title} ${x.p.query} ${x.p.product ?? ""} ${g.title}`.toLowerCase(), exact: !!x.p.url });
  for (const [slug, clips] of Object.entries(CLIPS))
    for (const c of clips) for (const p of c.items)
      add({ name: p.name, where: topicName(slug), href: amazonUrl(p), words: `${p.name} ${p.query}`.toLowerCase(), exact: false });
  for (const g of PICKS) for (const p of g.picks)
    add({ name: p.product ?? p.name, where: g.title, href: amazonUrl(p), words: `${p.name} ${p.query} ${p.product ?? ""} ${g.title}`.toLowerCase(), exact: !!p.url });
  for (const [slug, looks] of [...Object.entries(FULL_LOOKS), ...Object.entries(FESTIVAL_DAYS)])
    for (const l of looks) for (const [part, p] of l.items)
      add({ name: p.name, where: topicName(slug), href: amazonUrl(p), words: `${p.name} ${part} ${p.query} ${topicName(slug)}`.toLowerCase(), exact: !!p.url });
  for (const [slug, shots] of Object.entries(GALLERY))
    for (const x of shots) for (const p of PHOTO_ITEMS[x.id] ?? [])
      add({ name: p.name, where: `Photos: ${PLAIN[slug].name}`, href: amazonUrl(p), words: `${p.name} ${p.query} ${PLAIN[slug].name}`.toLowerCase(), exact: false });
  return out;
}
