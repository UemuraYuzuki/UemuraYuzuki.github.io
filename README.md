# Yuzuki Uemura | Design Portfolio

HTML・CSS・JavaScript のみの静的サイトです。ビルド不要で、そのまま GitHub Pages で公開できます。

## 公開手順
1. GitHub で新しいリポジトリを作成（`<ユーザー名>.github.io` にするとトップURLで公開されます。それ以外の名前でも `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開可）
2. このフォルダの中身（`index.html` がリポジトリ直下に来る状態）を push
3. リポジトリの **Settings → Pages → Build and deployment** で Source を `Deploy from a branch`、Branch を `main` / `/ (root)` にして Save
4. 数分後に公開されます

## 更新
`portfolio.js` の `works` を編集します。サムネイルや資料画像は `assets/` に置きます（`page-01.webp` の形式）。

## ローカル確認
```
python3 -m http.server 8000
```
→ http://localhost:8000
（`index.html` を直接開くと ES モジュールが動かないため、簡易サーバー経由で確認してください）

## ポートフォリオPDFの追加
```
pip install pymupdf pillow
python tools/add_pdf.py 新しい作品.pdf
```
`assets/` の最後の `page-XX.webp` の続き番号で画像が書き出され、`pages: [開始, 終了]` が表示されます。
その値と作品名・説明・リンクを `portfolio.js` の `works` に1件追記し、サムネイル（`assets/○○.webp`）を置けば反映されます。
一部のページだけなら `--pages 3-8`、開始番号の指定は `--start 39`。

## ページの順番・差し込み
- 連番なら `pages: [39, 45]`（page-39〜page-45 を順に表示）
- 順番を自由にしたい／途中に差し込みたいときは `pageList: [39, 40, 52, 41]` のように番号を並べます（`pages` は不要。表示はこの順）
- 画像を新しく足すときは、既存の番号を振り直さず、最後の番号の続きで追加して `pageList` に並べると安全です
