import { createClient } from "@/lib/supabase/server";
import FormInfos from "./FormInfos";

export default async function Page() {
  const { data } = await (await createClient()).from("cabinet").select("*").eq("id", 1).maybeSingle();
  if (!data) return <p>La base n&apos;est pas prête : lancez supabase/migrations/001_init.sql.</p>;
  return <FormInfos cabinet={data} />;
}
