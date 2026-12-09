/* Broadsheet Mail — reading mode and selection bar.
   Plain DOM only, no framework, no network. */
(function () {
  'use strict';

  var toggle = document.getElementById('reading-mode');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var on = document.body.classList.toggle('reading');
      toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  var boxes = Array.prototype.slice.call(document.querySelectorAll('.msg-select'));
  var bar = document.getElementById('selection-bar');
  var count = document.getElementById('sel-count');
  var all = document.getElementById('select-all');

  function sync() {
    var n = boxes.filter(function (b) { return b.checked; }).length;
    if (count) count.textContent = n === 1 ? '1 selected' : n + ' selected';
    if (bar) bar.classList.toggle('empty', n === 0);
    if (all) {
      all.checked = n === boxes.length && n > 0;
      all.indeterminate = n > 0 && n < boxes.length;
    }
    document.querySelectorAll('[data-sel-action]').forEach(function (b) {
      b.disabled = n === 0;
    });
    boxes.forEach(function (b) {
      var row = b.closest('.msg-row');
      if (row) row.classList.toggle('selected', b.checked);
    });
  }

  boxes.forEach(function (b) { b.addEventListener('change', sync); });
  if (all) {
    all.addEventListener('change', function () {
      boxes.forEach(function (b) { b.checked = all.checked; });
      all.indeterminate = false;
      sync();
    });
  }
  if (boxes.length) sync();
})();
