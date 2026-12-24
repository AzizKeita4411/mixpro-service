"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw, SearchX } from "lucide-react";
import {
  productCategories,
  type Product,
  type ProductCategoryKey,
  type ProductKind,
} from "@/content/solutions";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/solutions/ProductCard";

type CategoryFilter = "all" | ProductCategoryKey;
type KindFilter = "all" | ProductKind;

const kindFilters: { key: KindFilter; label: string }[] = [
  { key: "all", label: "Tous" },
  { key: "realisation", label: "Réalisations" },
  { key: "concept", label: "Concepts" },
];

/**
 * Grille de projets filtrable par catégorie (SaaS, IA, plateforme)
 * et par nature (réalisations livrées / concepts en développement).
 */
export function PortfolioGrid({ items }: { items: Product[] }) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [kind, setKind] = useState<KindFilter>("all");
  const reduce = useReducedMotion();

  const visible = useMemo(
    () =>
      items.filter(
        (item) =>
          (category === "all" || item.categoryKey === category) &&
          (kind === "all" || item.kind === kind),
      ),
    [items, category, kind],
  );

  const filtered = category !== "all" || kind !== "all";
  const reset = () => {
    setCategory("all");
    setKind("all");
  };

  return (
    <div>
      <div className="flex flex-col gap-5">
        {/* Filtres par catégorie */}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filtrer par catégorie"
            className="flex flex-wrap gap-2"
          >
            <FilterButton
              active={category === "all"}
              onClick={() => setCategory("all")}
            >
              Tous les projets
            </FilterButton>
            {productCategories.map((item) => (
              <FilterButton
                key={item.key}
                active={category === item.key}
                onClick={() => setCategory(item.key)}
              >
                {item.label}
              </FilterButton>
            ))}
          </div>

          <div
            role="group"
            aria-label="Filtrer par nature de projet"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-white/10 bg-white/[0.035] p-1 backdrop-blur-md"
          >
            {kindFilters.map((item) => {
              const active = kind === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setKind(item.key)}
                  className={cn(
                    "rounded-full px-4 py-2 text-[0.8rem] font-semibold transition-all duration-300",
                    active
                      ? "bg-accent-500 text-navy-950 shadow-[0_10px_24px_-12px_rgba(242,147,58,0.85)]"
                      : "text-navy-200 hover:text-white",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <p
          aria-live="polite"
          className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-navy-300"
        >
          {visible.length} {visible.length > 1 ? "projets affichés" : "projet affiché"}
          {filtered ? " · filtre actif" : " · catalogue complet"}
        </p>
      </div>

      <div className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          {visible.length > 0 ? (
            <motion.div
              key="grid"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((product) => (
                  <motion.div
                    key={product.slug}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full"
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-white/15 bg-white/[0.025] px-6 py-16 text-center backdrop-blur-sm"
            >
              <span className="glass-chip flex h-14 w-14 items-center justify-center rounded-2xl text-accent-300">
                <SearchX aria-hidden="true" className="h-6 w-6" />
              </span>
              <p className="mt-5 font-display text-lg font-semibold text-ink">
                Aucun projet ne correspond à cette combinaison.
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                Notre seul concept en développement, LIFELINK, appartient à la catégorie
                Plateforme web. Essayez une autre combinaison ou réinitialisez les filtres.
              </p>
              <button
                type="button"
                onClick={reset}
                className="glass-chip mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent-500/45 hover:bg-white/[0.07]"
              >
                <RotateCcw aria-hidden="true" className="h-4 w-4" />
                Réinitialiser les filtres
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300",
        active
          ? "border-accent-500 bg-accent-500 text-navy-950 shadow-[0_14px_28px_-16px_rgba(242,147,58,0.85)]"
          : "border-white/10 bg-white/[0.04] text-navy-100 backdrop-blur-md hover:border-accent-500/40 hover:bg-white/[0.08] hover:text-white",
      )}
    >
      {children}
    </button>
  );
}
