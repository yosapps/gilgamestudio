import type { Game } from './types';
import type { Locale } from './locale';

export const SURVIVORS_SLUG = 'gilgame-survivors';
export const SURVIVORS_PLAY_URL =
  '/web-games/gilgame-survivors/v0.1.0/index.html';
const date = '2026-12-25T14:00:00Z';
const cover = '/art/gilgame-survivors/cover.png';

export function studioWebGame(locale: Locale): Game {
  const en = locale === 'en';
  return {
    id: 'bc00e822-1bf7-4c6c-9502-1b7749c495df',
    slug: SURVIVORS_SLUG,
    title: 'GILGAME SURVIVORS',
    description: en
      ? 'Guardian of the Star Crystal. Protect the crystal with Gilgame in an original survival action roguelite. Play the free Japanese-language preview in your browser.'
      : '星結晶の守り手。ギルガメと星結晶を守るサバイバーアクション。ブラウザで無料の開発版を遊べます。',
    body: en
      ? 'Collect crystals, level up, and build a unique combination of six weapons and six accessories. Explore three regions, battle elites and bosses, and evolve ten weapons.\n\nTen-minute expeditions, three difficulty levels, permanent upgrades, and a bestiary encourage repeat play.\n\nControls: WASD / arrow keys, Space to dash, P or Esc to pause. Touch controls and controller input are included. Landscape mode is recommended on phones. Progress saves locally in your browser. Japanese UI; mobile device performance has not yet been verified. The first load downloads approximately 32 MB of Godot runtime.'
      : 'かわいらしい精霊たちの群れを退け、結晶を集めてレベルアップ！ 武器10種・進化10種、装備8種から自分だけのビルドを組み立てます。\n\n草原・雪原・古代遺跡の3フィールド、10分＋最終ボス、難易度3段階、宝箱・祭壇・永久強化・図鑑など、繰り返し遊ぶ楽しさを用意しました。\n\nWASD／矢印キーで移動、SPACEでダッシュ、P／ESCで休憩。コントローラー・タッチ操作にも対応し、スマホは横画面推奨です。セーブは端末内。初回プレイ時にGodotの実行エンジン約32MBを取得します。現時点では開発版で、スマホ実機の動作・難易度は今後調整します。',
    cover_url: cover,
    genre: en ? 'Survival action roguelite' : 'サバイバーアクション',
    source_genre: 'サバイバーアクション',
    content_locale: locale,
    development_status: 'プロトタイプ',
    status: 'published',
    sort_order: -1,
    release_date: null,
    tags: en
      ? ['Browser game', 'Roguelite', 'Pixel art']
      : ['ブラウザゲーム', 'ローグライト', 'ドット絵'],
    technologies: ['Godot 4.8', 'GDScript', 'WebGL 2'],
    screenshots: [
      '/art/gilgame-survivors/setup.png',
      '/art/gilgame-survivors/gameplay.png',
      '/art/gilgame-survivors/result.png',
    ],
    trailer_url: '',
    primary_action: 'demo',
    primary_url: SURVIVORS_PLAY_URL,
    external_links: [],
    created_at: date,
    updated_at: date,
  };
}

// The studio's shipped browser game remains visible without a Supabase migration.
// A published CMS record of the same slug takes precedence, never duplicate rows.
export function withStudioWebGames(games: Game[], locale: Locale): Game[] {
  return games.some((game) => game.slug === SURVIVORS_SLUG)
    ? games
    : [studioWebGame(locale), ...games];
}
