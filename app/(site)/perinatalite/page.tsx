import type { Metadata } from "next";
import PageSpecialite from "@/components/PageSpecialite";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Psychologue périnatalité à Dormans",
  description: "Soutien psychologique pendant la grossesse et après la naissance, avec une psychologue diplômée en psychopathologie périnatale, à Dormans ou en visio.",
  path: "/perinatalite",
});

export default function Page() {
  return (
    <PageSpecialite
      titre="Grossesse, naissance : quand c'est plus dur que prévu"
      intro="Je suis psychologue clinicienne, diplômée en psychopathologie périnatale. Je vous accompagne pendant la grossesse et après la naissance."
      blocs={[
        { titre: "Quand venir", liste: ["Pendant la grossesse", "Dans la période qui suit la naissance"] },
        { titre: "En consultation", texte: "Vous pouvez dire ce que vous ressentez, y compris ce qui paraît difficile à avouer. L'espace est neutre et bienveillant, centré sur vous." },
        { titre: "Si vous ne pouvez pas vous déplacer", texte: "Les consultations sont possibles en visio. Au cabinet, vous disposez d'un parking et d'un ascenseur." },
      ]}
    />
  );
}
