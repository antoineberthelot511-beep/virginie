import type { Metadata } from "next";
import PageSpecialite from "@/components/PageSpecialite";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Sexologue à Dormans",
  description: "Consultations de sexologie, seul ou en couple, avec une psychologue clinicienne et sexologue à Dormans ou en visio.",
  path: "/sexologie",
});

export default function Page() {
  return (
    <PageSpecialite
      titre="Une difficulté dans votre sexualité, seul ou en couple"
      intro="Je suis psychologue clinicienne et sexologue, titulaire d'un DIU de sexologie. Vous pouvez en parler ici simplement, sans jugement."
      blocs={[
        { titre: "Ce qui peut vous amener", liste: ["Un trouble du désir", "Un trouble du plaisir", "Des douleurs"] },
        { titre: "Corps, émotions, relation", texte: "Une difficulté sexuelle peut avoir une origine organique, émotionnelle ou relationnelle. Nous cherchons ensemble ce qui est en jeu pour vous." },
        { titre: "Seul ou à deux", texte: "Je reçois les personnes individuellement et les couples. Précisez-le lors de votre appel." },
      ]}
    />
  );
}
