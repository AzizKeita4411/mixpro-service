import { buildMetadata } from "@/lib/seo";
import { LEGAL_UPDATED_AT, getPrivacySections } from "@/content/legal";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata = buildMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de MIXPRO-SERVICE : données collectées via le formulaire de contact, finalités, base légale, durée de conservation, cookies et exercice de vos droits.",
  path: "/politique-de-confidentialite/",
});

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage
      eyebrow="Politique de confidentialité"
      title="Politique de confidentialité"
      description="Comment nous collectons, utilisons et protégeons les informations que vous nous transmettez, et comment exercer vos droits."
      currentHref="/politique-de-confidentialite"
      sections={getPrivacySections()}
      updatedAt={LEGAL_UPDATED_AT}
    />
  );
}
