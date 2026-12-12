import type { Metadata } from "next";
import LegalPage from "@/components/ui/LegalPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Naveen Kumar portfolio and ₹49 website template store.",
  path: "/privacy-policy",
});

export default function Page() {
  return (
    <LegalPage
      eyebrow="Legal"
      heading="Privacy Policy"
      subheading="How we collect, use, and protect your information."
      updatedAt="December 12, 2026"
      sections={[
        {
          title: "1. Information We Collect",
          body: [
            "When you purchase a website template or submit an enquiry on naveenkumar.site, we may collect your name, email address, phone/WhatsApp number, and project details.",
            "All online payments are processed securely through Razorpay. We do not store card numbers, UPI PINs, or netbanking credentials on our servers.",
          ],
        },
        {
          title: "2. How We Use Information",
          body: [
            "Purchase details (such as Razorpay Order ID, Payment ID, template name, and optional email) are recorded solely to verify payments, generate secure ZIP download links, and provide customer support.",
            "We never sell, rent, or trade your personal information with third parties.",
          ],
        },
        {
          title: "3. Data Storage & Security",
          body: [
            "Site traffic is served over HTTPS (SSL/TLS) via Vercel. Order logs and private template ZIP archives are stored securely in Supabase with server-side access controls.",
          ],
        },
        {
          title: "4. Contact for Privacy Requests",
          body: [
            "You can request access to or deletion of your order contact details anytime by emailing naveendeveloper07@gmail.com.",
          ],
        },
      ]}
    />
  );
}
