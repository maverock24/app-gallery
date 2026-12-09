/* Pomelo Support — small interaction layer. No framework, no network. */

(function () {
  'use strict';

  /* Queue: bulk assign stays disabled until a ticket is selected. */
  var bulk = document.querySelector('[data-bulk-assign]');
  var boxes = Array.prototype.slice.call(document.querySelectorAll('input[name="select"]'));
  var hint = document.getElementById('bulk-hint');

  function syncBulk() {
    if (!bulk) return;
    var chosen = boxes.filter(function (b) { return b.checked; }).length;
    bulk.disabled = chosen === 0;
    if (hint) {
      hint.textContent = chosen === 0
        ? 'Select at least one ticket to enable bulk assign.'
        : chosen + (chosen === 1 ? ' ticket selected.' : ' tickets selected.');
    }
  }

  if (bulk) {
    boxes.forEach(function (b) { b.addEventListener('change', syncBulk); });
    syncBulk();
  }

  /* Ticket: reply / internal note tabs share one composer. */
  var replyTab = document.getElementById('tab-reply');
  var noteTab = document.getElementById('tab-note');
  var composer = document.querySelector('.composer');
  var body = document.getElementById('reply-body');
  var error = document.getElementById('reply-error');
  var status = document.getElementById('reply-status');
  var form = composer ? composer.querySelector('form') : null;

  function setMode(note) {
    if (!replyTab || !noteTab || !body) return;
    replyTab.setAttribute('aria-selected', note ? 'false' : 'true');
    noteTab.setAttribute('aria-selected', note ? 'true' : 'false');
    composer.classList.toggle('is-note', note);
    body.placeholder = note
      ? 'Write a note only your team can see…'
      : 'Write to Julian Wei…';
    var panel = document.getElementById('composer-body');
    if (panel) panel.setAttribute('aria-labelledby', note ? 'tab-note' : 'tab-reply');
    var send = form && form.querySelector('button[type="submit"]');
    if (send) send.textContent = note ? 'Add internal note' : 'Send reply';
    if (error) error.hidden = body.value.trim().length > 0;
  }

  if (replyTab && noteTab) {
    replyTab.addEventListener('click', function () { setMode(false); });
    noteTab.addEventListener('click', function () { setMode(true); });
    if (body && error && body.value.trim()) error.hidden = true;
  }

  if (body && error) {
    body.addEventListener('input', function () {
      if (body.value.trim().length > 0) error.hidden = true;
    });
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (body && !body.value.trim()) {
        if (error) error.hidden = false;
        if (status) status.textContent = '';
        body.focus();
        return;
      }
      if (status) {
        var note = noteTab && noteTab.getAttribute('aria-selected') === 'true';
        status.textContent = note
          ? 'Internal note added to #4821.'
          : 'Reply sent to Julian Wei. First response clock stopped at 18 minutes.';
      }
    });
  }
})();
