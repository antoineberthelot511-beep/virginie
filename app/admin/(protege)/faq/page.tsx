import { createClient } from "@/lib/supabase/server";
import FormQuestion from "./FormQuestion";

export default async function Page() {
  const { data } = await (await createClient()).from("faq").select("*").order("ordre");
  const questions = data ?? [];
  return (
    <div className="space-y-8">
      <h1 className="text-4xl">Questions fréquentes</h1>
      {questions.map((q) => <FormQuestion key={q.id} question={q} />)}
      <h2 className="pt-6 text-3xl">Ajouter une question</h2>
      <FormQuestion key={`nouvelle-${questions.length}`} ordre={(questions.at(-1)?.ordre ?? 0) + 1} />
    </div>
  );
}
