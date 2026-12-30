import BoutonAppel from "./BoutonAppel";

export default function PageSpecialite({ titre, intro, avant, blocs }: {
  titre: string; intro: string; avant?: React.ReactNode;
  blocs: { titre: string; texte?: string; liste?: string[] }[];
}) {
  return (
    <>
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 md:pt-24">
        {avant && <div className="mb-12">{avant}</div>}
        <h1 className="max-w-4xl text-[2.6rem] md:text-7xl">{titre}</h1>
        <p className="mt-7 max-w-2xl text-xl text-gris">{intro}</p>
        <BoutonAppel className="mt-9 max-md:hidden" />
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-20">
        {blocs.map((b) => (
          <section key={b.titre} className="grid gap-4 border-t border-sauge/25 py-10 md:grid-cols-[1fr_1.4fr] md:gap-12">
            <h2 className="text-3xl">{b.titre}</h2>
            <div className="max-w-xl">
              {b.texte && <p>{b.texte}</p>}
              {b.liste && (
                <ul className="space-y-3">
                  {b.liste.map((l) => <li key={l} className="font-titre text-xl leading-snug">{l}</li>)}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
