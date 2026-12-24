import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, FlaskConical } from "lucide-react";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { products } from "@/content/solutions";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

export const metadata = buildMetadata({
  title: "Nos solutions — KOPAR, FACTURO, OMNIA AI et LIFELINK",
  description:
    "Découvrez les solutions développées par MIXPRO-SERVICE : KOPAR (gestion commerciale), FACTURO (devis et factures), OMNIA AI (agents IA) et Gestion Colombophile Sénégal, nos produits en ligne, ainsi que LIFELINK, notre concept en développement.",
  path: "/solutions/",
  keywords: [
    "KOPAR",
    "gestion commerciale",
    "logiciel SaaS",
    "FACTURO",
    "facturation",
    "devis",
    "factures",
    "OMNIA AI",
    "agents IA",
    "Gestion Colombophile Sénégal",
    "colombophilie",
    "LIFELINK",
    "recrutement",
    "automatisation",
    "MIXPRO-SERVICE",
  ],
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos solutions"
        title={
          <>
            Nos propres produits,{" "}
            <span className="text-gradient-warm">notre meilleure démonstration.</span>
          </>
        }
        description="Avant de concevoir des solutions pour les autres, nous construisons les nôtres. Découvrez nos produits en ligne — KOPAR, FACTURO, OMNIA AI et Gestion Colombophile Sénégal — ainsi que LIFELINK, notre concept en développement."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Nos solutions" }]}
        backdrop="orbit"
        backdropSeed={115}
      >
        <Button href="/solutions/kopar" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
          Découvrir KOPAR
        </Button>
        <Button href="/realisations" variant="secondary" size="lg" icon={<ArrowUpRight className="h-4 w-4" />} iconMotion="diag">
          Voir nos réalisations
        </Button>
      </PageHero>

      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="network" seed={117} stars={32} sticky />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Catalogue des solutions"
            title={
              <>
                Cinq produits,{" "}
                <span className="text-gradient-ink">un statut clair pour chacun.</span>
              </>
            }
            description="Nous distinguons toujours une réalisation livrée et disponible d’un concept encore en développement. Filtrez par catégorie ou par nature pour explorer le catalogue."
          />

          <div className="mt-12">
            <PortfolioGrid items={products} />
          </div>

          {/* Légende honnête */}
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="flex h-full gap-4 rounded-[24px] border border-emerald-500/25 bg-emerald-500/10 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-700">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-[1.08rem] font-semibold tracking-[-0.02em] text-navy-900">
                    Réalisations en ligne
                  </h2>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
                    <strong className="font-semibold text-navy-900">KOPAR</strong>,{" "}
                    <strong className="font-semibold text-navy-900">FACTURO</strong>,{" "}
                    <strong className="font-semibold text-navy-900">OMNIA AI</strong> et{" "}
                    <strong className="font-semibold text-navy-900">Gestion Colombophile Sénégal</strong>{" "}
                    sont des produits disponibles en ligne. Les informations présentées sont issues
                    de leurs sites officiels respectifs.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.06} className="h-full">
              <div className="flex h-full gap-4 rounded-[24px] border border-accent-500/25 bg-accent-500/10 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-700">
                  <FlaskConical aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-[1.08rem] font-semibold tracking-[-0.02em] text-navy-900">
                    Concept en développement
                  </h2>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
                    <strong className="font-semibold text-navy-900">LIFELINK</strong> est un projet en
                    cours de conception et de développement chez MIXPRO-SERVICE. Il n’est pas encore
                    disponible et aucune date de lancement n’est communiquée.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Passerelle vers l’expertise */}
      <section className="relative isolate overflow-hidden border-y border-navy-900/10 bg-mist/45 py-16 backdrop-blur-[2px] sm:py-20">
        <TechBackdrop variant="orbit" seed={119} stars={26} />
        <div className="shell relative">
          <Reveal>
            <div className="glass-card grid items-center gap-8 rounded-[32px] p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="eyebrow text-accent-700">Vous avez une idée de produit ?</p>
                <h2 className="mt-4 font-display text-[1.7rem] font-semibold leading-[1.12] tracking-[-0.03em] text-navy-900 sm:text-[2.1rem]">
                  Nous concevons aussi votre plateforme, du cadrage au lancement.
                </h2>
                <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-ink-soft">
                  Logiciel de gestion, plateforme métier, application mobile ou service en ligne :
                  découvrez comment nous transformons un besoin en produit utilisable, puis comment
                  nous l’accompagnons dans la durée.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <Button href="/expertises/logiciels-saas" variant="outline" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
                  Logiciels SaaS
                </Button>
                <Link
                  href="/contact"
                  className="link-underline text-sm font-semibold text-navy-700 transition-colors hover:text-accent-700"
                >
                  Discuter d’un projet de produit
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection
        title="Vous avez un projet technologique ? Construisons-le ensemble."
        description="Un produit à lancer, une plateforme à moderniser ou un besoin à clarifier : parlons-en et voyons ce que nous pouvons construire ensemble."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Nos solutions — MIXPRO-SERVICE",
          url: absoluteUrl("/solutions/"),
          inLanguage: "fr-FR",
          hasPart: products.map((product) => ({
            "@type": "CreativeWork",
            name: product.name,
            description: product.description,
            url: absoluteUrl(`/solutions/${product.slug}/`),
            creator: { "@id": `${siteConfig.url}/#organization` },
          })),
        }}
      />
    </>
  );
}
