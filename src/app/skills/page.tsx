import type { Metadata } from "next";
import SkillsPage from "@/components/ui/SkillsPage";
import TechStackOrbit from "@/components/ui/TechStackOrbit";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Skills & Tech Stack",
  description:
    "Technical arsenal of Naveen Kumar: React, TypeScript, Next.js, NestJS, Node.js, MongoDB, Tailwind CSS, Material UI, GSAP, Framer Motion, and AI-assisted workflows.",
  path: "/skills",
  keywords: ["React TypeScript skills", "NestJS MongoDB stack", "GSAP Framer Motion"],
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
