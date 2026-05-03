// Local fallback catalog — mirrors what the backend seeds.
// Used when NEXT_PUBLIC_API_URL is empty (e.g. preview deploys without a backend).

import type { Product } from "./api";

export const FALLBACK_CATEGORIES = [
  "All",
  "Storage",
  "Tableware",
  "Lighting",
  "Decor",
  "Desk",
  "Jewelry",
  "Kitchen",
];

export const FALLBACK_PRODUCTS: Product[] = [
  { id: "1", slug: "kindara-basket", name: "Kindara Woven Basket", art: "Basket", price: 145000, compareAt: 175000, stock: 12, short: "Hand-woven storage basket with rattan handle.", description: "A medium-sized basket woven from split bamboo and finished with a polished rattan handle. Each piece takes our weavers in Sylhet roughly four days to complete.", details: ["Dimensions: 32 cm × 32 cm × 28 cm", "Material: Sun-dried Muli bamboo, rattan", "Finish: Natural beeswax, food-safe", "Handcrafted in Sylhet, Bangladesh"], badge: "Bestseller", category: { id: "c1", slug: "storage", name: "Storage" } },
  { id: "2", slug: "ranna-cup", name: "Ranna Tumbler — Set of 2", art: "Cup", price: 68000, compareAt: null, stock: 28, short: "A pair of bamboo tumblers, ideal for water or tea.", description: "Carved from a single section of mature bamboo and lined with food-safe lacquer.", details: ["Dimensions: 8 cm dia × 12 cm tall", "Material: 4-year aged Muli bamboo", "Capacity: 250 ml each", "Hand-wash only"], badge: null, category: { id: "c2", slug: "tableware", name: "Tableware" } },
  { id: "3", slug: "alo-lantern", name: "Alo Pendant Lantern", art: "Lamp", price: 320000, compareAt: null, stock: 6, short: "Hanging lantern that throws a warm, slatted glow.", description: "A lantern shade hand-built around a steel armature.", details: ["Dimensions: 28 cm dia × 38 cm tall", "Material: Bamboo, jute, mild steel armature", "Bulb: E27 (not included)", "Cord length: 3 metres"], badge: "New", category: { id: "c3", slug: "lighting", name: "Lighting" } },
  { id: "4", slug: "thala-plate", name: "Thala Serving Plate", art: "Plate", price: 95000, compareAt: null, stock: 18, short: "Wide bamboo serving plate for fruits & breads.", description: "Pressed from layered bamboo strips and shaped over three days.", details: ["Dimensions: 28 cm dia × 4 cm", "Material: Pressed laminated bamboo", "Finish: Plant-based oil", "Wipe clean with damp cloth"], badge: null, category: { id: "c2", slug: "tableware", name: "Tableware" } },
  { id: "5", slug: "shor-flute", name: "Shor Pen Holder", art: "Flute", price: 54000, compareAt: null, stock: 34, short: "Single-segment desk holder for pens and brushes.", description: "A natural section of bamboo, sanded and oiled, with carved finger-grooves.", details: ["Dimensions: 7 cm dia × 14 cm", "Material: Aged Muli bamboo", "Finish: Linseed oil"], badge: null, category: { id: "c4", slug: "desk", name: "Desk" } },
  { id: "6", slug: "pata-mat", name: "Pata Wall Hanging", art: "Mat", price: 185000, compareAt: null, stock: 4, short: "Loomed wall hanging in alternating tones.", description: "A wall piece woven on a traditional pit loom in Tangail.", details: ["Dimensions: 60 cm × 90 cm", "Material: Two-tone cured bamboo, jute", "Includes: Bamboo dowel + cotton cord"], badge: "Limited", category: { id: "c5", slug: "decor", name: "Decor" } },
  { id: "7", slug: "kankan-bangle", name: "Kankan Bangle", art: "Bangle", price: 32000, compareAt: null, stock: 42, short: "Hand-carved bamboo bangle with terracotta inlay.", description: "A slender bangle turned on a hand lathe.", details: ["Inner diameter: 6.4 cm", "Material: Bamboo, terracotta lacquer", "Available in: Natural, smoked"], badge: null, category: { id: "c6", slug: "jewelry", name: "Jewelry" } },
  { id: "8", slug: "phool-vase", name: "Phool Bud Vase", art: "Vase", price: 78000, compareAt: null, stock: 14, short: "Slim-necked bamboo vase for fresh-cut stems.", description: "Carved from a wide section of bamboo with a glass insert for fresh flowers.", details: ["Dimensions: 11 cm dia × 22 cm", "Material: Bamboo, removable glass insert", "Holds 250 ml of water"], badge: null, category: { id: "c5", slug: "decor", name: "Decor" } },
  { id: "9", slug: "rongin-coaster", name: "Rongin Coasters — Set of 4", art: "Coaster", price: 42000, compareAt: null, stock: 56, short: "Round bamboo coasters with concentric grain.", description: "Pressed bamboo coasters with sealed edges. Heat- and moisture-resistant.", details: ["Dimensions: 10 cm dia × 0.8 cm", "Material: Pressed bamboo, cork", "Set: 4 pieces, jute-tied"], badge: null, category: { id: "c2", slug: "tableware", name: "Tableware" } },
  { id: "10", slug: "baju-chime", name: "Baju Wind Chime", art: "Chime", price: 69000, compareAt: null, stock: 22, short: "Five-tube chime tuned to a soft pentatonic scale.", description: "Five tubes of seasoned bamboo, hand-tuned to ring softly in a breeze.", details: ["Length: 60 cm overall", "Tubes: 5, varying length", "Tuned scale: Pentatonic"], badge: null, category: { id: "c5", slug: "decor", name: "Decor" } },
  { id: "11", slug: "kata-board", name: "Kata Cutting Board", art: "Board", price: 118000, compareAt: null, stock: 16, short: "Edge-grain bamboo board, kind to knives.", description: "Made from end-grain bamboo strips bonded with food-safe resin.", details: ["Dimensions: 36 cm × 24 cm × 1.8 cm", "Material: End-grain bamboo", "Finish: Mineral oil", "Care: Oil monthly"], badge: null, category: { id: "c7", slug: "kitchen", name: "Kitchen" } },
  { id: "12", slug: "kankan-smoked", name: "Kankan Bangle — Smoked", art: "Bangle", price: 36000, compareAt: null, stock: 27, short: "Smoked finish bangle, deep coffee tones.", description: "Finished with a slow smoke cure that draws out a deep coffee-brown color.", details: ["Inner diameter: 6.4 cm", "Material: Smoke-cured bamboo"], badge: null, category: { id: "c6", slug: "jewelry", name: "Jewelry" } },
];
