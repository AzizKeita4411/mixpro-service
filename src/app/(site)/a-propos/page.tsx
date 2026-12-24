import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import {
  aboutStory,
  africaEngagement,
  approachPillars,
  missionVision,
  values,
} from "@/content/about";
import { companyFigures } from "@/content/process";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = buildMetadata({
  title: "À propos — Une entreprise technologique au service de vos ambitions",
  description:
    "Découvrez MIXPRO-SERVICE : son histoire, sa mission, sa vision, ses valeurs et son approche. Fondée par Abdou Aziz Keita, l’entreprise couvre le développement, l’IA, le conseil et les réseaux.",
  path: "/a-propos/",
  keywords: [
    "MIXPRO-SERVICE",
    "Abdou Aziz Keita",
    "entreprise technologique",
    "transformation numérique",
    "Afrique",
  ],
});

export default function AboutPage() {
  const founder = siteConfig.founder;

  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={
          <>
            Une entreprise technologique née d’une conviction :{" "}
            <span className="text-gradient-warm">la technologie doit créer de la valeur.</span>
          </>
        }
        description="MIXPRO-SERVICE accompagne les entreprises, les entrepreneurs et les organisations dans leur transformation numérique, du conseil à la réalisation."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "À propos" }]}
        backdrop="orbit"
        backdropSeed={41}
      >
        <Button href="/contact" size="lg" icon={<ArrowUpRight className="h-4 w-4" />} iconMotion="diag">
          Discutons de votre projet
        </Button>
        <Button href="/expertises" variant="secondary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
          Découvrir nos expertises
        </Button>
      </PageHero>

      {/* Notre histoire */}
      <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
        <TechBackdrop variant="grid" seed={43} stars={22} />
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Notre histoire"
                  title={
                    <>
                      Née d’un constat,{" "}
                      <span className="text-gradient-ink">construite sur une exigence.</span>
                    </>
                  }
                />
                <Reveal delay={0.12}>
                  <div className="glass-card mt-8 rounded-3xl p-6">
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-accent-700">
                      En quelques repères
                    </p>
                    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5">
                      {companyFigures.map((figure) => (
                        <div key={figure.label}>
                          <dt className="sr-only">{figure.label}</dt>
                          <dd>
                            <span className="block font-display text-[2rem] font-semibold leading-none tracking-[-0.04em] text-navy-900">
                              {figure.value}
                            </span>
                            <span className="mt-2 block text-[0.8rem] leading-snug text-ink-soft">
                              {figure.label}
                            </span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-6">
                {aboutStory.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={0.05 * index}>
                    <p
                      className={
                        index === 0
                          ? "text-[1.1rem] font-medium leading-[1.8] text-navy-900 sm:text-[1.2rem]"
                          : "text-[1rem] leading-[1.85] text-ink-soft sm:text-[1.05rem]"
                      }
                    >
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>

              {/* Mission & vision */}
              <div className="mt-12 grid gap-5 sm:grid-cols-2">
                {missionVision.map((item, index) => (
                  <Reveal key={item.label} delay={0.08 * index} className="h-full">
                    <article className="glass-card group relative flex h-full flex-col overflow-hidden rounded-[26px] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent-500/35 hover:shadow-lift">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-500/25 bg-accent-500/10 text-accent-700 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                        <Icon name={item.icon} className="h-5 w-5" />
                      </span>
                      <p className="mt-6 font-mono text-[0.64rem] uppercase tracking-[0.22em] text-accent-700">
                        {item.label}
                      </p>
                      <h3 className="mt-2 font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.025em] text-navy-900">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-soft">
                        {item.text}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Le fondateur */}
      <section className="relative isolate overflow-hidden py-20 text-navy-900 sm:py-24 lg:py-28">
        <TechBackdrop variant="network" seed={45} stars={40} />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy-900/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-500/25 to-transparent" />

        <div className="shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photo officielle du fondateur */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-[420px] lg:mx-0">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-[36px] border border-accent-500/25"
              />
              <div
                aria-hidden="true"
                className="absolute -right-5 -top-5 -z-10 h-28 w-28 bg-dots-dark opacity-70"
              />
              <figure className="relative overflow-hidden rounded-[30px] border border-navy-900/10 bg-navy-50 shadow-[0_50px_90px_-40px_rgba(20,33,61,0.28)]">
                <img
                  src={founder.photo}
                  alt={`${founder.name}, ${founder.role.toLowerCase()}, en costume bleu nuit portant le logo MIXPRO-SERVICE`}
                  width={871}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-[center_18%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent"
                />
                <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-navy-950/70 px-4 py-3 backdrop-blur-md">
                  <span>
                    <span className="block font-display text-[0.98rem] font-semibold text-white">
                      {founder.name}
                    </span>
                    <span className="block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-accent-400">
                      {founder.role}
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-500 text-navy-950">
                    <Quote aria-hidden="true" className="h-4 w-4" />
                  </span>
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-accent-700">Le fondateur</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-5 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[2.7rem] lg:text-[3rem]">
                {founder.name}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-accent-700">
                Entrepreneur · Porteur de projets · {founder.role}
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-7 space-y-5 text-[1rem] leading-[1.85] text-ink-soft sm:text-[1.05rem]">
                <p>
                  Abdou Aziz Keita est entrepreneur et porteur de projets. Il fonde MIXPRO-SERVICE
                  avec une ambition : réunir sous un même toit le développement, l’intelligence
                  artificielle, les réseaux et le conseil, pour offrir aux organisations un
                  partenaire technologique complet.
                </p>
                <p>
                  Sa démarche s’appuie sur une idée simple : écouter le besoin réel, construire des
                  solutions utiles et durables, puis transmettre les compétences qui permettent aux
                  équipes de s’approprier la technologie.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.22}>
              <blockquote className="mt-8 border-l-2 border-accent-500 pl-5">
                <p className="font-display text-[1.25rem] font-medium leading-snug tracking-[-0.02em] text-navy-900 sm:text-[1.45rem]">
                  « {siteConfig.slogan} »
                </p>
                <footer className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink-soft">
                  {founder.name} — {founder.role}
                </footer>
              </blockquote>
            </Reveal>
            <Reveal delay={0.28}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button href="/contact" size="lg" icon={<ArrowUpRight className="h-4 w-4" />} iconMotion="diag">
                  Échanger avec MIXPRO-SERVICE
                </Button>
                <Button href="/expertises" variant="secondary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
                  Nos domaines d’expertise
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
        <TechBackdrop variant="circuit" seed={47} stars={22} />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Nos valeurs"
            title={
              <>
                Six principes qui guident{" "}
                <span className="text-gradient-ink">chacune de nos décisions.</span>
              </>
            }
            description="Ils ne sont pas décoratifs : ils orientent notre façon de cadrer un projet, de choisir une technologie et d’accompagner vos équipes."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.number} delay={0.05 * index} className="h-full">
                <article className="glass-card group relative flex h-full flex-col overflow-hidden rounded-[26px] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-500/35 hover:shadow-lift">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-500/25 bg-accent-500/10 text-accent-700 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                      <Icon name={value.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-[2.2rem] font-bold leading-none tracking-[-0.05em] text-navy-900/20 transition-colors duration-300 group-hover:text-accent-600">
                      {value.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-navy-900">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-soft">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Notre approche */}
      <section className="relative isolate overflow-hidden border-y border-navy-900/10 bg-mist/45 py-20 backdrop-blur-[2px] sm:py-24 lg:py-28">
        <TechBackdrop variant="data" seed={49} stars={24} />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Notre approche"
            title={
              <>
                Quatre partis pris{" "}
                <span className="text-gradient-ink">pour des solutions qui durent.</span>
              </>
            }
            description="Notre méthode de travail repose sur des principes simples, appliqués à chaque projet, quelle que soit sa taille."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {approachPillars.map((pillar, index) => (
              <Reveal key={pillar.number} delay={0.06 * index} className="h-full">
                <article className="glass-card flex h-full gap-5 rounded-[26px] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent-500/35 hover:shadow-lift sm:gap-7 sm:p-8">
                  <span className="font-display text-[2.4rem] font-bold leading-none tracking-[-0.05em] text-accent-700">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.25rem] font-semibold leading-snug tracking-[-0.025em] text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[0.94rem] leading-relaxed text-ink-soft">
                      {pillar.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement africain */}
      <section className="relative py-20 sm:py-24">
        <div className="shell relative">
          <Reveal>
            <div className="grid overflow-hidden rounded-[32px] border border-accent-500/25 bg-white text-navy-900 shadow-[0_40px_100px_-48px_rgba(20,33,61,0.3)] lg:grid-cols-12">
              <div className="relative isolate overflow-hidden bg-[#eef3fb] p-8 sm:p-10 lg:col-span-5 lg:p-12">
                <TechBackdrop variant="aurora" seed={51} stars={24} glow="warm" />
                <p className="eyebrow relative text-accent-700">Notre engagement</p>
                <h2 className="mt-5 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[2.3rem]">
                  Une technologie enracinée dans les usages africains.
                </h2>
                <p className="mt-5 font-display text-[0.98rem] font-medium text-accent-700">
                  « Nous concevons les solutions numériques de demain. »
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/realisations"
                    className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_34px_-18px_rgba(11,20,40,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-500 hover:text-navy-950"
                  >
                    Voir nos réalisations
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="space-y-4 p-8 text-ink-soft sm:p-10 lg:col-span-7 lg:p-12">
                {africaEngagement.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={
                      index === 0
                        ? "text-[1rem] font-medium leading-[1.85] text-navy-900 sm:text-[1.05rem]"
                        : "text-[0.96rem] leading-[1.85]"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "À propos de MIXPRO-SERVICE",
          url: absoluteUrl("/a-propos/"),
          inLanguage: "fr-FR",
          about: { "@id": `${siteConfig.url}/#organization` },
          mainEntity: {
            "@type": "Organization",
            "@id": `${siteConfig.url}/#organization`,
            name: siteConfig.name,
            founder: { "@type": "Person", name: founder.name, jobTitle: founder.role },
          },
        }}
      />
    </>
  );
}
