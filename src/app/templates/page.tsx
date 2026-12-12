import type { Metadata } from "next";
import TemplatesSection from "@/components/ui/TemplatesSection";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildTemplatesJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Website Templates — ₹49 Ready-to-Launch Next.js Store",
  description:
    "Browse live demos and buy ready-to-launch Next.js, TypeScript, and Tailwind CSS website templates for ₹49 with Razorpay checkout and instant ZIP source download.",
  path: "/templates",
  keywords: [
    "Next.js website templates India",
    "buy website template 49 rupees",
    "Tailwind CSS templates Razorpay",
    "restaurant dental real estate clinic templates",
  ],
});

export default function Page() {
  return (
    <section>
      <JsonLd
        data={[
          ...buildTemplatesJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Templates", path: "/templates" },
          ]),
        ]}
      />
      <TemplatesSection />
    </section>
  );
}
