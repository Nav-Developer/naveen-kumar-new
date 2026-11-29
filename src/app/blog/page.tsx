import type { Metadata } from "next";
import BlogsSection from "@/components/ui/BlogsSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Engineering Notes",
  description:
    "Articles and tutorials by Naveen Kumar on web development, n8n AI automation, React, and building digital products.",
  path: "/blog",
  keywords: ["Naveen Kumar blog", "n8n automation tutorial", "web development Medium"],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <BlogsSection />
    </>
  );
}
