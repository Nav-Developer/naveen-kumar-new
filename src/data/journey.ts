export type JourneyKind = "Learn" | "Build" | "Ship";

export type JourneyItem = {
  id: string;
  kind: JourneyKind;
  speakerLabel: string;
  speech: string;
  chips?: string[];
};

export const JOURNEY_COPY = {
  eyebrow: "Craft",
  subtitle:
    "Skills I keep sharpening, client builds I architect, and products I ship to real users.",
  primaryCta: "View Projects",
  secondaryCta: "Let's Talk",
} as const;

/**
 * Spoken crowd lines strictly grounded in src/data/skills.ts, src/data/project.ts,
 * src/data/experience.ts, src/data/product.ts, src/data/library.ts, and src/data/blog.ts.
 */
export const JOURNEY_ITEMS: readonly JourneyItem[] = [
  {
    id: "learn-frontend",
    kind: "Learn",
    speakerLabel: "Stack",
    speech:
      "He knows React, Next.js, TypeScript, Tailwind & Material UI — uses them daily!",
    chips: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: "build-sdvmk",
    kind: "Build",
    speakerLabel: "Client Build",
    speech:
      "He built Sri Devi Vilas Mittai Kadai using Next.js, MUI, GSAP & Sanity CMS.",
    chips: ["Next.js", "GSAP", "Sanity"],
  },
  {
    id: "ship-nk-chatbot",
    kind: "Ship",
    speakerLabel: "Open Source",
    speech:
      "He built nk-chatbot and published it to npm — zero dependencies & React 19 ready!",
    chips: ["npm", "React", "TypeScript"],
  },
  {
    id: "learn-backend",
    kind: "Learn",
    speakerLabel: "Backend",
    speech:
      "He knows Node.js, NestJS, Express & MongoDB — builds REST APIs at Climeup.",
    chips: ["NestJS", "Node.js", "MongoDB"],
  },
  {
    id: "build-lt-hotel",
    kind: "Build",
    speakerLabel: "Client Build",
    speech:
      "He built the LT Hotel site with Next.js, Tailwind, Material UI & GSAP motion.",
    chips: ["Next.js", "MUI", "GSAP"],
  },
  {
    id: "ship-navira",
    kind: "Ship",
    speakerLabel: "Product",
    speech:
      "He built Navira Invites — digital wedding studio with Razorpay & WhatsApp RSVP.",
    chips: ["Razorpay", "Next.js"],
  },
  {
    id: "learn-automation",
    kind: "Learn",
    speakerLabel: "Automation",
    speech:
      "He knows n8n Automation, Supabase & Razorpay — wires AI workflows & payments.",
    chips: ["n8n", "Supabase", "Razorpay"],
  },
  {
    id: "build-portfolios",
    kind: "Build",
    speakerLabel: "Portfolios",
    speech:
      "He built Influencer Portfolio & Trainer Portfolio with Next.js, TypeScript & Tailwind.",
    chips: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: "ship-templates",
    kind: "Ship",
    speakerLabel: "Templates",
    speech:
      "He shipped 16 Next.js website templates at ₹49 with Razorpay & instant ZIP delivery.",
    chips: ["Next.js", "Supabase", "Razorpay"],
  },
];
