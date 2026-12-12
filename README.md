# koichiro-kamide.github.io

上出耕一郎（Koichiro Kamide）の研究者ホームページのソースです。

- 公開 URL: https://koichiro-kamide.github.io/

## 主なファイル

| パス | 内容 |
|---|---|
| `_pages/about.md` | トップページ（自己紹介・業績、日本語／中文／English 切替） |
| `_pages/preview-publications.html` | 論文カードの試作ページ（`/preview/publications/`、検索エンジン対象外） |
| `_data/publications.yml` | 論文カードに表示する業績データ |
| `_data/coauthors.yml` | 共著者のリンク先（論文カードの著者名をクリックすると開くページ） |
| `_includes/publication-card.html` | 論文カードの HTML |
| `_sass/layout/_publication-card.scss` | 論文カードのスタイル（カードとバッジの色を含む） |
| `assets/js/publications.js` | 論文カードの BibTeX の表示・コピーと、種類での絞り込み |
| `assets/js/pub-lightbox.js` | 論文カードの図の拡大表示（ホイールで拡大・縮小、ドラッグで移動） |
| `_sass/theme/_default.scss`, `_sass/theme/_dark.scss` | サイトの色（ライト／ダーク。トップページの言語ボタンと業績リストの枠も含む） |
| `_sass/layout/_base.scss` | フォント（`--font-sans`: 英語 Inter、日本語 Noto Sans JP、中国語 Noto Sans SC。読み込みは `_includes/head/custom.html`） |
| `assets/js/theme-editor.js` | 色を試すツール（下の「色の調整」） |
| `_config.yml` | サイト全体の設定（名前、説明文、サイドバーのリンクなど） |
| `_data/navigation.yml` | ヘッダーのメニュー |
| `images/` | 顔写真とファビコン（論文の画像は `images/publications/` に置く） |

## ローカルでの確認

Docker を使う場合:

```bash
docker compose up
```

Ruby を使う場合:

```bash
bundle install
bundle exec jekyll serve -l -H localhost
```

どちらも http://localhost:4000 で確認できます。

## 色の調整（テーマエディタ）

どのページでも、アドレスの末尾に `?theme-editor` を付けて開くと（例: https://koichiro-kamide.github.io/?theme-editor ）、右下に色の調整パネルが出ます。

- 色の四角をクリックして選ぶと、すぐにページに反映されます。「ライト／ダーク」で、どちらのテーマの色を変えるかを選びます（サイトはふだん OS の設定に合わせて切り替わりますが、エディタを使っている間はここで選んだほうで表示します）。
- 右の数字はコントラスト比です。文字は 4.5:1 以上が読みやすさの目安です。
- 選んだ色はこのブラウザだけに保存され、ほかのページに移っても残ります。サイトのファイルは変わりません。
- 「変更をコピー」で、変更した色を CSS としてコピーできます。これをテーマのファイル（ライトは `_sass/theme/_default.scss`、ダークは `_sass/theme/_dark.scss`、論文カードの色は `_sass/layout/_publication-card.scss`）に書き写すと、サイトに反映されます。
- 「終了」でパネルを閉じます。変更した色もこのブラウザから消えます。

## テーマ

[Academic Pages](https://github.com/academicpages/academicpages.github.io)（[Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) から派生）をもとにしています。ライセンスは `LICENSE`（MIT License）を参照してください。
