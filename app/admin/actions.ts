"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type Etat = { ok?: string; erreur?: string };

const facultatif = z.string().trim().max(300).transform((v) => v || null);
const photo = z.string().transform((v) => v || null).refine(
  (v) => !v || v.startsWith(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/photos/`),
  "Photo invalide."
);
const schemaCabinet = z.object({
  honoraires: z.string().trim().min(1, "Indiquez le tarif.").max(60),
  duree_seance: facultatif,
  horaires: facultatif,
  moyens_paiement: z.string().trim().min(1, "Indiquez les moyens de paiement.").max(200),
  annonce: facultatif,
  photo_portrait_url: photo,
  photo_cabinet_url: photo,
});
const schemaFaq = z.object({
  question: z.string().trim().min(3, "La question est trop courte.").max(200),
  reponse: z.string().trim().min(3, "La réponse est trop courte.").max(2000),
  ordre: z.coerce.number().int().min(0).max(999),
});

// Les droits sont vérifiés par le RLS. Une écriture refusée ne renvoie aucune ligne, d'où les `.select()`.
const REFUS: Etat = { erreur: "Enregistrement refusé. Reconnectez-vous et réessayez." };
const publier = (ok: string): Etat => {
  revalidatePath("/", "layout");
  return { ok };
};

export async function enregistrerCabinet(_: Etat, form: FormData): Promise<Etat> {
  const saisie = schemaCabinet.safeParse(Object.fromEntries(form));
  if (!saisie.success) return { erreur: saisie.error.issues[0].message };
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cabinet").update({ ...saisie.data, updated_at: new Date().toISOString() }).eq("id", 1).select("id");
  return error || !data?.length ? REFUS : publier("C'est enregistré. Le site se met à jour en quelques secondes.");
}

export async function enregistrerQuestion(_: Etat, form: FormData): Promise<Etat> {
  const saisie = schemaFaq.safeParse(Object.fromEntries(form));
  if (!saisie.success) return { erreur: saisie.error.issues[0].message };
  const id = z.uuid().safeParse(form.get("id"));
  const ligne = { ...saisie.data, publie: form.get("publie") === "on" };
  const table = (await createClient()).from("faq");
  const { data, error } = id.success
    ? await table.update(ligne).eq("id", id.data).select("id")
    : await table.insert(ligne).select("id");
  return error || !data?.length ? REFUS : publier("C'est enregistré.");
}

export async function supprimerQuestion(id: string): Promise<Etat> {
  if (!z.uuid().safeParse(id).success) return REFUS;
  const { data, error } = await (await createClient()).from("faq").delete().eq("id", id).select("id");
  return error || !data?.length ? REFUS : publier("Question supprimée.");
}
