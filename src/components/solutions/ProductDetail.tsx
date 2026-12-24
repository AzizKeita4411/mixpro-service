import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  breadcrumbJsonLd,
  creativeWorkJsonLd,
  absoluteUrl,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { products, type Product } from "@/content/solutions";
import { expertisesBySlug } from "@/content/expertises";
import { getWhatsAppUrl, isConfigured } from "@/lib/utils";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductCard } from "@/components/solutions/ProductCard";
import { CtaSection } from "@/components/sections/CtaSection";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

export const relatedExpertiseSlug: Record<string, string> = {
  kopar: "logiciels-saas",
  facturo: "logiciels-saas",
  "omnia-ai": "intelligence-artificielle",
  "gestion-colombophile-senegal": "developpement-web-full-stack",
  lifelink: "developpement-web-full-stack",
};

type ProductDetailProps = {
  product: Product;
  /** "solutions" (fiche produit) ou "realisations" (fiche projet). */
  context?: "solutions" | "realisations";
};

/**
 * Fiche complète d’un produit / projet, partagée par les routes
 * /solutions/[slug] et /realisations/[slug].
 */
export function ProductDetail({ product, context = "solutions" }: ProductDetailProps) {
  const isLive = product.status === "live";
  const otherProducts = products.filter((item) => item.slug !== product.slug);
  const expertise = expertisesBySlug[relatedExpertiseSlug[product.slug] ?? "logiciels-saas"];
  const whatsapp = siteConfig.contact.whatsapp;
  const hasWhatsApp = isConfigured(whatsapp);
  const contactHref = `/contact?service=${expertise.slug}`;
  const baseLabel = context === "solutions" ? "Solutions" : "Réalisations";
  const baseHref = context === "solutions" ? "/solutions" : "/realisations";

  return (
    <>
      <PageHero
        eyebrow={`${product.kind === "realisation" ? "Réalisation" : "Concept"} · ${product.category}`}
        title={product.name}
        description={product.tagline}
        backdrop="orbit"
        backdropSeed={33}
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: baseLabel, href: baseHref },
          { label: product.name },
        ]}
      >
        {product.url ? (
          <Button
            href={product.url}
            external
            size="lg"
            icon={<ExternalLink className="h-4 w-4" />}
            iconMotion="diag"
          >
            {product.urlLabel}
          </Button>
        ) : null}
        <Button
          href={contactHref}
          variant={product.url ? "secondary" : "primary"}
          size="lg"
          icon={<ArrowUpRight className="h-4 w-4" />}
          iconMotion="diag"
        >
          {isLive ? "Un projet similaire ?" : "Discuter de ce type de projet"}
        </Button>
      </PageHero>

      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="circuit" seed={31} stars={22} />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne principale */}
          <div className="space-y-10 lg:col-span-8">
            {/* Visuel principal */}
            <Reveal>
              <figure>
                <div className="overflow-hidden rounded-[30px] border border-white/[0.08] bg-[#070D1C] shadow-lift">
                  <img
                    src={product.cover}
                    alt={product.coverAlt}
                    width={product.coverWidth}
                    height={product.coverHeight}
                    loading="eager"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-ink-soft">
                  {product.coverCaption}
                </figcaption>
              </figure>
            </Reveal>

            {/* Statut / note honnête */}
            <Reveal>
              <div
                className={
                  isLive
                    ? "flex items-start gap-4 rounded-[24px] border border-emerald-500/30 bg-emerald-500/10 p-6"
                    : "flex items-start gap-4 rounded-[24px] border border-accent-500/30 bg-accent-500/10 p-6"
                }
              >
                <span
                  className={
                    isLive
                      ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-700"
                      : "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-700"
                  }
                >
                  {isLive ? (
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                  ) : (
                    <FlaskConical aria-hidden="true" className="h-5 w-5" />
                  )}
                </span>
                <div>
                  <p
                    className={
                      isLive
                        ? "font-mono text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-emerald-700"
                        : "font-mono text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-accent-700"
                    }
                  >
                    {product.statusLabel}
                  </p>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-navy-900">{product.note}</p>
                </div>
              </div>
            </Reveal>

            {/* Présentation */}
            <div>
              <p className="eyebrow text-accent-700">Le projet</p>
              <div className="mt-5 space-y-5">
                {product.longDescription.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={
                      index === 0
                        ? "text-[1.06rem] font-medium leading-[1.85] text-navy-900 sm:text-[1.13rem]"
                        : "text-[1rem] leading-[1.85] text-ink-soft sm:text-[1.03rem]"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Points clés */}
            <div>
              <h2 className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[2rem]">
                {isLive ? `Ce que fait ${product.name}` : "Les axes du projet"}
              </h2>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-soft">
                {isLive
                  ? product.highlightsIntro ??
                    "Les fonctions essentielles réunies dans une seule application."
                  : "À ce stade, seuls le positionnement et les grands axes sont communiqués. Les fonctionnalités détaillées seront publiées avec l’avancement du projet."}
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {product.highlights.map((highlight, index) => (
                  <Reveal key={highlight.title} delay={0.04 * index} className="h-full">
                    <article className="glass-card group flex h-full flex-col rounded-[24px] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent-500/35 hover:shadow-lift">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 font-mono text-[0.68rem] font-semibold text-accent-700 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-4 font-display text-[1.1rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                        {highlight.title}
                      </h3>
                      <p className="mt-2 text-[0.91rem] leading-relaxed text-ink-soft">
                        {highlight.text}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Solutions liées */}
            <div>
              <h2 className="font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[1.75rem]">
                {isLive ? `L’expertise derrière ${product.name}` : "L’expertise mobilisée"}
              </h2>
              <Link
                href={`/expertises/${expertise.slug}`}
                className="glass-card group mt-5 flex flex-col gap-4 rounded-[24px] bg-mist/40 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent-500/40 hover:shadow-lift sm:flex-row sm:items-center"
              >
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-accent-500/25 bg-accent-500/10 p-3 text-accent-700 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                  <Icon name={expertise.icon} className="h-6 w-6" />
                </span>
                <span className="flex-1">
                  <span className="block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-accent-700">
                    Domaine {expertise.number} · {expertise.shortTitle}
                  </span>
                  <span className="mt-1 block font-display text-[1.12rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                    {expertise.title}
                  </span>
                  <span className="mt-1 block text-[0.9rem] leading-relaxed text-ink-soft">
                    {expertise.tagline}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-navy-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600"
                />
              </Link>
            </div>
          </div>

          {/* Colonne latérale */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              {/* Fiche signalétique */}
              <div className="glass-card rounded-[28px] p-6 sm:p-7">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-accent-700">
                  Fiche signalétique
                </p>
                <dl className="mt-4 divide-y divide-navy-900/10">
                  {product.facts.map((fact) => (
                    <div key={fact.label} className="flex items-start justify-between gap-4 py-3">
                      <dt className="shrink-0 text-[0.78rem] font-medium text-ink-soft">
                        {fact.label}
                      </dt>
                      <dd className="text-right text-[0.84rem] font-semibold leading-snug text-navy-900">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Fiche produit */}
              <div className="rounded-[28px] border border-navy-900/10 bg-white/70 p-6 backdrop-blur-md sm:p-7">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-ink-soft">
                  {isLive ? "Fiche produit" : "Ce que nous pouvons déjà dire"}
                </p>
                <ul className="mt-4 space-y-3">
                  {product.sheet.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-navy-800">
                      <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-accent-500 text-navy-950">
                        <Check aria-hidden="true" className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Carte d’action */}
              <div className="relative isolate overflow-hidden rounded-[28px] border border-accent-500/25 bg-white p-6 text-navy-900 sm:p-7">
                <TechBackdrop variant="network" seed={35} stars={14} glow="warm" />
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-500 text-navy-950">
                  <Sparkles aria-hidden="true" className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.02em]">
                  {isLive ? "Envie d’un outil aussi bien pensé pour votre métier ?" : "Ce concept vous parle ?"}
                </h2>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
                  {isLive
                    ? "Parlons de votre activité et de ce qu’un logiciel sur mesure ou une plateforme adaptée pourrait vous apporter."
                    : "Échangez avec nous pour comprendre notre vision, poser vos questions ou imaginer une collaboration autour de ce projet."}
                </p>
                <div className="mt-6 flex flex-col gap-2.5">
                  <Button
                    href={product.url ?? contactHref}
                    {...(product.url ? { external: true } : {})}
                    size="md"
                    className="w-full"
                    icon={
                      product.url ? (
                        <ExternalLink className="h-4 w-4" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )
                    }
                    iconMotion="diag"
                  >
                    {product.url ? product.urlLabel : "Échanger avec nous"}
                  </Button>
                  {product.url ? (
                    <Button
                      href={contactHref}
                      variant="secondary"
                      size="md"
                      className="w-full"
                      icon={<ArrowUpRight className="h-4 w-4" />}
                      iconMotion="diag"
                    >
                      Un projet similaire ?
                    </Button>
                  ) : null}
                  {hasWhatsApp ? (
                    <Button
                      href={getWhatsAppUrl(
                        whatsapp,
                        `Bonjour MIXPRO-SERVICE, je souhaite échanger au sujet de ${product.name}.`,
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
            </div>
          </aside>
        </div>
      </section>

      {/* Autres solutions */}
      <section className="relative isolate overflow-hidden border-y border-navy-900/10 bg-mist/45 py-16 backdrop-blur-[2px] sm:py-20">
        <TechBackdrop variant="network" seed={37} stars={22} />
        <div className="shell relative">
          <SectionLite
            eyebrow="À découvrir aussi"
            title="Nos autres solutions"
          />
          <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {otherProducts.map((item, index) => (
              <Reveal key={item.slug} delay={0.06 * index} className="h-full">
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Et votre projet ?"
        title="Vous avez un projet technologique ? Construisons-le ensemble."
        description="Que vous ayez déjà une idée précise ou simplement un problème à résoudre, nous vous aiderons à y voir clair et à définir la prochaine étape."
        primaryLabel="Démarrer un projet"
        primaryHref={contactHref}
      />

      <JsonLd data={creativeWorkJsonLd(product.slug)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: baseLabel, path: `${baseHref}/` },
          { name: product.name, path: `/${context}/${product.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: absoluteUrl(`/${context}/${product.slug}/`),
          inLanguage: "fr-FR",
          isPartOf: { "@id": `${siteConfig.url}/#website` },
        }}
      />
    </>
  );
}

function SectionLite({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="eyebrow text-accent-700">{eyebrow}</p>
      <h2 className="mt-4 font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.03em] text-navy-900 sm:text-[2.1rem]">
        {title}
      </h2>
    </div>
  );
}
