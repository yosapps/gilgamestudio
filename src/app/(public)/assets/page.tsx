import { ArrowUpRight, Boxes } from 'lucide-react';
import { getLocale } from '@/lib/locale-server';
import { alternates } from '@/lib/features';
import { getAssets } from '@/lib/itch-assets';
import Catalog from './catalog';
import styles from './assets.module.css';

export const dynamic = 'force-dynamic';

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
  const [locale, catalog] = await Promise.all([getLocale(), getAssets()]);
  const assets = catalog?.assets;
  const ja = locale === 'ja';
  return (
    <div className={'page-wrap ' + styles.page}>
      <div className="page-intro">
        <p className="eyebrow">
          <Boxes size={18} /> ITCH.IO ASSET CATALOG
        </p>
        <h1>
          Assets<span className="violet">.</span>
        </h1>
        <p>{description[locale]}</p>
      </div>
      {catalog && (
        <div className={styles.syncStatus}>
          <span>
            {ja ? '最終取得：' : 'Last checked: '}
            <time dateTime={catalog.checkedAt}>
              {new Intl.DateTimeFormat(ja ? 'ja-JP' : 'en-US', {
                timeZone: 'Asia/Tokyo',
                dateStyle: 'medium',
                timeStyle: 'short',
              }).format(new Date(catalog.checkedAt))}{' '}
              JST
            </time>
          </span>
          <a
            className="text-link"
            href="https://gilgamestudio.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {ja ? 'itch.ioの公開一覧' : 'Public catalog on itch.io'}{' '}
            <ArrowUpRight size={16} />
          </a>
        </div>
      )}
      {catalog?.incomplete && (
        <p role="status" className={styles.syncWarning}>
          {ja
            ? '一部の素材を取得できませんでした。しばらくしてから再読み込みしてください。'
            : 'Some assets could not be loaded. Please refresh shortly.'}
        </p>
      )}
      {assets?.length ? (
        <Catalog assets={assets} locale={locale} />
      ) : (
        <div className={styles.empty}>
          <p>
            {catalog && !catalog.incomplete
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
