import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Home,
  LifeBuoy,
  SearchX,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SiteBackdrop, TechBackdrop } from "@/components/ui/TechBackdrop";

// Next.js ajoute déjà <meta name="robots" content="noindex"> sur la page 404 ;
// on aligne le robots du layout (sinon il réinjecte « index, follow »).
export const metadata: Metadata = {
  title: "Page introuvable (404)",
  robots: { index: false, follow: true },
};

const suggestions = [
  {
    href: "/expertises",
    label: "Nos expertises",
    description: "Développement, IA, conseil, réseaux et cybersécurité.",
    icon: Compass,
  },
  {
    href: "/solutions",
    label: "Nos solutions",
    description: "KOPAR, FACTURO, OMNIA AI, Gestion Colombophile Sénégal et LIFELINK.",
    icon: LifeBuoy,
  },
  {
    href: "/contact",
    label: "Nous contacter",
    description: "Décrivez votre projet en quelques lignes.",
    icon: ArrowUpRight,
  },
];

export default function NotFound() {
  return (
    <>
      <SiteBackdrop />
      <Header />
      <main id="contenu" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden text-white">
        <TechBackdrop variant="network" seed={131} stars={46} />
        <div className="absolute left-1/2 top-24 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="shell flex flex-1 flex-col justify-center pb-16 pt-36 sm:pt-40">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-accent-400">
                <SearchX aria-hidden="true" className="h-4 w-4" />
                Erreur 404 — Page introuvable
              </p>
              <h1 className="mt-6 font-display text-[2.5rem] font-semibold leading-[1.03] tracking-[-0.04em] sm:text-6xl lg:text-[4.4rem]">
                Cette page a pris{" "}
                <span className="text-gradient-warm">un autre chemin.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-200 sm:text-lg">
                L’adresse que vous avez suivie n’existe pas, a été déplacée ou contient une faute
                de frappe. Pas d’inquiétude : tout le reste du site est à portée de clic.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-accent-500 px-7 text-[0.94rem] font-semibold text-navy-950 shadow-[0_14px_34px_-14px_rgba(242,147,58,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-400"
                >
                  <Home aria-hidden="true" className="h-4 w-4" />
                  Retour à l’accueil
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.045] px-7 text-[0.94rem] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.09]"
                >
                  Signaler un problème
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p
                aria-hidden="true"
                className="select-none text-center font-display text-[9rem] font-bold leading-none tracking-[-0.07em] text-outline-dark sm:text-[12rem] lg:text-[11rem] xl:text-[13rem]"
              >
                404
              </p>
              <div aria-hidden="true" className="mx-auto mt-2 h-px w-40 bg-gradient-to-r from-transparent via-accent-500/70 to-transparent" />
              <p className="mt-4 text-center font-mono text-[0.64rem] uppercase tracking-[0.24em] text-white/40">
                Perdu dans le réseau ?
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-white/10 pt-9">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-white/40">
              Pistes pour retrouver votre chemin
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {suggestions.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/35 hover:bg-white/[0.07]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-300 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-navy-950">
                      <ItemIcon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1rem] font-semibold tracking-[-0.02em] text-white">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[0.82rem] leading-snug text-white/50">
                        {item.description}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-400"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
