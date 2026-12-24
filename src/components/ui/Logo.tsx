import { cn } from "@/lib/utils";

type LogoProps = {
  /** "dark" = texte clair pour fond sombre ; "light" = texte foncé pour fond clair */
  tone?: "dark" | "light";
  className?: string;
  markClassName?: string;
  showTagline?: boolean;
};

/**
 * Identité visuelle MIXPRO-SERVICE.
 * Emblème circulaire inspiré du logo officiel : anneau dégradé bleu/orange,
 * monogramme « MP » et wordmark MIXPRO / SERVICE.
 */
export function LogoMark({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const id = tone === "dark" ? "mpRingDark" : "mpRingLight";
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("h-10 w-10 shrink-0", className)}
    >
      <defs>
        <linearGradient id={id} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#57B0FF" />
          <stop offset="0.5" stopColor="#2E6FE3" />
          <stop offset="1" stopColor="#F2933A" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22.4" fill={tone === "dark" ? "#0C1933" : "#14213D"} />
      <circle cx="24" cy="24" r="22.4" stroke={`url(#${id})`} strokeWidth="2.6" />
      <circle cx="24" cy="24" r="18.2" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="0.8" />
      {/* Monogramme M */}
      <path
        d="M10.6 31.2V19.4L16.9 27.2L23.2 19.4V31.2"
        stroke="#FFFFFF"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Monogramme P */}
      <path
        d="M27.4 31.2V18.6H31.6C34.2 18.6 36.2 20.4 36.2 22.9C36.2 25.4 34.2 27.2 31.6 27.2H27.4"
        stroke="#F2933A"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="37.6" cy="10.6" r="2.3" fill="#F2933A" />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className,
  markClassName,
  showTagline = false,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} className={markClassName} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.2rem] font-bold tracking-[-0.03em]",
            tone === "dark" ? "text-white" : "text-navy-900",
          )}
        >
          MIX
          <span className={tone === "dark" ? "text-accent-500" : "text-accent-700"}>PRO</span>
        </span>
        <span
          className={cn(
            "mt-[3px] font-mono text-[0.56rem] font-medium uppercase tracking-[0.42em]",
            tone === "dark" ? "text-white/55" : "text-navy-500",
          )}
        >
          Service
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1.5 text-[0.68rem] font-medium",
              tone === "dark" ? "text-white/60" : "text-navy-700",
            )}
          >
            Solutions informatiques professionnelles
          </span>
        ) : null}
      </span>
    </span>
  );
}
