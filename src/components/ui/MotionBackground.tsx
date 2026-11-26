"use client";

const spotlightMask = (r: number) =>
  `radial-gradient(circle ${r}px at var(--mx) var(--my), #000 0%, transparent 100%)`;

// decorative layers fade out at the top & bottom edge, so neighbouring
// sections blend together with no visible seam.
const edgeFade =
  "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)";

const gridLines = (color: string) =>
  `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`;

type Props = {
  children: React.ReactNode;
  className?: string;
  /** set to false for a section that should keep a hard top/bottom edge (e.g. hero) */
  fade?: boolean;
};

export default function MotionBackground({
  children,
  className = "",
  fade = true,
}: Props) {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      onMouseMove={onMove}
      className={`relative overflow-hidden bg-bg text-fg ${className}`}
      style={{ "--mx": "72%", "--my": "40%" } as React.CSSProperties}
    >
      {/* decorative layers (faded at the edges) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={
          fade ? { maskImage: edgeFade, WebkitMaskImage: edgeFade } : undefined
        }
      >
        {/* faint grid everywhere */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: gridLines("var(--grid)"),
            backgroundSize: "56px 56px",
          }}
        />

        {/* soft white glow that follows the cursor */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(520px circle at var(--mx) var(--my), var(--halo), transparent 65%)",
          }}
        />

        {/* sharper grid only under the cursor */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: gridLines(
              "color-mix(in srgb, var(--fg) 14%, transparent)",
            ),
            backgroundSize: "56px 56px",
            maskImage: spotlightMask(260),
            WebkitMaskImage: spotlightMask(260),
          }}
        />
      </div>

      <div className="relative z-10">{children}</div>
    </section>
  );
}
