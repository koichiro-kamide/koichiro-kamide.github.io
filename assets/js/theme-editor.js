/* ==========================================================================
   Theme color editor
   A panel for trying out the site's colors. Open any page with ?theme-editor
   to start it (loader: _includes/head/custom.html).

   - The colors chosen here are kept only in this browser (localStorage) and
     apply on every page until "終了" is pressed. The site's files do not change.
   - "変更をコピー" copies the changed colors as CSS, to be written into the
     theme files (_sass/theme/_default.scss, _sass/theme/_dark.scss,
     _sass/layout/_publication-card.scss).
   ========================================================================== */
(function () {
  "use strict";

  if (window.themeEditorLoaded) {
    return;
  }
  window.themeEditorLoaded = true;

  var STORE = "theme-editor"; /* {"light": {"--name": "#rrggbb"}, "dark": {...}, "collapsed": false} */
  var STORE_CSS = "theme-editor-css"; /* CSS made from STORE, applied by the loader before the page is drawn */
  var STORE_MODE = "theme-editor-mode"; /* "light" / "dark" chosen in the panel, set by the loader on each page */
  var STYLE_ID = "theme-editor-style";
  var MODES = ["light", "dark"];
  var MODE_NAMES = { light: "ライト", dark: "ダーク" };
  var SELECTORS = { light: 'html:not([data-theme="dark"])', dark: 'html[data-theme="dark"]' };

  /* The colors in the panel. "against" is what the contrast ratio is measured against:
     "bg" (the page background), another color of the panel, or a fixed color (e.g. badge text).
     A color that the current page does not define is not shown, nor a group whose "onlyIf"
     elements are not on the page. */
  var GROUPS = [
    {
      title: "基本",
      rows: [
        { name: "--global-bg-color", label: "背景", note: "ページ全体" },
        { name: "--global-text-color", label: "本文", note: "文章・見出し", against: "bg" },
        { name: "--global-text-color-light", label: "補足の文字", note: "フッター・日付など", against: "bg" },
        { name: "--global-border-color", label: "区切り線", note: "線・表・カードの間" },
        { name: "--global-footer-bg-color", label: "フッターの背景" }
      ]
    },
    {
      title: "リンク・メニュー",
      rows: [
        { name: "--global-link-color", label: "リンク", note: "本文中のリンク", against: "bg" },
        { name: "--global-masthead-link-color", label: "メニュー", note: "上部のメニュー", against: "bg" },
        { name: "--global-masthead-link-color-hover", label: "メニュー（ホバー）", against: "bg" }
      ]
    },
    {
      title: "トップページ",
      onlyIf: ".language-switcher, .publication-category",
      rows: [
        { name: "--about-accent", label: "言語ボタン", note: "選択中・業績見出しのホバー", against: "#ffffff", againstName: "ボタンの白い文字" },
        { name: "--about-button-border", label: "言語ボタンの枠" },
        { name: "--about-box-border", label: "業績リストの枠" }
      ]
    },
    {
      title: "論文カード",
      rows: [
        { name: "--pub-accent", label: "アクセント", note: "ボタン・ホバー時の色", against: "bg" },
        { name: "--pub-frame", label: "図の枠" },
        { name: "--pub-badge-journal", label: "バッジ：論文誌", against: "#ffffff", againstName: "バッジの白い文字" },
        { name: "--pub-badge-international", label: "バッジ：国際会議", against: "#ffffff", againstName: "バッジの白い文字" },
        { name: "--pub-badge-domestic", label: "バッジ：国内会議", against: "#ffffff", againstName: "バッジの白い文字" },
        { name: "--pub-badge-preprint", label: "バッジ：プレプリント", against: "#3d4449", againstName: "バッジの文字" },
        { name: "--pub-badge-award", label: "バッジ：受賞", against: "#5c4300", againstName: "バッジの文字" }
      ]
    },
    {
      title: "コード・BibTeX",
      closed: true,
      rows: [
        { name: "--global-code-background-color", label: "背景" },
        { name: "--global-code-text-color", label: "文字", against: "--global-code-background-color", againstName: "コードの背景" }
      ]
    }
  ];

  var ROWS = [];
  var ROW_BY_NAME = {};
  GROUPS.forEach(function (group) {
    group.rows.forEach(function (row) {
      row.group = group.title;
      ROWS.push(row);
      ROW_BY_NAME[row.name] = row;
    });
  });

  var PANEL_CSS = [
    ":host { all: initial; }",
    "*, *::before, *::after { box-sizing: border-box; }",
    "[hidden] { display: none !important; }",
    ".panel, .fab { position: fixed; right: 16px; bottom: 16px; z-index: 2147483000; color: #1f2328;",
    "  font-family: Inter, 'Noto Sans JP', 'Segoe UI', 'Hiragino Sans', Meiryo, sans-serif; font-size: 13px; line-height: 1.45; }",
    ".panel { display: flex; flex-direction: column; width: 380px; max-width: calc(100vw - 32px); max-height: calc(100vh - 96px);",
    "  border: 1px solid #d0d7de; border-radius: 12px; background: #fff; box-shadow: 0 16px 40px rgba(0, 0, 0, 0.28); }",
    "@media (max-width: 600px) { .panel { right: 8px; bottom: 8px; max-width: calc(100vw - 16px); max-height: 58vh; } .intro { display: none; } }",
    ".head { display: flex; align-items: center; gap: 8px; padding: 10px 10px 6px 14px; }",
    ".head strong { font-size: 14px; }",
    ".count { color: #0969da; font-size: 12px; font-weight: 600; }",
    ".spacer { flex: 1; }",
    ".icon { width: 28px; height: 28px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #59636e;",
    "  font: inherit; font-size: 18px; line-height: 1; cursor: pointer; }",
    ".icon:hover { background: #eef1f4; color: #1f2328; }",
    ".intro, .legend { margin: 0; padding: 0 14px; color: #59636e; font-size: 12px; }",
    ".modes { display: flex; gap: 2px; margin: 10px 14px 8px; padding: 3px; border-radius: 8px; background: #eef1f4; }",
    ".modes button { flex: 1; padding: 5px 0; border: 0; border-radius: 6px; background: transparent; color: #59636e;",
    "  font: inherit; font-weight: 600; cursor: pointer; }",
    ".modes button[aria-pressed='true'] { background: #fff; color: #1f2328; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18); }",
    ".groups { flex: 1 1 auto; min-height: 120px; overflow-y: auto; padding: 0 14px;",
    "  border-top: 1px solid #eaeef2; border-bottom: 1px solid #eaeef2; }",
    "details + details { border-top: 1px solid #eaeef2; }",
    "details[open] { padding-bottom: 6px; }",
    "summary { padding: 8px 0 6px; font-weight: 700; cursor: pointer; }",
    ".row { display: grid; grid-template-columns: 30px minmax(0, 1fr) 74px 52px 24px; align-items: center; gap: 6px; padding: 3px 0; }",
    ".swatch { width: 30px; height: 26px; padding: 0; border: 1px solid #d0d7de; border-radius: 6px; background: #fff; cursor: pointer; }",
    ".swatch::-webkit-color-swatch-wrapper { padding: 2px; }",
    ".swatch::-webkit-color-swatch { border: 0; border-radius: 4px; }",
    ".swatch::-moz-color-swatch { border: 0; border-radius: 4px; }",
    ".name { min-width: 0; }",
    ".label { display: block; font-weight: 600; }",
    ".note { display: block; overflow: hidden; color: #59636e; font-size: 11px; white-space: nowrap; text-overflow: ellipsis; }",
    ".changed .label::after { content: '\\25CF'; margin-left: 4px; color: #0969da; font-size: 9px; vertical-align: 2px; }",
    ".code { width: 100%; padding: 3px 6px; border: 1px solid #d0d7de; border-radius: 6px; background: #fff; color: #1f2328;",
    "  font: 12px/1.4 ui-monospace, SFMono-Regular, Consolas, monospace; }",
    ".code.invalid { border-color: #cf222e; background: #fff5f5; }",
    ".ratio { padding: 1px 0; border-radius: 999px; font-size: 11px; font-weight: 600; text-align: center; font-variant-numeric: tabular-nums; }",
    ".ratio.good { background: #dafbe1; color: #116329; }",
    ".ratio.fair { background: #fff1c2; color: #7a4d00; }",
    ".ratio.poor { background: #ffe3e6; color: #a40e26; }",
    ".undo { width: 24px; height: 24px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: #59636e;",
    "  font-size: 15px; cursor: pointer; }",
    ".undo:hover { background: #eef1f4; color: #1f2328; }",
    ".undo:disabled { visibility: hidden; }",
    ".legend { padding-top: 8px; }",
    ".actions { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 14px 4px; }",
    ".btn { padding: 6px 10px; border: 1px solid #d0d7de; border-radius: 6px; background: #f6f8fa; color: #1f2328;",
    "  font: inherit; font-weight: 600; cursor: pointer; }",
    ".btn:hover { background: #eef1f4; }",
    ".btn[aria-pressed='true'] { border-color: #d4a72c; background: #fff8c5; }",
    ".btn.primary { margin-left: auto; border-color: #1f6feb; background: #1f6feb; color: #fff; }",
    ".btn.primary:hover { background: #1a5fd0; }",
    ".status { display: flex; align-items: center; gap: 8px; padding: 2px 14px 10px; }",
    ".message { flex: 1; min-height: 1.45em; color: #59636e; font-size: 12px; }",
    ".quit { padding: 2px 0; border: 0; background: none; color: #cf222e; font: inherit; font-size: 12px; text-decoration: underline; cursor: pointer; }",
    ".output { display: block; width: calc(100% - 28px); height: 140px; margin: 0 14px 12px; padding: 6px; border: 1px solid #d0d7de;",
    "  border-radius: 6px; font: 11px/1.45 ui-monospace, SFMono-Regular, Consolas, monospace; resize: vertical; }",
    ".fab { padding: 9px 16px; border: 1px solid #d0d7de; border-radius: 999px; background: #fff;",
    "  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22); font-weight: 700; cursor: pointer; }",
    ".fab:hover { background: #f6f8fa; }",
    "button:focus-visible, input:focus-visible, summary:focus-visible, textarea:focus-visible { outline: 2px solid #0969da; outline-offset: 1px; }"
  ].join("\n");

  var PANEL_HTML =
    '<section class="panel" role="dialog" aria-label="テーマの色">' +
    '<div class="head"><strong>テーマの色</strong><span class="count"></span><span class="spacer"></span>' +
    '<button type="button" class="icon" data-action="collapse" title="小さくする" aria-label="小さくする">&#8211;</button></div>' +
    '<p class="intro">色をクリックして選ぶと、すぐにページに反映されます。変更はこのブラウザだけに保存され、サイトのファイルは変わりません。</p>' +
    '<div class="modes" role="group" aria-label="編集するテーマ">' +
    '<button type="button" data-mode="light">ライト</button><button type="button" data-mode="dark">ダーク</button></div>' +
    '<div class="groups"></div>' +
    '<p class="legend">右の数字はコントラスト比（文字と背景などの明るさの差）です。文字は 4.5:1 以上が読みやすさの目安です。</p>' +
    '<div class="actions">' +
    '<button type="button" class="btn" data-action="compare" aria-pressed="false">変更前と比べる</button>' +
    '<button type="button" class="btn" data-action="reset">すべて戻す</button>' +
    '<button type="button" class="btn primary" data-action="copy">変更をコピー</button></div>' +
    '<div class="status"><span class="message" role="status" aria-live="polite"></span>' +
    '<button type="button" class="quit" data-action="quit">終了</button></div>' +
    '<textarea class="output" readonly hidden aria-label="コピーする内容"></textarea>' +
    "</section>" +
    '<button type="button" class="fab" data-action="expand" hidden>テーマの色</button>';

  var root = document.documentElement;
  var state = readState();
  var defaults = { light: {}, dark: {} };
  var comparing = false;
  var ui = null;
  var observer = null;

  /* ---- Colors ---------------------------------------------------------- */

  var probe = document.createElement("canvas").getContext("2d");

  /* "#fff", "white", "rgb(...)" -> "#rrggbb"; null if it is not an opaque color */
  function toHex(value) {
    value = String(value || "").trim().toLowerCase();
    var short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(value);
    if (short) {
      value = "#" + short[1] + short[1] + short[2] + short[2] + short[3] + short[3];
    }
    if (/^#[0-9a-f]{6}$/.test(value) || !value || !probe) {
      return /^#[0-9a-f]{6}$/.test(value) ? value : null;
    }
    probe.fillStyle = "#010203";
    probe.fillStyle = value;
    var result = String(probe.fillStyle).toLowerCase();
    if (result === "#010203") {
      return null;
    }
    return /^#[0-9a-f]{6}$/.test(result) ? result : null;
  }

  function luminance(hex) {
    var channels = [1, 3, 5].map(function (start) {
      var c = parseInt(hex.slice(start, start + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  /* WCAG contrast ratio, 1 to 21 */
  function contrast(a, b) {
    var la = luminance(a);
    var lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }

  /* ---- Saved state ----------------------------------------------------- */

  function readState() {
    var saved = null;
    try {
      saved = JSON.parse(window.localStorage.getItem(STORE));
    } catch (error) {
      saved = null;
    }
    saved = saved && typeof saved === "object" ? saved : {};
    var clean = { collapsed: saved.collapsed === true };
    MODES.forEach(function (mode) {
      clean[mode] = {};
      var colors = saved[mode] && typeof saved[mode] === "object" ? saved[mode] : {};
      Object.keys(colors).forEach(function (name) {
        if (ROW_BY_NAME[name] && /^#[0-9a-f]{6}$/.test(colors[name])) {
          clean[mode][name] = colors[name];
        }
      });
    });
    return clean;
  }

  function cssText() {
    return MODES.map(function (mode) {
      var names = Object.keys(state[mode]);
      if (!names.length) {
        return "";
      }
      return SELECTORS[mode] + " {\n" + names.map(function (name) {
        return "  " + name + ": " + state[mode][name] + ";\n";
      }).join("") + "}\n";
    }).join("");
  }

  function styleElement() {
    var style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }
    return style;
  }

  function showChanges() {
    if (comparing) {
      styleElement().media = "not all";
    } else {
      styleElement().removeAttribute("media");
    }
  }

  function save() {
    var css = cssText();
    styleElement().textContent = css;
    try {
      window.localStorage.setItem(STORE, JSON.stringify(state));
      window.localStorage.setItem(STORE_CSS, css);
    } catch (error) {
      /* Storage is off (e.g. a private window): the colors last until the page is left */
    }
  }

  function changeCount() {
    return Object.keys(state.light).length + Object.keys(state.dark).length;
  }

  /* ---- Light / dark ----------------------------------------------------- */

  function currentMode() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setMode(mode) {
    if (mode === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
  }

  /* The site follows the OS light/dark setting. The mode chosen here is kept while the editor is on,
     and the loader sets it on the next pages before they are drawn. */
  function chooseMode(mode) {
    setMode(mode);
    try {
      window.localStorage.setItem(STORE_MODE, mode);
      if (window.localStorage.getItem("theme")) {
        window.localStorage.setItem("theme", mode); /* the site's own saved choice, if its toggle was used */
      }
    } catch (error) {
      /* the mode is kept on this page only */
    }
  }

  /* The theme's own colors, read with the editor's colors switched off */
  function readDefaults() {
    var style = styleElement();
    var savedTheme = root.getAttribute("data-theme");
    style.media = "not all";
    MODES.forEach(function (mode) {
      setMode(mode);
      var computed = window.getComputedStyle(root);
      ROWS.forEach(function (row) {
        defaults[mode][row.name] = toHex(computed.getPropertyValue(row.name));
      });
    });
    if (savedTheme === null) {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", savedTheme);
    }
    showChanges();
  }

  function valueOf(mode, name) {
    return state[mode][name] || defaults[mode][name];
  }

  function againstColor(mode, row) {
    if (row.against === "bg") {
      return valueOf(mode, "--global-bg-color");
    }
    if (row.against && row.against.indexOf("--") === 0) {
      return valueOf(mode, row.against);
    }
    return row.against || null;
  }

  /* ---- Editing ----------------------------------------------------------- */

  function setColor(name, color) {
    var mode = currentMode();
    if (color === defaults[mode][name]) {
      delete state[mode][name];
    } else {
      state[mode][name] = color;
    }
    comparing = false;
    showChanges();
    save();
    refresh();
    message("");
  }

  function resetColor(name) {
    delete state[currentMode()][name];
    save();
    refresh();
  }

  function resetAll() {
    if (!changeCount()) {
      message("変更した色はありません");
      return;
    }
    if (!window.confirm("ライトとダークで変更した色を、すべて元に戻しますか？")) {
      return;
    }
    state.light = {};
    state.dark = {};
    comparing = false;
    showChanges();
    save();
    refresh();
    message("すべて元の色に戻しました");
  }

  function toggleCompare() {
    comparing = !comparing;
    showChanges();
    refresh();
    message(comparing ? "変更前の色を表示しています" : "");
  }

  function exportText() {
    var lines = ["/* テーマエディタで変更した色 */"];
    MODES.forEach(function (mode) {
      var names = Object.keys(state[mode]);
      if (!names.length) {
        return;
      }
      lines.push("/* " + MODE_NAMES[mode] + " */", SELECTORS[mode] + " {");
      names.forEach(function (name) {
        var row = ROW_BY_NAME[name];
        var before = defaults[mode][name];
        lines.push("  " + name + ": " + state[mode][name] + "; /* " + row.group + "：" + row.label +
          (before ? "（元 " + before + "）" : "") + " */");
      });
      lines.push("}");
    });
    return lines.join("\n") + "\n";
  }

  function copyChanges() {
    var count = changeCount();
    if (!count) {
      message("まだ色を変更していません");
      return;
    }
    var text = exportText();
    var done = function () {
      ui.output.hidden = true;
      message("コピーしました（" + count + " 色）");
    };
    var showText = function () {
      ui.output.value = text;
      ui.output.hidden = false;
      ui.output.focus();
      ui.output.select();
      message("自動でコピーできませんでした。下の枠の内容をコピーしてください");
    };
    var copyWithSelection = function () {
      var area = document.createElement("textarea");
      var copied = false;
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.cssText = "position: fixed; top: 0; left: 0; opacity: 0;";
      document.body.appendChild(area);
      area.select();
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }
      document.body.removeChild(area);
      if (copied) {
        done();
      } else {
        showText();
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, copyWithSelection);
    } else {
      copyWithSelection();
    }
  }

  function quit() {
    if (changeCount() && !window.confirm(
      "テーマエディタを終了します。変更した色はこのブラウザから消えます（サイトのファイルは変わりません）。\n" +
      "残したい場合は、先に「変更をコピー」を押してください。\n\n終了しますか？")) {
      return;
    }
    observer.disconnect();
    try {
      window.localStorage.removeItem(STORE);
      window.localStorage.removeItem(STORE_CSS);
      window.localStorage.removeItem(STORE_MODE);
    } catch (error) {
      /* nothing was saved */
    }
    var style = document.getElementById(STYLE_ID);
    if (style) {
      style.parentNode.removeChild(style);
    }
    ui.host.parentNode.removeChild(ui.host);
    ui = null;
    window.themeEditorLoaded = false;
    try {
      var url = new URL(window.location.href);
      if (url.searchParams.has("theme-editor")) {
        url.searchParams.delete("theme-editor");
        window.history.replaceState(window.history.state, "", url.href);
      }
    } catch (error) {
      /* the address keeps ?theme-editor; opening it again restarts the editor */
    }
  }

  /* ---- Panel ------------------------------------------------------------- */

  function message(text) {
    if (ui) {
      ui.message.textContent = text;
    }
  }

  function setCollapsed(collapsed, moveFocus) {
    state.collapsed = collapsed;
    ui.panel.hidden = collapsed;
    ui.fab.hidden = !collapsed;
    save();
    if (moveFocus) {
      (collapsed ? ui.fab : ui.collapse).focus();
    }
  }

  function buildRow(row) {
    var line = document.createElement("div");
    var swatch = document.createElement("input");
    var name = document.createElement("div");
    var label = document.createElement("span");
    var code = document.createElement("input");
    var ratio = document.createElement("span");
    var undo = document.createElement("button");

    line.className = "row";
    swatch.type = "color";
    swatch.className = "swatch";
    swatch.setAttribute("aria-label", row.label + "の色");
    name.className = "name";
    label.className = "label";
    label.textContent = row.label;
    name.appendChild(label);
    if (row.note) {
      var note = document.createElement("span");
      note.className = "note";
      note.textContent = row.note;
      note.title = row.note;
      name.appendChild(note);
    }
    code.type = "text";
    code.className = "code";
    code.spellcheck = false;
    code.autocomplete = "off";
    code.maxLength = 7;
    code.setAttribute("aria-label", row.label + "の色コード");
    ratio.className = "ratio";
    undo.type = "button";
    undo.className = "undo";
    undo.textContent = "↺";
    undo.title = "元の色に戻す";
    undo.setAttribute("aria-label", row.label + "を元の色に戻す");

    swatch.addEventListener("input", function () {
      setColor(row.name, swatch.value.toLowerCase());
    });
    code.addEventListener("input", function () {
      var text = code.value.trim();
      if (/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(text)) {
        text = "#" + text;
      }
      var color = /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(text) ? toHex(text) : null;
      code.classList.toggle("invalid", !color);
      if (color) {
        setColor(row.name, color);
      }
    });
    code.addEventListener("blur", function () {
      code.classList.remove("invalid");
      refresh();
    });
    undo.addEventListener("click", function () {
      resetColor(row.name);
    });

    line.appendChild(swatch);
    line.appendChild(name);
    line.appendChild(code);
    line.appendChild(ratio);
    line.appendChild(undo);
    row.element = { line: line, swatch: swatch, code: code, ratio: ratio, undo: undo };
    return line;
  }

  function buildPanel() {
    var host = document.createElement("div");
    host.id = "theme-editor";
    var shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = "<style>" + PANEL_CSS + "</style>" + PANEL_HTML;

    var groups = shadow.querySelector(".groups");
    GROUPS.forEach(function (group) {
      var details = document.createElement("details");
      var summary = document.createElement("summary");
      details.open = !group.closed;
      summary.textContent = group.title;
      details.appendChild(summary);
      group.rows.forEach(function (row) {
        details.appendChild(buildRow(row));
      });
      group.element = details;
      groups.appendChild(details);
    });

    ui = {
      host: host,
      shadow: shadow,
      panel: shadow.querySelector(".panel"),
      fab: shadow.querySelector(".fab"),
      collapse: shadow.querySelector("[data-action='collapse']"),
      compare: shadow.querySelector("[data-action='compare']"),
      count: shadow.querySelector(".count"),
      message: shadow.querySelector(".message"),
      output: shadow.querySelector(".output"),
      modeButtons: Array.prototype.slice.call(shadow.querySelectorAll("[data-mode]"))
    };

    ui.modeButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        chooseMode(button.getAttribute("data-mode"));
      });
    });
    var actions = {
      collapse: function () { setCollapsed(true, true); },
      expand: function () { setCollapsed(false, true); },
      compare: toggleCompare,
      reset: resetAll,
      copy: copyChanges,
      quit: quit
    };
    Array.prototype.forEach.call(shadow.querySelectorAll("[data-action]"), function (button) {
      button.addEventListener("click", actions[button.getAttribute("data-action")]);
    });

    document.body.appendChild(host);
    setCollapsed(state.collapsed, false);
  }

  function refresh() {
    if (!ui) {
      return;
    }
    var mode = currentMode();
    ui.modeButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-mode") === mode ? "true" : "false");
    });

    GROUPS.forEach(function (group) {
      var shown = 0;
      group.rows.forEach(function (row) {
        var element = row.element;
        var value = valueOf(mode, row.name);
        element.line.hidden = !defaults[mode][row.name];
        if (element.line.hidden) {
          return;
        }
        shown += 1;
        var changed = Object.prototype.hasOwnProperty.call(state[mode], row.name);
        element.line.classList.toggle("changed", changed);
        element.undo.disabled = !changed;
        element.swatch.value = value;
        if (ui.shadow.activeElement !== element.code) {
          element.code.value = value;
          element.code.classList.remove("invalid");
        }
        var other = againstColor(mode, row);
        if (other) {
          var ratio = contrast(value, other);
          var shownRatio = Math.floor(ratio * 10) / 10;
          element.ratio.textContent = shownRatio.toFixed(1) + ":1";
          element.ratio.className = "ratio " + (shownRatio >= 4.5 ? "good" : shownRatio >= 3 ? "fair" : "poor");
          element.ratio.title = (row.againstName || "背景") + "とのコントラスト比 " + ratio.toFixed(2) + ":1（文字は 4.5:1 以上が目安）";
        } else {
          element.ratio.textContent = "";
          element.ratio.className = "ratio";
          element.ratio.removeAttribute("title");
        }
      });
      group.element.hidden = shown === 0 || (!!group.onlyIf && !document.querySelector(group.onlyIf));
    });

    var count = changeCount();
    ui.count.textContent = count ? "変更 " + count + " 色" : "";
    ui.fab.textContent = count ? "テーマの色（変更 " + count + "）" : "テーマの色";
    ui.compare.setAttribute("aria-pressed", comparing ? "true" : "false");
    ui.compare.textContent = comparing ? "変更後に戻す" : "変更前と比べる";
  }

  function init() {
    readDefaults();
    /* Drop saved colors that the theme now has itself (e.g. after they were written into the theme files) */
    MODES.forEach(function (mode) {
      Object.keys(state[mode]).forEach(function (name) {
        if (state[mode][name] === defaults[mode][name]) {
          delete state[mode][name];
        }
      });
    });
    save();
    buildPanel();
    refresh();
    observer = new MutationObserver(refresh);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
