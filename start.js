/* 시설ERP 처음 화면 (start.js) — 연결 정보가 없을 때만 받음
 *  · 환영 한 장(한 번만) → 둘러보기 / 구글 계정으로 시작 / 도움말
 */
(function () {
  'use strict';
  var W = window, D = document, S = W.__SL._, esc = S.esc, WK = 'sl:welcomed';
  var css = '#sl .st-top{display:flex;justify-content:space-between;align-items:center}#sl .st-top b{flex:1}#sl .st-cr{flex:1;display:flex;align-items:center;gap:6px;min-width:0;white-space:nowrap}#sl .st-cr b{flex:none}#sl a.st-hbk{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;margin-left:-8px;border-radius:10px;color:var(--g-900,#111827);text-decoration:none;font-size:20px}#sl a.st-aisc{font-size:var(--fs-body,15px);font-weight:600;color:var(--g-500,#535d6b);text-decoration:none}#sl .st-crs{color:var(--g-500,#9ca3af);font-weight:400}#sl button.st-skip{display:inline-flex;align-items:center;width:auto;margin:0;background:transparent;color:var(--c-pri-tx,#0F766E);border:0;min-height:44px;font-size:var(--fs-body,15px);font-weight:600;padding:0 8px}' +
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
  // (12/20) 웹(aisc.company)에서 연 '어떻게 시작할까요' 머리줄: [←] AISC.company › 시설ERP — ← 와 AISC.company 는 메인 화면(?home=1)
  var HOMEU = location.pathname + '?home=1';
  function crumbOk() { try { return D.documentElement.getAttribute('data-land') === '1' && !W.FacAndroid; } catch (e) { return false; } }
  function root(head, body, crumb) {
    crumb = crumb || root.c; root.c = 0;
    var r = D.getElementById('sl'); if (!r) { r = D.createElement('div'); r.id = 'sl'; D.body.appendChild(r); }
    try { D.body.style.margin = '0'; } catch (e) {}
    // v12.67 머리띠 규칙: 처음 화면(시설ERP)은 글자를 누르면 처음 화면/쓰던 현장으로 · 그 밖 하위 화면은 왼쪽에 같은 [‹ 뒤로] (바로 앞 화면, 없으면 처음 화면)
    var top = /^<b>시설ERP<\/b>/.test(head), cr = top && crumb && crumbOk(), hd = cr ? '<span class="st-cr"><a class="st-hbk" id="st-hbk" href="' + HOMEU + '" aria-label="메인 화면으로">←</a><a class="st-aisc" href="' + HOMEU + '">AISC.company</a><span class="st-crs" aria-hidden="true">›</span><b aria-current="page">시설ERP</b></span>' + head.replace(/^<b>시설ERP<\/b>/, '') : top ? head.replace(/^<b>시설ERP<\/b>/, '<button type="button" class="st-logo" id="st-logo" aria-label="처음 화면으로">시설ERP</button>') : '<button type="button" class="st-bk" id="st-bk" aria-label="뒤로">‹ 뒤로</button>' + head;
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
  // ===== v12.67 스토어 준비 상태 (처음 화면 아래). 누를 수 없는 회색 '준비 중' 꼬리표 + 글자·단순 아이콘(공식 배지 그림 안 씀)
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
  // 첫 화면에서 온 길: 환영 없이 고르기 화면 · 1권 링크·광고 줄은 첫 화면에만
  var LAND = (function () { try { return document.documentElement.getAttribute('data-land') === '1' && !W.FacAndroid && /[?&]start=1/.test(location.search); } catch (e) { return false; } })();
  function bookLink() { if (LAND) return ''; return '<a class="st-ch st-book" id="st-book" href="' + BOOK1 + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none">' + ic(IC.go) + '<div><b>전기제국 1권 · 무료로 보기</b><span>수업이 안 들렸다면, 이야기로 처음부터</span></div></a>'; }
  // 로그인 전 화면 맨 아래 자체 광고 한 줄 — 엔진 아래 띠와 같은 글(그림 글자 📚 만 뺌: 기존 qa_ios '처음 화면에 그림 글자 없음') + 1권 무료 주소, 새 창. 화면 흐름 맨 끝(고정 띠 아님 → 단추·입력을 가리지 않음)
  function adLine() { var m = D.querySelector('#sl .sl-main'); if (LAND || !m || D.getElementById('st-ad')) return; m.insertAdjacentHTML('beforeend', '<a class="sl-ad" id="st-ad" href="https://m.yes24.com/goods/detail/205911930" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;gap:8px;margin:16px 0 8px;padding:12px;min-height:44px;box-sizing:border-box;border-top:1px solid var(--g-200,#e5e7eb);color:inherit;text-decoration:none;font-size:14px"><small style="font-size:11px;border:1px solid var(--g-200,#d1d5db);border-radius:4px;padding:0 4px;color:var(--g-500,#6b7280)">광고</small><span>전기제국 — 전기를 처음부터 이야기로</span></a>'); }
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
    ['자료는 내 것', '업무 자료는 내 구글 드라이브의 앱 전용 공간에만 저장돼요. 개발자 서버에 모으지 않아요.']];
  function welcome(i) {
    S.lss(WK, 1);
    // v12.67 환영은 한 장(가장 중요한 한 문장 + 시작하기). 나머지 두 장의 글은 '어떻게 시작할까요' 화면 위로 그대로 옮김
    i = 0;
    root('<b>시설ERP</b><button type="button" class="st-skip" id="st-skip">건너뛰기</button>',
      '<div class="st-slide">' + ART[0] + '<h1>' + SL[0][0] + '</h1><p>' + SL[0][1] + '</p></div>' +
      '<button type="button" id="st-next">시험판 시작하기</button>');
    on('st-skip', choices); on('st-next', choices);
    if (i === 0) iosHint();
  }
  // ----- 세 가지 선택 -----
  function choices() {
    BACK.length = 0;
    var demo = !!S.demo, lc = LCNEW && LCOK();   // (H91) 새로 만드는 [바로 시작]은 뺌 · 이미 이 폰에 있는 현장 열기(st-lcold)·백업 되살리기는 남김
    root.c = 1;   // 이 화면('어떻게 시작할까요')만 맨 위에 [←] AISC.company › 시설ERP 머리줄
    root('<b>시설ERP</b>',
      '<div style="padding:8px 4px 16px"><div style="font-size:21px;font-weight:700;line-height:1.4">어떻게 시작할까요</div><div class="sl-m">언제든 다른 방법으로 바꿀 수 있어요.</div>' +
      SL.slice(2).map(function (x) {   /* '로그인 없이 바로' 설명 글 지움 — 12/6 로그인 필수 결정(둘러보기만 예외). 남는 것은 '자료는 내 것' */ return '<div class="st-pt"><b>' + x[0] + '</b> ' + x[1] + '</div>'; }).join('') + '</div>' +
      '<div id="st-lcold"></div>' +
      (lc ? '<button type="button" class="st-ch pri" id="st-quick">' + ic(IC.go) + '<div><b>바로 시작</b><span>로그인 없이 이 폰에 내 현장을 만들어요. 1분이면 돼요.</span></div></button>' : '') +
      (demo ? '<button type="button" class="st-ch' + (lc ? '' : ' pri') + '" id="st-demo">' + ic(IC.eye) + '<div><b>둘러보기</b><span>' + (S.look ? '예시 화면을 먼저 둘러봐요. 로그인 없이, 저장되지 않아요.' : '예시 현장으로 먼저 써 봐요. 저장되지 않아요.') + '</span></div></button>' : '') +
      // 새 구조 화면이 같이 실린 판(FILES.cd)에서만: 메인 첫 화면에서 새 구조 화면(?cd=1)으로 가는 단추 — 기본 화면은 그대로
      (W.__SL && W.__SL.F && W.__SL.F.cd ? '<button type="button" class="st-ch" id="st-cd">' + ic(IC.go) + '<div><b>구글 계정으로 시작(시험판)</b><span>시험판이에요. 자료는 내 구글 드라이브에 저장돼요. 오류는 알려 주세요.</span></div></button>' : '') +
      (LCOK() ? '<button type="button" class="st-ch" id="st-re">' + ic(IC.back) + '<div><b>폰 백업 파일로 되살리기</b><span>로그인 없이 쓰던 현장을 백업 파일로 이 폰에 되살려요.</span></div></button>' : '') +
      '<button type="button" class="st-ch" id="st-help">' + ic(IC.help) + '<div><b>도움말</b><span>자주 묻는 질문과 문의 방법이에요.</span></div></button>' +
      bookLink() + storeHtml());   // (13d) 고르는 칸 목록 맨 끝 = 1권 링크, 그 아래는 스토어 안내 줄(고르는 칸 아님)
    iosHint();
    adLine();
    on('st-demo', function () { S.demo('admin'); });   // 둘러보기는 관리자 화면부터(직원 화면은 아래 띠의 단추로)
    on('st-quick', function () { BACK.push(choices); if (IAB.on()) iabGate(); else quick(); });
    if (LCOK()) lcOld(function (o) { var b = D.getElementById('st-lcold'); if (!b || !o) return;
      b.innerHTML = '<button type="button" class="st-ch" id="st-lco">' + ic(IC.back) + '<div><b>이 폰에 저장된 현장 열기</b><span>' + esc(o.site || '내 현장') + (o.moved ? ' · 구글 현장으로 옮긴 자료예요' : ' · 이 폰 안에 있어요') + '</span></div></button>';
      on('st-lco', function () { S.lss('sl:lc', { m: 'team', k: '' }); location.replace(location.pathname); }); });
    on('st-re', function () { BACK.push(choices); restore(); });
    on('st-help', function () { location.assign('help.html'); });
    on('st-cd', function () { location.assign(location.pathname + '?cd=1'); });   // (O164) rt.js 가 ?cd=1 을 기억(sl:cd) → 새 구조 화면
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
  // ----- 폰 안 현장 백업 파일로 되살리기 (폰 안 모드가 실린 판에서만) -----
  function restore() {
    root('<b>폰 백업 파일로 되살리기</b>',
      '<div class="sl-c"><b>폰 안 현장 백업 파일이 있어요</b><div class="sl-m">로그인 없이 쓰던 현장을 ‘파일로 백업 받기’로 받아 둔 파일(시설ERP_폰백업_…json 또는 SisulERP_phone_backup_…json)로 이 폰에 되살려요.</div><button type="button" class="sl-g" id="st-lcr">백업 파일로 되살리기</button></div>' +
      '<button type="button" class="sl-g" id="st-back">처음으로</button>');
    on('st-lcr', function () { S.lss('sl:lc', { m: 'team', k: '', restore: 1 }); location.replace(location.pathname); });
    on('st-back', function () { W.facBack() || choices(); });
  }
  // ----- v12.61 바로 시작 (로그인 없이 이 폰에) -----
  //  (12/21 H83) 폰 안 모드는 보조 서버가 일을 처리(엔진은 폰으로 안 보냄) — 서버 주소는 이 쪽의 보안 설정(CSP)에 적힌 보조 서버 주소. 개발판은 예전 체험 엔진 길
  function lcSrv() { try { var u = typeof W.__LCSRV === 'string' ? W.__LCSRV : ''; if (!u) { var mt = D.querySelector('meta[http-equiv="Content-Security-Policy"]'), m = /https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)*\.run\.app(?=[\s;]|$)/.exec(mt ? mt.getAttribute('content') || '' : ''); if (m) u = m[0]; } return /^(https:\/\/[a-z0-9.-]+|http:\/\/127\.0\.0\.1:\d+)$/.test(u); } catch (e) { return false; } }
  //  (12/22 H91) 폰 안 모드로 새로 시작하는 입구([바로 시작]·#start=quick)는 뺌.
  //   이미 이 폰에 폰 안 현장이 있는 사람은 그대로 열리고(rt.js sl:lc), 고르기 화면의 '이 폰에 저장된 현장 열기'·'폰 백업 파일로 되살리기'도 남김 — 그 자료 처리는 따로 정함
  var LCNEW = false;
  function LCOK() { try { var F = W.__SL.F || {}; return !!(F.lc && ((F.demo && W.Worker) || (lcSrv() && W.fetch)) && W.indexedDB); } catch (e) { return false; } }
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
      '<li>직원과 같이 쓰기·메일 알림·회사 PC 업로드는 구글 계정을 연결하면 돼요. 그때 이 폰 자료를 그대로 옮겨요.</li>' +
      (lcSrv() ? '<li>처리할 때 잠깐 서버를 거치고 저장하지 않아요.</li>' : '') + '</ul></div>' +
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
  W.__ST = { show: function (k) {
    if (k === 'welcome') return welcome(0);
    if (k === 'restore' && LCOK()) return restore();
    if (k === 'choose') return choices();
    if (k === 'quick' && LCNEW && LCOK()) return quick();
    return (S.lsg(WK) || LAND) ? choices() : welcome(0);
  } };
})();
