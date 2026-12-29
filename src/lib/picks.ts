// Amazon.in Associates. Every outbound link is built here so the store ID lives in one place.
export const AMAZON_TAG = "foliohouse-21";
export const DISCLOSURE = "As an Amazon Associate I earn from qualifying purchases.";

// Links open an Amazon.in search. To feature one exact product, set `url` to its product page and the tag is added.
export function amazonUrl(pick: Pick): string {
  const u = new URL(pick.url ?? "https://www.amazon.in/s");
  if (!pick.url) u.searchParams.set("k", pick.query);
  u.searchParams.set("tag", AMAZON_TAG);
  return u.toString();
}

export type Pick = { name: string; query: string; url?: string; product?: string; why: string; check: string };
export type PickGroup = { slug: string; title: string; intro: string; picks: Pick[] };

export const PICKS: PickGroup[] = [
  {
    slug: "decor",
    title: "Home decor",
    intro: "Small changes that shift how a room reads. Start with light, then texture.",
    picks: [
      { name: "Warm table lamp", query: "warm white table lamp living room", url: "https://www.amazon.in/dp/B0BNNGRY5D", product: "Homesake wooden table lamp, khadi shade, bulb included", why: "One low lamp in a corner does more for an evening room than a brighter ceiling light.", check: "Look for a 2700K to 3000K bulb and a shade that hides it at seated height." },
      { name: "Linen cushion covers", query: "linen cushion covers 18x18", why: "Texture adds depth without adding another colour to manage.", check: "Measure your inserts first. A cover slightly smaller than the insert looks fuller." },
      { name: "Handmade ceramic vase", query: "handmade ceramic vase", why: "A matte, uneven surface holds attention even when the vase is empty.", check: "Read the height in centimetres. Photos rarely show scale." },
    ],
  },
  {
    slug: "furniture",
    title: "Furniture",
    intro: "Pieces that earn their floor space. Tape the footprint on the floor before you order.",
    picks: [
      { name: "Solid wood side table", query: "solid wood side table", url: "https://www.amazon.in/dp/B0D2XYZB3P", product: "ADOUER WOOD solid sheesham side table", why: "Easy to move between sofa, bed and reading chair, and solid wood can be refinished.", check: "Solid wood, veneer and engineered wood are different things. The listing should say which." },
      { name: "Open bookshelf", query: "open bookshelf wooden", why: "An open back keeps wall visible, so a small room feels less boxed in.", check: "Check the load rating per shelf, and anchor tall units to the wall." },
      { name: "Accent chair", query: "accent chair living room", why: "One chair with a clear shape can anchor a corner that a second sofa would crowd.", check: "Compare the seat height with your sofa so people sit at a similar level." },
    ],
  },
  {
    slug: "books",
    title: "Design books",
    intro: "Four that stay useful whatever you design.",
    picks: [
      { name: "The Design of Everyday Things", query: "The Design of Everyday Things Don Norman", url: "https://www.amazon.in/dp/0465050654", product: "Paperback, Basic Books, 2013 edition", why: "Don Norman on why some objects explain themselves and others need a sign.", check: "Pick the revised and expanded edition." },
      { name: "Interaction of Color", query: "Interaction of Color Josef Albers", url: "https://www.amazon.in/dp/0300179359", product: "Paperback, 50th anniversary edition", why: "Josef Albers shows, through exercises, how a colour changes with its neighbours.", check: "Colour plates matter here, so choose print over a black-and-white e-reader." },
      { name: "Grid Systems in Graphic Design", query: "Grid Systems in Graphic Design Josef Muller-Brockmann", url: "https://www.amazon.in/dp/3721201450", product: "Hardcover", why: "Josef Müller-Brockmann's working manual for building layouts on a grid.", check: "Check the edition and language in the listing." },
      { name: "The Elements of Typographic Style", query: "The Elements of Typographic Style Robert Bringhurst", why: "Robert Bringhurst on setting type with care, from spacing to page proportion.", check: "Best as a reference to dip into, not a quick beginner's read." },
    ],
  },
  {
    slug: "tools",
    title: "Design tools",
    intro: "Desk basics for sketching, measuring and matching.",
    picks: [
      { name: "Dot grid sketchbook", query: "dot grid sketchbook A5 120 gsm", url: "https://www.amazon.in/dp/B09FJSZC4P", product: "Factor Notes A5 dot grid, 120 gsm, 160 pages", why: "Dots keep proportions honest and fade behind the drawing.", check: "Go for 120 gsm or heavier if you use ink or markers." },
      { name: "Fineliner set", query: "fineliner pen set drawing black", url: "https://www.amazon.in/dp/B08WJDH9G4", product: "Sakura Pigma Micron set of 10, black", why: "Three line weights are enough to separate outline, detail and texture.", check: "Choose pigment ink if you plan to add marker or watercolour on top." },
      { name: "Laser distance measurer", query: "laser distance meter", url: "https://www.amazon.in/dp/B0F6KGKHC7", product: "Bosch GLM 40-12, 40 m range", why: "Measuring a room alone becomes a quick job, with no tape sagging in the middle.", check: "Compare the stated accuracy and range, and see if it stores readings." },
    ],
  },
];
