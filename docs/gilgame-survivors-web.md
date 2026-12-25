# Gilgame Survivors — 公式サイトでのWeb体験版

ゲーム紹介：`/games/gilgame-survivors`（英語サイトでは `/en/games/gilgame-survivors`）。「ブラウザで遊ぶ」から同じ公式サイト内のWebゲームHTMLへ遷移します。iframeを使わず全画面に近い専用ページです。アセット一覧やStripeには変更を加えません。

ゲームソースは別の非公開GitHubリポジトリ `yosapps/gilgame-survivors` で管理します。公式サイトには配信するGodot Webパック、HTML、アイコン、実際のスクリーンショットだけを格納しています。素材集ZIPやAPIキーは含みません。

Node 24環境の `npm run build` / `npm run dev` は prebuild/predev で公式のGodot 4.8安定版 single-threaded runtimeを生成し、SHA-256を検証します。確認済みのファイルがあれば再取得しません。ネットワーク障害/検証失敗時はビルドを停止し、壊れた配信を避けます。実行時の外部ゲームサーバーやAPIは不要です。

新バージョン公開時：
1. ゲームのPRをマージし、Webエクスポート・起動・入力テストを確認。
2. セーブ維持のため既存の `public/web-games/gilgame-survivors/v0.1.0/` ディレクトリとHTML URLを保ち、パック名を `index-v0.2.0.pck` のようにリリース単位で分けます。HTMLのmainPack/fileSizesとNOTICEを更新。Godot版が変わる場合は公式runtimeの取得設定・ハッシュも更新。
3. `src/lib/studio-web-games.ts` のバージョンクエリと `scripts/prepare-godot-web.mjs` のPCK名・SHAを更新し、実ゲームのブラウザ起動を確認してPR。
4. Amplifyでマージ後のデプロイ成功、公式ページでWASM MIME / HTTP200 / ゲーム開始を確認。

v0.2では武器20種・補助16種・永久強化18種＋自動モード、タッチ操作を改善しました。旧版セーブに新しい工房項目を追加するマイグレーションが入っています。

v0.3では初回からエンドレスを選択でき、10分後もボスが繰り返し出現。時間経過で難易度が上がり、通常とは別の記録を保存します。既存のセーブと実行エンジンをそのまま利用します。

初回の端末ではエンジン約32 MB＋ゲームPCK約0.63 MBが必要です。ゲーム資産へのリクエストはNext.jsの動的SSRルートではなく public/ の静的ファイル配信を使用します。本番Amplifyの静的ファイルの応答・転送量はデプロイ後に確認してください。アクセス規模が増える場合はゲーム配信を別の静的ホストへ移すこともできます。

ゲームはコード管理の公開エントリとして掲載され、Supabaseで同じslugを公開登録した場合はDB側の掲載内容を優先します。非公開化する場合は `withStudioWebGames` の自動追加を外してデプロイしてください。DBの下書きだけでコード管理中の掲載は消えません。ゲームの実行環境とStripe/itch.ioの販売データは分離されています。
