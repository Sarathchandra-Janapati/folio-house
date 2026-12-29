import type { Pick } from "./picks";

// Shoppable looks for a guide. Photos are inspiration (Unsplash License), not the linked products.
export type Look = { id: string; by: string; alt: string; title: string; note: string; p: Pick };
export type LookGroup = { title: string; search: string; intro: string; looks: Look[] };

export const LOOKS: Record<string, LookGroup[]> = {
  "sankranti-outfits": [
    {
      title: "Sarees",
      search: "cotton silk sarees",
      intro: "Pick the colour first. Yellow, green and red are easy festive choices, and a contrast border does the rest.",
      looks: [
        { id: "1597897569252-9df44c7de0db", by: "Chandrakant Sontakke", alt: "Woman in a mustard yellow saree with a red border, hands folded", title: "Turmeric yellow with a red border", note: "The most festive colour of the season. Wear it for the morning puja.", p: { name: "Turmeric yellow with a red border", query: "yellow cotton silk saree red border women", why: "", check: "" } },
        { id: "1610189012906-4c0aa9b9781e", by: "Bulbul Ahmed", alt: "Woman seated in a navy saree with a wide zari border", title: "Navy with a zari border", note: "A calmer choice that still looks dressed up. Good for evenings.", p: { name: "Navy with a zari border", query: "navy blue mangalagiri cotton saree zari border", url: "https://www.amazon.in/dp/B0FCZNVG1H", product: "Bharat Satika Mangalagiri cotton, navy", why: "", check: "" } },
        { id: "1614940685083-c5409b57da6e", by: "Sanjeev Nagaraj", alt: "Smiling woman in a rust orange saree on a terrace", title: "Rust orange", note: "Warm in daylight, and it hides turmeric and kumkum marks better than pastels.", p: { name: "Rust orange", query: "orange rust gadwal cotton silk saree women", why: "", check: "" } },
        { id: "1617627143750-d86bc21e42bb", by: "Sabesh Photography LTD", alt: "Woman in a red checked saree with a bright pink blouse", title: "Red checks with a pink blouse", note: "A bold blouse makes a saree you already own feel new.", p: { name: "Red checks with a pink blouse", query: "red checked cotton silk saree pink blouse women", why: "", check: "" } },
        { id: "1641699862936-be9f49b1c38d", by: "Bella Pon Fruitsia", alt: "Woman in a purple and gold saree with layered necklaces", title: "Purple and gold", note: "For the big family lunch. Keep the jewellery to one strong necklace.", p: { name: "Purple and gold", query: "purple kanjivaram style silk saree gold border", why: "", check: "" } },
        { id: "1609748340041-f5d61e061ebc", by: "Bulbul Ahmed", alt: "Woman in a pale green saree with an olive blouse", title: "Pale green", note: "Soft and light. Choose a thin border so it stays easy to drape.", p: { name: "Pale green", query: "pastel green cotton silk saree women", why: "", check: "" } },
        { id: "1692992193981-d3d92fabd9cb", by: "Horitoki Ltd", alt: "Woman in a blue and orange printed saree outdoors", title: "Blue with a bright border", note: "A lighter cotton saree for cooking, visitors and rangoli.", p: { name: "Blue with a bright border", query: "blue mangalagiri cotton saree", url: "https://www.amazon.in/dp/B0F88GLMB5", product: "NB Cotton World Mangalagiri, sky blue and pink", why: "", check: "" } },
        { id: "1618901185975-d59f7091bcfe", by: "inesh thamotharampillai", alt: "Woman in a plain red saree sitting on temple steps", title: "Plain red", note: "One solid colour photographs well and suits every age.", p: { name: "Plain red", query: "plain red cotton saree zari border women", why: "", check: "" } },
        { id: "1727430228383-aa1fb59db8bf", by: "shades by 43", alt: "Woman in a peach and rose silk saree by the sea", title: "Peach and rose", note: "Gentle colours for daytime, with a deeper border to frame them.", p: { name: "Peach and rose", query: "peach pink kanjivaram style cotton silk saree", url: "https://www.amazon.in/dp/B09PBDZWPM", product: "Avantika Fashion cotton silk, cream and pink", why: "", check: "" } },
        { id: "1610030469983-98e550d6193c", by: "Bulbul Ahmed", alt: "Woman in a deep purple saree with a black velvet blouse", title: "Dark saree, velvet blouse", note: "For the evening, once the cooking is done.", p: { name: "Dark saree, velvet blouse", query: "velvet blouse women ready to wear saree black", why: "", check: "" } },
        { id: "1778148046667-ec1b619d5064", by: "Dhruv vishwakarma", alt: "Woman in a light orange saree with one arm raised", title: "Light and easy to move in", note: "If you'll be on the terrace, go for a soft, light fabric and a pinned pallu.", p: { name: "Light and easy to move in", query: "lightweight soft cotton saree orange women", why: "", check: "" } },
        { id: "1770838447151-05a876cdee3d", by: "Mehedi Hasan", alt: "Smiling woman in a dark green saree with orange flower earrings", title: "Deep green with marigold colours", note: "Green and orange together feel like harvest season. Real flowers finish it.", p: { name: "Deep green with marigold colours", query: "green cotton silk saree women", url: "https://www.amazon.in/dp/B0DK1P7F5W", product: "Banarasee silk cotton saree, deep green", why: "", check: "" } },
        { id: "1610189337543-1c5d8e64f574", by: "Bulbul Ahmed", alt: "Woman in a red saree with a yellow pallu", title: "Red with a yellow pallu", note: "A contrast pallu does the decorating, so keep the blouse plain.", p: { name: "Red with a yellow pallu", query: "red yellow contrast pallu saree", why: "", check: "" } },
        { id: "1609748341932-f0206c09412b", by: "Bulbul Ahmed", alt: "Woman in a cream saree shading into green and yellow", title: "Cream, green and yellow", note: "Three festival colours in one light drape.", p: { name: "Cream, green and yellow", query: "cream green yellow silk saree", why: "", check: "" } },
        { id: "1615555896813-401d84a0d737", by: "Sabesh Photography LTD", alt: "Woman in a pale grey saree with a yellow border and silver jewellery", title: "Soft grey with a yellow border", note: "Goes well with silver jewellery instead of gold.", p: { name: "Soft grey with a yellow border", query: "grey yellow border cotton saree", why: "", check: "" } },
        { id: "1659293554631-d7a38642c5e3", by: "Adesh Bankar", alt: "Smiling woman in a cream saree with a thin gold border", title: "Cream with a thin gold border", note: "Simple and cool. Add flowers in your hair and one gold chain.", p: { name: "Cream with a thin gold border", query: "off white gold border cotton saree", why: "", check: "" } },
        { id: "1716504628105-bd76d91e85f2", by: "Ricky Shirke", alt: "Woman in a gold saree with a red embroidered blouse", title: "Gold saree, red work blouse", note: "If you're getting one blouse stitched, make it a red one with work on the sleeves.", p: { name: "Gold saree, red work blouse", query: "gold tissue silk saree red blouse", why: "", check: "" } },
        { id: "1634715400668-2be61c363042", by: "Manish Patel", alt: "Woman by a lake in an orange checked saree and black blouse", title: "Orange checks, black blouse", note: "A black blouse works with almost any bright checked saree.", p: { name: "Orange checks, black blouse", query: "orange checked cotton saree", why: "", check: "" } },
        { id: "1732381915285-953ce9832512", by: "Babi Putu", alt: "Woman in a pale pink silk saree with a royal blue blouse", title: "Pink silk, royal blue blouse", note: "A dressier option for the evening or a family function.", p: { name: "Pink silk, royal blue blouse", query: "pink silk saree blue blouse", why: "", check: "" } },
        { id: "1610189026297-df356264479c", by: "Bulbul Ahmed", alt: "Woman in a dark purple saree with a pink woven pattern", title: "Purple with a pink weave", note: "Dark colours hide splashes in a busy kitchen.", p: { name: "Purple with a pink weave", query: "purple jamdani cotton saree", why: "", check: "" } },
        { id: "1610030468706-9a6dbad49b0a", by: "Bulbul Ahmed", alt: "Woman twirling in a rust silk saree with a beige pallu", title: "Rust silk with a beige pallu", note: "Plain, heavy and graceful. Let the drape do the work.", p: { name: "Rust silk with a beige pallu", query: "rust orange plain silk saree", why: "", check: "" } },
        { id: "1769275061202-cf3ef67d7279", by: "Dhruv vishwakarma", alt: "Woman reaching for yellow flowers in a pink and yellow tie-dye saree", title: "Pink and yellow tie-dye", note: "Light and playful. Easy for a daytime visit.", p: { name: "Pink and yellow tie-dye", query: "pink yellow tie dye georgette saree", why: "", check: "" } },
        { id: "1615886753866-79396abc446e", by: "Sabesh Photography LTD", alt: "Woman in a sheer navy saree standing in a field", title: "Sheer navy", note: "Good for evenings. Pin the pallu well if it's windy.", p: { name: "Sheer navy", query: "navy blue organza saree", why: "", check: "" } },
      ],
    },
    {
      title: "Lehengas and kurta sets",
      search: "lehenga choli",
      intro: "Easier than a saree when you're travelling, cooking or chasing children.",
      looks: [
        { id: "1668371679302-a8ec781e876e", by: "Ardy Arjun", alt: "Woman in a deep red lehenga with a matching blouse", title: "Half saree or lehenga", note: "A classic for younger women. Check whether it's stitched, semi-stitched or unstitched before you order.", p: { name: "Half saree or lehenga", query: "half saree langa voni women south indian", url: "https://www.amazon.in/dp/B0D6QX17FW", product: "Swami Studio half saree set, semi-stitched", why: "", check: "" } },
        { id: "1708534419572-6e6614a53ca1", by: "Dhruv vishwakarma", alt: "Woman in a maroon kurta with white embroidery", title: "Embroidered kurta set", note: "Neat and comfortable. A cotton one works again for the office.", p: { name: "Embroidered kurta set", query: "women embroidered cotton kurta set with dupatta", why: "", check: "" } },
        { id: "1765529374927-052599af9c82", by: "IMANA", alt: "Smiling woman in a floral orange and blue printed outfit", title: "Printed co-ord or kurta set", note: "Bright and low effort. Good for visiting relatives.", p: { name: "Printed co-ord or kurta set", query: "women floral printed cotton kurta pant set", why: "", check: "" } },
      ],
    },
    {
      title: "Jhumkas and earrings",
      search: "jhumka earrings",
      intro: "Start here if your saree is simple. One good pair changes the whole outfit.",
      looks: [
        { id: "1714733831162-0a6e849141be", by: "Johny Silver", alt: "Pair of silver and gold tone jhumka earrings with pearls", title: "Jhumkas", note: "They finish an outfit on their own. Pick lighter ones for a long day.", p: { name: "Jhumkas", query: "jhumka earrings women traditional lightweight", why: "", check: "" } },
        { id: "1653227907877-e097195908fb", by: "v.govindaraj raj", alt: "Large antique gold jhumkas with red and green stones", title: "Temple jhumkas", note: "Bold and traditional. Skip the necklace when you wear these.", p: { name: "Temple jhumkas", query: "temple jewellery jhumka earrings antique gold", url: "https://www.amazon.in/dp/B0CLJV93XQ", product: "BellaMoire temple jhumkas, Lakshmi design", why: "", check: "" } },
        { id: "1589095053205-8fc842336f4a", by: "Sayak Bala", alt: "Pair of bright gold bell-shaped jhumkas", title: "Plain gold bells", note: "The pair that goes with every saree you own.", p: { name: "Plain gold bells", query: "gold plated jhumka earrings traditional", why: "", check: "" } },
        { id: "1623133343364-04d1d1a26fcb", by: "injamul haque", alt: "Long gold earrings with red stones and small hanging bells", title: "Long drops with small bells", note: "Best with your hair tied back.", p: { name: "Long drops with small bells", query: "long jhumka earrings red stone gold", why: "", check: "" } },
        { id: "1597055952513-4e9bce9345c3", by: "Mukul Kumar", alt: "Woman wearing a dark oxidised silver earring", title: "Oxidised silver", note: "Suits cotton sarees and kurtas, and looks less formal than gold.", p: { name: "Oxidised silver", query: "oxidised silver jhumka earrings", url: "https://www.amazon.in/dp/B0DXKYKRPJ", product: "Oxidised floral jhumkas, black stones", why: "", check: "" } },
        { id: "1652034277430-48daef4a6d9a", by: "manju", alt: "Jhumkas covered in small multicoloured stones on a display", title: "Multicolour stones", note: "One pair matches many outfits.", p: { name: "Multicolour stones", query: "multicolor stone jhumka earrings", why: "", check: "" } },
        { id: "1716461114307-6e6bf4e75ba5", by: "Johny Silver", alt: "Round silver tone earrings with black stones", title: "Round studs with black stones", note: "The light option for a long day.", p: { name: "Round studs with black stones", query: "oxidised silver round stud earrings women", why: "", check: "" } },
        { id: "1648291531524-97afa1c2ac30", by: "Samar Ahmad", alt: "Woman's ear with a gold hoop hung with pearls", title: "Hoops with pearls", note: "Festive with a kurta as well as a saree.", p: { name: "Hoops with pearls", query: "pearl chandbali hoop earrings gold", url: "https://www.amazon.in/dp/B09168BCZ8", product: "I Jewels chandbali hoops with pearl", why: "", check: "" } },
        { id: "1701450723521-788008974862", by: "Kavita Shringi", alt: "Pearl cluster drop earrings beside a peacock feather", title: "Pearl cluster drops", note: "Soft and light, for pale sarees.", p: { name: "Pearl cluster drops", query: "pearl drop earrings ethnic women", why: "", check: "" } },
      ],
    },
    {
      title: "Necklaces",
      search: "gold plated necklace set",
      intro: "Choose either big earrings or a big necklace, not both.",
      looks: [
        { id: "1721103418312-b0057a8c31c2", by: "PRAHANT STUDIO", alt: "Gold necklace with a round stone pendant and small pearls on red", title: "Gold haram with a stone pendant", note: "One long necklace over a plain silk saree is enough.", p: { name: "Gold haram with a stone pendant", query: "gold plated long haram necklace set", url: "https://www.amazon.in/dp/B0H7QHFQ9M", product: "Diksha Collection long haram set with jhumkas", why: "", check: "" } },
        { id: "1742627032795-1dfb552448ce", by: "Maruthi Jewellery", alt: "Stone-set necklace and matching earrings on black", title: "Stone necklace set", note: "A matched set saves time when you're dressing in a hurry.", p: { name: "Stone necklace set", query: "stone necklace set with earrings south indian", why: "", check: "" } },
        { id: "1722410180687-b05b50922362", by: "PRAHANT STUDIO", alt: "Gold flower necklace and earring on a green display bust", title: "Flower motif necklace", note: "Lighter than temple jewellery, and it works with kurtas.", p: { name: "Flower motif necklace", query: "floral kundan necklace set gold plated", why: "", check: "" } },
      ],
    },
    {
      title: "Bangles and anklets",
      search: "bangles set",
      intro: "Check the size in the listing before the colour.",
      looks: [
        { id: "1606293926249-ed22e446d476", by: "Sonika Agarwal", alt: "Two gold tone beaded bangles", title: "Bangles", note: "Check the inner size in the listing. Indian sizes run 2.2, 2.4, 2.6 and up.", p: { name: "Bangles", query: "gold plated bangles set women traditional", url: "https://www.amazon.in/dp/B08Y7N8Q52", product: "ZENEME gold plated bangles, set of four", why: "", check: "" } },
        { id: "1723144290967-b9a692207d04", by: "Koushalya Karthikeyan", alt: "Tall stack of blue, orange and purple bangles", title: "A mixed colour stack", note: "Pull two colours from your saree and one from the blouse.", p: { name: "A mixed colour stack", query: "multicolor glass bangles set women", url: "https://www.amazon.in/dp/B0BNBVW9YW", product: "Banglesvilla silk thread bangles, multicolour, size 2.6", why: "", check: "" } },
        { id: "1601482438629-346a273776af", by: "Vaibhav Nagare", alt: "Stack of pink and blue sparkling bangles", title: "Pink and blue sparkle", note: "For children and teenagers as much as adults.", p: { name: "Pink and blue sparkle", query: "pink blue silk thread bangles set", why: "", check: "" } },
        { id: "1724720790533-160d6280fd81", by: "Somesh Harshavardhan", alt: "Arm with gold, black and yellow bangles and hanging charms", title: "Gold with coloured bands", note: "Mix metal and glass so the stack isn't heavy.", p: { name: "Gold with coloured bands", query: "gold plated kada bangles set latkan", why: "", check: "" } },
        { id: "1778148046621-4c1aecb22146", by: "Dhruv vishwakarma", alt: "Bare feet with an anklet beside an orange saree", title: "Anklets", note: "A small touch that suits bare feet at home. Pick smooth links that won't snag a saree.", p: { name: "Anklets", query: "silver anklets payal women", url: "https://www.amazon.in/dp/B07YJ5JZ2D", product: "El Regalo oxidised payal pair", why: "", check: "" } },
      ],
    },
    {
      title: "Footwear",
      search: "women juttis",
      intro: "For visiting, temples and the walk to the terrace.",
      looks: [
        { id: "1777980723342-3f841e08e45d", by: "Farhan Chohan", alt: "Orange embroidered juttis with small flowers", title: "Embroidered juttis", note: "Wear them at home for an hour first, because new pairs can pinch.", p: { name: "Embroidered juttis", query: "women embroidered juttis orange", why: "", check: "" } },
        { id: "1777980808039-c8be538797f0", by: "Farhan Chohan", alt: "Teal blue juttis with silver detail and pom-poms", title: "Bright blue juttis", note: "Flat and easy with a kurta or lehenga.", p: { name: "Bright blue juttis", query: "women blue mojari jutti ethnic flats", why: "", check: "" } },
      ],
    },
    {
      title: "For men",
      search: "men kurta",
      intro: "Simple, washable and comfortable in the sun.",
      looks: [
        { id: "1768807478320-fcfd3929acb2", by: "Noor Alam", alt: "Man seated in a bright yellow kurta and white trousers", title: "Bright yellow kurta", note: "Works with a veshti, white trousers or jeans.", p: { name: "Bright yellow kurta", query: "men yellow cotton kurta festive", url: "https://www.amazon.in/dp/B0C7LB62MR", product: "ANUJFH cotton blend kurta, yellow", why: "", check: "" } },
        { id: "1727835523545-70ee992b5763", by: "Firangi Yarn Menswear Brand", alt: "Man in a pale green kurta outdoors", title: "Pale green kurta", note: "Cool and quiet. Easy to match with a family colour theme.", p: { name: "Pale green kurta", query: "men pastel green cotton kurta", why: "", check: "" } },
      ],
    },
  ],
};

// Exact Amazon products without a photo of our own.
export const QUICK_SHOP: Record<string, { group: string; name: string; note: string; url: string }[]> = {
  "sankranti-outfits": [
    { group: "Sarees", name: "Forest green Dharmavaram style", note: "Artificial silk with a gold zari pallu", url: "https://www.amazon.in/dp/B0DDH5W766" },
    { group: "Sarees", name: "Green Ilkal with temple border", note: "Solid body, woven zari border", url: "https://www.amazon.in/dp/B0DD8TM7N9" },
    { group: "Sarees", name: "Light green with maroon blouse", note: "Cotton silk, bird design on the border", url: "https://www.amazon.in/dp/B0FGY6MW66" },
    { group: "Sarees", name: "Aadhira Kalyani cotton, wine and green", note: "Zari border on both sides", url: "https://www.amazon.in/dp/B0C7WJRZ8X" },
    { group: "Sarees", name: "GK Classic Kalyani cotton, lemon and dark green", note: "Zari border, comes with a blouse piece", url: "https://www.amazon.in/dp/B09X5Q1NHJ" },
    { group: "Sarees", name: "GK Classic Kalyani cotton, blue and green", note: "Zari border, comes with a blouse piece", url: "https://www.amazon.in/dp/B0DHZY66R8" },
    { group: "Sarees", name: "Lime green silk cotton", note: "Floral pallu, light gold zari", url: "https://www.amazon.in/dp/B0FFNQY12C" },
    { group: "Jewellery", name: "Visaga Aura Lakshmi long haram set", note: "Antique gold finish, with jhumkas", url: "https://www.amazon.in/dp/B0HH4FFPL8" },
    { group: "Jewellery", name: "Grisha Lakshmi haram with beads", note: "22 inches long, with jhumkas", url: "https://www.amazon.in/dp/B0GK1LBK9W" },
    { group: "Jewellery", name: "I Jewels kundan pearl chandbalis", note: "Antique gold finish", url: "https://www.amazon.in/dp/B07QD9X8YH" },
    { group: "Jewellery", name: "I Jewels matt gold chandbalis", note: "Kundan and pearl", url: "https://www.amazon.in/dp/B09PY1BDX8" },
    { group: "Jewellery", name: "Silk thread bangles with stones", note: "Multicolour, wrapped in thread", url: "https://www.amazon.in/dp/B0H87GP6K2" },
    { group: "Jewellery", name: "Oxidised silver tone anklets", note: "Adjustable, ethnic style", url: "https://www.amazon.in/dp/B0H6WC27MW" },
  ],
};
