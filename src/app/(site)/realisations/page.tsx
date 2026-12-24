import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, FlaskConical } from "lucide-react";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { products, productsBySlug } from "@/content/solutions";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

export const metadata = buildMetadata({
  title: "Nos réalisations — produits en ligne et concept en développement",
  description:
    "Découvrez les réalisations de MIXPRO-SERVICE : KOPAR (gestion commerciale), FACTURO (devis et factures), OMNIA AI (agents IA) et Gestion Colombophile Sénégal, nos produits en ligne, ainsi que LIFELINK, notre concept en développement.",
  path: "/realisations/",
  keywords: [
    "réalisations MIXPRO-SERVICE",
    "KOPAR",
    "logiciel de gestion commerciale",
    "SaaS",
    "FACTURO",
    "facturation",
    "OMNIA AI",
    "agents IA",
    "Gestion Colombophile Sénégal",
    "colombophilie",
    "LIFELINK",
  ],
});

export default function RealisationsPage() {
  const kopar = productsBySlug.kopar;

  return (
    <>
      <PageHero
        eyebrow="Nos réalisations"
        title={
          <>
            Ce que nous avons réellement construit,{" "}
            <span className="text-gradient-warm">sans exagération.</span>
          </>
        }
        description="Une seule règle éditoriale : ne présenter comme réalisations que les produits réellement développés. KOPAR, FACTURO, OMNIA AI et Gestion Colombophile Sénégal sont en ligne ; LIFELINK est un concept en développement, clairement étiqueté."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Nos réalisations" }]}
        backdrop="network"
        backdropSeed={107}
      >
        <Button href="/solutions/kopar" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
          Découvrir KOPAR
        </Button>
        <Button href="/contact" variant="secondary" size="lg" icon={<ArrowUpRight className="h-4 w-4" />} iconMotion="diag">
          Démarrer un projet
        </Button>
      </PageHero>

      {/* KOPAR mis en avant */}
      <section className="relative isolate overflow-hidden pb-8 pt-16 sm:pt-20">
        <TechBackdrop variant="aurora" seed={109} stars={26} glow="cool" />
        <div className="shell relative">
          <Reveal>
            <article className="relative isolate grid overflow-hidden rounded-[34px] border border-emerald-500/25 bg-white text-navy-900 shadow-lift lg:grid-cols-12">
              <TechBackdrop variant="network" seed={111} stars={24} glow="cool" />

              <Link
                href="/solutions/kopar"
                className="group relative flex items-center justify-center bg-[#06101E] p-5 sm:p-8 lg:col-span-7"
                aria-label="Découvrir KOPAR en détail"
              >
                <img
                  src={kopar.cover}
                  alt={kopar.coverAlt}
                  width={1200}
                  height={630}
                  loading="eager"
                  decoding="async"
                  className="h-auto w-full rounded-2xl border border-white/10 shadow-[0_40px_80px_-32px_rgba(6,16,30,0.75)] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
                <span className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-navy-950/80 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-emerald-200 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
                  À la une · En ligne
                </span>
              </Link>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-11">
                <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.22em] text-emerald-700">
                  Réalisation · {kopar.category}
                </p>
                <h2 className="mt-4 font-display text-[2.2rem] font-semibold leading-none tracking-[-0.04em] sm:text-[2.7rem]">
                  {kopar.name}
                </h2>
                <p className="mt-4 text-[1.02rem] font-semibold leading-snug text-navy-900">
                  {kopar.tagline}
                </p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                  {kopar.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {kopar.highlights.map((highlight) => (
                    <li
                      key={highlight.title}
                      className="rounded-full border border-navy-900/12 bg-mist px-3 py-1.5 text-[0.78rem] font-medium text-navy-700"
                    >
                      {highlight.title}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button href="/solutions/kopar" icon={<ArrowRight className="h-4 w-4" />}>
                    Fiche complète
                  </Button>
                  {kopar.url ? (
                    <Button
                      href={kopar.url}
                      external
                      variant="secondary"
                      icon={<ExternalLink className="h-4 w-4" />}
                      iconMotion="diag"
                    >
                      {kopar.urlLabel}
                    </Button>
                  ) : null}
                </div>
                <p className="mt-5 text-[0.78rem] leading-relaxed text-ink-soft">
                  Informations issues du site officiel {kopar.url?.replace(/^https?:\/\//, "")} —
                  KOPAR est le nouveau nom de SamaBusiness.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Catalogue filtrable */}
      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="grid" seed={113} stars={26} sticky />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Catalogue des projets"
            title={
              <>
                Réalisations et concepts,{" "}
                <span className="text-gradient-ink">clairement distingués.</span>
              </>
            }
            description="Filtrez par catégorie ou par nature. Chaque carte affiche son statut réel : « En ligne » pour un produit disponible, « Concept en développement » pour un projet non lancé."
          />

          <div className="mt-12">
            <PortfolioGrid items={products} />
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <div className="flex gap-4 rounded-[24px] border border-emerald-500/25 bg-emerald-500/10 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-700">
                <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-[1.05rem] font-semibold tracking-[-0.02em] text-navy-900">
                  Réalisations en ligne
                </h2>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
                  Des produits réellement développés et disponibles en ligne. Aujourd’hui : KOPAR,
                  FACTURO, OMNIA AI et Gestion Colombophile Sénégal.
                </p>
              </div>
            </div>
            <div className="flex gap-4 rounded-[24px] border border-accent-500/25 bg-accent-500/10 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-700">
                <FlaskConical aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-[1.05rem] font-semibold tracking-[-0.02em] text-navy-900">
                  Concept en développement
                </h2>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
                  Un projet conçu et développé par nos équipes, pas encore disponible. Aujourd’hui :
                  LIFELINK.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 text-[0.88rem] leading-relaxed text-ink-soft">
            Vous souhaitez voir comment nous travaillerions sur votre propre projet ?{" "}
            <Link
              href="/contact"
              className="link-underline font-semibold text-navy-900 transition-colors hover:text-accent-700"
            >
              Parlons-en
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaSection
        title="Vous avez un projet technologique ? Construisons-le ensemble."
        description="Le prochain produit de cette page sera peut-être le vôtre. Décrivez-nous votre idée ou votre besoin : nous vous dirons ce qui est réaliste et comment avancer."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Nos réalisations — MIXPRO-SERVICE",
          url: absoluteUrl("/realisations/"),
          inLanguage: "fr-FR",
          about: { "@id": `${siteConfig.url}/#organization` },
          hasPart: products.map((product) => ({
            "@type": "CreativeWork",
            name: product.name,
            description: product.description,
            url: absoluteUrl(`/realisations/${product.slug}/`),
            creator: { "@id": `${siteConfig.url}/#organization` },
          })),
        }}
      />
    </>
  );
}
