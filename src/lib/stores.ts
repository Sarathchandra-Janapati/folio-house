// Plain search links to other Indian stores. These are not affiliate links.
// If an affiliate programme is joined later, change the URL here and update the note in StoreLinks.
export type Store = { name: string; url: (q: string) => string };
const slug = (q: string) => q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const MYNTRA: Store = { name: "Myntra", url: (q) => `https://www.myntra.com/${slug(q)}?rawQuery=${encodeURIComponent(q)}` };
export const FLIPKART: Store = { name: "Flipkart", url: (q) => `https://www.flipkart.com/search?q=${encodeURIComponent(q)}` };
export const AJIO: Store = { name: "Ajio", url: (q) => `https://www.ajio.com/search/?text=${encodeURIComponent(q)}` };

export const FASHION_STORES = [MYNTRA, FLIPKART, AJIO];
export const GENERAL_STORES = [FLIPKART];
export const FASHION_TOPICS = ["fashion", "footwear", "jewellery", "festive"];
