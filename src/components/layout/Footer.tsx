import Link from "next/link";
import {
  legalLinks,
  siteConfig,
  footerNavigation,
} from "@/content/site";
import { expertises } from "@/content/expertises";
import { products } from "@/content/solutions";
import { getWhatsAppUrl, isConfigured, safeExternalUrl } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon, socialLabels, type SocialName } from "@/components/ui/SocialIcons";
import { BackToTop } from "./BackToTop";

const socialEntries = (
  Object.entries(siteConfig.social) as [SocialName, string][]
).filter(([, url]) => isConfigured(safeExternalUrl(url)));

const footerExpertises = [
  "developpement-web-full-stack",
  "applications-mobiles",
  "logiciels-saas",
  "intelligence-artificielle",
  "automatisation",
  "cybersecurite",
].map((slug) => expertises.find((item) => item.slug === slug)!);

export function Footer() {
  const year = new Date().getFullYear();
  const contact = siteConfig.contact;

  return (
    <footer className="relative isolate overflow-hidden border-t border-navy-900/10 bg-mist text-navy-900">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-blueprint-dark opacity-45" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-accent-500/[0.08] blur-[120px]" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#2E6FE3]/[0.07] blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-500/50 to-transparent" />
      </div>

      <div className="shell relative pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Marque */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="MIXPRO-SERVICE — Accueil" className="inline-flex rounded-xl">
              <Logo tone="light" showTagline />
            </Link>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
              {siteConfig.description}
            </p>
            <p className="mt-5 font-display text-sm font-medium text-accent-700">
              « {siteConfig.slogan} »
            </p>

            {socialEntries.length > 0 ? (
              <div className="mt-7">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy-900/45">
                  Réseaux sociaux
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {socialEntries.map(([name, url]) => (
                    <li key={name}>
                      <a
                        href={safeExternalUrl(url) ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${siteConfig.name} sur ${socialLabels[name]}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/12 bg-white text-navy-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-500/60 hover:bg-accent-500 hover:text-navy-950"
                      >
                        <SocialIcon name={name} className="h-[1.05rem] w-[1.05rem]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {/* Colonnes de liens */}
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-[0.78fr_1.02fr_1.05fr_1.15fr] xl:gap-10">
            <div>
              <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.22em] text-navy-900/45">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="link-underline text-navy-700 transition-colors hover:text-navy-950"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.22em] text-navy-900/45">
                Expertises
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerExpertises.map((expertise) => (
                  <li key={expertise.slug}>
                    <Link
                      href={`/expertises/${expertise.slug}`}
                      className="link-underline text-navy-700 transition-colors hover:text-navy-950"
                    >
                      {expertise.shortTitle}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/expertises"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-accent-700 transition-colors hover:text-accent-600"
                  >
                    Toutes nos expertises
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.22em] text-navy-900/45">
                Produits
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {products.map((product) => (
                  <li key={product.slug}>
                    {/* Lien en ligne (et non en flex) : la pastille « En ligne » reste
                        ainsi collée au nom du produit même lorsqu’il passe sur deux lignes. */}
                    <Link
                      href={`/solutions/${product.slug}`}
                      className="link-underline text-navy-700 transition-colors hover:text-navy-950"
                    >
                      {product.name}
                      {product.status === "live" ? (
                        <span
                          aria-label="En ligne"
                          title="En ligne"
                          className="ml-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-emerald-500 align-middle"
                        />
                      ) : null}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-accent-700 transition-colors hover:text-accent-600"
                  >
                    Toutes nos solutions
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.22em] text-navy-900/45">
                Coordonnées
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-navy-700">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="link-underline break-words transition-colors hover:text-navy-950"
                  >
                    {contact.email}
                  </a>
                </li>
                {isConfigured(contact.phone) ? (
                  <li>
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="link-underline transition-colors hover:text-navy-950"
                    >
                      {contact.phone}
                    </a>
                  </li>
                ) : null}
                {isConfigured(contact.whatsapp) ? (
                  <li>
                    <a
                      href={getWhatsAppUrl(
                        contact.whatsapp,
                        "Bonjour MIXPRO-SERVICE, je souhaite échanger sur un projet.",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-navy-950"
                    >
                      <SocialIcon name="whatsapp" className="h-4 w-4 text-emerald-600" />
                      WhatsApp
                    </a>
                  </li>
                ) : null}
                {isConfigured(contact.address) ? (
                  <li className="text-ink-soft">{contact.address}</li>
                ) : null}
                <li className="pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-medium text-accent-700 transition-colors hover:text-accent-600"
                  >
                    Démarrer un projet
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-navy-900/10 py-7 text-[0.78rem] text-ink-soft lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {siteConfig.name}. Tous droits réservés.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-navy-950">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <BackToTop />
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden">
        <p className="shell -mb-[0.24em] font-display text-[19vw] font-bold leading-none tracking-[-0.07em] text-outline-dark">
          MIXPRO
        </p>
      </div>
    </footer>
  );
}
