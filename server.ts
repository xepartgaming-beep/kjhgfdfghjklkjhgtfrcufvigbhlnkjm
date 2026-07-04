/**
 * Central content/data file for the site.
 *
 * NOTE: This file was reconstructed after the original got overwritten with
 * CSS content. The shapes below match exactly what routes/index.tsx,
 * routes/category.$slug.tsx and components/VideoCard.tsx expect — but the
 * actual TEXT (phone number, email, video IDs, testimonials, brand names)
 * are placeholders. Search for "TODO" and replace with your real info.
 */

/* ───────────── TYPES ───────────── */

export type VideoItem = {
  title: string;
  /** YouTube video ID — if present, the card is playable. */
  youtubeId?: string;
  /** Fallback/poster image, used when there's no youtubeId (shows a "SOON" badge). */
  thumbnail?: string;
  duration?: string;
  aspect?: "video" | "portrait" | "square";
};

export type Category = {
  slug: string;
  title: string;
  short: string;
  long: string;
  emoji: string;
  /** Key into the ICONS map defined in index.tsx / category.$slug.tsx */
  iconKey:
    | "sprout" | "store" | "smartphone" | "shirt" | "gem"
    | "food" | "paw" | "bike" | "home" | "heart" | "bank";
  color: string;
  cover: string;
  videos: VideoItem[];
};

export type Testimonial = { q: string; n: string; r: string };
export type Brand = { name: string };

/* ───────────── SITE / CONTACT INFO ───────────── */
// TODO: replace with your real contact details.
export const SITE = {
  brand: "Ashok Gawali Grafix",
  phone: "+91 91450 26302",
  phoneRaw: "919145026302",
  email: "info@ashokgawaligrafix.com",
  address: "Beed, Maharashtra, India",
  socials: {
    youtube: "https://youtube.com/@ashokgawaligrafix",
    instagram: "https://instagram.com/ashokgawaligrafix",
    facebook: "https://facebook.com/ashokgawaligrafix",
  },
};

/** Builds a wa.me link with a prefilled message. */
export function waUrlFor(message: string) {
  return `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const WA_URL = waUrlFor(
  "Hi, I'm interested in an AI video ad. Please share details.",
);

/* ───────────── HELPERS ───────────── */

/** Generates placeholder sample videos for a category until real ones are added. */
function sampleVideos(
  categoryLabel: string,
  seedBase: string,
  count: number,
  aspect: VideoItem["aspect"] = "video",
): VideoItem[] {
  return Array.from({ length: count }, (_, i) => ({
    title: `${categoryLabel} AI Ad — Sample ${i + 1}`,
    thumbnail: `https://picsum.photos/seed/${seedBase}-${i + 1}/600/800`,
    duration: "0:30",
    aspect,
    // youtubeId: "TODO_PASTE_REAL_YOUTUBE_ID", // add this once you have the real video
  }));
}

/* ───────────── CATEGORIES ───────────── */
// TODO: swap sampleVideos(...) calls for real videos with youtubeId set.
export const CATEGORIES: Category[] = [
  {
    slug: "agriculture-products",
    title: "Agriculture Products",
    short: "Fertilizer, pesticide, seed & Krishi Seva Kendra ads",
    long: "AI-generated commercials for fertilizer brands, pesticide companies, seed suppliers, drip-irrigation, tractors & Krishi Seva Kendras.",
    emoji: "🌾",
    iconKey: "sprout",
    color: "#3f8a3f",
    cover: "https://picsum.photos/seed/agriculture-cover/600/400",
    videos: [
      "Vp7upyUgWTg","vHSw13RV0BU","l_8ZysM2Tjs","CiqgaaWqnxI","CwtfWbygMC8",
      "Um_mHrvF3wA","Te2AoHYYDoU","aQqzZ6ICj-o","hXTZPaeJuTM","cL-DVKYr8EI",
      "C5S25K5ViCs","MDyGVYa7RnM","5QcN61ON7WM","Qb7f_2ulLCU","Ohg9fRC56uo",
      "3zUnY7jRXVQ","8jeWXrB8dDc",
      "CWj1aLEuvK4","NPF70e5HhS0","-Fb25t3Qqo8","HTECAyJ_TJc","Pxcgxww6GAE",
      "fx5dttcLyQo","YEc18bKa0eI","DzR_jh6-Vvw","NT5NUNwN5tM","bVWi56Djuj4",
      "0491ZCMAa_k",
    ].map((id, i) => ({ title: `Agriculture AI Ad ${i + 1}`, youtubeId: id, duration: "0:30", aspect: "portrait" as const })),
  },
  {
    slug: "retail-shops",
    title: "Retail Shops",
    short: "General store & retail business promotions",
    long: "Eye-catching AI video ads for general stores, supermarkets and retail businesses of every size.",
    emoji: "🛍️",
    iconKey: "store",
    color: "#3f6ba8",
    cover: "https://picsum.photos/seed/retail-cover/600/400",
    videos: [
      { title: "Retail Shop AI Ad 1", youtubeId: "-5bH5dgJoD4", duration: "0:30", aspect: "portrait" as const },
    ],
  },
  {
    slug: "mobile-shops",
    title: "Mobile Shops",
    short: "Smartphone & electronics store ads",
    long: "Fast, modern AI commercials for mobile phone shops, electronics dealers and gadget stores.",
    emoji: "📱",
    iconKey: "smartphone",
    color: "#7a4fb5",
    cover: "https://picsum.photos/seed/mobile-cover/600/400",
    videos: [
      { title: "Mobile Shop AI Ad 1", youtubeId: "AiVDJBVldUU", duration: "0:30", aspect: "portrait" as const },
      { title: "Mobile Shop AI Ad 2", youtubeId: "fiUr8EOYaPA", duration: "0:30", aspect: "portrait" as const },
      { title: "Mobile Shop AI Ad 3", youtubeId: "oz4MPfjb17E", duration: "0:30", aspect: "portrait" as const },
      { title: "Mobile Shop AI Ad 4", youtubeId: "uJavBHKBb5M", duration: "0:30", aspect: "portrait" as const },
    ],
  },
  {
    slug: "clothing-fashion",
    title: "Clothing & Fashion",
    short: "Apparel & fashion brand commercials",
    long: "Stylish AI-generated ads for clothing boutiques, fashion brands and garment showrooms.",
    emoji: "👕",
    iconKey: "shirt",
    color: "#c2478a",
    cover: "https://picsum.photos/seed/fashion-cover/600/400",
    videos: sampleVideos("Clothing & Fashion", "fashion", 6, "portrait"),
  },
  {
    slug: "jewellery",
    title: "Jewellery",
    short: "Gold & jewellery showroom ads",
    long: "Premium, elegant AI commercials for gold and jewellery showrooms.",
    emoji: "💍",
    iconKey: "gem",
    color: "#b8860b",
    cover: "https://picsum.photos/seed/jewellery-cover/600/400",
    videos: [
      { title: "Jewellery AI Ad 1", youtubeId: "xOej1G9SLgc", duration: "0:30", aspect: "portrait" as const },
      { title: "Jewellery AI Ad 2", youtubeId: "DWhFGlhK-Eg", duration: "0:30", aspect: "portrait" as const },
    ],
  },
  {
    slug: "restaurants-food",
    title: "Restaurants & Food",
    short: "Restaurant, cafe & food brand promos",
    long: "Mouth-watering AI video ads for restaurants, cafes, cloud kitchens and food brands.",
    emoji: "🍽️",
    iconKey: "food",
    color: "#d1682f",
    cover: "https://picsum.photos/seed/food-cover/600/400",
    videos: sampleVideos("Restaurant & Food", "food", 6, "portrait"),
  },
  {
    slug: "pet-care",
    title: "Pet Care",
    short: "Pet shop & pet food commercials",
    long: "Warm, engaging AI ads for pet shops, pet food brands and veterinary services.",
    emoji: "🐾",
    iconKey: "paw",
    color: "#4f9d8f",
    cover: "https://picsum.photos/seed/pet-cover/600/400",
    videos: sampleVideos("Pet Care", "pet", 6, "portrait"),
  },
  {
    slug: "bike-automobile",
    title: "Bike & Automobile",
    short: "Bike showroom & automobile ads",
    long: "High-energy AI commercials for bike showrooms, automobile dealers and vehicle service centers.",
    emoji: "🏍️",
    iconKey: "bike",
    color: "#455a64",
    cover: "https://picsum.photos/seed/bike-cover/600/400",
    videos: [
      { title: "Bike & Automobile AI Ad 1", youtubeId: "6x8vQLZiA_o", duration: "0:30", aspect: "portrait" as const },
    ],
  },
  {
    slug: "home-furniture",
    title: "Home & Furniture",
    short: "Furniture & home decor commercials",
    long: "Beautiful AI-generated ads for furniture stores, home decor and interior brands.",
    emoji: "🏠",
    iconKey: "home",
    color: "#8d6e63",
    cover: "https://picsum.photos/seed/home-cover/600/400",
    videos: sampleVideos("Home & Furniture", "home", 6, "portrait"),
  },
  {
    slug: "healthcare-wellness",
    title: "Healthcare & Wellness",
    short: "Clinic, pharmacy & wellness ads",
    long: "Trustworthy AI video ads for clinics, pharmacies, wellness centers and healthcare brands.",
    emoji: "❤️",
    iconKey: "heart",
    color: "#e05263",
    cover: "https://picsum.photos/seed/health-cover/600/400",
    videos: [
      { title: "Healthcare & Wellness AI Ad 1", youtubeId: "oRTJIHOW09M", duration: "0:30", aspect: "portrait" as const },
    ],
  },
  {
    slug: "banking-finance",
    title: "Banking & Finance",
    short: "Bank, loan & finance service ads",
    long: "Professional AI commercials for banks, NBFCs, loan providers and finance services.",
    emoji: "🏦",
    iconKey: "bank",
    color: "#2e5aac",
    cover: "https://picsum.photos/seed/finance-cover/600/400",
    videos: [
      { title: "Banking & Finance AI Ad 1", youtubeId: "IDQjo1A8_ak", duration: "0:30", aspect: "portrait" as const },
    ],
  },
];

/* ───────────── HERO SECTION VIDEOS ───────────── */
// Featured videos shown in the scrolling hero marquee (portrait cards).
// TODO: replace with your best/real videos (add youtubeId to make them playable).
export const HERO_VIDEOS: VideoItem[] = [
  { title: "Agriculture AI Ad 1", youtubeId: "fejgI_vIIdk", duration: "0:30", aspect: "portrait" },
  { title: "Agriculture AI Ad 2", youtubeId: "EAfIIESo0-Y", duration: "0:30", aspect: "portrait" },
  { title: "Agriculture AI Ad 3", youtubeId: "RwFffATK-8k", duration: "0:30", aspect: "portrait" },
  { title: "Agriculture AI Ad 4", youtubeId: "EXPom_K8JgY", duration: "0:30", aspect: "portrait" },
  { title: "Agriculture AI Ad 5", youtubeId: "xgmJaaCCuM8", duration: "0:30", aspect: "portrait" },
];

/* ───────────── TESTIMONIALS ───────────── */
// TODO: replace with real client reviews.
export const TESTIMONIALS: Testimonial[] = [
  {
    q: "Our fertilizer brand video got way more views than we expected. Delivered in a day, exactly as promised.",
    n: "Suresh Patil",
    r: "Krishi Seva Kendra Owner",
  },
  {
    q: "Very professional work and quick turnaround. Our jewellery showroom ad looks like a real TV commercial.",
    n: "Meena Shah",
    r: "Jewellery Showroom Owner",
  },
  {
    q: "The AI video for our mobile shop helped us get noticed on Instagram. Great value for the price.",
    n: "Rahul Deshmukh",
    r: "Mobile Shop Owner",
  },
  {
    q: "They understood our restaurant's vibe perfectly and made a video that actually brought in customers.",
    n: "Priya Kulkarni",
    r: "Restaurant Owner",
  },
  {
    q: "Smooth process from start to finish. Ordered on WhatsApp and got the final video within 24 hours.",
    n: "Ganesh Jadhav",
    r: "Automobile Dealer",
  },
  {
    q: "Affordable, fast and good quality — exactly what a small business like ours needed.",
    n: "Anita More",
    r: "Clothing Store Owner",
  },
];

/* ───────────── BRAND LOGOS (placeholder names) ───────────── */
// TODO: replace with your real client/brand names, or swap BrandLogos()
// in index.tsx to render actual logo images instead of text.
export const BRANDS: Brand[] = [
  { name: "Krishi Mitra" },
  { name: "GoldLine Jewels" },
  { name: "SmartCell" },
  { name: "Spice Route" },
  { name: "UrbanWear" },
  { name: "PawPals" },
  { name: "TrustBank" },
  { name: "HomeNest" },
];
