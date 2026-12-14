import { z } from 'zod';

export const project = z.object({
  published: z.literal(true),
  classification: z.literal('assets'),
  title: z.string().min(1),
  url: z.url({ protocol: /^https$/, hostname: /^gilgamestudio\.itch\.io$/ }),
  cover_url: z
    .url({ protocol: /^https$/, hostname: /^img\.itch\.zone$/ })
    .nullish()
    .catch(null),
  short_text: z.string().nullish(),
  // Gilgame studio prices are in whole yen. The API omits the currency.
  min_price: z.number().int().nonnegative().nullish(),
  published_at: z.string().nullish(),
});

export type Asset = z.infer<typeof project>;

export async function fetchPublicAssets(key: string) {
  const response = await fetch('https://api.itch.io/profile/games', {
    headers: {
      Authorization: `Bearer ${key}`,
    },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`itch.io HTTP ${response.status}`);
  const { games } = z
    .object({ games: z.array(z.unknown()) })
    .parse(await response.json());
  // Only cache public fields. The account response also includes private statistics.
  return games
    .flatMap((game) => {
      const parsed = project.safeParse(game);
      return parsed.success ? [parsed.data] : [];
    })
    .sort((a, b) =>
      (b.published_at ?? '').localeCompare(a.published_at ?? ''),
    );
}
