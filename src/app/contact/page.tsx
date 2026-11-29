import type { Metadata } from "next";
import UnderConstruction from "@/components/ui/PageUnderConstruction";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Naveen Kumar for freelance web development, React, NestJS API, landing page, or digital invitation projects.",
  path: "/contact",
  noIndex: true,
});

export default function Page() {
  return <UnderConstruction />;
}
