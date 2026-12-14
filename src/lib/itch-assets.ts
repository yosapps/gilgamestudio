import 'server-only';
import { unstable_cache } from 'next/cache';
import { fetchPublicAssets, type Asset } from './itch-catalog';

export type { Asset } from './itch-catalog';

const loadAssets = unstable_cache(
  () => fetchPublicAssets(process.env.ITCHIO_API_KEY!.trim()),
  ['itch-studio-assets'],
  { revalidate: 600 },
);

export async function getAssets(): Promise<Asset[] | null> {
  if (process.env.ITCHIO_API_KEY?.trim()) {
    try {
      return await loadAssets();
    } catch {
      console.warn('[itch.io] Live catalog unavailable, checking build snapshot.');
    }
  }
  const snapshot = process.env.ITCHIO_PUBLIC_ASSETS;
  return snapshot ? JSON.parse(snapshot) : null;
}
