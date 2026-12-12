import type { Metadata } from "next";
import LegalPage from "@/components/ui/LegalPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund & Cancellation Policy",
  description:
    "Refund and cancellation policy for instant-download ₹49 website templates on naveenkumar.site.",
  path: "/refund-policy",
});

export default function Page() {
  return (
    <LegalPage
      eyebrow="Legal"
      heading="Refund & Cancellation Policy"
      subheading="Clear rules for instant digital template downloads and duplicate charges."
      updatedAt="December 12, 2026"
      sections={[
        {
          title: "1. Digital Product Delivery",
          body: [
            "All website templates are digital source-code ZIP files delivered immediately after Razorpay payment verification. Live demos are provided prior to checkout so you can preview the design before buying.",
          ],
        },
        {
          title: "2. Cancellations & Refunds",
          body: [
            "Because digital files cannot be returned once downloaded, orders are generally non-refundable after the template ZIP has been delivered.",
            "However, if you were charged twice for the same order, did not receive your download link due to a technical issue, or received a corrupted archive, contact us within 7 days with your Razorpay Payment ID for a replacement link or full refund.",
          ],
        },
        {
          title: "3. Refund Processing Timeline",
          body: [
            "Approved refunds are initiated back to the original payment method through Razorpay within 5–7 business days.",
          ],
        },
      ]}
    />
  );
}
