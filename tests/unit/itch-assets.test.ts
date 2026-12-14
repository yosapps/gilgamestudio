import { afterEach, expect, it, vi } from 'vitest';
import { getAssets } from '@/lib/itch-assets';

vi.mock('server-only', () => ({}));
vi.mock('next/cache', () => ({ unstable_cache: (fn: unknown) => fn }));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it('uses the public build snapshot without fetching when SSR has no key', async () => {
  const request = vi.fn();
  vi.stubGlobal('fetch', request);
  vi.stubEnv('ITCHIO_API_KEY', '');
  const snapshot = [{ title: 'Icons', min_price: 500 }];
  vi.stubEnv('ITCHIO_PUBLIC_ASSETS', JSON.stringify(snapshot));
  expect(await getAssets()).toEqual(snapshot);
  expect(request).not.toHaveBeenCalled();
});

it('returns only public studio assets without account statistics', async () => {
  vi.stubEnv('ITCHIO_API_KEY', 'test');
  const asset = {
    title: 'Icons',
    url: 'https://gilgamestudio.itch.io/icons',
    published: true,
    classification: 'assets',
    min_price: 0,
  };
  const games = [
    { ...asset, views_count: 50, earnings: [100] },
    { ...asset, published: false },
    { ...asset, classification: 'game' },
    { ...asset, url: 'https://other.itch.io/icons' },
  ];
  vi.stubGlobal('fetch', async () => Response.json({ games }));
  expect(await getAssets()).toEqual([asset]);
});

it('distinguishes missing credentials and outages from an empty catalog', async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ games: [] }));
  vi.stubGlobal('fetch', request);
  vi.stubEnv('ITCHIO_API_KEY', '');
  expect(await getAssets()).toBeNull();
  expect(request).not.toHaveBeenCalled();
  vi.stubEnv('ITCHIO_API_KEY', 'test');
  expect(await getAssets()).toBeNull();
  expect(await getAssets()).toEqual([]);
});
