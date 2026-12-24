import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { TechBackdrop, type TechBackdropVariant } from "./TechBackdrop";

export type Crumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  /** Contenu décoratif affiché à droite sur grand écran (ex. numéro, visuel). */
  aside?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Motif technique du fond de héros. */
  backdrop?: TechBackdropVariant;
  backdropSeed?: number;
};

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  aside,
  align = "left",
  className,
  backdrop = "network",
  backdropSeed = 11,
}: PageHeroProps) {
  const centered = align === "center";

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden pb-20 pt-32 text-navy-900 sm:pb-24 sm:pt-40",
        className,
      )}
    >
      {/* Fond : constellation / motif technique, halos et poussière d’étoiles */}
      <TechBackdrop variant={backdrop} seed={backdropSeed} stars={40} />
      {/* Voile de lisibilité : éclaircit légèrement la zone de texte (à gauche) sans masquer le motif. */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.68)_36%,rgba(255,255,255,0.18)_64%,transparent_84%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy-900/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-500/30 to-transparent" />

      {aside ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-4rem] top-1/2 hidden -translate-y-1/2 opacity-70 lg:block xl:right-[2rem]"
        >
          {aside}
        </div>
      ) : null}

      <div className="shell relative">
        {crumbs && crumbs.length > 0 ? (
          <nav aria-label="Fil d’Ariane" className="mb-9">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-soft">
              {crumbs.map((crumb, index) => {
                const last = index === crumbs.length - 1;
                return (
                  <li key={crumb.label} className="flex items-center gap-1.5">
                    {index > 0 ? (
                      <ChevronRight aria-hidden="true" className="h-3 w-3 text-navy-900/30" />
                    ) : null}
                    {crumb.href && !last ? (
                      <Link
                        href={crumb.href}
                        className="transition-colors hover:text-accent-700"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current={last ? "page" : undefined} className="text-navy-800">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        <div className={cn("max-w-4xl", centered && "mx-auto text-center")}>
          <Reveal y={14} duration={0.6}>
            <p className={cn("eyebrow text-accent-700", centered && "justify-center")}>
              {eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.07} y={18} duration={0.7}>
            <h1 className="mt-6 font-display text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.038em] sm:text-5xl lg:text-[3.75rem]">
              {title}
            </h1>
          </Reveal>
          {description ? (
            <Reveal delay={0.14} y={18} duration={0.7}>
              <p
                className={cn(
                  "mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg",
                  centered && "mx-auto",
                )}
              >
                {description}
              </p>
            </Reveal>
          ) : null}
          {children ? (
            <Reveal delay={0.2} y={16} duration={0.7}>
              <div className={cn("mt-9 flex flex-wrap items-center gap-3", centered && "justify-center")}>
                {children}
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
