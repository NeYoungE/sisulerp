/* 공개 쪽 머리줄 [←]: 같은 사이트 안에서 눌러 넘어왔으면 브라우저 뒤로(history.back), 아니면(검색·주소 직접으로 바로 연 첫 쪽) 링크대로 한 층 위로.
   어디서 왔는지(referrer)는 앞 쪽의 referrer 정책(no-referrer 등)에 따라 빌 수 있어, 앞 쪽에서 누를 때 이 탭 기억(sessionStorage)에 '사이트 안에서 눌러 넘어옴'을 남긴다(메인 화면의 작은 스크립트도 같은 표시를 남김). */
(function () {
  var K = 'jw:from', ss = null;
  try { ss = window.sessionStorage; } catch (_) {}
  function key(u) {
    try { var x = new URL(u, location.href); return x.origin + x.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/') + x.search; } catch (_) { return ''; }
  }
  var here = key(location.href), inside = false;
  try {
    var f = ss && JSON.parse(ss.getItem(K) || 'null');
    if (f && f.to === here && Date.now() - f.at < 120000) { ss.setItem('jw:in:' + here, '1'); ss.removeItem(K); }
    inside = !!(ss && ss.getItem('jw:in:' + here));
  } catch (_) {}
  /* 이 쪽에서 같은 사이트 링크를 누르면 다음 쪽이 알 수 있게 남긴다 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.target === '_blank' || a.hasAttribute('download') || a.classList.contains('jw-back')) return;
    try { if (ss && new URL(a.href, location.href).origin === location.origin) ss.setItem(K, JSON.stringify({ to: key(a.href), at: Date.now() })); } catch (_) {}
  }, true);
  /* (12/20 공개 메뉴) PC 폭(1024px 이상) 왼쪽 메뉴 aside#jw-side — 앱 안 왼쪽 메뉴와 같은 폭·줄 높이·아이콘 느낌. HTML 파일은 그대로 두고 여기서 그려 넣음(자리는 jw.css 가 먼저 잡음)
     사이트 뿌리 = 이 스크립트 파일이 있는 곳(하위 폴더 쪽은 ../nav.js 로 실으므로 링크가 저절로 맞음) · 견본·외부 업체 작성 쪽에는 그리지 않음
     앱 안 메뉴의 더보기로 넘어왔으면(이 탭 기억 sl:fromapp = '1') 맨 위에 '← 시설ERP로 돌아가기' */
  var FROMAPP = 'sl:fromapp', retU = '';
  function appRet(R) { try { var a = JSON.parse((ss && ss.getItem('jw:app')) || 'null'); if (a && typeof a.u === 'string' && /^\/[\w.\-\/]*$/.test(a.u) && a.u.indexOf(R) === 0 && Date.now() - a.at < 7200000) return a.u; } catch (_) {} return ''; }
  /* (12/20 H61) 더보기 3단 — 대분류 { k, t(이름), ic, c: [[중분류 이름, 뿌리 기준 주소, 바깥 링크]] } · 같은 표가 sx.js(앱 안 메뉴)·build_pages.js(메인 더보기)에 있음(바꾸면 셋 다) */
  var MORE_TREE = [
    /* (12/22 H105·H115 더보기 정리: 항목을 전문적으로, 관련도 순으로) 시설이알피와 가까운 차례: 법정 서류 → 업무 양식 → 실무 계산기 → (고정) 전기제국 · 거시경제 알림 */
    { k: 'fac', t: '법정 서류', ic: 'file', c: [['법정 서류 받기', 'docs/'], ['법정 점검 한눈 달력', 'lp/law-calendar.html'], ['소방 자체점검 도우미', 'lp/fire-selfcheck.html'], ['선임·점검 기한 안내', 'guide/']] },
    { k: 'lpf', t: '업무 양식', ic: 'tool', c: [['업무일지 양식', 'lp/work-log.html'], ['순찰·일일 점검표', 'lp/patrol-check.html'], ['민원·하자 접수 대장', 'lp/complaint-log.html'], ['교대 인수인계서', 'lp/handover.html']] },
    { k: 'calc', t: '실무 계산기', ic: 'calc', c: [['전압강하 계산기', 'calc/voltage-drop/'], ['차단기 용량 계산기', 'calc/breaker/'], ['계산기 모두 보기', 'calc/']] },
    /* (12/20 H66) 업무 도구(work)·생활 도구(life) 대분류를 뺌 — 다시 넣을 땐 이 자리(build_pages.js TOOLS_ON 을 켜고, sx.js MORE 같은 자리도 · 아래 cur 의 tools 줄도). 옛 줄은 깃 기록 */
    { k: 'book', t: '전기제국', ic: 'book', c: [['책 소개', 'ebook/'], ['1권 무료로 보기 (예스24)', 'https://m.yes24.com/goods/detail/205911930', 1, 'yes24']] },
    { k: 'mkt', t: '거시경제 알림 (텔레그램)', ic: 'bell', u: 'market/', cls: 'jw-2l' }
  ];
  function sideBoot() {
    var d = document, me = d.currentScript, root;
    if (!me || !/nav\.js(\?|$)/.test(me.src || '')) { var ss2 = d.querySelectorAll('script[src]'); for (var i = ss2.length - 1; i >= 0; i--) if (/(^|\/)nav\.js(\?|$)/.test(ss2[i].getAttribute('src'))) { me = ss2[i]; break; } }
    try { root = new URL('./', me && me.src ? me.src : location.href); } catch (_) { return; }
    var rp = root.pathname, path = location.pathname, rel = path.indexOf(rp) === 0 ? path.slice(rp.length) : path.replace(/^\//, '');
    if (/^(sample|write)\.html$/.test(rel)) return;
    var R = rp, L = d.documentElement;
    var cur = /^(docs|laws|form|guide)\//.test(rel) || /^lp\/(law-calendar|fire-selfcheck)\.html$/.test(rel) ? 'fac' : /^calc\//.test(rel) ? 'calc' : /^lp\/(work-log|patrol-check|complaint-log|handover)\.html$/.test(rel) ? 'lpf' : /^ebook\//.test(rel) ? 'book' : /^market\//.test(rel) ? 'mkt' : rel === 'help.html' ? 'help' : rel === 'news.html' ? 'news' : (rel === '' || rel === 'index.html') ? 'home' : '';
    var fromApp = false; try { fromApp = !!(ss && ss.getItem(FROMAPP) === '1'); } catch (_) {}
    /* (12/20 H61) 돌아갈 곳 = 앱 안 메뉴가 남긴 그 화면 주소(jw:app · 같은 사이트 경로만, 2시간) — 예시 화면이면 예시 화면 그대로(이 탭 기억으로 다시 열림). 없으면 사이트 뿌리 */
    retU = appRet(R);
    var P = { calc: 'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01', back: 'M15 18l-6-6 6-6', home: 'M3 11 12 4l9 7M5 10v10h14V10', app: 'M5 21V8l7-4 7 4v13M3 21h18M9 11h2M13 11h2M9 15h2M13 15h2', play: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M10 8.5v7l6-3.5z', eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6', phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M11 18h2', help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01', news: 'M4 5h12v14H6a2 2 0 0 1-2-2zM16 9h4v8a2 2 0 0 1-2 2M8 9h4M8 13h4', file: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5', calc: 'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01', book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14M20 17v4H6.5', bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0', ext: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5', brief: 'M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18', tool: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z' };
    var NS = 'http://www.w3.org/2000/svg';
    function ic(k, sz) { var s = d.createElementNS(NS, 'svg'); s.setAttribute('width', sz || 20); s.setAttribute('height', sz || 20); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.8'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false'); var p = d.createElementNS(NS, 'path'); p.setAttribute('d', P[k]); s.appendChild(p); return s; }
    function el(t, c, txt) { var e = d.createElement(t); if (c) e.className = c; if (txt) e.textContent = txt; return e; }
    function row(k, lab, href, on, o) {
      o = o || {}; var a = el('a', 'jw-r' + (o.cls ? ' ' + o.cls : '')); a.href = href; a.setAttribute('data-k', o.key || k);
      if (on) { a.className += ' on'; a.setAttribute('aria-current', 'page'); }
      if (o.ext) { a.target = '_blank'; a.rel = 'noopener'; }
      var i = el('span', 'jw-i'); i.appendChild(ic(k)); a.appendChild(i); a.appendChild(el('span', 'jw-t', lab));
      if (o.ext) { var x = el('span', 'jw-x'); x.appendChild(ic('ext', 14)); x.setAttribute('title', '새 탭에서 열려요'); a.appendChild(x); }
      return a;
    }
    function draw() {
      if (d.getElementById('jw-side')) return;
      var sd = el('aside'); sd.id = 'jw-side'; sd.setAttribute('aria-label', '사이트 메뉴');
      if (fromApp) { var bk = row('back', '시설ERP로 돌아가기', retU || R, false, { cls: 'jw-ret', key: 'ret' }); bk.addEventListener('click', function () { try { ss && ss.removeItem(FROMAPP); } catch (_) {} }); sd.appendChild(bk); }
      var wb = el('div', 'jw-wb'), w1 = el('a', 'jw-wb1', 'AISC.company'), w2 = el('a', 'jw-wb2', '시설ERP');
      w1.href = R + '?home=1'; w2.href = R + '?start=1'; wb.appendChild(w1); wb.appendChild(w2); sd.appendChild(wb);
      var go = el('a', 'jw-go'); go.href = R + '?start=1'; go.setAttribute('data-k', 'start'); go.appendChild(ic('play', 18)); go.appendChild(el('span', '', '시험판 시작하기')); sd.appendChild(go);
      var nv = el('nav'); nv.setAttribute('aria-label', '사이트 메뉴');
      nv.appendChild(row('eye', '예시 화면 보기', R + '?start=1#demo=admin', false, { key: 'demo' }));
      nv.appendChild(row('phone', '시설ERP 앱', R + '?home=1#app', false, { key: 'app' }));
      nv.appendChild(row('help', '도움말', R + 'help.html', cur === 'help'));
      nv.appendChild(row('news', '업데이트 소식', R + 'news.html', cur === 'news'));
      nv.appendChild(el('div', 'jw-sep'));
      nv.appendChild(el('div', 'jw-cap', '더보기'));
      /* (12/20 H61) 더보기 = 대분류(눌러 펼침) ▸ 중분류 링크 · 소분류는 그 분류 쪽(목록 쪽)에서. 하나뿐인 대분류(거시경제 알림)는 바로 링크.
         지금 쪽이 든 대분류는 처음부터 펼침 · 펼침 기억은 이 탭(jw:mx) */
      var MX = {}; try { MX = JSON.parse((ss && ss.getItem('jw:mx')) || '{}') || {}; } catch (_) {}
      MORE_TREE.forEach(function (g) {
        if (!g.c) { nv.appendChild(row(g.ic, g.t, g.ext ? g.u : R + g.u, cur === g.k, { key: g.k, ext: g.ext, cls: g.cls })); return; }
        var here = cur === g.k;
        var open = !!MX[g.k];   // (12/21 "기본은 접혀있어야지") 지금 쪽이 든 대분류도 저절로 펼치지 않음 — 접혀 있으면 제목에 지금 쪽 표시(jw-ghon)
        var hd = row(g.ic, g.t, '#', false, { key: g.k, cls: 'jw-gh' + (here && !open ? ' jw-ghon' : '') }); hd.removeAttribute('href'); hd.setAttribute('role', 'button'); hd.setAttribute('tabindex', '0'); hd.setAttribute('aria-expanded', open ? 'true' : 'false');
        var cv = el('span', 'jw-cv', '›'); cv.setAttribute('aria-hidden', 'true'); hd.appendChild(cv);
        var sb = el('div', 'jw-sub2'); sb.setAttribute('data-g', g.k); if (!open) sb.hidden = true;
        g.c.forEach(function (c) { var base = c[1].replace(/#.*$/, ''); var a = el('a', 'jw-r jw-r2'); a.href = c[2] ? c[1] : R + c[1]; a.setAttribute('data-k', g.k + ':' + (c[3] || base)); a.appendChild(el('span', 'jw-t', c[0])); if (c[2]) { a.target = '_blank'; a.rel = 'noopener'; var x = el('span', 'jw-x'); x.appendChild(ic('ext', 14)); x.setAttribute('title', '새 탭에서 열려요'); a.appendChild(x); } else if (base && !/#/.test(c[1]) && (rel === base || rel === base + 'index.html')) { a.className += ' on'; a.setAttribute('aria-current', 'page'); } sb.appendChild(a); });
        function tog(ev) { if (ev) ev.preventDefault(); var o = sb.hidden; sb.hidden = !o; hd.setAttribute('aria-expanded', o ? 'true' : 'false'); hd.classList.toggle('jw-ghon', here && !o); MX[g.k] = o; try { ss && ss.setItem('jw:mx', JSON.stringify(MX)); } catch (_) {} }
        hd.addEventListener('click', tog); hd.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') tog(ev); });
        nv.appendChild(hd); nv.appendChild(sb);
      });
      sd.appendChild(nv);
      var ft = el('div', 'jw-ft'); [['소개', 'about.html'], ['문의', 'contact.html'], ['개인정보 처리방침', 'privacy.html'], ['이용약관', 'terms.html']].forEach(function (x, i) { var a = el('a', '', x[0]); a.href = R + x[1]; if (i) ft.appendChild(d.createTextNode(' · ')); ft.appendChild(a); }); sd.appendChild(ft);
      d.body.insertBefore(sd, d.body.firstChild);
      mark();
    }
    /* 지금 줄 강조: 메인 문서가 로그인 전 한 장(html.sl-pre)이면 '시설ERP'·[시험판 시작하기], 아니면(메인 첫 화면) 'AISC.company' */
    function mark() {
      var sd = d.getElementById('jw-side'); if (!sd) return;
      var w1 = sd.querySelector('.jw-wb1'), w2 = sd.querySelector('.jw-wb2'), go = sd.querySelector('.jw-go'), pre = cur === 'home' && L.classList.contains('sl-pre');
      function set(e, on) { if (!e) return; e.classList.toggle('on', on); if (on) e.setAttribute('aria-current', 'page'); else e.removeAttribute('aria-current'); }
      set(w1, cur === 'home' && !pre); set(w2, pre); if (go) go.classList.toggle('on', pre);
    }
    function undraw() { var sd = d.getElementById('jw-side'); if (sd) sd.parentNode.removeChild(sd); }
    var mq = null; try { mq = window.matchMedia ? window.matchMedia('(min-width:1024px)') : null; } catch (_) {}
    function apply() { if (mq && mq.matches) { if (d.body) draw(); if (!L.classList.contains('jw-wide')) L.classList.add('jw-wide'); } else { undraw(); if (L.classList.contains('jw-wide')) L.classList.remove('jw-wide'); } }
    apply();
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', apply); else if (mq.addListener) mq.addListener(apply); }
    /* (H44 판 y) 메인 문서(index.html)는 같은 문서 안에서 메인 첫 화면(sl-land) · 로그인 전 한 장(sl-pre) · 앱 화면이 바뀜.
       메뉴는 넓은 폭이면 늘 그려 두고, 보이고 숨는 것은 jw.css 가 html 의 class 로 정함(앱 화면에서는 늘 숨김).
       class 가 나중에 붙고 떨어질 때: 화면이 본문을 다시 그려 메뉴가 빠졌으면 다시 그리고, 지금 줄 강조를 바꿈.
       같은 상태로 바뀐 기록은 건너뜀(jw-wide 를 다시 붙이는 일로 끝없이 돌지 않게) */
    if (cur === 'home' && window.MutationObserver) {
      var st = function () { return (L.classList.contains('sl-pre') ? 'p' : '') + (L.classList.contains('sl-land') ? 'l' : '') + (L.classList.contains('sl-app') ? 'a' : ''); }, last = st();
      try { new MutationObserver(function () { var n = st(); if (n === last) return; last = n; if (mq && mq.matches && d.body && !d.getElementById('jw-side')) draw(); mark(); }).observe(L, { attributes: true, attributeFilter: ['class'] }); } catch (_) {}
    }
  }
  try { sideBoot(); } catch (_) {}
  var b = document.querySelector('header.jw .jw-back');
  if (!b) return;
  /* (12/20 H61) 앱 안 메뉴(예시 화면 포함)에서 넘어온 쪽: [←]가 메인(?home=1) 대신 그 화면으로 — 뒤로 기록이 없을 때(새로 고침 뒤 등)에도 */
  try { if (ss && ss.getItem(FROMAPP) === '1' && retU) b.setAttribute('href', retU); } catch (_) {}
  b.addEventListener('click', function (e) {
    try {
      var r = document.referrer, same = r && new URL(r).origin === location.origin && r !== location.href;
      if ((same || inside) && history.length > 1) { e.preventDefault(); history.back(); }
    } catch (_) {}
  });
})();
