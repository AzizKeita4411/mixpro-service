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

  return buildMetadata({
    title: `${product.name} — ${product.statusLabel}`,
    description: product.description,
    path: `/solutions/${product.slug}/`,
    image: product.cover,
    keywords: [product.name, product.category, "MIXPRO-SERVICE", product.statusLabel],
  });
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = productsBySlug[slug];
  if (!product) notFound();

  return <ProductDetail product={product} context="solutions" />;
}
