/* Nordhem Studio — small amount of state only where a screen needs it:
   variant chips and quantity steppers on the product page, bag maths on the cart. */
(function () {
  'use strict';

  function money(n) {
    return 'kr ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  /* Variant chips. */
  var chips = document.querySelectorAll('.chip[data-variant]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      chip.setAttribute('aria-pressed', 'true');
      var out = document.getElementById('variant-selected');
      if (out) out.textContent = chip.dataset.variant;
      var thumb = document.querySelector('.thumb-btn[data-variant="' + chip.dataset.variant + '"]');
      if (thumb) {
        document.querySelectorAll('.thumb-btn').forEach(function (t) { t.setAttribute('aria-pressed', 'false'); });
        thumb.setAttribute('aria-pressed', 'true');
      }
    });
  });

  /* Quantity steppers. Optional data-total points at a line total element. */
  document.querySelectorAll('[data-qty]').forEach(function (group) {
    var input = group.querySelector('input');
    var unit = Number(group.dataset.unit || 0);
    var total = group.dataset.total ? document.getElementById(group.dataset.total) : null;
    function clamp(n) { return Math.min(9, Math.max(1, n)); }
    group.querySelectorAll('button[data-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = clamp(Number(input.value || 1) + Number(btn.dataset.step));
        input.value = next;
        if (total && unit) total.textContent = money(next * unit);
        recalcBag();
      });
    });
    input.addEventListener('change', function () {
      input.value = clamp(Number(input.value || 1));
      if (total && unit) total.textContent = money(Number(input.value) * unit);
      recalcBag();
    });
  });

  /* Bag summary: subtotal, VAT included, total. */
  function recalcBag() {
    var subtotalEl = document.getElementById('bag-subtotal');
    if (!subtotalEl) return;
    var sum = 0;
    document.querySelectorAll('.cart-line').forEach(function (line) {
      var qty = Number(line.querySelector('input').value || 1);
      sum += qty * Number(line.dataset.unit || 0);
    });
    var vat = Math.round(sum * 0.2);
    subtotalEl.textContent = money(sum);
    var vatEl = document.getElementById('bag-vat');
    if (vatEl) vatEl.textContent = money(vat);
    var totalEl = document.getElementById('bag-total');
    if (totalEl) totalEl.textContent = money(sum);
    var count = document.getElementById('bag-count');
    if (count) {
      var n = 0;
      document.querySelectorAll('.cart-line input').forEach(function (i) { n += Number(i.value || 1); });
      count.textContent = n;
      var pieces = document.getElementById('bag-pieces');
      if (pieces) pieces.textContent = n;
    }
  }
})();
