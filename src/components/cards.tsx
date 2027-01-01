import { isStudioWebArt } from '@/lib/studio-web-games';
import { getTranslator } from '@/lib/locale-server';
import Image from 'next/image';
import Link from '@/components/localized-link';
import { ArrowUpRight, ArrowRight, Play } from 'lucide-react';
import { primaryAction } from '@/lib/features';
import type { Game, Post } from '@/lib/types';
export async function GameCard({ game }: { game: Game }) {
  const t = await getTranslator();
  const art = game.card_art || game.cover_url;
  const action = primaryAction(game);

  return (
    <article className="game-tile">
      <Link href={`/games/${game.slug}`} className="game-card">
        <div className="game-image">
          {art && (
            <Image
              src={art}
              unoptimized={isStudioWebArt(art)}
              alt=""
              fill
              sizes="(max-width: 700px) 90vw, (max-width: 1000px) 43vw, 30vw"
            />
          )}
        </div>
        <div className="game-info">
          <p className="game-meta">
            {game.genre}
            <span>{t(game.development_status)}</span>
          </p>
          <h3>
            {game.title}
            <ArrowRight size={21} aria-hidden="true" />
          </h3>
          <p>{game.card_summary || game.description}</p>
        </div>
      </Link>
      {action?.label === 'ブラウザで遊ぶ' && (
        <a
          href={action.url}
          target="_blank"
          rel="noopener noreferrer"
          className="game-play"
          aria-label={`${game.title} — ${t(action.label)} (${t('新しいタブで開きます')})`}
        >
          <Play size={15} fill="currentColor" aria-hidden="true" />
          {t(action.label)}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
export function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  return (
    <Link className="post-row" href={`/blog/${post.slug}`}>
      <span className="post-number">0{index + 1}</span>
      <div className="post-thumb">
        {post.cover_url && (
          <Image src={post.cover_url} alt="" fill sizes="160px" />
        )}
      </div>
      <div className="post-summary">
        <div className="post-meta">
          <span>{post.category}</span>
          <time dateTime={post.published_at || ''}>
            {post.published_at?.slice(0, 10).replaceAll('-', '.')}
          </time>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
      </div>
      <ArrowUpRight className="post-arrow" size={24} />
    </Link>
  );
}
