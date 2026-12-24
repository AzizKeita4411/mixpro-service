"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Check,
  Cpu,
  Globe,
  Layers,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

const DESIGN_SIZE = 600;

/**
 * Composition visuelle du hero : un écosystème technologique illustratif
 * (éditeur de code, assistant IA, topologie réseau, applications).
 * Purement décoratif — aria-hidden — et respectueux de prefers-reduced-motion.
 */
export function EcosystemVisual() {
  const outerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const element = outerRef.current;
    if (!element) return;
    const update = () => {
      const width = element.clientWidth;
      if (width > 0) setScale(Math.min(1, width / DESIGN_SIZE));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 18, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 55, damping: 18, mass: 0.7 });

  const codeX = useTransform(sx, [-0.5, 0.5], [8, -8]);
  const codeY = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const aiX = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const aiY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const netX = useTransform(sx, [-0.5, 0.5], [16, -16]);
  const netY = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const appX = useTransform(sx, [-0.5, 0.5], [-22, 22]);
  const appY = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const chipX = useTransform(sx, [-0.5, 0.5], [12, -12]);
  const chipY = useTransform(sy, [-0.5, 0.5], [-8, 8]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const bounds = outerRef.current?.getBoundingClientRect();
    if (!bounds) return;
    px.set((event.clientX - bounds.left) / bounds.width - 0.5);
    py.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={outerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto aspect-square w-full max-w-[600px]"
      aria-hidden="true"
    >
      {/* Halo lumineux */}
      <div className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_50%_48%,rgba(242,147,58,0.30),rgba(46,111,227,0.14)_46%,transparent_72%)] blur-2xl" />

      {/* Scène à taille fixe, mise à l’échelle selon la largeur disponible */}
      <div
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px]"
        style={{
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Anneaux orbitaux */}
        <svg
          viewBox="0 0 600 600"
          className="anim-spin-slow absolute inset-0 h-full w-full"
          fill="none"
        >
          <circle cx="300" cy="300" r="284" stroke="rgba(255,255,255,0.07)" strokeWidth="1" strokeDasharray="2 10" />
          <circle cx="300" cy="300" r="238" stroke="rgba(242,147,58,0.22)" strokeWidth="1" />
          <path d="M300 62 A238 238 0 0 1 486 146" stroke="rgba(242,147,58,0.65)" strokeWidth="1.5" strokeLinecap="round" />
          <g stroke="rgba(255,255,255,0.18)" strokeWidth="1">
            {Array.from({ length: 48 }).map((_, index) => {
              const angle = (index * Math.PI * 2) / 48;
              const inner = index % 4 === 0 ? 272 : 278;
              const outer = 284;
              return (
                <line
                  key={index}
                  x1={300 + Math.cos(angle) * inner}
                  y1={300 + Math.sin(angle) * inner}
                  x2={300 + Math.cos(angle) * outer}
                  y2={300 + Math.sin(angle) * outer}
                />
              );
            })}
          </g>
          <circle cx="300" cy="62" r="3.5" fill="#F2933A" />
        </svg>

        <svg
          viewBox="0 0 600 600"
          className="anim-spin-slower absolute inset-0 h-full w-full"
          fill="none"
        >
          <circle cx="300" cy="300" r="192" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <path d="M108 300 A192 192 0 0 1 192 133" stroke="rgba(127,209,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="108" cy="300" r="3" fill="#7FD1FF" />
        </svg>

        {/* Libellé orbital */}
        <div className="absolute left-1/2 top-[2px] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.28em] text-white/40">
          <span className="h-1 w-1 rounded-full bg-accent-500" />
          Écosystème technologique
          <span className="h-1 w-1 rounded-full bg-accent-500" />
        </div>

        {/* Fenêtre de code */}
        <motion.div
          style={{ x: codeX, y: codeY }}
          className="absolute left-[22px] top-[92px] z-20 w-[488px]"
        >
          <div className="overflow-hidden rounded-[22px] border border-white/[0.12] bg-navy-900/90 shadow-[0_50px_90px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            {/* Barre de titre */}
            <div className="flex h-[42px] items-center justify-between border-b border-white/[0.08] bg-white/[0.03] px-4">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B5E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F7C14B]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#4ADE80]" />
                </div>
                <div className="flex h-[42px] items-center gap-2 border-b-2 border-accent-500 px-2 font-mono text-[10.5px] text-white/85">
                  <span className="text-[#7FD1FF]">TS</span>
                  ecosystem.ts
                </div>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                mixpro / core
              </span>
            </div>

            {/* Code */}
            <div className="px-4 py-3.5 font-mono text-[10.8px] leading-[19px] text-slate-200">
              <CodeLine number={1}>
                <span className="text-[#C792EA]">import</span> {"{ "}
                <span className="text-white">createEcosystem</span>
                {" }"} <span className="text-[#C792EA]">from</span>{" "}
                <span className="text-[#F8B06C]">&quot;@mixpro/core&quot;</span>;
              </CodeLine>
              <CodeLine number={2}>&nbsp;</CodeLine>
              <CodeLine number={3}>
                <span className="text-[#C792EA]">const</span>{" "}
                <span className="text-[#7FD1FF]">ecosystem</span> ={" "}
                <span className="text-[#82AAFF]">createEcosystem</span>({"{"}
              </CodeLine>
              <CodeLine number={4} indent={1}>
                <span className="text-[#A5E075]">web</span>:{" "}
                <span className="text-[#82AAFF]">stack</span>(
                <span className="text-[#F8B06C]">&quot;Next.js&quot;</span>,{" "}
                <span className="text-[#F8B06C]">&quot;TypeScript&quot;</span>),
              </CodeLine>
              <CodeLine number={5} indent={1}>
                <span className="text-[#A5E075]">ai</span>:{" "}
                <span className="text-[#82AAFF]">agent</span>({"{"}{" "}
                <span className="text-[#A5E075]">automation</span>:{" "}
                <span className="text-[#F78C6C]">true</span> {"}"}),
              </CodeLine>
              <CodeLine number={6} indent={1}>
                <span className="text-[#A5E075]">network</span>:{" "}
                <span className="text-[#82AAFF]">mesh</span>({"{"}{" "}
                <span className="text-[#A5E075]">encrypted</span>:{" "}
                <span className="text-[#F78C6C]">true</span> {"}"}),
              </CodeLine>
              <CodeLine number={7} indent={1}>
                <span className="text-[#A5E075]">apps</span>: [
                <span className="text-[#F8B06C]">&quot;web&quot;</span>,{" "}
                <span className="text-[#F8B06C]">&quot;mobile&quot;</span>,{" "}
                <span className="text-[#F8B06C]">&quot;saas&quot;</span>],
              </CodeLine>
              <CodeLine number={8}>{"});"}</CodeLine>
              <CodeLine number={9}>&nbsp;</CodeLine>
              <CodeLine number={10}>
                <span className="text-[#C792EA]">await</span> ecosystem.
                <span className="text-[#82AAFF]">launch</span>(project);
              </CodeLine>
              <CodeLine number={11}>
                <span className="text-[#5B6B85]">{"// → votre vision, livrée."}</span>
                <span className="anim-blink ml-1 inline-block h-[11px] w-[6px] translate-y-[1px] bg-accent-500" />
              </CodeLine>
            </div>

            {/* Barre d’état */}
            <div className="flex h-[32px] items-center justify-between border-t border-white/[0.08] bg-white/[0.02] px-4 font-mono text-[9px] text-white/40">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                build · prêt
              </span>
              <span>TypeScript · UTF-8</span>
            </div>
          </div>
        </motion.div>

        {/* Puce déploiement */}
        <motion.div
          style={{ x: chipX, y: chipY }}
          className="absolute left-[6px] top-[48px] z-30"
        >
          <div className="anim-float flex items-center gap-2 rounded-full border border-white/[0.14] bg-navy-850/90 py-1.5 pl-1.5 pr-3.5 shadow-[0_18px_36px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
              <Check className="h-3 w-3" strokeWidth={2.4} />
            </span>
            <span className="text-[10.5px] font-medium text-white/85">Déploiement réussi</span>
          </div>
        </motion.div>

        {/* Carte Assistant IA */}
        <motion.div
          style={{ x: aiX, y: aiY }}
          className="absolute right-[-6px] top-[6px] z-30 w-[256px]"
        >
          <div className="anim-float rounded-[20px] border border-white/[0.14] bg-navy-850/90 p-3.5 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-500 text-navy-950 shadow-[0_8px_18px_-6px_rgba(242,147,58,0.8)]">
                  <Sparkles className="h-4 w-4" strokeWidth={2} />
                </span>
                <span>
                  <span className="block text-[12px] font-semibold leading-tight text-white">
                    Assistant IA
                  </span>
                  <span className="block font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/40">
                    Automatisation
                  </span>
                </span>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 anim-pulse-soft" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Actif
              </span>
            </div>

            <div className="mt-3 space-y-2">
              <p className="ml-auto w-fit max-w-[190px] rounded-2xl rounded-br-md bg-white/[0.08] px-3 py-2 text-[10.5px] leading-snug text-white/85">
                Automatiser le suivi des commandes ?
              </p>
              <div className="flex w-fit items-center gap-2.5 rounded-2xl rounded-bl-md border border-accent-500/25 bg-accent-500/[0.08] px-3 py-2.5">
                <span className="flex h-6 items-end gap-[3px]" aria-hidden="true">
                  {[0.9, 0.5, 1.1, 0.7, 1.3].map((delay, index) => (
                    <span
                      key={index}
                      className="eq-bar block h-3.5 w-[3px] rounded-full bg-accent-400"
                      style={{ animationDelay: `${delay}s` }}
                    />
                  ))}
                </span>
                <span className="text-[10.5px] text-white/80">
                  Analyse du processus
                  <span className="ml-0.5 inline-flex gap-0.5">
                    <span className="anim-pulse-soft">.</span>
                    <span className="anim-pulse-soft [animation-delay:0.2s]">.</span>
                    <span className="anim-pulse-soft [animation-delay:0.4s]">.</span>
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/40">
              <span>Écouter</span>
              <span className="h-px flex-1 mx-2 bg-gradient-to-r from-white/10 via-accent-500/50 to-white/10" />
              <span className="text-accent-400">Analyser</span>
              <span className="h-px flex-1 mx-2 bg-gradient-to-r from-white/10 via-accent-500/50 to-white/10" />
              <span>Exécuter</span>
            </div>
          </div>
        </motion.div>

        {/* Carte Réseau */}
        <motion.div
          style={{ x: netX, y: netY }}
          className="absolute bottom-[18px] left-[-8px] z-30 w-[272px]"
        >
          <div className="anim-float-delayed rounded-[20px] border border-white/[0.14] bg-navy-850/90 p-3.5 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#7FD1FF]/25 bg-[#7FD1FF]/10 text-[#7FD1FF]">
                  <Network className="h-4 w-4" strokeWidth={1.9} />
                </span>
                <span>
                  <span className="block text-[12px] font-semibold leading-tight text-white">
                    Réseau &amp; infrastructure
                  </span>
                  <span className="block font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/40">
                    Topologie supervisée
                  </span>
                </span>
              </div>
              <span className="h-2 w-2 rounded-full bg-[#7FD1FF] shadow-[0_0_10px_2px_rgba(127,209,255,0.55)]" />
            </div>

            <svg viewBox="0 0 242 96" className="mt-2.5 h-[96px] w-full" fill="none">
              <defs>
                <pattern id="netDots" width="12" height="12" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.12)" />
                </pattern>
              </defs>
              <rect x="0" y="0" width="242" height="96" rx="10" fill="url(#netDots)" />
              {/* Liens */}
              <g stroke="rgba(127,209,255,0.32)" strokeWidth="1.2">
                <path d="M121 48 L38 20" />
                <path d="M121 48 L204 22" />
                <path d="M121 48 L44 78" />
                <path d="M121 48 L198 76" />
                <path d="M121 48 L121 9" />
                <path d="M38 20 L121 9" strokeOpacity="0.5" />
                <path d="M204 22 L198 76" strokeOpacity="0.5" />
              </g>
              <g stroke="#F2933A" strokeWidth="1.4" className="anim-dash">
                <path d="M121 48 L38 20" />
                <path d="M121 48 L198 76" />
                <path d="M121 48 L121 9" />
              </g>
              {/* Nœuds */}
              {[
                { cx: 38, cy: 20, r: 5, color: "#7FD1FF" },
                { cx: 204, cy: 22, r: 5, color: "#7FD1FF" },
                { cx: 44, cy: 78, r: 4.5, color: "#FFFFFF" },
                { cx: 198, cy: 76, r: 5, color: "#F2933A" },
                { cx: 121, cy: 9, r: 4, color: "#FFFFFF" },
              ].map((node, index) => (
                <g key={index}>
                  <circle cx={node.cx} cy={node.cy} r={node.r + 4} fill={node.color} fillOpacity="0.14" />
                  <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.color} />
                </g>
              ))}
              {/* Hub central */}
              <circle cx="121" cy="48" r="22" fill="#0B1428" stroke="rgba(127,209,255,0.45)" strokeWidth="1.4" />
              <circle cx="121" cy="48" r="29" stroke="rgba(127,209,255,0.16)" strokeWidth="1" strokeDasharray="3 5" />
              <path
                d="M113 48a8 8 0 0 1 16 0v5.5h-16z"
                fill="none"
                stroke="#F2933A"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path d="M117.5 48v-2.5a3.5 3.5 0 0 1 7 0V48" stroke="#F2933A" strokeWidth="1.8" strokeLinecap="round" />
            </svg>

            <div className="mt-1 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/40">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Nœuds connectés
              </span>
              <span className="flex items-center gap-1.5 text-[#9BD9FF]">
                <ShieldCheck className="h-3 w-3" />
                Chiffré
              </span>
            </div>
          </div>
        </motion.div>

        {/* Carte Applications */}
        <motion.div
          style={{ x: appX, y: appY }}
          className="absolute bottom-[34px] right-[-8px] z-20 w-[218px]"
        >
          <div className="anim-float rounded-[20px] border border-white/[0.14] bg-navy-850/90 p-3.5 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl [animation-delay:-1.2s]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[12px] font-semibold text-white">
                <Layers className="h-4 w-4 text-accent-400" strokeWidth={1.9} />
                Applications
              </span>
              <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/35">
                Produits
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {[
                { label: "Web", icon: Globe, tint: "text-[#7FD1FF]" },
                { label: "Mobile", icon: Smartphone, tint: "text-accent-400" },
                { label: "SaaS", icon: Layers, tint: "text-[#A5E075]" },
                { label: "IA", icon: Cpu, tint: "text-[#C792EA]" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-2.5 py-2"
                >
                  <item.icon className={`h-3.5 w-3.5 ${item.tint}`} strokeWidth={1.9} />
                  <span className="text-[10.5px] font-medium text-white/80">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Puce sécurité */}
        <motion.div
          style={{ x: chipX, y: chipY }}
          className="absolute bottom-[2px] left-1/2 z-30 -translate-x-1/2"
        >
          <div className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.1] bg-navy-900/80 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/50 backdrop-blur-md">
            <ShieldCheck className="h-3 w-3 text-accent-400" />
            Sécurité intégrée dès la conception
          </div>
        </motion.div>

        {/* Croix décoratives */}
        <span className="absolute left-[268px] top-[452px] font-mono text-[14px] leading-none text-white/20">+</span>
        <span className="absolute right-[22px] top-[176px] font-mono text-[14px] leading-none text-white/20">+</span>
        <span className="absolute left-[36px] top-[428px] font-mono text-[14px] leading-none text-accent-500/50">+</span>
      </div>
    </div>
  );
}

function CodeLine({
  number,
  indent = 0,
  children,
}: {
  number: number;
  indent?: number;
  children: React.ReactNode;
}) {
  return (
    <div className="flex whitespace-pre">
      <span className="w-[26px] shrink-0 select-none text-right text-[#3E4C66]">{number}</span>
      <span className="ml-3.5" style={{ paddingLeft: `${indent * 16}px` }}>
        {children}
      </span>
    </div>
  );
}
