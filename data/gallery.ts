// ── Gallery Data ──
// "Unicorn" Shimmer: Dark Grey (#1f2937 - surface-800) to Gold hint
// SVG template for Base64 shimmer
const shimmer = (w: number, h: number) => `
<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#18181b" offset="20%" />
      <stop stop-color="#2a2a2e" offset="50%" />
      <stop stop-color="#18181b" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#18181b" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
  <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
</svg>`;

const toBase64 = (str: string) =>
  typeof window === "undefined"
    ? Buffer.from(str).toString("base64")
    : window.btoa(str);

export const shimmerBase64 = `data:image/svg+xml;base64,${toBase64(shimmer(700, 475))}`;

export type GalleryCategory = "all" | "karaoke" | "club" | "spa";
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  aspect: "wide" | "square" | "tall";
}

export const galleryImages: GalleryImage[] = [
  // ── KARAOKE IMAGES ────────────────────────────────────────────────────────
  {
    id: "k1",
    src: "/images/rooms/small-1.jpg",
    alt: "Small Room - Intimate Karaoke Suite Kota Bandung",
    category: "karaoke",
    aspect: "tall",
  },
  {
    id: "k2",
    src: "/images/rooms/small-2.jpg",
    alt: "Small Room - Karaoke Private Space Bandung",
    category: "karaoke",
    aspect: "tall",
  },
  {
    id: "k3",
    src: "/images/rooms/medium-1.jpg",
    alt: "Medium Room - Karaoke Suite Mewah Kota Bandung",
    category: "karaoke",
    aspect: "tall",
  },
  {
    id: "k4",
    src: "/images/rooms/medium-2.jpg",
    alt: "Medium Room - Karaoke Group Space Bandung",
    category: "karaoke",
    aspect: "tall",
  },
  {
    id: "k5",
    src: "/images/rooms/large-1.jpg",
    alt: "Large Room - Premium Karaoke Experience Kota Bandung",
    category: "karaoke",
    aspect: "wide",
  },
  {
    id: "k6",
    src: "/images/rooms/vip1-1.jpg",
    alt: "VIP 1 Room - Luxury Karaoke Suite Bandung",
    category: "karaoke",
    aspect: "tall",
  },
  {
    id: "k7",
    src: "/images/rooms/vip2-1.jpg",
    alt: "VIP 2 Room - Ultimate Karaoke Experience Kota Bandung",
    category: "karaoke",
    aspect: "tall",
  },

  // ── CLUB IMAGES ───────────────────────────────────────────────────────────
  {
    id: "c1",
    src: "/images/club/503516726_17856956190445174_7646223701743493036_n..webp",
    alt: "Club Ambiance - Nightlife Lounge Kota Bandung",
    category: "club",
    aspect: "tall",
  },
  {
    id: "c2",
    src: "/images/club/509295997_17856956157445174_7717699197389189949_n..webp",
    alt: "Club Interior - Elegant Nightclub Bandung",
    category: "club",
    aspect: "tall",
  },
  {
    id: "c3",
    src: "/images/club/517186643_17859478008445174_1998660829928232847_n..webp",
    alt: "Club Atmosphere - Premium Entertainment Venue Kota Bandung",
    category: "club",
    aspect: "tall",
  },

  // ── SPA IMAGES ────────────────────────────────────────────────────────────
  {
    id: "s1",
    src: "/images/spa/vip-suite-bedroom.jpg",
    alt: "VIP Suite Bedroom - Luxury Spa Resort Kota Bandung",
    category: "spa",
    aspect: "wide",
  },
  {
    id: "s2",
    src: "/images/spa/relaxation-lounge.jpg",
    alt: "Relaxation Lounge - Wellness Spa Bandung",
    category: "spa",
    aspect: "tall",
  },
  {
    id: "s3",
    src: "/images/spa/luxury-bathroom.jpg",
    alt: "Luxury Bathroom - Premium Spa Amenities Kota Bandung",
    category: "spa",
    aspect: "tall",
  },
  {
    id: "s4",
    src: "/images/spa/grand-reception.jpg",
    alt: "Grand Reception - Spa Entrance Bandung",
    category: "spa",
    aspect: "tall",
  },
  {
    id: "s5",
    src: "/images/spa/comfort-zone.jpg",
    alt: "Comfort Zone - Spa Relaxation Area Kota Bandung",
    category: "spa",
    aspect: "tall",
  },
];
