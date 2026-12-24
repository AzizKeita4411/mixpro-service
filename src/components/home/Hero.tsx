import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { EcosystemVisual } from "./EcosystemVisual";

const highlights = [
  { number: "01", label: "Développement Full Stack" },
  { number: "02", label: "IA & automatisation" },
  { number: "03", label: "Conseil informatique" },
  { number: "04", label: "Réseaux & infrastructures" },
];

/**
 * Section d’ouverture de l’accueil.
 * Titre et description officiels ; composition visuelle « écosystème »
 * à droite (code, IA, réseau, applications).
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden text-navy-900">
      {/* Décor de fond : constellation réseau, halos ambre et bleu, poussière d’étoiles */}
      <TechBackdrop variant="network" seed={11} stars={48} />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy-900/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-500/35 to-transparent" />

      <div className="shell relative grid items-center gap-12 pb-16 pt-32 sm:pt-36 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6 lg:pb-20 lg:pt-40 xl:gap-10">
        {/* Colonne texte */}
        <div className="relative z-10 max-w-2xl">
          <Reveal y={14} duration={0.6}>
            <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-navy-900/10 bg-white/70 px-4 py-2 font-mono text-[0.64rem] font-medium uppercase tracking-[0.2em] text-navy-700 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500 shadow-[0_0_0_4px_rgba(242,147,58,0.2)]" />
              Ingénierie numérique
              <span className="text-navy-900/25">·</span>
              Afrique &amp; international
            </p>
          </Reveal>

          <Reveal delay={0.06} y={22} duration={0.8}>
            <h1 className="mt-7 font-display text-[2.45rem] font-semibold leading-[1.04] tracking-[-0.042em] sm:text-[3.3rem] lg:text-[3.45rem] xl:text-[3.95rem]">
              Nous transformons vos idées en{" "}
              <span className="text-gradient-warm">solutions technologiques.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.14} y={18} duration={0.75}>
            <p className="mt-7 max-w-xl text-base leading-[1.75] text-ink-soft sm:text-[1.075rem]">
              Du développement logiciel à l’intelligence artificielle, en passant par les
              réseaux informatiques et le conseil technologique, MIXPRO-SERVICE accompagne
              les entreprises et les entrepreneurs dans leur transformation numérique.
            </p>
          </Reveal>

          <Reveal delay={0.22} y={16} duration={0.7}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href="/expertises"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Découvrir nos expertises
              </Button>
              <Button
                href="/contact"
                size="lg"
                variant="secondary"
                icon={<ArrowUpRight className="h-4 w-4" />}
                iconMotion="diag"
              >
                Démarrer un projet
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.3} y={14} duration={0.7}>
            <ul className="mt-11 grid max-w-xl grid-cols-2 gap-x-5 gap-y-3 border-t border-navy-900/10 pt-6 text-[0.82rem] leading-snug text-navy-700 sm:grid-cols-4 sm:gap-x-3">
              {highlights.map((item) => (
                <li key={item.number} className="flex flex-col gap-1.5">
                  <span className="font-mono text-[0.62rem] tracking-[0.18em] text-accent-700">
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Composition visuelle */}
        <Reveal delay={0.18} y={24} duration={0.9} className="relative">
          <EcosystemVisual />
        </Reveal>
      </div>

      {/* Bandeau de bas de hero */}
      <div className="shell relative">
        <div className="flex flex-col gap-3 border-t border-navy-900/10 py-5 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <span>Votre vision, notre expertise technologique.</span>
          <span className="flex items-center gap-2 text-navy-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_2px_rgba(16,185,129,0.4)]" />
            4 produits propres disponibles en ligne
          </span>
        </div>
      </div>
    </section>
  );
}
