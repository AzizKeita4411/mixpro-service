import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/layout/Analytics";
import { SiteBackdrop } from "@/components/ui/TechBackdrop";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteBackdrop />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent-500 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-navy-950 focus:shadow-lg"
      >
        Aller au contenu principal
      </a>
      <Header />
      <main id="contenu" className="min-h-screen">
        {children}
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
