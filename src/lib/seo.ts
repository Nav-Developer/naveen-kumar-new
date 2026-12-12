import type { Metadata } from "next";
import { services } from "@/data/service";
import { libraries } from "@/data/library";
import { products } from "@/data/product";
import { templatesCatalog } from "@/data/templates";
import { skills } from "@/data/skills";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/constant";

export const SITE_URL = "https://naveenkumar.site";
export const SITE_NAME = "Naveen Kumar";
export const SITE_TAGLINE =
  "Freelance Full Stack Developer & Web Services in Coimbatore, India";

const SERVICE_KEYWORDS_MAP: Record<string, string[]> = {
  "digital-invitation": [
    "digital invitation developer",
    "digital wedding invitation website India",
    "custom wedding invite link",
  ],
  "web-Development": [
    "freelance web developer Coimbatore",
    "custom website development India",
    "fast marketing website developer",
  ],
  video: [
    "freelance video editor",
    "commercial video editing service",
    "promo video editor India",
  ],
  fullstack: [
    "freelance full stack developer",
    "MERN stack developer India",
    "NestJS MongoDB full stack development",
  ],
  react: [
    "freelance React developer",
    "React component library developer",
    "Next.js frontend engineer",
  ],
  api: [
    "REST API development service",
    "NestJS backend developer",
    "Node.js API developer India",
  ],
  ui: [
    "Figma to React developer",
    "UI development service",
    "responsive frontend UI engineer",
  ],
  portfolio: [
    "portfolio website developer",
    "creator portfolio website",
    "personal website design India",
  ],
  landing: [
    "high conversion landing page developer",
    "startup landing page design",
    "Next.js landing page freelance",
  ],
};

export const SERVICE_KEYWORDS: string[] = Array.from(
  new Set([
    "Naveen Kumar",
    "Naveen Kumar developer",
    "freelance developer Coimbatore",
    "freelance full stack engineer India",
    ...services.items.flatMap((service) => [
      service.title,
      `${service.title} service`,
      ...(SERVICE_KEYWORDS_MAP[service.id] ?? []),
    ]),
    ...libraries.items.map((lib) => lib.packageName),
    "React chatbot widget",
    "Next.js developer",
    "TypeScript developer",
  ]),
);

function parseStartingUsd(price: string): string | undefined {
  const match = price.match(/\d+(?:\.\d+)?/);
  return match?.[0];
}

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Hire Naveen Kumar, a freelance full stack developer in Coimbatore, India. Web development, React & Next.js apps, NestJS REST APIs, UI development, landing pages, portfolio websites, digital invitations, video editing & open-source nk-chatbot.",
  keywords: SERVICE_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Technology & Software Development Services",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description:
      "Freelance full stack engineering & creative digital services: React, Next.js, NestJS APIs, UI development, landing pages, portfolio sites, digital invitations & video editing.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description:
      "Freelance full stack developer in Coimbatore offering React, Next.js, NestJS API, UI, landing page, portfolio, digital invitation & video editing services.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageSeoOptions): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords: Array.from(new Set([...keywords, ...SERVICE_KEYWORDS.slice(0, 12)])),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    telephone: `+${WHATSAPP_NUMBER}`,
    jobTitle: "Full Stack Engineer & Freelance Web Developer",
    description:
      "Freelance full stack developer in Coimbatore, India specializing in React, Next.js, TypeScript, NestJS, MongoDB, UI development, landing pages, and digital invitations.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    knowsAbout: skills.categories.flatMap((c) => c.skills),
    sameAs: [
      "https://github.com/Nav-Developer",
      "https://github.com/nksoftwaretechie-prog",
      "https://medium.com/@naveendeveloper07",
      "https://www.npmjs.com/package/nk-chatbot",
    ],
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: defaultMetadata.description,
    publisher: { "@id": `${SITE_URL}/#person` },
  };
}

export function buildServicesCatalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/services#professional-service`,
    name: `${SITE_NAME} — Freelance Development & Creative Services`,
    url: `${SITE_URL}/services`,
    email: CONTACT_EMAIL,
    telephone: `+${WHATSAPP_NUMBER}`,
    priceRange: "$1 - $100+",
    provider: { "@id": `${SITE_URL}/#person` },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Coimbatore" },
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide (Remote)" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Freelance Web, Full Stack, UI & Digital Services",
      itemListElement: services.items.map((service) => {
        const minPrice = parseStartingUsd(service.price);
        return {
          "@type": "Offer",
          name: service.title,
          description: service.description,
          url: `${SITE_URL}/services#${service.id}`,
          availability: "https://schema.org/InStock",
          ...(minPrice
            ? {
                priceSpecification: {
                  "@type": "PriceSpecification",
                  minPrice,
                  priceCurrency: "USD",
                },
              }
            : {}),
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            serviceType: service.title,
            provider: { "@id": `${SITE_URL}/#person` },
            areaServed: ["Coimbatore", "India", "Remote Worldwide"],
          },
        };
      }),
    },
  };
}

export function buildLibraryJsonLd() {
  return libraries.items.map((lib) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "@id": `${SITE_URL}/library#${lib.id}`,
    name: lib.name,
    description: lib.desc,
    version: lib.version.replace(/^v/, ""),
    programmingLanguage: ["TypeScript", "React", "CSS"],
    runtimePlatform: "React 18 / React 19",
    codeRepository: lib.githubUrl,
    url: lib.liveUrl,
    license: "https://opensource.org/licenses/MIT",
    author: { "@id": `${SITE_URL}/#person` },
    keywords: lib.tags.join(", "),
  }));
}

export function buildProductsJsonLd() {
  return products.items.map((product) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE_URL}/products#${product.id}`,
    name: product.name,
    description: product.desc,
    url: product.url,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url: product.url,
      price: product.price.replace(/[^\d.]/g, "") || "199",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  }));
}

export function buildTemplatesJsonLd() {
  return templatesCatalog.items.map((template) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE_URL}/templates#${template.slug}`,
    name: template.name,
    description: template.desc,
    category: template.category,
    url: template.liveUrl || `${SITE_URL}/templates#${template.slug}`,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/templates#${template.slug}`,
      price: String(template.priceInr),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  }));
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}
