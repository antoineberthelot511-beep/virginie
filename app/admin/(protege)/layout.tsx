import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/admin/SignOutButton";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Gérer le site", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) redirect("/admin/login");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: estAdmin } = await supabase.rpc("is_admin");

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <header className="mb-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-sauge/25 pb-5">
        <Link href="/admin/infos" className="font-semibold">Infos du cabinet</Link>
        <Link href="/admin/faq" className="font-semibold">Questions fréquentes</Link>
        <Link href="/" className="text-gris">Voir le site</Link>
        <span className="ml-auto"><SignOutButton /></span>
      </header>
      {estAdmin ? children : <p>Ce compte n&apos;a pas accès à la gestion du site.</p>}
    </div>
  );
}
