import Link from "next/link";
import { Plus } from "lucide-react";
import BoutonAppel from "@/components/BoutonAppel";
import Photo from "@/components/Photo";
import { lienPlan, siteConfig } from "@/config/site.config";
import { getCabinet, getFaq } from "@/lib/contenu";

const SITUATIONS = [
  { vecu: "Vous avez perdu quelqu'un, ou une relation s'est terminée.", terme: "Deuil, séparation" },
  { vecu: "Votre travail vous épuise, ou vous y subissez du harcèlement.", terme: "Épuisement professionnel, harcèlement" },
  { vecu: "Un événement, récent ou ancien, continue de vous hanter.", terme: "Psychotraumatisme", href: "/psychotraumatisme" },
  { vecu: "Vous attendez un enfant ou venez d'en avoir un, et c'est difficile.", terme: "Grossesse, période post-natale", href: "/perinatalite" },
  { vecu: "L'angoisse, la tristesse ou des pensées qui tournent prennent trop de place.", terme: "Dépression, anxiété généralisée, TOC" },
  { vecu: "La nourriture ou une consommation vous échappe.", terme: "Troubles du comportement alimentaire, addictions" },
];

export default async function Accueil() {
  const [cabinet, faq] = await Promise.all([getCabinet(), getFaq()]);
  const { adresse, formations, name } = siteConfig;

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-end gap-10 px-6 pt-10 pb-16 md:grid-cols-[1.25fr_1fr] md:gap-16 md:pt-20 md:pb-24">
        <div>
          <h1 className="text-[2.7rem] md:text-[4.6rem]">
            Psychologue et sexologue <em className="text-brique">à Dormans</em>
          </h1>
          <p className="mt-7 max-w-lg text-xl text-gris">
            Je suis {name}, psychologue clinicienne. Je reçois des adultes, des adolescents et des couples, au cabinet ou en visio.
          </p>
          <BoutonAppel className="mt-9 max-md:hidden" />
          <p className="mt-5 text-gris">Séance à {cabinet.honoraires}. Le premier rendez-vous se prend par téléphone.</p>
        </div>
        <Photo
          src={cabinet.photo_portrait_url}
          alt={`${name}, dans son cabinet de Dormans`}
          attente="Portrait de Virginie à venir"
          className="aspect-[4/5] rounded-t-full"
          priority
        />
      </section>

      <section className="bg-sauge text-papier">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h2 className="max-w-2xl text-4xl md:text-6xl">Vous traversez peut-être ceci</h2>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {SITUATIONS.map((s) => (
              <li key={s.terme} className="border-t border-white/20 py-7">
                <p className="font-titre text-2xl leading-snug">{s.vecu}</p>
                <p className="mt-2 text-mousse">
                  {s.href ? <Link href={s.href} className="underline underline-offset-4 hover:text-white">{s.terme}</Link> : s.terme}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <h2 className="text-4xl md:text-6xl">Parler de sexualité, seul ou à deux</h2>
        <div className="max-w-lg md:pt-3">
          <p>
            Je suis aussi sexologue. Baisse du désir, plaisir absent, douleurs : ces difficultés peuvent avoir une origine physique, émotionnelle ou relationnelle.
          </p>
          <p className="mt-4">Vous pouvez venir seul ou en couple.</p>
          <Link href="/sexologie" className="mt-6 inline-block font-semibold text-brique underline underline-offset-4">
            Les consultations de sexologie
          </Link>
        </div>
      </section>

      <section className="bg-lin">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:py-28">
          <Photo src={cabinet.photo_cabinet_url} alt="La pièce de consultation" attente="Photo du cabinet à venir" className="aspect-[4/3]" />
          <div>
            <h2 className="text-4xl md:text-5xl">Un espace de parole neutre et bienveillant</h2>
            <p className="mt-6">
              Nous partons de ce que vous vivez aujourd&apos;hui, ici et maintenant. Les consultations vous aident à reprendre confiance, à retrouver vos ressources et à ouvrir d&apos;autres possibilités.
            </p>
            <p className="mt-4">
              Je reçois aussi bien pour une difficulté passagère que pour une souffrance installée depuis longtemps.
            </p>
          </div>
        </div>
      </section>

      <section id="parcours" className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1fr_1.4fr] md:gap-16 md:py-28">
        <h2 className="text-4xl md:text-5xl">Formations</h2>
        <ul>
          {formations.map((f) => (
            <li key={f} className="border-t border-sauge/25 py-4 font-titre text-xl last:border-b">{f}</li>
          ))}
        </ul>
      </section>

      <section id="infos" className="border-t border-lin bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h2 className="text-4xl md:text-6xl">Tarif et accès</h2>
          <dl className="mt-12 grid gap-10 md:grid-cols-3">
            <div>
              <dt className="font-semibold">La séance</dt>
              <dd className="mt-2">
                <span className="block font-titre text-5xl">{cabinet.honoraires}</span>
                {cabinet.duree_seance && <span className="mt-2 block">{cabinet.duree_seance}</span>}
                <span className="mt-3 block text-gris">Non conventionnée, hors dispositif Mon soutien psy.</span>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Le règlement</dt>
              <dd className="mt-2">{cabinet.moyens_paiement}.<span className="mt-3 block text-gris">Pas de carte bancaire.</span></dd>
            </div>
            <div>
              <dt className="font-semibold">Le cabinet</dt>
              <dd className="mt-2">
                {adresse.rue}<br />{adresse.codePostal} {adresse.ville}
                <span className="mt-3 block text-gris">{adresse.acces}. Accessible aux personnes à mobilité réduite.</span>
                {cabinet.horaires && <span className="mt-3 block">{cabinet.horaires}</span>}
                <a href={lienPlan} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-brique underline underline-offset-4">
                  Voir l&apos;itinéraire
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {faq.length > 0 && (
        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1fr_1.4fr] md:gap-16 md:py-28">
          <h2 className="text-4xl md:text-5xl">Avant d&apos;appeler</h2>
          <div>
            {faq.map((q) => (
              <details key={q.id} className="group border-t border-sauge/25 last:border-b">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-titre text-xl">
                  {q.question}
                  <Plus aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="max-w-xl whitespace-pre-line pb-6 text-gris">{q.reponse}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="bg-sauge text-papier">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h2 className="max-w-3xl text-4xl md:text-6xl">Le premier pas est un appel</h2>
          <p className="mt-5 max-w-lg text-mousse">Dites simplement que vous souhaitez un rendez-vous. Vous n&apos;avez pas à tout raconter au téléphone.</p>
          <BoutonAppel clair className="mt-9" />
        </div>
      </section>
    </>
  );
}
