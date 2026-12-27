# 宵闇怪談 Web 配信
- 初回リリース v0.1.0。ゲームの PR #1 はマージ済み。ソースは非公開の専用リポジトリで管理し、公開サイトにはWeb実行ファイル、作品紹介とスクリーンショット、権利表記のみ掲載する。
- 48経路、12結末のストーリー検証とゲーム進行・保存テストを Godot 4.8 stable で実行。Web Compatibility・シングルスレッド。
- PCK実体は 13,615,472 bytes、SHA256 4b78579363a9f2942fd2dcfa20160142cd3e28f9f7b8e271747f1355cb8652c2。移送用の10分割ファイルを scripts/game-packs に管理し、prepare-godot-web.mjs が結合・検証する。
- 4.8の公式WASM/JSは既存Survivorsと同じ検証済みランタイムを転用する。
- セーブのため public/web-games/gilgame-horror-novels/v0.1.0/ のURLは維持し、次版は別名PCKとHTMLのmainPack、fileSizes、ビルドスクリプトのハッシュ、掲載URLのバージョンを更新する。
- 本文は日本語。サイトには日本語・英語紹介がある。事故・死別や突然の効果音の注意を明記。NOTICES.txtを同梱。
- Stripe、itch.io、Supabaseの販売・DB設定は変更しない。
