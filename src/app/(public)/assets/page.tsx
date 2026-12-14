import { ArrowUpRight, Boxes } from 'lucide-react';
import { getLocale } from '@/lib/locale-server';
import { alternates } from '@/lib/features';
import { getAssets } from '@/lib/itch-assets';
import Catalog from './catalog';
import styles from './assets.module.css';

const description = {
  ja: 'Gilgame studio が itch.io で配布しているゲーム制作素材を探せます。',
  en: 'Browse game assets published by Gilgame studio on itch.io.',
};

export async function generateMetadata() {
  const locale = await getLocale();
  return {
    title: 'Assets',
    description: description[locale],
    alternates: alternates('/assets', locale),
  };
}

export default async function AssetsPage() {
  const [locale, assets] = await Promise.all([getLocale(), getAssets()]);
  const ja = locale === 'ja';
  return (
    <div className={'page-wrap ' + styles.page}>
      <div className="page-intro">
        <p className="eyebrow">
          <Boxes size={18} /> GAME DEVELOPMENT KIT
        </p>
        <h1>
          Assets<span className="violet">.</span>
        </h1>
        <p>{description[locale]}</p>
      </div>
      {assets?.length ? (
        <Catalog assets={assets} locale={locale} />
      ) : (
        <div className={styles.empty}>
          <p>
            {assets
              ? ja
                ? '現在公開中の素材はありません。'
                : 'No assets have been published yet.'
              : ja
                ? '素材を読み込めませんでした。itch.io で直接ご覧いただけます。'
                : 'Unable to load assets. Visit our itch.io page to browse directly.'}
          </p>
          <a
            className="text-link"
            href="https://gilgamestudio.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Gilgame studio on itch.io <ArrowUpRight size={18} />
          </a>
        </div>
      )}
    </div>
  );
}
