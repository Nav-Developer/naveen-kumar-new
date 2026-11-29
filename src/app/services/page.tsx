import type { Metadata } from "next";
import ServicesPage from "@/components/ui/ServicesPage";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServicesCatalogJsonLd,
} from "@/lib/seo";
import { services } from "@/data/service";

const serviceNames = services.items.map((item) => item.title).join(", ");

export const metadata: Metadata = buildPageMetadata({
  title: "Freelance Web, Full Stack, React, API & Creative Services",
  description: `Hire Naveen Kumar in Coimbatore, India (or remote worldwide) for ${serviceNames}. Transparent pricing starting at $1+.`,
  path: "/services",
  keywords: services.items.flatMap((item) => [
    item.title,
    `${item.title} Coimbatore`,
    `Freelance ${item.title}`,
  ]),
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          buildServicesCatalogJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <ServicesPage />
    </>
  );
}
