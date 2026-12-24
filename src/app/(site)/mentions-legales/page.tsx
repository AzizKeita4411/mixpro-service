import { buildMetadata } from "@/lib/seo";
import {
  LEGAL_UPDATED_AT,
  getLegalSections,
  getPublisherLine,
} from "@/content/legal";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata = buildMetadata({
  title: "Mentions légales",
  description:
    "Mentions légales du site MIXPRO-SERVICE : éditeur, responsable de la publication, hébergement, propriété intellectuelle, liens externes et droit applicable.",
  path: "/mentions-legales/",
});

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      eyebrow="Mentions légales"
      title="Mentions légales"
      description="Informations relatives à l’éditeur du site, à son hébergement et aux conditions juridiques applicables."
      currentHref="/mentions-legales"
      sections={getLegalSections()}
      updatedAt={LEGAL_UPDATED_AT}
      showIncompleteNotice
    >
      <div className="glass-card mb-10 rounded-[26px] p-6 sm:p-7">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-accent-700">
          En bref
        </p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-navy-900">
          Le site est édité par <strong className="font-semibold">{getPublisherLine()}</strong>.
        </p>
      </div>
    </LegalPage>
  );
}
