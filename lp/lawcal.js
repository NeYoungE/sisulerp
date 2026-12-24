/* 법정 점검 한눈 달력 화면 — 고른 값을 모아 계산 서버로 보내고, 받은 목록을 달력·표로 그리기만 한다.
   기한을 정하는 계산은 이 파일에 없다(서버에서만). 이 파일은 날짜 글자를 달별로 나눠 보여 주기만 한다. */
(function () {
  'use strict';
  var d = document, $ = function (id) { return d.getElementById(id); };
  var main = $('lc-main'), form = $('lc-form');
  if (!main || !form) return;
  var SRV = String(main.getAttribute('data-srv') || '');
  if (!/^https:\/\/[a-z0-9.-]+$/.test(SRV)) SRV = '';
  var KEEP = 'lawcal:v1';
  var MON = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

  function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function guideHref(s) { return /^[0-9A-Za-z가-힣-]{2,120}$/.test(String(s || '')) ? '../guide/' + encodeURIComponent(s) + '/' : ''; }
  function day(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? s : ''; }
  function md(s) { return +s.slice(5, 7) + '월 ' + (+s.slice(8, 10)) + '일'; }

  // 해 고르기: 올해(한국 날짜)와 다음 해
  var nowY = new Date(Date.now() + 9 * 3600e3).getUTCFullYear(), ys = $('lc-y');
  [nowY, nowY + 1].forEach(function (y) { var o = el('option', '', y + '년'); o.value = String(y); ys.appendChild(o); });

  // 고른 설비에 딸린 칸 보이기
  Array.prototype.forEach.call(form.querySelectorAll('input[data-more]'), function (c) {
    var box = $(c.getAttribute('data-more'));
    var sync = function () { if (box) box.hidden = !c.checked; };
    c.addEventListener('change', sync); sync.k = 1; c.__sync = sync;
  });

  // 등급을 모를 때만 건물 크기·소방시설 칸
  var gsel = $('lc-g'), gx = $('lc-gx');
  function gsync() { if (gx) gx.hidden = gsel.value !== ''; }
  gsel.addEventListener('change', gsync); gsel.__sync = gsync; gsync();

  // 이 기기에만 기억(다음에 열면 그대로) — 서버에는 남지 않음
  var FIELDS = ['lc-appr', 'lc-g', 'lc-bu', 'lc-bfl', 'lc-bbf', 'lc-bar', 'lc-bhh', 'lc-bh', 'lc-shyd', 'lc-sspr', 'lc-swat', 'lc-sssp', 'lc-safd', 'lc-pick', 'lc-elv', 'lc-elvl', 'lc-elvp', 'lc-tank', 'lc-tankl', 'lc-septic', 'lc-gas', 'lc-gasl', 'lc-hv', 'lc-hvl', 'lc-hvp'];
  function save() { try { var o = {}; FIELDS.forEach(function (k) { var e = $(k); if (e) o[k] = e.type === 'checkbox' ? !!e.checked : e.value; }); localStorage.setItem(KEEP, JSON.stringify(o)); } catch (_) {} }
  (function load() {
    var o = null; try { o = JSON.parse(localStorage.getItem(KEEP) || 'null'); } catch (_) {}
    if (!o || typeof o !== 'object') return;
    FIELDS.forEach(function (k) { var e = $(k); if (!e || !(k in o)) return; if (e.type === 'checkbox') e.checked = o[k] === true; else if (typeof o[k] === 'string' && o[k].length < 20) e.value = o[k]; if (e.__sync) e.__sync(); });
  })();

  function val(id) { var e = $(id); return e ? String(e.value || '') : ''; }
  function on(id) { var e = $(id); return !!(e && e.checked); }
  function ask() {
    var q = { v: 1, y: +val('lc-y'), appr: day(val('lc-appr')), g: val('lc-g'), pick: day(val('lc-pick')), e: {}, last: {}, per: {} };
    [['elv', 'lc-elv'], ['tank', 'lc-tank'], ['septic', 'lc-septic'], ['gas', 'lc-gas'], ['hv', 'lc-hv']].forEach(function (a) { if (on(a[1])) q.e[a[0]] = 1; });
    if (q.e.elv) { q.last.elv = day(val('lc-elvl')); q.per.elv = +val('lc-elvp'); }
    if (q.e.tank) q.last.water = day(val('lc-tankl'));
    if (q.e.gas) q.last.gas = day(val('lc-gasl'));
    if (q.e.hv) { q.last.elec = day(val('lc-hvl')); q.per.elec = +val('lc-hvp'); }
    if (q.g === '' && val('lc-bu')) {   // 숫자만 — 빈 칸은 보내지 않음
      var b = { u: val('lc-bu'), sys: {} }, n = function (id, k, whole) { var v = val(id).trim(); if (v === '') return; var x = Number(v); b[k] = whole ? Math.round(x) : Math.round(x * 100) / 100; };
      n('lc-bfl', 'fl', 1); n('lc-bbf', 'bf', 1); n('lc-bar', 'ar'); n('lc-bhh', 'hh', 1); n('lc-bh', 'h');
      [['hyd', 'lc-shyd'], ['spr', 'lc-sspr'], ['wat', 'lc-swat'], ['ssp', 'lc-sssp'], ['afd', 'lc-safd']].forEach(function (a) { if (on(a[1])) b.sys[a[0]] = 1; });
      q.b = b;
    }
    return q;
  }

  function msg(t) { $('lc-msg').textContent = t || ''; }
  function off() { $('lc-res').hidden = true; $('lc-off').hidden = false; msg(''); $('lc-off').scrollIntoView({ block: 'start' }); }

  function draw(r) {
    var items = (r.items || []).filter(function (x) { return x && day(x.d); }), need = r.need || [], today = day(r.t) || '';
    $('lc-off').hidden = true; $('lc-res').hidden = false;
    $('lc-rt').textContent = r.y + '년 법정 점검 달력';
    var gg = r.gg && typeof r.gg === 'object' ? r.gg : null;
    $('lc-gg').hidden = !gg;
    if (gg) { $('lc-ggt').textContent = '소방안전관리대상물 등급 어림: ' + (gg.g || '대상이 아닐 수 있어요'); $('lc-ggw').textContent = String(gg.why || ''); $('lc-ggs').textContent = String(gg.sub || ''); }
    var areas = {}; items.forEach(function (x) { areas[x.a] = (areas[x.a] || 0) + 1; });
    $('lc-sum').textContent = '기한 ' + items.length + '건' + (Object.keys(areas).length ? ' · ' + Object.keys(areas).map(function (k) { return k + ' ' + areas[k]; }).join(' · ') : '') + (today && r.y === +today.slice(0, 4) ? ' · 지난 날짜는 흐리게 보여요' : '');
    // 달력: 달마다 칸 하나
    var cal = $('lc-cal'); cal.textContent = '';
    for (var m = 1; m <= 12; m++) {
      var box = el('div', 'lp-mon'), mm = (m < 10 ? '0' : '') + m, list = items.filter(function (x) { return x.d.slice(5, 7) === mm; });
      box.appendChild(el('div', 'lp-mont', MON[m - 1] + (list.length ? ' · ' + list.length + '건' : '')));
      var ul = el('ul', 'lp-monl');
      if (!list.length) ul.appendChild(el('li', 'lp-none', '없음'));
      list.forEach(function (x) { var li = el('li', x.d < today ? 'lp-past' : ''); li.appendChild(el('b', '', +x.d.slice(8, 10) + '일')); li.appendChild(d.createTextNode(' ' + x.n)); ul.appendChild(li); });
      box.appendChild(ul); cal.appendChild(box);
    }
    // 표
    var tb = $('lc-tab').tBodies[0]; tb.textContent = '';
    items.forEach(function (x) {
      var tr = el('tr', x.d < today ? 'lp-past' : '');
      var t1 = el('td', 'lp-dd', md(x.d)); if (x.from && x.to && day(x.from) && day(x.to)) t1.appendChild(el('span', 'lp-win', md(x.from) + '~' + md(x.to)));
      tr.appendChild(t1);
      var t2 = el('td'); t2.appendChild(el('b', '', x.n)); t2.appendChild(el('span', 'lp-area', x.a)); if (x.note) t2.appendChild(el('span', 'lp-note', x.note)); tr.appendChild(t2);
      var t3 = el('td', 'lp-law', x.law || ''), h = guideHref(x.g); if (h) { var a = el('a', 'lp-noprint', '안내 글'); a.href = h; t3.appendChild(d.createTextNode(' ')); t3.appendChild(a); } tr.appendChild(t3);
      tb.appendChild(tr);
    });
    if (!items.length) { var tr0 = el('tr'), td0 = el('td', '', '이 해에 잡힌 기한이 없어요. 사용승인일·설비를 넣어 보세요.'); td0.colSpan = 3; tr0.appendChild(td0); tb.appendChild(tr0); }
    // 날짜를 더 넣으면 잡히는 것
    var nl = $('lc-need'); nl.textContent = ''; $('lc-needw').hidden = !need.length;
    need.forEach(function (x) { var li = el('li'); li.appendChild(el('b', '', x.n)); li.appendChild(d.createTextNode(' — ' + (x.why || ''))); var h = guideHref(x.g); if (h) { var a = el('a', 'lp-noprint', '안내 글'); a.href = h; li.appendChild(d.createTextNode(' ')); li.appendChild(a); } nl.appendChild(li); });
    msg('');
    $('lc-res').scrollIntoView({ block: 'start' });
  }

  var busy = false;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault(); if (busy) return;
    save();
    if (!SRV || typeof fetch !== 'function') { off(); return; }
    busy = true; $('lc-go').disabled = true; msg('만드는 중…');
    var ctl = typeof AbortController === 'function' ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
    fetch(SRV + '/lawcal', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(ask()), credentials: 'omit', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (res) { return res.json().catch(function () { return null; }).then(function (j) { return { s: res.status, j: j }; }); })
      .then(function (x) {
        if (x.j && x.j.ok) return draw(x.j);
        if (x.s === 400) return msg('넣은 값을 다시 확인해 주세요. 없는 날짜·먼 미래 날짜, 너무 큰 숫자는 넣을 수 없어요.');
        if (x.s === 429) return msg('잠깐 너무 많이 눌렀어요. 1분 뒤에 다시 눌러 주세요.');
        off();
      })
      .catch(off)
      .then(function () { clearTimeout(tm); busy = false; $('lc-go').disabled = false; });
  });
  var pr = $('lc-print'); if (pr) pr.addEventListener('click', function () { window.print(); });
})();
