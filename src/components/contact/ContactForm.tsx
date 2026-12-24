"use client";

import { useCallback, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams, type ReadonlyURLSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Lock,
  MessageCircle,
  RotateCcw,
  Send,
} from "lucide-react";
import { siteConfig } from "@/content/site";
import { expertises } from "@/content/expertises";
import { sectors } from "@/content/sectors";
import { academyPrograms } from "@/content/academy";
import {
  cn,
  getMailtoUrl,
  getWhatsAppUrl,
  isConfigured,
  safeExternalUrl,
} from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/* ─────────────────────────── Types & constantes ─────────────────────────── */

type FormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "submitting" | "success" | "whatsapp" | "email" | "error";

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
  consent: false,
};

const serviceOptions = [
  ...expertises.map((expertise) => ({ value: expertise.slug, label: expertise.title })),
  { value: "academy", label: "MixPro Academy — Formation" },
  { value: "autre", label: "Autre besoin / Je ne sais pas encore" },
];

const MESSAGE_MIN = 20;

const fieldBase =
  "w-full rounded-xl border bg-white px-4 text-[0.95rem] text-navy-900 shadow-none backdrop-blur-sm transition-all duration-200 placeholder:text-navy-400 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-navy-50 disabled:opacity-70";

function fieldClass(hasError: boolean, ...extra: Array<string | false | undefined>) {
  return cn(
    fieldBase,
    hasError
      ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/15"
      : "border-navy-900/15 hover:border-navy-900/30 focus:border-accent-500 focus:ring-accent-500/15",
    ...extra,
  );
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Indiquez votre nom complet (2 caractères minimum).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Saisissez une adresse e-mail valide (ex. nom@entreprise.com).";
  }

  if (values.phone.trim() && !/^[+0-9().\s-]{6,20}$/.test(values.phone.trim())) {
    errors.phone = "Numéro invalide. Exemple : +225 01 02 03 04 05.";
  }

  if (!values.service) {
    errors.service = "Choisissez le service qui correspond à votre besoin.";
  }

  const length = values.message.trim().length;
  if (length === 0) {
    errors.message = "Décrivez votre projet en quelques lignes.";
  } else if (length < MESSAGE_MIN) {
    errors.message = `Encore ${MESSAGE_MIN - length} caractère${MESSAGE_MIN - length > 1 ? "s" : ""} pour nous permettre de comprendre votre besoin.`;
  }

  if (!values.consent) {
    errors.consent = "Merci d’accepter que vos informations soient utilisées pour répondre à votre demande.";
  }

  return errors;
}

function serviceLabelOf(value: string) {
  return serviceOptions.find((option) => option.value === value)?.label ?? "Non précisé";
}

function buildMessageText(values: FormValues, serviceLabel: string) {
  const lines = [
    "Bonjour MIXPRO-SERVICE,",
    "",
    values.message.trim(),
    "",
    "— Mes coordonnées —",
    `Nom : ${values.name.trim()}`,
    `E-mail : ${values.email.trim()}`,
  ];
  if (values.phone.trim()) lines.push(`Téléphone : ${values.phone.trim()}`);
  if (values.company.trim()) lines.push(`Entreprise / organisation : ${values.company.trim()}`);
  lines.push(`Service recherché : ${serviceLabel}`);
  return lines.join("\n");
}

/* ─────────────────────────── Composant ─────────────────────────── */

/**
 * Formulaire de contact 100 % statique (aucun serveur, aucune base de données).
 * Ordre de priorité pour l’envoi :
 *   1. service de formulaire externe compatible JSON (NEXT_PUBLIC_CONTACT_FORM_ENDPOINT) ;
 *   2. WhatsApp avec message prérempli (NEXT_PUBLIC_WHATSAPP_NUMBER) ;
 *   3. logiciel de messagerie du visiteur via mailto (e-mail configuré).
 */
type Prefill = { service: string; prefix: string; key: string };

/** Lit les paramètres d’URL (?service=…&secteur=…&parcours=…) et en déduit le préremplissage. */
function computePrefill(searchParams: URLSearchParams | ReadonlyURLSearchParams): Prefill {
  const serviceParam = searchParams.get("service");
  const sectorParam = searchParams.get("secteur");
  const parcoursParam = searchParams.get("parcours");

  let nextService = "";
  let prefix = "";

  if (serviceParam && serviceOptions.some((option) => option.value === serviceParam)) {
    nextService = serviceParam;
  }

  if (sectorParam) {
    const sector = sectors.find((item) => item.slug === sectorParam);
    if (sector) {
      prefix = `Secteur d’activité : ${sector.name}\n\n`;
      if (!nextService) nextService = "conseil-informatique";
    }
  }

  if (parcoursParam) {
    const program = academyPrograms.find((item) => item.slug === parcoursParam);
    if (program) {
      prefix = `Parcours souhaité : ${program.name}\n\n${prefix}`;
      nextService = "academy";
    }
  }

  return {
    service: nextService,
    prefix,
    key: `${serviceParam ?? ""}|${sectorParam ?? ""}|${parcoursParam ?? ""}`,
  };
}

/**
 * Point d’entrée du formulaire : lit les paramètres d’URL pour préremplir
 * le service et le message, puis confie l’état du formulaire à un composant
 * interne (remonté si les paramètres changent).
 */
export function ContactForm() {
  const searchParams = useSearchParams();
  const prefill = computePrefill(searchParams);
  return <ContactFormState key={prefill.key} prefill={prefill} />;
}

function ContactFormState({ prefill }: { prefill: Prefill }) {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<FormValues>(() => ({
    ...initialValues,
    service: prefill.service,
    message: prefill.prefix,
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  /* Accessibilité : le panneau de confirmation n’est monté qu’après la sortie
     du formulaire (AnimatePresence mode="wait"). Une ref de rappel permet de
     lui donner le focus dès qu’il existe réellement dans le DOM. */
  const focusResult = useCallback((node: HTMLDivElement | null) => {
    resultRef.current = node;
    if (node) {
      requestAnimationFrame(() => node.focus());
    }
  }, []);

  const endpoint = useMemo(() => {
    const configured = siteConfig.contact.formEndpoint;
    return isConfigured(configured) ? safeExternalUrl(configured) : null;
  }, []);

  const whatsapp = siteConfig.contact.whatsapp;
  const hasWhatsApp = isConfigured(whatsapp);
  const email = siteConfig.contact.email;

  const mode: "endpoint" | "whatsapp" | "email" = endpoint
    ? "endpoint"
    : hasWhatsApp
      ? "whatsapp"
      : "email";

  const updateField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (submitted && errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    if (!submitted) return;
    const nextErrors = validate(values);
    setErrors((current) => {
      const next = { ...current };
      if (nextErrors[field]) next[field] = nextErrors[field];
      else delete next[field];
      return next;
    });
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
    setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    // Piège anti-robot : si le champ invisible est rempli, on ignore l’envoi.
    if (honeypotRef.current?.value) {
      setStatus("success");
      return;
    }

    setSubmitted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0] as keyof FormValues | undefined;
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }

    const serviceLabel = serviceLabelOf(values.service);
    const text = buildMessageText(values, serviceLabel);

    if (mode === "endpoint" && endpoint) {
      setStatus("submitting");
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            company: values.company.trim(),
            service: serviceLabel,
            message: values.message.trim(),
            _replyto: values.email.trim(),
            _subject: `Nouvelle demande de projet — ${serviceLabel} — ${values.name.trim()}`,
            page: typeof window !== "undefined" ? window.location.href : "",
          }),
        });
        if (!response.ok) throw new Error(`Réponse HTTP ${response.status}`);
        setStatus("success");
      } catch {
        setStatus("error");
      }
      return;
    }

    if (mode === "whatsapp" && hasWhatsApp) {
      window.open(getWhatsAppUrl(whatsapp, text), "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }

    window.location.href = getMailtoUrl(
      email,
      `Demande de projet — ${serviceLabel} — ${values.name.trim()}`,
      text,
    );
    setStatus("email");
  };

  const serviceLabel = serviceLabelOf(values.service);
  const messageText = buildMessageText(values, serviceLabel);
  const whatsappUrl = hasWhatsApp
    ? getWhatsAppUrl(whatsapp, messageText)
    : undefined;
  const mailtoUrl = getMailtoUrl(
    email,
    `Demande de projet — ${serviceLabel} — ${values.name.trim() || "Nouveau contact"}`,
    messageText,
  );
  const firstName = values.name.trim().split(/\s+/)[0] || "";

  const showResult =
    status === "success" || status === "whatsapp" || status === "email";

  return (
    <div className="glass-card rounded-[30px] p-6 shadow-lift sm:p-8 lg:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {showResult ? (
          <motion.div
            key="result"
            ref={focusResult}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[520px] flex-col justify-center outline-none"
          >
            <span
              className={cn(
                "flex h-16 w-16 items-center justify-center rounded-2xl",
                status === "success"
                  ? "bg-emerald-500/15 text-emerald-700"
                  : status === "whatsapp"
                    ? "bg-emerald-500/15 text-emerald-700"
                    : "bg-accent-500/15 text-accent-700",
              )}
            >
              {status === "success" ? (
                <CheckCircle2 aria-hidden="true" className="h-8 w-8" />
              ) : status === "whatsapp" ? (
                <MessageCircle aria-hidden="true" className="h-8 w-8" />
              ) : (
                <Send aria-hidden="true" className="h-7 w-7" />
              )}
            </span>

            <p className="mt-6 font-mono text-[0.66rem] font-medium uppercase tracking-[0.22em] text-accent-700">
              {status === "success"
                ? "Message envoyé"
                : status === "whatsapp"
                  ? "Via WhatsApp"
                  : "Via votre messagerie"}
            </p>

            {status === "success" ? (
              <>
                <h3 className="mt-4 font-display text-[1.8rem] font-semibold leading-[1.12] tracking-[-0.03em] text-navy-900 sm:text-[2.1rem]">
                  Merci{firstName ? ` ${firstName}` : ""}, votre message est bien parti.
                </h3>
                <p className="mt-4 max-w-lg text-[0.97rem] leading-relaxed text-ink-soft">
                  Votre demande a été transmise à l’équipe MIXPRO-SERVICE. Nous la lisons avec
                  attention et revenons vers vous à l’adresse{" "}
                  <strong className="font-semibold text-navy-900">{values.email.trim()}</strong>.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    onClick={resetForm}
                    variant="outline"
                    icon={<RotateCcw className="h-4 w-4" />}
                    iconMotion="none"
                  >
                    Envoyer un autre message
                  </Button>
                  <Button href="/realisations" variant="ghost" icon={<ArrowUpRight className="h-4 w-4" />} iconMotion="diag">
                    Voir nos réalisations
                  </Button>
                </div>
              </>
            ) : null}

            {status === "whatsapp" ? (
              <>
                <h3 className="mt-4 font-display text-[1.8rem] font-semibold leading-[1.12] tracking-[-0.03em] text-navy-900 sm:text-[2.1rem]">
                  Votre message est prêt dans WhatsApp.
                </h3>
                <p className="mt-4 max-w-lg text-[0.97rem] leading-relaxed text-ink-soft">
                  Une fenêtre WhatsApp s’est ouverte dans un nouvel onglet avec votre message
                  prérempli. Il ne vous reste qu’à l’envoyer. Si rien ne s’est ouvert, utilisez le
                  bouton ci-dessous.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {whatsappUrl ? (
                    <Button
                      href={whatsappUrl}
                      external
                      icon={<MessageCircle className="h-4 w-4" />}
                      iconMotion="none"
                    >
                      Ouvrir WhatsApp
                    </Button>
                  ) : null}
                  <Button
                    type="button"
                    onClick={() => setStatus("idle")}
                    variant="outline"
                    icon={<RotateCcw className="h-4 w-4" />}
                    iconMotion="none"
                  >
                    Revenir au formulaire
                  </Button>
                </div>
              </>
            ) : null}

            {status === "email" ? (
              <>
                <h3 className="mt-4 font-display text-[1.8rem] font-semibold leading-[1.12] tracking-[-0.03em] text-navy-900 sm:text-[2.1rem]">
                  Votre message est prêt à être envoyé.
                </h3>
                <p className="mt-4 max-w-lg text-[0.97rem] leading-relaxed text-ink-soft">
                  Votre logiciel de messagerie s’est ouvert avec le message prérempli à destination
                  de <strong className="font-semibold text-navy-900">{email}</strong>. S’il ne s’est
                  pas ouvert, utilisez le bouton ci-dessous.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={mailtoUrl} icon={<Send className="h-4 w-4" />} iconMotion="none">
                    Ouvrir dans ma messagerie
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setStatus("idle")}
                    variant="outline"
                    icon={<RotateCcw className="h-4 w-4" />}
                    iconMotion="none"
                  >
                    Revenir au formulaire
                  </Button>
                </div>
                <p className="mt-5 text-[0.82rem] leading-relaxed text-ink-soft">
                  Vous préférez écrire directement ? Écrivez à{" "}
                  <a
                    href={`mailto:${email}`}
                    className="font-semibold text-accent-700 underline decoration-accent-500/50 underline-offset-4"
                  >
                    {email}
                  </a>
                  .
                </p>
              </>
            ) : null}
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-accent-700">Formulaire de contact</p>
                <h2 className="mt-4 font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-navy-900 sm:text-[2rem]">
                  Parlez-nous de votre projet
                </h2>
              </div>
              <p className="shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft">
                Champs * obligatoires
              </p>
            </div>
            <p className="mt-3 text-[0.94rem] leading-relaxed text-ink-soft">
              Plus votre description est précise, plus notre première réponse sera utile. Nous ne
              vous demandons aucune information sensible.
            </p>

            {status === "error" ? (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3.5 text-[0.9rem] leading-relaxed text-red-700"
              >
                <AlertCircle aria-hidden="true" className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                <div>
                  <p className="font-semibold">
                    L’envoi automatique n’a pas abouti. Vos réponses sont conservées.
                  </p>
                  <p className="mt-1">
                    Réessayez dans un instant{hasWhatsApp ? ", ou envoyez directement votre message par WhatsApp." : ", ou écrivez-nous par e-mail."}{" "}
                    {hasWhatsApp && whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline underline-offset-2"
                      >
                        Ouvrir WhatsApp
                      </a>
                    ) : (
                      <a
                        href={mailtoUrl}
                        className="font-semibold underline underline-offset-2"
                      >
                        Ouvrir ma messagerie
                      </a>
                    )}
                  </p>
                </div>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="mt-8">
              {/* Piège anti-robot */}
              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Ne pas remplir ce champ</label>
                <input
                  ref={honeypotRef}
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Nom */}
                <Field
                  id="contact-name"
                  label="Nom complet"
                  required
                  error={errors.name}
                >
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ex. Awa Diop"
                    value={values.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    onBlur={() => handleBlur("name")}
                    disabled={status === "submitting"}
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={fieldClass(Boolean(errors.name), "h-12")}
                  />
                </Field>

                {/* E-mail */}
                <Field
                  id="contact-email"
                  label="Adresse e-mail"
                  required
                  error={errors.email}
                >
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Ex. awa@entreprise.com"
                    value={values.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    onBlur={() => handleBlur("email")}
                    disabled={status === "submitting"}
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={fieldClass(Boolean(errors.email), "h-12")}
                  />
                </Field>

                {/* Téléphone */}
                <Field
                  id="contact-phone"
                  label="Téléphone"
                  hint="Optionnel"
                  error={errors.phone}
                >
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Ex. +225 01 02 03 04 05"
                    value={values.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                    onBlur={() => handleBlur("phone")}
                    disabled={status === "submitting"}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    className={fieldClass(Boolean(errors.phone), "h-12")}
                  />
                </Field>

                {/* Entreprise */}
                <Field id="contact-company" label="Entreprise / organisation" hint="Optionnel">
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Ex. Boutique Le Marché"
                    value={values.company}
                    onChange={(event) => updateField("company", event.target.value)}
                    disabled={status === "submitting"}
                    className={fieldClass(false, "h-12")}
                  />
                </Field>

                {/* Service recherché */}
                <div className="sm:col-span-2">
                  <Field
                    id="contact-service"
                    label="Service recherché"
                    required
                    error={errors.service}
                  >
                    <div className="relative">
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={(event) => updateField("service", event.target.value)}
                        onBlur={() => handleBlur("service")}
                        disabled={status === "submitting"}
                        aria-required="true"
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? "contact-service-error" : undefined}
                        className={fieldClass(
                          Boolean(errors.service),
                          "h-12 appearance-none pr-11 [&_option]:bg-white [&_option]:text-navy-900",
                          !values.service && "text-navy-400",
                        )}
                      >
                        <option value="" disabled>
                          Choisissez le service qui correspond à votre besoin…
                        </option>
                        <optgroup label="Nos expertises">
                          {expertises.map((expertise) => (
                            <option key={expertise.slug} value={expertise.slug}>
                              {expertise.title}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Formation & autres">
                          <option value="academy">MixPro Academy — Formation</option>
                          <option value="autre">Autre besoin / Je ne sais pas encore</option>
                        </optgroup>
                      </select>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-navy-500"
                      >
                        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                          <path
                            d="M5 7.5l5 5 5-5"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                  </Field>
                </div>

                {/* Description du projet */}
                <div className="sm:col-span-2">
                  <Field
                    id="contact-message"
                    label="Description du projet"
                    required
                    error={errors.message}
                    hint={
                      values.message.trim().length >= MESSAGE_MIN
                        ? "Merci, c’est assez détaillé pour commencer."
                        : `${values.message.trim().length}/${MESSAGE_MIN} caractères minimum`
                    }
                  >
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      placeholder="Décrivez votre activité, votre besoin, vos objectifs et, si vous en avez, vos contraintes de délai ou de budget."
                      value={values.message}
                      onChange={(event) => updateField("message", event.target.value)}
                      onBlur={() => handleBlur("message")}
                      disabled={status === "submitting"}
                      aria-required="true"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={fieldClass(
                        Boolean(errors.message),
                        "min-h-[150px] resize-y py-3.5 leading-relaxed",
                      )}
                    />
                  </Field>
                </div>
              </div>

              {/* Consentement */}
              <div className="mt-6">
                <label htmlFor="contact-consent" className="flex cursor-pointer items-start gap-3">
                  <input
                    id="contact-consent"
                    name="consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={(event) => updateField("consent", event.target.checked)}
                    onBlur={() => handleBlur("consent")}
                    disabled={status === "submitting"}
                    aria-required="true"
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "contact-consent-error" : undefined}
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-navy-900/25 bg-white accent-accent-500"
                  />
                  <span className="text-[0.88rem] leading-relaxed text-ink-soft">
                    J’accepte que les informations saisies soient utilisées par MIXPRO-SERVICE pour
                    répondre à ma demande. Elles ne seront ni vendues ni utilisées à des fins de
                    prospection non sollicitée.{" "}
                    <Link
                      href="/politique-de-confidentialite"
                      className="font-semibold text-navy-900 underline decoration-accent-500/60 underline-offset-4 transition-colors hover:text-accent-700"
                    >
                      Politique de confidentialité
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent ? (
                  <p
                    id="contact-consent-error"
                    role="alert"
                    className="mt-2 flex items-start gap-1.5 text-[0.82rem] font-medium text-red-600"
                  >
                    <AlertCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {errors.consent}
                  </p>
                ) : null}
              </div>

              {/* Envoi */}
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  className="w-full sm:w-auto"
                  icon={
                    status === "submitting" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : mode === "endpoint" ? (
                      <Send className="h-4 w-4" />
                    ) : mode === "whatsapp" ? (
                      <MessageCircle className="h-4 w-4" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )
                  }
                  iconMotion="none"
                >
                  {status === "submitting" ? "Envoi en cours…" : "Envoyer le message"}
                </Button>
                <p className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-ink-soft sm:max-w-xs">
                  <Lock aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-400" />
                  {mode === "endpoint"
                    ? "Votre message est transmis de façon sécurisée via notre service de formulaire."
                    : mode === "whatsapp"
                      ? "Le bouton ouvre WhatsApp avec votre message prérempli — vous gardez le contrôle avant l’envoi."
                      : "Le bouton ouvre votre logiciel de messagerie avec votre message prérempli — vous gardez le contrôle avant l’envoi."}
                </p>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────── Champ de formulaire ─────────────────────────── */

function Field({
  id,
  label,
  required = false,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.82rem] font-semibold text-navy-900">
          {label}
          {required ? (
            <span aria-hidden="true" className="ml-0.5 text-accent-700">
              *
            </span>
          ) : null}
        </label>
        {hint ? (
          <span
            id={`${id}-hint`}
            className="text-right font-mono text-[0.6rem] uppercase tracking-[0.1em] text-ink-soft"
          >
            {hint}
          </span>
        ) : null}
      </div>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-[0.82rem] font-medium leading-snug text-red-600"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
