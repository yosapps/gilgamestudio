import type { Game } from './types';
import type { Locale } from './locale';

export const SURVIVORS_SLUG = 'gilgame-survivors';
// Keep the old directory so Godot's browser-local save namespace stays stable.
export const SURVIVORS_LEGACY_PLAY_URL =
  '/web-games/gilgame-survivors/v0.1.0/index.html';
export const SURVIVORS_PLAY_URL = SURVIVORS_LEGACY_PLAY_URL + '?v=0.7.1-r2';
const date = '2026-12-25T14:00:00Z';
const updated = '2026-12-27T10:04:00Z';
const cover = '/art/gilgame-survivors/cover.png';

export function studioWebGame(locale: Locale): Game {
  const en = locale === 'en';
  return {
    id: 'bc00e822-1bf7-4c6c-9502-1b7749c495df',
    slug: SURVIVORS_SLUG,
    title: 'GILGAME SURVIVORS',
    description: en
      ? 'Guardian of the Star Crystal. Protect the crystal with Gilgame in an original survival action roguelite. The v0.7.1 Morning Meadow update refreshes the title screen and menus with new pixel-art scenery. Explore constellation challenges, a mysterious fourth companion, and enhanced charge and poison effects across three seamless regions. Discover 12 weapon synergies, random events and 40 achievements. Unlock regions by clearing the previous guardian. Play free in your browser.'
      : '星結晶の守り手。ギルガメと星結晶を守るサバイバーアクション。v0.7.1「朝の草原」でタイトル・メニューを一新。3地域の星座探索、謎の4人目の仲間、突進と毒霧の戦闘演出も楽しめます。12種の共鳴や実績40件も楽しめます。エリアはクリアで解放。ブラウザで無料プレイ！',
    body: en
      ? 'Collect crystals, level up, and build a unique combination of six weapons and six accessories. Explore three regions, battle elites and bosses, and evolve twenty weapons. Select from sixteen support items.\n\nTen-minute expeditions and an endless mode with rising enemy strength and recurring bosses, three difficulty levels, twenty-one permanent upgrades, unlockable auto mode, and a bestiary encourage repeat play. Endless best times are saved separately per region and difficulty. Encounter 36 monsters, including six rare creatures that appear randomly and flee after a time limit. Find golden treasure and powerful temporary relics, dodge telegraphed area attacks, and unlock the next region by defeating the final guardian. Discover 12 resonances, reroll or skip upgrades, face five random event types and altar trials, unlock five starting weapons, and track 40 achievements and weapon-by-weapon damage. Auto mode moves, evades and selects random skills.\n\nChoose Gilgame (10% less combat damage), Fin (12% more weapon damage, unlocked by clearing the meadow guardian), or Sora (10% movement speed and 20% pickup range, unlocked by defeating 500 enemies in one run). Character passives do not consume gear slots. Previous saved records qualify, and your choice is saved. The new constellation challenges hide a fourth companion and another starting weapon. Follow the stars and discover their rewards. Charge warnings and poison effects have been enhanced.\n\nExplore seamless fields with regional scenery and enemies approaching from beyond the screen. Mobile browsers default to lightweight effects and may resume a run after a reload in the same tab. New AUTO unlocks cost 10,000 star coins; existing unlocks are preserved.\n\nA new morning-meadow title screen, regional panoramas, paper-toned menus, and updated touch controls make setting out on adventures more inviting.\n\nControls: WASD / arrow keys, Space to dash, P or Esc to pause. Touch controls and controller input are included. Landscape mode is recommended on phones. Progress saves locally in your browser. Japanese UI; mobile device performance has not yet been verified. The first load downloads approximately 32 MB of Godot runtime.'
      : 'かわいらしい精霊たちの群れを退け、結晶を集めてレベルアップ！ 武器20種・進化20種、補助装備16種から自分だけのビルドを組み立てます。\n\n草原・雪原・古代遺跡の3フィールド、10分＋最終ボスの通常モードと、時間無制限で敵が強くなり続けるエンドレスモード、難易度3段階、宝箱・祭壇・21種の永久強化・図鑑など、繰り返し遊ぶ楽しさを用意しました。エンドレスではボスも繰り返し出現し、フィールド・難易度別に最高生存時間を保存。敵は36体に増え、稀に出現する6体のレアモンスターから金の宝箱や星の秘宝を入手できます。多彩な弾幕・落雷・直線攻撃などの予告を避け、最終守護者を倒して次のエリアを解放しましょう。12種の共鳴、候補のリロール・除外・スキップ、5種のランダムイベントと祭壇の試練、初期武器5種の解放、実績40件、武器別ダメージの記録で、さらに奥深い冒険を楽しめます。星の工房で自動モードを解放すると、敵を回避しながら移動・結晶回収・ランダムスキル選択を自動化できます。\n\n星の仲間：ギルガメは戦闘被ダメージ−10%、ちびドラゴンのフィンは武器ダメージ＋12%、天使の翼を持つペンギンのソラは移動速度＋10%・回収範囲＋20%。フィンは草原の最終守護者撃破、ソラは1回の冒険で500体撃破すると解放。固有パッシブは装備枠を消費せず、過去の冒険記録も判定します。破れた星図の星座をつなぎ、地域ごとの報酬や謎の4人目の仲間、新たな初期武器を探しましょう。突進の予兆や毒霧の演出も強化しました。\n\n3エリアはどこまでも続くフィールドに。画面外から敵が現れ、地域固有の地形やオブジェクトが冒険を彩ります。スマホは軽量エフェクトが初期設定になり、同じタブで再読み込みした場合に冒険を再開できます。AUTOの新規解放は星コイン10,000枚、解放済みの権利は維持。\n\n朝の草原のタイトル画面と地域別パノラマ、紙色のメニュー、見やすい戦闘HUD、丸いタッチダッシュボタンを追加しました。\n\nWASD／矢印キーで移動、SPACEでダッシュ、P／ESCで休憩。コントローラー・タッチ操作にも対応し、スマホは専用のジョイスティックと大きなダッシュボタン、軽量エフェクト設定に対応。横画面推奨です。セーブは端末内。初回プレイ時にGodotの実行エンジン約32MBを取得します。現時点では開発版で、スマホ実機の動作・難易度は今後調整します。',
    card_art: '/art/gilgame-survivors/key-art.webp',
    card_summary: en
      ? 'Collect crystals, combine weapons and defend the Star Crystal with Gilgame.'
      : '結晶を集めて武器を強化し、ギルガメと一緒に星結晶を守ろう。',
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
      '/art/gilgame-survivors/title-v071.jpg',
      '/art/gilgame-survivors/characters-v071.jpg',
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

// Satoyama retains its own published origin so existing local saves and the
// static Vercel game files stay separate from this Next.js site.
export const SATOYAMA_SLUG = 'satoyama-village';
export const SATOYAMA_PLAY_URL = 'https://satoyama-village-preview.vercel.app/';
const SATOYAMA_ART = '/art/satoyama-village/';

export function satoyamaWebGame(locale: Locale): Game {
  const en = locale === 'en';
  return {
    id: 'f839dd48-35e5-59bb-8b3a-53cdcc54b8d4',
    slug: SATOYAMA_SLUG,
    title: en ? 'Satoyama Village' : '里山町',
    description: en
      ? 'Explore a living rural Japanese town, with rice fields, scattered homes, 100 households and 217 simulated residents. Drive, work, meet neighbors and discover the countryside at your own pace. Free browser prototype.'
      : '田んぼと山に囲まれた日本の田舎町で、自由な暮らしを楽しもう。100世帯・217人の住民が生活する3Dオープンワールド。仕事、ドライブ、買い物、散策を自分のペースで。ブラウザで無料プレイ！',
    body: en
      ? 'Visit Satoyama Village, an original rural sandbox set among rice paddies, winding roads, old Japanese homes and mountain scenery. Residents have individual daily routines, such as commuting, going to school, shopping, cooking and talking with neighbors. The town changes with the time of day and weather. Explore on foot or drive around, visit accessible buildings, earn money from local jobs and discover community locations.\n\nThe v8 update adds harvest work, convenience-store shifts, cleaning and pond fishing, a shrine and park, resident relationships and timed local events, more natural traffic and refueling, a minimap and improved touch controls.\n\nThis is a work-in-progress, single-player browser prototype. The game opens in a new tab at its existing host, where progress saves locally. Use PC keyboard/mouse or the on-screen mobile controls; mobile performance and controls may vary by device. Landscape orientation is recommended.'
      : '田んぼ、曲がりくねった道、古い住宅、山々が広がるオリジナルの田舎生活サンドボックス。住民は通勤・通学、買い物、食事、散歩、挨拶など、それぞれの生活リズムを持っています。朝・夕方・夜、天気の変化とともに変わる町を探索しましょう。徒歩やドライブで自由に移動し、建物に入ったり、仕事でお金を稼いだり、町の人々と交流できます。\n\nv8では収穫、コンビニ、清掃、池釣りの仕事を追加。神社、公園、池、住民との親しさやお願い、時間限定イベント、交通と給油、ミニマップ、設定、タッチ操作を改善しました。\n\n開発中のシングルプレイ向けブラウザ体験版です。「ブラウザで遊ぶ」を押すと既存の公開ゲームを別タブで開き、進行は端末内に保存します。PCのキーボード・マウス、スマホの画面内操作に対応。スマホは横画面推奨です。端末によって読み込み・動作速度が異なります。',
    card_art: '/art/satoyama-village/key-art.webp',
    card_summary: en
      ? 'Work, drive or wander through a rural Japanese town where 217 people live out their days.'
      : '217人が暮らす里山で、仕事やドライブ、散歩を自分のペースで楽しもう。',
    cover_url: SATOYAMA_ART + 'day.jpg',
    genre: en ? 'Rural open-world life simulation' : '田舎生活オープンワールド',
    source_genre: '田舎生活オープンワールド',
    content_locale: locale,
    development_status: 'プロトタイプ',
    status: 'published',
    sort_order: -2,
    release_date: null,
    tags: en
      ? ['Browser game', 'Open world', 'Life simulation']
      : ['ブラウザゲーム', 'オープンワールド', '生活シミュレーション'],
    technologies: ['Godot 4.8', 'GDScript', 'WebGL 2'],
    screenshots: ['day', 'evening', 'traffic', 'life', 'interior', 'touch'].map(
      (name) => SATOYAMA_ART + name + '.jpg',
    ),
    trailer_url: '',
    primary_action: 'demo',
    primary_url: SATOYAMA_PLAY_URL,
    external_links: [],
    created_at: '2026-12-26T22:26:00Z',
    updated_at: '2026-12-26T22:26:00Z',
  };
}

export const HORROR_SLUG = 'gilgame-horror-novels';
export const HORROR_LEGACY_PLAY_URL = '/web-games/gilgame-horror-novels/v0.1.0/index.html?v=0.1.0';
export const HORROR_PLAY_URL = '/web-games/gilgame-horror-novels/v0.1.0/index.html?v=0.2.0';
const HORROR_ART = '/art/gilgame-horror-novels/';

export function horrorWebGame(locale: Locale): Game {
  const en = locale === 'en';
  return {
    id: '537d368a-1b41-4f52-9e51-b1d25412b33b',
    slug: HORROR_SLUG,
    title: en ? 'Yoiyami Kaidan' : '宵闇怪談',
    description: en
      ? 'Six original Japanese horror stories. The v0.2.0 update adds a mysterious lost-and-found, a snowbound inn and a midnight aquarium. Twenty-four endings await. Play free in your browser.'
      : '雨の公衆電話、無人の団地、地図から消えた山村。v0.2.0では終電、雪宿、深夜の水族館の三夜を追加。全六夜、24種類の結末を巡る分岐型怪談集。ブラウザで無料プレイ！',
    body: en
      ? 'A branching Japanese-language horror novel collection with six tales: Rainy Night Public Telephone, Room 404, The Mask-Hiding Village, Last Train Lost-and-Found, The Sixth Place Setting at the Snowbound Inn, and Midnight Aquarium. Each story has four decisions and four possible endings, for 96 routes and 24 endings in total. A reading takes approximately 15 minutes. Switch between nights 1–3 and 4–6 using the shelf tabs or Page Up / Page Down. Existing bookmarks and ending records are retained.\n\nRead at your own pace with automatic bookmarks, return to earlier choices, view your ending collection, and adjust text speed, text size, sound and motion. Keyboard, mouse and touch controls are supported. Browser-local data is saved on the same device and site. The stories include bereavement, accidents and sudden sound effects. The game text is in Japanese. Free single-player browser game; WebGL 2 required.'
      : '収録作品は「雨夜の公衆電話」「四〇四号室」「面隠しの村」「終電の忘れもの」「雪宿の六膳目」「零時の水族館」の6作。それぞれ4回の選択肢と4種類の結末があり、全96経路・24結末を楽しめる日本語の分岐型ホラーノベルです。1周の目安は約15分。作品一覧上部の範囲切り替え（Page Up／Page Downにも対応）で第四夜から第六夜を選択できます。既存のしおりと読了記録は引き継ぎ、Webの読み込み完了後に発生するエラーも修正しました。\n\n途中の自動保存、前の文章・分岐への巻き戻し、読了記録、音量・文字速度・文字の大きさ・画面の動きの設定に対応。クリック・タップ・Space・Enter・矢印キーで読み進められます。PCとスマートフォンのブラウザに対応しています。セーブは同じ端末・ブラウザに保存します。事故や死別の描写、突然の効果音があります。WebGL 2対応ブラウザでお楽しみください。',
    card_art: '/art/gilgame-horror-novels/key-art.webp',
    card_summary: en
      ? 'Six Japanese ghost stories, 24 endings. Each choice takes the story down a different path.'
      : '雨夜の公衆電話、無人の団地。あなたの選択で24の結末に分かれる、六夜の怪談。',
    cover_url: HORROR_ART + 'shelf.jpg',
    genre: en ? 'Branching horror novel' : '分岐型ホラーノベル',
    source_genre: '分岐型ホラーノベル',
    content_locale: locale,
    development_status: 'プロトタイプ',
    status: 'published',
    sort_order: -3,
    release_date: null,
    tags: en ? ['Browser game', 'Horror', 'Visual novel'] : ['ブラウザゲーム', 'ホラー', 'ノベルゲーム'],
    technologies: ['Godot 4.8', 'GDScript', 'WebGL 2'],
    screenshots: ['shelf', 'nights-4-6', 'reader', 'resume', 'mobile', 'mobile-nights-4-6', 'mobile-reader', 'train-reader', 'inn-reader', 'tank-reader'].map(name => HORROR_ART + name + '.jpg'),
    trailer_url: '',
    primary_action: 'demo',
    primary_url: HORROR_PLAY_URL,
    external_links: [],
    created_at: '2026-12-27T23:34:00Z',
    updated_at: '2026-12-28T03:29:00Z',
  };
}

// Public demos use a stable directory so subsequent releases preserve Godot saves.
export const YGGDRASIL_SLUG = 'yggdrasil-online';
export const YGGDRASIL_PLAY_URL = '/web-games/yggdrasil-online/v0.1.0/index.html?v=2026-12-22';
const YGGDRASIL_ART = '/art/yggdrasil-online/';

export function yggdrasilWebGame(locale: Locale): Game {
  const en = locale === 'en';
  return {
    id: '49bd3415-316f-4c12-9721-10e113076949',
    slug: YGGDRASIL_SLUG,
    title: en ? 'Yggdrasil Online' : 'ユグドラシルオンライン',
    description: en
      ? 'The World Tree is withering. Choose from five peoples and set out on a nostalgic pixel-art adventure. Explore fourteen connected fields, battle monsters and discover buried treasure. Free offline browser prototype.'
      : '世界樹が枯れ始めた世界で、5つの種族から冒険者を選び、旅に出よう。14のフィールドを巡り、モンスターとの戦い、発掘、装備づくりを楽しむドット絵RPG。オフライン体験版を無料公開！',
    body: en
      ? 'Choose a human, elf, orc, robot or fairy. Explore fields connected by portals, develop your character, collect equipment and materials, and discover hidden items with a drill. This is the single-player Japanese-language development prototype; online multiplayer is not publicly available. Select Offline at the title screen. Progress is stored locally in your browser. A keyboard and mouse are recommended. WebGL 2 required.'
      : 'ヒューマン、エルフ、オーク、ロボット、フェアリーから種族を選択。ワープでつながるフィールドを探索し、戦闘、スキル、装備収集、鍛冶、ドリル発掘を楽しめます。現在はシングルプレイの開発中体験版です。マルチプレイ用の公開サーバーは未稼働です。タイトル画面で「オフライン」を選択してください。スマホ専用操作は未搭載です。初回読み込みは約60MBです。セーブは同じ端末・ブラウザ内に保存されます。PCのキーボードとマウスを推奨。WebGL 2対応ブラウザが必要です。',
    card_art: YGGDRASIL_ART + 'key-art.webp',
    card_summary: en ? 'Explore the world of the withering World Tree.' : '枯れ始めた世界樹を救うため、仲間と冒険の世界へ。',
    cover_url: YGGDRASIL_ART + 'cover.jpg',
    genre: en ? 'Fantasy adventure RPG' : 'ファンタジーRPG',
    source_genre: 'ファンタジーRPG',
    content_locale: locale,
    development_status: 'プロトタイプ',
    status: 'published',
    sort_order: -4,
    release_date: null,
    tags: en ? ['Browser game', 'RPG', 'Pixel art'] : ['ブラウザゲーム', 'RPG', 'ドット絵'],
    technologies: ['Godot 4.8', 'GDScript', 'WebGL 2'],
    screenshots: ['cover','combat','character-select','npc-dialogue','title'].map(name => YGGDRASIL_ART + name + '.jpg'),
    trailer_url: '',
    primary_action: 'demo',
    primary_url: YGGDRASIL_PLAY_URL,
    external_links: [],
    created_at: '2027-01-01T07:52:00Z',
    updated_at: '2027-01-01T07:52:00Z',
  };
}

export const AZURE_SLUG = 'azure-thunder-oath';
export const AZURE_PLAY_URL = '/web-games/azure-thunder-oath/v0.1.0/index.html?v=chapter-6';
const AZURE_ART = '/art/azure-thunder-oath/';

export function azureWebGame(locale: Locale): Game {
  const en = locale === 'en';
  return {
    id: '9ba9376b-e06c-44c3-b887-0fcdd3237cd0',
    slug: AZURE_SLUG,
    title: en ? 'Oath of Azure Thunder: Summons of the Seven Seals' : '蒼雷の誓い ―七環の召喚獣―',
    description: en
      ? 'Garoad dreams of becoming a hero. When an ancient seal breaks, an encounter with a lightning summon changes his destiny. Play the first six chapters of an original fantasy RPG in your browser.'
      : '英雄を夢見るガロード。古の封印が破られ、雷の召喚獣との出会いが運命を変える。オリジナル小説をもとにしたファンタジーRPG、第1〜6章の体験版。',
    body: en
      ? 'Follow Garoad and his companions through the first six chapters of an original fantasy adventure. Explore villages and regions, meet new allies, collect equipment and fight in party battles alongside summon beasts. This is a free Japanese-language development demo, not the full story. Progress is stored locally in your browser. PC keyboard and mouse recommended. First load downloads about 126 MB; Wi-Fi recommended. WebGL 2 required.'
      : 'かつて世界を守った七人の英雄は、属性の召喚獣となって邪悪な存在を封印していた。封印が破られた時、雷の召喚獣と出会ったガロードは青い雷を宿し、仲間と旅に出る。各地での出会い、探索、装備集め、召喚獣とともに戦うパーティバトルを、第1〜6章まで楽しめる日本語の開発中体験版です。物語全編は未収録。セーブは同じ端末・ブラウザ内に保存されます。PCのキーボード・マウスを推奨。初回読み込みは約126MBのためWi-Fiをおすすめします。スマホ実機は未検証です。WebGL 2対応ブラウザでお楽しみください。',
    card_art: AZURE_ART + 'key-art.webp',
    card_summary: en ? 'A hero, seven summons and the mystery of azure lightning.' : '英雄を夢見るガロードと、蒼い雷に導かれる召喚獣の物語。',
    cover_url: AZURE_ART + 'cover.jpg',
    genre: en ? 'Story-driven fantasy RPG' : 'ストーリーRPG',
    source_genre: 'ストーリーRPG',
    content_locale: locale,
    development_status: 'プロトタイプ',
    status: 'published',
    sort_order: -5,
    release_date: null,
    tags: en ? ['Browser game', 'RPG', 'Story'] : ['ブラウザゲーム', 'RPG', '物語'],
    technologies: ['Godot 4.8', 'GDScript', 'WebGL 2'],
    screenshots: ['cover','gameplay','field'].map(name => AZURE_ART + name + '.jpg'),
    trailer_url: '',
    primary_action: 'demo',
    primary_url: AZURE_PLAY_URL,
    external_links: [],
    created_at: '2027-01-01T07:52:00Z',
    updated_at: '2027-01-01T07:52:00Z',
  };
}

export const YONAKI_SLUG = 'yonaki-kosha';
export const YONAKI_PLAY_URL = '/web-games/yonaki-kosha/v1.0.0/index.html';
const YONAKI_ART = '/art/yonaki-kosha/';

export function yonakiWebGame(locale: Locale): Game {
  const en = locale === 'en';
  return {
    id: 'e55ddafd-7504-4ef9-9de8-1302754489e3',
    slug: YONAKI_SLUG,
    title: en ? 'Yonaki Kosha' : '夜鳴校舎',
    description: en
      ? 'Explore an abandoned school at midnight, photograph five anomalies and escape before the woman in white catches you. A free first-person 3D horror game. Contains sudden sounds and flashing effects.'
      : '深夜の旧校舎で5つの異変を撮影し、白い女から逃れて非常口へ。ブラウザで無料で遊べる一人称3Dホラー。急な効果音と光の点滅があります。',
    body: en
      ? 'Follow clues through the dark school corridor and frame each anomaly with your camera. Looking at the woman in white stops her, and photographing her temporarily drives her away. Two endings depend on your actions. Review the photographs at the end. Keyboard and mouse and on-screen touch controls are supported; mobile hardware has not yet been verified. WASD moves, Shift runs, mouse looks, Space or click takes a photo, Q turns, and P or Esc pauses. Touch uses the left stick, swipe and camera button. Adjust volume, sensitivity, brightness and reduced flashing/shake in Settings. The game is in Japanese. WebGL 2 required; no real camera, microphone, account or installation is needed.'
      : '手がかりを頼りに夜の校舎を探索し、異変をカメラに収めよう。白い女は視界に入れると動きを止め、撮影で一時的に退けられます。行動によって2種類の結末へ分岐し、撮った写真を結果画面で振り返れます。\n\nPCはWASDで移動、Shiftで走る、マウスで視点、クリックまたはSpaceで撮影、Qで振り向く、P/Escで一時停止。スマホは左スティック・スワイプ・撮影ボタンに対応しています。スマホ実機は未確認のため、PCまたは横画面推奨です。\n\n急な音や恐怖演出・点滅があります。設定から音量・感度・明るさ・点滅や画面揺れの軽減を調整できます。写真はゲーム内だけで作成され、実際のカメラ・マイクへのアクセスは不要です。WebGL 2対応ブラウザでお楽しみください。',
    card_art: YONAKI_ART + 'key-art.webp',
    card_summary: en ? 'Photograph five anomalies and escape the haunted school.' : '5つの異変を撮影し、深夜の旧校舎から脱出せよ。',
    cover_url: YONAKI_ART + 'title.jpg',
    genre: en ? 'First-person 3D horror' : '一人称3Dホラー',
    source_genre: '一人称3Dホラー',
    content_locale: locale,
    development_status: 'プロトタイプ',
    status: 'published',
    sort_order: -6,
    release_date: null,
    tags: en ? ['Browser game', 'Horror', '3D'] : ['ブラウザゲーム', 'ホラー', '3D'],
    technologies: ['Three.js', 'WebGL 2', 'Web Audio'],
    screenshots: ['title', 'gameplay', 'photograph', 'mobile-play'].map(name => YONAKI_ART + name + '.jpg'),
    trailer_url: '',
    primary_action: 'demo',
    primary_url: YONAKI_PLAY_URL,
    external_links: [],
    created_at: '2027-01-01T12:19:00Z',
    updated_at: '2027-01-01T12:19:00Z',
  };
}

// All shipped browser games remain visible without a Supabase migration.
// Published CMS records of matching slugs take precedence independently.
export function withStudioWebGames(games: Game[], locale: Locale): Game[] {
  const slugs = new Set(games.map((game) => game.slug));
  const additions = [studioWebGame(locale), satoyamaWebGame(locale), horrorWebGame(locale), yggdrasilWebGame(locale), azureWebGame(locale), yonakiWebGame(locale)].filter(
    (game) => !slugs.has(game.slug),
  );
  return [...additions, ...games];
}

export function isStudioWebArt(url: string): boolean {
  return url.startsWith('/art/gilgame-survivors/') || url.startsWith(SATOYAMA_ART) || url.startsWith(HORROR_ART) || url.startsWith(YGGDRASIL_ART) || url.startsWith(AZURE_ART) || url.startsWith(YONAKI_ART);
}
