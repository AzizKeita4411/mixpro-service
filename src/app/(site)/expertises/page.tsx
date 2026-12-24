import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { expertises, getExpertisesByPole, poles } from "@/content/expertises";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { JsonLd } from "@/components/seo/JsonLd";
import { ExpertisesNav } from "@/components/expertises/ExpertisesNav";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = buildMetadata({
  title: "Nos expertises — Développement, IA, conseil et réseaux",
  description:
    "Découvrez les 10 domaines d’expertise de MIXPRO-SERVICE : développement web Full Stack, applications mobiles, SaaS, intelligence artificielle, automatisation, conseil informatique, réseaux, administration systèmes, maintenance et cybersécurité.",
  path: "/expertises/",
  keywords: [
    "développement web",
    "applications mobiles",
    "logiciels SaaS",
    "intelligence artificielle",
    "automatisation",
    "conseil informatique",
    "réseaux informatiques",
    "cybersécurité",
  ],
});

export default function ExpertisesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos expertises"
        title={
          <>
            Dix domaines d’expertise,{" "}
            <span className="text-gradient-warm">un seul partenaire technologique.</span>
          </>
        }
        description="Du site web à la cybersécurité, du premier atelier d’automatisation au déploiement d’une infrastructure réseau : découvrez ce que nous faisons concrètement, pour qui et comment."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Nos expertises" }]}
        backdrop="circuit"
        backdropSeed={91}
      >
        <Button href="/contact" size="lg" icon={<ArrowUpRight className="h-4 w-4" />} iconMotion="diag">
          Démarrer un projet
        </Button>
        <Button href="/solutions" variant="secondary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
          Découvrir nos solutions
        </Button>
      </PageHero>

      {/* La barre collante reste confinée à cette zone : elle s’efface à la fin
          des dix domaines, avant le bloc FAQ / CTA, au lieu de recouvrir le bas de page. */}
      <div className="relative">
        <ExpertisesNav />

        <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
          <TechBackdrop variant="network" seed={93} stars={34} sticky />
          <div className="shell relative">
            {/* Vue d’ensemble des quatre pôles */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {poles.map((pole, index) => (
                <Reveal key={pole.id} delay={0.05 * index} className="h-full">
                  <a
                    href={`#${pole.expertiseSlugs[0]}`}
                    className="glass-card group flex h-full flex-col rounded-[24px] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent-500/40 hover:shadow-lift"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-700 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                        <Icon name={pole.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[0.64rem] tracking-[0.2em] text-ink-soft">
                        {pole.number} / 04
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-[1.12rem] font-semibold leading-snug tracking-[-0.02em] text-navy-900">
                      {pole.title}
                    </h2>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-soft">
                      {pole.shortDescription}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.8rem] font-semibold text-accent-700">
                      {getExpertisesByPole(pole.id).length} domaine
                      {getExpertisesByPole(pole.id).length > 1 ? "s" : ""}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>

            {/* Détail par pôle */}
            <div className="mt-20 space-y-20 lg:mt-24 lg:space-y-24">
              {poles.map((pole) => {
                const items = getExpertisesByPole(pole.id);
                return (
                  <div key={pole.id} id={`pole-${pole.id}`} className="scroll-mt-40">
                    <Reveal>
                      <div className="flex flex-col gap-5 border-b border-navy-900/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
                        <div className="max-w-2xl">
                          <p className="eyebrow text-accent-700">Pôle {pole.number}</p>
                          <h2 className="mt-4 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.035em] text-navy-900 sm:text-[2.35rem]">
                            {pole.title}
                          </h2>
                          <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                            {pole.shortDescription}
                          </p>
                        </div>
                        <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-navy-900/10 bg-white text-navy-700 sm:flex">
                          <Icon name={pole.icon} className="h-7 w-7" />
                        </span>
                      </div>
                    </Reveal>

                    <div className="mt-7 space-y-6">
                      {items.map((expertise) => (
                        <Reveal key={expertise.slug}>
                          <article
                            id={expertise.slug}
                            aria-labelledby={`${expertise.slug}-title`}
                            className="glass-card scroll-mt-40 overflow-hidden rounded-[30px]"
                          >
                            {/* En-tête du domaine */}
                            <div className="flex flex-col gap-4 p-7 sm:flex-row sm:items-start sm:justify-between sm:gap-8 lg:p-10 lg:pb-8">
                              <div className="flex items-start gap-4 sm:gap-5">
                                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent-500/25 bg-accent-500/10 text-accent-700 shadow-[0_16px_30px_-18px_rgba(242,147,58,0.45)]">
                                  <Icon name={expertise.icon} className="h-6 w-6" />
                                </span>
                                <div>
                                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-accent-700">
                                    Domaine {expertise.number} · {pole.title}
                                  </p>
                                  <h3
                                    id={`${expertise.slug}-title`}
                                    className="mt-2 font-display text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.03em] text-navy-900 sm:text-[1.85rem]"
                                  >
                                    {expertise.title}
                                  </h3>
                                  <p className="mt-2 max-w-2xl text-[0.95rem] font-medium leading-relaxed text-navy-700">
                                    {expertise.tagline}
                                  </p>
                                </div>
                              </div>
                              <Link
                                href={`/expertises/${expertise.slug}`}
                                className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-navy-900/15 bg-white px-4 py-2 text-[0.8rem] font-semibold text-navy-900 backdrop-blur-md transition-all duration-300 hover:border-accent-500/50 hover:bg-accent-500/10 hover:text-navy-950"
                              >
                                Fiche complète
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                              </Link>
                            </div>

                            <div className="grid border-t border-navy-900/10 lg:grid-cols-12">
                              {/* Description et prestations */}
                              <div className="p-7 sm:p-8 lg:col-span-7 lg:p-10">
                                <div className="space-y-4">
                                  {expertise.description.map((paragraph) => (
                                    <p
                                      key={paragraph}
                                      className="text-[0.95rem] leading-[1.8] text-ink-soft"
                                    >
                                      {paragraph}
                                    </p>
                                  ))}
                                </div>

                                <h4 className="mt-8 font-mono text-[0.64rem] uppercase tracking-[0.22em] text-ink-soft">
                                  Ce que nous prenons en charge
                                </h4>
                                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                                  {expertise.services.map((service) => (
                                    <li
                                      key={service}
                                      className="flex items-start gap-2.5 text-[0.89rem] leading-snug text-navy-800"
                                    >
                                      <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-accent-500 text-navy-950">
                                        <Check aria-hidden="true" className="h-2.5 w-2.5" strokeWidth={3} />
                                      </span>
                                      {service}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Applications concrètes */}
                              <div className="relative isolate overflow-hidden border-t border-navy-900/10 bg-[#eef3fb] p-7 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-10">
                                <TechBackdrop variant="network" seed={95} stars={12} glow="warm" />
                                <h4 className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-accent-700">
                                  Applications concrètes
                                </h4>
                                <ul className="mt-4 space-y-2.5">
                                  {expertise.applications.map((application) => (
                                    <li
                                      key={application}
                                      className="flex items-start gap-3 rounded-2xl border border-navy-900/10 bg-white/80 px-4 py-3 text-[0.88rem] leading-snug text-navy-800"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent-500"
                                      />
                                      {application}
                                    </li>
                                  ))}
                                </ul>

                                <div className="mt-6">
                                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink-soft">
                                    Technologies &amp; outils
                                  </p>
                                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                                    {expertise.technologies.map((technology) => (
                                      <li
                                        key={technology}
                                        className="rounded-full border border-navy-900/10 bg-white px-2.5 py-1 font-mono text-[0.64rem] text-navy-700"
                                      >
                                        {technology}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                                  <Button
                                    href={`/contact?service=${expertise.slug}`}
                                    size="sm"
                                    icon={<ArrowRight className="h-4 w-4" />}
                                  >
                                    Discuter de ce service
                                  </Button>
                                  <Link
                                    href={`/expertises/${expertise.slug}`}
                                    className="link-underline text-[0.82rem] font-semibold text-navy-700 transition-colors hover:text-accent-700"
                                  >
                                    En savoir plus
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </article>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Questions fréquentes */}
            <div className="mt-20 grid gap-10 border-t border-navy-900/10 pt-16 lg:mt-24 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="eyebrow text-accent-700">Questions fréquentes</p>
                <h2 className="mt-5 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.035em] text-navy-900 sm:text-[2.3rem]">
                  Vous vous posez peut-être ces questions.
                </h2>
                <p className="mt-4 text-[0.96rem] leading-relaxed text-ink-soft">
                  Vous ne trouvez pas votre cas ? Décrivez-nous votre besoin : nous vous répondrons
                  clairement, même si la réponse est « ce n’est pas notre métier ».
                </p>
                <div className="mt-7">
                  <Button href="/contact" variant="outline" icon={<ArrowRight className="h-4 w-4" />}>
                    Poser votre question
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-7">
                <Accordion
                  items={[
                    {
                      question: "Travaillez-vous avec des TPE, des commerces et des entrepreneurs individuels ?",
                      answer:
                        "Oui. Une grande partie de notre valeur consiste à rendre la technologie accessible à des structures de toutes tailles : un commerce, un cabinet, une école, un entrepreneur ou une administration. Chaque projet est dimensionné selon votre besoin réel et votre budget.",
                    },
                    {
                      question: "Pouvez-vous intervenir uniquement sur une partie du projet ?",
                      answer:
                        "Oui. Nous pouvons prendre en charge un besoin ciblé — un site web, un audit, l’installation du réseau, une mission de conseil ou une sécurisation — ou intervenir sur l’ensemble de la chaîne, du cadrage au suivi, selon ce qui vous manque.",
                    },
                    {
                      question: "Comment se déroule un premier échange ?",
                      answer:
                        "Vous nous décrivez votre besoin via le formulaire de contact, par e-mail ou par WhatsApp. Nous vous répondons avec une première lecture de votre situation, les questions utiles à clarifier et, si le sujet le mérite, une proposition d’échange plus approfondi.",
                    },
                    {
                      question: "Quelles technologies utilisez-vous ?",
                      answer:
                        "Nous choisissons des technologies éprouvées et maintenables : React et Next.js pour le web, TypeScript, Node.js, Python, PostgreSQL, Docker, Linux, ainsi que des briques d’intelligence artificielle et d’automatisation adaptées au besoin. Le choix final dépend toujours du contexte et de la pérennité souhaitée.",
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <CtaSection
        title="Un besoin précis, un projet complet ? Construisons-le ensemble."
        description="Choisissez le domaine qui correspond à votre situation, ou décrivez simplement votre problème : nous vous aidons à identifier la bonne expertise."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Nos expertises — MIXPRO-SERVICE",
          url: absoluteUrl("/expertises/"),
          inLanguage: "fr-FR",
          hasPart: expertises.map((expertise) => ({
            "@type": "Service",
            name: expertise.title,
            description: expertise.summary,
            url: absoluteUrl(`/expertises/${expertise.slug}/`),
            provider: { "@id": `${siteConfig.url}/#organization` },
          })),
        }}
      />
    </>
  );
}
