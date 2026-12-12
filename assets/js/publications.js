/* ==========================================================================
   Publication cards (_includes/publication-card.html)
   - "BibTeX" button: shows / hides the BibTeX of a card
   - "Copy" button: copies the BibTeX to the clipboard
   - Filter buttons (data-pub-filter, e.g. on _pages/publications.html):
     show all sections, only one type (data-pub-type), or "first": only the
     cards marked data-pub-first (first-author papers), in every section
   - "Top" button (data-pub-to-top): shown after scrolling down, scrolls back to the top
   Styles: _sass/layout/_publication-card.scss
   ========================================================================== */
(function () {
  "use strict";

  /* Run once, even if the script tag is on the page more than once */
  if (window.publicationsLoaded) {
    return;
  }
  window.publicationsLoaded = true;

  /* ---- BibTeX: show / hide ---- */

  function toggleBibtex(button) {
    var box = document.getElementById(button.getAttribute("aria-controls"));
    if (!box) {
      return;
    }
    var expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", expanded ? "false" : "true");
    box.hidden = expanded;
  }

  /* ---- BibTeX: copy ---- */

  /* For pages opened from a file or over plain http, where navigator.clipboard is not available */
  function copyWithSelection(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function showCopyResult(button, ok) {
    var label = button.getAttribute("data-label") || button.textContent;
    button.setAttribute("data-label", label);
    button.textContent = ok ? "Copied!" : "Copy failed";
    button.classList.toggle("is-copied", ok);
    clearTimeout(button.copyTimer);
    button.copyTimer = setTimeout(function () {
      button.textContent = label;
      button.classList.remove("is-copied");
    }, 2000);
  }

  function copyBibtex(button) {
    var source = document.getElementById(button.getAttribute("data-bibtex-copy"));
    if (!source) {
      return;
    }
    var text = source.textContent;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        showCopyResult(button, true);
      }, function () {
        showCopyResult(button, copyWithSelection(text));
      });
    } else {
      showCopyResult(button, copyWithSelection(text));
    }
  }

  /* ---- Filter by type or first authorship ---- */

  function applyFilter(button) {
    var bar = button.closest(".pub-filter");
    var type = button.getAttribute("data-pub-filter");
    var firstOnly = type === "first";
    bar.querySelectorAll("[data-pub-filter]").forEach(function (other) {
      other.setAttribute("aria-pressed", other === button ? "true" : "false");
    });
    document.querySelectorAll("[data-pub-type]").forEach(function (section) {
      var shown = 0;
      section.querySelectorAll(".pub-card").forEach(function (card) {
        card.hidden = firstOnly && !card.hasAttribute("data-pub-first");
        if (!card.hidden) {
          shown += 1;
        }
      });
      var otherType = type !== "all" && !firstOnly && section.getAttribute("data-pub-type") !== type;
      section.hidden = shown === 0 || otherType;
    });
  }

  /* The filter bar is hidden in the HTML so that it only appears when this script runs */
  function showFilterBars() {
    document.querySelectorAll(".pub-filter").forEach(function (bar) {
      bar.hidden = false;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showFilterBars);
  } else {
    showFilterBars();
  }

  /* ---- "Top" button ---- */

  function updateTopButtons() {
    var show = window.pageYOffset > 600;
    document.querySelectorAll("[data-pub-to-top]").forEach(function (link) {
      link.hidden = !show;
    });
  }

  function scrollToTop(event) {
    event.preventDefault();
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  window.addEventListener("scroll", updateTopButtons, { passive: true });
  updateTopButtons();

  document.addEventListener("click", function (event) {
    if (!event.target.closest) {
      return;
    }
    var toTop = event.target.closest("[data-pub-to-top]");
    if (toTop) {
      scrollToTop(event);
      return;
    }
    var button = event.target.closest("[data-bibtex-toggle], [data-bibtex-copy], [data-pub-filter]");
    if (!button) {
      return;
    }
    if (button.hasAttribute("data-bibtex-toggle")) {
      toggleBibtex(button);
    } else if (button.hasAttribute("data-bibtex-copy")) {
      copyBibtex(button);
    } else {
      applyFilter(button);
    }
  });
})();
