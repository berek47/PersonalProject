export type Category = "women" | "men" | "wedding";

export type Piece = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export type Product = {
  slug: string;
  look: number;
  name: string;
  price: number;
  categories: Category[];
  isNew?: boolean;
  image: string; // full-body cut-out (transparent)
  short: string;
  description: string;
  details: string[];
  palette: string;
  pieces: Piece[];
};

const look = (n: number) => `/images/looks/look-${String(n).padStart(2, "0")}.webp`;
const piece = (n: number, k: "a" | "b" | "c") => `/images/pieces/look-${String(n).padStart(2, "0")}-${k}.webp`;

export const products: Product[] = [
  {
    slug: "gold-embroidered-kemis",
    look: 1,
    name: "Gold Embroidered Kemis",
    price: 168,
    categories: ["women"],
    isNew: true,
    image: look(1),
    short: "Full A-line kemis with a gold tibeb column from neck to hem.",
    description:
      "Handwoven cotton kemis with a full A-line skirt. A column of gold tibeb runs from the neckline to the hem, with matching embroidered cuffs and a mekenet belt.",
    details: ["Handwoven cotton", "Hand-embroidered gold tibeb", "Floor length, A-line", "Matching mekenet belt included"],
    palette: "Ivory and gold",
    pieces: [
      { id: "gold-embroidered-kemis-dress", name: "Gold Embroidered Kemis", price: 168, image: piece(1, "a") },
      { id: "gold-tibeb-mekenet", name: "Gold Tibeb Mekenet Belt", price: 38, image: piece(1, "b") },
      { id: "gold-filigree-earrings", name: "Gold Filigree Studs", price: 54, image: piece(1, "c") },
    ],
  },
  {
    slug: "elegant-white-kemis",
    look: 2,
    name: "Elegant White Kemis",
    price: 198,
    categories: ["women"],
    isNew: true,
    image: look(2),
    short: "Chiffon kemis with a gold V-neck, shown with a sheer netela.",
    description:
      "Long-sleeved chiffon kemis with a gold embroidered V-neck and geometric tibeb at the waist. Shown with a sheer netela edged in woven gold.",
    details: ["Soft chiffon", "Gold geometric tibeb", "Long sleeves", "Sheer netela with gold border"],
    palette: "White and gold",
    pieces: [
      { id: "elegant-white-kemis-dress", name: "Elegant White Kemis", price: 198, image: piece(2, "a") },
      { id: "gold-border-netela", name: "Gold-Border Netela", price: 46, image: piece(2, "b") },
      { id: "meskel-cross-necklace", name: "Meskel Cross Necklace", price: 62, image: piece(2, "c") },
    ],
  },
  {
    slug: "modern-habesha-dress",
    look: 3,
    name: "Modern Habesha Dress",
    price: 249,
    categories: ["women"],
    isNew: true,
    image: look(3),
    short: "Fitted cream dress with a gold tibeb bodice and hem.",
    description:
      "Fitted cream dress with three-quarter sleeves, a geometric tibeb band across the bodice and a wide embroidered hem. Cut close to the body for weddings and evening events.",
    details: ["Structured cotton blend", "Geometric gold tibeb", "Three-quarter sleeves", "Fitted waist with belt"],
    palette: "Cream and gold",
    pieces: [
      { id: "modern-habesha-dress-dress", name: "Modern Habesha Dress", price: 249, image: piece(3, "a") },
      { id: "tibeb-clutch", name: "Tibeb Clutch", price: 74, image: piece(3, "b") },
      { id: "engraved-gold-bangles", name: "Engraved Gold Bangles", price: 58, image: piece(3, "c") },
    ],
  },
  {
    slug: "classic-habesha-kemis",
    look: 4,
    name: "Classic Habesha Kemis",
    price: 158,
    categories: ["women"],
    isNew: true,
    image: look(4),
    short: "Off-the-shoulder kemis with gold tibeb straps.",
    description:
      "Off-the-shoulder kemis with gold tibeb straps, an embroidered waistband and a single embroidered stripe down the skirt. Comes with matching arm cuffs.",
    details: ["Handwoven cotton", "Off-the-shoulder neckline", "Gold tibeb straps & waist", "Matching arm cuffs"],
    palette: "Cream and gold",
    pieces: [
      { id: "classic-habesha-kemis-dress", name: "Classic Habesha Kemis", price: 158, image: piece(4, "a") },
      { id: "tibeb-arm-cuffs", name: "Tibeb Arm Cuffs", price: 32, image: piece(4, "b") },
      { id: "filigree-hair-pin", name: "Filigree Hair Pin", price: 28, image: piece(4, "c") },
    ],
  },
  {
    slug: "emerald-tibeb-kemis",
    look: 5,
    name: "Emerald Tibeb Kemis",
    price: 215,
    categories: ["women"],
    image: look(5),
    short: "Cream handwoven cotton with emerald and gold tibeb.",
    description:
      "Cream handwoven cotton with puffed sleeves, an embroidered yoke and a deep emerald and gold tibeb border at the hem.",
    details: ["Handwoven cotton", "Emerald & gold tibeb", "Puffed long sleeves", "Slim embroidered belt"],
    palette: "Cream, emerald and gold",
    pieces: [
      { id: "emerald-tibeb-kemis-dress", name: "Emerald Tibeb Kemis", price: 215, image: piece(5, "a") },
      { id: "emerald-netela", name: "Emerald Netela", price: 52, image: piece(5, "b") },
      { id: "lalibela-cross-necklace", name: "Lalibela Cross Necklace", price: 66, image: piece(5, "c") },
    ],
  },
  {
    slug: "royal-gold-tunic-set",
    look: 6,
    name: "Royal Gold Tunic Set",
    price: 189,
    categories: ["men", "wedding"],
    image: look(6),
    short: "White tunic and trousers with a gold mandarin collar.",
    description:
      "Long white tunic with a gold embroidered mandarin collar, placket and cuffs, sold with slim matching trousers. Add the gold-border gabi for weddings and holidays.",
    details: ["Tunic + trousers set", "Gold embroidered collar & placket", "Embroidered cuffs", "Gold-border gabi available"],
    palette: "White and gold",
    pieces: [
      { id: "royal-gold-tunic", name: "Royal Gold Tunic Set", price: 189, image: piece(6, "a") },
      { id: "gold-border-gabi", name: "Gold-Border Gabi", price: 64, image: piece(6, "b") },
      { id: "leather-sandals", name: "Handmade Leather Sandals", price: 48, image: piece(6, "c") },
    ],
  },
  {
    slug: "heritage-habesha-shirt",
    look: 7,
    name: "Heritage Habesha Shirt",
    price: 112,
    categories: ["men"],
    image: look(7),
    short: "A modern shirt with a gold and black tibeb collar.",
    description:
      "Cream cotton shirt with a gold and black geometric tibeb collar and chest panel. Wear it with tailored trousers or jeans.",
    details: ["Cotton shirting", "Gold & black tibeb collar", "Embroidered cuffs", "Regular fit"],
    palette: "Cream, gold and black",
    pieces: [
      { id: "heritage-habesha-shirt-top", name: "Heritage Habesha Shirt", price: 112, image: piece(7, "a") },
      { id: "tailored-cream-trousers", name: "Tailored Cream Trousers", price: 46, image: piece(7, "b") },
      { id: "leather-loafers", name: "Leather Loafers", price: 72, image: piece(7, "c") },
    ],
  },
  {
    slug: "bridal-kaba-kemis",
    look: 8,
    name: "Bridal Kaba & Kemis",
    price: 560,
    categories: ["wedding", "women"],
    image: look(8),
    short: "Bridal kemis with a black velvet kaba cape.",
    description:
      "Bridal kemis covered in gold tibeb, worn under a floor-length black velvet kaba with heavy gold embroidery on the edges and shoulders. Made to measure for each bride.",
    details: ["Bridal kemis + velvet kaba", "Dense hand embroidery", "Made to measure", "Crown sold separately"],
    palette: "White, black velvet and gold",
    pieces: [
      { id: "bridal-kaba-cape", name: "Bridal Velvet Kaba", price: 320, image: piece(8, "a") },
      { id: "bridal-gold-kemis", name: "Bridal Gold Kemis", price: 280, image: piece(8, "b") },
      { id: "gold-bridal-crown", name: "Gold Bridal Crown", price: 95, image: piece(8, "c") },
    ],
  },
];

export const collections: Record<
  string,
  { title: string; eyebrow: string; blurb: string; image: string; filter: (p: Product) => boolean }
> = {
  women: {
    title: "Women",
    eyebrow: "The Women's Collection",
    blurb: "Habesha kemis in handwoven cotton and chiffon, finished with hand-embroidered tibeb.",
    image: "/images/collections/women.webp",
    filter: (p) => p.categories.includes("women") && !p.categories.includes("wedding"),
  },
  men: {
    title: "Men",
    eyebrow: "The Men's Collection",
    blurb: "Tunics, shirts and gabi with gold and black tibeb.",
    image: "/images/collections/men.webp",
    filter: (p) => p.categories.includes("men"),
  },
  wedding: {
    title: "Wedding",
    eyebrow: "The Wedding Collection",
    blurb: "Bridal kaba and kemis, plus matching sets for the groom.",
    image: "/images/collections/wedding.webp",
    filter: (p) => p.categories.includes("wedding"),
  },
  "new-arrivals": {
    title: "New Arrivals",
    eyebrow: "Just Arrived",
    blurb: "The newest pieces in the shop.",
    image: "/images/collections/women.webp",
    filter: (p) => !!p.isNew,
  },
};

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export const allPieces = products.flatMap((p) => p.pieces.map((pc) => ({ ...pc, product: p })));

export const sizes = ["XS", "S", "M", "L", "XL", "XXL", "Custom"] as const;
