import Link from "next/link";
import MotionBackground from "./MotionBackground";
import SectionHeader from "./SectionHeader";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/constant";

type LegalSection = {
  title: string;
  body: string[];
};

export function LegalPage({
  eyebrow,
  heading,
  subheading,
  updatedAt,
  sections,
}: {
  eyebrow: string;
  heading: string;
  subheading: string;
  updatedAt: string;
  sections: LegalSection[];
}) {
  return (
    <MotionBackground className="relative py-32 px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          eyebrow={eyebrow}
          heading={heading}
          subheading={subheading}
        />

        <div className="space-y-6 rounded-3xl border border-line bg-surface p-6 shadow-[var(--card-shadow)] md:p-10">
          <p className="text-xs font-mono text-muted">
            Last updated: {updatedAt}
          </p>

          {sections.map((section) => (
            <section key={section.title} className="space-y-2">
              <h2 className="text-lg font-bold text-fg">{section.title}</h2>
              {section.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <div className="border-t border-line pt-6 text-xs text-muted">
            Questions? Contact{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline text-fg"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or{" "}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-fg"
            >
              WhatsApp +{WHATSAPP_NUMBER}
            </a>
            {" · "}
            <Link href="/templates" className="underline text-fg">
              Browse Templates
            </Link>
          </div>
        </div>
      </div>
    </MotionBackground>
  );
}

export default LegalPage;
