import { ArrowRight } from "lucide-react";
import { products } from "@/content/solutions";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { ProductCard } from "@/components/solutions/ProductCard";

/**
 * Aperçu des solutions propres à MIXPRO-SERVICE.
 * Les produits en ligne (KOPAR, FACTURO, OMNIA AI, Gestion Colombophile Sénégal)
 * et le concept LIFELINK sont présentés avec leur statut réel.
 */
export function SolutionsPreview() {
  return (
    <section
      id="solutions"
      className="relative isolate overflow-hidden border-y border-white/[0.06] bg-mist/45 py-20 backdrop-blur-[2px] sm:py-24 lg:py-28"
    >
      <TechBackdrop variant="orbit" seed={5} />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Nos solutions"
            title={
              <>
                Des produits pensés pour des besoins réels,{" "}
                <span className="text-gradient-ink">construits par nos équipes.</span>
              </>
            }
            description="Nous ne nous contentons pas de développer pour les autres : nous concevons aussi nos propres produits, disponibles en ligne ou clairement identifiés comme concepts en développement."
          />
          <Reveal delay={0.14} className="shrink-0">
            <Button
              href="/solutions"
              variant="outline"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Découvrir nos solutions
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={0.07 * index} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.82rem] leading-relaxed text-ink-soft">
            <span className="inline-flex items-center gap-2 font-medium text-navy-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Réalisations en ligne
            </span>
            <span className="text-navy-300">·</span>
            <span className="inline-flex items-center gap-2 font-medium text-navy-100">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              Concept en développement
            </span>
            <span className="text-navy-300">
              — nous distinguons toujours ce qui est disponible de ce qui est à l’étude.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
