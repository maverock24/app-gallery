/* Kesa Archive — interactions the screens need: the collections drawer,
   the grid/masonry/list switch, and the selection toolbar. Plain DOM. */

(function () {
  "use strict";

  /* Collections drawer */
  var toggle = document.getElementById("drawer-toggle");
  var drawer = document.getElementById("drawer");
  var scrim = document.getElementById("drawer-scrim");
  var closeButton = document.getElementById("drawer-close");

  function setDrawer(open) {
    if (!drawer) return;
    drawer.dataset.open = open ? "true" : "false";
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (scrim) scrim.hidden = !open;
    if (open && closeButton) {
      closeButton.focus();
    } else if (!open && toggle) {
      toggle.focus();
    }
  }

  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      setDrawer(drawer.dataset.open !== "true");
    });
  }
  if (closeButton) {
    closeButton.addEventListener("click", function () { setDrawer(false); });
  }
  if (scrim) {
    scrim.addEventListener("click", function () { setDrawer(false); });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && drawer && drawer.dataset.open === "true") {
      setDrawer(false);
    }
  });

  /* View mode: masonry, grid, list */
  var viewButtons = document.querySelectorAll(".viewtoggle button[data-view]");
  viewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      document.body.dataset.view = button.dataset.view;
      viewButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
    });
  });

  /* Selection toolbar */
  var boxes = Array.prototype.slice.call(document.querySelectorAll(".pick-box"));
  var countEl = document.getElementById("sel-count");
  var bulkButton = document.getElementById("bulk-download");
  var selectAll = document.getElementById("select-all");

  function syncSelection() {
    var picked = boxes.filter(function (box) { return box.checked; }).length;
    if (countEl) {
      countEl.textContent = picked === 0
        ? "0 selected"
        : picked + (picked === 1 ? " photograph selected" : " photographs selected");
    }
    if (bulkButton) bulkButton.disabled = picked === 0;
    if (selectAll) {
      selectAll.checked = picked > 0 && picked === boxes.length;
      selectAll.indeterminate = picked > 0 && picked < boxes.length;
    }
  }

  boxes.forEach(function (box) { box.addEventListener("change", syncSelection); });
  if (selectAll) {
    selectAll.addEventListener("change", function () {
      boxes.forEach(function (box) { box.checked = selectAll.checked; });
      syncSelection();
    });
  }
  syncSelection();
})();
