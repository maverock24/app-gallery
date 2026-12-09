/* Nocturne — watchlist interactions. Plain DOM, no framework, no network. */

(function () {
  'use strict';

  var grid = document.getElementById('watch-grid');
  if (!grid) return;

  var countEl = document.getElementById('watch-count');
  var sortEl = document.getElementById('w-sort');
  var undoBtn = document.getElementById('undo-remove');
  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toast-text');
  var toastUndo = document.getElementById('toast-undo');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip-row .chip'));
  var removed = [];
  var currentFilter = 'all';
  var toastTimer = null;

  function items() {
    return Array.prototype.slice.call(grid.querySelectorAll('.watch-item'));
  }

  function totalSaved() {
    return items().filter(function (el) { return !el.hidden; }).length;
  }

  function syncCount() {
    if (countEl) countEl.textContent = totalSaved() + ' of 50';
  }

  function applyFilter() {
    items().forEach(function (el) {
      if (currentFilter === 'film') el.hidden = el.dataset.type !== 'film';
      else if (currentFilter === 'series') el.hidden = el.dataset.type !== 'series';
      else if (currentFilter === 'unfinished') el.hidden = Number(el.dataset.progress) === 0;
      else el.hidden = false;
    });
    /* A filtered view must not resurrect titles the viewer removed. */
    removed.forEach(function (el) { el.hidden = true; });
    syncCount();
  }

  function sortGrid() {
    var mode = sortEl ? sortEl.value : 'added';
    var list = items();

    list.sort(function (a, b) {
      if (mode === 'title') {
        return a.dataset.title.localeCompare(b.dataset.title);
      }
      if (mode === 'year') {
        return Number(b.dataset.year) - Number(a.dataset.year);
      }
      if (mode === 'progress') {
        var pa = Number(a.dataset.progress);
        var pb = Number(b.dataset.progress);
        var ua = pa > 0 && pa < 100 ? 1 : 0;
        var ub = pb > 0 && pb < 100 ? 1 : 0;
        if (ua !== ub) return ub - ua;
        return pb - pa;
      }
      return b.dataset.added.localeCompare(a.dataset.added);
    });

    list.forEach(function (el) { grid.appendChild(el); });
  }

  function showToast(title) {
    if (!toast) return;
    toastText.textContent = 'Removed ' + title + ' from your watchlist.';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 7000);
  }

  function removeItem(el) {
    el.hidden = true;
    removed.push(el);
    if (undoBtn) undoBtn.disabled = false;
    syncCount();
    showToast(el.dataset.title);
  }

  function restoreLast() {
    var el = removed.pop();
    if (!el) return;
    el.hidden = false;
    if (undoBtn) undoBtn.disabled = removed.length === 0;
    syncCount();
    if (toast) toast.classList.remove('show');
  }

  grid.addEventListener('click', function (event) {
    var btn = event.target.closest ? event.target.closest('.remove') : null;
    if (!btn || btn.disabled) return;
    var item = btn.closest('.watch-item');
    if (item) removeItem(item);
  });

  if (sortEl) {
    sortEl.addEventListener('change', function () {
      sortGrid();
      applyFilter();
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      chip.setAttribute('aria-pressed', 'true');
      var label = chip.textContent.trim().toLowerCase();
      currentFilter = label.indexOf('film') === 0 ? 'film'
        : label.indexOf('series') === 0 ? 'series'
          : label.indexOf('unfinished') === 0 ? 'unfinished'
            : 'all';
      applyFilter();
    });
  });

  if (undoBtn) undoBtn.addEventListener('click', restoreLast);
  if (toastUndo) toastUndo.addEventListener('click', restoreLast);

  applyFilter();
})();
