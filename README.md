# Site de Virginie Porte

Psychologue clinicienne et sexologue à Dormans. Next.js 16, Tailwind 4, Supabase, Cloudflare Workers.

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

## Déployer sur Cloudflare Workers
Offre gratuite, avec `@opennextjs/cloudflare`. Le stockage KV et la base D1 existent déjà, leurs identifiants sont dans `wrangler.jsonc`. Pour changer de compte Cloudflare, les recréer :
```bash
npx wrangler login
npx wrangler kv namespace create NEXT_INC_CACHE_KV
npx wrangler d1 create virginie-porte-cache
```
Puis reporter les deux nouveaux identifiants dans `wrangler.jsonc`. Ce ne sont pas des secrets.

```bash
npm run preview   # le site dans le moteur de Cloudflare, en local
npm run deploy    # mise en ligne
```
Cloudflare construit et déploie le site à chaque fusion dans `main`. Les variables `NEXT_PUBLIC_*` sont figées au moment du build et viennent de `.env.production`. Ce fichier est public : aucune clé secrète dedans. En local, `.env.local` passe avant lui, y compris pour `npm run deploy`.

### Cache
- Les pages publiques sont servies depuis KV, sans lancer Next.js.
- Une modification dans `/admin` marque toutes les pages comme périmées. La première visite reçoit encore l'ancienne version et déclenche la nouvelle, prête en quelques secondes.
- Les pages se régénèrent aussi au plus une fois par heure.

### Limites à connaître
- L'offre gratuite accorde 10 ms de processeur par requête. Les pages en cache visent cette limite. `/admin` et la régénération des pages la dépassent au démarrage à froid : si des erreurs 1102 apparaissent, il faut l'offre payante de Workers.
- `proxy.ts` tourne sur le runtime Node.js, que l'adaptateur classe comme expérimental. Retester la connexion à `/admin` avec `npm run preview` avant chaque mise à jour de Next.js ou de l'adaptateur.
- Les photos sont servies telles quelles, sans redimensionnement.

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
- [ ] `NEXT_PUBLIC_SITE_URL` avec le vrai domaine dans `.env.production`
- [ ] Cloudflare : Web Analytics et Bot Fight Mode désactivés (la page Confidentialité annonce ni statistiques ni cookie)
- [ ] `enLigne: true` dans `config/site.config.ts` (sinon Google n'indexe pas)
