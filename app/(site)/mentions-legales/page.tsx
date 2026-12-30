import type { Metadata } from "next";
import PageLegale from "@/components/PageLegale";
import { siteConfig } from "@/config/site.config";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({ title: "Mentions légales", path: "/mentions-legales" });

export default function Page() {
  const { name, metier, adresse, telephone, legal } = siteConfig;
  const attente = <mark>à compléter avant la mise en ligne</mark>;
  return (
    <PageLegale
      titre="Mentions légales"
      sections={[
        { titre: "Éditrice du site", contenu: (
          <p>
            {name}, {metier.toLowerCase()}<br />
            {adresse.rue}, {adresse.codePostal} {adresse.ville}<br />
            Téléphone : {telephone.affiche}<br />
            E-mail : {legal.email ?? attente}<br />
            SIRET : {legal.siret ?? attente}<br />
            N° RPPS : {legal.rpps ?? attente}
          </p>
        ) },
        { titre: "Directrice de la publication", contenu: <p>{name}</p> },
        { titre: "Hébergeur", contenu: <p>{legal.hebergeur}</p> },
        { titre: "Exercice professionnel", contenu: <p>Le titre de psychologue est protégé par l&apos;article 44 de la loi n° 85-772 du 25 juillet 1985. {name} se réfère au Code de déontologie des psychologues.</p> },
        { titre: "Contenu du site", contenu: <p>Les textes et les photos de ce site ne peuvent pas être reproduits sans accord écrit. Les informations publiées ne remplacent pas une consultation.</p> },
      ]}
    />
  );
}
