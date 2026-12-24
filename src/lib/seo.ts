import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { products } from "@/content/solutions";

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Chemin absolu ou relatif de l’image de partage (1200×630). */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
  keywords?: string[];
};

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

const defaultImage = "/og-image.png";

export function buildMetadata({
  title,
  description,
  path,
  image = defaultImage,
  type = "website",
  publishedTime,
  noIndex = false,
  keywords,
}: MetadataInput): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const fullTitle =
    path === "/" ? `${siteConfig.name} — ${title}` : `${title} | ${siteConfig.name}`;

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${title}`,
        },
      ],
      ...(type === "article" && publishedTime
        ? { publishedTime, authors: [siteConfig.founder.name] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    slogan: siteConfig.slogan,
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
    },
    email: siteConfig.contact.email || undefined,
    telephone: siteConfig.contact.phone || undefined,
    areaServed: "Afrique et international",
    knowsAbout: [
      "Développement web Full Stack",
      "Intelligence artificielle",
      "Automatisation des entreprises",
      "Conseil informatique",
      "Réseaux et infrastructures informatiques",
      "Cybersécurité",
      "Formation numérique",
    ],
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "fr-FR",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function creativeWorkJsonLd(slug: string) {
  const product = products.find((item) => item.slug === slug);
  if (!product) return null;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: product.name,
    description: product.description,
    url: absoluteUrl(`/realisations/${product.slug}/`),
    creator: { "@id": `${siteConfig.url}/#organization` },
    image: absoluteUrl(product.cover),
    sameAs: product.url ?? undefined,
    keywords: product.category,
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: "Afrique et international",
  };
}
