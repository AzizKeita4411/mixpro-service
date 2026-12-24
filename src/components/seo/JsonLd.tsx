export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      // Données structurées générées côté serveur à partir de nos fichiers de contenu.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
