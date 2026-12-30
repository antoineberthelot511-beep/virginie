"use client";

import { useActionState, useState, useTransition } from "react";
import { enregistrerQuestion, supprimerQuestion } from "../../actions";

type Ligne = { id: string; question: string; reponse: string; ordre: number; publie: boolean };
const champ = "mt-1 w-full rounded-lg border border-sauge/30 bg-white px-4 py-3";

export default function FormQuestion({ question, ordre = 1 }: { question?: Ligne; ordre?: number }) {
  const [etat, action, envoi] = useActionState(enregistrerQuestion, {});
  const [v, setV] = useState({ question: "", reponse: "", ordre, publie: true, ...question });
  const [confirmer, setConfirmer] = useState(false);
  const [erreurSuppr, setErreurSuppr] = useState<string>();
  const [suppression, demarrer] = useTransition();

  return (
    <form action={action} className="space-y-4 border-t border-sauge/25 pt-6">
      {question && <input type="hidden" name="id" value={question.id} />}
      <label className="block">Question<input name="question" required maxLength={200} value={v.question} onChange={(e) => setV({ ...v, question: e.target.value })} className={champ} /></label>
      <label className="block">Réponse<textarea name="reponse" required maxLength={2000} rows={3} value={v.reponse} onChange={(e) => setV({ ...v, reponse: e.target.value })} className={champ} /></label>
      <div className="flex flex-wrap items-center gap-6">
        <label>Position <input name="ordre" type="number" min={0} max={999} value={v.ordre} onChange={(e) => setV({ ...v, ordre: Number(e.target.value) })} className="ml-1 w-20 rounded-lg border border-sauge/30 bg-white px-3 py-2" /></label>
        <label className="flex items-center gap-2"><input name="publie" type="checkbox" checked={v.publie} onChange={(e) => setV({ ...v, publie: e.target.checked })} className="size-5 accent-sauge" /> Visible sur le site</label>
        <button disabled={envoi} className="rounded-full bg-sauge px-6 py-2.5 font-semibold text-papier disabled:opacity-60">{envoi ? "Enregistrement…" : "Enregistrer"}</button>
        {question && (
          <button
            type="button"
            disabled={suppression}
            onBlur={() => setConfirmer(false)}
            onClick={() => confirmer ? demarrer(async () => setErreurSuppr((await supprimerQuestion(question.id)).erreur)) : setConfirmer(true)}
            className="text-brique underline underline-offset-4"
          >
            {confirmer ? "Confirmer la suppression" : "Supprimer"}
          </button>
        )}
      </div>
      <p role="status" className={etat.erreur || erreurSuppr ? "text-brique" : "text-sauge"}>{erreurSuppr ?? etat.erreur ?? etat.ok}</p>
    </form>
  );
}
