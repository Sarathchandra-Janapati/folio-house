import type { Pick } from "./picks";

// Shoppable looks for a guide. Photos are inspiration (Unsplash License), not the linked products.
export type Look = { id: string; by: string; alt: string; title: string; note: string; p: Pick };
export type LookGroup = { title: string; search?: string; intro: string; looks: Look[] };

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
  "small-home-decor-ideas": [
    {
      title: "Lamps",
      intro: "Start here. Warm light changes a room faster than paint. Look for bulbs marked 2700K to 3000K.",
      looks: [
        { id: "1685735852762-e1325a20da68", by: "Amirhosain Gazor", alt: "Round based lamp with a pleated shade glowing in a dark room", title: "Pleated shade", note: "Softens the light and looks good even when it's off.", p: { name: "Pleated shade", query: "pleated shade ceramic table lamp", why: "", check: "" } },
        { id: "1795254900820-ff4f6412f155", by: "De An Sun", alt: "White shaded lamp on a bedside table in sunlight", title: "Slim bedside lamp", note: "A thin base leaves room for a phone, a book and water.", p: { name: "Slim bedside lamp", query: "slim bedside table lamp fabric shade", why: "", check: "" } },
        { id: "1618941027499-790b098c04b3", by: "Tina Witherspoon", alt: "White lamp on a wooden chest beside a bed", title: "White lamp on wood", note: "White and wood go with every wall colour.", p: { name: "White lamp on wood", query: "white ceramic table lamp", url: "https://www.amazon.in/dp/B07GB35L66", product: "Homesake white ceramic lamp, fabric shade", why: "", check: "" } },
        { id: "1791017690804-78fc6e27a082", by: "Polina Kuzovkova", alt: "Small round lamp glowing on a wooden side table", title: "Small globe light", note: "For a shelf or corner that feels empty at night.", p: { name: "Small globe light", query: "small globe table lamp warm light", why: "", check: "" } },
        { id: "1705834102217-b7823a688147", by: "Khanh Do", alt: "Low orange light beside a bed at night", title: "Low bedside glow", note: "Pick one that dims, so it works as a night light too.", p: { name: "Low bedside glow", query: "dimmable bedside lamp warm light", why: "", check: "" } },
        { id: "1783035333709-5e96a9588896", by: "Jen Dries", alt: "Green pleated lampshade on a dark brass-look stand", title: "Coloured shade", note: "Change only the shade on a lamp you already own. Measure the fitting first.", p: { name: "Coloured shade", query: "coloured fabric lampshade table lamp", why: "", check: "" } },
      ],
    },
    {
      title: "Cushions and throws",
      intro: "The easiest way to add colour without buying furniture. Covers often come without the inner cushion, so check.",
      looks: [
        { id: "1615800001964-5afd0ae8e49a", by: "Julia", alt: "Low pale sofa with red, yellow and green cushions", title: "Mixed bright colours", note: "Three or four strong colours look best on a plain sofa.", p: { name: "Mixed bright colours", query: "multicolour cotton cushion covers set of 5", url: "https://www.amazon.in/dp/B0CK1Y58L1", product: "Boho cotton cushion covers, set of 5, 16 inch", why: "", check: "" } },
        { id: "1721510275545-5e5163f17bf0", by: "ry .", alt: "Sofa with striped and woven cushions, a knitted throw and a candle", title: "Stripes, weave and a throw", note: "Mix textures and keep the colours close together.", p: { name: "Stripes, weave and a throw", query: "woven textured cushion covers boho", why: "", check: "" } },
        { id: "1768573264507-1d5cbe1f0023", by: "T", alt: "Olive armchair with a striped cream cushion and a pink cushion", title: "Two on an armchair", note: "One striped, one plain. That's enough for a single chair.", p: { name: "Two on an armchair", query: "striped cotton cushion cover cream", why: "", check: "" } },
        { id: "1559235239-1090187395b9", by: "Krisztina Papp", alt: "Green spotted and dark grey cushions on a balcony seat", title: "Balcony cushions", note: "Choose washable covers and bring them in when it rains.", p: { name: "Balcony cushions", query: "washable outdoor cushion covers 16x16", why: "", check: "" } },
        { id: "1509422007420-a57adf7b7fdf", by: "Stephanie Harvey", alt: "White patterned cushion on a brown leather sofa with a cup of coffee", title: "White on dark leather", note: "A light cushion lifts a dark sofa.", p: { name: "White on dark leather", query: "white tufted cushion cover 16x16", why: "", check: "" } },
        { id: "1632928312386-90d200fd4b7b", by: "Fujiphilm", alt: "Grey-green sofa with two caramel cushions", title: "Caramel on grey", note: "A warm pair that suits a grey sofa.", p: { name: "Caramel on grey", query: "caramel tan cushion covers set of 2", why: "", check: "" } },
      ],
    },
    {
      title: "Balcony",
      intro: "Measure first. Leave enough space to open the door and walk past.",
      looks: [
        { id: "1704717703819-54d30fdd58fa", by: "Khanh Do", alt: "Wooden counter and chairs along a balcony railing with trees behind", title: "Railing counter", note: "Uses the edge of a narrow balcony. Check it's fixed firmly and nothing can fall.", p: { name: "Railing counter", query: "balcony railing table foldable", why: "", check: "" } },
        { id: "1790166624511-ac3c99e70154", by: "Ivett M", alt: "Two woven rocking chairs in front of an orange wall", title: "A pair of chairs", note: "Two matching chairs make it a place to sit and talk.", p: { name: "A pair of chairs", query: "balcony chairs set of 2 outdoor", why: "", check: "" } },
        { id: "1766469196013-9c850003d32f", by: "Kailun Zhang", alt: "Cane armchair with a cushion among plants in sunlight", title: "Cane chair in the sun", note: "Natural cane lasts longer under cover. Look for weatherproof wicker if yours gets rain.", p: { name: "Cane chair in the sun", query: "cane rattan armchair balcony", why: "", check: "" } },
        { id: "1725399103001-200ce2bb5350", by: "Rohit Tandon", alt: "Wooden armchair with a cushion on a leafy balcony", title: "One good wooden chair", note: "If space is tight, buy one comfortable chair instead of two small ones.", p: { name: "One good wooden chair", query: "wooden balcony chair with cushion", why: "", check: "" } },
        { id: "1790916408449-95720b504c8d", by: "Siwawut Phoophinyo", alt: "Pale green bucket chair among potted plants", title: "One colour among plants", note: "A single bright chair, and let the plants do the rest.", p: { name: "One colour among plants", query: "green outdoor plastic chair modern", why: "", check: "" } },
      ],
    },
    {
      title: "Walls",
      intro: "Lay the frames out on the floor before you make a single hole.",
      looks: [
        { id: "1787784492234-9063b22e2312", by: "Shiv Eshwath Aadhi", alt: "Three botanical prints lit from above over a wooden console", title: "Three prints in a row", note: "Works above a console, a bed or a sofa. Add a light above if you can.", p: { name: "Three prints in a row", query: "botanical framed wall art set of 3", url: "https://www.amazon.in/dp/B0HJB2WCHD", product: "Botanical leaf prints, set of 3 A4 frames", why: "", check: "" } },
        { id: "1771287490586-356754be24dc", by: "Franco Debartolo", alt: "Six matching black frames in two rows above a pale sofa", title: "A neat grid", note: "Same frame, same size, same gap. It suits family photos.", p: { name: "A neat grid", query: "black photo frames set of 6 same size", why: "", check: "" } },
        { id: "1763690792486-812722ffb455", by: "Anna Manson", alt: "Black frames of different sizes with a hanging plant", title: "A loose mix", note: "Different sizes in one frame colour keep it tidy.", p: { name: "A loose mix", query: "photo frames set mixed sizes black wall", url: "https://www.amazon.in/dp/B0B7NPG9NV", product: "SC Creatives minimalist framed art, set of 3", why: "", check: "" } },
        { id: "1550535424-bf6a1352f2c8", by: "Rumman Amin", alt: "Two wooden framed plant photos standing on a white cabinet", title: "Lean, don't drill", note: "Good for rented flats. Stand frames on a shelf or cabinet.", p: { name: "Lean, don't drill", query: "wooden table top photo frames A4", why: "", check: "" } },
        { id: "1764289411241-819454e96df9", by: "Thomas Avra", alt: "Woven basket on a wall holding dried flowers", title: "A basket on the wall", note: "Light enough for a small hook.", p: { name: "A basket on the wall", query: "wall hanging cane basket decor", why: "", check: "" } },
      ],
    },
    {
      title: "Plants and stands",
      intro: "Check how much light the spot gets before you choose the plant.",
      looks: [
        { id: "1566204773863-cf63e6d4ab88", by: "Huy Phan", alt: "Snake plant, small pots on a bench and a black shelf in a white room", title: "Snake plant and a slim shelf", note: "Snake plants cope with low light and missed watering.", p: { name: "Snake plant and a slim shelf", query: "snake plant with pot indoor", why: "", check: "" } },
        { id: "1601985705806-5b9a71f6004f", by: "Ceyda Çiftci", alt: "Potted plants grouped on wooden stools by a window", title: "Group them by a window", note: "Different heights look fuller than a straight line.", p: { name: "Group them by a window", query: "jute plant pot cover indoor", url: "https://www.amazon.in/dp/B08PNTDRWH", product: "Zoes Homeware jute rope pot cover, 12 inch", why: "", check: "" } },
        { id: "1622673037864-696ef5f6a8a1", by: "Kadarius Seegars", alt: "Plants in patterned, turquoise and terracotta pots on a white stand", title: "Mix the pots", note: "Terracotta, one pattern and one bright glaze.", p: { name: "Mix the pots", query: "ceramic planters indoor set colourful", why: "", check: "" } },
        { id: "1772795826879-211b42199a51", by: "Tatyana Rubleva", alt: "Small plants in grey pots on a wooden window shelf", title: "Window shelf", note: "Use trays under the pots to protect the wood.", p: { name: "Window shelf", query: "small ceramic pots with tray set succulent", why: "", check: "" } },
        { id: "1607802065367-120dbcb2d919", by: "Ceyda Çiftci", alt: "Tall open shelves filled with potted plants", title: "A full plant shelf", note: "Put heavy pots at the bottom and fix the shelf to the wall.", p: { name: "A full plant shelf", query: "plant stand multi tier wooden indoor", why: "", check: "" } },
      ],
    },
    {
      title: "Vases",
      intro: "One vase with a few stems is enough. Leave some empty space around it.",
      looks: [
        { id: "1776771719631-408c00b276bc", by: "Haberdoedas", alt: "Round dark vase with thin white blossom stems", title: "Dark and round", note: "Strong shape, so it works even without flowers.", p: { name: "Dark and round", query: "black ceramic round vase", url: "https://www.amazon.in/dp/B0BM4QW8SC", product: "Purezento rustic bud vases, set of 3", why: "", check: "" } },
        { id: "1778641603096-2e82d2f77401", by: "Jason Leung", alt: "Small posy of white flowers on a round wooden table", title: "A small posy", note: "Low enough to see over at a dining table.", p: { name: "A small posy", query: "small flower vase dining table", why: "", check: "" } },
        { id: "1782351079855-160271ff2427", by: "Adam Rasheed", alt: "Rough speckled clay pot on a wooden table", title: "Rough clay", note: "The uneven surface is the point. Check if it holds water.", p: { name: "Rough clay", query: "handmade rustic terracotta vase", why: "", check: "" } },
        { id: "1792270530089-77d003404ed2", by: "DP Singh Bhullar", alt: "Tall white and black bottle vase", title: "Tall bottle shape", note: "For one branch or two long stems.", p: { name: "Tall bottle shape", query: "tall ceramic bottle vase white black", why: "", check: "" } },
      ],
    },
    {
      title: "Indian craft",
      intro: "Pick one piece and give it space.",
      looks: [
        { id: "1627811373475-0b468b06d620", by: "Jithumon Abraham", alt: "Hanging terracotta bells against a blue background", title: "Terracotta bells", note: "Hang them where there's a breeze, away from heads.", p: { name: "Terracotta bells", query: "terracotta hanging bells wind chime handmade", why: "", check: "" } },
        { id: "1774463932181-63ce7b524303", by: "Hofykz", alt: "Carved wooden elephant with white line patterns", title: "Carved elephant", note: "Looks best alone on a shelf.", p: { name: "Carved elephant", query: "wooden carved elephant showpiece handcrafted", why: "", check: "" } },
        { id: "1762173886363-de541417e48e", by: "Kushali Bhagat", alt: "Rows of colourful hand-painted lamps at a market", title: "Hand-painted lamps", note: "One is enough for a corner.", p: { name: "Hand-painted lamps", query: "hand painted table lamp indian handicraft", why: "", check: "" } },
        { id: "1675507325114-32de36df4a76", by: "Sonika Agarwal", alt: "Clay diyas with marigold flowers", title: "Clay diyas", note: "Keep a set for festivals and guests. Never leave a flame alone.", p: { name: "Clay diyas", query: "terracotta diya set handmade", why: "", check: "" } },
      ],
    },
  ],
  "wedding-guest-outfits": [
    {
      title: "Haldi and mehndi",
      intro: "Yellow, comfortable and easy to wash. Turmeric stains, so save your best silk.",
      looks: [
        { id: "1771929837105-122c2aab8a04", by: "AJOY DAS", alt: "Smiling woman in a yellow outfit in front of marigolds", title: "All yellow", note: "The classic haldi colour. Choose cotton or georgette.", p: { name: "All yellow", query: "yellow haldi dress for women", why: "", check: "" } },
        { id: "1758314244373-9855680cdbf2", by: "Tasnim Chowdhury", alt: "Woman in yellow with a dark green scarf and red bangles", title: "Yellow with deep green", note: "A second colour keeps yellow from looking plain.", p: { name: "Yellow with deep green", query: "yellow green lehenga choli haldi", why: "", check: "" } },
        { id: "1781154109400-ac768a5a79cc", by: "Mehedi Hasan", alt: "Woman in a yellow outfit with flower jewellery", title: "Flower jewellery", note: "Light, cheap and made for daytime photos.", p: { name: "Flower jewellery", query: "haldi flower jewellery set artificial", why: "", check: "" } },
        { id: "1771992230380-bc023f41771e", by: "Rejaul Karim", alt: "Hand covered in mehndi with marigolds", title: "Mehndi and marigold", note: "Wear short or wide sleeves so the mehndi can dry.", p: { name: "Mehndi and marigold", query: "mehndi outfit green kurta set women", why: "", check: "" } },
      ],
    },
    {
      title: "The wedding",
      intro: "Leave bridal red and heavy gold to the couple.",
      looks: [
        { id: "1779475559689-a19f9c339352", by: "Jose Nicdao", alt: "Couple in a lavender lehenga and a navy kurta", title: "Lavender and navy", note: "Soft colour for her, dark for him. They match without being identical.", p: { name: "Lavender and navy", query: "lavender lehenga choli wedding guest", why: "", check: "" } },
        { id: "1715090555502-2be2dedc7615", by: "Hitesh Patel", alt: "Couple in an embroidered maroon lehenga and pale sherwani", title: "Heavy embroidery", note: "Best for close family. Try it on and walk up stairs before the day.", p: { name: "Heavy embroidery", query: "embroidered maroon lehenga choli", why: "", check: "" } },
        { id: "1630526720753-aa4e71acf67d", by: "Sean Williams", alt: "Couple in red and cream wedding clothes by a river", title: "Red and cream", note: "A look for the couple. Guests can borrow the cream.", p: { name: "Red and cream", query: "red bridal lehenga dupatta set", why: "", check: "" } },
      ],
    },
    {
      title: "Men",
      intro: "Fit matters more than embroidery. Allow a week for alterations.",
      looks: [
        { id: "1729347917808-e3e35a462fec", by: "Yogesh Shinde", alt: "Man in an ivory sherwani and patterned turban", title: "Ivory sherwani", note: "Clean and formal. Good for the groom's brothers.", p: { name: "Ivory sherwani", query: "men ivory sherwani wedding", why: "", check: "" } },
        { id: "1678805408312-04e5fd7a9dcc", by: "Arun Prakash", alt: "Beige bandhgala jacket with a red pocket square", title: "Bandhgala jacket", note: "Wear it over a kurta now, and with trousers later.", p: { name: "Bandhgala jacket", query: "men beige nehru jacket kurta set", url: "https://www.amazon.in/dp/B0BSXSPMGK", product: "TS Lifestyle kurta pyjama and Nehru jacket set", why: "", check: "" } },
        { id: "1633104502646-eb5ea88b3190", by: "Rupinder Singh", alt: "Man in a pink turban and sunglasses", title: "Pink safa", note: "A ready-tied turban saves time. Measure your head first.", p: { name: "Pink safa", query: "readymade wedding turban safa men pink", why: "", check: "" } },
      ],
    },
    {
      title: "Jewellery, shoes and extras",
      intro: "Choose these after the outfit. One bold piece is enough.",
      looks: [
        { id: "1695049918857-1e27d67782e5", by: "Dhanashree Chavan", alt: "Gold Indian jewellery on black", title: "Temple gold set", note: "A long haram suits plain silk. Skip other necklaces.", p: { name: "Temple gold set", query: "temple jewellery long haram set", url: "https://www.amazon.in/dp/B0HH4FFPL8", product: "Visaga Aura Lakshmi long haram set", why: "", check: "" } },
        { id: "1648291531524-97afa1c2ac30", by: "Samar Ahmad", alt: "Woman's ear with a gold hoop hung with pearls", title: "Pearl chandbalis", note: "Big earrings mean you can leave the neck bare.", p: { name: "Pearl chandbalis", query: "pearl chandbali earrings", url: "https://www.amazon.in/dp/B09168BCZ8", product: "I Jewels chandbali hoops with pearl", why: "", check: "" } },
        { id: "1742627032795-1dfb552448ce", by: "Maruthi Jewellery", alt: "Stone-set necklace and matching earrings on black", title: "Matched stone set", note: "The quick choice for the evening reception.", p: { name: "Matched stone set", query: "stone necklace set with earrings reception", why: "", check: "" } },
        { id: "1724720790533-160d6280fd81", by: "Somesh Harshavardhan", alt: "Arm with gold, black and yellow bangles", title: "Bangles over mehndi", note: "Put them on after the mehndi is fully dry.", p: { name: "Bangles over mehndi", query: "gold plated bangles set", url: "https://www.amazon.in/dp/B08Y7N8Q52", product: "ZENEME gold plated bangles, set of four", why: "", check: "" } },
        { id: "1777980723342-3f841e08e45d", by: "Farhan Chohan", alt: "Orange embroidered juttis", title: "Embroidered juttis", note: "Flat shoes for grass lawns, where heels sink.", p: { name: "Embroidered juttis", query: "women embroidered juttis", why: "", check: "" } },
        { id: "1557673862-a2a470406a30", by: "matthew Feeney", alt: "Polished tan brogue from above", title: "Tan leather shoes for men", note: "For a bandhgala or suit. With a sherwani, wear mojaris.", p: { name: "Tan leather shoes for men", query: "men tan leather formal shoes", why: "", check: "" } },
      ],
    },
  ],
  "birthday-outfits": [
    {
      title: "Dresses for the birthday girl",
      intro: "Pick one thing to stand out: the colour, the shine or the shape.",
      looks: [
        { id: "1765870974143-8b2b6264c712", by: "FOTOGRAFÍA EDITORIAL", alt: "Woman in a silver sequin dress", title: "Silver sequins", note: "Shine is enough on its own. Keep jewellery small.", p: { name: "Silver sequins", query: "silver sequin party dress women", why: "", check: "" } },
        { id: "1765870974380-177941ed2760", by: "FOTOGRAFÍA EDITORIAL", alt: "Woman in a red dress with ruffled sleeves", title: "Red with ruffle sleeves", note: "Easy to spot in every group photo.", p: { name: "Red with ruffle sleeves", query: "red ruffle sleeve party dress women", why: "", check: "" } },
        { id: "1770460620077-b73174b3d5d5", by: "Zaven Baghdasaryan", alt: "Woman in a short black dress", title: "Little black dress", note: "You'll wear it again. Change the earrings and shoes.", p: { name: "Little black dress", query: "black skater dress women party", why: "", check: "" } },
        { id: "1776841818487-3383b74bf1f8", by: "gabbiistudios", alt: "Woman in a dark strapless dress on a staircase", title: "Dark and strapless", note: "Check the lining and grip at the top so it stays up.", p: { name: "Dark and strapless", query: "brown bodycon midi dress party", url: "https://www.amazon.in/dp/B0F4NSKB3M", product: "Sheux printed bodycon midi dress", why: "", check: "" } },
      ],
    },
    {
      title: "Dinner and big parties",
      intro: "For milestone birthdays: 18, 21, 30, 50.",
      looks: [
        { id: "1765229279443-f9eec8ba945b", by: "FOTOGRAFÍA EDITORIAL", alt: "Woman in a long red gown with a slit", title: "Long red gown", note: "Check the length with the shoes you'll wear.", p: { name: "Long red gown", query: "red long gown side slit women", why: "", check: "" } },
        { id: "1765871424529-14c515b1f4f5", by: "FOTOGRAFÍA EDITORIAL", alt: "Woman in a full dark green gown", title: "Emerald gown", note: "Deep green suits evening light.", p: { name: "Emerald gown", query: "emerald green gown women party", why: "", check: "" } },
      ],
    },
    {
      title: "Men",
      intro: "A jacket turns any plain outfit into a party outfit.",
      looks: [
        { id: "1642886513448-6e6997b8de4a", by: "Mohamad Khosravi", alt: "Man in a rust blazer walking down steps", title: "Rust blazer", note: "Warm colour, dark trousers, done.", p: { name: "Rust blazer", query: "men rust brown casual blazer", why: "", check: "" } },
        { id: "1618886614638-80e3c103d31a", by: "Mohamad Khosravi", alt: "Man in a black shirt, jacket and trousers", title: "All black", note: "Hard to get wrong. Mix textures so it isn't flat.", p: { name: "All black", query: "men black blazer slim fit", why: "", check: "" } },
        { id: "1622450180332-3da1126f10a4", by: "Mohamad Khosravi", alt: "Man in a light blue blazer and grey trousers", title: "Light blue blazer", note: "For lunch or a daytime party.", p: { name: "Light blue blazer", query: "men light blue blazer casual", why: "", check: "" } },
        { id: "1697319501786-8f5dc64326ad", by: "Mohamad Khosravi", alt: "Man in a beige blazer over a black shirt", title: "Beige over black", note: "Swap the shirt for a plain T-shirt to relax it.", p: { name: "Beige over black", query: "men beige blazer casual", why: "", check: "" } },
      ],
    },
    {
      title: "Jewellery, shoes and gifts",
      intro: "They finish the outfit, and they make easy presents too.",
      looks: [
        { id: "1682823542622-1c6a336a6244", by: "Nataliia Hordiiuk", alt: "Fine gold jewellery on stone blocks", title: "Fine gold layers", note: "For plain necklines. Two thin chains, not four.", p: { name: "Fine gold layers", query: "gold plated layered necklace women minimalist", why: "", check: "" } },
        { id: "1626122738142-bbd66f671eca", by: "Jonathan Sanchez", alt: "Hand wearing a gold bracelet", title: "One bracelet", note: "Good on its own or beside a watch.", p: { name: "One bracelet", query: "gold plated bracelet women adjustable", why: "", check: "" } },
        { id: "1655255114527-d0a834d9a774", by: "Jocelyn Morales", alt: "Gold earring and chain on white", title: "Small gold earrings", note: "The safest jewellery gift. Check if they're allergy-friendly.", p: { name: "Small gold earrings", query: "small gold plated hoop earrings women", why: "", check: "" } },
        { id: "1603796847227-9183fd69e884", by: "Romain Dancre", alt: "Brown leather lace-up shoe up close", title: "Leather lace-ups for men", note: "Polish an old pair before buying a new one.", p: { name: "Leather lace-ups for men", query: "men brown leather derby shoes", why: "", check: "" } },
      ],
    },
  ],
  "gen-z-outfits": [
    {
      title: "Baggy denim",
      intro: "The base of most outfits here. Fitted at the waist, loose below.",
      looks: [
        { id: "1610241532145-96771e5088e8", by: "Happy Face Emoji", alt: "Person in wide blue jeans and a black top", title: "Wide jeans, short top", note: "A shorter top shows the shape of the jeans.", p: { name: "Wide jeans, short top", query: "women wide leg baggy jeans high waist", why: "", check: "" } },
        { id: "1774413511100-54f34b2912e5", by: "Jadon Johnson", alt: "Person in a yellow sweatshirt and wide jeans", title: "One bright top", note: "Keep the jeans plain and let the colour work.", p: { name: "One bright top", query: "oversized yellow sweatshirt unisex", why: "", check: "" } },
        { id: "1684791325197-88f1e5988ab0", by: "Godz1", alt: "Woman in baggy jeans and a dark jacket", title: "Jacket and light wash", note: "Layers you can take off as the day warms up.", p: { name: "Jacket and light wash", query: "light blue baggy jeans women", why: "", check: "" } },
        { id: "1674075872359-a174bc7ed420", by: "Jayson Hinrichsen", alt: "Person sitting in very wide faded jeans", title: "Extra wide", note: "Go for a length that just touches the shoe.", p: { name: "Extra wide", query: "men baggy jeans loose fit", why: "", check: "" } },
        { id: "1762343291672-4434dbabb537", by: "Zulfugar Karimov", alt: "Two women in wide jeans and wide white trousers", title: "Matching with a friend", note: "Same shape, different colour.", p: { name: "Matching with a friend", query: "women wide leg white trousers", why: "", check: "" } },
      ],
    },
    {
      title: "Loose trousers and cargos",
      intro: "Cooler than denim for Indian weather.",
      looks: [
        { id: "1723985413305-c4311f653f4a", by: "Filip Rankovic Grobgaard", alt: "Woman in wide dark trousers and an orange top", title: "Wide trousers", note: "Smart enough for college presentations.", p: { name: "Wide trousers", query: "women wide leg trousers high waist", why: "", check: "" } },
        { id: "1588059932864-01f05e52d0d7", by: "Antonio La Rocca", alt: "Person in patchwork blue trousers near red shelves", title: "Patchwork", note: "One loud piece per outfit.", p: { name: "Patchwork", query: "patchwork cargo pants unisex", why: "", check: "" } },
        { id: "1634001112793-60a4c8f34875", by: "Pavel Pjatakov", alt: "Woman in a pink jacket and grey trousers at dusk", title: "Pastel on grey", note: "Soft colour on top, calm below.", p: { name: "Pastel on grey", query: "women pastel jacket oversized", why: "", check: "" } },
      ],
    },
    {
      title: "Layers and extras",
      intro: "Small things that finish the look.",
      looks: [
        { id: "1603152696889-20887e053b37", by: "Jason Tran", alt: "Woman in a long white coat and jeans", title: "Long light layer", note: "In warm cities, use a thin long shirt instead of a coat.", p: { name: "Long light layer", query: "women long shrug white cotton", why: "", check: "" } },
        { id: "1622445272054-ef281b3b8639", by: "Mediamodifier", alt: "Woman in a white outfit carrying a white tote", title: "Plain tote", note: "Canvas holds a laptop and washes well.", p: { name: "Plain tote", query: "canvas tote bag women with zip", why: "", check: "" } },
        { id: "1699720212404-48638a108824", by: "Phạm Trần Hoàn Thịnh", alt: "Person wearing white over-ear headphones", title: "Headphones as an accessory", note: "Match them to your shoes or bag.", p: { name: "Headphones as an accessory", query: "white over ear wireless headphones", why: "", check: "" } },
      ],
    },
    {
      title: "Jewellery and shoes",
      intro: "Silver, chunky or both.",
      looks: [
        { id: "1606760227091-3dd870d97f1d", by: "Martin de Arriba", alt: "Layers of chains and pendants", title: "Layered chains", note: "Mix lengths so they don't tangle.", p: { name: "Layered chains", query: "layered silver chain necklace unisex", why: "", check: "" } },
        { id: "1650455221359-3aebf920bcc5", by: "Ruan Richard Rodrigues", alt: "Gold rings, chains and earrings on a tray", title: "Ring stack", note: "Adjustable rings are safer to buy online.", p: { name: "Ring stack", query: "adjustable stackable rings set women", why: "", check: "" } },
        { id: "1604163213896-2cef193e7c3e", by: "Errant Official", alt: "Seated man wearing white sneakers", title: "White sneakers", note: "They go with every pair of baggy jeans.", p: { name: "White sneakers", query: "white chunky sneakers unisex", why: "", check: "" } },
      ],
    },
  ],
  "gen-alpha-kids-outfits": [
    {
      title: "Everyday clothes",
      intro: "Soft, washable and easy to put on alone. Buy a little big, not a lot.",
      looks: [
        { id: "1625666234464-69fe1e5c44cc", by: "Joshua Thomas", alt: "Row of plain coloured tops on hangers", title: "Plain colours", note: "Let them choose the colour. They'll wear it more.", p: { name: "Plain colours", query: "kids plain cotton t shirts combo pack", why: "", check: "" } },
        { id: "1572005700111-a96a2cb503c2", by: "Adriana Chionetti", alt: "White dress with small red flowers on a hanger", title: "Small flowers", note: "Soft cotton that doesn't need ironing much.", p: { name: "Small flowers", query: "girls floral cotton frock", why: "", check: "" } },
        { id: "1632337949070-1fdb69fe2159", by: "Signature June", alt: "Cream clothes with a small wooden hanger", title: "Soft cream basics", note: "Good for photos, less good for mango season.", p: { name: "Soft cream basics", query: "kids cotton co ord set beige", why: "", check: "" } },
        { id: "1783882509764-15cea66817d2", by: "Alexander Kaufmann", alt: "Bright printed children's clothes on a rail", title: "Fun prints", note: "Printed tops hide small stains.", p: { name: "Fun prints", query: "kids printed cotton t shirt shorts set", why: "", check: "" } },
      ],
    },
    {
      title: "Birthdays and weddings",
      intro: "Dressy, but they still need to run, sit and eat.",
      looks: [
        { id: "1572005673041-035dec825e2d", by: "Adriana Chionetti", alt: "Pale blue child's dress with a round collar", title: "Round collar dress", note: "Neat and simple. Check the lining isn't scratchy.", p: { name: "Round collar dress", query: "girls peter pan collar party dress", why: "", check: "" } },
        { id: "1724891793770-49b41a5c9731", by: "Nellie Adamyan", alt: "Light green child's dress on a hanger", title: "Light green with ruffles", note: "Pretty without heavy net.", p: { name: "Light green with ruffles", query: "girls green cotton party dress", why: "", check: "" } },
        { id: "1712316472432-5077f81567bc", by: "Shadya Lokas", alt: "Rail of small colourful clothes", title: "Festive set", note: "For weddings, try a cotton kurta set with an elastic waist.", p: { name: "Festive set", query: "kids cotton kurta pajama set festive", why: "", check: "" } },
      ],
    },
    {
      title: "Shoes",
      intro: "Measure both feet standing up. Leave a thumb's width at the front.",
      looks: [
        { id: "1678192568478-9488ee55def6", by: "Kawê Rodrigues", alt: "Small turquoise shoes with straps", title: "Strap shoes", note: "Straps are quicker than laces for small children.", p: { name: "Strap shoes", query: "kids velcro sneakers", why: "", check: "" } },
        { id: "1720019315435-b10b01792d9f", by: "Elie Dagher", alt: "Grey-blue canvas sneakers", title: "Canvas sneakers", note: "Light, and fine for school trips.", p: { name: "Canvas sneakers", query: "kids canvas sneakers", why: "", check: "" } },
        { id: "1604400389379-bd02bdc0f022", by: "kabita Darlami", alt: "Pair of white chunky sneakers", title: "White sneakers", note: "Match everything. Keep wipes nearby.", p: { name: "White sneakers", query: "kids white sneakers", why: "", check: "" } },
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
  "small-home-decor-ideas": [
    { group: "Lamps", name: "Homesake bedside lamp, mint green", note: "Ceramic base, linen shade", url: "https://www.amazon.in/dp/B0CWCZBFCT" },
    { group: "Lamps", name: "Homesake pot shaped lamp, black", note: "Glossy ceramic base, two-way switch", url: "https://www.amazon.in/dp/B07G9YPCD1" },
    { group: "Cushions", name: "LoomJungle patchwork covers, set of 5", note: "Cotton, blue, lavender and cream, 16 inch", url: "https://www.amazon.in/dp/B0FH238QJL" },
    { group: "Cushions", name: "Floral boho covers, set of 5", note: "Printed, 16 inch", url: "https://www.amazon.in/dp/B0HFJS9H4G" },
    { group: "Vases", name: "Terracotta vase, blue, 20 cm", note: "Handmade clay, for dried flowers", url: "https://www.amazon.in/dp/B0GX9KHXP5" },
    { group: "Vases", name: "Purezento Tiara blue vases, set of 3", note: "Ceramic, for fresh or dried stems", url: "https://www.amazon.in/dp/B09PV8HZQQ" },
    { group: "Walls", name: "Venuxe Arts modern art, set of 3", note: "Framed, 13 x 17 inches each", url: "https://www.amazon.in/dp/B0H7L26M5B" },
    { group: "Plants", name: "Homeable rope planter covers", note: "10 and 12 inch, black and honey", url: "https://www.amazon.in/dp/B0BQC8WDWB" },
    { group: "Plants", name: "Ikom jute belly basket", note: "10 x 10 inches, for plants or storage", url: "https://www.amazon.in/dp/B09F7TYGTX" },
  ],
  "wedding-guest-outfits": [
    { group: "Bags", name: "Mahvarya silk potli bag, golden", note: "Pearls, mirror work and beads", url: "https://www.amazon.in/dp/B0FCGT2RGP" },
    { group: "Bags", name: "Duchess embroidered potli bag", note: "Silk, braided handle", url: "https://www.amazon.in/dp/B0GGJ1TPV7" },
    { group: "Jewellery", name: "I Jewels chandbalis with maang tikka", note: "Kundan and pearl set", url: "https://www.amazon.in/dp/B0BSC97HRM" },
    { group: "Jewellery", name: "Peora kundan earrings with maang tikka", note: "Gold plated", url: "https://www.amazon.in/dp/B08MY1QYNK" },
    { group: "Jewellery", name: "Grisha Lakshmi haram with beads", note: "22 inches long, with jhumkas", url: "https://www.amazon.in/dp/B0GK1LBK9W" },
    { group: "Watches", name: "Sonata Wedding watch for women", note: "Rose gold dial, steel strap", url: "https://www.amazon.in/dp/B07PWZVRTJ" },
    { group: "Watches", name: "Sonata Festive watch for women", note: "Rose gold band", url: "https://www.amazon.in/dp/B0DJM58J4G" },
  ],
  "birthday-outfits": [
    { group: "Watches", name: "Fastrack rose gold watch for women", note: "Stainless steel, analog", url: "https://www.amazon.in/dp/B0CDC8P3PC" },
    { group: "Shoes", name: "Tryme block heel sandals", note: "For parties", url: "https://www.amazon.in/dp/B0CWKYHXY7" },
    { group: "Shoes", name: "Mosac block heel sandals, black", note: "Zip closure", url: "https://www.amazon.in/dp/B09WN6QSDY" },
    { group: "Gifts for men", name: "Urban Forest wallet and belt set", note: "Leather wallet, casual belt, boxed", url: "https://www.amazon.in/dp/B07YCC17LD" },
    { group: "Gifts for men", name: "WildHorn wallet and belt set, black", note: "Leather, gift packed", url: "https://www.amazon.in/dp/B08NDD226S" },
    { group: "Gifts for men", name: "Urban Hyde belt and wallet set, black", note: "Leather", url: "https://www.amazon.in/dp/B08ZSJFXTB" },
  ],
  "gen-z-outfits": [
    { group: "Sunglasses", name: "Laurinny narrow rectangle sunglasses", note: "Thin metal frame, unisex", url: "https://www.amazon.in/dp/B0GG64M388" },
    { group: "Sunglasses", name: "Dollger chunky rectangle sunglasses", note: "Transparent green, retro shape", url: "https://www.amazon.in/dp/B08CSZZ3CN" },
    { group: "Bags", name: "The Sack Co. canvas tote with zip", note: "Plain, for college", url: "https://www.amazon.in/dp/B0DRRXSHTH" },
    { group: "Bags", name: "The Sack Co. large tote", note: "Zip and inner pocket", url: "https://www.amazon.in/dp/B0GYYHHJ3J" },
    { group: "Bags", name: "Eco Right cotton tote with zip", note: "Printed, organic cotton", url: "https://www.amazon.in/dp/B0H1J6L4CM" },
    { group: "Watches", name: "Fastrack rose gold watch for women", note: "Stainless steel, analog", url: "https://www.amazon.in/dp/B0CDC8P3PC" },
  ],
  "gen-alpha-kids-outfits": [
    { group: "Watches", name: "Zoop watch, blue strap", note: "Analog, white dial, from Titan", url: "https://www.amazon.in/dp/B0BS3M2XQV" },
    { group: "Watches", name: "Zoop watch, pink strap", note: "Analog, white dial, from Titan", url: "https://www.amazon.in/dp/B0BS3KJHCF" },
    { group: "Watches", name: "Zoop transparent digital watch", note: "White strap, from Titan", url: "https://www.amazon.in/dp/B0DSLJLT9C" },
    { group: "Watches", name: "Zoop multicolour watch", note: "Analog, from Titan", url: "https://www.amazon.in/dp/B07BRH15KH" },
    { group: "Hair clips", name: "Syga bow and flower clips, light pink", note: "10 pieces. Small parts, so supervise under 3s.", url: "https://www.amazon.in/dp/B0DPCM7TLB" },
    { group: "Hair clips", name: "Syga bow and heart clips, purple", note: "10 pieces. Small parts, so supervise under 3s.", url: "https://www.amazon.in/dp/B0DPCNX16S" },
  ],
};
