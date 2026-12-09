/* Afterglow Schedule — the only behaviour on the agenda screen:
   comfortable and compact row density. Everything else is static. */
(function () {
  var buttons = document.querySelectorAll('[data-density]');
  if (!buttons.length) return;

  function setDensity(mode) {
    document.body.classList.toggle('compact', mode === 'compact');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-density') === mode ? 'true' : 'false');
    }
  }

  for (var i = 0; i < buttons.length; i += 1) {
    buttons[i].addEventListener('click', function () {
      setDensity(this.getAttribute('data-density'));
    });
  }
}());
