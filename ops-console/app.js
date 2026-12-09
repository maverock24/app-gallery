/* Sentinel Ops: alert-rule toggles and loading a rule into the editor. */
(function () {
  var switches = document.querySelectorAll('.switch');
  for (var i = 0; i < switches.length; i++) {
    switches[i].addEventListener('click', function (event) {
      var on = event.currentTarget.getAttribute('aria-checked') === 'true';
      event.currentTarget.setAttribute('aria-checked', on ? 'false' : 'true');
    });
  }

  var nameField = document.getElementById('rule-name');
  var expression = document.getElementById('expr');
  var editor = document.getElementById('editor');
  var rows = document.querySelectorAll('button[data-rule]');
  for (var j = 0; j < rows.length; j++) {
    rows[j].addEventListener('click', function (event) {
      var id = event.currentTarget.getAttribute('data-rule');
      var row = event.currentTarget.closest('tr');
      var cells = row.querySelectorAll('td');
      if (nameField && cells[1]) {
        nameField.value = id + ' ' + cells[1].querySelector('.dim').textContent;
      }
      if (expression && cells[2]) {
        expression.value = cells[2].textContent;
      }
      if (editor) {
        editor.scrollIntoView({ block: 'nearest' });
        nameField.focus();
      }
    });
  }
})();
