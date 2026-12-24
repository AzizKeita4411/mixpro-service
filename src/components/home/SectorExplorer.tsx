"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { sectors } from "@/content/sectors";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

/**
 * Explorateur de secteurs d’activité (onglets accessibles au clavier).
 * Dix secteurs, chacun avec sa description et quatre types de réponses
 * technologiques concrètes.
 */
export function SectorExplorer() {
  const [activeSlug, setActiveSlug] = useState(sectors[0].slug);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();

  const activeIndex = sectors.findIndex((sector) => sector.slug === activeSlug);
  const active = sectors[activeIndex] ?? sectors[0];

  const focusTab = (index: number) => {
    const next = (index + sectors.length) % sectors.length;
    setActiveSlug(sectors[next].slug);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        focusTab(activeIndex + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        focusTab(activeIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(sectors.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <section id="secteurs" className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      <TechBackdrop variant="grid" seed={13} />
      <div className="shell relative">
        <SectionHeading
          eyebrow="Secteurs d’activité"
          title={
            <>
              Nous connaissons les réalités{" "}
              <span className="text-gradient-ink">de votre secteur.</span>
            </>
          }
          description="Du commerce à l’administration, chaque activité a ses contraintes propres. Sélectionnez votre secteur pour découvrir comment nous pouvons le servir concrètement."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Liste des secteurs */}
          <Reveal className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Secteurs d’activité"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1"
            >
              {sectors.map((sector, index) => {
                const selected = sector.slug === activeSlug;
                return (
                  <button
                    key={sector.slug}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    id={`sector-tab-${sector.slug}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="sector-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveSlug(sector.slug)}
                    className={cn(
                      "group flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300",
                      selected
                        ? "border-accent-500/55 bg-[#081022] text-white shadow-[0_18px_40px_-22px_rgba(242,147,58,0.45)]"
                        : "glass-chip text-white hover:border-accent-500/35 hover:bg-white/[0.07]",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
                        selected
                          ? "bg-accent-500 text-navy-950"
                          : "bg-white/[0.06] text-navy-200 group-hover:bg-accent-500/15 group-hover:text-accent-300",
                      )}
                    >
                      <Icon name={sector.icon} className="h-[1.1rem] w-[1.1rem]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block font-mono text-[0.6rem] tracking-[0.2em]",
                          selected ? "text-accent-400" : "text-navy-300",
                        )}
                      >
                        {sector.number}
                      </span>
                      <span className="block truncate text-[0.92rem] font-semibold tracking-[-0.01em]">
                        {sector.name}
                      </span>
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 shrink-0 transition-all duration-300",
                        selected
                          ? "translate-x-0 text-accent-400"
                          : "-translate-x-1 text-navy-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Panneau de détail */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div
              id="sector-panel"
              role="tabpanel"
              aria-labelledby={`sector-tab-${active.slug}`}
              className="glass-card relative isolate flex h-full min-h-[480px] flex-col overflow-hidden rounded-[30px] bg-[#060d1c]/80 p-7 text-white sm:p-10"
            >
              <TechBackdrop variant="network" seed={19} stars={20} />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-4 -z-10 select-none font-display text-[7.5rem] font-bold leading-none tracking-[-0.06em] text-outline-dark"
              >
                {active.number}
              </span>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-500 text-navy-950">
                      <Icon name={active.icon} className="h-5 w-5" />
                    </span>
                    <p className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-accent-400">
                      Secteur {active.number}
                    </p>
                  </div>

                  <h3 className="mt-6 max-w-md font-display text-[1.7rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2rem]">
                    {active.name}
                  </h3>
                  <p className="mt-4 max-w-xl text-[0.95rem] font-medium leading-relaxed text-accent-100/90">
                    {active.summary}
                  </p>
                  <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-navy-200">
                    {active.description}
                  </p>

                  <div className="mt-8">
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-white/45">
                      Ce que nous pouvons mettre en place
                    </p>
                    <ul className="mt-4 grid gap-2.5">
                      {active.answers.map((answer) => (
                        <li key={answer} className="flex items-start gap-3 text-[0.92rem] leading-snug text-white/85">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500/15 text-accent-400">
                            <Check aria-hidden="true" className="h-3 w-3" strokeWidth={2.6} />
                          </span>
                          {answer}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                    <Link
                      href={`/contact?secteur=${active.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-400"
                    >
                      Discuter de mon secteur
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                    <Link
                      href="/expertises"
                      className="link-underline text-sm font-medium text-white/75 transition-colors hover:text-white"
                    >
                      Voir nos expertises
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
