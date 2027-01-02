import 'server-only';
import { fetchPublicAssets, type Asset } from './itch-catalog';
import { fetchProfileAssets } from './itch-profile';

export type { Asset } from './itch-catalog';

export type AssetCatalog = {
  assets: Asset[];
  checkedAt: string;
  incomplete: boolean;
};

const TTL = 120_000;
const RETRY_TTL = 20_000;
let cached: { value: AssetCatalog | null; expires: number } | undefined;
let pending: Promise<AssetCatalog | null> | undefined;

async function loadAssets(): Promise<AssetCatalog | null> {
  const key = process.env.ITCHIO_API_KEY?.trim();
  // The public profile is the authority for visibility. profile/games can
  // contain unpublished, unlisted and editable projects from other accounts.
  const api = key
    ? fetchPublicAssets(key).catch(() => {
        console.warn('[itch.io] API unavailable; using public project pages.');
        return [];
      })
    : Promise.resolve([]);
  try {
    const result = await fetchProfileAssets(api);
    return { ...result, checkedAt: new Date().toISOString() };
  } catch {
    console.warn('[itch.io] Public profile unavailable; will retry shortly.');
    return null;
  }
}

// A bounded per-server cache with a blocking refresh after expiry. Unlike
// stale-while-revalidate or a build-time snapshot, a new request after the
// TTL never silently receives the old catalog if the upstream fails.
export function getAssets(): Promise<AssetCatalog | null> {
  if (cached && Date.now() < cached.expires)
    return Promise.resolve(cached.value);
  if (!pending) {
    pending = loadAssets()
      .then((value) => {
        cached = {
          value,
          expires: Date.now() + (value && !value.incomplete ? TTL : RETRY_TTL),
        };
        return value;
      })
      .finally(() => {
        pending = undefined;
      });
  }
  return pending;
}
