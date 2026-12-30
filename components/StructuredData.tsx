import { siteConfig } from "@/config/site.config";

export default function StructuredData({ honoraires }: { honoraires: string }) {
  const { name, metier, description, url, telephone, adresse } = siteConfig;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: `${name}, ${metier.toLowerCase()}`,
    description,
    url,
    telephone: telephone.lien,
    priceRange: honoraires,
    address: {
      "@type": "PostalAddress",
      streetAddress: adresse.rue,
      postalCode: adresse.codePostal,
      addressLocality: adresse.ville,
      addressCountry: "FR",
    },
    areaServed: ["Dormans", "Épernay", "Château-Thierry"],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
  );
}
