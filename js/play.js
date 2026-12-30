// Home page extras: playable demo, quick calculator, day scrubber, folds and feature search. Without JavaScript the HTML stands on its own.
(function () {
  var de = document.documentElement.lang === 'de';
  var T = de
    ? { wait: 'wartet', build: 'baut', ok: 'live', bad: 'Build rot', pr: 'Fix-PR offen', find: 'Suchen', label: 'Funktionen suchen', close: 'Schließen', all: 'Alle Funktionen', url: '/de/funktionen/',
        start: 'Klick auf Deployen.', done: 'Alles grün. 3 Builds für 33 Commits.' }
    : { wait: 'waiting', build: 'building', ok: 'live', bad: 'build failed', pr: 'fix PR open', find: 'Search', label: 'Search features', close: 'Close', all: 'All features', url: '/features/',
        start: 'Click Deploy.', done: 'All green. 3 builds for 33 commits.' };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Demo
  var demo = document.getElementById('demo');
  if (demo) {
    var btn = demo.querySelector('button'), log = demo.querySelector('pre'), rows = demo.querySelectorAll('li'), step = 0;
    var set = function (i, s, text) { rows[i].dataset.s = s; rows[i].querySelector('em').textContent = text; };
    var say = function (line) { log.append((log.textContent ? '\n' : '') + line); log.scrollTop = log.scrollHeight; };
    var run = function (list, end) {
      btn.disabled = true;
      (function next() {
        var f = list.shift();
        if (!f) { btn.disabled = false; end(); return; }
        f();
        setTimeout(next, calm ? 0 : 450);
      })();
    };
    var line = function (s) { return function () { say(s); }; };
    var reset = function () {
      step = 0; log.textContent = T.start; btn.textContent = log.dataset.deploy;
      for (var i = 0; i < rows.length; i++) set(i, '', T.wait);
    };
    btn.addEventListener('click', function () {
      if (step === 0) {
        log.textContent = '';
        run([
          function () { say('$ deploys deploy atlas-web nova-api pixel-shop'); for (var i = 0; i < 3; i++) set(i, 'run', T.build); },
          line('atlas-web   install · build · ✓ ready'), function () { set(0, 'ok', T.ok); },
          line('nova-api    build · ✓ live'), function () { set(1, 'ok', T.ok); },
          line('pixel-shop  build …'), line('pixel-shop  ✗ type error in cart.ts:41'), function () { set(2, 'bad', T.bad); },
          line('autofix     Claude: fix(cart): handle empty total'), line('autofix     → PR #57'), function () { set(2, 'bad', T.pr); }
        ], function () { step = 1; btn.textContent = log.dataset.merge; });
      } else if (step === 1) {
        run([
          function () { say('merge PR #57'); set(2, 'run', T.build); },
          line('pixel-shop  build …'), line('pixel-shop  ✓ ready'), function () { set(2, 'ok', T.ok); }, line(T.done)
        ], function () { step = 2; btn.textContent = log.dataset.reset; });
      } else reset();
    });
    btn.hidden = false;
    reset();
  }

  // Quick calculator
  var calc = document.getElementById('quickcalc');
  if (calc) {
    var form = calc.querySelector('form'), m = form.querySelector('#qm'), t = form.querySelector('#qt'), p = form.querySelector('#qp');
    var money = new Intl.NumberFormat(de ? 'de-DE' : 'en-US', { style: 'currency', currency: 'USD' });
    var update = function () {
      var price = Math.min(100, Math.max(0, parseFloat(p.value) || 0)) / 100;
      var a = +m.value * +t.value * price * 30, o = Math.min(1, +m.value) * +t.value * price * 30, top = Math.max(a, o) || 1;
      form.querySelectorAll('output').forEach(function (out) { out.textContent = form.querySelector('#' + out.getAttribute('for')).value; });
      [['qa', a], ['qo', o]].forEach(function (x) {
        var b = document.getElementById(x[0]);
        b.textContent = money.format(x[1]);
        b.parentNode.querySelector('i').style.width = (x[1] / top * 100) + '%';
      });
    };
    form.addEventListener('input', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.hidden = false;
    update();
  }

  // A day: the panel shows the latest event at or before the chosen hour
  var day = document.getElementById('day');
  if (day) {
    var range = day.querySelector('input'), items = [].slice.call(day.querySelectorAll('li'));
    var show = function () {
      var h = +range.value, cur = items[0];
      items.forEach(function (li) { if (+li.dataset.h <= h) cur = li; });
      items.forEach(function (li) { li.hidden = li !== cur; });
      range.setAttribute('aria-valuetext', (h < 10 ? '0' : '') + h + ':00, ' + cur.querySelector('b').textContent);
    };
    range.addEventListener('input', show);
    day.querySelector('label').hidden = false;
    day.classList.add('on');
    show();
  }

  // Folds: closed, except the one a link points into
  var folds = [].slice.call(document.querySelectorAll('details.fold'));
  var reveal = function () {
    var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    var fold = el && el.closest('details.fold');
    if (fold && !fold.open) { fold.open = true; el.scrollIntoView(); }
  };
  folds.forEach(function (f) { f.open = false; });
  addEventListener('hashchange', reveal);
  // a second click on the same link does not change the hash
  document.addEventListener('click', function (e) { if (e.target.closest('a[href^="#"]')) setTimeout(reveal); });
  reveal();

  // Feature search: "/" or Cmd/Ctrl+K, read from the features page
  var nav = document.querySelector('nav .wrap');
  if (!nav || !window.HTMLDialogElement) return;
  var el = function (tag, text) { var e = document.createElement(tag); if (text) e.textContent = text; return e; };
  var open = el('button', T.find + ' '), dlg = el('dialog'), input = el('input'), list = el('ul'), found = null, sel = 0;
  open.type = 'button'; open.className = 'find-btn'; open.setAttribute('aria-label', T.label); open.append(el('kbd', '/'));
  dlg.className = 'find'; dlg.setAttribute('aria-label', T.label);
  input.type = 'search'; input.placeholder = T.label; input.setAttribute('aria-label', T.label);
  dlg.append(input, list);
  nav.insertBefore(open, nav.querySelector('.links'));
  document.body.append(dlg);
  var mark = function () {
    [].forEach.call(list.querySelectorAll('a'), function (a, i) {
      if (i === sel) { a.setAttribute('aria-current', 'true'); a.scrollIntoView({ block: 'nearest' }); } else a.removeAttribute('aria-current');
    });
  };
  var render = function () {
    var q = input.value.trim().toLowerCase();
    list.textContent = '';
    (found || []).filter(function (f) { return f.text.indexOf(q) > -1; }).concat([{ name: T.all, cat: '', id: '' }]).forEach(function (f) {
      var a = el('a', f.name), li = el('li');
      a.href = T.url + (f.id ? '#' + f.id : '');
      a.append(el('small', f.cat));
      li.append(a); list.append(li);
    });
    sel = 0; mark();
  };
  var show = function () {
    if (dlg.open) return;
    input.value = ''; render(); dlg.showModal(); input.focus();
    if (found) return;
    fetch(T.url).then(function (r) { return r.text(); }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html'), cat = null;
      found = [];
      doc.querySelectorAll('article h2[id], article h3').forEach(function (h) {
        if (h.tagName === 'H2') { cat = h; return; }
        if (!cat) return;
        var about = h.nextElementSibling ? h.nextElementSibling.textContent : '';
        found.push({ name: h.textContent, cat: cat.textContent, id: cat.id, text: (h.textContent + ' ' + cat.textContent + ' ' + about).toLowerCase() });
      });
      render();
    }).catch(function () {});
  };
  open.addEventListener('click', show);
  input.addEventListener('input', render);
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('a')) dlg.close(); });
  input.addEventListener('keydown', function (e) {
    var links = list.querySelectorAll('a');
    if (e.key === 'ArrowDown') sel = Math.min(sel + 1, links.length - 1);
    else if (e.key === 'ArrowUp') sel = Math.max(sel - 1, 0);
    else if (e.key === 'Enter') { e.preventDefault(); if (links[sel]) links[sel].click(); return; }
    else return;
    e.preventDefault(); mark();
  });
  document.addEventListener('keydown', function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey)) { e.preventDefault(); show(); }
  });
})();
