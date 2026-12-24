import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { academyPrograms } from "@/content/academy";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

/**
 * Aperçu de MixPro Academy : l’espace de formation et de transmission
 * de compétences pratiques de MIXPRO-SERVICE.
 */
export function AcademyPreview() {
  return (
    <section
      id="academy"
      className="relative isolate overflow-hidden py-20 text-white sm:py-24 lg:py-28"
    >
      <TechBackdrop variant="orbit" seed={21} />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <SectionHeading
            theme="dark"
            eyebrow="MixPro Academy"
            title={
              <>
                Apprendre, pratiquer,{" "}
                <span className="text-gradient-warm">devenir autonome.</span>
              </>
            }
            description="La technologie n’a de valeur que si elle est partagée. MixPro Academy transmet des compétences numériques concrètes aux débutants, aux équipes et aux décideurs — avec une pédagogie par la pratique."
          />

          <Reveal delay={0.16}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                href="/academy"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Découvrir MixPro Academy
              </Button>
              <Button
                href="/contact?service=academy"
                variant="secondary"
                size="lg"
                icon={<ArrowUpRight className="h-4 w-4" />}
                iconMotion="diag"
              >
                Parler d’une formation
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-8 max-w-lg text-[0.88rem] leading-relaxed text-white/50">
              MixPro Academy est un espace de formation et de transmission de compétences
              pratiques. Nous ne délivrons pas de diplôme d’État ni de certification officielle à
              ce jour.
            </p>
          </Reveal>
        </div>

        {/* Panneau des parcours */}
        <Reveal delay={0.12} className="lg:col-span-6">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-br from-accent-500/20 via-transparent to-[#2E6FE3]/20 blur-2xl"
            />
            <div className="card-dark overflow-hidden rounded-[30px] p-5 backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between gap-4 px-1 pb-4">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-accent-400">
                  Catalogue des parcours
                </p>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/50">
                  {String(academyPrograms.length).padStart(2, "0")} parcours
                </span>
              </div>

              <ul className="grid gap-2.5">
                {academyPrograms.map((program) => (
                  <li key={program.slug}>
                    <Link
                      href={`/academy#${program.slug}`}
                      className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 transition-all duration-300 hover:border-accent-500/35 hover:bg-white/[0.07]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-300 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                        <Icon name={program.icon} className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[0.6rem] tracking-[0.18em] text-white/35">
                            {program.number}
                          </span>
                          <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-accent-400/90">
                            {program.level}
                          </span>
                        </span>
                        <span className="mt-1 block font-display text-[1.02rem] font-medium leading-snug tracking-[-0.02em] text-white">
                          {program.name}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-400"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
