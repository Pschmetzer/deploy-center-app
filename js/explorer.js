// Feature explorer: rebuilds the long feature list into a compact tabbed view. Without JavaScript the list stays as it is.
(function () {
  var art = document.querySelector('main article');
  if (!art || !art.querySelector('h2[id]')) return;
  var de = document.documentElement.lang === 'de';
  var T = de
    ? { search: 'Funktionen durchsuchen', all: 'Alles zeigen', cats: 'Kategorien', none: 'Nichts gefunden.', close: 'Schließen', zoom: 'Bild vergrößern' }
    : { search: 'Search features', all: 'Show everything', cats: 'Categories', none: 'Nothing found.', close: 'Close', zoom: 'Enlarge picture' };
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  var root = el('div', 'xp'), bar = el('div', 'xp-bar'), rail = el('nav', 'xp-rail'), body = el('div', 'xp-body');
  var search = el('input', 'xp-search');
  search.type = 'search'; search.placeholder = T.search; search.setAttribute('aria-label', T.search);
  var allLabel = el('label', 'xp-all'), all = el('input');
  all.type = 'checkbox';
  allLabel.append(all, ' ' + T.all);
  rail.setAttribute('aria-label', T.cats);
  var none = el('p', 'xp-none', T.none);
  none.hidden = true;
  none.setAttribute('role', 'status');

  var cats = [].map.call(art.querySelectorAll(':scope > h2[id]'), function (h2) {
    var sec = el('section', 'xp-cat'), grid = el('div', 'xp-tiles'), shots = el('div', 'xp-shots');
    var rest = [], n = h2.nextElementSibling;
    while (n && n.tagName !== 'H2') { rest.push(n); n = n.nextElementSibling; }
    h2.before(sec);
    sec.append(h2);
    var tile = null, tiles = [], notes = [];
    rest.forEach(function (node) {
      var img = node.tagName === 'IMG' ? node : node.querySelector('img');
      if (img) {
        var a = el('a');
        a.href = img.getAttribute('src');
        a.setAttribute('aria-label', T.zoom + ': ' + img.alt);
        a.append(img);
        shots.append(a);
        if (node !== img) node.remove();
      } else if (node.tagName === 'H3') {
        tile = el('details', 'xp-tile');
        var sum = el('summary');
        sum.append(node);
        tile.append(sum);
        grid.append(tile);
        tiles.push(tile);
      } else if (tile && !/^(Also|Außerdem)|New here|Neu hier/.test(node.textContent)) {
        if (tile.children.length === 1) tile.firstChild.append(el('span', 'xp-short', node.textContent));
        tile.append(node);
      } else {
        notes.push(node);
        tile = null;
      }
    });
    if (notes.length) sec.append(notes.shift());
    sec.append(grid);
    notes.forEach(function (p) { sec.append(p); });
    if (shots.children.length) { sec.append(shots); sec.classList.add('has-shots'); }
    var btn = el('button', 'xp-tab');
    btn.type = 'button';
    var count = el('span', 'xp-n', String(tiles.length));
    btn.append(el('span', '', h2.textContent), count);
    rail.append(btn);
    body.append(sec);
    return { id: h2.id, sec: sec, btn: btn, count: count, tiles: tiles };
  });

  bar.append(search, allLabel);
  body.append(none);
  root.append(bar, rail, body);
  var toc = art.querySelector('.toc');
  (toc || art.querySelector('.langnote')).after(root);
  if (toc) toc.remove();
  document.querySelector('main').classList.add('xp-main');

  var current = cats[0];
  function render() {
    var q = search.value.trim().toLowerCase(), wide = all.checked || !!q, hits = 0;
    root.classList.toggle('is-wide', wide);
    cats.forEach(function (c) {
      var found = 0;
      c.tiles.forEach(function (t) {
        var ok = !q || t.textContent.toLowerCase().indexOf(q) > -1;
        t.hidden = !ok;
        if (ok) found++;
      });
      c.count.textContent = found;
      c.sec.hidden = q ? !found : !wide && c !== current;
      c.btn.setAttribute('aria-pressed', String(!wide && c === current));
      hits += found;
    });
    none.hidden = hits > 0;
  }
  function pick(c) {
    current = c;
    search.value = '';
    all.checked = false;
    render();
    // only sideways: keeps the chosen chip in view on a phone without moving the page
    rail.scrollLeft = c.btn.offsetLeft - rail.offsetLeft - 16;
  }
  cats.forEach(function (c) {
    c.btn.addEventListener('click', function () {
      pick(c);
      history.replaceState(null, '', '#' + c.id);
    });
  });
  function fromHash() {
    var c = cats.filter(function (x) { return '#' + x.id === location.hash; })[0];
    if (!c) return;
    pick(c);
    root.scrollIntoView();
  }
  search.addEventListener('input', render);
  all.addEventListener('change', render);
  addEventListener('hashchange', fromHash);

  var dlg = el('dialog', 'xp-zoom'), big = el('img'), x = el('button', 'xp-tab', T.close);
  x.type = 'button';
  dlg.append(x, big);
  document.body.append(dlg);
  dlg.addEventListener('click', function () { dlg.close(); });
  body.addEventListener('click', function (e) {
    var a = e.target.closest('.xp-shots a');
    if (!a || !dlg.showModal || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    big.src = a.href;
    big.alt = a.firstChild.alt;
    dlg.showModal();
  });

  render();
  fromHash();
})();
