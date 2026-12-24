import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleDot,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  breadcrumbJsonLd,
  buildMetadata,
  serviceJsonLd,
  absoluteUrl,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import {
  expertises,
  expertisesBySlug,
  getExpertisesByPole,
  polesById,
} from "@/content/expertises";
import { productsBySlug } from "@/content/solutions";
import { getWhatsAppUrl, isConfigured } from "@/lib/utils";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaSection } from "@/components/sections/CtaSection";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return expertises.map((expertise) => ({ slug: expertise.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const expertise = expertisesBySlug[slug];
  if (!expertise) return {};

  return buildMetadata({
    title: expertise.title,
    description: expertise.summary,
    path: `/expertises/${expertise.slug}/`,
    keywords: [expertise.title, ...expertise.technologies.slice(0, 5), "MIXPRO-SERVICE"],
  });
}

export default async function ExpertiseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const expertise = expertisesBySlug[slug];
  if (!expertise) notFound();

  const pole = polesById[expertise.pole];
  const samePole = getExpertisesByPole(expertise.pole).filter(
    (item) => item.slug !== expertise.slug,
  );
  const otherExpertises = expertises
    .filter((item) => item.slug !== expertise.slug && item.pole !== expertise.pole)
    .slice(0, 3);
  const relatedProduct = expertise.relatedSolution
    ? productsBySlug[expertise.relatedSolution.slug]
    : undefined;
  const whatsapp = siteConfig.contact.whatsapp;
  const hasWhatsApp = isConfigured(whatsapp);
  const nextExpertise =
    expertises[(expertises.findIndex((item) => item.slug === expertise.slug) + 1) % expertises.length];

  return (
    <>
      <PageHero
        eyebrow={`Pôle ${pole.number} · ${pole.title}`}
        title={expertise.title}
        description={expertise.tagline}
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Expertises", href: "/expertises" },
          { label: expertise.shortTitle },
        ]}
        backdrop="circuit"
        backdropSeed={97}
      >
        <Button
          href={`/contact?service=${expertise.slug}`}
          size="lg"
          icon={<ArrowUpRight className="h-4 w-4" />}
          iconMotion="diag"
        >
          Démarrer un projet
        </Button>
        <Button
          href={`/expertises#${expertise.slug}`}
          variant="secondary"
          size="lg"
          icon={<ArrowLeft className="h-4 w-4" />}
          iconMotion="none"
        >
          Toutes nos expertises
        </Button>
      </PageHero>

      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="grid" seed={99} stars={26} sticky />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne principale */}
          <div className="space-y-14 lg:col-span-8">
            {/* Présentation */}
            <div>
              <p className="eyebrow text-accent-700">Le domaine en détail</p>
              <div className="mt-6 space-y-5">
                {expertise.description.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={
                      index === 0
                        ? "text-[1.08rem] font-medium leading-[1.85] text-navy-900 sm:text-[1.15rem]"
                        : "text-[1rem] leading-[1.85] text-ink-soft sm:text-[1.03rem]"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="mt-6 rounded-2xl border border-accent-500/25 bg-accent-500/10 px-5 py-4 text-[0.94rem] font-medium leading-relaxed text-navy-900">
                {expertise.summary}
              </p>
            </div>

            {/* Prestations */}
            <div>
              <h2 className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-navy-900 sm:text-[2rem]">
                Ce que nous réalisons
              </h2>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-soft">
                Des prestations concrètes, adaptées à votre besoin et à votre budget.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {expertise.services.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-3 rounded-2xl border border-navy-900/10 bg-mist/50 px-5 py-4 text-[0.94rem] font-medium leading-snug text-navy-800 transition-colors duration-300 hover:border-accent-500/35 hover:bg-white"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500 text-navy-950">
                      <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications concrets */}
            <div className="relative isolate overflow-hidden rounded-[30px] border border-accent-500/25 bg-[#eef3fb] p-7 text-navy-900 sm:p-9">
              <TechBackdrop variant="network" seed={101} stars={18} glow="warm" />
              <p className="eyebrow relative text-accent-700">Cas d’usage</p>
              <h2 className="relative mt-4 font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.03em] sm:text-[1.85rem]">
                Applications concrètes
              </h2>
              <ul className="relative mt-6 grid gap-3 sm:grid-cols-2">
                {expertise.applications.map((application) => (
                  <li
                    key={application}
                    className="flex items-start gap-3 rounded-2xl border border-navy-900/10 bg-white/80 px-4 py-3.5 text-[0.92rem] leading-snug text-navy-800"
                  >
                    <CircleDot aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                    {application}
                  </li>
                ))}
              </ul>
            </div>

            {/* Méthode */}
            <div>
              <h2 className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-navy-900 sm:text-[2rem]">
                Notre façon d’intervenir
              </h2>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-soft">
                Une démarche structurée, la même pour tous nos domaines : comprendre, proposer,
                construire, transmettre.
              </p>
              <ol className="mt-7 grid gap-4 sm:grid-cols-2">
                {expertise.method.map((step, index) => (
                  <li
                    key={step.title}
                    className="glass-card rounded-[24px] p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[0.66rem] tracking-[0.2em] text-accent-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className="h-px flex-1 bg-navy-900/10" />
                    </div>
                    <h3 className="mt-3 font-display text-[1.08rem] font-semibold leading-snug tracking-[-0.02em] text-navy-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-navy-900 sm:text-[2rem]">
                Questions fréquentes
              </h2>
              <div className="mt-6">
                <Accordion items={expertise.faq} />
              </div>
            </div>
          </div>

          {/* Colonne latérale */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              {/* Fiche « En bref » */}
              <div className="glass-card rounded-[28px] p-6 sm:p-7">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-accent-700">
                  En bref
                </p>
                <dl className="mt-5 space-y-4 text-[0.9rem]">
                  <div>
                    <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-soft">
                      Pôle
                    </dt>
                    <dd className="mt-1 font-semibold text-navy-900">{pole.title}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-soft">
                      Domaine
                    </dt>
                    <dd className="mt-1 font-semibold text-navy-900">
                      {expertise.number} sur {String(expertises.length).padStart(2, "0")}
                    </dd>
                  </div>
                </dl>

                <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-soft">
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

              {/* Solution liée */}
              {relatedProduct && expertise.relatedSolution ? (
                <div className="glass-card overflow-hidden rounded-[28px]">
                  <Link
                    href={`/solutions/${relatedProduct.slug}`}
                    className="group block aspect-[16/9] overflow-hidden bg-[#070D1C]"
                  >
                    <img
                      src={relatedProduct.cover}
                      alt={relatedProduct.coverAlt}
                      width={relatedProduct.coverWidth}
                      height={relatedProduct.coverHeight}
                      loading="lazy"
                      decoding="async"
                      className={
                        relatedProduct.coverFit === "contain"
                          ? "h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                          : "h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      }
                    />
                  </Link>
                  <div className="p-6">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-emerald-700">
                      {relatedProduct.name} · {relatedProduct.statusLabel}
                    </p>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
                      {relatedProduct.tagline}
                    </p>
                    <Link
                      href={`/solutions/${relatedProduct.slug}`}
                      className="group/link mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-accent-700"
                    >
                      {expertise.relatedSolution.label}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              ) : null}

              {/* Carte d’action */}
              <div className="relative isolate overflow-hidden rounded-[28px] border border-accent-500/25 bg-[#eef3fb] p-6 text-navy-900 sm:p-7">
                <TechBackdrop variant="network" seed={103} stars={14} glow="warm" />
                <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-500 text-navy-950">
                  <Sparkles aria-hidden="true" className="h-5 w-5" />
                </span>
                <h2 className="relative mt-5 font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.02em]">
                  Un projet dans ce domaine ?
                </h2>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
                  Expliquez-nous votre besoin : nous vous dirons ce qui est réaliste, dans quel
                  délai et comment avancer sereinement.
                </p>
                <div className="mt-6 flex flex-col gap-2.5">
                  <Button
                    href={`/contact?service=${expertise.slug}`}
                    size="md"
                    className="w-full"
                    icon={<ArrowUpRight className="h-4 w-4" />}
                    iconMotion="diag"
                  >
                    Discuter de mon besoin
                  </Button>
                  {hasWhatsApp ? (
                    <Button
                      href={getWhatsAppUrl(
                        whatsapp,
                        `Bonjour MIXPRO-SERVICE, je souhaite échanger sur le service « ${expertise.title} ».`,
                      )}
                      variant="secondary"
                      size="md"
                      className="w-full"
                      icon={<MessageCircle className="h-4 w-4" />}
                      iconMotion="none"
                    >
                      WhatsApp
                    </Button>
                  ) : null}
                </div>
              </div>

              {/* Autres domaines du pôle */}
              {samePole.length > 0 ? (
                <div className="glass-card rounded-[28px] p-6">
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-ink-soft">
                    Dans le même pôle
                  </p>
                  <ul className="mt-4 space-y-2">
                    {samePole.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/expertises/${item.slug}`}
                          className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[0.9rem] font-medium text-navy-800 transition-colors hover:bg-navy-900/[0.05] hover:text-accent-700"
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon name={item.icon} className="h-4 w-4 text-accent-600" />
                            {item.shortTitle}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-navy-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </section>

      {/* Autres expertises à découvrir */}
      <section className="relative isolate overflow-hidden border-t border-navy-900/10 bg-mist/45 py-16 backdrop-blur-[2px] sm:py-20">
        <TechBackdrop variant="orbit" seed={105} stars={26} />
        <div className="shell relative">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-accent-700">Poursuivre la découverte</p>
              <h2 className="mt-4 font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.03em] text-navy-900 sm:text-[2.1rem]">
                Nos autres domaines d’expertise
              </h2>
            </div>
            <Link
              href="/expertises"
              className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-accent-700"
            >
              Voir les 10 expertises
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {otherExpertises.map((item, index) => (
              <Reveal key={item.slug} delay={0.05 * index} className="h-full">
                <Link
                  href={`/expertises/${item.slug}`}
                  className="glass-card group flex h-full flex-col rounded-[26px] p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-500/35 hover:shadow-lift sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-700 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[0.64rem] tracking-[0.2em] text-ink-soft">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.02em] text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.89rem] leading-relaxed text-ink-soft">
                    {item.tagline}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-accent-700">
                    Découvrir
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-9 flex items-center justify-between gap-4 border-t border-navy-900/10 pt-6 text-sm">
            <Link
              href={`/expertises/${expertises[0].slug}`}
              className="font-medium text-navy-600 transition-colors hover:text-accent-700"
            >
              ← {expertises[0].shortTitle}
            </Link>
            <Link
              href={`/expertises/${nextExpertise.slug}`}
              className="inline-flex items-center gap-2 font-semibold text-navy-900 transition-colors hover:text-accent-700"
            >
              Suivant : {nextExpertise.shortTitle}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Passons à l’action"
        title="Parlons de votre projet dans ce domaine."
        description={`Décrivez votre besoin en quelques lignes : nous vous répondrons avec une première lecture claire et les prochaines étapes pour « ${expertise.title} ».`}
        primaryLabel="Démarrer un projet"
        primaryHref={`/contact?service=${expertise.slug}`}
      />

      <JsonLd
        data={serviceJsonLd({
          name: expertise.title,
          description: expertise.summary,
          path: `/expertises/${expertise.slug}/`,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Expertises", path: "/expertises/" },
          { name: expertise.title, path: `/expertises/${expertise.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: expertise.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: absoluteUrl(`/expertises/${expertise.slug}/`),
          inLanguage: "fr-FR",
          isPartOf: { "@id": `${siteConfig.url}/#website` },
        }}
      />
    </>
  );
}
