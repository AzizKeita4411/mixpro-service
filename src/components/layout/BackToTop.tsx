"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className="inline-flex items-center gap-2 rounded-full border border-white/12 px-3.5 py-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/55 transition-colors hover:border-accent-500/50 hover:text-white"
      aria-label="Revenir en haut de la page"
    >
      <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
      Haut de page
    </button>
  );
}
