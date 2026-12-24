"use client";

import { useEffect, useState } from "react";
import { expertises } from "@/content/expertises";
import { cn } from "@/lib/utils";

/**
 * Barre de navigation collante de la page Expertises.
 * Met en évidence le domaine actuellement visible (scroll-spy)
 * et permet d’accéder directement à chaque fiche détaillée.
 */
export function ExpertisesNav() {
  const [active, setActive] = useState(expertises[0].slug);

  useEffect(() => {
    const sections = expertises
      .map((expertise) => document.getElementById(expertise.slug))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Plusieurs sections peuvent traverser la bande de lecture au même moment
        // (la précédente par son bas, la suivante par son haut) : on retient celle
        // dont le haut est le plus avancé dans la bande, c’est-à-dire la section
        // effectivement en cours de lecture.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.boundingClientRect.top - a.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      // Bande de lecture située sous l’en-tête et la barre de navigation.
      { rootMargin: "-150px 0px -62% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Domaines d’expertise"
      className="sticky top-[75px] z-30 border-b border-navy-900/10 bg-white/85 backdrop-blur-xl"
    >
      <div className="shell flex items-center gap-4">
        <span className="hidden shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink-soft lg:inline">
          Aller à
        </span>
        <div className="no-scrollbar -mx-1 flex flex-1 items-center gap-1.5 overflow-x-auto px-1 py-2.5">
          {expertises.map((expertise) => {
            const current = active === expertise.slug;
            return (
              <a
                key={expertise.slug}
                href={`#${expertise.slug}`}
                onClick={() => setActive(expertise.slug)}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.78rem] font-medium transition-all duration-300",
                  current
                    ? "border-accent-500/70 bg-accent-500/15 text-navy-900 shadow-[0_10px_24px_-16px_rgba(242,147,58,0.55)]"
                    : "border-transparent text-navy-600 hover:bg-navy-900/[0.06] hover:text-navy-950",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[0.58rem] tracking-[0.08em]",
                    current ? "text-accent-700" : "text-accent-700/80",
                  )}
                >
                  {expertise.number}
                </span>
                {expertise.shortTitle}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
