(function () {
  var main = document.querySelector('.docs-main');
  if (!main) return;

  /* heading anchors */
  main.querySelectorAll('h2[id], h3[id]').forEach(function (h) {
    var a = document.createElement('a');
    a.className = 'anchor';
    a.href = '#' + h.id;
    a.setAttribute('aria-label', 'Link to this section');
    a.textContent = '#';
    h.insertBefore(a, h.firstChild);
  });

  /* copy buttons */
  main.querySelectorAll('pre').forEach(function (pre) {
    var code = pre.querySelector('code');
    if (!code || !navigator.clipboard) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy-btn';
    b.textContent = 'Copy';
    b.setAttribute('aria-label', 'Copy code to clipboard');
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(code.textContent).then(function () {
        b.textContent = 'Copied';
        b.classList.add('is-done');
        setTimeout(function () { b.textContent = 'Copy'; b.classList.remove('is-done'); }, 1600);
      });
    });
    pre.appendChild(b);
  });

  /* on this page */
  var heads = Array.prototype.slice.call(main.querySelectorAll('h2[id]'));
  if (heads.length < 3) return;
  var layout = document.querySelector('.docs-layout');
  var toc = document.createElement('aside');
  toc.className = 'docs-toc';
  toc.setAttribute('aria-label', 'On this page');
  var title = document.createElement('p');
  title.textContent = 'On this page';
  toc.appendChild(title);
  var links = heads.map(function (h) {
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent.replace(/^#/, '');
    toc.appendChild(a);
    return a;
  });
  layout.appendChild(toc);

  if (!('IntersectionObserver' in window)) return;
  var current = null;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) current = e.target.id;
    });
    if (!current) return;
    links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + current); });
  }, { rootMargin: '-90px 0px -65% 0px', threshold: 0 });
  heads.forEach(function (h) { io.observe(h); });
})();
