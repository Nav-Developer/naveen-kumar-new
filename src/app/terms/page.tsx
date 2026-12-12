import type { Metadata } from "next";
import LegalPage from "@/components/ui/LegalPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions for purchasing website templates and freelance services from Naveen Kumar.",
  path: "/terms",
});

export default function Page() {
  return (
    <LegalPage
      eyebrow="Legal"
      heading="Terms & Conditions"
      subheading="Usage rights and purchase terms for website templates and services."
      updatedAt="December 12, 2026"
      sections={[
        {
          title: "1. Digital Template License",
          body: [
            "Each website template sold on naveenkumar.site for ₹49 includes the full Next.js/TypeScript source code and setup documentation delivered as a downloadable ZIP archive.",
            "Upon verified payment, you receive a non-exclusive, commercial license to customize and deploy the template for your own business or client websites.",
          ],
        },
        {
          title: "2. Restrictions",
          body: [
            "You may not redistribute, resell, or share the raw template ZIP archive on template marketplaces, public repositories, or download sites as your own standalone template product.",
          ],
        },
        {
          title: "3. Pricing & Payments",
          body: [
            "Template prices are listed in Indian Rupees (INR) and processed via Razorpay Checkout (UPI, Cards, Netbanking, and Wallets). Download links become available immediately upon server-side payment verification.",
          ],
        },
        {
          title: "4. Support & Customizations",
          body: [
            "Templates are provided ready-to-run with single-file site.config.ts configuration. Custom branding or deployment work can be requested separately via email or WhatsApp.",
          ],
        },
      ]}
    />
  );
}
