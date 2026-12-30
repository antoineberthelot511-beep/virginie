# Site de Virginie Porte

Psychologue clinicienne et sexologue à Dormans. Next.js 16, Tailwind 4, Supabase, Vercel.

## Démarrer
```bash
npm install
cp .env.example .env.local   # puis coller l'URL et la clé Supabase
npm run dev
```
Sans Supabase, le site s'affiche avec le contenu par défaut de `lib/contenu.ts`. Seul `/admin` a besoin de la base.

## Brancher Supabase
1. Créer un projet Supabase, région Paris.
2. SQL Editor : coller `supabase/migrations/001_init.sql`, puis Run.
3. Authentication > Users > Add user, avec Auto Confirm.
4. SQL Editor : coller `supabase/002_ajouter_admin.sql` avec le bon e-mail, puis Run.
5. Couper les inscriptions publiques dans les réglages Authentication.
6. Renseigner `.env.local`, relancer, se connecter sur `/admin`.

## Où modifier quoi
| Quoi | Où |
|---|---|
| Tarif, horaires, photos, bandeau, FAQ | `/admin` |
| Téléphone, adresse, formations, SIRET, RPPS | `config/site.config.ts` |
| Textes | `app/(site)/` |
| Couleurs et polices | `app/globals.css` |

## Règles du projet
- Aucune donnée de patient, donc pas de formulaire de contact.
- Pas d'avis de patients ni de promesse de résultat.
- Pas de cookie ni de traceur sur le site public.

## Avant la mise en ligne
- [ ] RPPS, SIRET, e-mail, intitulé exact du master
- [ ] Durée de séance, horaires, tarif couple et visio
- [ ] Portrait et photo du cabinet
- [ ] Textes et FAQ relus et validés par Virginie
- [ ] Adresse de l'hébergeur vérifiée dans `config/site.config.ts`
- [ ] `NEXT_PUBLIC_SITE_URL` avec le vrai domaine sur Vercel
- [ ] `enLigne: true` dans `config/site.config.ts` (sinon Google n'indexe pas)
