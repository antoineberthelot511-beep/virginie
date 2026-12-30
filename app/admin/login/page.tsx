"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const champ = "mt-1 w-full rounded-lg border border-sauge/30 bg-white px-4 py-3";

export default function LoginPage() {
  const router = useRouter();
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);

  async function connexion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setErreur(null);
    setEnvoi(true);
    try {
      const { error } = await createClient().auth.signInWithPassword({
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      if (error) return setErreur("E-mail ou mot de passe incorrect.");
      router.push("/admin/infos");
      router.refresh();
    } catch {
      setErreur("Connexion impossible. Vérifiez que Supabase est bien configuré.");
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-6">
      <form onSubmit={connexion} className="w-full max-w-sm space-y-5">
        <h1 className="text-4xl">Gérer le site</h1>
        <label className="block">E-mail<input name="email" type="email" autoComplete="username" required className={champ} /></label>
        <label className="block">Mot de passe<input name="password" type="password" autoComplete="current-password" required className={champ} /></label>
        {erreur && <p role="alert" className="text-brique">{erreur}</p>}
        <button disabled={envoi} className="w-full rounded-full bg-sauge py-3.5 font-semibold text-papier disabled:opacity-60">
          {envoi ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
