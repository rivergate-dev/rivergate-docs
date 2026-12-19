(function () {
  var root = document.documentElement;
  // The theme choice is shared between rivergate.dev and docs.rivergate.dev through a
  // cookie scoped to .rivergate.dev. localStorage is the fallback elsewhere (previews, file://).
  function readCookie() {
    var m = document.cookie.match(/(?:^|; )rg-theme=(light|dark)/);
    return m ? m[1] : null;
  }
  function saveTheme(t) {
    var shared = /(^|\.)rivergate\.dev$/.test(location.hostname) ? '; domain=.rivergate.dev' : '';
    var secure = location.protocol === 'https:' ? '; secure' : '';
    try { document.cookie = 'rg-theme=' + t + shared + '; path=/; max-age=31536000; samesite=lax' + secure; } catch (e) {}
    try { localStorage.setItem('rg-theme', t); } catch (e) {}
  }
  function apply(t) { root.setAttribute('data-theme', t); }

  var saved = readCookie();
  if (!saved) { try { saved = localStorage.getItem('rg-theme'); } catch (e) {} }
  var q = (location.search.match(/[?&]theme=(light|dark)/) || [])[1];
  apply(q || saved || 'light');

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-theme-toggle]');
    if (!b) return;
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    var go = function () { apply(next); };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(go); else go();
    saveTheme(next);
  });
})();
