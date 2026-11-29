import type { Metadata } from "next";
import { ProjectPage } from "@/components/ui/ProjectPage";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects & Client Builds",
  description:
    "Explore freelance client websites, business web apps, and portfolio builds shipped by Naveen Kumar using Next.js, React, TypeScript, Tailwind, MUI, and GSAP.",
  path: "/projects",
  keywords: [
    "Next.js client projects",
    "freelance portfolio projects",
    "React web apps Coimbatore",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <ProjectPage />
    </>
  );
}
