
var TEL = { own: null, man: null, pn: null, okOwn: 0, okMan: 0, failOwn: 0, failMan: 0, canEdit: false, q: '', open: { '비상': true, '상급자': true }, view: [] };
var TEL_G = ['비상', '상급자', '직원', '관리자', '승강기', '소방', '전기·설비', '그 밖 업체'], TEL_P = { '상급자': 1, '직원': 1, '관리자': 1 };
var TEL_RE = /(\d{2,4}-?\d{3,4}-?\d{4}|1\d{3}-\d{4}|\b1\d{2}\b)/g;
function telE(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function telNum(s) { return String(s || '').replace(/[^\d+]/g, ''); }
function telKind(x) {
  x = x || {};
  if (x.pk) return x.pk;
  if (x.src === '비상') return '비상';
  var c = x.cats || [], s = String(x.name || '') + ' ' + String(x.who || '');
  if (/비상|긴급|고장|신고|119|24시|당직/.test(s)) return '비상';
  var has = function (a) { return a.some(function (k) { return c.indexOf(k) >= 0; }); };
  if (has(['승강기'])) return '승강기';
  if (has(['소방점검', '소방용품'])) return '소방';
  if (has(['전기', '전기자재', '기계설비', '배관·설비자재'])) return '전기·설비';
  if (!c.length) {
    var n = String(x.name || '');
    if (/승강기|엘리베이터/.test(n)) return '승강기';
    if (/소방/.test(n)) return '소방';
    if (/전기|설비|기계|배관|보일러/.test(n)) return '전기·설비';
  }
  return '그 밖 업체';
}
function telRows(own, man, pn) {
  var out = [], seen = {};
  var add = function (r) {
    var d = telNum(r.tel);
    if (d) { if (seen[d]) return; seen[d] = 1; }
    r.num = d; r.kind = telKind(r); out.push(r);
  };
  (man || []).forEach(function (m) {
    if (!m) return;
    var t = String(m.call || ''), hit = t.match(TEL_RE) || [];
    var rest = t.replace(TEL_RE, ' ').replace(/\s+/g, ' ').trim();
    hit.forEach(function (n) { add({ src: '비상', name: String(m.sit || '비상') + (m.sub ? ' · ' + m.sub : ''), who: rest, tel: n, cats: [] }); });
  });
  if (pn) {   // 사람 번호: 내 상급자 → 직원 → 관리자 (나는 빼고, 번호가 있는 사람만)
    if (pn.myBoss && pn.myBoss.tel) add({ src: '사람', name: pn.myBoss.name, who: '내 상급자' + (pn.myBoss.role ? ' · ' + pn.myBoss.role : ''), tel: pn.myBoss.tel, cats: [], pk: '상급자' });
    (pn.list || []).forEach(function (m) { if (!m || !m.tel || m.name === pn.me) return; add({ src: '사람', name: m.name, who: m.role || '', tel: m.tel, cats: [], pk: /^(소유자|관리자)$/.test(m.role || '') ? '관리자' : '직원' }); });
  }
  (own || []).forEach(function (o) {
    if (!o || o.src !== '계약') return;
    add({ src: '계약', name: String(o.name || ''), who: String(o.who || ''), tel: String(o.tel || ''), cats: o.cats || [] });
  });
  return out;
}
function telPc() {
  try { if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return false; } catch (e) {}
  return (window.innerWidth || 0) >= 1024;
}
function telTour() { try { return !!(sessionStorage.getItem('sl:look') || sessionStorage.getItem('sl:cdtour')); } catch (e) { return false; } }
function telToast(h) { try { if (typeof toast === 'function') toast(h); } catch (e) {} }
function telKey() { var s = String(typeof K !== 'undefined' ? K : ''), h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 'h' + h; }
function telApi(a, p, ok, ng, alt) {
  var no = function () { if (alt || a !== 'datLv') return ng(); telApi(a, p, ok, ng, 1); };
  try {
    google.script.run.withSuccessHandler(function (r) {
      if (r && r.ok === false) return no();
      if (r && r.ok === true && r.r) r = r.r;
      if (!alt && a === 'datLv' && !(r && Array.isArray(r.own))) return no();
      ok(r || {});
    }).withFailureHandler(function () { no(); })[alt ? 'appApi' : 'teamApi'](K, a, p);
  } catch (e) { ng(); }
}
function telCss() {
  if (document.getElementById('tel-css')) return;
  var st = document.createElement('style'); st.id = 'tel-css';
  st.textContent = 'html[data-sltel] #ui-slow{display:none!important}.tel-bx{max-width:640px;margin:0 auto}' +
    '#ph-ov .ph-bx.tel-bx{display:flex;flex-direction:column;box-sizing:border-box;max-height:calc(100vh - 16px);max-height:min(92vh,calc(100vh - 16px));max-height:min(92dvh,calc(100dvh - 16px));overflow:hidden;padding-bottom:calc(12px + env(safe-area-inset-bottom))}' +
    '.tel-bx .tel-sh{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}.tel-bx .tel-hd,.tel-bx #tel-qb{flex:0 0 auto}' +
    '.tel-bx>.x-btn{display:none!important}' +   /* (22d) 화면 공통이 붙이는 닫기(phClose)와 전화 창 ✕(telClose)가 두 겹으로 어긋나 보이던 것 — 전화 창 것만 둠(닫을 때 메뉴 강조·초점 되돌리기) */
    '.tel-bx .tel-sc{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}' +   /* (22d) 목록과 아래 안내가 한 덩어리로 스크롤 — 옛: #tel-body 만 스크롤, #tel-ft 붙박이 */
    '.tel-hd{display:flex;align-items:center;gap:8px;margin:0 0 10px}.tel-hd b{flex:1;font-size:18px}' +
    '.tel-x{min-width:44px;min-height:44px;border:0;background:transparent;font-size:20px;color:inherit;cursor:pointer}' +
    '.tel-q{width:100%;box-sizing:border-box;min-height:44px;padding:8px 12px;margin:0 0 10px;border:1px solid var(--ln,#e5e7eb);border-radius:12px;font-size:16px;background:var(--card,#fff);color:var(--tx,#111827)}' +
    '.tel-g{border:1px solid var(--ln,#e5e7eb);border-radius:14px;margin:0 0 8px;overflow:hidden;background:var(--card,#fff)}' +
    '.tel-gh{display:flex;width:100%;align-items:center;gap:8px;min-height:48px;padding:0 14px;border:0;background:transparent;color:var(--tx,#111827);font-size:16px;font-weight:600;text-align:left;cursor:pointer}' +
    '.tel-gh span{flex:1}.tel-gh i{font-style:normal;font-weight:400;font-size:13px;color:var(--mu,#6b7280)}.tel-gh[disabled]{cursor:default;opacity:.6}' +
    '.tel-r{display:flex;align-items:center;gap:10px;padding:10px 14px;border-top:1px solid var(--ln,#e5e7eb)}' +
    '.tel-t{flex:1;min-width:0}.tel-t b{display:block;font-size:15px;overflow-wrap:anywhere}.tel-t span{display:block;font-size:13px;color:var(--mu,#6b7280);overflow-wrap:anywhere}' +
    '.tel-t em{display:block;font-style:normal;font-size:18px;font-weight:600;letter-spacing:.3px;margin-top:2px}' +
    '.tel-no .tel-t em{font-size:14px;font-weight:400;color:var(--mu,#6b7280)}.tel-no{opacity:.6}' +
    '.tel-call,.tel-cp{display:inline-flex;align-items:center;justify-content:center;min-width:64px;min-height:48px;padding:0 14px;border-radius:12px;font-size:16px;font-weight:600;text-decoration:none;box-sizing:border-box;cursor:pointer}' +
    '.tel-call{background:var(--b,#0d9488);color:#fff;border:0}.tel-cp{background:transparent;color:var(--tx,#111827);border:1px solid var(--ln,#e5e7eb)}' +
    '.tel-cp.s{min-width:44px;min-height:44px;padding:0 10px;font-size:13px;font-weight:400}' +
    '.tel-ft{margin:12px 0 4px;font-size:13px;color:var(--mu,#6b7280);line-height:1.5}.tel-ft button{min-height:44px;margin:6px 6px 0 0;padding:0 14px;border-radius:12px;border:1px solid var(--ln,#e5e7eb);background:var(--card,#fff);color:var(--tx,#111827);font-size:14px;cursor:pointer}' +
    '.tel-em{padding:18px 8px;text-align:center;color:var(--mu,#6b7280);line-height:1.6}' +
    '.tel-me{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-size:15px;color:var(--tx,#111827)}.tel-me span{flex:1}.tel-me button{margin:0!important}' +
    '.tel-l{display:block;font-size:14px;font-weight:700;color:var(--tx,#111827);margin:8px 0 4px}.tel-ft .tel-pri,.tel-mg .tel-pri{background:var(--b,#0d9488)!important;color:#fff!important;border:0!important;width:auto}' +
    '.tel-mh{display:flex;align-items:center;gap:8px;margin:0 0 10px}.tel-mh b{font-size:16px}.tel-bk{min-height:44px;padding:0 12px;border:1px solid var(--ln,#e5e7eb);border-radius:12px;background:var(--card,#fff);color:var(--tx,#111827);font-size:15px;cursor:pointer}' +
    '.tel-pe{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;margin:0 0 10px;border:1px solid var(--ln,#e5e7eb);border-radius:14px;background:var(--card,#fff);font-size:14px;line-height:1.5;color:var(--mu,#6b7280)}.tel-pe b{color:var(--tx,#111827);font-size:15px}.tel-pe input{width:22px;height:22px;margin-top:2px;flex:none}';
  document.head.appendChild(st);
}
function telOpen() {
  telCss();
  TEL.q = ''; TEL.failOwn = 0; TEL.failMan = 0; TEL.slow = 0;
  try { var ae = document.activeElement; TEL.back = ae && ae !== document.body ? ae : null; } catch (e) { TEL.back = null; }
  try {
    var c = JSON.parse(localStorage.getItem('sl:telc') || 'null');
    if (c && c.h === telKey() && TEL.own == null && TEL.man == null) { TEL.own = c.own || []; TEL.man = c.man || []; TEL.canEdit = !!c.ce; }
  } catch (e) {}
  telShow();
  telLoad();
}
function telLoad() {
  TEL.wait = 2; TEL.slow = 0; clearTimeout(TEL.st);
  telBody();   // 기억으로 그린 줄 아래 '새 번호를 받는 중' 한 줄
  TEL.st = setTimeout(function () { if (TEL.wait > 0) { TEL.slow = 1; telBody(); } }, 10000);
  var fin = function () { if (TEL.wait > 0) TEL.wait--; if (!TEL.wait) clearTimeout(TEL.st); telSave(); telBody(); };
  telApi('datLv', { cat: '' }, function (r) { TEL.own = Array.isArray(r.own) ? r.own : []; TEL.canEdit = !!r.canEdit; TEL.okOwn = 1; fin(); }, function () { TEL.failOwn = 1; if (TEL.own == null) TEL.own = []; fin(); });
  telApi('emList', {}, function (r) { TEL.man = Array.isArray(r.man) ? r.man : []; TEL.okMan = 1; fin(); }, function () { TEL.failMan = 1; if (TEL.man == null) TEL.man = []; fin(); });
  telApi('pnList', {}, function (r) { TEL.pn = r && Array.isArray(r.list) ? r : null; telBody(); }, function () { TEL.pn = null; });   // 예전 서버면 사람 번호 칸 없이
}
function telRe() { TEL.failOwn = 0; TEL.failMan = 0; telBody(); telLoad(); }
function telSave() {
  if (!TEL.okOwn && !TEL.okMan) return;
  try { localStorage.setItem('sl:telc', JSON.stringify({ h: telKey(), own: TEL.own || [], man: TEL.man || [], ce: TEL.canEdit ? 1 : 0, at: Date.now() })); } catch (e) {}
}
function telShow() {
  telCss();   // (다음 판 12/25) 모양 글을 먼저 — 다른 길로 바로 열어도 닫기 하나·머리 줄 모양 그대로
  var h = '<div class="tel-sh"><div class="tel-hd"><b>📞 전화</b><button type="button" class="tel-x" aria-label="닫기" onclick="telClose()">✕</button></div>' +
    '<div id="tel-qb"></div><div class="tel-sc"><div id="tel-body"></div><div id="tel-ft" class="tel-ft"></div></div></div>';   // (22d) 아래 안내·단추도 목록 끝에서 같이 스크롤(번호 목록을 좁히지 않게)
  if (typeof phSheet === 'function') phSheet(h); else if (typeof mOpen === 'function') mOpen(h);
  try { var o = document.getElementById('ph-ov'), bx = o && o.querySelector('.ph-bx'); if (bx) bx.classList.add('tel-bx'); if (o) o.onclick = function (e) { if (e.target === o) telClose(); }; } catch (e) {}
  telBody();
  telOn();
  try { var x = document.querySelector('.tel-sh'); if (x) { x.setAttribute('tabindex', '-1'); x.style.outline = 'none'; x.focus(); } } catch (e) {}   // (22d) 창에 초점 — 닫기 단추 테두리는 키보드로 옮길 때만
}
function telKeyDn(e) { if ((e.key === 'Escape' || e.key === 'Esc') && document.querySelector('.tel-sh')) { e.preventDefault(); e.stopPropagation(); telClose(); } }
function telSig() { try { window.dispatchEvent(new Event('sl:tel')); } catch (e) {} }
function telOn() {
  try { document.documentElement.setAttribute('data-sltel', '1'); } catch (e) {}
  if (!TEL.on) {
    TEL.on = 1;
    document.addEventListener('keydown', telKeyDn, true);
    try { if (window.MutationObserver) { TEL.mo = new MutationObserver(function () { if (!document.querySelector('.tel-sh')) telOff(); }); TEL.mo.observe(document.body, { childList: true, subtree: true }); } } catch (e) {}
  }
  telSig();
}
function telOff() {
  if (!TEL.on) return;
  TEL.on = 0; clearTimeout(TEL.st);
  document.removeEventListener('keydown', telKeyDn, true);
  try { if (TEL.mo) TEL.mo.disconnect(); } catch (e) {} TEL.mo = null;
  try { document.documentElement.removeAttribute('data-sltel'); } catch (e) {}
  telSig();
  var b = TEL.back; TEL.back = null;
  try { if (b && document.contains(b) && b.focus && !document.querySelector('#ph-ov,#modal[style*="flex"]')) b.focus(); } catch (e) {}
}
function telClose() { TEL.mng = 0; if (typeof phClose === 'function') phClose(); else if (typeof mClose === 'function') mClose(); telOff(); }
function telBody() {
  var b = document.getElementById('tel-body'); if (!b) return;
  var qb = document.getElementById('tel-qb'), ft = document.getElementById('tel-ft');
  if (TEL.own == null && TEL.man == null) {
    b.innerHTML = TEL.slow ? '<div class="tel-em">번호를 받는 데 시간이 걸려요.<br>인터넷이 느리거나 서버가 바빠요.<br><button type="button" class="tel-cp" style="margin-top:10px" onclick="telRe()">다시 받기</button></div>' : '<div class="tel-em">번호를 받는 중이에요</div>';
    if (ft) ft.innerHTML = ''; return;
  }
  if (TEL.mng) { telMngDraw(); return; }
  var all = telRows(TEL.own, TEL.man, TEL.pn), pc = telPc();
  if (qb && !document.getElementById('tel-q')) qb.innerHTML = all.length > 10 ? '<input id="tel-q" class="tel-q" type="search" placeholder="이름·분야·번호로 찾기" aria-label="전화번호 찾기" oninput="telFind(this.value)">' : '';
  if (qb && all.length <= 10) qb.innerHTML = '';
  var q = String(TEL.q || '').trim().toLowerCase(), qd = telNum(q);
  var rows = !q ? all : all.filter(function (r) {
    var s = (r.name + ' ' + r.who + ' ' + r.kind + ' ' + (r.cats || []).join(' ')).toLowerCase();
    return s.indexOf(q) >= 0 || (qd.length >= 2 && r.num.indexOf(qd) >= 0);
  });
  TEL.view = rows;
  if (!all.length) {
    b.innerHTML = '<div class="tel-em">아직 등록된 번호가 없어요.<br>관리자가 업체 연락처에 번호를 넣으면 여기 보여요.</div>';
  } else if (!rows.length) {
    b.innerHTML = '<div class="tel-em">찾는 번호가 없어요</div>';
  } else {
    b.innerHTML = TEL_G.map(function (g, gi) {
      var list = [];
      rows.forEach(function (r, i) { if (r.kind === g) list.push(i); });
      if (!list.length && TEL_P[g]) return '';   // 사람 묶음은 보이는 번호가 있을 때만
      var open = list.length && (q || TEL.open[g]);
      var head = '<button type="button" class="tel-gh" onclick="telTog(' + gi + ')"' + (list.length ? ' aria-expanded="' + (open ? 'true' : 'false') + '"' : ' disabled') + '><span>' + telE(g) + '</span><i>' + (list.length ? list.length + '곳' : '비어 있음') + '</i>' + (list.length ? '<i aria-hidden="true">' + (open ? '▲' : '▼') + '</i>' : '') + '</button>';
      return '<div class="tel-g" data-g="' + telE(g) + '">' + head + (open ? list.map(function (i) { return telRow(rows[i], i, pc); }).join('') : '') + '</div>';
    }).join('');
  }
  if (ft) {
    var f = '';
    if (TEL.failOwn && TEL.failMan) f += '<div>지금은 번호를 새로 받지 못했어요. 인터넷을 확인하고 다시 열어 주세요.</div>';
    else if (TEL.wait > 0 && all.length) f += '<div>지난번 받은 번호예요 · 새 번호를 받는 중이에요</div>';
    if (TEL.canEdit) f += '<div>번호는 관리자 쪽 업체 연락처에서 고쳐요. 업체 이름에 \'고장신고\'·\'비상\'을 넣으면 비상 칸 맨 위에 보여요.</div>' + (telAdmOk() ? '<button type="button" onclick="telAdm()">업체 연락처 열기</button>' : '');
    if (TEL.pn) {
      var mine = (TEL.pn.list || []).filter(function (m) { return m.name === TEL.pn.me; })[0] || {};
      f += '<div class="tel-me"><span>내 번호 <b>' + telE(mine.tel || '아직 없음') + '</b></span><button type="button" onclick="telMeEdit()">' + (mine.tel ? '바꾸기' : '넣기') + '</button></div>';
      f += '<div>' + (TEL.pn.admin ? '직원 번호는 본인이나 관리자가 넣어요.' : (TEL.pn.peer ? '직원 번호는 본인이 넣은 것만 보여요.' : '내 번호와 내 상급자 번호가 보여요. 직원끼리 번호 보기는 관리자가 켜요.')) + '</div>';
      if (TEL.pn.admin) f += '<button type="button" onclick="telMngOpen()">직원 번호 · 상급자 정하기</button>';
    }
    if (typeof cardOpen === 'function') f += '<button type="button" onclick="telCard()">명함첩 전체 보기</button>';
    ft.innerHTML = f;
  }
}
function telRow(r, i, pc) {
  var t = '<div class="tel-t"><b>' + telE(r.name || '(이름 없음)') + '</b>' + (r.who ? '<span>' + telE(r.who) + '</span>' : '') + '<em>' + (r.num ? telE(r.tel) : '번호 없음') + '</em></div>';
  if (!r.num) return '<div class="tel-r tel-no">' + t + '</div>';
  var call = '<a class="tel-call" href="tel:' + telE(r.num) + '" aria-label="' + telE(r.name) + ' 전화 걸기">전화</a>';
  var cp = function (s) { return '<button type="button" class="tel-cp' + (s ? ' s' : '') + '" onclick="telCopy(' + i + ')" aria-label="' + telE(r.name) + ' 번호 복사">복사</button>'; };
  return '<div class="tel-r">' + t + (pc ? cp(false) : call + cp(true)) + '</div>';
}
function telTog(gi) { var g = TEL_G[gi]; if (!g || TEL.q) return; TEL.open[g] = !TEL.open[g]; telBody(); }
function telFind(v) { TEL.q = String(v || ''); telBody(); }
function telCopy(i) {
  var r = TEL.view[i]; if (!r || !r.num) return;
  var s = String(r.tel || r.num);
  var done = function () { telToast('복사했어요'); };
  var fb = function () {
    var ok = false;
    try {
      var t = document.createElement('textarea'); t.value = s; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); ok = !!(document.execCommand && document.execCommand('copy')); t.remove();
    } catch (e) { ok = false; }
    if (ok) done(); else telToast('복사하지 못했어요. 번호를 길게 눌러 복사해 주세요');
  };
  try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(s).then(done, fb); return; } } catch (e) {}
  fb();
}
function telAdmOk() {
  var d = document.getElementById('sl-demo');
  return (telTour() && !!(d && d.querySelector('button.v'))) || typeof uniHome === 'function' || !!document.getElementById('uni-own');
}
function telAdm() {
  try { sessionStorage.setItem('sl:sxgo', JSON.stringify({ s: 'admin', p: 'ven', t: Date.now() })); } catch (e) {}
  telClose();
  var d = document.getElementById('sl-demo'), v = d && d.querySelector('button.v');
  if (telTour() && v) { v.click(); return; }
  if (typeof uniHome === 'function') { uniHome(); return; }
  var u = document.getElementById('uni-own'); if (u) u.click();
}
function telCard() { telClose(); try { cardOpen(); } catch (e) {} }
function telPnSave(p, msg) {
  var bt = document.querySelectorAll('.tel-sh button'); [].forEach.call(bt, function (b) { b.disabled = true; });
  telApi('pnSet', p, function (r) { if (r && Array.isArray(r.list)) TEL.pn = r; telToast(msg || '저장했어요'); telBody(); [].forEach.call(document.querySelectorAll('.tel-sh button'), function (b) { b.disabled = false; }); },
    function () { [].forEach.call(document.querySelectorAll('.tel-sh button'), function (b) { b.disabled = false; }); telErr('pnSet', p); });
}
function telErr(a, p) {   // 서버가 막은 까닭(번호 모양 등)을 그대로 보여 줌
  try { google.script.run.withSuccessHandler(function (r) { telToast(r && r.error ? r.error : '저장하지 못했어요'); }).withFailureHandler(function (e) { telToast(String(e && e.message || '저장하지 못했어요').replace(/^Error:\s*/, '')); }).teamApi(K, a, p); } catch (e) { telToast('저장하지 못했어요'); }
}
function telMeEdit() {
  var ft = document.getElementById('tel-ft'); if (!ft || !TEL.pn) return;
  var mine = (TEL.pn.list || []).filter(function (m) { return m.name === TEL.pn.me; })[0] || {};
  ft.innerHTML = '<label class="tel-l" for="tel-mi">내 전화번호</label><input id="tel-mi" class="tel-q" inputmode="tel" autocomplete="tel" placeholder="예: 010-0000-0000" value="' + telE(mine.tel || '') + '">' +
    '<div>' + (TEL.pn.peer ? '팀 사람들이 볼 수 있어요.' : '관리자와 내 담당 직원만 볼 수 있어요.') + ' 비우고 저장하면 지워져요.</div><button type="button" class="tel-pri" onclick="telPnSave({ tel: document.getElementById(\'tel-mi\').value }, \'내 번호를 저장했어요\')">저장</button><button type="button" onclick="telBody()">취소</button>';
  try { document.getElementById('tel-mi').focus(); } catch (e) {}
}
function telMngOpen() { TEL.mng = 1; TEL.q = ''; var qb = document.getElementById('tel-qb'); if (qb) qb.innerHTML = ''; telBody(); }
function telMngClose() { TEL.mng = 0; telBody(); }
function telMngDraw() {
  var b = document.getElementById('tel-body'), ft = document.getElementById('tel-ft'), P = TEL.pn; if (!b || !P) return;
  var L = P.list || [], opt = function (sel, me) { return '<option value="">상급자 없음</option>' + L.filter(function (m) { return m.name !== me; }).map(function (m) { return '<option value="' + telE(m.name) + '"' + (m.name === sel ? ' selected' : '') + '>' + telE(m.name) + (m.role ? ' (' + telE(m.role) + ')' : '') + '</option>'; }).join(''); };
  b.innerHTML = '<div class="tel-mh"><button type="button" class="tel-bk" onclick="telMngClose()">← 전화 목록</button><b>직원 번호 · 상급자</b></div>' +
    '<label class="tel-pe"><input type="checkbox" id="tel-peer"' + (P.peer ? ' checked' : '') + ' onchange="telPeer(this.checked)"> <span><b>직원끼리 번호 보기</b><br>끄면 직원은 자기 번호와 자기 상급자 번호만 봐요. 관리자는 늘 다 봐요.</span></label>' +
    L.map(function (m, i) {
      return '<div class="tel-g tel-mg"><div class="tel-t" style="padding:12px 14px 0"><b>' + telE(m.name) + '</b><span>' + telE(m.role || '') + '</span></div><div style="padding:8px 14px 12px">' +
        '<label class="tel-l" for="tel-n' + i + '">전화번호</label><input id="tel-n' + i + '" class="tel-q" inputmode="tel" placeholder="비어 있음" value="' + telE(m.tel || '') + '">' +
        '<label class="tel-l" for="tel-b' + i + '">상급자 (도움 요청이 가는 사람)</label><select id="tel-b' + i + '" class="tel-q">' + opt(m.boss || '', m.name) + '</select>' +
        '<button type="button" class="tel-pri" onclick="telMngSave(' + i + ')">' + telE(m.name) + ' 저장</button></div></div>';
    }).join('');
  if (ft) ft.innerHTML = '<div>상급자를 정하면 그 직원의 도움 요청이 상급자에게 가고, 상급자 전화 단추가 보여요. 정하지 않으면 관리자에게 가요.</div>';
}
function telMngSave(i) { var m = (TEL.pn.list || [])[i]; if (!m) return; telPnSave({ name: m.name, tel: document.getElementById('tel-n' + i).value, boss: document.getElementById('tel-b' + i).value }, m.name + ' 저장했어요'); }
function telPeer(on) { telApi('pnPeer', { on: !!on }, function (r) { if (r && Array.isArray(r.list)) TEL.pn = r; telToast(on ? '직원끼리 번호가 보여요' : '직원끼리 번호를 가렸어요'); telBody(); }, function () { telErr('pnPeer', { on: !!on }); }); }

;__lzDone("tel");