import 'server-only';
import { unstable_cache } from 'next/cache';
import { fetchPublicAssets, type Asset } from './itch-catalog';
import { fetchProfileAssets } from './itch-profile';

export type { Asset } from './itch-catalog';

const loadAssets = unstable_cache(
  async () => {
    const key = process.env.ITCHIO_API_KEY?.trim();
    if (key) {
      try {
        return await fetchPublicAssets(key);
      } catch {
        console.warn('[itch.io] API unavailable, checking public profile.');
      }
    }
    return fetchProfileAssets();
  },
  ['itch-studio-assets-v2'],
  { revalidate: 120 },
);

export async function getAssets(): Promise<Asset[] | null> {
  try {
    return await loadAssets();
  } catch {
    console.warn(
      '[itch.io] Live catalog unavailable, checking build snapshot.',
    );
  }
  const snapshot = process.env.ITCHIO_PUBLIC_ASSETS;
  return snapshot ? JSON.parse(snapshot) : null;
}
