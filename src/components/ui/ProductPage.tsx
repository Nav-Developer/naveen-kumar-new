"use client";

import { motion } from "framer-motion";
import { Check, ExternalLink, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import MotionBackground from "./MotionBackground";
import { products } from "@/data/product";
import TemplatesSection from "./TemplatesSection";

export function ProductPage() {
  return (
    <MotionBackground className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={products.eyebrow}
          heading={products.heading}
          subheading={products.subtitle}
        />

        <div className="grid gap-6">
          {products.items.map((p) => (
            <Reveal key={p.id}>
              <motion.article
                whileHover={{ y: -6 }}
                className="grid gap-8 rounded-3xl border border-line bg-surface p-6 shadow-[var(--card-shadow)] md:grid-cols-2 md:p-10"
              >
                {/* Details */}
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-muted rounded-full border border-line bg-surface-2 px-2.5 py-1">
                    {p.tagline}
                  </span>

                  <h3 className="mt-4 text-2xl font-bold text-fg">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted">{p.desc}</p>

                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-fg">
                      {p.price}
                      <del>{p.del}</del>
                    </span>
                    <span className="text-sm text-muted">{p.priceNote}</span>
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:opacity-85"
                    >
                      Create Invite
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={p.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-5 py-2.5 text-sm font-semibold text-fg transition hover:opacity-85"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>

                {/* Features */}
                <ul className="flex flex-col justify-center gap-3 rounded-2xl border border-line bg-surface-2 p-6">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-fg"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Security & Payments */}
                <div className="border-t border-line pt-6 md:col-span-2">
                  <h4 className="text-sm font-bold text-fg">
                    Security &amp; Payments
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {p.security.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-xs text-fg"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Website Templates sub-section under Products */}
      <TemplatesSection showAll={false} embedded />
    </MotionBackground>
  );
}

export default ProductPage;
