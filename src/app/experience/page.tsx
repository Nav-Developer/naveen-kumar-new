import type { Metadata } from "next";
import ExperiencePage from "@/components/ui/ExperiencePage";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Experience",
  description:
    "Work experience of Naveen Kumar — Software Engineer at Climeup, freelance web developer, and React/MERN developer in Coimbatore, India.",
  path: "/experience",
  keywords: ["Software Engineer Climeup", "Coimbatore React developer experience"],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Experience", path: "/experience" },
        ])}
      />
      <ExperiencePage />
    </>
  );
}
