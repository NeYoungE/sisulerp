
(function (root) {
  var ITEMS = [
    { no: 1, q: '저수조 주위의 상태', it: ['청결하며 쓰레기·오물 등이 놓여 있지 아니할 것', '저수조 주위에 고인 물, 용수 등이 없을 것'] },
    { no: 2, q: '저수조 본체의 상태', it: ['균열 또는 누수되는 부분이 없을 것', '출입구나 접합부의 틈으로 빗물 등이 들어가지 아니할 것', '유출관·배수관 등의 접합부분은 고정되고 방수·밀폐되어 있을 것'] },
    { no: 3, q: '저수조 윗부분의 상태', it: ['저수조의 윗부분에는 물을 오염시킬 우려가 있는 설비나 기기 등이 놓여 있지 아니할 것', '저수조의 상부는 물이 고이지 아니하여야 하고 먼지 등 위생에 해로운 것이 쌓이지 아니할 것'] },
    { no: 4, q: '저수조 안의 상태', it: ['오물, 붉은 녹 등의 침식물, 저수조 내벽 및 내부구조물의 오염 또는 도장의 떨어짐 등이 없을 것', '수중 및 수면에 부유물질(浮遊物質)이 없을 것', '외벽도장이 벗겨져 빛이 투과하는 상태로 되어 있지 아니할 것'] },
    { no: 5, q: '맨홀의 상태', it: ['뚜껑을 통하여 먼지나 그 밖에 위생에 해로운 부유물질이 들어갈 수 없는 구조일 것', '점검을 하는 자 외의 자가 쉽게 열고 닫을 수 없도록 잠금장치가 안전할 것'] },
    { no: 6, q: '월류관·통기관의 상태', it: ['관의 끝부분으로부터 먼지나 그 밖에 위생에 해로운 물질이 들어갈 수 없을 것', '관 끝부분의 방충망은 훼손되지 아니하고 망눈의 크기는 작은 동물 등의 침입을 막을 수 있을 것'] },
    { no: 7, q: '냄새', it: ['물에 불쾌한 냄새가 나지 아니할 것'] },
    { no: 8, q: '맛', it: ['물이 이상한 맛이 나지 아니할 것'] },
    { no: 9, q: '색도', it: ['물에 이상한 색이 나타나지 아니할 것'] },
    { no: 10, q: '탁도', it: ['물이 이상한 탁함이 나타나지 아니할 것'] }
  ];
  var USES = ['공동주택', '사무실', '상가', '학교', '공장', '병원', '여관', '기타'];

  var AFTER_CLEAN = [
    { k: 'cl', name: '잔류염소', unit: 'mg/L', min: 0.1, max: 4.0, text: '리터당 0.1밀리그램 이상 4.0밀리그램 이하' },
    { k: 'ph', name: '수소이온농도(pH)', unit: '', min: 5.8, max: 8.5, text: '5.8 이상 8.5 이하' },
    { k: 'tu', name: '탁도', unit: 'NTU', min: null, max: 0.5, text: '0.5NTU 이하' }
  ];

  var TEST_ITEMS = ['탁도', '수소이온농도', '잔류염소', '일반세균', '총대장균군', '분원성대장균군 또는 대장균'];
  var api = { ITEMS: ITEMS, USES: USES, AFTER_CLEAN: AFTER_CLEAN, TEST_ITEMS: TEST_ITEMS,
    SOURCE: '수도법 시행규칙 [별표 6의2] 저수조 위생점검 기준(제22조의4제1항 관련) <개정 2025. 1. 24.>',
    LAW: '수도법 시행규칙 제22조의4·제22조의6 [시행 2026. 7. 1.]', READ_ON: '2026-12-20' };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.WTITEMS = api;
})(this);

;

(function (root) {
  var IT = (typeof module === 'object' && module.exports) ? require('./items.js') : root.WTITEMS;

  function blank() { return { v: 1, site: { name: '', owner: '', use: '', useEtc: '' }, tanks: [], chk: {}, clean: [], test: [], sent: {} }; }
  function keyOf(n, i) { return n + '.' + i; }
  var ALL = []; IT.ITEMS.forEach(function (Q) { Q.it.forEach(function (t, i) { ALL.push({ no: Q.no, q: Q.q, i: i, text: t, key: keyOf(Q.no, i) }); }); });
  var BYKEY = {}; ALL.forEach(function (x) { BYKEY[x.key] = x; });

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymOf(d) { return String(d).slice(0, 7); }
  function parse(d) { var m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function fmt(dt) { return dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate()); }
  function lastDay(y, m) { return new Date(y, m, 0); }   // m: 1~12
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  function addTank(st, place) { var t = { id: 't' + uid(), place: String(place || '').trim() }; if (!t.place) throw new Error('설치장소를 적어 주세요'); st.tanks.push(t); return t; }
  function tank(st, id) { for (var i = 0; i < st.tanks.length; i++) if (st.tanks[i].id === id) return st.tanks[i]; return null; }

  function sheet(st, ym, tid) { st.chk[ym] = st.chk[ym] || {}; return (st.chk[ym][tid] = st.chk[ym][tid] || { date: '', who: '', marks: {}, notes: {} }); }
  function peek(st, ym, tid) { return ((st.chk[ym] || {})[tid]) || { date: '', who: '', marks: {}, notes: {} }; }
  function setMark(st, ym, tid, key, v) {
    if (!BYKEY[key]) throw new Error('없는 항목: ' + key);
    if (v && v !== 'ok' && v !== 'bad') throw new Error('적부는 ○(ok)·×(bad)');
    if (!tank(st, tid)) throw new Error('없는 저수조');
    var s = sheet(st, ym, tid); if (v) s.marks[key] = v; else delete s.marks[key];
    if (v !== 'bad') delete s.notes[key];
    return st;
  }
  function setNote(st, ym, tid, key, memo) { sheet(st, ym, tid).notes[key] = String(memo || '').trim(); return st; }
  function sum(st, ym, tid) {
    var s = peek(st, ym, tid), r = { total: ALL.length, ok: 0, bad: 0, empty: 0, needNote: 0, result: '' };
    ALL.forEach(function (x) { var v = s.marks[x.key]; if (!v) r.empty++; else r[v]++; if (v === 'bad' && !s.notes[x.key]) r.needNote++; });
    if (!r.empty) r.result = r.bad ? '부적합' : '적합';
    return r;
  }

  function monthDone(st, ym) { return st.tanks.map(function (t) { var s = sum(st, ym, t.id), p = peek(st, ym, t.id); return { tank: t, done: !s.empty && !!p.date, sum: s }; }); }

  function judgeAfter(after) {
    var out = { items: [], ok: true, missing: 0 };
    IT.AFTER_CLEAN.forEach(function (c) {
      var raw = after ? after[c.k] : '', v = raw === '' || raw == null ? NaN : +raw, ok = null;
      if (isNaN(v)) { out.missing++; ok = null; } else ok = (c.min == null || v >= c.min) && (c.max == null || v <= c.max);
      if (ok === false) out.ok = false;
      out.items.push({ k: c.k, name: c.name, value: isNaN(v) ? '' : v, unit: c.unit, ok: ok, text: c.text });
    });
    if (out.missing) out.ok = out.ok && null;
    return out;
  }
  function addClean(st, c) {
    if (!tank(st, c.tank)) throw new Error('저수조를 골라 주세요');
    if (!parse(c.date)) throw new Error('청소한 날을 넣어 주세요');
    var r = { id: 'c' + uid(), tank: c.tank, date: c.date, company: String(c.company || '').trim(), why: c.why || 'half', after: { cl: c.after && c.after.cl != null ? String(c.after.cl) : '', ph: c.after && c.after.ph != null ? String(c.after.ph) : '', tu: c.after && c.after.tu != null ? String(c.after.tu) : '' }, memo: String(c.memo || '').trim() };
    st.clean.push(r); return r;
  }
  function half(d) { var dt = parse(d); return dt ? dt.getFullYear() + '-' + (dt.getMonth() < 6 ? 'H1' : 'H2') : ''; }

  function cleanDue(st, today) {
    var t = parse(today), h = half(today), end = fmt(t.getMonth() < 6 ? new Date(t.getFullYear(), 5, 30) : new Date(t.getFullYear(), 11, 31));
    return st.tanks.map(function (tk) {
      var done = st.clean.filter(function (c) { return c.tank === tk.id && half(c.date) === h; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      return { tank: tk, half: h, end: end, done: done[0] || null, daysLeft: Math.round((parse(end) - t) / 864e5) };
    });
  }


  function testDueFrom(last) { var d = parse(last); if (!d) return ''; return fmt(lastDay(d.getFullYear() + 1, d.getMonth() + 1)); }
  function addTest(st, t) {
    if (!tank(st, t.tank)) throw new Error('저수조를 골라 주세요');
    if (!parse(t.date)) throw new Error('검사(채수)한 날을 넣어 주세요');
    var r = { id: 'q' + uid(), tank: t.tank, date: t.date, lab: String(t.lab || '').trim(), spot: t.spot === 'tap' ? 'tap' : 'tank', res: {}, cl: t.cl != null ? String(t.cl) : '', notice: t.notice || '', action: String(t.action || '').trim() };
    IT.TEST_ITEMS.forEach(function (k) { var v = t.res && t.res[k]; if (v === 'ok' || v === 'bad') r.res[k] = v; });
    st.test.push(r); return r;
  }
  function testJudge(r) {
    var bad = IT.TEST_ITEMS.filter(function (k) { return r.res[k] === 'bad'; }), empty = IT.TEST_ITEMS.filter(function (k) { return !r.res[k]; });

    var c = IT.AFTER_CLEAN[0], clv = r.cl === '' ? NaN : +r.cl, clBad = !isNaN(clv) && (clv < c.min || clv > c.max);
    if (clBad && bad.indexOf('잔류염소') < 0) bad.push('잔류염소');
    return { bad: bad, empty: empty, result: empty.length ? '' : (bad.length ? '부적합' : '적합'), needAction: bad.length > 0 && !r.action, needNotice: !r.notice };
  }
  function testDue(st, today) {
    return st.tanks.map(function (tk) {
      var L = st.test.filter(function (x) { return x.tank === tk.id; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }), last = L[0] || null;
      var due = last ? testDueFrom(last.date) : '';
      return { tank: tk, last: last, due: due, daysLeft: due ? Math.round((parse(due) - parse(today)) / 864e5) : null };
    });
  }

  function keepUntil(d) { var x = parse(d); return x ? fmt(new Date(x.getFullYear() + 2, x.getMonth(), x.getDate())) : ''; }

  function findings(st, ym, tid) {
    var s = sum(st, ym, tid), p = peek(st, ym, tid), tk = tank(st, tid);
    if (s.empty) throw new Error('안 본 항목이 ' + s.empty + '개 남았어요');
    if (s.needNote) throw new Error('× 항목 ' + s.needNote + '개에 내용을 적어 주세요');
    var rows = ALL.filter(function (x) { return p.marks[x.key] === 'bad'; }).map(function (x) {
      return { no: '', loc: tk.place, text: x.q + ' — ' + x.text + ' : ' + p.notes[x.key], std: '수도법 시행규칙 별표 6의2 ' + x.no + '. ' + x.q };
    });
    return { rec: { id: '', cat: '저수조·수질', kind: '', date: p.date, company: '자체 저수조 위생점검', submitted: '', receipt: '', due: '' }, rows: rows };
  }
  function testFindings(st, id) {
    var r = st.test.filter(function (x) { return x.id === id; })[0]; if (!r) throw new Error('없는 수질검사');
    var j = testJudge(r), tk = tank(st, r.tank);
    if (!j.bad.length) throw new Error('부적합 항목이 없어요');
    return { rec: { id: '', cat: '저수조·수질', kind: '', date: r.date, company: r.lab || '먹는물 수질검사기관', submitted: '', receipt: '', due: '' },
      rows: j.bad.map(function (k) { return { no: '', loc: tk.place, text: '수질검사 ' + k + ' 부적합' + (r.action ? ' : ' + r.action : ''), std: '수도법 시행규칙 제22조의4제7항' }; }) };
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function printHtml(st, ym, tid) {
    var S = st.site, tk = tank(st, tid) || { place: '' }, p = peek(st, ym, tid);
    var h = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>저수조 위생점검 ' + esc(ym) + '</title><style>@page{size:A4;margin:15mm}body{font-family:SisulSans,"Malgun Gothic",sans-serif;font-size:12px;color:#111}h1{font-size:17px;text-align:center;margin:6px 0 12px}table{border-collapse:collapse;width:100%;margin-bottom:10px}th,td{border:1px solid #333;padding:5px 6px;vertical-align:middle}th{background:#f2f2f2;text-align:left;font-weight:700}td.c{text-align:center;width:9%;font-size:14px}.src{font-size:10px;color:#555}.u b{text-decoration:underline}.nt{font-size:10.5px;color:#333;margin-top:6px}</style></head><body>';
    h += '<div class="src">' + esc(IT.SOURCE) + '</div><h1>저수조 위생점검 기준</h1><table>' +
      '<tr><th style="width:20%">건축물의 명칭</th><td>' + esc(S.name) + '</td></tr><tr><th>소유자(관리자)</th><td>' + esc(S.owner) + '</td></tr><tr><th>설치장소</th><td>' + esc(tk.place) + '</td></tr>' +
      '<tr><th>건축물의 용도</th><td class="u">' + IT.USES.map(function (u) { return '<span>' + (u === S.use ? '<b>' + esc(u === '기타' && S.useEtc ? '기타(' + S.useEtc + ')' : u) + '</b>' : esc(u)) + '</span>'; }).join(' · ') + '</td></tr>' +
      '<tr><th>위생점검실시일</th><td>' + esc(p.date) + '</td></tr></table>';
    h += '<table><tr><th colspan="2" style="text-align:center">조사사항</th><th style="text-align:center">점검기준</th><th style="text-align:center;width:9%">적부<br>(○·×)</th></tr>';
    IT.ITEMS.forEach(function (Q) { Q.it.forEach(function (t, i) { var v = p.marks[keyOf(Q.no, i)]; h += '<tr>' + (i === 0 ? '<td rowspan="' + Q.it.length + '" style="width:4%;text-align:center">' + Q.no + '</td><td rowspan="' + Q.it.length + '" style="width:16%">' + esc(Q.q) + '</td>' : '') + '<td>' + esc(t) + (v === 'bad' && p.notes[keyOf(Q.no, i)] ? '<div style="font-size:10.5px;color:#B91C1C">→ ' + esc(p.notes[keyOf(Q.no, i)]) + '</div>' : '') + '</td><td class="c">' + (v === 'ok' ? '○' : v === 'bad' ? '×' : '') + '</td></tr>'; }); });
    h += '</table><div class="nt">점검자: ' + esc(p.who) + ' · 보관: ' + esc(keepUntil(p.date) || '—') + '까지 (수도법 시행규칙 제22조의6: 기록 2년 보관)</div>';
    return h + '</body></html>';
  }

  function load(store, key) { try { var s = JSON.parse(store.getItem(key) || 'null'); if (s && s.v === 1) return s; } catch (e) {} return blank(); }
  function save(store, key, st) { store.setItem(key, JSON.stringify(st)); }

  var api = { IT: IT, ALL: ALL, keyOf: keyOf, blank: blank, addTank: addTank, tank: tank, setMark: setMark, setNote: setNote, peek: peek, sheet: sheet, sum: sum, monthDone: monthDone,
    judgeAfter: judgeAfter, addClean: addClean, half: half, cleanDue: cleanDue, testDueFrom: testDueFrom, addTest: addTest, testJudge: testJudge, testDue: testDue,
    keepUntil: keepUntil, findings: findings, testFindings: testFindings, printHtml: printHtml, load: load, save: save, esc: esc, ymOf: ymOf, parse: parse, fmt: fmt };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.WTCORE = api;
})(this);

;

(function (root) {
  var C = root.WTCORE, IT = C.IT, E = C.esc;
  var CSS = '.wt{--t:#0F766E;--td:#134E4A;--ln:#E2E8F0;--mu:#64748B;--r:#B91C1C;--rl:#FEE2E2;--am:#B45309;--al:#FEF3C7;font-family:SisulSans,Pretendard,"Malgun Gothic",sans-serif;color:#0F172A;max-width:560px;margin:0 auto;padding:12px 12px 80px;box-sizing:border-box}.wt *{box-sizing:border-box}' +
    '.wt h1{font-size:19px;margin:2px 0;color:var(--td)}.wt .sub{font-size:12.5px;color:var(--mu);margin-bottom:8px}' +
    '.wt select,.wt input[type=text],.wt input[type=date],.wt input[type=number],.wt textarea{font:inherit;font-size:15px;border:1px solid var(--ln);border-radius:10px;padding:9px 10px;background:#fff;color:inherit;width:100%}' +
    '.wt .tabs{display:flex;border:1px solid var(--ln);border-radius:12px;overflow:hidden;margin:10px 0}.wt .tabs button{flex:1;border:0;background:#fff;padding:10px 0;font:inherit;font-size:13.5px;color:var(--mu)}.wt .tabs button[aria-selected=true]{background:var(--t);color:#fff;font-weight:700}' +
    '.wt .card{border:1px solid var(--ln);border-radius:14px;padding:12px;margin:10px 0;background:#fff}.wt .row{display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-top:1px solid var(--ln);font-size:14px}.wt .row:first-of-type{border-top:0}' +
    '.wt .ok{color:var(--t);font-weight:700}.wt .bd{color:var(--r);font-weight:700}.wt .wn{color:var(--am);font-weight:700}.wt .mu{color:var(--mu)}' +
    '.wt .q{padding:8px 12px 2px;font-size:12.5px;font-weight:700;color:var(--t)}.wt .it{padding:8px 12px;border-top:1px solid var(--ln)}.wt .it p{margin:0 0 6px;font-size:14px;line-height:1.45}' +
    '.wt .mk{display:flex;gap:6px}.wt .mk button{flex:1;min-height:40px;border:1px solid var(--ln);border-radius:10px;background:#fff;font-size:19px;color:#475569}.wt .mk button[aria-pressed=true][data-v=ok]{background:var(--t);border-color:var(--t);color:#fff}.wt .mk button[aria-pressed=true][data-v=bad]{background:var(--r);border-color:var(--r);color:#fff}' +
    '.wt .btn{display:block;width:100%;border:0;border-radius:12px;padding:12px;font:inherit;font-size:15px;font-weight:700;background:var(--t);color:#fff;margin-top:8px}.wt .btn.l{background:#fff;color:var(--td);border:1px solid var(--t)}.wt .btn:disabled{opacity:.45}' +
    '.wt .lbl{font-size:12.5px;color:var(--mu);margin:8px 0 3px;display:block}.wt .say{font-size:13px;color:var(--mu);margin-top:6px}.wt .say.b{color:var(--r)}.wt .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}' +
    '.wt .pill{display:inline-block;border-radius:20px;padding:2px 9px;font-size:12.5px;background:#F1F5F9}.wt .pill.b{background:var(--rl);color:var(--r);font-weight:700}.wt .pill.w{background:var(--al);color:var(--am);font-weight:700}.wt .pill.g{background:#CCFBF1;color:var(--td);font-weight:700}' +
    '.wt .src{font-size:11.5px;color:var(--mu);margin-top:12px;line-height:1.5}.wt .seg{display:flex;gap:6px;flex-wrap:wrap}.wt .seg label{display:flex;gap:4px;align-items:center;font-size:13.5px;border:1px solid var(--ln);border-radius:10px;padding:6px 9px}';

  function mount(el, o) {
    o = o || {};
    var store = o.storage || root.localStorage, KEY = o.key || 'wt.v1', today = o.today || C.fmt(new Date());
    var S = { tab: 'm', ym: today.slice(0, 7), tid: '', say: '' };
    var st = C.load(store, KEY);
    if (!st.tanks.length) S.tab = 's'; else S.tid = st.tanks[0].id;
    if (!el.ownerDocument.getElementById('wt-css')) { var c = el.ownerDocument.createElement('style'); c.id = 'wt-css'; c.textContent = CSS; el.ownerDocument.head.appendChild(c); }
    function keep() { C.save(store, KEY, st); }
    function tankSel(id) { return '<select id="wt-tk" aria-label="저수조">' + st.tanks.map(function (t) { return '<option value="' + t.id + '"' + (t.id === S.tid ? ' selected' : '') + '>' + E(t.place) + '</option>'; }).join('') + '</select>'; }
    function dday(n) { return n == null ? '' : n < 0 ? '<span class="pill b">' + (-n) + '일 지남</span>' : n <= 30 ? '<span class="pill w">' + n + '일 남음</span>' : '<span class="pill">' + n + '일 남음</span>'; }

    function board() {
      if (!st.tanks.length) return '';
      var md = C.monthDone(st, today.slice(0, 7)), cd = C.cleanDue(st, today), td = C.testDue(st, today), h = '<div class="card"><b>지금 할 일</b>';
      var mLeft = md.filter(function (x) { return !x.done; }).length;
      h += '<div class="row"><span>이번 달 위생점검 (월 1회)</span><span>' + (mLeft ? '<span class="pill w">' + mLeft + '곳 남음</span>' : '<span class="pill g">다 함</span>') + '</span></div>';
      var cLeft = cd.filter(function (x) { return !x.done; });
      h += '<div class="row"><span>이번 반기 청소 (반기 1회 · ' + E(cd[0].end.slice(5).replace('-', '/')) + '까지)</span><span>' + (cLeft.length ? dday(cd[0].daysLeft).replace('</span>', ' · ' + cLeft.length + '곳</span>') : '<span class="pill g">다 함</span>') + '</span></div>';
      td.forEach(function (x) { h += '<div class="row"><span>수질검사 · ' + E(x.tank.place) + '</span><span>' + (x.last ? E(x.due) + '까지 ' + dday(x.daysLeft) : '<span class="pill w">기록 없음</span>') + '</span></div>'; });
      return h + '</div>';
    }

    function monthView() {
      if (!st.tanks.length) return '<div class="card"><b>먼저 저수조를 추가해 주세요</b><p>건물·저수조 탭에서 저수조(설치장소)를 넣으면 위생점검·청소·수질검사를 적을 수 있어요.</p></div>';
      var p = C.peek(st, S.ym, S.tid), s = C.sum(st, S.ym, S.tid), h = '<div class="card"><div class="g3" style="grid-template-columns:1fr 1.4fr"><input type="month" id="wt-ym" value="' + S.ym + '" aria-label="점검한 달" style="font:inherit;font-size:15px;border:1px solid var(--ln);border-radius:10px;padding:8px">' + tankSel() + '</div>' +
        '<div class="say">' + s.total + '항목 중 ' + (s.total - s.empty) + '개 · ○ ' + s.ok + ' · <span class="' + (s.bad ? 'bd' : '') + '">× ' + s.bad + '</span>' + (s.result ? ' · 결과 <b class="' + (s.result === '적합' ? 'ok' : 'bd') + '">' + s.result + '</b>' : '') + '</div></div><div class="card" style="padding:0">';
      IT.ITEMS.forEach(function (Q) {
        h += '<div class="q">' + Q.no + '. ' + E(Q.q) + '</div>';
        Q.it.forEach(function (t, i) {
          var k = C.keyOf(Q.no, i), v = p.marks[k];
          h += '<div class="it" data-k="' + k + '"><p>' + E(t) + '</p><div class="mk" role="group" aria-label="적부"><button data-v="ok" aria-pressed="' + (v === 'ok') + '" aria-label="적합">○</button><button data-v="bad" aria-pressed="' + (v === 'bad') + '" aria-label="부적합">×</button></div>' +
            (v === 'bad' ? '<textarea data-n rows="2" style="margin-top:8px" aria-label="부적합 내용" placeholder="무엇이 어떤지 (지적 기록에 들어가요)">' + E(p.notes[k] || '') + '</textarea>' : '') + '</div>';
        });
      });
      h += '</div><div class="card"><b>' + E(S.ym.replace('-', '년 ')) + '월 마무리</b><label class="lbl" for="wt-d">위생점검실시일</label><input type="date" id="wt-d" value="' + E(p.date) + '"><label class="lbl" for="wt-w">점검자</label><input type="text" id="wt-w" value="' + E(p.who) + '">';
      var w = sendState();
      h += '<button class="btn" id="wt-send"' + (w.off ? ' disabled' : '') + '>' + w.label + '</button><div class="say' + (w.red ? ' b' : '') + '" id="wt-why">' + E(w.say) + '</div><button class="btn l" id="wt-print">별표 6의2 짜임으로 인쇄</button>' +
        (p.date ? '<div class="say">이 기록은 ' + E(C.keepUntil(p.date)) + '까지 보관해요 (제22조의6 · 2년).</div>' : '') + '</div>';
      return h;
    }
    function sendState() {
      var s = C.sum(st, S.ym, S.tid), p = C.peek(st, S.ym, S.tid), k = 'm:' + S.ym + ':' + S.tid, sent = st.sent[k];
      var why = s.empty ? '안 본 항목이 ' + s.empty + '개 남았어요' : s.needNote ? '× 항목 ' + s.needNote + '개에 내용을 적어 주세요' : !s.bad ? '부적합이 없어 보낼 지적이 없어요' : !p.date ? '위생점검실시일을 넣어 주세요' : '';
      return { off: !!why || !o.onFindings, red: !!why && !!s.bad, label: '× ' + s.bad + '건을 점검 지적 기록으로 보내기', say: sent ? '보냈어요 (' + sent.slice(0, 10) + ').' : why || (o.onFindings ? '분류 ‘저수조·수질’로 들어가요.' : '앱에 붙이면 보낼 수 있어요.') };
    }
    function refreshSend() { var b = el.querySelector('#wt-send'), y = el.querySelector('#wt-why'); if (!b) return; var w = sendState(); b.disabled = w.off; b.textContent = w.label; y.textContent = w.say; y.className = 'say' + (w.red ? ' b' : ''); }

    function cleanView() {
      if (!st.tanks.length) return '<div class="card"><b>먼저 저수조를 추가해 주세요</b><p>건물·저수조 탭에서 저수조(설치장소)를 넣으면 위생점검·청소·수질검사를 적을 수 있어요.</p></div>';
      var h = '<div class="card"><b>청소 기록 넣기</b><label class="lbl" for="wt-ct">저수조</label>' + tankSel().replace('id="wt-tk"', 'id="wt-ct"') +
        '<label class="lbl" for="wt-cd">청소한 날</label><input type="date" id="wt-cd" value="' + today + '"><label class="lbl" for="wt-cc">청소한 곳(업체)</label><input type="text" id="wt-cc">' +
        '<span class="lbl">왜 했나</span><div class="seg"><label><input type="radio" name="wt-why" value="half" checked>반기 청소</label><label><input type="radio" name="wt-why" value="new">신축</label><label><input type="radio" name="wt-why" value="stop">1개월 이상 사용 중단 뒤</label></div>' +
        '<span class="lbl">청소 후 물 채우고 잰 값 (제22조의4③)</span><div class="g3">' + IT.AFTER_CLEAN.map(function (c) { return '<label style="font-size:12px;color:var(--mu)">' + E(c.name) + (c.unit ? ' ' + c.unit : '') + '<input type="number" step="0.01" inputmode="decimal" data-a="' + c.k + '"></label>'; }).join('') + '</div>' +
        '<div class="say" id="wt-aj">기준: 잔류염소 0.1~4.0 mg/L · pH 5.8~8.5 · 탁도 0.5 NTU 이하</div><button class="btn" id="wt-cadd">청소 기록 저장</button>' + (S.say ? '<div class="say b" role="alert">' + E(S.say) + '</div>' : '') + '</div>';
      var L = st.clean.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      h += '<div class="card"><b>청소 기록</b>' + (L.length ? L.map(function (c) { var j = C.judgeAfter(c.after), tk = C.tank(st, c.tank) || {}; return '<div class="row"><span>' + E(c.date) + ' · ' + E(tk.place) + (c.company ? ' · ' + E(c.company) : '') + '<br><span class="mu" style="font-size:12.5px">' + j.items.map(function (x) { return E(x.name.replace('수소이온농도(pH)', 'pH')) + ' ' + (x.value === '' ? '—' : x.value); }).join(' · ') + '</span></span><span>' + (j.ok === true ? '<span class="pill g">적합</span>' : j.ok === false ? '<span class="pill b">부적합</span>' : '<span class="pill w">값 빠짐</span>') + '</span></div>'; }).join('') : '<div class="say">아직 없어요.</div>') + '</div>';
      return h;
    }

    function testView() {
      if (!st.tanks.length) return '<div class="card"><b>먼저 저수조를 추가해 주세요</b><p>건물·저수조 탭에서 저수조(설치장소)를 넣으면 위생점검·청소·수질검사를 적을 수 있어요.</p></div>';
      var h = '<div class="card"><b>수질검사 결과 넣기</b><div class="say">먹는물 수질검사기관 성적서를 보고 넣어요. 앱이 결과를 대신 판정하지 않아요(잔류염소 값은 제3항 기준으로 같이 봐요).</div><label class="lbl" for="wt-qt">저수조</label>' + tankSel().replace('id="wt-tk"', 'id="wt-qt"') +
        '<label class="lbl" for="wt-qd">채수한 날</label><input type="date" id="wt-qd" value="' + today + '"><label class="lbl" for="wt-ql">검사기관</label><input type="text" id="wt-ql">' +
        '<span class="lbl">채수한 곳 (제22조의4⑤)</span><div class="seg"><label><input type="radio" name="wt-sp" value="tank" checked>저수조</label><label><input type="radio" name="wt-sp" value="tap">가장 가까운 수도꼭지</label></div>' +
        '<span class="lbl">항목별 성적서 판정</span>' + IT.TEST_ITEMS.map(function (k) { return '<div class="row"><span>' + E(k) + '</span><span class="seg"><label><input type="radio" name="wt-r-' + k + '" value="ok">적합</label><label><input type="radio" name="wt-r-' + k + '" value="bad">부적합</label></span></div>'; }).join('') +
        '<label class="lbl" for="wt-qc">잔류염소 값 (mg/L, 있으면)</label><input type="number" step="0.01" id="wt-qc"><label class="lbl" for="wt-qn">이용자에게 공지한 날 (제22조의4⑥)</label><input type="date" id="wt-qn"><label class="lbl" for="wt-qa">부적합이면 한 조치 (제22조의4⑦)</label><textarea id="wt-qa" rows="2" placeholder="예: 원인 확인, 배수 후 저수조 청소"></textarea>' +
        '<button class="btn" id="wt-qadd">수질검사 기록 저장</button>' + (S.say ? '<div class="say b" role="alert">' + E(S.say) + '</div>' : '') + '</div>';
      var L = st.test.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      h += '<div class="card"><b>수질검사 기록</b>' + (L.length ? L.map(function (r) { var j = C.testJudge(r), tk = C.tank(st, r.tank) || {}; return '<div class="row"><span>' + E(r.date) + ' · ' + E(tk.place) + '<br><span class="mu" style="font-size:12.5px">다음 검사 ' + E(C.testDueFrom(r.date)) + '까지' + (j.needNotice ? ' · <span class="wn">공지 기록 없음</span>' : '') + (j.needAction ? ' · <span class="bd">조치 기록 없음</span>' : '') + '</span></span><span>' + (j.result === '적합' ? '<span class="pill g">적합</span>' : j.result === '부적합' ? '<span class="pill b">부적합 ' + j.bad.length + '</span>' + (o.onFindings ? '<button class="btn l" style="margin-top:4px;padding:6px 8px;font-size:12.5px" data-qf="' + r.id + '">지적으로</button>' : '') : '<span class="pill w">항목 빠짐</span>') + '</span></div>'; }).join('') : '<div class="say">아직 없어요.</div>') + '</div>';
      return h;
    }

    function setupView() {
      var s = st.site, h = '<div class="card"><b>건축물</b><label class="lbl" for="wt-sn">건축물의 명칭</label><input type="text" id="wt-sn" data-s="name" value="' + E(s.name) + '"><label class="lbl" for="wt-so">소유자(관리자)</label><input type="text" id="wt-so" data-s="owner" value="' + E(s.owner) + '">' +
        '<span class="lbl">건축물의 용도</span><div class="seg">' + IT.USES.map(function (u) { return '<label><input type="radio" name="wt-use" value="' + u + '"' + (s.use === u ? ' checked' : '') + '>' + u + '</label>'; }).join('') + '</div>' +
        (s.use === '기타' ? '<input type="text" data-s="useEtc" aria-label="기타 용도" placeholder="기타 용도" style="margin-top:6px" value="' + E(s.useEtc) + '">' : '') + '</div>';
      h += '<div class="card"><b>저수조 (설치장소마다 따로 점검해요)</b>' + st.tanks.map(function (t) { return '<div class="row"><span>' + E(t.place) + '</span></div>'; }).join('') +
        '<div class="g3" style="grid-template-columns:1fr auto;margin-top:6px"><input type="text" id="wt-np" placeholder="예: 지하2층 기계실 1호" aria-label="새 저수조 설치장소"><button class="btn" id="wt-nadd" style="margin:0;width:auto;padding:0 14px">추가</button></div>' + (S.say ? '<div class="say b" role="alert">' + E(S.say) + '</div>' : '') + '</div>' +
        (st.tanks.length ? '<button class="btn" id="wt-go">위생점검 하러 가기</button>' : '') +
        '<div class="src">점검기준 18개는 ' + E(IT.SOURCE) + '을 법제처에서 ' + E(IT.READ_ON) + '에 읽어 글자 그대로 옮겼어요. 청소·위생점검·수질검사 주기와 청소 후 기준은 ' + E(IT.LAW) + '에서 읽었어요. 제22조의6은 기록을 2년 보관하고 전산으로 기록·보관할 수 있다고 정해요.</div>';
      return h;
    }

    function draw() {
      var tabs = [['m', '월 위생점검'], ['c', '청소'], ['q', '수질검사'], ['s', '건물·저수조']];
      el.innerHTML = '<div class="wt"><h1>저수조 관리 기록</h1><div class="sub">월 위생점검 · 반기 청소 · 연 수질검사 (수도법 시행규칙 제22조의4)</div>' + board() +
        '<div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button role="tab" data-t="' + t[0] + '" aria-selected="' + (S.tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
        (S.tab === 'm' ? monthView() : S.tab === 'c' ? cleanView() : S.tab === 'q' ? testView() : setupView()) + '</div>';
      bind();
    }

    function radio(name) { var r = el.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : ''; }
    function bind() {
      var q = function (s) { return el.querySelector(s); }, qa = function (s) { return el.querySelectorAll(s); };
      qa('.tabs button').forEach(function (b) { b.onclick = function () { S.tab = b.getAttribute('data-t'); S.say = ''; draw(); }; });
      var tk = q('#wt-tk'); if (tk) tk.onchange = function () { S.tid = tk.value; draw(); };
      var ym = q('#wt-ym'); if (ym) ym.onchange = function () { if (/^\d{4}-\d{2}$/.test(ym.value)) { S.ym = ym.value; draw(); } };
      qa('.it').forEach(function (it) {
        var k = it.getAttribute('data-k');
        it.querySelectorAll('.mk button').forEach(function (b) { b.onclick = function () { var v = b.getAttribute('data-v'), cur = C.peek(st, S.ym, S.tid).marks[k]; C.setMark(st, S.ym, S.tid, k, cur === v ? '' : v); keep(); draw(); var a = el.querySelector('.it[data-k="' + k + '"] textarea'); if (a) a.focus(); }; });
        var n = it.querySelector('[data-n]'); if (n) n.oninput = function () { C.setNote(st, S.ym, S.tid, k, n.value); keep(); refreshSend(); };
      });
      var d = q('#wt-d'), w = q('#wt-w'), lg = function () { var s = C.sheet(st, S.ym, S.tid); s.date = d.value; s.who = w.value.trim(); keep(); refreshSend(); };
      if (d) { d.oninput = d.onchange = lg; w.oninput = lg; }
      var sd = q('#wt-send'); if (sd) sd.onclick = function () { var p; try { p = C.findings(st, S.ym, S.tid); } catch (e) { return; } sd.disabled = true; sd.textContent = '보내는 중…'; Promise.resolve(o.onFindings(p)).then(function () { st.sent['m:' + S.ym + ':' + S.tid] = new Date().toISOString(); keep(); draw(); }, function (e) { sd.disabled = false; var y = q('#wt-why'); y.textContent = (e && e.message) || '못 보냈어요. 다시 눌러 주세요.'; y.className = 'say b'; }); };
      var pr = q('#wt-print'); if (pr) pr.onclick = function () { var html = C.printHtml(st, S.ym, S.tid); if (o.onPrint) return o.onPrint(html); var x = root.open('', '_blank'); if (x) { x.document.write(html); x.document.close(); x.focus(); x.print(); } };

      var aj = function () { var a = {}; qa('[data-a]').forEach(function (i) { a[i.getAttribute('data-a')] = i.value; }); return a; };
      qa('[data-a]').forEach(function (i) { i.oninput = function () { var j = C.judgeAfter(aj()), y = q('#wt-aj'); y.innerHTML = j.items.map(function (x) { return E(x.name) + ' ' + (x.ok === null ? '—' : x.ok ? '<span class="ok">맞음</span>' : '<span class="bd">벗어남</span>'); }).join(' · '); }; });
      var ca = q('#wt-cadd'); if (ca) ca.onclick = function () { try { C.addClean(st, { tank: q('#wt-ct').value, date: q('#wt-cd').value, company: q('#wt-cc').value, why: radio('wt-why'), after: aj() }); keep(); S.say = ''; } catch (e) { S.say = e.message; } draw(); };

      var qd = q('#wt-qadd'); if (qd) qd.onclick = function () { var res = {}; IT.TEST_ITEMS.forEach(function (k) { res[k] = radio('wt-r-' + k); }); try { C.addTest(st, { tank: q('#wt-qt').value, date: q('#wt-qd').value, lab: q('#wt-ql').value, spot: radio('wt-sp'), res: res, cl: q('#wt-qc').value, notice: q('#wt-qn').value, action: q('#wt-qa').value }); keep(); S.say = ''; } catch (e) { S.say = e.message; } draw(); };
      qa('[data-qf]').forEach(function (b) { b.onclick = function () { var p; try { p = C.testFindings(st, b.getAttribute('data-qf')); } catch (e) { return; } b.disabled = true; Promise.resolve(o.onFindings(p)).then(function () { st.sent['q:' + b.getAttribute('data-qf')] = new Date().toISOString(); keep(); b.textContent = '보냈어요'; }, function () { b.disabled = false; }); }; });

      qa('[data-s]').forEach(function (i) { i.oninput = function () { st.site[i.getAttribute('data-s')] = i.value.trim(); keep(); }; });
      qa('input[name="wt-use"]').forEach(function (r) { r.onchange = function () { st.site.use = r.value; keep(); draw(); }; });
      var na = q('#wt-nadd'); if (na) na.onclick = function () { try { var t = C.addTank(st, q('#wt-np').value); S.tid = S.tid || t.id; keep(); S.say = ''; } catch (e) { S.say = e.message; } draw(); };
      var go = q('#wt-go'); if (go) go.onclick = function () { S.tab = 'm'; S.tid = S.tid || st.tanks[0].id; draw(); };
    }

    draw();
    return { state: function () { return st; }, go: function (t, ym, tid) { if (t) S.tab = t; if (ym) S.ym = ym; if (tid) S.tid = tid; S.say = ''; draw(); } };
  }

  var api = { mount: mount, CSS: CSS };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.WTUI = api;
})(this);
