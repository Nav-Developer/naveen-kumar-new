import type { Metadata } from "next";
import SkillsPage from "@/components/ui/SkillsPage";
import TechStackOrbit from "@/components/ui/TechStackOrbit";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Skills & Tech Stack",
  description:
    "Technical arsenal of Naveen Kumar: React, Next.js, TypeScript, NestJS, Node.js, MongoDB, SQL, Supabase, Razorpay, SEO, AI Chatbot Building, n8n Automation, npm libraries, Tailwind CSS, GSAP, Vercel, Cursor, VS Code, Antigravity, Grok, Claude, and Gemini.",
  path: "/skills",
  keywords: [
    "React Next.js TypeScript",
    "NestJS MongoDB SQL Supabase",
    "Razorpay integration",
    "AI Chatbot Building",
    "n8n Automation",
    "Technical SEO",
    "npm Library Development",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Skills", path: "/skills" },
        ])}
      />
      <SkillsPage />
      <TechStackOrbit />
    </>
  );
}
