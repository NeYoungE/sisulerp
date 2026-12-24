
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