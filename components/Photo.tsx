import Image from "next/image";

/** Affiche la photo, ou un emplacement neutre tant qu'elle n'a pas été ajoutée dans l'admin. */
export default function Photo({ src, alt, attente, className = "", priority = false }: {
  src: string | null; alt: string; attente: string; className?: string; priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-mousse ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill preload={priority} sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
      ) : (
        <p className="absolute inset-0 grid place-items-center p-8 text-center text-sauge">{attente}</p>
      )}
    </div>
  );
}
