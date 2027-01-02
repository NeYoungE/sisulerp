





(function () {
  'use strict';
  var W = window, D = document, SL = W.__SL || {}, ME = SL.me ? SL.me() : null;
  if (!ME || (ME.m !== 'team' && ME.m !== 'admin') || W.__SUB) return;
  var TEAM = ME.m === 'team', LOCAL = !!ME.lc, SEC = TEAM ? 'p-set' : 'p-ctl', DAY = 864e5;
  function lsg(k) { try { var v = W.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lss(k, v) { try { if (v == null) W.localStorage.removeItem(k); else W.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function sss(k, v) { try { if (v == null) W.sessionStorage.removeItem(k); else W.sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function today() { var d = new Date(Date.now() + 9 * 36e5); return d.toISOString().slice(0, 10); }
  function api(a, p) {
    return new Promise(function (ok, bad) {
      try { var r = W.google.script.run.withSuccessHandler(ok).withFailureHandler(function (e) { bad(new Error(String(e && e.message || e || '').replace(/^Error:\s*/, ''))); }); if (TEAM) r.teamApi(W.K || (W.__B || {}).K, a, p || {}); else r.appApi(W.K || (W.__B || {}).K, a, p || {}); }
      catch (e) { bad(new Error('연결하지 못했어요')); }
    });
  }
  var FI = null, FIP = null, PUBF = lsg('sl:featpub');
  function info() {
    if (FIP) return FIP;
    FIP = api('featInfo', {}).then(function (r) { FI = r || null; return FI; }, function () { return null; });
    FIP = FIP.then(function (r) {
      if (ME.demo || !r || !r.payUrl || !/^https:\/\/script\.google\.com\//.test(r.payUrl) || (PUBF && Date.now() - (PUBF.at || 0) < DAY / 2) || !W.fetch) return r;
      return fetch(r.payUrl + (r.payUrl.indexOf('?') < 0 ? '?' : '&') + 'v=feat', { credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }).then(function (x) { return x.json(); })
        .then(function (j) { if (j && j.ok) { PUBF = { at: Date.now(), betaOn: !!j.betaOn, betaUntil: String(j.betaUntil || ''), price: +j.price || 0, feat: j.feat || {}, about: j.about && typeof j.about === 'object' ? j.about : null, promo: j.promo && typeof j.promo === 'object' ? j.promo : null, store: j.store && typeof j.store === 'object' ? j.store : null }; paintAbout(); lss('sl:featpub', PUBF); } return r; }, function () { return r; });
    });
    return FIP;
  }
  function betaNow() { if (LOCAL) return !!(PUBF && PUBF.betaOn); return !!(FI && FI.beta); }
  function NEWS() { return !LOCAL && !!W.__CDP; }
  var NOPRICE = '요금은 잠시 뒤에 보여요';
  function cheap() {
    if (NEWS()) { var sp = monthPrice(PAYP[PLANS[0][0]]); return sp ? PLANS[0][1] + ' 월 ' + String(sp).replace(/^₩\s*/, '') + (/원$/.test(String(sp)) ? '' : '원') + '부터' : PLANS[0][1]; }
    return '1인 관리자';
  }
  function known() { return NEWS() ? !!monthPrice(PAYP[PLANS[0][0]]) : true; }
  function price() { if (!NEWS()) return '가장 싼 구독은 혼자 쓰는 1인 관리자예요'; var c = cheap() + (known() ? '' : ' · ' + NOPRICE); return c + ' · 정확한 가격은 구독 화면(스토어)에 나와요'; }
  var LINES = {
    '구글 계정 저장': ['자료가 내 구글 드라이브(앱 전용 공간)에 저장돼요 — 폰을 바꾸거나 잃어버려도 그대로', '자동 백업 · PC에서도 같은 현장을 열어요', '팀 같이 쓰기 · 직원 초대가 함께 돼요'],
    '맞교대·팀 공유': ['반대조에게 인계 · 같이 쓰는 업무공유 방(자동 서류 정리)', '직원은 관리자가 보낸 초대 링크를 한 번 열고, 그 뒤로는 구글 로그인만 하면 돼요', '직원별 일지 · 서류 결재 · 커넥트'],
    '메일 알림': ['아침마다 오늘 할 일·다가오는 법정 기한을 메일로', '종류마다 메일·앱 알림을 골라요', '법정 기한은 구독 없이도 앱 안 알림으로 계속 보여요'],
    '캘린더 연동': ['법정 기한·점검·일정이 구글 캘린더에 들어가요', '폰 캘린더 알림으로 한 번 더 챙겨요', '같은 현장 공용 일정을 같이 봐요'],
    '자동 백업': ['하루 여러 번 자동으로 사본을 남겨요(바뀐 것이 있을 때만) · 1인 관리자 요금제부터 들어 있어요', "'드라이브에 보이게'를 켜면 재미나이·클로드·지피티 같은 AI 앱이 내 드라이브의 사본을 읽어 매일 분석하게 예약할 수 있어요", '직접 받는 백업 파일은 구독 없이도 돼요'],
    '현장 공공정보': ['건축물대장 · 승강기 검사이력 · 단지 관리비를 앱에서 바로', '승강기 다음 검사일을 법정 기한에 넣어요', '거래 업체 사업자 상태(휴업·폐업)를 확인해요']
  };
  (function () { var a = LINES['맞교대·팀 공유'], ON = '직원은 관리자가 보낸 초대 링크를 한 번 열고, 그 뒤로는 구글 로그인만 하면 돼요', OFF = '직원 초대는 준비 중이에요 · 준비되면 관리자가 등록한 구글 계정으로 초대 링크를 한 번 열고 들어와요';
    Object.defineProperty(LINES, '맞교대·팀 공유', { enumerable: true, get: function () { var on = false; try { on = !!(W.__CAP && W.__CAP.inv); } catch (e) { on = false; } return on ? a.slice() : a.map(function (x) { return x === ON ? OFF : x; }); } }); })();
  var NLINES = {
    lapsed: ['지금까지 기록은 그대로예요', '구독하면 서류·서식을 횟수 없이 뽑고, 달력 넣기·월말 초안·증빙 묶음도 돼요', '팀 기능은 별도 구독 예정이에요']
  };
  var BEN = [
    { k: 'docs', s: '서류·서식 횟수 없이 뽑기', l: '서류·공식 서식을 횟수 없이 뽑아요' },
    { k: 'draft', s: '월말 초안', l: '월말 기록표 초안이 미리 만들어져요' },
    { k: 'bundle', s: '증빙 묶음', l: '조사 대비 증빙(최근 2년 서류)을 한 번에 묶어 받아요' },
    { k: 'gcal', s: '구글 캘린더 연동', l: '법정 기한·점검·일정이 내 구글 캘린더(앱 전용 달력)에 들어가요' },
    { k: 'autobak', s: '자동 백업', l: '하루 여러 번 자동 백업 — 내 구글 드라이브에 사본이 쌓여요 · AI 앱으로 매일 분석 예약도 걸어요' },
    { k: 'ads', s: '광고 없음', l: '광고가 안 나와요' }
  ];
  var BEN_OLD = ['서류·공식 서식을 횟수 없이 뽑아요', '이번 달 법정 할 일을 폰 달력에 넣고(.ics) 월말 초안이 미리 만들어져요', '조사 대비 증빙(최근 2년 서류)을 한 번에 묶어 받아요'];
  function tourAll() { if (ME && ME.demo) return true; try { var t = W.sessionStorage.getItem('sl:cdtour'); return !!(t && t !== 'null'); } catch (e) { return false; } }
  function benHas(k) { if (k === 'docs' || k === 'draft' || k === 'bundle') return true; if (tourAll()) return true; var p = W.SL_POL; return !!(p && typeof p === 'object' && typeof p[k] === 'boolean'); }
  function benNew() { return benHas('gcal') || benHas('autobak') || benHas('ads'); }
  function benLines() { return benNew() ? BEN.filter(function (x) { return benHas(x.k); }).map(function (x) { return x.l; }) : BEN_OLD.slice(); }
  function benTail() { var a = BEN.filter(function (x) { return (x.k === 'gcal' || x.k === 'autobak') && benHas(x.k); }).map(function (x) { return x.s; }); return (a.length ? ' · ' + a.join('·') + '도 돼요' : '') + (benHas('ads') ? ' · 광고가 안 나와요' : ''); }
  function benShort() { return BEN.filter(function (x) { return x.k !== 'ads' && benHas(x.k); }).map(function (x) { return x.s; }).join('·') + (benHas('ads') ? ' · 광고 없음' : ''); }
  var NSOON = { '메일 알림': 1, '캘린더 연동': 1 };
  var KIND = { '구글 계정 저장': '구글 계정 저장', '맞교대·팀 공유': '맞교대·팀 공유', '메일 알림': '메일 알림', '캘린더 연동': '캘린더 연동', '자동 백업': '자동 백업' };
  function kindOf(name) { return KIND[name] || (/건축물|승강기|사업자|단지|상가|관리비/.test(name) ? '현장 공공정보' : /직원|인계|공유|초대/.test(name) ? '맞교대·팀 공유' : '구글 계정 저장'); }
  var LTITLE = { '맞교대·팀 공유': '같이 쓰려면 구글 계정을 연결해요', '메일 알림': '메일로 받으려면 구글 계정을 연결해요', '캘린더 연동': '캘린더에 넣으려면 구글 계정을 연결해요', '자동 백업': '자동 백업은 구글 계정을 연결하면 돼요', '현장 공공정보': '현장 공공정보는 구글 계정을 연결하면 돼요' };
  var TITLE = { '구글 계정 저장': '구글 계정에 저장하면', '맞교대·팀 공유': '같이 쓰려면 구독해요', '메일 알림': '메일로 받으려면 구독해요', '캘린더 연동': '캘린더에 넣으려면 구독해요', '자동 백업': '자동 백업은 구독 기능이에요', '현장 공공정보': '현장 공공정보는 구독 기능이에요' };
  var CSS = '.sb-ov{position:fixed;inset:0;z-index:10070;background:rgba(15,23,42,.5);display:flex;align-items:flex-end;justify-content:center}' +
    '.sb-sh{width:100%;max-width:520px;background:var(--card,#fff);color:var(--g-900,#111827);border-radius:20px 20px 0 0;padding:20px 20px calc(16px + env(safe-area-inset-bottom));font:15px/1.55 SisulSans,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;max-height:92vh;overflow:auto}' +
    '.sb-sh h2{font-size:19px;margin:0 0 12px;line-height:1.35}.sb-sh ul{list-style:none;margin:0 0 14px;padding:0}.sb-sh li{position:relative;padding:6px 0 6px 26px}.sb-sh li:before{content:"";position:absolute;left:4px;top:13px;width:10px;height:6px;border-left:2.5px solid var(--c-pri,#0f766e);border-bottom:2.5px solid var(--c-pri,#0f766e);transform:rotate(-45deg)}' +
    '.sb-pr{background:#f0fdfa;border-radius:12px;padding:10px 12px;font-weight:700;color:#134e4a;margin-bottom:14px}.sb-pr small{display:block;font-weight:500;color:var(--g-700,#475569);margin-top:2px}' +
    '.sb-bt{display:grid;gap:8px}.sb-bt button{min-height:48px;border-radius:12px;font:inherit;font-weight:700;border:1px solid var(--g-300,#d1d5db);background:var(--card,#fff);color:var(--g-900,#111827)}.sb-bt button.p{background:var(--c-pri,#0f766e);border-color:var(--c-pri,#0f766e);color:#fff}' +
    '.sb-card .sb-st{margin:6px 0 0;line-height:1.55}.sb-card .sb-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.sb-card .sb-row button{flex:1 1 140px;min-height:44px}' +
    '.sb-pub .sb-pl{margin-top:6px;line-height:1.5}.sb-src{margin-top:8px;font-size:var(--fs-cap,13px);color:var(--g-700,#4b5563)}.sb-pb button{flex:1 1 30%;min-height:44px}.sb-tg{display:inline-block;margin-left:4px;font-size:var(--fs-cap,13px);font-weight:700;color:#92400e;background:var(--c-warn-bg,#fef3c7);border-radius:8px;padding:0 6px}' +
    '.sb-ben{margin:0 0 4px}.sb-ben > b{display:block;font-size:var(--fs-body,15px);margin:0 0 2px}.sb-tmn b{color:var(--g-900,#111827)}@media (prefers-color-scheme:dark){.sb-tmn b{color:#e5e7eb}}' +
    '.sb-hp{font-size:var(--fs-body,15px);color:var(--g-700,#4b5563);margin:0 0 8px;line-height:1.5}.sb-lb{display:block;font-weight:600;font-size:var(--fs-body,15px);margin:10px 0 4px}.sb-in{width:100%;box-sizing:border-box;min-height:44px;font:inherit;font-size:16px;padding:8px 12px;border:1px solid var(--g-300,#d1d5db);border-radius:12px;background:var(--card,#fff);color:var(--g-900,#111827)}' +
    '.sb-tb.sb-tw td{word-break:keep-all}.sb-tb.sb-tw td:first-child{white-space:normal;width:50%}.sb-tb{width:100%;border-collapse:collapse;font-size:var(--fs-body,15px);margin-top:8px}.sb-tb td{padding:6px 4px;border-bottom:1px solid var(--g-200,#e5e7eb);vertical-align:top}.sb-tb td:first-child{color:var(--g-700,#4b5563);white-space:nowrap;padding-right:10px}' +
    '@media (prefers-color-scheme:dark){.sb-src,.sb-hp,.sb-tb td:first-child{color:var(--g-500,#9ca3af)}.sb-in{background:#0f141e;color:var(--g-900,#e5e7eb);border-color:#374151}.sb-tb td{border-color:var(--g-200,#2a3344)}.sb-tg{background:#33270d;color:var(--c-warn,#fcd34d)}}' +
    '@media (prefers-color-scheme:dark){.sb-sh{background:var(--card,#161b26);color:var(--g-900,#e5e7eb)}.sb-pr{background:#0f2a27;color:#99f6e4}.sb-pr small{color:var(--g-500,#9ca3af)}.sb-bt button{background:#1f2937;color:var(--g-900,#e5e7eb);border-color:#374151}.sb-bt button.p{background:#0f766e;color:#fff}}';
  function only() { var a = D.querySelectorAll('.sb-ov'); for (var i = 0; i < a.length; i++) a[i].remove(); }
  function css() { if (D.getElementById('sb-css')) return; var s = D.createElement('style'); s.id = 'sb-css'; s.textContent = CSS; (D.head || D.documentElement).appendChild(s); }
  function seenToday(kind) { var o = lsg('sl:subask') || {}; return o[kind] === today(); }
  function markSeen(kind) { var o = lsg('sl:subask') || {}, t = today(); Object.keys(o).forEach(function (k) { if (o[k] !== t) delete o[k]; }); o[kind] = t; lss('sl:subask', o); }
  function sheet(name, go) {
    if (NEWS() && NSOON[kindOf(name)]) { try { W.toast(name + '은(는) 아직 준비 중이에요 (추가 예정)', 6000); } catch (e) {} return; }
    css(); var kind = kindOf(name), L = LINES[kind], beta = betaNow();
    only(); var ov = D.createElement('div'); ov.className = 'sb-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '구독 안내');
    var main = LOCAL ? '구글 계정 연결하기' : '구독하기';
    var pr = LOCAL ? (beta ? '지금은 무료 기간이라 무료예요<small>끝나면 ' + price() + ' · 끝나기 30일 전에 알려 드려요</small>' : price() + '<small>구글 계정을 연결한 뒤 앱 안에서 구독해요 · 폰 안 현장은 계속 무료</small>')
      : price() + '<small>팀(단지)은 인원 제한 없이 같이 써요 · 지금 기록은 구독하지 않아도 계속 보고 내려받을 수 있어요</small>';
    var lapsed = !LOCAL && kind === '구글 계정 저장';
    if (lapsed) L = NEWS() ? NLINES.lapsed.map(function (x, i) { return i === 1 ? x + benTail() : x; }) : ['지금까지 기록은 그대로 — 구독하면 바로 이어서 기록해요', '자동 백업 · 메일 알림 · 캘린더 · 팀 같이 쓰기가 함께 돼요', '구독하지 않아도 기록 보기 · 파일로 받기 · 폰 안으로 내려받기는 돼요'];
    ov.innerHTML = '<div class="sb-sh"><h2>' + esc(lapsed && NEWS() ? '구독하면 더 쓸 수 있어요' : lapsed ? '구독하면 다시 기록할 수 있어요' : LOCAL && kind !== '구글 계정 저장' ? LTITLE[kind] : TITLE[kind]) + '</h2><ul>' + L.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><div class="sb-pr">' + pr + '</div>' +
      '<div class="sb-bt"><button type="button" class="p" data-a="go">' + main + '</button><button type="button" data-a="later">나중에</button></div></div>';
    D.body.appendChild(ov); markSeen(kind);
    var close = function () { ov.remove(); W.removeEventListener('keydown', key); }, key = function (e) { if (e.key === 'Escape') close(); };
    W.addEventListener('keydown', key);
    ov.onclick = function (e) { if (e.target === ov) close(); };
    ov.querySelector('[data-a=later]').onclick = close;
    ov.querySelector('[data-a=go]').onclick = function () { close(); if (go) return go(); if (LOCAL) return connect(); try { if (typeof W.payOpen === 'function') W.payOpen(); } catch (e) {} };
    try { ov.querySelector('[data-a=go]').focus(); } catch (e) {}
  }
  function connect() { try { if (W.__LCP && typeof W.__LCP.connect === 'function') return W.__LCP.connect(); } catch (e) {} }
  function hookToast() {
    var o = W.toast; if (typeof o !== 'function' || o.__sb) return false;
    var f = function (h, ms) {
      var s = String(h == null ? '' : h), m = /\s*\(구독 기능 · ([^)]{1,30})\)\s*$/.exec(s);
      if (!m) return o.apply(this, arguments);
      var clean = s.slice(0, m.index), kind = kindOf(m[1]);
      if (!NEWS() && /\s*·\s*(맞교대 2인|팀 요금) 월 [\d,]+원부터\s*$/.test(clean)) clean = clean.replace(/\s*·\s*(맞교대 2인|팀 요금) 월 [\d,]+원부터\s*$/, '') + ' · ' + price();
      if (NEWS()) { clean = clean.replace(/\s*·\s*(맞교대 2인|팀 요금) 월 [\d,]+원부터\s*$/, ''); if (NSOON[kind]) return o.call(this, clean.replace(/은\(는\) 구독하면 쓸 수 있어요\s*$/, '은(는) 아직 준비 중이에요 (추가 예정)'), ms || 6000); clean += ' · ' + price(); }
      if (!betaNow() && !seenToday(kind)) { sheet(m[1]); return; }
      return o.call(this, clean, ms || 6000);
    };
    f.__sb = 1; W.toast = f; return true;
  }
  function gateConnect(next) { info().then(function () { if (betaNow() || seenToday('구글 계정 저장')) return next(); sheet('구글 계정 저장', next); }); }
  W.__SUB = { ask: sheet, gate: gateConnect, info: info, cheap: function () { return cheap(); } };

  function stText(r) {
    if (!r) return '';
    if (r.mode === 'ent') return '기업판 · 모든 기능이 열려 있어요';
    if (r.beta || (W.SL_POL && W.SL_POL.plan === 'beta')) return '무료 기간이에요' + (r.betaUntil && !(+String(r.betaUntil).slice(0, 4) >= 2090) ? ' (' + r.betaUntil + '까지)' : '') + ' · 구독 기능이 열려 있어요';
    if (NEWS()) { if (r.sub || (W.SL_POL && W.SL_POL.plan === 'paid')) return '구독 중이에요 · 서류·서식 횟수 없이 뽑기·달력 넣기·월말 초안·증빙 묶음이 돼요' + benTail() + ' (팀 기능은 별도 구독 예정)'; return '무료로 쓰는 중이에요 · 기록은 그대로 쓰고, 서류·서식은 무료 한도까지 뽑아요'; }
    if (r.sub) return '구독 중이에요 · 구글 저장·메일·캘린더·같이 쓰기가 돼요';
    if (r.feat && r.feat.google && !r.feat.google.on) return '구독이 없어 읽기만 돼요 · 기록 보기·파일로 받기는 늘 돼요';
    return '구독 없이 쓰는 중이에요';
  }
  function soonText(r) { var L = (r && r.soon) || []; if (!L.length) return ''; return L.map(function (x) { return ((r.names || {})[x.k] || x.k) + ' → ' + (x.v === 'free' ? '무료' : '구독') + ' (' + x.from + '부터)'; }).join(' · '); }
  var PULLON = false;
  function addCard() {
    if (LOCAL) return; var sec = D.getElementById(SEC); if (!sec || sec.querySelector('.sb-card')) return;
    var c = D.createElement('div'); c.className = 'card sb-card'; c.setAttribute('role', 'region'); c.setAttribute('aria-label', '구독과 내 자료');
    c.innerHTML = '<b>구독과 내 자료</b><div class="mt sb-st">불러오는 중이에요</div><div class="mt sb-soon" style="margin-top:4px"></div><div class="sb-row"><button type="button" class="m" data-a="pay">구독 보기</button>' + (PULLON ? '<button type="button" class="m" data-a="pull">폰 안으로 내려받기</button>' : '') + '</div>';
    var first = sec.querySelector('.card'); sec.insertBefore(c, first || null);
    c.querySelector('[data-a=pay]').onclick = function () { try { W.payOpen(); } catch (e) {} };
    var PB = c.querySelector('[data-a=pull]'); if (PB) PB.onclick = pullAsk;
    var LCON = function () { try { var F = (W.__SL && W.__SL.F) || {}; if (!F.lc) return false; if (F.demo || (typeof W.__LCSRV === 'string' && W.__LCSRV)) return true; var mt = D.querySelector('meta[http-equiv="Content-Security-Policy"]'); return /https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)*\.run\.app(?=[\s;]|$)/.test(mt ? mt.getAttribute('content') || '' : ''); } catch (e) { return false; } };
    if (PB && !LCON()) PB.style.display = 'none';
    info().then(function (r) { css(); var st = c.querySelector('.sb-st'), so = c.querySelector('.sb-soon'); st.textContent = stText(r) || '상태를 불러오지 못했어요'; so.textContent = soonText(r); if (PB && r && r.pull === false) PB.style.display = 'none'; if (r && r.mode === 'ent') c.querySelector('[data-a=pay]').style.display = 'none'; });
  }
  function pullAsk() {
    var cn = lsg('sl:conn');
    if (!cn || !cn.u || !cn.k) { try { W.toast('이 화면에서는 내려받기를 할 수 없어요 · 앱이나 aisc.company 화면에서 열어 주세요', 6000); } catch (e) {} return; }
    css(); only(); var ov = D.createElement('div'); ov.className = 'sb-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '폰 안으로 내려받기');
    ov.innerHTML = '<div class="sb-sh"><h2>이 현장 자료를 폰 안으로 내려받을까요</h2><ul><li>기록·설정·사진을 이 기기 안(폰 안 현장)으로 복사해요. 구독 없이 무료예요</li><li>구글에 있는 자료는 지우거나 바꾸지 않아요</li><li>받은 뒤 탭마다 줄 수를 맞춰 보여 드려요</li></ul><div class="sb-pr">폰 안 현장은 이 기기에만 저장돼요<small>맞교대·직원 초대·메일 알림·캘린더는 폰 안에서는 안 돼요 · 받은 뒤 백업 파일을 한 부 받아 두세요</small></div><div class="sb-bt"><button type="button" class="p" data-a="go">내려받기 화면으로</button><button type="button" data-a="later">그만두기</button></div></div>';
    D.body.appendChild(ov);
    var close = function () { ov.remove(); };
    ov.onclick = function (e) { if (e.target === ov) close(); };
    ov.querySelector('[data-a=later]').onclick = close;
    ov.querySelector('[data-a=go]').onclick = function () { sss('sl:lcpull', { u: cn.u, k: cn.k, m: cn.m === 'team' ? 'team' : 'admin' }); lss('sl:lc', { m: cn.m === 'team' ? 'team' : 'admin', k: '', pull: 1 }); location.replace(location.pathname); };
  }
  var PUBK = 'sl:pubhome', GR = ['', '좋음', '보통', '나쁨', '매우 나쁨'];
  function pget(it) {
    if (!it || !it.direct) return Promise.resolve(it);
    if (!W.fetch || !/^https:\/\/script\.google\.com\//.test(String(it.url || ''))) return Promise.resolve(null);
    var q = Object.keys(it.q || {}).map(function (k) { return k + '=' + encodeURIComponent(it.q[k]); }).join('&');
    return fetch(it.url + (it.url.indexOf('?') < 0 ? '?' : '&') + 'v=pub&api=' + it.api + (q ? '&' + q : '') + (it.site ? '&site=' + it.site : ''), { credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }).then(function (x) { return x.json(); }).catch(function () { return null; });
  }
  var WSD = { '서울': '서울', '부산': '부산', '대구': '대구', '인천': '인천', '광주': '광주', '대전': '대전', '울산': '울산', '세종': '세종', '경기': '경기', '강원': '강원', '충북': '충청북', '충남': '충청남', '전북': '전북|전라북', '전남': '전라남', '경북': '경상북', '경남': '경상남', '제주': '제주' };
  function wrnKey(sido) { var s = String(sido || '').replace(/(특별자치도|특별자치시|특별시|광역시|도)$/, ''), m = { '충청북': '충북', '충청남': '충남', '전라북': '전북', '전라남': '전남', '경상북': '경북', '경상남': '경남' }; return m[s] || s.slice(0, 2); }
  function wrnSplit(area) {
    var out = [], depth = 0, cur = '';
    String(area || '').split('').forEach(function (ch) { if (ch === '(') depth++; if (ch === ')') depth = Math.max(0, depth - 1); if (ch === ',' && !depth) { out.push(cur); cur = ''; } else cur += ch; });
    out.push(cur);
    return out.map(function (x) { var m = /^\s*([^(]+?)\s*(?:\(([^)]*)\))?\s*$/.exec(x) || []; return { name: String(m[1] || '').trim(), list: m[2] ? m[2].split(/[,·]/).map(function (y) { return y.trim(); }).filter(Boolean) : [] }; }).filter(function (x) { return x.name; });
  }
  function wrnMatch(area, reg) {
    var key = wrnKey(reg && reg.sido); if (!key || !WSD[key]) return false;
    var re = new RegExp('^(?:' + WSD[key] + ')'), sg = String((reg && reg.sgg) || '').split(' ')[0].replace(/(시|군|구)$/, '');
    return wrnSplit(area).some(function (e) {
      if (!re.test(e.name)) return false;
      if (!e.list.length || key === '서울' || key === '세종' || !sg) return true;
      return e.list.some(function (x) { x = x.replace(/(시|군|구)$/, ''); return x === sg || x.indexOf(sg) === 0 || sg.indexOf(x) === 0; });
    });
  }
  function wrnPick(r, reg) {
    if (!r || r.ok === false || !Array.isArray(r.lines)) return [];
    var out = []; r.lines.forEach(function (x) { if (!x || !wrnMatch(x.area, reg)) return; var k = String(x.kind || '').replace(/[<>&"']/g, '').slice(0, 20); if (k && out.indexOf(k) < 0) out.push(k); });
    return out.slice(0, 6);
  }
  function kday() { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); }
  var HOLK = 'sl:pubhol:';
  function holYear(base, y) {
    var c = lsg(HOLK + y); if (c && Array.isArray(c.list) && Date.now() - (c.at || 0) < DAY) return Promise.resolve(c.list);
    return pget({ direct: true, url: base.url, api: 'hol', q: { y: String(y) }, site: base.site }).then(function (r) {
      if (!r || r.ok === false || !Array.isArray(r.list)) return null;
      var L = r.list.filter(function (x) { return x && /^\d{4}-\d{2}-\d{2}$/.test(x.d); }).map(function (x) { return { d: x.d, n: String(x.n || '공휴일').slice(0, 20) }; });
      lss(HOLK + y, { at: Date.now(), list: L }); return L;
    }, function () { return null; });
  }
  function holPick(L, T) { return (L || []).filter(function (x) { return x.d >= T; }).sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; })[0] || null; }
  function holNext(base) {
    var T = kday(), y = +T.slice(0, 4);
    return holYear(base, y).then(function (L) { if (!L) return null; var n = holPick(L, T); return n || holYear(base, y + 1).then(function (L2) { return holPick(L2, T); }); });
  }
  function holText(n, T) {
    if (!n || !/^\d{4}-\d{2}-\d{2}$/.test(n.d)) return '';
    var p = n.d.split('-'), wd = '일월화수목금토'.charAt(new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay());
    return '다음 공휴일: ' + (+p[1]) + '월 ' + (+p[2]) + '일(' + wd + ') ' + esc(n.n) + (n.d === (T || kday()) ? ' · 오늘' : '');
  }
  function pubExtra(h) {
    var it = (h && h.items) || {}, base = null;
    Object.keys(it).some(function (k) { var x = it[k]; if (x && x.direct && /^https:\/\/script\.google\.com\//.test(String(x.url || ''))) { base = { url: x.url, site: x.site || '' }; return true; } return false; });
    if (!base || tourAll() || ME.demo) return Promise.resolve({});
    var reg = (h && h.region) || {};
    var w = reg.sido ? pget({ direct: true, url: base.url, api: 'wrn', q: {}, site: base.site }).then(function (r) { return r && r.ok !== false && Array.isArray(r.lines) ? { ok: true, lines: r.lines.slice(0, 40).map(function (x) { return { kind: String(x && x.kind || ''), area: String(x && x.area || '').slice(0, 2000) }; }) } : null; }, function () { return null; }) : Promise.resolve(null);
    var o = holNext(base).then(function (n) { return n ? { ok: true, next: n } : null; }, function () { return null; });
    return Promise.all([w, o]).then(function (v) { return { wrn: v[0], hol: v[1] }; });
  }
  var EQK = { fcOut: ['2', '12'], lat: [32, 39.5], lon: [123.5, 132.5], min: 3.0, feel: [[3.0, 100], [4.0, 200]], all: 5.0, noSite: 4.0, days: 3 };
  function eqkKr(x) {
    if (EQK.fcOut.indexOf(String(x.fc == null ? '' : x.fc).trim()) >= 0) return false;
    var la = x.lat == null || x.lat === '' ? NaN : +x.lat, lo = x.lon == null || x.lon === '' ? NaN : +x.lon;
    if (isFinite(la) && isFinite(lo) && (la || lo)) return la >= EQK.lat[0] && la <= EQK.lat[1] && lo >= EQK.lon[0] && lo <= EQK.lon[1];
    return true;
  }
  function eqkKm(a, b, c, d) { var r = Math.PI / 180, x = Math.sin((c - a) * r / 2), y = Math.sin((d - b) * r / 2), h = x * x + Math.cos(a * r) * Math.cos(c * r) * y * y; return 12742 * Math.asin(Math.min(1, Math.sqrt(h))); }
  function eqkFeel(x, reg) {
    var mt = +x.mt || 0; if (!eqkKr(x) || mt < EQK.min) return 0;
    if (mt >= EQK.all) return 2;
    var sla = reg && reg.lat != null && reg.lat !== '' ? +reg.lat : NaN, slo = reg && reg.lon != null && reg.lon !== '' ? +reg.lon : NaN, la = x.lat == null || x.lat === '' ? NaN : +x.lat, lo = x.lon == null || x.lon === '' ? NaN : +x.lon;
    if (isFinite(sla) && isFinite(slo) && sla && isFinite(la) && isFinite(lo) && la) { var km = eqkKm(sla, slo, la, lo); return EQK.feel.some(function (f) { return mt >= f[0] && km <= f[1]; }) ? 2 : 1; }
    return mt >= EQK.noSite ? 2 : 1;
  }
  function eqkPick(list, reg, now) {
    reg = reg || {}; now = now || Date.now(); var sd = String(reg.sido || '').slice(0, 2), sg = String(reg.sgg || '').split(' ')[0].replace(/(시|군|구)$/, '');
    return (list || []).map(function (x) { var t = String(x.tm || ''), ms = t.length >= 12 ? Date.UTC(+t.slice(0, 4), +t.slice(4, 6) - 1, +t.slice(6, 8), +t.slice(8, 10), +t.slice(10, 12)) - 9 * 36e5 : 0; return { x: x, ms: ms, lv: eqkFeel(x, reg), near: !!(sd && (String(x.loc).indexOf(sd) >= 0 || String(x.inT).indexOf(sd) >= 0)) || !!(sg && String(x.loc).indexOf(sg) >= 0) }; })
      .filter(function (o) { return o.ms && now - o.ms < EQK.days * 864e5 && (o.lv === 2 || (o.lv === 1 && o.near)); }).sort(function (a, b) { return b.ms - a.ms; })[0] || null;
  }
  function hm(ms) { var d = new Date(ms + 9 * 36e5), t = new Date(Date.now() + 9 * 36e5); return (d.toISOString().slice(0, 10) === t.toISOString().slice(0, 10) ? '오늘 ' : (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + ' ') + d.toISOString().slice(11, 16); }
  function homeHtml(h, it) {
    var rows = [], src = [];
    var wk = wrnPick(it.wrn, h.region || {}); if (wk.length) { rows.push('기상특보: ' + esc(wk.join(' · ')) + ' (우리 지역)'); src.push('기상청'); }
    var a = it.air; if (a && a.ok && a.now) { var n = a.now; rows.push((a.avg ? '미세먼지 (' + esc(n.st) + ')' : '미세먼지 ' + (GR[n.g10] || '') + (n.g25 ? ' · 초미세 ' + (GR[n.g25] || '') : '')) + ' — PM10 ' + (n.p10 == null ? '-' : n.p10) + ' · PM2.5 ' + (n.p25 == null ? '-' : n.p25) + (a.avg ? '' : ' (' + esc(n.st) + ' ' + esc(String(n.t || '').slice(11, 16)) + ')')); src.push('한국환경공단 에어코리아'); }
    var u = it.sun; if (u && u.ok && u.rise) { rows.push('해 뜸 ' + esc(u.rise) + ' · 해 짐 ' + esc(u.set) + ' — 외부·주차장 조명 타이머'); if (src.indexOf('한국천문연구원') < 0) src.push('한국천문연구원'); }
    var e = it.eqk, eq = false; if (e && e.ok) { var pk = eqkPick(e.list, h.region || {}); if (pk) { eq = true; rows.push('지진: ' + esc(pk.x.loc) + ' 규모 ' + esc(pk.x.mt) + ' (' + hm(pk.ms) + ')' + (pk.lv === 2 ? ' — 건물 균열·승강기·배관 점검' : '')); if (src.indexOf('기상청') < 0) src.push('기상청'); } }
    var f = it.ifc; if (f && f.ok && f.kind && f.list && f.list.length) { var top = f.list[0]; rows.push(esc(f.kind) + ' 영향예보: ' + esc(top.reg) + ' ' + esc(top.v) + ' — ' + (f.kind === '폭염' ? '옥상·기계실 순찰 시간 조절' : '동파 대비 배관·계량기 점검')); if (src.indexOf('기상청') < 0) src.push('기상청'); }
    var lv = it.liv; if (lv && lv.ok) { if (lv.uv && lv.uv.v >= 6) rows.push('자외선 ' + esc(lv.uv.g) + ' (' + esc(lv.uv.v) + ') — 옥상·외부 작업은 한낮을 피하고 모자·물 챙기기'); if (lv.air && lv.air.v >= 75) rows.push('대기정체 ' + esc(lv.air.g) + ' — 지하주차장·기계실 환기팬 점검'); if (((lv.uv && lv.uv.v >= 6) || (lv.air && lv.air.v >= 75)) && src.indexOf('기상청') < 0) src.push('기상청'); }
    var wt = it.wthr; if (wt && wt.ok && wt.txt) { var s0 = String(wt.txt).replace(/^[○o\-\s]+/, '').split(/\s[○o]\s/)[0], di = s0.indexOf('다.'), s1 = (di > 0 ? s0.slice(0, di + 2) : s0).slice(0, 90); if (s1) { rows.push('오늘 날씨: ' + esc(s1)); if (src.indexOf('기상청') < 0) src.push('기상청'); } }
    var hl = it.hol && it.hol.ok ? holText(it.hol.next) : ''; if (hl) { rows.push(hl); if (src.indexOf('한국천문연구원') < 0) src.push('한국천문연구원'); }
    var P = h.paid || {}, tag = function (k) { return P[k] && P[k].need ? ' <span class="sb-tg">구독</span>' : ''; };
    var ttl = [wk.length ? '특보' : '', a && a.ok && a.now ? '공기' : '', u && u.ok && u.rise ? '해' : '', eq ? '지진' : ''].filter(Boolean);
    return (rows.length ? '<b>오늘 ' + (ttl.length ? ttl.join(' · ') : '날씨 정보') + '</b>' + rows.map(function (r) { return '<div class="sb-pl">' + r + '</div>'; }).join('') + '<div class="sb-src">출처: ' + esc(src.join(' · ')) + ' (받은 값을 그대로 보여 드려요)</div>' : '') +
      '<b' + (rows.length ? ' style="display:block;margin-top:12px"' : '') + '>현장 공공정보</b><div class="sb-row sb-pb">' +
      '<button type="button" class="m" data-p="bld">건축물대장' + tag('bld') + '</button><button type="button" class="m" data-p="elev">승강기 검사' + tag('elev') + '</button><button type="button" class="m" data-p="biz">사업자 확인' + tag('biz') + '</button><button type="button" class="m" data-p="kapt">단지 정보' + tag('kapt') + '</button><button type="button" class="m" data-p="shop">근처 상가' + tag('shop') + '</button><button type="button" class="m" data-p="fsafe">놀이시설·기계식주차장 점검</button></div>';
  }
  function addHome() {
    var home = D.getElementById('p-home'); if (!home || home.querySelector('.sb-pub')) return;
    var c = D.createElement('div'); c.className = 'card sb-pub'; c.setAttribute('role', 'region'); c.setAttribute('aria-label', '공공 정보');
    var cached = null; try { cached = JSON.parse(W.sessionStorage.getItem(PUBK) || 'null'); } catch (e) {}
    c.innerHTML = cached && Date.now() - cached.at < 30 * 6e4 ? homeHtml(cached.h, cached.it) : homeHtml({}, {});
    home.appendChild(c); css();
    c.onclick = function (e) { var b = e.target && e.target.closest && e.target.closest('[data-p]'); if (b) pubOpen(b.getAttribute('data-p')); };
    if (cached && Date.now() - cached.at < 30 * 6e4) return;
    api('pubHome', {}).then(function (h) {
      var it = (h && h.items) || {}, ks = Object.keys(it);
      return Promise.all([Promise.all(ks.map(function (k) { return pget(it[k]); })), Promise.race([pubExtra(h).catch(function () { return {}; }), new Promise(function (ok) { setTimeout(function () { ok({}); }, 4000); })])]   ).then(function (V) { var vals = V[0], x = V[1] || {}, o = {}; ks.forEach(function (k, i) { o[k] = vals[i]; }); if (x.wrn) o.wrn = x.wrn; if (x.hol) o.hol = x.hol; return { h: h, it: o }; });
    }).then(function (r) { try { W.sessionStorage.setItem(PUBK, JSON.stringify({ at: Date.now(), h: r.h, it: r.it })); } catch (e) {} c.innerHTML = homeHtml(r.h, r.it); }, function () {});
  }
  var PF = {
    bld: { t: '건축물대장 (표제부)', h: '시군구코드·법정동코드는 건축물대장·토지 서류나 행정표준코드 사이트에서 확인해요. 도로명주소 검색이 켜져 있으면 주소만 넣어도 돼요.', f: [['q', '주소로 찾기 (도로명)', '예) 세종대로 110'], ['sg', '시군구코드 5자리', '11740'], ['bj', '법정동코드 5자리', '10900'], ['bun', '번', '100'], ['ji', '지 (없으면 0)', '0']] },
    elev: { t: '승강기 검사이력', h: '승강기 안 고유번호 표(7자리)를 넣어요. 다음 검사일을 법정 기한에 넣을 수 있어요.', f: [['no', '승강기 번호 7자리', '1234567']] },
    biz: { t: '거래 업체 사업자 상태', h: '사업자등록번호 10자리 (여러 개는 쉼표로, 10개까지). 휴업·폐업을 알려 줘요.', f: [['b', '사업자등록번호', '123-45-67890']] },
    kapt: { t: 'K-apt 단지 정보', h: 'K-apt 단지코드(A로 시작하는 9자리)를 넣어요. 코드를 모르면 법정동코드 10자리(건축물대장 창의 시군구코드 5자리 + 법정동코드 5자리)로 그 동의 단지를 찾아 골라요. 단지 정보 밑 [관리비 보기]로 공개된 달 관리비 주요 항목을 봐요.', f: [['code', '단지코드', 'A10027875'], ['bjd', '단지코드를 모르면: 법정동코드 10자리', '1174010900']] },
    fsafe: { t: '놀이시설·기계식주차장 점검 기록', h: '행정안전부 안전정보 통합공개에서 찾아요. 시설 이름(예: 단지 이름)을 넣고, 찾은 시설에서 [놀이시설]이나 [기계식주차장]을 눌러요. 마지막 정기검사일은 필수 서류에 넣을 수 있어요.', f: [['nm', '시설 이름', '예) 행복아파트']] },
    shop: { t: '근처 상가 찾기', h: '현장 둘레 업소를 상호·업종 글자로 찾아요 (예: 철물, 열쇠, 설비).', f: [['kw', '찾을 글자', '철물'], ['r', '반경(m, 100~1000)', '500']] }
  };
  function pubOpen(k) {
    var d = PF[k]; if (!d) return; css();
    only(); var ov = D.createElement('div'); ov.className = 'sb-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', d.t);
    ov.innerHTML = '<div class="sb-sh"><h2>' + esc(d.t) + '</h2><p class="sb-hp">' + esc(d.h) + '</p>' + d.f.map(function (x) { return '<label class="sb-lb" for="sbf-' + x[0] + '">' + esc(x[1]) + '</label><input class="sb-in" id="sbf-' + x[0] + '" placeholder="' + esc(x[2]) + '" autocomplete="off"' + (/^(sg|bj|bun|ji|no|r)$/.test(x[0]) ? ' inputmode="numeric"' : '') + '>'; }).join('') +
      '<div class="sb-bt" style="margin-top:12px"><button type="button" class="p" data-a="go">조회하기</button><button type="button" data-a="later">닫기</button></div><div class="sb-out" aria-live="polite"></div></div>';
    D.body.appendChild(ov);
    var close = function () { ov.remove(); }, out = ov.querySelector('.sb-out'), val = function (n) { var e = D.getElementById('sbf-' + n); return e ? e.value.trim() : ''; };
    ov.onclick = function (e) { if (e.target === ov) close(); };
    ov.querySelector('[data-a=later]').onclick = close;
    ov.querySelector('[data-a=go]').onclick = function () {
      var p = { api: k }; d.f.forEach(function (x) { if (val(x[0])) p[x[0]] = val(x[0]); });
      if (k === 'shop') { p.r = p.r || '500'; }
      out.innerHTML = '<p class="sb-hp">불러오는 중이에요</p>';
      var papi = function (q) { return api('pubGet', q).then(pget); };
      if (k === 'kapt' && !p.code && p.bjd) {
        if (!/^\d{10}$/.test(p.bjd.replace(/\D/g, ''))) { out.innerHTML = '<p class="sb-hp" role="alert">법정동코드는 숫자 10자리예요.</p>'; return; }
        papi({ api: 'klist', bjd: p.bjd.replace(/\D/g, '') }).then(function (r) {
          if (!r || r.ok === false) { out.innerHTML = '<p class="sb-hp" role="alert">' + esc(r && r.error === '준비 중' ? '단지 찾기는 준비 중이에요 · 단지코드를 넣어 주세요' : (r && r.error) || '지금 답하지 않아요 · 잠시 뒤에 다시 해 주세요') + '</p>'; return; }
          var L = r.list || []; if (!L.length) { out.innerHTML = '<p class="sb-hp">그 동에서 찾은 단지가 없어요 · 코드를 다시 봐 주세요</p>'; return; }
          out.innerHTML = '<p class="sb-hp">' + L.length + '곳을 찾았어요. 우리 단지를 골라요.</p>' + L.slice(0, 50).map(function (x) { return '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:6px 0;border-top:1px solid var(--c-line,#eee);min-height:44px"><span>' + esc(x.nm) + ' <span class="sb-hp" style="display:inline">' + esc(x.code) + '</span></span><button type="button" data-kc="' + esc(x.code) + '">고르기</button></div>'; }).join('');
          out.querySelectorAll('[data-kc]').forEach(function (bt) { bt.onclick = function () { var e = D.getElementById('sbf-code'); if (e) e.value = bt.getAttribute('data-kc'); ov.querySelector('[data-a=go]').click(); }; });
        }, function (e) { out.innerHTML = '<p class="sb-hp" role="alert">' + esc(String(e && e.message || e)) + '</p>'; });
        return;
      }
      if (k === 'fsafe') { fsafeFind(out, p.nm || '', papi); return; }
      if (k === 'kapt') delete p.bjd;
      var run = k === 'bld' && p.q && !p.sg ? papi({ api: 'juso', q: p.q }).then(function (j) { if (!j || !j.ok || !j.list || !j.list.length) throw new Error(j && j.error === '준비 중' ? '주소 검색은 준비 중이에요 · 코드를 넣어 주세요' : j && j.ok && j.list && !j.list.length ? '주소를 찾지 못했어요 · 도로명 주소(예: 세종대로 110)나 지번으로 다시 넣어 보세요' : '주소 검색이 지금 답하지 않아요 · 잠시 뒤에 다시 하거나 시군구·법정동 코드를 넣어 주세요'); var a = j.list[0]; ['sg', 'bj', 'bun', 'ji'].forEach(function (n) { var e = D.getElementById('sbf-' + n); if (e) e.value = a[n]; }); return papi({ api: 'bld', sg: a.sg, bj: a.bj, bun: a.bun, ji: a.ji, gb: a.gb }); }) : papi(p);
      run.then(function (r) { out.innerHTML = pubRes(k, r); if (k === 'kapt' && r && r.ok !== false && r.code) { kfeeBtn(out, r.code, papi); wrntBtn(out, r.code, papi); engyBtn(out, { api: 'kengy', code: r.code }, papi); khistBtn(out, r.code, papi); } if (k === 'bld' && (!r || r.ok === false || !r.list || !r.list.length)) out.innerHTML = bldHelp(r && r.ok === false ? r.error : ''); if (k === 'bld' && r && r.ok !== false && r.list && r.list.length) { siteFill(out, r.list); engyBtn(out, { api: 'bengy', sg: val('sg'), bj: val('bj'), bun: val('bun'), ji: val('ji') }, papi); } try { out.scrollIntoView({ block: 'nearest' }); } catch (e) {} var sv = out.querySelector('[data-a=elsv]'); if (sv) sv.onclick = function () { sv.disabled = true; api('pubElevSave', { no: p.no, list: (r && r.list) || [] }).then(function (x) { sv.textContent = '법정 기한에 넣었어요 (' + x.due + ') · 승강기 목록에도 넣었어요'; elvDraw(ov); }, function (e) { sv.disabled = false; try { W.toast(e.message, 6000); } catch (er) {} }); }; },
        function (e) { var m = String(e && e.message || e); if (/\(구독 기능 · /.test(m)) { close(); try { W.toast(m, 6000); } catch (er) {} return; } out.innerHTML = k === 'bld' ? bldHelp(m) : '<p class="sb-hp" role="alert">' + esc(m) + '</p>'; try { out.scrollIntoView({ block: 'nearest' }); } catch (e2) {} });
    };
    if (k === 'elev') elvDraw(ov);
    if (k === 'bld') bldPre(ov);
    ov.querySelectorAll('.sb-in').forEach(function (inp) { inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); ov.querySelector('[data-a=go]').click(); } }; });
    try { ov.querySelector('.sb-in').focus(); } catch (e) {}
  }
  function bldPre(ov) {
    var C = W.__CDP; if (!C || typeof C.siteAddr !== 'function') return;
    C.siteAddr().then(function (v) {
      v = String(v || '').trim(); var q = D.getElementById('sbf-q'); if (!v || !q || !ov.isConnected || q.value.trim()) return;
      q.value = v.slice(0, 200); var hp = D.createElement('p'); hp.className = 'sb-hp'; hp.setAttribute('data-bp', '1'); hp.textContent = '현장 정보의 주소를 넣어 두었어요. 맞으면 [조회하기]를 누르세요.'; q.parentNode.insertBefore(hp, q.nextSibling);
    }, function () {});
  }
  function bldHelp(m) {
    m = String(m || '').trim();
    if (/^잠시\s*뒤(에)?(\s*다시)?\.?$/.test(m)) return '<p class="sb-hp" role="alert">지금은 조회가 몰려 답을 받지 못했어요 · 잠시 뒤에 다시 [조회하기]를 눌러 주세요</p><p class="sb-hp">넣은 값은 그대로 두었어요. 주소나 코드가 틀려서 그런 것은 아니에요.</p>';
    if (/^준비\s*중$/.test(m)) return '<p class="sb-hp" role="alert">건축물대장 조회는 아직 준비 중이에요 · 잠시 뒤에 다시 해 주세요</p>';
    var byCode = false; try { var e1 = D.getElementById('sbf-sg'); byCode = !!(e1 && e1.value.trim()); } catch (er) {}
    var key = /주소가 맞지 않음/.test(m), h = '<p class="sb-hp" role="alert">' + esc(key ? '조회하지 못했어요 (서버 답: ' + m + ')' : m ? m : byCode ? '이 코드로 찾은 건물이 없어요 · 시군구코드·법정동코드·번·지를 다시 확인해 주세요' : '이 주소로 찾은 건물이 없어요') + '</p>';
    if (key) h += '<p class="sb-hp">이 글은 앱 연결 확인에서 나올 수도 있어요. 화면을 닫았다 다시 열고 한 번 더 해 보세요. 그래도 같으면 아래처럼 고쳐 넣어 보세요.</p>';
    if (/주소 검색은 준비 중/.test(m)) return h + '<p class="sb-hp"><b>이렇게 넣어 보세요</b></p><ol class="sb-hp" style="margin:0 0 0 18px;padding:0">' +
      '<li>주소 칸을 비우고 시군구코드 5자리 · 법정동코드 5자리 · 번 · 지(없으면 0)를 직접 넣어요. 코드는 건축물대장·토지 서류나 행정표준코드 사이트에서 확인해요.</li></ol>';
    return h + '<p class="sb-hp"><b>이렇게 고쳐 넣어 보세요</b></p><ol class="sb-hp" style="margin:0 0 0 18px;padding:0">' +
      '<li>건축물대장은 <b>지번</b>으로 찾아요. 주소 칸에 시·군·구와 동(법정동), 번지까지 지번 주소로 넣어 보세요 (예: ○○구 ○○동 123-4).</li>' +
      '<li>도로명으로 안 되면 지번으로도 해 보세요. 지번은 건축물대장·등기부 서류나 주소 검색 사이트에서 확인해요.</li>' +
      '<li>그래도 안 되면 주소 칸을 비우고 시군구코드 5자리 · 법정동코드 5자리 · 번 · 지(없으면 0)를 직접 넣어요.</li></ol>';
  }
  function elvDraw(ov) {
    var bx = ov.querySelector('.sb-elv'); if (!bx) { bx = D.createElement('div'); bx.className = 'sb-elv'; (ov.querySelector('.sb-sh') || ov).appendChild(bx); }
    api('elvList', {}).then(function (r) {
      var L = (r && r.list) || [];
      bx.innerHTML = '<h3 style="margin:12px 0 4px;font-size:16px">승강기 목록 (' + L.length + '대)</h3>' + (L.length ? L.map(function (x) { return '<div style="display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1px solid #eee;min-height:44px"><span style="flex:1">' + esc(x['번호']) + (x['건물'] ? ' · ' + esc(x['건물']) : '') + ' · 마지막 검사 ' + esc(x['마지막검사'] || '-') + (x['결과'] ? ' ' + esc(x['결과']) : '') + ' · 다음 검사 ' + esc(x['다음검사'] || '-') + (x['조회로넣음'] === 'Y' ? ' <span class="sb-tg">조회로 넣음</span>' : '') + '</span><button type="button" data-elved="' + esc(x['번호']) + '">고치기</button><button type="button" data-elvdel="' + esc(x['번호']) + '">지우기</button></div>'; }).join('') : '<p class="sb-hp">아직 없어요. 번호로 조회한 뒤 [다음 검사일을 법정 기한에 넣기]를 누르면 여기에 들어가요. 법정 서식(승강기)을 받을 때 이 목록에서 고릅니다.</p>');
      var EF = [['건물', '건물'], ['종류', '종류(예: 승객용)'], ['마지막검사', '마지막 검사(YYYY-MM-DD)'], ['결과', '결과'], ['유효기간', '유효기간 끝'], ['다음검사', '다음 검사(YYYY-MM-DD)'], ['메모', '메모']];
      bx.querySelectorAll('[data-elved]').forEach(function (b) { b.onclick = function () {
        var no = b.getAttribute('data-elved'), x = L.filter(function (y) { return y['번호'] === no; })[0] || {}, row = b.parentNode, old = bx.querySelector('.sb-elvf'); if (old) old.remove();
        var f = D.createElement('div'); f.className = 'sb-elvf'; f.style.cssText = 'padding:6px 0 10px';
        f.innerHTML = EF.map(function (e) { return '<label class="sb-lb" for="sbe-' + e[0] + '">' + esc(e[1]) + '</label><input class="sb-in" id="sbe-' + e[0] + '" data-ef="' + e[0] + '" value="' + esc(x[e[0]] || '') + '" autocomplete="off">'; }).join('') + '<div class="sb-bt" style="margin-top:8px"><button type="button" class="p" data-a="elvsv">저장</button><button type="button" data-a="elvcl">닫기</button></div><p class="sb-hp" role="status"></p>';
        row.parentNode.insertBefore(f, row.nextSibling);
        f.querySelector('[data-a=elvcl]').onclick = function () { f.remove(); };
        f.querySelector('[data-a=elvsv]').onclick = function () { var q = { no: no }, sv = this; f.querySelectorAll('[data-ef]').forEach(function (i) { q[i.getAttribute('data-ef')] = i.value.trim(); }); if ((q['마지막검사'] && !/^\d{4}-\d{2}-\d{2}$/.test(q['마지막검사'])) || (q['다음검사'] && !/^\d{4}-\d{2}-\d{2}$/.test(q['다음검사']))) { f.querySelector('[role=status]').textContent = '날짜는 2027-03-01 처럼 넣어 주세요.'; return; } sv.disabled = true;
          api('elvSet', q).then(function () { elvDraw(ov); }, function (e) { sv.disabled = false; f.querySelector('[role=status]').textContent = String(e && e.message || e); }); };
        try { f.querySelector('input').focus(); } catch (e) {}
      }; });
      bx.querySelectorAll('[data-elvdel]').forEach(function (b) { b.onclick = function () { b.disabled = true; api('elvDel', { no: b.getAttribute('data-elvdel') }).then(function () { elvDraw(ov); }, function (e) { b.disabled = false; try { W.toast(e.message, 6000); } catch (er) {} }); }; });
    }, function () { bx.innerHTML = ''; });
  }
  function siteFill(out, list) {
    var box = D.createElement('div'); box.className = 'sb-site'; box.innerHTML = '<p class="sb-hp">현장 정보에 넣을 값을 확인하는 중이에요</p>'; out.appendChild(box);
    api('pubSite', { list: list }).then(function (r) {
      var V = (r && r.vals) || []; if (!V.length) { box.innerHTML = ''; return; }
      box.innerHTML = '<h3 style="margin:12px 0 4px;font-size:16px">현장 정보에 넣기</h3><p class="sb-hp">고른 것만 넣어요. 이미 넣어 둔 값은 처음에 고르지 않았어요. 넣은 값은 \'조회로 넣음\'으로 남고 현장 정보에서 고칠 수 있어요.</p>' +
        V.map(function (x, i) { return '<label style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-top:1px solid #eee;min-height:44px"><input type="checkbox" data-k="' + esc(x.k) + '"' + (x.cur ? '' : ' checked') + ' style="width:22px;height:22px;margin-top:2px"><span><b>' + esc(x.k) + '</b> ' + esc(x.v) + (x.cur ? '<br><span class="sb-hp">지금 값: ' + esc(x.cur) + '</span>' : '') + '</span></label>'; }).join('') +
        '<div class="sb-bt" style="margin-top:8px"><button type="button" class="p" data-a="sfgo">현장 정보에 넣기</button></div><p class="sb-hp sb-sfm" aria-live="polite"></p>';
      var go = box.querySelector('[data-a=sfgo]'), m = box.querySelector('.sb-sfm');
      go.onclick = function () { var ks = []; box.querySelectorAll('input[data-k]').forEach(function (c) { if (c.checked) ks.push(c.getAttribute('data-k')); }); if (!ks.length) { m.textContent = '고른 것이 없어요.'; return; } go.disabled = true; m.textContent = '넣는 중이에요';
        api('pubSite', { list: list, keys: ks }).then(function (w) { m.textContent = '현장 정보에 넣었어요(조회로 넣음): ' + ((w && w.wrote) || []).join(', ') + '. 법정 서식의 그 칸이 이 값으로 채워져요.'; }, function (e) { go.disabled = false; m.textContent = String(e && e.message || e); }); };
    }, function () { box.innerHTML = ''; });
  }
  function kfeeBtn(out, code, papi) {
    var box = D.createElement('div'); box.style.marginTop = '12px';
    box.innerHTML = '<div class="sb-bt"><button type="button" data-a="kfee">관리비 보기 (공개된 달)</button></div><div class="sb-kfee" aria-live="polite"></div>';
    out.appendChild(box);
    var b = box.querySelector('[data-a=kfee]'), o = box.querySelector('.sb-kfee');
    b.onclick = function () {
      b.disabled = true; o.innerHTML = '<p class="sb-hp">불러오는 중이에요</p>';
      papi({ api: 'kfee', code: code }).then(function (r) {
        b.disabled = false;
        if (!r || r.ok === false) { o.innerHTML = '<p class="sb-hp" role="alert">' + esc(r && r.error === '준비 중' ? '관리비 보기는 준비 중이에요' : (r && r.error) || '지금 답하지 않아요 · 잠시 뒤에 다시 해 주세요') + '</p>'; return; }
        var ym = String(r.ym || ''), won = function (n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; };
        o.innerHTML = '<h3 style="margin:8px 0 4px;font-size:16px">' + esc(ym.slice(0, 4) + '년 ' + (+ym.slice(4)) + '월 관리비(단지 전체)') + '</h3><table style="width:100%;border-collapse:collapse">' + (r.rows || []).map(function (x) { return '<tr><th style="text-align:left;font-weight:500;padding:6px 0;border-top:1px solid var(--c-line,#eee)">' + esc(x.k) + '</th><td style="text-align:right;padding:6px 0;border-top:1px solid var(--c-line,#eee)">' + esc(won(x.v)) + '</td></tr>'; }).join('') + '</table><p class="sb-hp">출처: ' + esc(r.src || '국토교통부 K-apt') + '</p>';
      }, function (e) { b.disabled = false; o.innerHTML = '<p class="sb-hp" role="alert">' + esc(String(e && e.message || e)) + '</p>'; });
    };
  }
  function wrntBtn(out, code, papi) {
    var box = D.createElement('div'); box.style.marginTop = '8px';
    box.innerHTML = '<div class="sb-bt"><button type="button" data-a="wrnt">하자담보 기간 보기</button></div><div class="sb-wrnt" aria-live="polite"></div>';
    out.appendChild(box);
    var b = box.querySelector('[data-a=wrnt]'), o = box.querySelector('.sb-wrnt');
    b.onclick = function () {
      b.disabled = true; o.innerHTML = '<p class="sb-hp">불러오는 중이에요</p>';
      papi({ api: 'wrnt', code: code }).then(function (r) {
        b.disabled = false;
        if (!r || r.ok === false) { o.innerHTML = '<p class="sb-hp" role="alert">' + esc(r && r.error === '준비 중' ? '하자담보 기간 보기는 준비 중이에요' : (r && r.error) || '지금 답하지 않아요 · 잠시 뒤에 다시 해 주세요') + '</p>'; return; }
        var L = r.live || [], left = function (n) { return n >= 365 ? Math.floor(n / 365) + '년 ' + (n % 365) + '일' : n + '일'; };
        o.innerHTML = '<h3 style="margin:8px 0 4px;font-size:16px">하자담보 책임기간이 남은 공종 ' + L.length + '개</h3>' +
          (L.length ? '<table class="sb-tb">' + L.map(function (x) { return '<tr><td>' + esc((x.g ? x.g + ' · ' : '') + x.k) + '</td><td>' + esc(left(x.left) + ' 남음' + (x.y ? ' (' + x.y + '년)' : '')) + '</td></tr>'; }).join('') + '</table>' : '<p class="sb-hp">남은 공종이 없어요.</p>') +
          (r.past ? '<p class="sb-hp">기간이 지난 공종 ' + r.past + '개는 뺐어요.</p>' : '') + '<p class="sb-src">출처: ' + esc(r.src || '') + (r.apr ? ' · 사용승인일 ' + esc(r.apr) : '') + '</p>';
      }, function (e) { b.disabled = false; o.innerHTML = '<p class="sb-hp" role="alert">' + esc(String(e && e.message || e)) + '</p>'; });
    };
  }
  function fsafeFind(out, nm, papi) {
    if (String(nm).trim().length < 2) { out.innerHTML = '<p class="sb-hp" role="alert">시설 이름을 두 글자 넘게 넣어 주세요.</p>'; return; }
    out.innerHTML = '<p class="sb-hp">불러오는 중이에요</p>';
    papi({ api: 'fsafe', act: 'find', nm: nm }).then(function (r) {
      if (!r || r.ok === false) { out.innerHTML = '<p class="sb-hp" role="alert">' + esc(r && r.error === '준비 중' ? '점검 기록 찾기는 준비 중이에요' : (r && r.error) || '지금 답하지 않아요 · 잠시 뒤에 다시 해 주세요') + '</p>'; return; }
      var L = r.list || []; if (!L.length) { out.innerHTML = '<p class="sb-hp">그 이름으로 찾은 시설이 없어요 · 다른 이름으로 해 보세요</p>'; return; }
      var SHOP = /식품|접객|상가|숙박|미용|세탁|목욕|노래|유흥|음식|판매|학원|공중위생/, TOP = /놀이|주차|공동주택|아파트/, sk = function (x) { return TOP.test(x.se || '') ? 0 : SHOP.test(x.se || '') ? 2 : 1; };
      L = L.slice().sort(function (p, q) { return sk(p) - sk(q); }); var nShop = L.filter(function (x) { return sk(x) === 2; }).length, nMain = L.length - nShop;
      out.innerHTML = '<p class="sb-hp">' + (nMain ? nMain + '곳을 찾았어요. 우리 시설에서 골라요.' : '놀이시설·주차장으로 보이는 곳이 없어요 · 단지 이름을 더 길게 넣어 보세요.') + (nShop ? ' 가게·식당 ' + nShop + '곳은 아래에 접어 뒀어요.' : '') + '</p>' + L.map(function (x, i) { return (nShop && i === nMain ? '<details class="sb-fshop"><summary class="sb-hp">가게·식당 ' + nShop + '곳 보기</summary>' : '') + '<div style="padding:8px 0;border-top:1px solid var(--c-line,#eee)"><div>' + esc(x.nm) + (x.se ? ' <span class="sb-hp">(' + esc(x.se) + ')</span>' : '') + '</div><div class="sb-hp">' + esc(x.addr) + '</div><div class="sb-bt" style="margin-top:6px"><button type="button" data-fi="' + i + '" data-fk="ci">놀이시설</button><button type="button" data-fi="' + i + '" data-fk="mech">기계식주차장</button></div><div class="sb-fs" aria-live="polite"></div></div>' + (nShop && i === L.length - 1 ? '</details>' : ''); }).join('') + '<p class="sb-src">출처: ' + esc(r.src || '') + '</p>';
      out.querySelectorAll('[data-fk]').forEach(function (bt) { bt.onclick = function () {
        var x = L[+bt.getAttribute('data-fi')], kind = bt.getAttribute('data-fk'), o = bt.parentNode.nextSibling; if (!x) return;
        bt.disabled = true; o.innerHTML = '<p class="sb-hp">불러오는 중이에요</p>';
        papi({ api: 'fsafe', act: 'get', cd: x.cd, kind: kind }).then(function (g) {
          bt.disabled = false;
          if (!g || g.ok === false) { o.innerHTML = '<p class="sb-hp" role="alert">' + esc((g && g.error) || '지금 답하지 않아요') + '</p>'; return; }
          var G = g.list || [], d8 = function (v) { v = String(v || '').replace(/\D/g, ''); return v.length >= 8 ? v.slice(0, 4) + '-' + v.slice(4, 6) + '-' + v.slice(6, 8) : ''; };
          var reg = G.filter(function (y) { return /정기/.test(y.kind || '') && d8(y.to || y.from); })[0], rid = kind === 'ci' ? 'play_insp' : 'mpark_insp';
          o.innerHTML = '<table class="sb-tb">' + G.map(function (y) { return '<tr><td>' + esc(d8(y.from) || y.from || '?') + '</td><td>' + esc([y.kind, y.res].filter(Boolean).join(' · ') + (y.fix ? ' — 지적: ' + y.fix : '')) + '</td></tr>'; }).join('') + '</table>' +
            (reg ? '<div class="sb-bt" style="margin-top:6px"><button type="button" class="p" data-a="fsv">마지막 정기검사일(' + esc(d8(reg.to || reg.from)) + ')을 필수 서류에 넣기</button></div>' : '') + '<p class="sb-src">출처: ' + esc(g.src || '') + '</p>';
          var sv = o.querySelector('[data-a=fsv]'); if (sv) sv.onclick = function () { sv.disabled = true; api('reqDone', { id: rid, date: d8(reg.to || reg.from) }).then(function () { sv.textContent = '필수 서류에 넣었어요 (' + d8(reg.to || reg.from) + ')'; }, function (e) { sv.disabled = false; try { W.toast(String(e && e.message || e), 6000); } catch (er) {} }); };
        }, function (e) { bt.disabled = false; o.innerHTML = '<p class="sb-hp" role="alert">' + esc(String(e && e.message || e)) + '</p>'; });
      }; });
    }, function (e) { out.innerHTML = '<p class="sb-hp" role="alert">' + esc(String(e && e.message || e)) + '</p>'; });
  }
  function engyBtn(out, q, papi) {
    var box = D.createElement('div'); box.style.marginTop = '8px';
    box.innerHTML = '<div class="sb-bt"><button type="button" data-a="engy">에너지 사용 보기 (작년 같은 달과)</button></div><div class="sb-engy" aria-live="polite"></div>';
    out.appendChild(box);
    var b = box.querySelector('[data-a=engy]'), o = box.querySelector('.sb-engy');
    b.onclick = function () {
      b.disabled = true; o.innerHTML = '<p class="sb-hp">불러오는 중이에요</p>';
      papi(q).then(function (r) {
        b.disabled = false;
        if (!r || r.ok === false) { o.innerHTML = '<p class="sb-hp" role="alert">' + esc(r && r.error === '준비 중' ? '에너지 사용 보기는 준비 중이에요' : (r && r.error) || '지금 답하지 않아요 · 잠시 뒤에 다시 해 주세요') + '</p>'; return; }
        var ymT = function (v) { v = String(v || ''); return v.slice(0, 4) + '년 ' + (+v.slice(4)) + '월'; }, n = function (v, u) { return v == null ? '-' : Number(v).toLocaleString('ko-KR') + (u || ''); };
        var pct = function (a, b) { if (a == null || b == null || !b) return ''; var d = Math.round((a - b) / b * 100); return d === 0 ? ' (같음)' : ' (' + (d > 0 ? d + '% 늘어남' : -d + '% 줄어듦') + ')'; };
        o.innerHTML = '<h3 style="margin:8px 0 4px;font-size:16px">' + esc(ymT(r.ym) + ' 에너지 사용 · ' + ymT(r.ym0) + '과 비교') + '</h3><table class="sb-tb">' + (r.rows || []).map(function (x) {
          var u = x.k === '난방' ? '' : (x.u ? ' ' + x.u : ''), now = x.qty != null ? n(x.qty, u) : '', was = x.qty0 != null ? n(x.qty0, u) : '';
          if (x.won != null || x.won0 != null) { now = now + (x.won != null ? ' · ' + n(x.won, '원') : ''); was = was + (x.won0 != null ? ' · ' + n(x.won0, '원') : ''); }
          return '<tr><td>' + esc(x.k) + '</td><td>' + esc((now || '-') + pct(x.qty != null ? x.qty : x.won, x.qty0 != null ? x.qty0 : x.won0)) + '<br><span class="sb-hp">작년 ' + esc(was || '-') + '</span></td></tr>'; }).join('') + '</table>' + ((r.rows || []).some(function (x) { return x.k === '난방' && x.qty != null; }) ? '<p class="sb-hp">난방 사용량은 단지가 K-apt에 올린 숫자 그대로예요. 단지마다 단위가 달라 단위는 빼고 보여 줘요.</p>' : '') + '<p class="sb-src">출처: ' + esc(r.src || '') + (r.addr ? ' · ' + esc(r.addr) : '') + '</p>';
      }, function (e) { b.disabled = false; o.innerHTML = '<p class="sb-hp" role="alert">' + esc(String(e && e.message || e)) + '</p>'; });
    };
  }
  function khistBtn(out, code, papi) {
    var box = D.createElement('div'); box.style.marginTop = '8px';
    box.innerHTML = '<div class="sb-bt"><button type="button" data-a="khist">유지관리 이력 보기</button></div><div class="sb-khist" aria-live="polite"></div>';
    out.appendChild(box);
    var b = box.querySelector('[data-a=khist]'), o = box.querySelector('.sb-khist');
    b.onclick = function () {
      b.disabled = true; o.innerHTML = '<p class="sb-hp">불러오는 중이에요</p>';
      papi({ api: 'khist', code: code }).then(function (r) {
        b.disabled = false;
        if (!r || r.ok === false) { o.innerHTML = '<p class="sb-hp" role="alert">' + esc(r && r.error === '준비 중' ? '유지관리 이력 보기는 준비 중이에요' : (r && r.error) || '지금 답하지 않아요 · 잠시 뒤에 다시 해 주세요') + '</p>'; return; }
        var L = r.list || [], d8 = function (v) { v = String(v || '').replace(/\D/g, ''); return v.length >= 8 ? v.slice(0, 4) + '-' + v.slice(4, 6) + '-' + v.slice(6, 8) : v; }, lf = function (n) { return n == null ? '' : n < 0 ? ' · 수선 주기 ' + (-n) + '일 지남' : ' · 다음 수선까지 ' + n + '일'; };
        o.innerHTML = '<h3 style="margin:8px 0 4px;font-size:16px">K-apt 유지관리 이력 ' + (r.n || L.length) + '건' + (r.late ? ' · 수선 주기 지난 것 ' + r.late + '건' : '') + '</h3><table class="sb-tb sb-tw">' + L.slice(0, 40).map(function (x) { return '<tr><td>' + esc(x.part + ' · ' + [x.kind, x.how].filter(Boolean).join(' ')) + '</td><td>' + esc((x.done ? d8(x.done) + ' 공사' : '') + (x.y ? ' · ' + x.y + '년 주기' : '') + lf(x.y ? x.left : null)) + '</td></tr>'; }).join('') + '</table>' + (L.length > 40 ? '<p class="sb-hp">' + (L.length - 40) + '건 더 있어요.</p>' : '') + '<p class="sb-src">출처: ' + esc(r.src || '') + '</p>';
      }, function (e) { b.disabled = false; o.innerHTML = '<p class="sb-hp" role="alert">' + esc(String(e && e.message || e)) + '</p>'; });
    };
  }
  function pubRes(k, r) {
    if (!r || r.ok === false) return '<p class="sb-hp" role="alert">' + esc((r && r.error) || '받지 못했어요') + '</p>';
    var row = function (a, b) { return '<tr><td>' + esc(a) + '</td><td>' + esc(b == null || b === '' ? '-' : b) + '</td></tr>'; }, src = '<p class="sb-src">출처: ' + esc(r.src || '') + '</p>', T = function (h) { return '<table class="sb-tb">' + h + '</table>'; };
    if (k === 'bld') return (r.list || []).map(function (x) { return T(row('건물', x.nm || x.dong) + row('주소', x.addr) + row('주용도', x.use) + row('연면적', x.area == null ? '' : x.area.toLocaleString() + '㎡') + row('층수', '지상 ' + (x.up || 0) + ' · 지하 ' + (x.down || 0)) + row('사용승인일', x.apr) + row('승강기', x.elv ? x.elv + '대' : '') + row('구조', x.str)); }).join('') + src;
    if (k === 'elev') return T((r.list || []).map(function (x) { return row(x.day || '?', [x.kind, x.res, x.to ? '유효 ' + x.to + '까지' : ''].filter(Boolean).join(' · ')); }).join('')) + '<div class="sb-bt" style="margin-top:8px"><button type="button" class="p" data-a="elsv">다음 검사일을 법정 기한에 넣기</button></div>' + src;
    if (k === 'biz') return T((r.list || []).map(function (x) { return row(x.b, (x.st || x.tax || '조회 안 됨') + (x.end ? ' (폐업일 ' + x.end + ')' : '')); }).join('')) + src;
    if (k === 'kapt') return T(row('단지', r.nm) + row('주소', r.addr) + row('세대 · 동', (r.hh || '-') + '세대 · ' + (r.dong || '-') + '개 동') + row('사용승인일', r.apr) + row('난방 · 관리', [r.heat, r.mgr].filter(Boolean).join(' · ')) + row('복도', r.hall)) + src;
    if (k === 'shop') return '<p class="sb-hp">' + (r.n || 0) + '곳</p>' + T((r.list || []).map(function (x) { return row(x.n + (x.b ? ' ' + x.b : ''), x.c + ' · ' + x.a); }).join('')) + src;
    return '';
  }

  var ABOUT = {"mail":"rlatpdud527@gmail.com"}, OP = 'AISC Company';
  var APPADS = null;
  var BOOK = { on: true, text: '전기제국 1권 · 무료로 보기', url: 'https://m.yes24.com/goods/detail/205911930' }, BK = 'sl:bookx', BOOK_HIDE = 30 * DAY;
  function book() {
    var o = { on: BOOK.on, text: BOOK.text, url: BOOK.url }, b = PUBF && PUBF.promo;
    if (b) { if (b.on === false) o.on = false; if (typeof b.text === 'string' && b.text.trim()) o.text = b.text.trim().slice(0, 60); if (/^https:\/\/[a-z0-9.-]+(\/[\w\-.\/%]*)?$/i.test(b.url || '')) o.url = b.url; }
    return o;
  }
  var BKI = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>';
  function bookHtml(o, x) { return '<a class="sb-book" href="' + esc(o.url) + '" target="_blank" rel="noopener noreferrer"><span class="sb-bki">' + BKI + '</span><span class="sb-bkt"><small>수업이 안 들렸다면, 이야기로 처음부터</small><b>' + esc(o.text) + '</b></span><em aria-hidden="true">›</em></a>' + (x ? '<button type="button" class="sb-bkx" aria-label="이 카드 30일 동안 닫기">닫기</button>' : ''); }
  var SOON_DEF = [['PC로 잠깐 보내기', '폰 자료를 사무실 PC에서 열어 출력'], ['공동주택관리법 정기 업무 달력', '법에 정한 주기 업무를 달력에'], ['점검표 틀 · 공문 작성 · 수리 보고서', '자주 쓰는 서류를 틀로']];
  var STORE_DEF = { play: '준비 중 · 출시 예정', ios: '준비 중 · 일정 미정' };
  function soonList() {
    var A = (PUBF && PUBF.about) || {}, L = Array.isArray(A.soon) && A.soon.length ? A.soon.filter(function (x) { return Array.isArray(x) && x[0]; }).slice(0, 12).map(function (x) { return [String(x[0]).slice(0, 40), String(x[1] || '').slice(0, 60)]; }) : SOON_DEF;
    var St = (PUBF && PUBF.store) || {}, pn = (St.play && St.play.note) || STORE_DEF.play, inn = (St.ios && St.ios.note) || STORE_DEF.ios;
    return L.concat([['구글 플레이 앱', pn.replace(/^준비 중\s*·?\s*/, '')], ['아이폰 앱', inn.replace(/^준비 중\s*·?\s*/, '')]]);
  }
  function soonHtml(withMail) {
    var A = (PUBF && PUBF.about) || {}, mail = (ABOUT && ABOUT.mail) || A.mail || '';
    return '<div class="sb-soon"><b>추가 예정 기능</b>' + soonList().map(function (x) { return '<div class="sb-sr"><span><b>' + esc(x[0]) + '</b>' + (x[1] ? '<small>' + esc(x[1]) + '</small>' : '') + '</span><em>준비 중</em></div>'; }).join('') +
      '<div class="sb-sm">먼저 필요한 기능을 알려 주세요' + (!withMail && mail ? ' · 위 문의 메일로' : '') + (withMail && mail ? ' · <a href="mailto:' + esc(mail) + '?subject=' + encodeURIComponent('시설ERP 기능 요청') + '">' + esc(mail) + '</a>' : '') + '</div></div>';
  }
  W.__SOON = function () { css(); only(); var ov = D.createElement('div'); ov.className = 'sb-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '추가 예정 기능');
    ov.innerHTML = '<div class="sb-sh">' + soonHtml(1) + '<div class="sb-bt"><button type="button" data-a="x">닫기</button></div></div>'; D.body.appendChild(ov);
    var close = function () { ov.remove(); }; ov.onclick = function (e) { if (e.target === ov) close(); }; ov.querySelector('[data-a=x]').onclick = close; };
  var SVR = null, SVSEEN = 0, SVIO = 0;
  function aboutSeen() {
    if (SVSEEN) return true;
    try { var c = D.querySelector('.sb-about'); if (c && !SVIO && W.IntersectionObserver) { SVIO = 1; var io = new W.IntersectionObserver(function (es) { for (var i = 0; i < es.length; i++) if (es[i].isIntersecting) { io.disconnect(); SVSEEN = 1; addAbout(); return; } }); io.observe(c); } } catch (e) {}
    return false;
  }
  function verLine() {
    var cv = String((W.__CDP && W.__CDP.cv) || ''), sv = SVR || String(W.__SVER || '');
    if (!cv) return '';
    if (!sv && SVR == null && aboutSeen()) { SVR = ''; try { var t = lsg('sl:cdt'), cl = W.__CDP && W.__CDP.cl; if (t && t.t && Date.now() < t.e - 120000 && cl && typeof cl.call === 'function') cl.call('ping', {}).then(function (r) { SVR = String((r && r.sv) || '').slice(0, 40); if (SVR) { W.__SVER = SVR; addAbout(); } }, function () {}); } catch (e) {} }
    return '화면 판 ' + cv.slice(0, 40) + (sv ? ' · 서버 판 ' + sv : '');
  }
  function aboutRows() {
    var A = (PUBF && PUBF.about) || {}, mail = (ABOUT && ABOUT.mail) || A.mail || '', where, bak = '';
    if (ME.demo) where = '예시 현장이라 저장되지 않아요';
    else if (LOCAL) { where = '이 기기 안(' + (W.FacAndroid ? '시설ERP 앱' : '이 브라우저') + ')에만 저장돼요'; var lb = null; try { var I = W.__LCP && W.__LCP.info(); lb = I && I.lastBackup; } catch (e) {} bak = lb ? '마지막 백업 ' + new Date(lb + 9 * 36e5).toISOString().slice(0, 10) + (Date.now() - lb > 7 * DAY ? ' · 7일이 지났어요' : '') : '아직 백업 파일을 받지 않았어요'; }
    else { var tm = teamMe(); where = tm && tm.role && tm.role !== '소유자' ? '팀 책임자의 구글 드라이브(앱 전용 공간)에 저장돼요' : '내 구글 드라이브(앱 전용 공간)에 저장돼요'; bak = '관리 화면 설정의 백업에서 받아요'; }
    var R = [['운영', A.op || OP], ['문의', mail ? '<a href="mailto:' + esc(mail) + '">' + esc(mail) + '</a>' : '', 1], ['버전', verLine()], ['자료 저장', where], ['백업', bak], ['사업자등록번호', A.biz || ''], ['주소', A.addr || '']];
    return R.filter(function (r) { return r[1]; }).map(function (r) { return '<div class="sb-ar"><span>' + esc(r[0]) + '</span><span>' + (r[2] ? r[1] : esc(r[1])) + '</span></div>'; }).join('');
  }
  function addAbout() {
    var sec = D.getElementById(SEC); if (!sec) return; var c = sec.querySelector('.sb-about');
    if (!c) { c = D.createElement('section'); c.className = 'sb-about';
      c.setAttribute('role', 'region'); c.setAttribute('aria-label', '앱 정보'); sec.appendChild(c); }
    var o = book(), h = '<b>앱 정보</b>' + aboutRows() + '<div class="sb-al"><a href="privacy.html" target="_blank" rel="noopener">개인정보처리방침</a><a href="terms.html" target="_blank" rel="noopener">이용약관</a></div>' + soonHtml() + (o.on && o.url ? bookHtml(o, false) : '');
    if (c.dataset.h !== h) { c.innerHTML = h; c.dataset.h = h; }
  }

  function adPaid() { var p = W.SL_POL; return !!(p && typeof p === 'object' && (p.plan === 'paid' || p.plan === 'grant')); }
  function adOff() { var p = W.SL_POL; return adPaid() || !!(p && typeof p === 'object' && p.ads === false); }
  function appAd() {
    var C = typeof APPADS !== 'undefined' ? APPADS : null; if (!C || !C.s || W.FacAndroid) return false;
    var p = W.SL_POL; if (!p || typeof p !== 'object' || !p.plan) return false;
    var a = D.getElementById('adbar'); if (!a || a.querySelector('ins.' + C.k)) return false;
    var u = D.createElement('ins'); u.className = C.k; u.setAttribute('style', 'display:block;position:absolute;left:0;right:0;top:0;bottom:0;overflow:hidden');
    u.setAttribute('data-ad-client', C.c); u.setAttribute('data-ad-slot', C.s); u.setAttribute('data-ad-format', 'auto'); u.setAttribute('data-full-width-responsive', 'true');
    a.appendChild(u);
    if (!W.__slAppAdJs) { W.__slAppAdJs = 1; var j = D.createElement('script'); j.async = true; j.src = C.src; j.crossOrigin = 'anonymous'; D.head.appendChild(j); }
    try { (W[C.k] = W[C.k] || []).push({}); } catch (e) {}
    setTimeout(function () { if (u.getAttribute('data-ad-status') === 'unfilled' && u.parentNode) u.parentNode.removeChild(u); }, 5000);
    return true;
  }
  function adSync() {
    if (!adOff()) { try { appAd(); } catch (e) {} return false; }
    var a = D.getElementById('adbar'); if (a) a.style.display = 'none'; D.body.classList.remove('ads');
    try { if (W.FacAndroid && typeof W.FacAndroid.setAds === 'function') W.FacAndroid.setAds(false); } catch (e) {}
    return true;
  }
  function adWire() {
    adSync(); setTimeout(adSync, 0); setTimeout(adSync, 1500);
    var t = W.entTake; if (typeof t === 'function' && !t.__ad) { var f = function () { var r = t.apply(this, arguments); adSync(); return r; }; f.__ad = 1; W.entTake = f; }
  }

  function adsOn() { var a = D.getElementById('adbar'); return !!(W.FacAndroid || (a && a.offsetParent) || D.body.classList.contains('ads')); }
  function addBook() {
    var hm = D.getElementById('p-home'); if (!hm) return; var o = book(), c = hm.querySelector('#ui3-book'), x = +(lsg(BK) || 0), sub = !!(FI && FI.sub);
    var hide = !o.on || !o.url || sub || (x && Date.now() - x < BOOK_HIDE);
    if (hide) { if (c) c.remove(); return; }
    if (!c) { c = D.createElement('div'); c.id = 'ui3-book'; c.className = 'sb-bkh'; hm.appendChild(c); }
    var h = bookHtml(o, true); if (c.dataset.h !== h) { c.innerHTML = h; c.dataset.h = h; c.querySelector('.sb-bkx').onclick = function () { lss(BK, Date.now()); c.remove(); }; }
    c.classList.toggle('sb-adsep', adsOn());
    if (hm.lastElementChild !== c && !hm.querySelector('#fv-grid')) hm.appendChild(c);
  }
  function paintAbout() { try { addAbout(); addBook(); } catch (e) {} }
  (function () { var st = D.createElement('style'); st.textContent = '.sb-about{margin:24px 4px 8px;padding:16px 0 0;border-top:1px solid var(--g-300,#d1d5db)}.sb-about > b{font-size:var(--fs-sec,18px)}' + '.sb-about .sb-ar{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--g-200,#e5e7eb);font-size:var(--fs-body,15px);line-height:1.5}.sb-about .sb-ar:first-of-type{margin-top:8px}.sb-about .sb-ar span:first-child{flex:none;width:96px;color:var(--g-700,#374151)}.sb-about .sb-ar span:last-child{flex:1;min-width:0;color:var(--g-900,#111827);word-break:break-all}' +
    '.sb-about a{color:var(--c-pri-tx,#0f766e)}.sb-about .sb-al{display:flex;gap:16px;flex-wrap:wrap;padding:10px 0 4px;border-top:1px solid var(--g-200,#e5e7eb)}.sb-about .sb-al a{display:inline-flex;align-items:center;min-height:44px;font-size:var(--fs-body,15px)}' +
    '.sb-soon{margin-top:12px;padding-top:10px;border-top:1px solid var(--g-200,#e5e7eb)}.sb-soon > b{display:block;font-size:var(--fs-body,15px);margin-bottom:4px}.sb-sr{display:flex;align-items:center;gap:8px;padding:8px 0}.sb-sr span{flex:1;min-width:0;display:flex;flex-direction:column}.sb-sr span b{font-size:15px;font-weight:600}.sb-sr small{font-size:13px;color:var(--g-700,#374151)}.sb-sr em{flex:none;font-style:normal;font-size:13px;font-weight:600;padding:2px 8px;border-radius:6px;background:var(--g-100,#f3f4f6);color:var(--g-700,#374151)}.sb-sm{font-size:14px;color:var(--g-700,#374151);padding:8px 0 0}.sb-sm a{color:var(--c-pri-tx,#0f766e)}' +
    '@media (prefers-color-scheme:dark){.sb-sr small,.sb-sm{color:#cbd5e1}.sb-sr em{background:#1f2937;color:#cbd5e1}.sb-soon{border-color:#2a3344}}' +
    '.sb-book{display:flex;align-items:center;gap:12px;min-height:56px;margin-top:12px;padding:12px;border:1px dashed var(--g-300,#d1d5db);border-radius:12px;color:var(--g-900,#111827)!important;text-decoration:none;background:transparent}.sb-bki{flex:none;color:var(--g-700,#374151);display:flex}.sb-bkt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.sb-bkt small{font-size:var(--fs-cap,13px);color:var(--g-700,#374151)}.sb-bkt b{font-size:var(--fs-body,15px);font-weight:600;line-height:1.4}.sb-book em{font-style:normal;color:var(--g-500,#535d6b)}' +
    '.sb-bkh{position:relative;margin:24px 0 8px}.sb-bkh .sb-book{margin:0;padding-right:72px}.sb-bkx{position:absolute;right:4px;top:50%;transform:translateY(-50%);min-height:44px!important;min-width:56px;background:none!important;border:0!important;box-shadow:none!important;color:var(--g-700,#374151)!important;font-size:var(--fs-cap,13px)!important;font-weight:600}.sb-bkh.sb-adsep{margin-bottom:72px}' +
    '@media (prefers-color-scheme:dark){.sb-about .sb-ar span:first-child,.sb-bki,.sb-bkt small,.sb-bkx{color:#cbd5e1!important}.sb-about .sb-ar span:last-child,.sb-book{color:#e5e7eb!important}.sb-about .sb-ar,.sb-about .sb-al{border-color:#2a3344}.sb-book{border-color:#475569}}';
    D.head.appendChild(st); })();
  function tipLines() {
    var LCM = LOCAL;
    return { talk: '자동 서류 정리 — 호실과 한 일을 적으면 업무일지에 들어가요. 하자는 "하자 905호 욕실 천장 물 샘"처럼 \'하자\'를 넣어 적으면 하자대장에도 올라가요', cw: '민원 접수·처리 — 같은 호실 예전 조치를 보여 주고 일지에 남겨요', cal: LCM ? '앞으로 할 일정 — 5주 안 일정을 한곳에 모아요' : '공용 일정 — 같은 현장 근무자끼리 함께 봐요', hr: '근무표·휴가 — 근무형태를 정하면 근무표가 채워져요' };
  }
  window.ui3TipX = function (k) { lss('ui3tip:' + k, 1); var e = document.getElementById('ui3-tip-' + k); if (e) e.remove(); };
  function tabTips() {
    if (!TEAM) return;
    var L = tipLines(); Object.keys(L).forEach(function (k) {
      var pg = document.getElementById('p-' + k); if (!pg || lsg('ui3tip:' + k)) return; var c = document.getElementById('ui3-tip-' + k);
      if (!c) { c = document.createElement('div'); c.id = 'ui3-tip-' + k; c.className = 'ui3-tip'; c.innerHTML = '<span></span><button type="button" class="ui3-tipx" aria-label="이 설명 닫기" data-k="' + k + '">닫기</button>'; c.lastChild.onclick = function () { ui3TipX(k); }; pg.insertBefore(c, pg.firstChild); }
      else if (pg.firstChild !== c) pg.insertBefore(c, pg.firstChild);
      if (c.firstChild.textContent !== L[k]) c.firstChild.textContent = L[k];
    });
  }
  (function () { var st = D.createElement('style'); st.textContent = '.ui3-tip{display:flex;align-items:center;gap:8px;margin:0 0 8px;padding:4px 4px 4px 12px;border-left:3px solid var(--c-pri,#0F766E);font-size:var(--fs-cap,13px);line-height:1.45;color:var(--g-700,#374151)}.ui3-tip span{flex:1}.ui3-tipx{flex:none;min-height:44px!important;min-width:48px;background:none!important;border:0!important;box-shadow:none!important;color:var(--g-700,#374151)!important;font-size:var(--fs-cap,13px)!important}@media (prefers-color-scheme:dark){.ui3-tip,.ui3-tipx{color:#cbd5e1!important}}'; D.head.appendChild(st); })();

  function buyCore(o) {
    function tg() { try { return o.tag ? String(o.tag() || '') : ''; } catch (e) { return ''; } }
    var POLK = 'sl:polat' + tg(), H6 = 6 * 36e5, IT = {}, Q = Promise.resolve(), busy = 0, last = '';
    var MSG = {
      web: '구독은 시설ERP 앱(플레이 스토어)에서 할 수 있어요. 앱에서 같은 구글 계정으로 들어오면 여기서 구독할 수 있어요',
      ready: '결제 확인 서버가 아직 준비 중이에요. 결제는 플레이에 남아 있으니, 준비되면 [구매 복원]을 눌러 주세요',
      pend: '결제 대기 중이에요. 결제가 끝나면 앱을 다시 열거나 [구매 복원]을 눌러 주세요',
      owned: '이미 구독 중이에요. 구매 내역을 확인해서 이 현장에 연결할게요',
      net: '인터넷 연결을 확인하고 다시 시도해 주세요. 결제는 플레이에 남아 있어요 — [구매 복원]으로 다시 확인할 수 있어요',
      wait: '결제를 확인하는 중이에요. 잠깐만요',
      none: '복원할 구독이 없어요',
      cancel: '결제를 취소했어요',
      fail: '결제를 확인하지 못했어요. 잠시 뒤 [구매 복원]을 눌러 주세요'
    };
    function say(m, ms, quiet) { last = m; if (!quiet) try { o.toast(m, ms || 6000); } catch (e) {} }
    function bridge() { var A = o.bridge(); return A && typeof A.playBuy2 === 'function' ? A : null; }
    function okUrl(u) { return typeof u === 'string' && /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(u) ? u : ''; }
    function payUrl() { return Promise.resolve(o.payUrl()).then(okUrl, function () { return ''; }); }
    function nonce(r) { return o.api('entNonce', r ? { r: 1 } : {}).then(function (n) { if (!n || !/^s[0-9a-f]{12}$/.test(String(n.site || '')) || !/^[0-9a-f]{16}$/.test(String(n.sid || '')) || !/^[0-9a-f]{16,64}$/.test(String(n.n || ''))) throw new Error('현장 번호를 받지 못했어요'); return n; }); }
    function jget(u) { return o.fetch(u, { method: 'GET', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }).then(function (x) { return x.json(); }); }
    function jpost(u, b) { return o.fetch(u, { method: 'POST', body: JSON.stringify(b), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }).then(function (x) { return x.json(); }); }
    function put(doc) {
      return o.api('entPut', { doc: doc }).then(function (r) {
        if (!r || !r.ok) return { ok: false, why: String((r && r.why) || '정책을 저장하지 못했어요') };
        try { o.lss('sl:poldoc', { p: String(doc.p || ''), s: String(doc.s || ''), k: String(doc.k || '') }); } catch (e) {}
        if (r.ent) { try { if (typeof o.win.entTake === 'function') o.win.entTake(r.ent); else if (r.ent.sl && typeof r.ent.sl === 'object') o.win.SL_POL = r.ent.sl; } catch (e) {} }
        else {
          var d = null; try { d = JSON.parse(o.b64u(String(doc.p || ''))); } catch (e) { d = null; }
          if (!d || !d.sl || typeof d.sl !== 'object') return { ok: false, why: '정책을 읽지 못했어요' };
          o.win.SL_POL = d.sl;
        }
        try { var bd = d || JSON.parse(o.b64u(String(doc.p || ''))); o.win.SL_BLD = bd && Array.isArray(bd.bld) && bd.bld.length ? bd.bld : null; o.lss('sl:bld', o.win.SL_BLD); } catch (e) {}
        try { var fd = d || JSON.parse(o.b64u(String(doc.p || ''))); o.win.SL_FR = !!(fd && fd.fr === 1); o.lss('sl:fron', o.win.SL_FR ? 1 : null); } catch (e) {}
        var was = o.lsg('sl:polplan'); o.lss('sl:polplan', String((o.win.SL_POL || {}).plan || ''));
        o.lss(POLK, o.now()); try { o.changed(r.ent || null); } catch (e) {}
        return { ok: true, ent: r.ent || null, sl: o.win.SL_POL, was: was };
      });
    }
    function policy(force) {
      var T = tg(); POLK = 'sl:polat' + T;
      var la = +o.lsg(POLK) || 0, lp = T ? o.lsg('sl:polat') : null; if (lp != null) la = Math.min(la, +lp || 0);
      if (!force && o.now() - la < H6) return Promise.resolve({ ok: true, skip: 1 });
      if (!force && o.now() - (+o.lsg('sl:poltry' + T) || 0) < 36e5) return Promise.resolve({ ok: false, skip: 2 });
      o.lss('sl:poltry' + T, o.now());
      return payUrl().then(function (u) {
        if (!u) return { ok: false, why: 'ready' };
        return nonce(1).then(function (n) {
          return jget(u + '?v=policy&site=' + n.site + '&sid=' + n.sid + '&n=' + n.n + '&sl=1').then(function (d) { if (!d || !d.p || !d.s) return { ok: false, why: String((d && d.error) || '정책 없음') }; return put(d).then(function (r) { try { if (r && r.ok) teamSeen(u, n.site, d); } catch (e) {} return r; }); }).then(function (r) { if (r && r.ok) { o.lss('sl:poltry' + T, null); if (T) o.lss('sl:polat', o.now()); } return r; });
        });
      }).catch(function (e) { return { ok: false, why: String(e && e.message || e) }; });
    }
    function integrity(tok) {
      var A = o.bridge(); if (!A || typeof A.integrity !== 'function') return Promise.resolve('');
      return new Promise(function (res) { var t = o.later(function () { if (IT[tok]) { delete IT[tok]; res(''); } }, 10000); IT[tok] = function (it) { o.clear(t); delete IT[tok]; res(String(it || '')); }; try { A.integrity(tok); } catch (e) { o.clear(t); delete IT[tok]; res(''); } });
    }
    function verify(p, quiet) {
      if (!p || !p.token || !p.productId) return Promise.resolve({ ok: false });
      if (!quiet) busy++;
      var job = function () {
        if (!quiet) say(MSG.wait, 30000);
        return payUrl().then(function (u) {
          if (!u) { say(MSG.ready, 8000, quiet); return { ok: false, state: 'NOT_READY' }; }
          return Promise.all([nonce(), integrity(String(p.token))]).then(function (a) {
            var n = a[0];
            return jpost(u, { product: String(p.productId), token: String(p.token), uid: n.site, site: n.site, sid: n.sid, n: n.n, it: a[1], pol: 1 }).then(function (r) {
              r = r || {};
              if (r.pending) { say(MSG.pend, 8000, quiet); return { ok: false, pending: true }; }
              if (r.state === 'NOT_READY') { say(String(r.error || MSG.ready), 8000, quiet); return { ok: false, state: 'NOT_READY' }; }
              if (!r.ok) { say(String(r.error || MSG.fail), 8000, quiet); return { ok: false, state: String(r.state || ''), error: String(r.error || '') }; }
              var fin = function (pr) { if (pr && pr.ok) { say('구독이 켜졌어요' + (r.until ? ' (' + r.until + '까지)' : ''), 6000, quiet && pr.was === 'paid'); return { ok: true, until: String(r.until || ''), product: String(r.product || '') }; } say('결제는 확인됐어요. 화면에 반영하지 못했어요 — 앱을 다시 열어 주세요 (' + ((pr && pr.why) || '') + ')', 8000, quiet); return { ok: false, paid: true }; };
              return (r.pol && r.pol.p ? put(r.pol) : policy(true)).then(fin);
            });
          });
        }).catch(function (e) { var m = String(e && e.message || e); say(/fetch|network|Failed|인터넷/i.test(m) ? MSG.net : m, 8000, quiet); return { ok: false, error: m }; })
          .then(function (x) { if (!quiet) busy--; return x; }, function (e) { if (!quiet) busy--; throw e; });
      };
      var run = Q.then(job, job); Q = run.then(function () {}, function () {}); return run;
    }
    var userRestore = 0;
    var OWN = {}, TEAMP = null, SEATN = { sisulerp_solo: 1, sisulerp_duo: 2, sisulerp_team3: 3, sisulerp_team5: 5, sisulerp_team10: 10, sisulerp_team20: 20, sisulerp_site50: 50, sisulerp_site100: 100, sisulerp_site: 999, sisulerp_hq: 999 };
    function own(x) { if (x && x.productId && x.token && (x.state === 1 || x.state === '1') && !x.pending) OWN[String(x.productId)] = String(x.token); }
    function curTeam(id) { var k, best = null; for (k in OWN) if (k !== id && (SEATN[k] || 0) >= 2 && (!best || SEATN[k] > SEATN[best])) best = k; return best ? { pid: best, token: OWN[best] } : null; }
    function teamSeen(u, site, doc) {
      var pd = null; try { pd = JSON.parse(o.b64u(String(doc.p || ''))); } catch (e) { pd = null; }
      if (!pd || !pd.paid || (+pd.paid.seats || 0) < 3) return; TEAMP = { u: u, site: site, doc: { p: String(doc.p), s: String(doc.s), k: String(doc.k || '') } }; pause();
    }
    function pause() {
      var t = OWN.sisulerp_solo; if (!t || !TEAMP || o.now() - (+o.lsg('sl:defat') || 0) < 20 * 36e5) return;
      o.lss('sl:defat', o.now());
      jpost(TEAMP.u, { kind: 'defer', token: t, product: 'sisulerp_solo', teamSite: TEAMP.site, pol: TEAMP.doc }).then(function (r) {
        if (r && r.ok && r.deferred) say('팀을 쓰는 동안 개인 구독(1인 관리자)은 멈춰요. 다음 결제는 ' + String(r.until || '') + '로 미뤄졌어요', 8000);
      }, function () {});
    }
    function onPlay(j) {
      if (!j || typeof j !== 'object') return false;
      if (j.type === 'integrity') { var w = IT[j.for]; if (w) { w(j.it || ''); return true; } return false; }
      if (j.type === 'purchase') { own(j.p); verify(j.p, false); pause(); return true; }
      if (j.type === 'pending') { say(MSG.pend, 8000); return true; }
      if (j.type === 'owned') { say(MSG.owned, 6000); restore(true); return true; }
      if (j.type === 'restore') {
        var u = userRestore; userRestore = 0;
        var L = (j.list || []).filter(function (x) { return x && x.token && x.productId && (x.state === 1 || x.state === '1') && !x.pending; });
        if (!L.length) { if ((j.list || []).some(function (x) { return x && x.pending; })) say(MSG.pend, 8000, !u); else say(MSG.none, 5000, !u); return true; }
        L.forEach(function (x) { own(x); verify(x, !u); }); pause(); return true;
      }
      if (j.type === 'cancel') { say(MSG.cancel, 4000); return true; }
      if (j.type === 'error') { say(String(j.msg || '결제 중 문제가 생겼어요'), 6000); return true; }
      return false;
    }
    function restore(user) { var A = bridge(); if (!A || typeof A.playRestore !== 'function') { if (user) say(MSG.web, 7000); return false; } userRestore = user ? 1 : 0; try { A.playRestore(); } catch (e) { return false; } return true; }
    function buy(id, plan) {
      var A = bridge(); if (!A) { say(MSG.web, 7000); return Promise.resolve({ ok: false, web: true }); }
      if (busy) { say(MSG.wait, 4000); return Promise.resolve({ ok: false, busy: true }); }
      return payUrl().then(function (u) {
        if (!u) { say(MSG.ready, 8000); return { ok: false, state: 'NOT_READY' }; }
        return nonce().then(function (n) {
          var cur = (SEATN[id] || 0) >= 2 ? curTeam(String(id)) : null;
          if (cur && typeof A.playChange === 'function') {
            var up = (SEATN[id] || 0) > (SEATN[cur.pid] || 0);
            say(up ? '인원을 늘려요. 이번 결제일까지 남은 날만큼 차액만 지금 결제돼요' : '인원을 줄여요. 지금 요금제는 다음 결제일까지 쓰고, 그날부터 새 요금이에요', 7000);
            A.playChange(String(id), n.site, String(plan || ''), cur.token, up ? 'up' : 'down'); return { ok: true, site: n.site, change: up ? 'up' : 'down' };
          }
          A.playBuy2(String(id), n.site, String(plan || '')); return { ok: true, site: n.site };
        });
      }).catch(function (e) { var m = String(e && e.message || e); say(m, 6000); return { ok: false, error: m }; });
    }
    function boot(delay) {
      if (!o.auto()) return Promise.resolve({ ok: true, skip: 'auto' });
      return new Promise(function (res) {
        o.later(function () {
          var p = policy(false);
          if (bridge() && o.now() - (+o.lsg('sl:rstat') || 0) >= H6) { o.lss('sl:rstat', o.now()); restore(false); }
          o.every(function () { policy(false); }, 30 * 60e3);
          p.then(res, function () { res({ ok: false }); });
        }, delay == null ? 8000 : delay);
      });
    }
    function friend() {
      return Promise.resolve(o.token ? o.token() : '').then(function (at) {
        at = String(at || ''); if (!at) throw new Error('구글 로그인을 먼저 해 주세요');
        return payUrl().then(function (u) {
          if (!u) return { ok: false, error: MSG.ready };
          return nonce(1).then(function (n) { return jpost(u, { kind: 'friend', site: n.site, at: at }); });
        });
      }).then(function (r) {
        r = r && typeof r === 'object' ? r : { ok: false };
        if (r.ok && /^\d{4}-\d{2}-\d{2}$/.test(String(r.until || ''))) { try { o.lss('sl:friend', String(r.until)); } catch (e) {} say('지인 이용권이 이 현장에 들어왔어요 · ' + r.until + '까지 구독 기능을 무료로 써요', 8000); return r; }
        if (r.ended || r.none) { try { o.lss('sl:friend', null); } catch (e) {} }
        say(String(r.error || '지인 이용권을 받지 못했어요'), 8000); return r;
      }).catch(function (e) { var m = String(e && e.message || e); say(m, 6000); return { ok: false, error: m }; });
    }
    function kindOf(id) { id = String(id || ''); var cur = (SEATN[id] || 0) >= 2 ? curTeam(id) : null; return cur ? ((SEATN[id] || 0) > (SEATN[cur.pid] || 0) ? 'up' : 'down') : ''; }
    return { kindOf: kindOf, ownSolo: function () { return !!OWN.sisulerp_solo; }, seatsOf: function (id) { return SEATN[String(id || '')] || 0; }, buy: buy, restore: restore, onPlay: onPlay, policy: policy, verify: verify, friend: friend, boot: boot, isApp: function () { return !!bridge(); }, last: function () { return last; }, busy: function () { return busy; }, MSG: MSG };
  }

  var PAYP = {};
  var PLANS = [['sisulerp_solo', '1인 관리자', 1], ['sisulerp_site', '팀(단지) · 인원 무제한', 999, 1], ['sisulerp_hq', '본사', 999, 1]];
  function basePlans(pp) {
    var L = pp && Array.isArray(pp.plans) ? pp.plans : [], seen = {}, out = [];
    L.forEach(function (x) { if (!x || !x.plan) return; var k = String(x.plan), c = seen[k]; if (!c) { c = seen[k] = { id: k, period: String(x.period || ''), price: String(x.price || ''), base: !x.offer }; out.push(c); } else if (!x.offer && !c.base) { c.price = String(x.price || c.price); c.period = String(x.period || c.period); c.base = true; } });
    return out;
  }
  function monthYear(pp) { var b = basePlans(pp); if (b.length !== 2) return null; var m = b.filter(function (x) { return x.period === 'P1M'; })[0], y = b.filter(function (x) { return x.period === 'P1Y'; })[0]; return m && y && m.price && y.price ? { m: m, y: y } : null; }
  function monthPrice(pp) { if (!pp) return ''; var my = monthYear(pp); if (my) return my.m.price; var b = basePlans(pp).filter(function (x) { return x.period === 'P1M' && x.price; })[0]; if (b) return b.price; return pp.price && String(pp.period || '') !== 'P1Y' ? String(pp.price) : ''; }
  function priceTail(price, period) { return price ? ' · ' + price + (String(period || '') === 'P1Y' ? '/년' : '/월') : ''; }
  var BLD_ID = /^sisulerp_bld_[123s]$/, BLD_ASK = '현장정보에 소방 등급을 넣어 주세요';
  function bldList() { var L = W.SL_BLD !== undefined ? W.SL_BLD : lsg('sl:bld'); return Array.isArray(L) ? L.filter(function (x) { return x && BLD_ID.test(String(x.id || '')) && /^(특급|[123]급)$/.test(String(x.grade || '')); }) : []; }
  function bldPick() { var L = bldList(); if (!L.length) return null; var g = String((FI && FI.fireGrade) || ''); if (!g) return { ask: true }; var x = L.filter(function (b) { return b.grade === g; })[0]; return x ? { id: String(x.id), name: '건물 단위 (소방 ' + x.grade + ')', seats: +x.seats || 0 } : null; }
  function planList(all) { var L = PLANS.filter(function (p) { return all || !p[3] || PAYP[p[0]]; }).map(function (p) { return [p[0], p[1]]; }), b = bldPick(); if (b && b.id) L.push([b.id, b.name]); return L; }
  function planBtn(id, label, plan) { return '<button type="button" data-id="' + esc(id) + '"' + (plan ? ' data-plan="' + esc(plan) + '"' : '') + '>' + esc(label) + '</button>'; }
  function planRows() {
    var h = planList().map(function (p) {
      var pp = PAYP[p[0]], my = monthYear(pp);
      if (my) return '<div class="sb-yr" data-for="' + esc(p[0]) + '" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' + planBtn(p[0], p[1] + priceTail(my.m.price, 'P1M'), my.m.id) + planBtn(p[0], p[1] + priceTail(my.y.price, 'P1Y'), my.y.id) + '</div>';
      return planBtn(p[0], p[1] + (pp && pp.price ? priceTail(pp.price, pp.period) : ''), '');
    }).join(''), b = bldPick();
    if (b && b.ask) h += '<p class="sb-hp" data-bld="ask">' + esc(BLD_ASK) + '</p>';
    return h;
  }
  function planWire(box, B) {
    var bs = box.querySelectorAll('[data-id]');
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function (e) { var t = e.currentTarget; payAsk(t, B, t.getAttribute('data-id'), t.getAttribute('data-plan') || ''); };
  }
  function payLines(B, id, plan) {
    var pp = PAYP[id] || {}, k = typeof B.kindOf === 'function' ? B.kindOf(id) : '', bp = basePlans(pp).filter(function (x) { return x.id === plan; })[0];
    var price = bp && bp.price ? bp.price + (bp.period === 'P1Y' ? '/년' : '/월') : monthPrice(pp) ? monthPrice(pp) + '/월' : '';
    var L = [];
    L.push(k === 'up' ? '오늘: 이번 결제일까지 남은 날만큼 차액만 내요. 금액은 플레이 결제 창에 나와요' : k === 'down' ? '오늘: 내는 돈 없어요. 지금 요금제는 다음 결제일까지 그대로예요' : '오늘: ' + (price || '플레이 결제 창에 나오는 금액') + (pp && basePlans(pp).some(function (x) { return !x.base; }) ? ' (무료 체험이 있으면 결제 창에 먼저 나와요)' : ''));
    L.push(k === 'up' ? '다음 결제: 결제일은 그대로, 그날부터 새 요금' + (price ? ' ' + price : '') : k === 'down' ? '다음 결제: 다음 결제일부터 새 요금' + (price ? ' ' + price : '') : '다음 결제: ' + (bp && bp.period === 'P1Y' ? '1년' : '한 달') + ' 뒤 같은 날 자동으로 · 플레이 스토어에서 언제든 해지');
    if ((typeof B.seatsOf === 'function' ? B.seatsOf(id) : 0) >= 3 && typeof B.ownSolo === 'function' && B.ownSolo()) L.push('1인 관리자 구독: 팀을 쓰는 동안 멈추고, 팀이 끝나면 남은 날부터 이어져요');
    else if ((typeof B.seatsOf === 'function' ? B.seatsOf(id) : 0) >= 3) L.push('1인 관리자 구독이 있으면 팀을 쓰는 동안 멈추고, 끝나면 남은 날부터 이어져요');
    else L.push('나중에 팀에 들어가면 팀을 쓰는 동안 멈추고, 끝나면 남은 날부터 이어져요');
    L.push('자료: 지금 기록은 그대로 남아요. 구독을 끝내도 보고 내려받을 수 있어요');
    return L;
  }
  function payAsk(t, B, id, plan) {
    var sh = t.closest ? t.closest('.sb-sh') : null, ov = t.closest ? t.closest('.sb-ov') : null;
    if (!sh || !ov) { B.buy(id, plan); return; }
    var name = (planList(1).filter(function (p) { return p[0] === id; })[0] || [id, id])[1], L = payLines(B, id, plan);
    sh.innerHTML = '<h2>' + esc(name) + '</h2><ul class="sb-four" style="margin:8px 0 12px;padding-left:18px;line-height:1.55">' + L.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="sb-bt"><button type="button" data-a="go">결제 창 열기</button><button type="button" data-a="back">뒤로</button></div>';
    sh.querySelector('[data-a=go]').onclick = function () { ov.remove(); B.buy(id, plan); };
    sh.querySelector('[data-a=back]').onclick = function () { ov.remove(); try { buyOpen(B); } catch (e) {} };
  }
  function planAsk(ids) { try { var A = W.FacAndroid; if (ids.length && A && typeof A.playProducts === 'function') A.playProducts(ids.join(',')); } catch (e) {} }
  function planRefresh() {
    var box = D.getElementById('sb-buy-plans'); if (!box || !W.__BUY) return;
    var h = planRows(); if (box.dataset.h !== h) { box.innerHTML = h; box.dataset.h = h; planWire(box, W.__BUY); }
    var b = bldPick(); if (b && b.id && !PAYP[b.id] && !planRefresh.asked) { planRefresh.asked = 1; planAsk([b.id]); }
  }
  var TEAM_ONLY = '결제는 현장 책임자만 할 수 있어요', TEAM_FREE = '직원은 무료로 들어와요. 결제는 팀을 만든 사람만 해요';
  function teamMe() { try { var f = W.__CDP && W.__CDP.bk && W.__CDP.bk.team, t = typeof f === 'function' ? f() : null; return t && typeof t === 'object' ? t : null; } catch (e) { return null; } }
  function payer() { var t = teamMe(); return !t || !t.role || t.role === '소유자'; }
  var PRICE_NOW = '지금은 전부 무료예요';
  var PRICE_L = ['개인: 무료 (서류 뽑기·현장 공공정보 조회는 하루 5회까지)', '1인 관리자 월 4,900원: 혼자 일하는 소장·센터장·선임관리자용 · 서류 무제한 작성 · 자동 동기화', '팀 기능: 별도 구독 예정 · 팀(단지) 인원 제한 없음 · 본사는 본사와 단지를 따로'];
  var PRICE_W = ['유지 비용이 드는 일부 기능은 월 4,900원 구독으로 바뀔 수 있어요.', '서버 사용량이 늘면 운영비 때문에 추후 유료로 바뀔 수 있어요.'];
  function priceHtml(now) { return '<div class="sb-price" data-price="1" style="margin:8px 0">' + (now ? '<b>' + esc(PRICE_NOW) + '</b>' : '') + '<p class="sb-hp" style="margin:6px 0 2px">앞으로는 이렇게 바뀔 예정이에요</p><ul>' + PRICE_L.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="sb-hp">' + esc(PRICE_W.join(' ')) + '</p></div>'; }
  function benHtml() { return '<div class="sb-ben"><b>구독하면 (모든 요금제)</b><ul>' + benLines().map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }
  function teamHtml() { return '<p class="sb-hp sb-tmn" style="margin-top:10px"><b>팀(단지) · 인원 무제한</b>: 1인 관리자 혜택 전부 + 팀 같이 쓰기 · 인수인계 확인 서명·승인<br>' + esc(TEAM_FREE) + ' · 본사는 본사 구독과 단지 구독을 따로 해요</p>'; }
  function friendHtml(on, pay) {
    var u = String(lsg('sl:friend') || ''), t = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), live = /^\d{4}-\d{2}-\d{2}$/.test(u) && u >= t;
    if ((on || !pay) && !live) return '';
    if (!live && !(W.SL_FR || lsg('sl:fron'))) return '';
    return '<div class="sb-fr" style="margin-top:12px">' + (live ? '<p class="sb-hp" data-fr="on"><b>지인 이용권</b>: ' + esc(u) + '까지 구독 기능을 무료로 써요</p>' :
      '<p class="sb-hp">지인 이용권을 받았다면 그 구글 계정으로 로그인한 채로 눌러 주세요</p><div class="sb-bt"><button type="button" data-a="friend">지인 이용권 받기</button></div>') + '</div>';
  }
  function buyOpen(B) {
    css(); only(); var app = B.isApp(), pol = W.SL_POL || {}, on = pol.plan === 'paid' || !!(FI && FI.sub);
    var ov = D.createElement('div'); ov.className = 'sb-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '구독');
    var st = on ? '구독 중이에요' : pol.plan === 'beta' || (FI && FI.beta) ? '무료 기간이에요 · 구독 기능이 열려 있어요' : '무료로 쓰는 중이에요';
    var pay = payer(); if (!pay) app = false;
    var rows = app ? planRows() : '';
    ov.innerHTML = '<div class="sb-sh"><h2>구독</h2><div class="sb-pr" id="sb-buy-st">' + esc(st) + '<small>' + esc(!pay ? TEAM_ONLY : app ? '고른 인원만큼 같이 써요 · 약정 없음 · 플레이 스토어에서 언제든 해지' : B.MSG.web) + '</small></div>' +
      (on ? '' : priceHtml(pol.plan === 'beta' || !!(FI && FI.beta) || !pol.plan)) +
      benHtml() +
      (app ? '<div class="sb-bt" id="sb-buy-plans">' + rows + '</div>' + teamHtml() + '<div class="sb-bt" style="margin-top:8px"><button type="button" data-a="restore">구매 복원</button></div><p class="sb-hp" style="margin-top:10px">경비 처리용 영수증은 플레이 스토어 결제 내역에서 받을 수 있어요</p>' : '') +
      (!pay ? '<p class="sb-hp" data-pay="owner" role="note">' + esc(TEAM_ONLY) + '</p>' : !app ? teamHtml() : '') +
      friendHtml(on, pay) +
      '<div class="sb-bt" style="margin-top:8px"><button type="button" data-a="x">닫기</button></div></div>';
    D.body.appendChild(ov);
    var close = function () { ov.remove(); }; ov.onclick = function (e) { if (e.target === ov) close(); }; ov.querySelector('[data-a=x]').onclick = close;
    var rb = ov.querySelector('[data-a=restore]'); if (rb) rb.onclick = function () { close(); B.restore(true); };
    var fb = ov.querySelector('[data-a=friend]'); if (fb) fb.onclick = function () { fb.disabled = true; fb.textContent = '확인하는 중이에요'; B.friend().then(function (r) { if (r && r.ok) { close(); try { var f = W.__BUY && W.__BUY.refresh; (typeof f === 'function' ? f(true) : B.policy(true)).catch(function () {}); } catch (e) {} } else { fb.disabled = false; fb.textContent = '지인 이용권 받기'; } }); };
    var pb = ov.querySelector('#sb-buy-plans'); if (pb) { pb.dataset.h = rows; planWire(pb, B); }
    if (!app && pay) try { W.toast(B.MSG.web, 7000); } catch (e) {}
    if (app) { planRefresh.asked = 0; planAsk(planList(1).map(function (p) { return p[0]; }));  if (bldList().length) info().then(function () { planRefresh(); }, function () {}); }
  }
  function buyWire() {
    if (LOCAL || ME.demo || !W.__CDP || W.__BUY) return;
    var B = buyCore({
      api: api, fetch: function (u, op) { return W.fetch(u, op); }, bridge: function () { return W.FacAndroid || null; },
      payUrl: function () { return info().then(function (r) { return r && r.payUrl; }); },
      token: function () { return W.__CDP && typeof W.__CDP.token === 'function' ? W.__CDP.token() : ''; },
      toast: function (m, ms) { if (typeof W.toast === 'function') W.toast(m, ms); },
      lsg: lsg, lss: lss, now: function () { return Date.now(); }, win: W,
      tag: function () { var k = String(W.K || (W.__B || {}).K || ''), h = 0x811c9dc5; if (!k) return ''; for (var i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return ':' + (TEAM ? 't' : 'a') + h.toString(16); },
      auto: function () { return location.protocol === 'https:' || !!lsg('sl:payauto'); },
      b64u: function (t) { var b = atob(t.replace(/-/g, '+').replace(/_/g, '/') + '===='.slice(t.length % 4 || 4)), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new TextDecoder().decode(u); },
      later: function (f, ms) { return setTimeout(f, ms); }, clear: function (t) { clearTimeout(t); }, every: function (f, ms) { return setInterval(f, ms); },
      changed: function () { FIP = null; var c = D.querySelector('.sb-card'); if (c) c.remove(); try { adSync(); } catch (e) {} }
    });
    W.__BUY = B;
    var OFFT = 0, refresh = function (force) {
      return B.policy(true).then(function (r) {
        return api('entInfo', {}).then(function (x) { try { if (x && x.ent && typeof W.entTake === 'function') W.entTake(x.ent); else if (x && (x.offline != null || x.lock != null) && typeof W.entTake === 'function') W.entTake(x); } catch (e) {} return r; }, function () { return r; });
      });
    };
    W.__BUY.refresh = refresh;
    var entHook = function () {
      var t = W.entTake;
      if (typeof t === 'function' && !t.__pol) {
        var f = function (n) { var r = t.apply(this, arguments); try { if (n && (n.offline || n.lock === 'policy') && Date.now() - OFFT > 6e5) { OFFT = Date.now(); setTimeout(function () { refresh(); }, 0); } } catch (e) {} return r; };
        f.__pol = 1; f.__ad = t.__ad; W.entTake = f;
      }
      var c = W.entCheck;
      if (typeof c === 'function' && !c.__pol) {
        var g = function () { OFFT = Date.now(); refresh().then(function (r) { if (typeof W.toast === 'function') W.toast(r && r.ok ? '확인됐어요' : '아직 확인되지 않았어요. 잠시 뒤 다시 눌러 주세요', 4000); }); };
        g.__pol = 1; W.entCheck = g;
      }
    };
    entHook(); setTimeout(entHook, 0); setTimeout(entHook, 1500);
    var hook = function () {
      var old = W.onPlay;
      if (old && old.__buy) return;
      var f = function (j) {
        if (j && j.type === 'products') { (j.list || []).forEach(function (x) { if (x && x.id) PAYP[x.id] = x; }); planRefresh(); }
        if (B.onPlay(j)) return;
        if (typeof old === 'function') try { return old(j); } catch (e) {}
      };
      f.__buy = 1; W.onPlay = f;
      W.payOpen = function () { buyOpen(B); }; W.payBuy = function (id) { B.buy(id, ''); };
    };
    hook(); setTimeout(hook, 0); setTimeout(hook, 1500);
    B.boot();
  }
  var LIM = {
    docfree: { t: '서류를 횟수 없이 뽑으려면 구독해요', l: BEN_OLD, ben: 1, s: '구독하면 서류·서식을 횟수 없이 뽑고, 달력 넣기·월말 초안·증빙 묶음도 돼요', p: '1인 관리자 요금제부터' },
    teampaid: { t: '팀은 팀(단지) 요금제부터예요', get l() { return LINES['맞교대·팀 공유']; }, s: '팀(단지) 요금제부터 팀을 같이 써요 (1인 관리자 요금제는 팀이 안 돼요)', p: '팀(단지) · 인원 무제한' },
    teamseats: { t: '팀 자리가 다 찼어요', l: ['더 큰 요금제(팀(단지) · 인원 무제한)로 바꾸면 팀원을 더 넣을 수 있어요', '안 쓰는 팀원을 정지하면 그 자리가 비어요', '자리 수에는 팀을 만든 사람도 들어가요 · 직원은 무료로 들어와요'], s: '팀 자리가 다 찼어요 — 더 큰 요금제로 바꾸거나 안 쓰는 팀원을 정지해 주세요', p: '맞교대 2인 · 팀 5·10·20인' }
  };
  var SEATS_RE = /자리가 다 찼어요/;
  var RCPT = '경비 처리용 영수증은 플레이 스토어 결제 내역에서 받을 수 있어요';
  function limWhy(s) { var PR = W.P1PROTO || {}, WH = PR.WHY || {}; s = String(s == null ? '' : s); for (var k in LIM) if (WH[k] && s.indexOf(WH[k]) >= 0) return k; if (SEATS_RE.test(s)) return 'teamseats'; if (WH.docfree && PR.docfreeText && (s.indexOf(PR.docfreeText(null)) >= 0 || /이번 달 무료 출력 \d+번을 이미 썼어요|오늘 무료 횟수\(\d+회\)를 다 썼어요/.test(s))) return 'docfree'; return ''; }
  function payGo() { try { if (typeof W.payOpen === 'function') return W.payOpen(); } catch (e) {} try { W.toast(TEAM ? '구독은 현장 책임자가 [구독 보기]에서 할 수 있어요' : B_WEB(), 7000); } catch (e) {} }
  function B_WEB() { return (W.__BUY && W.__BUY.MSG && W.__BUY.MSG.web) || '구독은 시설ERP 앱(플레이 스토어)에서 할 수 있어요'; }
  function limSheet(k) {
    var L = LIM[k]; if (!L) return; css(); only();
    var ov = D.createElement('div'); ov.className = 'sb-ov sb-limov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '구독 안내');
    var LL = L.ben ? benLines() : L.l;
    ov.innerHTML = '<div class="sb-sh"><h2>' + esc(L.t) + '</h2><ul>' + LL.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><div class="sb-pr">' + esc(L.p) + '<small>' + esc(RCPT) + ' · 지금 기록은 구독하지 않아도 계속 보고 내려받을 수 있어요</small></div>' +
      '<div class="sb-bt"><button type="button" class="p" data-a="go">구독 보기</button><button type="button" data-a="later">나중에</button></div></div>';
    D.body.appendChild(ov); markSeen('lim:' + k);
    var close = function () { ov.remove(); };
    ov.onclick = function (e) { if (e.target === ov) close(); };
    ov.querySelector('[data-a=later]').onclick = close;
    ov.querySelector('[data-a=go]').onclick = function () { close(); payGo(); };
    try { ov.querySelector('[data-a=go]').focus(); } catch (e) {}
  }
  function limToast() {
    var o = W.toast; if (typeof o !== 'function' || o.__lim) return false;
    var f = function (h) { var k = limWhy(h); if (k && !betaNow() && !seenToday('lim:' + k)) { limSheet(k); return; } return o.apply(this, arguments); };
    f.__lim = 1; if (o.__sb) f.__sb = o.__sb; W.toast = f; return true;
  }
  function limMark(el) {
    if (!el || el.nodeType !== 1 || el.closest('.sb-ov,.sb-lim,#toast')) return;
    var k = limWhy(el.textContent), nx = el.nextElementSibling, has = nx && nx.classList && nx.classList.contains('sb-lim');
    if (!k || betaNow()) { if (has) nx.remove(); return; }
    for (var i = 0; i < el.children.length; i++) if (limWhy(el.children[i].textContent)) { if (has) nx.remove(); return limMark(el.children[i]); }
    if (has && nx.getAttribute('data-k') === k) return; if (has) nx.remove();
    css(); var d = D.createElement('div'); d.className = 'sb-lim'; d.setAttribute('data-k', k);
    d.innerHTML = '<span>' + esc(LIM[k].s + (LIM[k].ben ? benTail() : '')) + '</span><button type="button" class="m" data-a="lim-go">구독 보기</button>';
    d.querySelector('button').onclick = payGo; el.parentNode.insertBefore(d, el.nextSibling);
  }
  function limWire() {
    if (LOCAL || !W.MutationObserver || W.__LIMW) return; W.__LIMW = 1;
    limToast() || setTimeout(limToast, 600);
    var see = function (n) { if (!n) return; if (n.nodeType === 3) limMark(n.parentElement); else if (n.nodeType === 1 && !(n.classList && n.classList.contains('sb-lim'))) limMark(n); };
    try { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'characterData') see(m.target); else for (var j = 0; j < m.addedNodes.length; j++) see(m.addedNodes[j]); } }).observe(D.body, { childList: true, characterData: true, subtree: true }); } catch (e) {}
    try { var st = D.createElement('style'); st.textContent = '.sb-lim{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:6px 0 8px;padding:8px 10px;border-radius:12px;background:#f0fdfa;color:#134e4a;font-size:var(--fs-body,15px);line-height:1.5}.sb-lim span{flex:1 1 200px}.sb-lim button{flex:none;min-height:44px}@media (prefers-color-scheme:dark){.sb-lim{background:#0f2a27;color:#99f6e4}}'; D.head.appendChild(st); } catch (e) {}
  }
  var BETA_NOTICE_DAYS = 30;
  function betaEnd() {
    var u = !LOCAL && FI && FI.beta && FI.betaUntil ? FI.betaUntil : PUBF && PUBF.betaOn && PUBF.betaUntil ? PUBF.betaUntil : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(u))) return null;
    var days = Math.round((Date.parse(u + 'T00:00:00+09:00') - Date.parse(today() + 'T00:00:00+09:00')) / DAY);
    return days >= 0 && days <= BETA_NOTICE_DAYS ? { until: u, days: days } : null;
  }
  function betaExtra() { var a = BEN.filter(function (x) { return (x.k === 'gcal' || x.k === 'autobak') && benHas(x.k); }).map(function (x) { return x.s; }); return a.length ? '·' + a.join('·') + '은' : '는'; }
  function betaHidden(u) { try { return W.localStorage.getItem('entN:' + u) === '1'; } catch (e) { return false; } }
  function betaCard() {
    var hm = D.getElementById('p-home'), c = D.getElementById('sb-beta'); if (!hm || TEAM) return;
    var b = betaEnd(), eng = D.getElementById('ent-n');
    if (!b || betaHidden(b.until) || eng || (W.SL_POL && (W.SL_POL.plan === 'paid' || W.SL_POL.plan === 'grant')) || (FI && FI.sub)) { if (c) c.remove(); return; }
    var md = (+b.until.slice(5, 7)) + '월 ' + (+b.until.slice(8, 10)) + '일', h = '<b>무료 기간이 ' + md + '에 끝나요' + (b.days ? ' (' + b.days + '일 남음)' : ' (오늘까지)') + '</b>' +
      (LOCAL ? '<div class="mt">폰 안 현장은 계속 무료예요. 구글 계정 연결(같이 쓰기·자동 백업)은 그 뒤 구독 기능이에요.</div><div class="sb-row"><button type="button" class="m" data-a="x">닫기</button></div>'
        : '<div class="mt">끝나면 달력 넣기·월말 자동 초안·증빙 묶음·서류 횟수 없이 뽑기' + betaExtra() + ' 구독 기능이 돼요' + (benHas('ads') ? ' (구독하면 광고도 안 나와요)' : '') + '. 지금까지 기록은 그대로예요.</div><div class="mt">' + esc(RCPT) + '</div><div class="sb-row"><button type="button" class="m" data-a="go">구독 보기</button><button type="button" class="m" data-a="x">닫기</button></div>');
    if (!c) { c = D.createElement('div'); c.id = 'sb-beta'; c.className = 'card sb-card'; c.setAttribute('role', 'status'); hm.insertBefore(c, hm.firstChild); }
    if (c.dataset.h === h) return; c.innerHTML = h; c.dataset.h = h; css();
    c.querySelector('[data-a=x]').onclick = function () { try { W.localStorage.setItem('entN:' + b.until, '1'); } catch (e) {} c.remove(); };
    var g = c.querySelector('[data-a=go]'); if (g) g.onclick = payGo;
  }
  var PN_K = 'sl:pn', PN_DAYS = 60, PN_OFF = [7, 1], PN_MAX = 60;
  function pnA() { var A = W.FacAndroid; return A && typeof A.schedule === 'function' ? A : null; }
  function pnGate() { var p = W.SL_POL; return !(p && typeof p === 'object' && p.ics === false); }
  function pnOn() { return lsg(PN_K) === 1; }
  function pnLG() { try { return typeof LG !== 'undefined' && Array.isArray(LG) ? LG : null; } catch (e) { return null; } }
  function pnYmd(s) { var m = /^(\d{4})-?(\d{2})-?(\d{2})/.exec(String(s || '').trim()); return m ? m[1] + '-' + m[2] + '-' + m[3] : ''; }
  function pnList(L, now) {
    now = now == null ? Date.now() : now; var out = [], end = now + PN_DAYS * DAY;
    (L || []).forEach(function (x, i) {
      var d = pnYmd(x && x.due); if (!d || !x.n) return;
      var due = Date.parse(d + 'T09:00:00+09:00'); if (!(due >= now - DAY) || due > end) return;
      PN_OFF.forEach(function (off) {
        var at = due - off * DAY; if (at <= now) return;
        var w = new Date(at + 9 * 36e5).toISOString().slice(0, 19) + '+09:00';
        out.push({ id: ('lg' + (x.row != null ? String(x.row) : 'i' + i) + '_' + d.replace(/-/g, '') + '_' + off).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 48),
          title: String('[법정] ' + x.n + (off === 1 ? ' · 내일까지' : ' · ' + off + '일 남음')).slice(0, 80),
          whenISO: w, body: ['기한 ' + d].concat([x.c, x.why, x.who].filter(Boolean)).join(' · ').slice(0, 200) });
      });
    });
    out.sort(function (a, b) { return a.whenISO < b.whenISO ? -1 : a.whenISO > b.whenISO ? 1 : 0; });
    return out.slice(0, PN_MAX);
  }
  var PN_SENT = null;
  function pnSync() {
    var A = pnA(); if (!A || ME.demo) return;
    try {
      if (!pnOn() || !pnGate()) { if (PN_SENT !== '' && (PN_SENT !== null || (typeof A.scheduled === 'function' && A.scheduled() > 0))) A.clearSchedule(); PN_SENT = ''; return; }
      var L = pnLG(); if (!L) return;
      var j = JSON.stringify(pnList(L)); if (j === PN_SENT) return;
      A.schedule(j); PN_SENT = j;
    } catch (e) {}
  }
  function pnToggle(on) {
    var A = pnA(); if (!A) return;
    if (!on) { lss(PN_K, null); pnSync(); pnBand(); try { W.toast('폰 알림을 껐어요 · 예약한 알림을 지웠어요', 4000); } catch (e) {} return; }
    lss(PN_K, 1);
    var st = ''; try { st = typeof A.notifyState === 'function' ? A.notifyState() : 'on'; } catch (e) {}
    var done = function (ok) { pnSync(); pnBand(); try { W.toast(ok ? '법정 기한 7일 전·1일 전 아침에 폰이 알려 줘요' : '알림이 꺼져 있어요 · 폰 설정 › 앱 › 시설ERP › 알림에서 켜 주세요', 5000); } catch (e) {} };
    if (st === 'ask') {
      var prev = W.onNotifyPerm;
      W.onNotifyPerm = function (ok) { W.onNotifyPerm = prev; done(!!ok); };
      try { A.askNotify(); } catch (e) { W.onNotifyPerm = prev; done(false); }
    } else done(st !== 'off');
  }
  function pnBand() {
    var A = pnA(), hd = D.getElementById('lg-head'); if (!A || !hd || ME.demo) return;
    var box = hd.querySelector('.sb-pn');
    if (!pnGate()) { if (box) box.remove(); return; }
    if (!box) { box = D.createElement('div'); box.className = 'sb-pn bt'; hd.appendChild(box); }
    var on = pnOn(), h = '<label style="display:flex;align-items:center;gap:8px;min-height:44px"><input type="checkbox" data-a="pn"' + (on ? ' checked' : '') + ' style="width:22px;height:22px"> 폰 알림 받기 <small class="mt">' + (on ? '기한 7일 전·1일 전 아침 · 이 폰에서만' : '꺼짐') + '</small></label>';
    if (box.dataset.h !== h) { box.innerHTML = h; box.dataset.h = h; box.querySelector('[data-a=pn]').onchange = function (e) { pnToggle(!!e.target.checked); }; }
    var ics = D.getElementById('lg-ics'); if (ics && typeof A.saveFile === 'function' && !ics.__pn) { ics.__pn = 1; ics.onclick = pnIcs; }
    pnCal();
  }
  function pnCal() {
    var A = pnA(), list = D.getElementById('lg-list'), L = pnLG(); if (!A || typeof A.calInsert !== 'function' || !list || !L) return;
    var its = Array.prototype.filter.call(list.children, function (e) { return e.classList && e.classList.contains('it') && !e.id; });
    if (its.length !== L.length) return;
    its.forEach(function (e, i) {
      var x = L[i], d = pnYmd(x && x.due), bt = e.querySelector('.bt'); if (!d || !bt || bt.querySelector('.sb-cal')) return;
      var b = D.createElement('button'); b.type = 'button'; b.className = 'm sm sb-cal'; b.textContent = '달력'; b.setAttribute('aria-label', (x.n || '') + ' 폰 달력에 넣기');
      b.onclick = function () { var ok = false; try { ok = !!A.calInsert('[법정] ' + (x.n || ''), d, [x.c, x.why, x.who].filter(Boolean).join(' · ')); } catch (er) {} if (!ok) try { W.toast('폰에 달력 앱이 없어요 · [폰 달력에 넣기 (.ics)]를 써 주세요', 5000); } catch (er) {} };
      bt.appendChild(b);
    });
  }
  function pnIcs() {
    var A = pnA(), L = (pnLG() || []).filter(function (x) { return x.due; });
    if (!L.length) { try { W.toast('기한 잡힌 항목이 없어요'); } catch (e) {} return; }
    if (typeof W.lgIcsText !== 'function' || !A || typeof A.saveFile !== 'function') { try { W.lgIcs(); } catch (e) {} return; }
    var ok = false; try { ok = !!A.saveFile('시설ERP_법정기한.ics', 'text/calendar', W.btoa(unescape(encodeURIComponent(W.lgIcsText(L))))); } catch (e) { ok = false; }
    try { W.toast(ok ? '다운로드 › 시설ERP 폴더에 달력 파일을 저장했어요. 파일을 열면 폰 달력에 ' + L.length + '건이 들어가요' : '저장하지 못했어요 · 기한마다 [달력]을 눌러 주세요', 6000); } catch (e) {}
  }
  function pnStart() {
    if (TEAM || !pnA()) return;
    W.facOpen = function (w) { if (w !== 'due') return; try { if (typeof W.show === 'function' && D.getElementById('p-chk')) W.show('chk'); else if (typeof W.tab === 'function') W.tab('chk'); } catch (e) {} setTimeout(function () { var e = D.getElementById('lg-list'); if (e && e.scrollIntoView) e.scrollIntoView(); }, 400); };
    try { var A = pnA(); if (typeof A.takeOpen === 'function' && A.takeOpen() === 'due') setTimeout(function () { W.facOpen('due'); }, 600); } catch (e) {}
    var f = W.drawLg; if (typeof f === 'function' && !f.__pn) { var g = function () { var r = f.apply(this, arguments); try { pnBand(); } catch (e) {} setTimeout(pnSync, 0); return r; }; g.__pn = 1; W.drawLg = g; }
    pnBand(); pnSync();
  }
  W.__SUBPN = { list: pnList, sync: pnSync, toggle: pnToggle, band: pnBand, start: pnStart, ics: pnIcs };
  var PN_KK = 'sl:pnk', PN_KINDS = [['lg', '법정 기한', 1, null], ['lease', '임대차 만료', 1, [30, 7]], ['pm', '설비 정비', 0, [1]], ['meter', '검침 일정', 0, [1]]], PN_QS = 22, PN_QE = 7, PN_MORE = null, PN_MT = 0;
  function pnKinds() { var v = lsg(PN_KK), o = {}; PN_KINDS.forEach(function (k) { o[k[0]] = v && typeof v === 'object' && (k[0] in v) ? !!v[k[0]] : !!k[2]; }); return o; }
  function pnQuiet(iso) {
    var t = Date.parse(iso); if (isNaN(t)) return iso;
    var k = new Date(t + 9 * 36e5), h = k.getUTCHours(); if (h < PN_QS && h >= PN_QE) return iso;
    if (h >= PN_QS) k.setUTCDate(k.getUTCDate() + 1); k.setUTCHours(PN_QE, 0, 0, 0); return k.toISOString().slice(0, 19) + '+09:00';
  }
  function pnMoreList(M, now, kk) {
    now = now == null ? Date.now() : now; kk = kk || pnKinds(); var out = [], end = now + PN_DAYS * DAY;
    ((M && M.list) || []).forEach(function (x) {
      var kd = PN_KINDS.filter(function (k) { return x && k[0] === x.k; })[0]; if (!kd || !kd[3] || !kk[x.k] || !x.n) return;
      var d = pnYmd(x.due); if (!d) return; var due = Date.parse(d + 'T09:00:00+09:00'); if (!(due >= now - DAY) || due > end) return;
      kd[3].forEach(function (off) {
        var at = due - off * DAY; if (at <= now) return;
        out.push({ id: (String(x.id || x.k) + '_' + d.replace(/-/g, '') + '_' + off).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 48),
          title: String('[' + kd[1] + '] ' + x.n + (off === 1 ? ' · 내일' : ' · ' + off + '일 남음')).slice(0, 80),
          whenISO: new Date(at + 9 * 36e5).toISOString().slice(0, 19) + '+09:00', body: (kd[1] + ' ' + d).slice(0, 200) });
      });
    });
    return out;
  }
  var pnList0 = pnList;
  pnList = function (L, now) {
    var kk = pnKinds(), a = (kk.lg ? pnList0(L, now) : []).concat(pnMoreList(PN_MORE, now, kk));
    a.forEach(function (q) { q.whenISO = pnQuiet(q.whenISO); });
    a.sort(function (x, y) { return x.whenISO < y.whenISO ? -1 : x.whenISO > y.whenISO ? 1 : 0; }); return a.slice(0, PN_MAX);
  };
  function pnSvNew() { try { return typeof W.__svAtLeast === 'function' && !!W.__svAtLeast('20261219e'); } catch (e) { return false; } }
  function pnMoreLoad() {
    var A = pnA(), kk = pnKinds(); if (!A || ME.demo || !pnOn() || typeof W.run !== 'function' || !pnSvNew()) return;
    if (!kk.lease && !kk.pm && !kk.meter) return; if (Date.now() - PN_MT < 6 * 36e5) return; PN_MT = Date.now();
    try { W.run('appApi', ['pnMore', {}], function (r) { PN_MORE = r && Array.isArray(r.list) ? r : { list: [] }; pnSync(); }); } catch (e) {}
  }
  function pnKindsUI() {
    var box = D.querySelector('#lg-head .sb-pn'), cur = box && box.querySelector('.sb-pnk');
    if (!box || !pnOn() || !pnSvNew()) { if (cur) cur.remove(); return; }
    var kk = pnKinds(), h = '<div class="sb-pnk mt" style="display:flex;flex-wrap:wrap;gap:4px 12px">' + PN_KINDS.map(function (k) { return '<label style="display:flex;align-items:center;gap:6px;min-height:40px"><input type="checkbox" data-k="' + k[0] + '"' + (kk[k[0]] ? ' checked' : '') + ' style="width:20px;height:20px"> ' + k[1] + '</label>'; }).join('') + '<small class="mt" style="flex-basis:100%">밤 10시~아침 7시 알림은 아침 7시로 미뤄요</small></div>';
    if (cur && cur.getAttribute('data-h') === h) return; if (cur) cur.remove();
    var w = D.createElement('div'); w.innerHTML = h; var el = w.firstChild; el.setAttribute('data-h', h); box.appendChild(el);
    Array.prototype.forEach.call(el.querySelectorAll('input[data-k]'), function (c) { c.onchange = function () { var v = pnKinds(); v[c.getAttribute('data-k')] = !!c.checked; lss(PN_KK, v); PN_MT = 0; pnMoreLoad(); pnSync(); pnKindsUI(); }; });
  }
  var pnBand0 = pnBand;
  pnBand = function () { pnBand0(); try { pnKindsUI(); } catch (e) {} try { pnMoreLoad(); } catch (e) {} };
  W.__SUBPN2 = { list: function (L, now) { return pnList(L, now); }, more: pnMoreList, quiet: pnQuiet, kinds: pnKinds, setMore: function (m) { PN_MORE = m; }, kindsUI: function () { pnKindsUI(); } };
  W.__SUBT = { limWhy: limWhy, limSheet: limSheet, betaEnd: betaEnd, betaCard: betaCard, LIM: LIM, priceHtml: priceHtml, PRICE_L: PRICE_L, PRICE_W: PRICE_W, PRICE_NOW: PRICE_NOW };
  function start() {
    try { adWire(); } catch (e) {}
    try { limWire(); } catch (e) {}
    try { buyWire(); } catch (e) {}
    try { pnStart(); } catch (e) {}
    hookToast() || setTimeout(hookToast, 500);
    info().then(paintAbout, paintAbout); paintAbout(); info().then(function () { try { betaCard(); } catch (e) {} }); tabTips(); try { new MutationObserver(function () { clearTimeout(tabTips.t); tabTips.t = setTimeout(tabTips, 120); }).observe(D.body, { childList: true }); } catch (e) {}
    { var sx0 = D.getElementById(SEC); if (sx0) try { new MutationObserver(function () { if (!sx0.querySelector('.sb-about')) setTimeout(addAbout, 60); }).observe(sx0, { childList: true }); } catch (e) {} }
    { var hb0 = D.getElementById('p-home'); if (hb0) try { new MutationObserver(function () { try { betaCard(); } catch (e) {} if (!hb0.querySelector('#ui3-book') || (hb0.lastElementChild && hb0.lastElementChild.id !== 'ui3-book' && !hb0.querySelector('#fv-grid'))) setTimeout(addBook, 80); }).observe(hb0, { childList: true }); } catch (e) {} }
    if (!LOCAL) { addCard(); var sec = D.getElementById(SEC); if (sec) { try { new MutationObserver(function () { if (!sec.querySelector('.sb-card')) setTimeout(addCard, 60); }).observe(sec, { childList: true }); } catch (e) {} } }
    var hm0 = D.getElementById('p-home'); if (hm0) { addHome(); try { new MutationObserver(function () { if (!hm0.querySelector('.sb-pub')) setTimeout(addHome, 80); }).observe(hm0, { childList: true }); } catch (e) {} }
  }
  var MTR_DEF = { del: '청구월,이름,성명,세대주,입주자,합계', swap: '누적값,기준값', ex: '공용|합계|소계|관리사무소|^계$', name: '', mult: 3 }, MTRK = 'sl:mtrcfg', MTRH = 'sl:mtrhist';
  function mtrCfg() { var c = {}, s = lsg(MTRK) || {}; Object.keys(MTR_DEF).forEach(function (k) { c[k] = s[k] != null && String(s[k]).trim() !== '' ? s[k] : MTR_DEF[k]; }); return c; }
  function mtrU16(b, i) { return b[i] | (b[i + 1] << 8); }
  function mtrU32(b, i) { return (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)) >>> 0; }
  function mtrUnzip(buf) {
    var b = new Uint8Array(buf), e = -1; for (var i = b.length - 22; i >= Math.max(0, b.length - 65557); i--) { if (mtrU32(b, i) === 0x06054b50) { e = i; break; } }
    if (e < 0) return Promise.reject(new Error('엑셀(xlsx) 파일이 아니에요'));
    var n = mtrU16(b, e + 10), p = mtrU32(b, e + 16), F = {}, td = new TextDecoder('utf-8');
    for (var k = 0; k < n && p + 46 <= b.length && mtrU32(b, p) === 0x02014b50; k++) {
      var m = mtrU16(b, p + 10), cs = mtrU32(b, p + 20), nl = mtrU16(b, p + 28), xl = mtrU16(b, p + 30), cl = mtrU16(b, p + 32), lo = mtrU32(b, p + 42);
      F[td.decode(b.subarray(p + 46, p + 46 + nl))] = { m: m, cs: cs, lo: lo }; p += 46 + nl + xl + cl;
    }
    function get(name) {
      var f = F[name]; if (!f) return Promise.resolve('');
      var s = f.lo + 30 + mtrU16(b, f.lo + 26) + mtrU16(b, f.lo + 28), raw = b.subarray(s, s + f.cs);
      if (f.m === 0) return Promise.resolve(td.decode(raw));
      if (f.m !== 8 || typeof W.DecompressionStream !== 'function') return Promise.reject(new Error('이 브라우저는 엑셀을 못 풀어요 · 크롬이나 새 사파리로 열어 주세요'));
      return new Response(new Blob([raw]).stream().pipeThrough(new W.DecompressionStream('deflate-raw'))).arrayBuffer().then(function (a) { return td.decode(new Uint8Array(a)); });
    }
    return Promise.resolve({ get: get, has: function (x) { return !!F[x]; } });
  }
  function mtrXml(s) { return s ? new DOMParser().parseFromString(s, 'application/xml') : null; }
  function mtrTags(d, t) { return d ? Array.prototype.slice.call(d.getElementsByTagNameNS('*', t)) : []; }
  function mtrColN(ref) { var n = 0; for (var i = 0; i < ref.length; i++) { var c = ref.charCodeAt(i); if (c >= 65 && c <= 90) n = n * 26 + c - 64; else break; } return n; }
  function mtrRead(buf) {
    return mtrUnzip(buf).then(function (z) {
      return Promise.all([z.get('xl/sharedStrings.xml'), z.get('xl/workbook.xml'), z.get('xl/_rels/workbook.xml.rels')]).then(function (a) {
        var ss = mtrTags(mtrXml(a[0]), 'si').map(function (x) { return x.textContent || ''; }), tg = 'xl/worksheets/sheet1.xml';
        var sh = mtrTags(mtrXml(a[1]), 'sheet')[0], RN = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
        if (sh) { var rid = sh.getAttributeNS(RN, 'id') || sh.getAttribute('r:id'); mtrTags(mtrXml(a[2]), 'Relationship').forEach(function (r) { if (r.getAttribute('Id') === rid) tg = 'xl/' + String(r.getAttribute('Target') || '').replace(/^\/?xl\//, '').replace(/^\//, ''); }); }
        return z.get(tg).then(function (x) {
          var rows = {}, mr = 0, mc = 0;
          mtrTags(mtrXml(x), 'c').forEach(function (c) {
            var ref = c.getAttribute('r') || ''; if (!ref) return; var rn = +ref.replace(/^[A-Z]+/, ''), cn = mtrColN(ref), t = c.getAttribute('t'), v = mtrTags(c, 'v')[0], s = '';
            if (t === 's') s = v ? ss[+v.textContent] || '' : ''; else if (t === 'inlineStr') s = c.textContent || ''; else s = v ? v.textContent : '';
            (rows[rn] = rows[rn] || {})[cn] = String(s); if (rn > mr) mr = rn; if (cn > mc) mc = cn;
          });
          var out = []; for (var i = 1; i <= mr; i++) { var l = []; for (var j = 1; j <= mc; j++) l.push(rows[i] && rows[i][j] != null ? rows[i][j] : ''); out.push(l); }
          return out;
        });
      });
    });
  }
  function mtrNum(s) { var t = String(s == null ? '' : s).replace(/,/g, '').trim(); if (t === '' || !/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(t)) return null; return parseFloat(t); }
  function mtrFind(hs, re) { for (var i = 0; i < hs.length; i++) if (re.test(hs[i])) return i; return -1; }
  function mtrConvert(v, name, C, now, hist) {
    var hr = -1; for (var i = 0; i < Math.min(15, v.length); i++) { var j = v[i].join('|').replace(/\s/g, ''); if (/호/.test(j) && /지침|누적|당월|사용량|기준/.test(j)) { hr = i; break; } }
    if (hr < 0) return { ok: false, why: '검침표 머리줄(호·지침·사용량)을 못 찾았어요' };
    var H = v[hr].map(function (x) { return String(x).trim(); }), hs = H.map(function (x) { return x.replace(/\s/g, ''); });
    var del = String(C.del).split(',').map(function (x) { return x.trim().replace(/\s/g, ''); }).filter(Boolean), swap = String(C.swap).split(',').map(function (x) { return x.trim(); }).filter(Boolean), exRe;
    try { exRe = new RegExp(C.ex); } catch (e) { exRe = new RegExp(MTR_DEF.ex); }
    var iHo = mtrFind(hs, /^호$|호수|호실|^세대$|세대번호/); if (iHo < 0) iHo = mtrFind(hs, /호/);
    var order = []; for (i = 0; i < H.length; i++) { if (H[i] === '') continue; var drop = del.some(function (d) { return hs[i].indexOf(d) >= 0; }); if (!drop) order.push(i); }
    if (swap.length === 2) { var a = -1, bb = -1; for (var k = 0; k < order.length; k++) { if (a < 0 && hs[order[k]].indexOf(swap[0]) >= 0) a = k; if (bb < 0 && hs[order[k]].indexOf(swap[1]) >= 0) bb = k; } if (a >= 0 && bb >= 0) { var t = order[a]; order[a] = order[bb]; order[bb] = t; } }
    var s0 = name + ' ' + v.slice(0, hr).map(function (r) { return r.join(' '); }).join(' ');
    var kind = /수도|water/i.test(s0) ? '수도' : /가스/.test(s0) ? '가스' : /온수|급탕/.test(s0) ? '온수' : /냉방|냉수/.test(s0) ? '냉방' : /난방/.test(s0) ? '난방' : '전기';
    var mon = now.getMonth() + 1, off = (kind === '난방' && mon >= 5 && mon <= 9) || (kind === '냉방' && (mon >= 10 || mon <= 4)), seasonal = /난방|냉방|온수/.test(kind);
    var rows = []; for (i = hr + 1; i < v.length; i++) {
      var r = v[i]; if (r.join('').trim() === '') continue; var ex = false; for (j = 0; j < Math.min(6, r.length); j++) if (exRe.test(String(r[j]).trim())) ex = true;
      if (ex || iHo < 0 || !/\d{2,4}/.test(String(r[iHo]))) continue; rows.push(r);
    }
    var table = [order.map(function (x) { return H[x]; })].concat(rows.map(function (r) { return order.map(function (x) { return String(r[x] == null ? '' : r[x]).replace(/,/g, '').trim(); }); }));
    var iPrev = mtrFind(hs, /기준|전월|이전지침/), iCur = mtrFind(hs, /누적|당월|현재지침|금월/), iUse = mtrFind(hs, /사용량/);
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; }, ym = now.getFullYear() + '-' + p2(mon), past = {};
    (hist || []).forEach(function (h) { if (h && h.kind === kind && h.ym < ym && typeof h.u === 'number') past[h.ho + '|' + h.ym] = h.u; });
    var mult = mtrNum(C.mult); if (mult == null || mult <= 0) mult = 3;
    var warn = [], add = [];
    rows.forEach(function (r) {
      var ho = String(r[iHo]).replace(/\D/g, ''), prv = iPrev >= 0 ? mtrNum(r[iPrev]) : null, cur = iCur >= 0 ? mtrNum(r[iCur]) : null;
      var u = iUse >= 0 ? mtrNum(r[iUse]) : (prv != null && cur != null ? cur - prv : null);
      if (prv != null && cur != null && cur < prv) warn.push(ho + '호 지침 역행(전월 ' + prv + ' > 당월 ' + cur + ') - 계량기 교체·검침 오류 확인');
      else if (u != null && prv != null && cur != null && Math.abs(cur - prv - u) > 0.5) warn.push(ho + '호 사용량 불일치(당월-전월=' + (cur - prv) + ', 사용량 ' + u + ')');
      if (u != null && u === 0 && !off) warn.push(ho + '호 사용 0 - 공실이면 정상, 아니면 계량기 확인');
      var ps = [], ly = (now.getFullYear() - 1) + ym.slice(4);
      if (seasonal) { if ((ho + '|' + ly) in past) ps = [past[ho + '|' + ly]]; }
      else ps = Object.keys(past).filter(function (x) { return x.indexOf(ho + '|') === 0; }).sort().slice(-3).map(function (x) { return past[x]; });
      ps = ps.filter(function (x) { return x > 0; });
      if (ps.length >= (seasonal ? 1 : 2) && u != null && u > 0) { var avg = ps.reduce(function (s, x) { return s + x; }, 0) / ps.length; if (u > avg * mult && u - avg > 5) warn.push(ho + '호 급증(' + (seasonal ? '작년 같은 달' : '최근 평균') + ' ' + Math.round(avg * 10) / 10 + ' → ' + u + ') - 누수·계량기 확인'); }
      if (u != null) add.push({ ym: ym, kind: kind, ho: ho, u: u });
    });
    var stem = name.replace(/\.[^.]+$/, ''); if (String(C.name || '').trim()) stem = String(C.name).split('{종류}').join(kind).split('{월}').join(ym.replace('-', ''));
    return { ok: true, table: table, warn: warn, rows: rows.length, kind: kind, stem: stem, add: add, ym: ym };
  }
  var MTR_CRC = null;
  function mtrCrc(u) { if (!MTR_CRC) { MTR_CRC = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; MTR_CRC[n] = c >>> 0; } } var x = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) x = MTR_CRC[(x ^ u[i]) & 255] ^ (x >>> 8); return (x ^ 0xFFFFFFFF) >>> 0; }
  function mtrZip(parts) {
    var te = new TextEncoder(), L = [], C = [], off = 0, w16 = function (a, v) { a.push(v & 255, (v >>> 8) & 255); }, w32 = function (a, v) { a.push(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255); };
    parts.forEach(function (p) {
      var nm = te.encode(p[0]), d = te.encode(p[1]), crc = mtrCrc(d), h = [];
      w32(h, 0x04034b50); w16(h, 20); w16(h, 0x0800); w16(h, 0); w16(h, 0); w16(h, 0x21); w32(h, crc); w32(h, d.length); w32(h, d.length); w16(h, nm.length); w16(h, 0);
      L.push(new Uint8Array(h), nm, d);
      var c = []; w32(c, 0x02014b50); w16(c, 20); w16(c, 20); w16(c, 0x0800); w16(c, 0); w16(c, 0); w16(c, 0x21); w32(c, crc); w32(c, d.length); w32(c, d.length); w16(c, nm.length); w16(c, 0); w16(c, 0); w16(c, 0); w16(c, 0); w32(c, 0); w32(c, off);
      C.push(new Uint8Array(c), nm); off += h.length + nm.length + d.length;
    });
    var cl = C.reduce(function (s, x) { return s + x.length; }, 0), e = []; w32(e, 0x06054b50); w16(e, 0); w16(e, 0); w16(e, parts.length); w16(e, parts.length); w32(e, cl); w32(e, off); w16(e, 0);
    return new Blob(L.concat(C, [new Uint8Array(e)]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  function mtrXlsx(table) {
    var xe = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }, cn = function (n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
    var sb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>';
    table.forEach(function (line, i) { sb += '<row r="' + (i + 1) + '">'; line.forEach(function (v, j) { v = String(v); if (v === '') return; var ref = cn(j + 1) + (i + 1); sb += i > 0 && /^-?\d+(\.\d+)?$/.test(v) ? '<c r="' + ref + '"><v>' + v + '</v></c>' : '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + xe(v) + '</t></is></c>'; }); sb += '</row>'; });
    sb += '</sheetData></worksheet>';
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    return mtrZip([['[Content_Types].xml', X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
      ['_rels/.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', X + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'],
      ['xl/worksheets/sheet1.xml', sb]]);
  }
  function mtrSave(name, blob) {
    var A = W.FacAndroid;
    if (A && typeof A.saveFile === 'function') return blob.arrayBuffer().then(function (ab) { var u = new Uint8Array(ab), s = ''; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); try { return A.saveFile(name, blob.type, btoa(s)) ? 'app' : ''; } catch (e) { return ''; } });
    var url = URL.createObjectURL(blob), a = D.createElement('a'); a.href = url; a.download = name.replace(/[\\/:*?"<>|]/g, '_'); a.rel = 'noopener'; a.style.display = 'none'; D.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
    return Promise.resolve('web');
  }
  function mtrOpen() {
    css(); only(); var ov = D.createElement('div'); ov.className = 'sb-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '검침 파일 바꾸기');
    var C = mtrCfg();
    ov.innerHTML = '<div class="sb-sh"><h2>검침 파일 바꾸기</h2><p class="sb-hp">원격검침 엑셀(xlsx)을 넣으면 관리 프로그램(XpERP 등)에 올릴 파일로 바꿔요. 이름 같은 칸을 빼고, 누적값과 기준값 자리를 바꾸고, 공용·합계 줄을 빼요. 지침 역행·사용량 불일치·사용 0·급증은 확인할 점으로 알려 드려요. 파일은 이 기기 안에서만 바꿔요.</p>' +
      '<label class="sb-lb" for="mtr-f">원격검침 엑셀</label><input class="sb-in" id="mtr-f" type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet">' +
      '<details style="margin-top:10px"><summary class="sb-lb" style="cursor:pointer">바꾸는 규칙 (우리 프로그램에 맞게 고치기)</summary>' +
      [['del', '뺄 칸(쉼표로)'], ['swap', '자리 바꿀 두 칸(쉼표로)'], ['ex', '뺄 줄(이 글이 있으면)'], ['name', '파일 이름({종류} {월} 쓸 수 있음, 비우면 원래 이름)'], ['mult', '급증으로 볼 배수']].map(function (x) { return '<label class="sb-lb" for="mtr-' + x[0] + '">' + esc(x[1]) + '</label><input class="sb-in" id="mtr-' + x[0] + '" value="' + esc(C[x[0]]) + '" autocomplete="off">'; }).join('') +
      '<div class="sb-bt" style="margin-top:8px"><button type="button" data-a="def">처음 규칙으로</button></div></details>' +
      '<div class="sb-bt" style="margin-top:12px"><button type="button" class="p" data-a="go">바꾸기</button><button type="button" data-a="later">닫기</button></div><div class="sb-out" aria-live="polite"></div></div>';
    D.body.appendChild(ov);
    var close = function () { ov.remove(); }, out = ov.querySelector('.sb-out'), q = function (s) { return ov.querySelector(s); };
    ov.onclick = function (e) { if (e.target === ov) close(); }; q('[data-a=later]').onclick = close;
    q('[data-a=def]').onclick = function () { Object.keys(MTR_DEF).forEach(function (k) { q('#mtr-' + k).value = MTR_DEF[k]; }); try { lss(MTRK, null); } catch (e) {} };
    q('[data-a=go]').onclick = function () {
      var f = q('#mtr-f').files && q('#mtr-f').files[0]; if (!f) { out.innerHTML = '<p class="sb-hp" role="alert">엑셀 파일을 골라 주세요.</p>'; return; }
      if (f.size > 20 * 1024 * 1024) { out.innerHTML = '<p class="sb-hp" role="alert">20MB 넘는 파일은 못 바꿔요.</p>'; return; }
      var c2 = {}; Object.keys(MTR_DEF).forEach(function (k) { c2[k] = q('#mtr-' + k).value.trim(); }); try { lss(MTRK, c2); } catch (e) {}
      out.innerHTML = '<p class="sb-hp">바꾸는 중이에요</p>'; var btn = q('[data-a=go]'); btn.disabled = true;
      f.arrayBuffer().then(mtrRead).then(function (v) {
        var H = lsg(MTRH) || [], r = mtrConvert(v, f.name, mtrCfg(), new Date(), H); btn.disabled = false;
        if (!r.ok) { out.innerHTML = '<p class="sb-hp" role="alert">' + esc(r.why) + '</p>'; return; }
        var keep = H.filter(function (h) { return !(h.ym === r.ym && h.kind === r.kind && r.add.some(function (a) { return a.ho === h.ho; })); }).concat(r.add), cut = (function () { var d = new Date(); d.setMonth(d.getMonth() - 24); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); })();
        try { lss(MTRH, keep.filter(function (h) { return h.ym >= cut; }).slice(-6000)); } catch (e) {}
        var xn = r.stem + '.xlsx', wn = r.stem + ' 확인할 점.txt';
        out.innerHTML = '<p class="sb-hp"><b>' + esc(r.kind) + '</b> · 세대 ' + r.rows + '줄 · 확인할 점 ' + r.warn.length + '개</p>' +
          (r.warn.length ? '<table class="sb-tb sb-tw">' + r.warn.slice(0, 30).map(function (w) { return '<tr><td>' + esc(w) + '</td></tr>'; }).join('') + '</table>' + (r.warn.length > 30 ? '<p class="sb-hp">' + (r.warn.length - 30) + '개 더 있어요 · 글 파일에 모두 있어요.</p>' : '') : '') +
          '<div class="sb-bt" style="margin-top:10px"><button type="button" class="p" data-a="x">올릴 파일 받기</button>' + (r.warn.length ? '<button type="button" data-a="w">확인할 점 받기</button>' : '') + '</div>';
        out.querySelector('[data-a=x]').onclick = function () { mtrSave(xn, mtrXlsx(r.table)).then(function (k) { (typeof W.toast === 'function' ? W.toast : function () {})(k === 'app' ? '다운로드 › 시설ERP 폴더에 넣었어요' : '내려받았어요 · ' + xn); }); };
        var wb = out.querySelector('[data-a=w]'); if (wb) wb.onclick = function () { mtrSave(wn, new Blob(['\ufeff' + ['검침 변환: ' + f.name + ' -> ' + xn, '종류 ' + r.kind + ' · 세대 ' + r.rows + '줄 · 확인할 점 ' + r.warn.length + '개', ''].concat(r.warn).join('\r\n')], { type: 'text/plain' })); };
      }, function (e) { btn.disabled = false; out.innerHTML = '<p class="sb-hp" role="alert">' + esc(String(e && e.message || '엑셀을 읽지 못했어요')) + '</p>'; });
    };
  }
  W.__MTRX = { open: mtrOpen, convert: mtrConvert, read: mtrRead, xlsx: mtrXlsx };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
