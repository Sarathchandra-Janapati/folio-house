import { pick, type Pick } from "./picks";

export type Guide = {
  slug: string; topic: string; title: string; desc: string; lede: string; pin: string;
  photo?: { id: string; alt: string; by: string; page?: string; crop?: string };
  top: { title: string; body: string; p: Pick };
  steps: { title: string; body: string; skip?: string; p?: Pick }[];
  notes: { title: string; body: string[] }[];
};
const find = (name: string, query: string): Pick => ({ name, query, why: "", check: "" });

export const GUIDES: Guide[] = [
  {
    slug: "indian-fashion-trends-2027", topic: "New for 2027", pin: "pin-13-fashion-2027",
    title: "Indian fashion trends 2027: 5 looks worth buying into",
    desc: "The colours and shapes forecast for 2027 in India, how to wear each one, and the easy version to try first.",
    lede: "Colour is back. Forecasts for 2027 point to clear blues, bright accents, visible handwork and easier shapes.",
    photo: { id: "photo-1773439878067-4cdadc0b1124", alt: "Woman in a deep blue embroidered kurta with a tan dupatta", by: "Muneeb Malhotra", page: "https://unsplash.com/photos/woman-in-a-blue-embroidered-dress-with-a-tan-shawl-ILBuhtseoyA" },
    top: { title: "One blue kurta set", body: "If you try one trend, make it blue. It suits work, festivals and weddings, and you'll still wear it after the trend passes.", p: find("Blue embroidered kurta set", "women blue embroidered cotton kurta set with dupatta") },
    steps: [
      { title: "1. Clear, bright blues", body: "Pantone named Aqua Splash, a blue-green, its colour for 2027. Trend forecaster WGSN picked Luminous Blue, a deeper shade. Wear one blue piece with white, beige or silver.", p: find("Blue kurta set", "women cobalt blue kurta set cotton") },
      { title: "2. Co-ord sets", body: "A matching top and trousers look finished with no effort. Worn separately, they give you two more outfits.", skip: "Check the size of each half. Many sets come in one size for both.", p: find("Cotton co-ord set", "women cotton co-ord set printed") },
      { title: "3. Pre-draped sarees", body: "The pleats are already stitched, so you step in and fasten. Good for a first saree or a long evening.", skip: "They're harder to alter and re-drape than a regular saree.", p: find("Pre-draped saree", "pre draped ready to wear saree women") },
      { title: "4. Handwork you can see", body: "Block print, chikankari and mirror work all fit the move towards visible craft. Look closely at the photos: slightly uneven prints and stitches often mean handwork, perfectly even ones usually mean machine.", p: find("Chikankari kurta", "hand embroidered chikankari kurta women cotton") },
      { title: "5. A small hit of orange or pink", body: "Bright orange and pink are on the 2027 colour lists too. A dupatta, bag or pair of juttis is enough.", p: find("Bright dupatta", "women orange pink cotton dupatta") },
    ],
    notes: [
      { title: "For men", body: ["The same ideas work: a blue linen shirt, a short cotton kurta over jeans, or a printed half-sleeve shirt with plain trousers."] },
      { title: "Before you order", body: ["Read recent reviews with customer photos, because colours on screen are often brighter. Check the fabric line and the return window, especially for sets and festive wear."] },
    ],
  },
  {
    slug: "home-decor-trends-2027", topic: "New for 2027", pin: "pin-14-home-2027",
    title: "Home decor trends 2027: 5 easy updates for Indian homes",
    desc: "Warm earthy colours, curves, texture, craft and layered light: the 2027 looks you can try without renovating.",
    lede: "The 2027 look for Indian homes is warm, natural and a little handmade. You can get most of it with small pieces.",
    photo: { id: "photo-1693578616322-c8abe6c7393d", alt: "Living room with a pale sofa, round dark wood table, globe floor lamp and plant", by: "Sherzod Gulomov", page: "https://unsplash.com/photos/a-living-room-with-a-couch-chair-and-table-P0q_HK_-GGM" },
    top: { title: "Two earthy cushion covers and a throw", body: "It's the cheapest change with the biggest effect. Try terracotta, olive or caramel on a plain sofa.", p: pick("Handloom cotton throw") },
    steps: [
      { title: "1. Earthy colour", body: "Think terracotta, olive, sand and warm brown. Start with cushions before you paint a wall.", p: find("Earthy cushion covers", "terracotta olive textured cushion covers 16x16 set") },
      { title: "2. Curves", body: "Rounded shapes soften a boxy room. A round side table or an arched mirror does it without replacing the sofa.", skip: "Heavy mirrors need a proper wall fixing. Renting? Lean a floor mirror and secure it.", p: find("Round side table", "round side table wooden living room") },
      { title: "3. Texture over pattern", body: "Jute, cane, linen and handloom cotton add interest while keeping the room calm.", p: find("Jute rug", "jute rug living room handwoven") },
      { title: "4. One piece of Indian craft", body: "Pick a single piece, such as a brass lamp, a terracotta vase or a handwoven wall hanging, and give it space.", p: find("Terracotta vase", "handmade terracotta vase home decor") },
      { title: "5. Layered light", body: "Use two or three warm lamps at different heights instead of one ceiling light.", p: pick("Warm table lamp") },
    ],
    notes: [
      { title: "What to leave alone", body: ["Don't rebuild a kitchen or buy a big sofa for a trend. Keep the expensive things plain and change the small ones."] },
    ],
  },
  {
    slug: "linen-vs-cotton-summer", topic: "Fashion", pin: "pin-6-linen-cotton",
    title: "Linen or cotton: what to wear in Indian summers",
    desc: "How linen, cotton and blends feel in heat and humidity, how to read a fabric label, and which to buy first.",
    lede: "Both work. Linen dries faster and creases more. Cotton is softer from day one and easier to look after.",
    photo: { id: "photo-1646282998141-8e038879b7c8", alt: "Woven textile wall hanging with a diamond pattern and blue fringe", by: "Alexandra Tran" },
    top: { title: "A plain cotton kurta or shirt", body: "Start with cotton if you want one thing you can wash often, iron easily and wear anywhere.", p: pick("Cotton straight kurta") },
    steps: [
      { title: "Choose linen for sticky days", body: "Linen is a crisp fibre that tends to sit away from the skin. It takes in moisture and dries quickly, so it feels fresher in humid weather. It gets softer with washing.", skip: "Skip it if creases bother you. Linen always creases.", p: pick("Pure linen shirt") },
      { title: "Choose cotton for daily wear", body: "Look for lighter weaves such as cambric, voile or mulmul. Heavy cotton holds sweat and dries slowly.", skip: "Skip thick twill and denim in peak summer.", p: pick("Cotton straight kurta") },
      { title: "Read the label before the price", body: "Listings use linen loosely. Cotton linen, linen blend and linen-look can contain little or no linen. Find the material line and look for a percentage." },
    ],
    notes: [
      { title: "Fit matters as much as fabric", body: ["A looser cut lets air move, so a relaxed cotton shirt can feel cooler than a tight linen one. Check the garment's chest measurement, not just S, M or L."] },
      { title: "Make it last", body: ["Wash linen in cool water, skip the hot dryer and iron it slightly damp. Expect some shrinkage in the first wash unless the label says pre-shrunk."] },
    ],
  },
  {
    slug: "first-leather-shoes", topic: "Footwear", pin: "pin-7-leather-shoes",
    title: "Your first leather shoes: what to check before you buy",
    desc: "How to tell leather from leather-look, why a derby is an easy first pair, how they should fit, and how to make them last.",
    lede: "Buy one simple pair that fits, then look after it. That beats three pairs that crack.",
    photo: { id: "photo-1548764703-22c55cbd8210", alt: "Pair of brown leather derby shoes on a white table", by: "Cassidy Mills" },
    top: { title: "A plain leather derby", body: "Open lacing adjusts to more foot shapes than an oxford, and a plain toe works with trousers or dark jeans.", p: pick("Leather derby shoes") },
    steps: [
      { title: "Check the upper material", body: "The listing should say leather for the upper. PU, faux and leather-look are synthetic. They can look good, but they tend to crack or peel instead of ageing.", skip: "Synthetic is fine if you'll wear them a few times a year." },
      { title: "Get the fit right", body: "Try them on late in the day, when feet are a little larger, and wear the socks you'll use. Your toes should move, and your heel should lift only slightly.", skip: "Don't count on a tight pair stretching in length. Leather eases mostly in width." },
      { title: "Buy shoe trees with the shoes", body: "They keep the shape and help the shoes dry. Rest a pair for a day between wears.", p: pick("Cedar shoe trees") },
    ],
    notes: [
      { title: "Black or brown?", body: ["Pick black if you need them for interviews, formal offices or weddings with a dark suit. Pick brown if you mostly wear blue, grey or beige."] },
      { title: "In the monsoon", body: ["Stuff wet shoes with newspaper and let them dry away from sun and heaters. Fast heat stiffens leather. Condition them once they're dry."] },
    ],
  },
  {
    slug: "how-to-check-925-silver", topic: "Jewellery", pin: "pin-8-silver",
    title: "How to check 925 silver before you buy",
    desc: "What 925 means, how BIS hallmarking and the HUID code work for silver in India, and how to stop silver tarnishing.",
    lede: "A 925 stamp is a claim by the maker. A BIS hallmark with a HUID code is something you can look up.",
    photo: { id: "photo-1588444650733-d0767b753fc8", alt: "Pair of round stud earrings set with clear stones", by: "Sabrianna", page: "https://unsplash.com/photos/silver-and-diamond-studded-ring-Lqfqsij4EvQ" },
    top: { title: "Simple 925 studs", body: "Small, wearable daily and a sensible first piece while you find out what your skin and style like.", p: pick("Sterling silver studs") },
    steps: [
      { title: "Know what 925 means", body: "It means 92.5% silver. The rest is another metal, usually copper, added for strength. Pure silver is too soft for most daily jewellery." },
      { title: "Look for the BIS hallmark and HUID", body: "Hallmarking silver is voluntary in India, so plenty of real silver has no BIS mark. If a piece is hallmarked, it should carry a six-character HUID code. Enter it in the BIS CARE app to see the purity and the item type." },
      { title: "Separate stamped from hallmarked", body: "Sellers often write 925 hallmark when they mean a 925 stamp or their own certificate. If it matters to you, ask whether the piece has a BIS HUID before ordering.", skip: "For low-cost studs, a known brand and an easy return policy may be enough." },
    ],
    notes: [
      { title: "Keep it bright", body: ["Silver darkens as it reacts with the air. Keep it in a closed pouch, put it on after perfume, and wipe it with a soft cloth.", "Darkening doesn't mean the silver is fake."] },
      { title: "If you have sensitive skin", body: ["Ask the seller whether the alloy and any plating are nickel-free. If a piece causes itching or a rash, stop wearing it."] },
    ],
  },
  {
    slug: "buying-handmade-mugs", topic: "Ceramics", pin: "pin-9-mugs",
    title: "Handmade mugs: 5 things to check before you buy",
    desc: "How to pick a stoneware mug you'll use every day: size, handle, glaze, care and what counts as a flaw.",
    lede: "A good mug is one you reach for without thinking. Size and handle decide that more than colour does.",
    photo: { id: "photo-1597696929736-6d13bed8e6a8", alt: "Row of ceramic vases in cream, brown and speckled glazes", by: "Chloe Bolton" },
    top: { title: "A pair of 320 ml stoneware mugs", body: "Big enough for coffee with milk, small enough that tea stays hot to the end.", p: pick("Stoneware mugs") },
    steps: [
      { title: "1. Size", body: "Around 150 ml suits chai, 250 ml suits a regular coffee and 300 ml or more suits milky drinks. Measure a cup you already like." },
      { title: "2. Handle", body: "Check the photos for finger room. Two or three fingers should fit without touching the hot wall." },
      { title: "3. Glaze", body: "The inside and rim should be fully glazed and listed as food-safe. Keep decorative pieces for display." },
      { title: "4. Care", body: "Microwave-safe and dishwasher-safe are separate claims, so look for both. Avoid metallic trims in the microwave." },
      { title: "5. Variation", body: "Small differences in colour and shape are normal in handmade work. Cracks, chips and a wobbling base are not.", skip: "Want a perfectly matched set? Buy factory-made." },
    ],
    notes: [{ title: "Avoid sudden temperature changes", body: ["Don't take a mug from the fridge to boiling water. Quick changes can crack ceramic, even good stoneware."] }],
  },
  {
    slug: "light-a-rented-flat", topic: "Interiors", pin: "pin-10-rented-flat",
    title: "How to light a rented flat without drilling",
    desc: "Make a rented room feel warm with plug-in lamps, the right bulbs and no holes in the wall.",
    lede: "Most rented flats have one bright ceiling light. The fix is two or three low, warm lights in the corners.",
    photo: { id: "photo-1641232458416-feace752b346", alt: "Living room at night lit by a floor lamp and string lights", by: "Joao Macedo", page: "https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-flat-screen-tv-0DcJc1RexJk" },
    top: { title: "One warm table lamp", body: "Put it in the darkest corner you can see from the sofa, and leave the ceiling light off for an evening.", p: pick("Warm table lamp") },
    steps: [
      { title: "Start with a table lamp", body: "Place it so the shade sits around eye level when you're seated. That hides the bulb and spreads light where you are.", p: pick("Warm table lamp") },
      { title: "Add a plug-in floor lamp", body: "Use it behind a chair or sofa. It gives height without a ceiling fitting, and it moves out with you.", skip: "Skip it in a very small room. A second table lamp takes less space.", p: find("Plug-in floor lamp", "floor lamp living room corner warm") },
      { title: "Change the bulbs", body: "Use 2700K to 3000K for evenings and around 4000K for a desk or kitchen. Check the base first: many Indian ceiling holders are B22, while many lamps use E27.", p: find("Warm white LED bulbs", "warm white LED bulb 2700K E27") },
    ],
    notes: [
      { title: "Three spots that work", body: ["Beside the sofa, on a shelf or console across the room, and near the bed. Lights at different heights make a room feel deeper."] },
      { title: "Keep it safe", body: ["Don't run cables under rugs or chain extension boards. Stay within the wattage printed on the lamp holder.", "Test adhesive hooks somewhere hidden first. They can pull paint off when you leave."] },
    ],
  },
  {
    slug: "measure-before-buying-furniture", topic: "Furniture", pin: "pin-11-measure",
    title: "Measure these 4 things before you buy furniture",
    desc: "The wall, the walkway, the doorway and the lift: a 15-minute check that stops a sofa getting stuck on the stairs.",
    lede: "Most furniture mistakes are size mistakes. Fifteen minutes with a tape prevents nearly all of them.",
    photo: { id: "photo-1719244393382-accf59c07fb2", alt: "Metal tape measure on a wooden surface, in black and white", by: "Mark Owen Wilkinson Hughes", page: "https://unsplash.com/photos/a-measuring-tape-is-on-a-wooden-surface-rd_wY8nYofk" },
    top: { title: "A 5 m steel tape is enough", body: "You don't need anything fancy for one room. Borrow one if you can.", p: find("5 m steel measuring tape", "5m steel measuring tape") },
    steps: [
      { title: "1. The wall", body: "Measure the length and note sockets, switches and window sills. Leave some space at each end so the piece doesn't look wedged in." },
      { title: "2. The walkway", body: "Aim for about 75 to 90 cm where people walk through, and about 40 to 45 cm between a sofa and coffee table." },
      { title: "3. The doorway", body: "Measure the clear opening with the door fully open. Compare it with the item's smallest two dimensions, including packaging." },
      { title: "4. The lift and stairs", body: "Measure the lift door, the depth inside and the tightest stair landing. This is the one people forget." },
      { title: "Then tape it on the floor", body: "Mark the footprint with masking tape and live with it for a day. Open every door and drawer nearby.", p: find("Masking tape", "masking tape 1 inch") },
    ],
    notes: [
      { title: "When a laser measure helps", body: ["It's worth it if you're measuring several rooms or often work alone."] },
      { title: "An easy first piece", body: ["A small side table is hard to get wrong and moves between rooms. Ours in the picks is solid sheesham, and its size is in the listing."] },
    ],
  },
  {
    slug: "first-design-books", topic: "Books", pin: "pin-12-books",
    title: "Teaching yourself design? Read these 3 books first",
    desc: "Three design books for self-taught designers, the order to read them in, and what to do after each one.",
    lede: "One on thinking, one on colour, one on layout. Read them in that order, and make something after each.",
    photo: { id: "photo-1630852722069-7062272a0f8a", alt: "Stack of design books including The Design of Everyday Things", by: "Karl Solano", page: "https://unsplash.com/photos/books-on-black-wooden-shelf-wPkyFDbDs5Y" },
    top: { title: "The Design of Everyday Things", body: "If you read only one, read this. It's about people, so it helps whatever you design.", p: pick("The Design of Everyday Things") },
    steps: [
      { title: "1. The Design of Everyday Things", body: "Don Norman explains why some objects are obvious to use and others aren't. Afterwards, pick one annoying object at home and sketch a better version.", p: pick("The Design of Everyday Things") },
      { title: "2. Interaction of Color", body: "Josef Albers teaches colour through exercises. Afterwards, put one colour on two backgrounds and make it look like two colours.", skip: "Skip black-and-white e-readers. You need the plates in colour.", p: pick("Interaction of Color") },
      { title: "3. Grid Systems in Graphic Design", body: "Josef Müller-Brockmann shows how to build a layout on a grid. Afterwards, redo one page of a magazine on a grid of your own.", skip: "This is the expensive one. Look in a college or city library first.", p: pick("Grid Systems in Graphic Design") },
    ],
    notes: [{ title: "Spend less", body: ["Try a library, a used copy or a sample chapter before buying. One book you finish is worth more than three on a shelf."] }],
  },
];

export const GUIDE_INDEX = [
  ...GUIDES.map(({ slug, topic, title, photo }) => ({ slug, topic, title, img: photo?.id })),
  { slug: "design-student-desk", topic: "Desk", title: "Desk setup for design students: what to buy first", img: "photo-1617850332221-2c039479d407" },
];
