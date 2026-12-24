
function fxCss() {
  if (document.getElementById('fx-css')) return; var s = document.createElement('style'); s.id = 'fx-css';
  s.textContent = '.fx-h{font-size:20px;font-weight:800;color:var(--tx);margin:2px 0 4px}.fx-s{font-size:13.5px;color:var(--mu,#6B7280);line-height:1.5}' +
    '.fx-cta{width:100%;min-height:48px!important;border-radius:12px!important;background:#0F766E!important;color:#fff!important;border:0!important;font-weight:700!important;font-size:15px!important;margin-top:14px}' +
    '.fx-sec{width:100%;min-height:44px!important;border-radius:12px!important;background:var(--card)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;font-weight:600!important;box-shadow:none!important;display:flex!important;align-items:center;gap:10px;justify-content:flex-start!important;padding:0 14px!important;margin-top:8px}' +
    '.fx-sec svg{color:#0F766E;flex:none}.fx-link{background:none!important;border:0!important;color:var(--mu,#6B7280)!important;text-decoration:underline;min-height:44px!important;font-size:13px!important;box-shadow:none!important;padding:0 6px!important}' +
    '.fx-rec{display:flex;gap:12px;align-items:center;padding:14px;border:1px solid var(--ln);border-radius:14px;background:var(--card);margin-top:8px;cursor:pointer;min-height:44px}' +
    '.fx-rec b{font-size:15px;color:var(--tx)}.fx-num{flex:0 0 46px;text-align:center}.fx-num b{display:block;font-size:20px;color:#0F766E}.fx-num span{font-size:11px;color:var(--mu,#6B7280)}' +
    '.fx-d{display:inline-block;font-size:12px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(15,118,110,.1);color:#0F766E;margin-left:4px}.fx-d.w{background:rgba(217,119,6,.14);color:#B45309}.fx-d.x{background:rgba(220,38,38,.12);color:#B91C1C}' +
    '.fx-st{display:inline-block;font-size:12px;font-weight:700;padding:3px 9px;border-radius:999px;white-space:nowrap}.fx-st.s0{background:rgba(71,85,105,.12);color:#334155}.fx-st.s1{background:rgba(217,119,6,.14);color:#B45309}.fx-st.s2{background:rgba(22,163,74,.12);color:#15803D}.fx-st.s3{background:rgba(100,116,139,.15);color:var(--mu,#475569)}' +
    '.fx-it{display:flex;gap:10px;align-items:flex-start;padding:12px 2px;border-top:1px solid var(--ln);cursor:pointer;min-height:44px}.fx-it:first-child{border-top:0}.fx-no{flex:0 0 26px;height:26px;border-radius:8px;background:var(--bg);color:var(--mu,#6B7280);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}' +
    '.fx-it .tx{flex:1;min-width:0}.fx-it .lc{font-size:12.5px;font-weight:700;color:var(--mu,#6B7280)}.fx-it .t{font-size:14.5px;color:var(--tx);line-height:1.45;word-break:keep-all}.fx-it .sd{font-size:12px;color:var(--mu,#6B7280);margin-top:2px}' +
    '.fx-row{display:flex;gap:6px;margin:12px 0 4px}.fx-row div{flex:1;border-radius:12px;background:var(--bg);padding:10px 4px;text-align:center}.fx-row b{display:block;font-size:18px;color:var(--tx)}.fx-row span{font-size:11.5px;color:var(--mu,#6B7280)}' +
    '.fx-ch{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 2px}.fx-ch button{min-height:36px!important;padding:0 12px!important;border-radius:999px!important;border:1px solid var(--ln)!important;background:var(--card)!important;color:var(--tx)!important;font-weight:600!important;font-size:13px!important;box-shadow:none!important}.fx-ch button.on{background:#0F766E!important;border-color:#0F766E!important;color:#fff!important}' +
    '.fx-l{display:block;font-size:13px;font-weight:600;color:var(--mu,#6B7280);margin:12px 0 4px}.fx-in{width:100%;box-sizing:border-box;min-height:44px;padding:10px 12px;font-size:15px;border:1px solid var(--ln);border-radius:12px;background:var(--card);color:var(--tx)}textarea.fx-in{min-height:88px;line-height:1.5}' +
    '.fx-note{font-size:12.5px;color:var(--mu,#6B7280);line-height:1.5;margin-top:6px}.fx-warn{border-radius:12px;padding:12px 14px;background:rgba(217,119,6,.09);border:1px solid rgba(217,119,6,.3);font-size:13px;color:var(--tx);line-height:1.55;margin:10px 0}' +
    '.fx-ph{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.fx-ph img,.fx-ph .ph0{width:72px;height:72px;border-radius:10px;object-fit:cover;background:var(--bg);border:1px solid var(--ln)}.fx-ph button{width:72px;height:72px;min-height:72px!important;border-radius:10px!important;border:1px dashed var(--ln)!important;background:var(--card)!important;color:#0F766E!important;box-shadow:none!important;display:flex!important;align-items:center;justify-content:center;padding:0!important}' +
    '.fx-tb{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}.fx-tb th,.fx-tb td{border:1px solid var(--ln);padding:6px;text-align:left;vertical-align:top;color:var(--tx)}.fx-tb th{background:var(--bg);font-weight:700;font-size:12px}' +
    '.fx-doc h4{font-size:15px;margin:18px 0 4px;color:var(--tx)}.fx-kv{display:grid;grid-template-columns:110px 1fr;gap:4px 10px;font-size:13.5px;margin-top:6px}.fx-kv span{color:var(--mu,#6B7280)}.fx-kv b{font-weight:600;color:var(--tx)}' +
    '.fx-pv{border:1px solid var(--ln);border-radius:12px;padding:10px;margin-top:8px}.fx-pv input{margin-top:4px}.fx-pv label{display:flex;gap:8px;align-items:center;font-size:13px;font-weight:700;color:var(--tx);min-height:32px}' +
    '#fx-alert{display:flex;gap:12px;align-items:center;cursor:pointer;border-radius:14px;padding:12px 14px;margin:0 0 10px;background:rgba(217,119,6,.09);border:1px solid rgba(217,119,6,.3);color:var(--tx)}#fx-alert.x{background:rgba(220,38,38,.08);border-color:rgba(220,38,38,.3)}#fx-alert svg{color:#B45309;flex:none}#fx-alert.x svg{color:#B91C1C}#fx-alert b{font-size:14.5px}#fx-alert div div{font-size:12.5px;color:var(--mu,#6B7280)}';
  document.head.appendChild(s);
}
function fxIc(d, sz) { return '<svg width="' + (sz || 20) + '" height="' + (sz || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
var FX_IC = { list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01', file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8', send: 'M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z', pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z', plus: 'M12 5v14M5 12h14', cam: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', alert: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01', up: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12', link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7' };
function fxSheet(h) { (typeof phSheet === 'function' ? phSheet : mOpen)(h); }
function fxToday() { var d = new Date(Date.now() + 9 * 36e5); return d.toISOString().slice(0, 10); }
function fxRun(a, p, ok) { (typeof ajRun === 'function' ? ajRun : run)(a, p, ok); }
function fxE(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }


function lvTel(t) { return String(t || '').replace(/[^\d+]/g, ''); }
function lvDemo() { return !!document.getElementById('sl-demo') || /demo\.invalid/.test(String(window.__LS || '') + String((window.__B || {}).OWN || '')); }
/* (12/19 서브 계정 · 서16 69) 현장 주소 창: 주소를 적는 대로 시·도·시·군·구 칸 채움 — 서버 lvParseAddr_ 와 같은 셈, 손으로 고친 칸은 그대로 */function lvAddrSplit(a) { var t = String(a || '').replace(/[(][^)]*[)]/g, ' ').split(' ').map(function (x) { return x.trim(); }).filter(Boolean), i = 0, s = '', g = ''; if (!t.length) return { s: '', g: '' }; if (/^(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충청|충북|충남|전라|전북|전남|경상|경북|경남|제주)/.test(t[0]) || /(특별시|광역시|특별자치시|도)$/.test(t[0]) || /시$/.test(t[0]) && /(구|군)$/.test(t[1] || '')) { s = t[0].replace(/(특별시|광역시|특별자치시|특별자치도)$/, ''); i = 1; } if (t[i] && /(시|군|구)$/.test(t[i])) { g = t[i]; if (t[i + 1] && /구$/.test(t[i + 1]) && /시$/.test(t[i])) g = t[i] + ' ' + t[i + 1]; } return { s: s, g: g }; }
function lvAddrAuto() { var a = document.getElementById('uid-0'), s = document.getElementById('uid-1'), g = document.getElementById('uid-2'); if (!a || !s || !g || a.__lva) return; a.__lva = 1; var au = { s: s.value, g: g.value }; a.addEventListener('input', function () { var t = lvAddrSplit(a.value); if (s.value === au.s) { s.value = t.s; au.s = t.s; } if (g.value === au.g) { g.value = t.g; au.g = t.g; } }); }
function lvSido(s) {   // 시·도 이름을 짧은 꼴로: '경기도'→'경기', '충청북도'→'충북', '서울특별시'→'서울', '전북특별자치도'→'전북'
  s = String(s || '').replace(/\s+/g, '').replace(/(특별자치시|특별자치도|특별시|광역시)$/, '');
  var L = { '충청북도': '충북', '충청남도': '충남', '전라북도': '전북', '전라남도': '전남', '경상북도': '경북', '경상남도': '경남' };
  return L[s] || s.replace(/도$/, '');
}
function lvSgg(a, b) {   // 시·군·구: 같거나, 짧은 쪽 낱말이 긴 쪽에 다 들어 있으면 맞음 ('성남시 분당구'와 '분당구'·'성남시')
  var A = String(a || '').trim().split(/\s+/).filter(Boolean), B = String(b || '').trim().split(/\s+/).filter(Boolean); if (!A.length || !B.length) return false;
  var S = A.length <= B.length ? A : B, Lg = S === A ? B : A;
  return S.every(function (t) { return Lg.indexOf(t) >= 0; });
}
function lvOrder(own, paid, rate, ctx) {
  ctx = ctx || {}; var T = ctx.today || '', cat = ctx.cat || '', R = ctx.region || {};
  var ok = (paid || []).filter(function (v) {
    if (!v || v.bizChecked !== true || v.taxInvoice !== true) return false;
    if (cat && v.cat !== cat) return false;
    if (!cat && ctx.group && v.group && v.group !== ctx.group) return false;
    if (v.from && T && T < v.from) return false; if (v.to && T && T > v.to) return false;
    var rg = v.regions || []; if (!rg.some(function (g) { return (!g.sido || !R.sido || lvSido(g.sido) === lvSido(R.sido)) && g.sgg && R.sgg && lvSgg(g.sgg, R.sgg); })) return false;
    var s = rate[v.id]; if (s && s.n >= 5 && s.avg < 3) return false;   // 평점 기준 미달은 보이지 않음
    return true;
  }).map(function (v) { var s = rate[v.id] || { n: 0, avg: 0 }; return Object.assign({}, v, { rated: s.n >= 3, avg: s.avg, n: s.n }); });
  ok.sort(function (a, b) { if (a.rated !== b.rated) return a.rated ? -1 : 1; if (a.rated) return b.avg - a.avg || b.n - a.n || String(a.name).localeCompare(String(b.name)); return String(a.name).localeCompare(String(b.name)); });
  var mine = own || [];
  return { own: mine, paid: mine.length ? ok.slice(0, 2) : ok, more: mine.length ? ok.length > 0 : false, collapsed: mine.length > 0 };
}
function lvBannerNext(cat, region, own) {   // 하단 배너 세 번째 차례: 맞는 등록 업체를 차례대로 (그 분야에 우리 거래 업체가 있으면 쓰지 않음)
  if ((own || []).length) return null; var L = lvOrder([], LV.paid || [], LV.rate || {}, { cat: cat, region: region, today: fxToday() }).paid; if (!L.length) return null;
  var v = L[LV.rr++ % L.length]; return { text: v.name + ' · ' + v.cat + ' · ' + (v.tags || []).slice(0, 3).join(' · ') + ' · ' + v.tel, href: 'tel:' + lvTel(v.tel), ad: true };
}
function lvLoadPaid(cb) {
  if (LV.paid) return cb();
  var url = lvDemo() ? 'ads-local.demo.json' : 'ads-local.json';
  if (!window.__SL || !window.fetch) { LV.paid = []; return cb(); }
  fetch(url, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { LV.paid = Array.isArray(j.items) ? j.items : []; LV.rate = j.ratings && typeof j.ratings === 'object' ? j.ratings : {}; var ru = LV.r && LV.r.rateUrl; if (!ru || !LV.paid.length) return cb(); fetch(ru, { credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (q) { if (q && q.ratings) LV.rate = q.ratings; cb(); }, function () { cb(); }); }, function () { LV.paid = []; cb(); });
}
function lvCss() { if (document.getElementById('lv-css')) return; var s = document.createElement('style'); s.id = 'lv-css'; s.textContent = '.lv-r{display:flex;gap:12px;align-items:center;padding:12px 0;border-top:1px solid var(--ln)}.lv-r:first-of-type{border-top:0}.lv-r .tx{flex:1;min-width:0}.lv-r b{font-size:15px;color:var(--tx)}.lv-r .m{font-size:12.5px;color:var(--mu,#6B7280);margin-top:2px}.lv-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.lv-tags span{font-size:12px;padding:2px 8px;border-radius:999px;background:var(--bg);color:var(--mu,#6B7280)}.lv-ad{font-size:11px;font-weight:700;padding:1px 6px;border-radius:4px;border:1px solid var(--ln);color:var(--mu,#6B7280);margin-right:4px;vertical-align:1px}.lv-tx{background:rgba(15,118,110,.1)!important;color:#0F766E!important}' +
  '.lv-call{flex:none;min-width:44px;min-height:44px;border-radius:12px;border:1px solid var(--ln);display:flex;align-items:center;justify-content:center;color:#0F766E;text-decoration:none}.lv-near{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.lv-near button{min-height:40px!important;border-radius:999px!important;border:1px solid var(--ln)!important;background:var(--card)!important;color:var(--tx)!important;padding:0 14px!important;font-weight:600;box-shadow:none!important}.lv-h{font-size:15px;font-weight:700;margin:16px 0 4px;color:var(--tx)}.lv-n{font-size:12.5px;color:var(--mu,#6B7280);margin-top:8px}'; document.head.appendChild(s); }
function lvCall(t) { var n = lvTel(t); return n ? '<a class="lv-call" href="tel:' + lvE(n) + '" aria-label="전화 걸기 ' + lvE(t) + '">' + fxIc(LV_PH, 20) + '</a>' : ''; }
function lvOpen(cat, group) {
  fxCss(); lvCss(); LV.cat = cat || ''; if (group) LV.group = group; else if (cat) LV.group = (LVC().group[cat]) || '공사·점검';
  try { toast('근처 업체를 찾는 중…', 20000); } catch (e) {}   // (12/19 [실] 60) 누른 뒤 몇 초 동안 표시가 없던 것
  fxRun('datLv', { cat: LV.cat }, function (r) { LV.r = r; try { var t0 = document.getElementById('toast'); if (t0 && /근처 업체를 찾는 중/.test(t0.textContent || '')) t0.style.display = 'none'; } catch (e) {} lvLoadPaid(lvDraw); });
}
function LVC() { var g = {}; var C = (LV.r && LV.r.cats) || {}; Object.keys(C).forEach(function (k) { C[k].forEach(function (c) { g[c] = k; }); }); return { group: g }; }
function lvDraw() {
  var r = LV.r; if (!r) return; var R = r.region || {}, C = r.cats || {}, cats = C[LV.group] || [];
  var O = lvOrder(r.own, LV.paid, LV.rate, { cat: LV.cat, group: LV.group, region: R, today: fxToday() });
  var h = '<div class="fx-h">근처 업체 찾기</div><div class="fx-s">' + lvE(R.sgg ? [R.sido, R.sgg].filter(Boolean).join(' ') + ' 기준' : '현장 주소를 넣으면 가까운 곳을 찾아요') + '</div>';
  h += '<div class="fx-ch" role="tablist">' + Object.keys(C).map(function (g) { return '<button type="button" role="tab" class="' + (LV.group === g ? 'on' : '') + '" onclick="LV.group=\'' + lvE(g) + '\';LV.cat=\'\';lvDraw()">' + lvE(g) + '</button>'; }).join('') + '</div>';
  h += '<div class="fx-ch">' + ['<button type="button" class="' + (LV.cat ? '' : 'on') + '" onclick="lvOpen(\'\',\'' + lvE(LV.group) + '\')">전체</button>'].concat(cats.map(function (c) { return '<button type="button" class="' + (LV.cat === c ? 'on' : '') + '" onclick="lvOpen(\'' + lvE(c) + '\')">' + lvE(c) + '</button>'; })).join('') + '</div>';
  var own = (O.own || []).filter(function (x) { return !LV.cat || (x.cats || []).indexOf(LV.cat) >= 0; }).filter(function (x) { return LV.cat || (x.cats || []).some(function (c) { return cats.indexOf(c) >= 0; }) || !(x.cats || []).length; });
  if (!own.length) h += '<div class="lv-h">우리 현장 거래 업체</div><div class="fx-s lv-none">등록한 거래 업체가 없어요 — 업체를 넣으면 여기 먼저 보여요</div>';   // (12/19 서브 계정 · 서16 69)
  if (own.length) h += '<div class="lv-h">우리 현장 거래 업체</div>' + own.slice(0, 8).map(function (x) {
    return '<div class="lv-r"><div class="tx"><b>' + lvE(x.name) + '</b><div class="m">' + lvE([x.src === '계약' ? '계약 업체' + (x.end ? ' · ' + x.end + '까지' : '') : '명함', x.who, x.last ? '마지막 ' + x.last : ''].filter(Boolean).join(' · ')) + '</div>' + ((x.cats || []).length ? '<div class="lv-tags">' + x.cats.slice(0, 3).map(function (c) { return '<span>' + lvE(c) + '</span>'; }).join('') + '</div>' : (x.src === '명함' && x.row ? '<button type="button" class="fx-link" onclick="lvCardCat(' + (+x.row) + ')">분야 정하기</button>' : '')) + '</div>' + lvCall(x.tel) + '</div>';
  }).join('');
  var paidRow = function (v) {
    var mine = (r.mine || {})[v.id];
    return '<div class="lv-r"><div class="tx"><b><span class="lv-ad">광고</span>' + lvE(v.name) + '</b><div class="m">' + lvE(v.cat) + ' · ' + (v.rated ? '평점 ' + (Math.round(v.avg * 10) / 10) + ' · 평가 ' + v.n + '건' : '평가 준비 중') + (v.intro ? ' · ' + lvE(v.intro) : '') + '</div><div class="lv-tags"><span class="lv-tx">세금계산서 발급</span>' + (v.tags || []).slice(0, 4).map(function (t) { return '<span>' + lvE(t) + '</span>'; }).join('') + '</div><button type="button" class="fx-link" onclick="lvRate(\'' + lvE(v.id) + '\',\'' + lvE(v.name) + '\')">' + (mine ? '내 평가 별 ' + mine.s + ' · 바꾸기' : '평가하기') + '</button></div>' + lvCall(v.tel) + '</div>';
  };
  if (O.paid.length) {
    if (O.collapsed) h += '<details style="margin-top:12px"><summary style="min-height:44px;display:flex;align-items:center;font-weight:600;cursor:pointer">다른 업체 보기</summary>' + O.paid.map(paidRow).join('') + '<div class="lv-n">광고 업체는 시설ERP가 보증하지 않아요.</div></details>';
    else h += '<div class="lv-h">이 지역 업체</div>' + O.paid.map(paidRow).join('') + '<div class="lv-n">광고 업체는 시설ERP가 보증하지 않아요. 평점은 현장들이 남긴 별점이에요.</div>';
  }
  h += '<div class="lv-h">근처에서 찾기</div>';
  if (!R.sgg && !R.addr) h += '<div class="fx-s">현장 주소를 넣으면 근처 가게를 지도에서 찾을 수 있어요.</div>' + (r.canEdit ? '<button class="fx-sec" onclick="lvAddr()">' + fxIc(FX_IC.pen) + '현장 주소 넣기</button>' : '<div class="fx-s">책임자에게 현장 주소를 넣어 달라고 해 주세요.</div>');
  else {
    var first = LV.cat && LV_NEAR_CAT[LV.cat] ? [LV_NEAR_CAT[LV.cat]] : [];
    var kw = first.concat((LV_NEAR[LV.group] || []).filter(function (k) { return first.indexOf(k) < 0; }));
    h += '<div class="lv-near">' + kw.map(function (k) { return '<button type="button" onclick="lvMap(\'' + lvE(k) + '\')">' + lvE(k) + '</button>'; }).join('') + '</div><div class="lv-n">' + lvE((R.dong || R.sgg) + '') + ' 주변을 지도 앱에서 찾아요. 검색 내용은 시설ERP가 저장하지 않아요.' + (lvP() ? ' · <a href="#" onclick="lvPick();return false">지도 바꾸기</a>' : '') + '</div>';
  }
  if (r.canEdit && (R.sgg || R.addr)) h += '<div style="text-align:center;margin-top:8px"><button class="fx-link" onclick="lvAddr()">현장 주소 · 지역 고치기</button></div>';
  fxSheet(h);
}
function lvP() { try { return localStorage.getItem('lv:map') || ''; } catch (e) { return ''; } }
function lvPick(k) { uiForm({ title: '어느 지도로 찾을까요?', help: '한 번 고르면 이 기기에서 기억해요.', ok: '고르기', fields: [{ k: 'm', label: '지도', type: 'chips', options: [['naver', LV_MAP.naver.name], ['kakao', LV_MAP.kakao.name]], value: lvP() || 'naver', required: true }] }, function (v, done) { done(); try { localStorage.setItem('lv:map', v.m); } catch (e) {} if (k) lvMap(k); else lvDraw(); }); }
function lvMap(k) {
  var m = lvP(); if (!LV_MAP[m] && window.__CDP) m = 'naver'; if (!LV_MAP[m]) return lvPick(k); var R = (LV.r || {}).region || {};
  var q = [R.dong || R.sgg || '', k].filter(Boolean).join(' ').trim(), u = LV_MAP[m].url.replace('{q}', encodeURIComponent(q));
  try { window.open(u, '_blank', 'noopener'); } catch (e) { location.href = u; }
}
function lvAddr() {
  var R = (LV.r || {}).region || {};
  uiForm({ title: '현장 주소', help: '가까운 업체와 법정 점검 정보를 보여 줄 때만 써요. 밖으로 보내지 않아요.', ok: '저장', fields: [{ k: 'addr', label: '도로명 주소', value: R.addr || '', placeholder: '예: 서울특별시 송파구 올림픽로 300' }, { k: 'sido', label: '시·도 (자동, 고칠 수 있어요)', value: R.sido || '', optional: true }, { k: 'sgg', label: '시·군·구 (자동, 고칠 수 있어요)', value: R.sgg || '', optional: true }] },
    function (v, done) { var p = { addr: v.addr, cat: LV.cat }; if (R.edited || v.sido !== R.sido) p.sido = v.sido; if (R.edited || v.sgg !== R.sgg) p.sgg = v.sgg; fxRun('datLvSet', p, function (r) { done(); LV.r = r; toast('저장했어요'); lvDraw(); }); });
  lvAddrAuto();
}
function lvRate(id, name) {
  var tags = (LV.r && LV.r.tags) || [];
  uiForm({ title: name + ' 평가', help: '별점과 정해진 태그만 남겨요(글 후기는 받지 않아요). 현장마다 한 번이고, 다시 하면 바뀌어요.', ok: '평가 남기기', fields: [{ k: 's', label: '별점', type: 'chips', options: [['1', '별 1'], ['2', '별 2'], ['3', '별 3'], ['4', '별 4'], ['5', '별 5']], required: true }, { k: 't', label: '좋았던 점 (선택)', type: 'chips', options: tags.map(function (t) { return [t, t]; }), optional: true }] },
    function (v, done) { fxRun('datLvRate', { id: id, stars: +v.s, tags: v.t ? [v.t] : [] }, function (r) { done(); (LV.r.mine = LV.r.mine || {})[id] = r.mine; toast(r.sent ? '평가를 남겼어요' : '평가를 이 현장에 저장했어요'); lvDraw(); }); });
}
function lvCardCat(row) { uiForm({ title: '명함 분야', ok: '저장', fields: [{ k: 'k', label: '분야', type: 'chips', options: ['소방', '전기', '승강기', '설비·기계', '통신·보안', '청소·미화', '방역·소독', '공사·인테리어', '기타'].map(function (x) { return [x, x]; }), required: true }] }, function (v, done) { fxRun('datLvCardCat', { row: row, co: ((((LV.r || {}).own || []).filter(function (x) { return x.src === '명함' && +x.row === +row; })[0]) || {}).name, kind: v.k, cat: LV.cat }, function (r) { done(); LV.r = r; lvDraw(); }); }); }

;__lzDone("lv");