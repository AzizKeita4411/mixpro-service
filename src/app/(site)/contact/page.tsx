import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { getWhatsAppUrl, isConfigured } from "@/lib/utils";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { TechBackdrop } from "@/components/ui/TechBackdrop";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = buildMetadata({
  title: "Contact — Parlons de votre projet technologique",
  description:
    "Contactez MIXPRO-SERVICE : décrivez votre projet (site web, application, logiciel, IA, automatisation, conseil, réseaux, cybersécurité ou formation) et échangeons sur la meilleure façon d’avancer.",
  path: "/contact/",
  keywords: [
    "contact MIXPRO-SERVICE",
    "devis projet numérique",
    "développement web",
    "application mobile",
    "conseil informatique",
    "transformation numérique",
  ],
});

const nextSteps = [
  {
    number: "01",
    title: "Vous décrivez votre besoin",
    text: "Quelques lignes suffisent pour commencer : votre activité, le problème à résoudre et ce que vous aimeriez obtenir.",
  },
  {
    number: "02",
    title: "Nous étudions votre demande",
    text: "Nous prenons le temps de comprendre le contexte, de reformuler votre besoin et de préparer les questions utiles.",
  },
  {
    number: "03",
    title: "Nous échangeons et cadrons la suite",
    text: "Si le sujet le mérite, nous convenons d’un échange plus approfondi et, le cas échéant, d’une proposition écrite claire.",
  },
];

const contactFaq = [
  {
    question: "Je n’ai pas encore de cahier des charges. Puis-je vous écrire ?",
    answer:
      "Bien sûr. La plupart des projets démarrent par une idée ou un problème concret, pas par un document technique. Décrivez simplement votre situation : nous vous aiderons à clarifier les besoins et à transformer votre idée en périmètre réalisable.",
  },
  {
    question: "Quelles informations ne faut-il pas transmettre via ce formulaire ?",
    answer:
      "Ne saisissez jamais de données sensibles : mots de passe, identifiants confidentiels, coordonnées bancaires, données de santé ou informations personnelles de tiers. Le formulaire sert uniquement à décrire votre besoin et à permettre à l’équipe de vous recontacter.",
  },
  {
    question: "Que se passe-t-il après l’envoi de ma demande ?",
    answer:
      "Votre message est transmis à l’équipe MIXPRO-SERVICE par le canal configuré (service de formulaire, WhatsApp ou votre messagerie selon les cas). Nous l’étudions puis revenons vers vous pour préciser votre besoin ou vous proposer un échange.",
  },
];

function ContactFormFallback() {
  return (
    <div
      aria-hidden="true"
      className="min-h-[620px] animate-pulse rounded-[30px] border border-navy-900/10 bg-white/70 p-6 shadow-lift backdrop-blur-md sm:p-8 lg:p-10"
    >
      <div className="h-4 w-40 rounded-full bg-navy-900/[0.08]" />
      <div className="mt-5 h-8 w-72 max-w-full rounded-full bg-navy-900/[0.08]" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index}>
            <div className="h-3.5 w-24 rounded-full bg-navy-900/[0.08]" />
            <div className="mt-2.5 h-12 rounded-xl bg-navy-900/[0.05]" />
          </div>
        ))}
      </div>
      <div className="mt-5 h-12 rounded-xl bg-navy-900/[0.05]" />
      <div className="mt-5 h-36 rounded-xl bg-navy-900/[0.05]" />
    </div>
  );
}

export default function ContactPage() {
  const { email, phone, whatsapp, address } = siteConfig.contact;
  const hasWhatsApp = isConfigured(whatsapp);
  const hasPhone = isConfigured(phone);
  const hasAddress = isConfigured(address);
  const whatsappUrl = hasWhatsApp
    ? getWhatsAppUrl(
        whatsapp,
        "Bonjour MIXPRO-SERVICE, je souhaite échanger sur un projet technologique.",
      )
    : undefined;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Un projet en tête ?{" "}
            <span className="text-gradient-warm">Parlons-en simplement.</span>
          </>
        }
        description="Décrivez votre besoin en quelques lignes : nous vous répondrons avec une première lecture claire et les prochaines étapes. Pas de discours commercial, pas de jargon inutile."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
        backdrop="network"
        backdropSeed={83}
      >
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-[0.82rem] font-semibold text-emerald-700 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-500/20"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Écrire sur WhatsApp
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full border border-navy-900/12 bg-white/70 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-navy-700">
            <ShieldCheck aria-hidden="true" className="h-4 w-4 text-accent-700" />
            Vos informations restent confidentielles
          </span>
        )}
      </PageHero>

      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <TechBackdrop variant="orbit" seed={85} stars={24} />
        <div className="shell relative grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Colonne latérale : coordonnées & déroulé */}
          <div className="space-y-5 lg:col-span-4">
            {/* Coordonnées directes */}
            <Reveal>
              <div className="relative isolate overflow-hidden rounded-[30px] border border-accent-500/25 bg-[#eef3fb] p-6 text-navy-900 sm:p-7">
                <TechBackdrop variant="network" seed={87} stars={16} glow="warm" />
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-accent-700">
                  Nous joindre directement
                </p>
                <h2 className="mt-3 font-display text-[1.45rem] font-semibold leading-snug tracking-[-0.025em]">
                  Vous préférez écrire sans passer par le formulaire ?
                </h2>

                <ul className="mt-6 space-y-3">
                  <li>
                    <a
                      href={`mailto:${email}`}
                      className="group flex items-center gap-3.5 rounded-2xl border border-navy-900/10 bg-white/80 p-4 transition-all duration-300 hover:border-accent-500/40 hover:bg-white"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500 text-navy-950">
                        <Mail aria-hidden="true" className="h-4.5 w-4.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ink-soft">
                          E-mail
                        </span>
                        <span className="mt-0.5 block break-all text-[0.92rem] font-medium text-navy-900">
                          {email}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-navy-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600"
                      />
                    </a>
                  </li>

                  {whatsappUrl ? (
                    <li>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3.5 rounded-2xl border border-navy-900/10 bg-white/80 p-4 transition-all duration-300 hover:border-emerald-500/40 hover:bg-white"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                          <MessageCircle aria-hidden="true" className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ink-soft">
                            WhatsApp
                          </span>
                          <span className="mt-0.5 block text-[0.92rem] font-medium text-navy-900">
                            Discuter de vive voix
                          </span>
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-navy-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-600"
                        />
                      </a>
                    </li>
                  ) : null}

                  {hasPhone ? (
                    <li>
                      <a
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="group flex items-center gap-3.5 rounded-2xl border border-navy-900/10 bg-white/80 p-4 transition-all duration-300 hover:border-accent-500/40 hover:bg-white"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-700">
                          <Phone aria-hidden="true" className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ink-soft">
                            Téléphone
                          </span>
                          <span className="mt-0.5 block text-[0.92rem] font-medium text-navy-900">
                            {phone}
                          </span>
                        </span>
                      </a>
                    </li>
                  ) : null}

                  {hasAddress ? (
                    <li className="flex items-center gap-3.5 rounded-2xl border border-navy-900/10 bg-white/80 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-700">
                        <MapPin aria-hidden="true" className="h-4.5 w-4.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ink-soft">
                          Adresse
                        </span>
                        <span className="mt-0.5 block text-[0.92rem] font-medium text-navy-900">
                          {address}
                        </span>
                      </span>
                    </li>
                  ) : null}
                </ul>

                <p className="mt-5 text-[0.8rem] leading-relaxed text-ink-soft">
                  Les autres canaux (téléphone, WhatsApp, adresse) s’affichent ici dès qu’ils sont
                  configurés par MIXPRO-SERVICE.
                </p>
              </div>
            </Reveal>

            {/* Déroulé */}
            <Reveal delay={0.08}>
              <div className="glass-card rounded-[30px] p-6 sm:p-7">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-accent-700">
                  Ce qui se passe ensuite
                </p>
                <ol className="mt-5 space-y-5">
                  {nextSteps.map((step) => (
                    <li key={step.number} className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 font-mono text-[0.64rem] font-semibold text-accent-700">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-display text-[1rem] font-semibold leading-snug tracking-[-0.015em] text-navy-900">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[0.88rem] leading-relaxed text-ink-soft">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            {/* Aide au choix */}
            <Reveal delay={0.14}>
              <div className="glass-card rounded-[30px] p-6 sm:p-7">
                <p className="font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-navy-900">
                  Vous hésitez sur le service à choisir ?
                </p>
                <p className="mt-2 text-[0.89rem] leading-relaxed text-ink-soft">
                  Parcourez nos dix domaines d’expertise ou choisissez « Autre besoin » dans le
                  formulaire : nous vous orienterons.
                </p>
                <Link
                  href="/expertises"
                  className="link-underline mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-accent-700"
                >
                  Voir nos expertises
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-8">
            <Reveal delay={0.06}>
              <Suspense fallback={<ContactFormFallback />}>
                <ContactForm />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ contact */}
      <section className="relative isolate overflow-hidden border-t border-navy-900/10 bg-mist/45 py-16 backdrop-blur-[2px] sm:py-20 lg:py-24">
        <TechBackdrop variant="circuit" seed={89} stars={22} />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent-700">Avant de nous écrire</p>
            <h2 className="mt-5 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.035em] text-navy-900 sm:text-[2.3rem]">
              Vos questions les plus fréquentes.
            </h2>
            <p className="mt-4 text-[0.96rem] leading-relaxed text-ink-soft">
              Vous ne trouvez pas votre réponse ? Le formulaire est là pour ça — une question
              simple mérite une réponse simple.
            </p>
            <ul className="mt-7 space-y-2.5 text-[0.9rem] text-navy-800">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-accent-600" />
                Aucune information sensible demandée
              </li>
              <li className="flex items-center gap-2.5">
                <Clock aria-hidden="true" className="h-4 w-4 text-accent-600" />
                Réponse par e-mail, WhatsApp ou téléphone selon votre préférence
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck aria-hidden="true" className="h-4 w-4 text-accent-600" />
                Données utilisées uniquement pour vous répondre
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Accordion items={contactFaq} />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact — MIXPRO-SERVICE",
          url: absoluteUrl("/contact/"),
          inLanguage: "fr-FR",
          about: { "@id": `${siteConfig.url}/#organization` },
          mainEntity: {
            "@type": "Organization",
            "@id": `${siteConfig.url}/#organization`,
            name: siteConfig.name,
            email,
            ...(hasPhone ? { telephone: phone } : {}),
          },
        }}
      />
    </>
  );
}
