/**
 * Fiche d'identité du site. Tout ce qui vient du brief de Virginie est ici.
 * `null` = information manquante, à demander à la cliente (voir README).
 */
export const siteConfig = {
  /** Passer à true le jour de la mise en ligne : autorise Google à indexer. */
  enLigne: false,
  name: "Virginie Porte",
  metier: "Psychologue clinicienne et sexologue",
  ville: "Dormans",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Virginie Porte, psychologue clinicienne et sexologue à Dormans (51). Consultations pour adultes, adolescents et couples, au cabinet ou en visio.",
  telephone: { affiche: "06 62 79 88 71", lien: "+33662798871" },
  adresse: {
    rue: "32 boulevard des Varennes",
    codePostal: "51700",
    ville: "Dormans",
    acces: "2e étage, avec ascenseur et parking",
  },
  formations: [
    // Intitulé exact à confirmer : le brief dit « psychologie clinique et pathologique »
    "Master de psychologie clinique et pathologique",
    "DU Psychopathologie périnatale",
    "DU Psychotraumatologie",
    "DIU Sexologie et étude de la sexualité humaine",
    "Formation au génogramme, un outil de la thérapie familiale",
  ],
  legal: {
    rpps: null as string | null,
    siret: null as string | null,
    email: null as string | null,
    hebergeur: "Cloudflare Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis, téléphone : +1 650 319 8930",
  },
} as const;

export const lienTel = `tel:${siteConfig.telephone.lien}`;
export const lienPlan = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${siteConfig.adresse.rue}, ${siteConfig.adresse.codePostal} ${siteConfig.adresse.ville}`
)}`;
