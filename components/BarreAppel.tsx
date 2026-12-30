import BoutonAppel from "./BoutonAppel";

/** Bouton d'appel toujours accessible au pouce, sur mobile uniquement. */
export default function BarreAppel() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-lin bg-papier/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <BoutonAppel className="w-full py-3.5" />
    </div>
  );
}
