import type { Metadata } from "next";
import { ProductPage } from "@/components/ui/ProductPage";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProductsJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Products — Navira Invites Digital Wedding Studio",
  description:
    "Navira Invites by Naveen Kumar: design and share luxury digital wedding invitations with Google Maps directions, WhatsApp RSVP, and Razorpay checkout.",
  path: "/products",
  keywords: [
    "Navira Invites",
    "Digital Wedding Invitation",
    "Digital Invitation India",
  ],
});

export default function Page() {
  return (
    <section>
      <JsonLd
        data={[
          ...buildProductsJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
        ]}
      />
      <ProductPage />
    </section>
  );
}
