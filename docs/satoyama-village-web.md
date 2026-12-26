# 里山町 (Satoyama Village) — 公式ゲーム掲載

公式サイトの `/games/satoyama-village`（英語版も同じ slug）に、ブラウザ体験版を掲載。ボタンは既存の公開URL https://satoyama-village-preview.vercel.app/ を別タブで開く。既存ゲームのオリジンを変えないので、端末内の保存を維持できる。ゲーム本体のホスティングは Vercel、公式サイトは紹介・入口のみ。

本体のソースとワールドは別の非公開リポジトリ `yukiohori/gilgame-game-assets` の `my-assets/3D/satoyama-village` にあり、PR #31 (v8) のマージにより main `434fbee66f0fb66d6c5b84a47dfeda63a1877347` が既存の Vercel CI に反映される。ゲームのPCK、住人モデルや素材集、APIキーを公式サイトのリポジトリへコピーしない。

実際のv8ゲーム画像 `previews/v8/{day,evening,traffic,life,interior,touch}.png` を公開用JPEGに変換して `public/art/satoyama-village/` に配置。カバーは昼の町全景。画像に別作品の素材を含めていない。

`src/lib/studio-web-games.ts` の公開掲載は日本語・英語に対応し、同じ slug の公開CMSレコードが存在すると各ゲームごとにCMS側を優先する。既存のGilgame Survivors、itch.io、StripeやSupabaseの設定には変更を加えない。開発版・シングルプレイのブラウザ体験版として紹介し、スマホ実機での性能や完全な交通再現は保証しない。
