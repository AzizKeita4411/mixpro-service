import { buildMetadata } from "@/lib/seo";
import { LEGAL_UPDATED_AT, getTermsSections } from "@/content/legal";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata = buildMetadata({
  title: "Conditions générales",
  description:
    "Conditions générales d’utilisation du site MIXPRO-SERVICE : objet, accès au site, nature des informations publiées, produits et concepts, propriété intellectuelle, responsabilité et droit applicable.",
  path: "/conditions-generales/",
});

export default function ConditionsGeneralesPage() {
  return (
    <LegalPage
      eyebrow="Conditions générales"
      title="Conditions générales d’utilisation"
      description="Les règles d’utilisation du site MIXPRO-SERVICE et le cadre applicable aux informations qui y sont publiées."
      currentHref="/conditions-generales"
      sections={getTermsSections()}
      updatedAt={LEGAL_UPDATED_AT}
    />
  );
}
