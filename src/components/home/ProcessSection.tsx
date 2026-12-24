"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Compass, Ear, Rocket, Settings2 } from "lucide-react";
import { processSteps, type ProcessStep } from "@/content/process";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

const stepIcons: Record<ProcessStep["illustration"], typeof Ear> = {
  listen: Ear,
  advise: Compass,
  build: Settings2,
  launch: Rocket,
};

/**
 * Présentation interactive de la méthode en quatre étapes.
 * Onglets accessibles (flèches, Home/Fin) et transitions douces.
 */
export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const active = processSteps[activeIndex];
  const ActiveIcon = stepIcons[active.illustration];

  const focusTab = (index: number) => {
    const next = (index + processSteps.length) % processSteps.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        focusTab(activeIndex + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        focusTab(activeIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(processSteps.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <section
      id="methode"
      className="relative isolate overflow-hidden border-y border-white/[0.06] bg-mist/45 py-20 backdrop-blur-[2px] sm:py-24 lg:py-28"
    >
      <TechBackdrop variant="code" seed={23} />
      <div className="shell relative">
        <SectionHeading
          eyebrow="Notre méthode"
          title={
            <>
              Du premier échange au suivi,{" "}
              <span className="text-gradient-ink">une démarche claire en quatre étapes.</span>
            </>
          }
          description="Vous savez à tout moment où en est votre projet, ce qui est livré et ce qui vient ensuite. Chaque étape se termine par des livrables concrets que vous validez."
        />

        {/* Onglets des étapes */}
        <Reveal className="mt-12">
          <div
            role="tablist"
            aria-label="Étapes de la méthode"
            onKeyDown={onKeyDown}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {processSteps.map((step, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={step.number}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`process-tab-${step.number}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="process-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border px-5 pb-5 pt-4 text-left transition-all duration-300",
                    selected
                      ? "border-accent-500/55 bg-[#081022] text-white shadow-[0_20px_44px_-24px_rgba(242,147,58,0.45)]"
                      : "glass-chip text-white hover:border-accent-500/35 hover:bg-white/[0.07]",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[0.66rem] tracking-[0.2em] transition-colors",
                      selected ? "text-accent-400" : "text-navy-300",
                    )}
                  >
                    Étape {step.number}
                  </span>
                  <span className="mt-1.5 block font-display text-[1.02rem] font-semibold leading-snug tracking-[-0.02em]">
                    {step.shortTitle}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-[3px] origin-left transition-transform duration-500",
                      selected ? "scale-x-100 bg-accent-500" : "scale-x-0 bg-accent-500",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Panneau de l’étape active */}
        <Reveal delay={0.08} className="mt-6">
          <div
            id="process-panel"
            role="tabpanel"
            aria-labelledby={`process-tab-${active.number}`}
            className="glass-card overflow-hidden rounded-[32px] bg-[#060d1c]/70"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.number}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="grid lg:grid-cols-12"
              >
                {/* Texte de l’étape */}
                <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-accent-400">
                    Étape {active.number} sur {String(processSteps.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-display text-[1.65rem] font-semibold leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2rem]">
                    {active.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-[0.97rem] leading-relaxed text-ink-soft">
                    {active.text}
                  </p>

                  <p className="mt-8 font-mono text-[0.64rem] uppercase tracking-[0.22em] text-navy-300">
                    Livrables de l’étape
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
                    {active.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.86rem] font-medium leading-snug text-navy-100"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-500 text-navy-950">
                          <Check aria-hidden="true" className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visuel de l’étape */}
                <div className="relative isolate min-h-[280px] overflow-hidden bg-[#060d1c]/80 p-7 text-white sm:p-10 lg:col-span-5 lg:p-10">
                  <TechBackdrop variant="network" seed={27} stars={18} />
                  <div className="relative flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-500 text-navy-950 shadow-[0_18px_36px_-14px_rgba(242,147,58,0.75)]">
                      <ActiveIcon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <span className="font-display text-[4.5rem] font-bold leading-none tracking-[-0.06em] text-outline-dark">
                      {active.number}
                    </span>
                  </div>

                  {/* Progression des étapes */}
                  <div className="mt-10">
                    <div className="flex items-center gap-2">
                      {processSteps.map((step, index) => (
                        <span
                          key={step.number}
                          className={cn(
                            "h-1.5 flex-1 rounded-full transition-colors duration-500",
                            index <= activeIndex ? "bg-accent-500" : "bg-white/12",
                          )}
                        />
                      ))}
                    </div>
                    <p className="mt-3 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-white/45">
                      {activeIndex + 1} / {processSteps.length} — {active.shortTitle}
                    </p>
                  </div>

                  <p className="mt-8 max-w-xs text-[0.92rem] leading-relaxed text-navy-200">
                    {activeIndex === 0
                      ? "Nous écoutons avant de proposer. Votre contexte et vos contraintes guident tout le reste."
                      : activeIndex === 1
                        ? "Une proposition lisible : ce que nous faisons, comment, en combien de temps et à quel budget."
                        : activeIndex === 2
                          ? "Des itérations courtes, testées et validées avec vous, jusqu’à la recette finale."
                          : "Une mise en production accompagnée, une formation de vos équipes et un suivi dans la durée."}
                  </p>

                  <p className="mt-8 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-accent-400">
                    Votre vision, notre expertise technologique.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
