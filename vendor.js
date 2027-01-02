/* 시설ERP 점검 업체 화면 (체험 화면의 업체 보기에서 씀)
 * · 이 화면은 vendorApi 하나만 부름. 받은 글은 모두 esc() 로 넣고, 누르는 곳은 data- 속성 + 이벤트 위임(인라인 처리기 없음)
 * · 여러 현장 목록은 이 기기 localStorage(sl:vlinks)에만 저장 — 바깥 화면에서만
 */
(function () {
  'use strict';
  var W = window, D = document, V = W.__VEND || {}, SL = W.__SL || null;
  var LK = 'sl:vlinks', CK = 'sl:vcache', CAP = 3;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lsg(k) { try { return JSON.parse(W.localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function lss(k, v) { try { if (v == null) W.localStorage.removeItem(k); else W.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function won(n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; }
  function ymd(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? m[1] + '. ' + (+m[2]) + '. ' + (+m[3]) + '.' : ''; }
  function days(a, b) { var x = /^(\d{4})-(\d{2})-(\d{2})/.exec(a || ''), y = /^(\d{4})-(\d{2})-(\d{2})/.exec(b || ''); if (!x || !y) return null; return Math.round((Date.UTC(+x[1], x[2] - 1, +x[3]) - Date.UTC(+y[1], y[2] - 1, +y[3])) / 864e5); }
  var IC = { back: 'M15 18l-6-6 6-6', plus: 'M12 5v14M5 12h14', up: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12', won: 'M4 6l3 12 5-9 5 9 3-12M3 11h18', check: 'M20 6 9 17l-5-5', list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01', x: 'M18 6 6 18M6 6l12 12', link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7', alert: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01', trash: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6' };
  function ic(n, s) { return '<svg width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + IC[n] + '"/></svg>'; }
  var CSS = ':root{--b:#0F766E;--bg:#F1F5F4;--card:#fff;--tx:#111827;--mu:#4F5966;--ln:#E2E8F0;--warn:#92400E;--warnbg:rgba(217,119,6,.12);--red:#B91C1C;--tint:rgba(15,118,110,.1)}' +
    '@media (prefers-color-scheme:dark){:root{--bg:#0B0F17;--card:#161B26;--tx:#E5E7EB;--mu:#9CA3AF;--ln:#2A3344;--warn:#FBBF24;--warnbg:rgba(251,191,36,.14);--red:#F87171;--tint:rgba(45,212,191,.14)}}' +
    '*{box-sizing:border-box}html,body{margin:0;background:var(--bg);color:var(--tx);font:14px/1.5 SisulSans,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;-webkit-font-smoothing:antialiased;word-break:keep-all}' +
    '#vd{max-width:640px;margin:0 auto;padding:0 16px calc(96px + env(safe-area-inset-bottom))}' +
    '.vh{position:sticky;top:0;z-index:5;background:var(--bg);padding:calc(12px + env(safe-area-inset-top)) 0 12px;display:flex;align-items:center;gap:8px}.vh .t{flex:1;min-width:0}.vh .t b{display:block;font-size:17px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vh .t span{font-size:var(--fs-cap,13px);color:var(--mu)}' +
    '.ib{min-width:44px;min-height:44px;border:1px solid var(--ln);border-radius:12px;background:var(--card);color:var(--tx);display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 12px;font:600 14px/1 inherit;font-family:inherit;cursor:pointer}' +
    '.ib.okb{border-color:var(--b);color:var(--c-pri-strong,#0B5D57)}@media (prefers-color-scheme:dark){.ib.okb{border-color:var(--c-pri-tx,#2DD4BF);color:var(--c-pri-tx,#5EEAD4)}}' +
    '.card{background:var(--card);border:1px solid var(--ln);border-radius:16px;padding:16px;margin-bottom:12px}.card>h2{font-size:15px;font-weight:700;margin:0 0 8px}' +
    '.title{font-size:21px;font-weight:700;line-height:1.35;margin:0}.sub{color:var(--mu);font-size:var(--fs-body,15px);margin-top:4px}.meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}' +
    '.pill{display:inline-flex;align-items:center;gap:4px;font-size:var(--fs-cap,13px);font-weight:600;padding:4px 10px;border-radius:999px;background:var(--tint);color:var(--c-pri-strong,#0B5D57)}@media (prefers-color-scheme:dark){.pill{color:var(--c-pri-tx,#5EEAD4)}}.pill.w{background:var(--warnbg);color:var(--warn)}.pill.x{background:rgba(220,38,38,.12);color:var(--red)}.pill.n{background:rgba(100,116,139,.14);color:var(--g-700,#3F4855)}@media (prefers-color-scheme:dark){.pill.n{color:var(--g-700,#CBD5E1)}}' +
    '.nums{display:flex;gap:8px;margin-top:12px}.nums div{flex:1;background:var(--bg);border-radius:12px;padding:12px 4px;text-align:center}.nums b{display:block;font-size:17px}.nums span{font-size:var(--fs-cap,13px);color:var(--mu)}' +
    '.it{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--ln);cursor:pointer;min-height:44px;width:100%;background:none;border-left:0;border-right:0;border-bottom:0;text-align:left;color:inherit;font:inherit}.it:first-of-type{border-top:0}' +
    '.no{flex:0 0 28px;height:28px;border-radius:8px;background:var(--bg);color:var(--mu);font-size:var(--fs-cap,13px);font-weight:700;display:flex;align-items:center;justify-content:center}.it .tx{flex:1;min-width:0}.it .lc{font-size:var(--fs-cap,13px);font-weight:600;color:var(--mu)}.it .tt{font-size:15px;line-height:1.45}.it .sd{font-size:var(--fs-cap,13px);color:var(--mu);margin-top:2px}' +
    '.acts{display:flex;flex-direction:column;gap:8px}.sec{width:100%;min-height:48px;border:1px solid var(--ln);border-radius:12px;background:var(--card);color:var(--tx);display:flex;align-items:center;gap:12px;padding:0 16px;font:600 15px/1.2 inherit;font-family:inherit;cursor:pointer;text-align:left}.sec svg{color:var(--b);flex:none}' +
    '.pri{width:100%;min-height:48px;border:0;border-radius:12px;background:var(--b);color:#fff;font:600 15px/1 inherit;font-family:inherit;cursor:pointer}.pri[disabled]{opacity:.55}' +
    '.ghost{min-height:44px;border:0;background:none;color:var(--mu);font:600 14px/1 inherit;font-family:inherit;text-decoration:underline;cursor:pointer;padding:0 8px}' +
    '.row2{display:flex;gap:8px;margin-top:12px}.row2>*{flex:1}' +
    '.cq{border:1px solid var(--warn);background:var(--warnbg);border-radius:12px;padding:12px;margin-top:8px}.cq b{display:block}.cq .r{font-size:var(--fs-body,15px);margin-top:4px}' +
    '.sb{display:flex;gap:8px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--ln)}.sb:first-of-type{border-top:0}.sb .tx{flex:1;min-width:0}.sb .k{font-size:var(--fs-cap,13px);color:var(--mu);font-weight:600}' +
    '.note{font-size:var(--fs-cap,13px);color:var(--mu);line-height:1.6;padding:8px 4px}.empty{text-align:center;color:var(--mu);padding:24px 8px}.empty b{display:block;color:var(--tx);font-size:15px;margin-bottom:4px}' +
    '.ov{position:fixed;inset:0;z-index:50;background:rgba(15,23,42,.45);display:flex;align-items:flex-end;justify-content:center}.sh{width:100%;max-width:640px;max-height:92vh;overflow:auto;background:var(--card);border-radius:20px 20px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom))}' +
    '.shh{display:flex;align-items:center;gap:8px;margin-bottom:8px}.shh b{flex:1;font-size:17px}.lb{display:block;font-size:var(--fs-cap,13px);font-weight:600;margin:12px 0 4px}.in{width:100%;min-height:44px;border:1px solid var(--ln);border-radius:12px;padding:10px 12px;font:15px/1.4 inherit;font-family:inherit;background:var(--card);color:var(--tx)}textarea.in{min-height:96px;resize:vertical}.hint{font-size:var(--fs-cap,13px);color:var(--mu);margin-top:4px}' +
    '.dt{position:relative;display:block}.dt input{color:transparent;cursor:pointer}.dt input::-webkit-datetime-edit{opacity:0}.dt input::-webkit-calendar-picker-indicator{opacity:0;position:absolute;inset:0;width:auto;height:auto}.dto{position:absolute;left:13px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--mu);font-size:15px}.dto.on{color:var(--tx)}' +
    '.err{color:var(--red);font-size:var(--fs-body,15px);margin-top:8px;min-height:1em}.files{font-size:var(--fs-cap,13px);color:var(--mu);margin-top:6px}' +
    '.toast{position:fixed;left:16px;right:16px;bottom:calc(24px + env(safe-area-inset-bottom));max-width:560px;margin:0 auto;z-index:60;background:#111827;color:#fff;border-radius:12px;padding:12px 16px;font-size:var(--fs-body,15px);display:none}' +
    '.sp{width:28px;height:28px;margin:40px auto;border:3px solid var(--tint);border-top-color:var(--b);border-radius:50%;animation:vsp .8s linear infinite}@keyframes vsp{to{transform:rotate(360deg)}}' +
    '.sk{height:16px;border-radius:8px;background:var(--ln);margin:8px 0;opacity:.6}.vl{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--ln);cursor:pointer;width:100%;background:none;border-left:0;border-right:0;border-bottom:0;color:inherit;font:inherit;text-align:left;min-height:56px}.vlw{display:flex;align-items:center;gap:8px;border-top:1px solid var(--ln)}.vlw:first-child{border-top:0}.vlw .vl{border-top:0;flex:1;min-width:0}.vrm{flex:none;color:var(--mu)}.vl .tx{flex:1;min-width:0}.vl b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vl .m{font-size:var(--fs-cap,13px);color:var(--mu)}';
  function css() { if (D.getElementById('vd-css')) return; var s = D.createElement('style'); s.id = 'vd-css'; s.textContent = (V.shell ? '@font-face{font-family:SisulSans;src:url(sisulsans.woff2) format("woff2");font-weight:400 700;font-display:swap}' : '') + CSS; D.head.appendChild(s); if (!D.querySelector('meta[name=viewport]')) { var m = D.createElement('meta'); m.name = 'viewport'; m.content = 'width=device-width,initial-scale=1'; D.head.appendChild(m); } }
  function root() { var r = D.getElementById('vd'); if (!r) { r = D.createElement('div'); r.id = 'vd'; D.body.appendChild(r); } return r; }
  var tT = null;
  function toast(t, ms) { var x = D.getElementById('vd-t'); if (!x) { x = D.createElement('div'); x.id = 'vd-t'; x.className = 'toast'; x.setAttribute('role', 'status'); D.body.appendChild(x); } x.textContent = t; x.style.display = 'block'; clearTimeout(tT); tT = setTimeout(function () { x.style.display = 'none'; }, ms || 2600); }
  // ----- 부르기 -----
  function call(a, p) {
    return new Promise(function (ok, bad) {
      try { W.google.script.run.withSuccessHandler(ok).withFailureHandler(function (e) { bad(new Error(String(e && e.message || e || '오류').replace(/^Error:\s*/, ''))); }).vendorApi(V.k, a, p || {}); }
      catch (e) { bad(new Error('연결하지 못했어요')); }
    });
  }
  function nice(e) { var m = String(e && e.message || e || ''); return /NetworkError|Failed to fetch|HTTP 0/.test(m) ? '인터넷 연결을 확인하고 다시 해 주세요' : m || '잠시 후 다시 해 주세요'; }
  // ----- 한 점검 화면 -----
  var S = { v: null };
  function recName(r) { return (r.cat || '소방') + ' 점검' + (r.kind ? ' · ' + r.kind + '점검' : ''); }
  function stPill(st) { var c = st === '조치 완료' ? '' : st === '오지적' ? 'n' : st === '조치 중' ? 'w' : 'n'; return '<span class="pill ' + c + '">' + esc(st || '미조치') + '</span>'; }
  function subPill(s) { var st = s.st; if (st === '확인 전') return '<span class="pill w">확인 전</span>'; if (st === '수락' || st === '정정됨') return '<span class="pill">' + esc(st) + '</span>'; if (st === '거절' || st === '정정 거절') return '<span class="pill x">' + esc(st) + '</span>'; return '<span class="pill n">' + esc(st || '') + '</span>'; }
  function head(v) {
    var h = '<header class="vh">';
    //  (12/21 회귀 대조) 현장 목록(#vendors)을 여는 길이 지워져 [목록]이 같은 화면만 다시 띄움 → 단추를 내지 않음
    if (false && V.shell && hasList()) h += '<button class="ib" data-a="list" aria-label="내 현장 목록">' + ic('back') + '</button>';
    h += '<div class="t"><b>' + esc(v ? v.site : V.site || '점검 업체 화면') + '</b><span>점검 업체 화면</span></div>';
    if (V.demo) h += '<button class="ib" data-a="dsite">현장 화면으로</button>';
    return h + '</header>';
  }
  function draw() {
    var v = S.v; if (!v) return;
    var r = v.rec, open = v.items.filter(function (x) { return x.st !== '조치 완료' && x.st !== '오지적'; }).length, pend = v.subs.filter(function (s) { return s.st === '확인 전'; }).length;
    var corr = v.subs.filter(function (s) { return s.kind === 'corrq' && s.st === '요청'; });
    var dl = days(v.exp, v.today), due = r.due ? days(r.due, v.today) : null;
    var h = head(v) + '<section class="card"><p class="title">' + esc(recName(r)) + '</p><div class="sub">' + esc([r.date ? ymd(r.date) + ' 점검' : '', r.company].filter(Boolean).join(' · ') || '점검 정보') + '</div><div class="meta">' +
      (r.due ? '<span class="pill ' + (due != null && due < 0 ? 'x' : due != null && due <= 7 ? 'w' : '') + '">이행 기한 ' + esc(ymd(r.due)) + '</span>' : '') +
      '<span class="pill ' + (dl != null && dl <= 3 ? 'w' : 'n') + '">링크 ' + (dl === 0 ? '오늘까지' : esc(ymd(v.exp)) + '까지') + '</span></div>' +
      '<div class="nums"><div><b>' + v.items.length + '</b><span>지적</span></div><div><b>' + open + '</b><span>남음</span></div><div><b>' + pend + '</b><span>확인 전</span></div></div></section>';
    if (corr.length) h += '<section class="card"><h2>정정 요청 ' + corr.length + '건</h2><div class="hint" style="margin-top:0">관리사무소가 이 지적이 잘못됐다고 봤어요. 동의하면 정정됨으로 바뀌어요.</div>' + corr.map(function (s) {
      var x = find(s.item) || {}; return '<div class="cq"><b>' + esc((x.no ? x.no + '번 · ' : '') + (x.loc ? x.loc + ' · ' : '') + (x.text || '')) + '</b><div class="r">사유: ' + esc(s.d.reason) + '</div><div class="row2"><button class="ib" data-a="corrno" data-id="' + esc(s.id) + '">거절</button><button class="ib okb" data-a="corrok" data-id="' + esc(s.id) + '">동의</button></div></div>';
    }).join('') + '</section>';
    h += '<section class="card"><h2>지적 사항</h2>' + (v.items.length ? v.items.map(function (x) {
      var mine = v.subs.filter(function (s) { return s.item === x.id && s.kind !== 'corrq'; }), last = mine[mine.length - 1];
      return '<button class="it" data-a="item" data-id="' + esc(x.id) + '"><span class="no">' + esc(x.no || '') + '</span><span class="tx">' + (x.loc ? '<span class="lc">' + esc(x.loc) + '</span><br>' : '') + '<span class="tt">' + esc(x.text) + '</span>' + (x.std ? '<span class="sd" style="display:block">' + esc(x.std) + '</span>' : '') + (last ? '<span class="sd" style="display:block">' + esc(KIND[last.kind] || '') + ' · ' + esc(last.st) + '</span>' : '') + '</span>' + stPill(x.st) + '</button>';
    }).join('') : '<div class="empty"><b>등록된 지적이 없어요</b>점검 결과를 올리거나 지적을 추가해 주세요.</div>') + '</section>';
    h += '<section class="acts"><button class="sec" data-a="add">' + ic('plus') + '지적 추가</button><button class="sec" data-a="file">' + ic('up') + '결과 파일 올리기</button><button class="sec" data-a="quote">' + ic('won') + '점검 전체 견적 넣기</button></section>';
    var mine = v.subs.filter(function (s) { return s.kind !== 'corrq'; }).slice().reverse();
    h += '<section class="card" style="margin-top:12px"><h2>내가 올린 것</h2>' + (mine.length ? mine.map(function (s) {
      var x = s.item ? find(s.item) : null, t = s.kind === 'find' ? s.d.text : s.kind === 'quote' ? won(s.d.amount) + (s.d.valid ? ' · ' + ymd(s.d.valid) + '까지' : '') : s.kind === 'done' ? (s.d.note || '사진 ' + s.d.n + '장') : s.kind === 'file' ? s.d.name : '';
      return '<div class="sb"><div class="tx"><div class="k">' + esc(KIND[s.kind] || '') + (x ? ' · ' + esc((x.no ? x.no + '번' : '지적')) : '') + ' · ' + esc(String(s.at || '').slice(5, 16)) + '</div><div>' + esc(t) + '</div>' + (s.ans ? '<div class="hint">답: ' + esc(s.ans) + '</div>' : '') + '</div>' + subPill(s) + '</div>';
    }).join('') : '<div class="empty" style="padding:12px 0">아직 없어요</div>') + '</section>';
    h += '<p class="note">관리사무소가 보낸 링크로 열었어요. 이 점검 말고 다른 자료는 보이지 않아요. 올린 것은 관리사무소가 확인한 뒤에 반영돼요.' + (V.shell && !V.demo ? ' <button class="ghost" data-a="save">' + (saved() ? '내 현장 목록에 저장됨' : '이 현장을 내 목록에 저장') + '</button>' : '') + '</p>';
    root().innerHTML = h;
  }
  var KIND = { find: '지적 추가', file: '결과 파일', quote: '견적', done: '조치 완료', corrq: '정정 요청', answer: '정정 답' };
  function find(id) { var L = (S.v && S.v.items) || []; for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  function load() {
    root().innerHTML = head(null) + '<section class="card"><div class="sk" style="width:60%;height:24px"></div><div class="sk" style="width:40%"></div><div class="sk"></div></section><section class="card"><div class="sk"></div><div class="sk"></div><div class="sk" style="width:70%"></div></section>';
    call('view', {}).then(function (v) { S.v = v; draw(); remember(v); }, function (e) { root().innerHTML = head(null) + '<section class="card"><div class="empty"><b>열 수 없어요</b>' + esc(nice(e)) + '</div><button class="pri" data-a="reload">다시 시도</button></section>'; });
  }
  // ----- 아래에서 올라오는 창 -----
  function sheet(title, body, okText, onOk) {
    var ov = D.createElement('div'); ov.className = 'ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', title);
    ov.innerHTML = '<div class="sh"><div class="shh"><b>' + esc(title) + '</b><button class="ib" data-x="1" aria-label="닫기">' + ic('x') + '</button></div>' + body + '<div class="err" role="alert"></div><button class="pri" data-ok="1">' + esc(okText) + '</button></div>';
    D.body.appendChild(ov);
    var close = function () { ov.remove(); };
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('[data-x]')) close(); });
    var bt = ov.querySelector('[data-ok]'), er = ov.querySelector('.err');
    bt.onclick = function () {
      er.textContent = ''; var r; try { r = onOk(ov); } catch (e) { er.textContent = e.message; return; }
      if (!r || !r.then) { close(); return; }
      bt.disabled = true; bt.textContent = '보내는 중';
      r.then(function (v) { if (v && v.rec) { S.v = v; draw(); } close(); }, function (e) { bt.disabled = false; bt.textContent = okText; er.textContent = nice(e); });
    };
    D.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); D.removeEventListener('keydown', k); } });
    var f = ov.querySelector('input,textarea'); if (f) setTimeout(function () { try { f.focus(); } catch (e) {} }, 50);
    return ov;
  }
  function fld(id, label, attrs, ta, hint) { return '<label class="lb" for="' + id + '">' + esc(label) + '</label>' + (ta ? '<textarea class="in" id="' + id + '" ' + (attrs || '') + '></textarea>' : '<input class="in" id="' + id + '" ' + (attrs || '') + '>') + (hint ? '<div class="hint">' + esc(hint) + '</div>' : ''); }
  // 날짜 칸: 브라우저 언어와 상관없이 '날짜 선택' · '2026. 12. 31.' 로 보이고, 누르면 기기 달력
  function dateFld(id, label) { return '<label class="lb" for="' + id + '">' + esc(label) + '</label><span class="dt"><input class="in" id="' + id + '" type="date"><span class="dto" aria-hidden="true">날짜 선택</span></span>'; }
  D.addEventListener('input', function (e) { var t = e.target; if (t && t.type === 'date' && t.nextElementSibling && t.nextElementSibling.className.indexOf('dto') >= 0) { t.nextElementSibling.textContent = t.value ? ymd(t.value) : '날짜 선택'; t.nextElementSibling.classList.toggle('on', !!t.value); } }, true);
  D.addEventListener('click', function (e) { var t = e.target; if (t && t.type === 'date') { try { t.showPicker && t.showPicker(); } catch (x) {} } }, true);
  var ACC = 'image/jpeg,image/png,image/webp,application/pdf,.pdf,.xlsx,.xls,.hwp,.hwpx,.doc,.docx';
  function fileFld(id, label, hint) { return '<label class="lb" for="' + id + '">' + esc(label) + '</label><input class="in" id="' + id + '" type="file" multiple accept="' + ACC + '" style="padding:8px"><div class="hint">' + esc(hint || '사진·PDF·엑셀·한글 · 한 번에 6개 · 파일 하나 10MB까지') + '</div><div class="files" id="' + id + '-n"></div>'; }
  function readFiles(inp) {
    var L = [].slice.call((inp && inp.files) || []); if (L.length > 6) return Promise.reject(new Error('파일은 한 번에 6개까지 올릴 수 있어요'));
    for (var i = 0; i < L.length; i++) { if (L[i].size > 10 * 1024 * 1024) return Promise.reject(new Error('파일이 너무 커요. 10MB까지 올릴 수 있어요 (' + L[i].name + ')')); if (!/\.(jpe?g|png|webp|heic|pdf|xlsx?|hwpx?|docx?)$/i.test(L[i].name)) return Promise.reject(new Error('올릴 수 없는 파일이에요 (' + L[i].name + ')')); }
    return Promise.all(L.map(function (f) { return new Promise(function (ok, bad) { var r = new FileReader(); r.onload = function () { ok({ name: f.name, mime: f.type || '', b64: String(r.result).split(',')[1] || '' }); }; r.onerror = function () { bad(new Error('파일을 읽지 못했어요')); }; r.readAsDataURL(f); }); }));
  }
  function val(ov, id) { var x = ov.querySelector('#' + id); return x ? String(x.value || '').trim() : ''; }
  function addFinding() {
    sheet('지적 추가', fld('vf-loc', '위치 (선택)', 'placeholder="예: B1 기계실" maxlength="60"') + fld('vf-text', '지적 내용', 'maxlength="1000"', true) + fld('vf-std', '관련 기준 (선택)', 'placeholder="예: NFTC 102 2.2.1" maxlength="200"') + '<div class="hint">관리사무소가 확인하면 지적 목록에 들어가요.</div>', '올리기', function (ov) {
      var t = val(ov, 'vf-text'); if (!t) throw new Error('지적 내용을 적어 주세요');
      return call('find', { loc: val(ov, 'vf-loc'), text: t, std: val(ov, 'vf-std') }).then(function (v) { toast('올렸어요. 관리사무소가 확인하면 반영돼요'); return v; });
    });
  }
  function upFile() {
    sheet('결과 파일 올리기', fileFld('vf-f', '파일') + '<div class="hint">점검 결과 보고서나 사진을 올려요. 관리사무소가 확인한 뒤에 반영돼요.</div>', '올리기', function (ov) {
      var inp = ov.querySelector('#vf-f'); if (!inp.files || !inp.files.length) throw new Error('파일을 골라 주세요');
      return readFiles(inp).then(function (fs) { return call('file', { files: fs }); }).then(function (v) { toast('올렸어요'); return v; });
    });
  }
  function quote(item) {
    var x = item ? find(item) : null;
    sheet(x ? (x.no ? x.no + '번 지적 견적' : '지적 견적') : '점검 전체 견적', (x ? '<div class="hint" style="margin-top:0">' + esc((x.loc ? x.loc + ' · ' : '') + x.text) + '</div>' : '') + fld('vq-a', '금액 (원)', 'inputmode="numeric" placeholder="예: 350000" maxlength="13"') + dateFld('vq-v', '견적 유효 기간') + fld('vq-m', '메모 (선택)', 'maxlength="300"', true) + fileFld('vq-f', '견적서 파일 (선택)'), '견적 보내기', function (ov) {
      var a = val(ov, 'vq-a').replace(/[^\d]/g, ''); if (!a || +a <= 0) throw new Error('견적 금액을 숫자로 적어 주세요');
      return readFiles(ov.querySelector('#vq-f')).then(function (fs) { return call('quote', { item: item || '', amount: a, valid: val(ov, 'vq-v'), memo: val(ov, 'vq-m'), files: fs }); }).then(function (v) { toast('견적을 보냈어요'); return v; });
    });
  }
  function done(item) {
    var x = find(item); if (!x) return;
    sheet((x.no ? x.no + '번 ' : '') + '조치 완료 알리기', '<div class="hint" style="margin-top:0">' + esc((x.loc ? x.loc + ' · ' : '') + x.text) + '</div>' + fld('vd-n', '조치 내용', 'maxlength="500" placeholder="예: 압력스위치 교체 후 작동 확인"', true) + fileFld('vd-f', '조치 후 사진', '사진·PDF · 한 번에 6개 · 파일 하나 10MB까지'), '조치 완료 보내기', function (ov) {
      var n = val(ov, 'vd-n'), inp = ov.querySelector('#vd-f'); if (!n && !(inp.files && inp.files.length)) throw new Error('조치 내용이나 사진을 넣어 주세요');
      return readFiles(inp).then(function (fs) { return call('done', { item: item, note: n, files: fs }); }).then(function (v) { toast('보냈어요. 관리사무소가 확인하면 완료로 바뀌어요'); return v; });
    });
  }
  function item(id) {
    var x = find(id); if (!x) return; var mine = S.v.subs.filter(function (s) { return s.item === id; });
    var body = '<div class="hint" style="margin-top:0">' + stPill(x.st) + '</div><p style="font-size:15px;margin:8px 0 0">' + esc((x.loc ? x.loc + ' · ' : '') + x.text) + '</p>' + (x.std ? '<div class="hint">' + esc(x.std) + '</div>' : '') +
      (mine.length ? '<div style="margin-top:12px">' + mine.map(function (s) { return '<div class="sb"><div class="tx"><div class="k">' + esc(KIND[s.kind] || '') + '</div><div>' + esc(s.kind === 'quote' ? won(s.d.amount) : s.kind === 'done' ? s.d.note : s.kind === 'corrq' ? s.d.reason : '') + '</div></div>' + subPill(s) + '</div>'; }).join('') + '</div>' : '') +
      '<div class="acts" style="margin-top:12px"><button class="sec" data-a="iq" data-id="' + esc(id) + '">' + ic('won') + '이 지적 견적 넣기</button></div>';
    var ov = sheet((x.no ? x.no + '번 ' : '') + '지적', body, x.st === '조치 완료' ? '닫기' : '조치 완료 알리기', function () { if (x.st !== '조치 완료') setTimeout(function () { done(id); }, 0); });
    ov.addEventListener('click', function (e) { var b = e.target.closest('[data-a=iq]'); if (b) { ov.remove(); quote(id); } });
  }
  function corr(sid, ok) {
    if (ok) { sheet('정정에 동의할까요', '<div class="hint" style="margin-top:0">동의하면 이 지적이 정정됨(오지적)으로 바뀌고 관리사무소에 알려져요.</div>', '동의하기', function () { return call('answer', { sid: sid, ok: true }).then(function (v) { toast('정정에 동의했어요'); return v; }); }); return; }
    sheet('정정 요청 거절', fld('vc-r', '거절하는 이유', 'maxlength="300" placeholder="예: 현장 확인 결과 기준 미달이 맞아요"', true), '거절 보내기', function (ov) { var r = val(ov, 'vc-r'); if (!r) throw new Error('거절하는 이유를 적어 주세요'); return call('answer', { sid: sid, ok: false, reason: r }).then(function (v) { toast('답을 보냈어요'); return v; }); });
  }
  // ----- 여러 현장 (이 기기에만) -----
  function links() { var L = lsg(LK); return Array.isArray(L) ? L.filter(function (x) { return x && x.u && /^v[0-9a-f]{32}$/.test(x.k); }) : []; }
  function hasList() { return links().length > 0; }
  function saved() { return V.u && links().some(function (x) { return x.u === V.u && x.k === V.k; }); }
  function remember(v) { if (!V.shell || V.demo || !V.u) return; var L = links(); for (var i = 0; i < L.length; i++) if (L[i].u === V.u && L[i].k === V.k) { L[i].name = v.site; L[i].rec = recName(v.rec); lss(LK, L); } }
  function saveThis() { if (!V.u) return; var L = links(); if (!L.some(function (x) { return x.u === V.u && x.k === V.k; })) { L.push({ u: V.u, k: V.k, name: S.v ? S.v.site : '', rec: S.v ? recName(S.v.rec) : '', at: Date.now() }); lss(LK, L.slice(-50)); } toast('이 기기의 내 현장 목록에 저장했어요'); draw(); }
  var ROW = null;
  function list() {
    var L = links(), C = lsg(CK) || {};
    var row = function (x, i) { return ROW(x, i, C); };
    ROW = function (x, i, C) {
      var c = C[x.k] || null, s = c && c.s;
      var m = s ? [s.open + '건 남음', s.corr ? '정정 요청 ' + s.corr : '', s.quotes ? '견적 답 대기 ' + s.quotes : '', s.near ? '가까운 기한 ' + ymd(s.near) : ''].filter(Boolean).join(' · ') : (c && c.e ? c.e : '불러오는 중');
      var warn = s && s.near && days(s.near, s.today) != null && days(s.near, s.today) <= 7;
      return '<div class="vlw"><button class="vl" data-a="vopen" data-i="' + i + '"><div class="tx"><b>' + esc((s && s.site) || x.name || '현장') + '</b><div class="m">' + esc((s ? recName(s.rec) + (s.rec.date ? ' ' + ymd(s.rec.date) : '') : x.rec || '')) + '</div><div class="m" data-m="' + i + '">' + esc(m) + '</div></div>' + (s && (s.corr || s.pending) ? '<span class="pill w">' + (s.corr ? '답할 것' : '확인 전') + '</span>' : warn ? '<span class="pill w">기한 가까움</span>' : '') + '</button><button class="ib vrm" data-a="vrm" data-i="' + i + '" aria-label="' + esc(((s && s.site) || x.name || '현장') + ' 목록에서 지우기') + '">' + ic('trash', 18) + '</button></div>';
    };
    root().innerHTML = '<header class="vh"><div class="t"><b>내 현장 목록</b><span>점검 업체 화면</span></div>' + (SL && SL.vsite ? '<button class="ib" data-a="home">처음 화면</button>' : '') + '</header>' +
      (L.length ? '<section class="card">' + L.map(row).join('') + '</section><div class="acts"><button class="sec" data-a="refresh">' + ic('list') + '다시 불러오기</button></div>' : '<section class="card"><div class="empty"><b>저장한 현장이 없어요</b>관리사무소가 보낸 업체 링크를 열고 ‘이 현장을 내 목록에 저장’을 누르면 여기에 모여요.</div></section>') +
      '<p class="note">링크는 이 기기에만 저장돼요. 서버나 다른 기기로 보내지 않아요. 링크가 끊기거나 기한이 지나면 그 현장은 열리지 않아요.</p>' +
      (L.length ? '<div style="display:flex;justify-content:center"><button class="ghost" data-a="clearall">모두 지우기</button></div>' : '');
    fan(L);
  }
  function fan(L) {   // 링크마다 요약 묻기: 동시에 3개까지, 받은 것은 이 기기에 저장(다음에 바로 보임)
    if (!SL || !SL.vpost) return; var C = lsg(CK) || {}, q = L.map(function (x, i) { return i; }), running = 0;
    var next = function () {
      while (running < CAP && q.length) {
        (function (i) {
          running++; var x = L[i];
          SL.vpost(x.u, x.k, 'sum', {}).then(function (s) { C[x.k] = { s: s, t: Date.now() }; }, function (e) { C[x.k] = Object.assign({}, C[x.k] || {}, { e: nice(e), t: Date.now() }); })
            .then(function () { running--; lss(CK, C); redrawRow(i, L, C); next(); });
        })(q.shift());
      }
    };
    next();
  }
  function redrawRow(i, L, C) { var w = D.querySelector('.vl[data-i="' + i + '"]'); if (!w || !w.parentNode) return; var tmp = D.createElement('div'); tmp.innerHTML = ROW(L[i], i, C); w.parentNode.replaceWith(tmp.firstChild); }
  function clearAll() { sheet('목록을 모두 지울까요', '<div class="hint" style="margin-top:0">이 기기에 저장한 업체 링크와 불러온 요약을 지워요. 링크 자체는 끊기지 않아요.</div>', '모두 지우기', function () { lss(LK, null); lss(CK, null); setTimeout(list, 0); }); }
  // ----- 누르기 (위임) -----
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-a]'); if (!b || b.closest('.ov')) return; var a = b.getAttribute('data-a'), id = b.getAttribute('data-id');
    if (a === 'item') item(id); else if (a === 'add') addFinding(); else if (a === 'file') upFile(); else if (a === 'quote') quote(''); else if (a === 'corrok') corr(id, true); else if (a === 'corrno') corr(id, false);
    else if (a === 'reload') load(); else if (a === 'save') saveThis(); else if (a === 'list') { if (SL && SL.vlist) SL.vlist(); }
    else if (a === 'dsite') { if (SL && SL.vsite) SL.vsite(); }
    else if (a === 'home') { if (SL && SL.vsite) SL.vsite(); }
    else if (a === 'vopen') { var x = links()[+b.getAttribute('data-i')]; if (x && SL && SL.vopen) SL.vopen(x.u, x.k); }
    else if (a === 'refresh') list(); else if (a === 'clearall') clearAll();
    else if (a === 'vrm') { var L = links(), j = +b.getAttribute('data-i'), x = L[j]; if (!x) return; sheet('목록에서 지울까요', '<div class="hint" style="margin-top:0">' + esc(x.name || '이 현장') + ' 링크를 이 기기 목록에서 지워요. 링크 자체는 끊기지 않아요.</div>', '지우기', function () { var C = lsg(CK) || {}; delete C[x.k]; lss(CK, C); L.splice(j, 1); lss(LK, L); setTimeout(list, 0); }); }
  });
  function start() { css(); D.title = V.list ? '내 현장 목록 · 시설ERP' : (V.site ? V.site + ' 점검 업체 화면' : '점검 업체 화면'); if (V.list) list(); else load(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
