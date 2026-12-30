import { createClient } from "@supabase/supabase-js";

export type Cabinet = {
  honoraires: string;
  duree_seance: string | null;
  horaires: string | null;
  moyens_paiement: string;
  annonce: string | null;
  photo_portrait_url: string | null;
  photo_cabinet_url: string | null;
};
export type Question = { id: string; question: string; reponse: string };

/** Contenu affiché tant que Supabase n'est pas branché, ou s'il ne répond pas. */
const CABINET_DEFAUT: Cabinet = {
  honoraires: "60 €",
  duree_seance: null,
  horaires: null,
  moyens_paiement: "Chèques, espèces ou virement bancaire",
  annonce: null,
  photo_portrait_url: null,
  photo_cabinet_url: null,
};
const FAQ_DEFAUT: Question[] = [
  { id: "1", question: "Comment prendre un premier rendez-vous ?", reponse: "Par téléphone uniquement. Il n'y a pas de plateforme de réservation : ce premier échange se fait directement avec moi." },
  { id: "2", question: "Les séances sont-elles remboursées ?", reponse: "Je ne suis pas conventionnée et je ne participe pas au dispositif Mon soutien psy. Certaines mutuelles prennent en charge une partie des séances de psychologue : renseignez-vous auprès de la vôtre." },
  { id: "3", question: "Quels moyens de paiement acceptez-vous ?", reponse: "Les chèques, les espèces et le virement bancaire. Je ne prends pas la carte bancaire." },
  { id: "4", question: "Recevez-vous les adolescents ?", reponse: "Oui, selon les situations. Appelez-moi pour que nous en parlions. Pour un mineur, l'accord des représentants légaux est recherché." },
  { id: "5", question: "Peut-on consulter à distance ?", reponse: "Oui, les consultations en visio sont possibles." },
  { id: "6", question: "Ce que je dis reste-t-il confidentiel ?", reponse: "Oui. Je suis tenue au secret professionnel, dans les limites prévues par la loi." },
];

/** Client public sans cookies : les pages restent statiques et rapides. */
function clientPublic() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && cle ? createClient(url, cle, { auth: { persistSession: false } }) : null;
}

export async function getCabinet(): Promise<Cabinet> {
  const { data, error } = (await clientPublic()?.from("cabinet").select("*").eq("id", 1).maybeSingle()) ?? {};
  if (error) console.error("Supabase cabinet :", error.message);
  return data ?? CABINET_DEFAUT;
}

export async function getFaq(): Promise<Question[]> {
  const { data, error } =
    (await clientPublic()?.from("faq").select("id, question, reponse").eq("publie", true).order("ordre")) ?? {};
  if (error) console.error("Supabase faq :", error.message);
  return data ?? FAQ_DEFAUT;
}
