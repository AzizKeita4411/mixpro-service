import type { Pole } from "@/content/expertises";
import { cn } from "@/lib/utils";

/**
 * Illustrations vectorielles originales pour les quatre pôles d’expertise.
 * Purement décoratives (aria-hidden), elles partagent un langage graphique
 * commun : fond bleu nuit, grille, accents orange et bleu électrique.
 */
export function PoleIllustration({
  type,
  className,
}: {
  type: Pole["illustration"];
  className?: string;
}) {
  const uid = `pole-${type}`;

  return (
    <svg
      viewBox="0 0 420 210"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#070D1C" />
          <stop offset="0.55" stopColor="#0E1A35" />
          <stop offset="1" stopColor="#1A2B52" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="0.7" cy="0.35" r="0.65">
          <stop offset="0" stopColor="#F2933A" stopOpacity="0.38" />
          <stop offset="0.55" stopColor="#F2933A" stopOpacity="0.08" />
          <stop offset="1" stopColor="#F2933A" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${uid}-grid`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" stroke="#FFFFFF" strokeOpacity="0.05" />
        </pattern>
      </defs>

      <rect width="420" height="210" fill={`url(#${uid}-bg)`} />
      <rect width="420" height="210" fill={`url(#${uid}-grid)`} />
      <rect width="420" height="210" fill={`url(#${uid}-glow)`} />

      {type === "code" ? (
        <g>
          {/* Fenêtre d’éditeur */}
          <rect x="64" y="34" width="292" height="146" rx="16" fill="#0A1428" fillOpacity="0.92" stroke="#FFFFFF" strokeOpacity="0.14" />
          <rect x="64" y="34" width="292" height="28" rx="16" fill="#FFFFFF" fillOpacity="0.04" />
          <line x1="64" y1="62" x2="356" y2="62" stroke="#FFFFFF" strokeOpacity="0.08" />
          <circle cx="82" cy="48" r="3.6" fill="#FF6B5E" />
          <circle cx="95" cy="48" r="3.6" fill="#F7C14B" />
          <circle cx="108" cy="48" r="3.6" fill="#4ADE80" />
          <rect x="140" y="43" width="64" height="10" rx="5" fill="#F2933A" fillOpacity="0.85" />
          {/* Lignes de code */}
          <g>
            <rect x="84" y="78" width="22" height="7" rx="3.5" fill="#C792EA" />
            <rect x="112" y="78" width="70" height="7" rx="3.5" fill="#7FD1FF" fillOpacity="0.8" />
            <rect x="188" y="78" width="38" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.28" />
            <rect x="98" y="96" width="48" height="7" rx="3.5" fill="#A5E075" fillOpacity="0.9" />
            <rect x="152" y="96" width="96" height="7" rx="3.5" fill="#F8B06C" fillOpacity="0.85" />
            <rect x="98" y="114" width="30" height="7" rx="3.5" fill="#C792EA" />
            <rect x="134" y="114" width="58" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.25" />
            <rect x="84" y="132" width="62" height="7" rx="3.5" fill="#7FD1FF" fillOpacity="0.7" />
            <rect x="152" y="132" width="26" height="7" rx="3.5" fill="#F78C6C" />
            <rect x="84" y="150" width="120" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.14" />
          </g>
          <rect x="286" y="78" width="54" height="80" rx="10" fill="#F2933A" fillOpacity="0.1" stroke="#F2933A" strokeOpacity="0.4" />
          <path d="M302 104l10 8-10 8M322 122l10-8-10-8" stroke="#F2933A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Badge déployé */}
          <g transform="translate(300 24)">
            <rect width="96" height="28" rx="14" fill="#0B1428" stroke="#FFFFFF" strokeOpacity="0.16" />
            <circle cx="16" cy="14" r="4" fill="#4ADE80" />
            <text x="27" y="18" fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="1.4" fill="#FFFFFF" fillOpacity="0.8">
              BUILD OK
            </text>
          </g>
          <path d="M40 166c12-20 26-20 38-6" stroke="#7FD1FF" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="40" cy="166" r="3.5" fill="#7FD1FF" />
        </g>
      ) : null}

      {type === "ai" ? (
        <g transform="translate(228 105)">
          <circle r="92" stroke="#FFFFFF" strokeOpacity="0.07" />
          <circle r="72" stroke="#FFFFFF" strokeOpacity="0.1" strokeDasharray="3 7" />
          <circle r="50" stroke="#F2933A" strokeOpacity="0.45" strokeWidth="1.4" />
          <g transform="rotate(-24)">
            <ellipse rx="108" ry="38" stroke="#FFFFFF" strokeOpacity="0.14" />
            <ellipse rx="94" ry="80" stroke="#F2933A" strokeOpacity="0.2" />
          </g>
          <g transform="rotate(36)">
            <ellipse rx="74" ry="108" stroke="#FFFFFF" strokeOpacity="0.08" />
          </g>
          <circle r="44" fill="#F2933A" fillOpacity="0.14" />
          <circle r="26" fill="#F2933A" />
          <circle r="26" stroke="#FFE7CC" strokeOpacity="0.6" />
          <circle r="36" stroke="#FFFFFF" strokeOpacity="0.22" />
          <path d="M-10 0a10 10 0 0 1 20 0M-5 0a5 5 0 0 1 10 0" stroke="#14213D" strokeOpacity="0.65" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="0" cy="0" r="2.2" fill="#14213D" />
          <circle cx="-72" cy="0" r="5" fill="#F2933A" />
          <circle cx="50" cy="-50" r="4" fill="#FFFFFF" />
          <circle cx="72" cy="36" r="3.5" fill="#7FD1FF" />
          <circle cx="-28" cy="70" r="3.5" fill="#FFFFFF" fillOpacity="0.7" />
          {/* Étiquettes */}
          <g transform="translate(-150 -70)">
            <rect width="104" height="26" rx="13" fill="#0B1428" fillOpacity="0.85" stroke="#FFFFFF" strokeOpacity="0.16" />
            <circle cx="15" cy="13" r="3.5" fill="#F2933A" />
            <text x="26" y="17" fontFamily="'JetBrains Mono', monospace" fontSize="8.5" letterSpacing="1.2" fill="#FFFFFF" fillOpacity="0.82">
              AGENT IA
            </text>
          </g>
          <g transform="translate(-168 74)">
            <rect width="118" height="26" rx="13" fill="#0B1428" fillOpacity="0.85" stroke="#FFFFFF" strokeOpacity="0.16" />
            <circle cx="15" cy="13" r="3.5" fill="#7FD1FF" />
            <text x="26" y="17" fontFamily="'JetBrains Mono', monospace" fontSize="8.5" letterSpacing="1.2" fill="#FFFFFF" fillOpacity="0.82">
              WORKFLOWS
            </text>
          </g>
        </g>
      ) : null}

      {type === "compass" ? (
        <g>
          {/* Rose des vents / boussole stratégique */}
          <g transform="translate(210 105)">
            <circle r="82" stroke="#FFFFFF" strokeOpacity="0.08" />
            <circle r="64" stroke="#FFFFFF" strokeOpacity="0.14" strokeDasharray="2 8" />
            <circle r="46" stroke="#F2933A" strokeOpacity="0.4" strokeWidth="1.4" />
            {Array.from({ length: 12 }).map((_, index) => {
              const angle = (index * Math.PI) / 6;
              const major = index % 3 === 0;
              return (
                <line
                  key={index}
                  x1={Math.cos(angle) * (major ? 68 : 73)}
                  y1={Math.sin(angle) * (major ? 68 : 73)}
                  x2={Math.cos(angle) * 82}
                  y2={Math.sin(angle) * 82}
                  stroke={major ? "#F2933A" : "#FFFFFF"}
                  strokeOpacity={major ? 0.7 : 0.25}
                  strokeWidth={major ? 1.6 : 1}
                />
              );
            })}
            <path d="M0 -48L14 0L0 48L-14 0Z" fill="#0B1428" stroke="#FFFFFF" strokeOpacity="0.35" />
            <path d="M0 -48L14 0H-14Z" fill="#F2933A" />
            <path d="M0 48L14 0H-14Z" fill="#FFFFFF" fillOpacity="0.16" />
            <circle r="5" fill="#FFFFFF" />
            <circle r="11" stroke="#F2933A" strokeOpacity="0.6" />
            <text x="-17" y="-58" fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#F8B06C" letterSpacing="1.4">
              N
            </text>
          </g>
          {/* Cartes de repères */}
          <g transform="translate(40 44)">
            <rect width="94" height="54" rx="12" fill="#0A1428" fillOpacity="0.9" stroke="#FFFFFF" strokeOpacity="0.14" />
            <rect x="12" y="13" width="34" height="6" rx="3" fill="#F2933A" />
            <rect x="12" y="26" width="66" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.3" />
            <rect x="12" y="37" width="48" height="5" rx="2.5" fill="#7FD1FF" fillOpacity="0.55" />
          </g>
          <g transform="translate(304 122)">
            <rect width="82" height="46" rx="12" fill="#0A1428" fillOpacity="0.9" stroke="#FFFFFF" strokeOpacity="0.14" />
            <circle cx="20" cy="23" r="8" stroke="#4ADE80" strokeWidth="2" />
            <path d="M16 23l3 3 5-6" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="36" y="16" width="34" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.45" />
            <rect x="36" y="26" width="24" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.22" />
          </g>
        </g>
      ) : null}

      {type === "network" ? (
        <g>
          {/* Topologie maillée */}
          <g stroke="#7FD1FF" strokeOpacity="0.3" strokeWidth="1.3">
            <path d="M210 105L92 52" />
            <path d="M210 105L332 48" />
            <path d="M210 105L78 156" />
            <path d="M210 105L344 160" />
            <path d="M210 105L210 34" />
            <path d="M92 52L210 34" />
            <path d="M332 48L344 160" />
          </g>
          <g stroke="#F2933A" strokeWidth="1.5" strokeLinecap="round" className="anim-dash">
            <path d="M210 105L92 52" />
            <path d="M210 105L344 160" />
            <path d="M210 105L210 34" />
          </g>
          {[
            { cx: 92, cy: 52, r: 6, c: "#7FD1FF" },
            { cx: 332, cy: 48, r: 6, c: "#7FD1FF" },
            { cx: 78, cy: 156, r: 5, c: "#FFFFFF" },
            { cx: 344, cy: 160, r: 6, c: "#F2933A" },
            { cx: 210, cy: 34, r: 5, c: "#FFFFFF" },
          ].map((node, index) => (
            <g key={index}>
              <circle cx={node.cx} cy={node.cy} r={node.r + 7} fill={node.c} fillOpacity="0.13" />
              <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.c} />
            </g>
          ))}
          {/* Cœur réseau */}
          <circle cx="210" cy="105" r="34" fill="#0B1428" stroke="#7FD1FF" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="210" cy="105" r="45" stroke="#7FD1FF" strokeOpacity="0.16" strokeDasharray="3 6" />
          <rect x="197" y="93" width="26" height="9" rx="2.5" stroke="#F2933A" strokeWidth="2" />
          <rect x="197" y="108" width="26" height="9" rx="2.5" stroke="#F2933A" strokeWidth="2" />
          <circle cx="202" cy="97.5" r="1.6" fill="#F2933A" />
          <circle cx="218" cy="112.5" r="1.6" fill="#F2933A" />
          {/* Étiquettes */}
          <g transform="translate(24 24)">
            <rect width="112" height="28" rx="14" fill="#0B1428" fillOpacity="0.85" stroke="#FFFFFF" strokeOpacity="0.16" />
            <circle cx="16" cy="14" r="4" fill="#4ADE80" />
            <text x="28" y="18" fontFamily="'JetBrains Mono', monospace" fontSize="8.5" letterSpacing="1.3" fill="#FFFFFF" fillOpacity="0.82">
              SUPERPOSÉ
            </text>
          </g>
          <g transform="translate(292 24)">
            <rect width="104" height="28" rx="14" fill="#0B1428" fillOpacity="0.85" stroke="#FFFFFF" strokeOpacity="0.16" />
            <circle cx="16" cy="14" r="4" fill="#F2933A" />
            <text x="28" y="18" fontFamily="'JetBrains Mono', monospace" fontSize="8.5" letterSpacing="1.3" fill="#FFFFFF" fillOpacity="0.82">
              CHIFFRÉ
            </text>
          </g>
        </g>
      ) : null}
    </svg>
  );
}
