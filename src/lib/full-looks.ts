import type { Pick } from "./picks";

// Head-to-toe outfits: one photo, then everything needed to wear it.
export type FullLook = { id: string; by: string; alt: string; title: string; short: string; why: string; items: [string, Pick][] };

const s = (name: string, query: string): Pick => ({ name, query, why: "", check: "" });
const x = (name: string, asin: string): Pick => ({ name, query: name, url: `https://www.amazon.in/dp/${asin}`, why: "", check: "" });

export const FULL_LOOKS: Record<string, FullLook[]> = {
  "ethnic-outfits-2027": [
    { id: "1679006831648-7c9ea12e5807", by: "Sabesh Photography LTD", alt: "Woman in a sea green silk saree with temple jewellery and green bangles", short: "Sea green silk", title: "Sea green silk with temple jewellery",
      why: "Blue-green is Pantone's colour for 2027. The saree and blouse are one shade, so the jewellery stands out.",
      items: [["Saree", s("Sea green silk saree", "sea green banarasi silk saree with blouse")], ["Long necklace", x("Visaga Aura Lakshmi long haram set", "B0HH4FFPL8")], ["Earrings", s("Temple jhumkas with stones", "temple jewellery jhumka earrings red green stone")], ["Forehead", s("Maang tikka", "temple maang tikka gold red green")], ["Bangles", s("Green and gold bangles", "green silk thread bangles gold set women")], ["Bag", x("Mahvarya silk potli bag, golden", "B0FCGT2RGP")], ["Shoes", s("Gold flat sandals", "women gold ethnic flat sandals")]] },
    { id: "1612595391900-29390866733a", by: "Kuppism", alt: "Woman in a cream and gold saree with a maroon blouse and beaded necklace", short: "Cream and gold", title: "Cream and gold with a maroon blouse",
      why: "A blouse in a different colour makes a simple saree look new. Any maroon blouse you have will do.",
      items: [["Saree", s("Cream saree with gold border", "kerala kasavu cotton saree gold border")], ["Blouse", s("Maroon puff sleeve blouse", "maroon silk readymade blouse puff sleeve")], ["Necklace", s("Gold coin necklace", "gold plated coin necklace kasu mala")], ["Choker", s("Red bead choker", "red bead gold choker necklace traditional")], ["Earrings", s("Small gold jhumkas", "small gold plated jhumka earrings")], ["Bangles", s("Maroon glass bangles", "maroon glass bangles set women")], ["Hair", s("Jasmine string", "artificial jasmine gajra hair")], ["Shoes", s("Kolhapuri sandals", "women kolhapuri chappal tan")]] },
    { id: "1610030468706-9a6dbad49b0a", by: "Bulbul Ahmed", alt: "Woman holding out the gold pallu of a rust orange silk saree", short: "Rust and gold", title: "Rust silk with a gold pallu",
      why: "Rust and terracotta are popular now, and the wide gold pallu makes it right for a wedding.",
      items: [["Saree", s("Rust orange silk saree", "rust orange silk saree gold zari pallu")], ["Blouse", s("Plain gold blouse", "gold brocade readymade blouse women")], ["Earrings", x("I Jewels matt gold chandbalis", "B09PY1BDX8")], ["Bangles", s("Matt gold bangles", "matte gold bangles set of 4 temple")], ["Ring", s("Adjustable stone ring", "gold plated adjustable cocktail ring kundan")], ["Bag", x("Duchess embroidered potli bag", "B0GGJ1TPV7")], ["Shoes", s("Gold block heels", "women gold block heel ethnic sandals")]] },
    { id: "1610189026297-df356264479c", by: "Bulbul Ahmed", alt: "Woman in a purple saree woven with pink leaves", short: "Purple jamdani", title: "Purple weave with silver",
      why: "Handwoven styles such as jamdani are back. Check the label, because many listings are printed or powerloom.",
      items: [["Saree", s("Purple jamdani saree", "purple pink jamdani saree")], ["Blouse", s("Blue full sleeve blouse", "royal blue net full sleeve readymade blouse")], ["Earrings", s("Silver drop earrings", "oxidised silver long drop earrings women")], ["Bangles", s("Silver cuff bracelet", "oxidised silver kada cuff women")], ["Bag", s("Silver clutch", "silver embroidered clutch women ethnic")], ["Shoes", s("Silver flats", "women silver ethnic flats juttis")]] },
    { id: "1669195215876-0acc61f8195f", by: "nikhil uttam", alt: "Woman in a teal flower print Anarkali with a pink border", short: "Teal Anarkali", title: "Teal printed Anarkali",
      why: "A cotton Anarkali is full like a gown but easy to walk and sit in. Good for a day function.",
      items: [["Outfit", s("Teal floral Anarkali set", "teal blue floral cotton anarkali kurta set")], ["Earrings", s("Oxidised jhumkas", "oxidised silver jhumka earrings")], ["Dupatta", s("Pink cotton dupatta", "pink cotton dupatta women")], ["Bangles", s("Pink and blue bangles", "silk thread bangles pink blue set")], ["Bag", s("Block print sling bag", "block print cotton sling bag women")], ["Shoes", s("Tan juttis", "women tan leather juttis")]] },
    { id: "1669195987507-725d571cfbb2", by: "nikhil uttam", alt: "Woman in a pink printed Anarkali with matching trousers and dupatta", short: "Pink block print", title: "Pink block print, head to toe",
      why: "Kurta, trousers and dupatta come as one set, so there is nothing to match. Wear the kurta alone later.",
      items: [["Outfit", s("Pink printed kurta set with dupatta", "pink block print anarkali set with dupatta")], ["Earrings", x("I Jewels kundan pearl chandbalis", "B07QD9X8YH")], ["Bindi", s("Small bindis", "small maroon bindi packet")], ["Bangles", s("Rose gold bangles", "rose gold bangles set women thin")], ["Bag", s("Beige potli bag", "beige potli bag embroidered")], ["Shoes", s("Embroidered juttis", "women embroidered juttis pink")]] },
    { id: "1678536517273-f1ec164966ea", by: "nikhil uttam", alt: "Woman in a long white dress with pink and green flower print", short: "White floral gown", title: "Long white floral gown",
      why: "One piece, no dupatta to manage. Easy for travel, a sangeet or a naming ceremony.",
      items: [["Outfit", s("White floral ethnic gown", "white floral print ethnic gown women long")], ["Earrings", x("Peora kundan earrings with maang tikka", "B08MY1QYNK")], ["Ring", s("Green stone ring", "green stone adjustable ring gold plated")], ["Watch", x("Sonata Festive watch for women", "B0DJM58J4G")], ["Bag", s("Pearl clutch", "pearl clutch purse women party")], ["Shoes", s("Clear block heels", "women transparent block heels")]] },
    { id: "1649139798873-683a18de1151", by: "nikhil uttam", alt: "Woman in a peach printed kurta with palazzo and dupatta", short: "Peach palazzo set", title: "Peach kurta with palazzo",
      why: "Wide palazzos and shararas are still in, and they stay cool on a warm day.",
      items: [["Outfit", s("Peach kurta palazzo set", "peach printed kurta palazzo dupatta set")], ["Choker", s("Silver choker set", "oxidised silver choker necklace set with earrings")], ["Earrings", s("Silver chandbalis", "silver chandbali earrings women")], ["Bangles", s("Silver bangles", "oxidised silver bangles set")], ["Bag", s("Embroidered sling bag", "embroidered ethnic sling bag women")], ["Shoes", s("Silver heeled sandals", "women silver low heel sandals")]] },
    { id: "1638457130797-ce36c8dbe3dd", by: "Bulbul Ahmed", alt: "Woman in a mauve lehenga with a long embroidered jacket top", short: "Mauve jacket lehenga", title: "Mauve lehenga with a long jacket",
      why: "Jacket lehengas are on several 2027 trend lists. The jacket does the work of a dupatta.",
      items: [["Outfit", s("Jacket style lehenga", "jacket style lehenga embroidered mauve")], ["Earrings", x("I Jewels chandbalis with maang tikka", "B0BSC97HRM")], ["Bangles", s("Gold kada pair", "gold plated kada pair women")], ["Ring", s("Kundan ring", "kundan adjustable ring women")], ["Bag", s("Gold box clutch", "gold box clutch women wedding")], ["Shoes", s("Gold wedges", "women gold wedge heels ethnic")]] },
    { id: "1785613589920-90b1149250d1", by: "MOHAMMAD AL JANNAT RAKIN", alt: "Man in a navy sherwani with white trousers, sunglasses and black loafers", short: "Navy for men", title: "Navy sherwani for men",
      why: "Plain navy suits a brother, a friend or a guest. White trousers keep it light.",
      items: [["Outfit", s("Navy sherwani", "men navy blue sherwani set plain")], ["Trousers", s("White churidar or trousers", "men white churidar pyjama cotton")], ["Pocket square", s("White pocket square", "men white pocket square cotton")], ["Watch", s("Black strap watch", "men analog watch black leather strap")], ["Sunglasses", s("Black sunglasses", "men black wayfarer sunglasses")], ["Shoes", s("Black loafers", "men black formal loafers")]] },
  ],
};

// Sankranti in Andhra Pradesh and Telangana: one outfit for each main day.
export type FestivalDay = { day: string; date: string; id: string; by: string; alt: string; title: string; why: string; items: [string, Pick][] };
export const FESTIVAL_DAYS: Record<string, FestivalDay[]> = {
  "sankranti-outfits": [
    { day: "Bhogi", date: "Thursday, 14 January", id: "1615573678157-69c7fce87d54", by: "Frédéric Barriol", alt: "Woman in a yellow and maroon saree walking across a temple courtyard", title: "Cotton for the bonfire morning",
      why: "You're up before sunrise and standing near a fire. Wear cotton, tuck the pallu in and keep a shawl for the cold.",
      items: [["Saree", s("Yellow and maroon cotton saree", "yellow maroon cotton saree zari border")], ["Blouse", s("Red cotton blouse", "red cotton readymade blouse women")], ["Shawl", s("Warm cotton shawl", "women cotton woollen shawl plain maroon")], ["Earrings", s("Small gold studs", "small gold plated traditional stud earrings")], ["Bangles", s("Red glass bangles", "red glass bangles set women")], ["Shoes", s("Kolhapuri sandals", "women kolhapuri chappal tan")]] },
    { day: "Sankranti", date: "Friday, 15 January", id: "1618901185975-d59f7091bcfe", by: "inesh thamotharampillai", alt: "Woman in a plain red saree sitting on temple steps", title: "Red and gold for the big day",
      why: "New clothes, the puja and all the family photos. This is the day for silk and your best jewellery.",
      items: [["Saree", s("Plain red silk saree", "plain red silk saree zari border")], ["Blouse", s("Gold brocade blouse", "gold brocade readymade blouse women")], ["Necklace", x("Visaga Aura Lakshmi long haram set", "B0HH4FFPL8")], ["Earrings", s("Temple jhumkas", "temple jewellery jhumka earrings gold")], ["Waist", s("Gold vaddanam", "gold plated vaddanam waist belt temple")], ["Bangles", s("Temple bangles", "temple jewellery bangles set gold plated")], ["Hair", s("Jasmine string", "artificial jasmine gajra hair")], ["Bag", x("Mahvarya silk potli bag, golden", "B0FCGT2RGP")], ["Shoes", s("Gold flat sandals", "women gold ethnic flat sandals")]] },
    { day: "Kanuma", date: "Saturday, 16 January", id: "1723816854784-2863a440613b", by: "Arun Prakash", alt: "Woman in a cream saree holding a basket of flowers between stone pillars", title: "Cream and gold for visiting",
      why: "A quieter day for visiting relatives. Light colours and light jewellery, so you can sit, eat and travel easily.",
      items: [["Saree", s("Cream saree with gold border", "cream gold border cotton silk saree")], ["Blouse", s("Cream embroidered blouse", "cream gold embroidered readymade blouse")], ["Necklace", s("Green bead necklace", "green beads necklace gold pendant traditional")], ["Earrings", x("I Jewels kundan pearl chandbalis", "B07QD9X8YH")], ["Bangles", s("Thin gold bangles", "gold plated thin bangles set of 6")], ["Bag", s("Embroidered sling bag", "embroidered ethnic sling bag women")], ["Shoes", s("Embroidered juttis", "women embroidered juttis")]] },
  ],
};
