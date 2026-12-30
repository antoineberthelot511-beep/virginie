import type { Metadata } from "next";
import PageLegale from "@/components/PageLegale";
import { siteConfig } from "@/config/site.config";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({ title: "Confidentialité", path: "/politique-confidentialite" });

export default function Page() {
  const { name, adresse, legal } = siteConfig;
  return (
    <PageLegale
      titre="Confidentialité"
      sections={[
        { titre: "Ce que ce site collecte", contenu: <p>Ce site n&apos;a ni formulaire, ni compte patient, ni outil de statistiques, ni publicité. Il ne vous demande aucune information, et vos échanges avec {name} n&apos;y sont jamais enregistrés.</p> },
        { titre: "Cookies", contenu: <p>Aucun cookie n&apos;est déposé pendant votre visite. Seul l&apos;espace d&apos;administration, réservé à la gestion du site, utilise un cookie de connexion.</p> },
        { titre: "Données techniques", contenu: <p>Comme tout site, celui-ci transmet votre adresse IP à son hébergeur, {legal.hebergeur.split(",")[0]}, pour afficher les pages et assurer la sécurité du service. Cet hébergeur est une société américaine, dont les serveurs sont répartis dans le monde entier.</p> },
        { titre: "Itinéraire", contenu: <p>Le lien vers l&apos;itinéraire ouvre Google Maps, qui applique ses propres règles. Rien n&apos;est envoyé à Google tant que vous ne cliquez pas.</p> },
        { titre: "Vos droits", contenu: <p>Vous pouvez demander l&apos;accès à vos données, leur rectification ou leur effacement en écrivant à {name}, {adresse.rue}, {adresse.codePostal} {adresse.ville}. Vous pouvez aussi saisir la CNIL sur <a className="underline" href="https://www.cnil.fr">cnil.fr</a>.</p> },
      ]}
    />
  );
}
