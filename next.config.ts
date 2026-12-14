import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { fetchPublicAssets } from './src/lib/itch-catalog';
const config: NextConfig = {
  output: 'standalone',
  allowedDevOrigins: ['host.docker.internal'],
  // Resolve metadata/publication before sending headers, including for missing records.
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/media/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
    ];
  },
};
export default async function nextConfig(phase: string): Promise<NextConfig> {
  if (phase !== PHASE_PRODUCTION_BUILD) return config;
  const key = process.env.ITCHIO_API_KEY?.trim();
  if (!key) {
    console.info(
      '[itch.io] Using live public profile without a build snapshot.',
    );
    return config;
  }
  // Amplify Hosting supplies the key at build time. Only embed public fields.
  const assets = await fetchPublicAssets(key).catch(() => {
    console.warn('[itch.io] Snapshot unavailable. Using live public profile.');
    return null;
  });
  if (assets)
    console.info(`[itch.io] Public assets at build time: ${assets.length}`);
  return {
    ...config,
    // The persistent Turbopack cache can retain build environment values.
    experimental: { turbopackFileSystemCacheForBuild: false },
    env: assets ? { ITCHIO_PUBLIC_ASSETS: JSON.stringify(assets) } : {},
  };
}
