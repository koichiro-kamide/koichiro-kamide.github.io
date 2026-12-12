---
permalink: /
title: 自己紹介
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<style>
  /* Colors (--about-*): _sass/theme/_default.scss (light) and _sass/theme/_dark.scss (dark) */
  .language-switcher {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0 0 1.5rem;
  }

  .about-language-target {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    scroll-margin-top: 6rem;
  }

  .language-switcher a {
    padding: 0.35rem 0.8rem;
    border: 1px solid var(--about-button-border);
    border-radius: 999px;
    background: transparent;
    color: inherit;
    cursor: pointer;
    font: inherit;
    font-size: 0.85rem;
    line-height: 1.4;
    text-decoration: none;
  }

  .language-switcher a:hover,
  .language-switcher a:focus-visible {
    border-color: var(--about-accent);
    text-decoration: none;
  }

  .language-switcher a[data-language-link="ja"],
  #about-lang-ja:target ~ .language-switcher a[data-language-link="ja"],
  #about-lang-zh:target ~ .language-switcher a[data-language-link="zh"],
  #about-lang-en:target ~ .language-switcher a[data-language-link="en"] {
    border-color: var(--about-accent);
    background: var(--about-accent);
    color: #fff;
  }

  #about-lang-zh:target ~ .language-switcher a[data-language-link="ja"],
  #about-lang-en:target ~ .language-switcher a[data-language-link="ja"] {
    border-color: var(--about-button-border);
    background: transparent;
    color: inherit;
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

  #about-lang-zh:target ~ .about-language-content [data-language-block="ja"],
  #about-lang-en:target ~ .about-language-content [data-language-block="ja"],
  #about-lang-zh:target ~ .about-language-content [data-language-text="ja"],
  #about-lang-en:target ~ .about-language-content [data-language-text="ja"] {
    display: none !important;
  }

  #about-lang-zh:target ~ .about-language-content [data-language-block="zh"],
  #about-lang-en:target ~ .about-language-content [data-language-block="en"] {
    display: block !important;
  }

  #about-lang-zh:target ~ .about-language-content [data-language-text="zh"],
  #about-lang-en:target ~ .about-language-content [data-language-text="en"] {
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
  }
</style>

<div class="about-language-page" markdown="1">
<div class="about-language-target" id="about-lang-ja" aria-hidden="true"></div>
<div class="about-language-target" id="about-lang-zh" aria-hidden="true"></div>
<div class="about-language-target" id="about-lang-en" aria-hidden="true"></div>

<nav class="language-switcher" aria-label="Language selection">
  <a href="#about-lang-ja" data-language-link="ja" lang="ja">日本語</a>
  <a href="#about-lang-zh" data-language-link="zh" lang="zh-CN">中文</a>
  <a href="#about-lang-en" data-language-link="en" lang="en">English</a>
</nav>

<div class="about-language-content" markdown="1">
<div data-language-block="ja" lang="ja" markdown="1">
富山大学理工学研究科M2の上出耕一郎です。  
[張研究室](https://www.labzhang.com/)にて異常検知に関する研究に取り組んでいます。

## 学歴
* 2025年4月–現在　富山大学 理工学研究科
* 2021年4月–2025年3月　富山大学 工学部

## 研究分野
深層学習、コンピュータビジョン、異常検知、人物動作など
</div>

<div data-language-block="zh" lang="zh-CN" markdown="1">
我是富山大学理工学研究科硕士二年级学生上出耕一郎。<br>
目前在[张研究室](https://www.labzhang.com/)从事异常检测研究。

## 教育经历
* 2025年4月–至今　富山大学 理工学研究科
* 2021年4月–2025年3月　富山大学 工学部

## 研究方向
深度学习、计算机视觉、异常检测、人体动作等
</div>

<div data-language-block="en" lang="en" markdown="1">
I am Koichiro Kamide, a second-year master's student at the Graduate School of Science and Engineering, University of Toyama.<br>
I conduct research on anomaly detection in the [Zhang Laboratory](https://www.labzhang.com/).

## Education
* April 2025–Present: Graduate School of Science and Engineering, University of Toyama
* April 2021–March 2025: Faculty of Engineering, University of Toyama

## Research Interests
Deep learning, computer vision, anomaly detection, human motion, and related topics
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

{% comment %} Papers with selected: true in _data/publications.yml, as cards (_includes/publication-card.html) {% endcomment %}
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

<h2>
  <span data-language-text="ja">研究業績</span>
  <span data-language-text="zh" lang="zh-CN">研究成果</span>
  <span data-language-text="en" lang="en">Publications</span>
</h2>

<details class="publication-category" open markdown="1">
<summary>
  <span data-language-text="ja">学術雑誌</span>
  <span data-language-text="zh" lang="zh-CN">学术期刊</span>
  <span data-language-text="en" lang="en">Journal Articles</span>
</summary>

[3] **DMP-3DAD: Cross-Category 3D Anomaly Detection via Realistic Depth Map Projection with Few Normal Samples** [[pdf](https://www.jstage.jst.go.jp/article/transinf/E109.D/11/E109.D_2026EDP7008/_article)]<br>
Zi Wang, Katsuya Hotta, <u>Koichiro Kamide</u>, Yawen Zou, Jianjian Qin, Chao Zhang, Jun Yu,<br>
[**IEICE TRANSACTIONS on Information and Systems**](https://globals.ieice.org/en_transactions/information), Vol. E109–D, No. 11, pp. 1786-1794, 2026

[2] **3DKeyAD: High-Resolution 3D Point Cloud Anomaly Detection via Keypoint-Guided Point Clustering** [[pdf](https://www.jstage.jst.go.jp/article/transinf/E109.D/8/E109.D_2025EDP7152/_article/-char/en)] [[code](https://github.com/bigbearbear520/3DKeyAD)]<br>
Zi Wang, Katsuya Hotta, <u>Koichiro Kamide</u>, Yawen Zou, Chao Zhang, Jun Yu,<br>
[**IEICE TRANSACTIONS on Information and Systems**](https://globals.ieice.org/en_transactions/information), Vol. E109-D, No. 8, pp. 1261-1269, 2026<br>

[1] **Few-shot human action anomaly detection via a unified contrastive learning framework** [[pdf](https://www.sciencedirect.com/science/article/pii/S0950705125021689)] [[code](https://github.com/koichiro-kamide/Few-shotHAAD)]<br>
<u>Koichiro Kamide</u>, Shunsuke Sakai, Shun Maeda, Chunzhi Gu, Chao Zhang,<br>
[**Knowledge-Based Systems**](https://www.sciencedirect.com/journal/knowledge-based-systems) (<span style="color: red;">**Impact Factor 2024=7.6**</span>), Vol. 334, pp. 115133, 2026<br>

</details>

<details class="publication-category" open markdown="1">
<summary>
  <span data-language-text="ja">国際会議</span>
  <span data-language-text="zh" lang="zh-CN">国际学术会议</span>
  <span data-language-text="en" lang="en">International Conferences</span>
</summary>

[8] **Improving Non-Pedestrian Human Detection in UAV Images via Synthetic Composition**  
Akari Inaba, Koji Shimizu, Junya Yamauchi, Yijin Wei, <u>Koichiro Kamide</u>, Chao Zhang,  
[IEEE 15th Global Conference on Consumer Electronics (GCCE)](https://www.ieee-gcce.org/2026/index.html), 2026

[7] **Learning Emotion from Motion: Kinetic Multi-Stream Skeleton Modeling with Metadata-Conditioned Weak Label Distributions** [[pdf](http://arxiv.org/abs/2607.17121)]  
Sosuke Suzuki, Yijin Wei, <u>Koichiro Kamide</u>, Ran Dong, Haoran Xie, Chao Zhang,  
[14th International Conference on Affective Computing and Intelligent Interaction Workshops and Demos (ACIIW)](https://sites.google.com/view/mmac-acii-2026/overview?authuser=0), 2026

[6] **VT-3DAD: Cross-Category 3D Anomaly Detection via Visual-Text Normal Space Alignment** [[pdf](https://arxiv.org/abs/2606.04369)]  
Zi Wang, Katsuya Hotta, Yawen Zou, <u>Koichiro Kamide</u>, Yijin Wei, Chao Zhang, Jun Yu,  
[International Conference on Machine Vision (ICMV)](https://icmv.org/), 2026

[5] **Image Anomaly Detection with Foreground-Aware Anomaly Synthesis** [[pdf](https://ieeexplore.ieee.org/document/11740970)]  
Shohei Fuwa, <u>Koichiro Kamide</u>, Chunzhi Gu, Chao Zhang,  
[NICOGRAPH International (NicoInt)](https://www.art-science.org/nicograph/nicoint2026/), 2026

[4] **Human Action Recognition via Dataset Condensation** [[pdf](https://ieeexplore.ieee.org/document/11741025)]  
Yijin Wei, Yawen Zou, <u>Koichiro Kamide</u>, Chunzhi Gu, Hangli Ge, Chao Zhang,  
[NICOGRAPH International (NicoInt)](https://www.art-science.org/nicograph/nicoint2026/), 2026

[3] **Topology-Aware Multi-Scale Learning for Skeleton-Based Human Action Anomaly Detection** [[pdf](https://ieeexplore.ieee.org/document/11740989)]  
Shun Maeda, Yijin Wei, <u>Koichiro Kamide</u>, Shogo Tokai, Chunzhi Gu, Chao Zhang,  
[NICOGRAPH International (NicoInt)](https://www.art-science.org/nicograph/nicoint2026/), 2026

[2] **Human Action Anomaly Detection via Spatial-Temporal Transformer Network** [[pdf](https://ieeexplore.ieee.org/document/11741020)]  
Kousuke Yamamoto, <u>Koichiro Kamide</u>, Yijin Wei, Chunzhi Gu, Chao Zhang,  
[NICOGRAPH International (NicoInt)](https://www.art-science.org/nicograph/nicoint2026/), 2026

[1] **Dynamically Adaptive Negative Pairs for Contrastive Multi-View Clustering** [[pdf](https://www.spiedigitallibrary.org/conference-proceedings-of-spie/13737/137370K/Dynamically-adaptive-negative-pairs-for-contrastive-multiview-clustering/10.1117/12.3076527.short)]<br>
Yu Ding, <u>Koichiro Kamide</u>, Jun Yu, Chao Zhang,<br>
[Quality Control by Artificial Vision (QCAV)](https://www.tc-iaip.org/qcav/2025/), Proc. SPIE 13737, 137370K, 2025

</details>

<details class="publication-category" open markdown="1">
<summary>
  <span data-language-text="ja">国内会議</span>
  <span data-language-text="zh" lang="zh-CN">日本国内学术会议</span>
  <span data-language-text="en" lang="en">Domestic Conferences in Japan</span>
</summary>

[5]
**異種骨格形式への転用を可能とする骨格ベース動作認識**<br>
大竹 陸友, <u>上出 耕一郎</u>, 韋 一金, 堀田 克哉, 顧 淳祉, 張 潮<br>
[第27回計測自動制御学会システムインテグレーション部門講演会（SI2026）](https://si2026.sice-si.org/index.php), 1F8-14, 2026

[4]
**Alpha-CLIP を用いた言語指示に基づく把持検出に関する検討**<br>
<u>上出耕一郎</u>, 鄒亜文, 韋一金, 張潮,<br>
[電気学会産業応用部門大会](https://gakkai-web.net/jiasc/program/hp26/), 6-O1-3, 2026

[3]
**相互作用を意識した複数人物の動作異常検知**<br>
前田駿, 顧淳祉, <u>上出耕一郎</u>, 東海彰吾, 張潮,<br>
[電気学会 電子・情報・システム部門大会](https://www.iee.jp/eiss/event/conf2025), OS4-2-9, pp. 979–982, 2025

[2]
**データ拡張を用いた人物動作異常検知**<br>
<u>上出耕一郎</u>, 前田駿, 坂井俊介, 顧淳祉, 張潮,<br>
[電気学会 電子・情報・システム部門大会](https://www.iee.jp/eiss/event/conf2025), OS4-2-8, pp. 975–978, 2025

[1]
**One-Model-All-Category Human Action Anomaly Detection**<br>
<u>Koichiro Kamide</u>, Chunzhi Gu, Shun Maeda, Jun Yu, Chao Zhang,<br>
[動的画像処理実利用化ワークショップ（DIA）](https://www.tc-iaip.org/dia/2025/), IS2-30, pp. 356–360, 2025

</details>

<details class="publication-category" open markdown="1">
<summary>
  <span data-language-text="ja">研究会</span>
  <span data-language-text="zh" lang="zh-CN">日本国内学术研讨会</span>
  <span data-language-text="en" lang="en">Technical Meetings in Japan</span>
</summary>

[1]
**Few-shot三次元人物動作異常検知**<br>
<u>上出耕一郎</u>, 顧淳祉, 前田駿, 余俊, 張潮,<br>
[メディア工学研究会（ME）](https://www.ite.or.jp/ken/program/index.php?tgs_regid=eaad7329a67e51120a4fda78e0770437c4d94cd15318bc2211cb5356630849dd&tgid=ITE-ME), 2025

</details>

<details class="publication-category" open markdown="1">
<summary>
  <span data-language-text="ja">査読中</span>
  <span data-language-text="zh" lang="zh-CN">审稿中</span>
  <span data-language-text="en" lang="en">Under Review</span>
</summary>

[1] **3D Human-Human Interaction Anomaly Detection** [[pdf](https://arxiv.org/abs/2512.13560)]  
Shun Maeda, Chunzhi Gu, <u>Koichiro Kamide</u>, Katsuya Hotta, Shangce Gao, Chao Zhang

</details>

<details class="publication-category" open markdown="1">
<summary>
  <span data-language-text="ja">受賞</span>
  <span data-language-text="zh" lang="zh-CN">获奖</span>
  <span data-language-text="en" lang="en">Awards</span>
</summary>

[3] [**Short Paper Award**](https://www.art-science.org/nicograph/nicoint2026/#nicoint2026-awards:~:text=and%20Haoran%20Xie-,Short%20Paper%20Award,-Human%20Action%20Recognition)  
**Human Action Recognition via Dataset Condensation** [[pdf](https://ieeexplore.ieee.org/document/11741025)],  
Yijin Wei, Yawen Zou, <u>Koichiro Kamide</u>, Chunzhi Gu, Hangli Ge, Chao Zhang,  
[NICOGRAPH International (NicoInt)](https://www.art-science.org/nicograph/nicoint2026/), 2026

[2] [**Best Paper Award**](https://www.tc-iaip.org/qcav/2025/#:~:text=S5%2D4%E2%80%83Dynamically%20Adaptive%20Negative%20Pairs%20for%20Contrastive%20Multi%2DView%20Clustering)  
**Dynamically Adaptive Negative Pairs for Contrastive Multi-View Clustering** [[pdf](https://www.spiedigitallibrary.org/conference-proceedings-of-spie/13737/137370K/Dynamically-adaptive-negative-pairs-for-contrastive-multiview-clustering/10.1117/12.3076527.short)]  
Yu Ding, <u>Koichiro Kamide</u>, Jun Yu, Chao Zhang,  
[Quality Control by Artificial Vision (QCAV)](https://www.tc-iaip.org/qcav/2025/), Proc. SPIE 13737, 137370K, 2025

[1]
[**研究奨励賞**](https://www.ite.or.jp/study/me/files/award.html)<br>
**Few-shot三次元人物動作異常検知**<br>
<u>上出耕一郎</u>, 顧淳祉, 前田駿, 余俊, 張潮,<br>
[メディア工学研究会（ME）](https://www.ite.or.jp/ken/program/index.php?tgs_regid=eaad7329a67e51120a4fda78e0770437c4d94cd15318bc2211cb5356630849dd&tgid=ITE-ME), 2025

</details>

<details class="publication-category" open markdown="1">
<summary>
  <span data-language-text="ja">研究助成・フェローシップ</span>
  <span data-language-text="zh" lang="zh-CN">研究资助与奖学金</span>
  <span data-language-text="en" lang="en">Fellowships and Grants</span>
</summary>

[1]
<span data-language-text="ja">**卓越した学生に対する授業料免除**</span>
<span data-language-text="zh" lang="zh-CN">**优秀学生学费减免**</span>
<span data-language-text="en" lang="en">**Tuition Exemption for Outstanding Students**</span><br>
<span data-language-text="ja">富山大学、2026年度後期</span>
<span data-language-text="zh" lang="zh-CN">富山大学，2026学年度后期</span>
<span data-language-text="en" lang="en">University of Toyama, Second Semester of Academic Year 2026</span>

</details>

<div data-language-block="ja" lang="ja" markdown="1">
## 資格・試験
* 2024年4月　TOEIC Listening & Reading Test　865点
* 2023年6月　応用情報技術者試験（AP）　合格
* 2023年6月　基本情報技術者試験（FE）　合格
* 2022年2月　第二種電気工事士　取得
</div>

<div data-language-block="zh" lang="zh-CN" markdown="1">
## 资格证书与考试成绩
* 2024年4月　TOEIC Listening & Reading Test：865分
* 2023年6月　通过日本应用信息技术工程师考试（AP）
* 2023年6月　通过日本基本信息技术工程师考试（FE）
* 2022年2月　取得日本第二种电气工事士资格
</div>

<div data-language-block="en" lang="en" markdown="1">
## Certifications and Test Scores
* April 2024: TOEIC Listening & Reading Test — Score: 865
* June 2023: Passed Japan's Applied Information Technology Engineer Examination (AP)
* June 2023: Passed Japan's Fundamental Information Technology Engineer Examination (FE)
* February 2022: Obtained a Class 2 Electrician License in Japan
</div>

</div>
</div>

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

      var pageTitle = document.querySelector(".page__title");
      if (pageTitle) {
        pageTitle.textContent = titles[language];
      }
      document.title = titles[language] + " - {{ site.title | escape }}";

      try {
        window.localStorage.setItem("about-language", language);
      } catch (error) {
        /* The language switch still works when browser storage is unavailable. */
      }
    }

    document.querySelectorAll("[data-language-link]").forEach(function (link) {
      link.addEventListener("click", function () {
        updatePageLanguage(link.getAttribute("data-language-link"));
      });
    });

    window.addEventListener("hashchange", function () {
      updatePageLanguage(languageFromHash() || "ja");
    });

    var initialLanguage = languageFromHash()
      || (supportedLanguages.indexOf(requestedLanguage) !== -1 ? requestedLanguage : null)
      || (supportedLanguages.indexOf(savedLanguage) !== -1 ? savedLanguage : "ja");

    if (!languageFromHash() && initialLanguage !== "ja") {
      window.location.hash = "about-lang-" + initialLanguage;
    }
    updatePageLanguage(initialLanguage);
  }());
</script>
