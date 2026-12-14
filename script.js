// Tab switching: one panel shows at a time; the URL hash (#projects etc.) picks it,
// so every section has a shareable link and Back/Forward work.
(function () {
  document.documentElement.classList.add('js');

  var tiles = Array.prototype.slice.call(document.querySelectorAll('.tile[data-tab]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));
  var ids = panels.map(function (p) { return p.id; });
  var card = document.getElementById('content');

  function show(id, fromClick) {
    if (ids.indexOf(id) === -1) id = 'about';
    panels.forEach(function (p) { p.hidden = p.id !== id; });
    tiles.forEach(function (t) {
      if (t.dataset.tab === id) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });
    // On a phone the card sits below the nav, so bring it into view after a tap
    if (fromClick && window.matchMedia('(max-width: 999px)').matches) {
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  tiles.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      var id = t.dataset.tab;
      if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
      show(id, true);
    });
  });

  window.addEventListener('popstate', function () { show(location.hash.slice(1)); });
  show(location.hash.slice(1));
  // The hash would otherwise make the browser jump to the panel on load
  window.scrollTo(0, 0);
})();
