/* Market Desk — plain DOM interactions: symbol filter, order tabs, ticket estimate. */
(function () {
  'use strict';

  /* Symbol filter: filters any element carrying data-symbol under each target. */
  document.querySelectorAll('[data-filter-target]').forEach(function (input) {
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      document.querySelectorAll(input.getAttribute('data-filter-target')).forEach(function (row) {
        var hay = (row.getAttribute('data-symbol') || row.textContent || '').toLowerCase();
        row.hidden = q.length > 0 && hay.indexOf(q) === -1;
      });
    });
  });

  /* The slash key focuses the symbol search from anywhere. */
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      var box = document.getElementById('sym-search');
      if (box) { e.preventDefault(); box.focus(); box.select(); }
    }
  });

  /* Order tabs on orders.html. */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"][aria-controls]'));
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
  }
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(tab);
      if (e.key === 'ArrowRight') { e.preventDefault(); tabs[(i + 1) % tabs.length].focus(); selectTab(tabs[(i + 1) % tabs.length]); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); var p = (i - 1 + tabs.length) % tabs.length; tabs[p].focus(); selectTab(tabs[p]); }
    });
  });

  /* Order ticket: notional = quantity x limit, or last for a market order. */
  var sym = document.getElementById('ticket-symbol');
  var qty = document.getElementById('ticket-qty');
  var lim = document.getElementById('ticket-limit');
  var est = document.getElementById('ticket-est');
  function recalc() {
    if (!est) return;
    var price = parseFloat(lim && lim.value ? lim.value : (sym && sym.selectedOptions[0].getAttribute('data-price')) || '0');
    var n = parseFloat(qty && qty.value ? qty.value : '0');
    if (!isFinite(price) || !isFinite(n)) { est.textContent = '—'; return; }
    est.textContent = (price * n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  [sym, qty, lim].forEach(function (el) {
    if (el) { el.addEventListener('input', recalc); el.addEventListener('change', recalc); }
  });
  recalc();
})();
