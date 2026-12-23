# jumpei-kurata.github.io

アプリのサポートページ・プライバシーポリシー・`app-ads.txt` を置く GitHub Pages。

- 公開先: https://jumpei-kurata.github.io/
- `noequals/` と `app-ads.txt` は、`noequals-calculator` repo の `site/` から `tools/publish-site.sh` で写したもの。ここで直接直さない
- `app-ads.txt` はドメインの一番上に置く決まり（AdMob が見に来る）
- `overnights/` は、`overnights` repo の `docs/site/` を写したもの（作るのは `tools/make-site.py`）。ここで直接直さない
- `japanese-with-family/` は、`family-japanese` repo の `site/` を写したもの（作るのは `tools/build.py`、写すのは `tools/publish.py`）。ここで直接直さない
- `robots.txt` は、検索のロボットにサイトの地図（sitemap）の場所を教えるもの
- 入口の `index.html` と `home/` は、アプリ 6 本の紹介ページ（App_lover）。ここが正本。新しいアプリを出したら `index.html` の一覧に 1 つ、`home/toys.js` の `make` と `wide`・`tall` に立体を 1 つ足す
  - `home/toys.min.js` は `home/toys.js` を three.js と一緒に esbuild でまとめた物（`esbuild home/toys.js --bundle --minify --format=iife --outfile=home/toys.min.js`・`three` が要る）
  - 貼る場所ごとに `?from=x` のように付けると、App Store の計測の `ct` が `apploverx` のように分かれる（付けなければ `applover`＝TikTok）
