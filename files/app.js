/* Cellar Files — grid and list are the same items, so the toggle just
   swaps which of the two blocks is visible. */
(function () {
  var grid = document.querySelector('.grid');
  var list = document.querySelector('.list-view');
  var buttons = document.querySelectorAll('[data-view]');
  if (!grid || !list || !buttons.length) return;

  function setView(mode) {
    grid.style.display = mode === 'list' ? 'none' : 'grid';
    list.style.display = mode === 'list' ? 'block' : 'none';
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-view') === mode ? 'true' : 'false');
    }
  }

  for (var i = 0; i < buttons.length; i += 1) {
    buttons[i].addEventListener('click', function () {
      setView(this.getAttribute('data-view'));
    });
  }
}());
