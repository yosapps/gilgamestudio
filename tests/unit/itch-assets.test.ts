import { afterEach, expect, it, vi } from 'vitest';
import { getAssets } from '@/lib/itch-assets';

vi.mock('server-only', () => ({}));
vi.mock('next/cache', () => ({ unstable_cache: (fn: unknown) => fn }));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it('falls back to the snapshot when the profile is unavailable', async () => {
  const request = vi
    .fn()
    .mockResolvedValue(new Response(null, { status: 503 }));
  vi.stubGlobal('fetch', request);
  vi.stubEnv('ITCHIO_API_KEY', '');
  const snapshot = [{ title: 'Icons', min_price: 500 }];
  vi.stubEnv('ITCHIO_PUBLIC_ASSETS', JSON.stringify(snapshot));
  expect(await getAssets()).toEqual(snapshot);
  expect(request).toHaveBeenCalledTimes(1);
});

it('refreshes from the public profile without a key, excluding games and external links', async () => {
  vi.stubEnv('ITCHIO_API_KEY', '');
  vi.stubEnv('ITCHIO_PUBLIC_ASSETS', '[]');
  const studio = 'https://gilgamestudio.itch.io';
  const page = (category: string, price?: number) => {
    const item = { '@id': 'https://itch.io/' + category };
    const offer = price ? { price, priceCurrency: 'JPY' } : undefined;
    return new Response(
      [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { item },
            { item: { '@id': item['@id'] + '/free' } },
          ],
        },
        { '@type': 'Product', name: 'Crafting', offers: offer },
      ]
        .map(
          (block) =>
            '<script type="application/ld+json">' +
            JSON.stringify(block) +
            '</script>',
        )
        .join(''),
    );
  };
  const request = vi
    .fn()
    .mockResolvedValueOnce(
      new Response(
        [
          studio + '/paid',
          studio + '/free',
          studio + '/game',
          'https://other.itch.io/icons',
          studio + '/paid',
        ]
          .map(
            (url) => '<a class="title game_link" href="' + url + '">Icons</a>',
          )
          .join(''),
      ),
    )
    .mockResolvedValueOnce(page('game-assets', 980))
    .mockResolvedValueOnce(page('game-assets'))
    .mockResolvedValueOnce(page('games'));
  vi.stubGlobal('fetch', request);
  expect((await getAssets())?.map((asset) => asset.min_price)).toEqual([
    980, 0,
  ]);
  expect(request).toHaveBeenCalledTimes(4);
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

it('distinguishes outages from an empty catalog', async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ games: [] }));
  vi.stubGlobal('fetch', request);
  vi.stubEnv('ITCHIO_API_KEY', '');
  expect(await getAssets()).toBeNull();
  vi.stubEnv('ITCHIO_API_KEY', 'test');
  expect(await getAssets()).toEqual([]);
});
