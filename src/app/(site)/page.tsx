import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { products } from "@/content/solutions";
import { siteConfig } from "@/content/site";
import { Hero } from "@/components/home/Hero";
import { TechMarquee } from "@/components/home/TechMarquee";
import { ExpertisesPreview } from "@/components/home/ExpertisesPreview";
import { SolutionsPreview } from "@/components/home/SolutionsPreview";
import { ReasonsSection } from "@/components/home/ReasonsSection";
import { SectorExplorer } from "@/components/home/SectorExplorer";
import { ProcessSection } from "@/components/home/ProcessSection";
import { AcademyPreview } from "@/components/home/AcademyPreview";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: siteConfig.slogan,
  description:
    "MIXPRO-SERVICE transforme vos idées en solutions technologiques : développement Full Stack, applications mobiles, IA & automatisation, conseil informatique, réseaux et cybersécurité. Découvrez KOPAR, FACTURO, OMNIA AI et nos expertises.",
  path: "/",
  keywords: [
    "MIXPRO-SERVICE",
    "transformation numérique",
    "développement logiciel",
    "intelligence artificielle",
    "automatisation",
    "réseaux informatiques",
    "conseil technologique",
    "KOPAR",
    "FACTURO",
    "OMNIA AI",
  ],
});

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: `${siteConfig.name} — ${siteConfig.slogan}`,
  description:
    "MIXPRO-SERVICE accompagne les entreprises et les entrepreneurs dans leur transformation numérique.",
  url: `${siteConfig.url}/`,
  inLanguage: "fr-FR",
  isPartOf: { "@id": `${siteConfig.url}/#website` },
  about: { "@id": `${siteConfig.url}/#organization` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <ExpertisesPreview />
      <SolutionsPreview />
      <ReasonsSection />
      <SectorExplorer />
      <ProcessSection />

      {/* Réalisations & projets */}
      <section id="realisations" className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
        <TechBackdrop variant="network" seed={17} />
        <div className="shell relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Nos réalisations & projets"
              title={
                <>
                  Des produits réels,{" "}
                  <span className="text-gradient-ink">des concepts clairement assumés.</span>
                </>
              }
              description="Nous présentons uniquement ce que nous avons réellement conçu. KOPAR, FACTURO, OMNIA AI et Gestion Colombophile Sénégal sont en ligne ; LIFELINK est un concept en développement, identifié comme tel."
            />
            <Reveal delay={0.14} className="shrink-0">
              <Button
                href="/realisations"
                variant="outline"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Toutes nos réalisations
              </Button>
            </Reveal>
          </div>

          <div className="mt-12">
            <PortfolioGrid items={products} />
          </div>
        </div>
      </section>

      <AcademyPreview />
      <CtaSection />
      <JsonLd data={websiteJsonLd} />
    </>
  );
}
