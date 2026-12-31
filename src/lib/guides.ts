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
    slug: "sankranti-office-wear", topic: "Sankranti at office", pin: "https://images.unsplash.com/photo-1759840278862-ef629e9b0f64?auto=format&fit=crop&crop=faces&w=1000&h=1500&q=80",
    title: "What to wear to office for Sankranti and Pongal: 12 ethnic outfits",
    desc: "12 ethnic outfits for a Sankranti or Pongal celebration at office: sarees, kurta sets and Nehru jackets for women and men, with shoes and accessories.",
    lede: "Sarees, kurta sets and jackets you can work in all day. Eight for women, four for men, each with shoes and accessories.",
    photo: { id: "photo-1761393382562-8ad78afa1179", alt: "Two women in white embroidered kurtas with colleagues in ethnic clothes inside an office", by: "Skytech Aviation" },
    top: { title: "A kurta set with a dupatta", body: "It suits almost every office and age, and you can wear it again on normal days.", p: find("Kurta set with dupatta", "women straight kurta pant dupatta set festive cotton") },
    steps: [
      { title: "Order by 8 January", body: "That leaves time to change the size or see a tailor. Check the delivery date for your pin code before you pay." },
      { title: "Sit in it at home first", body: "Sit at a table for ten minutes and lift your arms. If you keep fixing it, choose something else." },
      { title: "Keep a small kit in your bag", body: "Safety pins, saree pins, two bindis and flat shoes for the way home.", p: find("Saree pins and safety pins", "saree pins safety pins set women") },
      { title: "Leave the noisy jewellery at home", body: "Anklets with bells and big stacks of bangles get tiring in meetings. One pair of good earrings is enough." },
    ],
    notes: [
      { title: "Colour ideas for the whole team", body: ["Yellow and green: most people already have one of these.", "White and gold: easy for men, and looks neat in a group photo.", "Any bright colour, no black: simple to explain in one message."] },
      { title: "Which day?", body: ["Sankranti is on Friday, 15 January 2027. If your office is closed that day, the celebration may be earlier in the week, so ask before you order."] },
    ],
  },
  {
    slug: "ethnic-outfits-2027", topic: "Ethnic wear", pin: "https://images.unsplash.com/photo-1638457130797-ce36c8dbe3dd?auto=format&fit=crop&crop=faces&w=1000&h=1500&q=80",
    title: "Ethnic outfits for 2027: 10 full looks with accessories",
    desc: "10 complete Indian ethnic outfits for 2027: sarees, Anarkalis, a jacket lehenga and a sherwani, each with matching jewellery, bag and shoes.",
    lede: "Sarees, Anarkalis, a lehenga and one for men. Each comes with the jewellery, bag and shoes to go with it.",
    photo: { id: "photo-1638457130797-ce36c8dbe3dd", alt: "Woman in a mauve lehenga with a long embroidered jacket top", by: "Bulbul Ahmed" },
    top: { title: "Gold chandbalis", body: "They go with most of the outfits here, from a silk saree to a printed Anarkali.", p: { name: "I Jewels matt gold chandbalis", query: "matt gold chandbali earrings", url: "https://www.amazon.in/dp/B09PY1BDX8", product: "I Jewels matt gold chandbalis", why: "", check: "" } },
    steps: [
      { title: "Choose gold or silver first", body: "Keep the earrings, bangles and bag in the same metal colour. It's the easiest way to look put together." },
      { title: "Use what you have", body: "Most homes already have bangles, a maang tikka or a potli bag. Buy only what is missing." },
      { title: "Check the blouse", body: "Many sarees come with unstitched blouse cloth. Allow a week for a tailor, or buy a ready-made one." },
    ],
    notes: [
      { title: "Where the trends come from", body: ["Pantone named the blue-green Aqua Splash as its colour for 2027. The shapes, such as jacket lehengas and palazzo sets, come from what Indian ethnic wear shops expect to sell in 2027. They're forecasts, so buy what suits you."] },
    ],
  },
  {
    slug: "wedding-guest-outfits", topic: "Wedding", pin: "pin-20-wedding",
    title: "What to wear to an Indian wedding: 22 outfits and accessories",
    desc: "22 Indian wedding ideas with photos: haldi, mehndi and wedding day outfits, jewellery, potli bags, shoes and watches, with links to shop.",
    lede: "Match the outfit to the event. Wear old cotton for haldi, something comfortable for mehndi, and your best clothes for the wedding.",
    photo: { id: "photo-1779475559689-a19f9c339352", alt: "Couple in a lavender lehenga and a navy kurta", by: "Jose Nicdao" },
    top: { title: "A light lehenga or kurta set", body: "Easier than a heavy one. You can repeat it with a different dupatta.", p: find("Light lehenga set", "light weight lehenga choli wedding guest") },
    steps: [
      { title: "1. Ask about the dress code", body: "Many families choose a colour for each event. Ask before you order." },
      { title: "2. Start with the longest event", body: "Choose the most comfortable outfit for the day you'll stand the most." },
      { title: "3. Repeat smartly", body: "One plain kurta with two dupattas or jackets covers two events." },
    ],
    notes: [
      { title: "Order early", body: ["Blouses and sherwanis often need altering. Check the delivery date for your pin code and allow a week for a tailor."] },
    ],
  },
  {
    slug: "birthday-outfits", topic: "Birthday", pin: "pin-21-birthday",
    title: "Birthday outfit ideas: 20 looks and accessories",
    desc: "20 birthday ideas with photos: dresses, gowns, blazers for men, jewellery, heels, watches and gifts, with links to shop.",
    lede: "Dinner, a club and a party at home all need different clothes. Start with where you're going.",
    photo: { id: "photo-1765870974143-8b2b6264c712", alt: "Woman in a silver sequin dress", by: "FOTOGRAFÍA EDITORIAL" },
    top: { title: "A plain dress in a strong colour", body: "Red, green or black looks good in photos and works again later.", p: find("Party dress", "women party dress midi solid colour") },
    steps: [
      { title: "1. Check the place", body: "Long gowns suit hotels. For a house party, choose something you can sit on the floor in." },
      { title: "2. Choose one bold thing", body: "Sequins, colour or a slit. Not all three." },
      { title: "3. Do a phone photo test", body: "Take one photo with flash the night before. Some fabrics turn see-through." },
    ],
    notes: [
      { title: "Sizing", body: ["Use the size chart in the listing, not your usual size. Read what reviewers say about the fit."] },
    ],
  },
  {
    slug: "gen-z-outfits", topic: "Gen Z", pin: "pin-22-gen-z",
    title: "Gen Z outfit ideas: 18 looks and accessories",
    desc: "18 Gen Z ideas with photos: baggy jeans, wide trousers, totes, sunglasses, chains and headphones, with links to shop.",
    lede: "Mostly loose jeans and trousers, with bags, chains and shoes to go with them.",
    photo: { id: "photo-1610241532145-96771e5088e8", alt: "Person in wide blue jeans and a black top", by: "Happy Face Emoji" },
    top: { title: "One pair of wide jeans", body: "They work with every top on this page.", p: find("Wide leg jeans", "women wide leg baggy jeans high waist") },
    steps: [
      { title: "1. Balance the shape", body: "Loose below, shorter or tucked on top. Or the other way round." },
      { title: "2. Keep two things plain", body: "If the top is bright, wear plain jeans and shoes." },
      { title: "3. Try second-hand first", body: "Older denim is often thicker. Check family cupboards too." },
    ],
    notes: [
      { title: "Before you buy jeans", body: ["Measure a pair that fits you: waist, rise and inside leg. Compare those with the listing."] },
    ],
  },
  {
    slug: "gen-alpha-kids-outfits", topic: "Gen Alpha", pin: "pin-23-gen-alpha",
    title: "Gen Alpha outfits: kids' clothes, shoes and accessories",
    desc: "14 clothing ideas for Gen Alpha kids: everyday cotton, party outfits, easy shoes, watches and hair clips, with links to shop.",
    lede: "For parents. Clothes that kids can move in and will agree to wear.",
    photo: { id: "photo-1625666234464-69fe1e5c44cc", alt: "Row of plain coloured tops on hangers", by: "Joshua Thomas" },
    top: { title: "Plain cotton tops in colours they pick", body: "You'll wash them most, so buy these first.", p: find("Kids cotton tops", "kids cotton t shirts pack of 5") },
    steps: [
      { title: "1. Buy by height", body: "Age labels vary a lot between brands. Height and chest are safer." },
      { title: "2. Feel the inside", body: "Look for soft seams, no scratchy net and no tight elastic." },
      { title: "3. Let them choose between two", body: "Pick two you're happy with, and let them decide." },
    ],
    notes: [
      { title: "Safety", body: ["For small children, avoid long cords at the neck and loose buttons or beads they could swallow."] },
    ],
  },
  {
    slug: "small-home-decor-ideas", topic: "Home", pin: "pin-19-home-ideas",
    title: "Home decor ideas for Indian flats: 35 small changes",
    desc: "35 home decor ideas with photos for Indian flats: warm lamps, cushions, balcony seating, wall frames, plants, vases and Indian craft, with links to shop.",
    lede: "You don't need to renovate. A lamp, new cushion covers or a few frames can change a room in a weekend.",
    photo: { id: "photo-1721510275545-5e5163f17bf0", alt: "Sofa with striped and woven cushions, a knitted throw and a lit candle", by: "ry" },
    top: { title: "One warm lamp", body: "Put it in the darkest corner of the room you use most.", p: find("Warm bedside lamp", "ceramic table lamp fabric shade warm light bedroom") },
    steps: [
      { title: "1. Fix the light", body: "Add one or two lamps at different heights and use the ceiling light less in the evening." },
      { title: "2. Add texture", body: "Two cushions and a throw on a plain sofa. Keep to three colours." },
      { title: "3. Fill one wall", body: "A row of three prints or a small grid of frames. Leave the other walls calm." },
      { title: "4. Add a plant", body: "A plant near a window, or a few stems in a vase." },
    ],
    notes: [
      { title: "Renting?", body: ["Ask before you drill. Leaning frames, floor lamps and plant stands need no holes."] },
      { title: "Check before you pay", body: ["Read the size in centimetres and compare it with something at home. Photos often make small items look big. See if the bulb or cushion filling is included."] },
    ],
  },
  {
    slug: "sankranti-outfits", topic: "Festive", pin: "pin-15-sankranti",
    title: "What to wear for Sankranti and Pongal: 138 festive ideas",
    desc: "138 Sankranti and Pongal ideas with photos: sarees, half sarees, blouse designs, Anarkalis, kurta sets, jhumkas, necklaces, juttis, men's kurtas and house decoration, plus fabrics that stay comfortable.",
    lede: "Pick one good fabric and one bright colour. You'll be up early, near a fire, in the kitchen and on the terrace, so comfort counts.",
    photo: { id: "photo-1717585679395-bbe39b5fb6bc", alt: "Folded silk sarees in lime, magenta and red with gold woven patterns and tassels", by: "Jainica Dhingra", page: "https://unsplash.com/photos/udCX1mvNFos" },
    top: { title: "A cotton-silk saree", body: "It has a soft festive sheen, weighs less than heavy silk and is easier to manage through a long day.", p: find("Cotton silk saree", "cotton silk saree zari border women festive") },
    steps: [
      { title: "For the main morning", body: "A cotton-silk or Mangalagiri saree, or a half saree for younger women. Try yellow, green or red with a contrast border.", p: find("Mangalagiri saree", "mangalagiri cotton saree zari border") },
      { title: "For men", body: "A plain kurta with a cotton veshti or pancha, or straight trousers if you'd rather not manage a drape. Off-white with a coloured border always works.", p: find("Veshti and kurta", "men cotton dhoti veshti with kurta set festive") },
      { title: "For kids", body: "Soft cotton pattu-style sets with elastic waists. Skip scratchy zari against the skin.", p: find("Kids festive set", "kids cotton pattu pavadai dhoti set festive") },
      { title: "For the terrace and kites", body: "Change into a cotton kurta and flat shoes. Keep long dupattas tucked in on the roof.", p: pick("Cotton straight kurta") },
    ],
    notes: [
      { title: "Near the Bhogi fire", body: ["Wear cotton and tie loose ends back. Synthetic fabrics such as polyester and nylon can melt when they catch a spark, so keep them away from the fire."] },
      { title: "Order in time", body: ["Check the delivery date for your pin code before you pay. Sarees may need a blouse stitched, so allow several extra days."] },
    ],
  },
  {
    slug: "handloom-or-powerloom", topic: "Textiles", pin: "pin-16-handloom",
    title: "Handloom or powerloom? How to tell before you pay",
    desc: "How to check a handloom saree or fabric: the Handloom Mark label, its QR code, the back of the cloth and the questions to ask.",
    lede: "No single sign proves it. Check the label first, then look for two or three signs together.",
    photo: { id: "photo-1597371140946-cfd3dd5a76b9", alt: "Hands working white threads on a wooden loom", by: "Chris Chow", page: "https://unsplash.com/photos/OQ1LDghuOEk" },
    top: { title: "Start small with a cotton throw", body: "It's a low-cost way to learn how a loose handwoven cloth feels. Ask the seller about its label if handloom matters to you.", p: pick("Handloom cotton throw") },
    steps: [
      { title: "1. Look for the Handloom Mark", body: "It's the government's label for cloth woven by hand in India. Labels carry a QR code that traces back to the producer, so scan it instead of just looking for the logo." },
      { title: "2. Turn it over", body: "Compare the front and back. Hand weaving often shows small irregularities. Perfectly even repeats across the whole piece point to a machine." },
      { title: "3. Check the edges", body: "Look closely along the border. Tiny, regular pinholes can come from the tool that holds cloth taut on a loom. Treat this as a hint, not proof." },
      { title: "4. Ask three questions", body: "Where was it woven? Who wove it, or which society? Does it carry a Handloom Mark? A seller who knows will answer quickly.", p: find("Handloom saree", "handloom mark cotton saree") },
    ],
    notes: [
      { title: "Handmade isn't the same as handloom", body: ["A machine-woven cloth can be block printed or embroidered by hand. That's real craft too, but it isn't handloom."] },
      { title: "Powerloom isn't bad", body: ["It's cheaper and fine for daily use. The problem is only paying a handloom price for it."] },
    ],
  },
  {
    slug: "architecture-student-kit", topic: "Architecture", pin: "pin-17-architecture-kit",
    title: "Architecture student kit: what to buy in first year",
    desc: "A short first-year architecture kit: scale ruler, pens, sketchbook and measuring tools, plus what to wait on.",
    lede: "Wait for your college's list before you buy the big items. These are the small ones you'll use almost anywhere.",
    photo: { id: "photo-1503387837-b154d5074bd2", alt: "Person drawing on a large plan with a scale ruler beside them", by: "Daniel McCullough", page: "https://unsplash.com/photos/-FPFq_trr2Y" },
    top: { title: "A triangular scale ruler", body: "You'll read and draw plans at 1:50 and 1:100 all year. A plastic one is enough to start.", p: pick("Triangular scale ruler") },
    steps: [
      { title: "1. Scale ruler", body: "Check that it's metric and has the scales your tutors use. Don't cut along it, because nicks ruin the edge.", p: pick("Triangular scale ruler") },
      { title: "2. Fineliners", body: "Heavier lines for walls that are cut through, medium for edges, thin for texture and dimensions.", p: pick("Fineliner set") },
      { title: "3. A sketchbook you'll carry", body: "A5 fits in any bag. Draw one real building a week and note its measurements.", p: pick("Dot grid sketchbook") },
      { title: "4. A tape measure", body: "A 5 m steel tape covers most rooms. Measure your own room first and draw it to scale.", p: find("5 m steel measuring tape", "5m steel measuring tape") },
    ],
    notes: [
      { title: "What can wait", body: ["A laser measure, a large drafting board and expensive markers. Ask seniors what they really used, and buy second-hand where you can."] },
      { title: "Cutting models safely", body: ["Use a metal ruler, a cutting mat and a sharp blade. Several light cuts are safer than one hard one."] },
    ],
  },
  {
    slug: "gifts-for-designers", topic: "Gifts", pin: "pin-18-gifts",
    title: "Gifts for designers: 6 ideas they'll really use",
    desc: "Useful gifts for designers, architects and creative friends, from small stationery to a good lamp.",
    lede: "Designers have strong opinions about objects. Go for useful, plain and well made, and avoid anything with a slogan.",
    photo: { id: "photo-1702066054572-08bfd519f1d2", alt: "Gift wrapped in brown paper with a green sprig on top", by: "Fiona Murray-deGraaff", page: "https://unsplash.com/photos/eMqEsBs1eb4" },
    top: { title: "A sketchbook and fineliners together", body: "It suits almost any designer, it gets used up, and nobody minds having a spare.", p: pick("Dot grid sketchbook") },
    steps: [
      { title: "1. For the one who sketches", body: "A set of black pigment fineliners in several widths.", p: pick("Fineliner set") },
      { title: "2. For the one who's curious", body: "The Design of Everyday Things. Ask first if they already own it, because many do.", p: pick("The Design of Everyday Things") },
      { title: "3. For the colour person", body: "Interaction of Color by Josef Albers. It's a book to keep on a desk.", p: pick("Interaction of Color") },
      { title: "4. For long evenings", body: "A warm table lamp that makes a work corner feel less like an office.", p: pick("Warm table lamp") },
      { title: "5. For tea breaks", body: "A pair of stoneware mugs, slightly different from each other.", p: pick("Stoneware mugs") },
      { title: "6. For the interiors person", body: "A laser measure. It's a tool many put off buying for themselves.", p: pick("Laser distance measurer") },
    ],
    notes: [{ title: "Wrap it simply", body: ["Brown paper, cotton string and a handwritten note. Leave the bill or a gift receipt inside so they can exchange it."] }],
  },
  {
    slug: "indian-fashion-trends-2027", topic: "New for 2027", pin: "pin-13-fashion-2027",
    title: "Indian fashion trends 2027: 5 looks to try",
    desc: "The colours and shapes forecast for 2027 in India, how to wear each one, and the easy version to try first.",
    lede: "Forecasts for 2027 point to clear blues, bright accents, visible handwork and easier shapes.",
    photo: { id: "photo-1773439878067-4cdadc0b1124", alt: "Woman in a deep blue embroidered kurta with a tan dupatta", by: "Muneeb Malhotra", page: "https://unsplash.com/photos/woman-in-a-blue-embroidered-dress-with-a-tan-shawl-ILBuhtseoyA" },
    top: { title: "One blue kurta set", body: "Blue suits work, festivals and weddings, and you'll still wear it after the trend passes.", p: find("Blue embroidered kurta set", "women blue embroidered cotton kurta set with dupatta") },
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
    lede: "Earthy colours, rounded shapes and Indian craft. You can try all of them with small things.",
    photo: { id: "photo-1693578616322-c8abe6c7393d", alt: "Living room with a pale sofa, round dark wood table, globe floor lamp and plant", by: "Sherzod Gulomov", page: "https://unsplash.com/photos/a-living-room-with-a-couch-chair-and-table-P0q_HK_-GGM" },
    top: { title: "Two earthy cushion covers and a throw", body: "It costs little and you see the difference at once. Try terracotta, olive or caramel on a plain sofa.", p: pick("Handloom cotton throw") },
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
    top: { title: "A plain cotton kurta or shirt", body: "Cotton is easy to wash and iron, and you can wear it anywhere.", p: pick("Cotton straight kurta") },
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
    lede: "Buy one simple pair that fits, and look after it. It will last longer than three cheap pairs.",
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
    lede: "Check the size and the handle first. Colour comes after that.",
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
    lede: "One is about how things work, one about colour and one about layout. Read them in that order.",
    photo: { id: "photo-1630852722069-7062272a0f8a", alt: "Stack of design books including The Design of Everyday Things", by: "Karl Solano", page: "https://unsplash.com/photos/books-on-black-wooden-shelf-wPkyFDbDs5Y" },
    top: { title: "The Design of Everyday Things", body: "It's about people, so it helps whatever you design.", p: pick("The Design of Everyday Things") },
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
