import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type TechBackdropVariant =
  | "grid"
  | "network"
  | "circuit"
  | "orbit"
  | "code"
  | "data"
  | "aurora";

/* ─────────────────────────── Aléa déterministe ─────────────────────────── */

/** Générateur pseudo-aléatoire à graine : rendu identique côté serveur et client. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (value: number, digits = 1) => Number(value.toFixed(digits));

/* ─────────────────────────── Champ d’étoiles ─────────────────────────── */

function Starfield({
  count,
  seed,
  warmRatio = 0.62,
  className,
}: {
  count: number;
  seed: number;
  warmRatio?: number;
  className?: string;
}) {
  const rand = mulberry32(seed);
  const stars = Array.from({ length: count }, (_, index) => {
    const big = rand() > 0.86;
    const size = big ? 2 + rand() * 1.6 : 0.9 + rand() * 1.1;
    return {
      index,
      x: round(rand() * 100, 2),
      y: round(rand() * 100, 2),
      size: round(size, 2),
      warm: rand() < warmRatio,
      opacity: round(0.3 + rand() * 0.65, 2),
      dur: round(2.6 + rand() * 4.8, 2),
      delay: round(-rand() * 7, 2),
    };
  });

  return (
    <div className={cn("absolute inset-0", className)}>
      {stars.map((star) => (
        <span
          key={star.index}
          className="tech-star"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.warm ? "#F2933A" : "#345085",
              boxShadow: star.warm
                ? `0 0 ${round(star.size * 4)}px rgba(242, 147, 58, 0.55)`
                : `0 0 ${round(star.size * 4)}px rgba(52, 80, 133, 0.45)`,
              "--tw-min": "0.14",
              "--tw-max": star.opacity,
              "--tw-dur": `${star.dur}s`,
              "--tw-delay": `${star.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/* ─────────────────────────── Halos colorés ─────────────────────────── */

function GlowField({ accents }: { accents: Array<"amber" | "blue" | "violet"> }) {
  return (
    <>
      {accents.map((accent, index) => {
        const palette = {
          amber: "bg-accent-500/[0.10]",
          blue: "bg-[#2E6FE3]/[0.08]",
          violet: "bg-[#6D4BE0]/[0.055]",
        } as const;
        const positions = [
          "-right-32 -top-28 h-[30rem] w-[30rem]",
          "-left-36 top-[18%] h-[28rem] w-[28rem]",
          "bottom-[-10rem] right-[22%] h-[24rem] w-[24rem]",
        ];
        return (
          <div
            key={`${accent}-${index}`}
            className={cn(
              "absolute rounded-full blur-[130px]",
              palette[accent],
              positions[index % positions.length],
            )}
          />
        );
      })}
    </>
  );
}

/* ─────────────────────────── Motif : constellation / réseau ─────────────────────────── */

type NetworkNode = { x: number; y: number; warm: boolean; r: number };
type NetworkEdge = { a: number; b: number; warm: boolean; flow: boolean };

function buildNetwork(seed: number) {
  const rand = mulberry32(seed);
  const cols = 10;
  const rows = 6;
  const nodes: NetworkNode[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (rand() < 0.24) continue;
      nodes.push({
        x: round(((col + 0.5 + (rand() - 0.5) * 0.8) / cols) * 1440),
        y: round(((row + 0.5 + (rand() - 0.5) * 0.8) / rows) * 760),
        warm: rand() < 0.42,
        r: round(1.6 + rand() * 2.2),
      });
    }
  }
  const edges: NetworkEdge[] = [];
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 230 && rand() < 0.62) {
        edges.push({
          a: i,
          b: j,
          warm: nodes[i].warm || nodes[j].warm,
          flow: rand() < 0.28,
        });
      }
    }
  }
  return { nodes, edges };
}

function NetworkMotif({ id, seed }: { id: string; seed: number }) {
  const { nodes, edges } = buildNetwork(seed);
  return (
    <svg
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2933A" stopOpacity="0.75" />
          <stop offset="1" stopColor="#F2933A" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={`${id}-ice`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2E6FE3" stopOpacity="0.65" />
          <stop offset="1" stopColor="#345085" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      <g strokeLinecap="round">
        {edges.map((edge, index) => {
          const a = nodes[edge.a];
          const b = nodes[edge.b];
          const stroke = edge.warm ? `url(#${id}-gold)` : `url(#${id}-ice)`;
          return (
            <g key={index}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={stroke}
                strokeWidth={edge.flow ? 1.2 : 0.8}
                opacity={edge.flow ? 0.65 : 0.42}
              />
              {edge.flow ? (
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={edge.warm ? "#F2933A" : "#2E6FE3"}
                  strokeWidth="2.2"
                  pathLength={420}
                  className="anim-trace"
                  style={{ animationDelay: `${-((index * 0.7) % 7)}s` }}
                />
              ) : null}
            </g>
          );
        })}
      </g>

      <g>
        {nodes.map((node, index) => (
          <g key={index}>
            {(node.r > 2.9 || node.warm) && (
              <circle
                cx={node.x}
                cy={node.y}
                r={round(node.r * 5.5)}
                fill={node.warm ? "#F2933A" : "#2E6FE3"}
                opacity="0.09"
              />
            )}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.warm ? "#F2933A" : "#2E6FE3"}
              className="anim-node"
              style={{
                animationDelay: `${-((index * 0.43) % 4.2)}s`,
                filter: node.warm
                  ? "drop-shadow(0 0 5px rgba(242,147,58,0.55))"
                  : "drop-shadow(0 0 5px rgba(46,111,227,0.5))",
              }}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ─────────────────────────── Motif : circuit imprimé ─────────────────────────── */

type Trace = { d: string; x: number; y: number; warm: boolean };

function buildTraces(seed: number): Trace[] {
  const rand = mulberry32(seed);
  const traces: Trace[] = [];
  for (let i = 0; i < 14; i += 1) {
    const fromLeft = i % 2 === 0;
    const dir = fromLeft ? 1 : -1;
    const x0 = fromLeft ? 0 : 1440;
    const y0 = Math.round(70 + rand() * 660);
    const xa = Math.round(x0 + dir * (120 + rand() * 200));
    const y1 = Math.round(Math.min(730, Math.max(70, y0 + (rand() - 0.5) * 130)));
    const xb = Math.round(xa + dir * (40 + rand() * 110));
    const y2 = Math.round(Math.min(740, Math.max(60, y1 + (rand() - 0.5) * 100)));
    const xc = Math.round(xb + dir * (50 + rand() * 130));
    const xe = Math.round(xc + dir * (40 + rand() * 120));
    traces.push({
      d: `M ${x0} ${y0} H ${xa} V ${y1} H ${xb} V ${y2} H ${xe}`,
      x: xe,
      y: y2,
      warm: rand() < 0.5,
    });
  }
  return traces;
}

function Chip({ x, y, id }: { x: number; y: number; id: string }) {
  const pins = [0, 1, 2, 3, 4];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-96" y="-96" width="192" height="192" rx="26" fill={`url(#${id}-chip)`} opacity="0.55" />
      <rect x="-96" y="-96" width="192" height="192" rx="26" stroke="#F2933A" strokeOpacity="0.5" strokeWidth="1.4" />
      <rect x="-62" y="-62" width="124" height="124" rx="14" stroke="#14213D" strokeOpacity="0.2" strokeWidth="1" />
      <rect x="-26" y="-26" width="52" height="52" rx="8" fill="#F2933A" fillOpacity="0.18" stroke="#F2933A" strokeOpacity="0.6" />
      {pins.map((pin) => {
        const offset = -64 + pin * 32;
        return (
          <g key={pin} stroke="#F2933A" strokeOpacity="0.48" strokeWidth="1.4">
            <line x1={offset} y1="-96" x2={offset} y2="-124" />
            <line x1={offset} y1="96" x2={offset} y2="124" />
            <line x1="-96" y1={offset} x2="-124" y2={offset} />
            <line x1="96" y1={offset} x2="124" y2={offset} />
          </g>
        );
      })}
    </g>
  );
}

function CircuitMotif({ id, seed }: { id: string; seed: number }) {
  const traces = buildTraces(seed);
  return (
    <svg
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      fill="none"
    >
      <defs>
        <radialGradient id={`${id}-chip`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F2933A" stopOpacity="0.2" />
          <stop offset="1" stopColor="#2E6FE3" stopOpacity="0.04" />
        </radialGradient>
        <linearGradient id={`${id}-trace-gold`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F2933A" stopOpacity="0.05" />
          <stop offset="1" stopColor="#F2933A" stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id={`${id}-trace-ice`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2E6FE3" stopOpacity="0.05" />
          <stop offset="1" stopColor="#2E6FE3" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      <g strokeLinejoin="round" strokeLinecap="round">
        {traces.map((trace, index) => {
          const stroke = trace.warm ? `url(#${id}-trace-gold)` : `url(#${id}-trace-ice)`;
          return (
            <g key={index}>
              <path d={trace.d} stroke={stroke} strokeWidth="1.3" opacity="0.75" />
              <circle
                cx={trace.x}
                cy={trace.y}
                r="3.4"
                fill={trace.warm ? "#F2933A" : "#2E6FE3"}
                opacity="0.72"
              />
              <circle
                cx={trace.x}
                cy={trace.y}
                r="9"
                stroke={trace.warm ? "#F2933A" : "#2E6FE3"}
                strokeOpacity="0.35"
              />
            </g>
          );
        })}
        <Chip x={1080} y={236} id={id} />
        <Chip x={330} y={610} id={id} />
      </g>
    </svg>
  );
}

/* ─────────────────────────── Motif : anneaux holographiques ─────────────────────────── */

function OrbitMotif({ id }: { id: string }) {
  const cx = 1040;
  const cy = 380;
  return (
    <svg
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-ring-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2933A" stopOpacity="0.8" />
          <stop offset="0.55" stopColor="#F2933A" stopOpacity="0.3" />
          <stop offset="1" stopColor="#F2933A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-ring-ice`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2E6FE3" stopOpacity="0.7" />
          <stop offset="0.6" stopColor="#2E6FE3" stopOpacity="0.22" />
          <stop offset="1" stopColor="#2E6FE3" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-core`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F2933A" stopOpacity="0.2" />
          <stop offset="0.55" stopColor="#F2933A" stopOpacity="0.07" />
          <stop offset="1" stopColor="#F2933A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r="150" fill={`url(#${id}-core)`} />

      <g className="anim-spin-slow" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <ellipse cx={cx} cy={cy} rx="430" ry="158" stroke={`url(#${id}-ring-gold)`} strokeWidth="1.4" />
        <ellipse
          cx={cx}
          cy={cy}
          rx="372"
          ry="128"
          stroke="#F2933A"
          strokeOpacity="0.35"
          strokeDasharray="1 11"
          strokeLinecap="round"
          strokeWidth="2.4"
        />
        <circle cx={cx + 430} cy={cy} r="5" fill="#F2933A" className="anim-node" />
        <circle cx={cx - 372} cy={cy} r="3.5" fill="#2E6FE3" className="anim-node" style={{ animationDelay: "-1.4s" }} />
      </g>

      <g
        className="anim-spin-slower"
        style={{ transformOrigin: `${cx}px ${cy}px` }}
        transform={`rotate(-24 ${cx} ${cy})`}
      >
        <ellipse cx={cx} cy={cy} rx="330" ry="110" stroke={`url(#${id}-ring-ice)`} strokeWidth="1.2" />
        <ellipse
          cx={cx}
          cy={cy}
          rx="286"
          ry="92"
          stroke="#2E6FE3"
          strokeOpacity="0.32"
          strokeDasharray="1 9"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <circle cx={cx - 330} cy={cy} r="4.5" fill="#F2933A" className="anim-node" style={{ animationDelay: "-0.8s" }} />
      </g>

      <g transform={`rotate(32 ${cx} ${cy})`} opacity="0.75">
        <ellipse cx={cx} cy={cy} rx="250" ry="86" stroke="#14213D" strokeOpacity="0.16" strokeWidth="1" />
      </g>

      <circle cx={cx} cy={cy} r="78" stroke="#F2933A" strokeOpacity="0.45" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="54" stroke="#F2933A" strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="18 8" />
      <circle cx={cx} cy={cy} r="16" fill="#F2933A" fillOpacity="0.8" />

      {/* Graduations façon cadran holographique */}
      <g stroke="#14213D" strokeOpacity="0.35" strokeWidth="1.2">
        {Array.from({ length: 24 }, (_, index) => {
          const angle = (index / 24) * Math.PI * 2;
          const inner = 100;
          const outer = index % 6 === 0 ? 116 : 108;
          return (
            <line
              key={index}
              x1={round(cx + Math.cos(angle) * inner)}
              y1={round(cy + Math.sin(angle) * inner)}
              x2={round(cx + Math.cos(angle) * outer)}
              y2={round(cy + Math.sin(angle) * outer)}
            />
          );
        })}
      </g>
    </svg>
  );
}

/* ─────────────────────────── Motif : lignes de code ─────────────────────────── */

type CodeToken = { text: string; tone: "kw" | "fn" | "str" | "dim" };

const codeColumns: CodeToken[][] = [
  [
    { text: "const", tone: "kw" },
    { text: " project = ", tone: "dim" },
    { text: "await", tone: "kw" },
    { text: " listen", tone: "fn" },
    { text: "(besoin);", tone: "dim" },
  ],
  [
    { text: "if", tone: "kw" },
    { text: " (idea.", tone: "dim" },
    { text: "isClear", tone: "fn" },
    { text: "()) {", tone: "dim" },
  ],
  [
    { text: "  const", tone: "kw" },
    { text: " stack = ", tone: "dim" },
    { text: "design", tone: "fn" },
    { text: "({", tone: "dim" },
  ],
  [
    { text: "    web: true, mobile: true,", tone: "str" },
  ],
  [
    { text: "    ia: true, cloud: true,", tone: "str" },
  ],
  [
    { text: "  });", tone: "dim" },
  ],
  [
    { text: "  await", tone: "kw" },
    { text: " build", tone: "fn" },
    { text: "(stack);", tone: "dim" },
  ],
  [
    { text: "  await", tone: "kw" },
    { text: " ship", tone: "fn" },
    { text: "({ region: ", tone: "dim" },
    { text: '"af"', tone: "str" },
    { text: " });", tone: "dim" },
  ],
  [{ text: "}", tone: "dim" }],
];

const toneClass: Record<CodeToken["tone"], string> = {
  kw: "text-accent-600/75",
  fn: "text-sky-700/65",
  str: "text-emerald-700/60",
  dim: "text-navy-900/45",
};

function CodeBlock({ muted = false }: { muted?: boolean }) {
  return (
    <pre
      aria-hidden="true"
      className={cn(
        "font-mono text-[0.72rem] leading-[1.9] tracking-[-0.01em] sm:text-[0.8rem]",
        muted && "opacity-60",
      )}
    >
      <code>
        {codeColumns.map((line, index) => (
          <span key={index} className="block whitespace-pre">
            <span className="mr-4 inline-block w-4 select-none text-right text-navy-900/20">
              {index + 1}
            </span>
            {line.map((token, tokenIndex) => (
              <span key={tokenIndex} className={toneClass[token.tone]}>
                {token.text}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
  );
}

function CodeMotif() {
  return (
    <>
      <span className="pointer-events-none absolute -left-6 top-1/2 hidden -translate-y-1/2 select-none font-display text-[16rem] font-bold leading-none tracking-[-0.08em] text-navy-900/[0.04] lg:block">
        {"{ }"}
      </span>
      <span className="pointer-events-none absolute -right-4 bottom-0 hidden select-none font-display text-[13rem] font-bold leading-none tracking-[-0.08em] text-navy-900/[0.04] lg:block">
        {"</>"}
      </span>
      <div className="tech-code-mask-y absolute right-[5%] top-[12%] hidden opacity-55 lg:block xl:right-[8%]">
        <CodeBlock />
      </div>
      <div className="tech-code-mask-y absolute bottom-[5%] left-[5%] hidden opacity-40 lg:block xl:left-[8%]">
        <CodeBlock muted />
      </div>
    </>
  );
}

/* ─────────────────────────── Motif : données / signal ─────────────────────────── */

function buildSparkline(seed: number) {
  const rand = mulberry32(seed);
  const points: Array<[number, number]> = [];
  let y = 420;
  for (let x = 0; x <= 1440; x += 60) {
    y = Math.min(560, Math.max(300, y + (rand() - 0.5) * 86));
    points.push([x, Math.round(y)]);
  }
  return points;
}

function DataMotif({ seed }: { seed: number }) {
  const rand = mulberry32(seed);
  const points = buildSparkline(seed);
  const line = points.map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
  const area = `${line} L 1440 800 L 0 800 Z`;
  const bars = Array.from({ length: 34 }, (_, index) => ({
    height: round(12 + rand() * 78, 1),
    delay: round(-rand() * 3.4, 2),
    warm: rand() < 0.55,
    index,
  }));
  const columns = Array.from({ length: 16 }, (_, colIndex) => {
    const digits = Array.from({ length: 18 }, () => (rand() > 0.5 ? "1" : "0")).join("");
    return { digits, accent: colIndex % 5 === 2, left: round((colIndex + 0.5) * (100 / 16), 2) };
  });

  return (
    <>
      {/* Colonnes binaires */}
      <div className="absolute inset-0 mask-fade-y opacity-70">
        {columns.map((column, index) => (
          <span
            key={index}
            className={cn(
              "absolute top-0 font-mono text-[0.62rem] leading-[1.35] tracking-[0.32em]",
              column.accent ? "text-accent-500/40" : "text-navy-900/[0.1]",
            )}
            style={{ left: `${column.left}%` }}
          >
            {column.digits.split("").map((digit, digitIndex) => (
              <span key={digitIndex} className="block">
                {digit}
              </span>
            ))}
          </span>
        ))}
      </div>

      {/* Courbe de signal */}
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="tb-data-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F2933A" stopOpacity="0.14" />
            <stop offset="1" stopColor="#F2933A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tb-data-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2E6FE3" stopOpacity="0.15" />
            <stop offset="0.55" stopColor="#F2933A" stopOpacity="0.72" />
            <stop offset="1" stopColor="#F2933A" stopOpacity="0.32" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#tb-data-fill)" />
        <path d={line} stroke="url(#tb-data-line)" strokeWidth="1.6" strokeLinejoin="round" />
        {points.map(([x, y], index) =>
          index % 4 === 2 ? (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="3.2"
              fill="#F2933A"
              className="anim-node"
              style={{ animationDelay: `${-((index * 0.5) % 4)}s` }}
            />
          ) : null,
        )}
      </svg>

      {/* Barres de données en pied de section */}
      <div className="absolute inset-x-0 bottom-0 flex h-40 items-end justify-between gap-1.5 px-4 opacity-45 sm:gap-2.5 sm:px-10">
        {bars.map((bar) => (
          <span
            key={bar.index}
            className={cn(
              "anim-rise w-full max-w-[14px] rounded-t-sm",
              bar.warm
                ? "bg-gradient-to-t from-accent-500/10 to-accent-400/70"
                : "bg-gradient-to-t from-[#2E6FE3]/10 to-[#7FB0FF]/60",
            )}
            style={{ height: `${bar.height}%`, animationDelay: `${bar.delay}s` }}
          />
        ))}
      </div>
    </>
  );
}

/* ─────────────────────────── Motif : grille & sol holographique ─────────────────────────── */

function GridMotif() {
  return (
    <>
      <div className="absolute inset-0 bg-grid-tech opacity-70 mask-fade-y" />
      <div className="absolute inset-0 bg-grid-tech-warm opacity-50 [background-size:220px_220px] mask-fade-y" />
      <div className="holo-floor" />
      <div className="anim-scan absolute inset-x-[8%] top-0 h-px bg-gradient-to-r from-transparent via-accent-500/70 to-transparent" />
      <span className="absolute left-[12%] top-[22%] font-mono text-[0.6rem] uppercase tracking-[0.3em] text-navy-900/25">
        node · 04
      </span>
      <span className="absolute right-[10%] top-[38%] hidden font-mono text-[0.6rem] uppercase tracking-[0.3em] text-accent-600/40 sm:block">
        sync · ok
      </span>
    </>
  );
}

/* ─────────────────────────── Motif : aurore ─────────────────────────── */

function AuroraMotif({ id }: { id: string }) {
  return (
    <>
      <div
        className="anim-breathe absolute -left-40 top-[-14%] h-[36rem] w-[36rem] rounded-full opacity-70 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, rgba(242,147,58,0.26), rgba(242,147,58,0.05) 52%, transparent 72%)",
        }}
      />
      <div
        className="anim-breathe absolute -right-32 bottom-[-22%] h-[34rem] w-[34rem] rounded-full opacity-70 blur-[120px]"
        style={{
          animationDelay: "-5s",
          background:
            "radial-gradient(circle at 60% 40%, rgba(46,111,227,0.22), rgba(46,111,227,0.04) 52%, transparent 72%)",
        }}
      />
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id={`${id}-aurora`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F2933A" stopOpacity="0.45" />
            <stop offset="0.5" stopColor="#F2933A" stopOpacity="0.16" />
            <stop offset="1" stopColor="#2E6FE3" stopOpacity="0.32" />
          </linearGradient>
        </defs>
        <circle cx="1180" cy="180" r="320" stroke={`url(#${id}-aurora)`} strokeWidth="1" />
        <circle cx="1180" cy="180" r="236" stroke={`url(#${id}-aurora)`} strokeWidth="1" strokeDasharray="2 10" />
        <circle cx="180" cy="640" r="280" stroke={`url(#${id}-aurora)`} strokeWidth="1" strokeDasharray="1 9" />
        <circle cx="180" cy="640" r="190" stroke={`url(#${id}-aurora)`} strokeWidth="1" />
      </svg>
    </>
  );
}

/* ─────────────────────────── Composant public ─────────────────────────── */

type TechBackdropProps = {
  variant?: TechBackdropVariant;
  seed?: number;
  /** Nombre d’étoiles ; 0 pour un fond sans poussière lumineuse. */
  stars?: number;
  /** Halo principal : chaud (orange), froid (bleu) ou les deux. */
  glow?: "warm" | "cool" | "mixed" | "none";
  /** Fige le décor sur la hauteur de l’écran pendant le défilement (sections longues). */
  sticky?: boolean;
  className?: string;
};

const defaultStars: Record<TechBackdropVariant, number> = {
  grid: 26,
  network: 34,
  circuit: 22,
  orbit: 34,
  code: 18,
  data: 26,
  aurora: 38,
};

const defaultGlow: Record<TechBackdropVariant, TechBackdropProps["glow"]> = {
  grid: "mixed",
  network: "mixed",
  circuit: "warm",
  orbit: "mixed",
  code: "cool",
  data: "warm",
  aurora: "mixed",
};

/**
 * Décor de section « scène claire lumineuse ».
 * Purement décoratif (aria-hidden) et rendu côté serveur : étoiles scintillantes,
 * halos ambre/bleu, et un motif informatique au choix (constellation réseau,
 * circuit imprimé, anneaux holographiques, code, données, grille, aurore).
 */
export function TechBackdrop({
  variant = "grid",
  seed = 7,
  stars,
  glow,
  sticky = false,
  className,
}: TechBackdropProps) {
  const id = `tb-${variant}-${seed}`;
  const starCount = stars ?? defaultStars[variant];
  const glowMode = glow ?? defaultGlow[variant];
  const accents: Array<"amber" | "blue" | "violet"> =
    glowMode === "warm"
      ? ["amber"]
      : glowMode === "cool"
        ? ["blue"]
        : glowMode === "mixed"
          ? ["amber", "blue"]
          : [];

  const content = (
    <>
      {accents.length > 0 ? <GlowField accents={accents} /> : null}

      {variant === "orbit" ? (
        <div className="absolute inset-0 hidden opacity-80 lg:block">
          <OrbitMotif id={id} />
        </div>
      ) : null}
      {variant === "orbit" ? (
        <div className="absolute inset-0 opacity-60 lg:hidden">
          <div className="absolute right-[-8rem] top-[10%] h-[26rem] w-[26rem]">
            <OrbitMotif id={`${id}-sm`} />
          </div>
        </div>
      ) : null}
      {variant === "network" ? <NetworkMotif id={id} seed={seed} /> : null}
      {variant === "circuit" ? <CircuitMotif id={id} seed={seed} /> : null}
      {variant === "code" ? <CodeMotif /> : null}
      {variant === "data" ? <DataMotif seed={seed} /> : null}
      {variant === "grid" ? <GridMotif /> : null}
      {variant === "aurora" ? <AuroraMotif id={id} /> : null}

      {starCount > 0 ? <Starfield count={starCount} seed={seed * 13 + 5} /> : null}

      <div className="tech-vignette absolute inset-0" />
      <div className="grain absolute inset-0 opacity-40" />
    </>
  );

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      {sticky ? (
        <div className="sticky top-0 h-screen w-full overflow-hidden">{content}</div>
      ) : (
        content
      )}
    </div>
  );
}

/**
 * Fond ambiant global, fixé derrière tout le site : dégradé blanc lumineux,
 * halos lents, poussière de points colorés et grille technique très discrète.
 */
export function SiteBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(125%_85%_at_50%_-12%,#ffffff_0%,#f7f9fd_46%,#eef3fb_100%)]" />
      <div className="anim-breathe absolute -left-48 top-[6%] h-[40rem] w-[40rem] rounded-full bg-[#2E6FE3]/[0.08] blur-[160px]" />
      <div
        className="anim-breathe absolute -right-48 top-[40%] h-[44rem] w-[44rem] rounded-full bg-accent-500/[0.08] blur-[170px]"
        style={{ animationDelay: "-5s" }}
      />
      <div className="absolute bottom-[-14rem] left-[24%] h-[34rem] w-[34rem] rounded-full bg-[#6D4BE0]/[0.05] blur-[170px]" />
      <Starfield count={72} seed={41} className="opacity-70" />
      <div className="absolute inset-0 bg-grid-tech opacity-40 mask-fade-y" />
      <div className="grain absolute inset-0 opacity-35" />
    </div>
  );
}
