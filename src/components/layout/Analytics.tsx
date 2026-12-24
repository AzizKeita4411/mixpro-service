"use client";

import Script from "next/script";
import { siteConfig } from "@/content/site";

/**
 * Mesure d’audience respectueuse de la vie privée.
 * Aucun script n’est chargé tant qu’aucun domaine Plausible n’est configuré.
 */
export function Analytics() {
  const domain = siteConfig.analytics.plausibleDomain;
  if (!domain) return null;

  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
