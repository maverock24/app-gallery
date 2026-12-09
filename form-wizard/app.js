/* grantos 2.4 :: review gate
   submit unlocks only when all three declarations are ticked.
   plain DOM, no framework, no build step. */
(function () {
  var boxes = ['decl-1', 'decl-2', 'decl-3'].map(function (id) {
    return document.getElementById(id);
  });
  var submit = document.getElementById('submit-application');
  var state = document.getElementById('submit-state');
  var count = document.getElementById('decl-count');

  if (!submit || boxes.indexOf(null) !== -1) return;

  function ticked() {
    return boxes.filter(function (b) { return b.checked; }).length;
  }

  function sync() {
    var n = ticked();
    var all = n === boxes.length;
    submit.disabled = !all;
    count.textContent = n + '/3';
    if (all) {
      state.textContent = 'all declarations signed';
      state.className = 'dim';
    } else if (n === 0) {
      state.textContent = '3 declarations pending';
      state.className = 'dim';
    } else {
      state.textContent = (3 - n) + ' of 3 declarations pending';
      state.className = 'amber';
    }
  }

  boxes.forEach(function (b) { b.addEventListener('change', sync); });
  sync();
})();
