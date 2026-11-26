"use client";

import { useEffect, useRef, useState } from "react";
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

/* =====================================================
   DINO GAME  (overlay at the bottom of the hero)
   - Pixel dino is drawn in code (no image, no box, no
     fake checkerboard) and follows your theme colour.
   - Press Space / ↑ or tap to start & jump.
   - Hit a tech-stack cactus and it's game over.
   ===================================================== */
const PX = 3; // size of one "pixel"
const DINO_COLS = 18;
const BODY = [
  "..........######..",
  ".........########.",
  ".........##.#####.",
  ".........########.",
  ".........########.",
  ".........#####....",
  "#.......######....",
  "#......#######.#..",
  "##....#########.#.",
  "###..###########..",
  ".###############..",
  "..#############...",
  "...###########....",
  "....#########.....",
];
const LEGS_A = ["....###..###.....", "....##....###....", "....#.....##....."];
const LEGS_B = ["....###..###.....", "....###...##.....", "....##....#......"];
const LEGS_AIR = [
  "....###..###.....",
  "....##...##......",
  "....##...##......",
];

function DinoSprite({ legs }: { legs: string[] }) {
  const rows = [...BODY, ...legs];
  return (
    <svg
      width={DINO_COLS * PX}
      height={rows.length * PX}
      viewBox={`0 0 ${DINO_COLS} ${rows.length}`}
      shapeRendering="crispEdges"
      className="text-fg"
      fill="currentColor"
      aria-hidden
    >
      {rows.flatMap((row, y) =>
        row
          .padEnd(DINO_COLS, ".")
          .split("")
          .map((c, x) =>
            c === "#" ? (
              <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
            ) : null,
          ),
      )}
    </svg>
  );
}

function Cactus() {
  return (
    <svg
      width="18"
      height="28"
      viewBox="0 0 9 14"
      shapeRendering="crispEdges"
      className="text-fg"
      fill="currentColor"
      aria-hidden
    >
      <rect x="3" y="0" width="3" height="14" />
      <rect x="0" y="4" width="2" height="5" />
      <rect x="0" y="8" width="3" height="2" />
      <rect x="7" y="2" width="2" height="5" />
      <rect x="6" y="6" width="3" height="2" />
    </svg>
  );
}

type Obstacle = { id: number; x: number; label: string };
type Status = "idle" | "running" | "over";

const GROUND = 14; // px above the bottom edge
const DINO_W = DINO_COLS * PX;
const CACTUS_W = 18;
const CACTUS_H = 28;
const JUMP_V = 9.2;
const GRAVITY = 0.52;

function DinoGame() {
  const [status, setStatus] = useState<Status>("idle");
  const [score, setScore] = useState(0);
  const [hi, setHi] = useState(0);
  const [height, setHeight] = useState(0);
  const [frame, setFrame] = useState(0);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);

  const rootRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<Status>("idle");
  const visibleRef = useRef(true);
  const heightRef = useRef(0);
  const velRef = useRef(0);
  const obsRef = useRef<Obstacle[]>([]);
  const idRef = useRef(0);
  const stackRef = useRef(0);
  const distRef = useRef(0);
  const gapRef = useRef(500);
  const hiRef = useRef(0);

  const dinoX = () => (window.innerWidth < 768 ? 28 : 120);

  const jump = () => {
    if (heightRef.current === 0) velRef.current = JUMP_V;
  };

  const start = () => {
    obsRef.current = [];
    heightRef.current = 0;
    velRef.current = 0;
    distRef.current = 0;
    gapRef.current = 520;
    statusRef.current = "running";
    setStatus("running");
    setScore(0);
    setObstacles([]);
    jump();
  };

  const action = () => {
    if (statusRef.current === "running") jump();
    else start();
  };

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("dino-hi") || 0);
      hiRef.current = saved;
      setHi(saved);
    } catch {}

    const io = new IntersectionObserver(
      ([e]) => (visibleRef.current = e.isIntersecting),
      { threshold: 0.2 },
    );
    if (rootRef.current) io.observe(rootRef.current);

    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "ArrowUp") return;
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(t.tagName))
      )
        return;
      if (!visibleRef.current) return;
      e.preventDefault();
      action();
    };
    window.addEventListener("keydown", onKey);

    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(32, now - last);
      last = now;
      raf = requestAnimationFrame(loop);

      if (statusRef.current !== "running" || !visibleRef.current) return;

      const k = dt / 16.67;
      const speed = (4.6 + Math.min(3.2, distRef.current / 4000)) * k;
      distRef.current += speed;

      // jump physics
      if (heightRef.current > 0 || velRef.current !== 0) {
        heightRef.current += velRef.current * k;
        velRef.current -= GRAVITY * k;
        if (heightRef.current <= 0) {
          heightRef.current = 0;
          velRef.current = 0;
        }
      }

      // move + spawn obstacles
      let obs = obsRef.current
        .map((o) => ({ ...o, x: o.x - speed }))
        .filter((o) => o.x > -120);

      gapRef.current -= speed;
      if (gapRef.current <= 0) {
        gapRef.current = 380 + Math.random() * 360;
        obs.push({
          id: idRef.current++,
          x: window.innerWidth + 20,
          label: STACK[stackRef.current++ % STACK.length],
        });
      }
      obsRef.current = obs;

      // collision (slightly forgiving hitbox)
      const dx = dinoX();
      const hit = obs.some(
        (o) =>
          o.x < dx + DINO_W - 10 &&
          o.x + CACTUS_W > dx + 12 &&
          heightRef.current < CACTUS_H - 6,
      );

      const s = Math.floor(distRef.current / 10);
      if (hit) {
        statusRef.current = "over";
        setStatus("over");
        if (s > hiRef.current) {
          hiRef.current = s;
          setHi(s);
          try {
            localStorage.setItem("dino-hi", String(s));
          } catch {}
        }
      }

      setScore(s);
      setHeight(heightRef.current);
      setFrame(Math.floor(distRef.current / 28) % 2);
      setObstacles([...obs]);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const legs =
    height > 0 || status !== "running" ? LEGS_AIR : frame ? LEGS_B : LEGS_A;
  const pad = (n: number) => String(n).padStart(5, "0");

  return (
    <div
      ref={rootRef}
      onPointerDown={action}
      className="absolute inset-x-0 bottom-0 z-10 h-[120px] cursor-pointer select-none"
    >
      {/* score / hint */}
      <div className="absolute right-4 top-2 flex items-center gap-4 font-mono text-[11px] tracking-widest text-muted md:right-6">
        {status === "idle" && <span>Press space or tap to play</span>}
        {status === "over" && (
          <span className="text-fg">Game over · tap to retry</span>
        )}
        {hi > 0 && <span>HI {pad(hi)}</span>}
        <span className="text-fg">{pad(score)}</span>
      </div>

      {/* dino */}
      <div
        className="absolute will-change-transform"
        style={{
          left: "var(--dino-x, 28px)",
          bottom: GROUND,
          transform: `translateY(${-height}px)`,
        }}
      >
        <style>{`@media (min-width:768px){ :root{ --dino-x:120px } }`}</style>
        <DinoSprite legs={legs} />
      </div>

      {/* tech-stack cacti */}
      {obstacles.map((o) => (
        <div
          key={o.id}
          className="absolute flex flex-col items-center"
          style={{ left: o.x, bottom: GROUND }}
        >
          <span className="mb-1.5 whitespace-nowrap font-mono text-[11px] font-bold text-fg">
            {o.label}
          </span>
          <Cactus />
        </div>
      ))}
    </div>
  );
}

export default function HeroMotion() {
  const role = useTyping(ROLES);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-bg">
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-16 px-5 pb-32 pt-28 md:px-6 lg:grid-cols-[1.25fr_1fr]">
        {/* ===== TEXT ===== */}
        <div className="min-w-0">
          <motion.div
            {...fadeUp(0.1)}
            className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-line bg-surface px-4 py-2 text-sm text-fg"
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
            className="mt-6 flex min-h-8 items-center font-mono text-sm md:text-lg"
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
              className="cursor-pointer rounded-2xl border border-line bg-surface px-7 py-3.5 font-semibold text-fg transition hover:-translate-y-0.5"
            >
              Get in touch
            </button>
          </motion.div>

          <motion.p
            {...fadeUp(0.6)}
            className="mt-8 max-w-2xl text-sm text-muted"
          >
            Daily stack — {STACK.join(" · ")}
          </motion.p>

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
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-surface-2">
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
        </motion.div>
      </div>

      {/* Dino game: absolute overlay, doesn't affect layout */}
      <DinoGame />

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
