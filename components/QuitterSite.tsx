"use client";

/** Sortie rapide pour une personne surveillée. N'efface pas l'historique du navigateur. */
export default function QuitterSite() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-l-4 border-brique bg-white px-5 py-4">
      <button
        type="button"
        onClick={() => window.location.replace("https://meteofrance.com")}
        className="rounded-full bg-brique px-5 py-2.5 font-semibold text-white hover:bg-[#873d24]"
      >
        Quitter vite ce site
      </button>
      <p className="max-w-md text-[0.95rem] text-gris">
        Ouvre la météo à la place. Votre historique garde la trace de cette visite : pensez à l&apos;effacer.
      </p>
    </div>
  );
}
