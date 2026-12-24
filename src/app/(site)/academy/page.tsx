import { ArrowRight, ArrowUpRight, Check, Info } from "lucide-react";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import {
  academyFaq,
  academyFormats,
  academyMethod,
  academyPrograms,
} from "@/content/academy";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = buildMetadata({
  title: "MixPro Academy — Formations pratiques aux compétences numériques",
  description:
    "MixPro Academy, l’espace de formation de MIXPRO-SERVICE : développement web, développement avec l’IA, informatique générale, outils numériques et initiation aux technologies. Des parcours pratiques et progressifs.",
  path: "/academy/",
  keywords: [
    "MixPro Academy",
    "formation numérique",
    "formation développement web",
    "formation intelligence artificielle",
    "compétences numériques",
    "Afrique",
  ],
});

export default function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="MixPro Academy"
        title={
          <>
            Transmettre les compétences numériques{" "}
            <span className="text-gradient-warm">qui font la différence.</span>
          </>
        }
        description="La technologie n’a de valeur que si elle est partagée. MixPro Academy propose des parcours pratiques et progressifs pour apprendre à créer, travailler et décider avec le numérique — à son rythme et selon son niveau."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "MixPro Academy" }]}
        backdrop="code"
        backdropSeed={61}
      >
        <Button href="/contact?service=academy" size="lg" icon={<ArrowUpRight className="h-4 w-4" />} iconMotion="diag">
          Parler d’une formation
        </Button>
        <Button href="#parcours" variant="secondary" size="lg" icon={<ArrowRight className="h-4 w-4 rotate-90" />} iconMotion="none">
          Voir les parcours
        </Button>
      </PageHero>

      {/* Formats */}
      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="grid" seed={63} stars={22} />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Nos formats"
            title={
              <>
                Trois formats,{" "}
                <span className="text-gradient-ink">une même exigence : la pratique.</span>
              </>
            }
            description="On n’apprend pas le numérique en regardant des diapositives. Chaque format place la manipulation, l’exercice et le projet concret au cœur de l’apprentissage."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {academyFormats.map((format, index) => (
              <Reveal key={format.title} delay={0.06 * index} className="h-full">
                <article className="glass-card group relative flex h-full flex-col overflow-hidden rounded-[26px] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-500/35 hover:shadow-lift sm:p-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-500/25 bg-accent-500/10 text-accent-300 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                    <Icon name={format.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-white">
                    {format.title}
                  </h3>
                  <p className="mt-3 text-[0.94rem] leading-relaxed text-ink-soft">{format.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-5 py-4 text-[0.88rem] leading-relaxed text-ink-soft backdrop-blur-md">
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" />
              <p>
                <strong className="font-semibold text-white">En toute transparence :</strong>{" "}
                MixPro Academy est un espace de formation et de transmission de compétences
                pratiques. Nous ne délivrons pas de diplôme d’État et ne communiquons pas de
                certification officielle à ce jour.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Parcours */}
      <section
        id="parcours"
        className="relative isolate scroll-mt-24 overflow-hidden border-y border-white/[0.06] bg-mist/45 py-16 backdrop-blur-[2px] sm:py-20 lg:py-24"
      >
        <TechBackdrop variant="data" seed={65} stars={22} />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Les parcours"
            title={
              <>
                Cinq parcours pour progresser,{" "}
                <span className="text-gradient-ink">du premier clic au projet abouti.</span>
              </>
            }
            description="Chaque parcours précise son niveau, son public et ses objectifs. Les modalités (présentiel, à distance ou mixte) sont définies avec vous selon votre localisation et vos contraintes."
          />

          <div className="mt-12 space-y-6">
            {academyPrograms.map((program, index) => (
              <Reveal key={program.slug} delay={Math.min(index * 0.04, 0.12)}>
                <article
                  id={program.slug}
                  className="glass-card scroll-mt-28 overflow-hidden rounded-[30px]"
                >
                  <div className="grid lg:grid-cols-12">
                    {/* Identité du parcours */}
                    <div className="relative flex flex-col border-b border-white/[0.08] bg-[#060d1c]/75 p-7 text-white sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                        <div className="absolute inset-0 bg-blueprint-dark opacity-50" />
                        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-500/[0.2] blur-[60px]" />
                      </div>
                      <div className="relative flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500 text-navy-950">
                          <Icon name={program.icon} className="h-5 w-5" />
                        </span>
                        <span className="font-display text-[2.4rem] font-bold leading-none tracking-[-0.05em] text-outline-dark">
                          {program.number}
                        </span>
                      </div>
                      <p className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-accent-300">
                        Niveau · {program.level}
                      </p>
                      <h3 className="relative mt-4 font-display text-[1.45rem] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[1.65rem]">
                        {program.name}
                      </h3>
                      <p className="relative mt-3 text-[0.92rem] leading-relaxed text-navy-200">
                        {program.summary}
                      </p>
                      <div className="relative mt-6 border-t border-white/10 pt-4">
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/40">
                          Public
                        </p>
                        <p className="mt-1.5 text-[0.86rem] leading-relaxed text-white/75">
                          {program.audience}
                        </p>
                      </div>
                    </div>

                    {/* Détails du parcours */}
                    <div className="flex flex-col p-7 sm:p-8 lg:col-span-8 lg:p-10">
                      <p className="text-[0.98rem] leading-[1.8] text-ink-soft">
                        {program.description}
                      </p>

                      <p className="mt-7 font-mono text-[0.64rem] uppercase tracking-[0.22em] text-accent-400">
                        Objectifs du parcours
                      </p>
                      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        {program.objectives.map((objective) => (
                          <li
                            key={objective}
                            className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-white"
                          >
                            <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-accent-500 text-navy-950">
                              <Check aria-hidden="true" className="h-2.5 w-2.5" strokeWidth={3} />
                            </span>
                            {objective}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
                        <Button
                          href={`/contact?service=academy&parcours=${program.slug}`}
                          size="sm"
                          icon={<ArrowRight className="h-4 w-4" />}
                        >
                          Demander ce parcours
                        </Button>
                        <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-navy-300">
                          Parcours {program.number} / {String(academyPrograms.length).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Méthode pédagogique */}
      <section className="relative isolate overflow-hidden py-16 text-white sm:py-20 lg:py-24">
        <TechBackdrop variant="aurora" seed={67} stars={30} />
        <div className="shell relative">
          <SectionHeading
            theme="dark"
            eyebrow="Notre méthode pédagogique"
            title={
              <>
                Quatre temps pour apprendre{" "}
                <span className="text-gradient-warm">vraiment, durablement.</span>
              </>
            }
            description="Notre objectif n’est pas de remplir un cahier ni de cocher des cases : c’est que chaque apprenant reparte autonome, capable de refaire seul ce qu’il a appris avec nous."
          />

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {academyMethod.map((step, index) => (
              <Reveal key={step.number} delay={0.06 * index} className="h-full">
                <li className="card-dark relative flex h-full flex-col rounded-[26px] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent-500/35">
                  <span className="font-mono text-[0.66rem] tracking-[0.2em] text-accent-400">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-[1.18rem] font-semibold leading-snug tracking-[-0.02em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-navy-200">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="orbit" seed={69} stars={24} />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent-400">Questions fréquentes</p>
            <h2 className="mt-5 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.035em] text-white sm:text-[2.3rem]">
              Tout ce qu’il faut savoir avant de commencer.
            </h2>
            <p className="mt-4 text-[0.96rem] leading-relaxed text-ink-soft">
              Une autre question ? Écrivez-nous : nous répondrons clairement, y compris si votre
              besoin sort de notre champ de formation.
            </p>
            <div className="mt-7">
              <Button
                href="/contact?service=academy"
                variant="outline"
                icon={<ArrowUpRight className="h-4 w-4" />}
                iconMotion="diag"
              >
                Poser une question
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Accordion items={academyFaq} />
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="MixPro Academy"
        title="Envie de monter en compétences, seul, en équipe ou en famille ?"
        description="Dites-nous ce que vous souhaitez savoir faire — ou ce que vos équipes doivent maîtriser — et nous construirons un parcours adapté à votre niveau et à vos disponibilités."
        primaryLabel="Parler d’un projet de formation"
        primaryHref="/contact?service=academy"
        showExpertisesLink
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Parcours MixPro Academy",
          url: absoluteUrl("/academy/"),
          itemListElement: academyPrograms.map((program, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Course",
              name: program.name,
              description: program.summary,
              provider: { "@id": `${siteConfig.url}/#organization` },
            },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: academyFaq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
    </>
  );
}
