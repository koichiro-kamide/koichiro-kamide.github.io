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
| `_sass/layout/_publication-card.scss` | 論文カードのスタイル |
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

## テーマ

[Academic Pages](https://github.com/academicpages/academicpages.github.io)（[Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) から派生）をもとにしています。ライセンスは `LICENSE`（MIT License）を参照してください。
