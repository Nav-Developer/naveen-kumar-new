import type { Metadata } from "next";
import AboutPage from "@/components/ui/AboutPage";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Naveen Kumar",
  description:
    "Full stack engineer and freelance web developer in Coimbatore, India with 2+ years of experience building React, Next.js, NestJS, and MongoDB applications.",
  path: "/about",
  keywords: ["About Naveen Kumar", "Full Stack Engineer Coimbatore"],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutPage />
    </>
  );
}
