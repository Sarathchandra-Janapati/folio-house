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
    title: "For your home",
    intro: "Small things that make a room nicer.",
    picks: [
      { name: "Warm table lamp", query: "warm white table lamp living room", url: "https://www.amazon.in/dp/B0BNNGRY5D", product: "Homesake wooden table lamp, khadi shade, bulb included", why: "Put it in a corner and switch off the ceiling light in the evening.", check: "Look for a bulb marked 2700K to 3000K. That is warm yellow light." },
      { name: "Linen cushion covers", query: "linen cushion covers 18x18", why: "Linen looks good with almost any sofa, and the covers come off for washing.", check: "Measure the cushions you have. Covers usually come without the cushion inside." },
      { name: "Handmade ceramic vase", query: "handmade ceramic vase", why: "It looks good on a shelf, with or without flowers.", check: "Read the height in centimetres. Photos rarely show scale." },
    ],
  },
  {
    slug: "furniture",
    title: "Furniture",
    intro: "Measure your space before you order.",
    picks: [
      { name: "Solid wood side table", query: "solid wood side table", url: "https://www.amazon.in/dp/B0D2XYZB3P", product: "ADOUER WOOD solid sheesham side table", why: "Easy to move between sofa, bed and reading chair, and solid wood can be refinished.", check: "Solid wood, veneer and engineered wood are different things. The listing should say which." },
      { name: "Open bookshelf", query: "open bookshelf wooden", why: "With no back panel, it looks lighter in a small room.", check: "See how much weight each shelf can hold, and fix a tall one to the wall." },
      { name: "Accent chair", query: "accent chair living room", why: "One good chair fits in a corner where a second sofa won't.", check: "Compare the seat height with your sofa so people sit at a similar level." },
    ],
  },
  {
    slug: "fashion",
    title: "Clothes",
    intro: "Check the fabric first, then the size.",
    picks: [
      { name: "Pure linen shirt", query: "Linen Club men pure linen shirt", why: "Linen lets air through and dries fast, which suits hot, humid days.", check: "The listing should say pure or 100% linen. Cotton linen and linen blend are different fabrics." },
      { name: "Cotton straight kurta", query: "women pure cotton straight kurta", url: "https://www.amazon.in/dp/B0B5V9PDQ2", product: "Janasya, 100% cotton, calf length", why: "A plain straight cut works for the office and at home, and cotton is easy to wash.", check: "Read the brand's own size chart. This one asks you to pick a size above your body measurement." },
    ],
  },
  {
    slug: "footwear",
    title: "Shoes",
    intro: "Good shoes last longer when you look after them.",
    picks: [
      { name: "Leather derby shoes", query: "men genuine leather derby shoes", url: "https://www.amazon.in/dp/B0C24LCLJ8", product: "Aramish leather derby, tan", why: "The laces open wide, so they are easy to put on and suit broad feet.", check: "Look for leather under upper material. Leather-look and PU are not leather." },
      { name: "Cedar shoe trees", query: "cedar shoe trees men", why: "They hold the shape and help the lining dry between wears.", check: "Match your shoe size, and give each pair a day's rest between wears." },
    ],
  },
  {
    slug: "jewellery",
    title: "Jewellery",
    intro: "Small pieces for every day.",
    picks: [
      { name: "Sterling silver studs", query: "925 sterling silver stud earrings", url: "https://www.amazon.in/dp/B07T553LNY", product: "GIVA 925 silver zircon studs", why: "They don't catch on clothes or hair, so you can wear them every day.", check: "925 means 92.5% silver. For a BIS hallmark, look for the HUID code too." },
      { name: "Anti-tarnish storage pouches", query: "anti tarnish jewellery pouch silver", why: "Silver darkens in air. Closed storage slows that down.", check: "Store pieces separately so they don't scratch each other." },
    ],
  },
  {
    slug: "ceramics",
    title: "Cups and vases",
    intro: "Handmade pieces are never exactly alike.",
    picks: [
      { name: "Stoneware mugs", query: "handmade stoneware ceramic mug set", url: "https://www.amazon.in/dp/B0CNRDFQXF", product: "Niyara stoneware, set of 2, 320 ml", why: "Stoneware feels solid in the hand and holds heat well.", check: "Look for food-safe and microwave-safe in the listing, and expect small differences between handmade pieces." },
    ],
  },
  {
    slug: "textiles",
    title: "Fabrics",
    intro: "Read the fabric and weight in the listing. A photo can't show them.",
    picks: [
      { name: "Handloom cotton throw", query: "handloom cotton throw sofa", url: "https://www.amazon.in/dp/B0G2YG7GN4", product: "Weavers Hut, 125 x 150 cm, reversible", why: "It covers a tired sofa arm, adds pattern and doubles as a light blanket.", check: "125 x 150 cm covers a chair or part of a sofa, not a whole three-seater." },
    ],
  },
  {
    slug: "architecture",
    title: "For architecture students",
    intro: "What you need in the first year.",
    picks: [
      { name: "Triangular scale ruler", query: "triangular scale ruler architect 30cm", url: "https://www.amazon.in/dp/B08SMDNX1S", product: "Topcon 30 cm plastic, metric scales", why: "Six edges of scales let you read a plan straight off the paper.", check: "Make sure it has the scales you use. 1:50 and 1:100 are common for room and house plans." },
    ],
  },
  {
    slug: "books",
    title: "Books",
    intro: "Good first books about design.",
    picks: [
      { name: "The Design of Everyday Things", query: "The Design of Everyday Things Don Norman", url: "https://www.amazon.in/dp/0465050654", product: "Paperback, Basic Books, 2013 edition", why: "Don Norman explains why some things are easy to use and others are not.", check: "Pick the revised and expanded edition." },
      { name: "Interaction of Color", query: "Interaction of Color Josef Albers", url: "https://www.amazon.in/dp/0300179359", product: "Paperback, 50th anniversary edition", why: "Josef Albers shows, through exercises, how a colour changes with its neighbours.", check: "Colour plates matter here, so choose print over a black-and-white e-reader." },
      { name: "Grid Systems in Graphic Design", query: "Grid Systems in Graphic Design Josef Muller-Brockmann", url: "https://www.amazon.in/dp/3721201450", product: "Hardcover", why: "Josef Müller-Brockmann's working manual for building layouts on a grid.", check: "Check the edition and language in the listing." },
      { name: "The Elements of Typographic Style", query: "The Elements of Typographic Style Robert Bringhurst", why: "Robert Bringhurst explains how to choose, size and space letters on a page.", check: "It is a reference book, so it is not the easiest one to start with." },
    ],
  },
  {
    slug: "tools",
    title: "For drawing and study",
    intro: "Pens, paper and other useful things.",
    picks: [
      { name: "Dot grid sketchbook", query: "dot grid sketchbook A5 120 gsm", url: "https://www.amazon.in/dp/B09FJSZC4P", product: "Factor Notes A5 dot grid, 120 gsm, 160 pages", why: "The dots help you draw straight lines, and you hardly notice them later.", check: "Go for 120 gsm or heavier if you use ink or markers." },
      { name: "Fineliner set", query: "fineliner pen set drawing black", url: "https://www.amazon.in/dp/B08WJDH9G4", product: "Sakura Pigma Micron set of 10, black", why: "Three line weights are enough to separate outline, detail and texture.", check: "Choose pigment ink if you plan to add marker or watercolour on top." },
      { name: "Laser distance measurer", query: "laser distance meter", url: "https://www.amazon.in/dp/B0F6KGKHC7", product: "Bosch GLM 40-12, 40 m range", why: "You can measure a whole room alone, without anyone holding the tape.", check: "Compare the stated accuracy and range, and see if it stores readings." },
    ],
  },
];

export function pick(name: string): Pick {
  const p = PICKS.flatMap((g) => g.picks).find((x) => x.name === name);
  if (!p) throw new Error(`Unknown pick: ${name}`);
  return p;
}
