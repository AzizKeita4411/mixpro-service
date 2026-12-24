#!/usr/bin/env node
/**
 * Correctif Windows pour l’export statique de Next.js 16.
 *
 * Lors du préchargement des liens, le routeur client demande des fichiers
 * plats de la forme `__next.<segment>.<route>.__PAGE__.txt`. Sur Windows,
 * Next écrit ces fichiers dans des sous-dossiers (`__next.<segment>/<route>/__PAGE__.txt`)
 * à cause des séparateurs `\` renvoyés par `path.relative`. Ce script les
 * remet à plat après le build pour que la prévisualisation locale se comporte
 * comme un déploiement Linux (Cloudflare Pages, Netlify, VPS Nginx…), où les
 * fichiers sont déjà nommés correctement. Sans effet (no-op) sur Linux/macOS.
 */
import { copyFile, readdir, rename, rm } from "node:fs/promises";
import { join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = resolve(fileURLToPath(new URL("../out", import.meta.url)));

/** Dossiers `__next.*` créés par erreur (chemins non aplatis). */
const nestedSegments = [];

async function findNested(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const child = join(dir, entry.name);
    if (entry.name.startsWith("__next.") && !entry.name.endsWith(".txt")) {
      nestedSegments.push({ parent: dir, dir: child, name: entry.name });
    }
    await findNested(child);
  }
}

async function collectFiles(dir, files) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const child = join(dir, entry.name);
    if (entry.isDirectory()) await collectFiles(child, files);
    else files.push(child);
  }
}

await findNested(outDir);

let moved = 0;
for (const { parent, dir, name } of nestedSegments) {
  const files = [];
  await collectFiles(dir, files);
  for (const file of files) {
    const relative = file.slice(dir.length + 1);
    // `__next.X/a/b.txt` → `__next.X.a.b.txt`
    const target = join(parent, `${name}.${relative.split(sep).join(".")}`);
    try {
      await rename(file, target);
    } catch {
      await copyFile(file, target);
    }
    moved += 1;
  }
  await rm(dir, { recursive: true, force: true });
}

if (nestedSegments.length > 0) {
  console.log(
    `  Export statique : ${moved} payload(s) de préchargement aplati(s) (correctif Windows).`,
  );
}
