# Gilgame Survivors — 公式サイトでのWeb体験版

ゲーム紹介：`/games/gilgame-survivors`（英語サイトでは `/en/games/gilgame-survivors`）。「ブラウザで遊ぶ」から同じ公式サイト内のWebゲームHTMLへ遷移します。iframeを使わず全画面に近い専用ページです。アセット一覧やStripeには変更を加えません。

ゲームソースは別の非公開GitHubリポジトリ `yosapps/gilgame-survivors` で管理します。公式サイトには配信するGodot Webパック、HTML、アイコン、実際のスクリーンショットだけを格納しています。素材集ZIPやAPIキーは含みません。

Node 24環境の `npm run build` / `npm run dev` は prebuild/predev で公式のGodot 4.8安定版 single-threaded runtimeを生成し、SHA-256を検証します。確認済みのファイルがあれば再取得しません。ネットワーク障害/検証失敗時はビルドを停止し、壊れた配信を避けます。実行時の外部ゲームサーバーやAPIは不要です。

新バージョン公開時：
1. ゲームのPRをマージし、Webエクスポート・起動・入力テストを確認。
2. `public/web-games/gilgame-survivors/vX.Y.Z/` にエクスポートのHTML/PCK/アイコン/NOTICEを配置。Godot版が変わる場合は公式runtimeの取得設定・ハッシュも更新。
3. `src/lib/studio-web-games.ts` と `scripts/prepare-godot-web.mjs` の配信先を新バージョンに変更し、実ゲームのブラウザ起動を確認してPR。
4. Amplifyでマージ後のデプロイ成功、公式ページでWASM MIME / HTTP200 / ゲーム開始を確認。

初回の端末ではエンジン約32 MB＋ゲームPCK約0.53 MBが必要です。ゲーム資産へのリクエストはNext.jsの動的SSRルートではなく public/ の静的ファイル配信を使用します。本番Amplifyの静的ファイルの応答・転送量はデプロイ後に確認してください。アクセス規模が増える場合はゲーム配信を別の静的ホストへ移すこともできます。

ゲームはコード管理の公開エントリとして掲載され、Supabaseで同じslugを公開登録した場合はDB側の掲載内容を優先します。非公開化する場合は `withStudioWebGames` の自動追加を外してデプロイしてください。DBの下書きだけでコード管理中の掲載は消えません。ゲームの実行環境とStripe/itch.ioの販売データは分離されています。
