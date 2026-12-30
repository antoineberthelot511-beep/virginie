import Link from "next/link";
import { siteConfig } from "@/config/site.config";

const URGENCES = [
  { numero: "15", texte: "Urgence médicale (SAMU)" },
  { numero: "3114", texte: "Prévention du suicide, 24h/24" },
  { numero: "3919", texte: "Violences faites aux femmes, 24h/24" },
  { numero: "119", texte: "Enfance en danger, 24h/24" },
];

export default function Footer() {
  const { adresse, legal, name, metier } = siteConfig;
  return (
    <footer className="bg-nuit pb-28 text-papier md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="font-titre text-2xl">{name}</p>
          <p className="text-mousse">{metier}</p>
          <p className="mt-4">{adresse.rue}<br />{adresse.codePostal} {adresse.ville}</p>
          {legal.rpps && <p className="mt-4 text-sm text-mousse">N° RPPS {legal.rpps}</p>}
        </div>
        <div>
          <h2 className="text-2xl">En cas d&apos;urgence</h2>
          <p className="mt-2 text-mousse">Le cabinet n&apos;assure pas les urgences. Ces numéros sont gratuits.</p>
          <ul className="mt-4 space-y-2">
            {URGENCES.map((u) => (
              <li key={u.numero} className="flex gap-4">
                <a href={`tel:${u.numero}`} className="w-14 shrink-0 font-semibold underline underline-offset-4">{u.numero}</a>
                <span>{u.texte}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-2 border-t border-white/15 px-6 py-6 text-sm text-mousse">
        <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link>
        <Link href="/politique-confidentialite" className="hover:text-white">Confidentialité</Link>
      </div>
    </footer>
  );
}
