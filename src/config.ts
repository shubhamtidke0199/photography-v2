export interface SiteConfig {
  language: string;
  brandName: string;
  copyright: string;
}

export interface NavigationConfig {
  infoLinkLabel: string;
}

export interface ContactEntry {
  label: string;
  value: string;
  href?: string;
}

export interface InfoPageConfig {
  backLinkLabel: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  contactLabel: string;
  contactEntries: ContactEntry[];
}

export interface OverlayConfig {
  frameDetailLabel: string;
  fileLabel: string;
  seriesLabel: string;
  closeLabel: string;
}

export interface ImageItem {
  src: string;
  category: string;
  title: string;
  description: string;
}

export interface GalleryConfig {
  images: ImageItem[];
}

export const siteConfig: SiteConfig = {
  language: "en",
  brandName: "Lens & Light",
  copyright: "© 2025 Lens & Light Studio",
};

export const navigationConfig: NavigationConfig = {
  infoLinkLabel: "Contact",
};

export const infoPageConfig: InfoPageConfig = {
  backLinkLabel: "Back",
  eyebrow: "About — Professional Photography & Films",
  title: "We capture moments that tell your story.",
  paragraphs: [
    "Lens & Light is a premium photography and videography studio specializing in weddings, pre-wedding shoots, events, solo portraits, and cinematic films. With over a decade of experience, our team brings artistry and technical excellence to every project.",
    "From the intimate exchange of rings to grand corporate galas, from sun-kissed beach pre-weddings to dramatic solo portraits — we believe every moment deserves to be remembered beautifully. Our approach blends documentary authenticity with editorial elegance.",
    "We use cinema-grade equipment including 4K cameras, drone videography, and professional lighting setups to deliver stunning visuals that exceed expectations. Every frame is crafted with passion, precision, and an eye for the extraordinary in the ordinary.",
  ],
  contactLabel: "Get in Touch",
  contactEntries: [
    {
      label: "WhatsApp",
      value: "+91 98765 43210",
      href: "https://wa.me/919876543210",
    },
    {
      label: "Email",
      value: "hello@lensandlight.studio",
      href: "mailto:hello@lensandlight.studio",
    },
    {
      label: "Phone",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      label: "Instagram",
      value: "@lensandlight.studio",
      href: "https://instagram.com/lensandlight.studio",
    },
    {
      label: "Studio",
      value: "42 Creative Lane, Arts District\nMumbai, Maharashtra 400001",
    },
  ],
};

export const overlayConfig: OverlayConfig = {
  frameDetailLabel: "Frame Detail",
  fileLabel: "File",
  seriesLabel: "Series",
  closeLabel: "Close",
};

export const galleryConfig: GalleryConfig = {
  images: [
    // Wedding
    {
      src: "/images/wedding_01.jpg",
      category: "Wedding",
      title: "Bridal Portrait — No. 01",
      description: "A breathtaking bridal portrait captured during golden hour in a enchanted garden setting. The delicate lace details and flowing veil create an ethereal, timeless elegance.",
    },
    {
      src: "/images/wedding_02.jpg",
      category: "Wedding",
      title: "The Groom — No. 02",
      description: "A sophisticated groom portrait showcasing the refined details of a tailored tuxedo against the grandeur of a luxury hotel interior.",
    },
    {
      src: "/images/wedding_03.jpg",
      category: "Wedding",
      title: "First Dance — No. 03",
      description: "The magic of a couple's first dance beneath crystal chandeliers in a magnificent ballroom. A moment of pure romance and connection.",
    },
    {
      src: "/images/wedding_04.jpg",
      category: "Wedding",
      title: "The Rings — No. 04",
      description: "An intimate detail shot of the ring exchange, capturing the emotion and significance of this timeless wedding ritual.",
    },
    {
      src: "/images/wedding_05.jpg",
      category: "Wedding",
      title: "Ceremony Setup — No. 05",
      description: "A stunning outdoor wedding ceremony venue adorned with white florals, set against a picturesque garden landscape at sunset.",
    },
    // Pre-Wedding
    {
      src: "/images/prewedding_01.jpg",
      category: "Pre-Wedding",
      title: "Beach Romance — No. 01",
      description: "A candid moment of joy as a couple walks along the shoreline at sunset, capturing the carefree spirit of their love story.",
    },
    {
      src: "/images/prewedding_02.jpg",
      category: "Pre-Wedding",
      title: "Adventure Awaits — No. 02",
      description: "An adventurous couple poses with a vintage motorcycle against a dramatic mountain backdrop — a perfect blend of love and wanderlust.",
    },
    {
      src: "/images/prewedding_03.jpg",
      category: "Pre-Wedding",
      title: "Field of Dreams — No. 03",
      description: "A romantic embrace in a sun-drenched flower field, where golden light and soft petals create a dreamy, painterly atmosphere.",
    },
    {
      src: "/images/prewedding_04.jpg",
      category: "Pre-Wedding",
      title: "City Lights — No. 04",
      description: "An elegant evening pre-wedding session on a rooftop with the sparkling city skyline as a breathtaking backdrop.",
    },
    {
      src: "/images/prewedding_05.jpg",
      category: "Pre-Wedding",
      title: "Cultural Heritage — No. 05",
      description: "A vibrant celebration of tradition and love, featuring ornate ethnic attire against the backdrop of stunning heritage architecture.",
    },
    // Events
    {
      src: "/images/event_01.jpg",
      category: "Event",
      title: "Grand Gala — No. 01",
      description: "The splendor of a corporate gala dinner captured in a magnificent ballroom, showcasing the elegance of the occasion.",
    },
    {
      src: "/images/event_02.jpg",
      category: "Event",
      title: "Live Concert — No. 02",
      description: "The electric energy of a live concert performance, with dramatic stage lighting and an enthralled audience.",
    },
    {
      src: "/images/event_03.jpg",
      category: "Event",
      title: "Celebration Night — No. 03",
      description: "A lavish birthday celebration with exquisite decorations, floral arrangements, and an atmosphere of pure joy.",
    },
    {
      src: "/images/event_04.jpg",
      category: "Event",
      title: "Product Launch — No. 04",
      description: "A sleek, modern product launch event with cutting-edge LED displays and a captivated corporate audience.",
    },
    {
      src: "/images/event_05.jpg",
      category: "Event",
      title: "Festival Spirit — No. 05",
      description: "The vibrant colors and energy of a cultural festival, capturing traditional dancers and celebratory atmosphere.",
    },
    // Solo Portraits
    {
      src: "/images/solo_01.jpg",
      category: "Solo Portrait",
      title: "Elegance — No. 01",
      description: "A striking studio portrait with dramatic lighting that accentuates the subject's confidence and sophisticated style.",
    },
    {
      src: "/images/solo_02.jpg",
      category: "Solo Portrait",
      title: "Urban Style — No. 02",
      description: "A relaxed yet confident street-style portrait capturing the essence of modern urban fashion and personality.",
    },
    {
      src: "/images/solo_03.jpg",
      category: "Solo Portrait",
      title: "In Motion — No. 03",
      description: "An artistic dance portrait frozen in time, with flowing fabric creating a sculptural, ethereal form against darkness.",
    },
    {
      src: "/images/solo_04.jpg",
      category: "Solo Portrait",
      title: "Executive — No. 04",
      description: "A polished corporate headshot that conveys professionalism, confidence, and approachability in a modern office setting.",
    },
    {
      src: "/images/solo_05.jpg",
      category: "Solo Portrait",
      title: "The Artist — No. 05",
      description: "An authentic lifestyle portrait of a creative soul in their natural workspace, surrounded by the tools of their craft.",
    },
    // Videography
    {
      src: "/images/video_01.jpg",
      category: "Videography",
      title: "Behind the Lens — No. 01",
      description: "A glimpse into our film production process, showcasing the professional crew and cinema-grade equipment in action.",
    },
    {
      src: "/images/video_02.jpg",
      category: "Videography",
      title: "Cinematic Wedding Film — No. 02",
      description: "Capturing wedding magic on film — our crew documents a romantic sunset moment with professional cinema cameras.",
    },
    {
      src: "/images/video_03.jpg",
      category: "Videography",
      title: "Post-Production — No. 03",
      description: "Inside our editing suite where raw footage transforms into cinematic stories through color grading and precise editing.",
    },
    {
      src: "/images/video_04.jpg",
      category: "Videography",
      title: "Aerial Cinematography — No. 04",
      description: "Our professional drone capturing breathtaking aerial footage over stunning coastal landscapes for epic visual storytelling.",
    },
    {
      src: "/images/video_05.jpg",
      category: "Videography",
      title: "Interview Setup — No. 05",
      description: "A meticulously lit interview setup demonstrating our three-point lighting expertise for professional video productions.",
    },
  ],
};
