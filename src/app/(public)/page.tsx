import { GilgameHunt } from '@/components/gilgame-hunt';
import { getTranslator } from '@/lib/locale-server';
import Link from '@/components/localized-link';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Gamepad2,
  Sparkles,
} from 'lucide-react';
import Image from 'next/image';
import { messages } from '@/lib/i18n';
import { ComingSoon } from '@/components/coming-soon';
import { getGames, getPosts, getSettings, siteUrl } from '@/lib/data';
import { ContactCTA } from '@/components/shell';
import { HeroArt } from '@/components/hero-art';
import { GameCard, PostCard } from '@/components/cards';
import { Reveal } from '@/components/reveal';
import { OfficialX } from '@/components/official-x';
import { studioBrand } from '@/lib/brand';
export default async function Home() {
  const t = await getTranslator();
  const [games, posts, s] = await Promise.all([
    getGames(),
    getPosts(),
    getSettings(),
  ]);
  return (
    <>
      <section className="hero">
        <HeroArt />
        <div className="hero-copy">
          <p className="hero-label">
            <Image
              src="/art/gem.svg"
              width={20}
              height={23}
              loading="eager"
              alt=""
            />
            INDIE GAME STUDIO
          </p>
          <h1>
            {t(messages.hero.headline)}
            <br />
            <span>{t(messages.hero.accent)}</span>
          </h1>
          <p className="hero-description">
            {t('見つける楽しさ。できたときのうれしさ。')}
            <br />
            {t('ギルガメと一緒に、心はずむ世界をつくっています。')}
          </p>
          <div className="hero-links">
            <Link className="button button-primary" href="/games">
              <Gamepad2 aria-hidden="true" />
              {t(messages.hero.games)}
              <ChevronRight size={17} aria-hidden="true" />
            </Link>
            <Link className="button" href="/blog">
              <BookOpen aria-hidden="true" />
              {t(messages.hero.journal)}
              <ChevronRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <svg
          className="hero-wave"
          viewBox="0 0 1440 50"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="white"
            d="M0 22Q120 -4 300 22T610 24C840 -10 910 58 1130 27Q1330 -2 1440 22V50H0Z"
          />
        </svg>
        <a className="hero-down" href="#selected" aria-label={t('ゲーム作品')}>
          <ChevronDown strokeWidth={3} aria-hidden="true" />
        </a>
      </section>
      <section className="home-section" id="selected">
        <SectionTitle
          icon="pad"
          title="Games"
          label={t('ゲーム作品')}
          href="/games"
          linkText={t('すべてのゲーム')}
        />
        {!games.length ? (
          <ComingSoon />
        ) : (
          <div className="games-grid">
            {games.slice(0, 3).map((g) => (
              <GameCard key={g.id} game={g} />
            ))}
          </div>
        )}
      </section>
      <section className="home-section journal-section">
        <SectionTitle
          icon="book"
          title="Journal"
          label={t('開発日誌')}
          href="/blog"
          linkText={t('すべての記事')}
        />
        {!posts.length ? (
          <ComingSoon kind="journal" />
        ) : (
          posts.slice(0, 3).map((p, i) => (
            <Reveal key={p.id}>
              <PostCard post={p} index={i} />
            </Reveal>
          ))
        )}
      </section>
      <section className="character-section" aria-labelledby="meet-gilgame">
        <div className="character-portrait">
          <span className="character-orbit" />
          <Image
            src="/gilgame-sit.png"
            alt={t('水色のからだ、金色の甲羅、青いクリスタルが目印のギルガメ')}
            width={420}
            height={420}
            sizes="(max-width:760px) 75vw, 420px"
            className="character-image"
          />
        </div>
        <div className="character-story">
          <p className="eyebrow">
            <Sparkles size={16} /> ABOUT THE STUDIO
          </p>
          <h2 id="meet-gilgame" className="character-hello">
            {t('こんにちは、ギルガメです。')}
          </h2>
          <p>{t(s.profile)}</p>
          <Link href="/about" className="text-link">
            {t('ギルガメとスタジオを知る')}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <div className="gilgame-hunt-strip">
        <GilgameHunt id="home" />
      </div>
      <OfficialX />
      <ContactCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: s.site_name,
            url: siteUrl(),
            description: t(s.description),
            sameAs: [studioBrand.x.url],
          }).replace(/</g, '\\u003c'),
        }}
      />
    </>
  );
}
function SectionTitle({
  icon,
  title,
  label,
  href,
  linkText,
}: {
  icon: 'pad' | 'book';
  title: string;
  label: string;
  href: string;
  linkText: string;
}) {
  return (
    <div className="section-heading">
      <h2>
        <Image
          src={`/art/${icon}.svg`}
          width={44}
          height={icon === 'pad' ? 30 : 34}
          alt=""
        />
        {title}
        <small>{label}</small>
      </h2>
      <Link className="text-link" href={href}>
        {linkText}
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}
