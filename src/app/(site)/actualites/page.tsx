import { ArrowUpRight } from "lucide-react";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { posts } from "@/content/posts";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostCard } from "@/components/posts/PostCard";
import { CtaSection } from "@/components/sections/CtaSection";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

export const metadata = buildMetadata({
  title: "Actualités — Idées, produits et repères technologiques",
  description:
    "Les actualités et analyses de MIXPRO-SERVICE : lancement de KOPAR, intelligence artificielle en entreprise, cybersécurité pour les TPE et PME. Des articles clairs, sans jargon inutile.",
  path: "/actualites/",
  keywords: [
    "actualités technologiques",
    "KOPAR",
    "intelligence artificielle entreprise",
    "cybersécurité TPE PME",
    "MIXPRO-SERVICE",
  ],
});

export default function ActualitesPage() {
  return (
    <>
      <PageHero
        eyebrow="Actualités"
        title={
          <>
            Idées, produits et repères{" "}
            <span className="text-gradient-warm">pour comprendre le numérique.</span>
          </>
        }
        description="Les analyses, retours d’expérience et nouvelles de l’équipe MIXPRO-SERVICE. Des articles écrits pour être utiles, en français et sans jargon inutile."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Actualités" }]}
        backdrop="grid"
        backdropSeed={71}
      >
        <Button href="/solutions/kopar" size="lg" icon={<ArrowUpRight className="h-4 w-4" />} iconMotion="diag">
          Découvrir KOPAR
        </Button>
        <Button href="/contact" variant="secondary" size="lg">
          Démarrer un projet
        </Button>
      </PageHero>

      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="data" seed={73} stars={24} />
        <div className="shell relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-accent-700">Le journal</p>
              <h2 className="mt-4 font-display text-[1.8rem] font-semibold leading-tight tracking-[-0.035em] text-navy-900 sm:text-[2.2rem]">
                Nos derniers articles
              </h2>
            </div>
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-ink-soft">
              {String(posts.length).padStart(2, "0")} articles · Rédigés par l’équipe
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={0.07 * index} className="h-full">
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>

          <div className="glass-chip mt-12 rounded-[24px] px-6 py-5 text-[0.9rem] leading-relaxed text-ink-soft">
            <strong className="font-semibold text-navy-900">À propos de ce journal :</strong> les
            articles publiés ici reflètent l’expérience et l’avis de l’équipe MIXPRO-SERVICE. Ils ne
            remplacent pas un accompagnement adapté à votre situation ; pour cela,{" "}
            <a
              href="/contact"
              className="font-semibold text-navy-900 underline decoration-accent-500/60 underline-offset-4 transition-colors hover:text-accent-700"
            >
              parlons de votre projet
            </a>
            .
          </div>
        </div>
      </section>

      <CtaSection
        title="Vous avez un projet technologique ? Construisons-le ensemble."
        description="Un produit à concevoir, une organisation à outiller ou une équipe à former : échangeons sur votre besoin et voyons comment nous pouvons vous être utiles."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Actualités MIXPRO-SERVICE",
          url: absoluteUrl("/actualites/"),
          inLanguage: "fr-FR",
          publisher: { "@id": `${siteConfig.url}/#organization` },
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            url: absoluteUrl(`/actualites/${post.slug}/`),
            author: { "@type": "Organization", name: post.author },
          })),
        }}
      />
    </>
  );
}
