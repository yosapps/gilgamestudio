import 'server-only';
import { project, type Asset } from './itch-catalog';

const studio = 'https://gilgamestudio.itch.io';

async function readPage(url: string, signal: AbortSignal) {
  const response = await fetch(url, {
    headers: { 'Accept-Language': 'en' },
    cache: 'no-store',
    redirect: 'error',
    signal,
  });
  if (!response.ok) throw new Error('itch.io profile unavailable');
  return response.text();
}

// The public project page has separate schema.org breadcrumbs and product data.
function readAsset(html: string, url: string, cover?: string): Asset | null {
  const blocks = Array.from(
    html.matchAll(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
    ),
    (match) => JSON.parse(match[1]),
  );
  const categories = blocks.find(
    (b) => b['@type'] === 'BreadcrumbList',
  )?.itemListElement;
  if (!categories?.length) throw new Error('Missing project category');
  const ids = categories.map(
    (entry: { item: Record<string, string> }) => entry.item['@id'],
  );
  if (!ids.includes('https://itch.io/game-assets')) return null;
  const product = blocks.find((b) => b['@type'] === 'Product');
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

export async function fetchProfileAssets(): Promise<Asset[]> {
  const signal = AbortSignal.timeout(10000);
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
  if (!links.size && !profile.includes('user_game_grid'))
    throw new Error('Missing itch.io grid');
  const assets: Asset[] = [];
  const entries = [...links];
  for (let i = 0; i < entries.length; i += 4) {
    const batch = await Promise.all(
      entries
        .slice(i, i + 4)
        .map(async ([url, cover]) =>
          readAsset(await readPage(url, signal), url, cover),
        ),
    );
    for (const asset of batch) if (asset) assets.push(asset);
  }
  return assets.sort((a, b) =>
    (b.published_at ?? '').localeCompare(a.published_at ?? ''),
  );
}
