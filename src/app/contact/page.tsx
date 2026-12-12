import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import MotionBackground from "@/components/ui/MotionBackground";
import SectionHeader from "@/components/ui/SectionHeader";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/constant";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Naveen Kumar for template support, Razorpay payment queries, freelance web development, or custom digital invitations.",
  path: "/contact",
});

export default function Page() {
  return (
    <MotionBackground className="relative py-32 px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          eyebrow="Contact"
          heading="Get in Touch"
          subheading="Reach out for template support, order help, or freelance web development."
        />

        <div className="grid gap-6 rounded-3xl border border-line bg-surface p-6 shadow-[var(--card-shadow)] md:grid-cols-2 md:p-10">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-fg">Naveen Kumar</h2>
            <p className="text-sm leading-relaxed text-muted">
              Full Stack Engineer &amp; Freelance Web Developer based in
              Coimbatore, Tamil Nadu, India. Available for template setup help,
              custom websites, and full-stack builds.
            </p>
            <div className="flex items-start gap-2.5 text-sm text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fg" />
              <span>Coimbatore, Tamil Nadu, India</span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2.5 rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm font-medium text-fg transition hover:border-fg"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span className="truncate">{CONTACT_EMAIL}</span>
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hi Naveen, I have a question about your website / templates.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition hover:opacity-85"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              WhatsApp +{WHATSAPP_NUMBER}
            </a>
          </div>
        </div>
      </div>
    </MotionBackground>
  );
}
