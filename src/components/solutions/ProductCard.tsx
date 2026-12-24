import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, FlaskConical } from "lucide-react";
import type { Product } from "@/content/solutions";
import { cn } from "@/lib/utils";

const accentRing: Record<Product["accent"], string> = {
  emerald: "hover:border-emerald-500/45",
  orange: "hover:border-accent-500/45",
  sky: "hover:border-sky-500/45",
  violet: "hover:border-violet-500/45",
};

const accentText: Record<Product["accent"], string> = {
  emerald: "text-emerald-700",
  orange: "text-accent-700",
  sky: "text-sky-700",
  violet: "text-violet-700",
};

type ProductCardProps = {
  product: Product;
  /** Priorité de chargement pour l’image (cartes au-dessus de la ligne de flottaison). */
  priority?: boolean;
  className?: string;
};

/**
 * Carte produit / réalisation.
 * Le statut (En ligne / Concept en développement) est toujours affiché
 * afin qu’aucun concept ne soit présenté comme un produit livré.
 */
export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const isLive = product.status === "live";
  const href = `/solutions/${product.slug}`;

  return (
    <article
      className={cn(
        "glass-card group relative flex h-full flex-col overflow-hidden rounded-[28px] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift",
        accentRing[product.accent],
        className,
      )}
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] overflow-hidden bg-[#070D1C]"
      >
        <img
          src={product.cover}
          alt=""
          width={product.coverWidth}
          height={product.coverHeight}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn(
            "h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.045]",
            product.coverFit === "contain" ? "object-contain" : "object-cover",
          )}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070D1C]/55 via-transparent to-[#070D1C]/20"
        />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] backdrop-blur-md",
              isLive
                ? "border-emerald-300/35 bg-emerald-950/60 text-emerald-200"
                : "border-accent-300/35 bg-navy-950/70 text-accent-200",
            )}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                isLive ? "bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" : "bg-accent-400",
              )}
            />
            {product.statusLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-950/55 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/75 backdrop-blur-md">
            {product.kind === "realisation" ? (
              <CheckCircle2 aria-hidden="true" className="h-3 w-3 text-emerald-300" />
            ) : (
              <FlaskConical aria-hidden="true" className="h-3 w-3 text-accent-300" />
            )}
            {product.kind === "realisation" ? "Réalisation" : "Concept"}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className={cn("font-mono text-[0.66rem] font-medium uppercase tracking-[0.2em]", accentText[product.accent])}>
          {product.category}
        </p>
        <h3 className="mt-3 font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-navy-900">
          <Link href={href} className="transition-colors hover:text-accent-700">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2.5 text-[0.95rem] font-semibold leading-snug text-navy-700">
          {product.tagline}
        </p>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-soft">
          {product.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
          <Link
            href={href}
            className="group/link inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-accent-700"
          >
            Découvrir {product.name}
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
            />
          </Link>
          {product.url ? (
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-navy-950"
            >
              {product.urlLabel}
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
