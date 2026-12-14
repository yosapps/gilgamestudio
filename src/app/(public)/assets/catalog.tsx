'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, PackageOpen, Search, SearchX } from 'lucide-react';
import type { Asset } from '@/lib/itch-assets';
import type { Locale } from '@/lib/locale';
import styles from './assets.module.css';

const keywords = [
  ['pixel art', 'ドット絵', 'ピクセルアート'],
  ['icon', 'アイコン'],
  ['mining', '採掘', '鉱石'],
  ['alchemy', '錬金術'],
  ['crafting', 'クラフト'],
  ['sample', 'サンプル'],
  ['sprite', 'スプライト'],
  ['tileset', 'タイルセット'],
  ['music', '音楽', 'bgm'],
  ['sound effect', '効果音'],
];
const normalize = (s: string) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/(\d)\s*[×x]\s*(?=\d)/g, '$1x');

function matches(asset: Asset, words: string[]) {
  const original = normalize(asset.title + ' ' + (asset.short_text ?? ''));
  const aliases = keywords
    .filter((group) => group.some((term) => original.includes(term)))
    .flat();
  const price =
    asset.min_price === 0 ? '無料 free' : asset.min_price ? '有料 paid' : '';
  const index = [original, price, ...aliases].join(' ');
  return words.every((word) => index.includes(word));
}

export default function Catalog({
  assets,
  locale,
}: {
  assets: Asset[];
  locale: Locale;
}) {
  const ja = locale === 'ja';
  const [query, setQuery] = useState('');
  const [price, setPrice] = useState('all');
  const [order, setOrder] = useState('new');
  const words = normalize(query).trim().split(/\s+/);
  const results = assets.filter(
    (asset) =>
      (price === 'all' ||
        (price === 'free' ? asset.min_price === 0 : !!asset.min_price)) &&
      matches(asset, words),
  );
  if (order === 'name')
    results.sort((a, b) =>
      a.title.localeCompare(b.title, locale, { numeric: true }),
    );
  if (order === 'low')
    results.sort(
      (a, b) => (a.min_price ?? Infinity) - (b.min_price ?? Infinity),
    );
  const placeholder = ja
    ? '素材を検索（例：アイコン、採掘）'
    : 'Search assets by title or keyword';
  return (
    <>
      <div role="search" className={styles.tools}>
        <label>
          <Search size={20} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
          />
        </label>
        <select
          aria-label={ja ? '価格' : 'Price'}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        >
          <option value="all">{ja ? 'すべての価格' : 'All prices'}</option>
          <option value="free">{ja ? '無料' : 'Free'}</option>
          <option value="paid">{ja ? '有料' : 'Paid'}</option>
        </select>
        <select
          aria-label={ja ? '並べ替え' : 'Sort by'}
          value={order}
          onChange={(e) => setOrder(e.target.value)}
        >
          <option value="new">{ja ? '新着順' : 'Newest'}</option>
          <option value="name">{ja ? '名前順' : 'Name'}</option>
          <option value="low">{ja ? '価格の安い順' : 'Lowest price'}</option>
        </select>
      </div>
      <div className={styles.summary}>
        <span role="status">
          {ja
            ? `${assets.length} 件中 ${results.length} 件`
            : `${results.length} of ${assets.length} ${assets.length === 1 ? 'asset' : 'assets'}`}
        </span>
        {(query || price !== 'all') && (
          <button
            onClick={() => {
              setQuery('');
              setPrice('all');
            }}
          >
            {ja ? '検索条件をクリア' : 'Clear filters'}
          </button>
        )}
      </div>
      <div className={styles.grid}>
        {results.map((asset, i) => (
          <a
            className={styles.card}
            key={asset.url}
            href={asset.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className={styles.cover}>
              {asset.cover_url ? (
                <Image
                  src={asset.cover_url}
                  width={315}
                  height={250}
                  unoptimized
                  alt=""
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              ) : (
                <PackageOpen size={64} />
              )}
            </div>
            <div className={styles.details}>
              <div className={styles.meta}>
                {asset.min_price != null && (
                  <strong>
                    {asset.min_price === 0
                      ? ja
                        ? '無料'
                        : 'Free'
                      : ja
                        ? asset.min_price.toLocaleString('ja-JP') + '円'
                        : 'JPY ' + asset.min_price.toLocaleString('en-US')}
                  </strong>
                )}
                {asset.published_at && (
                  <time dateTime={asset.published_at}>
                    {asset.published_at.slice(0, 10).replaceAll('-', '.')}
                  </time>
                )}
              </div>
              <h2>{asset.title}</h2>
              {asset.short_text && <p>{asset.short_text}</p>}
              <span className="button button-primary">
                {ja ? 'itch.io で見る' : 'View on itch.io'}{' '}
                <ArrowUpRight size={17} />
              </span>
            </div>
          </a>
        ))}
      </div>
      {!results.length && (
        <div className={styles.empty}>
          <SearchX size={36} />
          <p>
            {ja
              ? '条件に合う素材がありません。キーワードや価格を変えてみてください。'
              : 'No matches. Try a different keyword or price.'}
          </p>
        </div>
      )}
    </>
  );
}
