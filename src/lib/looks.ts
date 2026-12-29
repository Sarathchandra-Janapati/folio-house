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
};
