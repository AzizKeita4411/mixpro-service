import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";
import { getWhatsAppUrl, isConfigured } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TechBackdrop } from "@/components/ui/TechBackdrop";

type CtaSectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Affiche le bouton « Découvrir nos expertises » à côté du bouton principal. */
  showExpertisesLink?: boolean;
  /** Textes des boutons (personnalisables selon la page). */
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

/**
 * Appel à l’action de fin de page.
 * Le bouton WhatsApp n’apparaît que si un numéro est configuré.
 */
export function CtaSection({
  eyebrow = "Parlons de votre projet",
  title = "Vous avez un projet technologique ? Construisons-le ensemble.",
  description = "Décrivez-nous votre besoin en quelques lignes : nous revenons vers vous avec une première lecture claire, des pistes concrètes et les prochaines étapes.",
  showExpertisesLink = false,
  primaryLabel = "Démarrer un projet",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: CtaSectionProps) {
  const whatsapp = siteConfig.contact.whatsapp;
  const hasWhatsApp = isConfigured(whatsapp);

  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="shell relative">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[32px] border border-accent-500/30 bg-white px-6 py-14 text-navy-900 shadow-[0_40px_100px_-50px_rgba(20,33,61,0.35)] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <TechBackdrop variant="aurora" seed={31} stars={30} />
            <div className="absolute right-10 top-10 hidden h-56 w-56 rounded-full border border-navy-900/[0.07] lg:block" />
            <div className="absolute right-20 top-20 hidden h-36 w-36 rounded-full border border-accent-500/25 lg:block" />
            <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-500/70 to-transparent" />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="eyebrow text-accent-700">{eyebrow}</p>
                <h2 className="mt-5 max-w-3xl font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[2.6rem] lg:text-[3.1rem]">
                  {title}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">
                  {description}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                  <Button
                    href={primaryHref}
                    size="lg"
                    icon={<ArrowUpRight className="h-4 w-4" />}
                    iconMotion="diag"
                    className="w-full sm:w-auto"
                  >
                    {primaryLabel}
                  </Button>
                  {hasWhatsApp ? (
                    <Button
                      href={getWhatsAppUrl(
                        whatsapp,
                        "Bonjour MIXPRO-SERVICE, je souhaite échanger sur un projet technologique.",
                      )}
                      variant="secondary"
                      size="lg"
                      icon={<MessageCircle className="h-4 w-4" />}
                      iconMotion="none"
                      className="w-full sm:w-auto"
                    >
                      Écrire sur WhatsApp
                    </Button>
                  ) : secondaryHref && secondaryLabel ? (
                    <Button
                      href={secondaryHref}
                      variant="secondary"
                      size="lg"
                      icon={<ArrowRight className="h-4 w-4" />}
                      className="w-full sm:w-auto"
                    >
                      {secondaryLabel}
                    </Button>
                  ) : showExpertisesLink ? (
                    <Button
                      href="/expertises"
                      variant="secondary"
                      size="lg"
                      icon={<ArrowRight className="h-4 w-4" />}
                      className="w-full sm:w-auto"
                    >
                      Découvrir nos expertises
                    </Button>
                  ) : null}
                </div>
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-ink-soft lg:text-right">
                  Échange confidentiel · sans engagement
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
