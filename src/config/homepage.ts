import type { ImageItem } from "../config";

export const whatsappConfig = {
  phone: "919876543210",
  defaultMessage:
    "Hi! I'm interested in your photography and film services.",
};

export const navLinks = [
  { label: "WORK", href: "#archive" },
  { label: "FILMS", href: "#films" },
  { label: "SERVICES", href: "#services" },
  { label: "ABOUT", href: "#artist" },
  { label: "JOURNAL", href: "/info" },
];

export const shootTypes = [
  { id: "wedding", label: "WEDDING", image: "/images/wedding_01.jpg" },
  { id: "pre-wedding", label: "PRE-WEDDING", image: "/images/prewedding_01.jpg" },
  { id: "portrait", label: "PORTRAIT", image: "/images/solo_01.jpg" },
  { id: "event", label: "EVENT", image: "/images/event_01.jpg" },
  { id: "fashion", label: "FASHION", image: "/images/solo_02.jpg" },
  { id: "commercial", label: "BRAND / COMMERCIAL", image: "/images/event_04.jpg" },
];

export const services = [
  {
    num: "01",
    title: "WEDDINGS",
    copy: "The chaos. The tears. The laughter. Everything worth remembering.",
    cta: "VIEW WEDDINGS ↗",
    image: "/images/wedding_03.jpg",
    wide: true,
  },
  {
    num: "02",
    title: "CINEMATOGRAPHY",
    copy: "Some memories need movement.",
    cta: "WATCH FILMS ↗",
    image: "/images/video_02.jpg",
    wide: true,
  },
  {
    num: "03",
    title: "PRE-WEDDINGS",
    copy: "No guests. No schedule. Just the two of you.",
    image: "/images/prewedding_03.jpg",
    wide: false,
  },
  {
    num: "04",
    title: "PORTRAITS & FASHION",
    copy: "You — seen differently.",
    image: "/images/solo_01.jpg",
    wide: false,
  },
  {
    num: "05",
    title: "REELS & SOCIAL FILMS",
    copy: "Stories made to move fast.",
    image: "/images/video_01.jpg",
    wide: true,
  },
  {
    num: "06",
    title: "EVENTS & COMMERCIAL",
    copy: "Energy. People. Brands. Stories.",
    image: "/images/event_02.jpg",
    wide: true,
  },
];

export const stories = [
  {
    id: "01",
    names: "ADITI × ROHAN",
    location: "UDAIPUR",
    copy: "Two days. Three hundred people. One unforgettable story.",
    images: [{ src: "/images/wedding_05.jpg", className: "col-span-full aspect-[21/9]" }],
    layout: "full" as const,
  },
  {
    id: "02",
    names: "KIARA × ARJUN",
    location: "GOA",
    copy: "Salt in the air. Music everywhere. Love without a script.",
    images: [
      { src: "/images/prewedding_01.jpg", className: "col-span-1 row-span-2 aspect-[3/4]" },
      { src: "/images/prewedding_04.jpg", className: "col-span-1 aspect-[16/10] self-end" },
    ],
    layout: "asymmetric" as const,
  },
  {
    id: "03",
    names: "PRIYA × VIKRAM",
    location: "JAIPUR",
    copy: "Heritage walls. Golden light. A love written in colour.",
    images: [{ src: "/images/prewedding_05.jpg", className: "col-span-full aspect-[21/9]" }],
    layout: "landscape" as const,
  },
];

export const films = [
  { title: "THE WEDDING FILM", duration: "03:42", poster: "/images/video_02.jpg" },
  { title: "THE PRE-WEDDING FILM", duration: "02:18", poster: "/images/prewedding_02.jpg" },
  { title: "THE AFTERMOVIE", duration: "01:12", poster: "/images/event_01.jpg" },
  { title: "THE REEL", duration: "00:36", poster: "/images/video_01.jpg" },
];

export const reels = [
  { title: "BRIDE REVEAL", poster: "/images/wedding_01.jpg" },
  { title: "THE ENTRY", poster: "/images/wedding_03.jpg" },
  { title: "AFTER PARTY", poster: "/images/event_03.jpg" },
  { title: "PRE-WEDDING", poster: "/images/prewedding_03.jpg" },
  { title: "FASHION", poster: "/images/solo_02.jpg" },
  { title: "BTS", poster: "/images/video_01.jpg" },
  { title: "DESTINATION", poster: "/images/prewedding_01.jpg" },
];

export const destinations = [
  { city: "MUMBAI", image: "/images/event_01.jpg" },
  { city: "GOA", image: "/images/prewedding_01.jpg" },
  { city: "UDAIPUR", image: "/images/wedding_05.jpg" },
  { city: "JAIPUR", image: "/images/prewedding_05.jpg" },
  { city: "DELHI", image: "/images/wedding_02.jpg" },
  { city: "DUBAI", image: "/images/prewedding_04.jpg" },
  { city: "BALI", image: "/images/prewedding_03.jpg" },
];

export const btsItems = [
  { src: "/images/video_01.jpg", note: "take #17", rotate: -3 },
  { src: "/images/video_04.jpg", note: "worth it.", rotate: 2 },
  { src: "/images/video_03.jpg", note: "2:13 AM", rotate: -1 },
  { src: "/images/solo_03.jpg", note: "one more shot…", rotate: 4 },
  { src: "/images/event_02.jpg", note: "trust me.", rotate: -2 },
  { src: "/images/wedding_04.jpg", note: "", rotate: 1 },
  { src: "/images/video_05.jpg", note: "", rotate: -4 },
  { src: "/images/prewedding_02.jpg", note: "", rotate: 3 },
];

export const fashionGallery = {
  top: [
    "/images/solo_01.jpg",
    "/images/solo_02.jpg",
    "/images/solo_03.jpg",
    "/images/event_04.jpg",
    "/images/solo_04.jpg",
    "/images/wedding_01.jpg",
  ],
  bottom: [
    "/images/prewedding_04.jpg",
    "/images/event_01.jpg",
    "/images/solo_05.jpg",
    "/images/video_01.jpg",
    "/images/wedding_02.jpg",
    "/images/prewedding_02.jpg",
  ],
};

export const masonryImages: { src: string; className: string }[] = [
  { src: "/images/wedding_01.jpg", className: "col-span-6 md:col-span-4 row-span-2 aspect-[3/4]" },
  { src: "/images/wedding_04.jpg", className: "col-span-6 md:col-span-3 aspect-[4/3]" },
  { src: "/images/prewedding_01.jpg", className: "col-span-6 md:col-span-5 aspect-[16/10]" },
  { src: "/images/solo_01.jpg", className: "col-span-6 md:col-span-3 aspect-[3/4]" },
  { src: "/images/solo_02.jpg", className: "col-span-6 md:col-span-3 aspect-[3/4]" },
  { src: "/images/wedding_03.jpg", className: "col-span-6 md:col-span-6 aspect-[21/9]" },
  { src: "/images/event_03.jpg", className: "col-span-6 md:col-span-2 aspect-square" },
  { src: "/images/prewedding_03.jpg", className: "col-span-6 md:col-span-4 aspect-[16/10]" },
  { src: "/images/wedding_02.jpg", className: "col-span-6 md:col-span-3 aspect-[3/4]" },
  { src: "/images/prewedding_05.jpg", className: "col-span-6 md:col-span-5 aspect-[21/9]" },
];

export const artistStats = [
  { value: "10+", label: "YEARS CREATING" },
  { value: "250+", label: "STORIES DOCUMENTED" },
  { value: "20+", label: "CITIES" },
  { value: "500K+", label: "FRAMES" },
];

export function getGalleryImages(): ImageItem[] {
  // Re-export from main config at runtime
  return [];
}
