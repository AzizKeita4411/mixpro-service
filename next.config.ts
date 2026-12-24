import type { NextConfig } from "next";

/**
 * Site vitrine 100 % statique : aucune base de données, aucune API,
 * aucun espace d’administration. Le dossier `out/` généré par
 * `npm run build` peut être déployé sur Cloudflare Pages, Netlify,
 * un VPS (Nginx) ou tout hébergement de fichiers statiques.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
