---
permalink: /
title: 自己紹介
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<style>
  /* Colors (--about-*): _sass/theme/_default.scss (light) and _sass/theme/_dark.scss (dark) */
  /* Hero at the top (photo, name, introduction, links); it replaces the left sidebar and the "自己紹介" page title */
  .page__inner-wrap > header {
    display: none;
  }
  .about-hero {
    display: flex;
    align-items: center;
    gap: 2.5rem;
    margin: 0 0 2.5rem;
  }
  .about-hero__text {
    flex: 1 1 auto;
    min-width: 0;
  }
  .about-hero__name {
    margin: 0;
    font-size: 2rem;
    line-height: 1.25;
  }
  .about-hero__alt-name {
    margin: 0.15rem 0 1rem;
    color: var(--global-text-color-light);
    font-size: 1rem;
  }
  .about-hero__text p {
    margin: 0 0 0.9rem;
  }
  .about-hero__links {
    font-size: 1rem;
  }
  .about-hero__links a {
    color: var(--about-accent);
    text-decoration: none;
  }
  .about-hero__links a:hover,
  .about-hero__links a:focus-visible {
    text-decoration: underline;
  }
  .about-hero__sep {
    margin: 0 0.4rem;
    color: var(--global-text-color-light);
  }
  .about-hero__photo {
    flex: 0 0 auto;
    width: 13rem;
    height: 13rem;
    border-radius: 50%;
    object-fit: cover;
    object-position: 50% 30%;
  }
  @media (max-width: 37.5em) {
    .about-hero {
      flex-direction: column;
      gap: 1.25rem;
    }
    .about-hero__photo {
      order: -1;
      width: 9rem;
      height: 9rem;
    }
    .about-hero__name,
    .about-hero__alt-name,
    .about-hero__links {
      text-align: center;
    }
  }

  .about-language-target {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    scroll-margin-top: 6rem;
  }

  .about-language-content [data-language-block],
  .about-language-content [data-language-text] {
    display: none;
  }

  .about-language-content [data-language-block="ja"] {
    display: block !important;
  }

  .about-language-content [data-language-text="ja"] {
    display: inline !important;
  }

  /* With the script: data-language on .about-language-page picks the language (set by the script at the end;
     a switch keeps the reader's place). Without it: the #about-lang-* link targets do (:target). */
  .about-language-page:not(.js-language) #about-lang-zh:target ~ .about-language-content [data-language-block="ja"],
  .about-language-page:not(.js-language) #about-lang-en:target ~ .about-language-content [data-language-block="ja"],
  .about-language-page:not(.js-language) #about-lang-zh:target ~ .about-language-content [data-language-text="ja"],
  .about-language-page:not(.js-language) #about-lang-en:target ~ .about-language-content [data-language-text="ja"],
  .about-language-page.js-language:not([data-language="ja"]) .about-language-content [data-language-block="ja"],
  .about-language-page.js-language:not([data-language="ja"]) .about-language-content [data-language-text="ja"] {
    display: none !important;
  }

  .about-language-page:not(.js-language) #about-lang-zh:target ~ .about-language-content [data-language-block="zh"],
  .about-language-page:not(.js-language) #about-lang-en:target ~ .about-language-content [data-language-block="en"],
  .about-language-page.js-language[data-language="zh"] .about-language-content [data-language-block="zh"],
  .about-language-page.js-language[data-language="en"] .about-language-content [data-language-block="en"] {
    display: block !important;
  }

  .about-language-page:not(.js-language) #about-lang-zh:target ~ .about-language-content [data-language-text="zh"],
  .about-language-page:not(.js-language) #about-lang-en:target ~ .about-language-content [data-language-text="en"],
  .about-language-page.js-language[data-language="zh"] .about-language-content [data-language-text="zh"],
  .about-language-page.js-language[data-language="en"] .about-language-content [data-language-text="en"] {
    display: inline !important;
  }

  .publication-category {
    margin: 1rem 0;
    border: 1px solid var(--about-box-border);
    border-radius: 0.35rem;
    padding: 0.25rem 0.75rem;
  }

  .publication-category summary {
    cursor: pointer;
    font-size: 1.1rem;
    font-weight: 700;
    margin: 0.35rem 0;
  }

  .publication-category summary:hover,
  .publication-category summary:focus-visible {
    color: var(--about-accent);
  }

  .publication-category[open] summary {
    margin-bottom: 1rem;
  }
  /* News (_includes/news.html): date on the left, text on the right */
  .about-news {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .about-news li {
    display: flex;
    gap: 1rem;
    margin: 0;
    padding: 0.4rem 0;
    font-size: 0.9rem;
    line-height: 1.5;
  }
  .about-news__date {
    flex: 0 0 auto;
    color: var(--global-text-color-light);
    font-variant-numeric: tabular-nums;
  }
  .about-news__text a {
    color: inherit;
    text-decoration: none;
  }
  .about-news__text a:hover,
  .about-news__text a:focus-visible {
    color: var(--about-accent);
    text-decoration: underline;
  }
  .about-news__body {
    flex: 1 1 auto;
    min-width: 0;
  }
  /* News photos (photos: in _data/news.yml): folded under the text, open in the site's image viewer */
  .about-news__photos summary {
    margin-top: 0.25rem;
    color: var(--global-link-color);
    cursor: pointer;
  }
  .about-news__gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(95px, 1fr));
    gap: 0.5rem;
    max-width: 34rem;
    margin-top: 0.5rem;
  }
  .about-news__gallery--rows {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .about-news__gallery--single {
    max-width: 16.75rem;
  }
  .about-news__gallery a {
    display: block;
    overflow: hidden;
    border-radius: 6px;
  }
  /* The theme's orange a:focus ring stays on a photo (or award link) after its viewer closes, so ring keyboard focus only */
  .about-news__gallery a:focus,
  a.about-award-certificate:focus {
    outline: none;
  }
  .about-news__gallery a:focus-visible {
    outline: 2px solid var(--about-accent);
    outline-offset: 2px;
  }
  a.about-award-certificate:focus-visible {
    outline: 2px solid var(--about-accent);
    outline-offset: 2px;
  }
  .about-news__gallery img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }
  .about-news__photo--video {
    position: relative;
  }
  .about-news__photo--video::after {
    content: "\25B6";
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 1.6rem;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.7);
    background: rgba(0, 0, 0, 0.18);
  }
  .about-news__video-box {
    position: relative;
    width: auto;
    max-width: 92vw;
    margin: 0 auto;
    text-align: center;
  }
  .about-news__video-box video {
    display: block;
    max-width: 100%;
    max-height: 82vh;
    margin: 0 auto;
    background: #000;
  }
  .about-news__video-caption {
    margin: 0.5rem 0 0;
    color: #f3f3f3;
    font-size: 0.8rem;
    line-height: 1.4;
  }
  .about-news__video-box .mfp-close {
    top: -44px;
    color: #fff;
  }
  /* News filter (tag: in _data/news.yml): the buttons use the publications page style (.pub-filter) */
  .about-news-filter {
    margin: 0 0 0.6rem;
  }
  .about-news li[hidden] {
    display: none;
  }
  .about-news-more.is-filtered > summary {
    display: none;
  }
  /* Awards, grants, education and certifications: no bullets, date column like the news (date on its own line on phones) */
  ul.about-cv {
    display: grid;
    /* One date column width for every section (wide enough for the longest date, "2021年4月–2025年3月" / "October 2026–March 2027") */
    grid-template-columns: minmax(11.25em, max-content) minmax(0, 1fr);
    column-gap: 1rem;
    row-gap: 0.85rem;
    margin: 0 0 1.5rem;
    padding: 0;
    list-style: none;
  }
  ul.about-cv:lang(en) {
    grid-template-columns: minmax(13.25em, max-content) minmax(0, 1fr);
  }
  ul.about-cv li {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    margin: 0;
  }
  .about-cv__date {
    color: var(--global-text-color-light);
    font-variant-numeric: tabular-nums;
  }
  .about-news-more summary {
    margin: 0.4rem 0;
    color: var(--global-link-color);
    cursor: pointer;
    font-size: 0.9rem;
  }
  @media (max-width: 37.5em) {
    .about-news li {
      flex-direction: column;
      gap: 0;
    }
    ul.about-cv,
    ul.about-cv li {
      display: block;
    }
    ul.about-cv li + li {
      margin-top: 1rem;
    }
    .about-cv__date {
      display: block;
    }
  }
</style>

<div class="about-language-page" markdown="1">
<div class="about-language-target" id="about-lang-ja" aria-hidden="true"></div>
<div class="about-language-target" id="about-lang-zh" aria-hidden="true"></div>
<div class="about-language-target" id="about-lang-en" aria-hidden="true"></div>

<div class="about-language-content" markdown="1">
{% comment %} Hero: name, introduction and links on the left, round photo on the right (photo on top on phones). Photo, email and Google Scholar: author in _config.yml {% endcomment %}
<div class="about-hero" markdown="0">
<div class="about-hero__text">
<h1 class="about-hero__name"><span data-language-text="ja">上出 耕一郎</span><span data-language-text="zh" lang="zh-CN">上出耕一郎</span><span data-language-text="en" lang="en">Koichiro Kamide</span></h1>
<p class="about-hero__alt-name"><span data-language-text="ja" lang="en">Koichiro Kamide</span><span data-language-text="zh" lang="en">Koichiro Kamide</span><span data-language-text="en" lang="ja">上出 耕一郎</span></p>
<div data-language-block="ja" lang="ja">
<p>富山大学大学院理工学研究科の修士2年、上出耕一郎です。<a href="https://www.labzhang.com/">張研究室</a>に所属し、コンピュータビジョンおよび機械学習に関する研究に取り組んでいます。</p>
<p>特に、ロボットや人間の動作理解に有効な視覚特徴・時空間特徴をどのように獲得するかに関心があります。現在は、視覚言語モデルを活用したロボットの知覚・行動学習を中心に研究を進めています。</p>
</div>
<div data-language-block="zh" lang="zh-CN">
<p>我是富山大学研究生院理工学研究科硕士二年级学生上出耕一郎，就读于<a href="https://www.labzhang.com/">张研究室</a>，从事计算机视觉与机器学习相关研究。</p>
<p>我尤其关注如何获取有助于理解机器人与人类动作的视觉特征和时空特征。目前主要研究利用视觉语言模型的机器人感知与行为学习。</p>
</div>
<div data-language-block="en" lang="en">
<p>I am Koichiro Kamide, a second-year master's student at the Graduate School of Science and Engineering, University of Toyama. As a member of the <a href="https://www.labzhang.com/">Zhang Laboratory</a>, I work on computer vision and machine learning.</p>
<p>I am particularly interested in how to learn visual and spatio-temporal features that are effective for understanding robot and human behavior. My current research focuses on robot perception and action learning with vision-language models.</p>
</div>
<p class="about-hero__links"><a href="mailto:{{ site.author.email }}">Email</a><span class="about-hero__sep" aria-hidden="true">/</span><a href="{{ site.author.googlescholar }}">Google Scholar</a></p>
</div>
<img class="about-hero__photo" src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" alt="上出 耕一郎 (Koichiro Kamide)" width="208" height="208">
</div>

<h2>
  <span data-language-text="ja">研究分野</span>
  <span data-language-text="zh" lang="zh-CN">研究方向</span>
  <span data-language-text="en" lang="en">Research Interests</span>
</h2>

{% comment %} Research interest cards: _data/research.yml, rendered by _includes/research-interests.html {% endcomment %}
<div class="research-wrap" markdown="0">
{% include research-interests.html %}
</div>

<h2>
  <span data-language-text="ja">ニュース</span>
  <span data-language-text="zh" lang="zh-CN">新闻</span>
  <span data-language-text="en" lang="en">News</span>
</h2>

{% comment %} News: _data/news.yml, rendered by _includes/news.html {% endcomment %}
<div class="about-news-wrap" markdown="0">
{% include news.html %}
</div>

<h2>
  <span data-language-text="ja">代表論文</span>
  <span data-language-text="zh" lang="zh-CN">代表论文</span>
  <span data-language-text="en" lang="en">Featured Publication</span>
</h2>

{% comment %} Papers with selected: true in _data/publications.yml, as cards (_includes/publication-card.html). The full list: /publications/ (the old text list is saved in _archive/publication-list.md) {% endcomment %}
{% assign featured_pubs = site.data.publications | where: "selected", true %}
<div class="pub-list" markdown="0">
{%- for pub in featured_pubs -%}
{% include publication-card.html pub=pub %}
{%- endfor -%}
</div>

<p class="about-all-publications">
  <a href="{{ '/publications/' | relative_url }}">
    <span data-language-text="ja">すべての論文を見る（図・概要付き）→</span>
    <span data-language-text="zh" lang="zh-CN">查看全部论文（含图片和摘要）→</span>
    <span data-language-text="en" lang="en">View all publications (with figures and summaries) →</span>
  </a>
</p>

<div data-language-block="ja" lang="ja" markdown="1">
## 受賞
* <span class="about-cv__date">2026年6月</span><span class="about-cv__text">[Short Paper Award](/images/news/2026-06-nicograph-award-1.jpg#certificate "Short Paper Award, NICOGRAPH International 2026"){: .about-award-certificate}，[NicoInt 2026](/publications/#pub-condensation2026)（共著）</span>
* <span class="about-cv__date">2025年6月</span><span class="about-cv__text">[Best Paper Award](/images/news/2025-06-qcav-award-1.jpg#certificate "Best Paper Award, QCAV 2025"){: .about-award-certificate}，[QCAV 2025](/publications/#pub-qcav2025)（共著）</span>
* <span class="about-cv__date">2025年2月</span><span class="about-cv__text">[研究奨励賞](/images/news/2025-02-ite-me-award-1.jpg#certificate "Research Encouragement Award, ITE Media Engineering"){: .about-award-certificate}，[ITE-ME](/publications/#pub-ite-me2025)</span>
{: .about-cv}

## 研究助成・フェローシップ
* <span class="about-cv__date">2026年度後期</span><span class="about-cv__text">[卓越した学生に対する授業料免除](/images/news/2026-11-tuition-exemption-1.jpg#certificate "Tuition Exemption for Outstanding Students, University of Toyama"){: .about-award-certificate}（富山大学）</span>
{: .about-cv}

## 学歴
* <span class="about-cv__date">2025年4月–現在</span><span class="about-cv__text">富山大学大学院 理工学研究科</span>
* <span class="about-cv__date">2021年4月–2025年3月</span><span class="about-cv__text">富山大学 工学部</span>
{: .about-cv}

## 資格・試験
* <span class="about-cv__date">2024年4月</span><span class="about-cv__text">TOEIC Listening & Reading Test　865点</span>
* <span class="about-cv__date">2023年6月</span><span class="about-cv__text">応用情報技術者試験（AP）　合格</span>
* <span class="about-cv__date">2023年6月</span><span class="about-cv__text">基本情報技術者試験（FE）　合格</span>
* <span class="about-cv__date">2022年2月</span><span class="about-cv__text">第二種電気工事士　取得</span>
{: .about-cv}
</div>

<div data-language-block="zh" lang="zh-CN" markdown="1">
## 获奖
* <span class="about-cv__date">2026年6月</span><span class="about-cv__text">[Short Paper Award](/images/news/2026-06-nicograph-award-1.jpg#certificate "Short Paper Award, NICOGRAPH International 2026"){: .about-award-certificate}，[NicoInt 2026](/publications/#pub-condensation2026)（合著）</span>
* <span class="about-cv__date">2025年6月</span><span class="about-cv__text">[Best Paper Award](/images/news/2025-06-qcav-award-1.jpg#certificate "Best Paper Award, QCAV 2025"){: .about-award-certificate}，[QCAV 2025](/publications/#pub-qcav2025)（合著）</span>
* <span class="about-cv__date">2025年2月</span><span class="about-cv__text">[研究奖励奖](/images/news/2025-02-ite-me-award-1.jpg#certificate "Research Encouragement Award, ITE Media Engineering"){: .about-award-certificate}，[ITE-ME](/publications/#pub-ite-me2025)</span>
{: .about-cv}

## 研究资助与奖学金
* <span class="about-cv__date">2026学年度后期</span><span class="about-cv__text">[优秀学生学费减免](/images/news/2026-11-tuition-exemption-1.jpg#certificate "Tuition Exemption for Outstanding Students, University of Toyama"){: .about-award-certificate}（富山大学）</span>
{: .about-cv}

## 教育经历
* <span class="about-cv__date">2025年4月–至今</span><span class="about-cv__text">富山大学研究生院 理工学研究科</span>
* <span class="about-cv__date">2021年4月–2025年3月</span><span class="about-cv__text">富山大学 工学部</span>
{: .about-cv}

## 资格证书与考试成绩
* <span class="about-cv__date">2024年4月</span><span class="about-cv__text">TOEIC Listening & Reading Test：865分</span>
* <span class="about-cv__date">2023年6月</span><span class="about-cv__text">通过日本应用信息技术工程师考试（AP）</span>
* <span class="about-cv__date">2023年6月</span><span class="about-cv__text">通过日本基本信息技术工程师考试（FE）</span>
* <span class="about-cv__date">2022年2月</span><span class="about-cv__text">取得日本第二种电气工事士资格</span>
{: .about-cv}
</div>

<div data-language-block="en" lang="en" markdown="1">
## Awards & Honors
* <span class="about-cv__date">June 2026</span><span class="about-cv__text">[Short Paper Award](/images/news/2026-06-nicograph-award-1.jpg#certificate "Short Paper Award, NICOGRAPH International 2026"){: .about-award-certificate}, [NicoInt 2026](/publications/#pub-condensation2026) (co-author)</span>
* <span class="about-cv__date">June 2025</span><span class="about-cv__text">[Best Paper Award](/images/news/2025-06-qcav-award-1.jpg#certificate "Best Paper Award, QCAV 2025"){: .about-award-certificate}, [QCAV 2025](/publications/#pub-qcav2025) (co-author)</span>
* <span class="about-cv__date">February 2025</span><span class="about-cv__text">[Research Encouragement Award](/images/news/2025-02-ite-me-award-1.jpg#certificate "Research Encouragement Award, ITE Media Engineering"){: .about-award-certificate}, [ITE-ME](/publications/#pub-ite-me2025)</span>
{: .about-cv}

## Fellowships & Grants
* <span class="about-cv__date">October 2026–March 2027</span><span class="about-cv__text">[Tuition Exemption for Outstanding Students](/images/news/2026-11-tuition-exemption-1.jpg#certificate "Tuition Exemption for Outstanding Students, University of Toyama"){: .about-award-certificate}, University of Toyama</span>
{: .about-cv}

## Education
* <span class="about-cv__date">April 2025–Present</span><span class="about-cv__text">Graduate School of Science and Engineering, University of Toyama</span>
* <span class="about-cv__date">April 2021–March 2025</span><span class="about-cv__text">Faculty of Engineering, University of Toyama</span>
{: .about-cv}

## Certifications & Test Scores
* <span class="about-cv__date">April 2024</span><span class="about-cv__text">TOEIC Listening & Reading Test — Score: 865</span>
* <span class="about-cv__date">June 2023</span><span class="about-cv__text">Passed Japan's Applied Information Technology Engineer Examination (AP)</span>
* <span class="about-cv__date">June 2023</span><span class="about-cv__text">Passed Japan's Fundamental Information Technology Engineer Examination (FE)</span>
* <span class="about-cv__date">February 2022</span><span class="about-cv__text">Obtained a Class 2 Electrician License in Japan</span>
{: .about-cv}
</div>

</div>
</div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    var $ = window.jQuery;
    if (!$ || !$.fn.magnificPopup) {
      return;
    }
    /* Award certificates and the tuition exemption notice in the profile lists (class about-award-certificate) */
    $("a.about-award-certificate").removeClass("image-popup").magnificPopup({
      type: "image",
      image: { titleSrc: "title" },
      mainClass: "mfp-zoom-in",
      removalDelay: 300,
      closeOnContentClick: true,
      callbacks: {
        beforeOpen: function () {
          this.st.image.markup = this.st.image.markup.replace("mfp-figure", "mfp-figure mfp-with-anim");
        }
      }
    });
  });
</script>

<script>
  (function () {
    var supportedLanguages = ["ja", "zh", "en"];
    var titles = {
      ja: "自己紹介",
      zh: "自我介绍",
      en: "About Me"
    };
    var requestedLanguage = null;
    var savedLanguage = null;

    try {
      requestedLanguage = new URLSearchParams(window.location.search).get("lang");
    } catch (error) {
      requestedLanguage = null;
    }

    try {
      savedLanguage = window.localStorage.getItem("about-language");
    } catch (error) {
      savedLanguage = null;
    }

    function languageFromHash() {
      var language = window.location.hash.replace("#about-lang-", "");
      return supportedLanguages.indexOf(language) !== -1 ? language : null;
    }

    function updatePageLanguage(language) {
      if (supportedLanguages.indexOf(language) === -1) {
        language = "ja";
      }

      document.documentElement.lang = language === "zh" ? "zh-CN" : language;

      var languagePage = document.querySelector(".about-language-page");
      if (languagePage) {
        languagePage.classList.add("js-language");
        languagePage.setAttribute("data-language", language);
      }

      var pageTitle = document.querySelector(".page__title");
      if (pageTitle) {
        pageTitle.textContent = titles[language];
      }
      document.title = titles[language] + " - {{ site.title | escape }}";

      document.querySelectorAll("[data-language-link]").forEach(function (link) {
        link.setAttribute("aria-current", link.getAttribute("data-language-link") === language ? "true" : "false");
      });

      try {
        window.localStorage.setItem("about-language", language);
      } catch (error) {
        /* The language switch still works when browser storage is unavailable. */
      }
    }

    var languageMenu = document.querySelector(".masthead__lang-menu");

    /* Shown section headings in page order: every language has the same sections, so the n-th heading
       before a switch is the same section as the n-th one after it (this keeps the reader at the same place) */
    function shownHeadings() {
      return Array.prototype.filter.call(document.querySelectorAll(".about-language-content h2"), function (heading) {
        return heading.getClientRects().length > 0;
      });
    }

    function headingIndexAtTop() {
      var found = -1;
      shownHeadings().forEach(function (heading, index) {
        if (heading.getBoundingClientRect().top <= 120) {
          found = index;
        }
      });
      return found;
    }

    document.querySelectorAll("[data-language-link]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        var language = link.getAttribute("data-language-link");
        var scrollX = window.scrollX;
        var scrollY = window.scrollY;
        var anchorIndex = headingIndexAtTop();
        var anchorTop = anchorIndex >= 0 ? shownHeadings()[anchorIndex].getBoundingClientRect().top : 0;

        /* No jump: neither the link's own scroll to its #about-lang-* target nor the theme's smooth scroll (added later to every link) */
        event.preventDefault();
        event.stopImmediatePropagation();
        updatePageLanguage(language);
        try {
          window.history.replaceState(null, "", "#about-lang-" + language);
        } catch (error) {
          /* The URL just keeps the old language when history is unavailable. */
        }
        window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
        var anchorAfter = anchorIndex >= 0 ? shownHeadings()[anchorIndex] : null;
        if (anchorAfter) {
          window.scrollBy({ left: 0, top: anchorAfter.getBoundingClientRect().top - anchorTop, behavior: "instant" });
        }
        if (languageMenu) {
          languageMenu.open = false;
        }
      });
    });

    if (languageMenu) {
      document.addEventListener("click", function (event) {
        if (languageMenu.open && !languageMenu.contains(event.target)) {
          languageMenu.open = false;
        }
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && languageMenu.open) {
          languageMenu.open = false;
          languageMenu.querySelector("summary").focus();
        }
      });
    }

    window.addEventListener("hashchange", function () {
      updatePageLanguage(languageFromHash() || "ja");
    });

    var initialLanguage = languageFromHash()
      || (supportedLanguages.indexOf(requestedLanguage) !== -1 ? requestedLanguage : null)
      || (supportedLanguages.indexOf(savedLanguage) !== -1 ? savedLanguage : "ja");

    updatePageLanguage(initialLanguage);
  }());
</script>
