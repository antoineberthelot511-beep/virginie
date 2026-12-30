import { defineCloudflareConfig, type OpenNextConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";
import d1NextTagCache, { D1NextModeTagCache } from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

const config: OpenNextConfig = defineCloudflareConfig({
  // Pages prérendues. KV plutôt que R2, qui demande un moyen de paiement même en offre gratuite.
  incrementalCache: kvIncrementalCache,
  // Dates des revalidatePath. D1 plutôt que KV, dont les écritures peuvent mettre 60 s à se propager.
  tagCache: d1NextTagCache,
  // Régénère les pages en arrière-plan et réessaie en cas d'échec.
  queue: doQueue,
  // Sert les pages en cache sans charger le serveur Next.js : indispensable avec 10 ms de processeur.
  enableCacheInterception: true,
});

/**
 * Après un revalidatePath, OpenNext fait attendre le premier visiteur pendant le rendu, bien au-delà de 10 ms :
 * Cloudflare pourrait lui répondre par une erreur 1102. Ici, la page invalidée est « périmée » : l'ancienne version
 * reste servie pendant que la file produit la nouvelle. Le serveur garde le cache d'origine, donc relit bien Supabase.
 */
class TagCachePublic extends D1NextModeTagCache {
  async hasBeenRevalidated() {
    return false;
  }
  async isStale(tags: string[], lastModified?: number) {
    return (await super.hasBeenRevalidated(tags, lastModified)) || super.isStale(tags, lastModified);
  }
}
const tagCachePublic = new TagCachePublic();
if (config.middleware?.external && config.middleware.override) {
  config.middleware.override.tagCache = () => tagCachePublic;
}

export default config;
