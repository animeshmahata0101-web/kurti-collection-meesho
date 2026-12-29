// ============================================================
// SINGLE WHATSAPP NUMBER CONFIG — Update your 10-digit Indian number with 91 prefix
// Example: "919876543210"
// ============================================================
export const WHATSAPP_NUMBER = "918955137985";

export const STORE_INFO = {
  name: "Kurti Collection",
  handle: "@kurti_collection_7788",
  instagramUrl: "https://www.instagram.com/kurti_collection_7788",
  whatsappNumber: WHATSAPP_NUMBER,
  singlePrice: 600,
  singleMrp: 999,
  comboPrice: 1000,
  comboGroupSize: 3,
  comboSavingsPerGroup: 800,
  prepaidNotice: "Prepaid Orders Only (UPI / GPay / PhonePe) • No COD",
};

export type CategoryChip = "all" | "single" | "combo" | "limited";
export type SizeOption = "M" | "L" | "XL" | "XXL";

export const ALL_SIZES: SizeOption[] = ["M", "L", "XL", "XXL"];

export const SIZE_GUIDE = [
  { size: "M", chest: "38\"", waist: "34\"", hip: "40\"", length: "44\"" },
  { size: "L", chest: "40\"", waist: "36\"", hip: "42\"", length: "44\"" },
  { size: "XL", chest: "42\"", waist: "38\"", hip: "44\"", length: "45\"" },
  { size: "XXL", chest: "44\"", waist: "40\"", hip: "46\"", length: "45\"" },
];

export interface KurtiProduct {
  id: string;
  name: string;
  shortDesc: string;
  fabric: string;
  type: "single" | "combo";
  eligibleForCombo: boolean;
  price: number;
  mrp: number;
  discountLabel: string;
  stockBadge: "Limited Stock" | "Only 4 Left" | "Only 3 Left" | "Fast Selling";
  isLimited: boolean;
  rating: number;
  reviewsCount: number;
  images: string[];
  sizes: SizeOption[];
}

export const PRODUCTS: KurtiProduct[] = [
  {
    id: "crimson-sequin-set",
    name: "Crimson Sequin Chikankari Dress Set",
    shortDesc: "Modal cotton kurta + matching palazzo",
    fabric: "Modal Cotton",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Limited Stock",
    isLimited: true,
    rating: 4.8,
    reviewsCount: 124,
    images: [
      "/images/kurtis/crimson-sequin-front.jpg",
      "/images/kurtis/crimson-sequin-back.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "midnight-black-set",
    name: "Midnight Black Chikankari Dress Set",
    shortDesc: "Black-on-black floral threadwork kurta set",
    fabric: "Soft Georgette",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Only 4 Left",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 168,
    images: [
      "/images/kurtis/black-front.jpg",
      "/images/kurtis/black-back.jpg",
      "/images/kurtis/black-detail.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "rani-pink-anarkali",
    name: "Rani Pink Scalloped Anarkali Set",
    shortDesc: "Flared mulmul Anarkali with cutwork neck",
    fabric: "Mulmul Cotton",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Only 3 Left",
    isLimited: true,
    rating: 4.8,
    reviewsCount: 95,
    images: [
      "/images/kurtis/rani-pink-front.jpg",
      "/images/kurtis/pastel-pink-back.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "sunlit-mustard-set",
    name: "Sunlit Mustard Haldi Kurti Set",
    shortDesc: "Marigold cotton kurta with white palazzo",
    fabric: "Cambric Cotton",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Limited Stock",
    isLimited: true,
    rating: 4.7,
    reviewsCount: 142,
    images: [
      "/images/kurtis/mustard-front.jpg",
      "/images/kurtis/mustard-back.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "rust-maroon-dupatta-set",
    name: "Rust Maroon 3-Pc Dupatta Dress Set",
    shortDesc: "Kurta, palazzo & tasselled chiffon dupatta",
    fabric: "Rayon Slub",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Fast Selling",
    isLimited: true,
    rating: 4.8,
    reviewsCount: 89,
    images: [
      "/images/kurtis/rust-dupatta-front.jpg",
      "/images/kurtis/rust-dupatta-back.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "lavender-mist-set",
    name: "Lavender Mist Dupatta Dress Set",
    shortDesc: "Pastel lilac Chikankari 3-piece set",
    fabric: "Modal Cotton",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Only 4 Left",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 112,
    images: [
      "/images/kurtis/lavender-dupatta-front.jpg",
      "/images/kurtis/violet-back.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "wine-scallop-anarkali",
    name: "Deep Wine Scalloped Anarkali Set",
    shortDesc: "Evening cutwork hem & neck stole",
    fabric: "Crushed Mulmul",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Only 3 Left",
    isLimited: true,
    rating: 4.8,
    reviewsCount: 76,
    images: [
      "/images/kurtis/wine-scallop-front.jpg",
      "/images/kurtis/crimson-sequin-back.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "royal-cobalt-set",
    name: "Royal Cobalt Chikankari Dress Set",
    shortDesc: "Indigo blue embroidered straight kurta set",
    fabric: "Pure Cotton",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Limited Stock",
    isLimited: false,
    rating: 4.6,
    reviewsCount: 64,
    images: [
      "/images/kurtis/cobalt-detail.jpg",
      "/images/kurtis/black-detail.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "meadow-lime-set",
    name: "Meadow Lime Daily Chikankari Set",
    shortDesc: "Pistachio green breathable office kurta set",
    fabric: "Cotton Voile",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Fast Selling",
    isLimited: false,
    rating: 4.7,
    reviewsCount: 83,
    images: [
      "/images/kurtis/lime-kurta-front.jpg",
      "/images/kurtis/mustard-back.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "blush-rose-set",
    name: "Blush Rose Chikankari Dress Set",
    shortDesc: "Powder-pink kurta & embroidered pants",
    fabric: "Soft Modal",
    type: "single",
    eligibleForCombo: true,
    price: 600,
    mrp: 999,
    discountLabel: "40% OFF",
    stockBadge: "Limited Stock",
    isLimited: true,
    rating: 4.8,
    reviewsCount: 105,
    images: [
      "/images/kurtis/pastel-pink-back.jpg",
      "/images/kurtis/lavender-dupatta-front.jpg",
    ],
    sizes: ALL_SIZES,
  },
  // Pre-made 3-for-₹1000 Combo Packs
  {
    id: "combo-festive-trio",
    name: "3-Set Festive Trio Combo (Crimson + Black + Rani)",
    shortDesc: "Pack of 3 full Chikankari dress sets",
    fabric: "Cotton & Modal Mix",
    type: "combo",
    eligibleForCombo: false,
    price: 1000,
    mrp: 2997,
    discountLabel: "67% OFF",
    stockBadge: "Limited Stock",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 210,
    images: [
      "/images/kurtis/crimson-sequin-front.jpg",
      "/images/kurtis/black-front.jpg",
      "/images/kurtis/rani-pink-front.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "combo-pastel-trio",
    name: "3-Set Pastel & Dupatta Combo (Lavender + Rust + Blush)",
    shortDesc: "Pack of 3 breezy cotton & dupatta sets",
    fabric: "Modal & Rayon Slub",
    type: "combo",
    eligibleForCombo: false,
    price: 1000,
    mrp: 2997,
    discountLabel: "67% OFF",
    stockBadge: "Only 4 Left",
    isLimited: true,
    rating: 4.9,
    reviewsCount: 154,
    images: [
      "/images/kurtis/lavender-dupatta-front.jpg",
      "/images/kurtis/rust-dupatta-front.jpg",
      "/images/kurtis/pastel-pink-back.jpg",
    ],
    sizes: ALL_SIZES,
  },
  {
    id: "combo-daily-haldi-trio",
    name: "3-Set Daily & Haldi Combo (Mustard + Lime + Cobalt)",
    shortDesc: "Pack of 3 summer pure-cotton dress sets",
    fabric: "100% Pure Cotton",
    type: "combo",
    eligibleForCombo: false,
    price: 1000,
    mrp: 2997,
    discountLabel: "67% OFF",
    stockBadge: "Fast Selling",
    isLimited: true,
    rating: 4.8,
    reviewsCount: 132,
    images: [
      "/images/kurtis/mustard-front.jpg",
      "/images/kurtis/lime-kurta-front.jpg",
      "/images/kurtis/cobalt-detail.jpg",
    ],
    sizes: ALL_SIZES,
  },
];

export const CATEGORY_CHIPS: { key: CategoryChip; label: string }[] = [
  { key: "all", label: "All Kurtis" },
  { key: "single", label: "₹600 Single Sets" },
  { key: "combo", label: "3 for ₹1000 Combo" },
  { key: "limited", label: "Limited Stock" },
];
