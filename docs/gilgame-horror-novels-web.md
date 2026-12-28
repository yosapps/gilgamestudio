# 宵闇怪談 Web 配信
- v0.2.0（第四夜〜第六夜追加）。ゲーム PR #2 はマージ済み。ソースは非公開の専用リポジトリで管理し、公開サイトにはWeb実行ファイル、作品紹介とスクリーンショット、権利表記のみ掲載する。
- 96経路、24結末のストーリー検証とゲーム進行・保存テストを Godot 4.8 stable で実行。Web Compatibility・シングルスレッド。
- PCK実体は 20,769,708 bytes、SHA256 f1e4c7ef0f1cf990649c618ddc36e0e2c171547f25231c7c22dd50b54d867f82。移送用の14分割ファイルを scripts/game-packs に管理し、prepare-godot-web.mjs が結合・検証する。
- 4.8の公式WASM/JSは既存Survivorsと同じ検証済みランタイムを転用する。
- セーブのため public/web-games/gilgame-horror-novels/v0.1.0/ のURLは維持し、次版は別名PCKとHTMLのmainPack、fileSizes、ビルドスクリプトのハッシュ、掲載URLのバージョンを更新する。
- 本文は日本語。サイトには日本語・英語紹介がある。事故・死別や突然の効果音の注意を明記。NOTICES.txtを同梱。
- Stripe、itch.io、Supabaseの販売・DB設定は変更しない。
- 第四夜「終電の忘れもの」、第五夜「雪宿の六膳目」、第六夜「零時の水族館」。旧しおり・読了記録の復元テスト成功。PC/スマホ幅での新作選択・セーブ復元を検証。
