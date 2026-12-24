"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Menu, MessageCircle, X } from "lucide-react";
import { footerNavigation, navigation, siteConfig } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { cn, getWhatsAppUrl, isConfigured } from "@/lib/utils";

function normalizePath(path: string | null) {
  if (!path) return "/";
  const clean = path.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

function isActivePath(current: string, href: string) {
  if (href === "/") return current === "/";
  return current === href || current.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const current = normalizePath(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-navy-900/10 bg-white/85 shadow-[0_12px_40px_-24px_rgba(20,33,61,0.28)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-[76px] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="MIXPRO-SERVICE — Retour à l’accueil"
          className="relative z-50 rounded-xl"
          onClick={closeMenu}
        >
          <Logo tone="light" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 xl:flex">
          {navigation.map((item) => {
            const active = isActivePath(current, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[0.875rem] font-medium transition-colors duration-300",
                  active ? "text-navy-900" : "text-navy-700 hover:text-navy-950",
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 -bottom-[3px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-accent-500 to-transparent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Button
            href="/contact"
            size="sm"
            icon={<ArrowUpRight className="h-4 w-4" />}
            iconMotion="diag"
            className="px-5"
          >
            Discutons de votre projet
          </Button>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((value) => !value)}
          className="relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-900/15 bg-white/70 text-navy-900 backdrop-blur transition-colors hover:border-navy-900/35 hover:bg-white xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </header>

      {/* Le panneau mobile est un frère de <header> : le backdrop-filter de l’en-tête
          créerait sinon un bloc conteneur qui réduirait ce panneau fixe à une hauteur nulle. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto overscroll-contain bg-white xl:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-blueprint-dark opacity-60" />
              <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-accent-500/10 blur-[100px]" />
              <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#2E6FE3]/10 blur-[110px]" />
            </div>

            <div className="shell relative flex min-h-full flex-col py-8">
              <nav aria-label="Navigation mobile">
                <ul className="flex flex-col">
                  {footerNavigation.map((item, index) => {
                    const active = isActivePath(current, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: reduceMotion ? 0 : 0.05 + index * 0.045,
                          duration: 0.4,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="border-b border-navy-900/10"
                      >
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-center justify-between gap-4 py-4"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="font-mono text-[0.65rem] tracking-[0.2em] text-accent-500">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={cn(
                                "font-display text-[1.65rem] font-medium leading-tight tracking-[-0.03em] transition-colors sm:text-3xl",
                                active ? "text-accent-600" : "text-navy-900 group-hover:text-accent-600",
                              )}
                            >
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-5 w-5 text-navy-900/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600"
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : 0.42, duration: 0.4 }}
                className="mt-8 flex flex-col gap-3 pb-6 sm:flex-row sm:flex-wrap"
              >
                <Button
                  href="/contact"
                  size="lg"
                  onClick={closeMenu}
                  icon={<ArrowUpRight className="h-4 w-4" />}
                  iconMotion="diag"
                  className="w-full sm:w-auto"
                >
                  Discutons de votre projet
                </Button>
                {isConfigured(siteConfig.contact.whatsapp) ? (
                  <Button
                    href={getWhatsAppUrl(
                      siteConfig.contact.whatsapp,
                      "Bonjour MIXPRO-SERVICE, je souhaite échanger sur un projet.",
                    )}
                    variant="secondary"
                    size="lg"
                    onClick={closeMenu}
                    icon={<MessageCircle className="h-4 w-4" />}
                    iconMotion="none"
                    className="w-full sm:w-auto"
                  >
                    WhatsApp
                  </Button>
                ) : null}
              </motion.div>

              <div className="mt-auto flex flex-col gap-2 border-t border-navy-900/10 pt-5 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-navy-950"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 text-accent-600" />
                  {siteConfig.contact.email}
                </a>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-navy-900/40">
                  {siteConfig.slogan}
                </span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
