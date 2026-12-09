/* Wireframe Docs — one interaction: the editor preview.
   Markdown headings and blank-line paragraphs, rendered into the preview box.
   No framework, no build. */
(function () {
  var toggle = document.getElementById('preview-toggle');
  var panel = document.getElementById('preview-panel');
  var target = document.getElementById('preview-body');
  var source = document.getElementById('page-body');
  if (!toggle || !panel || !target || !source) return;

  function escapeText(value) {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function render() {
    var blocks = escapeText(source.value).split(/\n{2,}/);
    var html = '';
    for (var i = 0; i < blocks.length; i += 1) {
      var block = blocks[i].replace(/\s+$/, '');
      if (!block) continue;
      if (block.indexOf('## ') === 0) {
        html += '<h2>' + block.slice(3) + '</h2>';
      } else {
        html += '<p>' + block.replace(/\n/g, ' ') + '</p>';
      }
    }
    target.innerHTML = html;
  }

  toggle.addEventListener('click', function () {
    var open = panel.hasAttribute('hidden');
    if (open) render();
    if (open) {
      panel.removeAttribute('hidden');
    } else {
      panel.setAttribute('hidden', '');
    }
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}());
