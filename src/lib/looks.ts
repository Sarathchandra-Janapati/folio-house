import type { Pick } from "./picks";

// Shoppable looks for a guide. Photos are inspiration (Unsplash License), not the linked products.
export type Look = { id: string; by: string; alt: string; title: string; note: string; p: Pick };
export type LookGroup = { title: string; intro: string; looks: Look[] };

export const LOOKS: Record<string, LookGroup[]> = {
  "sankranti-outfits": [
    {
      title: "Sarees",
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
      ],
    },
    {
      title: "Lehengas and kurta sets",
      intro: "Easier than a saree when you're travelling, cooking or chasing children.",
      looks: [
        { id: "1668371679302-a8ec781e876e", by: "Ardy Arjun", alt: "Woman in a deep red lehenga with a matching blouse", title: "Half saree or lehenga", note: "A classic for younger women. Check whether it's stitched, semi-stitched or unstitched before you order.", p: { name: "Half saree or lehenga", query: "half saree langa voni women south indian", url: "https://www.amazon.in/dp/B0D6QX17FW", product: "Swami Studio half saree set, semi-stitched", why: "", check: "" } },
        { id: "1708534419572-6e6614a53ca1", by: "Dhruv vishwakarma", alt: "Woman in a maroon kurta with white embroidery", title: "Embroidered kurta set", note: "Neat and comfortable. A cotton one works again for the office.", p: { name: "Embroidered kurta set", query: "women embroidered cotton kurta set with dupatta", why: "", check: "" } },
        { id: "1765529374927-052599af9c82", by: "IMANA", alt: "Smiling woman in a floral orange and blue printed outfit", title: "Printed co-ord or kurta set", note: "Bright and low effort. Good for visiting relatives.", p: { name: "Printed co-ord or kurta set", query: "women floral printed cotton kurta pant set", why: "", check: "" } },
      ],
    },
    {
      title: "Jewellery",
      intro: "One or two pieces are enough with a bright saree.",
      looks: [
        { id: "1714733831162-0a6e849141be", by: "Johny Silver", alt: "Pair of silver and gold tone jhumka earrings with pearls", title: "Jhumkas", note: "They finish an outfit on their own. Pick lighter ones for a long day.", p: { name: "Jhumkas", query: "jhumka earrings women traditional lightweight", why: "", check: "" } },
        { id: "1606293926249-ed22e446d476", by: "Sonika Agarwal", alt: "Two gold tone beaded bangles", title: "Bangles", note: "Check the inner size in the listing. Indian sizes run 2.2, 2.4, 2.6 and up.", p: { name: "Bangles", query: "gold plated bangles set women traditional", why: "", check: "" } },
      ],
    },
    {
      title: "For men",
      intro: "Simple, washable and comfortable in the sun.",
      looks: [
        { id: "1768807478320-fcfd3929acb2", by: "Noor Alam", alt: "Man seated in a bright yellow kurta and white trousers", title: "Bright yellow kurta", note: "Works with a veshti, white trousers or jeans.", p: { name: "Bright yellow kurta", query: "men yellow cotton kurta festive", why: "", check: "" } },
        { id: "1727835523545-70ee992b5763", by: "Firangi Yarn Menswear Brand", alt: "Man in a pale green kurta outdoors", title: "Pale green kurta", note: "Cool and quiet. Easy to match with a family colour theme.", p: { name: "Pale green kurta", query: "men pastel green cotton kurta", why: "", check: "" } },
      ],
    },
  ],
};
