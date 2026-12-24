#!/usr/bin/env node
/**
 * Serveur statique minimal pour prévisualiser le dossier `out/`
 * généré par `npm run build` — équivalent local de Cloudflare Pages.
 *   npm run preview            → http://localhost:4173
 *   PORT=8080 npm run preview  → port personnalisé
 */
import { createServer } from "node:http";
import { stat, readFile } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../out", import.meta.url)));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".pdf": "application/pdf",
  ".map": "application/json; charset=utf-8",
};

function resolveSafe(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const target = normalize(join(root, decoded));
  if (target !== root && !target.startsWith(root + sep)) return null;
  return target;
}

async function findFile(pathname) {
  const direct = resolveSafe(pathname);
  if (!direct) return null;
  const candidates = [];
  if (pathname.endsWith("/")) {
    candidates.push(join(direct, "index.html"));
  } else {
    candidates.push(direct);
    candidates.push(join(direct, "index.html"));
    candidates.push(`${direct}.html`);
  }
  for (const candidate of candidates) {
    try {
      const info = await stat(candidate);
      if (info.isFile()) return { file: candidate, stat: info };
    } catch {
      /* essayer le candidat suivant */
    }
  }
  return null;
}

const server = createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    let pathname = requestUrl.pathname;

    const found = await findFile(pathname);

    if (!found) {
      // Not found → page 404 statique si disponible
      const notFound = await findFile("/404.html");
      if (notFound) {
        const body = await readFile(notFound.file);
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        res.end(body);
        return;
      }
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 — Page introuvable");
      return;
    }

    // Redirection vers la version avec slash final (cohérent avec trailingSlash: true)
    if (!pathname.endsWith("/") && !extname(found.file)) {
      res.writeHead(308, { Location: `${pathname}/${requestUrl.search}` });
      res.end();
      return;
    }

    const type = mime[extname(found.file).toLowerCase()] || "application/octet-stream";
    const body = await readFile(found.file);
    const isHtml = type.startsWith("text/html");
    const immutable = /\/_next\/static\//.test(found.file);

    res.writeHead(200, {
      "Content-Type": type,
      "Content-Length": body.length,
      "Cache-Control": immutable
        ? "public, max-age=31536000, immutable"
        : isHtml
          ? "no-cache"
          : "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    });
    if (req.method === "HEAD") {
      res.end();
    } else {
      res.end(body);
    }
  } catch (error) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`Erreur serveur : ${error instanceof Error ? error.message : "inconnue"}`);
  }
});

server.listen(port, host, () => {
  console.log(`\n  MIXPRO-SERVICE — prévisualisation du site statique`);
  console.log(`  ▸ http://localhost:${port}\n`);
  console.log(`  Dossier servi : ${root}\n`);
});
