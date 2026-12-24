import { ArrowUpRight } from "lucide-react";
import { reasons } from "@/content/process";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

/**
 * Section « Pourquoi MIXPRO-SERVICE » : cinq engagements concrets
 * et une carte d’appel à l’action, dans une grille bento sur fond clair.
 */
export function ReasonsSection() {
  return (
    <section
      id="pourquoi"
      className="relative isolate overflow-hidden py-20 text-navy-900 sm:py-24 lg:py-28"
    >
      <TechBackdrop variant="aurora" seed={9} />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy-900/10 to-transparent" />

      <div className="shell relative">
        <SectionHeading
          theme="light"
          eyebrow="Pourquoi MIXPRO-SERVICE"
          title={
            <>
              Un partenaire technologique{" "}
              <span className="text-gradient-warm">qui s’engage sur le concret.</span>
            </>
          }
          description="Pas de promesses creuses ni de jargon : une méthode claire, des choix techniques argumentés et un accompagnement qui va jusqu’à l’appropriation de votre solution."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Reveal key={reason.number} delay={0.06 * index} className="h-full">
              <article className="group card-dark relative flex h-full flex-col overflow-hidden rounded-[26px] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent-500/35 hover:bg-white sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent-500/[0.09] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-500/25 bg-accent-500/10 text-accent-600 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                    <Icon name={reason.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[0.68rem] tracking-[0.2em] text-navy-900/35">
                    {reason.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.22rem] font-semibold leading-snug tracking-[-0.02em] text-navy-900">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-soft">
                  {reason.text}
                </p>
              </article>
            </Reveal>
          ))}

          {/* Carte d’appel à l’action */}
          <Reveal delay={0.36} className="h-full">
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-accent-400 via-accent-500 to-accent-600 p-7 text-navy-950 shadow-glow sm:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full border border-navy-950/10" />
                <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full border border-navy-950/15" />
                <div className="absolute bottom-0 left-0 h-24 w-24 bg-dots-light opacity-30" />
              </div>
              <div className="relative">
                <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-navy-900/70">
                  Votre vision, notre expertise
                </p>
                <h3 className="mt-4 font-display text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.03em] text-navy-950">
                  Une idée, un besoin, un projet ? Échangeons-en dès maintenant.
                </h3>
              </div>
              <div className="relative mt-8">
                <Button
                  href="/contact"
                  size="md"
                  className="bg-navy-950 text-white shadow-[0_16px_34px_-16px_rgba(7,13,27,0.8)] hover:bg-navy-800"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                  iconMotion="diag"
                >
                  Discutons de votre projet
                </Button>
                <p className="mt-4 text-[0.82rem] font-medium leading-relaxed text-navy-900/75">
                  Premier échange sans engagement, en français, pour clarifier votre besoin et les
                  étapes possibles.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
