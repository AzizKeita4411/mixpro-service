import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, MessageCircle } from "lucide-react";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildMetadata,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { formatPostDate, posts, postsBySlug } from "@/content/posts";
import { getWhatsAppUrl, isConfigured } from "@/lib/utils";
import { renderMarkdown } from "@/lib/markdown";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostCard } from "@/components/posts/PostCard";
import { CtaSection } from "@/components/sections/CtaSection";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = postsBySlug[slug];
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/actualites/${post.slug}/`,
    type: "article",
    publishedTime: `${post.date}T09:00:00.000Z`,
    keywords: [post.category, "MIXPRO-SERVICE", "actualités", ...post.title.split(" ").slice(0, 4)],
  });
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = postsBySlug[slug];
  if (!post) notFound();

  const index = posts.findIndex((item) => item.slug === post.slug);
  const otherPosts = [...posts.slice(index + 1), ...posts.slice(0, index)].slice(0, 2);
  const whatsapp = siteConfig.contact.whatsapp;
  const hasWhatsApp = isConfigured(whatsapp);
  const relatedService =
    post.category === "Produit"
      ? { slug: "logiciels-saas", label: "Logiciels SaaS" }
      : post.category === "Cybersécurité"
        ? { slug: "cybersecurite", label: "Cybersécurité" }
        : { slug: "intelligence-artificielle", label: "Intelligence artificielle" };

  return (
    <>
      <PageHero
        eyebrow={`Actualités · ${post.category}`}
        title={post.title}
        description={post.excerpt}
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Actualités", href: "/actualites" },
          { label: post.category },
        ]}
        backdrop="code"
        backdropSeed={75}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-navy-900/12 bg-white/70 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-navy-700">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-navy-900/12 bg-white/70 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-navy-700">
          <Clock aria-hidden="true" className="h-3.5 w-3.5 text-accent-700" />
          {post.readingTime} de lecture
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-navy-900/12 bg-white/70 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-navy-700">
          Par {post.author}
        </span>
      </PageHero>

      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="grid" seed={77} stars={20} />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Article */}
          <div className="lg:col-span-8">
            <article className="prose-mix max-w-none">{renderMarkdown(post.content)}</article>

            <div className="mt-12 flex flex-col gap-4 border-t border-navy-900/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/actualites"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-accent-700"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                />
                Tous les articles
              </Link>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-soft">
                Publié le {formatPostDate(post.date)} · {post.category}
              </p>
            </div>
          </div>

          {/* Colonne latérale */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              {/* Auteur */}
              <div className="glass-card rounded-[28px] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <LogoMark tone="dark" className="h-11 w-11" />
                  <div>
                    <p className="font-display text-[1rem] font-semibold leading-tight text-navy-900">
                      {post.author}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ink-soft">
                      Journal MIXPRO-SERVICE
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[0.9rem] leading-relaxed text-ink-soft">
                  Nous partageons ce que nous apprenons en concevant des produits et en
                  accompagnant des organisations dans leur transformation numérique.
                </p>
                <Link
                  href="/a-propos"
                  className="link-underline mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-accent-700"
                >
                  En savoir plus sur nous
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Passerelle expertise */}
              <div className="glass-card rounded-[28px] p-6 sm:p-7">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-accent-700">
                  En lien avec cet article
                </p>
                <Link
                  href={`/expertises/${relatedService.slug}`}
                  className="group mt-3 flex items-center justify-between gap-3 font-display text-[1.08rem] font-semibold tracking-[-0.02em] text-navy-900 transition-colors hover:text-accent-700"
                >
                  {relatedService.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-navy-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600"
                  />
                </Link>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                  Découvrez comment nous accompagnons concrètement les organisations sur ce sujet.
                </p>
              </div>

              {/* Carte d’action */}
              <div className="relative isolate overflow-hidden rounded-[28px] border border-accent-500/25 bg-[#eef3fb] p-6 text-navy-900 sm:p-7">
                <TechBackdrop variant="network" seed={79} stars={14} glow="warm" />
                <h2 className="font-display text-[1.25rem] font-semibold leading-snug tracking-[-0.02em]">
                  Ce sujet rejoint votre actualité ?
                </h2>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
                  Échangeons sur votre situation : nous vous répondrons avec des pistes concrètes
                  et sans jargon.
                </p>
                <div className="mt-6 flex flex-col gap-2.5">
                  <Button
                    href="/contact"
                    size="md"
                    className="w-full"
                    icon={<ArrowUpRight className="h-4 w-4" />}
                    iconMotion="diag"
                  >
                    Nous contacter
                  </Button>
                  {hasWhatsApp ? (
                    <Button
                      href={getWhatsAppUrl(
                        whatsapp,
                        `Bonjour MIXPRO-SERVICE, je viens de lire l’article « ${post.title} » et je souhaite échanger.`,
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

      {/* À lire aussi */}
      <section className="relative isolate overflow-hidden border-t border-navy-900/10 bg-mist/45 py-16 backdrop-blur-[2px] sm:py-20">
        <TechBackdrop variant="data" seed={81} stars={20} />
        <div className="shell relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-accent-700">À lire aussi</p>
              <h2 className="mt-4 font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.03em] text-navy-900 sm:text-[2.1rem]">
                Poursuivre la lecture
              </h2>
            </div>
            <Link
              href="/actualites"
              className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-accent-700"
            >
              Tous les articles
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {otherPosts.map((item, i) => (
              <Reveal key={item.slug} delay={0.06 * i} className="h-full">
                <PostCard post={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: `${post.date}T09:00:00.000Z`,
          dateModified: `${post.date}T09:00:00.000Z`,
          inLanguage: "fr-FR",
          articleSection: post.category,
          author: { "@type": "Organization", name: post.author, url: `${siteConfig.url}/a-propos/` },
          publisher: { "@id": `${siteConfig.url}/#organization` },
          mainEntityOfPage: absoluteUrl(`/actualites/${post.slug}/`),
          image: absoluteUrl("/og-image.png"),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Actualités", path: "/actualites/" },
          { name: post.title, path: `/actualites/${post.slug}/` },
        ])}
      />
    </>
  );
}
