import type { Game } from './types';
import type { Locale } from './locale';

export const SURVIVORS_SLUG = 'gilgame-survivors';
// Keep the old directory so Godot's browser-local save namespace stays stable.
export const SURVIVORS_LEGACY_PLAY_URL =
  '/web-games/gilgame-survivors/v0.1.0/index.html';
export const SURVIVORS_PLAY_URL = SURVIVORS_LEGACY_PLAY_URL + '?v=0.6.0';
const date = '2026-12-25T14:00:00Z';
const updated = '2026-12-26T22:25:00Z';
const cover = '/art/gilgame-survivors/cover.png';

export function studioWebGame(locale: Locale): Game {
  const en = locale === 'en';
  return {
    id: 'bc00e822-1bf7-4c6c-9502-1b7749c495df',
    slug: SURVIVORS_SLUG,
    title: 'GILGAME SURVIVORS',
    description: en
      ? 'Guardian of the Star Crystal. Protect the crystal with Gilgame in an original survival action roguelite. The v0.6 Star Companions update introduces three playable characters with unique innate abilities and unlock goals, in three seamless regions. Discover 12 weapon synergies, random events and 40 achievements. Unlock regions by clearing the previous guardian. Play free in your browser.'
      : '星結晶の守り手。ギルガメと星結晶を守るサバイバーアクション。v0.6「星の仲間」でギルガメ、フィン、ソラの3体から選択できるように。固有パッシブと解放条件を追加。12種の共鳴や実績40件も楽しめます。エリアはクリアで解放。ブラウザで無料プレイ！',
    body: en
      ? 'Collect crystals, level up, and build a unique combination of six weapons and six accessories. Explore three regions, battle elites and bosses, and evolve twenty weapons. Select from sixteen support items.\n\nTen-minute expeditions and an endless mode with rising enemy strength and recurring bosses, three difficulty levels, twenty-one permanent upgrades, unlockable auto mode, and a bestiary encourage repeat play. Endless best times are saved separately per region and difficulty. Encounter 36 monsters, including six rare creatures that appear randomly and flee after a time limit. Find golden treasure and powerful temporary relics, dodge telegraphed area attacks, and unlock the next region by defeating the final guardian. Discover 12 resonances, reroll or skip upgrades, face five random event types and altar trials, unlock five starting weapons, and track 40 achievements and weapon-by-weapon damage. Auto mode moves, evades and selects random skills.\n\nChoose Gilgame (10% less combat damage), Fin (12% more weapon damage, unlocked by clearing the meadow guardian), or Sora (10% movement speed and 20% pickup range, unlocked by defeating 500 enemies in one run). Character passives do not consume gear slots. Previous saved records qualify, and your choice is saved.\n\nExplore seamless fields with regional scenery and enemies approaching from beyond the screen. Mobile browsers default to lightweight effects and may resume a run after a reload in the same tab. New AUTO unlocks cost 10,000 star coins; existing unlocks are preserved.\n\nControls: WASD / arrow keys, Space to dash, P or Esc to pause. Touch controls and controller input are included. Landscape mode is recommended on phones. Progress saves locally in your browser. Japanese UI; mobile device performance has not yet been verified. The first load downloads approximately 32 MB of Godot runtime.'
      : 'かわいらしい精霊たちの群れを退け、結晶を集めてレベルアップ！ 武器20種・進化20種、補助装備16種から自分だけのビルドを組み立てます。\n\n草原・雪原・古代遺跡の3フィールド、10分＋最終ボスの通常モードと、時間無制限で敵が強くなり続けるエンドレスモード、難易度3段階、宝箱・祭壇・21種の永久強化・図鑑など、繰り返し遊ぶ楽しさを用意しました。エンドレスではボスも繰り返し出現し、フィールド・難易度別に最高生存時間を保存。敵は36体に増え、稀に出現する6体のレアモンスターから金の宝箱や星の秘宝を入手できます。多彩な弾幕・落雷・直線攻撃などの予告を避け、最終守護者を倒して次のエリアを解放しましょう。12種の共鳴、候補のリロール・除外・スキップ、5種のランダムイベントと祭壇の試練、初期武器5種の解放、実績40件、武器別ダメージの記録で、さらに奥深い冒険を楽しめます。星の工房で自動モードを解放すると、敵を回避しながら移動・結晶回収・ランダムスキル選択を自動化できます。\n\n星の仲間：ギルガメは戦闘被ダメージ−10%、ちびドラゴンのフィンは武器ダメージ＋12%、天使の翼を持つペンギンのソラは移動速度＋10%・回収範囲＋20%。フィンは草原の最終守護者撃破、ソラは1回の冒険で500体撃破すると解放。固有パッシブは装備枠を消費せず、過去の冒険記録も判定します。\n\n3エリアはどこまでも続くフィールドに。画面外から敵が現れ、地域固有の地形やオブジェクトが冒険を彩ります。スマホは軽量エフェクトが初期設定になり、同じタブで再読み込みした場合に冒険を再開できます。AUTOの新規解放は星コイン10,000枚、解放済みの権利は維持。\n\nWASD／矢印キーで移動、SPACEでダッシュ、P／ESCで休憩。コントローラー・タッチ操作にも対応し、スマホは専用のジョイスティックと大きなダッシュボタン、軽量エフェクト設定に対応。横画面推奨です。セーブは端末内。初回プレイ時にGodotの実行エンジン約32MBを取得します。現時点では開発版で、スマホ実機の動作・難易度は今後調整します。',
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
      '/art/gilgame-survivors/characters.png',
      '/art/gilgame-survivors/setup.png',
      '/art/gilgame-survivors/fin-gameplay.png',
      '/art/gilgame-survivors/sora-gameplay.png',
      '/art/gilgame-survivors/mobile.png',
    ],
    trailer_url: '',
    primary_action: 'demo',
    primary_url: SURVIVORS_PLAY_URL,
    external_links: [],
    created_at: date,
    updated_at: updated,
  };
}

// The studio's shipped browser game remains visible without a Supabase migration.
// A published CMS record of the same slug takes precedence, never duplicate rows.
export function withStudioWebGames(games: Game[], locale: Locale): Game[] {
  return games.some((game) => game.slug === SURVIVORS_SLUG)
    ? games
    : [studioWebGame(locale), ...games];
}
