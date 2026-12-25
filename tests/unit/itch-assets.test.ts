import { afterEach, beforeEach, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));
const studio = 'https://gilgamestudio.itch.io';
const asset = (slug: string, title = slug) => ({
  title,
  url: studio + '/' + slug,
  published: true,
  classification: 'assets',
  min_price: 0,
});
const profile = (...urls: string[]) =>
  new Response(
    '<div class="user_game_grid">' +
      urls
        .map((url) => '<a class="title game_link" href="' + url + '">Icons</a>')
        .join('') +
      '</div>',
  );
const page = (category = 'game-assets', price?: number) => {
  const item = { '@id': 'https://itch.io/' + category };
  return new Response(
    [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { item },
          { item: { '@id': item['@id'] + (price ? '/paid' : '/free') } },
        ],
      },
      {
        '@type': 'Product',
        name: 'Crafting',
        offers: price ? { price, priceCurrency: 'JPY' } : undefined,
      },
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

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv('ITCHIO_API_KEY', '');
  vi.stubEnv('ITCHIO_PUBLIC_ASSETS', '');
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
const fresh = async () => (await import('@/lib/itch-assets')).getAssets;

it('does not show an outdated build snapshot when the profile is unavailable', async () => {
  vi.stubEnv('ITCHIO_PUBLIC_ASSETS', JSON.stringify([asset('old')]));
  const request = vi
    .fn()
    .mockResolvedValue(new Response(null, { status: 503 }));
  vi.stubGlobal('fetch', request);
  expect(await (await fresh())()).toBeNull();
  expect(request).toHaveBeenCalledTimes(1);
});

it('refreshes without a key, excluding non-assets, external links and duplicates', async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(
      profile(
        studio + '/paid',
        studio + '/free',
        studio + '/game',
        'https://other.itch.io/icons',
        studio + '/paid',
      ),
    )
    .mockResolvedValueOnce(page('game-assets', 980))
    .mockResolvedValueOnce(page())
    .mockResolvedValueOnce(page('games'));
  vi.stubGlobal('fetch', request);
  const result = await (await fresh())();
  expect(result?.assets.map((entry) => entry.min_price)).toEqual([980, 0]);
  expect(result?.incomplete).toBe(false);
  expect(result?.checkedAt).toBeTruthy();
  expect(request).toHaveBeenCalledTimes(4);
});

it('uses API metadata only for public profile URLs and fetches newly published missing API entries', async () => {
  vi.stubEnv('ITCHIO_API_KEY', 'test');
  const known = asset('known');
  const games = [
    { ...known, views_count: 50, earnings: [100] },
    asset('unlisted'),
    { ...asset('draft'), published: false },
    { ...asset('game'), classification: 'game' },
    { ...asset('external'), url: 'https://other.itch.io/icons' },
  ];
  const request = vi.fn(async (url: string) => {
    if (url.startsWith('https://api.itch.io/')) return Response.json({ games });
    if (url === studio + '/')
      return profile(known.url, studio + '/new', studio + '/game');
    return url.endsWith('/game') ? page('games') : page('game-assets', 980);
  });
  vi.stubGlobal('fetch', request);
  const result = await (await fresh())();
  expect(result?.assets).toHaveLength(2);
  expect(result?.assets[0]).toEqual(known);
  expect(result?.assets[1]?.url).toBe(studio + '/new');
  expect(request).toHaveBeenCalledTimes(4);
  expect(request.mock.calls.flat()).not.toContain(studio + '/unlisted');
  expect(request.mock.calls.flat()).not.toContain(studio + '/draft');
});

it('falls back to public project pages on API error', async () => {
  vi.stubEnv('ITCHIO_API_KEY', 'test');
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) =>
      url.startsWith('https://api.itch.io/')
        ? new Response(null, { status: 401 })
        : url === studio + '/'
          ? profile(studio + '/new')
          : page(),
    ),
  );
  expect((await (await fresh())())?.assets[0]?.url).toBe(studio + '/new');
});

it('retains healthy projects if one project fails, then refreshes after 20 seconds', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-12-25T00:00:00Z'));
  let fail = true;
  const request = vi.fn(async (url: string) =>
    url === studio + '/'
      ? profile(studio + '/healthy', studio + '/broken')
      : fail && url.endsWith('/broken')
        ? new Response(null, { status: 503 })
        : page(),
  );
  vi.stubGlobal('fetch', request);
  const get = await fresh();
  const first = await get();
  expect(first?.assets).toHaveLength(1);
  expect(first?.incomplete).toBe(true);
  fail = false;
  vi.setSystemTime(new Date('2026-12-25T00:00:19Z'));
  expect(await get()).toEqual(first);
  vi.setSystemTime(new Date('2026-12-25T00:00:20Z'));
  expect((await get())?.assets).toHaveLength(2);
  expect((await get())?.incomplete).toBe(false);
});

it('waits for a live refresh after 120 seconds and removes projects no longer on the profile', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-12-25T00:00:00Z'));
  let urls = [studio + '/old'];
  const request = vi.fn(async (url: string) =>
    url === studio + '/' ? profile(...urls) : page(),
  );
  vi.stubGlobal('fetch', request);
  const get = await fresh();
  const [first, same] = await Promise.all([get(), get()]);
  expect(first).toEqual(same);
  expect(request).toHaveBeenCalledTimes(2);
  urls = [studio + '/new'];
  vi.setSystemTime(new Date('2026-12-25T00:01:59Z'));
  expect(await get()).toEqual(first);
  vi.setSystemTime(new Date('2026-12-25T00:02:00Z'));
  const second = await get();
  expect(second?.assets.map((entry) => entry.url)).toEqual(urls);
  expect(second?.checkedAt).not.toBe(first?.checkedAt);
  expect(request).toHaveBeenCalledTimes(4);
});

it('distinguishes outages from an empty public catalog', async () => {
  vi.stubGlobal('fetch', async () => profile());
  const result = await (await fresh())();
  expect(result?.assets).toEqual([]);
  expect(result?.incomplete).toBe(false);
});
