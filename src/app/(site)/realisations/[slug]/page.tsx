import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { products, productsBySlug } from "@/content/solutions";
import { ProductDetail } from "@/components/solutions/ProductDetail";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = productsBySlug[slug];
  if (!product) return {};

  const metadata = buildMetadata({
    title:
      product.kind === "realisation"
        ? `${product.name} — Réalisation en ligne`
        : `${product.name} — Concept en développement`,
    description: product.description,
    path: `/realisations/${product.slug}/`,
    image: product.cover,
    keywords: [product.name, product.category, "MIXPRO-SERVICE", "réalisation"],
  });

  // Le contenu détaillé de référence reste la fiche solution : on évite
  // ainsi tout contenu dupliqué aux yeux des moteurs de recherche.
  return {
    ...metadata,
    alternates: { canonical: `/solutions/${product.slug}/` },
  };
}

export default async function RealisationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = productsBySlug[slug];
  if (!product) notFound();

  return <ProductDetail product={product} context="realisations" />;
}
