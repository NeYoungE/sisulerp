/* 소방 자체점검 도우미 화면 — 고른 값을 모아 계산 서버로 보내고, 받은 목록을 표로 그리기만 한다.
   대상을 가리고 기한을 정하는 계산은 이 파일에 없다(서버에서만). 이 파일은 날짜 글자를 읽기 쉽게 바꿔 보여 주기만 한다. */
(function () {
  'use strict';
  var d = document, $ = function (id) { return d.getElementById(id); };
  var main = $('fc-main'), form = $('fc-form');
  if (!main || !form) return;
  var SRV = String(main.getAttribute('data-srv') || '');
  if (!/^https:\/\/[a-z0-9.-]+$/.test(SRV)) SRV = '';
  var KEEP = 'firechk:v1';

  function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function guideHref(s) { return /^[0-9A-Za-z가-힣-]{2,120}$/.test(String(s || '')) ? '../guide/' + encodeURIComponent(s) + '/' : ''; }
  function day(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? s : ''; }
  function ymd(s) { return s.slice(0, 4) + '년 ' + (+s.slice(5, 7)) + '월 ' + (+s.slice(8, 10)) + '일'; }
  function guideLink(parent, g, text) { var h = guideHref(g); if (!h) return; var a = el('a', 'lp-noprint', text || '안내 글'); a.href = h; parent.appendChild(d.createTextNode(' ')); parent.appendChild(a); }

  // 고른 것에 딸린 칸 보이기
  Array.prototype.forEach.call(form.querySelectorAll('input[data-more]'), function (c) {
    var box = $(c.getAttribute('data-more'));
    var sync = function () { if (box) box.hidden = !c.checked; };
    c.addEventListener('change', sync); c.__sync = sync; sync();
  });

  // 이 기기에만 기억(다음에 열면 그대로) — 서버에는 남지 않음
  var FIELDS = ['fc-appr', 'fc-g', 'fc-ar', 'fc-spr', 'fc-wat', 'fc-hyd', 'fc-afd', 'fc-ssp', 'fc-mu', 'fc-pub', 'fc-apt', 'fc-hh', 'fc-remote', 'fc-new', 'fc-use', 'fc-done', 'fc-vendor'];
  function save() { try { var o = {}; FIELDS.forEach(function (k) { var e = $(k); if (e) o[k] = e.type === 'checkbox' ? !!e.checked : e.value; }); localStorage.setItem(KEEP, JSON.stringify(o)); } catch (_) {} }
  (function load() {
    var o = null; try { o = JSON.parse(localStorage.getItem(KEEP) || 'null'); } catch (_) {}
    if (!o || typeof o !== 'object') return;
    FIELDS.forEach(function (k) { var e = $(k); if (!e || !(k in o)) return; if (e.type === 'checkbox') e.checked = o[k] === true; else if (typeof o[k] === 'string' && o[k].length < 20) e.value = o[k]; if (e.__sync) e.__sync(); });
  })();

  function val(id) { var e = $(id); return e ? String(e.value || '') : ''; }
  function on(id) { var e = $(id); return !!(e && e.checked); }
  function ask() {
    var q = { v: 1, appr: day(val('fc-appr')), g: val('fc-g'), c: {} };
    [['spr', 'fc-spr'], ['wat', 'fc-wat'], ['hyd', 'fc-hyd'], ['afd', 'fc-afd'], ['ssp', 'fc-ssp'], ['mu', 'fc-mu'], ['pub', 'fc-pub']].forEach(function (a) { if (on(a[1])) q.c[a[0]] = 1; });
    var ar = val('fc-ar').trim(); if (ar !== '') q.ar = Math.round(Number(ar) * 100) / 100;   // 숫자만 — 빈 칸은 보내지 않음
    if (on('fc-apt')) { q.apt = {}; var hh = val('fc-hh').trim(); if (hh !== '') q.apt.hh = Math.round(Number(hh)); if (on('fc-remote')) q.apt.remote = 1; }
    if (on('fc-new') && day(val('fc-use'))) q.use = day(val('fc-use'));
    if (day(val('fc-done'))) { q.done = day(val('fc-done')); if (on('fc-vendor')) q.vendor = 1; }
    return q;
  }

  function msg(t) { $('fc-msg').textContent = t || ''; }
  function off() { $('fc-res').hidden = true; $('fc-off').hidden = false; msg(''); $('fc-off').scrollIntoView({ block: 'start' }); }

  function rows(tb, list, empty) {
    tb.textContent = '';
    list.forEach(function (x) {
      var tr = el('tr', x.past ? 'lp-past' : '');
      var t1 = el('td', 'lp-dd', ymd(x.d)); if (day(x.from) && x.from < x.d) t1.appendChild(el('span', 'lp-win', ymd(x.from) + '부터'));
      if (day(x.late)) t1.appendChild(el('span', 'lp-win', '연기 신청 ' + ymd(x.late) + '까지'));
      tr.appendChild(t1);
      var t2 = el('td'); t2.appendChild(el('b', '', x.n)); if (x.note) t2.appendChild(el('span', 'lp-note', x.note)); tr.appendChild(t2);
      var t3 = el('td', 'lp-law', x.law || ''); guideLink(t3, x.g); tr.appendChild(t3);
      tb.appendChild(tr);
    });
    if (!list.length) { var tr0 = el('tr'), td0 = el('td', '', empty); td0.colSpan = 3; tr0.appendChild(td0); tb.appendChild(tr0); }
  }

  function draw(r) {
    var k = r.kind && typeof r.kind === 'object' ? r.kind : {}, plan = (r.plan || []).filter(function (x) { return x && day(x.d); }), after = (r.after || []).filter(function (x) { return x && day(x.d); });
    $('fc-off').hidden = true; $('fc-res').hidden = false;
    $('fc-kt').textContent = k.half ? '특급 — 반기마다 종합점검' : k.full && k.op ? '종합점검 + 작동점검 대상' : k.full ? '종합점검 대상' : k.op ? '작동점검 대상' : '자체점검 대상이 아닐 수 있어요';
    var wl = $('fc-why'); wl.textContent = ''; (k.why || []).forEach(function (t) { wl.appendChild(el('li', '', String(t))); });
    $('fc-who').textContent = String(k.who || '');
    $('fc-planw').hidden = !(k.full || k.op || plan.length);
    rows($('fc-plan').tBodies[0], plan, '사용승인일을 넣으면 점검 달이 잡혀요.');
    $('fc-afterw').hidden = !after.length;
    rows($('fc-after').tBodies[0], after, '');
    var hl = (r.holi || []).filter(function (x) { return x && day(x.d); }).map(function (x) { return ymd(x.d) + ' ' + x.n; });
    $('fc-holi').textContent = after.length ? '토요일·일요일' + (hl.length ? '과 ' + hl.join(', ') : '') + '은 빼고 셌어요. 설·추석·부처님오신날·대체공휴일·임시공휴일이 사이에 있으면 그 날 수만큼 뒤로 미뤄져요.' : '';
    var a = r.apt && typeof r.apt === 'object' ? r.apt : null; $('fc-apts').hidden = !a;
    if (a) {
      $('fc-at').textContent = '아파트 세대 점검: 2년 안에 모든 세대';
      $('fc-ad').textContent = a.remote ? '원격으로 점검할 수 있으면 점검할 때마다 모든 세대를 점검해요.' : '원격 점검이 안 되면 한 번 점검할 때마다 전체 세대의 ' + (+a.pct || 0) + '% 이상' + (+a.n > 0 ? '(' + (+a.hh) + '세대면 ' + (+a.n) + '세대 이상)' : '') + '을 점검하도록 계획을 세워요.';
      $('fc-al').textContent = String(a.law || '');
    }
    var need = r.need || [], nl = $('fc-need'); nl.textContent = ''; $('fc-needw').hidden = !need.length;
    need.forEach(function (x) { var li = el('li'); li.appendChild(el('b', '', x.n)); li.appendChild(d.createTextNode(' — ' + (x.why || ''))); guideLink(li, x.g); nl.appendChild(li); });
    msg('');
    $('fc-res').scrollIntoView({ block: 'start' });
  }

  var busy = false;
  form.addEventListener('submit', function (ev) {
    ev.preventDefault(); if (busy) return;
    save();
    if (!SRV || typeof fetch !== 'function') { off(); return; }
    busy = true; $('fc-go').disabled = true; msg('살펴보는 중…');
    var ctl = typeof AbortController === 'function' ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
    fetch(SRV + '/firechk', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(ask()), credentials: 'omit', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (res) { return res.json().catch(function () { return null; }).then(function (j) { return { s: res.status, j: j }; }); })
      .then(function (x) {
        if (x.j && x.j.ok) return draw(x.j);
        if (x.s === 400) return msg('넣은 값을 다시 확인해 주세요. 없는 날짜·앞날의 점검 끝난 날, 너무 큰 숫자는 넣을 수 없어요.');
        if (x.s === 429) return msg('잠깐 너무 많이 눌렀어요. 1분 뒤에 다시 눌러 주세요.');
        off();
      })
      .catch(off)
      .then(function () { clearTimeout(tm); busy = false; $('fc-go').disabled = false; });
  });
  var pr = $('fc-print'); if (pr) pr.addEventListener('click', function () { window.print(); });
})();
