"use client";

import { useActionState, useState } from "react";
import ImageUploader from "@/components/admin/ImageUploader";
import type { Cabinet } from "@/lib/contenu";
import { enregistrerCabinet } from "../../actions";

const CHAMPS = [
  { nom: "honoraires", label: "Tarif de la séance", aide: "Exemple : 60 €", requis: true },
  { nom: "duree_seance", label: "Durée de la séance", aide: "Laissez vide pour ne rien afficher." },
  { nom: "horaires", label: "Jours et horaires", aide: "Laissez vide pour ne rien afficher." },
  { nom: "moyens_paiement", label: "Moyens de paiement", aide: "", requis: true },
  { nom: "annonce", label: "Bandeau en haut du site", aide: "Pour des congés, par exemple. Vide = pas de bandeau." },
] as const;

export default function FormInfos({ cabinet }: { cabinet: Cabinet }) {
  const [etat, action, envoi] = useActionState(enregistrerCabinet, {});
  const [valeurs, setValeurs] = useState(cabinet);
  const maj = (nom: keyof Cabinet, v: string | null) => setValeurs((p) => ({ ...p, [nom]: v }));

  return (
    <form action={action} className="space-y-7">
      <h1 className="text-4xl">Infos du cabinet</h1>
      {CHAMPS.map((c) => (
        <label key={c.nom} className="block font-semibold">
          {c.label}
          <input
            name={c.nom}
            value={valeurs[c.nom] ?? ""}
            onChange={(e) => maj(c.nom, e.target.value)}
            required={"requis" in c}
            className="mt-1 w-full rounded-lg border border-sauge/30 bg-white px-4 py-3 font-normal"
          />
          {c.aide && <span className="mt-1 block text-sm font-normal text-gris">{c.aide}</span>}
        </label>
      ))}
      <div className="grid gap-6 md:grid-cols-2">
        <ImageUploader label="Votre portrait" currentImageUrl={valeurs.photo_portrait_url} onUpload={(u) => maj("photo_portrait_url", u)} />
        <ImageUploader label="La pièce de consultation" currentImageUrl={valeurs.photo_cabinet_url} onUpload={(u) => maj("photo_cabinet_url", u)} />
      </div>
      <input type="hidden" name="photo_portrait_url" value={valeurs.photo_portrait_url ?? ""} />
      <input type="hidden" name="photo_cabinet_url" value={valeurs.photo_cabinet_url ?? ""} />
      <button disabled={envoi} className="rounded-full bg-sauge px-7 py-3.5 font-semibold text-papier disabled:opacity-60">
        {envoi ? "Enregistrement…" : "Enregistrer"}
      </button>
      <p role="status" className={etat.erreur ? "text-brique" : "text-sauge"}>{etat.erreur ?? etat.ok}</p>
    </form>
  );
}
