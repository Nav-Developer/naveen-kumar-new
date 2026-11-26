"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import assets from "@/assets";
import EnquiryDialog from "../layout/EnquiryDialog";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/constant";

/* ---------------- EDIT THESE ---------------- */
const FULL_NAME = "Naveen Kumar";
const ROLES = [
  "Full Stack Engineer",
  "React Developer",
  "NestJS Developer",
  "Freelancer",
];
const TAGLINE =
  "Building digital products. Creating content. Living performance.";
const LOCATION = "India · Remote";
const STATS = [
  { k: "2+", v: "Years building" },
  { k: "Full", v: "Stack engineer" },
  { k: "Open", v: "To opportunities" },
];
const STACK = [
  "React",
  "TypeScript",
  "Next.js",
  "NestJS",
  "MongoDB",
  "Node.js",
  "Tailwind",
];

const PHOTO = assets.images.me;

// true = black & white photo (matches the theme). false = original colours.
const BLACK_AND_WHITE_PHOTO = true;
/* -------------------------------------------- */

/* ---------- typing effect ---------- */
function useTyping(words: string[]) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const full = !deleting && length === word.length;
    const empty = deleting && length === 0;

    const timer = setTimeout(
      () => {
        if (full) setDeleting(true);
        else if (empty) {
          setDeleting(false);
          setIndex((index + 1) % words.length);
        } else setLength(length + (deleting ? -1 : 1));
      },
      full ? 2000 : deleting ? 40 : 80,
    );

    return () => clearTimeout(timer);
  }, [words, index, length, deleting]);

  return words[index].slice(0, length);
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function HeroMotion() {
  const role = useTyping(ROLES);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-bg">
      {/* background: grid + soft white halo */}
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div
        className="pointer-events-none absolute -z-10 aspect-square w-[900px] max-w-[160vw] rounded-full right-[-15%] top-[5%]"
        style={{
          background: "radial-gradient(circle, var(--halo), transparent 65%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-5 pb-20 pt-28 md:px-6 lg:grid-cols-[1.25fr_1fr]">
        {/* ===== TEXT ===== */}
        <div className="min-w-0">
          <motion.div
            {...fadeUp(0.1)}
            className="glass inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full px-4 py-2 text-sm text-fg"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Open to opportunities
            </span>
            <span className="text-muted">{LOCATION}</span>
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="mt-7">
            <span className="block text-2xl font-semibold text-muted md:text-4xl">
              Hi, I&apos;m
            </span>
            <span className="mt-2 block text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[1.02] tracking-tight text-fg">
              {FULL_NAME}
            </span>
          </motion.h1>

          <motion.div
            {...fadeUp(0.3)}
            className="card mt-6 inline-flex min-h-14 max-w-full items-center rounded-2xl px-5 font-mono text-sm md:text-lg"
          >
            <span className="text-muted" aria-hidden>
              &gt;_&nbsp;&nbsp;role =&nbsp;
            </span>
            <span className="whitespace-nowrap text-fg">{role}</span>
            <span className="caret" aria-hidden />
          </motion.div>

          <motion.p
            {...fadeUp(0.4)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
          >
            {TAGLINE}
          </motion.p>

          <motion.div {...fadeUp(0.5)} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="btn-primary group inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 font-semibold transition hover:-translate-y-0.5"
            >
              View my work
              <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              className="card cursor-pointer rounded-2xl px-7 py-3.5 font-semibold text-fg transition hover:-translate-y-0.5"
            >
              Get in touch
            </button>
          </motion.div>

          <motion.ul
            {...fadeUp(0.6)}
            className="mt-8 flex max-w-2xl flex-wrap items-center gap-2"
          >
            <li className="mr-1 text-sm text-muted">Daily stack</li>
            {STACK.map((s) => (
              <li
                key={s}
                className="rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-fg"
              >
                {s}
              </li>
            ))}
          </motion.ul>

          <motion.dl
            {...fadeUp(0.7)}
            className="mt-8 grid max-w-2xl grid-cols-3 divide-x divide-line border-t border-line pt-6"
          >
            {STATS.map((s) => (
              <div key={s.v} className="flex flex-col px-3 first:pl-0 md:px-6">
                <dt className="order-2 mt-1 text-xs text-muted md:text-sm">
                  {s.v}
                </dt>
                <dd className="text-3xl font-extrabold text-fg md:text-4xl">
                  {s.k}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ===== PORTRAIT ===== */}
        <motion.div
          {...fadeUp(0.35)}
          className="relative mx-auto w-full max-w-[400px] lg:mr-0"
        >
          <div className="card rounded-[2rem] p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-2">
              <Image
                src={PHOTO}
                alt={FULL_NAME}
                fill
                priority
                sizes="(min-width:1024px) 400px, 90vw"
                className={`object-cover object-top transition duration-500 ${
                  BLACK_AND_WHITE_PHOTO ? "grayscale hover:grayscale-0" : ""
                }`}
              />
            </div>
          </div>

          {/* code window */}
          <div className="card relative z-10 -mt-14 ml-4 mr-4 overflow-hidden rounded-2xl sm:-ml-12 sm:mr-10">
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-fg/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-fg/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
              <span className="ml-3 font-mono text-xs text-muted">
                developer.ts
              </span>
            </div>
            <pre className="overflow-x-auto px-4 py-3 font-mono text-xs leading-6 text-muted">
              <code>
                <span className="font-bold text-fg">const</span> dev = {"{"}
                {"\n"} name:{" "}
                <span className="text-fg">&quot;{FULL_NAME}&quot;</span>,{"\n"}{" "}
                role:{" "}
                <span className="text-fg">&quot;Full Stack Engineer&quot;</span>
                ,{"\n"} stack:{" "}
                <span className="text-fg">
                  [&quot;React&quot;, &quot;NestJS&quot;]
                </span>
                {"\n"}
                {"};"}
              </code>
            </pre>
          </div>
        </motion.div>
      </div>

      <EnquiryDialog
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        title="Let's Talk"
        enquiryLabel="General Enquiry"
        defaultSubject=""
        defaultMessage=""
        whatsappNumber={WHATSAPP_NUMBER}
        email={CONTACT_EMAIL}
        recipientName="Naveen"
      />
    </section>
  );
}
