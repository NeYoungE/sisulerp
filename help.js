/* 시설ERP 도움말 센터 — 검색칸 거르기 · 주제 카드·주소 #해시로 바로 펴기 · 인쇄할 때 전부 펴기
   글은 도움말 쪽에 그대로 있고(스크립트가 없어도 다 읽힘), 이 파일은 찾기·펴기만 한다 */
(function () {
  'use strict';
  var d = document, body = d.body, q = d.getElementById('hc-q');
  if (!q || !body) return;
  var units = [].slice.call(d.querySelectorAll('.hc-sec .hc-q, .hc-sec details'));
  var secs = [].slice.call(d.querySelectorAll('section.hc-sec'));
  var none = d.getElementById('hc-none'), cnt = d.getElementById('hc-n');
  // 짧은 이름과 예전 차례 이름 → 지금 자리
  var ALIAS = { start: 'h-start', personal: 'h-personal', staff: 'h-staff', admin: 'h-admin', doc: 'h-doc', ai: 'h-ai', price: 'h-price', faq: 'h-faq',
    'h-daily': 'h-personal', 'h-team': 'h-staff', search: 'hc-q' };

  // 주제마다 질문 수
  secs.forEach(function (s) {
    var sm = s.querySelector('h2 small'), n = s.querySelectorAll('details').length;
    if (sm && n) sm.textContent = '질문 ' + n + '개';
  });

  function norm(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function unmark() {
    [].slice.call(d.querySelectorAll('mark.hc-hit')).forEach(function (m) {
      var p = m.parentNode; if (!p) return;
      p.replaceChild(d.createTextNode(m.textContent), m); p.normalize();
    });
  }
  function mark(root, words) {
    var re = new RegExp(words.map(esc).join('|'), 'gi'), list = [], n;
    var tw = d.createTreeWalker(root, 4 /* 글자 */, null);
    while ((n = tw.nextNode())) { re.lastIndex = 0; if (n.nodeValue && re.test(n.nodeValue)) list.push(n); }
    list.forEach(function (t) {
      var s = t.nodeValue, f = d.createDocumentFragment(), last = 0, m;
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        if (!m[0].length) { re.lastIndex++; continue; }
        if (m.index > last) f.appendChild(d.createTextNode(s.slice(last, m.index)));
        var k = d.createElement('mark'); k.className = 'hc-hit'; k.textContent = m[0]; f.appendChild(k);
        last = m.index + m[0].length;
      }
      if (last < s.length) f.appendChild(d.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(f, t);
    });
  }

  var saved = null;   // 찾기 전에 펴져 있던 질문
  function run() {
    var v = norm(q.value), words = v ? v.split(' ').filter(Boolean) : [];
    unmark();
    if (!words.length) {
      body.classList.remove('hc-searching');
      units.forEach(function (u, i) { u.hidden = false; if (saved && u.tagName === 'DETAILS') u.open = saved[i]; });
      secs.forEach(function (s) { s.hidden = false; });
      saved = null; if (none) none.hidden = true; if (cnt) cnt.textContent = '';
      return;
    }
    if (!saved) saved = units.map(function (u) { return !!u.open; });
    body.classList.add('hc-searching');
    var hits = 0;
    units.forEach(function (u) {
      var t = norm(u.textContent), hit = words.every(function (w) { return t.indexOf(w) >= 0; });
      u.hidden = !hit;
      if (hit) { hits++; if (u.tagName === 'DETAILS') u.open = true; mark(u, words); }
    });
    secs.forEach(function (s) { s.hidden = !s.querySelector('.hc-q:not([hidden]), details:not([hidden])'); });
    if (none) none.hidden = hits > 0;
    if (cnt) cnt.textContent = hits ? '‘' + q.value.trim() + '’ — ' + hits + '개 찾았어요' : '';
  }
  q.addEventListener('input', run);
  q.addEventListener('search', run);
  q.addEventListener('keydown', function (e) { if (e.key === 'Escape') { q.value = ''; run(); } });

  function flash(el) {
    el.classList.remove('hc-flash'); void el.offsetWidth; el.classList.add('hc-flash');
    setTimeout(function () { el.classList.remove('hc-flash'); }, 1900);
  }
  // #해시 → 그 주제·질문을 펴고 그 자리로
  function go(h, smooth) {
    var id = String(h || '').replace(/^#/, '');
    try { id = decodeURIComponent(id); } catch (e) {}
    if (!id) return false;
    id = ALIAS[id] || id;
    var el = d.getElementById(id);
    if (!el || !body.contains(el)) return false;
    if (id === 'hc-q') { el.focus(); return true; }
    if (q.value) { q.value = ''; run(); }
    var tgt = el;
    if (el.tagName === 'SUMMARY' && el.parentNode.tagName === 'DETAILS') { el.parentNode.open = true; tgt = el.parentNode; }
    else if (el.tagName === 'DETAILS') el.open = true;
    else if (el.classList.contains('hc-sec')) { var f = el.querySelector('details'); if (f && !el.querySelector('details[open]')) f.open = true; }
    if (tgt.scrollIntoView) { try { tgt.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' }); } catch (e) { tgt.scrollIntoView(); } }
    flash(tgt);
    return true;
  }
  window.addEventListener('hashchange', function () { go(location.hash, true); });
  // 같은 카드를 두 번 눌러도(해시가 그대로라 hashchange 가 없음) 그 자리로
  d.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); go(location.hash, true); }
  });
  if (location.hash) go(location.hash, false);

  // 인쇄: 전부 펴서 → 끝나면 원래대로
  var pOpen = null;
  window.addEventListener('beforeprint', function () {
    if (q.value) { q.value = ''; run(); }
    var all = [].slice.call(d.querySelectorAll('main details'));
    pOpen = all.map(function (x) { return x.open; }); all.forEach(function (x) { x.open = true; });
  });
  window.addEventListener('afterprint', function () {
    if (!pOpen) return;
    [].slice.call(d.querySelectorAll('main details')).forEach(function (x, i) { x.open = !!pOpen[i]; }); pOpen = null;
  });
})();
