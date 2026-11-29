"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Package,
  Terminal,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import MotionBackground from "./MotionBackground";
import {
  libraries,
  type LibraryItem,
  type LibraryPackageManager,
} from "@/data/library";

const MANAGERS: LibraryPackageManager[] = ["npm", "pnpm", "yarn"];

const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
  </svg>
);

function LibraryCard({ lib }: { lib: LibraryItem }) {
  const [manager, setManager] = useState<LibraryPackageManager>("npm");
  const [copied, setCopied] = useState(false);

  const installCmd = lib.installCommands[manager];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <Reveal>
      <motion.article
        whileHover={{ y: -6 }}
        className="grid gap-8 rounded-3xl border border-line bg-surface p-6 shadow-[var(--card-shadow)] md:grid-cols-2 md:p-10"
      >
        {/* Left: Package overview, install command & links */}
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[10px] uppercase tracking-widest text-muted">
              {lib.tagline}
            </span>
            <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-fg">
              {lib.version}
            </span>
            <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-muted">
              {lib.license}
            </span>
          </div>

          <h3 className="mt-4 flex items-center gap-2.5 text-2xl font-bold text-fg">
            <Package className="h-5 w-5 shrink-0 text-muted" />
            <span className="font-mono">{lib.name}</span>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-muted">{lib.desc}</p>

          {/* Package manager switcher + copy command */}
          <div className="mt-6 rounded-2xl border border-line bg-surface-2 p-3">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-2">
              <div className="flex items-center gap-1" role="tablist" aria-label="Package manager">
                {MANAGERS.map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    role="tab"
                    aria-selected={manager === pm}
                    onClick={() => setManager(pm)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition ${
                      manager === pm
                        ? "bg-fg text-bg"
                        : "text-muted hover:text-fg"
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy ${installCmd}`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-fg transition hover:border-fg"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-2.5 flex items-center gap-2 overflow-x-auto px-1 font-mono text-xs text-fg sm:text-sm">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-muted" />
              <code className="whitespace-nowrap">{installCmd}</code>
            </div>
          </div>

          {lib.inUseNote && (
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              {lib.inUseNote}
            </p>
          )}

          {/* Action Links */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={lib.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:opacity-85"
            >
              Try Live Demo
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={lib.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-fg"
            >
              <Package className="h-3.5 w-3.5" />
              npm
            </a>
            <a
              href={lib.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-fg"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>

        {/* Right: Features + Quick Start */}
        <div className="flex min-w-0 flex-col gap-4">
          <ul className="flex flex-col justify-center gap-3 rounded-2xl border border-line bg-surface-2 p-6">
            {lib.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-fg">
                <Check className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="overflow-hidden rounded-2xl border border-line bg-surface-2">
            <div className="flex items-center justify-between border-b border-line px-4 py-2">
              <span className="font-mono text-[11px] text-muted">
                Quick Setup · App.tsx
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                TSX
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-fg">
              <code>{lib.quickStart}</code>
            </pre>
          </div>
        </div>

        {/* Bottom highlights & tags */}
        <div className="flex flex-col gap-4 border-t border-line pt-6 md:col-span-2 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2">
            {lib.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-xs text-fg"
              >
                {h}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {lib.tags.map((t) => (
              <span
                key={t}
                className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                #{t.toLowerCase().replace(/\s+/g, "-")}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function LibraryPage() {
  return (
    <MotionBackground className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={libraries.eyebrow}
          heading={libraries.heading}
          subheading={libraries.subtitle}
        />

        <div className="grid gap-6">
          {libraries.items.map((lib) => (
            <LibraryCard key={lib.id} lib={lib} />
          ))}
        </div>
      </div>
    </MotionBackground>
  );
}

export default LibraryPage;
