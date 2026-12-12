# koichiro-kamide.github.io

上出耕一郎（Koichiro Kamide）の研究者ホームページのソースです。

- 公開 URL: https://koichiro-kamide.github.io/

## 主なファイル

| パス | 内容 |
|---|---|
| `_pages/about.md` | トップページ（自己紹介・ニュース・代表論文・受賞・研究助成・学歴・資格、日本語／中文／English 切替） |
| `_data/news.yml` | トップページのニュース（表示は `_includes/news.html`） |
| `_data/research.yml` | トップページの研究分野のカード（表示は `_includes/research-interests.html`、スタイルは `_sass/layout/_research.scss`） |
| `_archive/publication-list.md` | 以前トップページにあった研究業績リストの保存版（サイトには公開されない） |
| `_pages/publications.html` | 論文ページ（`/publications/`、全論文のカードと絞り込み。旧 `/preview/publications/` からは自動で転送） |
| `_data/publications.yml` | 論文カードに表示する業績データ |
| `_data/coauthors.yml` | 共著者のリンク先（論文カードの著者名をクリックすると開くページ） |
| `_includes/publication-card.html` | 論文カードの HTML |
| `_sass/layout/_publication-card.scss` | 論文カードのスタイル（カードとバッジの色を含む） |
| `assets/js/publications.js` | 論文カードの BibTeX の表示・コピーと、種類での絞り込み |
| `assets/js/pub-lightbox.js` | 論文カードの図の拡大表示（ホイールで拡大・縮小、ドラッグで移動） |
| `_sass/theme/_default.scss`, `_sass/theme/_dark.scss` | サイトの色（ライト／ダーク。トップページの言語ボタンと業績リストの枠も含む）。サイトは常にライトで表示（`assets/js/_main.js` と `main.min.js`） |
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

- 色の四角をクリックして選ぶと、すぐにページに反映されます。「ライト／ダーク」で、どちらのテーマの色を変えるかを選びます（サイトはふだん常にライトで表示します。ダークの色はエディタを使っている間だけ、ここでダークを選ぶと表示されます）。
- 右の数字はコントラスト比です。文字は 4.5:1 以上が読みやすさの目安です。
- 選んだ色はこのブラウザだけに保存され、ほかのページに移っても残ります。サイトのファイルは変わりません。
- 「変更をコピー」で、変更した色を CSS としてコピーできます。これをテーマのファイル（ライトは `_sass/theme/_default.scss`、ダークは `_sass/theme/_dark.scss`、論文カードの色は `_sass/layout/_publication-card.scss`）に書き写すと、サイトに反映されます。
- 「終了」でパネルを閉じます。変更した色もこのブラウザから消えます。

## テーマ

[Academic Pages](https://github.com/academicpages/academicpages.github.io)（[Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) から派生）をもとにしています。ライセンスは `LICENSE`（MIT License）を参照してください。
