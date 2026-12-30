export default function PageLegale({ titre, sections }: { titre: string; sections: { titre: string; contenu: React.ReactNode }[] }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <h1 className="text-4xl md:text-6xl">{titre}</h1>
      {sections.map((s) => (
        <section key={s.titre} className="mt-10 space-y-3">
          <h2 className="text-2xl">{s.titre}</h2>
          {s.contenu}
        </section>
      ))}
    </div>
  );
}
