/* 시설ERP 처음 화면 (start.js) — 연결 정보가 없을 때만 받음
 *  · 환영 3장(한 번만) → 둘러보기 / 내 현장 만들기 / 초대 링크가 있어요
 *  · 내 현장 만들기: PC·폰을 나눠 안내, 단계마다 '막혔어요', 어디까지 했는지 이 기기에 기억(다시 열면 이어서)
 */
(function () {
  'use strict';
  var W = window, D = document, S = W.__SL._, esc = S.esc, TPL = S.TPL, IK = 'sl:inst', WK = 'sl:welcomed';
  var HAS_TPL = /^https:\/\/docs\.google\.com\/spreadsheets\/d\/[\w-]+\/copy$/.test(TPL);
  var css = '#sl .st-top{display:flex;justify-content:space-between;align-items:center}#sl .st-top b{flex:1}#sl button.st-skip{display:inline-flex;align-items:center;width:auto;margin:0;background:transparent;color:var(--c-pri-tx,#0F766E);border:0;min-height:44px;font-size:var(--fs-body,15px);font-weight:600;padding:0 8px}' +
    '#sl .st-store{margin:16px 0 8px;padding:12px 16px;border:1px solid var(--g-200,#e5e7eb);border-radius:16px;background:var(--card,#fff)}#sl .st-sr{display:flex;align-items:center;gap:12px;min-height:44px;padding:4px 0}#sl .st-sr svg{flex:none;color:var(--g-700,#374151)}#sl .st-srt{flex:1;min-width:0;display:flex;flex-direction:column}#sl .st-srt b{font-size:15px}#sl .st-srt span{font-size:13px;color:var(--g-700,#374151)}' +
    '#sl .st-tag{flex:none;font-size:13px;font-weight:600;padding:2px 8px;border-radius:6px;background:var(--g-100,#f3f4f6);color:var(--g-700,#374151)}#sl a.st-sra{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid var(--g-300,#d1d5db);border-radius:12px;color:var(--g-900,#111827);font-weight:600;text-decoration:none}' +
    '@media (prefers-color-scheme:dark){#sl .st-store{background:var(--card,#161b26);border-color:#2a3344}#sl .st-sr svg,#sl .st-srt span{color:#cbd5e1}#sl .st-tag{background:#1f2937;color:#cbd5e1}#sl a.st-sra{color:#e5e7eb;border-color:#2a3344}}' +
    '#sl button.st-logo{width:auto;min-height:44px;margin:0 auto 0 0;padding:0 4px;background:transparent!important;border:0;color:inherit;font-size:18px;font-weight:700;text-align:left}#sl button.st-bk{width:auto;min-height:44px;margin:0 8px 0 -8px;padding:0 8px;background:transparent!important;border:0;color:var(--c-pri-tx,#0f766e);font-size:16px;font-weight:600;flex:none}' +
    '@media (prefers-color-scheme:dark){#sl button.st-bk{color:var(--c-pri-tx,#5eead4)}}' +
    '#sl .st-iab{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:8px 16px;background:var(--c-warn-bg,#fffbeb);border-bottom:1px solid var(--g-200,#e5e7eb);font-size:14px;line-height:1.45;color:var(--g-900,#111827)}#sl .st-iab span{flex:1 1 200px}#sl .st-iab-b{display:flex;gap:6px;flex-wrap:wrap}' +
    '#sl .st-iab-b button{width:auto;min-height:44px;margin:0;padding:0 12px;border:1px solid var(--g-300,#d1d5db);border-radius:12px;background:var(--card,#fff);color:var(--g-900,#111827);font-size:14px;font-weight:600}#sl .st-iab-b button.st-iab-x{border:0;background:transparent;color:var(--g-700,#374151)}' +
    '@media (prefers-color-scheme:dark){#sl .st-iab{background:rgba(251,191,36,.12);color:#e5e7eb;border-color:#2a3344}#sl .st-iab-b button{background:#1f2937;color:#e5e7eb;border-color:#2a3344}#sl .st-iab-b button.st-iab-x{background:transparent;color:#cbd5e1}}' +
    '#sl .st-pt{font-size:var(--fs-cap,13px);color:var(--g-700,#374151);line-height:1.55;margin-top:6px}#sl .st-pt b{color:var(--g-900,#111827)}' +
    '#sl .st-job{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 16px}#sl .st-job button{flex:1 1 calc(33.3% - 8px);min-width:84px;min-height:44px;margin:0;padding:0 6px;border:1px solid var(--g-300,#d1d5db);border-radius:12px;background:var(--card,#fff);color:var(--g-900,#111827);font-size:15px;font-weight:600}#sl .st-job button[aria-pressed=true]{background:rgba(15,118,110,.08);border-color:var(--c-pri,#0f766e);color:var(--c-pri-strong,#0b5d57)}' +
    '@media (prefers-color-scheme:dark){#sl .st-job button{background:var(--card,#161b26);color:var(--g-900,#e5e7eb);border-color:var(--g-200,#2a3344)}#sl .st-job button[aria-pressed=true]{background:rgba(45,212,191,.12);color:#5EEAD4;border-color:#5EEAD4}#sl .st-pt{color:#cbd5e1}#sl .st-pt b{color:#e5e7eb}}' +
    '#sl .st-slide{text-align:center;padding:24px 8px 8px}#sl .st-slide h1{font-size:21px;font-weight:700;margin:20px 0 8px;line-height:1.4}#sl .st-slide p{font-size:15px;color:var(--g-700,#4b5563);margin:0 auto;max-width:340px;line-height:1.6}' +
    '#sl .st-dots{display:flex;gap:8px;justify-content:center;margin:20px 0 4px}#sl .st-dots i{width:8px;height:8px;border-radius:4px;background:var(--g-300,#cbd5e1)}#sl .st-dots i.on{width:20px;background:var(--c-pri,#0f766e)}' +
    '#sl .st-art{width:220px;height:150px;margin:0 auto;position:relative;border-radius:20px;background:var(--c-pri-weak,#ccfbf1)}#sl .st-art .card{position:absolute;background:var(--card,#fff);border-radius:12px;box-shadow:0 2px 8px rgba(15,118,110,.18)}#sl .st-art .ln{height:8px;border-radius:4px;background:var(--g-200,#e5e7eb);margin:8px 10px}#sl .st-art .ln.p{background:var(--c-pri,#0f766e);width:40%}#sl .st-art .ln.a{background:#f59e0b;width:30%}' +
    '#sl .st-ch{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:var(--card,#fff);color:var(--g-900,#111827);border:1px solid var(--g-200,#e5e7eb);border-radius:16px;padding:16px;margin:0 0 12px;min-height:72px;font:inherit}#sl .st-ch.pri{background:var(--c-pri,#0f766e);color:#fff;border-color:var(--c-pri,#0f766e)}#sl .st-ch b{display:block;font-size:17px}#sl .st-ch span{display:block;font-size:var(--fs-body,15px);margin-top:2px}.st-ch:not(.pri) span{color:var(--g-700,#4b5563)}#sl .st-ch svg{flex:none}' +
    '#sl .st-step{background:var(--card,#fff);border:1px solid var(--g-200,#e5e7eb);border-radius:16px;padding:16px;margin-bottom:12px}#sl .st-step.cur{border-color:var(--c-pri,#0f766e);box-shadow:0 0 0 1px var(--c-pri,#0f766e)}#sl .st-step.done{opacity:.7}#sl .st-sh{display:flex;gap:12px;align-items:flex-start}#sl .st-no{flex:none;width:28px;height:28px;border-radius:14px;background:var(--g-200,#e5e7eb);color:var(--g-900,#111827);font-weight:700;font-size:var(--fs-body,15px);display:flex;align-items:center;justify-content:center}#sl .st-step.cur .st-no{background:var(--c-pri,#0f766e);color:#fff}#sl .st-step.done .st-no{background:var(--c-pri-weak,#ccfbf1);color:var(--c-pri-tx,#0f766e)}' +
    '#sl .st-step b{font-size:15px}#sl .st-row{display:flex;gap:8px;flex-wrap:wrap}#sl .st-row button{flex:1 1 140px}#sl button.st-q{background:transparent;color:var(--c-pri-tx,#0f766e);min-height:44px;margin-top:8px;font-size:var(--fs-body,15px);width:auto;padding:0 4px}#sl .st-help{background:var(--g-100,#f8fafc);border-radius:12px;padding:12px 16px;margin-top:8px;font-size:var(--fs-body,15px);color:var(--g-700,#374151)}#sl .st-help ol{margin:0;padding-left:18px}#sl .st-help li{margin:6px 0}' +
    '#sl .st-ill{border:1px solid var(--g-200,#e5e7eb);border-radius:12px;padding:12px;margin-top:12px;background:var(--card,#fff);font-size:var(--fs-cap,13px);color:var(--g-700,#4b5563)}#sl .st-ill .bx{border:1px solid var(--g-200,#e5e7eb);border-radius:12px;padding:12px;margin-top:8px}#sl .st-ill .wn{width:24px;height:24px;border-radius:12px;background:var(--c-warn-bg,#fef3c7);color:var(--c-warn,#b45309);display:flex;align-items:center;justify-content:center;font-weight:700}#sl .st-ill .gl{height:6px;border-radius:3px;background:var(--g-200,#e5e7eb);margin:6px 0}#sl .st-ill .hl{display:inline-block;border:2px solid #f59e0b;border-radius:8px;padding:2px 8px;color:var(--g-900,#111827);font-weight:600;margin-top:6px}#sl .st-ill .bt2{display:inline-block;border-radius:8px;padding:4px 12px;background:var(--c-pri,#0f766e);color:#fff;font-weight:600;outline:2px solid #f59e0b;outline-offset:2px;margin-top:6px}#sl .st-ill .cap{font-weight:600;color:var(--g-900,#111827)}' +
    '#sl .st-res{background:var(--c-ok-bg,#ecfdf5);border:1px solid #a7f3d0;border-radius:16px;padding:16px;margin-bottom:12px}#sl .st-pill{display:table;font-size:var(--fs-cap,13px);font-weight:600;padding:2px 8px;border-radius:8px;background:var(--c-pri-weak,#ccfbf1);color:var(--c-pri-strong,#0b5d57);margin-bottom:8px}' +
    '@media (prefers-color-scheme:dark){#sl button.st-q,#sl summary,#sl .st-link{color:var(--c-pri-tx,#5eead4)!important}#sl .st-pill{background:rgba(45,212,191,.16);color:var(--c-pri-tx,#5eead4)}}' +
    '@media (prefers-color-scheme:dark){#sl .st-ch,#sl .st-step,#sl .st-ill{background:var(--card,#161b26);color:var(--g-900,#e5e7eb);border-color:var(--g-200,#2a3344)}#sl .st-ch.pri{background:#0f766e;color:#fff}.st-ch:not(.pri) span{color:var(--g-500,#9ca3af)}#sl .st-slide p{color:var(--g-500,#9ca3af)}#sl .st-help{background:#0f172a;color:var(--g-700,#d1d5db)}#sl .st-art{background:#134e4a}#sl .st-art .card{background:#1f2937}#sl .st-art .ln{background:#374151}#sl .st-no{background:#374151;color:var(--g-900,#e5e7eb)}#sl .st-res{background:#052e2b;border-color:#134e4a}#sl .st-ill .bx{border-color:var(--g-200,#2a3344)}#sl .st-ill .cap,#sl .st-ill .hl{color:var(--g-900,#e5e7eb)}}';
  var st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);
  function ic(d) { return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var IC = { eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6', plus: 'M12 5v14M5 12h14', link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71', help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01', back: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5', go: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' };
  function root(head, body) {
    var r = D.getElementById('sl'); if (!r) { r = D.createElement('div'); r.id = 'sl'; D.body.appendChild(r); }
    try { D.body.style.margin = '0'; } catch (e) {}
    // v12.67 머리띠 규칙: 처음 화면(시설ERP)은 글자를 누르면 처음 화면/쓰던 현장으로 · 그 밖 하위 화면은 왼쪽에 같은 [‹ 뒤로] (바로 앞 화면, 없으면 처음 화면)
    var top = /^<b>시설ERP<\/b>/.test(head), hd = top ? head.replace(/^<b>시설ERP<\/b>/, '<button type="button" class="st-logo" id="st-logo" aria-label="처음 화면으로">시설ERP</button>') : '<button type="button" class="st-bk" id="st-bk" aria-label="뒤로">‹ 뒤로</button>' + head;
    r.innerHTML = '<header class="sl-h st-top">' + hd + '</header>' + IAB.bar() + '<main class="sl-main">' + body + '</main>'; IAB.wire(r);
    on('st-soon', function () { var l = D.getElementById('st-soonl'), b = D.getElementById('st-soon'); l.hidden = !l.hidden; b.setAttribute('aria-expanded', String(!l.hidden)); });
    on('st-logo', goHome); on('st-bk', function () { if (dirty(r) && !W.confirm('저장 안 한 내용이 있어요. 나갈까요?')) return; W.facBack() || choices(); });
    W.scrollTo(0, 0); return r;
  }
  // ===== v12.67 인앱 브라우저(카카오톡·네이버·인스타그램·페이스북·라인·다음 등) 안내 띠 — 처음 화면부터. 우리 안드로이드 앱(FacAndroid)은 안 띄움
  //  [사파리/크롬으로 열기]: 카카오톡 = kakaotalk://web/openExternal?url=… (아이폰·안드로이드), 안드로이드 다른 인앱 = intent://…;package=com.android.chrome
  //  그 밖(아이폰 다른 인앱) = 주소 복사 + 오른쪽 위 메뉴 '다른 브라우저로 열기' 안내. 닫으면 이 세션 동안만 숨김 (폰 안 자료가 있으면 다음에 다시 보임)
  var IAB = (function () {
    var UA = navigator.userAgent || '', LIST = [[/KAKAOTALK/i, '카카오톡', 'kakao'], [/NAVER\(inapp|NAVER\//, '네이버 앱'], [/Instagram/, '인스타그램'], [/FBAN|FBAV|FB_IAB/, '페이스북'], [/\bLine\//, '라인'], [/DaumApps/, '다음 앱']];
    function who(ua) { ua = ua == null ? UA : ua; for (var i = 0; i < LIST.length; i++) if (LIST[i][0].test(ua)) return { name: LIST[i][1], kakao: LIST[i][2] === 'kakao' }; return null; }
    function isIos(ua) { ua = ua == null ? UA : ua; return /iPhone|iPad|iPod/.test(ua); }
    function isAnd(ua) { return /Android/i.test(ua == null ? UA : ua); }
    function on() { return !W.FacAndroid && !!who(); }
    function url() { return location.href.split('#')[0]; }
    function openUrl(ua, u) { var w = who(ua); if (!w) return ''; if (w.kakao) return 'kakaotalk://web/openExternal?url=' + encodeURIComponent(u); if (isAnd(ua)) return 'intent://' + u.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end'; return ''; }
    function msg() { var w = who(); return (w ? w.name : '앱') + ' 안에서 열었어요. 사파리(또는 크롬)에서 열면 저장·백업이 제대로 돼요.'; }
    function btns() { var o = openUrl(null, url()); return (o ? '<button type="button" class="st-iab-go">' + (isIos() ? '사파리로 열기' : '크롬으로 열기') + '</button>' : '') + '<button type="button" class="st-iab-cp">주소 복사</button>'; }
    function hidden() { try { return !!W.sessionStorage.getItem('sl:iabx'); } catch (e) { return false; } }
    function bar() { if (!on() || hidden()) return ''; return '<div class="st-iab" role="note"><span>' + esc(msg()) + (openUrl(null, url()) ? '' : ' 오른쪽 위 메뉴에서 ‘다른 브라우저로 열기’를 누르세요.') + '</span><div class="st-iab-b">' + btns() + '<button type="button" class="st-iab-x" aria-label="안내 닫기">닫기</button></div></div>'; }
    function copy() { var u = url(); (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { try { W.alert('주소를 복사했어요. ' + (isIos() ? '사파리' : '크롬') + ' 주소 칸에 붙여 넣어 주세요.'); } catch (e) {} }, function () { W.prompt('이 주소를 복사해 ' + (isIos() ? '사파리' : '크롬') + '에서 열어 주세요', u); }); }
    function wire(r) { [].forEach.call(r.querySelectorAll('.st-iab-go'), function (b) { b.onclick = function () { var o = openUrl(null, url()); if (o) location.href = o; }; }); [].forEach.call(r.querySelectorAll('.st-iab-cp'), function (b) { b.onclick = copy; }); [].forEach.call(r.querySelectorAll('.st-iab-x'), function (b) { b.onclick = function () { try { W.sessionStorage.setItem('sl:iabx', '1'); } catch (e) {} var x = b.closest('.st-iab'); if (x) x.remove(); }; }); }
    return { on: on, who: who, openUrl: openUrl, msg: msg, bar: bar, wire: wire, btns: btns };
  })();
  W.__IAB = IAB;
  // ===== v12.67 스토어 준비 상태 (처음 화면 아래 · 설치 안내 위). 누를 수 없는 회색 '준비 중' 꼬리표 + 글자·단순 아이콘(공식 배지 그림 안 씀)
  //  글은 결제 서버 공개 값(STORE → sub.js 가 sl:featpub 에 저장)으로 바꿈: {play:{note,url}, ios:{note,url}} — https 스토어 주소가 오면 '설치하기' 단추. 기본값은 여기
  // 추가 예정 기능 기본 목록 (sub.js 앱 정보와 같은 값 — t_lcbk 가 같은지 확인). 스토어 두 줄은 위 상자가 이미 보여 줘서 여기선 뺌
  var SOON_DEF = [['검침값 내보내기', '관리 프로그램(XpERP 등) 양식으로'], ['PC로 잠깐 보내기', '폰 자료를 사무실 PC에서 열어 출력'], ['공동주택관리법 정기 업무 달력', '법에 정한 주기 업무를 달력에'], ['점검표 틀 · 공문 작성 · 수리 보고서', '자주 쓰는 서류를 틀로']];
  var STORE_DEF = { play: { note: '준비 중 · 출시 예정', url: '' }, ios: { note: '준비 중 · 일정 미정', url: '' } };
  var STORE_OK = { play: /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+$/, ios: /^https:\/\/apps\.apple\.com\/[\w\/-]+$/ };
  function storeNote() {
    var P = (S.lsg('sl:featpub') || {}).store || {}, o = {};
    ['play', 'ios'].forEach(function (k) { var x = P[k] || {}, d = STORE_DEF[k]; o[k] = { note: typeof x.note === 'string' && x.note.trim() ? x.note.trim().slice(0, 40) : d.note, url: STORE_OK[k].test(x.url || '') ? x.url : '' }; });
    return o;
  }
  // 글은 확정 문구 그대로, 주소는 sub.js 책 카드와 같은 것
  var BOOK1 = 'https://m.yes24.com/goods/detail/205911930';
  function bookLink() { return '<a class="st-ch st-book" id="st-book" href="' + BOOK1 + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none">' + ic(IC.go) + '<div><b>전기제국 1권 · 무료로 보기</b><span>수업이 안 들렸다면, 이야기로 처음부터</span></div></a>'; }
  // 로그인 전 화면 맨 아래 자체 광고 한 줄 — 엔진 아래 띠와 같은 글(그림 글자 📚 만 뺌: 기존 qa_ios '처음 화면에 그림 글자 없음') + 1권 무료 주소, 새 창. 화면 흐름 맨 끝(고정 띠 아님 → 단추·입력을 가리지 않음)
  function adLine() { var m = D.querySelector('#sl .sl-main'); if (!m || D.getElementById('st-ad')) return; m.insertAdjacentHTML('beforeend', '<a class="sl-ad" id="st-ad" href="https://m.yes24.com/goods/detail/205911930" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;gap:8px;margin:16px 0 8px;padding:12px;min-height:44px;box-sizing:border-box;border-top:1px solid var(--g-200,#e5e7eb);color:inherit;text-decoration:none;font-size:14px"><small style="font-size:11px;border:1px solid var(--g-200,#d1d5db);border-radius:4px;padding:0 4px;color:var(--g-500,#6b7280)">광고</small><span>전기제국 — 전기를 처음부터 이야기로</span></a>'); }
  function storeHtml() {
    if (W.FacAndroid) return '';   // 이미 우리 앱 안
    var o = storeNote(), row = function (k, ic, nm) { var x = o[k]; return '<div class="st-sr">' + ic + '<div class="st-srt"><b>' + nm + '</b><span>' + esc(x.note.replace(/^준비 중\s*·?\s*/, '')) + '</span></div>' + (x.url ? '<a class="st-sra" href="' + esc(x.url) + '" target="_blank" rel="noopener">설치하기</a>' : '<span class="st-tag">준비 중</span>') + '</div>'; };
    var iosT = (function () { var ua = navigator.userAgent || ''; return /iPhone|iPad|iPod/.test(ua); })();
    return '<div class="st-store" aria-label="스토어 준비 상태">' + row('play', ic('M5 3l14 9-14 9z'), '구글 플레이') + row('ios', ic('M12 18h.01M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z'), '앱스토어(아이폰)') +
      '<button type="button" class="st-q" id="st-soon" aria-expanded="false">추가 예정 기능 보기</button><div class="st-help" id="st-soonl" hidden>' + SOON_DEF.map(function (x) { return '<div class="st-sr"><div class="st-srt"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div><span class="st-tag">준비 중</span></div>'; }).join('') + '<div class="sl-m">먼저 필요한 기능을 알려 주세요 · 도움말의 문의 방법으로</div></div>' +
      '<div class="sl-m" style="margin-top:8px">그동안은 지금 이 화면(웹)에서 그대로 쓸 수 있어요. 홈 화면에 추가해 두면 앱처럼 열려요.' + (iosT ? ' 아이폰은 사파리에서 aisc.company로 쓸 수 있어요. 공유 › 홈 화면에 추가하면 앱처럼 열려요.' : ' (크롬 오른쪽 위 메뉴 › 홈 화면에 추가)') + '</div></div>';
  }
  function dirty(r) { return [].some.call(r.querySelectorAll('main input:not([type=checkbox]):not([type=radio]):not([readonly]), main textarea'), function (x) { return x.value && x.value !== x.defaultValue; }); }
  function goHome() {   // 이미 쓰는 현장(이 기기 연결·폰 안 현장)이 있으면 그 현장, 없으면 시작 방법 고르기
    var c = S.lsg('sl:conn'), l = S.lsg('sl:lc'); if ((c && c.u) || (l && !l.create && !l.restore && l.k)) { location.replace(location.pathname); return; }
    BACK.length = 0; choices();
  }
  function on(id, f) { var x = D.getElementById(id); if (x) x.onclick = f; }
  var BACK = [];   // 화면 안 뒤로 가기 (안드로이드 뒤로 버튼 · 브라우저 뒤로)
  W.facBack = function () { var f = BACK.pop(); if (f) { f(); return true; } return false; };

  // ----- 환영 3장 -----
  var ART = [
    '<div class="st-art" aria-hidden="true"><div class="card" style="left:24px;top:22px;width:172px;height:44px"><div class="ln p"></div><div class="ln" style="width:70%"></div></div><div class="card" style="left:40px;top:78px;width:156px;height:44px"><div class="ln a"></div><div class="ln" style="width:60%"></div></div></div>',
    '<div class="st-art" aria-hidden="true"><div class="card" style="left:60px;top:24px;width:100px;height:100px;display:flex;align-items:center;justify-content:center;color:var(--c-pri-tx,#0f766e)">' + ic('M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z').replace('width="24" height="24"', 'width="48" height="48"') + '</div></div>',
    '<div class="st-art" aria-hidden="true"><div class="card" style="left:30px;top:20px;width:160px;height:110px"><div class="ln p" style="width:50%"></div><div class="ln"></div><div class="ln" style="width:80%"></div><div class="ln a" style="width:35%"></div></div></div>'];
  var SL = [['관리사무소 일을 한곳에', '민원과 예전 조치, 점검 지적, 검침, 법정 기한을 한 화면에서 챙겨요. 혼자 쓰는 기능은 무료예요.'],
    ['로그인 없이 바로', '처음엔 계정 없이 이 폰 안에 바로 만들어 써요. 같이 쓰거나 백업이 필요해지면 그때 내 구글 계정을 연결해요.'],
    ['자료는 내 것', '자료는 이 폰이나 내 구글 드라이브·시트에만 저장돼요. 개발자 서버에 모으지 않아요.']];
  function welcome(i) {
    S.lss(WK, 1);
    // v12.67 환영은 한 장(가장 중요한 한 문장 + 시작하기). 나머지 두 장의 글은 '어떻게 시작할까요' 화면 위로 그대로 옮김
    i = 0;
    root('<b>시설ERP</b><button type="button" class="st-skip" id="st-skip">건너뛰기</button>',
      '<div class="st-slide">' + ART[0] + '<h1>' + SL[0][0] + '</h1><p>' + SL[0][1] + '</p></div>' +
      '<button type="button" id="st-next">시작하기</button>');
    on('st-skip', choices); on('st-next', choices);
    if (i === 0) iosHint();
  }
  // ----- 세 가지 선택 -----
  function choices() {
    BACK.length = 0; scanStop();
    var demo = !!S.demo, lc = LCOK();
    root('<b>시설ERP</b>',
      '<div style="padding:8px 4px 16px"><div style="font-size:21px;font-weight:700;line-height:1.4">어떻게 시작할까요</div><div class="sl-m">언제든 다른 방법으로 바꿀 수 있어요.</div>' +
      SL.slice(2).map(function (x) {   /* '로그인 없이 바로' 설명 글 지움 — 12/6 로그인 필수 결정(둘러보기만 예외). 남는 것은 '자료는 내 것' */ return '<div class="st-pt"><b>' + x[0] + '</b> ' + x[1] + '</div>'; }).join('') + '</div>' +
      '<div id="st-lcold"></div>' +
      (lc ? '<button type="button" class="st-ch pri" id="st-quick">' + ic(IC.go) + '<div><b>바로 시작</b><span>로그인 없이 이 폰에 내 현장을 만들어요. 1분이면 돼요.</span></div></button>' : '') +
      (demo ? '<button type="button" class="st-ch' + (lc ? '' : ' pri') + '" id="st-demo">' + ic(IC.eye) + '<div><b>둘러보기</b><span>' + (S.look ? '예시 화면을 먼저 둘러봐요. 로그인 없이, 저장되지 않아요.' : '예시 현장으로 먼저 써 봐요. 저장되지 않아요.') + '</span></div></button>' : '') +
      // 새 구조 화면이 같이 실린 판(FILES.cd)에서만: 메인 첫 화면에서 시험판(?cd=1)으로 가는 단추 — 기본 화면은 그대로
      (W.__SL && W.__SL.F && W.__SL.F.cd ? '<button type="button" class="st-ch" id="st-cd">' + ic(IC.go) + '<div><b>새 버전 미리 써 보기(시험판)</b><span>시험판이에요. 자료는 내 구글 드라이브에 저장돼요. 오류는 알려 주세요.</span></div></button>' : '') +
      (/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,}\/exec$/.test(S.OAUTH || '') ? '<button type="button" class="st-ch" id="st-oauth">' + ic(IC.plus) + '<div><b>Google로 시작</b><span>구글 계정으로 바로 만들어요. 폰에서도 돼요.</span></div></button>' : '') +
      '<button type="button" class="st-ch" id="st-make">' + ic(IC.plus) + '<div><b>구글 계정으로 설치</b><span>내 구글 계정에 설치해요. 같이 쓰기·백업이 바로 돼요. PC에서 10분쯤 걸려요.</span></div></button>' +
      '<button type="button" class="st-ch" id="st-inv">' + ic(IC.link) + '<div><b>초대 링크가 있어요</b><span>관리자에게 받은 링크로 들어가요.</span></div></button>' +
      '<button type="button" class="st-ch" id="st-re">' + ic(IC.back) + '<div><b>쓰던 현장 다시 열기</b><span>새 폰이나 앱을 다시 깔았을 때 예전 현장을 그대로 열어요.</span></div></button>' +
      ((function () { try { return (JSON.parse(localStorage.getItem('sl:vlinks') || '[]') || []).length; } catch (e) { return 0; } })() ? '<button type="button" class="st-ch" id="st-vend">' + ic(IC.link) + '<div><b>점검 업체 · 내 현장 목록</b><span>이 기기에 저장한 현장 링크를 한곳에서 봐요.</span></div></button>' : '') +
      '<button type="button" class="st-ch" id="st-help">' + ic(IC.help) + '<div><b>도움말</b><span>자주 묻는 질문과 문의 방법이에요. 인터넷 없이도 열려요.</span></div></button>' +
      bookLink() + storeHtml());   // (13d) 고르는 칸 목록 맨 끝 = 1권 링크, 그 아래는 스토어 안내 줄(고르는 칸 아님)
    iosHint();
    adLine();
    on('st-demo', function () { S.demo('admin'); });   // 둘러보기는 관리자 화면부터(직원 화면은 아래 띠의 단추로)
    on('st-quick', function () { BACK.push(choices); if (IAB.on()) iabGate(); else quick(); });
    if (lc) lcOld(function (o) { var b = D.getElementById('st-lcold'); if (!b || !o) return;
      b.innerHTML = '<button type="button" class="st-ch" id="st-lco">' + ic(IC.back) + '<div><b>이 폰에 저장된 현장 열기</b><span>' + esc(o.site || '내 현장') + (o.moved ? ' · 구글 현장으로 옮긴 자료예요' : ' · 이 폰 안에 있어요') + '</span></div></button>';
      on('st-lco', function () { S.lss('sl:lc', { m: 'team', k: '' }); location.replace(location.pathname); }); });
    on('st-make', function () { BACK.push(choices); make(); });
    on('st-oauth', function () { location.assign(S.OAUTH + '?start=1' + (S.INAPP || W.FacAndroid ? '&app=1' : '') + '&pb=' + encodeURIComponent(S.PUB || (location.origin + location.pathname))); });   // v12.60 앱이면 app=1: 앱이 이 주소를 커스텀 탭으로 열고, 끝나면 sisulerp://open 으로 앱에 돌아옴
    on('st-inv', function () { BACK.push(choices); invite(''); });
    on('st-re', function () { BACK.push(choices); restore(''); });
    on('st-help', function () { location.assign('help.html'); });
    on('st-cd', function () { location.assign(location.pathname + '?cd=1'); });   // (O164) rt.js 가 ?cd=1 을 기억(sl:cd) → 새 구조 화면
    on('st-vend', function () { location.hash = 'vendors'; });   // rt.js 가 # 이 바뀌면 다시 읽음
  }
  // v12.55 아이폰 사파리에서만, 한 번만: 홈 화면에 추가 안내 (안드로이드 앱·컴퓨터·이미 홈 화면에서 연 경우에는 안 보임)
  function iosHint() {
    try {
      var ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in D);
      if (!ios || W.FacAndroid || navigator.standalone || (W.matchMedia && W.matchMedia('(display-mode: standalone)').matches) || /CriOS|FxiOS|KAKAOTALK|NAVER/.test(ua) || S.lsg('sl:iosb') || D.getElementById('st-ios')) return;
      S.lss('sl:iosb', 1);
      var b = D.createElement('div'); b.id = 'st-ios'; b.setAttribute('role', 'note');
      b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:20;background:var(--card,#fff);color:var(--g-900,#111827);border:1px solid var(--g-300,#d1d5db);border-radius:16px;padding:12px 12px 12px 16px;display:flex;gap:8px;align-items:center;box-shadow:0 4px 16px rgba(0,0,0,.12);font-size:var(--fs-body,15px);line-height:1.5';
      b.innerHTML = '<span style="flex:1">홈 화면에 추가하면 앱처럼 열려요. 아래 공유 버튼 → 홈 화면에 추가</span><button type="button" style="flex:none;min-height:44px;min-width:56px;margin:0;width:auto;background:var(--g-100,#f3f4f6);color:var(--g-900,#111827);border:0;border-radius:12px;font:inherit;font-weight:600" aria-label="안내 닫기">닫기</button>';
      if (W.matchMedia && W.matchMedia('(prefers-color-scheme:dark)').matches) { b.style.background = '#161b26'; b.style.color = '#e5e7eb'; b.style.borderColor = '#2a3344'; b.querySelector('button').style.cssText += ';background:#1f2937;color:var(--g-900,#e5e7eb)'; }
      b.querySelector('button').onclick = function () { b.remove(); }; D.body.appendChild(b);
    } catch (e) {}
  }
  // ----- 초대 링크 -----
  function invite(err) {
    root('<b>초대 링크가 있어요</b>',
      '<div class="sl-c"><div class="sl-m" style="margin-top:0">관리자에게 받은 링크나 설치를 마치고 받은 링크를 붙여 넣어요. 링크는 이 기기에만 저장돼요.</div>' +
      '<label class="sl-lb" for="sl-u">받은 링크</label><input id="sl-u" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" id="st-go">이 링크로 열기</button><div class="sl-m" id="sl-err" role="alert">' + esc(err || '') + '</div></div>' +
      '<div class="sl-c"><b>링크가 없나요</b><div class="sl-m">현장 관리자에게 팀 화면에서 내 링크를 보내 달라고 하세요. 링크에는 나만 쓰는 접속 코드가 들어 있어서 다른 사람에게 보내면 안 돼요.</div></div>' +
      '<button type="button" class="sl-g" id="st-back">처음으로</button>');
    var u = D.getElementById('sl-u'); try { var dr = S.ssg('sl:draft:inv'); if (dr) u.value = dr; u.oninput = function () { S.sss('sl:draft:inv', u.value); }; } catch (e) {}
    on('st-go', function () { var e = S.paste(u.value); if (e) D.getElementById('sl-err').textContent = e; else S.sss('sl:draft:inv', null); });
    on('st-back', function () { W.facBack() || choices(); });
  }
  // ----- v12.60 쓰던 현장 다시 열기 (새 폰·앱 재설치): 예전 폰의 '내 폰 옮기기' QR·링크, 메일로 받은 주소, 설치 확인 메뉴 -----
  //  현장 자료는 현장 구글 계정에 그대로 있고, 이 기기에서 잃은 것은 '주소+열쇠' 한 줄뿐이라 그 한 줄을 다시 받으면 돼요 (심사·계정 연결 없이 지금 됨)
  var SCAN = null;
  function scanStop() { if (!SCAN) return; try { clearInterval(SCAN.t); SCAN.st.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} SCAN = null; var v = D.getElementById('st-vid'); if (v) v.remove(); }
  function scan() {
    var msg = function (t) { var m = D.getElementById('sl-err'); if (m) m.textContent = t; };
    if (!('BarcodeDetector' in W) || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return msg('이 화면에서는 QR을 바로 못 찍어요. 폰 카메라 앱으로 QR을 찍으면 바로 열려요.');
    scanStop();
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }).then(function (st) {
      var v = D.createElement('video'); v.id = 'st-vid'; v.setAttribute('playsinline', ''); v.muted = true; v.style.cssText = 'width:100%;max-height:50vh;border-radius:12px;background:#000;margin-top:12px';
      var at = D.getElementById('st-scan'); if (!at) { st.getTracks().forEach(function (t) { t.stop(); }); return; }
      at.parentNode.insertBefore(v, at.nextSibling); v.srcObject = st; v.play().catch(function () {});
      var bd = new W.BarcodeDetector({ formats: ['qr_code'] });
      SCAN = { st: st, t: setInterval(function () { bd.detect(v).then(function (L) { var x = L && L[0] && L[0].rawValue; if (!x) return; scanStop(); var e = S.paste(x); if (e) msg(e); }).catch(function () {}); }, 350) };
      msg('QR을 네모 안에 비춰 주세요');
    }, function () { msg('카메라를 쓸 수 없어요. 폰 카메라 앱으로 QR을 찍거나 링크를 붙여 넣어 주세요.'); });
  }
  function restore(err) {
    var canScan = 'BarcodeDetector' in W && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    root('<b>쓰던 현장 다시 열기</b>',
      '<div class="sl-c"><div class="sl-m" style="margin-top:0">현장 자료는 현장 구글 계정에 그대로 있어요. 이 폰에 현장 주소와 접속 코드만 다시 넣으면 예전 화면이 그대로 열려요.</div>' +
      '<b style="display:block;margin-top:12px">1. 예전 폰이나 PC에서 QR 띄우기</b><div class="sl-m">관리 화면은 설정·제어 › 내 폰 옮기기, 팀 화면은 현장 설정 › 내 폰 옮기기를 누르면 QR이 나와요.</div>' +
      (canScan ? '<button type="button" id="st-scan">QR 찍기</button>' : '<div class="sl-m" id="st-scan">폰 카메라 앱으로 그 QR을 찍으면 바로 열려요.</div>') +
      '<label class="sl-lb" for="sl-u">2. 또는 링크 붙여 넣기</label><input id="sl-u" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://…#u=…&amp;k=…"><button type="button" class="sl-g" id="st-go">이 링크로 열기</button><div class="sl-m" id="sl-err" role="alert">' + esc(err || '') + '</div></div>' +
      '<div class="sl-c"><b>예전 폰이 없어요</b><ul class="sl-m" style="padding-left:18px;margin-bottom:0"><li>현장 주인: 메일함에서 ‘시설ERP 내 현장 주소’ 메일을 찾아 링크를 붙여 넣어요. 메일이 없으면 PC에서 현장 시트를 열고 시설ERP › 설치 확인을 누르면 링크와 QR이 다시 나와요.</li><li>직원: 책임자에게 팀원 화면에서 내 링크를 다시 보내 달라고 하세요.</li>' +
      (/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,}\/exec$/.test(S.OAUTH || '') ? '<li>‘Google로 시작’으로 만든 현장: 처음 화면의 Google로 시작 › 같은 구글 계정 › 내 현장 열기를 눌러요.</li>' : '') +
      '</ul></div>' + (LCOK() ? '<div class="sl-c"><b>폰 안 현장 백업 파일이 있어요</b><div class="sl-m">로그인 없이 쓰던 현장을 ‘파일로 백업 받기’로 받아 둔 파일(시설ERP_폰백업_…json 또는 SisulERP_phone_backup_…json)로 이 폰에 되살려요.</div><button type="button" class="sl-g" id="st-lcr">백업 파일로 되살리기</button></div>' : '') + '<button type="button" class="sl-g" id="st-back">처음으로</button>');
    on('st-lcr', function () { S.lss('sl:lc', { m: 'team', k: '', restore: 1 }); location.replace(location.pathname); });
    on('st-scan', scan);
    on('st-go', function () { var e = S.paste((D.getElementById('sl-u') || {}).value); if (e) D.getElementById('sl-err').textContent = e; });
    on('st-back', function () { scanStop(); W.facBack() || choices(); });
  }
  // ----- v12.61 바로 시작 (로그인 없이 이 폰에) -----
  function LCOK() { try { var F = W.__SL.F || {}; return !!(F.lc && F.demo && W.Worker && W.indexedDB); } catch (e) { return false; } }
  // 이 기기에 폰 안 현장 자료가 있나 (저장소를 만들지 않게 같은 이름·버전·저장소로 엶)
  function lcOld(cb) {
    try {
      var r = W.indexedDB.open('sisulerp-local', 1);
      r.onupgradeneeded = function () { var d = r.result; ['f', 'bak', 'meta'].forEach(function (s) { if (!d.objectStoreNames.contains(s)) d.createObjectStore(s); }); };
      r.onerror = function () { cb(null); };
      r.onsuccess = function () {
        var db = r.result; try {
          var tx = db.transaction(['f', 'meta'], 'readonly'), n = tx.objectStore('f').count(), o = {};
          var g1 = tx.objectStore('meta').get('site'), g2 = tx.objectStore('meta').get('moved');
          g1.onsuccess = function () { o.site = g1.result || ''; }; g2.onsuccess = function () { o.moved = g2.result || null; };
          tx.oncomplete = function () { db.close(); cb(n.result ? o : null); }; tx.onerror = function () { db.close(); cb(null); };
        } catch (e) { db.close(); cb(null); }
      };
    } catch (e) { cb(null); }
  }
  function iabGate() {   // 인앱 브라우저에서 폰 안 현장을 새로 만들기 전에 한 번 더 (계속하기는 됨)
    root('<b>바로 시작</b>', '<div class="sl-c"><b>' + esc(IAB.msg()) + '</b><div class="sl-m">폰 안 현장 자료는 이 브라우저 저장소에 쌓여요. 앱 안 브라우저는 저장소가 지워지거나 백업 파일을 저장하지 못할 수 있어요.</div><div class="st-iab-b" style="margin-top:12px">' + IAB.btns() + '</div></div>' +
      '<button type="button" class="sl-g" id="st-iabgo">그래도 여기서 계속</button>');
    IAB.wire(D.getElementById('sl')); on('st-iabgo', function () { BACK.push(iabGate); quick(); });
  }
  var JOBS = ['시설·소방', '전기·기계', '소장', '경비', '미화', '사무·경리'];   // v12.67 주로 하는 일 → 앱 홈의 직급 화면(기존 uim) 한 번 고름
  var TYPES = ['임대형 건물', '분양 아파트', '오피스텔·상가', '업무시설·통건물', '창고·물류', '본사·지부 (현장 관리)', '일반 회사·팀 (시설 아님)', '직접 고르기'];
  function quick() {
    var iosTab = (function () { var ua = navigator.userAgent || ''; return (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in D)) && !navigator.standalone && !(W.matchMedia && W.matchMedia('(display-mode: standalone)').matches); })();
    root('<b>바로 시작</b>',
      '<div class="sl-c"><div class="sl-m" style="margin-top:0">현장 이름만 넣으면 이 폰 안에 바로 만들어요. 나머지는 나중에 설정에서 바꿀 수 있어요.</div>' +
      '<label class="sl-lb" for="st-qs">현장 이름</label><input id="st-qs" maxlength="40" autocomplete="off" placeholder="예: ○○오피스텔">' +
      '<label class="sl-lb" for="st-qt">현장 유형</label><select id="st-qt" style="width:100%;box-sizing:border-box;min-height:48px;font-size:16px;padding:8px 12px;border:1px solid var(--g-300,#cbd5e1);border-radius:12px;background:inherit;color:inherit">' + TYPES.map(function (t, i) { return '<option' + (i === 0 ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select>' +
      '<label class="sl-lb" for="st-qm">내 이름 (선택)</label><input id="st-qm" maxlength="20" autocomplete="off" placeholder="문서에 들어갈 이름">' +
      '<div class="sl-lb" id="st-jl">주로 하는 일 (선택)</div><div class="st-job" role="group" aria-labelledby="st-jl">' + JOBS.map(function (j) { return '<button type="button" aria-pressed="false" data-j="' + esc(j) + '">' + esc(j) + '</button>'; }).join('') + '</div>' +
      '<button type="button" id="st-qgo">만들기</button><div class="sl-m" id="sl-err" role="alert"></div></div>' +
      '<div class="sl-c"><b>자료는 이 폰 안에만 저장돼요</b><ul class="sl-m" style="padding-left:18px;margin-bottom:0"><li>폰을 잃어버리거나 앱을 지우면 기록이 사라져요. 설정의 ‘파일로 백업 받기’로 가끔 백업 파일을 받아 두세요.</li><li>' + (W.FacAndroid ? '앱과 크롬 브라우저는 저장소가 따로라서, 앱에서 만든 현장은 앱에서만 보여요.' : '이 브라우저에서 만든 현장은 이 브라우저에서만 보여요(앱·다른 브라우저와 따로).') + '</li>' +
      (iosTab ? '<li><b>아이폰은 공유 › 홈 화면에 추가해서 쓰세요.</b> 사파리 탭에서만 쓰면 7일 넘게 안 열었을 때 지워질 수 있어요.</li>' : '') +
      '<li>직원과 같이 쓰기·메일 알림·회사 PC 업로드는 구글 계정을 연결하면 돼요. 그때 이 폰 자료를 그대로 옮겨요.</li></ul></div>' +
      '<button type="button" class="sl-g" id="st-back">처음으로</button>');
    [].forEach.call(D.querySelectorAll('.st-job button'), function (b) { b.onclick = function () { var on = b.getAttribute('aria-pressed') !== 'true'; [].forEach.call(D.querySelectorAll('.st-job button'), function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }; });
    on('st-qgo', function () {
      var jb = D.querySelector('.st-job button[aria-pressed="true"]'); try { if (jb) { localStorage.setItem('sl:job', jb.getAttribute('data-j')); localStorage.removeItem('sl:jobset'); } } catch (e) {}
      var site = (D.getElementById('st-qs').value || '').trim(), me = (D.getElementById('st-qm').value || '').trim(), type = D.getElementById('st-qt').value;
      if (!site) { D.getElementById('sl-err').textContent = '현장 이름을 넣어 주세요.'; D.getElementById('st-qs').focus(); return; }
      lcOld(function (o) {
        if (o && !o.moved) { D.getElementById('sl-err').textContent = '이 폰에 이미 만든 현장(' + (o.site || '내 현장') + ')이 있어요. 처음 화면의 ‘이 폰에 저장된 현장 열기’로 열어 주세요.'; return; }
        if (o && o.moved) { D.getElementById('sl-err').textContent = '이 폰에 구글로 옮긴 예전 자료가 있어요. 처음 화면에서 그 자료를 열 수 있어요. 새로 만들려면 그 자료를 먼저 정리해야 해요.'; return; }
        if (!S.lss('sl:lc', { m: 'team', k: '', create: { site: site, me: me, type: type } }) && !S.lsg('sl:lc')) { D.getElementById('sl-err').textContent = '이 브라우저에서는 저장할 수 없어요. 시크릿 창이면 일반 창으로 열어 주세요.'; return; }
        location.replace(location.pathname);
      });
    });
    on('st-back', function () { W.facBack() || choices(); });
  }
  // ----- 내 현장 만들기 -----
  function isPhone() { var ua = navigator.userAgent || ''; return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (W.matchMedia && W.matchMedia('(pointer:coarse)').matches && W.innerWidth < 900); }
  var ILL = '<div class="st-ill" aria-label="권한 화면 그림 설명"><div class="cap">그림으로 보는 순서</div>' +
    '<div class="bx"><div style="display:flex;gap:8px;align-items:center"><div class="wn">!</div><div style="flex:1"><div class="gl" style="width:70%"></div><div class="gl" style="width:50%"></div></div></div><div class="gl"></div><div class="gl" style="width:80%"></div><span class="hl">고급</span> <span style="font-size:var(--fs-cap,13px)">← 왼쪽 아래 작은 글자</span></div>' +
    '<div class="bx"><div class="gl" style="width:60%"></div><div class="gl"></div><span class="hl">(내 사본 이름)(으)로 이동</span><div style="font-size:var(--fs-cap,13px);margin-top:4px">맨 아래에 나와요. 내 계정에 만든 내 사본이라 나오는 안내예요.</div></div>' +
    '<div class="bx"><div class="gl" style="width:50%"></div><div class="gl" style="width:90%"></div><div class="gl" style="width:70%"></div><div style="text-align:right"><span class="bt2">허용</span></div><div style="font-size:var(--fs-cap,13px);margin-top:4px">목록을 끝까지 내리면 버튼이 보여요.</div></div></div>';
  var STEPS = [
    { t: '설치용 시트를 내 계정에 복사해요', d: '버튼을 누르면 구글 시트가 열려요. ‘사본 만들기’를 누르면 내 드라이브에 복사돼요.', act: HAS_TPL ? '<button type="button" class="st-act %%PRI%%" data-a="copy">설치용 시트 복사하기</button>' : '<div class="sl-m">구글 계정 설치는 정식 출시와 함께 열려요. 그동안은 처음 화면의 ‘바로 시작’으로 이 폰에서 먼저 써 볼 수 있어요.</div>',
      q: ['구글에 로그인이 안 돼 있어요: 로그인한 뒤 버튼을 다시 눌러 주세요.', '‘사본 만들기’ 버튼이 안 보여요: 회사·학교 계정은 관리자가 막았을 수 있어요. 개인 구글 계정(gmail.com)으로 해 주세요.', '다른 계정에 복사됐어요: 시트 오른쪽 위 동그란 프로필에서 계정을 바꾼 뒤 다시 복사해 주세요.'] },
    { t: '시트 메뉴에서 설치를 시작해요', d: '복사한 시트 위쪽 메뉴에서 시설ERP › 설치 시작을 눌러요. 옆 창에 현장 이름과 내 이름을 넣어요.',
      q: ['메뉴가 안 보여요: 시트를 새로 고치고 10초쯤 기다려 주세요. 메뉴는 시트가 다 열린 뒤에 생겨요.', '폰의 구글 시트 앱이에요: 시트 앱은 이 메뉴를 보여 주지 않아요. PC에서 하거나 폰 크롬에서 ‘데스크톱 사이트’로 열어 주세요.', '‘스크립트를 실행할 수 없어요’가 나와요: 회사 계정 정책일 수 있어요. 개인 구글 계정으로 다시 복사해 주세요.'] },
    { t: '권한 화면에서 허용해요', d: '‘확인되지 않은 앱’ 안내가 나오면 고급 › (내 사본 이름)(으)로 이동 › 허용을 눌러요. 내 계정에 만든 내 사본이라 나오는 안내예요. 개발자는 내 자료를 볼 수 없어요.', ill: true,
      q: ['‘고급’이 안 보여요: 안내 창 왼쪽 아래의 작은 글자예요. 위 그림을 참고해 주세요.', '‘이 앱은 차단됨’이 나와요: 회사·학교 계정은 관리자가 막을 수 있어요. 개인 구글 계정으로 해 주세요.', '창이 뜨지 않아요: 브라우저가 팝업을 막았을 수 있어요. 주소창 오른쪽의 팝업 차단 표시를 눌러 허용해 주세요.'] },
    { t: '자동 배포를 한 번 허용해요', d: '옆 창 2단계에서 ‘배포하기’를 눌러요. 처음이면 Apps Script API를 켜 달라는 안내가 나와요. 안내의 링크에서 켜고 돌아와 ‘다시 시도’를 눌러요.',
      q: ['‘Apps Script API를 켜 주세요’가 나와요: script.google.com/home/usersettings 에서 Google Apps Script API를 켜고 1분쯤 뒤에 다시 시도해 주세요.', '켰는데도 실패해요: 켠 설정이 퍼지는 데 몇 분 걸릴 수 있어요. 잠시 뒤에 ‘다시 시도’를 눌러 주세요.', '계속 실패해요: 옆 창의 ‘직접 배포하기’ 안내대로 편집기에서 배포(웹 앱, 실행: 나, 액세스: 모든 사용자)한 뒤 주소를 붙여 넣어 주세요.'] },
    { t: '폰에서 내 현장을 열어요', d: '설치가 끝나면 옆 창에 QR과 링크가 나와요. 폰 카메라로 QR을 찍거나, 링크를 이 앱의 ‘초대 링크가 있어요’에 붙여 넣어요.', act: '<button type="button" class="st-act sl-g" data-a="inv">링크 붙여 넣기</button>',
      q: ['QR을 찍었더니 브라우저로 열려요: 괜찮아요. 그 화면을 홈 화면에 추가하거나, 링크를 복사해 앱에 붙여 넣어 주세요.', '링크를 잃어버렸어요: 시트 메뉴 시설ERP › 설치 확인을 누르면 다시 보여요.', '‘링크가 바뀌었거나 끊겼어요’가 나와요: 관리 화면 주소를 새로 만든 경우예요. 옆 창이나 설정에서 새 링크를 받아 주세요.'] }];
  function stepHtml(s, i, cur) {
    var cls = i < cur ? 'done' : i === cur ? 'cur' : '';
    return '<div class="st-step ' + cls + '" id="st-s' + i + '"><div class="st-sh"><div class="st-no">' + (i + 1) + '</div><div style="flex:1;min-width:0"><b>' + s.t + '</b>' +
      (i === cur ? '<div class="sl-m">' + s.d + '</div>' + (s.ill ? ILL : '') + (s.act ? '<div class="st-row">' + s.act.replace('%%PRI%%', isPhone() ? 'sl-g' : '') + '</div>' : '') +
        '<div class="st-row"><button type="button" class="st-done sl-g" data-i="' + i + '">' + (i < STEPS.length - 1 ? '했어요, 다음 단계' : '다 했어요') + '</button></div>' +
        '<button type="button" class="st-q" data-q="' + i + '" aria-expanded="false">막혔어요</button><div class="st-help" id="st-h' + i + '" hidden><ol>' + s.q.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><div style="margin-top:8px">그래도 안 되면 <a href="help.html#ask">문의하기</a>로 알려 주세요.</div></div>'
        : (i < cur ? '<div class="sl-m">끝냈어요</div><button type="button" class="st-q" data-re="' + i + '">이 단계 다시 보기</button>' : '')) + '</div></div></div>';
  }
  function make() {
    var phone = isPhone(), P = S.lsg(IK) || { step: 0 }, cur = Math.max(0, Math.min(STEPS.length - 1, +P.step || 0));
    var share = S.INAPP ? (S.PUB ? S.PUB + '#start=make' : (HAS_TPL ? TPL : '')) : location.origin + location.pathname + '#start=make';
    var top = phone ? '<div class="sl-c"><span class="st-pill">폰에서 보고 있어요</span><b>설치는 PC에서 하는 게 가장 쉬워요</b><div class="sl-m">구글 시트의 설치 메뉴는 PC 화면에서만 보여요. 이 안내를 PC로 보내서 PC에서 설치하고, 마지막에 나오는 QR을 폰으로 찍으면 돼요.</div>' +
      (share ? '<div class="st-row"><button type="button" id="st-send">PC로 설치 링크 보내기</button><button type="button" class="sl-g" id="st-copy">링크 복사</button></div><div class="sl-m" id="st-cmsg" role="status"></div>' : '<div class="sl-m">PC에서 시설ERP 설치 안내 페이지를 열어 주세요. 설치용 주소는 정식 출시 때 이 자리에 생겨요.</div>') +
      '<button type="button" class="st-q" id="st-ph" aria-expanded="false">폰에서 바로 설치하기</button><div class="st-help" id="st-phh" hidden><ol><li>폰 크롬에서 아래 단계의 ‘설치용 시트 복사하기’를 눌러요.</li><li>크롬 오른쪽 위 점 세 개 › ‘데스크톱 사이트’를 켜요.</li><li>화면을 두 손가락으로 키워 시트 위쪽 메뉴 시설ERP › 설치 시작을 눌러요.</li><li>나머지는 아래 단계와 같아요. 글자가 작으니 천천히 눌러 주세요.</li></ol></div></div>'
      : '<div class="sl-c"><span class="st-pill">PC에서 보고 있어요</span><b>PC에서 설치하고 폰으로 QR을 찍어요</b><div class="sl-m">10분쯤 걸려요. 중간에 닫아도 이 화면이 어디까지 했는지 기억해요.</div></div>';
    var resume = cur > 0 ? '<div class="st-res"><b>' + cur + '단계까지 했어요</b><div class="sl-m">이어서 ' + (cur + 1) + '단계부터 하면 돼요.</div><button type="button" class="st-q" id="st-reset">처음부터 다시</button></div>' : '';
    root('<b>내 현장 만들기</b>', storeHtml() + top + resume + STEPS.map(function (s, i) { return stepHtml(s, i, cur); }).join('') + '<button type="button" class="sl-g" id="st-back">처음으로</button>');
    var save = function (n) { S.lss(IK, { step: n, at: Date.now() }); };
    [].forEach.call(D.querySelectorAll('.st-done'), function (b) { b.onclick = function () { var i = +b.getAttribute('data-i'); if (i >= STEPS.length - 1) { save(STEPS.length - 1); invite(''); BACK.push(make); return; } save(i + 1); make(); var n = D.getElementById('st-s' + (i + 1)); if (n) n.scrollIntoView({ block: 'start' }); }; });
    [].forEach.call(D.querySelectorAll('[data-re]'), function (b) { b.onclick = function () { save(+b.getAttribute('data-re')); make(); }; });
    [].forEach.call(D.querySelectorAll('[data-q]'), function (b) { b.onclick = function () { var h = D.getElementById('st-h' + b.getAttribute('data-q')); h.hidden = !h.hidden; b.setAttribute('aria-expanded', String(!h.hidden)); }; });
    [].forEach.call(D.querySelectorAll('.st-act'), function (b) { b.onclick = function () { var a = b.getAttribute('data-a'); if (a === 'copy') { try { W.open(TPL, '_blank', 'noopener'); } catch (e) { location.href = TPL; } } else if (a === 'inv') { BACK.push(make); invite(''); } }; });
    var msg = function (t) { var m = D.getElementById('st-cmsg'); if (m) m.textContent = t; };
    var copy = function () { var ok = function () { msg('링크를 복사했어요. 카카오톡 ‘나와의 채팅’이나 메일로 PC에 보내 주세요.'); }; try { navigator.clipboard.writeText(share).then(ok, function () { msg(share); }); } catch (e) { msg(share); } };
    on('st-send', function () { if (navigator.share) navigator.share({ title: '시설ERP 설치 안내', text: 'PC에서 이 링크를 열어 시설ERP를 설치해요.', url: share }).catch(function () {}); else copy(); });
    on('st-copy', copy);
    on('st-ph', function () { var h = D.getElementById('st-phh'), b = D.getElementById('st-ph'); h.hidden = !h.hidden; b.setAttribute('aria-expanded', String(!h.hidden)); });
    on('st-reset', function () { save(0); make(); });
    on('st-back', function () { W.facBack() || choices(); });
  }
  W.__ST = { show: function (k) {
    if (k === 'welcome') return welcome(0);
    if (k === 'make') return make();
    if (k === 'invite') return invite('');
    if (k === 'restore') return restore('');
    if (k === 'badlink') return invite('링크를 읽지 못했어요. 잘렸거나 지원하지 않는 주소예요. 받은 링크 전체를 다시 붙여 넣어 주세요.');
    if (k === 'choose') return choices();
    if (k === 'quick' && LCOK()) return quick();
    return S.lsg(WK) ? choices() : welcome(0);
  } };
})();
