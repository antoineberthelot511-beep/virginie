"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const LIENS = [
  { href: "/psychotraumatisme", texte: "Psychotraumatisme" },
  { href: "/perinatalite", texte: "Périnatalité" },
  { href: "/sexologie", texte: "Sexologie" },
  { href: "/#parcours", texte: "Parcours" },
  { href: "/#infos", texte: "Tarif et accès" },
];

export default function Header() {
  const [ouvert, setOuvert] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-lin bg-papier">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" onClick={() => setOuvert(false)} className="leading-tight">
          <span className="block font-titre text-2xl">{siteConfig.name}</span>
          <span className="block text-sm text-gris">Psychologue et sexologue</span>
        </Link>
        <nav aria-label="Navigation principale" className="hidden gap-7 text-[0.95rem] lg:flex">
          {LIENS.map((l) => (
            <Link key={l.href} href={l.href} className="underline-offset-8 hover:underline">{l.texte}</Link>
          ))}
        </nav>
        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOuvert(!ouvert)}
        >
          {ouvert ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {ouvert && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="border-t border-lin px-6 py-3 lg:hidden">
          {LIENS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOuvert(false)} className="block py-3 font-titre text-xl">
              {l.texte}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
