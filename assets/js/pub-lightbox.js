/* ==========================================================================
   Enlarged view for the figures of the publication cards (_includes/publication-card.html)
   and for award certificates (the card's "Certificate" button)
   - Click a figure to enlarge it; click again (without dragging), press Esc or "×" to close
   - Mouse wheel / trackpad pinch: zoom in and out around the cursor
   - Drag with the mouse (or one finger): move the figure; two fingers: pinch to zoom
   - Keys: + / - zoom, 0 fits the figure to the window
   Styles: _sass/layout/_publication-card.scss (.pub-lightbox)
   Without JavaScript the figure link simply opens the image file.
   ========================================================================== */
(function () {
  "use strict";

  /* Run once, even if the script tag is on the page more than once */
  if (window.pubLightboxLoaded) {
    return;
  }
  window.pubLightboxLoaded = true;

  var LINK_SELECTOR = ".pub-card__image-link, .pub-card__certificate-link";
  var DRAG_THRESHOLD = 5;   /* px a pointer may move and still count as a click */
  var MAX_ZOOM = 8;         /* largest size, as a multiple of the fitted size */
  var HINT_MS = 3000;

  var overlay, image, closeButton, hint, hintTimer, lastFocus;
  var view = { scale: 1, fit: 1, x: 0, y: 0, width: 0, height: 0 };
  var pointers = {};
  var gesture = null;
  var ignoreClicksUntil = 0;

  function pointerCount() {
    return Object.keys(pointers).length;
  }

  function build() {
    overlay = document.createElement("div");
    overlay.className = "pub-lightbox";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML =
      '<img class="pub-lightbox__img" alt="" draggable="false">' +
      '<button type="button" class="pub-lightbox__close" aria-label="Close">&times;</button>' +
      '<p class="pub-lightbox__hint"></p>';
    document.body.appendChild(overlay);
    image = overlay.querySelector(".pub-lightbox__img");
    closeButton = overlay.querySelector(".pub-lightbox__close");
    hint = overlay.querySelector(".pub-lightbox__hint");

    closeButton.addEventListener("click", close);
    overlay.addEventListener("wheel", onWheel, { passive: false });
    overlay.addEventListener("pointerdown", onPointerDown);
    overlay.addEventListener("pointermove", onPointerMove);
    overlay.addEventListener("pointerup", onPointerUp);
    overlay.addEventListener("pointercancel", onPointerCancel);
    overlay.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", function () {
      if (!overlay.hidden) {
        fit();
      }
    });
  }

  /* ---- position and size ---- */

  function render() {
    image.style.transform = "translate(" + view.x + "px, " + view.y + "px) scale(" + view.scale + ")";
    overlay.classList.toggle("is-zoomed", view.scale > view.fit * 1.001);
  }

  /* Keep the figure centered when it is smaller than the window, and its edges inside the window otherwise */
  function clamp() {
    var vw = overlay.clientWidth;
    var vh = overlay.clientHeight;
    var w = view.width * view.scale;
    var h = view.height * view.scale;
    view.x = w <= vw ? (vw - w) / 2 : Math.min(0, Math.max(vw - w, view.x));
    view.y = h <= vh ? (vh - h) / 2 : Math.min(0, Math.max(vh - h, view.y));
  }

  function fit() {
    var vw = overlay.clientWidth;
    var vh = overlay.clientHeight;
    view.fit = Math.min(1, (vw * 0.92) / view.width, (vh * 0.88) / view.height);
    view.scale = view.fit;
    clamp();
    render();
  }

  /* Zoom by "factor", keeping the point (cx, cy) of the window under the cursor */
  function zoomAt(cx, cy, factor) {
    var scale = Math.min(view.fit * MAX_ZOOM, Math.max(view.fit, view.scale * factor));
    var ratio = scale / view.scale;
    view.x = cx - (cx - view.x) * ratio;
    view.y = cy - (cy - view.y) * ratio;
    view.scale = scale;
    clamp();
    render();
  }

  /* ---- open and close ---- */

  function open(link) {
    if (!overlay) {
      build();
    }
    lastFocus = link;
    var thumbnail = link.querySelector("img");
    image.alt = thumbnail ? thumbnail.alt : link.getAttribute("title") || "";
    overlay.setAttribute("aria-label", link.getAttribute("title") || image.alt || "Figure");
    image.style.visibility = "hidden";
    image.onload = function () {
      view.width = image.naturalWidth;
      view.height = image.naturalHeight;
      image.style.width = view.width + "px";
      image.style.height = view.height + "px";
      fit();
      image.style.visibility = "";
    };
    image.onerror = function () {
      close();
      window.location.href = link.href;
    };
    image.src = link.href;
    if (image.complete && image.naturalWidth) {
      image.onload();
    }
    pointers = {};
    gesture = null;
    overlay.hidden = false;
    document.documentElement.classList.add("pub-lightbox-open");
    closeButton.focus({ preventScroll: true });
    /* Touch screens: pinch and tap; mouse and trackpad: wheel and click */
    hint.textContent = window.matchMedia("(hover: none) and (pointer: coarse)").matches
      ? "Pinch to zoom \u00b7 Drag to move \u00b7 Tap to close"
      : "Scroll to zoom \u00b7 Drag to move \u00b7 Click to close";
    hint.classList.remove("is-hidden");
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () {
      hint.classList.add("is-hidden");
    }, HINT_MS);
  }

  function close() {
    if (!overlay || overlay.hidden) {
      return;
    }
    overlay.hidden = true;
    overlay.classList.remove("is-zoomed", "is-dragging");
    document.documentElement.classList.remove("pub-lightbox-open");
    image.removeAttribute("src");
    if (lastFocus) {
      lastFocus.focus({ preventScroll: true });
    }
  }

  /* ---- mouse, trackpad and touch ---- */

  function onWheel(event) {
    event.preventDefault();
    var delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1);
    /* A trackpad pinch arrives as a wheel event with ctrlKey and small steps */
    var speed = event.ctrlKey ? 0.01 : 0.0015;
    zoomAt(event.clientX, event.clientY, Math.exp(-delta * speed));
  }

  function startGesture() {
    var ids = Object.keys(pointers);
    if (ids.length === 1) {
      var p = pointers[ids[0]];
      gesture = { type: "drag", lastX: p.x, lastY: p.y, moved: gesture ? gesture.moved : false, startX: p.x, startY: p.y };
    } else if (ids.length >= 2) {
      var a = pointers[ids[0]];
      var b = pointers[ids[1]];
      gesture = {
        type: "pinch",
        moved: true,
        distance: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        midX: (a.x + b.x) / 2,
        midY: (a.y + b.y) / 2
      };
    } else {
      gesture = null;
    }
  }

  function onPointerDown(event) {
    if (event.target === closeButton || (event.pointerType === "mouse" && event.button !== 0)) {
      return;
    }
    event.preventDefault();
    overlay.setPointerCapture(event.pointerId);
    if (pointerCount() === 0) {
      gesture = null;
    }
    pointers[event.pointerId] = { x: event.clientX, y: event.clientY };
    startGesture();
  }

  function onPointerMove(event) {
    if (!pointers[event.pointerId] || !gesture) {
      return;
    }
    pointers[event.pointerId] = { x: event.clientX, y: event.clientY };
    if (gesture.type === "drag") {
      if (!gesture.moved && Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) > DRAG_THRESHOLD) {
        gesture.moved = true;
        overlay.classList.add("is-dragging");
      }
      if (gesture.moved) {
        view.x += event.clientX - gesture.lastX;
        view.y += event.clientY - gesture.lastY;
        clamp();
        render();
      }
      gesture.lastX = event.clientX;
      gesture.lastY = event.clientY;
    } else {
      var ids = Object.keys(pointers);
      var a = pointers[ids[0]];
      var b = pointers[ids[1]];
      var distance = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      var midX = (a.x + b.x) / 2;
      var midY = (a.y + b.y) / 2;
      view.x += midX - gesture.midX;
      view.y += midY - gesture.midY;
      zoomAt(midX, midY, distance / gesture.distance);
      gesture.distance = distance;
      gesture.midX = midX;
      gesture.midY = midY;
    }
  }

  function onPointerUp(event) {
    if (!pointers[event.pointerId]) {
      return;
    }
    delete pointers[event.pointerId];
    var wasClick = gesture && !gesture.moved;
    if (pointerCount() > 0) {
      startGesture();
      return;
    }
    gesture = null;
    overlay.classList.remove("is-dragging");
    if (wasClick) {
      /* After a tap, the browser also sends a click to whatever is under the finger once the
         view is gone (e.g. the same figure, which would open it again): ignore that click */
      ignoreClicksUntil = Date.now() + 700;
      close();
    }
  }

  function onPointerCancel(event) {
    delete pointers[event.pointerId];
    gesture = null;
    overlay.classList.remove("is-dragging");
  }

  function onKeyDown(event) {
    var cx = overlay.clientWidth / 2;
    var cy = overlay.clientHeight / 2;
    if (event.key === "Escape") {
      close();
    } else if (event.key === "+" || event.key === "=") {
      zoomAt(cx, cy, 1.25);
    } else if (event.key === "-") {
      zoomAt(cx, cy, 0.8);
    } else if (event.key === "0") {
      fit();
    } else if (event.key === "Tab") {
      /* The close button is the only control: keep the focus inside the dialog */
      closeButton.focus();
    } else {
      return;
    }
    event.preventDefault();
  }

  document.addEventListener("click", function (event) {
    if (Date.now() < ignoreClicksUntil) {
      ignoreClicksUntil = 0;
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  /* Open with a plain left click; Ctrl/Shift/middle click still open the image in a new tab */
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest(LINK_SELECTOR);
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    open(link);
  });
})();
