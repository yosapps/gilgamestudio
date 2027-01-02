import 'server-only';
import { project, type Asset } from './itch-catalog';

const studio = 'https://gilgamestudio.itch.io';

async function readPage(url: string, signal: AbortSignal) {
  const response = await fetch(url, {
    headers: { 'Accept-Language': 'en' },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.any([signal, AbortSignal.timeout(5000)]),
  });
  if (!response.ok) throw new Error('itch.io profile unavailable');
  return response.text();
}

// The public project page has separate schema.org breadcrumbs and product data.
function readAsset(html: string, url: string, cover?: string): Asset | null {
  const blocks = [
    ...html.matchAll(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ]
    .flatMap((match) => {
      try {
        const parsed = JSON.parse(match[1]);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        return [];
      }
    })
    .filter((block) => block && typeof block === 'object');
  const categories = blocks.find(
    (b) => b['@type'] === 'BreadcrumbList',
  )?.itemListElement;
  if (!categories?.length) throw new Error('Missing project category');
  const ids = categories.map(
    (entry: { item?: Record<string, string> | string }) =>
      typeof entry.item === 'string' ? entry.item : entry.item?.['@id'],
  );
  if (!ids.includes('https://itch.io/game-assets')) return null;
  const product = blocks.find((b) => b['@type'] === 'Product');
  if (!product) throw new Error('Missing project metadata');
  const offer = product?.offers;
  const price =
    offer?.priceCurrency === 'JPY' && /^\d+$/.test(offer.price)
      ? Number(offer.price)
      : ids.includes('https://itch.io/game-assets/free')
        ? 0
        : null;
  const dateText = html.match(
    /<td>Published<\/td>\s*<td><abbr title="([^"]+)"/i,
  )?.[1];
  const date = Date.parse(dateText?.replace(' @ ', ' ') ?? '');
  return project.parse({
    classification: 'assets',
    published: true,
    url,
    title: product?.name,
    short_text: product?.description,
    cover_url: cover,
    min_price: price,
    published_at: Number.isFinite(date) ? new Date(date).toISOString() : null,
  });
}

export async function fetchProfileAssets(
  apiAssets: Promise<Asset[]> = Promise.resolve([]),
): Promise<{ assets: Asset[]; incomplete: boolean }> {
  const signal = AbortSignal.timeout(20000);
  const profile = await readPage(studio + '/', signal);
  const links = new Map<string, string | undefined>();
  for (const tile of profile.matchAll(
    /<a\b[^>]*\bclass="[^"]*\bgame_link\b[^"]*"[^>]*>[\s\S]*?<\/a>/gi,
  )) {
    const url = tile[0].match(
      /\bhref="(https:\/\/gilgamestudio\.itch\.io\/[a-z0-9-]+)"/,
    )?.[1];
    if (!url) continue;
    const cover = tile[0].match(
      /(?:data-lazy_src|src)="(https:\/\/img\.itch\.zone\/[^"]+)"/,
    )?.[1];
    links.set(url, cover ?? links.get(url));
  }
  if (
    !links.size &&
    !profile.includes('user_game_grid') &&
    !profile.includes('no_games')
  )
    throw new Error('Missing itch.io grid');
  // API results are used only for URLs verified on this public profile.
  // If the API is stale, a newly listed URL still gets its own page fetched.
  const api = new Map((await apiAssets).map((asset) => [asset.url, asset]));
  let incomplete = false;
  const assets: Asset[] = [];
  const entries = [...links];
  for (let i = 0; i < entries.length; i += 6) {
    const batch = await Promise.allSettled(
      entries.slice(i, i + 6).map(async ([url, cover]) => {
        const asset = api.get(url);
        if (asset) return { ...asset, cover_url: cover ?? asset.cover_url };
        return readAsset(await readPage(url, signal), url, cover);
      }),
    );
    for (const result of batch) {
      if (result.status === 'rejected') {
        incomplete = true;
      } else if (result.value) {
        assets.push(result.value);
      }
    }
  }
  return {
    assets: assets.sort((a, b) =>
      (b.published_at ?? '').localeCompare(a.published_at ?? ''),
    ),
    incomplete,
  };
}
