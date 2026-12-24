   // v12.60 구독 화면 본체는 처음 열 때 받음 (묶음 크기)
function pay2Price(x) { var p = (typeof PAYP !== 'undefined' && PAYP[x.id] && PAYP[x.id].price) || ''; var m = String(x.desc || '').match(/월\s*([\d,]+)원/); var n = m ? +m[1].replace(/,/g, '') : 0; return { txt: p || (n ? n.toLocaleString() + '원' : ''), n: n }; }
function pay2Css() {
  if (document.getElementById('pay2-css')) return;
  var s = document.createElement('style'); s.id = 'pay2-css';
  s.textContent = '.p2-k{font-size:12.5px;font-weight:700;color:#0F766E;letter-spacing:.2px}' +
    '.p2-h{font-size:21px;line-height:1.3;font-weight:700;margin:6px 0 6px;color:var(--tx)}' +
    '.p2-s{font-size:14px;color:var(--mu,#6B7280);line-height:1.5}' +
    '.p2-ben{margin:16px 0 4px;display:flex;flex-direction:column;gap:12px}' +
    '.p2-b{display:flex;gap:12px;align-items:flex-start}' +
    '.p2-ic{flex:0 0 32px;height:32px;border-radius:12px;background:rgba(15,118,110,.1);color:#0F766E;display:flex;align-items:center;justify-content:center}' +
    '.p2-b b{display:block;font-size:15px;color:var(--tx)}.p2-b span{font-size:12.5px;color:var(--mu,#6B7280);line-height:1.45}' +
    '.p2-seg{display:flex;background:var(--bg);border:1px solid var(--ln);border-radius:12px;padding:3px;margin:18px 0 10px}' +
    '.p2-seg button{flex:1;min-height:38px!important;border:0!important;background:transparent!important;color:var(--mu,#6B7280)!important;font-weight:700!important;border-radius:9px!important;box-shadow:none!important}' +
    '.p2-seg button.on{background:var(--card)!important;color:var(--tx)!important;box-shadow:0 1px 3px rgba(15,23,42,.12)!important}' +
    '.p2-pl{display:flex;flex-direction:column;gap:8px}' +
    '.p2-c{position:relative;display:flex;align-items:center;gap:12px;border:1.5px solid var(--ln);border-radius:16px;padding:14px;background:var(--card);cursor:pointer}' +
    '.p2-c.on{border-color:#0F766E;background:rgba(15,118,110,.05)}' +
    '.p2-r{flex:0 0 20px;height:20px;border-radius:50%;border:2px solid var(--ln)}.p2-c.on .p2-r{border:6px solid #0F766E}' +
    '.p2-n{flex:1}.p2-n b{font-size:15px;color:var(--tx)}.p2-n div{font-size:12.5px;color:var(--mu,#6B7280);margin-top:2px}' +
    '.p2-pr{text-align:right}.p2-pr b{font-size:17px;color:var(--tx)}.p2-pr div{font-size:12.5px;color:var(--mu,#6B7280)}' +
    '.p2-tag{position:absolute;top:-9px;left:14px;background:#0F766E;color:#fff;font-size:12.5px;font-weight:700;padding:2px 8px;border-radius:999px}' +
    '.p2-use{position:absolute;top:-9px;right:14px;background:#16A34A;color:#fff;font-size:12.5px;font-weight:700;padding:2px 8px;border-radius:999px}' +
    '.p2-cta{width:100%;min-height:54px!important;font-size:15px!important;font-weight:700!important;border-radius:16px!important;margin-top:14px;background:#0F766E!important;color:#fff!important;border:0!important}' +
    '.p2-cta[disabled]{opacity:.55}' +
    '.p2-sm{text-align:center;font-size:12.5px;color:var(--mu,#6B7280);margin-top:8px}' +
    '.p2-free{margin-top:18px;padding:12px 14px;border-radius:12px;background:var(--bg);font-size:12.5px;color:var(--mu,#6B7280);line-height:1.5}.p2-free b{color:var(--tx)}' +
    '.p2-ref{margin-top:10px;display:flex;align-items:center;justify-content:space-between;padding:13px 14px;border-radius:12px;border:1px solid var(--ln);cursor:pointer;font-size:14px;font-weight:700;color:var(--tx)}.p2-ref span{color:#B45309}' +
    '.p2-now{border-radius:16px;background:rgba(22,163,74,.08);border:1px solid rgba(22,163,74,.3);padding:12px 14px;margin-bottom:14px}.p2-now b{color:#15803D;font-size:15px}.p2-now div{font-size:12.5px;color:var(--mu,#6B7280);margin-top:2px}' +
    '.p2-sec{font-size:12.5px;font-weight:700;color:var(--tx);margin:22px 0 10px;display:flex;align-items:center;gap:6px}.p2-sec em{font-style:normal;font-size:12.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(22,163,74,.12);color:#15803D}.p2-sec em.pd{background:rgba(15,118,110,.12);color:#0F766E}' +
    '.p2-gr{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.p2-t{border:1px solid var(--ln);border-radius:16px;padding:12px;background:var(--card)}.p2-t .p2-ic{width:30px;height:30px;flex:none;margin-bottom:8px}.p2-t b{display:block;font-size:14px;color:var(--tx)}.p2-t span{display:block;font-size:12.5px;color:var(--mu,#6B7280);line-height:1.4;margin-top:2px}' +
    '.p2-hl{margin-top:12px;border-radius:16px;padding:16px;background:linear-gradient(135deg,rgba(15,118,110,.10),rgba(15,118,110,.03));border:1px solid rgba(15,118,110,.25)}.p2-hl > b{font-size:17px;color:var(--tx);display:block}.p2-hl > span{font-size:12.5px;color:var(--mu,#6B7280);display:block;margin-top:2px}' +
    '.p2-st{display:flex;gap:10px;margin-top:12px;align-items:flex-start}.p2-st i{flex:0 0 22px;height:22px;border-radius:50%;background:#0F766E;color:#fff;font-style:normal;font-size:12.5px;font-weight:700;display:flex;align-items:center;justify-content:center}.p2-st div{font-size:14px;color:var(--tx);line-height:1.45}.p2-st div small{display:block;color:var(--mu,#6B7280);font-size:12.5px}' +
    '.p2-go{margin-top:14px;width:100%;min-height:44px!important;border-radius:12px!important;background:var(--card)!important;color:#0F766E!important;border:1.5px solid #0F766E!important;font-weight:700!important;box-shadow:none!important}' +
    '.p2-safe{margin-top:16px;border-radius:16px;border:1px solid var(--ln);padding:14px;display:flex;gap:12px;background:var(--card)}.p2-safe .p2-ic{flex:0 0 32px}.p2-safe b{display:block;font-size:14px;color:var(--tx)}.p2-safe span{display:block;font-size:12.5px;color:var(--mu,#6B7280);line-height:1.5;margin-top:3px}' +
    '.p2-link{background:none!important;border:0!important;color:var(--mu,#6B7280)!important;text-decoration:underline!important;font-size:12.5px!important;min-height:0!important;padding:4px!important;box-shadow:none!important}';
  document.head.appendChild(s);
}
function pay2Ic(d) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; }
function payDraw2() {
  var r = window.PAY2R || (typeof PAY !== 'undefined' ? PAY : null); if (!r) return; pay2Css();
  var app = !!(window.FacAndroid && FacAndroid.playBuy && typeof payBuy === 'function'), S = typeof phSheet === 'function' ? phSheet : mOpen;
  var plans = r.plans || [], pers = plans.filter(function (x) { return /duo/.test(x.id); }), team = plans.filter(function (x) { return /team/.test(x.id); }), big = plans.filter(function (x) { return /site/.test(x.id); });   // v12.55 단지 50·100인   // v12.54 개인 구독 없음: 맞교대 2인 · 부서 5·10·20인
  var LOC = (function(){try{return !!window.__CDP||!!(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)}catch(e){return false}})();   // (v213) O86
  var cur = r.sub && r.sub.on ? r.product : '', BT = !!(r.beta || (typeof betaOn === 'function' && betaOn()));
  if (!PAY2.tab || PAY2.tab === '개인') PAY2.tab = cur && /duo|personal/.test(cur) ? '맞교대' : (cur && /site/.test(cur) ? '단지' : '부서');
  if (!big.length && PAY2.tab === '단지') PAY2.tab = '부서';
  if (!pers.length) PAY2.tab = '부서';   // 서버에 맞교대 상품이 아직 없으면 그 탭을 숨김
  var list = PAY2.tab === '맞교대' ? pers : PAY2.tab === '단지' ? big : team;
  if (!list.some(function (x) { return x.id === PAY2.sel; })) { var rec = list.filter(function (x) { return x.seats === 10; })[0]; PAY2.sel = (list.filter(function (x) { return x.id === cur; })[0] || rec || list[0] || {}).id || ''; }
  var h = '';
  if (!BT && r.sub && r.sub.on) h += '<div class="p2-now"><b>구독 중 · ' + E(r.sub.plan) + (r.sub.seats > 1 ? ' ' + r.sub.seats + '명' : '') + '</b><div>' + [r.sub.until ? E(r.sub.until) + '까지' : '', (r.seats || []).length ? '쓰는 사람 ' + r.seats.length + '명' : ''].filter(Boolean).join(' · ') + '</div></div>';
  h += BT ? '<div class="p2-k">시설ERP 베타 참여 중</div><div class="p2-h">베타 기간에는<br>모든 기능이 무료예요</div><div class="p2-s">결제 없이 전부 써 보세요. 정식 출시 후에는 폰 안 저장·직접 백업·앱 안 알림·날씨·현장 공공정보 조회는 무료이고, 구글 계정 저장(자동 백업)·' + (LOC ? '' : '메일 알림·캘린더·') + '맞교대·팀 공유가 구독이에요. 바뀌기 30일 전에 앱 안에서 알려 드려요.</div>' : '<div class="p2-k">시설ERP 구독</div><div class="p2-h">폰 안에서는 무료,<br>구글에 저장하면 구독.</div><div class="p2-s">폰 안 저장·직접 백업·앱 안 알림(법정 기한 포함)은 무료예요. 구글 계정에 저장해 자동으로 백업하고, ' + (LOC ? '' : '메일·캘린더로 받고, ') + '맞교대·팀과 같이 쓰려면 구독하세요. 구독이 끝나도 지금까지 기록은 보고 내려받을 수 있어요.</div>';
  var BX = [
    ['M4 7h16M4 12h16M4 17h10', '구글 계정 저장 · 자동 백업', '자료가 내 구글 드라이브에 — 폰을 잃어버려도 그대로', 'google'],
    ['M4 4h16v16H4zM4 4l8 8 8-8', '메일 알림 · 캘린더', '아침 메일로 오늘 할 일 · 법정 기한이 구글 캘린더에', 'mail'],
    ['M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1', '현장 공공정보', '건축물대장 · 승강기 검사이력 · 사업자 상태 · 단지 관리비', 'api_bld']];
  if (LOC) BX = BX.filter(function (x) { return x[3] !== 'mail'; });   // (v213) O86 메일 알림 · 캘린더 타일 뺌
  var B = [
    ['M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', '업무공유', '한 방에서 글·사진을 나누고, 자동 서류 정리로 업무일지에 들어가요'],
    ['M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3', '인수인계', '교대할 때 남은 일·특이사항을 넘겨요'],
    ['M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11', '서류 결재', '직원 일지·휴가·특근을 폰으로 결재·반려해요'],
    ['M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7', '커넥트 · 직원별 일지', '파트끼리 요청·인계하고, 직원마다 일지가 따로 모여요']];
  var F = [
    ['M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15', '자동 반복업무', '했어요 한 번이면 다음 주기 기한이 알아서 잡혀요'],
    ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4', '법정 서류 일정', '소방·전기·승강기 기한을 7일 전부터 앱 안에서 알려요'],
    ['M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', '날씨·특보·대기질', '공휴일·일출·일몰·지진·영향예보까지 홈에서'],
    ['M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', '민원 관리', '접수부터 완료까지, 반복 세대는 경고해요'],
    ['M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z', '업무일지 자동 작성', '글·사진만 올리면 그날 일지가 채워져요'],
    ['M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 17c.7-1.8 2.2-2.6 4-2.6s3.3.8 4 2.6M15 10h4M15 14h3', '명함 찍으면 자동 정리', '업체·작업자 연락처와 방문 날짜가 다이어리처럼'],
    ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2 4-4', '공식서식·일지·사진대지 출력', '등록한 서식과 일지·보고서를 바로 문서로 만들어요']];
  { var FT = r.ent && r.ent.feat; BX.slice().reverse().forEach(function (x) { if (/^api_/.test(x[3]) ? !(FT && FT[x[3]] && FT[x[3]].paid) : (FT && FT[x[3]] && !FT[x[3]].paid)) F.push(x); else B.unshift(x); }); }   // 공공 조회는 기본 무료(DECISIONS 3절)   // v12.62 정책(feat)에서 무료로 바꾼 항목은 무료 쪽에
  h += '<div class="p2-sec">' + (BT ? '정식 출시 후에도 무료' : '무료로도 이만큼 돼요') + ' <em>무료</em></div><div class="p2-gr">' + F.map(function (b) { return '<div class="p2-t"><div class="p2-ic">' + pay2Ic(b[0]) + '</div><b>' + b[1] + '</b><span>' + b[2] + '</span></div>'; }).join('') + '</div>';
  h += '<div class="p2-hl"><b>쌓여 있던 서류, 한 번에 정리</b><span>몇 년 치 점검표·검침·도면·보고서가 흩어져 있어도 괜찮아요.</span>' +
    '<div class="p2-st"><i>1</i><div>모아 둔 드라이브 폴더 주소만 넣거나, 파일을 한꺼번에 올려요<small>공유 드라이브도 돼요 · 그 뒤 새 파일은 매일 알아서 가져와요</small></div></div>' +
    '<div class="p2-st"><i>2</i><div>앱이 읽고 종류별로 나눠요<small>소방 점검·전기·승강기·검침·도면·보고서</small></div></div>' +
    '<div class="p2-st"><i>3</i><div>필수 서류 목록에 자동으로 체크돼요<small>빠진 서류와 다가오는 기한만 남아요</small></div></div>' +
    (typeof datOpen === 'function' ? '<button class="p2-go" onclick="try{phClose()}catch(e){}try{mClose()}catch(e){}DATK=\'자동\';datOpen()">지금 정리해 보기 · 무료</button>' : '') + '</div>';
  h += BT ? '<div class="p2-sec">정식 출시 후 구독으로 바뀌는 기능 <em class="pd">지금은 무료</em></div>' : '<div class="p2-sec">구독하면 이것까지 돼요 <em class="pd">구독</em></div>';
  h += '<div class="p2-ben" style="margin-top:0">' + B.map(function (b) { return '<div class="p2-b"><div class="p2-ic">' + pay2Ic(b[0]) + '</div><div><b>' + b[1] + '</b><span>' + b[2] + '</span></div></div>'; }).join('') + '</div>';
  if (BT) h += '<div class="p2-sec" style="margin-top:26px">정식 출시 후 예정 가격</div><div class="p2-s" style="margin:-4px 0 4px">지금은 결제하지 않아요. 가격은 정식 출시 때 다시 안내해요.</div>';
  if (pers.length) h += '<div class="p2-seg"><button class="' + (PAY2.tab === '맞교대' ? 'on' : '') + '" onclick="PAY2.tab=\'맞교대\';PAY2.sel=\'\';payDraw2()">맞교대 2인</button><button class="' + (PAY2.tab === '부서' ? 'on' : '') + '" onclick="PAY2.tab=\'부서\';PAY2.sel=\'\';payDraw2()">부서 5~20인</button>' + (big.length ? '<button class="' + (PAY2.tab === '단지' ? 'on' : '') + '" onclick="PAY2.tab=\'단지\';PAY2.sel=\'\';payDraw2()">단지 50인 이상</button>' : '') + '</div>';
  h += '<div class="p2-pl">' + list.map(function (x) {
    var p = pay2Price(x), per = x.seats > 1 && p.n ? '1인당 ' + Math.round(p.n / x.seats).toLocaleString() + '원' : (p.n ? '하루 약 ' + Math.round(p.n / 30).toLocaleString() + '원' : '');
    var sub = x.seats === 2 ? '두 사람 · 업무공유·인수인계·커넥트' : '최대 ' + x.seats + '명 · ' + (x.big ? E(x.acct || '') : '업무공유·서류 결재·커넥트·직원별 일지');
    if (BT) return '<div class="p2-c" style="cursor:default">' + '<div class="p2-n"><b>' + E(x.name) + '</b><div>' + sub + '</div></div><div class="p2-pr"><b>' + E(p.txt) + '</b><div>월 · 예정</div></div></div>';
    return '<div class="p2-c' + (PAY2.sel === x.id ? ' on' : '') + '" onclick="PAY2.sel=\''+EJ(x.id)+'\';payDraw2()">' + (x.seats === 10 ? '<span class="p2-tag">추천</span>' : '') + (cur === x.id ? '<span class="p2-use">사용 중</span>' : '') +
      '<div class="p2-r"></div><div class="p2-n"><b>' + E(x.name) + '</b><div>' + sub + '</div></div><div class="p2-pr"><b>' + E(p.txt) + '</b><div>월 · ' + per + '</div></div></div>';
  }).join('') + '</div>';
  if (PAY2.tab !== '맞교대') h += acctRecHtml(PAY2.tab === '단지');
  h += '<div class="p2-sm" style="text-align:left;margin-top:8px;color:#B45309">' + '구독: 사진·기록이 결제자(현장) 계정 구글 드라이브 하나에 있어요. 구독이 끝나도 기록은 그대로 보고 파일로 받거나 폰 안으로 내려받을 수 있어요. 그 계정이 사라지면 기록을 잃을 수 있어 전체 백업을 권해요.' + '</div>';
  var selP = plans.filter(function (x) { return x.id === PAY2.sel; })[0], sp = selP ? pay2Price(selP) : { txt: '' };
  if (BT) h += '';
  else if (app) h += '<button class="p2-cta"' + (cur === PAY2.sel ? ' disabled' : '') + ' onclick="payBuy(PAY2.sel)">' + (cur === PAY2.sel ? '지금 쓰는 플랜이에요' : (cur ? '이 플랜으로 바꾸기' : '월 ' + E(sp.txt) + '으로 시작하기')) + '</button><div class="p2-sm">약정 없음 · 플레이스토어에서 언제든 해지</div><div class="p2-sm">경비 처리용 영수증은 스토어 결제 내역에서 받을 수 있어요</div>';
  else if (LOC) h += '<div class="p2-sm" style="text-align:left;margin-top:12px">구독 결제는 구글 플레이 앱이 나오면 앱의 💎 구독에서 해요. 플레이 앱은 아직 준비 중(출시 예정)이라 지금은 결제하는 곳이 없어요. 구독하면 광고가 나오지 않아요.</div>';   // (12/19 v26zq_rep) 새 구조: 플레이 앱 아직 없음
  else if (/iPhone|iPad|iPod/.test(navigator.userAgent || '')) h += '<div class="p2-sm" style="text-align:left;margin-top:12px">아이폰에서는 지금 구독 결제를 할 수 없어요. 폰 안 현장은 무료로 쓰고, 구독은 현장 관리자가 갤럭시(플레이 스토어) 시설ERP 앱에서 결제하면 아이폰 직원도 같이 써요.</div>';
  else h += '<button class="p2-cta" onclick="toast(\'플레이스토어에서 시설ERP 앱을 받아 같은 링크로 들어가면 바로 구독할 수 있어요\')">앱에서 구독하기</button><div class="p2-sm">결제는 플레이스토어 시설ERP 앱에서 돼요 · 약정 없음</div>';
  h += '<div class="p2-safe"><div class="p2-ic">' + pay2Ic('M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9.5 11V9a2.5 2.5 0 0 1 5 0v2M9 11h6v4H9z') + '</div><div><b>내 업무 정보는 내 구글 계정에만 저장돼요</b><span>일지·민원·명함·사진·서류는 전부 내 구글 드라이브에 들어가요. 개발자는 이걸 모아 두는 서버를 쓰지 않고, 내 파일을 열어 볼 권한도 없어요.</span><span><b style="display:inline;font-size:12.5px">저장공간</b> — 글 기록과 사진은 현장을 만든 <b style="display:inline;font-size:12.5px">메인 계정 드라이브 하나</b>에 모아요. 같이 쓰는 구독은 결제자 계정만 기록을 가져서, 구독이 끝나거나 그 계정이 사라지면 모두가 기록을 잃을 수 있어요 (전체 백업 권장).</span><span>개발자에게 가는 건 구독 확인 번호, 내가 직접 보낸 문의, 개인정보를 지운 오류 이름(설정에서 끌 수 있음)뿐이에요.</span></div></div>';
  if (false && !BT && typeof refHtml === 'function') h +=   // v12.54 친구 초대 보너스는 개인 구독과 함께 숨김
     '<div class="p2-ref" onclick="var e=document.getElementById(\'p2-refbox\');e.style.display=e.style.display===\'none\'?\'block\':\'none\'"><div>친구 초대하면 둘 다 <span>' + ((r.ref || {}).days || 30) + '일 무료</span></div><span style="color:var(--mu,#9CA3AF)">›</span></div><div id="p2-refbox" style="display:none">' + refHtml(r) + '</div>';
  if (!BT) h += '<div style="text-align:center;margin-top:10px">' + (app ? '<button class="p2-link" onclick="FacAndroid.playRestore();toast(\'구매 내역 확인 중…\')">구매 복원</button>' : '') + (r.ready ? '' : '<div class="p2-sm">결제 확인 서버 연결 전 · 시험 단계</div>') + '</div>';
  if (window.__SOON) h += '<div style="text-align:center;margin-top:8px"><button class="p2-link" onclick="window.__SOON()">추가 예정 기능 보기</button></div>';   // v12.67 (sub.js 목록)
  S(h);
}

;__lzDone("pay");