# Gilgame studio

インディーゲーム開発者向けの公式サイトと管理CMS。Next.js App Router / React / TypeScript strict / Tailwind CSS / shadcn形式のRadix UIコンポーネント / Motion / Canvas 2D / Supabase / Tiptapで構築しています。

ギルガメの水色・金色と、ロゴのクリスタルを基調にしたデザインです。ブランド素材と設定変更は[ブランドガイド](docs/gilgame-brand.md)、実行済みのチェックは[検証結果](docs/verification.md)を参照してください。

## Amplify Hosting での Assets 表示

公開プロフィール（https://gilgamestudio.itch.io/）に掲載されている作品だけを表示対象とします。itch.io側で公開（Public）、プロフィールに表示、分類を Game assets に設定してください。Draft・Restricted・プロフィール非掲載の素材は公式サイトに自動掲載されません。公開設定や価格は公式サイトから変更しません。

実行時にサーバー環境変数 `ITCHIO_API_KEY` が設定されている場合は公式の profile/games API から公開プロフィール掲載済みの作品の詳細を取得します。キーがなくても公開プロフィールと各作品ページから取得します。APIにまだ反映されていない新着も各作品ページから取得します。ビルド時の固定一覧は使用しないため、新作公開のたびの再デプロイは不要です。APIキーを `NEXT_PUBLIC_` や next.config の env に追加しないでください。

サーバーごとのキャッシュは最大120秒です。期限後の最初のアクセスで再取得します。取得日時はページにJSTで表示します。個別作品の取得失敗は他の作品を消さず、部分的な取得失敗・プロフィール取得失敗時は20秒後の次回アクセスで再試行します。プロフィール取得失敗時には古いビルド時の一覧を出さず、itch.ioの直接リンクを表示します。

### 公式ストア（Stripe）との分離方針

`/assets` は itch.io の公開カタログ専用です。各カードから購入・ダウンロードは itch.io へ遷移します。将来的に公式ストアを追加する場合は専用ページ（例：`/store`）に分離し、公式ストアの商品・価格・購入履歴・Stripe Checkout をそちらで管理します。itch.io の公開一覧を Stripe の商品DBと混在させたり、itch.io の購入を公式ストアの購入として扱ったりしません。この変更では公式ストアや決済処理は追加していません。

## すぐにDockerで確認する

必要: Docker Desktop（Linuxコンテナ）とDocker Compose v2以降。ホスト側のNode.jsは不要です。

```powershell
docker compose up -d --build
```

**開発サイト: http://localhost:3000**

初回は依存パッケージのインストールに数分かかります。ソースはbind mount、`node_modules`とNext.jsキャッシュはDocker volumeです。編集はホットリロードされます。

```powershell
docker compose logs -f web
docker compose stop web
docker compose start web
```

Supabase未設定でも、公開ページはサンプル作品・記事で表示されます。フッターにDEMO MODEを表示し、管理画面はログイン画面へ転送、ログインとお問い合わせの送信は無効化されます。デモの変更を保存できるように見せる仮実装はありません。

依存パッケージを変更した場合は、volume側も更新してください。

```powershell
docker compose exec web npm ci
docker compose restart web
```

## ディレクトリ

```text
src/app/(public)/       ホーム、ゲーム、ブログ、About、Contact
src/app/login/          Supabase Authログイン / Server Actions
src/app/admin/          認証・DB権限で保護されたCMS
src/app/api/admin/      サーバー側検証付き保存・削除・画像API
src/components/        Canvas、Tiptap、フォーム、公開UI
src/components/ui/     Radix / shadcn形式のUIプリミティブ
src/lib/               Supabase、公開データ、Zod、型、UI辞書
src/proxy.ts           管理経路のセッション更新
supabase/migrations/   スキーマ・RLS・Storage・送信回数制限
supabase/seed.sql      開発専用サンプル（本番では実行しない）
tests/unit/            入力、公開条件、API認可とCRUD
tests/db/              PostgreSQL実機でのRLS / CRUD
tests/e2e/             Playwright PC / モバイル
```

公開サイトは日本語・英語に対応しています。日本語は既存URL（例 /games）、英語は専用URL（例 /en/games）で表示します。初回のホームアクセスでは保存した選択とブラウザーの言語設定から選び、英語なら /en に案内します。個別ページはURLで言語が決まります。ヘッダーの「JP / EN」は同じページの言語別URLに切り替え、検索条件とフラグメントを保ちます。選択はCookieに1年間保存します。Cookieが無効でもURLによる言語切り替えは利用できます。IPによる位置情報取得は行いません。

日本語フォントはセルフホストの **M PLUS Rounded 1c**、欧文は **Space Grotesk** と **Nunito** です。UIの英訳は `src/lib/translations.ts` で管理します。ブログ・ゲームの英語版はCMSの「English」から登録でき、Supabaseの `post_translations` / `game_translations` に保存されます。管理CMSの操作ラベルは日本語です。

### ブログ・ゲームの英語版

1. `supabase/migrations/202609290001_content_translations.sql` をSupabaseのSQL Editorで実行します。
2. CMSで元の記事・ゲームを保存してから「English」を開き、英語のタイトル・概要・本文・カテゴリ／ジャンル・タグを入力します。記事はSEOタイトル・説明、ゲームは外部リンクも英語用に設定できます。
3. 英語版の公開設定を「公開」にして「英語版を保存」を押します。英語版は元データも公開されている場合にのみ表示され、記事の予約日時にも従います。

スラッグ・画像・公開日時・ゲームの開発状況は日本語版と共通です。英語版URLには /en が付きます。英語版が下書き・未登録なら原文を表示します。元データの削除時は対応する翻訳も削除されます。英語タグを日本語と同じ順序にすると、言語を切り替えても同じタグで絞り込めます。日本語・英語は別々に保存するため、一方の編集で他方は上書きされません。

初期記事の英訳は `docs/releases/site-launch.en.json` にあります。テーブル作成後、次のコマンドで既存の公開記事に紐づけて登録できます。既存の英語版は上書きしません。保守用Service Roleキーはサーバー内だけで使用し、公開バンドルには渡しません。

```powershell
docker compose exec web node scripts/seed-english-launch.mjs --apply
```

## Supabaseを接続する

1. Supabaseでプロジェクトを作成。
2. Project Settings / APIからProject URLと**Publishable key**（`sb_publishable_...`）を取得。旧プロジェクトのanon keyも利用できます。Service Role / Secret keyは使いません。
3. `.env.example`を`.env.local`にコピーして値を設定。

```powershell
Copy-Item .env.example .env.local
```

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

4. Supabase SQL Editorで以下を順番に実行。
   - `supabase/migrations/202609240001_initial.sql`
   - `supabase/migrations/202609240002_contact_limit.sql`
   - `supabase/migrations/202609280001_gilgame_brand.sql`
   - `supabase/migrations/202609290001_content_translations.sql`
   - `supabase/migrations/202610020001_studio_features.sql`
5. 開発用プロジェクトのみ、任意で`supabase/seed.sql`を実行。
6. Authentication / Providers / Emailで新規ユーザーのサインアップを無効にします。公開の登録フォームは実装していませんが、**Supabase側の設定も必須**です。
7. Authentication / URL ConfigurationのSite URLを本番URLまたはローカルURLに設定。
8. Dockerを再作成して環境変数を反映。

```powershell
docker compose up -d --force-recreate web
```

接続設定がある場合、データ取得エラーをデモデータで隠しません。マイグレーション未実行や権限エラーではエラー画面になります。

Supabase CLIを使う場合も同じSQLを使えます。

```sh
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push
```

本番DBに`tests/db/bootstrap.sql`は絶対に実行しないでください。これは隔離テスト用のAuth・Storage互換fixtureです。

## 管理者を作成する

Supabase Dashboard → Authentication → Users → Add userでメール・パスワードのユーザーを作成し、メール確認済みにします。取得したUUIDをSQL Editorで許可します。

```sql
insert into public.admin_users (id)
values ('AUTH_USERS_UUID');
```

http://localhost:3000/login からログインできます。一般ユーザーはログインできてもCMSに入れません。`admin_users`はブラウザから追加・変更・削除できません。権限取消はSQL Editorで該当行を削除します。

## CMS操作

- `/admin`: 件数と作成導線。
- `/admin/posts`: 記事一覧、作成、編集、削除。Tiptapの見出し、太字、リンク、画像、コード、引用、リスト、プレビュー。
- `/admin/games`: 作品の紹介、ジャンル、タグ、開発状況、公開状態、表示順、リリース日、技術、ギャラリー、YouTube、外部リンク。
- `/admin/media`: JPEG / PNG / WebP（**4MBまで**）。内容をSharpでデコード・検証し、位置情報などのメタデータを除去してWebPで保存します。アップロード中は進捗を表示。使用中の画像は削除できません。
- `/admin/settings`: サイト名、説明、プロフィール、OG画像、SNSリンク。

画像は編集フォームの「画像を選ぶ」から検索・ページ送り・アップロード・挿入できます。メディア画面でURLをコピーして貼り付ける方法も利用できます。外部リンクは1行に`Steam | https://...`、タグはカンマ区切り、ギャラリーは1行1URLです。画像URLは同梱`/art/`素材、`/gilgame.png`、`/logo.png`、Supabaseの公開media URLに限定しています。

公開画像バケットは**公開配信用**です。画像URLを知っている人は取得できます。下書き本文・管理画面・画像一覧は非公開ですが、公開前の機密画像や個人情報をこのバケットに保存しないでください。

予約投稿は`status = scheduled`かつ`published_at <= now()`になったときにDBとサーバーの両方で公開対象になります。ジョブによる状態変更は不要です。画面の日付入力はブラウザのタイムゾーン、DB保存はUTCです。公開状態でも未来日時なら非公開です。キャッシュは60秒で再検証し、CMS保存時は即時無効化します。

## お問い合わせメール（任意）

Resendで送信ドメインを検証し、以下の**サーバー専用**変数を設定します。

```dotenv
RESEND_API_KEY=YOUR_RESEND_KEY
CONTACT_FROM=Studio <contact@your-domain.example>
CONTACT_TO=your-inbox@example.com
CONTACT_RATE_LIMIT_SECRET=LONG_RANDOM_SECRET
```

Supabase接続と2番目のマイグレーションも必要です。未設定時はフォームを送信不可にします。本文はプレーンテキストで配信。ハニーポット、Origin検証、入力制限、IPを秘密文字列付きでハッシュ化したDBの送信回数制限（1時間3回）を実装しています。Vercel以外に公開する場合、信頼するリバースプロキシで`X-Forwarded-For`を上書きしてください。

## Dockerでproduction build

開発用とは別に、非root・Next.js standalone構成のイメージを生成します。秘密情報はイメージにコピーしません。

設定なしのデモをビルド・起動:

```powershell
docker compose -f compose.production.yaml up -d --build
```

**production確認: http://localhost:3001**

本番確認コンテナの公開URLは`http://localhost:3001`です。開発用の3000番ポートとOrigin検証を分けています。このCompose構成を別ドメインで運用する場合は`PRODUCTION_SITE_URL=https://your-domain.example`を指定して再ビルドしてください。

Supabase接続済みのビルド:

```powershell
docker compose --env-file .env.local -f compose.production.yaml up -d --build
```

`NEXT_PUBLIC_*`はビルド時にも必要です。キーやURLを変更したら必ず再ビルドしてください。画像は`next/image`で最適化し、リッチテキストはHTMLを直接挿入せず許可したノードだけ描画します。

ビルドのみ行う場合:

```powershell
docker compose --env-file .env.local -f compose.production.yaml build
```

`.env.local`がないデモ環境では`--env-file .env.local`を省略できます。

## 検証コマンド

```powershell
docker compose exec web npm run lint
docker compose exec web npm run typecheck
docker compose exec web npm test
docker compose exec web npm run build
```

PostgreSQLでの認可・CRUD検証（クラウドの認証情報は不要）:

```powershell
docker compose -f compose.test.yaml up -d --wait
docker compose -f compose.test.yaml exec -T db-test psql -U postgres -d studio_test -v ON_ERROR_STOP=1 -f /tests/policies.sql
docker compose -f compose.test.yaml stop db-test
```

このDBはtmpfsで起動し、テスト操作はtransaction内でrollbackします。Supabaseの実Auth API・Storage配信サービスそのものの統合テストではなく、同じマイグレーションを実行したPostgreSQLのRLS・権限・トリガー・CRUD検証です。

Playwright（ホストにNodeがある場合）:

```sh
npm ci
npx playwright install --with-deps chromium
npm run test:e2e
```

DockerのみでE2E（PowerShell、開発サーバー起動状態）:

```powershell
docker run --rm --ipc=host -v "${PWD}:/app" -v yos_e2e_modules:/app/node_modules -w /app -e E2E_BASE_URL=http://host.docker.internal:3000 mcr.microsoft.com/playwright:v1.63.0-noble sh -c 'npm ci && npm run test:e2e'
```

E2EはPCとモバイルでブランド表示、公開導線、検索、未認証の管理画面保護、404、SEO、モーション抑制を検証します。Supabase接続済み・未設定の両方に対応します。実CMSでは、管理者ログイン → 記事作成 → 下書き非公開 → 公開 → 編集 → 画像添付 → 削除をステージングで確認してください。失敗時のスクリーンショットとtraceは`test-results/`、HTMLレポートは`playwright-report/`です。

## Node.jsで開発

Node 24 LTSを使用しています。Dockerイメージは初回確認時のNode公式LTSイメージ。npm lockfileをコミットし、`npm ci`で依存を再現します。

```sh
npm ci
npm run dev
npm run build
npm start
```

## Vercelへのデプロイ

1. このリポジトリをGitHub等へpushしてVercelにImport（Framework: Next.js）。
2. Node.js 24.x、Install: `npm ci`、Build: `npm run build`を設定。
3. `.env.example`の必要な値をVercelのEnvironment Variablesに追加。`NEXT_PUBLIC_SITE_URL`は本番のhttps URL。
4. Supabaseのマイグレーション・管理者作成・新規登録無効化を済ませてからDeploy。
5. SupabaseのSite URLを本番URLに更新。
6. 管理者ログイン、保存、画像アップロード、匿名の下書きURLが404になることを確認。

Vercel Functionsの4.5MB body制限に合わせ、画像は4MBまでにしています。Dockerfileはローカル・コンテナホスティング用で、VercelはNext.jsとして直接ビルドします。本番のSupabase設定・メール配信・Vercelデプロイはアカウント情報が必要なため、未設定状態では実接続済みとは扱っていません。

## セキュリティ・運用

- `admin_users`のDB情報を`is_admin()`で照合。メタデータやフォームの自己申告で管理者判定しません。
- 管理layoutだけでなく各ページ・API・Server Actionでも認証・認可を確認。テーブルとStorageにもRLS。
- 公開データ取得は管理者cookieを使わない匿名クライアント。下書きをキャッシュに混入しません。
- 通常のWebアプリにService Role Keyは不要です。ブランド設定の保守スクリプトだけは任意のサーバー専用`SUPABASE_SERVICE_ROLE_KEY`を使用します。秘密情報を`NEXT_PUBLIC_*`に入れないでください。
- `.env*`はgitignore / dockerignore対象。`.env.example`のみコミット可能。
- 管理画面はnoindex、robotsは管理・API経路を除外。公開ページはmetadata、OG、sitemap、構造化データを生成。
- Supabaseのバックアップ方針、Authのレート制限、Vercelの監視を本番プロジェクトで設定してください。
- CMSは単独管理者向けです。英語版の保存時には原文リビジョンをDBで照合し、編集中に原文が変わった場合は保存を拒否します。日本語版の同時編集ロックやサーバー上の編集履歴はありません。

## パッケージ選定と参考資料

実装開始時に公式ドキュメントとnpm `latest` / `peerDependencies`を確認しました。Next.js 16.3.6 / React 19.3.0。ESLintは最新10.11.0を採用。`eslint-config-next`が内包する旧プラグインのpeer制約を避け、公式`@next/eslint-plugin-next`、`typescript-eslint`、`eslint-plugin-react-hooks`を直接組み合わせています。TypeScriptはtypescript-eslintの`<6.1.0`制約に従い6.0.3を採用しています。詳細な解決バージョンは`package-lock.json`を参照。

- [Next.js installation](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js Proxy](https://nextjs.org/docs/app/getting-started/proxy)
- [Supabase SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client)
- [Tiptap installation](https://tiptap.dev/docs/editor/getting-started/install)
- [Playwright Docker](https://playwright.dev/docs/docker)
- [Vercel Functionsの制限](https://vercel.com/docs/functions/limitations)
- サンプル画像と生成プロンプト: [docs/assets.md](docs/assets.md)

## 追加機能（2026-10-02）

既存Supabase環境では、翻訳マイグレーション適用後に [202610020001_studio_features.sql](supabase/migrations/202610020001_studio_features.sql) をSQL Editorで実行してください。記事と作品の関連、主要ボタン、ガイドライン、翻訳リビジョンを追加します。公開状態は変更しません。未適用の場合、新しい項目の保存時にCMSで適用案内を表示します。

- **画像選択**: カバー・本文・スクリーンショット・OG画像をメディアから選べます。本文画像には画像名を代替テキストとして設定します。英語本文で使用している画像も削除保護の対象です。
- **下書きの自動保存**: 日本語・英語・サイト設定の編集内容を、管理者ID・コンテンツID・言語ごとにブラウザへ保存します。再訪問時に「下書きを復元／破棄」を選べます。復元対象は7日以内。DBへの保存・公開には保存ボタンを使用します。保存領域が使えない場合は通知します。
- **作品別の開発日誌**: 記事フォームの「関連するゲーム」で作品を選びます。ゲーム詳細からその作品の記事一覧へ、記事から公開中のゲームへ移動できます。作品削除後も記事は残ります。
- **主要ボタン**: ゲームフォームで自動選択・ウィッシュリスト・体験版・購入・非表示とリンク先を設定します。Steamのアプリページには既存の値を保ってUTMを補います。
- **RSS**: 日本語は /feed.xml、英語は /en/feed.xml。公開済み・公開日時に達した記事を最大30件配信します。英語フィードは公開済みの英訳がある記事を掲載します。Journalとフッターから購読できます。
- **翻訳チェック**: 英語タブに原文更新の「要確認」を表示。原文を開いて英訳と見比べられます。画像や公開日時など共通設定だけの変更では要確認になりません。編集中に原文が変わっていた場合は下書きを残して再読み込みしてください。
- **プレスキット**: /press、英語は /en/press。紹介文・ロゴ・ギルガメ・公開作品の画像を取得できます。紹介文はテキストファイルでダウンロード可能。配信・素材利用のガイドラインはサイト設定で日英を登録します。未登録時は公式Xへの問い合わせ案内を表示します。
- **英語URLとSEO**: canonical・言語別リンク・sitemapに対応。未翻訳の作品・記事は日本語の原文URLをcanonicalにし、英語版としてsitemapへ追加しません。
- **ギルガメ探し**: ホーム・Games・Journal・Aboutの小さな足あとを押すと /discover の図鑑へ記録します。日英で同じ図鑑を使い、保存とリセットはブラウザ単位です。

### 追加機能の検証

npm test にURL・主要ボタン・RSS・下書き・翻訳・メディア認可の検証を追加しています。隔離DBは compose.test.yaml で全マイグレーションを適用し、/tests/features.sql、/tests/translations.sql、/tests/policies.sql を実行できます。

scripts/feature-preview.mjs はLinuxの開発コンテナ内で一時フォルダにソースをコピーし、環境ファイル・クラウドキーを使わない3002番ポートの検証サーバーを起動します。CMSフォームの検証ページは一時コピーだけに作成します。停止には scripts/stop-feature-preview.mjs を使用します。

tests/e2e/studio-features.spec.ts のCMSシナリオにはこのサーバーを指定し、E2E_CMS_FIXTURE=1 を設定します。画像取得・保存APIはブラウザでモックし、サーバーの認可と入力検証は単体テスト、DBの公開制御と更新は実PostgreSQLで確認します。

## 404ページのミニゲーム

存在しないURL（例 /404）や未公開の作品・記事を開くと、ギルガメがクリスタルを避けて走る「GILGAME RUN」を遊べます。「冒険をはじめる」またはゲーム画面のタップで開始します。

スペース・↑キー・画面タップ・「ジャンプ」でジャンプ、↓キーまたは「しゃがむ」を押している間はしゃがみます。空中で↓を押すと早く着地します。P・Esc・「一時停止」で停止し、「つづける」で再開できます。タブ切り替えやウィンドウが非アクティブになった場合は自動で一時停止します。

時間とともに速度が上がり、地上と空中のクリスタルが登場します。自己ベストはブラウザに保存され、保存機能が使えなくてもゲームは動作します。日本語・英語とスマートフォンのタッチ操作に対応しています。404のHTTPステータスとホーム・作品一覧への導線も維持します。追加パッケージやDBマイグレーションは不要です。

404ゲームのギルガメは、生成した18コマの透過画像で走る・ジャンプ・しゃがむ姿勢を切り替えます。足元を揃え、実際に膝を曲げたしゃがみポーズを使用しています。素材と生成指示は [docs/assets.md](docs/assets.md) に記載しています。

## ミニゲーム専用ページ

メニューの「Mini games」から `/minigames` を開くと、404ページと同じ「GILGAME RUN」を通常のページで遊べます。英語版は `/en/minigames`。ヘッダー・フッターと404ページに入口を設置し、遊び方も掲載しています。自己ベストは404ページと共通で、同じブラウザに保存されます。PCのキーボードとスマートフォンのタッチ操作に対応し、DBの追加設定は不要です。
