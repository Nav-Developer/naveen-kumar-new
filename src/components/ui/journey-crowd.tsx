"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Hammer, Rocket, Sparkles } from "lucide-react";
import MotionBackground from "@/components/ui/MotionBackground";
import EnquiryDialog from "@/components/layout/EnquiryDialog";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/constant";
import {
  JOURNEY_COPY,
  JOURNEY_ITEMS,
  type JourneyItem,
  type JourneyKind,
} from "@/data/journey";

const PEEP_FILES = [
  "/peeps/peep-01.svg",
  "/peeps/peep-02.svg",
  "/peeps/peep-03.svg",
  "/peeps/peep-04.svg",
  "/peeps/peep-05.svg",
  "/peeps/peep-06.svg",
  "/peeps/peep-07.svg",
  "/peeps/peep-08.svg",
  "/peeps/peep-09.svg",
  "/peeps/peep-10.svg",
  "/peeps/peep-11.svg",
  "/peeps/peep-12.svg",
  "/peeps/peep-13.svg",
  "/peeps/peep-14.svg",
  "/peeps/peep-15.svg",
  "/peeps/peep-16.svg",
] as const;

const WORDS: JourneyKind[] = ["Learn", "Build", "Ship"];
const SPOTLIGHT_EVENT = "nk:journey-spotlight";

type Side = "left" | "right";
type LaneIndex = 0 | 1 | 2;

type Walker = {
  id: number;
  peepSrc: string;
  lane: LaneIndex;
  x: number; // full-width X across viewport (left, center, right)
  yRatio: number;
  dir: 1 | -1; // 1 = walking right, -1 = walking left
  speed: number;
  bobOffset: number;
};

type ViewportBounds = {
  width: number;
  height: number;
  isCompact: boolean;
};

function createRoamingWalkers(width: number, isCompact: boolean): Walker[] {
  const count = isCompact ? 10 : 18;
  const safeWidth = Math.max(width, 320);
  const list: Walker[] = [];

  for (let i = 0; i < count; i += 1) {
    const lane = (i % 3) as LaneIndex;
    const dir: 1 | -1 = i % 2 === 0 ? 1 : -1;
    const baseSpeed = lane === 0 ? 16 : lane === 1 ? 24 : 32;
    const jitter = ((i * 37) % 11) - 5;

    const yRatio = isCompact
      ? 0.68 + (((i * 19) % 18) / 100)
      : 0.24 + (((i * 29) % 62) / 100);

    list.push({
      id: i,
      peepSrc: PEEP_FILES[i % PEEP_FILES.length],
      lane,
      x: ((i + 0.5) / count) * (safeWidth + 120) - 60,
      yRatio,
      dir,
      speed: baseSpeed + jitter,
      bobOffset: (i * 1.15) % (Math.PI * 2),
    });
  }

  return list;
}

function KindIcon({ kind }: { kind: JourneyKind }) {
  if (kind === "Learn") return <Sparkles className="h-3 w-3" />;
  if (kind === "Build") return <Hammer className="h-3 w-3" />;
  return <Rocket className="h-3 w-3" />;
}

/**
 * Box-free global roaming crowd across the whole screen (left, center, right).
 * Walkers render behind main page content (z-[1]) so they never cover text or cards,
 * and only speak when in the left or right corner (bubble anchored to side corners).
 */
export function GlobalJourneyCrowd() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const walkerElsRef = useRef<Map<number, HTMLDivElement>>(new Map());

  const [tabVisible, setTabVisible] = useState(true);
  const [bounds, setBounds] = useState<ViewportBounds>({
    width: 1280,
    height: 800,
    isCompact: false,
  });

  const [walkers, setWalkers] = useState<Walker[]>(() =>
    createRoamingWalkers(1280, false),
  );
  const walkersRef = useRef<Walker[]>(walkers);

  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const [speakingItemIdx, setSpeakingItemIdx] = useState(0);
  const [bubbleAnchor, setBubbleAnchor] = useState<{
    side: Side;
    y: number;
  }>({ side: "left", y: 360 });

  const boundsRef = useRef(bounds);
  const speakingIdRef = useRef<number | null>(null);
  const preferredSideRef = useRef<Side>("left");

  useEffect(() => {
    boundsRef.current = bounds;
  }, [bounds]);

  useEffect(() => {
    speakingIdRef.current = speakingId;
  }, [speakingId]);

  useEffect(() => {
    const kind: JourneyKind | null =
      speakingId === null ? null : JOURNEY_ITEMS[speakingItemIdx].kind;
    window.dispatchEvent(
      new CustomEvent<JourneyKind | null>(SPOTLIGHT_EVENT, { detail: kind }),
    );
  }, [speakingId, speakingItemIdx]);

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const measureBounds = useCallback(() => {
    if (typeof window === "undefined") return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isCompact = width < 1024;

    setBounds({ width, height, isCompact });

    const expectedCount = isCompact ? 10 : 18;
    if (walkersRef.current.length !== expectedCount) {
      const next = createRoamingWalkers(width, isCompact);
      walkersRef.current = next;
      setWalkers(next);
      setSpeakingId(null);
    }
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(measureBounds);
    window.addEventListener("resize", measureBounds);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measureBounds);
    };
  }, [measureBounds]);

  const getWalkerCoords = useCallback((w: Walker, b: ViewportBounds) => {
    const baseH = b.isCompact ? 76 : 114;
    const laneScale = w.lane === 0 ? 0.72 : w.lane === 1 ? 0.86 : 1.0;
    const peepH = baseH * laneScale;
    const peepW = peepH * 0.42;

    const minY = 100 + peepH;
    const isNearRight = w.x > b.width * 0.75;
    const maxY = isNearRight ? Math.max(minY, b.height - 110) : b.height - 24;
    const yBottom = Math.min(maxY, Math.max(minY, b.height * w.yRatio));
    const topY = yBottom - peepH;

    return { topY, peepW, peepH, laneScale };
  }, []);

  // Full-width roaming animation loop
  useEffect(() => {
    if (!tabVisible) return;

    if (prefersReducedMotion) {
      const raf = requestAnimationFrame(() => {
        const cornerWalker = walkersRef.current[0];
        if (cornerWalker) {
          cornerWalker.x = 56;
          const coords = getWalkerCoords(cornerWalker, boundsRef.current);
          setSpeakingId(cornerWalker.id);
          setBubbleAnchor({ side: "left", y: coords.topY });
        }
      });
      return () => cancelAnimationFrame(raf);
    }

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const b = boundsRef.current;
      const curSpeaker = speakingIdRef.current;
      const margin = 70;

      for (const w of walkersRef.current) {
        const isSpeaking = w.id === curSpeaker;

        if (!isSpeaking) {
          w.x += w.dir * w.speed * dt;
          if (w.dir === 1 && w.x > b.width + margin) {
            w.x = -margin;
            w.yRatio = b.isCompact
              ? 0.68 + Math.random() * 0.18
              : 0.24 + Math.random() * 0.62;
          } else if (w.dir === -1 && w.x < -margin) {
            w.x = b.width + margin;
            w.yRatio = b.isCompact
              ? 0.68 + Math.random() * 0.18
              : 0.24 + Math.random() * 0.62;
          }
        }

        const el = walkerElsRef.current.get(w.id);
        if (el) {
          const coords = getWalkerCoords(w, b);
          const bob = isSpeaking
            ? 0
            : Math.sin(now * 0.0055 + w.bobOffset) * (2 * coords.laneScale);
          el.style.transform = `translate3d(${(w.x - coords.peepW / 2).toFixed(1)}px, ${(coords.topY + bob).toFixed(1)}px, 0)`;

          const imgEl = el.firstElementChild as HTMLElement | null;
          if (imgEl) {
            const faceRight = isSpeaking
              ? w.x < b.width / 2
              : w.dir === 1;
            imgEl.style.transform = faceRight ? "" : "scaleX(-1)";
          }
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [tabVisible, prefersReducedMotion, getWalkerCoords]);

  // Only pick walkers currently in the left or right corner to speak (never center)
  useEffect(() => {
    if (!tabVisible || prefersReducedMotion) return;

    let cancelled = false;
    const timers: number[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    };

    const nextSpeech = () => {
      const b = boundsRef.current;
      const edgePad = 24;
      const edgeZone = b.isCompact ? Math.min(110, b.width * 0.24) : Math.min(170, b.width * 0.16);

      const leftPool = walkersRef.current.filter(
        (w) => w.x >= edgePad && w.x <= edgeZone,
      );
      const rightPool = walkersRef.current.filter(
        (w) => w.x <= b.width - edgePad && w.x >= b.width - edgeZone,
      );

      const preferLeft = preferredSideRef.current === "left";
      const primaryPool = preferLeft ? leftPool : rightPool;
      const fallbackPool = preferLeft ? rightPool : leftPool;
      const chosenPool = primaryPool.length > 0 ? primaryPool : fallbackPool;

      if (chosenPool.length === 0) {
        // Wait briefly until a walker enters either side corner
        schedule(nextSpeech, 450);
        return;
      }

      const chosen =
        chosenPool[Math.floor(Math.random() * chosenPool.length)];
      const side: Side = chosen.x < b.width / 2 ? "left" : "right";
      preferredSideRef.current = side === "left" ? "right" : "left";

      const coords = getWalkerCoords(chosen, b);
      setSpeakingId(chosen.id);
      setBubbleAnchor({ side, y: coords.topY });

      schedule(() => {
        setSpeakingId(null);
        setSpeakingItemIdx((prev) => (prev + 1) % JOURNEY_ITEMS.length);
      }, 4200);

      schedule(nextSpeech, 5000);
    };

    schedule(nextSpeech, 700);

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [tabVisible, prefersReducedMotion, getWalkerCoords]);

  const activeItem: JourneyItem = JOURNEY_ITEMS[speakingItemIdx];
  const bubbleMaxW = bounds.isCompact ? 224 : 256;

  // Speech bubble strictly anchored in left or right corner (never center)
  const bubbleStyle = useMemo(() => {
    const top = Math.max(
      92,
      Math.min(bubbleAnchor.y - 34, bounds.height - 190),
    );
    if (bubbleAnchor.side === "left") {
      return {
        top,
        left: bounds.isCompact ? 14 : 24,
        maxWidth: bubbleMaxW,
      };
    }
    return {
      top,
      right: bounds.isCompact ? 14 : 24,
      maxWidth: bubbleMaxW,
    };
  }, [bubbleAnchor, bounds.height, bounds.isCompact, bubbleMaxW]);

  const depthClassForLane = useMemo(
    () => ({
      0: "opacity-[0.16] brightness-90 dark:opacity-[0.16] dark:brightness-[0.35]",
      1: "opacity-[0.24] brightness-95 dark:opacity-[0.24] dark:brightness-[0.6]",
      2: "opacity-[0.34] dark:opacity-[0.32] dark:brightness-[0.82]",
    }),
    [],
  );

  return (
    <>
      {/* Full-width walkers layer strictly BEHIND main content (z-[1] < main z-10) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      >
        {walkers.map((w) => {
          const coords = getWalkerCoords(w, bounds);
          const isSpeaking = w.id === speakingId;
          const faceRight = isSpeaking
            ? w.x < bounds.width / 2
            : w.dir === 1;

          return (
            <div
              key={w.id}
              ref={(el) => {
                if (el) walkerElsRef.current.set(w.id, el);
                else walkerElsRef.current.delete(w.id);
              }}
              style={{
                width: coords.peepW,
                height: coords.peepH,
                zIndex: w.lane + 1,
                transform: `translate3d(${(w.x - coords.peepW / 2).toFixed(1)}px, ${coords.topY.toFixed(1)}px, 0)`,
              }}
              className="pointer-events-none absolute left-0 top-0 will-change-transform"
            >
              <img
                src={w.peepSrc}
                alt=""
                draggable={false}
                style={{
                  transform: faceRight ? undefined : "scaleX(-1)",
                }}
                className={`h-full w-full select-none object-contain transition-[filter,opacity] duration-300 dark:invert ${
                  isSpeaking
                    ? "opacity-90 dark:opacity-90 dark:brightness-100"
                    : depthClassForLane[w.lane]
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Left/Right corner speech bubble layer (never in center) */}
      <AnimatePresence mode="wait">
        {speakingId !== null && (
          <motion.div
            key={activeItem.id}
            aria-hidden
            initial={{
              opacity: 0,
              y: 8,
              x: bubbleAnchor.side === "left" ? -10 : 10,
              scale: 0.94,
            }}
            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            style={bubbleStyle}
            className="pointer-events-none fixed z-20 rounded-2xl border border-line bg-surface/95 p-3.5 shadow-[var(--card-shadow)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-2 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-fg">
                <KindIcon kind={activeItem.kind} />
                {activeItem.speakerLabel}
              </span>
              <span className="font-mono text-[10px] text-muted">
                {activeItem.kind}
              </span>
            </div>

            <p className="mt-2 text-xs font-medium leading-relaxed text-fg sm:text-[13px]">
              &ldquo;{activeItem.speech}&rdquo;
            </p>

            {activeItem.chips && activeItem.chips.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {activeItem.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}

            <span
              className={`absolute -bottom-1.5 h-3 w-3 rotate-45 border-b border-r border-line bg-surface ${
                bubbleAnchor.side === "left" ? "left-6" : "right-6"
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Clean, box-free "Learn. Build. Ship." editorial section positioned right after the Hero,
 * syncing its active word highlight sweep with the corner speaking walkers.
 */
export function JourneyCrowd() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [activeKind, setActiveKind] = useState<JourneyKind | null>(null);

  useEffect(() => {
    const onSpotlight = (e: Event) => {
      const custom = e as CustomEvent<JourneyKind | null>;
      setActiveKind(custom.detail ?? null);
    };
    window.addEventListener(SPOTLIGHT_EVENT, onSpotlight);
    return () => window.removeEventListener(SPOTLIGHT_EVENT, onSpotlight);
  }, []);

  return (
    <MotionBackground className="relative py-24 px-4 sm:px-6 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full border border-line bg-surface px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
          {JOURNEY_COPY.eyebrow}
        </span>

        <h2 className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-3xl font-extrabold tracking-tight text-fg sm:text-5xl md:text-6xl">
          {WORDS.map((word) => {
            const isHighlighted = activeKind === word;
            return (
              <span
                key={word}
                className="relative inline-flex items-center px-2.5 py-0.5"
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="journey-word-sweep"
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 30,
                    }}
                    className="absolute inset-0 rounded-2xl bg-fg"
                  />
                )}
                <span
                  className={`relative transition-colors duration-300 ${
                    isHighlighted ? "text-bg" : "text-fg"
                  }`}
                >
                  {word}.
                </span>
              </span>
            );
          })}
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm text-muted sm:text-base">
          {JOURNEY_COPY.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:opacity-85"
          >
            {JOURNEY_COPY.primaryCta}
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setEnquiryOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-fg transition hover:border-fg"
          >
            {JOURNEY_COPY.secondaryCta}
          </button>
        </div>
      </div>

      <EnquiryDialog
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        title="Let's Talk"
        subtitle="Tell me about your project. Let's make it happen."
        enquiryLabel="Journey Section Enquiry"
        defaultSubject=""
        defaultMessage=""
        whatsappNumber={WHATSAPP_NUMBER}
        email={CONTACT_EMAIL}
        recipientName="Naveen"
      />
    </MotionBackground>
  );
}

export default JourneyCrowd;
