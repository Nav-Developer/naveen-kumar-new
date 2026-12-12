export type TemplateCategory =
  | "Food & Drink"
  | "Health & Fitness"
  | "Business & Services"
  | "Beauty & Wellness"
  | "Travel & Stay"
  | "Retail"
  | "Education"
  | "Portfolio & Creative";

export type TemplateItem = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: TemplateCategory;
  style: string;
  desc: string;
  features: string[];
  techStack: string[];
  priceInr: number;
  originalPriceInr: number;
  previewImage: string;
  /** Live Vercel preview URL. Leave empty string if not deployed/linked yet. */
  liveUrl: string;
  /** Local preview gallery images shown in-app if liveUrl is not deployed yet. */
  galleryImages?: string[];
  /** Exact .zip filename inside template-factory/dist and Supabase Storage bucket. */
  zipFileName: string;
  version: string;
};

export type TemplatesCatalog = {
  eyebrow: string;
  heading: string;
  subtitle: string;
  categories: ("All" | TemplateCategory)[];
  items: TemplateItem[];
};

export const TEMPLATE_PRICE_INR = 49;

export const templatesCatalog: TemplatesCatalog = {
  eyebrow: "Template Store",
  heading: "Ready-to-Launch Website Templates",
  subtitle:
    "Production Next.js + TypeScript + Tailwind templates with single-file site.config.ts customization, dark/light mode, and instant ZIP download for ₹49.",
  categories: [
    "All",
    "Food & Drink",
    "Health & Fitness",
    "Business & Services",
    "Beauty & Wellness",
    "Travel & Stay",
    "Retail",
    "Education",
    "Portfolio & Creative",
  ],
  items: [
    {
      id: "P008",
      slug: "dental-clinic-colourful",
      name: "Kiran Smile Studio — Dental Clinic",
      tagline: "Healthcare & Clinic",
      category: "Health & Fitness",
      style: "Colourful",
      desc: "Bright, trustworthy dental & medical clinic website with doctor profiles, treatment catalogue, appointment booking, and clinic map.",
      features: [
        "Doctor profiles & credentials",
        "Treatment & services showcase",
        "Appointment booking form",
        "Clinic timings & Google Maps embed",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage: "/images/templates/dental-clinic-colourful.jpg",
      liveUrl: "https://dental-clinic-three-sage.vercel.app",
      zipFileName: "dental-clinic-colourful-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P005",
      slug: "cloud-kitchen-food-delivery-traditional",
      name: "Virasat Rasoi — Cloud Kitchen",
      tagline: "Food Delivery & Kitchen",
      category: "Food & Drink",
      style: "Traditional",
      desc: "Traditional cloud kitchen & food delivery storefront with dish grid, cart-to-WhatsApp ordering, Swiggy/Zomato links, and offers banner.",
      features: [
        "Dish grid with categories",
        "Cart to WhatsApp order flow",
        "Swiggy & Zomato quick links",
        "Festive & combo offers banner",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage:
        "/images/templates/cloud-kitchen-food-delivery-traditional.jpg",
      liveUrl: "https://cloud-kitchen-sable.vercel.app",
      zipFileName: "cloud-kitchen-food-delivery-traditional-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P003",
      slug: "restaurant-fine-dining-colourful",
      name: "Saffron Courtyard — Fine Dining",
      tagline: "Restaurant & Dining",
      category: "Food & Drink",
      style: "Colourful",
      desc: "Vibrant fine-dining restaurant template featuring a rich hero showcase, veg/non-veg menu tabs, chef specials, and table reservation form.",
      features: [
        "Full-bleed dining hero section",
        "Veg / Non-veg interactive menu tabs",
        "Table reservation form",
        "Chef's signature specials grid",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage: "/images/templates/restaurant-fine-dining-colourful.jpg",
      liveUrl: "https://restaurent-fine-2.vercel.app",
      zipFileName: "restaurant-fine-dining-colourful-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "C001",
      slug: "cinematic-restaurant-horizontal-scroll",
      name: "EMBER — Cinematic Fire Kitchen",
      tagline: "GSAP Horizontal Scroll",
      category: "Food & Drink",
      style: "Dark",
      desc: "Moody dark restaurant experience powered by GSAP ScrollTrigger horizontal story chapters, Lenis smooth scroll, and interactive table booking.",
      features: [
        "GSAP pinned horizontal story scroll",
        "Kinetic marquee & parallax gallery",
        "Signature wood-fire menu in INR",
        "Interactive reservation slot builder",
      ],
      techStack: ["Next.js", "GSAP", "Lenis", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1999,
      previewImage:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
      liveUrl: "https://cinematic-restaurent.vercel.app",
      zipFileName: "cinematic-restaurant-horizontal-scroll-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P014",
      slug: "homestay-boutique-hotel-traditional",
      name: "Aangan Haveli — Boutique Hotel",
      tagline: "Homestay & Heritage Stay",
      category: "Travel & Stay",
      style: "Traditional",
      desc: "Warm heritage homestay & boutique hotel site with room cards, architectural storytelling chapters, amenities, and availability enquiry.",
      features: [
        "Suite & courtyard room cards",
        "Amenities & dining highlights",
        "Curated architectural gallery",
        "Room availability WhatsApp enquiry",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 2499,
      previewImage: "/images/templates/homestay-boutique-hotel-traditional.svg",
      liveUrl: "https://home-stay-zeta.vercel.app",
      zipFileName: "homestay-boutique-hotel-traditional-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P002",
      slug: "spa-and-wellness-modern-gradient",
      name: "Prana & Mist — Spa & Wellness",
      tagline: "Calm Luxury & Spa",
      category: "Beauty & Wellness",
      style: "Modern Gradient",
      desc: "Serene spa and holistic wellness template with botanical treatment cards, interactive slider, gift voucher section, and WhatsApp booking.",
      features: [
        "Curated spa package cards",
        "Treatment showcase slider",
        "Gift voucher & ritual section",
        "Light & dark ambient modes",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage: "/images/templates/spa-and-wellness-modern-gradient.jpg",
      liveUrl: "https://spa-salon-2.vercel.app",
      zipFileName: "spa-and-wellness-modern-gradient-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P011",
      slug: "jewellery-store-dark",
      name: "Tarasha Atelier — Jewellery Store",
      tagline: "Luxury Jewellery Lookbook",
      category: "Retail",
      style: "Dark",
      desc: "Opulent dark-mode jewellery storefront crafted for temple bangles, meenakari chokers, bridal sets, lookbooks, and festive offers.",
      features: [
        "Collection & bridal showcase",
        "Editorial lookbook spreads",
        "Enquire-on-WhatsApp per piece",
        "Festive collection highlights",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1699,
      previewImage: "/images/templates/jewellery-store-dark.jpg",
      liveUrl: "https://jewellery-store-template.vercel.app",
      zipFileName: "jewellery-store-dark-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P009",
      slug: "real-estate-agent-dark",
      name: "Vastu & Form — Real Estate",
      tagline: "Luxury Properties & EMI",
      category: "Business & Services",
      style: "Dark",
      desc: "High-contrast dark real estate portal with filterable property cards, interactive EMI calculator, residence galleries, and lead capture.",
      features: [
        "Filterable property listing grid",
        "Built-in home loan EMI calculator",
        "Site visit & broker enquiry form",
        "Single-file site.config.ts setup",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1699,
      previewImage: "/images/templates/real-estate-agent-dark.jpg",
      liveUrl: "https://real-estate-template-tawny-eight.vercel.app",
      zipFileName: "real-estate-agent-dark-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P004",
      slug: "cafe-and-bakery-modern-gradient",
      name: "Kora Bakehouse — Cafe & Bakery",
      tagline: "Roastery & Patisserie",
      category: "Food & Drink",
      style: "Modern Gradient",
      desc: "Architectural bento-grid cafe & bakery website highlighting daily oven-pull schedules, photo menu, WhatsApp ordering, and Instagram feed.",
      features: [
        "Photo menu & daily fresh bakes",
        "Live oven-pull timing schedule",
        "Order on WhatsApp integration",
        "Morning daylight & roastery dark mode",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1999,
      previewImage: "/images/templates/cafe-and-bakery-modern-gradient.jpg",
      liveUrl: "https://template-factory.vercel.app",
      zipFileName: "cafe-and-bakery-modern-gradient-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P015",
      slug: "car-wash-auto-garage-colourful",
      name: "KromBay Auto Care — Car Wash & Garage",
      tagline: "Auto Garage & Car Wash",
      category: "Business & Services",
      style: "Colourful",
      desc: "Crisp automotive detailing and garage template featuring before/after comparison bays, service package rate cards, and slot booking.",
      features: [
        "Service packages & INR rate card",
        "Before & after detailing gallery",
        "Online wash/service slot booking",
        "WhatsApp quick booking CTA",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage: "/images/templates/car-wash-auto-garage-colourful.jpg",
      liveUrl: "https://template-factory-fql1.vercel.app",
      zipFileName: "car-wash-auto-garage-colourful-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P001",
      slug: "salon-and-beauty-studio-traditional",
      name: "Kesar & Silk — Salon & Beauty Studio",
      tagline: "Heritage Salon & Bridal",
      category: "Beauty & Wellness",
      style: "Traditional",
      desc: "Traditional Indian salon & bridal beauty studio website with priced service menu, before/after showcase, stylist profiles, and booking.",
      features: [
        "Service menu with INR prices",
        "Before & after transformation gallery",
        "Stylist & bridal artist profiles",
        "WhatsApp & online slot booking",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage:
        "/images/templates/salon-and-beauty-studio-traditional.jpg",
      liveUrl: "https://spa-salon-eight.vercel.app",
      zipFileName: "salon-and-beauty-studio-traditional-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P012",
      slug: "coaching-tuition-centre-minimal",
      name: "Sankalp Study Circle — Coaching Centre",
      tagline: "JEE, NEET & CBSE Coaching",
      category: "Education",
      style: "Minimal",
      desc: "Clean, authoritative coaching & tuition institute template featuring course cards, batch timings, topper results, and demo-class sign-up.",
      features: [
        "Course & exam track cards",
        "Batch schedule & timings",
        "Toppers & verified results",
        "Free demo-class enquiry form",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1299,
      previewImage: "/images/templates/coaching-tuition-centre-minimal.jpg",
      liveUrl: "https://coaching-tution.vercel.app",
      zipFileName: "coaching-tuition-centre-minimal-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P006",
      slug: "gym-and-fitness-studio-colourful",
      name: "PaceLab Athletic — Gym & Fitness",
      tagline: "Fitness Studio & Coaching",
      category: "Health & Fitness",
      style: "Colourful",
      desc: "Energetic fitness studio template featuring weekly class timetables, coach bios, transparent membership tiers, and an interactive BMI calculator.",
      features: [
        "Interactive class timetable",
        "Certified trainer cards",
        "Membership pricing tiers",
        "Built-in BMI calculator",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage: "/images/templates/gym-and-fitness-studio-colourful.jpg",
      liveUrl: "https://gym-template-amber.vercel.app",
      galleryImages: [
        "/images/templates/gym-and-fitness-studio-colourful/hero-studio.jpg",
        "/images/templates/gym-and-fitness-studio-colourful/studio-zone.jpg",
        "/images/templates/gym-and-fitness-studio-colourful/trainer-aarav.jpg",
        "/images/templates/gym-and-fitness-studio-colourful/trainer-meera.jpg",
        "/images/templates/gym-and-fitness-studio-colourful/trainer-kabir.jpg",
      ],
      zipFileName: "gym-and-fitness-studio-colourful-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P007",
      slug: "yoga-meditation-studio-colourful",
      name: "Prana Vihara — Yoga & Meditation",
      tagline: "Shala & Retreats",
      category: "Health & Fitness",
      style: "Colourful",
      desc: "Split-screen storytelling yoga shala template with daily class schedules, teacher lineage bios, retreat itineraries, and student testimonials.",
      features: [
        "Sticky split-screen storytelling",
        "Daily shala class schedule",
        "Retreat packages & pricing",
        "Instructor bios & testimonials",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage: "/images/templates/yoga-meditation-studio-colourful.jpg",
      liveUrl: "https://yoga-template-khaki.vercel.app",
      galleryImages: [
        "/images/templates/yoga-meditation-studio-colourful/hero-shala.jpg",
        "/images/templates/yoga-meditation-studio-colourful/pranayama-hall.jpg",
        "/images/templates/yoga-meditation-studio-colourful/coorg-retreat.svg",
        "/images/templates/yoga-meditation-studio-colourful/rishikesh-retreat.svg",
        "/images/templates/yoga-meditation-studio-colourful/gokarna-retreat.svg",
      ],
      zipFileName: "yoga-meditation-studio-colourful-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P013",
      slug: "travel-agency-pastel",
      name: "Vihaan Voyages — Travel Agency",
      tagline: "Curated Circuits & Tours",
      category: "Travel & Stay",
      style: "Pastel",
      desc: "Editorial pastel travel agency site with regional tour filters, day-by-day itinerary drawers, couple/group pricing, and trip enquiry form.",
      features: [
        "Destination & circuit cards",
        "Day-by-day itinerary breakdown",
        "Couple & group pricing tiers",
        "Lenis smooth scroll & trip enquiry",
      ],
      techStack: ["Next.js", "Lenis", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage: "/images/templates/travel-agency-pastel.svg",
      liveUrl: "https://travel-agency-six-plum.vercel.app",
      galleryImages: [
        "/images/templates/travel-agency-pastel/hero-horizon.svg",
        "/images/templates/travel-agency-pastel/kerala-backwaters.svg",
        "/images/templates/travel-agency-pastel/ladakh-passes.svg",
        "/images/templates/travel-agency-pastel/spiti-valley.svg",
        "/images/templates/travel-agency-pastel/udaipur-courtyard.svg",
      ],
      zipFileName: "travel-agency-pastel-v1.0.0.zip",
      version: "1.0.0",
    },
    {
      id: "P010",
      slug: "photographer-portfolio-modern-gradient",
      name: "Photographer Portfolio — Editorial",
      tagline: "Editorial & Wedding Photography",
      category: "Portfolio & Creative",
      style: "Modern Gradient",
      desc: "Modern gradient photography portfolio with masonry editorial galleries, shoot package pricing, booking enquiry, and light/dark modes.",
      features: [
        "Masonry photo gallery",
        "Shoot & wedding package pricing",
        "Booking enquiry flow",
        "Dark & light ambient themes",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      priceInr: TEMPLATE_PRICE_INR,
      originalPriceInr: 1499,
      previewImage:
        "/images/templates/photographer-portfolio-modern-gradient.jpg",
      liveUrl: "https://photographer-portfolio-three-fawn.vercel.app",
      galleryImages: [
        "/images/templates/photographer-portfolio-modern-gradient/hero-udaipur-arch.jpg",
        "/images/templates/photographer-portfolio-modern-gradient/gallery-goa-monsoon.jpg",
        "/images/templates/photographer-portfolio-modern-gradient/gallery-mumbai-editorial.jpg",
        "/images/templates/photographer-portfolio-modern-gradient/gallery-wedding-details.jpg",
      ],
      zipFileName: "photographer-portfolio-modern-gradient-v1.0.0.zip",
      version: "1.0.0",
    },
  ],
};

export function getTemplateBySlug(slug: string): TemplateItem | undefined {
  return templatesCatalog.items.find((item) => item.slug === slug);
}
