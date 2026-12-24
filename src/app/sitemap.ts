import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { expertises } from "@/content/expertises";
import { products } from "@/content/solutions";
import { posts } from "@/content/posts";

export const dynamic = "force-static";

const lastModified = new Date("2026-12-22T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const url = (path: string) => `${base}${path}`;

  const staticPages: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    { url: url("/a-propos/"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/expertises/"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: url("/solutions/"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: url("/realisations/"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: url("/academy/"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/actualites/"), lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: url("/contact/"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/mentions-legales/"), lastModified, changeFrequency: "yearly", priority: 0.2 },
    {
      url: url("/politique-de-confidentialite/"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: url("/conditions-generales/"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  const expertisePages: MetadataRoute.Sitemap = expertises.map((expertise) => ({
    url: url(`/expertises/${expertise.slug}/`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const solutionPages: MetadataRoute.Sitemap = products.flatMap((product) => [
    {
      url: url(`/solutions/${product.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: url(`/realisations/${product.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
  ]);

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: url(`/actualites/${post.slug}/`),
    lastModified: new Date(`${post.date}T00:00:00.000Z`),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticPages, ...expertisePages, ...solutionPages, ...postPages];
}
