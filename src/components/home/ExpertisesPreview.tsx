import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { poles, getExpertisesByPole } from "@/content/expertises";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { PoleIllustration } from "./PoleIllustration";

/**
 * Aperçu des quatre pôles d’expertise sur la page d’accueil.
 * Chaque pôle renvoie vers la page Expertises et chaque domaine vers sa fiche détaillée.
 */
export function ExpertisesPreview() {
  return (
    <section id="expertises" className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      <TechBackdrop variant="circuit" seed={3} />
      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Nos expertises"
            title={
              <>
                Quatre pôles complémentaires,{" "}
                <span className="text-gradient-ink">une chaîne technologique maîtrisée.</span>
              </>
            }
            description="Du cadrage au déploiement, nous couvrons le développement, l’intelligence artificielle, le conseil et les infrastructures — avec un seul interlocuteur."
          />
          <Reveal delay={0.14} className="shrink-0">
            <Button
              href="/expertises"
              variant="outline"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Explorer les 10 expertises
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {poles.map((pole, index) => {
            const related = getExpertisesByPole(pole.id);
            return (
              <Reveal key={pole.id} delay={0.06 * index}>
                <article className="group glass-card relative flex h-full flex-col overflow-hidden rounded-[28px] transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-500/35 hover:shadow-lift">
                  <div className="relative h-[210px] overflow-hidden bg-[#060c1a]">
                    <PoleIllustration
                      type={pole.illustration}
                      className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"
                    />
                    <span className="absolute left-6 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-950/55 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/70 backdrop-blur-md">
                      Pôle {pole.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <h3 className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[1.6rem]">
                      <Link
                        href={pole.href}
                        className="inline-flex items-start gap-2 transition-colors hover:text-accent-300"
                      >
                        {pole.title}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-navy-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-300"
                        />
                      </Link>
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                      {pole.shortDescription}
                    </p>

                    <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                      {related.map((expertise) => (
                        <li key={expertise.slug}>
                          <Link
                            href={`/expertises/${expertise.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[0.8rem] font-medium text-navy-100 transition-all duration-300 hover:border-accent-500/50 hover:bg-accent-500/15 hover:text-accent-100"
                          >
                            <span className="font-mono text-[0.62rem] text-accent-400">
                              {expertise.number}
                            </span>
                            {expertise.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
