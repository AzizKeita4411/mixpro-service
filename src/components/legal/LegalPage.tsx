import Link from "next/link";
import { ArrowUpRight, FileText, ShieldCheck, Scale, Info } from "lucide-react";
import { legalLinks } from "@/content/site";
import { incompleteMark, type LegalSection } from "@/content/legal";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { cn } from "@/lib/utils";

function slugifySection(title: string, index: number) {
  const base = title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base ? `section-${index + 1}-${base}` : `section-${index + 1}`;
}

type LegalPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  /** Chemin de la page en cours, pour la navigation latérale. */
  currentHref: string;
  sections: LegalSection[];
  updatedAt: string;
  /** Affiche le rappel sur les champs « à compléter » (mentions légales). */
  showIncompleteNotice?: boolean;
  children?: React.ReactNode;
};

const pageIcons: Record<string, typeof FileText> = {
  "/mentions-legales": FileText,
  "/politique-de-confidentialite": ShieldCheck,
  "/conditions-generales": Scale,
};

/**
 * Gabarit partagé des pages légales : héros clair, sommaire latéral
 * collant, contenu lisible et navigation entre les trois documents.
 */
export function LegalPage({
  eyebrow,
  title,
  description,
  currentHref,
  sections,
  updatedAt,
  showIncompleteNotice = false,
  children,
}: LegalPageProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        crumbs={[{ label: "Accueil", href: "/" }, { label: eyebrow }]}
        backdrop="grid"
        backdropSeed={121}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-navy-900/12 bg-white/70 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-navy-700">
          Dernière mise à jour : {updatedAt}
        </span>
      </PageHero>

      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="grid" seed={123} stars={20} sticky />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sommaire */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              <nav
                aria-label="Sommaire de la page"
                className="glass-card rounded-[28px] p-6 sm:p-7"
              >
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-accent-700">
                  Sommaire
                </p>
                <ol className="mt-4 space-y-1">
                  {sections.map((section, index) => (
                    <li key={section.title}>
                      <a
                        href={`#${slugifySection(section.title, index)}`}
                        className="block rounded-xl px-3 py-2 text-[0.86rem] leading-snug text-navy-700 transition-colors hover:bg-white hover:text-accent-700"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="glass-card rounded-[28px] p-6 sm:p-7">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-ink-soft">
                  Documents légaux
                </p>
                <ul className="mt-4 space-y-1.5">
                  {legalLinks.map((link) => {
                    const PageIcon = pageIcons[link.href] ?? FileText;
                    const active = link.href === currentHref;
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[0.88rem] font-medium transition-colors",
                            active
                              ? "border border-accent-500/50 bg-accent-500/10 text-navy-900"
                              : "border border-transparent text-navy-700 hover:bg-white hover:text-accent-700",
                          )}
                        >
                          <span className="flex items-center gap-2.5">
                            <PageIcon
                              aria-hidden="true"
                              className={cn(
                                "h-4 w-4 shrink-0",
                                active ? "text-accent-700" : "text-navy-400",
                              )}
                            />
                            {link.label}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className={cn(
                              "h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                              active ? "text-accent-700" : "text-navy-400",
                            )}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="flex items-start gap-2.5 px-2 text-[0.82rem] leading-relaxed text-ink-soft">
                <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" />
                Une question sur ce document ? Écrivez-nous depuis la{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-navy-900 underline decoration-accent-500/60 underline-offset-4 transition-colors hover:text-accent-700"
                >
                  page contact
                </Link>
                .
              </p>
            </div>
          </aside>

          {/* Contenu */}
          <div className="lg:col-span-8">
            {showIncompleteNotice ? (
              <Reveal>
                <div className="mb-10 flex items-start gap-3 rounded-2xl border border-accent-500/30 bg-accent-500/10 px-5 py-4 text-[0.9rem] leading-relaxed text-navy-900">
                  <Info aria-hidden="true" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-600" />
                  <p>
                    Les éléments signalés « {incompleteMark} » ne sont pas encore renseignés par
                    l’éditeur du site. Ils seront complétés dès réception des informations
                    officielles (immatriculation, siège, hébergeur, juridiction).
                  </p>
                </div>
              </Reveal>
            ) : null}

            {children}

            <div className="space-y-12">
              {sections.map((section, index) => (
                <Reveal key={section.title} delay={Math.min(index * 0.03, 0.18)}>
                  <article
                    id={slugifySection(section.title, index)}
                    className="scroll-mt-28"
                  >
                    <h2 className="font-display text-[1.45rem] font-semibold leading-snug tracking-[-0.03em] text-navy-900 sm:text-[1.7rem]">
                      {section.title}
                    </h2>
                    {section.paragraphs?.length ? (
                      <div className="mt-4 space-y-3.5">
                        {section.paragraphs.map((paragraph) => {
                          const parts = paragraph.split(incompleteMark);
                          return (
                            <p
                              key={paragraph}
                              className="text-[0.97rem] leading-[1.85] text-ink-soft"
                            >
                              {parts.map((part, partIndex) => (
                                <span key={partIndex}>
                                  {part}
                                  {partIndex < parts.length - 1 ? (
                                    <mark className="mx-0.5 rounded-md bg-accent-500/20 px-1.5 py-0.5 font-medium text-accent-800">
                                      {incompleteMark}
                                    </mark>
                                  ) : null}
                                </span>
                              ))}
                            </p>
                          );
                        })}
                      </div>
                    ) : null}
                    {section.list?.length ? (
                      <ul className="mt-4 space-y-2.5">
                        {section.list.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-navy-800"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent-500"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {index < sections.length - 1 ? (
                      <div aria-hidden="true" className="mt-10 h-px bg-navy-900/10" />
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-14 flex flex-col gap-4 rounded-[26px] border border-accent-500/25 bg-accent-500/[0.07] p-6 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <p className="font-display text-[1.08rem] font-semibold tracking-[-0.02em] text-navy-900">
                  Besoin d’un complément d’information ?
                </p>
                <p className="mt-1 text-[0.9rem] leading-relaxed text-ink-soft">
                  Nous répondons volontiers à toute question sur ce document.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-[0_14px_34px_-14px_rgba(242,147,58,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-400 sm:self-auto"
              >
                Nous écrire
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export { slugifySection };
