/* 시설ERP 설정 줄이기 · 내 폰 옮기기 (sx.js, v12.60) — 바깥 화면(rt.js)이 관리·팀 화면 코드 뒤에 받음
 *  · 설정 화면(관리 '설정·제어' p-ctl, 팀 '현장 설정' p-set)은 처음에 핵심 카드만 보이고, 나머지는 맨 아래 '더 보기 · 고급 설정' 뒤로.
 *    카드를 지우거나 옮기지 않음(가리기만 함) → 기존 설정값·버튼·자동 작업은 그대로. 나중에 그려지는 카드도 같은 규칙(MutationObserver)
 *  · 기능 켜기·끄기는 한 군데: 팀 화면 '현장 설정 › 기능 켜기·끄기' 안에 화면 기능 + 자동 작업(메일·보고서)을 같이. 관리 화면에서는 그곳으로 가는 카드만
 *  · 내 폰 옮기기: 지금 연결(주소+열쇠) 링크와 QR — 새 폰 카메라로 찍으면 같은 화면이 열림. 열쇠가 든 QR 이라 누를 때만 보여 줌
 */
(function () {
  'use strict';
  var W = window, D = document, SL = W.__SL || {}, ME = SL.me ? SL.me() : null;
  if (!ME || (ME.m !== 'team' && ME.m !== 'admin')) return;
  var TEAM = ME.m === 'team', SEC = TEAM ? 'p-set' : 'p-ctl', LOCAL = !!ME.lc;
  // v12.67 폰 안 모드에서 뜻이 없는 카드·단추: 관리 화면 서버 주소·회사 PC 업로드·이 기기 연결(주소+열쇠) · 아침 메일(메일을 못 보냄)·오늘 브리핑(회사 PC 가 만드는 파일)
  var LOCAL_OFF = /^(관리 화면 주소 바꾸기|회사 PC 연결|이 기기 연결)/;
  // (O98) 새 구조(구글 로그인 새 구조 화면 — window.__CDP)에서 옛 구조 카드·글: 회사 PC 연결 카드 숨김 · [아침 메일 지금 받기] 숨김 · 업무 메모 설명의 '개인 링크(구글 계정 없어도 됨)' 문장 바꿈
  //   (알림 방법 설명의 '메일'은 새 구조 화면에서 고침). 예전 구조·폰 안 모드는 그대로
  function cdp() { try { return !!W.__CDP; } catch (e) { return false; } }
  var CDP_OFF = /^(회사 PC 연결|내 폰 옮기기)/,   // 새 구조: 새 폰은 구글로 다시 들어오면 됨 — [QR·링크 보기]는 '아직 준비 중'이라 카드 숨김('만들 것')
      CDP_OLD = '사람마다 개인 링크(구글 계정 없어도 됨), 나간 사람은 추방.', CDP_NEW = '같이 쓰는 사람은 자기 구글 계정으로 들어와요.';
  function cdpText(x) { [].forEach.call(x.querySelectorAll('.mt'), function (m) { if (!m.children.length && m.textContent.indexOf(CDP_OLD) >= 0) m.textContent = m.textContent.split(CDP_OLD).join(CDP_NEW); }); }
  // 처음에 보이는 핵심 카드 (제목 앞부분). 나머지는 '더 보기' 뒤로
  //  (22b [실]) '세팅 불러오기'(내 세팅·회사 세팅·되돌리기)와 '📝 서류 칸 고치기'(22c [실])·'📖 도움말' 카드(제목 앞 그림 글자는 title()이 떼어 내서 '도움말'로 맞춤)는 접지 않고 처음부터 보이게
  var CORE = TEAM ? /^(세팅 불러오기|서류 칸 고치기|도움말|구독과 내 자료|이 자료는 이 폰에만|현장 유형|기능 켜기|전체 백업|앱 푸시|다른 설정|이 기기 연결|내 폰 옮기기|한 달 반복 업무)/
    : /^(세팅 불러오기|서류 칸 고치기|도움말|구독과 내 자료|이 자료는 이 폰에만|업무 메모|업무공유|회사 PC 연결|아침 메일|개발자에게 문의|이 기기 연결|내 폰 옮기기|한 달 반복 업무)/;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(t) { try { W.toast(t, 4000); } catch (e) {} }
  function api(a, p) {
    return new Promise(function (ok, bad) {
      try { var r = W.google.script.run.withSuccessHandler(ok).withFailureHandler(function (e) { bad(new Error(String(e && e.message || e || '').replace(/^Error:\s*/, ''))); }); if (TEAM) r.teamApi(W.K || (W.__B || {}).K, a, p || {}); else r.appApi(W.K || (W.__B || {}).K, a, p || {}); }
      catch (e) { bad(new Error('연결하지 못했어요')); }
    });
  }
  var css = D.createElement('style');
  css.textContent = '#' + SEC + '.sx-on .sx-x,.sx-h{display:none!important}.sx-tg{text-align:center}.sx-tg button{width:100%;min-height:44px}.sx-tg .mt{margin-top:6px}' +
    '.sx-mods{margin-top:10px;padding-top:8px;border-top:1px solid var(--ln,#e5e7eb)}.sx-mods label{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-bottom:1px solid var(--ln,#e5e7eb)}.sx-mods input{width:auto;min-height:0;margin-top:3px}' +
    '.sx-qr{display:flex;justify-content:center;padding:12px 0}.sx-qr svg{width:220px;height:220px;background:#fff}.sx-ln{word-break:break-all;font-size:var(--fs-cap,13px);color:var(--g-700,#374151);background:var(--g-100,#f3f4f6);border-radius:12px;padding:10px 12px}' +
    '.sx-bt{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.sx-bt button{flex:1 1 140px;min-height:44px;border:1px solid var(--g-300,#d1d5db);border-radius:12px;background:var(--card,#fff);color:var(--g-900,#111827);font:600 15px/1.2 inherit}' +
    '.sx-mvb{overflow:auto;padding:16px;font-size:15px;line-height:1.6;color:var(--g-900,#111827)}.sx-mvb p{margin:0}.sx-mvb .sx-m{color:var(--g-700,#4b5563);font-size:var(--fs-body,15px)}' +
    '@media (prefers-color-scheme:dark){.sx-mvb{color:var(--g-900,#e5e7eb)}.sx-mvb .sx-m{color:var(--g-500,#9ca3af)}.sx-ln{background:#1f2937;color:var(--g-900,#e5e7eb)}.sx-bt button{background:var(--card,#161b26);color:var(--g-900,#e5e7eb);border-color:var(--g-200,#2a3344)}}';
  //  (12/22 22b: 옛 설명서는 메뉴 도움말로 대신) 홈 '보기 방식' 줄의 [설명서](엔진 v12.21 옛 사용 설명서 창 aHelp)는 숨김 — 메뉴 설정 아래 '도움말'(help.html)이 대신함
  css.textContent += '.avw button.hb[onclick^="aHelp"]{display:none!important}#cd-ahelp{display:none!important}';
  D.head.appendChild(css);
  function title(el) {
    var b = el.querySelector('summary b,summary,b,strong'); if (!b) return '';
    return (b.textContent || '').replace(/^[^가-힣A-Za-z0-9]+/, '').trim();
  }
  function blocks(sec) {
    var L = [].slice.call(sec.children).filter(function (x) { return !x.classList.contains('sx-tg') && !x.classList.contains('sb-about') && x.tagName !== 'H2' && x.id !== 'hold' && x.id !== 'set-box' && !x.querySelector('h2') && title(x); });
    var box = D.getElementById('set-box'); if (TEAM && box && sec.contains(box)) L = L.concat([].slice.call(box.children).filter(function (x) { return x.classList.contains('it') && title(x); }));
    return L;
  }
  var OPEN = false, busy = false;
  //  (12/22 22b H99) 설정 '📖 사용 설명서' 카드(엔진, 옛 화면 이름의 설명서로 감)를 '도움말' 카드로 바꿈 — [도움말 열기]는 메뉴 도움말과 같은 help.html.
  //  옆에 붙던 [관리 화면 설명서 열기](옛 설명서 창)는 가림. 카드는 지우지 않고 글·단추만 바꿈
  function helpCard(sec) {
    var cs = sec.querySelectorAll('.card'); for (var i = 0; i < cs.length; i++) {
      var c = cs[i], b = c.querySelector('b'); if (c.getAttribute('data-sxhelp') || !b || !/사용 설명서/.test(b.textContent)) continue;
      var btn = c.querySelector('button'); if (!btn || !/설명서 열기/.test(btn.textContent)) continue;
      c.setAttribute('data-sxhelp', '1'); b.textContent = '📖 도움말';
      var mt = c.querySelector('.mt'); if (mt) mt.textContent = '메뉴 이름대로 쓰는 법과 자주 묻는 것을 모아 두었어요. 메뉴의 설정 바로 아래 ‘도움말’과 같아요.';
      var bt = btn.parentNode; bt.innerHTML = '<a class="sm" href="help.html" data-in="1" id="sx-help-open" style="display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid var(--pri,#0F766E);border-radius:12px;color:var(--pri,#0F766E);font-weight:600;text-decoration:none">도움말 열기</a>';
    }
  }
  function run() {
    var sec = D.getElementById(SEC); if (!sec || busy) return; busy = true;
    try { helpCard(sec); } catch (e) {}
    try {
      if (!TEAM) addFeatLink(sec);
      addMove(sec); addMcal(sec);
      var n = 0;
      blocks(sec).forEach(function (x) {
        var t = title(x);
        if (!TEAM && /^기능 켜기·끄기$/.test(t) && x.tagName === 'DETAILS') { x.classList.add('sx-h'); return; }   // 관리 화면 쪽 목록은 팀 '현장 설정' 한 곳으로 (가리기만)
        if (LOCAL && LOCAL_OFF.test(t)) { x.classList.add('sx-h'); return; }
        if (cdp()) { if (CDP_OFF.test(t)) { x.classList.add('sx-h'); return; } cdpText(x); }   // (O98)
        if (CORE.test(t)) x.classList.remove('sx-x'); else { x.classList.add('sx-x'); n++; }
        if (TEAM && /^기능 켜기·끄기/.test(t)) addMods(x);
      });
      var tg = sec.querySelector(':scope > .sx-tg');
      if (!tg) { tg = D.createElement('div'); tg.className = 'card sx-tg'; tg.innerHTML = '<button type="button" class="m"></button><div class="mt"></div>'; tg.querySelector('button').onclick = function () { OPEN = !OPEN; run(); if (OPEN) try { tg.previousElementSibling && tg.scrollIntoView({ block: 'end' }); } catch (e) {} }; }
      if (sec.lastElementChild !== tg) sec.appendChild(tg);
      if (LOCAL) [].forEach.call(sec.querySelectorAll('button[onclick="morning()"],button[onclick="brief()"]'), function (b) { b.classList.add('sx-h'); });
      else if (cdp()) [].forEach.call(sec.querySelectorAll('button[onclick="morning()"]'), function (b) { b.classList.add('sx-h'); });   // (O98) 새 구조는 메일을 안 보냄
      // v12.67 '더 보기' 수 = 펼쳤을 때 실제로 보이는 카드 수 (다른 규칙으로 숨은 카드는 빼고). 1개 이하면 접지 않음
      sec.classList.remove('sx-on'); var vis = [].slice.call(sec.querySelectorAll('.sx-x')).filter(function (x) { return W.getComputedStyle(x).display !== 'none'; }); n = vis.length;   // 설정 화면이 안 보일 때도 셀 수 있게 계산된 display 로
      var names = vis.map(title).filter(Boolean).slice(0, 4);
      var op = OPEN || n <= 1;
      sec.classList.toggle('sx-on', !op);
      var bt = tg.querySelector('button'), lb = op ? '간단히 보기' : '더 보기 · 고급 설정 ' + n + '개';
      if (bt.textContent !== lb) bt.textContent = lb;
      var mt = tg.querySelector('.mt'), ms = op ? '' : names.join(' · ') + (n > names.length ? ' 등' : '') + ' 설정이 여기 있어요. 바꾼 값은 그대로 남아 있어요.';
      if (mt.textContent !== ms) mt.textContent = ms;
      tg.style.display = n > 1 ? '' : 'none';
    } finally { busy = false; }
  }
  // ----- 기능 켜기·끄기 한 군데 (팀 '현장 설정') -----
  function addMods(it) {
    if (it.querySelector('.sx-mods')) return;
    var d = D.createElement('div'); d.className = 'sx-mods';
    d.innerHTML = '<b>자동 작업 (메일·보고서)</b><div class="mt">매일·매월 알아서 도는 일이에요. 관리 화면에 따로 있던 켜기·끄기를 여기로 모았어요.</div><div class="bt"><button type="button" class="m sm">자동 작업 보기</button></div><div class="sx-ml"></div>';
    d.querySelector('button').onclick = function () { var b = this; b.disabled = true; api('cfgMods', {}).then(function (r) { b.parentNode.style.display = 'none'; drawMods(d, r); }, function (e) { b.disabled = false; toast(e.message || '불러오지 못했어요'); }); };
    it.appendChild(d);
  }
  function drawMods(d, r) {
    var box = d.querySelector('.sx-ml'), L = (r && r.mods) || [];
    box.innerHTML = L.length ? L.map(function (x, i) { return '<label><input type="checkbox" data-i="' + i + '"' + (x.on ? ' checked' : '') + '><span><b>' + esc(x.name) + '</b><br><span class="mt">' + esc(x.desc || '') + '</span></span></label>'; }).join('') : '<div class="mt">자동 작업 목록이 아직 없어요.</div>';
    [].forEach.call(box.querySelectorAll('input'), function (c) { c.onchange = function () { var x = L[+c.getAttribute('data-i')]; c.disabled = true; api('cfgModSet', { name: x.name, on: c.checked }).then(function (r2) { c.disabled = false; toast(x.name + (c.checked ? ' 켰어요' : ' 껐어요')); if (r2 && r2.mods) L = r2.mods; }, function (e) { c.disabled = false; c.checked = !c.checked; toast(e.message || '바꾸지 못했어요'); }); }; });
  }
  function addFeatLink(sec) {
    if (sec.querySelector('.sx-fl')) return;
    var c = D.createElement('div'); c.className = 'card sx-fl';
    c.innerHTML = '<b>기능 켜기·끄기는 현장 설정 한 곳에서</b><div class="mt" style="margin:4px 0 8px">화면 기능과 자동 작업(아침 메일·월간 보고서 같은 것)을 팀 화면 › 현장 설정 › 기능 켜기·끄기에서 같이 켜고 꺼요.</div><div class="bt"><button type="button" class="m">현장 설정 열기</button></div>';
    c.querySelector('button').onclick = function () { var w = D.getElementById('cd-set-w'); if (w && w.offsetParent !== null) { var p = w.parentNode; while (p && p !== D.body) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentNode; } try { w.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {} return; }   /* (21q [실] 37차 차5) 이 화면에 현장 설정이 있으면 직원 화면으로 넘어가지 않음 */ try { if (typeof W.openTeamGo === 'function') return W.openTeamGo('set'); W.openTeam(); } catch (e) { toast('팀 화면을 열지 못했어요'); } };
    var ref = sec.querySelector(':scope > .sx-tg'); sec.insertBefore(c, ref || null);
  }
  // ----- 한 달 반복 업무 (소장 달력 묶음, client_mcal.js 의 화면을 부름) -----
  function addMcal(sec) {
    if (sec.querySelector('.sx-mc') || typeof W.mcOpen !== 'function') return;
    var c = D.createElement('div'); c.className = 'card sx-mc';
    c.innerHTML = '<b>한 달 반복 업무 (달력 묶음)</b><div class="mt" style="margin:4px 0 8px">매달 정해진 날 하는 일(검침, 지출결의, 월간 보고 같은 것)을 한 번에 넣어요. 날짜는 바꾸고 필요 없는 건 끌 수 있어요.</div><div class="bt"><button type="button" class="m">달력 묶음 열기</button></div>';
    c.querySelector('button').onclick = function () { W.mcOpen(); };
    var ref = sec.querySelector(':scope > .sx-tg'); sec.insertBefore(c, ref || null);
  }
  // ----- 내 폰 옮기기 -----
  function addMove(sec) {
    if (sec.querySelector('.sx-mv')) return;
    var c = D.createElement('div'); c.className = 'card sx-mv';
    c.innerHTML = '<b>내 폰 옮기기</b><div class="mt" style="margin:4px 0 8px">새 폰이나 앱을 다시 깔았을 때, 새 폰 카메라로 QR을 찍거나 링크를 붙여 넣으면 지금 화면 그대로 열려요.</div><div class="bt"><button type="button" class="m">QR·링크 보기</button></div>';
    c.querySelector('button').onclick = moveOpen;
    var ref = sec.querySelector(':scope > .sx-tg'); sec.insertBefore(c, ref || null);
  }
  function moveOpen() {
    var ov = D.createElement('div'); ov.className = 'sl-lg'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '내 폰 옮기기');
    ov.innerHTML = '<div class="sl-lg-h"><b>내 폰 옮기기</b><button type="button" data-x="1">닫기</button></div><div class="sl-lg-b sx-mvb"><p>불러오는 중이에요</p></div>';
    D.body.appendChild(ov);
    var close = function () { ov.remove(); W.removeEventListener('keydown', key); }, key = function (e) { if (e.key === 'Escape') close(); };
    ov.querySelector('[data-x]').onclick = close; W.addEventListener('keydown', key);
    var body = ov.querySelector('.sl-lg-b');
    api('moveLink', {}).then(function (r) {
      if (!r || !r.link) throw new Error('링크를 만들지 못했어요');
      body.innerHTML = '<p style="margin:0 0 4px"><b>새 폰에서 이 QR을 찍어요</b></p><p class="sx-m">새 폰에 앱을 깔고 처음 화면의 ‘쓰던 현장 다시 열기’를 누르거나, 폰 카메라로 바로 찍어도 돼요.</p>' +
        '<div class="sx-qr" aria-label="내 현장 연결 QR">' + (/^<svg[\s>]/.test(r.qr || '') ? r.qr : '') + '</div>' +
        '<div class="sx-ln" id="sx-ln">' + esc(r.link) + '</div>' +
        '<div class="sx-bt"><button type="button" data-a="copy">링크 복사</button>' + (r.mail ? '<button type="button" data-a="mail">내 메일로 보내기</button>' : '') + '</div>' +
        '<p class="sx-m" style="margin-top:16px">QR과 링크에는 나만 쓰는 접속 코드가 들어 있어요. 다른 사람에게 보여 주거나 보내면 안 돼요. 폰을 잃어버렸다면 ' + (TEAM ? '책임자에게 내 링크를 새로 만들어 달라고 하세요.' : '관리 화면 주소 바꾸기로 예전 링크를 끊으세요.') + '</p>' + (ME.demo ? '<p class="sx-m" style="margin-top:8px">체험 화면이라 예시 링크예요.</p>' : '');
      body.querySelector('[data-a=copy]').onclick = function () { var t = r.link, done = function () { toast('링크를 복사했어요. 새 폰에서 붙여 넣어 주세요'); }; try { navigator.clipboard.writeText(t).then(done, function () { sel(); }); } catch (e) { sel(); } };
      var m = body.querySelector('[data-a=mail]'); if (m) m.onclick = function () { m.disabled = true; api('moveLink', { mail: 1 }).then(function (x) { toast(x && x.sent ? '내 메일로 보냈어요. 메일함에서 ‘시설ERP 내 현장 주소’를 찾아 주세요' : '메일 주소가 없어 보내지 못했어요'); }, function (e) { m.disabled = false; toast(e.message || '보내지 못했어요'); }); };
    }, function (e) { body.innerHTML = '<p>' + esc(e.message || '불러오지 못했어요') + '</p>'; });
    function sel() { try { var x = D.getElementById('sx-ln'), rg = D.createRange(); rg.selectNodeContents(x); var s = W.getSelection(); s.removeAllRanges(); s.addRange(rg); toast('링크를 길게 눌러 복사해 주세요'); } catch (e) {} }
  }

  // ----- (12/20) 머리줄 두 줄 상표 · 관리 화면 뒤로 가기 줄
  //  폰 폭에서 달라지는 것은 머리줄 이름 위 작은 'AISC.company' 한 줄뿐. 우리 안드로이드 앱 안에서는 공개 주소로
  var HOMEU = location.hostname === 'appassets.androidplatform.net' ? 'https://aisc.company/?home=1' : location.pathname + '?home=1';
  function goHomeApp() { try { ssS('sl:sxhm', null); } catch (e) {} try { if (TEAM && typeof W.tab === 'function') { try { W.TABH = []; } catch (e) {} W.tab('home'); } else if (typeof W.show === 'function') W.show('home'); W.scrollTo(0, 0); } catch (e) {} }
  function goSet() { try { if (D.getElementById('p-set') && typeof W.tab === 'function') W.tab('set'); else if (typeof W.show === 'function') W.show('ctl'); } catch (e) {} }
  var BR_CSS = 'header .ti .sx-aisc{display:block;font-size:10px;line-height:11px;font-weight:600;letter-spacing:.2px;color:var(--mu,#6B7280)!important;text-decoration:none;margin:-2px 0 1px;white-space:nowrap}' +
    'header .ti b.sx-ht{cursor:pointer}' +
    'html.wide header .ti .sx-aisc{display:none}';   // 넓은 화면은 왼쪽 메뉴 맨 위에 같은 상표가 있어 머리줄에는 안 둠
  //  (12/20 판 y [실] 22차 92·154) 제목 표시는 sx-ht — 예전엔 머리줄 단추와 같은 이름(sx-hb)이라 단추 모양 규칙(44px 칸·한 줄로 세우기)이 제목에도 먹어, 폰 폭에서 '팀' 꼬리표·갱신 시각이 단추 밑으로 밀려 '(' 만 보였음
  function brand() {
    var ti = D.querySelector('header .ti'), b = ti && ti.querySelector('b'); if (!b) return false;
    if (!D.getElementById('sx-br-css')) { var st = D.createElement('style'); st.id = 'sx-br-css'; st.textContent = BR_CSS; (D.head || D.documentElement).appendChild(st); }
    if (!ti.querySelector('.sx-aisc')) { var a = D.createElement('a'); a.className = 'sx-aisc'; a.href = HOMEU; a.textContent = 'AISC.company'; a.setAttribute('aria-label', 'AISC.company 메인 화면으로'); ti.insertBefore(a, ti.firstChild); }
    if (!b.classList.contains('sx-ht')) { b.classList.add('sx-ht'); b.setAttribute('role', 'link'); b.setAttribute('title', '홈으로'); b.addEventListener('click', goHomeApp); }
    return true;
  }
  //  관리 화면의 하위 화면(점검·업체·일정·메모·도구·설정)에도 팀 화면과 같은 [‹ 뒤로] 줄(#backbar — 같은 모양 규칙이 이미 있음). 누르면 facBack(창 닫기 → 홈) 그대로
  function admBack() {
    if (TEAM || typeof W.facBack !== 'function') return;
    var h = D.getElementById('p-home'); if (!h || !h.parentNode) return;
    var bb = D.getElementById('backbar');
    if (!bb) { bb = D.createElement('div'); bb.id = 'backbar'; bb.className = 'sx-bb'; bb.innerHTML = '<button type="button">← 뒤로</button>'; bb.querySelector('button').onclick = function () { try { W.facBack(); } catch (e) {} }; h.parentNode.insertBefore(bb, h); }
    if (!bb.classList.contains('sx-bb')) return;   // 화면이 만든 뒤로 줄이면 손대지 않음
    var cur = D.querySelector('main > section:not(.hide)'); bb.style.display = cur && cur.id !== 'p-home' ? 'flex' : 'none';
    sideSoon();   // (23차 150) 관리자 홈 카드는 화면이 바뀔 때마다 맞춤
  }
  function navBoot() {
    var n = 0, tick = function () { var ok = brand(); admBack(); try { titleFix(); } catch (e) {} if (ok) { if (!TEAM) { try { var ps = [].slice.call(D.querySelectorAll('main > section')); if (W.MutationObserver) { var mo = new MutationObserver(admBack); ps.forEach(function (p) { mo.observe(p, { attributes: true, attributeFilter: ['class'] }); }); } } catch (e) {} } try { var hd = D.querySelector('header'); if (hd && W.MutationObserver) new MutationObserver(function () { brand(); }).observe(hd, { childList: true, subtree: true }); } catch (e) {} return; } if (++n < 40) setTimeout(tick, 250); };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else tick();
  }
  try { navBoot(); } catch (e) {}
  // ----- (12/20 H40) 두 화면(관리자 화면 · 직원 화면 = 업무공유)을 오가는 길 · 로그인/로그아웃 — 폰·PC 모두
  //  머리줄 새로고침(↻) 옆에 [화면 전환]·[로그인/로그아웃] 아이콘 단추(폰 폭은 아이콘만, 넓은 폭은 글자도). 넓은 화면 왼쪽 메뉴도 같은 함수를 씀
  //  화면 전환은 지금 있는 길 그대로: 관리 → 직원 = uniGo(탭)/openTeam · 직원 → 관리 = uniHome(🏠 관리 단추와 같은 길) · 둘러보기 = 아래 띠의 전환 단추
  //  권한은 지금 규칙 그대로: 관리 열쇠가 없는 사람(직원)에게는 관리자 화면 길이 안 보임
  var APPH = location.hostname === 'appassets.androidplatform.net', LBASE = APPH ? 'https://aisc.company' : '';
  //  (12/20 H61) 더보기 3단 — 대분류(눌러 펼침) ▸ 중분류 링크 · 소분류는 그 분류 쪽(목록 쪽). 같은 표가 nav.js(공개 쪽 왼쪽 메뉴)·build_pages.js(메인 더보기)에 있음(바꾸면 셋 다)
  //  [대분류 열쇠, 이름, 그림, [[중분류 이름, 주소, 바깥 링크]]] · 중분류가 없으면 대분류 줄이 바로 링크(4번째 칸 = 주소)
  var YES24 = 'https://m.yes24.com/goods/detail/205911930';
  var MORE = [
    /* (12/22 H105·H115 더보기 정리: 항목을 전문적으로, 관련도 순으로) 법정 서류 → 업무 양식 → 실무 계산기 → (고정) 전기제국 · 거시경제 알림 — nav.js MORE_TREE·build_pages.js 메인 더보기와 같은 이름·차례 */
    ['fac', '법정 서류', 'file', [['법정 서류 받기', LBASE + '/docs/'], ['법정 점검 한눈 달력', LBASE + '/lp/law-calendar.html'], ['소방 자체점검 도우미', LBASE + '/lp/fire-selfcheck.html'], ['선임·점검 기한 안내', LBASE + '/guide/']]],
    ['lpf', '업무 양식', 'tool', [['업무일지 양식', LBASE + '/lp/work-log.html'], ['순찰·일일 점검표', LBASE + '/lp/patrol-check.html'], ['민원·하자 접수 대장', LBASE + '/lp/complaint-log.html'], ['교대 인수인계서', LBASE + '/lp/handover.html']]],
    ['calc', '실무 계산기', 'calc', [['전압강하 계산기', LBASE + '/calc/voltage-drop/'], ['차단기 용량 계산기', LBASE + '/calc/breaker/'], ['계산기 모두 보기', LBASE + '/calc/']]],
    /* (12/20 H66) 업무 도구·생활 도구 대분류를 뺌 — 다시 넣을 땐 이 자리(build_pages.js TOOLS_ON · nav.js MORE_TREE 같은 자리도) */
    ['book', '전기제국', 'book', [['책 소개', LBASE + '/ebook/'], ['1권 무료로 보기 (예스24)', YES24, 1]]],
    ['mkt', '거시경제 알림 (텔레그램)', 'bell', LBASE + '/market/']
  ];
  var ICP = { fire: 'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.2 1.2 1.2 2.3 2.5 2.8z', drop: 'M12 2.7l5.7 5.6a8 8 0 1 1-11.3 0z', key: 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zM15.5 7.5l3 3L22 7l-3-3', list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01', search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3', plus: 'M12 5v14M5 12h14', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3 2', help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01', safe: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', bld: 'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3', send: 'M22 2 11 13M22 2l-7 20-4-9-9-4z', news: 'M4 5h12v14H6a2 2 0 0 1-2-2zM16 9h4v8a2 2 0 0 1-2 2M8 9h4M8 13h4', sw: 'M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7', inn: 'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3', out: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    adm: 'M3 11 12 4l9 7M5 10v10h14V10', team: 'M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M22 19v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    more: 'M5 12h.01M12 12h.01M19 12h.01', brief: 'M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18', tool: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z', file: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5', calc: 'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01',
    book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14M20 17v4H6.5', bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0', dot: 'M12 12h.01', menu: 'M4 6h16M4 12h16M4 18h16', pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
    tel: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z' };
  function svgI(k, sz) { return '<svg class="sx-ic" width="' + (sz || 20) + '" height="' + (sz || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (ICP[k] || ICP.dot) + '"/></svg>'; }
  //  탭 아이콘: 화면이 쓰는 그림(uiIcon — 관리 nav·즐겨찾기와 같은 선 그림)을 이름으로 · 없으면 점
  function tabI(lab) { try { if (typeof W.uiIcon === 'function') return String(W.uiIcon(lab, 20)).replace('<svg ', '<svg aria-hidden="true" '); } catch (e) {} return svgI('dot'); }
  function ssG(k) { try { var v = W.sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function ssS(k, v) { try { if (v == null) W.sessionStorage.removeItem(k); else W.sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function tourNow() { try { return !!(W.sessionStorage.getItem('sl:look') || W.sessionStorage.getItem('sl:cdtour')); } catch (e) { return false; } }
  function demoBtn(c) { var b = D.getElementById('sl-demo'); return b ? b.querySelector('button.' + c) : null; }
  function who() { try { var c = W.__CDP; return c && typeof c.who === 'function' ? c.who() || null : null; } catch (e) { return null; } }
  //  로그인 자리: 'tour'(둘러보기 — [로그인]) · 'in'(로그인됨 — [로그아웃]) · 'out'(로그인 안 됨 — 웹만 [로그인]) · ''(예전 구조 — 안 보임)
  function loginSt() { if (tourNow()) return 'tour'; var o = who(); if (!o) return ''; return o.login ? 'in' : 'out'; }
  function canAdm() {
    if (!TEAM) return true;
    if (tourNow()) return !!demoBtn('v');
    try { var o = W.__CDP && typeof W.__CDP.other === 'function' ? W.__CDP.other() : null; if (o && o.m === 'admin') return true; } catch (e) {}
    return typeof W.uniHome === 'function' && !!D.getElementById('uni-own');
  }
  //  넘어간 뒤 열 탭(이 탭 동안 30초만): { s: 'admin'|'team', p: 탭 }
  var GOK = 'sl:sxgo';
  function goAdm(p) {
    if (!TEAM) { if (p && typeof W.show === 'function') W.show(p); return; }
    ssS(GOK, { s: 'admin', p: String(p || ''), t: Date.now() });
    if (tourNow()) { var v = demoBtn('v'); if (v) v.click(); return; }
    if (typeof W.uniHome === 'function') { W.uniHome(); return; }
    var u = D.getElementById('uni-own'); if (u) u.click();
  }
  function goTeam(t) {
    if (TEAM) { if (typeof W.tab === 'function') W.tab(t || 'home'); return; }
    if (tourNow()) { ssS(GOK, { s: 'team', p: String(t || ''), t: Date.now() }); var v = demoBtn('v'); if (v) v.click(); return; }
    if (typeof W.uniGo === 'function') W.uniGo(t || ''); else if (typeof W.openTeam === 'function') W.openTeam();
  }
  //  (12/20 판 y [실] 22차 150) 넘어간 화면이 뜨면 화면 묶음의 '보던 화면 되살리기'(30분 안에 다시 열면 지난번 탭을 0.4초 뒤 다시 엶 · 이 기기 기억 ux:last:…)가
  //  기억한 탭보다 늦게 돌아, 메모·업체 연락처를 눌러도 지난번 탭(점검 등)으로 덮이던 것 → 두 가지로 막음
  //   ① 이 파일이 읽히는 그때(화면 묶음의 되살리기가 기억을 읽기 전) 그 기억을 누른 탭으로 바꿔 둠('오늘'이면 되살리지 않음)
  //   ② 그래도 화면이 다 서고 0.9초 뒤 다른 탭이 열려 있으면 누른 탭을 한 번 더 엶(그사이 쓰는 사람이 다른 줄을 눌렀으면 그대로)
  var LASTK = 'ux:last:' + String(location.search || '').replace(/[^\w]/g, '').slice(-24), GO_AT = 0;
  function goSeed() {
    var g = ssG(GOK); if (!g || Date.now() - (+g.t || 0) > 30000 || g.s !== (TEAM ? 'team' : 'admin')) return;
    var p = String(g.p || ''); if (!/^[a-z0-9]{2,12}$/.test(p)) return;
    if (tourNow()) return;  //  (12/21 [실] 23차) 둘러보기(예시 화면)에서는 지난 탭 기억을 쓰지 않음
    try { W.localStorage.setItem(LASTK, JSON.stringify({ p: p, t: Date.now() })); } catch (e) {}
  }
  try { goSeed(); } catch (e) {}
  function curTab() { if (!TEAM) return curSec(); var a = D.querySelector('header > .tabs a.on[id^="t-"]'); return a ? a.id.slice(2) : ''; }
  function goAgain(p) {
    var at = GO_AT = Date.now();
    if (!goAgain.h) { goAgain.h = 1; try { D.addEventListener('pointerdown', function () { GO_AT = 0; }, true); D.addEventListener('keydown', function () { GO_AT = 0; }, true); } catch (e) {} }
    var f = function () { setTimeout(function () { if (GO_AT !== at || Date.now() - at > 15000) return; try { if (curTab() === p || !D.getElementById('p-' + p)) return; if (TEAM) W.tab(p); else W.show(p); } catch (e) {} }, 900); };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', f); else f();
  }
  function goApply() {
    var g = ssG(GOK); if (!g) return true;
    if (Date.now() - (+g.t || 0) > 30000 || g.s !== (TEAM ? 'team' : 'admin')) { ssS(GOK, null); return true; }
    if (TEAM ? typeof W.tab !== 'function' : typeof W.show !== 'function') return false;
    ssS(GOK, null);
    try { if (g.p && /^[a-z]+$/.test(g.p)) { if (TEAM) W.tab(g.p); else if (g.p !== 'home') W.show(g.p); goAgain(g.p); } } catch (e) {}
    return true;
  }
  //  (12/20 판 y) 직원 '전화' 줄: 직원 화면에 전화 목록(W.telOpen)이 있을 때만 · 관리자 화면에서는 직원 화면에서 본 적이 있으면(이 탭 기억 sl:sxtel)
  //  관리자 화면에서 누르면 직원 화면으로 넘어간 뒤 목록을 엶(30초 안 · sl:sxtelgo)
  var TELK = 'sl:sxtel', TELGO = 'sl:sxtelgo';
  function telVis() {
    var f = typeof W.telOpen === 'function';
    if (f) { try { W.sessionStorage.setItem(TELK, '1'); } catch (e) {} }
    if (TEAM) return f;
    //  (12/21 [실] 23차 162) 관리자 화면에도 늘 '전화' 줄(직원 화면을 아직 안 다녀왔어도) — 관리자 화면에는 전화 목록(telOpen)이 없어 누르면 직원 화면으로 넘어가 엶
    try { return W.sessionStorage.getItem(TELK) !== '0'; } catch (e) { return true; }
  }
  function telGo() {
    if (TEAM) { if (typeof W.telOpen === 'function') try { W.telOpen(); } catch (e) {} return; }
    //  (12/21 [실] 24차 170) 관리자 화면에서는 페이지를 새로 불러 직원 화면으로 넘어가지 않고, 이 화면 안 '업체 연락처'(번호가 있는 곳)를 엶
    //   업체 화면이 없는 관리자 화면(예전 구조 등)만 예전처럼 직원 화면으로 넘어가 전화 목록을 엶
    if (D.getElementById('p-ven') && typeof W.show === 'function') { try { W.show('ven'); return; } catch (e) {} }
    try { W.sessionStorage.setItem(TELGO, String(Date.now())); } catch (e) {}
    goTeam('');
  }
  function telApply() {
    if (!TEAM) return;
    var at = 0; try { at = +W.sessionStorage.getItem(TELGO) || 0; } catch (e) {} if (!at) return;
    var n = 0, tick = function () {
      if (Date.now() - at > 30000) { try { W.sessionStorage.removeItem(TELGO); } catch (e) {} return; }
      if (typeof W.telOpen === 'function') { try { W.sessionStorage.removeItem(TELGO); } catch (e) {} try { W.telOpen(); } catch (e) {} return; }
      if (++n < 60) setTimeout(tick, 250); else { try { W.sessionStorage.removeItem(TELGO); } catch (e) {} toast('전화 목록을 열지 못했어요. 메뉴 「전화」를 다시 눌러 주세요'); }
    };
    setTimeout(tick, 300);
  }
  function doLogin() { if (tourNow()) { var p = demoBtn('p'); if (p) { p.click(); return; } } location.replace(location.pathname + '?start=1'); }
  function doLogout() { try { var c = W.__CDP; if (c && typeof c.out === 'function') c.out(); } catch (e) {} }   // (22d H130) __CDP.out 이 '로그아웃할까요?'를 한 번 물음 — 여기서 또 묻지 않음
  function hmGo() {   // 머리줄 [홈]
    try { newsClose(); pgClose(1); sheetClose(); } catch (e) {}
    try { var hmm = !TEAM && W.__HM && typeof W.__HM.mode === 'function' ? W.__HM.mode() : ''; if (hmm && W.__HM.go(hmm)) { sideSoon(); return; } } catch (e) {}   // (22f · H130) [홈] = 지금 칸의 홈(개인·관리자·본사)
    ssS(HMK, null); try { scOff(); } catch (e) {}
    if (TEAM && typeof W.tab === 'function') { W.tab('home'); try { if (typeof W.favDraw === 'function') W.favDraw(); } catch (e) {} }
    else if (typeof W.show === 'function') W.show('home');
    try { W.scrollTo(0, 0); } catch (e) {} sideSoon();
  }
  // (12/26 '글자 수대로') 아이디 가림: 별은 가린 글자 수만큼 + @ 앞 끝 세 글자(abcdefghij@ → ab*****hij@). @ 앞이 다섯 글자 이하면 첫 글자만 · 길이·끝이 다른 계정 둘이 같아 보이던 것
  var mask = function (m) { m = String(m || ''); var x = /^([^@]+)(@.*)$/.exec(m); if (!x) return m; var l = x[1], n = l.length; return (n >= 6 ? l.slice(0, 2) + new Array(n - 4).join('*') + l.slice(-3) : l.slice(0, 1) + new Array(n).join('*')) + x[2]; };
  //  머리줄 단추 두 개 — 지금 있는 단추(업무 메모·새로고침·설정)는 그대로, 새로고침 바로 뒤에 붙임
  var HB_CSS = 'header .sx-hb{display:inline-flex!important;align-items:center;justify-content:center;gap:4px;flex:0 0 auto;min-width:44px;height:44px;padding:0 8px;box-sizing:border-box;white-space:nowrap}' +
    'header .sx-hb .sx-hl{display:none}header .sx-hb[hidden]{display:none!important}header.sx-hsw-on #uni-own{display:none!important}' +
    'header .ti{min-width:0;flex:1 1 auto}header .ti>b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}' +
    '#sx-side{display:none}' +
    //  (12/20 판 y) 직원 화면 위쪽 탭 줄의 '팀' 탭은 가리기만(요소는 그대로 — 화면의 tab() 이 찾음) · 같은 일은 메뉴 관리자 묶음 '팀원·권한'
    'header>.tabs #t-mem{display:none!important}' +
    '.sx-dot{display:inline-block;flex:none;width:8px;height:8px;border-radius:50%;background:var(--c-danger,#B91C1C);margin-left:6px}' +
    //  (12/20) 폰 폭 머리줄 한 줄: 제목(줄임표) + 새로고침 · 화면 전환 · 로그인/로그아웃. 업무 메모·설정 톱니는 아래 더보기 창에 같은 것이 있어 가리기만 함(PC 폭 그대로)
    'header .ib[data-ui2]{display:inline-flex;align-items:center;justify-content:center}' +   /* (22f 채점 13) PC 오른쪽 위 톱니가 가운데서 벗어나던 것 */
    '@media (max-width:1023.98px){html.sxph header .ib[aria-label="설정"],html.sxph header .ib[aria-label="시설톡"],html.sxph header .ib[aria-label="업무공유"],html.sxph header .ib[onclick="openTeam()"]{display:none!important}' +
    'html.sxph header .ib{min-width:44px;min-height:44px}html.sxph header .ti{white-space:nowrap;overflow:hidden}html.sxph header .ti>b{display:block}html.sxph header .ti small{white-space:nowrap}' +
    //  (12/20 판 y [실] 22차 92·153·154) 폰 폭 머리줄 한 줄: 왼쪽 제목 칸(상표 · 제목 · 작은 줄) + 오른쪽 단추. 제목 아래 작은 줄(갱신 시각 자리)에 '팀'/'혼자' 꼬리표 · 갱신 시각 · '갱신 중'을 한 줄로 — 넘치면 줄임표, 단추와 겹치지 않음
    'html.sxph header .ti{display:block!important;text-overflow:ellipsis;flex:1 1 auto;min-width:0}' +
    'html.sxph header #cd-mode{margin:0 4px 0 0!important;padding:0 5px!important;font-size:10.5px!important;line-height:14px!important}' +
    'html.sxph header .ti #ui-upd{position:static!important;background:none!important;color:inherit!important;padding:0!important;margin:0 0 0 6px!important;border-radius:0!important;font-size:12px!important;line-height:inherit!important;opacity:.75;z-index:auto!important;display:inline}}' +
    '@media (min-width:1024px){html.wide header .sx-hb{width:auto!important;padding:0 12px}html.wide header .sx-hb .sx-hl{display:inline;font-size:14px;font-weight:600}}';
  function hbMake(id) { var b = D.createElement('button'); b.type = 'button'; b.id = id; b.className = 'ib sx-hb'; return b; }
  function hbSet(b, ic, lab, fn) { var k = ic + '|' + lab; if (b.getAttribute('data-k') !== k) { b.setAttribute('data-k', k); b.innerHTML = svgI(ic) + '<span class="sx-hl">' + esc(lab) + '</span>'; b.setAttribute('aria-label', lab); b.title = lab; } b.onclick = function (e) { if (e) e.preventDefault(); fn(); }; }
  function hdBtns() {
    var hdr = D.querySelector('header'); if (!hdr) return false;
    var rf = hdr.querySelector('button[aria-label="새로고침"]'); if (!rf || !rf.parentNode) return false;
    if (!D.getElementById('sx-hb-css')) { var st = D.createElement('style'); st.id = 'sx-hb-css'; st.textContent = HB_CSS; (D.head || D.documentElement).appendChild(st); }
    var sw = D.getElementById('sx-hsw') || hbMake('sx-hsw'), lg = D.getElementById('sx-hlg') || hbMake('sx-hlg');
    if (rf.nextSibling !== sw) rf.parentNode.insertBefore(sw, rf.nextSibling);
    if (sw.nextSibling !== lg) sw.parentNode.insertBefore(lg, sw.nextSibling);
    //  (12/21) 머리줄 새로고침 바로 옆 [기록] — 21l 부터 폰에서도 보임(폰 아래 탭은 대항목)
    var rc = D.getElementById('sx-hrc') || hbMake('sx-hrc'); if (rf.nextSibling !== rc) rf.parentNode.insertBefore(rc, rf.nextSibling);
    hbSet(rc, 'pen', '기록', recGo); rc.hidden = true;   // (22d H130) 머리줄은 새로고침·홈만 — 글쓰기는 홈의 [사진·글로 적기]·메뉴로
    var ca = canAdm();
    hbSet(sw, 'adm', '홈', hmGo); sw.hidden = false; hdr.classList.remove('sx-hsw-on');   // (22d H130) 홈: 지금 칸의 홈으로(직원 → 팀 홈, 관리 화면 → 그 홈). 화면 전환은 메뉴의 개인·직원(팀)·관리자 묶음
    try { var ck = D.getElementById('clock'), sy = D.getElementById('sync'), tt = [(ck && ck.textContent || '').trim(), (sy && sy.textContent || '').trim()].filter(Boolean).join(' · '), t2 = '새로고침' + (tt ? ' (' + tt + ')' : ''); if (rf.title !== t2) rf.title = t2; } catch (e) {}   // 폰 폭에서 갱신 시각이 가려져도 누르기 전에 볼 수 있게
    var ls = loginSt(), fa = !!W.FacAndroid || APPH;
    lg.hidden = true; void ls; void fa;   // (22d H130) 로그인·로그아웃은 메뉴에만(로그아웃은 다시 묻고)
    updMove();
    return true;
  }
  //  (12/20 판 y [실] 22차 153) '갱신 중' 알약(화면 묶음이 몸통 맨 끝에 붙이는 #ui-upd): 폰 폭에서는 제목 아래 작은 줄로 옮겨 [로그아웃]을 덮지 않게 · 넓은 폭이 되면 제자리(몸통)로
  //  알약은 늦게 생기므로 몸통 바로 아래 자식이 바뀔 때만 한 번 봄(깊이 보지 않음)
  function updMove() {
    if (!updMove.o && D.body && W.MutationObserver) { updMove.o = 1; try { new MutationObserver(function () { var x = D.getElementById('ui-upd'); if (PH && x && x.parentNode === D.body) updMove(); }).observe(D.body, { childList: true }); } catch (e) {} }
    var u = D.getElementById('ui-upd'), ti = D.querySelector('header .ti'); if (!u) return;
    if (PH && ti) { if (u.parentNode !== ti) ti.appendChild(u); }
    else if (!PH && u.parentNode !== D.body && D.body) D.body.appendChild(u);
  }
  //  예시 관리자 화면 '오늘'의 업무 메모 칸(#uni): 늦게 오는 칸 자리표시(회색 줄무늬)가 내용 없이 남으면 — 한 번 다시 읽어 보고, 그래도 비면 그 자리를 숨김
  function uniFix(n) {
    if (TEAM) return; var u = D.getElementById('uni'); if (!u) return;
    var filled = !!(u.textContent || '').replace(/\s+/g, '');
    if (filled) { if (u.classList.contains('ui3-late')) { u.classList.remove('ui3-late'); u.style.minHeight = ''; } if (u.style.display === 'none' && u.hasAttribute('data-sx-off')) { u.style.display = ''; u.removeAttribute('data-sx-off'); } return; }
    if (n === 1) { try { if (typeof W.uniLoad === 'function') W.uniLoad(); } catch (e) {} return; }
    u.classList.remove('ui3-late'); u.style.minHeight = ''; u.style.display = 'none'; u.setAttribute('data-sx-off', '1');
  }
  function hbBoot() {
    var n = 0, tick = function () {
      var ok = hdBtns(), gone = goApply();
      if (ok) { try { var hd = D.querySelector('header'); if (hd && W.MutationObserver) { var q = 0; new MutationObserver(function () { if (q) return; q = 1; setTimeout(function () { q = 0; hdBtns(); }, 60); }).observe(hd, { childList: true, subtree: true }); } } catch (e) {} setTimeout(hdBtns, 1500); setTimeout(hdBtns, 4000);   // 둘러보기 띠·로그인 상태가 늦게 서는 것
        if (!gone) { var g = 0, t2 = function () { if (!goApply() && ++g < 20) setTimeout(t2, 250); }; setTimeout(t2, 250); }
        try { telApply(); } catch (e) {} try { sideApply(); } catch (e) {}
        setTimeout(function () { uniFix(1); }, 3000); setTimeout(function () { uniFix(2); }, 7000); setTimeout(function () { uniFix(3); }, 10500);
        return; }
      if (++n < 40) setTimeout(tick, 250);
    };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else tick();
  }
  try { hbBoot(); } catch (e) {}
  // ----- (12/20) 넓은 화면 왼쪽 메뉴 — 넓은 화면(PC) 배치
  //  폭 1024px 이상에서만: 지금 탭 줄(관리 화면 아래 nav · 직원 화면 머리줄 .tabs)은 가리고, 두 화면에서 같은 한 가지 메뉴(#sx-side)를 같은 함수로 그림
  //  (12/20 H40) 차례: AISC.company · 시설ERP · 로그인 자리 · 관리자 화면 탭들 · 업무공유 ▸(그 자리에서 펼침 — 화면을 바꾸지 않음) · 관리자 화면 · 직원 화면 · 설정 · 더보기 ▸(누를 때만 펼침)
  //  다른 화면의 줄을 누르면 그 화면으로 넘어가 그 탭을 엶(넘어간 뒤 같은 메뉴를 다시 그림). 다른 화면 탭 이름은 그 화면이 뜰 때 이 탭 기억에 적어 둔 것 · 없으면 기본 목록
  //  폰 폭은 그대로: 규칙은 모두 html.wide 표시 + @media(min-width:1024px) 안에서만 먹음 · 메뉴는 넓은 폭일 때만 넣고 좁아지면 뺌
  //  끄는 곳은 여기 한 줄: WIDE_ON = false 면 표시도 규칙도 하나도 안 붙음
  var WIDE_ON = true;
  var WIDE_MQ = '(min-width:1024px)', WIDE_W = 224;
  var WIDE_CSS = '@media ' + WIDE_MQ + '{' +
    'html.wide body{padding-left:' + WIDE_W + 'px!important}' +
    'html.wide body main{max-width:1080px!important;padding:16px 28px!important}' +
    // 지금 탭 줄 두 가지(관리 nav · 직원 화면 머리줄 탭)는 가림 — 왼쪽 메뉴가 같은 일을 함(숨긴 탭 규칙은 그 줄 안에 그대로)
    'html.wide body>nav,html.wide header>.tabs{display:none!important}' +
    'html.wide header{padding-bottom:10px!important}' +
    'html.wide #sx-side{display:block!important;position:fixed;top:0;bottom:0;left:0;width:' + WIDE_W + 'px;box-sizing:border-box;padding:0 10px 16px;overflow-y:auto;z-index:6;background:var(--card,#fff);border-right:1px solid var(--ln,#e5e7eb);font-family:inherit}' +
    // 메뉴 맨 위 두 줄 상표(윗줄 작은 AISC.company = 홈페이지 메인 · 아랫줄 시설ERP = 앱 홈) — 두 화면에서 같은 크기·들여쓰기
    'html.wide .sx-wb{display:block;padding:18px 12px 10px;text-decoration:none}' +
    'html.wide .sx-wb a{display:block;font-size:11px!important;line-height:14px!important;font-weight:600!important;letter-spacing:.2px;color:var(--mu,#6B7280)!important;text-decoration:none!important;padding:0!important;margin:0!important;min-height:0!important;border-radius:0!important}' +
    'html.wide .sx-wb button{display:block;width:auto;margin:0;padding:0;border:0;background:none;font:inherit;font-size:19px!important;line-height:26px!important;font-weight:800!important;letter-spacing:-.3px;color:var(--tx,#111827);cursor:pointer;text-align:left}' +
    'html.wide #sx-side .sx-r{display:flex!important;align-items:center;gap:8px;width:100%;box-sizing:border-box;min-height:44px;padding:10px 12px;margin:1px 0;border:0;border-radius:10px;background:none;font:inherit;font-size:15px;line-height:24px;color:var(--tx,#111827)!important;text-align:left;white-space:nowrap;cursor:pointer;text-decoration:none!important}' +
    'html.wide #sx-side .sx-r .sx-i{display:inline-flex;flex:0 0 26px;justify-content:center}' +
    'html.wide #sx-side .sx-r svg{width:20px;height:20px}' +
    'html.wide #sx-side .sx-r .sx-t{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}' +
    'html.wide #sx-side .sx-r .sx-cv{flex:none;color:var(--mu,#6B7280);transition:transform .15s}' +
    'html.wide #sx-side .sx-r[aria-expanded="true"] .sx-cv{transform:rotate(90deg)}' +
    'html.wide #sx-side .sx-sub .sx-r{padding-left:26px;font-size:14px}' +
    'html.wide #sx-side .sx-mo .sx-r3{padding-left:54px;min-height:36px;font-size:13.5px}' +   /* (H61) 더보기 중분류 */
    'html.wide #sx-side .sx-r.on{background:var(--c-pri-soft,rgba(15,118,110,.08))!important;color:var(--c-pri-tx,#0F766E)!important;font-weight:700}' +
    'html.wide #sx-side .sx-r:hover{background:rgba(100,116,139,.10)}' +
    'html.wide #sx-side .sx-r:focus-visible{outline:2px solid var(--c-pri,#0F766E)!important;outline-offset:-2px}' +
    'html.wide #sx-side .sx-sep{height:1px;margin:8px 6px;background:var(--ln,#e5e7eb)}' +
    // (12/20 대항목) 묶음 제목(개인·직원·관리자): 굵은 작은 글 + 펼침 표시 · 묶음 안 줄은 들여쓰지 않음 · 긴 이름은 두 줄로(잘리지 않게)
    'html.wide #sx-side .sx-gh{min-height:36px;margin-top:6px;padding:6px 12px;font-size:12.5px;line-height:18px;font-weight:800;letter-spacing:.3px;color:var(--mu,#6B7280)!important}' +
    'html.wide #sx-side .sx-gs .sx-r{padding-left:12px;font-size:15px}' +
    //  (12/21 펼침 들여쓰기) 묶음(개인·직원·관리자·더보기) 안 줄은 들여쓰고 왼쪽에 세로줄 — 펼쳐졌는지 한눈에 · 더보기 대항목(시설 실무·전기제국·거시경제 알림) 안 중항목은 한 칸 더
    'html.wide #sx-side .sx-gh.sx-ghon{color:var(--c-pri-tx,#0F766E)!important}' +
    'html.wide #sx-side .sx-gs{margin:0 0 4px 16px;padding-left:4px;border-left:2px solid var(--ln,#e5e7eb)}html.wide #sx-side .sx-gs .sx-r{padding-left:8px}' +
    'html.wide #sx-side .sx-gs .sx-mo{margin:0 0 2px 22px;padding-left:4px;border-left:2px solid var(--ln,#e5e7eb)}html.wide #sx-side .sx-gs .sx-mo .sx-r3{padding-left:8px}' +
    'html.wide #sx-side .sx-r .sx-t{white-space:normal;text-overflow:clip;line-height:20px;word-break:keep-all}' +
    'html.wide #sx-side .sx-ac{display:flex;align-items:center;gap:8px;margin:0 0 6px;padding:6px 12px;font-size:12px;line-height:16px;color:var(--mu,#6B7280)}' +
    'html.wide #sx-side .sx-ac .sx-am{flex:1 1 auto;min-width:0;overflow-wrap:anywhere;white-space:normal;line-height:1.3}' +
    'html.wide #sx-side .sx-ac button{flex:none;min-height:32px;padding:0 10px;border:1px solid var(--ln,#d1d5db);border-radius:8px;background:none;font:inherit;font-size:12px;font-weight:600;color:var(--tx,#111827);cursor:pointer;width:auto;margin:0}' +
    'html.wide #sx-side .sx-ac button.p{border-color:var(--c-pri,#0F766E);color:var(--c-pri-tx,#0F766E);min-height:40px;width:100%;font-size:14px}' +
    // 아래 띠·떠 있는 것: 메뉴에 가리지 않게 본문 쪽으로 · '갱신 중' 알약은 머리줄 아래로(설정 톱니를 덮지 않게)
    'html.wide #adbar{left:' + WIDE_W + 'px!important;bottom:0!important}' +
    'html.wide .comp,html.wide #ux-bn,html.wide #sl-demo,html.wide .ux-bottom{left:' + WIDE_W + 'px!important}' +
    'html.wide #toast{left:' + (WIDE_W + 10) + 'px!important}' +
    'html.wide #cd-nc-t{left:' + (WIDE_W + 12) + 'px!important}' +
    'html.wide #ui-upd{top:calc(68px + env(safe-area-inset-top))!important}' +
    // 목록은 넓은 폭에서 두 칸(관리 화면 홈 목록 · 팀 홈 즐겨찾기 칸 수)
    'html.wide #h-now,html.wide #h-pend,html.wide #h-cw{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));column-gap:12px;align-items:start}' +
    'html.wide body:not(.easy) #p-home .fvg{grid-template-columns:repeat(6,minmax(0,1fr))!important}' +
    '}';
  function wideMq() { try { return !!(W.matchMedia && W.matchMedia(WIDE_MQ).matches); } catch (e) { return false; } }
  function wideBar() { var n = D.querySelector('body > nav'); if (n && n.querySelector('a[data-p]')) return { el: n, adm: 1 }; var t = D.querySelector('header > .tabs'); return t ? { el: t, adm: 0 } : null; }
  //  (12/20 판 y) '팀' 탭은 늘 가려 두므로 보이는지 대신 '화면이 숨김을 벗겼는지'(소유자·관리자)로 봄
  function memOk(a) { return !a.classList.contains('hide') && !a.hasAttribute('data-look-off') && !a.hidden && !D.documentElement.classList.contains('lc-on'); }
  function vis(a) { try { return W.getComputedStyle(a).display !== 'none' && !a.hasAttribute('data-look-off') && !a.hidden; } catch (e) { return a.style.display !== 'none'; } }
  function labOf(a) { var c = a.cloneNode(true); [].forEach.call(c.querySelectorAll('b,i,svg,.ui2-icw'), function (x) { x.remove(); }); return (c.textContent || '').replace(/^[^가-힣A-Za-z0-9\[(（【「]+/, '').replace(/\s+/g, ' ').trim(); }   // (12/20 [실] 21차 137) 이름 맨 앞 '[' ·괄호는 남김(그림 글자·빈칸만 뺌)
  //  관리자 화면 탭: 그 화면에서는 아래 nav 에서 읽어 기억(현장이 꺼 둔 탭은 빠짐) · 직원 화면에서는 기억한 것(없으면 기본)
  var ADM_DEF = [['home', '오늘'], ['cal', '일정'], ['chk', '점검'], ['ven', '업체'], ['memo', '메모'], ['tool', '도구']];
  var TEAM_DEF = [['home', '홈'], ['talk', '공유'], ['cw', '민원'], ['cal', '일정'], ['hr', '근무']];
  //  (12/20 판 y [실] 22차 84) 이 탭에 예전 판이 적어 둔 이름은 맨 앞 '['·'(' 가 잘린 채 남아 있을 수 있음('시험] 스윕 공유') — 읽을 때 닫는 괄호만 있으면 여는 괄호를 되붙임
  function labFix(l) { l = String(l || ''); var c = l.indexOf(']'); if (c > 0 && l.lastIndexOf('[', c) < 0) l = '[' + l; c = l.indexOf(')'); if (c > 0 && l.lastIndexOf('(', c) < 0) l = '(' + l; return l; }
  //  (12/21 [실] 23차 137) 직원 화면 '공유' 탭 글자는 지금 연 대화방 이름('[시험] 스윕 공유')으로 바뀜 — 메뉴 줄 이름은 늘 '공유'(방 이름은 그 화면 안에서만)
  function tLab(k, l) { return k === 'talk' ? '공유' : String(l || '').replace(/\s*\(\d+\)$/, ''); }   // 숫자 '(3)'은 점으로 보임
  function ssTabs(k, def) { var s = ssG(k); if (!Array.isArray(s) || !s.length) return def; var L = s.filter(function (x) { return Array.isArray(x) && x.length > 1; }).map(function (x) { return [x[0], k === 'sl:sxteam' ? tLab(x[0], labFix(x[1])) : labFix(x[1])]; }); return L.length ? L : def; }
  function admTabs() {
    var n = !TEAM && D.querySelector('body > nav'); if (!n) return { list: ssTabs('sl:sxadm', ADM_DEF), on: '' };
    var list = [], on = '';
    [].forEach.call(n.querySelectorAll('a[data-p]'), function (a) { var p = a.getAttribute('data-p'); if (!p || a.id === 'nav-team' || a.classList.contains('cd-wx') || !vis(a)) return; var l = labOf(a); if (!l) return; list.push([p, l]); if (a.classList.contains('on')) on = p; });
    if (list.length) ssS('sl:sxadm', list);
    return { list: list.length ? list : ADM_DEF, on: on };
  }
  //  직원 화면(업무공유) 탭: 그 화면에서는 머리줄 탭(t-…)에서 읽어 기억(숨긴 탭·설정 탭은 빠짐) · 관리자 화면에서는 기억한 것(없으면 기본)
  function teamTabs() {
    var t = TEAM && D.querySelector('header > .tabs'); if (!t) return { list: ssTabs('sl:sxteam', TEAM_DEF), on: '' };
    var list = [], on = '';
    [].forEach.call(t.querySelectorAll('a[id^="t-"]'), function (a) { var k = a.id.slice(2); if (!/^[a-z]+$/.test(k) || k === 'set' || !(k === 'mem' ? memOk(a) : vis(a))) return; var l = tLab(k, labOf(a)); if (!l) return; list.push([k, l]); if (a.classList.contains('on')) on = k; });
    if (list.length) ssS('sl:sxteam', list);
    return { list: list.length ? list : TEAM_DEF, on: on };
  }
  function setOn() { var s = D.getElementById(TEAM ? 'p-set' : 'p-ctl'); return !!(s && !s.classList.contains('hide')); }
  //  (12/20 대항목) 펼침 기억(이 탭): 개인 · 직원 · 관리자 · 더보기. 처음에는 개인·직원 펼침, 관리자·더보기 접힘. 지금 화면이 든 묶음은 그 화면에 들어설 때 펼침
  var EXK = 'sl:sxexp', EXP = (function () { var o = ssG(EXK) || {}, r = { per: !!o.per, staff: !!o.staff, adm: !!o.adm,   /* (12/21 기본은 모두 접힘) */ hq: !!o.hq, more: !!o.more }; Object.keys(o).forEach(function (k) { if (/^mo_[a-z]+$/.test(k)) r[k] = !!o[k]; }); return r; })(), LASTG = '';
  function expSave() { var o = { per: EXP.per, staff: EXP.staff, adm: EXP.adm, hq: EXP.hq, more: EXP.more }; Object.keys(EXP).forEach(function (k) { if (/^mo_/.test(k)) o[k] = !!EXP[k]; }); ssS(EXK, o); }   // (H61) 더보기 대분류 펼침(mo_…)도 기억
  function row(ic, lab, attr, on, sub, dot) { return '<a class="sx-r' + (on ? ' on' : '') + '" role="button" tabindex="0" ' + attr + (on ? ' aria-current="page"' : '') + '><span class="sx-i">' + ic + '</span><span class="sx-t">' + esc(lab) + '</span>' + (dot ? DOT : '') + (sub != null ? '<span class="sx-cv" aria-hidden="true">›</span>' : '') + '</a>'; }
  // (12/20 H43 ②) 안 본 업무 점: 화면이 이미 그리는 숫자 표시(관리자 아래 탭의 숫자 · 업무공유 새 글·요청 숫자)가 보이면 같은 줄에 작은 점 — 새 판단·새 부름 없음, 숫자가 없어지면 점도 사라짐
  //  업데이트 소식·더보기·설정에는 붙이지 않음
  var DOT = '<span class="sx-dot" role="img" aria-label="안 본 것 있음"></span>';
  //  (12/20 대항목) 관리자 화면 '메모' 탭의 숫자(.ui3-nb)는 업무공유 숫자를 옮겨 적은 것 — 점은 직원 쪽 한 곳에만 붙게 그 숫자는 셈에서 뺌
  function bdOn(el) { if (!el) return false; var L = el.querySelectorAll('i:not(.ui3-nb), .nb, .bd, .badge'); for (var j = 0; j < L.length; j++) { var x = L[j]; if (x.hidden || x.style.display === 'none') continue; try { if (W.getComputedStyle(x).display === 'none') continue; } catch (e) {} var t = (x.textContent || '').trim(); if (t && t !== '0') return true; } return false; }
  function dotA(k) { return !TEAM && bdOn(D.querySelector('body > nav a[data-p="' + k + '"]')); }
  function dotT(k) { return TEAM && bdOn(D.getElementById('t-' + k)); }
  function dotTeam() { if (!TEAM) return bdOn(D.getElementById('nav-team')); return teamTabs().list.some(function (x) { return dotT(x[0]); }); }
  // (12/20 "설정아래에 업데이트 기능 항목도 … 사람들도알게" · "점같은거는두지마") 업데이트 소식: 새로 들어간 기능을 날짜와 함께 쓰는 사람 말로 — 점·배지 없음. 새 화면을 올릴 때마다 맨 위에 한 줄씩 더함
  // (12/20 판 y 결정 '정식 출시 전까지는 날짜 · 수정함만') 지금 보이는 목록 — 날짜마다 ['수정함'] 한 줄. 판을 올릴 때 맨 위에 ['○월 ○일', ['수정함']] 을 더함
  //  (12/21) 시험판 동안 '업데이트 소식'은 완성 정도(%)만 — 판 올릴 때마다 숫자 갱신 · 웹 = 혼자 쓰는 무료 웹판 기준, 앱 = 예전 앱의 모든 기능 기준, 각각 진짜 화면에서 확인한 % 와 코드로 만든 % · 정식 출시 뒤 NEWS_BETA=false 로 아래 NEWS(판별 내용)를 보임
  var NEWS_BETA = true, NEWS_PCT = { at: '12월 22일', web: [69.1, 83.7], app: [59.9, 77.0] };
  function newsPct() { var P = NEWS_PCT, row = function (t, v) { return '<div style="padding:16px;border:1px solid var(--ln,#e5e7eb);border-radius:14px;background:var(--card,#fff);margin:0 0 10px;font-size:18px"><b>' + t + ' ' + v + '%</b></div>'; }; return row('웹 완성', P.web[0]) + row('앱 완성', P.app[0]); }
  var NEWS = [
    ['12월 22일', ['수정함']],
    ['12월 21일', ['수정함']],
    ['12월 20일', ['수정함']]
  ];
  // 정식 출시 때 NEWS 를 이것으로(기능 설명 원문 — 지우지 않고 보관 · 화면에는 안 쓰임)
  var NEWS_FULL = [
    ['12월 22일', ['설정에 ‘서류 칸 고치기’를 넣었어요. 업무일지·특근 현황·순찰 일지·교대 인계·재고 서류의 칸 이름·순서·너비를 바꾸고, 안 쓰는 칸은 숨기고, 확인·서명 같은 빈 칸을 더할 수 있어요. 바꾼 모양은 이 현장 모두에게 같이 적용돼요.', '계량기·세대 검침 사진의 숫자, 일지 양식 사진의 칸 이름, 점검 결과표 사진의 지적 내용을 이 폰 안에서 읽어요. 사진은 서버로 보내지 않아요. 처음 한 번은 글자 읽기 파일을 받느라 조금 걸려요.', '메뉴의 설정 바로 아래에 도움말을 넣었어요. 예시 화면으로 둘러보기와 구글 계정으로 시작하는 방법이 그 안에 있어요.', '팀으로 쓸 때 개인일정은 팀 파일이 아니라 내 구글 계정에 따로 저장해요. 예전 개인일정은 일정 화면 위 안내에서 골라 옮겨요.', '관리자 세팅을 내 계정과 팀에 같이 남겨요. 설정의 세팅 불러오기에서 내 세팅 · 되돌리기 · 회사 세팅을 골라요.', '구글 캘린더에 팀일정과 개인일정을 따로 넣어 같이 봐요. 지울 때는 그 달력만 지워요.']],
    ['12월 21일', ['다른 앱(메일·카톡 등)에서 [공유]를 누르면 시설ERP 기록 칸에 바로 들어가요. 홈 화면에 설치한 웹 앱에서 돼요.', '입주민에게 하자·불편 접수 링크를 보낼 수 있어요. 입주민이 동·호수와 사진을 보내면 업무 기록으로 들어와요.', '업체 연락처가 연결을 다시 받는 동안에도 지난 목록을 먼저 보여 줘요.', '메뉴에 「안전」이 생겼어요. 작업 전 안전점검회의(TBM) · 아차사고 · 위험성 평가표 · 안전보건교육 일지를 한곳에서 적고, 다음 정기 위험성평가 기한을 알려 줘요.', 'TBM을 적을 때 오늘 승인된 작업허가를 고르면 작업·장소·위험 요인·점검표가 채워져요. 관리자 홈에 「안전」 길과 정기평가 기한·남은 대책이 보여요.', '위험성 평가 탭 아래에 「이번 반기 기록 모음」(TBM·아차사고·평가표·교육 횟수)이 생겼고, 한 장으로 인쇄할 수 있어요.']],
    ['12월 20일', ['왼쪽 메뉴를 개인 · 직원 · 관리자 세 묶음으로 나눴어요. 관리자 묶음은 관리 권한이 있는 사람에게만 보여요.', '폰 화면을 새로 정리했어요. 아래 탭 다섯 칸과 더보기에서 어디든 바로 가요.', '안 본 업무공유 글이 있으면 메뉴에 작은 점이 보여요.', '홈페이지와 안내 글·계산기에도 PC 왼쪽 메뉴가 생겼어요.', '예시 문서의 결재란을 문서 맨 위로 옮겼고, 폰에서도 A4 한 장으로 보여요.', '도움말을 지금 화면에 맞게 새로 썼어요.', '첫 화면을 새로 꾸몄어요. [시험판 시작하기]를 누르면 바로 구글 로그인 화면으로 가요.', 'PC에서는 왼쪽에 메뉴가 늘 보여요.', '머리줄에서 개인 화면과 직원 화면을 바로 오가고, 로그인·로그아웃도 할 수 있어요.', '실무 계산기(전압강하·차단기 용량)와 거시경제 알림 (텔레그램) 안내가 생겼어요.', '법정 업무 안내 글을 더 넣었어요.']]
  ];
  //  (12/20 "업데이트소식누르면 … 이상한페이지로") 화면 전체를 덮지 않음 — PC 폭은 왼쪽 메뉴 오른쪽 · 머리줄 아래 본문 자리에만 판을 띄움(메뉴·머리줄 그대로 · 메뉴 다른 줄을 누르면 닫히고 그 화면으로)
  //  폰 폭은 화면을 덮되 맨 위 [← 뒤로] · 아래 탭 줄은 보이게. 닫기: [닫기]/[← 뒤로] · Esc
  var NW_CSS = '#sx-news{position:fixed;left:0;right:0;top:0;bottom:0;z-index:30;display:flex;flex-direction:column;background:var(--bg,#F3F4F6);color:var(--tx,#111827)}' +
    '#sx-news .sx-nwh{flex:none;display:flex;align-items:center;gap:8px;min-height:52px;padding:4px 12px;box-sizing:border-box;background:var(--card,#fff);border-bottom:1px solid var(--ln,#e5e7eb)}' +
    '#sx-news .sx-nwh b{flex:1 1 auto;font-size:17px}' +
    '#sx-news .sx-nwh button{flex:none;width:auto;min-height:44px;min-width:60px;margin:0;padding:0 12px;border:0;border-radius:10px;background:none;font:inherit;font-size:15px;font-weight:600;color:var(--c-pri-tx,#0F766E);cursor:pointer}' +
    '#sx-news .sx-nwb{flex:1 1 auto;overflow:auto;-webkit-overflow-scrolling:touch;padding:16px;font-size:15px;line-height:1.6}' +
    '#sx-news .sx-nwb>div{max-width:760px}' +
    '#sx-news .sx-nwbk{display:none}' +
    '@media (max-width:1023.98px){#sx-news .sx-nwbk{display:inline-block}#sx-news .sx-nwx{display:none}html.sxph #sx-news{bottom:calc(' + 58 + 'px + env(safe-area-inset-bottom) + var(--sl-dh,0px))}}' +
    '@media ' + '(min-width:1024px)' + '{html.wide #sx-news{left:224px;z-index:5;border-left:0}html.wide #sx-news .sx-nwh{padding-right:84px}}';   // (22차 153) 넓은 폭 '갱신 중' 알약(오른쪽 위)이 [닫기]를 덮지 않게
  function newsTop() { try { var h = D.querySelector('header'); if (!h) return 0; var r = h.getBoundingClientRect(); return Math.max(0, Math.round(r.bottom)); } catch (e) { return 0; } }
  function newsClose() { var ov = D.getElementById('sx-news'); if (!ov) return; ov.remove(); W.removeEventListener('keydown', newsKey); W.removeEventListener('resize', newsPlace); try { fabDraw(); } catch (e) {} sideSoon(); }
  function newsKey(e) { if (e.key === 'Escape') newsClose(); }
  function newsPlace() { var ov = D.getElementById('sx-news'); if (!ov) return; ov.style.top = wideMq() && D.documentElement.classList.contains('wide') ? newsTop() + 'px' : ''; }
  // (12/20 판 y) 줄이 '수정함' 하나뿐인 날은 '날짜 · 수정함' 한 줄로(제목·목록 없이)
  function newsShort(n) { return n[1].length === 1 && n[1][0] === '수정함'; }
  function newsOpen() {
    if (D.getElementById('sx-news')) return;
    pgClose(1);
    if (!D.getElementById('sx-nw-css')) { var st = D.createElement('style'); st.id = 'sx-nw-css'; st.textContent = NW_CSS; (D.head || D.documentElement).appendChild(st); }
    var ov = D.createElement('div'); ov.id = 'sx-news'; ov.setAttribute('role', 'region'); ov.setAttribute('aria-label', '업데이트 소식');
    ov.innerHTML = '<div class="sx-nwh"><button type="button" class="sx-nwbk" data-x="1">← 뒤로</button><b>업데이트 소식</b><button type="button" class="sx-nwx" data-x="1">닫기</button></div><div class="sx-nwb"><div><p style="margin:0 0 12px;color:var(--mu,#6B7280);font-size:13.5px">' + (NEWS.every(newsShort) ? '고친 날짜를 적어요.' : '새로 들어간 기능을 날짜와 함께 적어요.') + '</p>' +
      NEWS.map(function (n) { return newsShort(n) ? '<p class="sx-nwd" style="margin:6px 0">' + esc(n[0]) + ' · ' + esc(n[1][0]) + '</p>' : '<h3 style="margin:14px 0 6px;font-size:15px">' + esc(n[0]) + '</h3><ul style="margin:0;padding-left:18px">' + n[1].map(function (t) { return '<li style="margin:4px 0">' + esc(t) + '</li>'; }).join('') + '</ul>'; }).join('') + '</div></div>';
    if (NEWS_BETA) { var nb = ov.querySelector('.sx-nwb'); if (nb) nb.innerHTML = newsPct(); }
    D.body.appendChild(ov); newsPlace();
    [].forEach.call(ov.querySelectorAll('[data-x]'), function (b) { b.onclick = function (e) { if (e) e.preventDefault(); newsClose(); }; });
    W.addEventListener('keydown', newsKey); W.addEventListener('resize', newsPlace);
    try { fabDraw(); } catch (e) {}
    sideSoon();
    try { var f = [].filter.call(ov.querySelectorAll('[data-x]'), function (b) { return W.getComputedStyle(b).display !== 'none'; })[0]; if (f) f.focus(); } catch (e) {}
  }
  //  (12/20 "개인 직원 관리자 대항목나눠") 왼쪽 메뉴(PC)·폰 더보기 창 = 대항목 셋.
  //   개인  = 관리자 화면(내 화면) 탭: 오늘·일정·점검·메모·도구(현장이 꺼 둔 탭은 빠짐) — 내 화면이 있는 사람만
  //   직원  = 업무공유(직원 화면) 탭: 홈·공유·민원·일정·근무 … — 팀이 없으면 '업무공유 시작' 한 줄
  //   관리자 = 관리자만 쓰는 것: 관리자 홈(관리자 화면 첫 화면) · 업체 연락처(관리자 화면 업체) · 팀원·권한(직원 화면 '팀' 탭 — 소유자·관리자에게만 보이는 탭). 줄이 하나도 없으면(권한 없는 직원) 묶음째 안 보임
  //   줄을 누르면 지금 있는 그 화면·그 자리를 엶(새 화면·새 부름 없음)
  var ADM_ONLY = { ven: '업체 연락처' }, TEAM_ADM = { mem: '팀원·권한' };
  //  (12/20 판 y "관리자에 관리자홈도 넣어야지") 관리자 묶음 맨 위 '관리자 홈' = 관리자 화면의 첫 화면(예전 메뉴 '관리자 화면' 줄이 열던 곳 · show('home'))
  //   개인 '오늘'과 같은 화면이라 '지금 여기'는 누른 줄 하나에만: '관리자 홈'으로 들어왔으면 이 탭 기억(sl:sxhm)에 적고, 다른 화면으로 가면 지움
  var HMK = 'sl:sxhm';
  //   직원 화면에서 눌렀으면 넘어가는 동안(30초) 기억을 남겨 둠
  function hmOn(cs) { var v = +ssG(HMK) || 0; if (!v) return false; if (TEAM) { if (Date.now() - v > 30000) ssS(HMK, null); return false; } if (cs && cs !== 'home') { ssS(HMK, null); return false; } return true; }
  function curSec() { var s = D.querySelector('main > section:not(.hide)'); return s && s.id ? s.id.replace(/^p-/, '') : ''; }
  //  (12/21 [실] 23차 150) '관리자 홈'으로 들어오면 관리자 화면 첫 화면('오늘'과 같은 화면) 맨 위에 관리자 요약 카드 — 화면에 이미 있는 숫자(미결 · 법정 30일 · 결재 대기 · 본사 지시 · 비상 · 서류 지남)를
  //   모아 보여 주고(누르면 그 숫자 칸을 누른 것과 같음) 관리자 일로 가는 길(팀원·권한 · 업체 연락처 · 단지 업무 · 기업 업무). '오늘'로 들어오면 카드 없음. 새 부름·새 자료 없음
  var AHM_N = ['미결', '법정 30일', '결재 대기', '본사 지시', '비상', '서류 지남'], AHM_REF = [], AHM_MO = null;
  var AHM_CSS = '#sx-ahm{margin:0 0 12px;padding:14px;border:1px solid var(--ln,#e5e7eb);border-radius:14px;background:var(--card,#fff)}' +
    '#sx-ahm h2{margin:0;font-size:18px}#sx-ahm .sx-ahs{margin:4px 0 10px;font-size:13.5px;color:var(--mu,#6B7280)}' +
    '#sx-ahm .sx-ahc,#sx-ahm .sx-ahl{display:flex;flex-wrap:wrap;gap:8px}#sx-ahm .sx-ahl{margin-top:10px}' +
    '#sx-ahm button{width:auto;min-height:44px;margin:0;padding:0 14px;border:1px solid var(--ln,#d1d5db);border-radius:12px;background:none;font:inherit;font-size:14.5px;font-weight:600;color:var(--tx,#111827);cursor:pointer}' +
    '#sx-ahm .sx-ahc button b{margin-right:6px;font-size:16px}#sx-ahm .sx-ahc button.hot b{color:var(--c-danger,#B91C1C)}#sx-ahm .sx-ahl button{color:var(--c-pri-tx,#0F766E);border-color:var(--c-pri,#0F766E)}';
  function ahmChips() {
    var h = D.getElementById('p-home'), out = []; AHM_REF = []; if (!h) return out;
    [].forEach.call(h.querySelectorAll('button'), function (b) {
      if (b.closest('#sx-ahm')) return; var nb = b.querySelector('b'), sp = b.querySelector('span'); if (!nb || !sp) return;
      var lab = (sp.textContent || '').trim(), n = (nb.textContent || '').trim(); if (AHM_N.indexOf(lab) < 0 || !/^\d+$/.test(n) || out.some(function (x) { return x[0] === lab; })) return;
      AHM_REF.push(b); out.push([lab, n]);
    });
    return out.sort(function (a, b) { return AHM_N.indexOf(a[0]) - AHM_N.indexOf(b[0]); });
  }
  function ahmSync() {
    if (TEAM) return; var h = D.getElementById('p-home'), c = D.getElementById('sx-ahm');
    var on = !!h && !h.classList.contains('hide') && curSec() === 'home' && hmOn('home') && !D.getElementById('sx-pg') && !D.getElementById('sx-news') && canAdm();
    if (W.__HM && typeof W.__HM.cur === 'function') on = false;   // (22f) 새 관리자 홈(hm.js)이 이 카드의 숫자·줄을 다 가짐
    if (!on) { if (c) c.remove(); return; }
    if (!D.getElementById('sx-ahm-css')) { var st = D.createElement('style'); st.id = 'sx-ahm-css'; st.textContent = AHM_CSS; (D.head || D.documentElement).appendChild(st); }
    var L = ahmChips(), refs = AHM_REF.slice(), ord = L.map(function (x) { return x[0]; });
    var links = [['ven', '업체 연락처']].concat(teamKnown() ? [['mem', '팀원·권한'], ['site', '단지 업무']] : []).concat([['corp', '기업 업무'], ['safe', '안전']]);
    //  (12/21 안전 묶음) 안전 화면을 마지막으로 열었을 때 본 것(이 기기 저장 — 새 부름 없음): 정기평가 기한 30일 안·지남 · 남은 개선대책
    var sfs = sfSum(), sfl = sfs ? [sfs.dn !== null && sfs.dn <= 30 ? '정기 위험성평가 ' + (sfs.dn < 0 ? -sfs.dn + '일 지남' : sfs.dn === 0 ? '오늘' : sfs.dn + '일 남음') : '', sfs.open ? '남은 개선대책 ' + sfs.open + (sfs.late ? '(기한 지남 ' + sfs.late + ')' : '') : ''].filter(Boolean).join(' · ') : '';
    var html = '<h2>관리자 홈</h2><div class="sx-ahs">팀과 현장을 관리하는 곳이에요. 숫자를 누르면 그 목록으로 가요.</div>' +
      '<a href="/docs/" target="_blank" rel="noopener" class="sx-ahlaw" style="display:inline-block;margin:8px 0 2px;padding:6px 12px;border:1px solid var(--pri,#0F766E);border-radius:999px;color:var(--pri,#0F766E);font-size:14px;font-weight:600;text-decoration:none">📄 법정 서류 받기 (최신 서식)</a>' +   // (21y 크롬 49차) 관리자 홈에도 맨 위

      (L.length ? '<div class="sx-ahc" role="group" aria-label="관리할 것">' + L.map(function (x, i) { return '<button type="button" data-ai="' + i + '" class="' + (+x[1] > 0 ? 'hot' : '') + '"><b>' + esc(x[1]) + '</b>' + esc(x[0]) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="sx-ahl" role="group" aria-label="관리자 일">' + links.map(function (x) { return '<button type="button" data-al="' + x[0] + '">' + esc(x[1]) + ' ›</button>'; }).join('') + '</div>' +
      (sfl ? '<div class="sx-ahs" style="margin:10px 0 0">안전: ' + esc(sfl) + '</div>' : '');
    if (!c) {
      c = D.createElement('section'); c.id = 'sx-ahm'; c.setAttribute('aria-label', '관리자 홈');
      c.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-ai],[data-al]') : null; if (!t) return; e.preventDefault();
        if (t.hasAttribute('data-ai')) { var r = (c.__refs || [])[+t.getAttribute('data-ai')]; if (r && D.contains(r)) r.click(); return; }
        var k = t.getAttribute('data-al'); ssS(HMK, null);
        if (k === 'ven') { if (typeof W.show === 'function') W.show('ven'); } else pgOpen(k);
        sideSoon();
      });
      h.insertBefore(c, h.firstChild);
      try { if (!AHM_MO && W.MutationObserver) { AHM_MO = new MutationObserver(function (ms) { if (ms.some(function (m) { return !(m.target.closest && m.target.closest('#sx-ahm')) && !(m.target.parentElement && m.target.parentElement.closest && m.target.parentElement.closest('#sx-ahm')); })) sideSoon(); }); AHM_MO.observe(h, { childList: true, subtree: true, characterData: true }); } } catch (e) {}
    } else if (h.firstChild !== c) h.insertBefore(c, h.firstChild);
    c.__refs = refs;
    if (c.getAttribute('data-h') !== html) { c.setAttribute('data-h', html); c.innerHTML = html; c.setAttribute('data-ord', ord.join(',')); }
  }
  //  (12/21 [실] 23차 167) 달 넘기기 같은 기호 단추('‹'·'›' 글자만)는 화면 읽기에서 기호로만 읽힘 → 뜻을 붙임(화면 모양은 그대로)
  function symLab() { [].forEach.call(D.querySelectorAll('main button:not([aria-label])'), function (b) { var t = (b.textContent || '').trim(); if (t === '‹' || t === '<') b.setAttribute('aria-label', '이전'); else if (t === '›' || t === '>') b.setAttribute('aria-label', '다음'); }); }
  //  (12/21 [실] 23차 166) 직원 화면 창 제목이 옛 이름('… 업무 메모')으로 남던 것 → '현장 이름 업무공유 · 시설ERP'
  function titleFix() {
    if (!TEAM) return; var t = String(D.title || ''), b = t, p;
    do { p = b; b = b.replace(/\s*(·|-|\|)?\s*(시설ERP|업무 메모|업무공유|시설톡|업무 공유)\s*$/, ''); } while (b !== p);
    var want = (b.trim() ? b.trim() + ' ' : '') + '업무공유 · 시설ERP'; if (t !== want) D.title = want;
  }
  //  팀이 있는지(관리자 화면에서): 직원 화면을 다녀왔거나 업무공유 주소를 받았으면 있음 · 주소를 받아 봤는데 비었으면 없음 · 아직 모르면 있다고 봄(지금처럼 탭 줄)
  function teamKnown() { if (TEAM) return true; var s = ssG('sl:sxteam'); if (Array.isArray(s) && s.length) return true; if (tourNow()) return true; try { return !('_tu' in W) || W._tu === undefined || !!W._tu; } catch (e) { return true; } }
  // ----- (12/20 H65) 직원 홈에는 업무공유(부서 업무)만 · 단지 업무는 관리자 묶음 · 기업 업무·본사(예정)는 본문 자리 안내 한 장
  //  직원 화면 홈 위 범위 줄(개인업무 · 부서업무 · 단지업무 · 기업업무)은 고른 직급의 홈 화면(대시보드)을 바꾸던 줄:
  //   개인업무 = ⭐ 내 화면(내 즐겨찾기) · 부서업무 = 담당·직원 화면 · 단지업무 = 소장·관리실 화면 · 기업업무 = 본사 직급 화면
  //  → 직원 홈은 부서 업무로 고정(줄은 그 안의 직급 단추만 남김) · 단지 업무는 관리자 묶음 '단지 업무'로 들어왔을 때만
  //  (12/21 [실] 23차 159) 판 z 는 범위만 고정해 화면에는 예전 전체 홈(타일 26개 · 내 화면 · 오늘 한 일 적기 · 시작하기 …)이 그대로 → 직원 홈에서 개인 쪽 칸을 뺌:
  //   칸 목록에서 개인·도구·관리 칸(명함첩 · 법정 서류 · 모르는 설비 확인 · 결재 · 관리비 · 호실 찾기 · 본사 …)을 빼고, 구독 칸 묶음(서류 만들기 · 본사 결재/허브)을 지움
  //   홈 안 개인 칸(오늘 한 일 적기 · 기록 물어보기 · 내 화면 · 시작하기 · 아낀 시간 · 현장 공공정보 · 저장 상태 줄)은 가리기만(기능은 개인 화면·설정에 그대로)
  //   칸 묶음 제목 '즐겨찾기' → '업무공유'(단지 업무로 들어왔으면 '단지 업무' + 한 줄 설명)
  //  (12/21 [실] 23차 160) 단지 업무 표시를 이 탭 기억(sessionStorage)에 두어 다시 읽어도 소장 화면이 남던 것 → 이 화면 동안만(메모리) · 관리자 화면에서 넘어올 때만 30초 안 표시를 받음
  var SCK = 'sl:sxsc', DN = false;
  if (TEAM) { try { var sc0 = ssG(SCK); ssS(SCK, null); if (sc0 && Date.now() - (+sc0 || 0) < 30000) DN = true; } catch (e) {} }
  function scOn() { return TEAM && DN; }
  function scOff() { if (!DN) return; DN = false; try { if (typeof W.favDraw === 'function' && D.getElementById('p-home') && !D.getElementById('p-home').classList.contains('hide')) W.favDraw(); } catch (e) {} }
  //  (12/21 회귀 대조) 결재함(approve)은 개인 칸이 아니라 직원 홈에 남김 · 직급 바꾸기 줄(#ui-row)은 가리지 않음(범위 줄은 uiRow 가 지움)
  var HOME_OFF = { card: 1, req: 1, lens: 1, help: 1, find: 1, fee: 1, hqd: 1, hq: 1, offi: 1, team: 1, chart: 1, set: 1, folder: 1 };
  var STF_CSS = ['#ui3-rec', '#ui3-rech', '#ask-box', '#ui3-me', '#ui3-jobs', '#ui3-ob', '#saved-card', '#saved-card-sk', '.sb-pub', '#ui3-save', '#fv-tip'].map(function (x) { return '#p-home.sx-stf>' + x; }).join(',') + ',#p-home.sx-stf>.ui3-fvh>span{display:none!important}' +
    '#p-home .sx-fvn{display:block;margin:2px 0 0;font-size:12.5px;font-weight:400;color:var(--mu,#6B7280)}';
  function favObj() { try { return typeof FAV !== 'undefined' ? FAV : null; } catch (e) { return null; } }   // 직원 화면 묶음의 즐겨찾기 자료(같은 문서의 전역)
  function uGrp(m) { try { if (typeof W.uiGrp === 'function') return W.uiGrp(m); } catch (e) {} return m === 'my' ? '개인' : /^본사/.test(m) ? '본사' : (m === '소장' || m === '관리실') ? '단지' : '부서'; }
  function hqRole() { var f = TEAM && favObj(), u = f && f.ui; return !!(u && (u.can || []).some(function (m) { return /^본사/.test(m); })); }
  //  본사 지시·결재·제출 탭(직원 화면 hqd)을 열 수 있는지: 직원 화면에서 보고 이 탭에 기억 · 관리자 화면에서는 기억한 것
  function hqdOk() {
    if (!TEAM) return ssG('sl:sxhqd') === 1;
    var f = favObj(), ok = !!(f && D.getElementById('p-hqd') && (f.off || []).indexOf('hqd') < 0 && !tourNow());
    if (f) ssS('sl:sxhqd', ok ? 1 : 0); return ok;
  }
  //  단지 업무: 직원 화면이면 그 자리에서 · 관리자 화면이면 넘어가는 동안(30초)만 표시를 남김
  function scGo() { if (TEAM) { DN = true; if (typeof W.tab === 'function') W.tab('home'); try { if (typeof W.favDraw === 'function') W.favDraw(); } catch (e) {} try { W.scrollTo(0, 0); } catch (e) {} sideSoon(); } else { ssS(SCK, Date.now()); goTeam('home'); } }
  //  직원 홈 꾸미기(그릴 때마다): 홈에 표시 칸 · 칸 묶음 제목 · 단지 업무 한 줄
  function stfHome() {
    if (!TEAM) return; var hm = D.getElementById('p-home'); if (!hm) return;
    if (!D.getElementById('sx-stf-css')) { var st = D.createElement('style'); st.id = 'sx-stf-css'; st.textContent = STF_CSS; (D.head || D.documentElement).appendChild(st); }
    if (!hm.classList.contains('sx-stf')) hm.classList.add('sx-stf');
    var dn = scOn(), fh = null;
    [].forEach.call(hm.children, function (k) { if (fh || k.tagName !== 'DIV' || k.id) return; var b = k.firstElementChild; if (b && b.tagName === 'B' && (k.classList.contains('ui3-fvh') || /^(⭐\s*)?즐겨찾기/.test(b.textContent.trim()))) fh = k; });
    if (fh) {
      if (!fh.classList.contains('ui3-fvh')) fh.classList.add('ui3-fvh');   // 홈 칸 순서(ui3)가 이 줄을 칸 묶음 바로 위로 놓게
      var b = fh.firstElementChild, tt = dn ? '단지 업무' : '업무공유', nt = dn ? '소장·관리실이 보는 현장 관리 화면이에요' : '같이 일하는 사람들과 나누는 부서 업무예요';
      var cur = b.firstChild && b.firstChild.nodeType === 3 ? b.firstChild.nodeValue : '';
      if (cur !== tt) { b.textContent = tt; }
      //  (12/21 [실] 24차 169) 화면 이름 바꾸기(용어)가 '공유' → 방 이름으로 바꾸면서 이 제목 안의 '공유'까지 바꿈('업무[시험] 스윕 공유') → 바뀌면 바로 되돌림
      if (!b.__sxmo && W.MutationObserver) { b.__sxmo = 1; try { new W.MutationObserver(function () { var c0 = b.firstChild && b.firstChild.nodeType === 3 ? b.firstChild.nodeValue : ''; if (c0 !== '업무공유' && c0 !== '단지 업무') stfHome(); }).observe(b, { characterData: true, childList: true, subtree: true }); } catch (e) {} }
      var n = b.querySelector('.sx-fvn'); if (!n) { n = D.createElement('span'); n.className = 'sx-fvn'; b.appendChild(n); } if (n.textContent !== nt) n.textContent = nt;
    }
    lgmSoon(hm);
  }
  //  (21m · H73) 직원 홈 맨 위 '내 법정 업무' 한 줄 — 관리자가 맡긴 법정 업무가 있으면 가장 가까운 기한과 함께. 앱 열기 요청과 겹치지 않게 8초 뒤 · 10분에 한 번만 묻는다
  var LGM = { at: 0, x: null, t: 0 };
  //  (21r [실] 41차) 법정 업무 담당 6.1초 · 내 법정 업무 7.6초 → 앱을 연 뒤 미리 받아 두고(5분 동안 씀) 열 때 그 답을 바로 씀
  var LGP = {};
  function lgPre(k) { var e = LGP[k]; if (e && Date.now() - e.at < 300000) return e.p; var p = api(k === 'lga' ? 'lgaList' : 'lgMine', {}); LGP[k] = { at: Date.now(), p: p }; p.then(null, function () { if (LGP[k] && LGP[k].p === p) delete LGP[k]; }); return p; }
  //  (21s [실] 42차) 21r 미리 받기가 안 돌았음(로그인 표시를 기다리다 30초를 넘김) → 2초마다 60초까지 보고, 화면 종류(관리 권한·직원 화면)가 잡히면 그때 한 번씩 · 예시 화면은 안 함
  var LGW = {};
  (function lgWarm(n) { setTimeout(function () { try { if (!tourNow() && who()) { if (TEAM) { if (!LGW.m) { LGW.m = 1; LGW.a = 1; var pm = lgPre('lgm'); if (canAdm()) pm.then(function () { lgPre('lga'); }, function () { lgPre('lga'); }); } } else { LGW.m = 1; if (!LGW.a && canAdm()) { LGW.a = 1; lgPre('lga'); } } }   /* (21t [실] 43차) 직원 화면은 내 법정 업무를 먼저(관리자 목록을 먼저 받으면 서버가 차례로 처리해 5.3초) */ } catch (e) {} if (n < 30 && !(LGW.a && LGW.m)) lgWarm(n + 1); }, n ? 2000 : 2500); })(0);
  function lgmCard(hm) {
    var it = (LGM.x && LGM.x.items) || [], c = D.getElementById('sx-lgm-card');
    if (!it.length || tourNow()) { if (c) c.remove(); return; }
    var f = it[0], late = f.left != null && f.left < 0, near = f.left != null && f.left <= 30;
    var h = '<b>내 법정 업무 ' + it.length + '건</b> <span class="sf-mu">' + esc(f.n) + (f.due ? ' · ' + esc(f.due) + ' · ' + lgDays(f.left) : '') + '</span> <span aria-hidden="true">\u203a</span>';
    if (!c) { c = D.createElement('button'); c.type = 'button'; c.id = 'sx-lgm-card'; c.style.cssText = 'display:block;width:100%;text-align:left;margin:0 0 10px;padding:12px 14px;border-radius:14px;font:inherit;cursor:pointer;background:var(--card,#fff);border:1px solid ' + (late ? 'var(--c-danger,#b91c1c)' : near ? 'var(--c-pri-tx,#0F766E)' : 'var(--ln,#e5e7eb)'); c.onclick = function () { pgOpen('lgm'); }; hm.insertBefore(c, hm.firstChild); }
    if (c.innerHTML !== h) c.innerHTML = h;
  }
  function lgmSoon(hm) {
    if (!TEAM || tourNow()) return;
    if (LGM.x) lgmCard(hm);
    if (LGM.t || Date.now() - LGM.at < 600000) return;
    LGM.t = setTimeout(function () { LGM.t = 0; LGM.at = Date.now(); lgPre('lgm').then(function (x) { if (!x || !Array.isArray(x.items) || !('me' in x)) return; LGM.x = x; var h2 = D.getElementById('p-home'); if (h2) lgmCard(h2); }).catch(function () {}); }, 1500);
  }
  function stfMode() { return TEAM && !!D.getElementById('p-home'); }
  function scHook() {
    if (!TEAM || typeof W.uiCur !== 'function' || typeof W.uiRow !== 'function' || W.uiCur.__sc) return;
    var c0 = W.uiCur, r0 = W.uiRow;
    var c1 = function () {
      var m = c0.apply(this, arguments), f = favObj(), u = f && f.ui; if (!u) return m;
      var want = scOn() ? '단지' : '부서'; if (uGrp(m) === want) return m;
      var L = u.all || u.can || [], C = u.can || [], st = ''; try { st = W.localStorage.getItem('uim') || ''; } catch (e) {}
      if (st && L.indexOf(st) >= 0 && uGrp(st) === want) return st;
      var pick = function (A) { return A.filter(function (x) { return uGrp(x) === want && x !== '관리실'; })[0] || A.filter(function (x) { return uGrp(x) === want; })[0]; };
      return pick(C) || pick(L) || (want === '단지' ? '소장' : '직원');
    };
    c1.__sc = 1; W.uiCur = c1;
    //  예전에 내 즐겨찾기로 열던 '알림 방법'(업무공유에서 내가 받을 알림 고르기)은 직원 홈(담당·직원 화면) 칸에도 둠 — 직원 화면 설정에는 없어서 여기가 그 길
    try { var addN = function (U) { if (U && Array.isArray(U.items) && U.items.indexOf('ntf') < 0) U.items.push('ntf'); }; if (typeof UIM !== 'undefined') { addN(UIM['직원']); addN(UIM['담당']); } if (typeof PUI !== 'undefined') Object.keys(PUI).forEach(function (k) { addN(PUI[k]); }); } catch (e) {}
    //  (23차 159) 직원 홈(부서 업무)의 칸 목록에서 개인·도구·관리 칸을 뺌 — 단지 업무(소장 화면)는 그대로
    if (typeof W.uiDef === 'function' && !W.uiDef.__sc) { var d0 = W.uiDef, d1 = function (m) { var u = d0.apply(this, arguments); if (!u || scOn() || uGrp(m) !== '부서' || !Array.isArray(u.items)) return u; var o = {}; for (var k in u) o[k] = u[k]; o.items = u.items.filter(function (x) { return !HOME_OFF[x]; }); return o; }; d1.__sc = 1; W.uiDef = d1; }
    //  보기 방식 '자세히'(모든 기능 칸)를 골라 둔 기기도 직원 홈은 숫자판(대시보드)으로 — '간단히'(큰 글씨)는 그대로
    if (typeof W.viewCur === 'function' && !W.viewCur.__sc) { var v0 = W.viewCur, v1 = function () { var v = v0.apply(this, arguments); return v === 'detail' && stfMode() ? 'dash' : v; }; v1.__sc = 1; W.viewCur = v1; }
    //  구독 칸 묶음(서류 만들기 · 본사 결재/허브)은 도구·본사 쪽 일 — 직원 홈 칸 묶음에서 지움(그린 뒤)
    if (typeof W.favDraw === 'function' && !W.favDraw.__sc) { var f0 = W.favDraw, f1 = function () { var x = f0.apply(this, arguments); try { var g = D.getElementById('fv-grid'); if (g) [].forEach.call(g.querySelectorAll(':scope > .paid-h, :scope > .fv.paid'), function (y) { y.remove(); }); stfHome(); } catch (e) {} return x; }; for (var fk in f0) try { f1[fk] = f0[fk]; } catch (e) {} f1.__sc = 1; W.favDraw = f1; }
    W.uiRow = function () {
      var o = r0.apply(this, arguments);
      try {
        var r = D.getElementById('ui-row'); hqdOk();
        if (r) [].forEach.call(r.querySelectorAll(':scope > .ui-grp, :scope > .mt'), function (x) { x.remove(); });   // 범위 고르기 줄(개인·부서·단지·기업)은 뺌 — 그 범위 안 직급 단추만 남음
        stfHome();
        var fe = D.querySelector('#p-home button[onclick="favEdit()"]'); if (fe) fe.classList.add('sx-h');   // 내 즐겨찾기 편집은 개인 화면 쪽 일 — 단추만 가림(기능은 그대로)
      } catch (e) {}
      return o;
    };
    //  홈이 아닌 탭으로 가면 단지 업무 표시를 끝냄 · 홈으로 오면 지금 범위로 다시 그림(화면 안 자료만 — 새 부름 없음)
    if (typeof W.tab === 'function' && !W.tab.__sc) { var tb = W.tab, g = function (t) { t = String(t || ''); if (t !== 'home') DN = false; var x = tb.apply(this, arguments); if (t === 'home') try { if (typeof W.favDraw === 'function') W.favDraw(); } catch (e) {} sideSoon(); return x; }; for (var k in tb) try { g[k] = tb[k]; } catch (e) {} g.__sc = 1; W.tab = g; }
    try { if (favObj() && typeof W.favDraw === 'function') W.favDraw(); } catch (e) {}
  }
  try { scHook(); if (TEAM) { if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { try { scHook(); } catch (e) {} }); setTimeout(function () { try { scHook(); } catch (e) {} }, 1500); } } catch (e) {}   // 화면 묶음이 늦게 서는 곳도
  var TAG = function (t) { return '<span class="sx-tag" style="display:inline-block;margin-left:6px;padding:1px 7px;border-radius:9px;font-size:11px;font-weight:700;line-height:16px;letter-spacing:0;vertical-align:1px;background:#FEF3C7;color:#92400E">' + esc(t) + '</span>'; };
  //  안내 한 장(본문 자리 — 업데이트 소식과 같은 자리·모양 · 왼쪽 메뉴·머리줄은 그대로): 관리자 '기업 업무' · 본사(예정) 두 줄
  var PG = {
    corp: { t: '기업 업무', s: '소장이 본사로 보내는 보고·결재·제출을 모아요.' },
    mem: { t: '팀원·권한', s: '같이 쓰는 사람을 보고, 누가 무엇을 할 수 있는지 정해요.' },
    site: { t: '단지 업무', s: '소장·관리실이 보는 현장 관리 화면이에요.' },
    hqc: { t: '본사 · 기업 업무', tag: '예정' },
    hqs: { t: '본사', tag: '예정' },
    lga: { t: '법정 업무 담당' },
    lgm: { t: '내 법정 업무' },
    desk: { t: '관리실 톡창' },
    att: { t: '출퇴근' },
    atl: { t: '팀 출결' },
    syn: { t: '항목마다 동기화' },
    tadm: { t: '관리자 홈' },
    tlg: { t: '경비일지', s: '순찰 기록 · 교대 인계장 — 경비팀장은 경비 것만, 소장은 전부' },
    safe: { t: '안전', s: '작업 전 안전점검회의(TBM) · 아차사고 · 위험성 평가 · 안전보건교육 일지' },
    fire: { t: '소방 외관점검표' },
    water: { t: '저수조 관리 기록' }
  };
  //  ===== (12/21 안전 묶음) 메뉴 '안전' — 오늘 TBM · 아차사고 · 위험성 평가 · 교육 일지 (서버 요청 sf*) =====
  //   현장에서 쓰는 차례로: 작업 전에 TBM(오늘 위험 요인 · 참석 · 의견, 그날 업무일지에 한 줄) → 일하다 아차하면 아차사고 한 줄(누구나)
  //   → 관리자가 평가표에 넣고(지침 제10조③) 가능성×중대성으로 위험성(하·중·상), 하가 아니면 개선대책·담당·기한 → 이행 뒤 다시 매겨 하인지 확인(제12조③)
  //   → 교육 일지(평가 결과 공유 등, 시간·참석). 정기평가 기한(마지막 최초·정기 평가 + 1년)을 맨 위에 · 인쇄(보존용 표)
  //   허용 기준(하)은 화면 위에 늘 보임(지침 제11조). 둘러보기에서는 서버를 부르지 않고 설명만
  var SF = { L: null, tab: 'tbm', ed: null, busy: false };
  var SF_TABS = [['tbm', '오늘 TBM'], ['near', '아차사고'], ['ra', '위험성 평가'], ['edu', '교육 일지']];
  var SF_CSS = '#sf-root{font-size:15px;line-height:1.55}#sf-root .sf-tb{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}#sf-root .sf-tb button{min-height:44px;width:auto;margin:0;padding:0 14px;border-radius:22px;border:1px solid var(--ln,#d1d5db);background:var(--card,#fff);color:inherit;font:600 14.5px/1 inherit}' +
    '#sf-root .sf-tb button[aria-pressed=true]{background:var(--c-pri,#0F766E);border-color:var(--c-pri,#0F766E);color:#fff}#sf-root .sf-bx{margin:0 0 12px;padding:14px;border:1px solid var(--ln,#e5e7eb);border-radius:14px;background:var(--card,#fff)}' +
    '#sf-root label{display:block;margin:10px 0 4px;font-weight:600;font-size:14px}#sf-root input[type=text],#sf-root input[type=date],#sf-root input[type=number],#sf-root select,#sf-root textarea{width:100%;box-sizing:border-box;min-height:44px;padding:8px 10px;border:1px solid var(--ln,#d1d5db);border-radius:10px;font:inherit;background:var(--card,#fff);color:inherit}' +
    '#sf-root textarea{min-height:72px}#sf-root .sf-ck{display:flex;flex-wrap:wrap;gap:6px}#sf-root .sf-ck label{display:inline-flex;gap:6px;align-items:center;margin:0;padding:6px 10px;border:1px solid var(--ln,#d1d5db);border-radius:18px;font-weight:500}#sf-root .sf-ck input{width:auto;min-height:0;margin:0}' +
    '#sf-root .sf-go{margin-top:12px;min-height:48px;width:100%;border:0;border-radius:12px;background:var(--c-pri,#0F766E);color:#fff;font:700 15.5px/1 inherit}#sf-root .sf-sm{min-height:40px;width:auto;margin:6px 6px 0 0;padding:0 12px;border-radius:10px;border:1px solid var(--ln,#d1d5db);background:var(--card,#fff);color:inherit;font:600 13.5px/1 inherit}' +
    '#sf-root .sf-it{padding:10px 0;border-top:1px solid var(--ln,#e5e7eb)}#sf-root .sf-it:first-child{border-top:0}#sf-root .sf-mu{color:var(--mu,#6B7280);font-size:13.5px}#sf-root .sf-lv{display:inline-block;min-width:22px;padding:1px 8px;border-radius:9px;font-size:12.5px;font-weight:700;text-align:center}' +
    '#sf-root .sf-lv-하{background:#DCFCE7;color:#166534}#sf-root .sf-lv-중{background:#FEF3C7;color:#92400E}#sf-root .sf-lv-상{background:#FEE2E2;color:#991B1B}#sf-root .sf-band{margin:0 0 12px;padding:10px 12px;border-radius:12px;background:#F0FDFA;color:#134E4A;font-size:14px}#sf-root .sf-band.w{background:#FEF3C7;color:#78350F}' +
    '@media (prefers-color-scheme:dark){#sf-root .sf-band{background:#123;color:#cde}#sf-root .sf-band.w{background:#3a2a05;color:#fde68a}}';
  function sfCss() { if (D.getElementById('sf-css')) return; var s = D.createElement('style'); s.id = 'sf-css'; s.textContent = SF_CSS; (D.head || D.documentElement).appendChild(s); }
  function sfToday() { var d = new Date(Date.now() + 9 * 36e5); return d.toISOString().slice(0, 10); }
  function sfDays(ymd) { if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ymd || ''))) return null; return Math.round((Date.parse(ymd + 'T00:00:00Z') - Date.parse(sfToday() + 'T00:00:00Z')) / 864e5); }
  function sfLv(a, b) { a = +a || 0; b = +b || 0; if (!a || !b) return ''; var s = a * b; return s >= 6 ? '상' : s >= 3 ? '중' : '하'; }
  function sfBadge(lv) { return lv ? '<span class="sf-lv sf-lv-' + esc(lv) + '">' + esc(lv) + '</span>' : '<span class="sf-mu">미평가</span>'; }
  function sfPpl(name, sel) {   // 사람 고르기(체크) — 목록은 현장 사람(사용 중) · sel 은 쉼표 글
    var L = (SF.L && SF.L.people) || [], on = String(sel || '').split(/,\s*/).filter(Boolean);
    return '<div class="sf-ck">' + L.map(function (p) { return '<label><input type="checkbox" name="' + name + '" value="' + esc(p) + '"' + (on.indexOf(p) >= 0 ? ' checked' : '') + '>' + esc(p) + '</label>'; }).join('') + '</div>' +
      '<input type="text" name="' + name + 'X" placeholder="목록에 없는 사람(쉼표로)" style="margin-top:6px">';
  }
  function sfPick(f, name) { var a = [].filter.call(f.querySelectorAll('input[name="' + name + '"]:checked'), function (x) { return 1; }).map(function (x) { return x.value; }); var x = f.querySelector('input[name="' + name + 'X"]'); if (x && x.value.trim()) a = a.concat(x.value.split(/[,\n]/).map(function (s) { return s.trim(); }).filter(Boolean)); return a.join(', '); }
  function sfV(f, n) { var x = f.querySelector('[name="' + n + '"]'); return x ? String(x.value || '').trim() : ''; }
  function sfSel(name, list, cur, ph) { return '<select name="' + name + '">' + (ph ? '<option value="">' + esc(ph) + '</option>' : '') + list.map(function (v) { v = Array.isArray(v) ? v : [v, v]; return '<option value="' + esc(v[0]) + '"' + (String(cur) === String(v[0]) ? ' selected' : '') + '>' + esc(v[1]) + '</option>'; }).join('') + '</select>'; }
  var SF_LIK = [['1', '1 · 드묾'], ['2', '2 · 가끔'], ['3', '3 · 자주']], SF_SEV = [['1', '1 · 가벼움(치료 없이)'], ['2', '2 · 치료·휴업'], ['3', '3 · 중상·사망']];
  function sfCall(a, p, msg) {
    if (SF.busy) return; SF.busy = true;
    api(a, p || {}).then(function (r) { SF.busy = false; SF.ed = null; SF.L = r || SF.L; sfDraw(); if (msg) toast(msg); })
      .catch(function (e) { SF.busy = false; toast(String(e && e.message || '저장하지 못했어요')); });
  }
  //  ===== (22f H169·H170 · 코디네이터 고칠 것 5) 경비일지: 받은 순찰 기록 · 교대 인계장 — 서버 tlPatrol·tlShift·tlShiftPost =====
  //   전에는 관리 열쇠(appApi) 길이라 팀을 만든 사람만 봤음. 이제 팀 길로 책임자는 전부, 경비 담당은 경비 사람 것만(서버가 거름)
  //   둘러보기: 서버를 부르지 않고 예시 몇 줄 + '저장하지 않아요'
  var TL = { tab: 'pt', P: null, S: null, busy: false, err: '' };
  function tlInit(tab) {
    sfCss(); if (tab) TL.tab = tab; TL.P = TL.S = null; TL.err = '';
    if (tourNow()) {
      //  (22f 작은 것 5) 예시 시각은 지금보다 앞(전에는 '오늘 22:10'이 낮에 미래로 보였음)
      var ago = function (m) { var d = new Date(Date.now() - m * 6e4), t = new Date(), p2 = function (n) { return (n < 10 ? '0' : '') + n; }, day = d.toDateString() === t.toDateString() ? '오늘' : '어제'; return [day + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()), p2(d.getHours()) + ':' + p2(d.getMinutes())]; };
      TL.P = { only: '경비', days: 30, ex: 1, rows: [{ at: ago(50)[0], place: '지하 기계실', who: '예시 경비', text: '이상 없음', src: 'QR' }, { at: ago(250)[0], place: '옥상 출입문', who: '예시 경비', text: '문 잠김 확인', src: 'QR' }, { at: ago(1490)[0], place: '지하 주차장', who: '예시 경비', text: '', src: 'QR' }] };
      TL.S = { only: '경비', ex: 1, at: '오늘', sec: [{ t: '오늘·내일 일정', items: ['내일 10:00 소방 점검 업체 방문'] }, { t: '순찰 안 된 곳 (12시간)', items: ['옥상 물탱크실'] }, { t: '최근 24시간 경비 업무공유 2건', items: [ago(130)[1] + ' 예시 경비: 주차장 3번 출구 차단기 느림', ago(400)[1] + ' 예시 경비: 택배 보관함 가득'] }] };
      return tlDraw();
    }
    tlDraw();
    api('tlPatrol', {}).then(function (r) { TL.P = r; tlDraw(); }).catch(function (e) { TL.err = e.message || '불러오지 못했어요'; tlDraw(); });
    api('tlShift', {}).then(function (r) { TL.S = r; tlDraw(); }).catch(function (e) { TL.err = e.message || '불러오지 못했어요'; tlDraw(); });
  }
  function tlDraw() {
    var root = D.getElementById('tl-root'); if (!root) return;
    var h = '<div class="sf-tb" role="group" aria-label="경비일지">' + [['pt', '받은 순찰 기록'], ['sh', '교대 인계장']].map(function (t) { return '<button type="button" data-tt="' + t[0] + '" aria-pressed="' + (TL.tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>';
    if (TL.err && !(TL.tab === 'pt' ? TL.P : TL.S)) h += /모르는 요청/.test(TL.err) ? '<div class="sf-bx"><b>이 화면은 새 서버 판이 올라가면 보여요.</b><p class="sf-mu" style="margin:6px 0 0">그동안 순찰 기록과 교대 인계장은 소장 화면에서 볼 수 있어요.</p></div>'   // (22f) 화면만 먼저 올라갔을 때
      : '<div class="sf-bx"><b>' + esc(TL.err) + '</b><p class="sf-mu" style="margin:6px 0 0">책임자가 조직 설정에서 경비 파트 담당으로 정하면 보여요.</p></div>';
    else if (TL.tab === 'pt') {
      var P = TL.P;
      if (!P) h += '<p class="sf-mu">불러오는 중…</p>';
      else {
        h += '<div class="sf-band">' + (P.ex ? '예시 화면이에요. 저장하지 않아요. ' : '') + '최근 ' + (+P.days || 30) + '일 · ' + (P.only ? '경비 사람 것만' : '모든 사람') + ' · ' + (P.rows || []).length + '건</div>';
        h += '<div class="sf-bx">' + ((P.rows || []).length ? P.rows.slice(0, 200).map(function (x) { return '<div class="sf-it"><b>' + esc(x.place || '') + '</b> <span class="sf-mu">' + esc(x.at || '') + ' · ' + esc(x.src === 'PC' ? '회사 PC 순찰일지' : (x.who || '')) + '</span>' + (x.text ? '<div>' + esc(x.text) + '</div>' : '') + '</div>'; }).join('') : '<p class="sf-mu" style="margin:0">아직 순찰 기록이 없어요. 순찰 QR을 찍으면 여기에 쌓여요.</p>') + '</div>';
      }
    } else {
      var S = TL.S;
      if (!S) h += '<p class="sf-mu">불러오는 중…</p>';
      else {
        h += '<div class="sf-band">' + (S.ex ? '예시 화면이에요. 저장하지 않아요. ' : '') + esc(S.at || '') + ' 기준 · ' + (S.only ? '경비 것만' : '현장 전체') + '</div>';
        var sec = (S.sec || []).filter(function (x) { return x.items && x.items.length; });
        h += '<div class="sf-bx">' + (sec.length ? sec.map(function (x) { return '<div class="sf-it"><b>' + esc(x.t) + '</b>' + x.items.slice(0, 8).map(function (i) { return '<div>· ' + esc(i) + '</div>'; }).join('') + '</div>'; }).join('') : '<p class="sf-mu" style="margin:0">넘길 것이 없어요.</p>') + '</div>';
        h += '<button type="button" class="sf-go" data-tp="1"' + (TL.busy ? ' disabled' : '') + '>' + (TL.busy ? '올리는 중…' : '이 인계장을 업무공유에 올리기') + '</button>';
      }
    }
    root.innerHTML = h;
    [].forEach.call(root.querySelectorAll('[data-tt]'), function (b) { b.onclick = function () { TL.tab = b.getAttribute('data-tt'); tlDraw(); }; });
    var go = root.querySelector('[data-tp]'); if (go) go.onclick = function () {
      if (tourNow()) { toast('둘러보기라 올리지 않아요'); return; }
      TL.busy = true; tlDraw();
      api('tlShiftPost', {}).then(function () { TL.busy = false; toast('교대 인계장을 업무공유에 올렸어요'); tlDraw(); }).catch(function (e) { TL.busy = false; toast(e.message || '올리지 못했어요'); tlDraw(); });
    };
  }
  function sfInit() {
    sfCss(); var root = D.getElementById('sf-root'); if (!root) return;
    if (tourNow()) { root.innerHTML = '<div class="sf-bx"><b>둘러보기에서는 안전 기록을 저장하지 않아요.</b><p class="sf-mu" style="margin:6px 0 0">로그인하면 오늘 TBM(작업 전 안전점검회의) · 아차사고 · 위험성 평가표 · 안전보건교육 일지를 한곳에서 적고, TBM과 교육은 그날 업무일지에 한 줄씩 들어가요.</p></div>'; return; }
    root.innerHTML = '<p class="sf-mu">불러오는 중…</p>';
    api('sfList', {}).then(function (r) { SF.L = r; sfDraw(); }).catch(function (e) { var x = D.getElementById('sf-root'); if (x) x.innerHTML = '<div class="sf-bx"><b>안전 기록을 불러오지 못했어요.</b><p class="sf-mu" style="margin:6px 0 0">' + esc(String(e && e.message || '')) + '</p><button type="button" class="sf-sm" data-sf="retry">다시 불러오기</button></div>'; sfWire(); });
  }
  function sfSum() { try { var o = JSON.parse(W.localStorage.getItem('fc:sfsum') || 'null'); if (!o) return null; return { dn: sfDays(o.next), open: +o.open || 0, late: +o.late || 0 }; } catch (e) { return null; } }
  function sfBand(L) {
    var open = (L.ra || []).filter(function (x) { return (x.lv === '중' || x.lv === '상') && !x.done; }), late = open.filter(function (x) { var d = sfDays(x.due); return d !== null && d < 0; }).length;
    var h = '', dn = sfDays(L.next);
    if (!L.base) h += '<div class="sf-band w">최초·정기 위험성평가 기록이 아직 없어요. 「위험성 평가」에서 종류를 최초(또는 정기)로 두고 적어 두면, 다음 정기평가 기한(1년 뒤)을 여기서 알려 드려요.</div>';
    else h += '<div class="sf-band' + (dn !== null && dn <= 30 ? ' w' : '') + '">다음 정기 위험성평가 기한: <b>' + esc(L.next) + '</b> (' + (dn < 0 ? -dn + '일 지남' : dn === 0 ? '오늘' : dn + '일 남음') + ') · 마지막 평가 ' + esc(L.base) + '</div>';
    if (open.length) h += '<div class="sf-band w">개선대책이 남은 줄 ' + open.length + '개' + (late ? ' (기한 지난 것 ' + late + '개)' : '') + ' — 「위험성 평가」에서 이행하면 다시 매겨 확인해요.</div>';
    return h;
  }
  function sfDraw() {
    var root = D.getElementById('sf-root'), L = SF.L; if (!root || !L) return;
    try { var op = (L.ra || []).filter(function (x) { return (x.lv === '중' || x.lv === '상') && !x.done; }); W.localStorage.setItem('fc:sfsum', JSON.stringify({ next: L.next || '', open: op.length, late: op.filter(function (x) { var d = sfDays(x.due); return d !== null && d < 0; }).length })); } catch (e) {}
    var h = sfBand(L) + '<div class="sf-tb" role="group" aria-label="안전 기록 종류">' + SF_TABS.map(function (t) { return '<button type="button" data-sf="tab" data-v="' + t[0] + '" aria-pressed="' + (SF.tab === t[0]) + '">' + esc(t[1]) + '</button>'; }).join('') + '</div>';
    h += SF.tab === 'near' ? sfNearH(L) : SF.tab === 'ra' ? sfRaH(L) : SF.tab === 'edu' ? sfEduH(L) : sfTbmH(L);
    root.innerHTML = h; sfWire();
  }
  function sfTbmH(L) {
    var hot = (L.ra || []).filter(function (x) { return x.lv === '중' || x.lv === '상'; });
    var h = '<div class="sf-bx"><b>작업 전 안전점검회의(TBM)</b><p class="sf-mu" style="margin:4px 0 0">일 시작 전에 같이 일할 사람과 오늘 작업의 위험 요인과 주의할 것을 나누고 적어요. 저장하면 오늘 업무일지에 한 줄 들어가요.</p>' +
      ((L.wp || []).length ? '<label>오늘 작업허가에서 고르기</label><div class="sf-ck">' + L.wp.map(function (w) { return '<button type="button" class="sf-sm" data-sf="wpPick" data-v="' + esc(w.no) + '">' + esc(w.kind) + ' · ' + esc(String(w.job).slice(0, 24)) + (w.loc ? ' (' + esc(String(w.loc).slice(0, 14)) + ')' : '') + '</button>'; }).join('') + '</div>' : '') +
      '<form data-sf="tbm"><label>오늘 할 작업</label><input type="text" name="work" maxlength="80" placeholder="예: 저수조 청소, 옥상 배수구 점검" required>' +
      '<label>장소</label><input type="text" name="place" maxlength="60" placeholder="예: 지하 2층 기계실">' +
      (hot.length ? '<label>평가표에서 고르기 (위험성 중·상)</label><div class="sf-ck">' + hot.slice(0, 12).map(function (x) { return '<label><input type="checkbox" name="ra" value="' + esc(x.no) + '" data-hz="' + esc(x.hz) + '" data-fix="' + esc(x.fix || '') + '">' + esc(String(x.hz).slice(0, 30)) + ' ' + sfBadge(x.lv) + '</label>'; }).join('') + '</div>' : '') +
      '<label>위험 요인</label><textarea name="hz" maxlength="800" placeholder="한 줄에 하나씩. 예: 밀폐공간 산소 결핍, 바닥 미끄러짐" required></textarea>' +
      '<label>주의할 것 · 안전 조치</label><textarea name="note" maxlength="500" placeholder="예: 들어가기 전 산소 농도 18% 이상 확인, 2인 1조"></textarea>' +
      '<label>참석한 사람</label>' + sfPpl('people', L.me) +
      '<label>같이 일하는 사람 의견</label><input type="text" name="voice" maxlength="300" placeholder="예: 환기팬 하나 더 있으면 좋겠음">' +
      '<button type="submit" class="sf-go">저장하고 업무일지에 한 줄</button></form></div>';
    var T = L.tbm || [];
    h += '<div class="sf-bx"><b>지난 TBM</b>' + (T.length ? T.slice(0, 30).map(function (x) {
      return '<div class="sf-it"><b>' + esc(x.date) + ' ' + esc(x.at) + '</b> · ' + esc(x.work) + (x.place ? ' · ' + esc(x.place) : '') + '<div class="sf-mu">위험: ' + esc(String(x.hz).split('\n').join(' / ')) + '</div>' + (x.note ? '<div class="sf-mu">조치: ' + esc(x.note) + '</div>' : '') +
        '<div class="sf-mu">진행 ' + esc(x.lead) + ' · 참석 ' + esc(x.people) + (x.voice ? ' · 의견: ' + esc(x.voice) : '') + '</div>' + (L.boss ? '<button type="button" class="sf-sm" data-sf="tbmDel" data-v="' + esc(x.no) + '">지우기</button>' : '') + '</div>';
    }).join('') : '<p class="sf-mu" style="margin:6px 0 0">아직 기록이 없어요.</p>') + '</div>';
    return h;
  }
  function sfNearH(L) {
    var h = '<div class="sf-bx"><b>아차사고 적기</b><p class="sf-mu" style="margin:4px 0 0">다칠 뻔한 일, 사고가 날 뻔한 일을 짧게 적어요. 관리자가 위험성 평가표에 넣어 대책을 세워요(누구나 적을 수 있어요).</p>' +
      '<form data-sf="near"><label>어디서</label><input type="text" name="where" maxlength="60" placeholder="예: 지하 1층 주차장 경사로">' +
      '<label>무슨 일이 있었나요</label><textarea name="what" maxlength="500" placeholder="예: 바닥 기름에 미끄러질 뻔함" required></textarea><button type="submit" class="sf-go">접수</button></form></div>';
    var N = L.near || [];
    h += '<div class="sf-bx"><b>접수된 아차사고</b>' + (N.length ? N.map(function (x) {
      return '<div class="sf-it"><b>' + esc(x.where || '장소 없음') + '</b> · ' + esc(x.what) + '<div class="sf-mu">' + esc(x.at) + ' · ' + esc(x.by) + ' · ' + esc(x.st) + (x.ra ? ' (' + esc(x.ra) + ')' : '') + '</div>' +
        (L.boss && !x.ra ? '<button type="button" class="sf-sm" data-sf="nearRa" data-v="' + esc(x.no) + '">평가표에 넣기</button>' : '') +
        ((L.boss || x.mine) && !x.ra ? '<button type="button" class="sf-sm" data-sf="nearDel" data-v="' + esc(x.no) + '">지우기</button>' : '') + '</div>';
    }).join('') : '<p class="sf-mu" style="margin:6px 0 0">아직 접수된 것이 없어요.</p>') + '</div>';
    return h;
  }
  function sfRaForm(L, x) {
    x = x || {}; var isDone = SF.ed && SF.ed.done;
    if (isDone) return '<div class="sf-bx"><b>이행 확인 · ' + esc(x.no) + '</b><p class="sf-mu" style="margin:4px 0 0">' + esc(x.hz) + '<br>대책: ' + esc(x.fix) + '</p>' +
      '<form data-sf="raDone" data-v="' + esc(x.no) + '"><label>이행한 날</label><input type="date" name="done" value="' + esc(x.done || sfToday()) + '">' +
      '<label>대책 뒤 가능성</label>' + sfSel('alik', SF_LIK, '', '고르세요') + '<label>대책 뒤 중대성</label>' + sfSel('asev', SF_SEV, '', '고르세요') +
      '<p class="sf-mu" data-sf-out="a" style="margin:8px 0 0"></p><button type="submit" class="sf-go">이행 확인 저장</button><button type="button" class="sf-sm" data-sf="edX">닫기</button></form></div>';
    return '<div class="sf-bx"><b>' + (x.no ? '평가표 줄 고치기 · ' + esc(x.no) : '평가표에 한 줄 넣기') + '</b>' +
      '<form data-sf="ra" data-v="' + esc(x.no || '') + '"><label>평가 종류</label>' + sfSel('kind', L.kinds || ['최초', '정기', '수시', '상시'], x.kind || '수시') +
      '<label>평가한 날</label><input type="date" name="date" value="' + esc(x.date || sfToday()) + '"><label>작업 · 공정</label><input type="text" name="work" maxlength="80" value="' + esc(x.work || '') + '" placeholder="예: 기계실 순찰">' +
      '<label>유해·위험 요인</label><textarea name="hz" maxlength="300" required>' + esc(x.hz || '') + '</textarea><label>지금 하고 있는 조치</label><input type="text" name="now" maxlength="300" value="' + esc(x.now || '') + '">' +
      '<label>가능성(얼마나 자주)</label>' + sfSel('lik', SF_LIK, x.lik || '', '고르세요') + '<label>중대성(다치면 얼마나)</label>' + sfSel('sev', SF_SEV, x.sev || '', '고르세요') +
      '<p class="sf-mu" data-sf-out="b" style="margin:8px 0 0"></p>' +
      '<label>개선대책 (위험성이 중·상이면 꼭)</label><textarea name="fix" maxlength="300" placeholder="예: 기름받이 설치, 미끄럼 방지 매트">' + esc(x.fix || '') + '</textarea>' +
      '<label>대책 종류 (먼저 할 차례대로)</label>' + sfSel('ft', L.fixes || [], x.ft || '', '고르세요') +
      '<label>담당</label><input type="text" name="who" maxlength="20" value="' + esc(x.who || '') + '"><label>기한</label><input type="date" name="due" value="' + esc(x.due || '') + '">' +
      '<label>평가에 참여한 근로자</label>' + sfPpl('joined', x.joined || L.me) + '<input type="hidden" name="src" value="' + esc(x.src || '') + '">' +
      '<button type="submit" class="sf-go">평가표에 저장</button><button type="button" class="sf-sm" data-sf="edX">닫기</button></form></div>';
  }
  function sfRaH(L) {
    var R = L.ra || [], h = '<div class="sf-bx sf-mu">허용 기준: 가능성(1~3) × 중대성(1~3) — 1~2 <b>하</b>(허용) · 3~4 <b>중</b> · 6~9 <b>상</b>. 중·상은 개선대책을 세워 이행하고, 이행 뒤 다시 매겨 하인지 확인해요. 대책은 제거·대체 → 공학적 → 관리적 → 보호구 차례로 먼저 찾아요. 기록은 3년 보존이에요.</div>';
    if (L.boss && SF.ed) h += sfRaForm(L, SF.ed.no ? R.filter(function (x) { return x.no === SF.ed.no; })[0] : (SF.ed.pre || {}));
    else if (L.boss) h += '<button type="button" class="sf-go" data-sf="raNew" style="margin:0 0 12px">+ 평가표에 한 줄 넣기</button>';
    else h += '<p class="sf-mu">평가표는 소유자·관리자가 적어요. 위험한 것을 보면 「아차사고」에 적어 주세요.</p>';
    var grp = [['대책이 남은 줄', R.filter(function (x) { return (x.lv === '중' || x.lv === '상') && !x.done; })], ['이행 확인한 줄', R.filter(function (x) { return !!x.done; })], ['허용(하)', R.filter(function (x) { return x.lv === '하' && !x.done; })], ['아직 매기지 않은 줄', R.filter(function (x) { return !x.lv; })]];
    grp.forEach(function (g) {
      if (!g[1].length) return;
      h += '<div class="sf-bx"><b>' + esc(g[0]) + ' ' + g[1].length + '</b>' + g[1].map(function (x) {
        var dd = sfDays(x.due), late = !x.done && dd !== null && dd < 0;
        return '<div class="sf-it">' + sfBadge(x.lv) + ' <b>' + esc(x.hz) + '</b>' + (x.work ? ' <span class="sf-mu">· ' + esc(x.work) + '</span>' : '') +
          '<div class="sf-mu">' + esc(x.no) + ' · ' + esc(x.kind) + ' ' + esc(x.date) + (x.src ? ' · 아차사고 ' + esc(x.src) : '') + (x.joined ? ' · 참여 ' + esc(x.joined) : '') + '</div>' +
          (x.fix ? '<div class="sf-mu">대책(' + esc(x.ft || '종류 미정') + '): ' + esc(x.fix) + (x.who ? ' · 담당 ' + esc(x.who) : '') + (x.due ? ' · 기한 ' + esc(x.due) + (late ? ' <b style="color:#B91C1C">지남</b>' : '') : '') + '</div>' : '') +
          (x.done ? '<div class="sf-mu">이행 ' + esc(x.done) + ' → 대책 뒤 ' + sfBadge(x.after) + ' · 확인 ' + esc(x.ok) + '</div>' : '') +
          (L.boss ? '<button type="button" class="sf-sm" data-sf="raEd" data-v="' + esc(x.no) + '">' + (x.lv ? '고치기' : '매기기') + '</button>' + (x.fix && !x.done ? '<button type="button" class="sf-sm" data-sf="raOk" data-v="' + esc(x.no) + '">이행 확인</button>' : '') + '<button type="button" class="sf-sm" data-sf="raDel" data-v="' + esc(x.no) + '">지우기</button>' : '') + '</div>';
      }).join('') + '</div>';
    });
    if (!R.length) h += '<p class="sf-mu">평가표가 비어 있어요.</p>';
    if (R.length) h += '<button type="button" class="sf-sm" data-sf="print">평가표 인쇄 · PDF</button>';
    h += sfHalfH(L);
    return h;
  }
  //  이번 반기 기록 모음 — 반기마다 한 일을 한 장으로(숫자는 서버가 모든 줄로 셈)
  function sfHalfRows(H) { return [['작업 전 안전점검회의(TBM)', H.tbm + '회 · 참석 연인원 ' + H.tbmP + '명'], ['아차사고', H.near + '건 (평가표에 넣음 ' + H.nearRa + ')'], ['위험성 평가표', H.ra + '줄 (중·상 ' + H.raFix + ' · 이행 확인 ' + H.raDone + ')'], ['안전보건교육', H.edu + '회 · ' + H.eduMin + '분']]; }
  function sfHalfH(L) {
    var H = L.half; if (!H || !H.from) return '';
    return '<div class="sf-bx" style="margin-top:12px"><b>이번 반기 기록 모음</b> <span class="sf-mu">' + esc(H.from) + ' ~ ' + esc(H.to) + '</span>' + sfHalfRows(H).map(function (r) { return '<div class="sf-it">' + esc(r[0]) + ' <b style="float:right">' + esc(r[1]) + '</b></div>'; }).join('') +
      '<p class="sf-mu" style="margin:6px 0 0">반기마다 안전 일을 한 장으로 모아 보는 표예요.</p><button type="button" class="sf-sm" data-sf="half">반기 기록 모음 인쇄 · PDF</button></div>';
  }
  function sfEduH(L) {
    var E = L.edu || [], h = '';
    if (L.boss) h += '<div class="sf-bx"><b>안전보건교육 적기</b><p class="sf-mu" style="margin:4px 0 0">교육한 날·시간·내용·받은 사람을 적어요. 오늘 교육이면 업무일지에 한 줄 들어가요. 교육 시간 기준은 법(시행규칙 별표 4)을 확인해 주세요.</p>' +
      '<form data-sf="edu"><label>교육한 날</label><input type="date" name="date" value="' + sfToday() + '"><label>교육 시간(분)</label><input type="number" name="min" min="10" max="960" step="10" value="60">' +
      '<label>종류</label>' + sfSel('kind', L.eduKinds || [], '정기교육') + '<label>내용</label><textarea name="what" maxlength="300" required placeholder="예: 위험성평가 결과 공유 · 밀폐공간 작업 수칙"></textarea>' +
      '<label>강사</label><input type="text" name="who" maxlength="20" value="' + esc(L.me || '') + '"><label>교육받은 사람</label>' + sfPpl('people', '') + '<button type="submit" class="sf-go">저장</button></form></div>';
    var mins = {}; E.forEach(function (x) { var k = String(x.date).slice(0, 7); mins[k] = (mins[k] || 0) + (+x.min || 0); });
    h += '<div class="sf-bx"><b>교육 기록</b>' + (Object.keys(mins).length ? '<div class="sf-mu">' + Object.keys(mins).sort().reverse().slice(0, 6).map(function (k) { return esc(k) + ' ' + mins[k] + '분'; }).join(' · ') + '</div>' : '') + (E.length ? E.map(function (x) {
      return '<div class="sf-it"><b>' + esc(x.date) + '</b> · ' + esc(x.kind) + ' · ' + x.min + '분<div>' + esc(x.what) + '</div><div class="sf-mu">강사 ' + esc(x.who || '-') + ' · ' + esc(x.people) + '</div>' + (L.boss ? '<button type="button" class="sf-sm" data-sf="eduDel" data-v="' + esc(x.no) + '">지우기</button>' : '') + '</div>';
    }).join('') : '<p class="sf-mu" style="margin:6px 0 0">아직 기록이 없어요.</p>') + '</div>';
    return h;
  }
  function sfHalfPrint() {
    var L = SF.L || {}, H = L.half; if (!H) return;
    var ra = (L.ra || []).filter(function (x) { return x.date >= H.from && x.date <= H.to; });
    var html = '<!doctype html><meta charset="utf-8"><title>반기 안전 기록 모음</title><style>body{font:12.5px/1.5 sans-serif;margin:16mm}h1{font-size:18px;margin:0 0 4px}table{border-collapse:collapse;width:100%;margin:10px 0}th,td{border:1px solid #999;padding:5px;text-align:left;vertical-align:top}th{background:#eee;width:34%}@page{size:A4;margin:12mm}</style>' +
      '<h1>반기 안전 기록 모음</h1><p>' + esc(H.from) + ' ~ ' + esc(H.to) + ' · 뽑은 날 ' + esc(sfToday()) + '</p><table>' + sfHalfRows(H).map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table>' +
      (ra.length ? '<b>이 반기에 적은 위험성 평가표 줄</b><table><tr><th style="width:auto">요인</th><th style="width:auto">위험성</th><th style="width:auto">개선대책</th><th style="width:auto">이행</th></tr>' + ra.map(function (x) { return '<tr><td>' + esc(x.hz) + '</td><td>' + esc(x.lv || '') + '</td><td>' + esc(x.fix || '') + '</td><td>' + esc(x.done ? x.done + ' → ' + x.after : '') + '</td></tr>'; }).join('') + '</table>' : '') +
      '<p style="margin-top:24px">확인: ______________________</p>';
    try { var w = W.open('', '_blank'); if (!w) { toast('팝업이 막혀 인쇄 창을 열지 못했어요'); return; } w.document.write(html); w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 300); } catch (e) { toast('인쇄 창을 열지 못했어요'); }
  }
  function sfPrint() {   // 평가표 — 보존용 표(시행규칙 제37조의4 기록할 것)를 새 쪽에 그려 인쇄 창
    var L = SF.L || {}, R = L.ra || [], th = ['번호', '종류·날짜', '작업', '유해·위험 요인', '현재 조치', '가능성×중대성', '위험성', '개선대책(종류)', '담당·기한', '이행일·대책 뒤', '참여 근로자'];
    var rows = R.map(function (x) { return [x.no, x.kind + ' ' + x.date, x.work, x.hz, x.now, x.lik && x.sev ? x.lik + '×' + x.sev : '', x.lv, x.fix ? x.fix + (x.ft ? ' (' + x.ft + ')' : '') : '', [x.who, x.due].filter(Boolean).join(' · '), x.done ? x.done + ' → ' + x.after + ' (확인 ' + x.ok + ')' : '', x.joined]; });
    var html = '<!doctype html><meta charset="utf-8"><title>위험성평가표</title><style>body{font:12px/1.45 sans-serif;margin:16mm}h1{font-size:18px;margin:0 0 4px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:4px;vertical-align:top;text-align:left}th{background:#eee}@page{size:A4 landscape;margin:10mm}</style>' +
      '<h1>위험성평가표</h1><p>뽑은 날 ' + esc(sfToday()) + ' · 허용 기준: 가능성×중대성 1~2 하(허용) · 3~4 중 · 6~9 상 · 기록 3년 보존</p><table><thead><tr>' + th.map(function (t) { return '<th>' + esc(t) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c == null ? '' : c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    try { var w = W.open('', '_blank'); if (!w) { toast('팝업이 막혀 인쇄 창을 열지 못했어요'); return; } w.document.write(html); w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 300); } catch (e) { toast('인쇄 창을 열지 못했어요'); }
  }
  //  작업허가 종류별로 흔한 위험 요인(고르면 칸에 채움 — 고쳐 쓰면 됨) · 점검표 줄은 '주의할 것'으로
  var SF_WPHZ = { '화기': ['화재·폭발', '화상', '연기·유해가스 흡입'], '고소': ['떨어짐', '물체 떨어짐(아래 사람)'], '밀폐공간': ['산소 결핍', '유해가스 중독', '구조 늦어짐'], '정전': ['감전', '아크 화상', '다시 전기가 들어옴'] };
  function sfWpFill(no) {
    var w = ((SF.L && SF.L.wp) || []).filter(function (x) { return x.no === no; })[0], f = D.getElementById('sf-root') && D.getElementById('sf-root').querySelector('form[data-sf="tbm"]'); if (!w || !f) return;
    var put = function (n, v) { var x = f.querySelector('[name="' + n + '"]'); if (x && v) x.value = v; };
    put('work', String(w.kind || '') + ' 작업 · ' + String(w.job || '')); put('place', w.loc);
    var hz = SF_WPHZ[w.kind] || []; if (hz.length) put('hz', hz.join('\n'));
    if ((w.checks || []).length) put('note', w.checks.join('\n'));
    var names = String(w.workers || '').split(/[,\s]+/).filter(Boolean), extra = [];
    names.forEach(function (n) { var c = f.querySelector('input[name="people"][value="' + n.replace(/["\\]/g, '') + '"]'); if (c) c.checked = true; else extra.push(n); });
    if (extra.length) put('peopleX', extra.join(', '));
  }
  function sfOut(f) {   // 가능성·중대성을 고르면 위험성을 바로 보여 줌
    var o = f.querySelector('[data-sf-out]'); if (!o) return;
    var a = o.getAttribute('data-sf-out') === 'a', lv = sfLv(sfV(f, a ? 'alik' : 'lik'), sfV(f, a ? 'asev' : 'sev'));
    o.innerHTML = lv ? (a ? '대책 뒤 위험성: ' : '위험성: ') + sfBadge(lv) + (lv === '하' ? ' 허용 수준이에요.' : a ? ' 아직 허용 수준이 아니에요 — 대책을 더 적어 주세요.' : ' 개선대책을 적어 주세요.') : '';
  }
  function sfWire() {
    var root = D.getElementById('sf-root'); if (!root) return;
    [].forEach.call(root.querySelectorAll('select'), function (s) { s.onchange = function () { sfOut(s.form); }; });
    [].forEach.call(root.querySelectorAll('input[name=ra]'), function (c) { c.onchange = function () { var f = c.form, t = f.querySelector('[name=hz]'), n = f.querySelector('[name=note]'); if (c.checked) { if (t.value.indexOf(c.getAttribute('data-hz')) < 0) t.value = (t.value ? t.value.replace(/\s+$/, '') + '\n' : '') + c.getAttribute('data-hz'); var fx = c.getAttribute('data-fix'); if (fx && n.value.indexOf(fx) < 0) n.value = (n.value ? n.value.replace(/\s+$/, '') + '\n' : '') + fx; } }; });
    [].forEach.call(root.querySelectorAll('form[data-sf]'), function (f) {
      f.onsubmit = function (e) {
        e.preventDefault(); var k = f.getAttribute('data-sf'), no = f.getAttribute('data-v') || '';
        if (k === 'tbm') sfCall('sfTbm', { work: sfV(f, 'work'), place: sfV(f, 'place'), hz: sfV(f, 'hz'), note: sfV(f, 'note'), people: sfPick(f, 'people'), voice: sfV(f, 'voice'), ra: [].map.call(f.querySelectorAll('input[name=ra]:checked'), function (x) { return x.value; }).join(',') }, 'TBM을 적고 업무일지에 한 줄 넣었어요');
        else if (k === 'near') sfCall('sfNear', { where: sfV(f, 'where'), what: sfV(f, 'what') }, '아차사고를 접수했어요');
        else if (k === 'edu') sfCall('sfEdu', { date: sfV(f, 'date'), min: sfV(f, 'min'), kind: sfV(f, 'kind'), what: sfV(f, 'what'), who: sfV(f, 'who'), people: sfPick(f, 'people') }, '교육 일지를 적었어요');
        else if (k === 'ra') sfCall('sfRa', { no: no, kind: sfV(f, 'kind'), date: sfV(f, 'date'), work: sfV(f, 'work'), hz: sfV(f, 'hz'), now: sfV(f, 'now'), lik: sfV(f, 'lik'), sev: sfV(f, 'sev'), fix: sfV(f, 'fix'), ft: sfV(f, 'ft'), who: sfV(f, 'who'), due: sfV(f, 'due'), joined: sfPick(f, 'joined'), src: sfV(f, 'src') }, '평가표에 저장했어요');
        else if (k === 'raDone') { var x = (SF.L.ra || []).filter(function (y) { return y.no === no; })[0]; if (!x) return; var p = {}; for (var q in x) p[q] = x[q]; p.done = sfV(f, 'done'); p.alik = sfV(f, 'alik'); p.asev = sfV(f, 'asev'); if (!p.alik || !p.asev) { toast('대책 뒤 가능성과 중대성을 골라 주세요'); return; } sfCall('sfRa', p, '이행 확인을 저장했어요'); }
      };
    });
    [].forEach.call(root.querySelectorAll('button[data-sf]'), function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-sf'), v = b.getAttribute('data-v') || '';
        if (k === 'tab') { SF.tab = v; SF.ed = null; sfDraw(); return; }
        if (k === 'wpPick') { sfWpFill(v); return; }
        if (k === 'retry') { sfInit(); return; }
        if (k === 'raNew') { SF.ed = { pre: {} }; sfDraw(); return; }
        if (k === 'raEd') { SF.ed = { no: v }; sfDraw(); return; }
        if (k === 'raOk') { SF.ed = { no: v, done: 1 }; sfDraw(); return; }
        if (k === 'edX') { SF.ed = null; sfDraw(); return; }
        if (k === 'print') { sfPrint(); return; }
        if (k === 'half') { sfHalfPrint(); return; }
        if (k === 'nearRa') { sfCall('sfNearRa', { no: v }, '평가표에 넣었어요 — 가능성·중대성을 매겨 주세요'); SF.tab = 'ra'; return; }
        if (!W.confirm('지울까요? 되돌릴 수 없어요.')) return;
        if (k === 'nearDel') sfCall('sfNear', { no: v, del: 1 }, '지웠어요');
        else if (k === 'tbmDel') sfCall('sfTbm', { no: v, del: 1 }, '지웠어요');
        else if (k === 'raDel') sfCall('sfRa', { no: v, del: 1 }, '지웠어요');
        else if (k === 'eduDel') sfCall('sfEdu', { no: v, del: 1 }, '지웠어요');
      };
    });
  }
  //  ===== (12/21 H70 ①) 소방 외관점검표(별지6·기록부 별지7) · 저수조 관리 기록 — 따로 받은 화면 묶음을 본문 자리에 붙임(처음 열 때만 받음) =====
  //   저장은 이 기기(현장 열쇠마다 칸이 다름) · 둘러보기에서는 기기에 쓰지 않음(메모리) · 인쇄는 새 창
  var SUBM = {"fc":"fc.js?v=ca642d05a8","wt":"wt.js?v=cd3c7bfe7b","jq":"jq.js?v=4b0145676e"};
  try { W.__SLJQ = SUBM && SUBM.jq || ''; } catch (e) {}
  function smKey() { var k = String(W.K || (W.__B || {}).K || ''), h = 0; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; return h.toString(36); }
  function smPrint(html) { try { var w = W.open('', '_blank'); if (!w) { toast('팝업이 막혀 인쇄 창을 열지 못했어요'); return; } w.document.write(html); w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 300); } catch (e) { toast('인쇄 창을 열지 못했어요'); } }
  //  (21m) 소방·저수조 기록 팀 파일 저장: 바뀔 때마다 2초 모았다가 통째로 올림(smPut) · 못 올리면 이 기기에 남기고 다음에 엶 때 다시 올림
  var SMS = { t: 0, msg: '', bad: false };
  function smNote(t, bad) { var r = D.getElementById('sm-root'); if (!r || !t) return; var n = D.getElementById('sm-note'); if (!n) { n = D.createElement('p'); n.id = 'sm-note'; n.className = 'sf-mu'; n.style.cssText = 'margin:0 0 8px;font-size:13px'; r.parentNode.insertBefore(n, r); } n.textContent = t; n.style.color = bad ? 'var(--c-danger,#b91c1c)' : ''; }
  function smPush(sk, key, v) {
    var LS = W.localStorage; try { LS.setItem(key + '.dirty', '1'); } catch (e) {}
    clearTimeout(SMS.t); SMS.t = setTimeout(function () {
      api('smPut', { k: sk, v: v }).then(function (x) { if (!x || !x.at) throw new Error('준비 중'); try { LS.setItem(key + '.at', String(x.at)); LS.removeItem(key + '.dirty'); } catch (e) {} SMS.msg = '팀 파일에 저장했어요 ' + String(x.at).slice(11, 16); SMS.bad = false; smNote(SMS.msg); })
        .catch(function (e) { SMS.msg = '팀 파일에 올리지 못했어요 — 이 기기에는 남아 있고, 다음에 열 때 다시 올려요'; SMS.bad = true; smNote(SMS.msg, true); });
    }, 2000);
  }
  function smInit(k) {
    var name = k === 'fire' ? 'FCUI' : 'WTUI', src = SUBM && SUBM[k === 'fire' ? 'fc' : 'wt'], root = D.getElementById('sm-root'); if (!root) return;
    var go = function () {
      var r = D.getElementById('sm-root'); if (!r || !W[name]) return; r.innerHTML = '';
      var mem = {}, key = (k === 'fire' ? 'fc.v1.' : 'wt.v1.') + smKey(), sk = k === 'fire' ? 'fc' : 'wt', LS = W.localStorage;
      var store = tourNow() ? { getItem: function (x) { return x in mem ? mem[x] : null; }, setItem: function (x, v) { mem[x] = String(v); }, removeItem: function (x) { delete mem[x]; } }
        : { getItem: function (x) { return LS.getItem(x); }, setItem: function (x, v) { LS.setItem(x, v); if (x === key) smPush(sk, key, String(v)); }, removeItem: function (x) { LS.removeItem(x); } };
      var mount = function () { var r2 = D.getElementById('sm-root'); if (!r2) return; r2.innerHTML = ''; try { W[name].mount(r2, { storage: store, key: key, onPrint: smPrint }); } catch (e) { r2.innerHTML = '<p class="sf-mu">화면을 열지 못했어요. 다시 눌러 주세요.</p>'; } if (!tourNow()) smNote(SMS.msg || '', SMS.bad); };
      if (tourNow()) { mount(); return; }
      //  (12/21 판 21m — 남은 차례 ③) 열 때 팀 파일 기록을 받아 옴: 팀 파일 것이 더 새것이고 이 기기에 못 올린 것이 없으면 그것으로 · 4초 안에 답이 없으면 이 기기 것으로 엶
      r.innerHTML = '<p class="sf-mu">팀 파일에서 기록을 받아 오는 중…</p>'; var gone = false, tm = setTimeout(function () { gone = true; mount(); }, 4000);
      api('smGet', { k: sk }).then(function (x) {
        if (gone) return; clearTimeout(tm);
        if (x && typeof x.v === 'string') { var at0 = LS.getItem(key + '.at') || '', dirty = LS.getItem(key + '.dirty') === '1';
          if (dirty && LS.getItem(key)) smPush(sk, key, LS.getItem(key));
          else if (x.v && String(x.at) > at0) { LS.setItem(key, x.v); LS.setItem(key + '.at', String(x.at)); SMS.msg = '팀 파일 기록 ' + String(x.at).slice(5, 16) + (x.by ? ' · ' + x.by : ''); SMS.bad = false; } }
        mount();
      }).catch(function () { if (gone) return; clearTimeout(tm); mount(); });
    };
    if (W[name]) { go(); return; }
    if (!src) { root.innerHTML = '<p class="sf-mu">이 화면은 아직 준비 중이에요.</p>'; return; }
    var sc = D.createElement('script'); sc.src = src; sc.onload = go; sc.onerror = function () { var r = D.getElementById('sm-root'); if (r) r.innerHTML = '<p class="sf-mu">화면을 받지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.</p>'; }; D.head.appendChild(sc);
  }
  //  ===== (12/22 판 22d · H101 ② "팀 안에 출퇴근 버튼만들어서 팀관리자한테 출결가는것도하자 관리자는 출결보고도업무잇으니까") 출퇴근 · 팀 출결 =====
  //   직원(팀) 묶음 '출퇴근': 큰 [출근]·[퇴근] 단추(시각은 서버 시각) · 메모(선택) · 오늘과 최근 기록 — 서버 atPunch · atMine
  //   관리자 묶음 '팀 출결': 달마다 사람·날짜별 출근·퇴근·근무 시간 · 퇴근 안 누른 날 · 아무도 안 누른 사람 · CSV 받기 · 잘못 누른 줄 지우기 — 서버 atList · atDel
  //   둘러보기(예시 화면)는 서버를 부르지 않고 예시만 · 옛 서버(22d 전)면 '서버를 새로 올린 뒤' 안내
  var AT = { L: null, busy: false, ym: '' };
  function atRoot() { return D.getElementById('at-root'); }
  function atOld() { try { return typeof W.__svAtLeast === 'function' && W.__SVER && !W.__svAtLeast('20261222d'); } catch (e) { return false; } }
  function atHm(m) { return m == null ? '' : Math.floor(m / 60) + '시간' + (m % 60 ? ' ' + (m % 60) + '분' : ''); }
  function atInit(k) {
    try { sfCss(); } catch (e) {}
    var r = atRoot(); if (!r) return;
    if (atOld()) { r.innerHTML = '<div class="sf-bx"><b>출퇴근은 서버를 새로 올린 뒤에 써요.</b><p class="sf-mu" style="margin:6px 0 0">조금 뒤 화면 위 [새로고침]을 눌러 주세요.</p></div>'; return; }
    if (tourNow()) { AT.demo = true; AT.L = k === 'atl' ? atDemoList() : { today: '2026-12-22', now: '08:52', name: '김직원', inAt: '08:52', outAt: '', list: [{ day: '2026-12-22', kind: '출근', t: '08:52', memo: '' }, { day: '2026-12-21', kind: '퇴근', t: '18:03', memo: '' }, { day: '2026-12-21', kind: '출근', t: '08:47', memo: '' }] }; k === 'atl' ? atlDraw() : attDraw(); return; }
    AT.demo = false;
    (k === 'atl' ? api('atList', { ym: AT.ym || '' }) : api('atMine', {})).then(function (x) { AT.L = x || {}; k === 'atl' ? atlDraw() : attDraw(); })
      .catch(function (e) { var q = atRoot(); if (q) q.innerHTML = '<div class="sf-bx"><b>' + esc(String(e && e.message || '불러오지 못했어요')) + '</b></div>'; });
  }
  function atDemoList() {
    return { ym: '2026-12', today: '2026-12-22', members: ['김소장', '김직원', '박기사', '이경비'], people: [{ name: '김직원', days: 2, mins: 1093, noOut: 0 }, { name: '박기사', days: 2, mins: 545, noOut: 1 }],
      days: [{ day: '2026-12-22', name: '김직원', in: '08:52', out: '', mins: null, memo: '', ids: [] }, { day: '2026-12-22', name: '박기사', in: '09:05', out: '', mins: null, memo: '출근: 버스 늦음', ids: [] },
        { day: '2026-12-21', name: '김직원', in: '08:47', out: '18:03', mins: 556, memo: '', ids: [] }, { day: '2026-12-21', name: '박기사', in: '08:58', out: '18:03', mins: 545, memo: '', ids: [] }] };
  }
  function attDraw() {
    var r = atRoot(), L = AT.L || {}; if (!r) return;
    var big = 'min-height:64px;font-size:20px;font-weight:700;border-radius:16px;flex:1;margin:0';
    var h = '<p class="sf-mu" style="margin:0 0 10px">누르는 순간의 시각이 팀 관리자에게 출결로 가요. 오늘 ' + esc(L.today || '') + '</p>' +
      '<div class="sf-bx"><div style="display:flex;gap:10px"><button type="button" class="p" data-atk="출근" style="' + big + '"' + (L.inAt ? ' disabled' : '') + '>' + (L.inAt ? '출근 ' + esc(L.inAt) : '출근') + '</button>' +
      '<button type="button" data-atk="퇴근" style="' + big + '"' + (L.outAt || !L.inAt ? ' disabled' : '') + '>' + (L.outAt ? '퇴근 ' + esc(L.outAt) : '퇴근') + '</button></div>' +
      '<input type="text" id="at-memo" maxlength="100" placeholder="메모 (선택) 예: 현장 바로 출근" aria-label="출퇴근 메모" style="margin:10px 0 0;width:100%;box-sizing:border-box">' +
      (L.inAt && !L.outAt ? '<p class="sf-mu" style="margin:8px 0 0">일을 마치면 [퇴근]을 눌러 주세요.</p>' : '') + (L.outAt ? '<p class="sf-mu" style="margin:8px 0 0">오늘 출퇴근을 다 눌렀어요. 잘못 눌렀으면 관리자에게 말해 주세요.</p>' : '') + '</div>';
    var by = {}; (L.list || []).forEach(function (x) { (by[x.day] = by[x.day] || []).push(x); });
    var ds = Object.keys(by).sort().reverse().slice(0, 14);
    h += '<h3 style="margin:16px 0 6px;font-size:15px">최근 기록</h3>' + (ds.length ? ds.map(function (d) {
      var a = by[d], i = a.filter(function (x) { return x.kind === '출근'; })[0], o = a.filter(function (x) { return x.kind === '퇴근'; })[0];
      return '<div class="sf-it"><b>' + esc(d.slice(5)) + '</b> <span>출근 ' + esc(i ? i.t : '-') + ' · 퇴근 ' + esc(o ? o.t : '-') + '</span>' + a.filter(function (x) { return x.memo; }).map(function (x) { return '<div class="sf-mu">' + esc(x.kind + ': ' + x.memo) + '</div>'; }).join('') + '</div>';
    }).join('') : '<p class="sf-mu">아직 기록이 없어요.</p>');
    r.innerHTML = h;
    [].forEach.call(r.querySelectorAll('[data-atk]'), function (b) { b.onclick = function () {
      if (AT.demo) { toast('둘러보기에서는 저장하지 않아요'); return; }
      if (AT.busy) return; AT.busy = true; var kd = b.getAttribute('data-atk'), m = r.querySelector('#at-memo');
      api('atPunch', { kind: kd, memo: m ? m.value : '' }).then(function (x) { AT.busy = false; AT.L = x; attDraw(); toast(kd + ' ' + (kd === '출근' ? x.inAt : x.outAt) + ' 남겼어요'); })
        .catch(function (e) { AT.busy = false; toast(String(e && e.message || '남기지 못했어요')); });
    }; });
  }
  function atYm(d) { var m = /^(\d{4})-(\d{2})/.exec(String(d || '')); return m ? m[1] + '-' + m[2] : ''; }
  function atShift(ym, n) { var y = +ym.slice(0, 4), m = +ym.slice(5, 7) - 1 + n; y += Math.floor(m / 12); m = ((m % 12) + 12) % 12; return y + '-' + ('0' + (m + 1)).slice(-2); }
  function atlDraw() {
    var r = atRoot(), L = AT.L || {}; if (!r) return;
    var ym = L.ym || atYm(L.today), days = L.days || [], ppl = L.people || [], none = (L.members || []).filter(function (n) { return !ppl.some(function (p) { return p.name === n; }); });
    var td = days.filter(function (d) { return d.day === L.today; });
    var h = '<div style="display:flex;gap:8px;align-items:center;margin:0 0 10px"><button type="button" data-atm="-1" style="width:auto;margin:0">◀</button><b style="font-size:17px">' + esc(ym.replace('-', '년 ') + '월') + '</b><button type="button" data-atm="1" style="width:auto;margin:0">▶</button>' +
      '<span style="flex:1"></span><button type="button" id="at-csv" style="width:auto;margin:0">CSV 받기</button></div>';
    if (ym === atYm(L.today)) h += '<div class="sf-bx"><b>오늘 출근 ' + td.length + '명</b>' + (td.length ? '<div class="sf-mu" style="margin-top:4px">' + td.map(function (d) { return esc(d.name) + ' ' + esc(d.in || '-') + (d.out ? '~' + esc(d.out) : ''); }).join(' · ') + '</div>' : '') + '</div>';
    h += '<h3 style="margin:14px 0 6px;font-size:15px">사람별</h3>' + (ppl.length ? ppl.map(function (p) { return '<div class="sf-it"><b>' + esc(p.name) + '</b> <span>' + p.days + '일 · ' + esc(atHm(p.mins) || '0시간') + '</span>' + (p.noOut ? ' <span class="sf-mu">퇴근 안 누른 날 ' + p.noOut + '일</span>' : '') + '</div>'; }).join('') : '<p class="sf-mu">이 달 기록이 없어요.</p>') +
      (none.length ? '<p class="sf-mu" style="margin:6px 0 0">이 달 아직 안 누른 사람: ' + esc(none.join(', ')) + '</p>' : '');
    h += '<h3 style="margin:16px 0 6px;font-size:15px">날짜별</h3>' + days.map(function (d) {
      return '<div class="sf-it"><b>' + esc(d.day.slice(5)) + ' ' + esc(d.name) + '</b> <span>' + esc(d.in || '-') + ' ~ ' + esc(d.out || '-') + (d.mins != null ? ' · ' + esc(atHm(d.mins)) : '') + '</span>' +
        (d.memo ? '<div class="sf-mu">' + esc(d.memo) + '</div>' : '') + (!AT.demo && d.ids && d.ids.length ? '<div style="margin-top:4px">' + d.ids.map(function (id, i) { return '<button type="button" data-atdel="' + esc(id) + '" style="width:auto;margin:0 6px 0 0;min-height:36px;font-size:13px">' + (i + 1) + '번째 줄 지우기</button>'; }).join('') + '</div>' : '') + '</div>';
    }).join('');
    r.innerHTML = h;
    [].forEach.call(r.querySelectorAll('[data-atm]'), function (b) { b.onclick = function () { if (AT.demo) { toast('둘러보기에서는 이 달만 보여요'); return; } AT.ym = atShift(ym, +b.getAttribute('data-atm')); r.innerHTML = '<p class="sf-mu">불러오는 중…</p>'; atInit('atl'); }; });
    var cv = r.querySelector('#at-csv'); if (cv) cv.onclick = function () {
      var q = function (v) { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
      var rows = [['날짜', '이름', '출근', '퇴근', '근무 분', '메모']].concat(days.slice().reverse().map(function (d) { return [d.day, d.name, d.in, d.out, d.mins == null ? '' : d.mins, d.memo]; }));
      try { var bl = new W.Blob(['\ufeff' + rows.map(function (x) { return x.map(q).join(','); }).join('\r\n')], { type: 'text/csv' }), a = D.createElement('a'); a.href = W.URL.createObjectURL(bl); a.download = '출결_' + ym + '.csv'; D.body.appendChild(a); a.click(); setTimeout(function () { try { W.URL.revokeObjectURL(a.href); a.remove(); } catch (e) {} }, 1500); } catch (e) { toast('파일을 만들지 못했어요'); }
    };
    [].forEach.call(r.querySelectorAll('[data-atdel]'), function (b) { b.onclick = function () {
      if (AT.busy || !W.confirm('이 출결 줄을 지울까요? 지운 줄은 되살릴 수 없어요.')) return; AT.busy = true;
      api('atDel', { id: b.getAttribute('data-atdel') }).then(function () { AT.busy = false; toast('지웠어요'); atInit('atl'); }).catch(function (e) { AT.busy = false; toast(String(e && e.message || '지우지 못했어요')); });
    }; });
  }
  //  ===== (12/21 H73) 법정 업무 담당 — 관리자: 종류(소방·전기·기계설비·승강기·저수조·위생·가스·건축물·시설물·그 밖)마다 담당 직원 · 직원: 내 법정 업무 =====
  //   서버 lgaList · lgaSet · lgMine — 법정 기한 표의 '담당' 칸을 채우고(아침 알림 글이 그대로 씀) 바뀜을 한 줄씩 남김
  //  ===== (12/21 판 21n · 대조표 라17) 관리실 톡창 — 예전 '관리실 PC 브라우저 주소(로그인 없음)' 대신: 관리실 PC 에서 팀원 하나로 로그인해 이 창을 띄워 둠.
  //  큰 글씨로 공유 방 최근 글 · 30초마다 새로 봄(창이 보일 때만) · 새 글이 오면 짧은 알림음과 탭 제목 깜빡임 · 글쓰기는 공유 탭에서
  var DK = { t: 0, last: '', on: false, snd: true, n0: 0 };
  function dkRoot() { return D.getElementById('dk-root'); }
  function dkBeep() { if (!DK.snd) return; try { var C = W.AudioContext || W.webkitAudioContext; if (!C) return; var a = DK.ac || (DK.ac = new C()), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.25); } catch (e) {} }
  function dkFlash(n) { try { var t0 = DK.title || (DK.title = D.title); D.title = n ? '(' + n + ') 새 글 · ' + t0 : t0; } catch (e) {} }
  function dkInit() {
    var r = dkRoot(); if (!r) return; DK.on = true; DK.last = ''; DK.n0 = 0;
    if (tourNow() || !TEAM) { r.innerHTML = '<div class="sf-bx"><b>' + (tourNow() ? '둘러보기에서는 톡창을 띄우지 않아요.' : '팀(업무공유)을 쓰면 열려요.') + '</b><p class="sf-mu" style="margin:6px 0 0">관리실 PC 에서 팀원 한 명으로 로그인해 이 창을 띄워 두면, 공유 방 새 글을 큰 글씨로 보여 주고 알림음을 내요.</p></div>'; return; }
    dkLoad();
  }
  function dkLoad() {
    clearTimeout(DK.t); if (!DK.on || !dkRoot()) { DK.on = false; dkFlash(0); return; }
    if (D.hidden) { DK.t = setTimeout(dkLoad, 30000); return; }
    api('talk', {}).then(function (x) {
      var L = (x && Array.isArray(x.talk)) ? x.talk : null, r = dkRoot(); if (!r) { DK.on = false; dkFlash(0); return; }
      if (!L) throw new Error('불러오지 못했어요');
      var tail = L.slice(-30), key = tail.length ? String(tail[tail.length - 1].at) + '|' + String(tail[tail.length - 1].t).slice(0, 20) : '';
      if (DK.last && key && key !== DK.last) { DK.n0++; dkBeep(); dkFlash(DK.n0); }
      DK.last = key;
      r.innerHTML = '<div style="display:flex;gap:10px;align-items:center;margin:0 0 10px"><span class="sf-mu" style="flex:1">공유 방 최근 글 · 30초마다 새로 봐요</span><label class="sf-mu" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="dk-snd"' + (DK.snd ? ' checked' : '') + ' style="width:auto"> 알림음</label></div>' +
        (tail.length ? tail.slice().reverse().map(function (m) { return '<div class="sf-it" style="font-size:18px;line-height:1.5"><b>' + esc(m.who) + '</b> <span class="sf-mu" style="font-size:13px">' + esc(String(m.at).slice(5, 16)) + '</span><div>' + esc(m.t) + '</div></div>'; }).join('') : '<div class="sf-bx"><b>아직 글이 없어요.</b></div>');
      var c = D.getElementById('dk-snd'); if (c) c.onchange = function () { DK.snd = !!c.checked; DK.n0 = 0; dkFlash(0); if (DK.snd) dkBeep(); };
      r.onclick = function () { DK.n0 = 0; dkFlash(0); };
      DK.t = setTimeout(dkLoad, 30000);
    }).catch(function (e) { var r = dkRoot(); if (r) r.innerHTML = '<div class="sf-bx"><b>불러오지 못했어요.</b><p class="sf-mu" style="margin:6px 0 0">' + esc(String(e && e.message || '')) + ' — 30초 뒤 다시 볼게요.</p></div>'; DK.t = setTimeout(dkLoad, 30000); });
  }
  var LG = { L: null, busy: false };
  function lgRoot() { return D.getElementById('lg-root'); }
  function lgDays(n) { return n == null ? '' : n < 0 ? (-n) + '일 지남' : n === 0 ? '오늘' : 'D-' + n; }
  function lgInit(k) {
    try { sfCss(); } catch (e) {}
    var r = lgRoot(); if (!r) return;
    //  (21m) 둘러보기: 예시 담당 표·내 법정 업무를 보여 주되 저장하지 않음(예시 화면에 안내 글만 있던 흠)
    if (tourNow()) { LG.demo = true; LG.L = lgDemo(k); k === 'lga' ? lgaDraw() : lgmDraw(); var q0 = lgRoot(); if (q0) q0.insertAdjacentHTML('afterbegin', '<div class="sf-bx" style="margin:0 0 10px"><b>예시 자료예요 · 둘러보기에서는 저장하지 않아요.</b></div>'); return; }
    LG.demo = false;
    lgPre(k).then(function (x) { if (!x || !Array.isArray(k === 'lga' ? x.kinds : x.items) || (k === 'lgm' && !('me' in x))) throw new Error('모르는 요청: ' + k);   /* (37차) 옛 서버는 items 만 비어 오는 일이 있어 'me' 도 봄 */ LG.L = x; k === 'lga' ? lgaDraw() : lgmDraw(); }).catch(function (e) { var q = lgRoot(); var m = String(e && e.message || ''); if (/모르는 요청/.test(m)) m = '아직 준비 중인 기능이에요. 잠시 뒤 다시 열어 주세요.'; if (q) q.innerHTML = '<div class="sf-bx"><b>불러오지 못했어요.</b><p class="sf-mu" style="margin:6px 0 0">' + esc(m) + '</p></div>'; });
  }
  function lgDemo(k) {
    var T = [['fire','소방','소방 선임',3],['elec','전기','전기 선임',2],['mech','기계설비','시설 담당',2],['elev','승강기','시설 담당',1],['water','저수조·위생','시설 담당',2],['gas','가스','',1],['bld','건축물·시설물','',1],['etc','그 밖','',0]];
    if (k === 'lga') return { boss: true, me: '관리자', people: ['소방 선임', '전기 선임', '시설 담당'],
      kinds: T.map(function (t) { return { k: t[0], t: t[1], who: t[2], n: t[3], now: t[2] ? [t[2]] : [] }; }),
      log: [{ at: '12-15 09:10', k: 'elec', from: '시설 담당', to: '전기 선임', by: '관리자', n: 2 }] };
    return { me: '소방 선임', items: [
      { n: '소방시설 작동점검', kt: '소방', due: '2027-01-15', left: 25, cyc: '1년', law: '소방시설법 제22조' },
      { n: '소방훈련·교육 실시', kt: '소방', due: '2027-02-10', left: 51, cyc: '1년', law: '화재예방법 제37조' },
      { n: '소방안전관리 업무 수행 기록 작성', kt: '소방', due: '2027-01-05', left: 15, cyc: '월 1회', law: '화재예방법 시행규칙 제34조' }] };
  }
  function lgaDraw() {
    var r = lgRoot(), L = LG.L || {}; if (!r) return;
    var ppl = ['<option value="">(담당 없음)</option>'].concat((L.people || []).map(function (p) { return '<option>' + esc(p) + '</option>'; })).join('');
    var h = '<p class="sf-mu" style="margin:0 0 10px">종류마다 담당 직원을 정하면 그 종류의 법정 기한 줄 담당이 그 사람으로 바뀌고, 그 사람 화면 \u2018내 법정 업무\u2019에 떠요. 다른 사람이 따로 적힌 줄은 그대로 두고, 아래 칸을 켜면 그 줄도 바꿔요.</p>';
    if (!L.boss) h += '<div class="sf-bx"><b>담당 지정은 소유자·관리자가 해요.</b></div>';
    h += (L.kinds || []).map(function (k) {
      var sel = ppl.replace('<option>' + esc(k.who) + '</option>', '<option selected>' + esc(k.who) + '</option>');
      return '<div class="sf-it"><b>' + esc(k.t) + '</b> <span class="sf-mu">법정 기한 ' + (+k.n || 0) + '줄' + (k.now && k.now.length ? ' · 지금 적힌 담당 ' + esc(k.now.join(', ')) : '') + '</span>' +
        (L.boss ? '<div style="display:flex;gap:8px;margin-top:6px"><select data-lgk="' + esc(k.k) + '" aria-label="' + esc(k.t) + ' 담당" style="flex:1;min-width:0">' + sel + '</select><button type="button" class="sf-sm" data-lgset="' + esc(k.k) + '">정하기</button></div>' : (k.who ? '<div class="sf-mu">담당 ' + esc(k.who) + '</div>' : '')) + '</div>';
    }).join('');
    if (L.boss) h += '<label class="sf-mu" style="display:flex;gap:8px;align-items:center;margin:10px 0"><input type="checkbox" id="lg-all" style="width:auto"> 다른 사람이 따로 적힌 줄도 바꾸기</label>';
    if ((L.log || []).length) h += '<h3 style="margin:16px 0 6px;font-size:15px">담당 바뀜 기록</h3>' + L.log.map(function (g) { var kt = ((L.kinds || []).filter(function (k) { return k.k === g.k; })[0] || {}).t || g.k; return '<div class="sf-mu">' + esc(g.at) + ' · ' + esc(kt) + ' · ' + esc(g.from || '없음') + ' → ' + esc(g.to || '없음') + ' (' + esc(g.by) + ', ' + (+g.n || 0) + '줄)</div>'; }).join('');
    r.innerHTML = h;
    [].forEach.call(r.querySelectorAll('[data-lgset]'), function (b) { b.onclick = function () {
      if (LG.demo) { toast('둘러보기에서는 저장하지 않아요'); return; }
      if (LG.busy) return; var k = b.getAttribute('data-lgset'), s = r.querySelector('select[data-lgk="' + k + '"]'), all = r.querySelector('#lg-all'); LG.busy = true;
      api('lgaSet', { k: k, who: s ? s.value : '', all: !!(all && all.checked) }).then(function (x) { LG.busy = false; LG.L = x; delete LGP.lga; delete LGP.lgm; lgaDraw(); toast('담당을 정했어요 · 법정 기한 ' + (+x.changed || 0) + '줄 바뀜'); })
        .catch(function (e) { LG.busy = false; toast(String(e && e.message || '정하지 못했어요')); });
    }; });
  }
  function lgmDraw() {
    var r = lgRoot(), L = LG.L || {}; if (!r) return;
    var it = L.items || [];
    r.innerHTML = it.length ? '<p class="sf-mu" style="margin:0 0 10px">관리자가 ' + esc(L.me || '나') + '에게 맡긴 법정 업무예요. 기한이 가까운 것부터.</p>' + it.map(function (x) {
      var late = x.left != null && x.left < 0, near = x.left != null && x.left <= 30;
      return '<div class="sf-it"><b>' + esc(x.n) + '</b> <span class="sf-mu">' + esc(x.kt) + '</span><div' + (late ? ' style="color:var(--c-danger,#b91c1c)"' : near ? ' style="color:var(--c-pri-tx,#0F766E)"' : ' class="sf-mu"') + '>' + esc(x.due || '기한 없음') + (x.due ? ' · ' + lgDays(x.left) : '') + (x.cyc ? ' · ' + esc(x.cyc) : '') + '</div>' + (x.law ? '<div class="sf-mu" style="font-size:13px">' + esc(x.law) + '</div>' : '') + '</div>';
    }).join('') : '<div class="sf-bx"><b>맡은 법정 업무가 없어요.</b><p class="sf-mu" style="margin:6px 0 0">관리자가 \u2018법정 업무 담당\u2019에서 소방·전기·기계설비 같은 종류를 맡기면 여기에 기한이 떠요.</p></div>';
  }
  function pgKind() { var x = D.getElementById('sx-pg'); return x ? x.getAttribute('data-k') || '' : ''; }
  function pgClose(q) { var ov = D.getElementById('sx-pg'); if (!ov) return; ov.remove(); W.removeEventListener('keydown', pgKey); W.removeEventListener('resize', pgPlace); if (!q) { try { fabDraw(); } catch (e) {} sideSoon(); } }
  function pgKey(e) { if (e.key === 'Escape') pgClose(); }
  function pgPlace() { var ov = D.getElementById('sx-pg'); if (!ov) return; ov.style.top = wideMq() && D.documentElement.classList.contains('wide') ? newsTop() + 'px' : ''; }
  function pgCard(ic, t, d, go, note) { return '<div style="display:flex;gap:12px;align-items:flex-start;margin:0 0 10px;padding:14px;border:1px solid var(--ln,#e5e7eb);border-radius:14px;background:var(--card,#fff)"><span style="flex:none;color:var(--c-pri-tx,#0F766E)">' + svgI(ic, 22) + '</span><div style="flex:1 1 auto;min-width:0"><b style="font-size:15.5px">' + esc(t) + '</b><div style="margin-top:4px;font-size:14px;line-height:1.55;color:var(--mu,#4B5563)">' + esc(d) + '</div>' + (go ? '<button type="button" data-go="' + go + '" style="margin-top:10px;min-height:44px;width:auto;padding:0 18px;border:1px solid var(--c-pri,#0F766E);border-radius:10px;background:none;font:inherit;font-size:14.5px;font-weight:700;color:var(--c-pri-tx,#0F766E);cursor:pointer">열기</button>' : '') + (note ? '<div style="margin-top:8px;font-size:13px;color:var(--mu,#6B7280)">' + esc(note) + '</div>' : '') + '</div></div>'; }
  function pgBody(k) {
    if (k === 'safe') return '<div id="sf-root"></div>';
    if (k === 'lga' || k === 'lgm') return '<div id="lg-root"><p class="sf-mu">불러오는 중…</p></div>';
    if (k === 'desk') return '<div id="dk-root"><p class="sf-mu">불러오는 중…</p></div>';
    if (k === 'att' || k === 'atl') return '<div id="at-root"><p class="sf-mu">불러오는 중…</p></div>';
    if (k === 'tadm') return '<div id="ta-root"><p class="sf-mu">불러오는 중…</p></div>';
    if (k === 'tlg') return '<div id="sf-root"><div id="tl-root"><p class="sf-mu">불러오는 중…</p></div></div>';   // (22f 모양 2) 안전 화면 꾸밈(#sf-root 카드·줄)을 같이 씀
    if (k === 'syn') return '<div id="syn-root"><p class="sf-mu">불러오는 중…</p></div>';
    if (k === 'fire' || k === 'water') return '<div id="sm-root"><p class="sf-mu">불러오는 중…</p></div><p style="margin:10px 0 0;font-size:13px;color:var(--mu,#6B7280)">' + (tourNow() ? '둘러보기에서는 저장하지 않아요.' : '이 기록은 팀 파일에 저장돼 팀원과 함께 봐요. 팀 파일에 못 올리면 이 기기에 남겨 두고 다음에 열 때 다시 올려요.') + '</p>';
    if (k === 'mem') return '<p style="margin:0 0 14px;color:var(--mu,#6B7280);font-size:14px">' + esc(PG.mem.s) + '</p>' +
      pgCard('team', '팀원 목록과 권한', '팀원 이름·역할(책임자·담당·직원)을 보고 바꿔요. 새 사람 초대와 내보내기도 여기서 해요.', 'mem', '이 목록은 직원 화면(업무공유)에 있어요. [열기]를 누르면 직원 화면으로 넘어가 바로 열려요.');
    if (k === 'site') return '<p style="margin:0 0 14px;color:var(--mu,#6B7280);font-size:14px">' + esc(PG.site.s) + '</p>' +
      pgCard('bld', '단지 업무 화면', '민원 미처리 · 결재 대기 · 본사 지시 · 비상 숫자판과, 그 일로 바로 가는 칸(업무일지 · 법정 서류 · 결재 · 본사 지시 …)이 한 화면에 있어요.', 'site', '이 화면은 직원 화면(업무공유)에 있어요. [열기]를 누르면 직원 화면으로 넘어가 「단지 업무」로 열려요.') +
      '<p style="margin:14px 0 0;font-size:13px;color:var(--mu,#6B7280)">미결 · 법정 30일 숫자는 메뉴 「관리자 홈」에서도 바로 봐요.</p>';
    if (k === 'corp') {
      var hq = hqdOk();
      return '<p style="margin:0 0 14px;color:var(--mu,#6B7280);font-size:14px">' + esc(PG.corp.s) + '</p>' +
        pgCard('send', '본사 지시·결재·제출', '월마감(지출·예산·업체 계약·특근), 급여·근태 자료, 전도금 청구, 증빙을 본사 경리·인사로 내요. 지출결의·구매요청·공사·용역은 본사 결재로 올리고, 본사에서 온 지시는 완료하면 본사에 바로 보여요.', hq ? 'hqd' : '', hq ? '' : '본사와 연결된 현장에서 열려요.') +
        pgCard('news', '보고', '업무공유 보고방에 보고를 올려요. 사진·파일도 같이 올릴 수 있어요.', 'talk', '') +
        pgCard('file', '공식서류', '법정 서식을 채워 서류로 뽑아요. 본사에 낼 서류도 여기서 만들어요.', 'offi', '') +
        '<p style="margin:14px 0 0;font-size:13px;color:var(--mu,#6B7280)">본사 쪽 화면(업무 내려보내기 · 받은 보고 확인)은 메뉴 「본사」에 준비 중이에요.</p>';
    }
    return '<div style="padding:18px;border:1px solid var(--ln,#e5e7eb);border-radius:14px;background:var(--card,#fff)"><b style="font-size:16px">본사 화면은 준비 중이에요.</b><p style="margin:8px 0 0;font-size:14.5px;line-height:1.6">본사가 단지에 업무를 내려보내고, 소장이 보낸 보고·제출을 확인하는 곳이 될 거예요.</p>' +
      '<ul style="margin:12px 0 0;padding-left:18px;font-size:14px;line-height:1.7;color:var(--mu,#4B5563)">' + '<li>본사 → 단지: 업무 내려보내기</li><li>단지 → 본사: 소장이 보낸 보고·결재·제출 확인</li>' + '</ul></div>' +
      '<p style="margin:14px 0 0;font-size:13px;color:var(--mu,#6B7280)">지금 소장이 본사로 보내는 일은 관리자 › 기업 업무에서 해요.</p>';
  }
  function pgGo(go) {
    pgClose();
    if (go === 'site') { scGo(); return; }
    if (!TEAM) { goTeam(go); return; }
    if (typeof W.tab === 'function') W.tab(go);
    if (go === 'talk' && typeof W.rmGo === 'function') setTimeout(function () { try { W.rmGo('@보고'); } catch (e) {} }, 300);
  }
  function pgOpen(k) {
    if (!PG[k]) return; newsClose();
    var cur = D.getElementById('sx-pg'); if (cur) { if (cur.getAttribute('data-k') === k) return; pgClose(1); }
    if (!D.getElementById('sx-pg-css')) { var st = D.createElement('style'); st.id = 'sx-pg-css'; st.textContent = NW_CSS.split('#sx-news').join('#sx-pg'); (D.head || D.documentElement).appendChild(st); }
    var P = PG[k], ov = D.createElement('div'); ov.id = 'sx-pg'; ov.setAttribute('data-k', k); ov.setAttribute('role', 'region'); ov.setAttribute('aria-label', P.t);
    ov.innerHTML = '<div class="sx-nwh"><button type="button" class="sx-nwbk" data-x="1">← 뒤로</button><b>' + esc(P.t) + (P.tag ? TAG(P.tag) : '') + '</b><button type="button" class="sx-nwx" data-x="1">닫기</button></div><div class="sx-nwb"><div>' + pgBody(k) + '</div></div>';
    D.body.appendChild(ov); pgPlace();
    if (k === 'safe') try { sfInit(); } catch (e) {}
    if (k === 'lga' || k === 'lgm') try { lgInit(k); } catch (e) {}
    if (k === 'desk') try { dkInit(); } catch (e) {}
    if (k === 'att' || k === 'atl') try { AT.ym = ''; atInit(k); } catch (e) {}
    if (k === 'syn') try { sfCss(); var sy = D.getElementById('syn-root'); if (W.__SLSYNC) W.__SLSYNC.draw(sy); else if (sy) sy.innerHTML = '<div class="sf-bx"><b>' + (tourNow() ? '둘러보기에서는 동기화를 바꾸지 않아요.' : '동기화 화면을 받지 못했어요. [새로고침]을 눌러 주세요.') + '</b></div>'; } catch (e) {}
    if (k === 'fire' || k === 'water') try { smInit(k); } catch (e) {}
    if (k === 'tadm') try { if (W.__HM && W.__HM.tadm) W.__HM.tadm(D.getElementById('ta-root')); } catch (e) {}
    if (k === 'tlg') try { tlInit(); } catch (e) {}
    [].forEach.call(ov.querySelectorAll('[data-x]'), function (b) { b.onclick = function (e) { if (e) e.preventDefault(); pgClose(); }; });
    [].forEach.call(ov.querySelectorAll('[data-go]'), function (b) { b.onclick = function (e) { if (e) e.preventDefault(); pgGo(b.getAttribute('data-go')); }; });
    W.addEventListener('keydown', pgKey); W.addEventListener('resize', pgPlace);
    try { fabDraw(); } catch (e) {}
    sideSoon();
    try { ov.setAttribute('tabindex', '-1'); ov.style.outline = 'none'; ov.focus(); } catch (e) {}   // (22f) 창에 초점 — [뒤로] 노란 테두리는 키보드로 옮길 때만(전: 단추에 초점이라 손가락으로 열어도 테두리)
  }
  //  (12/22 판 22d · H121 "관리자 누르면 똑같은매뉴 2중으로 나오게하고 위쪽은 팀관리자 아래는 개인계정 관리자로해" · "대분류 팀관리자. 개인개정관리자" · H123 개인 쪽 = 내 드라이브의 내 현장)
  //   관리자 묶음 안: 위 '팀 관리자'(팀 파일) · 아래 '개인 계정 관리자'(내 현장) — 같은 줄들이 두 벌. 지금 연 쪽 줄은 그 자리에서 엶,
  //   다른 쪽 줄은 그쪽 현장으로 바꿔 연 뒤(기록을 다 올리고 화면을 다시 엶) 그 줄을 엶. 팀이 없으면 위쪽은 '팀 만들기' 한 줄
  //   두 벌 다 맨 끝 '항목마다 동기화'(H122 — 기본 개별 설정, 고르면 팀 관리자 기준·개인 관리자 기준)
  //   관리 권한이 없는 팀 관리자(팀원·권한만 보는 사람)는 예전처럼 한 벌
  var SIDEGO = 'sl:sxside';
  function sideApi() { try { var s = W.__CDP && W.__CDP.side; return s && typeof s.now === 'function' ? s : null; } catch (e) { return null; } }
  function sideNow() { var s = sideApi(), f = TEAM || teamKnown() ? 'team' : 'mine'; try { return s ? s.now() : f; } catch (e) { return f; } }
  function sideHasTeam() { var s = sideApi(); try { return s ? !!s.team() : (TEAM || teamKnown()); } catch (e) { return false; } }
  function admTwo(L, pg) {
    var now = sideNow(), syn = { a: 'data-g="P" data-k="syn"', lab: '항목마다 동기화', ic: svgI('sw'), on: pg === 'syn', dot: false };
    var blk = function (w, lab) {
      var here = w === now, rows = w === 'team' && !sideHasTeam() ? [{ a: 'data-g="T"', lab: '팀 만들기(업무공유 시작)', ic: svgI('team'), on: false, dot: false }] : L.concat([syn]);
      return '<div class="sx-sh2" role="presentation" style="display:flex;align-items:center;gap:6px;padding:10px 12px 4px 16px;font-size:12px;font-weight:700;color:var(--mu,#6B7280);letter-spacing:.02em">' + esc(lab) +
        (here ? '<span style="font-weight:600;font-size:11px;padding:0 6px;border-radius:8px;background:var(--soft,#ECFDF5);color:var(--c-pri,#0F766E)">지금 여기</span>' : '') + '</div>' +
        rows.map(function (r) { return row(r.ic, r.lab, here || r.a === 'data-g="T"' ? r.a : r.a + ' data-side="' + w + '"', here && r.on, null, here && r.dot); }).join('');
    };
    return blk('team', '팀 관리자') + blk('mine', '개인 계정 관리자');
  }
  //  다른 쪽 줄을 눌렀을 때: 넘어간 뒤 열 줄(이 탭 동안 60초만)을 남기고 그쪽 현장으로 바꿔 엶
  function sideGo(t) {
    var w = t.getAttribute('data-side'), s = sideApi();
    if (tourNow() || !s) { toast('둘러보기에서는 ' + (w === 'team' ? '팀 관리자' : '개인 계정 관리자') + ' 쪽으로 바꾸지 않아요'); return; }
    ssS(SIDEGO, { g: t.getAttribute('data-g') || '', k: t.getAttribute('data-k') || '', t: Date.now() });
    toast(w === 'team' ? '팀 관리자 쪽(팀 파일)으로 바꿔 열어요' : '개인 계정 관리자 쪽(내 현장)으로 바꿔 열어요');
    Promise.resolve().then(function () { return w === 'team' ? s.goTeam() : s.goMine(); }).catch(function (e) { ssS(SIDEGO, null); toast(String(e && (e.msg || e.message) || '바꾸지 못했어요')); });
  }
  function sideApply() {
    var g = ssG(SIDEGO); if (!g) return; ssS(SIDEGO, null); if (Date.now() - (+g.t || 0) > 60000 || !/^[A-Za-z]{1,3}$/.test(String(g.g || ''))) return;
    //  메뉴가 접혀 있거나 폰 아래 창이어도 같게: 같은 줄(data-g · data-k)을 만들어 메뉴 누름 길로 보냄
    setTimeout(function () { try { var r = D.createElement('a'); r.setAttribute('data-g', g.g); if (g.k) r.setAttribute('data-k', String(g.k).slice(0, 20)); sideClick({ target: r, preventDefault: function () {} }); } catch (e) {} }, 700);
  }
  function groups(o) {
    o = o || {}; var sk = o.skip || [];
    var ca = canAdm(), A = admTabs(), T = teamTabs(), so = setOn(), pg = pgKind(), nw = !!D.getElementById('sx-news') || !!pg, cs = curSec(), G = { per: [], staff: [], adm: [] };
    var hm = hmOn(cs), here = function (k) { return !TEAM && !so && !nw && (cs ? cs === k : A.on === k); };
    //  (12/21 H73 "법정관련된거는 전부 관리자로") 점검(법정 기한·점검 기록이 있는 탭)·안전·소방 외관점검표·저수조 관리는 관리자 묶음으로 · 직원 화면은 직원(팀) 묶음 + 내 법정 업무
    var LEG = [];
    if (ca) A.list.forEach(function (x) {
      if (Object.prototype.hasOwnProperty.call(ADM_ONLY, x[0])) return;
      if (sk.indexOf(x[0]) >= 0) return;
      if (x[0] === 'chk') { LEG.push({ a: 'data-g="a" data-k="chk"', lab: '점검·법정 기한', ic: tabI(x[1]), on: here('chk'), dot: dotA('chk') }); return; }
      G.per.push({ a: 'data-g="a" data-k="' + esc(x[0]) + '"', lab: x[0] === 'home' ? '홈' : x[1], ic: tabI(x[0] === 'home' ? '홈' : x[1]),   /* (22e) H130 '개인 홈 이름 오늘→홈' 이 목록 창에는 덜 들어가 있던 것 */ on: here(x[0]) && !(hm && x[0] === 'home') && !(x[0] === 'home' && W.__HM && W.__HM.cur && W.__HM.cur() && W.__HM.cur() !== 'per'), dot: dotA(x[0]) });
    });
    //  (21x) 가장 중요한 기능 — 구독 AI 활용(동기화) 안내를 개인 묶음 맨 위 줄로 — 전에는 설정 › 자동 백업 안 접힌 줄이라 못 찾음
    G.per.push({ a: 'data-g="Y"', lab: '구독 AI 활용(동기화)', ic: svgI('news'), on: false, dot: false });
    //  (22f H171·H172 "팀원으로 초대된사람은 개인모드 숨기자" · "개인모드 내계정에만두고 메인화면은안보이게") 초대된 팀원(직원 화면 · 관리 열쇠 없음): 개인 묶음·탭 없음 — 개인 모드는 메뉴 › 내 계정 안에서만. 둘러보기는 전부 보임
    if (TEAM && !ca && !tourNow()) G.per = [];
    var tk = teamKnown(), memIn = false;
    if (tk) T.list.forEach(function (x) {
      if (Object.prototype.hasOwnProperty.call(TEAM_ADM, x[0])) { memIn = true; return; }
      G.staff.push({ a: 'data-g="t" data-k="' + esc(x[0]) + '"', lab: x[1], ic: tabI(x[1]), on: TEAM && !so && !nw && T.on === x[0] && !(x[0] === 'home' && scOn()), dot: dotT(x[0]) });
    });
    //  (12/21 안전 묶음 → H73) 메뉴 '안전'·소방·저수조: 관리 권한이 있으면 관리자 묶음, 직원만 직원(팀) 묶음 — 본문 자리 한 장(pgOpen)
    [['safe', '안전'], ['fire', '소방 외관점검표'], ['water', '저수조 관리']].forEach(function (x) { var r = { a: 'data-g="P" data-k="' + x[0] + '"', lab: x[1], ic: svgI(x[0] === 'water' ? 'drop' : x[0] === 'fire' ? 'fire' : 'safe'), on: pg === x[0], dot: false };   /* (22f) 방패 그림이 겹치지 않게: 소방 = 불 · 저수조 = 물방울 */ if (ca) LEG.push(r); else if (TEAM) G.staff.push(r);   /* (12/21 [실] 36차 189) 관리 권한이 있으면 어느 화면이든 관리자 묶음(H73) · 직원만 직원(팀) 묶음 */ });
    //  (21u [실] 44차) 관리자 화면의 직원(팀) 묶음에도 같은 줄 — 화면에 따라 줄 수가 다르지 않게. 관리자 화면에서는 직원 화면으로 넘어가 그 자리에서 엶
    if (tk) G.staff.push({ a: TEAM ? 'data-g="P" data-k="desk"' : 'data-g="Q" data-k="desk"', lab: '관리실 톡창', ic: tabI('관리실 톡창'), on: pg === 'desk', dot: false });   // (21n 라17)
    if (tk) G.staff.push({ a: TEAM ? 'data-g="P" data-k="lgm"' : 'data-g="Q" data-k="lgm"', lab: '내 법정 업무', ic: svgI('file'), on: pg === 'lgm', dot: false });   // (12/21 H70 ①) 소방 외관점검표 · 저수조 관리 — 서브 계정 모듈
    //  (12/21 "전화 개인 직원(팀) 관리자 본사") 전화는 묶음 안 줄이 아니라 맨 위 대항목 한 줄
    G.top = [];
    if (tk && telVis()) G.top.push({ a: 'data-g="tel"', lab: '전화', ic: svgI('tel'), on: false, dot: false });
    else if (!tk) G.staff.push({ a: 'data-g="T"', lab: '업무공유 시작', ic: svgI('team'), on: false, dot: false });
    if (ca) G.adm.push({ a: 'data-g="H"', lab: '관리자 홈', ic: svgI('adm'), on: hm && here('home'), dot: false });
    //  (22f H173 "관리자는 지정한 선임이나 지정한일 할달받은사람이나 팀장 대리 관리자급만보이게") 직원 화면의 관리자급(소유자 말고): 관리자 홈 한 줄만 — 그 안은 맡은 팀·맡은 일만
    else if (tadmOk()) G.adm.push({ a: 'data-g="P" data-k="tadm"', lab: '관리자 홈', ic: svgI('adm'), on: pg === 'tadm', dot: false });
    LEG.forEach(function (r) { G.adm.push(r); });
    if (ca) G.adm.push({ a: 'data-g="P" data-k="lga"', lab: '법정 업무 담당', ic: svgI('team'), on: pg === 'lga', dot: false });
    //  (21q [실] 37차 카16·카17·다7·다8) 현장 설정 안 표와 관리비·퇴거 묶음은 메뉴에서 바로 — 전에는 설정 깊이 있어 못 찾음
    //  (21r [실] 41차) 작업허가 화면은 서류 뽑기 링크로만 들어갔음 → 메뉴에(관리 권한은 관리자 묶음, 직원은 직원(팀) 묶음)
    var wpR = { a: 'data-g="W"', lab: '작업허가', ic: svgI('key'), on: false, dot: false }; if (ca) G.adm.push(wpR); else if (TEAM && tk) G.staff.push(wpR);
    //  (21s [실] 42차 라13) 파트별 업무보고(결재)로 가는 길이 메뉴에 없었음([보고]는 톡방) → 직원(팀) 묶음에 한 줄
    //  (12/22 판 22d · H101 ②) 출퇴근 — 팀이 있으면 누구나(관리자 화면에서도 같은 팀 파일로 남음)
    if (tk) G.staff.push({ a: 'data-g="P" data-k="att"', lab: '출퇴근', ic: svgI('clock'), on: pg === 'att', dot: false });
    if (tk) G.staff.push({ a: 'data-g="R"', lab: '파트별 업무보고', ic: svgI('brief'), on: false, dot: false });
    if (ca) { G.adm.push({ a: 'data-g="S" data-k="정기점검"', lab: '정기점검 표', ic: svgI('list'), on: false, dot: false }); G.adm.push({ a: 'data-g="S" data-k="임대차"', lab: '임대차 표', ic: svgI('bld'), on: false, dot: false }); G.adm.push({ a: 'data-g="F"', lab: '관리비·퇴거', ic: svgI('brief'), on: false, dot: false }); }
    if (ca) G.adm.push({ a: 'data-g="a" data-k="ven"', lab: ADM_ONLY.ven, ic: tabI('업체'), on: !TEAM && !so && !nw && cs === 'ven', dot: false });
    //  팀원·권한: 직원 화면에서 그 탭이 보이는 사람(소유자·관리자) · 관리자 화면에서는 팀이 있는 내 화면의 사람
    //  (12/21 [실] 23차 164) 관리자 묶음 줄은 지금 화면에서 엶 — 관리자 화면에서는 본문 자리 안내 한 장(그 기능은 직원 화면에 있어 [열기]로 넘어감) · 직원 화면에서는 그 자리에서
    if (memIn || (!TEAM && ca && tk)) G.adm.push({ a: TEAM ? 'data-g="t" data-k="mem"' : 'data-g="P" data-k="mem"', lab: TEAM_ADM.mem, ic: svgI('team'), on: TEAM ? !so && !nw && T.on === 'mem' : pg === 'mem', dot: false });
    //  (12/20 H65) 단지 업무 = 직원 화면 홈의 소장·관리실 화면(예전 범위 줄 '단지업무') · 기업 업무 = 소장이 본사로 보내는 것(본문 자리 안내 한 장)
    if (ca && tk) G.adm.push({ a: TEAM ? 'data-g="D"' : 'data-g="P" data-k="site"', lab: '단지 업무', ic: svgI('bld'), on: TEAM ? !so && !nw && T.on === 'home' && scOn() : pg === 'site', dot: false });
    if (ca && tk) G.adm.push({ a: 'data-g="P" data-k="atl"', lab: '팀 출결', ic: svgI('clock'), on: pg === 'atl', dot: false });   // (22d H101 ②) 관리자는 출결 보고 업무
    if (ca) G.adm.push({ a: 'data-g="P" data-k="corp"', lab: '기업 업무', ic: svgI('send'), on: pg === 'corp', dot: false });
    //  본사(예정): 관리 권한이 있는 사람 · 본사 직급이 있는 사람. 줄은 안내 한 장만 엶
    G.hq = [];
    //  (12/20 본사는 한 줄 '본사 (예정)'만 — 본체는 앱 출시 뒤 수익이 날 때, 팀 기능 보강과 함께 · 하위 줄 없음)
    G.hqOne = !!(ca || hqRole());
    //  (12/21 [실] 23차) 전화 창이 열려 있으면 '전화' 줄만 강조(뒤에 깔린 탭 줄은 끔)
    var tO = D.documentElement.hasAttribute('data-sltel') && !!D.querySelector('#ph-ov .tel-sh');
    if (tO) ['top', 'per', 'staff', 'adm', 'hq'].forEach(function (k) { (G[k] || []).forEach(function (r) { r.on = r.a === 'data-g="tel"'; }); });
    return G;
  }
  function gHead(k, lab, open, dot, tag, here) { return '<a class="sx-r sx-gh' + (here && !open ? ' sx-ghon' : '') + '" role="button" tabindex="0" data-x="' + k + '" aria-expanded="' + (open ? 'true' : 'false') + '"><span class="sx-t">' + esc(lab) + (tag ? TAG(tag) : '') + '</span>' + (dot ? DOT : '') + '<span class="sx-cv" aria-hidden="true">›</span></a>'; }
  function sideHtml(o) {
    o = o || {};
    var ls = loginSt(), fa = !!W.FacAndroid || APPH, h = '', so = setOn(), nw = !!D.getElementById('sx-news'), pgo = !!pgKind(), G = groups(o);
    //  지금 화면이 든 묶음: 그 화면에 처음 들어설 때 펼침(그 뒤 접는 것은 쓰는 사람 마음)
    var cg = ['per', 'staff', 'adm', 'hq'].filter(function (k) { return G[k].some(function (r) { return r.on; }); })[0] || '';
    LASTG = cg;   // (12/21 "기본은 접혀있어야지") 지금 화면이 든 묶음도 저절로 펼치지 않음 — 접혀 있으면 묶음 제목에 지금 화면 표시(.sx-ghon)
    if (!o.sheet) h += '<div class="sx-wb"><a href="' + esc(HOMEU) + '">AISC.company</a><button type="button" aria-label="시설ERP 홈으로">시설ERP</button></div>';
    if (ls === 'in') { var wo = who() || {}; h += '<div class="sx-ac"><span class="sx-am" title="로그인한 구글 계정">' + (esc(mask(wo.mail)).replace('@', '<wbr>@') || '로그인됨') + '</span><button type="button" data-a="out">로그아웃</button></div>'; }
    else if (ls === 'tour' || (ls === 'out' && !fa)) h += '<div class="sx-ac"><button type="button" class="p" data-a="in">로그인</button></div>';
    G.top.forEach(function (r) { h += row(r.ic, r.lab, r.a, r.on, null, r.dot); });   // 전화(맨 위 대항목)
    [['per', '개인'], ['staff', '직원(팀)'], ['adm', '관리자']].forEach(function (g) {
      var L = G[g[0]]; if (!L.length) return;
      var open = !!EXP[g[0]], rdot = L.some(function (r) { return r.dot; });
      //  점: 줄에 점이 있으면 줄에만 · 묶음이 접혀 있으면 제목에 · 관리자 화면에서 본 업무공유 새 글은 직원 제목에 한 곳만
      var hdot = (!open && rdot) || (g[0] === 'staff' && !TEAM && dotTeam());
      h += gHead(g[0], g[1], open, hdot, g[2], L.some(function (r) { return r.on; })) + '<div class="sx-sub sx-gs" data-sub="' + g[0] + '"' + (open ? '' : ' hidden') + '>' + (g[0] === 'adm' && canAdm() ? admTwo(L, pgKind()) : L.map(function (r) { return row(r.ic, r.lab, r.a, r.on, null, r.dot); }).join('')) + '</div>';
    });
    //  (12/21 "본사항목도 … 대항목으로해") 본사도 개인·직원·관리자처럼 묶음 제목 · 안 줄은 안내 한 장(본체는 앱 출시 뒤)
    if (G.hqOne) { var hqOn = pgKind() === 'hqs' || !!(W.__HM && W.__HM.cur && W.__HM.cur() === 'hq'), hqO = !!EXP.hq; h += gHead('hq', '본사 (예정)', hqO, false, '', hqOn) + '<div class="sx-sub sx-gs" data-sub="hq"' + (hqO ? '' : ' hidden') + '>' + row(svgI('brief'), '본사 홈', 'data-g="P" data-k="hqs"', hqOn || !!(W.__HM && W.__HM.cur && W.__HM.cur() === 'hq')) + '</div>'; }
    h += '<div class="sx-sep"></div>';
    h += row(svgI('gear'), '설정', 'data-g="s"', so && !nw && !pgo);
    //  (12/22 H90 "메뉴설정아래에 도움말 넣놓고 …" · "도움말안에는 예시화면시작 로그인시작 다잇으니까 설정아래에 도움말추가하는게맞고") 설정 바로 아래 '도움말'(help.html — 그 안 '시험판 시작하기'에 예시 화면·구글 로그인·로그인 없이 이 폰에)
    h += '<a class="sx-r" href="help.html" data-in="1"><span class="sx-i">' + svgI('help') + '</span><span class="sx-t">도움말</span></a>';
    h += row(svgI('news'), '업데이트 소식', 'data-a="news"', nw);
    h += gHead('more', '더보기', !!EXP.more);   // (12/21 대항목) 더보기는 개인·직원·관리자처럼 묶음 제목 — 그 아래 시설 실무·전기제국·거시경제 알림이 나란히 대항목
    //  더보기: 정보·실무 계산기·거시경제 알림은 같은 탭으로(그 쪽 맨 위 '시설ERP로 돌아가기'), 전기제국(바깥 책)·앱 안은 새 탭. 모두 진짜 링크(<a href>)
    var lk = function (lab, u, ext, ic, cls) { return '<a class="sx-r' + (cls || '') + '" href="' + esc(u) + '"' + (ext || fa ? ' target="_blank" rel="noopener noreferrer"' : ' data-in="1"') + '>' + (ic ? '<span class="sx-i">' + svgI(ic) + '</span>' : '') + '<span class="sx-t">' + esc(lab) + '</span></a>'; };
    h += '<div class="sx-sub sx-gs" data-sub="more"' + (EXP.more ? '' : ' hidden') + '>' + MORE.map(function (m) {
      if (!Array.isArray(m[3])) return lk(m[1], m[3], 0, m[2]);
      var xk = 'mo_' + m[0], op = !!EXP[xk];
      return '<a class="sx-r sx-mg" role="button" tabindex="0" data-x="' + xk + '" aria-expanded="' + (op ? 'true' : 'false') + '"><span class="sx-i">' + svgI(m[2]) + '</span><span class="sx-t">' + esc(m[1]) + '</span><span class="sx-cv" aria-hidden="true">›</span></a>' +
        '<div class="sx-sub sx-mo" data-sub="' + xk + '"' + (op ? '' : ' hidden') + '>' + m[3].map(function (c) { return lk(c[0], c[1], c[2], '', ' sx-r3'); }).join('') + '</div>';
    }).join('') + '</div>';
    return h;
  }
  //  공개 쪽 페이지(정보·계산기·거시경제 알림·업데이트 소식)로 같은 탭에서 갈 때 '앱에서 왔다' 표시 — 그 쪽 메뉴 맨 위 '시설ERP로 돌아가기'가 이 주소로 돌아옴(이 탭 기억 · 2시간)
  var APPK = 'jw:app';
  //  (12/20 H61) 예시 화면에서 더보기 줄을 누르면 넘어간 쪽 [←]가 메인으로 가던 것: 이 화면 문서는 referrer 를 보내지 않아(no-referrer) 넘어간 쪽의 [←]가 메인(?home=1)으로 가던 것 →
  //  넘어갈 쪽 주소를 nav.js 와 같은 꼴로 'jw:from' 에 남겨 그 쪽 [←]가 브라우저 뒤로(이 화면 · 예시 화면이면 예시 화면 그대로)로 돌아오게 함
  function jwKey(u) { try { var x = new URL(u, location.href); return x.origin + x.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/') + x.search; } catch (e) { return ''; } }
  function markApp(href) { try { W.sessionStorage.setItem(APPK, JSON.stringify({ u: location.pathname, at: Date.now() })); W.sessionStorage.setItem('sl:fromapp', '1'); if (href) W.sessionStorage.setItem('jw:from', JSON.stringify({ to: jwKey(href), at: Date.now() })); } catch (e) {} }
  function sideClick(e) {
    var lk = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (lk && !lk.closest('.sx-wb')) { if (lk.hasAttribute('data-in')) markApp(lk.href); return; }   // 더보기 링크는 그대로 열림(진짜 링크)
    var t = e.target && e.target.closest ? e.target.closest('[data-a],[data-x],[data-g],.sx-wb button') : null; if (!t) return;
    if (t.tagName === 'A' && t.hasAttribute('href')) return;
    e.preventDefault();
    var a = t.getAttribute('data-a'), x = t.getAttribute('data-x'), g = t.getAttribute('data-g'), k = t.getAttribute('data-k') || '';
    if (x) { EXP[x] = !EXP[x]; expSave(); t.setAttribute('aria-expanded', EXP[x] ? 'true' : 'false'); var sb = t.parentNode.querySelector('[data-sub="' + x + '"]'); if (sb) sb.hidden = !EXP[x]; SIDE_SIG = ''; return; }   // 펼치기만 — 화면은 그대로
    if (a === 'news') { if (D.getElementById('sx-news')) newsClose(); else newsOpen(); return; }
    newsClose(); GO_AT = 0; if (g !== 'P') pgClose(1); if (g && g !== 'D') scOff();   // (H65) 다른 줄을 누르면 안내 한 장·단지 업무 표시도 그만 · 누르면 업데이트 소식은 닫히고 그 화면으로 · 넘어간 뒤 되돌리기(goAgain)도 그만
    if (t.matches('.sx-wb button')) { goHomeApp(); return; }
    if (a === 'acc') { try { if (W.__HM && typeof W.__HM.acc === 'function') W.__HM.acc(); } catch (e) {} return; }   // (22f H155) 메뉴 '내 계정'
    if (a === 'fa') { try { if (W.__HM && typeof W.__HM.fa === 'function') W.__HM.fa(); } catch (e) {} return; }   // (22f) 메뉴 '전체 기능 찾기'
    if (a === 'in') { doLogin(); return; }
    if (a === 'out') { doLogout(); return; }
    if (t.hasAttribute('data-side')) { sideGo(t); return; }   // (22d H121) 다른 쪽(팀 관리자 ⇄ 개인 계정 관리자) 줄
    if (g === 'P' && t.getAttribute('data-k') === 'hqs' && W.__HM && typeof W.__HM.go === 'function' && W.__HM.go('hq')) { sideSoon(); return; }   // (22f) 본사 줄 = 새 본사 홈(둘러보기 예시 · 로그인 준비 중)
    if (g === 'H' && W.__HM && typeof W.__HM.go === 'function' && W.__HM.go('adm')) { sideSoon(); return; }   // (22f) 관리자 홈 줄 = 새 관리자 홈
    if (g) ssS('sl:hmk', null);
    if (g) { var h0 = ssG(HMK); ssS(HMK, g === 'H' ? Date.now() : null); if (h0 && g !== 'H') sideSoon(); }   // '관리자 홈'으로 들어온 것만 기억 — 다른 줄을 누르면 지우고 다시 그림(같은 화면인 '오늘'로 바꿔 눌러도 표시가 옮겨 가게)
    if (g === 'H') { goAdm('home'); sideSoon(); return; }
    if (g === 'D') { scGo(); return; }
    if (g === 'P') { pgOpen(k); return; }
    if (g === 'S') { tbGo(k); return; }
    if (g === 'Y') { syGo(); return; }
    if (g === 'R') { rpGo(); return; }
    if (g === 'Q') { try { W.sessionStorage.setItem('sl:pggo', JSON.stringify({ k: k, t: Date.now() })); } catch (e) {} toast('직원 화면으로 넘어가서 열어요'); goTeam('home'); return; }
    if (g === 'W') { try { if (D.getElementById('p-wp') && typeof W.tab === 'function') W.tab('wp'); else if (TEAM) goTeam('wp'); else if (typeof W.openTeamGo === 'function') W.openTeamGo('wp'); else toast('작업허가 화면을 열지 못했어요. 잠시 뒤 다시 눌러 주세요.'); } catch (e) {} return; }
    if (g === 'F') { try { if (typeof W.feeOpen === 'function') W.feeOpen(); else toast('관리비·퇴거를 열지 못했어요. 잠시 뒤 다시 눌러 주세요.'); } catch (e) {} return; }
    if (g === 'a') { if (TEAM) goAdm(k); else if (typeof W.show === 'function') W.show(k); return; }
    if (g === 't') { goTeam(k); return; }
    if (g === 'A') { if (TEAM) goAdm(''); return; }
    if (g === 'T') { if (!TEAM) goTeam(''); return; }
    if (g === 'tel') { telGo(); return; }
    if (g === 's') { if (TEAM) goSet(); else if (typeof W.show === 'function') W.show('ctl'); }
  }
  //  (21q) 설정 › 현장 설정의 표 하나를 바로 엶: 설정 화면으로 가서 그 표 단추가 생길 때까지(서버 답 뒤) 0.5초마다 찾고, 접힌 묶음은 펴고 누른 뒤 그 자리로
  //  (21s) 파트별 업무보고: 직원 화면에 있으면 바로 열고, 관리자 화면이면 직원 화면으로 넘어간 뒤 이 탭에서 한 번 엶
  function rpGo() {
    if (typeof W.rpOpen === 'function' && D.getElementById('p-talk')) { try { W.rpOpen(); } catch (e) {} return; }
    try { W.sessionStorage.setItem('sl:rpgo', String(Date.now())); } catch (e) {}
    toast('직원 화면으로 넘어가서 파트별 업무보고를 열어요'); goTeam('home');
  }
  (function rpAfter(n) { setTimeout(function () { var f = 0; try { f = +W.sessionStorage.getItem('sl:rpgo') || 0; } catch (e) {} if (!f) return; if (Date.now() - f > 120000) { try { W.sessionStorage.removeItem('sl:rpgo'); } catch (e) {} return; } if (typeof W.rpOpen === 'function' && D.getElementById('p-talk')) { try { W.sessionStorage.removeItem('sl:rpgo'); W.rpOpen(); } catch (e) {} return; } if (n < 60) rpAfter(n + 1); }, 1000); })(0);
  //  (21u) 관리자 화면에서 고른 직원 쪽 한 장(관리실 톡창·내 법정 업무)을 직원 화면이 뜬 뒤 한 번 엶(2분 안) · (21z) 0.2초 간격으로 봐서 화면이 뜨자마자 엶(최대 기다림 60초는 그대로)
  (function pgAfter(n) { setTimeout(function () { var o = null; try { o = JSON.parse(W.sessionStorage.getItem('sl:pggo') || 'null'); } catch (e) {} if (!o || !o.k) return; if (Date.now() - (+o.t || 0) > 120000) { try { W.sessionStorage.removeItem('sl:pggo'); } catch (e) {} return; } if (TEAM && D.getElementById('p-home')) { try { W.sessionStorage.removeItem('sl:pggo'); pgOpen(o.k); } catch (e) {} return; } if (n < 300) pgAfter(n + 1); }, 200); })(0);
  var TBGO = 0;
  //  (21x) 구독 AI 활용(동기화) — 가장 중요한 기능. 예시·폰 안 모드·직원 화면 어디서나 같은 안내를 이 창으로(sx.js 는 모든 앱 화면에 실림)
  //  로그인한 현장이면 [자동 백업 설정 열기]로 설정의 자동 백업 카드(드라이브에 보이게)까지 데려감
  var SYF = '시설ERP AI 자료', SYB = '시설ERP 백업';
  var SYQ = ['내 구글 드라이브의 「' + SYF + '」 폴더에 있는 \'시설ERP 현장 파악 인수인계\' 파일과 최근 \'시설ERP 일지\' 파일들을 읽고, 미결 업무·반복 민원·다가오는 법정 기한·점검 지적 사항을 정리해서 지금 먼저 챙길 것 다섯 가지와 까닭을 알려 줘. 자료에 없는 것은 지어내지 말고 없다고 해 줘. 가려 둔 이름·전화번호는 짐작해서 채우지 마.',
    '내 구글 드라이브의 「' + SYF + '」 폴더에서 가장 새 날짜의 \'시설ERP 일지\' 파일을 읽고 관리소장에게 올릴 일일 보고를 써 줘 — 한 일 · 진행 중 · 내일 할 일 · 특이사항 · 보고할 숫자. 자료에 없는 내용은 넣지 마.'];
  function syHtml() {
    var QB = 'border:1px solid var(--ln,#d1d5db);border-radius:12px;padding:10px;white-space:pre-wrap;line-height:1.5;font-size:14px;margin-top:4px';
    var bt = 'min-height:44px;padding:0 16px;border-radius:12px;border:1px solid var(--pri,#0F766E);background:transparent;color:var(--pri,#0F766E);font:inherit;font-weight:600;cursor:pointer;margin:6px 0 0';
    var q = function (k, t) { return '<div style="margin:10px 0 0"><b>' + t + '</b></div><div style="' + QB + '">' + esc(SYQ[k]) + '</div><button type="button" style="' + bt + '" data-syc="' + k + '">복사</button>'; };
    var inn = loginSt() === 'in';
    return '<div style="line-height:1.6;padding:4px 2px 12px">' +
      '<div>구독하면 기록이 내 구글 드라이브 「' + SYF + '」 폴더로 저절로 동기화돼요. 지금 쓰는 AI 앱(제미나이·ChatGPT·Claude 등)이 그 폴더를 매일 읽고 진단·보고해 줘요. API 키가 필요 없어요.</div>' +
      '<div style="margin-top:10px"><b>1단계 — 자료를 드라이브에 보이게(동기화)</b></div>' +
      '<div>설정 › 자동 백업에서 \'드라이브에 보이게\'를 켜요. 구독 중이거나 무료 기간이면 「' + SYF + '」 폴더에 그날 업무일지(최근 31일)·현장 파악 인수인계(하루 한 번)·AI 안내 파일이 생기고, 기록을 저장할 때마다 새로 써져요. 무료(무료 기간이 끝난 뒤)는 [지금 백업]으로 「' + SYB + '」 폴더에 사본만 가요.</div>' +
      (inn ? '<button type="button" style="' + bt + '" data-sys="1">자동 백업 설정 열기</button>' : '<div class="mt" style="margin-top:4px">' + (tourNow() ? '둘러보기(예시)에서는 안내만 보여요. 내 현장으로 시작하면 켤 수 있어요.' : '로그인한 뒤 켤 수 있어요.') + '</div>') +
      '<div style="margin-top:10px"><b>2단계 — AI 앱에서 드라이브 연결 켜기</b></div>' +
      '<div>쓰는 AI 앱 설정에서 구글 드라이브 연결을 켜고, 폴더를 고를 수 있으면 「' + SYF + '」만 골라요. 「' + SYB + '」는 가리지 않은 전체 사본이라 연결하지 않아요. 메뉴 이름과 되는 요금제는 앱마다 달라요.</div>' +
      '<div style="margin-top:10px"><b>3단계 — 그대로 붙여 넣을 질문</b></div>' + q(0, 'AI 진단') + q(1, '매일 보고') +
      '<div class="mt" style="margin-top:8px">AI 앱에 예약(정기 작업) 기능이 있으면 \'매일 보고\'를 매일 아침에 걸어 둘 수 있어요.</div>' +
      '<div class="mt" style="margin-top:8px">개인정보: 「' + SYF + '」의 일지는 전화번호·메일·차 번호를 가리고 이름은 일부만 가려요. 회사 규칙상 외부 AI 에 넣어도 되는지 먼저 확인하세요.</div></div>';
  }
  //  (21x 빠진 것 5) 홈 '📄 법정 서류 받기' 단추 — 새 웹 묶음에만 있어 예시·폰 안 모드 홈에 없었음 → 같은 id 로 여기서도(겹치지 않음)
  //  (21x 빠진 것 5 · 21y 크롬 49차) 홈 '📄 법정 서류 받기' 단추 — 다섯 화면 모두 홈 맨 위(관리자 홈 상자가 있으면 그 바로 아래). 다른 코드가 위에 끼우면 다시 올림(서로 밀기 막으려고 8번까지)
  var LLM = 0;
  function lawLink2() {
    var h = D.getElementById('p-home'); if (!h) return;
    var a = D.getElementById('cd-lawdocs');
    if (!a) {
      a = D.createElement('a'); a.id = 'cd-lawdocs'; a.href = '/docs/'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '📄 법정 서류 받기 (최신 서식)';
      a.style.cssText = 'display:inline-block;margin:6px 0 4px;padding:6px 12px;border:1px solid var(--pri,#0F766E);border-radius:999px;color:var(--pri,#0F766E);font-size:14px;font-weight:600;text-decoration:none';
      if (!D.getElementById('cd-lawdocs-st')) { var st = D.createElement('style'); st.id = 'cd-lawdocs-st'; st.textContent = '#cd-lawdocs{display:inline-block}'; (D.head || D.documentElement).appendChild(st); }
    }
    var ah = h.querySelector(':scope > #sx-ahm'), want = ah ? ah.nextSibling : h.firstChild;
    if (ah) { if (a.parentNode) a.parentNode.removeChild(a); return; }   // 관리자 홈 상자 안에 같은 단추가 있음
    var ok = a.parentNode === h && (h.firstElementChild === a || (a.previousElementSibling && /sx-ahm|sx-tb|cd-tour|sl-tour/.test(a.previousElementSibling.id || '') ));
    if (!ok && (a.parentNode !== h || LLM < 8)) { if (a.parentNode === h) LLM++; h.insertBefore(a, want); }
  }
  function syClose() { var o = D.getElementById('sx-sy'); if (o) o.remove(); }
  function syGo() {
    try { if (D.getElementById('sx-sh')) sheetClose(); } catch (e) {}
    syClose();
    var ov = D.createElement('div'); ov.id = 'sx-sy'; ov.className = 'sx-sy'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '구독 AI 활용(동기화)');
    ov.innerHTML = '<div class="sx-shb" data-sclose="1" style="position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:2147483000"></div><div class="sx-shp" style="position:fixed;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:var(--card,#fff);color:var(--tx,#111827);border-radius:16px 16px 0 0;padding:12px 16px;z-index:2147483001;max-width:720px;margin:0 auto"><div class="sx-shh" style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>구독 AI 활용(동기화)</b><button type="button" class="sx-shx" data-sclose="1" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--ln,#d1d5db);background:transparent;color:inherit;font:inherit">닫기</button></div>' + syHtml() + '</div>';
    D.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-sclose],[data-syc],[data-sys]') : null; if (!t) return;
      if (t.hasAttribute('data-sclose')) { syClose(); return; }
      if (t.hasAttribute('data-syc')) { var x = SYQ[+t.getAttribute('data-syc')] || ''; try { W.navigator.clipboard.writeText(x).then(function () { t.textContent = '복사했어요'; toast('복사했어요'); }, function () { t.textContent = '길게 눌러 복사해 주세요'; }); } catch (e2) { t.textContent = '길게 눌러 복사해 주세요'; } return; }
      if (t.hasAttribute('data-sys')) { syClose(); syBk(); }
    });
    try { ov.querySelector('.sx-shx').focus(); } catch (e) {}
  }
  function syBk() {   // 설정의 자동 백업 카드(로그인한 새 웹) — 없으면 설정 맨 위 안내 묶음
    var t0 = Date.now(); try { goSet(); } catch (e) {}
    (function look() {
      var c = D.getElementById('bk-w') || D.getElementById('bk-w0') || D.getElementById('eng-sync'), d = D.getElementById('bk-sync');
      if (c && c.offsetParent !== null) { if (d) d.open = true; var sc = function () { try { var hd = D.querySelector('header,.hd,#hd,.sx-hb'), hh = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0; W.scrollTo({ top: Math.max(0, (W.scrollY || 0) + c.getBoundingClientRect().top - hh - 12), behavior: 'smooth' }); } catch (e) { try { c.scrollIntoView({ block: 'start' }); } catch (e2) {} } }; sc(); setTimeout(sc, 600); return; }
      if (Date.now() - t0 > 8000) { toast('설정 › 자동 백업에서 \'드라이브에 보이게\'를 켜요.'); return; }
      setTimeout(look, 250);
    })();
  }
  //  직원 화면 설정(엔진에 내 AI 비서가 없음): 설정 맨 위 근처에 '구독 AI 활용(동기화)' 묶음 — 자동 백업 카드·앱 본체 안내가 없을 때만
  function syCard() {
    var s = D.getElementById('p-set'); if (!s || D.getElementById('sx-sync') || D.getElementById('eng-sync') || D.getElementById('bk-w') || D.getElementById('bk-w0')) return;
    var w = D.createElement('div'); w.id = 'sx-sync';
    w.innerHTML = '<h2 style="margin-top:6px">구독 AI 활용(동기화)</h2><div class="sx-syc" style="background:var(--card,#fff);border-radius:16px;padding:12px;margin:8px 0;line-height:1.6"><div>구독하면 기록이 내 구글 드라이브로 저절로 동기화돼서, 쓰고 있는 AI 앱(제미나이·ChatGPT·Claude 등)이 매일 읽고 진단·보고해 줘요. API 키가 필요 없어요.</div><button type="button" class="m" style="margin-top:8px;width:100%" data-g="Y">쓰는 법 보기</button></div>';
    w.querySelector('[data-g="Y"]').onclick = function () { syGo(); };
    var tm = s.querySelector(':scope > #cd-team-w'); s.insertBefore(w, tm ? tm.nextSibling : s.firstChild);
  }
  function tbGo(name) {
    var me = ++TBGO, t0 = Date.now();
    try { if (TEAM) goSet(); else if (typeof W.show === 'function') W.show('ctl'); } catch (e) {}
    toast(name + ' 표를 여는 중이에요');
    (function look() {
      if (me !== TBGO) return;
      var b = [].filter.call(D.querySelectorAll('.cd-set-tb'), function (x) { return x.getAttribute('data-t') === name; })[0];
      if (b) { var p = b.parentNode; while (p && p !== D.body) { if (p.tagName === 'DETAILS') p.open = true; if (p.hidden) p.hidden = false; p = p.parentNode; } try { b.click(); } catch (e) {} var tn = 0, sc = function () { var x = D.getElementById('cd-set-tab') || b; try { var hd = D.querySelector('header,.hd,#hd,.sx-hb'), hh = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0; W.scrollTo({ top: Math.max(0, (W.scrollY || 0) + x.getBoundingClientRect().top - hh - 12), behavior: 'smooth' }); } catch (e) { try { x.scrollIntoView({ block: 'start' }); } catch (e2) {} } }; (function wt() { var bx = D.getElementById('cd-set-tab'); if ((!bx || !bx.querySelector('table')) && ++tn < 24) { setTimeout(wt, 250); return; } sc(); setTimeout(sc, 700); setTimeout(sc, 1600); })();   /* (21x 47차 다섯 번 중 한 번 아래에 걸림 → 한 번 더) (21w [실] 46차) PC 첫 열기에 표가 다 뜨기 전에 내려 제목이 아래에 걸림 → 표가 뜬 뒤 내리고 한 번 더 맞춤 */   /* (21v [실] 45차) 머리줄 밑에 가려지지 않게 머리줄 높이만큼 덜 내림 */ return; }
      if (Date.now() - t0 > 2500 && tourNow()) { toast('예시 화면에는 ' + name + ' 표 예시가 없어요 · 시작하면 설정의 표 목록에서 열려요', 5000); return; }   // (12/24 방문자 둘러보기) 예시에는 표 목록이 없어 30초 기다리던 것
      if (Date.now() - t0 > 30000) { toast('설정 › 현장 설정의 표 목록에서 ' + name + '을 눌러 주세요.'); return; }
      setTimeout(look, 500);
    })();
  }
  var SIDE_SIG = '';
  function sideDraw() {
    var sd = D.getElementById('sx-side'); if (!sd) return;
    var h = sideHtml(); if (h === SIDE_SIG) return;   // 바뀐 것이 없으면 다시 그리지 않음(키보드 초점 그대로)
    var ae = D.activeElement, fk = ae && sd.contains(ae) ? (ae.getAttribute('data-g') || '') + '|' + (ae.getAttribute('data-k') || '') + '|' + (ae.getAttribute('data-x') || '') + '|' + (ae.getAttribute('data-a') || '') : null;
    SIDE_SIG = h; sd.innerHTML = h;
    if (fk) { var c = [].filter.call(sd.querySelectorAll('[data-g],[data-x],[data-a]'), function (y) { return (y.getAttribute('data-g') || '') + '|' + (y.getAttribute('data-k') || '') + '|' + (y.getAttribute('data-x') || '') + '|' + (y.getAttribute('data-a') || '') === fk; })[0]; if (c) try { c.focus(); } catch (e) {} }
    if (loginSt() === 'in' && W.__CDP && typeof W.__CDP.mail === 'function' && !(who() || {}).mail && !sideDraw.m) { sideDraw.m = 1; try { W.__CDP.mail().then(function () { sideDraw(); }, function () {}); } catch (e) {} }   // 메일을 아직 몰랐으면 한 번 물어 와서 다시 그림
  }
  var SQ = 0;
  function sideSoon() { if (SQ) return; SQ = 1; setTimeout(function () { SQ = 0; sideDraw(); phDraw(); try { ahmSync(); titleFix(); symLab(); } catch (e) {} try { syCard(); lawLink2(); } catch (e) {} }, 50); }
  //  넓은 폭일 때만 메뉴를 넣음 · 좁아지면 뺌
  function wideExtra(bar) {
    var on = wideMq(), sd = D.getElementById('sx-side');
    phSet(!on && !!W.matchMedia);   // 폰 폭: 아래 탭 줄 · 더보기 창 · [+ 기록]
    if (!on) { if (sd) sd.remove(); SIDE_SIG = ''; return; }
    if (!sd) {
      sd = D.createElement('aside'); sd.id = 'sx-side'; sd.setAttribute('aria-label', '메뉴'); SIDE_SIG = '';
      sd.addEventListener('click', sideClick);
      sd.addEventListener('keydown', function (e) { var a = e.target; if ((e.key === 'Enter' || e.key === ' ') && a && a.tagName === 'A' && !a.hasAttribute('href')) { e.preventDefault(); a.click(); } });
      D.body.appendChild(sd);
    }
    sideDraw();
  }
  function wideSet() {
    if (!WIDE_ON || !D.body) return false;
    var bar = wideBar(); if (!bar) return false;
    var H = D.documentElement;
    if (!D.getElementById('cd-wide-css')) { var st = D.createElement('style'); st.id = 'cd-wide-css'; st.textContent = WIDE_CSS; (D.head || H).appendChild(st); }
    H.classList.add('wide');
    wideExtra(bar);
    if (!bar.el.__cdw) {
      bar.el.__cdw = 1;
      //  지금 화면 표시·탭 이름·숨긴 탭이 바뀌면(화면 코드가 탭 줄·화면 칸을 고침) 메뉴를 다시 그림
      try { if (W.MutationObserver) { var mo = new MutationObserver(sideSoon); mo.observe(bar.el, { attributes: true, childList: true, subtree: true, characterData: true }); [].forEach.call(D.querySelectorAll('main > section'), function (p) { mo.observe(p, { attributes: true, attributeFilter: ['class'] }); }); } } catch (e) {}
      try { var mq = W.matchMedia(WIDE_MQ), ch = function () { var b = wideBar(); if (b) wideExtra(b); }; if (mq.addEventListener) mq.addEventListener('change', ch); else if (mq.addListener) mq.addListener(ch); } catch (e) {}
      setTimeout(sideSoon, 1500); setTimeout(sideSoon, 4000); setTimeout(sideSoon, 8000);   // 둘러보기 띠·로그인 상태가 늦게 서는 것
    }
    return true;
  }
  function wideBoot() { if (!WIDE_ON) return; var n = 0, tick = function () { if (wideSet()) return; if (++n < 40) setTimeout(tick, 250); }; if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else tick(); }
  try { wideBoot(); } catch (e) {}
  try { W.addEventListener('sl:tel', function () { SIDE_SIG = ''; sideSoon(); }); } catch (e) {}   // (12/20 판 y) 전화 목록 조각이 늦게 서면 메뉴를 다시 그림
  // ----- (12/20 H40 ⑤) 폰 폭(1024px 미만): 두 화면이 같은 아래 탭 줄 다섯 칸 · 더보기(≡) 창 · [+ 기록] 둥근 단추
  //  아래 탭: 관리 권한이 있으면 관리자 탭 앞 셋(현장이 꺼 둔 탭은 빠지고 다음 탭이 채움) + 업무공유 + 더보기 · 없으면 직원 화면 탭 앞 넷 + 더보기
  //  더보기 창은 넓은 화면 왼쪽 메뉴와 같은 함수(sideHtml)로 그림 — 아래 탭에 이미 나온 관리자 탭만 뺌. 관리자 화면의 원래 아래 탭 줄은 폰 폭에서 가리기만 함(지우지 않음)
  //  넓은 폭·matchMedia 가 없는 곳에서는 하나도 안 붙음
  var PH = false, PH_SIG = '', BT_H = 58;
  var PH_CSS = '#sx-bt,#sx-bt-sp,#sx-fab{display:none}' +   /* (12/21 아래 탭 대항목) 폰에서도 머리줄 [기록] 단추를 보임 — 아래 탭은 대항목만 */
    '@media (max-width:1023.98px){' +
    'html.sxph body>nav{display:none!important}' +
    'html.sxph #sx-bt{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:8;height:' + BT_H + 'px;box-sizing:content-box;padding:0 0 env(safe-area-inset-bottom);margin-bottom:var(--sl-dh,0px);background:var(--card,#fff);border-top:1px solid var(--ln,#e5e7eb)}html:has(#sx-pg) #sx-bt,html:has(#sx-news) #sx-bt{z-index:31}' +
    //  (12/21 "대항목으로 바꿔") 예시 화면 띠가 아래 탭줄 바로 밑에 붙어 탭줄이 두 줄처럼 보이던 것 →
    //   폰: 탭줄은 맨 아래 그대로 · 띠는 탭줄 위에 떠 있는 밝은 알약(둘러보기 · 나가기 · 시작하기)으로 모양·색을 구분 · 화면 전환(직원/개인 화면)은 띠에서 빼고 메뉴 대항목(개인·직원·관리자)과 머리줄 단추로만
    '#sl-demo .v{display:none!important}' +
    'html.sxph #sx-bt{margin-bottom:0!important}' +
    'html.sxph{--sl-dh:0px!important}html.sxph #sl-demo{position:static!important;left:auto!important;right:auto!important;bottom:auto!important;transform:none;display:flex;height:44px!important;width:max-content;max-width:calc(100% - 24px);margin:10px auto 6px;padding:0 4px 0 14px!important;border:1px solid #fcd34d;border-radius:22px;background:#fffbeb!important;color:#78350f!important;box-shadow:none;font-size:13.5px!important}' +   /* (12/21 "광고 사이에 시작하기를 둬서 광고가 붕 떠 있어") 알약은 본문 맨 위(광고·탭줄에서 떨어짐) — 광고는 탭줄 바로 위 */
    'html.sxph #sl-demo .l{display:none!important}html.sxph #sl-demo button{min-height:36px!important;color:#92400e!important}html.sxph #sl-demo button.p{background:#0f766e!important;color:#fff!important}' +
    '@media (prefers-color-scheme:dark){html.sxph #sl-demo{background:#3a2a05!important;color:#fde68a!important;border-color:#5a4210}html.sxph #sl-demo button{color:#fcd34d!important}}' +
    'html.sxph #sx-bt .sx-b{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:0 2px;font-size:11.5px;line-height:14px;color:var(--mu,#6B7280)!important;text-decoration:none!important;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}' +
    'html.sxph #sx-bt .sx-b.on{color:var(--c-pri-tx,#0F766E)!important;font-weight:700}' +
    /* (22f 고칠 것 2) 가운데 [적기] 동그라미가 위로 18px 솟아 광고 띠(#adbar z 7)에 위가 가려졌음 → 아래 탭을 광고 띠 위로(창들은 40 이상) */
    'html.sxph #sx-bt .sx-b.sx-bc{color:var(--c-pri-tx,#0F766E)!important;font-weight:700}html.sxph #sx-bt .sx-bc .sx-bi{width:46px;height:46px;margin-top:-18px;border-radius:50%;background:var(--c-pri,#0F766E);color:#fff;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(15,118,110,.35)}html.sxph #sx-bt .sx-bc .sx-bi svg{width:26px;height:26px}' +   /* (22f) 가운데 [적기] */
    'html.sxph #sx-bt .sx-b:focus-visible{outline:2px solid var(--c-pri,#0F766E);outline-offset:-3px}' +
    'html.sxph #sx-bt .sx-bi{position:relative;display:inline-flex}html.sxph #sx-bt .sx-bi svg{width:22px;height:22px}' +
    'html.sxph #sx-bt .sx-bi .sx-dot{position:absolute;top:-2px;right:-7px;margin:0;box-shadow:0 0 0 2px var(--card,#fff)}' +
    'html.sxph #sx-bt .sx-bl{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    'html.sxph #sx-bt-sp{display:block;height:calc(' + BT_H + 'px + env(safe-area-inset-bottom))}' +
    'html.sxph.sxtm #adbar{bottom:calc(' + BT_H + 'px + env(safe-area-inset-bottom))!important;height:44px!important;padding-bottom:0!important}' +
    'html.sxph.sxtm .comp{bottom:calc(' + BT_H + 'px + env(safe-area-inset-bottom))!important;padding-bottom:8px!important}' +
    'html.sxph.sxtm body.ads .comp{bottom:calc(' + (BT_H + 44) + 'px + env(safe-area-inset-bottom))!important}' +
    'html.sxph.sxtm #toast{bottom:calc(' + (BT_H + 84) + 'px + env(safe-area-inset-bottom))!important}' +
    'html.sxph.sxtm body.ads #toast{bottom:calc(' + (BT_H + 128) + 'px + env(safe-area-inset-bottom))!important}' +
    'html.sxph #sx-fab.on{display:inline-flex;align-items:center;gap:6px;position:fixed;right:16px;bottom:calc(' + (BT_H + 14) + 'px + env(safe-area-inset-bottom) + var(--sl-dh,0px));z-index:4;height:52px;padding:0 18px 0 14px;border:0;border-radius:26px;background:var(--c-pri,#0F766E);color:#fff;font:inherit;font-size:15px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.22);cursor:pointer}' +
    'html.sxph body.ads #sx-fab.on{bottom:calc(' + (BT_H + 64) + 'px + env(safe-area-inset-bottom) + var(--sl-dh,0px))}' +
    'html.sxph #sx-fab svg{width:20px;height:20px}' +
    '}' +
    '#sx-sh{position:fixed;left:0;right:0;top:0;bottom:0;z-index:40;display:flex;flex-direction:column;justify-content:flex-end}' +
    '#sx-sh .sx-shb{position:absolute;left:0;right:0;top:0;bottom:0;background:rgba(15,23,42,.45)}' +
    '#sx-sh .sx-shp{position:relative;max-height:70vh;display:flex;flex-direction:column;box-sizing:border-box;background:var(--card,#fff);color:var(--tx,#111827);border-radius:16px 16px 0 0;padding:0 8px calc(8px + env(safe-area-inset-bottom));box-shadow:0 -6px 24px rgba(0,0,0,.18)}' +
    '#sx-sh .sx-shh{display:flex;align-items:center;justify-content:space-between;padding:6px 6px 4px 12px;font-size:16px}' +
    '#sx-sh .sx-shx{min-height:44px;min-width:60px;width:auto;margin:0;border:0;background:none;font:inherit;font-size:15px;font-weight:600;color:var(--c-pri-tx,#0F766E);cursor:pointer}' +
    '#sx-sh .sx-shl{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding-bottom:4px}' +
    '#sx-sh .sx-r{display:flex;align-items:center;gap:10px;box-sizing:border-box;min-height:48px;padding:0 12px;margin:1px 0;border-radius:10px;font-size:16px;line-height:22px;color:var(--tx,#111827)!important;text-decoration:none!important;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#sx-sh .sx-r .sx-i{display:inline-flex;flex:0 0 26px;justify-content:center}#sx-sh .sx-r svg{width:20px;height:20px}' +
    '#sx-sh .sx-r .sx-t{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#sx-sh .sx-r .sx-cv{flex:none;color:var(--mu,#6B7280);transition:transform .15s}#sx-sh .sx-r[aria-expanded="true"] .sx-cv{transform:rotate(90deg)}' +
    '#sx-sh .sx-sub .sx-r{padding-left:30px;font-size:15px}' +
    '#sx-sh .sx-mo .sx-r3{padding-left:60px;font-size:15px}' +   /* (H61) 더보기 중분류 */
    '#sx-sh .sx-r.on{background:var(--c-pri-soft,rgba(15,118,110,.08));color:var(--c-pri-tx,#0F766E)!important;font-weight:700}' +
    /* (22e 12/23 '새 홈처럼') 목록 창도 새 팀 홈 타일과 같은 말씨·간격: 그림 초록 22px · 글자 굵게 · 줄 높이 52px */
    '#sx-sh .sx-r{min-height:52px;font-weight:600;gap:12px}#sx-sh .sx-r .sx-i{color:var(--c-pri,#0F766E);flex-basis:28px}#sx-sh .sx-r svg{width:22px;height:22px}#sx-sh .sx-gh{font-size:15px;font-weight:700;letter-spacing:0}' +
    '#sx-sh .sx-r:focus-visible{outline:2px solid var(--c-pri,#0F766E);outline-offset:-2px}' +
    '#sx-sh .sx-shx:focus:not(:focus-visible),#sx-sh .sx-r:focus:not(:focus-visible){outline:none!important;box-shadow:none!important}' +   /* (22f) 손가락으로 열면 [닫기] 테두리 없음, 키보드로 갈 때만 */
    '#sx-sh .sx-sep{height:1px;margin:6px;background:var(--ln,#e5e7eb)}' +
    '#sx-sh .sx-gh{min-height:40px;margin-top:4px;font-size:13px;font-weight:800;letter-spacing:.3px;color:var(--mu,#6B7280)!important}#sx-sh .sx-gs .sx-r{padding-left:12px;font-size:16px}#sx-sh .sx-gh.sx-ghon{color:var(--c-pri-tx,#0F766E)!important}#sx-sh .sx-gs{margin:0 0 4px 14px;padding-left:4px;border-left:2px solid var(--ln,#e5e7eb)}#sx-sh .sx-gs .sx-r{padding-left:8px}#sx-sh .sx-gs .sx-mo{margin:0 0 2px 22px;padding-left:4px;border-left:2px solid var(--ln,#e5e7eb)}#sx-sh .sx-gs .sx-mo .sx-r3{padding-left:8px}#sx-sh .sx-r .sx-t{white-space:normal;word-break:keep-all}' +
    '#sx-sh .sx-ac{display:flex;align-items:center;gap:8px;margin:0 0 4px;padding:6px 12px;font-size:13px;color:var(--mu,#6B7280)}#sx-sh .sx-ac .sx-am{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#sx-sh .sx-ac button{flex:none;min-height:44px;width:auto;margin:0;padding:0 14px;border:1px solid var(--ln,#d1d5db);border-radius:10px;background:none;font:inherit;font-size:14px;font-weight:600;color:var(--tx,#111827);cursor:pointer}#sx-sh .sx-ac button.p{width:100%;border-color:var(--c-pri,#0F766E);color:var(--c-pri-tx,#0F766E)}' +
    '@media print{#sx-bt,#sx-bt-sp,#sx-fab,#sx-sh{display:none!important}}';
  //  (12/21 "똑같잖아 아래항목" · H72) 폰 아래 탭 = 대항목: 전화 · 개인 · 직원(팀) · 관리자 · 본사 + 메뉴(설정·업데이트 소식·더보기·로그인)
  //   대항목을 누르면 그 묶음 줄만 담은 창이 아래에서 올라옴(전화는 바로 엶) · [기록]은 머리줄 단추
  var PH_G = [['per', '개인', ''], ['staff', '직원(팀)', 'team'], ['adm', '관리자', 'bld'], ['hq', '본사', 'brief']];
  //  (22f H154) 관리자 탭: 관리 권한을 아직 못 읽은 첫 몇 초에 탭이 사라졌다 생기지 않게 — 이 기기에서 전에 관리자였으면 8초 동안은 그대로 보임
  var T0 = Date.now();
  function tadmOk() { try { return !!(TEAM && W.__HM && typeof W.__HM.tadmOk === 'function' && W.__HM.tadmOk()); } catch (e) { return false; } }
  function admShow() { var c = canAdm() || tadmOk(); try { if (c) W.localStorage.setItem('sl:sxca', '1'); else if (Date.now() - T0 < 8000 && W.localStorage.getItem('sl:sxca') === '1') return true; else W.localStorage.removeItem('sl:sxca'); } catch (e) {} return c; }
  function phItems() {
    var G = groups({}), L = [];
    G.top.forEach(function (r) { L.push({ a: r.a, lab: r.lab, ic: r.ic, on: r.on, dot: r.dot }); });
    PH_G.forEach(function (g) {
      var rows = g[0] === 'hq' ? (G.hqOne ? [{ on: pgKind() === 'hqs', dot: false }] : []) : G[g[0]]; if (!rows || !rows.length) return;
      var ic = g[2] ? svgI(g[2]) : tabI('오늘');
      //  (22f H154 "맡은 칸만 보이기" · "예시화면은 전부보이게하고") 로그인한 화면: 본사 탭은 본사 기능이 나올 때까지(H67) 안 보임(메뉴 안 '본사 (예정)' 줄은 그대로) · 관리자 탭은 관리하는 사람만
      if (!tourNow() && (g[0] === 'hq' || (g[0] === 'adm' && !admShow()))) return;
      var hmk = W.__HM && typeof W.__HM.cur === 'function' ? W.__HM.cur() : '';
      var toHome = g[0] !== 'staff' ? !!hmk || !!(W.__HM && W.__HM.ok && W.__HM.ok(g[0])) : rows.some(function (r) { return /data-g="t"/.test(r.a); });   // (22e·22f) 바로 홈으로 가는 탭은 창을 띄우지 않으므로 aria-haspopup 없음
      var onx = hmk && g[0] !== 'staff' ? hmk === g[0] : hmk && g[0] === 'staff' ? false : rows.some(function (r) { return r.on; });
      L.push({ a: 'data-a="grp" data-k="' + g[0] + '"' + (toHome ? '' : ' aria-haspopup="dialog"'), lab: g[1], ic: ic, on: onx, dot: rows.some(function (r) { return r.dot; }) || (g[0] === 'staff' && !TEAM && dotTeam()) });
    });
    //  (22f H136 '아래 탭 가운데 큰 단추') 직원 화면(새 팀 홈이 있는 곳): 탭 가운데에 [적기] — 떠 있는 단추가 타일을 가리지 않게
    if ((TEAM && W.__TH && typeof W.__TH.cap === 'function') || (!TEAM && W.__HM && typeof W.__HM.cap === 'function')) L.splice(Math.floor((L.length + 1) / 2), 0, { a: 'data-a="mk" class="sx-bc"', lab: '적기', ic: svgI('plus'), on: false, dot: false, c: 1 });
    L.push({ a: 'data-a="more" aria-haspopup="dialog"', lab: '메뉴', ic: svgI('menu'), on: false, dot: false });
    return { list: L, skip: [] };
  }
  //  예시 화면 알약(#sl-demo)은 폰에서 본문 맨 위로 옮김(광고·탭줄과 떨어지게)
  function demoPlace() { var dm = D.getElementById('sl-demo'); if (!dm || !PH) return; var mn = D.querySelector('main') || D.body; if (dm.parentNode !== mn || mn.firstChild !== dm) mn.insertBefore(dm, mn.firstChild); }
  function phDraw() {
    if (!PH) return; try { demoPlace(); } catch (e) {} var bt = D.getElementById('sx-bt'); if (!bt) return;
    var h = phItems().list.map(function (x) { return '<a class="sx-b' + (x.on ? ' on' : '') + (x.c ? ' sx-bc' : '') + '" role="button" tabindex="0" ' + x.a.replace(' class="sx-bc"', '') + (x.on ? ' aria-current="page"' : '') + ' aria-label="' + esc(x.lab) + (x.dot ? ' · 안 본 것 있음' : '') + '"><span class="sx-bi">' + x.ic + (x.dot ? DOT : '') + '</span><span class="sx-bl">' + esc(x.lab) + '</span></a>'; }).join('');
    if (h !== PH_SIG) { PH_SIG = h; bt.innerHTML = h; }
    fabDraw();
  }
  function phGo(t) {
    var a = t.getAttribute('data-a'), g = t.getAttribute('data-g'), k = t.getAttribute('data-k') || '';
    if (a === 'more') { sheetOpen(); return; }
    if (a === 'grp' && k === 'staff' && staffHome()) return;   // (22e) 직원(팀) 탭 = 바로 새 팀 홈
    if (a === 'grp' && k !== 'staff') { try { if (W.__HM && typeof W.__HM.go === 'function' && W.__HM.go(k)) { newsClose(); pgClose(1); sheetClose(); sideSoon(); return; } } catch (e) {} }   // (22f H159) 개인·관리자·본사 탭도 바로 그 홈
    if (a === 'mk') { try { if (TEAM && W.__TH && typeof W.__TH.cap === 'function') { W.__TH.cap(); return; } if (!TEAM && W.__HM && typeof W.__HM.cap === 'function') { W.__HM.cap(); return; } } catch (e) {} }   // (22f H136) 아래 탭 가운데 [적기]
    if (a === 'grp') { sheetOpen(k); return; }
    if (g === 'tel') { telGo(); return; }
    if (a === 'rec') { recGo(); return; }
    newsClose(); pgClose(1); GO_AT = 0; if (g) { ssS(HMK, null); scOff(); }
    if (g === 'a') { if (TEAM) goAdm(k); else if (typeof W.show === 'function') W.show(k); }
    else if (g === 't') goTeam(k);
    else if (g === 'T') goTeam('');
    sideSoon();
  }
  //  (22e 12/23 "이건그대로인데") 아래 탭 '직원(팀)'은 목록 창 없이 바로 새 팀 홈(th.js) — 다른 화면에 있다가 눌러도 팀 홈, 이미 팀 홈이면 맨 위로.
  //   목록 창에 있던 줄은 팀 홈 '전체 기능'에 다 있음(th.js 가 staffRows 로 빠진 줄을 타일로 더함). 팀이 아직 없는 사람(업무공유 시작)은 예전처럼 목록 창
  function staffHome() {
    var G = groups({}); if (!(G.staff || []).some(function (r) { return /data-g="t"/.test(r.a); })) return false;
    if (TEAM && !W.__TH) return false;
    newsClose(); pgClose(1); GO_AT = 0; ssS(HMK, null); scOff(); try { sheetClose(); } catch (e) {}
    var hm = D.getElementById('p-home');
    if (TEAM && hm && !hm.classList.contains('hide')) { try { W.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { W.scrollTo(0, 0); } }
    else { goTeam('home'); setTimeout(function () { try { W.scrollTo(0, 0); } catch (e) {} }, 60); }
    sideSoon(); return true;
  }
  function staffRows() { var G = groups({}); return (G.staff || []).map(function (r) { return { lab: r.lab, a: r.a }; }); }
  function goRow(a) { var r = D.createElement('a'), m, re = /data-([gk])="([^"]{0,40})"/g; while ((m = re.exec(String(a || '')))) r.setAttribute('data-' + m[1], m[2]); if (!r.hasAttribute('data-g')) return; sideClick({ target: r, preventDefault: function () {} }); sideSoon(); }
  function keyAct(e) { var a = e.target; if ((e.key === 'Enter' || e.key === ' ') && a && a.tagName === 'A' && !a.hasAttribute('href')) { e.preventDefault(); a.click(); } }
  //  더보기 창: 바깥·[닫기]·Esc 로 닫힘 · 줄을 눌러 화면이 바뀌면 닫힘 · 업무공유/더보기 묶음은 그 자리에서 펼치기만
  function sheetClose() { var ov = D.getElementById('sx-sh'); if (!ov) return; ov.remove(); W.removeEventListener('keydown', sheetKey); fabDraw(); try { var m = D.querySelector('#sx-bt [data-a="more"]'); if (m) m.focus(); } catch (e) {} }
  //  대항목 창 안: 그 묶음 줄만(들여쓰기 없이 크게) · 본사는 안내 한 줄
  function grpHtml(k) { var G = groups({}); if (k === 'hq') return row(svgI('brief'), '본사 홈', 'data-g="P" data-k="hqs"', pgKind() === 'hqs' || (W.__HM && W.__HM.cur && W.__HM.cur() === 'hq')); if (k === 'adm' && canAdm()) return admTwo(G.adm || [], pgKind()); return (G[k] || []).map(function (r) { return row(r.ic, r.lab, r.a, r.on, null, r.dot); }).join(''); }
  function sheetKey(e) { if (e.key === 'Escape') sheetClose(); }
  //  (22f H155 "매뉴에 내계정 항목만들어서 구독정보나 그런잡다한거 넣자") 메뉴 맨 위: 내 계정(구독·내 팀·내 자료·로그아웃) · 전체 기능 찾기
  function accRows() { if (!(W.__HM && typeof W.__HM.acc === 'function')) return ''; return row(svgI('team'), '내 계정', 'data-a="acc"', false, W.__HM.accSub ? W.__HM.accSub() : '') + row(svgI('search'), '전체 기능 찾기', 'data-a="fa"', false) + '<div class="sx-sep"></div>'; }
  function sheetOpen(only) {
    if (D.getElementById('sx-sh')) sheetClose();
    var ov = D.createElement('div'); ov.id = 'sx-sh'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '전체 메뉴');
    var ttl = only ? ({ per: '개인', staff: '직원(팀)', adm: '관리자', hq: '본사 (예정)' })[only] || '메뉴' : '메뉴';
    ov.innerHTML = '<div class="sx-shb" data-close="1"></div><div class="sx-shp"><div class="sx-shh"><b>' + esc(ttl) + '</b><button type="button" class="sx-shx" data-close="1">닫기</button></div><div class="sx-shl">' + (only ? grpHtml(only) : accRows() + sideHtml({ sheet: 1, skip: [] })) + '</div></div>';
    if (only) ov.setAttribute('aria-label', ttl);
    D.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('[data-close]')) { e.preventDefault(); sheetClose(); return; }
      var t = e.target && e.target.closest ? e.target.closest('.sx-shl [data-a],.sx-shl [data-x],.sx-shl [data-g],.sx-shl a[href]') : null; if (!t) return;
      if (t.hasAttribute('data-x')) { sideClick(e); return; }   // 펼치기만 — 창은 그대로
      if (t.tagName === 'A' && t.hasAttribute('href')) { sideClick(e); setTimeout(sheetClose, 0); return; }   // 진짜 링크: 링크가 열린 뒤에 창을 닫음
      sideClick(e); sheetClose(); sideSoon();
    });
    ov.addEventListener('keydown', keyAct);
    W.addEventListener('keydown', sheetKey);
    fabDraw();
    try { ov.querySelector('.sx-shx').focus(); } catch (e) {}
  }
  //  [+ 기록]: 관리자 '오늘' → 지금 '업무 기록' 단추가 여는 창 · 직원 화면 홈 → 공유 탭의 글쓰기 칸으로(공유 탭에서는 글쓰기 칸이 이미 아래에 있어 안 띄움)
  function fabWhere() {
    if (!PH || D.getElementById('sx-sh') || D.getElementById('sx-news') || D.getElementById('sx-pg')) return '';
    if (!TEAM) { var h = D.getElementById('p-home'); return h && !h.classList.contains('hide') && typeof W.ajAddForm === 'function' ? 'a' : ''; }
    var th = D.getElementById('p-home'); return th && !th.classList.contains('hide') && D.getElementById('tx') && typeof W.tab === 'function' ? 't' : '';
  }
  function fabDraw() { var f = D.getElementById('sx-fab'); if (!f) return; var w = fabWhere(); f.classList.toggle('on', !!w); f.hidden = !w; }
  function fabGo() {
    var w = fabWhere();
    if (w === 'a') { try { W.ajAddForm(); } catch (e) {} return; }
    if (w === 't') { try { W.tab('talk'); } catch (e) {} setTimeout(function () { var x = D.getElementById('tx'); if (x) try { x.focus(); } catch (e) {} }, 60); }
  }
  //  [기록](폰·PC 머리줄 새로고침 옆): 관리자 화면 → '오늘'의 업무 기록 창 · 직원 화면 → 공유 탭 글쓰기 칸
  function recGo() {
    newsClose(); pgClose(1); try { sheetClose(); } catch (e) {}
    if (!TEAM && typeof W.ajAddForm === 'function') {
      var h = D.getElementById('p-home'), mv = !!(h && h.classList.contains('hide') && typeof W.show === 'function');
      if (mv) { try { W.show('home'); } catch (e) {} }
      if (!mv) { try { W.ajAddForm(); } catch (e) {} return; }
      setTimeout(function () { try { W.ajAddForm(); } catch (e) {} }, 120); return;
    }
    if (TEAM && typeof W.tab === 'function') { try { W.tab('talk'); } catch (e) {} setTimeout(function () { var x = D.getElementById('tx'); if (x) try { x.focus(); } catch (e) {} }, 60); return; }
    goTeam('talk');
  }
  function phSet(on) {
    var H = D.documentElement; on = !!on;
    if (on && !D.getElementById('sx-ph-css')) { var st = D.createElement('style'); st.id = 'sx-ph-css'; st.textContent = PH_CSS; (D.head || H).appendChild(st); }
    if (on === PH && (!on || D.getElementById('sx-bt'))) { if (on) phDraw(); return; }
    PH = on; H.classList.toggle('sxph', on); H.classList.toggle('sxtm', on && TEAM); try { updMove(); } catch (e) {}
    ['sx-bt', 'sx-bt-sp', 'sx-fab'].forEach(function (id) { var x = D.getElementById(id); if (x && !on) x.remove(); });
    if (!on) { sheetClose(); PH_SIG = ''; return; }
    if (TEAM && !D.getElementById('sx-bt-sp')) { var sp = D.createElement('div'); sp.id = 'sx-bt-sp'; sp.setAttribute('aria-hidden', 'true'); D.body.appendChild(sp); }
    var bt = D.createElement('div'); bt.id = 'sx-bt'; bt.setAttribute('role', 'navigation'); bt.setAttribute('aria-label', '아래 메뉴');
    bt.addEventListener('click', function (e) { var t = e.target && e.target.closest ? e.target.closest('[data-a],[data-g]') : null; if (!t) return; e.preventDefault(); phGo(t); });
    bt.addEventListener('keydown', keyAct);
    D.body.appendChild(bt);
    //  (12/21) 떠 있던 [기록] 단추(sx-fab)는 만들지 않음 — 아래 탭 줄 '기록' 칸으로 옮김
    PH_SIG = ''; phDraw();
  }
  W.__SX = { run: run, open: function (v) { OPEN = v !== false; run(); }, move: moveOpen, pg: function (k) { pgOpen(k); }, tl: function (t) { TL.tab = t || 'pt'; pgOpen('tlg'); }, staffRows: staffRows, goRow: goRow, groups: function () { return groups({}); }, tabs: function () { return phItems().list.map(function (x) { return x.lab; }); }, tour: function () { return tourNow(); }, canAdm: function () { return canAdm(); }, team: function () { return teamKnown(); }, adm: function (p) { goAdm(p); }, login: function () { doLogin(); }, logout: function () { doLogout(); }, pgClose: function () { pgClose(1); } };   // (22f) hm.js 가 씀   // (22e) staffRows·goRow: 새 팀 홈이 직원(팀) 목록 줄을 빠짐없이 타일로   // (22d) pg: 새 팀 홈(th.js)이 출퇴근 쪽을 엶
  // v12.62 구독 안내 · 폰 안으로 내려받기 · 무료 공공정보 칸 (sub.js)
  if (SL.F && SL.F.sub && !W.__SUB) { var sbs = D.createElement('script'); sbs.src = SL.F.sub; sbs.async = true; (D.head || D.documentElement).appendChild(sbs); }
  var t = null, obs = function () { clearTimeout(t); t = setTimeout(run, 60); };
  function hook() { var sec = D.getElementById(SEC); if (!sec) return false; try { new MutationObserver(function (ms) { if (!busy) obs(); }).observe(sec, { childList: true, subtree: true }); } catch (e) {} run(); return true; }
  if (!hook()) D.addEventListener('DOMContentLoaded', function () { hook() || setTimeout(hook, 800); });
})();

;
/* 새 팀 홈 (12/22 판 22d) — 직원(팀) 화면 홈 맨 위에 붙는 새 방식 홈
 *  · 먼저 할 일 하나 → 받은 일 / 낼 일 (지남 · 오늘 · 앞으로 · 날짜 없음으로 나눔) → 바로 하기
 *  · 줄을 누르면: 민원·본사 지시는 '일 한 건' 창(했어요 / 못 했어요 + 코멘트), 나머지는 그 화면으로
 *  · 아래 떠 있는 [사진·글로 적기]: 사진·글 → 낱말 규칙으로 종류·장소 짐작 → 묻고 → 누르면 그때 저장
 *  · 지금 서버에 이미 있는 요청만 부름(cw · cwAdd · cwLog · list · add · hqdList · hqdDone · atMine). 사진·글은 AI 로 보내지 않음
 *  · 사진 속 글자 읽기는 기기 안(window.__SLOCR)이 있을 때만. 예전 홈(즐겨찾기)은 그 아래 그대로
 */
(function () {
  'use strict';
  var W = window, D = document, SL = W.__SL || {}, ME = SL.me ? SL.me() : null;
  if (!ME || W.__TH) return;
  //  (22f 마지막 확인 4) 개인·관리자·본사 화면(관리 열쇠 쪽)에서도 같은 [적기] 창을 씀 — 그 화면에서는 팀 홈은 안 그리고 적기 창만(민원 · 업무 기록 · 일정 + 사진 · QR)
  var PERS = ME.m !== 'team';
  var TH = W.__TH = { on: true, data: null, side: 'in', at: 0, busy: 0 };
  var GRAY = '#56616D', RED = '#B42318';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(t) { try { W.toast(t, 3500); } catch (e) {} }
  function fav() { try { return typeof FAV !== 'undefined' ? FAV : null; } catch (e) { return null; } }   // eslint-disable-line no-undef
  function cat() { try { hideWrap(); return typeof W.favCat === 'function' ? W.favCat() : {}; } catch (e) { return {}; } }
  function has(k) { return !!cat()[k]; }
  function go(k) { var c = cat(); if (c[k]) try { c[k][2](); } catch (e) {} }
  function call(a, p) {
    return new Promise(function (ok, bad) {
      try { var r = W.google.script.run.withSuccessHandler(ok).withFailureHandler(function (e) { bad(new Error(String(e && e.message || e || '').replace(/^Error:\s*/, ''))); }); if (PERS) r.appApi(W.K || (W.__B || {}).K, a, p || {}); else r.teamApi(W.K || (W.__B || {}).K, a, p || {}); }
      catch (e) { bad(new Error('연결하지 못했어요')); }
    });
  }
  function kst() { return new Date(Date.now() + 9 * 36e5); }
  function today() { return kst().toISOString().slice(0, 10); }
  function addDay(d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }
  function md(d) { d = String(d || ''); return d.length >= 10 ? (+d.slice(5, 7)) + '월 ' + (+d.slice(8, 10)) + '일' : d; }
  function newSv() { try { return !(typeof W.__svAtLeast === 'function' && W.__SVER && !W.__svAtLeast('20261222d')); } catch (e) { return true; } }   // 출퇴근: sx.js atOld 와 같은 판단(서버 판을 모르면 해 보고, 안 되면 줄만 안 보임)
  function sxPg(k) { try { if (W.__SX && typeof W.__SX.pg === 'function') { W.__SX.pg(k); return true; } } catch (e) {} return false; }

  var ICON = {
    grid: '<path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3"/>',   // (22f) 전체 기능 = 찾기 돋보기
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    talk: '<path d="M5 5h14v10H10l-5 4z"/>',
    tel: '<path d="M6 3h3l2 5-2 1.5a11 11 0 0 0 5.5 5.5L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICON[n] || '') + '</svg>'; }

  var CSS = '#th{margin:0 0 18px;font-size:17px;color:var(--tx,#111827)}' +
    '#th .th-day{font-size:15px;color:' + GRAY + ';margin:2px 4px 10px}' +
    '#th .th-top{background:var(--card,#fff);border:2px solid var(--c-pri,#0F766E);border-radius:20px;padding:16px;box-shadow:0 1px 3px rgba(0,0,0,.06)}' +
    '#th .th-top.calm{border-color:var(--ln,#e5e7eb)}' +
    '#th .th-qk.th-all{grid-template-columns:repeat(3,minmax(0,1fr))}#th .th-qk.th-all button{flex-direction:column;gap:4px;min-height:76px;font-size:14px;line-height:1.25;text-align:center;word-break:keep-all}#th .th-em{font-size:22px;line-height:1}' +
    '#th .th-tf{margin:0 0 12px;padding:12px 14px;border-radius:14px;border:1px solid #F59E0B;background:#FFFBEB;color:#78350F;font-size:15px;line-height:1.5}#th .th-tf.r{border-color:#B91C1C;background:#FEF2F2;color:#7F1D1D}#th .th-tf b{display:block;font-size:16px;margin-bottom:2px}' +
    '#th .th-tags{display:flex;gap:6px;flex-wrap:wrap}' +
    '#th .th-tg{font-size:13px;font-weight:700;padding:3px 10px;border-radius:12px;background:rgba(15,118,110,.1);color:var(--c-pri-tx,#0F766E)}' +
    '#th .th-tg.r{background:#FDE8E7;color:' + RED + '}#th .th-tg.n{background:#EEF0F2;color:#3A434D}' +
    '#th .th-tt{font-size:22px;font-weight:800;line-height:1.3;margin:8px 0 2px;word-break:keep-all}' +
    '#th .th-ts{font-size:15px;color:' + GRAY + ';line-height:1.4}' +
    '#th .th-bts{display:flex;gap:8px;margin-top:14px}' +
    '#th .th-p{flex:1;min-height:50px;border:0;border-radius:14px;background:var(--c-pri,#0F766E);color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer;margin:0}' +
    '#th .th-s{flex:0 0 auto;min-height:50px;min-width:92px;padding:0 14px;border:1px solid var(--ln,#d1d5db);border-radius:14px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:16px;font-weight:700;cursor:pointer;margin:0;width:auto}' +
    '#th .th-seg{display:flex;background:#E4E6EA;border-radius:12px;padding:3px;margin:18px 0 6px}' +
    '#th .th-seg button{flex:1;min-height:44px;border:0;border-radius:10px;background:none;font:inherit;font-size:16px;font-weight:700;color:#3A434D;cursor:pointer;margin:0;width:auto}' +
    '#th .th-seg button[aria-selected="true"]{background:#fff;color:#111827;box-shadow:0 1px 3px rgba(0,0,0,.14)}' +
    '#th .th-seg i{font-style:normal;display:inline-block;min-width:22px;margin-left:6px;padding:0 6px;border-radius:11px;font-size:13px;line-height:22px;background:#6B7280;color:#fff}' +
    '#th .th-seg i.r{background:' + RED + '}' +
    '#th .th-gh{font-size:15px;font-weight:700;color:' + GRAY + ';margin:14px 6px 6px}#th .th-gh.r{color:' + RED + '}' +
    '#th .th-box{background:var(--card,#fff);border-radius:16px;overflow:hidden}' +
    '#th .th-row{display:flex;align-items:center;gap:10px;width:100%;min-height:60px;box-sizing:border-box;padding:10px 14px;margin:0;border:0;border-top:1px solid var(--ln,#ececf0);border-radius:0;background:none;text-align:left;font:inherit;color:inherit;cursor:pointer}' +
    '#th .th-row:first-child{border-top:0}#th .th-row:focus-visible{outline:2px solid var(--c-pri,#0F766E);outline-offset:-2px}' +
    '#th .th-rt{display:block;font-size:17px;font-weight:700;line-height:1.35;word-break:keep-all}' +
    '#th .th-rs{display:block;font-size:15px;color:' + GRAY + ';margin-top:2px;line-height:1.35}' +
    '#th .th-rb{flex:1;min-width:0}#th .th-cv{flex:none;font-size:22px;color:#9AA1A9}' +
    '#th .th-emp{font-size:15px;color:' + GRAY + ';padding:16px 14px}' +
    '#th .th-qk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}#th .th-qk.q3{grid-template-columns:repeat(3,minmax(0,1fr))}' +
    '#th .th-qk button{min-height:76px;margin:0;width:auto;border:0;border-radius:16px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:14px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer}' +
    '#th .th-qk svg{width:26px;height:26px;color:var(--c-pri,#0F766E)}' +
    '#th .th-old{font-size:15px;font-weight:700;color:' + GRAY + ';margin:22px 6px 0}' +
    '#th-fab{position:fixed;right:max(16px,env(safe-area-inset-right));left:auto;transform:none;bottom:calc(20px + env(safe-area-inset-bottom));z-index:6;display:none;align-items:center;gap:8px;height:54px;padding:0 22px 0 18px;border:0;border-radius:27px;background:var(--c-pri,#0F766E);color:#fff;font:inherit;font-size:17px;font-weight:700;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;width:auto;margin:0}' +
    '#th-fab svg{width:22px;height:22px}html.th-fab #th-fab{display:inline-flex}' +
    'html:not(.sxph) body.ads #th-fab{bottom:calc(68px + env(safe-area-inset-bottom))}' +   /* (22f 마지막 확인 3) PC: 광고 띠(44px) 위로 — 전: 단추 아래가 띠 밑으로 들어가 글씨가 잘림 */
    'html.sxph #th-fab{bottom:calc(72px + env(safe-area-inset-bottom))}html.sxph body.ads #th-fab{bottom:calc(122px + env(safe-area-inset-bottom))}html.ux-bn #th-fab{bottom:calc(122px + env(safe-area-inset-bottom))}' +
    'html.th-fab #p-home{padding-bottom:120px}' +
    'html.sxph #th-fab{display:none!important}html.sxph.th-fab #p-home{padding-bottom:24px}' +   /* (22f H136) 폰: 아래 탭 가운데 [적기]가 맡음 — 떠 있는 단추가 타일을 가리지 않게 */
    '#th .th-day{display:flex;align-items:center;justify-content:space-between;gap:8px}#th .th-sv{flex:none;min-height:32px;padding:0 10px;border:0;border-radius:16px;background:#E8F5EF;color:#0F5132;font:inherit;font-size:13.5px;font-weight:700;width:auto;margin:0;cursor:default}#th .th-sv.w{background:#FFF4DB;color:#7A4B00;cursor:pointer}#th .th-sv.r{background:#FDE8E7;color:#9B1C1C;cursor:pointer}' +   /* (22f 채점표 ①) 저장 표시 늘 같은 자리 */
    '#th .th-fa{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;margin:14px 0 0;padding:0 16px;border:0;border-radius:16px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:17px;font-weight:700;cursor:pointer;text-align:left}#th .th-fa svg{width:24px;height:24px;color:var(--c-pri,#0F766E)}#th .th-fa span{flex:1}#th .th-fa i{font-style:normal;font-size:14px;font-weight:600;color:' + GRAY + '}' +
    '#th-sh .th-lnks .th-lnk{min-height:48px;padding:0 16px;border:1px solid var(--ln,#d1d5db);border-radius:12px;background:#fff;text-decoration:none!important;font-weight:700}' +   /* (22f 채점표) 도움 요청·내려놓기: 밑줄 글씨 → 48 높이 단추 */
    '#th-sh{position:fixed;inset:0;z-index:45;display:flex;flex-direction:column;justify-content:flex-end}' +
    '#th-sh .th-bk{position:absolute;inset:0;background:rgba(15,23,42,.45)}' +
    '#th-sh .th-pn{position:relative;max-height:88vh;display:flex;flex-direction:column;background:#F2F2F7;color:#111827;border-radius:16px 16px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.2);font-size:17px}' +
    '#th-sh .th-hd{display:flex;align-items:center;justify-content:space-between;padding:6px 6px;border-bottom:1px solid #e5e5ea}' +
    '#th-sh .th-hd b{font-size:17px;flex:1 1 auto;min-width:0;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 4px}#th-sh .th-hd button{min-height:44px;min-width:64px;width:auto;margin:0;border:0;background:none;font:inherit;font-size:17px;color:var(--c-pri-tx,#0F766E);cursor:pointer}' +
    '#th-sh .th-hd button.ok{font-weight:800}#th-sh .th-hd button:disabled{color:#9AA1A9}' +
    '#th-sh [hidden],#th [hidden]{display:none!important}' +
    '#th-sh .th-bd{overflow-y:auto;padding:12px 14px calc(16px + env(safe-area-inset-bottom))}' +
    '#th-sh .th-cd{background:#fff;border-radius:14px;padding:14px;margin-bottom:12px}' +
    '#th-sh .th-q{font-size:20px;font-weight:800;line-height:1.35;word-break:keep-all}' +
    '#th-sh .th-mu{font-size:15px;color:' + GRAY + ';line-height:1.45;margin-top:4px}' +
    '#th-sh label.th-l{display:block;font-size:15px;font-weight:700;color:#3A434D;margin:12px 0 6px}' +
    '#th-sh textarea,#th-sh input[type=text],#th-sh input[type=date],#th-sh input[type=time]{width:100%;box-sizing:border-box;min-height:44px;border:1px solid #d1d5db;border-radius:12px;padding:10px 12px;font:inherit;font-size:17px;background:#fff;color:#111827;margin:0}' +
    '#th-sh textarea{min-height:96px;resize:vertical}' +
    '#th-sh .th-row2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}' +
    '#th-sh .th-ch{display:flex;flex-wrap:wrap;gap:8px}' +
    '#th-sh .th-ch button{min-height:44px;padding:0 16px;width:auto;margin:0;border:1px solid #d1d5db;border-radius:22px;background:#fff;color:#111827;font:inherit;font-size:16px;font-weight:700;cursor:pointer}' +
    '#th-sh .th-ch button[aria-pressed="true"]{background:var(--c-pri,#0F766E);border-color:var(--c-pri,#0F766E);color:#fff}' +
    '#th-sh .th-big{display:block;width:100%;min-height:54px;margin:14px 0 0;border:0;border-radius:14px;background:var(--c-pri,#0F766E);color:#fff;font:inherit;font-size:18px;font-weight:800;cursor:pointer}' +
    '#th-sh .th-big:disabled{background:#B9C0C7}' +
    '#th-sh .th-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}' +
    '#th-sh .th-two button{min-height:54px;margin:0;width:auto;border:1px solid #d1d5db;border-radius:14px;background:#fff;color:#111827;font:inherit;font-size:17px;font-weight:800;cursor:pointer}' +
    '#th-sh .th-two button[aria-pressed="true"]{border:2px solid var(--c-pri,#0F766E);color:var(--c-pri-tx,#0F766E)}' +
    '#th-sh .th-two button.ng[aria-pressed="true"]{border-color:' + RED + ';color:' + RED + '}' +
    '#th-sh .th-two button.th-fill,#th-sh .th-two button.th-fill.ux-dm{background:var(--c-pri,#0F766E)!important;border-color:var(--c-pri,#0F766E)!important;color:#fff!important}' +
    '#th-sh .th-call{display:flex;align-items:center;justify-content:center;min-height:50px;margin:12px 0 0;border:1px solid var(--c-pri,#0F766E);border-radius:14px;color:var(--c-pri-tx,#0F766E);font-size:17px;font-weight:800;text-decoration:none}' +
    '#th-sh .th-lnks{display:flex;gap:4px;justify-content:center;margin:6px 0 10px}#th-sh .th-lnk{min-height:44px;width:auto;margin:0;padding:0 14px;border:0;background:none;font:inherit;font-size:16px;font-weight:600;color:var(--c-pri-tx,#0F766E);text-decoration:underline;cursor:pointer}#th-sh #th-form .th-lnk{display:block;margin:4px auto 0}' +
    '#th-sh .th-th{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}#th-sh .th-th div{position:relative}' +
    '#th-sh .th-th img{width:72px;height:72px;object-fit:cover;border-radius:10px;display:block}' +
    '#th-sh .th-th button{position:absolute;right:-6px;top:-6px;width:28px;height:28px;min-height:0;padding:0;margin:0;border:0;border-radius:14px;background:#111827;color:#fff;font-size:14px;cursor:pointer}' +
    '#th-sh .th-st{display:flex;gap:10px;align-items:flex-start;padding:8px 0}#th-sh .th-dot{flex:none;width:26px;height:26px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800}' +
    '@media (prefers-color-scheme:dark){#th .th-seg{background:#2a2f36}#th .th-seg button{color:#c9ced4}#th .th-seg button[aria-selected="true"]{background:#3a414a;color:#fff}#th .th-rs,#th .th-ts,#th .th-day,#th .th-gh,#th .th-emp,#th .th-old{color:#aeb6bf}#th .th-tg.n{background:#2f353c;color:#d5dae0}}' +
    'html.th-on #ui-strip{display:none!important}html.th-on header>.tabs{display:none!important}' +   /* 위쪽 탭 줄은 숨김(요소는 그대로 — 화면의 tab() 이 씀). 공유·민원·일정·근무는 메뉴와 \'전체 기능\'에 */
    'html.th-fold #p-home>:not(#th):not(#cd-wq){display:none!important}' +
    '#th .th-fold{display:block;width:100%;min-height:48px;margin:10px 0 0;border:1px solid var(--ln,#d1d5db);border-radius:14px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:16px;font-weight:700;cursor:pointer}' +   /* 새 홈의 먼저 할 일·받은 일이 같은 숫자를 보여 줌 */
    '#th-fab.ux-dm,#th .th-p.ux-dm,#th-sh .th-big.ux-dm{background:var(--c-pri,#0F766E)!important;color:#fff!important;border:0!important}#th-fab.ux-dm *{color:#fff!important}' +   /* 옛 화면의 \'주 색 단추 하나\' 규칙이 흐리게 바꾸지 않게 */
    '@media (min-width:900px){#th{max-width:760px}}html:has(#sx-pg) #th-fab{z-index:32}' +   /* (22f 모양 4·5) PC: 관리자·개인·본사 홈(760)과 같은 너비 · 오른쪽 아래 [사진·글로 적기]가 내용을 안 가림 */
    '@media print{#th,#th-fab,#th-sh{display:none!important}}';

  function css() { if (D.getElementById('th-css')) return; var s = D.createElement('style'); s.id = 'th-css'; s.textContent = CSS; (D.head || D.documentElement).appendChild(s); }

  // ---------- 자료 모으기 (지금 있는 요청만) ----------
  function load() {
    var T = today(), c = cat(), k = (fav() || {}).counts || {}, jobs = [], R = { in: [], out: [], T: T };
    jobs.push(newSv() ? call('tfInfo', {}).then(function (r) { TH.tf = r && typeof r === 'object' ? r : null; }, function () { TH.tf = null; }) : Promise.resolve());   // (22d) 팀 파일 크기: 24MB 관리자 알림 · 26MB 사진 멈춤
    jobs.push(newSv() ? call('pnList', {}).then(function (r) { TH.pn = r && Array.isArray(r.list) ? r : null; if (r && r.me && !TH.me) TH.me = { name: String(r.me), admin: !!r.admin }; }, function () { TH.pn = null; }) : Promise.resolve());   // 내 상급자(도움 요청이 가는 곳)
    var meQ = (newSv() ? call('atMine', {}) : Promise.resolve(null)).then(function (a) { if (a && a.name) TH.me = { name: String(a.name), admin: !!a.boss }; return a; }, function () { return null; });   // 내 이름·관리자 여부(출퇴근 요청이 같이 알려 줌)
    function add(side, g, row) { row.g = g; R[side].push(row); }
    if (c.em && +k.em > 0) add('in', 'today', { t: '비상·사고 ' + k.em + '건 진행 중', s: '비상 화면에서 확인해요', red: 1, go: function () { go('em'); } });
    if (c.cw) jobs.push(meQ.then(function () { return call('cw', {}); }).then(function (r) {
      var me = meName(), adm = meAdm();
      ((r && r.cw) || []).filter(function (x) { return x.st !== '완료'; }).forEach(function (x) {
        var cs = cwState(x), mine = !!(cs.own && me && cs.own.who === me), hlp = !!cs.help && !mine && (cs.help.to === me || (cs.help.to === '관리자' && adm));
        if (cs.own && !mine && !hlp) return;   // 다른 사람이 맡은 민원은 내 받은 일에서 빠짐(민원 화면에서는 그대로 보임)
        var d = String(x.at || '').slice(0, 10), g = hlp ? 'today' : d && d < T ? 'past' : 'today';
        add('in', g, { t: (x.ho ? x.ho + '호 ' : '') + String(x.t || ''), s: hlp ? '도움 요청 · ' + cs.help.who : mine ? '민원 · 내가 하는 중' + (x.st === '보류' ? ' · 멈춤' : '') : '민원 · ' + md(d) + ' 접수 · 맡은 사람 없음', red: g === 'past' || hlp, job: { kind: 'cw', x: x } });
      });
    }).catch(function () {}));
    if (c.hqd) jobs.push(call('hqdList', {}).then(function (r) {
      ((r && r.list) || []).filter(function (x) { return x.st !== '완료'; }).forEach(function (x) {
        var g = !x.due ? 'none' : x.due < T ? 'past' : x.due === T ? 'today' : 'next';
        add('in', g, { t: String(x.title || ''), s: '본사 지시' + (x.due ? ' · 기한 ' + md(x.due) : ''), red: g === 'past' || g === 'today', job: { kind: 'hqd', x: x, can: !!(r && r.can) } });
      });
    }).catch(function () {}));
    if (c.cal) jobs.push(call('list', {}).then(function (r) {
      var end = addDay(T, 7);
      ((r && r.items) || []).filter(function (x) { return x.d >= T && x.d <= end; }).slice(0, 8).forEach(function (x) {
        add('in', x.d === T ? 'today' : 'next', { t: String(x.title || ''), s: '일정 · ' + (x.d === T ? '오늘' : md(x.d)) + (x.time ? ' ' + x.time : ''), go: function () { W.tab('cal'); } });
      });
    }).catch(function () {}));
    if (c.approve && +k.approve > 0) add('in', 'none', { t: '결재 기다리는 서류 ' + k.approve + '건', s: '열어서 내용을 보고 결재해요', go: function () { go('approve'); } });
    if (c.duty && +k.duty > 0) add('in', 'none', { t: '내 업무분장 ' + k.duty + '개', s: '맡은 일 목록', go: function () { go('duty'); } });
    jobs.push(meQ.then(function (a) {
      if (!a || !a.today) return;
      if (!a.inAt) add('out', 'today', { t: '출근 찍기', s: '누르면 팀 관리자에게 출결이 가요', go: function () { if (!sxPg('att')) toast('메뉴의 출퇴근에서 찍어요'); } });
      else if (!a.outAt) add('out', 'today', { t: '퇴근 찍기', s: '출근 ' + a.inAt, go: function () { if (!sxPg('att')) toast('메뉴의 출퇴근에서 찍어요'); } });
    }));
    if (c.report) add('out', 'today', { t: '오늘 업무 보고 올리기', s: '보고 대화방에 사진과 글로', go: function () { go('report'); } });
    if (c.eq && +k.eq > 0) add('out', 'none', { t: '점검 다가온 설비 ' + k.eq + '대', s: '점검하고 결과를 남겨요', go: function () { go('eq'); } });
    if (c.wp && +k.wp > 0) add('out', 'none', { t: '작업허가서 ' + k.wp + '건', s: '진행 중인 작업', go: function () { go('wp'); } });
    if (c.stock && +k.stock > 0) add('out', 'none', { t: '모자란 재고 ' + k.stock + '개', s: '구매 요청할 것', go: function () { go('stock'); } });
    return Promise.all(jobs).then(function () { return R; });
  }

  // ---------- 그리기 ----------
  var GRP = [['past', '지남'], ['today', '오늘'], ['next', '앞으로'], ['none', '날짜 없음']];
  function first(R) {
    var pick = null;
    ['past', 'today'].some(function (g) { return R.in.concat(R.out).some(function (x) { if (x.g === g && (x.red || x.job)) { pick = x; return true; } return false; }); });
    return pick || R.in.filter(function (x) { return x.g === 'today'; })[0] || null;
  }
  function rowHtml(x, i, side) {
    return '<button type="button" class="th-row" data-side="' + side + '" data-i="' + i + '"><span class="th-rb"><span class="th-rt">' + esc(x.t) + '</span><span class="th-rs">' + esc(x.s) + '</span></span><span class="th-cv" aria-hidden="true">›</span></button>';
  }
  //  (22d 코디네이터 12/23) 팀 파일 크기 알림 — 드라이브 용량 알림과 다른 것(팀 파일 하나의 앱 한도 30MB). 사진이 멈추면 모두에게, 그 전(24MB)엔 관리자에게만
  function tfBand() {
    var t = TH.tf; if (!t) return '';
    if (t.full) return '<div class="th-tf r" role="status"><b>사진은 지금 저장할 수 없어요</b>팀 파일이 거의 찼어요(' + esc(t.mb) + 'MB / 30MB). 글 · 민원 · 일정은 그대로 저장돼요.' + (t.admin ? ' 사진을 따로 저장하는 길을 준비하고 있어요.' : ' 관리자에게 알려 주세요.') + '</div>';
    if (t.warn) return '<div class="th-tf" role="status"><b>팀 파일이 ' + esc(t.mb) + 'MB예요</b>26MB가 되면 사진은 저장할 수 없게 돼요(팀 파일 한 개 한도 30MB). 글 · 민원 · 일정은 계속 저장돼요. 구글 드라이브 용량과는 따로예요.</div>';
    return '';
  }
  function draw() {
    var box = D.getElementById('th'); if (!box) return; var R = TH.data;
    var wd = '일월화수목금토'.charAt(kst().getUTCDay());
    var h = '<div class="th-day"><span>' + esc(md(today())) + ' (' + wd + ')' + (R ? '' : ' · 불러오는 중…') + '</span>' + svChip() + '</div>';
    h += tfBand();
    if (R) {
      var f = first(R);
      if (f) {
        var fcs = f.job && f.job.kind === 'cw' ? cwState(f.job.x) : null, free = !!(fcs && f.job.x.st === '접수' && !fcs.own);
        var lab = free ? '제가 할게요' : f.job ? '열기' : '바로 가기';
        h += '<section class="th-top" aria-label="먼저 할 일"><div class="th-tags"><span class="th-tg">먼저 할 일</span>' + (f.g === 'past' ? '<span class="th-tg r">지남</span>' : f.red ? '<span class="th-tg r">오늘</span>' : '<span class="th-tg n">오늘</span>') + '</div>' +
          '<div class="th-tt">' + esc(f.t) + '</div><div class="th-ts">' + esc(f.s) + '</div>' +
          '<div class="th-bts"><button type="button" class="th-p" data-top="' + (free ? 'take' : '1') + '">' + lab + '</button>' + (free ? '<button type="button" class="th-s" data-top="1">보기</button>' : '') + (!free && typeof W.telOpen === 'function' ? '<button type="button" class="th-s" data-tel="1">전화</button>' : '') + '</div></section>';
        TH.top = f;
      } else {
        TH.top = null;
        h += '<section class="th-top calm" aria-label="먼저 할 일"><div class="th-tags"><span class="th-tg n">먼저 할 일</span></div><div class="th-tt">급한 일이 없어요</div><div class="th-ts">새로 생기면 여기 맨 위에 떠요</div></section>';
      }
      var vis = function (x) { return x !== TH.top; };   // 위에 뜬 일은 아래 목록에 또 나오지 않음
      var nIn = R.in.filter(vis).length, nOut = R.out.filter(vis).length, rIn = R.in.some(function (x) { return vis(x) && x.g === 'past'; }), rOut = R.out.some(function (x) { return vis(x) && x.g === 'past'; });
      h += '<div class="th-seg" role="tablist" aria-label="할 일 나누기"><button type="button" role="tab" data-seg="in" aria-selected="' + (TH.side === 'in') + '">받은 일<i class="' + (rIn ? 'r' : '') + '">' + nIn + '</i></button><button type="button" role="tab" data-seg="out" aria-selected="' + (TH.side === 'out') + '">낼 일<i class="' + (rOut ? 'r' : '') + '">' + nOut + '</i></button></div>';
      var L = R[TH.side], any = false;
      GRP.forEach(function (g) {
        var rows = []; L.forEach(function (x, i) { if (x.g === g[0] && vis(x)) rows.push(rowHtml(x, i, TH.side)); });
        if (!rows.length) return; any = true;
        h += '<div class="th-gh' + (g[0] === 'past' ? ' r' : '') + '">' + g[1] + '</div><div class="th-box">' + rows.join('') + '</div>';
      });
      if (!any) h += '<div class="th-box" style="margin-top:10px"><div class="th-emp">' + (TH.side === 'in' ? '받은 일이 없어요' : '낼 일이 없어요') + '</div></div>';
      var Q = [];   // 민원 접수는 맡은 일과 상관없이 모든 직원에게 맨 앞 (현장이 민원 기능을 끈 때만 빠짐)
      //  (22f 고칠 것 6) 민원 접수는 가운데 [적기](폰) · [사진·글로 적기](PC)가 늘 맡음 → 바로 하기에서 빼서 첫 화면 누를 곳을 줄임. 적기가 없는 화면에서만 남김
      if ((has('cwAdd') || has('cw')) && !(W.__SX && D.getElementById('sx-bt')) && !D.getElementById('th-fab')) Q.push(['cwNew', '민원 접수', 'pen']);
      if (newSv()) Q.push(['att', '출퇴근', 'clock']);
      if (has('cal')) Q.push(['cal', '일정', 'cal']);
      if (has('roster')) Q.push(['roster', '근무표', 'cal']);
      if (Q.length < 3 && has('report')) Q.push(['report', '보고', 'talk']);   // 사진은 가운데 [사진·글로 적기]가 맡음
      if (Q.length) h += '<div class="th-gh">바로 하기</div><div class="th-qk' + (Q.length === 3 ? ' q3' : '') + '">' + Q.slice(0, 4).map(function (q) { return '<button type="button" data-q="' + q[0] + '">' + ic(q[2]) + esc(q[1]) + '</button>'; }).join('') + '</div>';
      //  (22f H156 "기본화면은 깔끔하게. 존나많은기능은 찾기쉽게") 홈에는 바로 하기 4 + 최근 쓴 것 4 + [전체 기능] 한 줄. 타일 30여 개는 전체 기능 화면(찾기 + 묶음, hm.js)으로
      TH.Q = Q.slice(0, 4);
      var rc = []; try { rc = W.__HM && typeof W.__HM.recent === 'function' ? W.__HM.recent('team', Q.map(function (q) { return q[1]; }), 4) : []; } catch (e) { rc = []; }
      if (rc.length) h += '<div class="th-gh">최근 쓴 것</div><div class="th-qk">' + rc.map(function (r, i) { var ig = ''; try { ig = typeof W.uiIcon === 'function' ? W.uiIcon(r.lab, 26) : ''; } catch (e) {} return '<button type="button" data-rc="' + i + '">' + ig + esc(r.lab) + '</button>'; }).join('') + '</div>';
      TH.rc = rc;
      h += '<button type="button" class="th-fa" data-fa="1">' + ic('grid') + '<span>전체 기능</span><i>찾기 ›</i></button>' +
        '<button type="button" class="th-fold" data-fold="1" aria-expanded="' + !fold() + '">' + (fold() ? '즐겨찾기 · 법정 서류 · 알림 더 보기' : '더 보기 접기') + '</button>';
    }
    box.innerHTML = h;
  }
  //  (22e) 직원(팀) 목록 줄(sx.js groups().staff) 가운데 이 홈 타일·바로 하기에 없는 것. 이름은 띄어쓰기를 빼고 같은 뜻 이름(근무 = 근무표 등)은 같게 봄
  var ALIAS = { '홈': '', '근무': '근무표', '작업허가': '작업허가서', '파트별업무보고': '파트보고', '출퇴근': '출퇴근' };
  function nm(x) { x = String(x || '').replace(/\s+/g, ''); return Object.prototype.hasOwnProperty.call(ALIAS, x) ? ALIAS[x] : x; }
  function sxRows(Q, labs) {
    var L = []; try { L = W.__SX && typeof W.__SX.staffRows === 'function' ? W.__SX.staffRows() : []; } catch (e) { L = []; }
    var have = {}; Q.forEach(function (q) { have[nm(q[1])] = 1; }); labs.forEach(function (l) { have[nm(l)] = 1; }); have['민원'] = have['민원'] || have['민원접수'];
    TH.xr = L; var out = [];
    L.forEach(function (r, i) { var k = nm(r.lab); if (!k || have[k] || /data-g="T"/.test(r.a)) return; have[k] = 1; out.push({ i: i, lab: r.lab }); });
    return out;
  }
  function fold() { try { return W.localStorage.getItem('th:fold') !== '0'; } catch (e) { return true; } }
  function foldSet(v) { try { W.localStorage.setItem('th:fold', v ? '1' : '0'); } catch (e) {} D.documentElement.classList.toggle('th-fold', !!v); }
  //  제가 할게요: 누르기 바로 전에 다시 봄 — 그새 다른 사람이 맡았으면 알려 주고 안 적음
  function claim(x, take, btn) {
    var lab = btn ? btn.textContent : ''; if (btn) { btn.disabled = true; btn.textContent = '맡는 중…'; }
    return call('cw', {}).then(function (r) {
      var y = ((r && r.cw) || []).filter(function (q) { return String(q.no) === String(x.no); })[0];
      if (!y) throw new Error('민원을 찾지 못했어요 (지워졌을 수 있어요)');
      var c2 = cwState(y);
      if (!take && (y.st !== '접수' || c2.own)) { shClose(); toast(c2.own ? c2.own.who + ' 님이 먼저 맡았어요' : '이미 처리되고 있어요'); refresh(true); return null; }
      return call('cwLog', { no: x.no, st: '처리중', note: take ? '제가 할게요 (넘겨받음)' : '제가 할게요' });
    }).then(function (r) {
      //  (22f 하루 일 눌러 보기) 둘러보기는 처리 기록을 저장하지 않아 답이 비어 옴 → 단추가 '맡는 중…'에 멈췄음. 이 화면 안에서만 맡은 것으로 그려 다음 단계(했어요·못 했어요)를 보여 줌
      if (!r && thTour() && D.getElementById('th-sh') && TH.jit) { var nw = kst().toISOString(), me = meName() || '나'; if (!TH.me) TH.me = { name: me, admin: meAdm() }; x.st = '처리중'; x.log = (x.log ? x.log + '\n' : '') + nw.slice(5, 10) + ' ' + nw.slice(11, 16) + ' ' + me + ' [처리중]: 제가 할게요'; jobOpen(TH.jit); toast('맡았어요 (둘러보기라 저장하지 않아요)'); return; }
      if (!r) return; shClose(); toast('맡았어요. 팀 모두에게 하는 사람이 보여요'); try { if (r.cw && typeof W.cwDraw === 'function') W.cwDraw(r); } catch (q) {} refresh(true); },
      function (er) { if (btn) { btn.disabled = false; btn.textContent = lab; } toast(String(er && er.message || '적지 못했어요')); });
  }
  function onClick(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-seg],[data-i],[data-top],[data-tel],[data-q],[data-tb],[data-fold],[data-fv],[data-all],[data-sxr],[data-fa],[data-rc],[data-sv]') : null; if (!t) return;
    if (t.hasAttribute('data-fa')) { if (W.__HM && typeof W.__HM.fa === 'function') W.__HM.fa('team'); return; }
    if (t.hasAttribute('data-rc')) { var rr = (TH.rc || [])[+t.getAttribute('data-rc')]; if (rr && W.__HM) W.__HM.run('team', rr); return; }
    if (t.hasAttribute('data-sv')) { var wb = D.getElementById('cd-wqn'); if (wb) wb.click(); return; }
    if (t.hasAttribute('data-all')) { TH.all = !TH.all; draw(); return; }
    if (t.hasAttribute('data-sxr')) { var xr = (TH.xr || [])[+t.getAttribute('data-sxr')]; if (xr && W.__SX && typeof W.__SX.goRow === 'function') W.__SX.goRow(xr.a); return; }
    if (t.hasAttribute('data-fv')) { var fx = cat()[t.getAttribute('data-fv')]; if (fx) try { fx[2](); } catch (x) {} return; }
    if (t.hasAttribute('data-tb')) { try { W.tab(t.getAttribute('data-tb')); W.scrollTo(0, 0); } catch (x) {} return; }
    if (t.hasAttribute('data-fold')) { foldSet(!fold()); draw(); return; }
    if (t.getAttribute('data-top') === 'take' && TH.top && TH.top.job) { claim(TH.top.job.x, false, t); return; }
    if (t.hasAttribute('data-seg')) { TH.side = t.getAttribute('data-seg'); draw(); try { D.querySelector('#th [data-seg="' + TH.side + '"]').focus(); } catch (x) {} return; }
    if (t.hasAttribute('data-tel')) { try { W.telOpen(); } catch (x) {} return; }
    if (t.hasAttribute('data-q')) { var q = t.getAttribute('data-q'); if (q === 'att') { if (!sxPg('att')) toast('메뉴의 출퇴근에서 찍어요'); } else if (q === 'cwNew') capOpen('cw'); else go(q); return; }
    var it = t.hasAttribute('data-top') ? TH.top : (TH.data && TH.data[t.getAttribute('data-side')] || [])[+t.getAttribute('data-i')];
    if (!it) return;
    if (it.job) jobOpen(it); else if (it.go) it.go();
  }
  var MO = null, MV = { n: 0, t: 0 };
  function top1(hm, box) {   // 다른 코드가 홈 칸 차례를 바꿔도 새 홈은 맨 위 (1초에 5번 넘게 밀리면 그만둠)
    if (hm.firstElementChild === box) return;
    var n = Date.now(); if (n - MV.t > 1000) { MV.t = n; MV.n = 0; } if (++MV.n > 5) return;
    hm.insertBefore(box, hm.firstChild);
  }
  function ensure() {
    var hm = D.getElementById('p-home'); if (!hm) return null;
    var box = D.getElementById('th');
    if (!box) { css(); box = D.createElement('div'); box.id = 'th'; box.addEventListener('click', onClick); D.documentElement.classList.add('th-on'); D.documentElement.classList.toggle('th-fold', fold()); }
    top1(hm, box);
    if (!MO && W.MutationObserver) { MO = new W.MutationObserver(function () { var b = D.getElementById('th'); if (b && b.parentNode === hm) top1(hm, b); }); MO.observe(hm, { childList: true }); }
    return box;
  }
  function refresh(force) {
    if (PERS || !ensure()) return;
    if (!TH.data) draw();
    if (TH.busy || (!force && TH.data && Date.now() - TH.at < 20000)) { draw(); return; }
    TH.busy = 1;
    load().then(function (R) { TH.data = R; TH.at = Date.now(); TH.busy = 0; draw(); }, function () { TH.busy = 0; draw(); });
  }
  TH.refresh = refresh;
  TH.cap = function () { capOpen(); };
  TH.capCw = function () { capOpen('cw'); };
  //  (22f 채점 10) 민원 적는 창이 둘이던 것(관리자 홈 [민원 적기]·전체 기능 '민원 올리기' = 옛 민원 탭 칸) → [적기] 창 하나로(민원으로 고정해서 엶)
  (function cwOne(n) { try { if (typeof FV !== 'undefined' && FV && FV.cwAdd) { FV.cwAdd[2] = function () { capOpen('cw'); }; return; } } catch (e) {} if (n < 40) setTimeout(function () { cwOne(n + 1); }, 250); })(0);
  //  (22f 고칠 것 8) 팀 화면에서 순찰 QR 스티커를 읽으면: 전에는 '관리 화면의 QR 찍기에서 열어 주세요'로 끝났음 → 팀 길 tlScan 으로 순찰 체크
  if (typeof W.qrGo !== 'function') W.qrGo = function (raw) {
    var c = String(raw || '').toUpperCase().match(/Q\d{4}/); if (!c) { toast('시설 앱 QR이 아니에요'); return; }
    if (thTour()) { toast('순찰 체크 (둘러보기라 저장하지 않아요)'); return; }
    try { W.google.script.run.withSuccessHandler(function (r) { toast('순찰 체크 · ' + (r && r.name || '') + (r && r.prev ? ' · 이전 ' + r.prev : '')); }).withFailureHandler(function (e) { var m = String(e && e.message || e || '').replace(/^Error:\s*/, ''); toast(/모르는 요청/.test(m) ? '순찰 체크는 새 서버 판이 올라가면 돼요' : m || '순찰을 적지 못했어요'); }).teamApi(W.K || (W.__B || {}).K, 'tlScan', { code: c[0], ts: Date.now() }); } catch (e) { toast('연결하지 못했어요'); }
  };   // (22f) 아래 탭 가운데 [적기]
  //  (22f) 저장 표시: 화면의 보내기 줄(cdm WPEND)을 읽음 — 저장됨 · 보내는 중 n · 폰에만 n(인터넷 없음) · 못 보냄 n
  function svChip() {
    var q = null; try { q = W.__CDP && typeof W.__CDP.wq === 'function' ? W.__CDP.wq() : null; } catch (e) { q = null; }
    if (!q) return '';
    if (q.bad) return '<button type="button" class="th-sv r" data-sv="1" aria-label="못 보낸 기록 ' + q.bad + '건, 눌러서 다시 보내기">못 보냄 ' + q.bad + '건 · 다시 보내기</button>';
    if (q.off) return '<button type="button" class="th-sv w" data-sv="1">폰에만 ' + q.off + '건 · 연결되면 보내요</button>';
    if (q.n) return '<button type="button" class="th-sv w" data-sv="1">보내는 중 ' + q.n + '건</button>';
    return '<span class="th-sv" role="status">✓ 저장됨</span>';
  }
  W.addEventListener('sl-wq', function () { var d = D.querySelector('#th .th-day'); if (!d) return; var o = d.querySelector('.th-sv'), x = D.createElement('div'); x.innerHTML = svChip(); var n = x.firstChild; if (o && n) d.replaceChild(n, o); else if (n) d.appendChild(n); else if (o) o.remove(); });
  //  (22f) 전체 기능 화면(hm.js)이 쓰는 이 홈의 기능 목록: 바로 하기 · 공유 · 즐겨찾기 기능 전부(favCat) · 직원(팀) 목록 줄
  TH.items = function () {
    var out = [], cc = cat();
    (TH.Q || []).forEach(function (q) { out.push({ lab: q[1], run: function () { var b = D.querySelector('#th [data-q="' + q[0] + '"]'); if (b) b.click(); } }); });
    if (D.getElementById('p-talk')) out.push({ lab: '공유', run: function () { try { W.tab('talk'); W.scrollTo(0, 0); } catch (x) {} } });
    Object.keys(cc).forEach(function (id) { if (/^room:/.test(id) && id !== 'room:전체') return; var x = cc[id]; out.push({ lab: String(x[1]), run: function () { try { x[2](); } catch (e) {} } }); });
    var L = []; try { L = W.__SX && typeof W.__SX.staffRows === 'function' ? W.__SX.staffRows() : []; } catch (e) { L = []; }
    L.forEach(function (r) { if (/data-g="T"/.test(r.a)) return; out.push({ lab: r.lab, run: function () { if (W.__SX && W.__SX.goRow) W.__SX.goRow(r.a); } }); });
    return out;
  };

  // ---------- 일 한 건: 제가 할게요 → 했어요 / 못 했어요 + 코멘트 · 도움 요청 ----------
  //  민원 처리 기록 한 줄 = "MM-DD HH:mm 이름 [상태]: 내용" (서버가 이름·시각을 붙임) — 맡은 사람·도움 요청은 이 기록에서 읽음
  var WHY = ['부품 기다림', '업체 기다림', '못 들어감', '그 밖'], HELP_RE = /^\[도움 요청 → ([^\]]{1,40})\]\s*/;
  function helpTo() { var b = TH.pn && TH.pn.myBoss; return b && b.name ? b : null; }   // 상급자가 정해져 있으면 상급자, 없으면 관리자
  function logs(x) {
    return String(x.log || '').split('\n').map(function (l) { var m = /^(\d\d-\d\d \d\d:\d\d) (.+?)(?: \[(접수|처리중|보류|완료)\])?(?:: ([\s\S]*))?$/.exec(l.trim()); return m ? { at: m[1], who: m[2], st: m[3] || '', note: m[4] || '' } : null; }).filter(Boolean);
  }
  function cwState(x) {
    var L = logs(x), own = null, help = null;
    L.forEach(function (l) {
      if (l.st === '처리중' || /^제가 할게요/.test(l.note)) { own = l; help = null; }
      if (l.st === '접수' || l.st === '완료') own = null;
      var hm = HELP_RE.exec(l.note); if (hm) { help = l; help.to = hm[1]; help.msg = l.note.slice(hm[0].length); }
    });
    if (x.st === '접수') own = null;
    return { own: own, help: help };
  }
  function meName() { return String((TH.me && TH.me.name) || ''); }
  function meAdm() { return !!((TH.me && TH.me.admin) || (fav() || {}).admin); }
  function sheet(title, body, okLab, onOk, left) {
    shClose(); css();   // (22f) 관리 쪽 화면에서는 팀 홈을 안 그려 꾸밈이 안 들어갔었음
    var ov = D.createElement('div'); ov.id = 'th-sh'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', title);
    ov.innerHTML = '<div class="th-bk" data-x="1"></div><div class="th-pn"><div class="th-hd"><button type="button" data-x="1">' + esc(left || (okLab ? '취소' : '닫기')) + '</button><b>' + esc(title) + '</b>' + (okLab ? '<button type="button" class="ok" data-ok="1">' + esc(okLab) + '</button>' : '<span style="min-width:64px"></span>') + '</div><div class="th-bd">' + body + '</div></div>';
    D.body.appendChild(ov); fab();
    ov.addEventListener('click', function (e) { var t = e.target; if (t.closest && t.closest('[data-x]')) { shClose(); return; } if (onOk && t.closest && t.closest('[data-ok]')) { onOk(); } });
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') shClose(); });
    try { var pn = ov.querySelector('.th-pn'); pn.setAttribute('tabindex', '-1'); pn.style.outline = 'none'; pn.focus(); } catch (e) {}   // 창에 초점 — 닫기·취소 테두리는 키보드로 옮길 때만
    return ov;
  }
  function shClose() { var o = D.getElementById('th-sh'); if (o) o.remove(); fab(); }
  function dot(n, kind) { var bg = kind === 'done' ? '#0F766E' : kind === 'now' ? '#E3F1EF' : '#fff', fg = kind === 'done' ? '#fff' : kind === 'now' ? '#0F766E' : '#8a939c', bd = kind === 'done' ? '0' : '2px solid ' + (kind === 'now' ? '#0F766E' : '#d1d5db'); return '<span class="th-dot" style="background:' + bg + ';color:' + fg + ';border:' + bd + '">' + n + '</span>'; }
  function stepHtml(S) { return '<div class="th-cd">' + S.map(function (s, i) { return '<div class="th-st">' + dot(i + 1, s[2]) + '<span><b style="font-size:17px">' + esc(s[0]) + '</b><span class="th-mu" style="display:block;margin-top:0">' + esc(s[1]) + '</span></span></div>'; }).join('') + '</div>'; }
  //  (22f · 코디네이터 12/23 · H173 "관리자는 지정한 선임이나 지정한일 할달받은사람이나 팀장 대리 관리자급만보이게") 관리 권한이 없는 직원:
  //   전에는 결재함·조직 설정·팀원을 자물쇠 달고 보여 주고(누르면 '권한을 받으면 열려요'), 관리비·퇴거는 그냥 열렸음 → 목록에서 뺌
  //   · 팀장·소장(FAV.admin) · 둘러보기 · 혼자 쓰는 개인 화면(PERS)은 그대로 · 그 일을 맡은 사람(위임 영역)은 자물쇠 없이 보임
  //   · 즐겨찾기에 이미 넣어 둔 것은 목록에서 이름이 없을 뿐(그리는 곳이 다 c[id] 있는 것만 그림) · 자료는 안 건드림
  //   · 자기 휴가 신청·결과는 원래 '휴가 신청'(근무 탭)이라 그대로
  function admCut(c) {
    if (!c || thTour()) return c; var F = fav(); if (!F || F.admin) return c;
    var dk = {}; try { (W.__HM && typeof W.__HM.dlgKeys === 'function' ? W.__HM.dlgKeys() : []).forEach(function (k) { dk[k] = 1; }); } catch (e) {}
    var FVx = {}; try { FVx = typeof FV !== 'undefined' && FV ? FV : {}; } catch (e) {}   // eslint-disable-line no-undef
    Object.keys(c).forEach(function (k) {
      var x = c[k]; if (!(x && x.lk === 'perm') && k !== 'fee') return;
      if (dk[k]) { if (x && x.lk === 'perm' && FVx[k] && typeof FVx[k][2] === 'function') c[k] = FVx[k]; return; }
      delete c[k];
    });
    return c;
  }
  function hideWrap() {
    if (PERS || typeof W.favCat !== 'function' || W.favCat.__thCut) return;
    var orig = W.favCat, f = function () { var c = orig.apply(this, arguments); try { return admCut(c); } catch (e) { return c; } };
    f.__thCut = 1; W.favCat = f;
  }
  TH.admCut = admCut;
  if (!PERS) { try { hideWrap(); } catch (e) {} setTimeout(function () { try { hideWrap(); } catch (e) {} }, 1500); }
  function thTour() { try { return !!(W.sessionStorage.getItem('sl:look') || W.sessionStorage.getItem('sl:cdtour')); } catch (e) { return false; } }
  //  (22f 하루 일 눌러 보기) 둘러보기에서 민원 올리기·처리 기록은 답이 비어 옴 → 옛 민원 화면(cwDraw)이 빈 답에 멈춰 아무 말 없이 칸만 지워졌음. 빈 답이면 알리고 그대로 둠
  (function cwWrap(n) { setTimeout(function () { var f = W.cwDraw; if (typeof f !== 'function') { if (n < 40) cwWrap(n + 1); return; } if (f.__th) return;
    var g = function (r) { if (!r || !r.cw) { try { W.toast(thTour() ? '둘러보기라 저장하지 않아요. 로그인하면 팀 모두에게 올라가요' : '받은 답이 비어 있어요. 다시 눌러 주세요', 4000); } catch (e) {} return; } return f.apply(this, arguments); };
    g.__th = 1; W.cwDraw = g; }, 300); })(0);
  function jobOpen(it) {
    TH.jit = it;
    var j = it.job, x = j.x, isCw = j.kind === 'cw', st = { done: '', why: '', help: false };
    var cs = isCw ? cwState(x) : { own: null, help: null }, me = meName(), mine = !!(cs.own && me && cs.own.who === me), adm = meAdm();
    var free = isCw && x.st === '접수' && !cs.own, take = isCw && !mine && !!cs.help && (cs.help.to === me || (cs.help.to === '관리자' && adm));
    var hb = helpTo();   // 담당 없음 → 제가 할게요 · 관리자에게 도움 요청이 왔으면 넘겨받기
    var canDo = isCw ? mine : !!j.can;
    var steps = isCw
      ? [['접수', (x.by || '') + ' · ' + String(x.at || '').slice(5, 16), 'done'],
         ['맡음', cs.own ? cs.own.who + (mine ? ' (나)' : '') + ' · ' + cs.own.at : '맡은 사람 없음', cs.own ? 'done' : 'now'],
         ['처리', x.st === '보류' ? '멈춤' : cs.own ? '하는 중' : '', cs.own ? 'now' : 'todo'],
         ['끝', '했어요를 누르면 완료로 바뀌어요', 'todo']]
      : [['지시', '본사 · ' + String(x.at || '').slice(5, 10) + (x.due ? ' · 기한 ' + md(x.due) : ''), 'done'], ['하기', '지금 할 차례', 'now'], ['보고', '했어요를 누르면 본사에 바로 보여요', 'todo']];
    //  (22f 고칠 것 10) 위 한 줄은 목록에서 가져온 글이라 맡은 뒤에도 '맡은 사람 없음'이 남았음(둘러보기: 창이 그대로 남아서) → 지금 상태로 고쳐 씀
    var sub = String(it.s || ''); if (isCw && cs.own) sub = sub.replace(/맡은 사람 없음/, mine ? '내가 하는 중' : cs.own.who + ' 님이 하는 중');
    var body = (String(it.t || '').length > 16 ? '<div style="margin:0 2px 4px;font-size:17px;font-weight:700">' + esc(it.t) + '</div>' : '') + '<div class="th-mu" style="margin:0 2px 10px">' + esc(sub) + '</div>' +   // (22f 채점 15) 제목이 길어 위에서 줄였으면 여기서 다 보임
      (!isCw && x.body ? '<div class="th-cd"><div style="white-space:pre-wrap;font-size:17px">' + esc(x.body) + '</div></div>' : '') +
      (cs.help ? '<div class="th-cd"><div class="th-mu" style="margin:0;color:' + RED + '">도움 요청 · ' + esc(cs.help.who) + ' ' + esc(cs.help.at) + ' → ' + esc(cs.help.to) + (cs.help.msg ? ' — ' + esc(cs.help.msg) : '') + '</div></div>' : '');
    //  단추는 단계 목록보다 위(스크롤 없이 누름) · 색 채운 단추는 한 번에 하나
    if (free || take) body += '<button type="button" class="th-big" id="th-take" style="margin-top:0">' + (take ? '제가 할게요 (넘겨받기)' : '제가 할게요') + '</button><div class="th-mu" style="margin:6px 2px 12px">누르면 이름과 시각이 남고, 팀 모두에게 하는 사람이 보여요.</div>';
    else if (isCw && !mine) body += '<div class="th-cd"><div class="th-mu" style="margin:0">' + (cs.own ? esc(cs.own.who) + ' 님이 하고 있어요.' : '지금은 볼 수만 있어요.') + '</div></div>';
    if (canDo) {
      body += '<div id="th-pick" class="th-two"><button type="button" class="th-fill" data-dn="ok">했어요</button>' + (isCw ? '<button type="button" data-dn="ng">못 했어요</button>' : '') + '</div>' +
        '<div id="th-form" hidden><div class="th-q" id="th-fq" style="margin:2px 2px 8px"></div>' +
        '<div id="th-why" hidden><label class="th-l" style="margin-top:0">이유</label><div class="th-ch">' + WHY.map(function (w) { return '<button type="button" data-why="' + esc(w) + '" aria-pressed="false">' + esc(w) + '</button>'; }).join('') + '</div></div>' +
        '<label class="th-l" for="th-cmt">코멘트 (안 적어도 돼요)</label><textarea id="th-cmt" maxlength="300" placeholder="예: 펌프 압력 정상으로 돌림"></textarea>' +
        //  (22f 채점표 ② '했어요에 사진') 끝낸 사진: 적기를 누르면 처리 기록을 남긴 뒤 같은 사진을 보고 대화방에 '[민원 #번호 끝냄]'으로 올림(서버에 새 요청 없이)
        (TH.tf && TH.tf.full ? '' : '<div class="th-two" id="th-dph" style="margin-top:10px"><button type="button" data-dcap="cam">사진 찍기</button><button type="button" data-dcap="pick">앨범에서</button></div><input type="file" id="th-dcam" accept="image/*" capture="environment" hidden><input type="file" id="th-dpick" accept="image/*" multiple hidden><div class="th-th" id="th-dths"></div><div class="th-mu" id="th-dnote" hidden></div>') +
        '<div class="th-mu">키보드의 마이크를 누르면 말로 적을 수 있어요. ' + (isCw ? '코멘트는 민원 처리 기록에 남아요.' : '코멘트는 본사가 보는 결과 메모로 가요.') + '</div>' +
        '<button type="button" class="th-big" id="th-go">적기</button><button type="button" class="th-lnk" data-back="1">다시 고르기</button></div>';
    }
    if (isCw && mine) body += '<div class="th-lnks" id="th-sm"><button type="button" class="th-lnk" data-help="1">도움 요청</button><button type="button" class="th-lnk" data-drop="1">내려놓기</button></div>' +
      '<div id="th-hp" hidden><div class="th-cd" style="margin-top:4px"><div class="th-q" style="font-size:18px">' + (hb ? esc(hb.name) + ' 님에게 도움 요청' : '관리자에게 도움 요청') + '</div>' +
      (hb && hb.tel ? '<a class="th-call" href="tel:' + esc(String(hb.tel).replace(/[^0-9+]/g, '')) + '">' + esc(hb.name) + ' 님에게 전화</a>' : '') +
      '<label class="th-l" for="th-hcm">무엇을 도와 달라고 할까요? (안 적어도 돼요)</label><textarea id="th-hcm" maxlength="200" placeholder="예: 업체 불러야 할 것 같아요"></textarea>' +
      '<button type="button" class="th-big" id="th-hgo">민원 전달</button><div class="th-mu" style="margin-top:6px">민원 내용과 지금까지 한 기록이 같이 가요. ' + (hb ? esc(hb.name) + ' 님이' : '관리자가') + ' 넘겨받기 전까지는 내가 맡은 그대로예요.</div></div></div>';
    body += stepHtml(steps);
    var ov = sheet(it.t, body, '', shClose), DP = [];
    function dthumbs() { var b = ov.querySelector('#th-dths'), n = ov.querySelector('#th-dnote'); if (!b) return; b.innerHTML = DP.map(function (q, i) { return '<div><img alt="끝낸 사진 ' + (i + 1) + '" src="data:image/jpeg;base64,' + q + '"><button type="button" data-drm="' + i + '" aria-label="사진 ' + (i + 1) + ' 빼기">✕</button></div>'; }).join(''); if (n) { n.hidden = !DP.length; n.textContent = DP.length ? '사진 ' + DP.length + '장은 적기를 누르면 보고 대화방에 이 일 번호와 같이 올라가요.' : ''; } }
    function dadd(el) { var fs = [].slice.call(el.files || []).slice(0, 6 - DP.length); el.value = ''; if (!fs.length) return; if (typeof W.shrink !== 'function') { toast('사진을 열 수 없어요'); return; } Promise.all(fs.map(W.shrink)).then(function (a) { DP = DP.concat(a).slice(0, 6); dthumbs(); }, function () { toast('사진을 열 수 없어요'); }); }
    function dsend(cm) {
      try {
        if (typeof W.tab !== 'function' || typeof W.rmGo !== 'function' || typeof W.talkSend !== 'function' || !D.getElementById('tx')) throw new Error('x');
        W.tab('talk'); W.rmGo('@보고'); PICS = DP.slice();   // eslint-disable-line no-undef
        //  (22f 마지막 확인 · 서류 뽑기) 끝낸 사진을 보드판 사진으로도 올림 — 공사명 '민원 #번호 호실' 로 묶여, 있는 사진대지(photoDoc)가 이 일 한 건만 뽑음
        try { BOARD = { p: docName(x, isCw), k: isCw ? '민원 처리' : '지시 처리', l: x.ho ? x.ho + '호' : '', c: bdTxt(x, isCw, it, cm), g: st.done === 'ok' ? '작업 후' : '작업 중' }; } catch (q) {}   // eslint-disable-line no-undef
        D.getElementById('tx').value = ('[' + (isCw ? '민원 #' + x.no : '지시 #' + x.no) + ' ' + (st.done === 'ok' ? '끝냄' : '못 함') + '] ' + String(it.t || '') + (cm ? ' — ' + cm : '')).slice(0, 500);
        W.talkSend(); TH.at = 0;
      } catch (er) { toast('처리 기록은 남았어요. 사진은 보고 대화방에서 다시 올려 주세요'); }
    }
    ['th-dcam', 'th-dpick'].forEach(function (id) { var f = ov.querySelector('#' + id); if (f) f.addEventListener('change', function () { dadd(this); }); });
    function sync() {
      var pk = ov.querySelector('#th-pick'), fm = ov.querySelector('#th-form'), hp = ov.querySelector('#th-hp'), sm = ov.querySelector('#th-sm');
      if (pk) pk.hidden = !!st.done || st.help; if (fm) fm.hidden = !st.done; if (hp) hp.hidden = !st.help; if (sm) sm.hidden = !!st.done || st.help;
      [].forEach.call(ov.querySelectorAll('[data-why]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-why') === st.why)); });
      var w = ov.querySelector('#th-why'), g = ov.querySelector('#th-go'), q = ov.querySelector('#th-fq');
      if (w) w.hidden = st.done !== 'ng'; if (q) q.textContent = st.done === 'ng' ? '못 했어요' : '했어요';
      if (g) { var ok = st.done === 'ok' || (st.done === 'ng' && !!st.why); g.disabled = !ok; g.textContent = st.done === 'ok' ? '했어요로 적기' : st.why ? '못 했어요로 적기' : '이유를 골라 주세요'; }
    }
    function done(r, msg) { shClose(); toast(msg + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); try { if (isCw && r && r.cw && typeof W.cwDraw === 'function') W.cwDraw(r); } catch (q) {} refresh(true); }
    function busy(t, lab) { t.disabled = true; t.textContent = lab; }
    function fail(t, lab) { return function (er) { t.disabled = false; t.textContent = lab; toast(String(er && er.message || '적지 못했어요')); }; }
    ov.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-dn],[data-why],[data-help],[data-drop],[data-back],#th-go,#th-take,#th-hgo,[data-dcap],[data-drm]') : null; if (!t || t.disabled) return;
      if (t.hasAttribute('data-dcap')) { var fi = ov.querySelector(t.getAttribute('data-dcap') === 'cam' ? '#th-dcam' : '#th-dpick'); if (fi) fi.click(); return; }
      if (t.hasAttribute('data-drm')) { DP.splice(+t.getAttribute('data-drm'), 1); dthumbs(); return; }
      if (t.hasAttribute('data-dn')) { st.done = t.getAttribute('data-dn'); st.why = ''; st.help = false; sync(); try { ov.querySelector('#th-cmt').focus(); } catch (q) {} return; }
      if (t.hasAttribute('data-back')) { st.done = ''; st.why = ''; st.help = false; sync(); return; }
      if (t.hasAttribute('data-why')) { st.why = t.getAttribute('data-why'); sync(); return; }
      if (t.hasAttribute('data-help')) { st.help = !st.help; st.done = ''; sync(); if (st.help) try { ov.querySelector('#th-hcm').focus(); } catch (q) {} return; }
      if (t.hasAttribute('data-drop')) { busy(t, '내려놓는 중…'); call('cwLog', { no: x.no, st: '접수', note: '내려놓기' }).then(function (r) { done(r, '내려놓았어요. 다른 사람이 맡을 수 있어요'); }, fail(t, '내려놓기')); return; }
      if (t.id === 'th-take') { claim(x, take, t); return; }
      if (t.id === 'th-hgo') { var hc = String((ov.querySelector('#th-hcm') || {}).value || '').trim(); busy(t, '전달하는 중…'); call('cwLog', { no: x.no, st: x.st, note: '[도움 요청 → ' + (hb ? hb.name : '관리자') + ']' + (hc ? ' ' + hc : '') }).then(function (r) { done(r, (hb ? hb.name + ' 님' : '관리자') + '에게 전달했어요'); }, fail(t, '민원 전달')); return; }
      if (t.id === 'th-go') {
        var cm = String((ov.querySelector('#th-cmt') || {}).value || '').trim(); busy(t, '적는 중…');
        var p = isCw ? call('cwLog', { no: x.no, st: st.done === 'ok' ? '완료' : '보류', note: st.done === 'ok' ? cm : '[' + st.why + ']' + (cm ? ' ' + cm : '') }) : call('hqdDone', { no: x.no, memo: cm });
        p.then(function (r) { done(r, st.done === 'ok' ? '했어요로 적었어요' : '못 했어요로 적었어요'); var np = DP.length; if (np) dsend(cm); if (st.done === 'ok') setTimeout(function () { docAsk(it.t, np, docName(x, isCw)); }, 400); }, function (er) { t.disabled = false; sync(); toast(String(er && er.message || '적지 못했어요')); });
      }
    });
    sync();
  }

  //  (22f 고칠 것 13 · 채점 '끝낸 일 → 서류') 했어요 뒤 한 장: 끝낸 일을 서류로 남기는 길 — 사진대지(있는 기능) · 업무일지(자동으로 들어감)
  //  (22f 마지막 확인 2) QR 사진 읽기: BarcodeDetector(안드로이드 크롬) → 없으면 jsQR(jq.js, 아이폰 사파리 등)을 그때 받아 읽음. 손으로 적기는 못 읽었을 때 · 카메라 없는 PC 에서만
  function coarse() { try { return W.matchMedia('(pointer: coarse)').matches; } catch (e) { return true; } }
  var JQ = null;
  function jqLoad() { if (W.jsQR) return Promise.resolve(W.jsQR); if (JQ) return JQ; JQ = new Promise(function (ok, bad) { var src = W.__SLJQ; if (!src) { bad(new Error('x')); return; } var sc = D.createElement('script'); sc.src = src; sc.onload = function () { W.jsQR ? ok(W.jsQR) : bad(new Error('x')); }; sc.onerror = function () { JQ = null; bad(new Error('x')); }; (D.head || D.documentElement).appendChild(sc); }); return JQ; }
  function qrRead(file) {
    var bm = W.createImageBitmap ? W.createImageBitmap(file) : Promise.reject(new Error('x'));
    if ('BarcodeDetector' in W) return bm.then(function (b) { return new W.BarcodeDetector({ formats: ['qr_code'] }).detect(b); }).then(function (a) { if (!a.length) throw new Error('x'); return a[0].rawValue; });
    return Promise.all([bm, jqLoad()]).then(function (z) { var b = z[0], sc = Math.min(1, 1200 / Math.max(b.width, b.height)), w = Math.round(b.width * sc), h = Math.round(b.height * sc), c = D.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d'); x.drawImage(b, 0, 0, w, h); var r = z[1](x.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'attemptBoth' }); if (!r || !r.data) throw new Error('x'); return r.data; });
  }
  function qrRoute(v) {
    v = String(v || '').trim(); var u = v.toUpperCase();
    if (/^EQ:/.test(u)) { if (typeof W.eqOpen === 'function') { if (!PERS && typeof W.tab === 'function') try { W.tab('eq'); } catch (e) {} setTimeout(function () { W.eqOpen(u.slice(3)); }, 300); } else if (typeof W.qrGo === 'function') W.qrGo(u); else toast('설비 QR이에요. 설비 화면에서 열어 주세요'); return; }
    if (/^FAC:|Q\d{4}/.test(u) && typeof W.qrGo === 'function') { W.qrGo(u); return; }
    toast('시설 앱 QR이 아니에요' + (v ? ': ' + v.slice(0, 20) : ''));
  }
  function qrManual() { var ask = typeof W.uiP === 'function' ? W.uiP('스티커 아래 코드 (예: Q0001 · E001)') : Promise.resolve(W.prompt('스티커 아래 코드 (예: Q0001 · E001)')); Promise.resolve(ask).then(function (c) { c = String(c || '').trim().toUpperCase(); if (!c) return; qrRoute(/^E\d{3,}$/.test(c) ? 'EQ:' + c : /^Q\d{4}$/.test(c) ? 'FAC:' + c : c); }); }
  TH.qrRead = qrRead;
  //  팀 화면 '설비 QR 찍기'(전체 기능)도 같은 읽기로: 아이폰도 카메라 → 읽기(전: BarcodeDetector 없으면 바로 손으로 적기)
  if (!PERS) { var eqIv = setInterval(function () { if (typeof W.eqScanFile !== 'function') return; clearInterval(eqIv);
    W.eqScanFile = function (el) { var f = el.files && el.files[0]; el.value = ''; if (!f) return; qrRead(f).then(qrRoute, function () { toast('QR을 못 읽었어요. 코드를 적어 주세요'); qrManual(); }); };
    W.eqScan = function () { var c = D.getElementById('eq-cam'); if (c && coarse()) c.click(); else qrManual(); }; }, 500); setTimeout(function () { clearInterval(eqIv); }, 30000); }
  //  (22f 작은 것 6) 사진대지 내용 칸에 무슨 민원이었는지 + 한 일 — 입주민 이름·전화는 넣지 않음(전화 꼴 숫자는 지움, 이름 칸은 원래 없음)
  function bdTxt(x, isCw, it, cm) {
    var cut = function (v) { return String(v || '').replace(/0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}/g, '').replace(/\s+/g, ' ').trim(); };
    var what = cut(x && x.t || it && it.t), did = cut(cm);
    if (what && x && x.tel) what = what.split(String(x.tel)).join('').trim();
    return ((isCw ? '민원: ' : '지시: ') + (what || '-') + (did && did !== what ? ' · 한 일: ' + did : '')).slice(0, 200);
  }
  function docName(x, isCw) { return (isCw ? '민원 #' : '지시 #') + x.no + (x.ho ? ' ' + x.ho + '호' : ''); }
  //  (22f 고칠 것 13 · 마지막 확인) 했어요 뒤 한 장: 방금 끝낸 그 일 한 건이 채워진 사진대지(있는 photoDoc · 현장 사진대지 양식이 있으면 그 양식, 마스터 나6·나8)
  //   사진은 dsend 가 보드판 사진(공사명 = 이 일 이름)으로 올림 → 같은 이름·오늘 날짜로 뽑으면 이 일 사진만. 사진이 없으면 사진대지 대신 보고만
  function docAsk(title, np, pname) {
    var c = cat(), R = [];
    if (np) R.push(['pd', '이 일 사진대지 PDF 만들기', '사진 ' + np + '장 · 일 이름 · 위치 · 처리 내용이 채워져요']);
    if (has('report')) R.push(['rp', '보고로 올리기', '보고 대화방에 끝낸 일을 한 줄로']);
    if (!R.length) return;
    var body = '<div class="th-cd"><div class="th-q">끝냈어요. 서류로도 남길까요?</div><div class="th-mu">' + esc(title || '') + ' · 오늘 업무일지에는 따로 안 해도 들어가요.' + (np ? '' : ' 사진이 없어 사진대지는 만들지 않아요.') + '</div></div>' +
      R.map(function (r) { return '<button type="button" class="th-big" style="margin-top:10px;background:#fff;color:var(--c-pri-tx,#0F766E);border:1px solid #d1d5db" data-da="' + r[0] + '">' + esc(r[1]) + '<span style="display:block;font-size:13.5px;font-weight:500;color:' + GRAY + ';margin-top:2px">' + esc(r[2]) + '</span></button>'; }).join('') +
      '<div class="th-mu" id="th-dres" role="status" style="margin-top:10px"></div><button type="button" class="th-lnk" data-x="1" style="margin-top:8px">괜찮아요</button>';
    var ov = sheet('서류로 남기기', body, '', null, '닫기'), res = ov.querySelector('#th-dres'), tries = 0;
    function make(btn) {
      if (thTour()) { res.innerHTML = '둘러보기라 서류를 만들지 않아요. 로그인하면 <b>' + esc(pname) + ' 사진대지</b> PDF가 이 자리에 바로 나와요.'; return; }
      btn.disabled = true; res.textContent = '만드는 중… (사진이 올라가는 동안 잠깐 걸려요)';
      var T = today();
      call('photoDoc', { from: T, to: T, p: pname, k: '', send: '', note: '', sig: '' }).then(function (r) {
        btn.disabled = false;
        res.innerHTML = '<b>' + esc(r.title || pname) + '</b> · ' + (+r.n || 0) + '장<br>' + (r.pdf ? '<a href="' + esc(r.pdf) + '" target="_blank" rel="noopener">PDF 열기 · 저장</a>' : '') + (r.doc ? ' · <a href="' + esc(r.doc) + '" target="_blank" rel="noopener">문서로 고치기</a>' : '');
      }, function (er) {
        var m = String(er && er.message || '');
        if (/보드판 사진이 없/.test(m) && tries < 6) { tries++; res.textContent = '사진이 아직 올라가는 중이에요… (' + tries + ')'; setTimeout(function () { make(btn); }, 4000); return; }
        btn.disabled = false; res.textContent = m || '만들지 못했어요';
      });
    }
    ov.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('[data-da]') : null; if (!t) return; var k = t.getAttribute('data-da');
      if (k === 'pd') { make(t); return; }
      shClose(); if (k === 'rp') { try { var f = c.report; if (f) f[2](); } catch (q) {} } });
  }
  // ---------- 사진·글로 적기 ----------
  function guess(text, photos) {
    var s = String(text || ''), g = { dong: '', ho: '', date: '', time: '' };
    var sp = s.replace(/0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}/g, ' ');   // (12/24) 전화번호(010-1234-…)를 동·호(102-508)로 짐작하지 않게 — 동·호 짐작은 번호를 뺀 글에서
    var m = /(\d{2,4})\s*-\s*(\d{2,4})(?!\d)(?!\s*(?:원|개|대|명|시|분|일|월|년|번|층|m|M))/.exec(sp); if (m) { g.dong = m[1]; g.ho = m[2]; }   // 102-508 = 102동 508호
    m = /(\d{1,4})\s*동(?![작물안])/.exec(sp); if (m) g.dong = m[1];
    m = /(\d{1,4})\s*호(?![스수])/.exec(sp); if (m) g.ho = m[1];
    var T = today();
    if (/모레/.test(s)) g.date = addDay(T, 2); else if (/내일/.test(s)) g.date = addDay(T, 1); else if (/오늘/.test(s)) g.date = T;
    m = /(\d{1,2})\s*월\s*(\d{1,2})\s*일/.exec(s);
    if (m) { var y = +T.slice(0, 4), mo = +m[1], d = +m[2]; if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) { var dd = y + '-' + (mo < 10 ? '0' : '') + mo + '-' + (d < 10 ? '0' : '') + d; if (dd < T) dd = (y + 1) + dd.slice(4); g.date = dd; } }
    m = /(오전|오후)?\s*(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분|\s*반)?/.exec(s) || null;
    if (m) { var hh = +m[2], mm = m[3] ? +m[3] : /반/.test(m[0]) ? 30 : 0; if (m[1] === '오후' && hh < 12) hh += 12; if (hh <= 23 && mm <= 59) g.time = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm; }
    var plan = /(점검|회의|방문|교육|예정|검사|공사|소독|작업|미팅|청소)/.test(s);
    var cw = /(누수|새요|새고|샌다|안\s*나|고장|막힘|막혔|소음|냄새|안\s*켜|안\s*들어|정전|단수|민원|세대|요청|문의|깨졌|깨짐|파손|벌레|안\s*돼|안\s*됨)/.test(s);
    g.kind = g.date && plan ? 'cal' : (cw || g.ho) ? 'cw' : 'rep';
    return g;
  }
  var KIND = { cw: '민원', rep: '보고', cal: '일정', aj: '업무 기록' };
  function kinds() { var L = []; if (PERS) { L.push('cw'); if (typeof W.ajRun === 'function') L.push('aj'); L.push('cal'); return L; } if (has('cwAdd') || has('cw')) L.push('cw'); if (has('report')) L.push('rep'); if (has('cal')) L.push('cal'); return L; }
  function capOpen(fix) {
    var K = kinds(); if (!K.length) { toast('이 현장은 적을 곳이 꺼져 있어요'); return; }
    if (typeof fix !== 'string' || K.indexOf(fix) < 0) fix = '';
    var S = { photos: [], kind: fix, touched: !!fix };
    var body = '<div class="th-cd"><div class="th-q" id="th-ask">무엇을 적을까요?</div><div class="th-mu">사진을 찍거나 글로 적으면 종류와 장소를 짐작해서 물어봐요. 누르기 전에는 저장하지 않아요.</div></div>' +
      (TH.tf && TH.tf.full ? '<div class="th-mu" id="th-nopic" style="color:#B91C1C">사진은 지금 저장할 수 없어요. 팀 파일이 거의 찼어요. 글은 그대로 저장돼요.</div>' :
      '<div class="th-two"><button type="button" data-cap="cam">사진 찍기</button><button type="button" data-cap="pick">앨범에서</button></div>') +
      //  (22f 고칠 것 8) 있는 설비 QR(사4) 찍기를 이 창에서 한 번에 — 새로 만들지 않음. 순찰 QR 스티커(FAC:)도 같은 카메라로 읽어 팀 길 tlScan 에 적음
      (PERS || (cat().eqScan && !cat().eqScan.lk) ? '<button type="button" class="th-s" data-qr="1" style="margin-top:10px;width:100%">QR 찍기 · 설비 이력 · 순찰 체크</button><input type="file" id="th-qr" accept="image/*" capture="environment" hidden>' : '') +
      '<input type="file" id="th-cam" accept="image/*" capture="environment" hidden><input type="file" id="th-pick" accept="image/*" multiple hidden>' +
      '<div class="th-th" id="th-ths"></div>' +
      (W.__SLOCR ? '<button type="button" class="th-s" id="th-ocr" hidden style="margin-top:10px;width:100%">사진 속 글자 읽기 (폰 안에서)</button>' : '') +
      '<label class="th-l" for="th-tx">내용</label><textarea id="th-tx" maxlength="500" placeholder="예: 102동 지하 펌프실 급수 안 나옴"></textarea>' +
      '<div class="th-mu">키보드의 마이크를 누르면 말로 적을 수 있어요.</div>' +
      '<label class="th-l">종류</label><div class="th-ch" id="th-kd">' + K.map(function (k) { return '<button type="button" data-kd="' + k + '" aria-pressed="false">' + KIND[k] + '</button>'; }).join('') + '</div>' +
      '<div id="th-pl"><div class="th-row2"><span><label class="th-l" for="th-dong">동</label><input type="text" id="th-dong" inputmode="numeric" placeholder="예: 102"></span><span><label class="th-l" for="th-ho">호</label><input type="text" id="th-ho" inputmode="numeric" placeholder="예: 812"></span></div></div>' +
      '<div id="th-dt" hidden><label class="th-l">날짜와 시간</label><div class="th-row2"><input type="date" id="th-d" aria-label="날짜"><input type="time" id="th-t" aria-label="시간 (안 적어도 돼요)"></div></div>' +
      '<div class="th-mu" id="th-note"></div>' +
      '<button type="button" class="th-big" id="th-save" disabled>내용을 적어 주세요</button>' +
      (PERS ? '<div class="th-two" style="margin-top:10px">' + (typeof W.datOpen === 'function' ? '<button type="button" data-pg="datOpen">자료 올리기</button>' : '') + (typeof W.jnOpen === 'function' ? '<button type="button" data-pg="jnOpen">오늘 업무일지</button>' : '') + '</div>' : '');   // 관리 쪽 [적기]에만 있던 두 길
    var ov = sheet(fix === 'cw' ? '민원 접수' : '새로 적기', body, '', null, '취소');   // 적기 단추는 아래 하나만
    var $ = function (id) { return ov.querySelector('#' + id); };
    function upd(auto) {
      var tx = $('th-tx').value.trim();
      if (auto) {
        var g = guess(tx, S.photos);
        if (K.indexOf(g.kind) < 0) g.kind = K[0];
        if (!S.touched) S.kind = g.kind;   // 종류를 고른(또는 민원 접수로 연) 뒤에도 장소·날짜 짐작은 계속
        if (!$('th-dong').dataset.e) $('th-dong').value = g.dong; if (!$('th-ho').dataset.e) $('th-ho').value = g.ho;
        if (!$('th-d').dataset.e) $('th-d').value = g.date || ''; if (!$('th-t').dataset.e) $('th-t').value = g.time || '';
      }
      if (!S.kind) S.kind = K[0];
      [].forEach.call(ov.querySelectorAll('[data-kd]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-kd') === S.kind)); });
      $('th-dt').hidden = S.kind !== 'cal'; $('th-pl').hidden = S.kind === 'cal';
      var dong = $('th-dong').value.trim(), ho = $('th-ho').value.trim(), place = (dong ? dong + '동 ' : '') + (ho ? ho + '호 ' : '');
      var okk = S.kind === 'rep' ? !!(tx || S.photos.length) : S.kind === 'cal' ? !!(tx && $('th-d').value) : !!tx;
      var ask = !okk ? '무엇을 적을까요?' : S.kind === 'cal' ? md($('th-d').value) + ' 일정으로 적을까요?' : place.trim() + (place ? ' ' : '') + KIND[S.kind] + '으로 적을까요?';
      if (S.kind === 'rep' && okk) ask = (place ? place.trim() + ' ' : '') + '보고로 올릴까요?';
      $('th-ask').textContent = ask.replace(/^\s+/, '');
      var pn = PERS && S.photos.length ? ' 사진 ' + S.photos.length + '장은 자료 올리기(사진)에 같이 들어가요.' : '';
      $('th-note').textContent = S.kind === 'cw' ? '민원 목록에 올라가고 같은 현장 사람이 봐요.' + (pn || (S.photos.length ? ' 사진은 민원에 붙지 않아요. 사진도 보내려면 보고를 고르세요.' : ''))
        : S.kind === 'aj' ? '오늘 업무일지에 한 줄로 들어가요.' + pn
        : S.kind === 'rep' ? '보고 대화방에 ' + (S.photos.length ? '사진 ' + S.photos.length + '장과 ' : '') + '글이 올라가요.' : (PERS ? '내 일정에 들어가요.' + pn : '같은 현장이 보는 공용 일정에 들어가요.');
      var b = $('th-save'); b.disabled = !okk; b.textContent = okk ? KIND[S.kind] + (S.kind === 'rep' ? '로 올리기' : '으로 적기') : S.kind === 'cal' && tx ? '날짜를 골라 주세요' : '내용을 적어 주세요';
      var oc = $('th-ocr'); if (oc) oc.hidden = !S.photos.length;
    }
    function thumbs() {
      $('th-ths').innerHTML = S.photos.map(function (p, i) { return '<div><img alt="찍은 사진 ' + (i + 1) + '" src="data:image/jpeg;base64,' + p + '"><button type="button" data-rm="' + i + '" aria-label="사진 ' + (i + 1) + ' 빼기">✕</button></div>'; }).join('');
      upd(true);
    }
    function qrPicked(el) { var f = el.files && el.files[0]; el.value = ''; if (!f) return; shClose(); toast('QR 읽는 중…'); qrRead(f).then(function (v) { qrRoute(v); }, function () { toast('QR을 못 읽었어요. 코드를 적어 주세요'); qrManual(); }); }
    function addFiles(el) {
      var fs = [].slice.call(el.files || []).slice(0, 6 - S.photos.length); el.value = ''; if (!fs.length) return;
      if (typeof W.shrink !== 'function') { toast('사진을 열 수 없어요'); return; }
      Promise.all(fs.map(W.shrink)).then(function (a) { S.photos = S.photos.concat(a).slice(0, 6); thumbs(); }, function () { toast('사진을 열 수 없어요'); });
    }
    $('th-cam').addEventListener('change', function () { addFiles(this); });
    $('th-pick').addEventListener('change', function () { addFiles(this); });
    if ($('th-qr')) $('th-qr').addEventListener('change', function () { qrPicked(this); });
    $('th-tx').addEventListener('input', function () { upd(true); });
    ['th-dong', 'th-ho', 'th-d', 'th-t'].forEach(function (id) { $(id).addEventListener('input', function () { this.dataset.e = '1'; upd(false); }); });
    ov.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-cap],[data-qr],[data-pg],[data-kd],[data-rm],#th-ocr,#th-save') : null; if (!t) return;
      if (t.hasAttribute('data-pg')) { var pf = W[t.getAttribute('data-pg')]; shClose(); if (typeof pf === 'function') setTimeout(function () { try { pf(); } catch (x) {} }, 60); return; }
      if (t.hasAttribute('data-qr')) { if (!coarse()) { shClose(); qrManual(); return; } var qi = $('th-qr'); if (qi) qi.click(); return; }   // (22f 마지막 확인 2) 폰: 누르는 그 자리에서 카메라를 바로 엶(전: 창을 닫고 한 박자 뒤에 열어 아이폰은 막히고, BarcodeDetector 없는 폰은 손으로 적기만)
      if (t.hasAttribute('data-cap')) { $(t.getAttribute('data-cap') === 'cam' ? 'th-cam' : 'th-pick').click(); return; }
      if (t.hasAttribute('data-kd')) { S.kind = t.getAttribute('data-kd'); S.touched = true; upd(false); return; }
      if (t.hasAttribute('data-rm')) { S.photos.splice(+t.getAttribute('data-rm'), 1); thumbs(); return; }
      if (t.id === 'th-ocr') {
        if (!W.__SLOCR || !S.photos.length) return; t.disabled = true; t.textContent = '글자 읽는 중… (처음엔 조금 걸려요)';
        W.__SLOCR.read(S.photos[S.photos.length - 1], 'image/jpeg', 'text').then(function (r) {
          var got = String(r && r.text || '').replace(/\s+/g, ' ').trim().slice(0, 300); t.disabled = false; t.textContent = '사진 속 글자 읽기 (폰 안에서)';
          if (!got) { toast('읽을 글자가 없어요'); return; }
          var tx = $('th-tx'); tx.value = (tx.value.trim() ? tx.value.trim() + ' ' : '') + got; upd(true); toast('읽은 글자를 내용에 넣었어요. 틀린 곳은 고쳐 주세요');
        }, function (er) { t.disabled = false; t.textContent = '사진 속 글자 읽기 (폰 안에서)'; toast(String(er && er.message || '글자를 읽지 못했어요')); });
        return;
      }
      if (t.id === 'th-save') save();
    });
    function save() {
      var b = $('th-save'); if (b.disabled) return;
      var tx = $('th-tx').value.trim(), dong = $('th-dong').value.trim().replace(/[^0-9A-Za-z가-힣-]/g, ''), ho = $('th-ho').value.trim().replace(/[^0-9A-Za-z-]/g, '');
      b.disabled = true; b.textContent = '적는 중…';
      var fail = function (er) { b.disabled = false; upd(false); toast(String(er && er.message || '적지 못했어요')); };
      //  (22f 마지막 확인 4) 개인·관리자 화면: 사진은 '자료 올리기'(사진)로 같이 올림 — 관리 쪽 창에 있던 길(datUp) 그대로
      var pup = function (msg) { var P = PERS && !thTour() ? S.photos.slice() : []; shClose(); if (!P.length) { toast(msg); return; } var i = 0, nm = today().replace(/-/g, '') + '_' + kst().toISOString().slice(11, 16).replace(':', ''); (function next() { if (i >= P.length) { toast(msg + ' · 사진 ' + P.length + '장은 자료 올리기(사진)에'); return; } var k = i++; call('datUp', { name: nm + '_' + (k + 1) + '.jpg', mime: 'image/jpeg', b64: P[k], kind: '사진' }).then(next, function () { toast(msg + ' · 사진은 못 올렸어요'); }); })(); };
      if (S.kind === 'aj') {
        call('ajAdd', { date: '', ho: ho, text: ((dong && tx.indexOf(dong + '동') < 0 ? dong + '동 ' : '') + tx), st: '완료', a: '' }).then(function (r) { pup('업무 기록으로 적었어요 · 오늘 업무일지에 들어가요' + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); }, fail);
        return;
      }
      if (PERS && S.kind === 'cal') {
        var cs = D.getElementById('ca-cat'), cat0 = cs && cs.options && cs.options[0] ? cs.options[0].value : '업무';
        call('calAdd', { date: $('th-d').value, time: $('th-t').value, title: tx, cat: cat0, shared: false }).then(function (r) { pup('일정으로 적었어요' + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); }, fail);
        return;
      }
      if (S.kind === 'cw') {
        var text = (dong && tx.indexOf(dong + '동') < 0 ? dong + '동 ' : '') + tx;
        call('cwAdd', { ho: ho, tel: '', text: text }).then(function (r) { if (PERS) pup('민원으로 적었어요' + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); else { shClose(); toast('민원으로 적었어요' + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); } try { if (r && r.cw && typeof W.cwDraw === 'function') W.cwDraw(r); } catch (q) {} refresh(true); }, fail);
      } else if (S.kind === 'cal') {
        call('add', { date: $('th-d').value, time: $('th-t').value, title: tx, memo: '' }).then(function (r) { shClose(); toast('일정으로 적었어요' + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); refresh(true); }, fail);
      } else {
        var place = (dong ? dong + '동 ' : '') + (ho ? ho + '호 ' : '');
        try {
          if (typeof W.tab !== 'function' || typeof W.rmGo !== 'function' || typeof W.talkSend !== 'function' || !D.getElementById('tx')) throw new Error('보고 대화방을 열지 못했어요');
          W.tab('talk'); W.rmGo('@보고');
          PICS = S.photos.slice();   // eslint-disable-line no-undef
          var el = D.getElementById('tx'); el.value = (place + tx).trim();
          var pc = D.getElementById('pc'); if (pc) pc.classList.add('hide');
          shClose(); W.talkSend(); TH.at = 0;
        } catch (er) { fail(er); }
      }
    }
    upd(true);
  }

  // ---------- 떠 있는 [사진·글로 적기] ----------
  function homeOn() { var hm = D.getElementById('p-home'); return !!(hm && !hm.classList.contains('hide')); }
  function fab() {
    var f = D.getElementById('th-fab');
    if (!f) { css(); f = D.createElement('button'); f.type = 'button'; f.id = 'th-fab'; f.innerHTML = ic('plus') + '<span>사진·글로 적기</span>'; f.addEventListener('click', function () { capOpen(); }); D.body.appendChild(f); }
    var pg = D.getElementById('sx-pg'), pgk = pg ? pg.getAttribute('data-k') : '';   // (22f 작은 것 1) 팀장 관리자 홈·경비일지 창 위에도(PC) · 관리·개인·본사 홈도
    var on = (homeOn() || pgk === 'tadm' || pgk === 'tlg') && !D.getElementById('th-sh') && !D.getElementById('sx-sh') && !D.getElementById('hm-ov') && (!pg || pgk === 'tadm' || pgk === 'tlg') && !D.getElementById('sx-news') && kinds().length > 0;
    D.documentElement.classList.toggle('th-fab', on);
  }

  // ---------- 붙이기: 홈을 그릴 때마다 · 탭을 바꿀 때마다 ----------
  function hook() {
    if (typeof W.favDraw === 'function' && !W.favDraw.__th) {
      var fd = W.favDraw, nf = function () { var r = fd.apply(this, arguments); try { if (TH.on) refresh(false); } catch (e) {} try { fab(); } catch (e) {} return r; };
      nf.__th = 1; W.favDraw = nf; try { favDraw = nf; } catch (e) {}   // eslint-disable-line no-undef
    }
    if (typeof W.tab === 'function' && !W.tab.__th) {
      var tb = W.tab, nt = function () { var r = tb.apply(this, arguments); try { fab(); } catch (e) {} return r; };
      nt.__th = 1; W.tab = nt; try { tab = nt; } catch (e) {}   // eslint-disable-line no-undef
    }
    if (typeof W.loadAll === 'function' && !W.loadAll.__th) {
      var la = W.loadAll, nl = function () { TH.at = 0; return la.apply(this, arguments); };
      nl.__th = 1; W.loadAll = nl; try { loadAll = nl; } catch (e) {}   // eslint-disable-line no-undef
    }
  }
  if (PERS) setInterval(function () { try { fab(); } catch (e) {} }, 1500);
  if (!PERS) {
  hook();
  if (fav() && homeOn()) refresh(true);
  setInterval(function () { try { hook(); fab(); } catch (e) {} }, 1500);
  }
  TH._t = { guess: guess, load: load, first: first, capOpen: capOpen, jobOpen: jobOpen };
})();

;
/* 새 홈 묶음 (22f · 12/23) — 개인 홈 · 관리자 홈 · 본사 홈 · 전체 기능 · 내 계정
 *  · 직원(팀) 홈은 th.js. 이 파일은 관리자 화면(개인·관리자·본사 홈)과 두 화면 공통(전체 기능·내 계정·최근 쓴 것)
 *  · 홈 모양 = 승인된 v3 그림: 먼저 할 일 하나 → 받은 일/낼 일(또는 이번 주/이번 달) → 바로 하기 4 → 최근 4 → [전체 기능 · 찾기]
 *  · 새 부름·새 서버 요청 없음: 화면이 이미 받아 둔 자료(LG 법정 기한 · PM 정비 · PD 미결 · CW 공용 민원 · CAL 일정 · MM 메모)와 옛 홈의 숫자 칸을 읽기만
 *  · 옛 홈 줄은 지우지 않고 숨김(html.hm-on) — 옛 단추가 하던 일은 새 홈 줄·전체 기능에서 그 단추·함수를 그대로 부름
 *  · (H161) 옛 홈이 나았던 것 살림: 관리자 홈 숫자 6칸(미결·법정 30일·결재 대기·본사 지시·비상·서류 지남), 개인 홈 일정·메모·법정 서류 받기·구독 AI 활용(H82)
 *  · (H162) 개인 홈 기준 = 나홀로 소장: 열자마자 이번 주·이번 달 할 일(법정 기한 포함), 처음 부임했을 때 볼 것 세 줄
 *  · (H67·H154) 본사: 둘러보기는 v3 모양 예시(‘예시 · 준비 중’, 눌러도 동작 안 한다고 알림), 로그인 화면은 가짜 자료 없이 준비 중 안내
 */
(function () {
  'use strict';
  var W = window, D = document, SL = W.__SL || {}, ME = SL.me ? SL.me() : null;
  if (!ME || W.__HM) return;
  var TEAM = ME.m === 'team';
  var HM = W.__HM = {};
  var GRAY = '#56616D', RED = '#B42318', AMB = '#8A4B00';
  var HMK = 'sl:sxhm', MK = 'sl:hmk', RK = 'sl:hmrc', NK = 'sl:hmnew';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(t) { try { W.toast(t, 3500); } catch (e) {} }
  function ssG(k) { try { var v = W.sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function ssS(k, v) { try { if (v == null) W.sessionStorage.removeItem(k); else W.sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lsG(k) { try { var v = W.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsS(k, v) { try { if (v == null) W.localStorage.removeItem(k); else W.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function SX() { return W.__SX || {}; }
  function tour() { try { return !!SX().tour(); } catch (e) { return false; } }
  function canAdm() { try { return !!SX().canAdm(); } catch (e) { return !TEAM; } }
  function fn(n) { return typeof W[n] === 'function' ? W[n] : null; }
  function call(n, a) { var f = fn(n); if (!f) return false; try { f.apply(W, a || []); } catch (e) {} return true; }
  //  화면 묶음(관리자 화면)이 이미 받아 둔 자료 — 같은 전역(let)이라 이름으로 읽음. 없으면 빈 목록
  /* eslint-disable no-undef */
  //  (22f) 남은 날은 오늘 기준으로 다시 셈 — 받아 둔 자료의 left 는 받은 날 기준이라 예시 화면(12/10 자료)·이 기기 캐시·자정 넘긴 화면에서 틀림(12/31 기한이 12/23에 '21일 남음')
  function reLeft(a, k) { var T = today(); return a.map(function (x) { var d = String(x && x[k] || ''); return /^\d{4}-\d{2}-\d{2}$/.test(d) ? Object.assign({}, x, { left: dayDiff(T, d) }) : x; }); }
  function vLG() { try { return typeof LG !== 'undefined' && Array.isArray(LG) ? reLeft(LG, 'due') : []; } catch (e) { return []; } }
  function vPM() { try { return typeof PM !== 'undefined' && Array.isArray(PM) ? reLeft(PM, 'next') : []; } catch (e) { return []; } }
  function vPD() { try { return typeof PD !== 'undefined' && Array.isArray(PD) ? PD : []; } catch (e) { return []; } }
  function vCW() { try { return typeof CW !== 'undefined' && Array.isArray(CW) ? CW : []; } catch (e) { return []; } }
  function vCAL() { try { return typeof CAL !== 'undefined' && Array.isArray(CAL) ? CAL : []; } catch (e) { return []; } }
  function vMM() { try { return typeof MM !== 'undefined' && Array.isArray(MM) ? MM : []; } catch (e) { return []; } }
  function vAF() { try { return typeof AF !== 'undefined' && Array.isArray(AF) ? AF : []; } catch (e) { return []; } }
  function vAFV() { try { return typeof AFV !== 'undefined' && AFV ? AFV : {}; } catch (e) { return {}; } }
  /* eslint-enable no-undef */
  function kst() { return new Date(Date.now() + 9 * 36e5); }
  function today() { return kst().toISOString().slice(0, 10); }
  function addDay(d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }
  function dayDiff(a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5); }
  function md(d) { d = String(d || ''); return d.length >= 10 ? (+d.slice(5, 7)) + '월 ' + (+d.slice(8, 10)) + '일' : d; }
  function monthEnd(d) { var x = new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7), 0)); return x.toISOString().slice(0, 10); }
  function left(n) { return n == null ? '' : n < 0 ? -n + '일 지남' : n === 0 ? '오늘' : n + '일 남음'; }
  function IC(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; }
  var I = {
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    memo: '<path d="M5 4h14v16H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    log: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/>',
    cw: '<path d="M5 5h14v10H10l-5 4z"/>',
    team: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M21 20a5 5 0 0 0-4-5"/>',
    bld: '<path d="M4 21V5l8-2v18M12 8h8v13M7 9h2M7 13h2M15 12h2M15 16h2"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    srch: '<path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3"/>',
    file: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/>',
    ai: '<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
    send: '<path d="M4 12l16-8-6 16-2-7z"/>',
    news: '<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
  };

  // ---------- 모양 ----------
  var CSS = '#hm{margin:0 0 18px;font-size:17px;color:var(--tx,#111827)}' +
    '#hm [hidden],#hm-ov [hidden]{display:none!important}' +
    '#hm .hm-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 4px 2px}#hm .hm-hd h2{margin:0;font-size:24px;font-weight:800;letter-spacing:-.3px}' +
    '.hm-alt{display:flex;align-items:center;gap:8px;cursor:default}.hm-alt .hm-alb{display:flex;gap:6px;flex:0 0 auto}.hm-alt .hm-alb button{min-height:44px;width:auto;margin:0;padding:0 12px;border-radius:12px;border:1px solid #d1d5db;background:#fff;color:#111827;font:600 14.5px/1 inherit;cursor:pointer}' +
    '#hm .hm-day{font-size:15px;color:' + GRAY + ';margin:2px 4px 12px}' +
    '#hm .hm-ex{display:inline-block;margin:0 0 10px 4px;padding:3px 10px;border-radius:12px;background:#FFF4DB;color:' + AMB + ';font-size:13.5px;font-weight:800}' +
    '#hm .hm-note{margin:0 0 12px;padding:12px 14px;border-radius:14px;background:#FFF8E6;border:1px solid #F3D48B;color:#5C3D00;font-size:15px;line-height:1.5}' +
    '#hm .hm-sv{flex:none;min-height:32px;padding:0 10px;border:0;border-radius:16px;background:#E8F5EF;color:#0F5132;font:inherit;font-size:13.5px;font-weight:700;width:auto;margin:0;cursor:default}#hm .hm-sv.w{background:#FFF4DB;color:#7A4B00;cursor:pointer}#hm .hm-sv.r{background:#FDE8E7;color:#9B1C1C;cursor:pointer}' +
    '#hm .hm-top{background:var(--card,#fff);border:2px solid var(--c-pri,#0F766E);border-radius:20px;padding:16px;box-shadow:0 1px 3px rgba(0,0,0,.06)}#hm .hm-top.calm{border-color:var(--ln,#e5e7eb)}' +
    '#hm .hm-tags{display:flex;gap:6px;flex-wrap:wrap}#hm .hm-tg{font-size:13px;font-weight:700;padding:3px 10px;border-radius:12px;background:rgba(15,118,110,.1);color:var(--c-pri-tx,#0F766E)}' +
    '#hm .hm-tg.r{background:#FDE8E7;color:' + RED + '}#hm .hm-tg.a{background:#FFF4DB;color:' + AMB + '}#hm .hm-tg.n{background:#EEF0F2;color:#3A434D}#hm .hm-tg.p{background:var(--c-pri,#0F766E);color:#fff}' +
    '#hm .hm-tt{font-size:22px;font-weight:800;line-height:1.3;margin:8px 0 2px;word-break:keep-all}#hm .hm-ts{font-size:15px;color:' + GRAY + ';line-height:1.4}' +
    '#hm .hm-bts{display:flex;gap:8px;margin-top:14px}' +
    '#hm .hm-p{flex:1;min-height:50px;border:0;border-radius:14px;background:var(--c-pri,#0F766E)!important;color:#fff!important;font:inherit;font-size:17px;font-weight:700;cursor:pointer;margin:0}' +
    '#hm .hm-s{flex:0 0 auto;min-height:50px;min-width:92px;padding:0 14px;border:1px solid var(--ln,#d1d5db);border-radius:14px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:16px;font-weight:700;cursor:pointer;margin:0;width:auto}' +
    '#hm .hm-num{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 0}' +
    '#hm .hm-num button{min-height:68px;margin:0;width:auto;border:0;border-radius:16px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:14px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer}' +
    '#hm .hm-num b{font-size:24px;line-height:1.1}#hm .hm-num button.hot b{color:' + RED + '}#hm .hm-num button.z b{color:#9AA1A9}' +
    '#hm .hm-seg{display:flex;background:#E4E6EA;border-radius:12px;padding:3px;margin:18px 0 6px}' +
    '#hm .hm-seg button{flex:1;min-height:44px;border:0;border-radius:10px;background:none;font:inherit;font-size:16px;font-weight:700;color:#3A434D;cursor:pointer;margin:0;width:auto}' +
    '#hm .hm-seg button[aria-selected="true"]{background:#fff;color:#111827;box-shadow:0 1px 3px rgba(0,0,0,.14)}' +
    '#hm .hm-seg i{font-style:normal;display:inline-block;min-width:22px;margin-left:6px;padding:0 6px;border-radius:11px;font-size:13px;line-height:22px;background:#6B7280;color:#fff}#hm .hm-seg i.r{background:' + RED + '}#hm .hm-seg i.a{background:' + AMB + '}' +
    '#hm .hm-gh{font-size:15px;font-weight:700;color:' + GRAY + ';margin:16px 6px 6px}#hm .hm-gh.r{color:' + RED + '}' +
    '#hm .hm-box{background:var(--card,#fff);border-radius:16px;overflow:hidden}' +
    '#hm .hm-row{display:flex;align-items:center;gap:10px;width:100%;min-height:60px;box-sizing:border-box;padding:10px 14px;margin:0;border:0;border-top:1px solid var(--ln,#ececf0);border-radius:0;background:none;text-align:left;font:inherit;color:inherit;cursor:pointer;text-decoration:none}' +
    '#hm .hm-row:first-child{border-top:0}#hm .hm-row:focus-visible,#hm button:focus-visible{outline:2px solid var(--c-pri,#0F766E);outline-offset:-2px}#hm button:focus:not(:focus-visible){outline:none}' +
    '#hm .hm-rb{flex:1;min-width:0}#hm .hm-rt{display:block;font-size:17px;font-weight:700;line-height:1.35;word-break:keep-all}#hm .hm-rs{display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:15px;color:' + GRAY + ';margin-top:3px;line-height:1.35}' +
    '#hm .hm-rs .hm-tg{padding:1px 8px}#hm .hm-cv{flex:none;font-size:22px;color:#9AA1A9}#hm .hm-act{flex:none;min-height:40px;padding:0 14px;border-radius:12px;background:#E3F2EF;color:var(--c-pri-tx,#0F766E);font-size:15px;font-weight:800;display:flex;align-items:center}' +
    '#hm .hm-ri{flex:none;width:36px;height:36px;border-radius:10px;background:#E3F2EF;color:var(--c-pri-tx,#0F766E);display:flex;align-items:center;justify-content:center}#hm .hm-ri svg{width:20px;height:20px}' +
    '#hm .hm-emp{font-size:15px;color:' + GRAY + ';padding:16px 14px}' +
    '#hm .hm-more{display:block;width:100%;min-height:48px;margin:0;border:0;border-top:1px solid var(--ln,#ececf0);background:none;font:inherit;font-size:15px;font-weight:700;color:var(--c-pri-tx,#0F766E);cursor:pointer}' +
    '#hm .hm-new{display:block;width:100%;min-height:54px;margin:10px 0 0;border:1.5px solid var(--c-pri,#0F766E);border-radius:16px;background:var(--card,#fff);color:var(--c-pri-tx,#0F766E);font:inherit;font-size:16px;font-weight:800;cursor:pointer}' +
    '#hm .hm-qk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}' +
    '#hm .hm-qk button{min-height:76px;margin:0;width:auto;border:0;border-radius:16px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:14px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;line-height:1.2;text-align:center;word-break:keep-all;padding:4px}' +
    '#hm .hm-qk svg{width:26px;height:26px;color:var(--c-pri,#0F766E)}' +
    '#hm .hm-mu{margin:12px 0 0;font-size:14px;line-height:1.55;color:var(--mu,#56616D)}#hm .hm-chips button[aria-pressed=true]{background:var(--c-pri,#0F766E);border-color:var(--c-pri,#0F766E);color:#fff}#hm.hm-ta{margin:0}#hm .hm-pm{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:12px 14px;border-radius:14px;background:var(--soft,#ECFDF5);border:1px solid #A7F3D0;font-size:15px}#hm .hm-pm b{flex:1}' +
    '#hm .hm-chips+:not(.hm-gh),#hm .hm-num+:not(.hm-gh),#hm .hm-box+:not(.hm-gh):not(.hm-fa),#hm .hm-mu+:not(.hm-gh),#hm .hm-fa+:not(.hm-gh){margin-top:14px}' +   /* (22f 고칠 것 3) 단추 줄·숫자 칸·목록이 다음 카드에 붙어 있었음 */
    '#hm .hm-chips{display:flex;gap:8px;flex-wrap:wrap}#hm .hm-chips button{min-height:44px;margin:0;width:auto;padding:0 14px;border:1px solid var(--ln,#d1d5db);border-radius:22px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:15px;font-weight:700;cursor:pointer}' +
    '#hm .hm-fa{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;margin:14px 0 0;padding:0 16px;border:0;border-radius:16px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:17px;font-weight:700;cursor:pointer;text-align:left}#hm .hm-fa svg{width:24px;height:24px;color:var(--c-pri,#0F766E)}#hm .hm-fa span{flex:1}#hm .hm-fa i{font-style:normal;font-size:14px;font-weight:600;color:' + GRAY + '}' +
    '#hm .hm-sb{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;margin:0 0 12px;padding:0 14px;border:1px solid var(--ln,#d1d5db);border-radius:14px;background:var(--card,#fff);color:' + GRAY + ';font:inherit;font-size:16px;font-weight:600;cursor:pointer;text-align:left}#hm .hm-sb svg{width:20px;height:20px}' +
    '#hm .hm-x{min-height:36px;margin:0;width:auto;padding:0 10px;border:0;background:none;font:inherit;font-size:14px;font-weight:700;color:' + GRAY + ';cursor:pointer}' +
    'html.hm-on #p-home>:not(#hm):not(#cd-wq){display:none!important}' +   /* 옛 홈 줄은 숨김(요소·함수는 그대로 — 새 홈과 전체 기능이 부름). 저장 대기 줄(#cd-wq)은 그대로 보임 */
    'html.hm-on #ui-strip{display:none!important}' +
    // 전체 기능 · 내 계정 창(화면 전체)
    '#hm-ov{position:fixed;inset:0;z-index:70;display:flex;flex-direction:column;background:#F2F2F7;color:#111827;font-size:17px}' +
    '#hm-ov .hm-oh{display:flex;align-items:center;gap:6px;min-height:56px;padding:6px 8px;padding-top:calc(6px + env(safe-area-inset-top));background:#fff;border-bottom:1px solid #e5e5ea}' +
    '#hm-ov .hm-oh b{flex:1;text-align:center;font-size:18px}#hm-ov .hm-oh button{min-height:44px;min-width:64px;width:auto;margin:0;border:0;background:none;font:inherit;font-size:17px;font-weight:700;color:var(--c-pri-tx,#0F766E);cursor:pointer}#hm-ov .hm-oh span{min-width:64px}' +
    '#hm-ov .hm-ob{flex:1;overflow-y:auto;padding:12px 14px calc(24px + env(safe-area-inset-bottom));max-width:760px;width:100%;box-sizing:border-box;margin:0 auto}' +
    '#hm-ov .hm-sq{position:sticky;top:-12px;z-index:1;background:#F2F2F7;padding:0 0 8px}' +
    '#hm-ov input[type=search]{width:100%;box-sizing:border-box;min-height:50px;margin:0;border:1px solid #d1d5db;border-radius:14px;padding:0 14px;font:inherit;font-size:17px;background:#fff;color:#111827}' +
    '#hm-ov .hm-gh{font-size:15px;font-weight:800;color:' + GRAY + ';margin:16px 6px 6px}#hm-ov .hm-gh small{font-weight:600;margin-left:6px}' +
    '#hm-ov .hm-box{background:#fff;border-radius:16px;overflow:hidden}' +
    '#hm-ov .hm-row{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;box-sizing:border-box;padding:8px 14px;margin:0;border:0;border-top:1px solid #ececf0;border-radius:0;background:none;text-align:left;font:inherit;color:inherit;cursor:pointer;text-decoration:none}' +
    '#hm-ov .hm-row:first-child{border-top:0}#hm-ov .hm-more{display:block;width:100%;min-height:48px;margin:0;border:0;border-top:1px solid #ececf0;background:none;font:inherit;font-size:15px;font-weight:700;color:var(--c-pri-tx,#0F766E);cursor:pointer}#hm-ov .hm-rb{flex:1;min-width:0}#hm-ov .hm-rt{display:block;font-size:17px;font-weight:700;line-height:1.35;word-break:keep-all}#hm-ov .hm-rs{display:block;font-size:14px;color:' + GRAY + ';margin-top:2px}#hm-ov .hm-cv{flex:none;font-size:22px;color:#9AA1A9}' +
    '#hm-ov .hm-row mark{background:#FFF1B8;color:inherit;border-radius:3px}' +
    '#hm-ov .hm-emp{font-size:15px;color:' + GRAY + ';padding:16px 14px;line-height:1.5}' +
    '#hm-ov .hm-acc{background:#fff;border-radius:16px;padding:16px;display:flex;gap:12px;align-items:center}#hm-ov .hm-av{flex:none;width:52px;height:52px;border-radius:26px;background:#E3F2EF;color:var(--c-pri-tx,#0F766E);display:flex;align-items:center;justify-content:center}#hm-ov .hm-av svg{width:28px;height:28px}#hm-ov .hm-acc span.hm-av{display:flex;margin:0}' +
    '#hm-ov .hm-acc b{display:block;font-size:18px}#hm-ov .hm-acc span{display:block;font-size:14.5px;color:' + GRAY + ';margin-top:2px;word-break:break-all}' +
    '#hm-ov .hm-btn{min-height:44px;margin:0;width:auto;padding:0 16px;border:1px solid var(--c-pri,#0F766E);border-radius:12px;background:#fff;color:var(--c-pri-tx,#0F766E);font:inherit;font-size:15px;font-weight:800;cursor:pointer;flex:none}' +
    '#hm-ov .hm-mv>.card,#hm-ov .hm-mv>section,#hm-ov .hm-mv>div{margin:0!important;border:0!important;border-radius:16px!important;box-shadow:none!important;background:#fff!important}' +
    '#hm-ov .hm-mv{display:flex;flex-direction:column;gap:10px}' +
    '@keyframes hmfl{0%{box-shadow:0 0 0 3px var(--c-pri,#0F766E)}100%{box-shadow:0 0 0 0 rgba(0,0,0,0)}}.hm-flash{animation:hmfl 1.8s ease-out 1}' +
    '@media (min-width:900px){#hm .hm-qk{grid-template-columns:repeat(4,minmax(0,140px))}#hm{max-width:760px}}' +
    '@media (prefers-color-scheme:dark){#hm .hm-seg{background:#2a2f36}#hm .hm-seg button{color:#c9ced4}#hm .hm-seg button[aria-selected="true"]{background:#3a414a;color:#fff}#hm .hm-rs,#hm .hm-ts,#hm .hm-day,#hm .hm-gh,#hm .hm-emp{color:#aeb6bf}}' +
    '@media print{#hm,#hm-ov{display:none!important}}';
  function css() { if (D.getElementById('hm-css')) return; var s = D.createElement('style'); s.id = 'hm-css'; s.textContent = CSS; (D.head || D.documentElement).appendChild(s); }

  // ---------- 저장 표시(채점표 ①) — 늘 같은 자리: 홈 머리줄 오른쪽 ----------
  function svChip() {
    var q = null; try { q = W.__CDP && typeof W.__CDP.wq === 'function' ? W.__CDP.wq() : null; } catch (e) { q = null; }
    if (!q) return '';
    if (q.bad) return '<button type="button" class="hm-sv r" data-sv="1" aria-label="못 보낸 기록 ' + q.bad + '건, 눌러서 다시 보내기">못 보냄 ' + q.bad + '건 · 다시 보내기</button>';
    if (q.off) return '<button type="button" class="hm-sv w" data-sv="1">폰에만 ' + q.off + '건 · 연결되면 보내요</button>';
    if (q.n) return '<button type="button" class="hm-sv w" data-sv="1">보내는 중 ' + q.n + '건</button>';
    return '<span class="hm-sv" role="status">✓ 저장됨</span>';
  }

  // ---------- 전체 기능 목록(두 화면 공통) ----------
  //  묶음 다섯 + 설정·도움말 + 그 밖(벤치마크 1_아래탭_메뉴구조) — 이름에 든 낱말로 나눔(앞에서부터 먼저 맞는 것)
  var GRPS = [
    ['work', '일·민원', /민원|업무일지|업무 기록|업무 메모|^메모|말로 메모|일정|인계|보고|지시|결재|업무분장|사례|미결|입퇴거|관리비|임대차|현장 파악|단지 업무|기업 업무|회의록|AI 비서|기록 물어보기|해결방법|호실/],
    ['fac', '설비·점검', /점검|법정|설비|소방|저수조|안전|작업허가|정비|검침|QR|재고|모르는 설비|지적|업체|승강기/],
    ['doc', '사진·서류', /사진|서류|양식|서식|자료|파일|대지|보드판|도장|공식|명함|폴더|증빙|건축물|사업자|단지 정보|상가/],
    ['hr', '근무·휴가', /근무|휴가|연차|출퇴근|출결|특근|퇴직금|팀원|조직|권한/],
    ['talk', '소통', /톡|공유|전화|알림|커넥트|동료|브리핑|구독 AI|AI 도움/],
    ['set', '설정·도움말', /설정|설명서|안내서|도움말|버전|구독|용량|PC|기능|앱 정보|문의|신고|퇴사|이직|연결|주소|맞춤|백업|기기|캘린더|아침 메일|바로가기|누가 쓰면|만든 사람|첫 화면|먼저 뜰/]
  ];
  //  현장 말로도 찾게(채점표 ⑤) — 이름에 없는 낱말
  var SYN = [
    [/휴가|연차/, '연차 휴가 월차 반차 쉬는날 휴무'], [/근무/, '근무표 교대 스케줄 당직 야간 순번'], [/^민원$|민원 올리기|민원 접수|공용 민원/, '누수 고장 하자 세대 불편 신고 접수 요청 물샘'],
    [/사례/, '누수 고장 해결 사례집'], [/반복 민원/, '누수 반복 세대'], [/검침/, '검침 계량기 전기 수도 가스 세대검침'], [/소방 외관점검표/, '소화기 소화전 감지기 소방 점검표 외관점검 별지6'],
    [/점검·법정|법정 기한|^점검$/, '법정 점검 기한 소방 승강기 전기 정기검사 신고'], [/작업허가/, '열쇠 작업 허가 화기 밀폐 고소'], [/인계/, '열쇠 인수인계 교대 인계'],
    [/재고/, '열쇠 비품 재고 소모품 구매'], [/도장/, '도장 서명 사인 날인'], [/결재/, '결재 도장 승인 기안'], [/퇴직금/, '퇴직금 퇴직 계산'],
    [/사진대지/, '사진대지 공사사진 사진 서류 보드판'], [/비상/, '비상 사고 긴급 화재 정전 단수 누수'], [/^전화$/, '전화 비상연락 연락처 긴급번호 상급자'],
    [/업체/, '업체 전화 연락처 거래처 수리 출장'], [/필수 서류/, '서류 법정서류 비치'], [/법정 서류 받기/, '서식 법정 서류 양식 다운로드 한글 hwp'],
    [/출퇴근|출결/, '출근 퇴근 출결 근태'], [/업무일지/, '일지 업무일지 일일보고 일보'], [/현장 파악/, '인수인계 처음 부임 현장파악 새 현장'],
    [/구독 AI/, 'AI 동기화 브리핑 제미나이 챗GPT 클로드 분석 자동'], [/양식/, '기안 구매 품의 지출결의 안내문 공문 서식'], [/관리비/, '관리비 퇴거 정산'],
    [/저수조/, '물탱크 저수조 수질 청소'], [/안전/, '위험성평가 산업안전 안전 TBM'], [/파트별 업무보고|파트 보고/, '보고 결재 일일보고'], [/AI 비서/, '질문 AI 비서 물어보기'],
    [/자료 올리기/, '원격검침 검침 엑셀 도면 카톡 대화 계약서 점검표 자료함'], [/점검·법정 기한/, '증빙 묶음 zip 조사 대비 2년치 사진대지 사례'],
    [/아침 메일/, '상태 점검 브리핑 오류 자동 실행 업로드 백업'], [/^설정$|현장 설정|현장 맞춤/, '분류 낱말 일상점검 사업자등록번호 문서번호 소방등급 당직 발신인 발신연락처 계절 미결기준 임대차 안내일 세무 노무 기한 용어 탭 이름'],
    [/즐겨찾기|바로가기/, '즐겨찾기 바로 하기 빠른 단추 순서'],
    [/^현장 설정$/, '개인정보 가림 개인정보가림 전화번호 차량번호 가리기 일지 설정 일지 읽기 미결 기준 일상점검 알림 메일 기본값 되돌리기'], [/^알림 방법$/, '알림 받기 알림 설정 푸시 받을 알림'],   // (12/24) 현장 설정 안의 항목 이름으로도 찾게
  ];
  //  (벤치마크) 다른 칸으로 옮긴 줄 — 어디 있는지 이름 아래 작게
  var MOVED = { '내 연차': '개인', '퇴직금': '개인', '내 도장·서명': '개인', '결재함': '관리자', '사용 설명서': '도움말', '안내서': '도움말', '현장 설정': '설정' };
  var TFAV = [['report', '보고'], ['photo', '사진 올리기'], ['file', '파일 보내기'], ['board', '보드판 사진'], ['pdoc', '사진대지'], ['cw', '민원'], ['cwAdd', '민원 올리기'], ['cal', '공용일정'], ['roster', '근무표'], ['leave', '휴가 신청'], ['myleave', '내 연차'], ['duty', '업무분장'], ['approve', '결재함'], ['retire', '퇴직금'], ['folder', '공유폴더'], ['stock', '재고·비품'], ['em', '비상·사고'], ['eq', '설비 대장'], ['eqScan', '설비 QR 찍기'], ['wp', '작업허가서'], ['offi', '공식서류'], ['st', '반복 민원'], ['mt', '계량기 검침'], ['chart', '조직도·관계도'], ['ot', '특근'], ['sign', '내 도장·서명'], ['org', '조직 설정'], ['lens', '모르는 설비 확인'], ['pd', '파트 보고'], ['meet', '회의록'], ['card', '명함첩'], ['find', '점검 지적사항'], ['meter', '세대 검침'], ['ask', '기록 물어보기'], ['sguide', '해결방법'], ['help', '사용 설명서'], ['guide', '안내서'], ['ntf', '알림 방법'], ['set', '현장 설정']];   // (12/24 22f 작은 고침) 찾기에 '알림'·'개인정보'·'일지 설정'이 안 걸리던 것 — 관리자·개인 화면 목록에 없던 두 줄, 직원 화면의 그 기능으로
  function grpOf(lab) { for (var i = 0; i < GRPS.length; i++) if (GRPS[i][2].test(lab)) return GRPS[i][0]; return 'etc'; }
  function synOf(lab) { var s = ''; SYN.forEach(function (x) { if (x[0].test(lab)) s += ' ' + x[1]; }); return s; }
  function norm(s) { return String(s || '').toLowerCase().replace(/[\s·()\-,./]/g, ''); }
  //  설정 화면(관리자 p-ctl · 직원 p-set)과 도구 화면의 카드 — 이름을 읽어 줄로(누르면 그 화면을 열고 그 카드로 내려가 반짝)
  function cardsOf(sec, where, open) {
    var s = D.getElementById(sec), out = []; if (!s) return out;
    [].forEach.call(s.children, function (c) {
      if (c.tagName === 'H2' || c.id === 'cd-wq') return;
      var h = c.querySelector('summary, b, h3, h2'); var t = h ? (h.textContent || '').replace(/\s+/g, ' ').trim() : '';
      t = t.replace(/\s*\d+개.*$/, '').replace(/›$/, '').trim(); if (!t || t.length > 30 || /^더 보기/.test(t)) return;
      out.push({ lab: t, sub: where, src: 'card', run: function () { open(); setTimeout(function () { var el = c; try { unfold(el); if (el.tagName === 'DETAILS') el.open = true; var d = el.closest('details'); if (d) d.open = true; W.__hmUser = 0; pin(el, 1); el.classList.remove('hm-flash'); void el.offsetWidth; el.classList.add('hm-flash'); } catch (e) {} }, 120); } });
    });
    return out;
  }
  //  (12/24) 설정 화면의 '더 보기 · 고급 설정' 속 카드(sx-x)는 접혀 있으면 먼저 펼침 — 찾기에서 '현장 설정'을 눌러도 설정 맨 위만 보이던 것
  // (12/24 방문자 둘러보기) 설정 화면은 카드들이 늦게 채워져 내려간 자리가 밀림(폰에서 '구독과 내 자료'가 '기능 켜기·끄기' 자리에 섬) → 잠깐 뒤 두 번 더 맞춤(사람이 그사이 움직이면 안 함)
  function pin(el, smooth) { try { el.style.scrollMarginTop = '84px'; el.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' }); [700, 1600].forEach(function (ms) { setTimeout(function () { try { if (W.__hmUser) return; var t = el.getBoundingClientRect().top; if (t < 70 || t > 200) el.scrollIntoView({ block: 'start' }); } catch (e) {} }, ms); }); } catch (e) {} }   /* (12/24) 위 머리줄(약 70px)에 카드 이름이 가려지던 것 → 84px 띄움 */
  try { ['touchstart', 'wheel', 'keydown'].forEach(function (t) { D.addEventListener(t, function () { W.__hmUser = Date.now(); }, { capture: true, passive: true }); }); } catch (e) {}
  function unfold(el) { try { var sec = el && el.closest && el.closest('.sx-on'); if (sec && el.closest('.sx-x')) { var b = sec.querySelector(':scope > .sx-tg button'); if (b) b.click(); } } catch (e) {} }
  function goRow(a) { try { SX().goRow(a); } catch (e) {} }
  //  (22f) 관리자 화면 → 직원 화면의 그 기능: 주소 v=go: 는 탭만 열고(민원 올리기·사진 같은 '하는 일'은 안 열림), 둘러보기는 그마저 안 씀
  //   → 넘어가기 전에 이 탭에 '열 기능'(2분)을 남기고, 직원 화면이 뜨면 hm.js 가 그 탭을 열거나 즐겨찾기 목록(favCat)의 그 일을 실행
  var HFK = 'sl:hmfav';
  function teamGo(k, card) { ssS(HFK, { k: String(k || ''), c: card || '', t: Date.now() }); if (!call('uniGo', [k])) ssS(HFK, null); }
  if (TEAM) (function hfRun(n) { setTimeout(function () {
    var o = ssG(HFK); if (!o || !o.k) return; if (Date.now() - (+o.t || 0) > 120000 || !/^[A-Za-z0-9]{2,12}$/.test(o.k)) { ssS(HFK, null); return; }
    var F = vFAV(), go = null;
    if (D.getElementById('p-' + o.k) && fn('tab')) go = function () { W.tab(o.k); };
    else if (F) { var x = favFn(o.k); if (x) go = function () { x[2](); }; }
    if (go) { ssS(HFK, null); setTimeout(function () { try { go(); } catch (e) {} if (o.c) setTimeout(function () { try { var cs = D.querySelectorAll('#p-' + o.k + ' summary, #p-' + o.k + ' b, #p-' + o.k + ' h3'); for (var i = 0; i < cs.length; i++) if ((cs[i].textContent || '').trim().indexOf(o.c) === 0) { var el = cs[i].closest('details') || cs[i].parentNode; unfold(el); if (el.tagName === 'DETAILS') el.open = true; W.__hmUser = 0; setTimeout(function () { pin(el); }, 120); break; } } catch (e) {} }, 400); }, 300); return; }   // (12/24) 카드 이름이 있으면 그 카드로 내려감(현장 설정)
    if (n < 60) hfRun(n + 1); else ssS(HFK, null);
  }, 250); })(0);
  function catalog() {
    var L = [], seen = {};
    var byLab = {}, PS = { '개인': 1, '직원(팀)': 1 };
    function add(x) { var k = x.lab + '|' + (x.sub || ''); if (!x.lab || seen[k]) return; seen[k] = 1;
      //  (22f 채점 14) 같은 이름이 개인 · 직원(팀)에 하나씩(예: 일정) → 한 줄로 합치고 줄 안에서 고름
      var y = byLab[x.lab]; if (y && PS[x.sub] && (PS[y.sub] || y.alt)) { if (!y.alt) { y.alt = [{ lab: y.lab, sub: y.sub, run: y.run }]; y.run = function () { var a = y.alt.filter(function (q) { return q.sub === (TEAM ? '직원(팀)' : '개인'); })[0] || y.alt[0]; a.run(); }; } y.alt.push({ lab: x.lab, sub: x.sub, run: x.run }); y.sub = y.alt.map(function (a) { return a.sub; }).join(' · '); return; }
      x.grp = x.grp || grpOf(x.lab); x.syn = synOf(x.lab); if (MOVED[x.lab]) x.sub = MOVED[x.lab] + (x.sub && x.sub !== MOVED[x.lab] ? ' · ' + x.sub : ''); if (PS[x.sub]) byLab[x.lab] = x; L.push(x); }
    add({ lab: '내 계정', sub: '구독 · 로그인 · 내 자료', grp: 'set', run: function () { HM.acc(); } });
    var G = {}; try { G = SX().groups() || {}; } catch (e) { G = {}; }
    var WH = { per: '개인', staff: '직원(팀)', adm: '관리자', top: '' };
    ['top', 'per', 'staff', 'adm'].forEach(function (g) {
      (G[g] || []).forEach(function (r) {
        var lab = r.lab === '홈' ? (g === 'per' ? '개인 홈' : g === 'staff' ? '직원(팀) 홈' : '홈') : r.lab;
        add({ lab: lab, sub: WH[g], src: 'row', a: r.a, run: function () { if (lab === '개인 홈') { HM.go('per'); return; } if (lab === '관리자 홈') { HM.go('adm'); return; } goRow(r.a); } });
      });
    });
    add({ lab: '본사 홈', sub: tour() ? '예시 · 준비 중' : '준비 중', run: function () { HM.go('hq'); } });
    if (TEAM) {
      var T = []; try { T = W.__TH && typeof W.__TH.items === 'function' ? W.__TH.items() : []; } catch (e) { T = []; }
      var SC = cardsOf('p-set', '설정', function () { try { W.tab('set'); } catch (e) {} }), SCL = {}; SC.forEach(function (y) { SCL[y.lab] = 1; });
      T.forEach(function (x) { if (x.lab === '현장 설정' && SCL[x.lab]) return; add({ lab: x.lab, sub: '직원(팀)', run: x.run }); });   // (12/24) 설정 카드와 같은 이름(현장 설정)은 카드 줄 하나만 — 카드 줄은 접힌 '고급 설정'을 펼쳐 그 칸까지 내려감
      SC.forEach(add);
    } else {
      var A = vAFV();
      Object.keys(A).forEach(function (k) { var x = A[k]; if (!x || typeof x[2] !== 'function') return; add({ lab: String(x[1]), sub: '개인', run: function () { try { x[2](); } catch (e) {} } }); });
      //  옛 홈 단추(숨긴 것) — 함수를 그대로 부름
      [['오늘 업무일지', 'jnOpen'], ['업무 기록', 'ajAddForm'], ['자료 올리기', 'datOpen'], ['교대 인계장', 'shiftOpen'], ['필수 서류', 'reqOpen'], ['현장 파악', 'briefOpen'], ['미결 목록', 'pendShow']].forEach(function (x) { if (fn(x[1])) add({ lab: x[0], sub: '개인', run: function () { call(x[1]); } }); });
      if (fn('uniGo')) add({ lab: '팀 톡 · 업무 메모', sub: '직원(팀)', run: function () { call('uniGo', ['']); } });
      //  직원(팀) 화면의 기능(즐겨찾기 목록과 같은 이름) — 관리자 화면에서 찾으면 팀 화면의 그 기능으로 바로(uniGo)
      var tk = false; try { tk = !!SX().team(); } catch (e) {}
      if (tk && fn('uniGo')) TFAV.forEach(function (x) { add({ lab: x[1], sub: '직원(팀)', run: function () { teamGo(x[0], x[0] === 'set' ? '현장 설정' : ''); } }); });
      var lw = D.getElementById('cd-lawdocs'); if (lw) add({ lab: '법정 서류 받기', sub: '최신 서식', run: function () { lw.click(); } });
      [].forEach.call(D.querySelectorAll('#p-home .sb-pub [data-p]'), function (b) { var t = (b.textContent || '').trim(); add({ lab: t, sub: '현장 공공정보', grp: 'doc', run: function () { var x = [].filter.call(D.querySelectorAll('#p-home .sb-pub [data-p]'), function (y) { return (y.textContent || '').trim() === t; })[0] || b; x.click(); } });   /* (12/24) 옛 홈이 다시 그려지면 붙잡아 둔 단추가 떨어져 눌러도 아무 일 없던 것 → 누를 때 다시 찾음 */ });
      add({ lab: '처음 부임했다면', sub: '첫 주 · 첫 달 챙길 것', grp: 'work', run: function () { lsS(NK, null); lsS('sl:hmnwo', null); HM.go('per'); setTimeout(function () { var e = D.querySelector('#hm [data-nk]'); if (e) e.scrollIntoView({ block: 'start' }); }, 150); } });
      if (D.getElementById('uq') && fn('unitSearch')) add({ lab: '호실 찾기', sub: '호실 번호로 기록 모아 보기', grp: 'work', run: function () { HM.fa('', '호실 '); } });
      cardsOf('p-tool', '도구', function () { call('show', ['tool']); }).forEach(add);
      cardsOf('p-ctl', '설정', function () { call('show', ['ctl']); }).forEach(add);
    }
    return L;
  }

  // ---------- 최근 쓴 것 ----------
  function rcPush(lab) { var a = lsG(RK) || []; a = [lab].concat(a.filter(function (x) { return x !== lab; })).slice(0, 12); lsS(RK, a); }
  HM.recent = function (kind, ex, n) {
    var a = lsG(RK) || [], C = catalog(), out = []; ex = ex || [];
    a.forEach(function (lab) { if (out.length >= (n || 4) || ex.indexOf(lab) >= 0) return; var x = C.filter(function (c) { return c.lab === lab; })[0]; if (x) out.push(x); });
    return out;
  };
  HM.run = function (kind, x) { if (!x) return; try { rcPush(x.lab); } catch (e) {} ovClose(); try { x.run(); } catch (e) {} };

  // ---------- 창(전체 기능 · 내 계정) ----------
  var OV = null, MOVEDEL = [];
  function ovClose() {
    var o = D.getElementById('hm-ov'); if (!o) return;
    MOVEDEL.forEach(function (m) { try { if (m.p && m.el) m.p.insertBefore(m.el, m.n && m.n.parentNode === m.p ? m.n : null); } catch (e) {} }); MOVEDEL = [];
    o.remove(); W.removeEventListener('keydown', ovKey); D.documentElement.style.overflow = '';
    try { if (OV && OV.back && D.contains(OV.back)) OV.back.focus(); } catch (e) {} OV = null;
  }
  function ovKey(e) { if (e.key === 'Escape') ovClose(); }
  function ovOpen(title, body, onClick) {
    ovClose(); css();
    var o = D.createElement('div'); o.id = 'hm-ov'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', title);
    o.innerHTML = '<div class="hm-oh"><button type="button" data-x="1">닫기</button><b>' + esc(title) + '</b><span></span></div><div class="hm-ob">' + body + '</div>';
    OV = { back: D.activeElement };
    o.addEventListener('click', function (e) { var t = e.target && e.target.closest ? e.target.closest('button,a,[data-i]') : null; if (!t) return; if (t.hasAttribute('data-x')) { e.preventDefault(); ovClose(); return; } if (onClick) onClick(t, e); });
    D.body.appendChild(o); W.addEventListener('keydown', ovKey); D.documentElement.style.overflow = 'hidden';
    return o;
  }
  var FA = null;
  function hl(s, q) { s = esc(s); if (!q) return s; var i = s.toLowerCase().indexOf(String(q).toLowerCase()); return i < 0 ? s : s.slice(0, i) + '<mark>' + s.slice(i, i + q.length) + '</mark>' + s.slice(i + q.length); }
  function rowH(x, i, q) { if (x.alt) return '<div class="hm-row hm-alt"><span class="hm-rb"><span class="hm-rt">' + hl(x.lab, q) + '</span><span class="hm-rs">어디 것을 열까요</span></span><span class="hm-alb">' + x.alt.map(function (a, j) { return '<button type="button" data-ia="' + i + ':' + j + '">' + esc(a.sub) + '</button>'; }).join('') + '</span></div>'; return '<button type="button" class="hm-row" data-i="' + i + '"><span class="hm-rb"><span class="hm-rt">' + hl(x.lab, q) + '</span>' + (x.sub ? '<span class="hm-rs">' + esc(x.sub) + '</span>' : '') + '</span><span class="hm-cv" aria-hidden="true">›</span></button>'; }
  function faList(q) {
    var C = FA.C, h = '', qq = norm(q), num = String(q || '').replace(/[^0-9]/g, '');
    if (qq) {
      var hit = []; C.forEach(function (x, i) { var hay = norm(x.lab + ' ' + (x.sub || '') + ' ' + x.syn); if (hay.indexOf(qq) >= 0) hit.push(i); });
      //  이름이 먼저 맞는 것 위로
      hit.sort(function (a, b) { var A = norm(C[a].lab).indexOf(qq) >= 0 ? 0 : 1, B = norm(C[b].lab).indexOf(qq) >= 0 ? 0 : 1; return A - B; });
      var ho = !TEAM && num.length >= 3 && num.length <= 4 && D.getElementById('uq') && fn('unitSearch');
      h += '<div class="hm-gh">찾은 것 ' + (hit.length + (ho ? 1 : 0)) + '개</div><div class="hm-box">';
      if (ho) h += '<button type="button" class="hm-row" data-ho="' + num + '"><span class="hm-rb"><span class="hm-rt">' + num + '호 기록 모아 보기</span><span class="hm-rs">민원·업무일지·메모에서 이 호실</span></span><span class="hm-cv" aria-hidden="true">›</span></button>';
      h += hit.map(function (i) { return rowH(C[i], i, q.trim()); }).join('');
      if (!hit.length && !ho) h += '<div class="hm-emp">‘' + esc(q) + '’로 찾은 기능이 없어요. 다른 말로 찾아보세요. 예: 연차, 누수, 소화기, 사진대지</div>';
      return h + '</div>';
    }
    var rc = HM.recent('', [], 4);
    //  (12/24 실제 주소 PC) HM.recent 는 catalog() 를 새로 불러 다른 묶음의 줄을 줌 → C.indexOf 가 -1 이라 누르면 아무 일 없었음. 같은 이름의 C 줄 번호로
    if (rc.length) h += '<div class="hm-gh">최근 쓴 것</div><div class="hm-box">' + rc.map(function (x) { var j = -1; C.some(function (c, k) { if (c.lab === x.lab) { j = k; return true; } return false; }); return j < 0 ? '' : rowH(C[j], j, ''); }).join('') + '</div>';
    GRPS.concat([['etc', '그 밖']]).forEach(function (g) {
      var ix = []; C.forEach(function (x, i) { if (x.grp === g[0]) ix.push(i); }); if (!ix.length) return;
      var op = FA.open && FA.open[g[0]], cut = op ? ix : ix.slice(0, 6);   // 묶음마다 6줄, 나머지는 [더 보기] — 찾기는 전부에서
      h += '<div class="hm-gh">' + esc(g[1]) + '<small>' + ix.length + '</small></div><div class="hm-box">' + cut.map(function (i) { return rowH(C[i], i, ''); }).join('') + (ix.length > cut.length ? '<button type="button" class="hm-more" data-og="' + g[0] + '">' + esc(g[1]) + ' ' + (ix.length - cut.length) + '개 더 보기 ›</button>' : '') + '</div>';
    });
    return h;
  }
  //  (22f 채점 12 · 고칠 것 7④) 개인·관리자·본사 홈에도 아래 탭 가운데 [적기] — 직원 홈과 탭 자리가 같아짐(전: 7칸·6칸이라 밀림)
  //   옛 홈에서 바로 되던 '업무 기록'·'자료 올리기'·'업무일지'를 여기서 한 번에(옛 화면이 나았던 것 살림) · 팀이 있으면 '민원 적기'는 직원 [적기] 창으로
  HM.cap = function () {
    if (W.__TH && typeof W.__TH.cap === 'function') { W.__TH.cap(); return; }   // (22f 마지막 확인 4) 직원 홈과 같은 [적기] 창(th.js 개인 쪽) · 아래 목록은 그 창이 없을 때만
    var R = [];
    if (fn('ajAddForm')) R.push(['aj', '업무 기록', '한 일을 사진 · 글로 남겨요', function () { call('ajAddForm'); }]);
    if (fn('datOpen')) R.push(['dat', '자료 올리기', '사진 · 문서를 현장 자료로', function () { call('datOpen'); }]);
    if (fn('jnOpen')) R.push(['jn', '오늘 업무일지', '오늘 한 일 · 사진 · 민원이 자동으로', function () { call('jnOpen'); }]);
    var tk = false; try { tk = !!SX().team(); } catch (e) {}
    if ((tk || tour()) && fn('uniGo')) R.push(['cw', '민원 적기', '직원 화면의 [적기] 창으로 · 팀이 같이 봐요', function () { teamGo('cwAdd'); }]);
    if (!R.length) { HM.fa(''); return; }
    ovOpen('적기', '<div class="hm-box">' + R.map(function (r) { return '<button type="button" class="hm-row" data-cp="' + r[0] + '"><span class="hm-rb"><span class="hm-rt">' + esc(r[1]) + '</span><span class="hm-rs">' + esc(r[2]) + '</span></span><span class="hm-cv" aria-hidden="true">›</span></button>'; }).join('') + '</div>', function (t) {
      var k = t.getAttribute('data-cp'); if (!k) return; var r = R.filter(function (x) { return x[0] === k; })[0]; ovClose(); if (r) setTimeout(function () { try { r[3](); } catch (e) {} }, 60);
    });
  };
  HM.fa = function (kind, q, kb) {
    FA = { C: catalog() };
    var o = ovOpen('전체 기능', '<div class="hm-sq"><input type="search" id="hm-q" placeholder="찾기: 연차, 누수, 소화기, 812…" aria-label="기능 찾기" autocomplete="off"></div><div id="hm-fl">' + faList(q || '') + '</div>', function (t) {
      if (t.hasAttribute('data-og')) { FA.open = FA.open || {}; FA.open[t.getAttribute('data-og')] = 1; var l = D.getElementById('hm-fl'), y = l ? l.parentNode.scrollTop : 0; if (l) l.innerHTML = faList(''); if (l) l.parentNode.scrollTop = y; return; }
      if (t.hasAttribute('data-ho')) { var u = D.getElementById('uq'); if (u) u.value = t.getAttribute('data-ho'); ovClose(); call('unitSearch'); return; }
      if (t.hasAttribute('data-ia')) { var ij = t.getAttribute('data-ia').split(':'), z = FA.C[+ij[0]]; if (z && z.alt && z.alt[+ij[1]]) HM.run('', z.alt[+ij[1]]); return; }
      var i = t.getAttribute('data-i'); if (i == null) return; var x = FA.C[+i]; if (x) HM.run('', x);
    });
    var inp = o.querySelector('#hm-q'); if (q) inp.value = q;
    inp.addEventListener('input', function () { var l = D.getElementById('hm-fl'); if (l) l.innerHTML = faList(inp.value); });
    //  (22f 고칠 것 7②) 옛 홈 호실 찾기 칸처럼: 번호만 넣고 엔터 → 바로 그 호실 기록(전: 줄을 한 번 더 눌러야 했음)
    inp.addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; var v = String(inp.value || '').trim(), m = v.match(/^(\d{1,4}\s*동\s*)?\d{2,5}\s*호?$/); if (!m || !D.getElementById('uq') || !fn('unitSearch')) return; e.preventDefault(); D.getElementById('uq').value = v.replace(/\s*호$/, ''); ovClose(); call('unitSearch'); });
    if (q || kb || W.matchMedia('(min-width: 900px)').matches) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 50);
  };
  HM.items = function () { return catalog().map(function (x) { return { lab: x.lab, sub: x.sub || '', grp: x.grp }; }); };
  HM.find = function (q) { FA = FA || { C: catalog() }; FA.C = catalog(); var qq = norm(q); return FA.C.filter(function (x) { return norm(x.lab + ' ' + (x.sub || '') + ' ' + x.syn).indexOf(qq) >= 0; }).map(function (x) { return x.lab; }); };

  // ---------- 내 계정(H155) ----------
  HM.accSub = function () { return ''; };
  function side() { try { var s = W.__CDP && W.__CDP.side; return s && typeof s.goMine === 'function' ? s : null; } catch (e) { return null; } }
  function invPer() { var s = side(); try { return !!(s && s.invited && s.invited() && s.now() === 'mine'); } catch (e) { return false; } }
  function swErr(e) { toast(String(e && (e.msg || e.message) || '바꾸지 못했어요. 다시 눌러 주세요')); }
  function pmGo() {
    var s = side(); if (!s) return;
    var go = function () { ovClose(); toast('개인 모드로 바꾸는 중…'); Promise.resolve().then(function () { return s.goMine(); }).catch(swErr); };
    var help = '내 드라이브의 내 현장으로 바꿔 열어요. 팀 자료는 그대로 팀에 있고, 언제든 내 계정 › 팀으로 돌아가기로 돌아와요.';
    try { if (typeof W.uiConfirm === 'function') { W.uiConfirm({ title: '개인 모드로 바꿀까요?', help: help, ok: '바꾸기' }, go); return; } } catch (e) {}
    if (W.confirm('개인 모드로 바꿀까요?\n' + help)) go();
  }
  function tmGo() { var s = side(); if (!s) return; toast('팀으로 돌아가는 중…'); Promise.resolve().then(function () { return s.goTeam(); }).catch(swErr); }
  HM.acc = function () {
    var w = null; try { w = W.__CDP && typeof W.__CDP.who === 'function' ? W.__CDP.who() : null; } catch (e) {}
    var tr = tour(), mail = w && w.mail ? String(w.mail) : '';
    var hmMask = function (m) { m = String(m || ''); var x = /^([^@]+)(@.*)$/.exec(m); if (!x) return m; var l = x[1], n = l.length; return (n >= 6 ? l.slice(0, 2) + new Array(n - 4).join('*') + l.slice(-3) : l.slice(0, 1) + new Array(n).join('*')) + x[2]; };   // (12/26 '글자 수대로') 아이디 가림: 별은 가린 글자 수만큼 + @ 앞 끝 세 글자(abcdefghij@ → ab*****hij@). @ 앞이 다섯 글자 이하면 첫 글자만
    var who = tr ? '<b>예시 화면이에요</b><span>로그인하면 내 구글 계정과 구독이 여기 보여요</span>' : mail ? '<b>' + esc(hmMask(mail)) + '</b><span>구글 계정으로 로그인됨</span>' : '<b>로그인 안 됨</b><span>구글 계정으로 로그인하면 내 드라이브에 저장돼요</span>';
    var btn = tr || !(w && w.login) ? '<button type="button" class="hm-btn" data-ac="in">로그인</button>' : '<button type="button" class="hm-btn" data-ac="out">로그아웃</button>';
    var rows = [['sync', '구독 AI 활용(동기화)', '내 AI 앱이 시설ERP 자료를 읽게'], ['fa', '전체 기능 찾기', '']];
    if (canAdm() && !TEAM) rows.unshift(['mem', '팀원·권한', '내 팀 사람 넣고 빼기']);
    //  (22f H171·H172 "개인모드 내계정에만두고") 초대된 팀원: 개인 모드는 여기서만 · 개인 모드로 연 사람은 [팀으로 돌아가기]
    if (TEAM && !canAdm() && !tr && side()) rows.unshift(['pm', '개인 모드로 쓰기', '내 드라이브의 내 현장 · 팀 자료와 따로 저장돼요']);
    if (!TEAM && !tr && invPer()) rows.unshift(['tm', '팀으로 돌아가기', '지금은 개인 모드예요']);
    var body = '<div class="hm-acc"><span class="hm-av">' + IC(I.user) + '</span><span style="flex:1;min-width:0">' + who + '</span>' + btn + '</div>' +
      '<div class="hm-gh">구독 · 내 자료</div><div class="hm-mv" id="hm-mv"></div>' +
      '<div class="hm-gh">바로 가기</div><div class="hm-box">' + rows.map(function (r) { return '<button type="button" class="hm-row" data-ac="' + r[0] + '"><span class="hm-rb"><span class="hm-rt">' + esc(r[1]) + '</span>' + (r[2] ? '<span class="hm-rs">' + esc(r[2]) + '</span>' : '') + '</span><span class="hm-cv" aria-hidden="true">›</span></button>'; }).join('') + '</div>' +
      '<div class="hm-gh">도움말 · 앱 정보</div><div class="hm-mv" id="hm-mv2"></div>';
    var o = ovOpen('내 계정', body, function (t) {
      var a = t.getAttribute('data-ac'); if (!a) return;
      if (a === 'in') { ovClose(); try { SX().login(); } catch (e) {} return; }
      if (a === 'out') { ovClose(); try { SX().logout(); } catch (e) {} return; }
      if (a === 'fa') { HM.fa(''); return; }
      if (a === 'sync') { ovClose(); goRow('data-g="Y"'); return; }
      if (a === 'mem') { ovClose(); goRow('data-g="P" data-k="mem"'); return; }
      if (a === 'pm') { pmGo(); return; }
      if (a === 'tm') { ovClose(); tmGo(); return; }
    });
    //  설정 화면에 있던 카드를 그대로 옮겨 와 보여 줌(닫으면 제자리) — 구독과 내 자료 · 내 폰 옮기기 · 이 기기 연결 / 도움말 · 앱 정보
    function mv(sel, to) { var el = D.querySelector(sel); if (!el || el.closest('#hm-ov')) return; MOVEDEL.push({ el: el, p: el.parentNode, n: el.nextSibling }); to.appendChild(el); }
    var m1 = o.querySelector('#hm-mv'), m2 = o.querySelector('#hm-mv2');
    ['.sb-card', '.sx-mv', '.sl-clear'].forEach(function (s) { mv(s, m1); });
    ['.sl-clear2', '.sb-about'].forEach(function (s) { mv(s, m2); });
    if (!m1.children.length) m1.outerHTML = '<div class="hm-box"><div class="hm-emp">구독과 내 자료는 로그인한 뒤에 보여요</div></div>';
    if (!m2.children.length) m2.remove();
  };

  // ---------- 관리자 화면: 개인 · 관리자 · 본사 홈 ----------
  function mode() { var h = ssG(MK); if (h === 'hq') return 'hq'; if (+ssG(HMK) && canAdm()) return 'adm'; return 'per'; }
  function homeOn() { var h = D.getElementById('p-home'); return !!h && !h.classList.contains('hide') && !D.getElementById('sx-pg') && !D.getElementById('sx-news'); }
  HM.mode = function () { return TEAM ? '' : mode(); };
  HM.cur = function () { if (TEAM) return ''; return homeOn() ? mode() : ''; };
  HM.ok = function (k) { return (k === 'per' && !(TEAM && !canAdm() && !tour())) || k === 'hq' || (k === 'adm' && (canAdm() || HM.tadmOk())); };
  HM.go = function (k) {
    if (!HM.ok(k)) return false;
    ovClose();
    if (TEAM && k === 'adm' && !canAdm()) { try { SX().pg('tadm'); } catch (e) { return false; } return true; }   // (22f H173) 소유자가 아닌 관리자급 — 직원 화면 안 관리자 홈
    if (TEAM) {   // 직원 화면 → 관리자 화면으로 넘어가 그 홈
      ssS(MK, k === 'hq' ? 'hq' : null); ssS(HMK, k === 'adm' ? Date.now() : null);
      try { SX().adm('home'); } catch (e) { return false; }
      return true;
    }
    ssS(MK, k === 'hq' ? 'hq' : null); ssS(HMK, k === 'adm' ? Date.now() : null);
    if (!homeOn()) { try { if (SX().pgClose) SX().pgClose(); } catch (e) {} call('show', ['home']); }
    SIG = ''; ensure(); try { W.scrollTo(0, 0); } catch (e) {}
    try { if (SX().run) SX().run(); } catch (e) {}
    return true;
  };

  //  먼저 할 일 · 줄 · 바로 하기 그리기
  var ACT = [];
  function act(f) { ACT.push(f); return ACT.length - 1; }
  function row(t, s, tags, f, btn, icon) {
    var i = act(f);
    return '<button type="button" class="hm-row" data-r="' + i + '">' + (icon ? '<span class="hm-ri">' + IC(I[icon]) + '</span>' : '') + '<span class="hm-rb"><span class="hm-rt">' + esc(t) + '</span>' + (s || tags ? '<span class="hm-rs">' + (tags || '') + (s ? '<span>' + esc(s) + '</span>' : '') + '</span>' : '') + '</span>' + (btn ? '<span class="hm-act">' + esc(btn) + '</span>' : '<span class="hm-cv" aria-hidden="true">›</span>') + '</button>';
  }
  function tag(t, c) { return '<span class="hm-tg ' + (c || '') + '">' + esc(t) + '</span>'; }
  function lvTag(n) { return n == null ? tag('날짜 없음', 'n') : n < 0 ? tag(left(n), 'r') : n <= 7 ? tag(left(n), 'r') : n <= 31 ? tag(left(n), 'a') : tag(left(n), 'n'); }
  function top(o) {
    if (!o) return '<section class="hm-top calm" aria-label="먼저 할 일"><div class="hm-tags">' + tag('먼저 할 일', 'n') + '</div><div class="hm-tt">급한 일이 없어요</div><div class="hm-ts">새로 생기면 여기 맨 위에 떠요</div></section>';
    return '<section class="hm-top" aria-label="먼저 할 일"><div class="hm-tags">' + tag('먼저 할 일', 'p') + (o.tg || '') + '</div><div class="hm-tt">' + esc(o.t) + '</div><div class="hm-ts">' + esc(o.s || '') + '</div>' +
      '<div class="hm-bts"><button type="button" class="hm-p" data-r="' + act(o.go) + '">' + esc(o.b || '열기') + '</button>' + (o.b2 ? '<button type="button" class="hm-s" data-r="' + act(o.go2) + '">' + esc(o.b2) + '</button>' : '') + '</div></section>';
  }
  function quick(L, ed) { return '<div class="hm-gh">바로 하기' + (ed ? ' <button type="button" class="hm-x" data-r="' + act(ed) + '">바꾸기</button>' : '') + '</div><div class="hm-qk">' + L.filter(Boolean).slice(0, 4).map(function (x) { return '<button type="button" data-r="' + act(x[2]) + '">' + IC(I[x[0]]) + '<span>' + esc(x[1]) + '</span></button>'; }).join('') + '</div>'; }
  function recentFa(ex) {
    var rc = HM.recent('', ex || [], 4), h = '';
    if (rc.length) h += '<div class="hm-gh">최근 쓴 것</div><div class="hm-box">' + rc.map(function (x) { return row(x.lab, x.sub || '', '', function () { HM.run('', x); }); }).join('') + '</div>';
    return h + '<button type="button" class="hm-fa" data-fa="1">' + IC(I.srch) + '<span>전체 기능</span><i>찾기 ›</i></button>';
  }
  function catGo(pre) { return function () { var x = catalog().filter(function (c) { return c.lab.indexOf(pre) === 0; })[0]; if (x) HM.run('', x); else HM.fa('', pre); }; }
  function afv(k) { var x = vAFV()[k]; return x && typeof x[2] === 'function' ? function () { try { x[2](); } catch (e) {} } : null; }
  function head(title, sub) {
    var wd = '일월화수목금토'.charAt(kst().getUTCDay());
    return '<div class="hm-hd"><h2>' + esc(title) + '</h2>' + svChip() + '</div><div class="hm-day">' + esc(md(today())) + ' (' + wd + ')' + (sub ? ' · ' + esc(sub) : '') + '</div>' +
      '<button type="button" class="hm-sb" data-fa="1">' + IC(I.srch) + '<span>' + (TEAM ? '기능 찾기' : '기능 · 호실 찾기') + '</span></button>';   // (H161) 옛 홈 '호실 찾기' 입력칸 자리 — 누르면 전체 기능 찾기(숫자 3~4자리 = 호실 기록)
  }
  //  옛 홈 숫자 칸(미결 · 법정 30일 · 결재 대기 · 본사 지시 · 비상 · 서류 지남) — 화면이 그린 것을 읽고, 누르면 그 칸을 누른 것과 같음(H161)
  var NUM = ['미결', '법정 30일', '결재 대기', '본사 지시', '비상', '서류 지남'];
  function nums() {
    var h = D.getElementById('p-home'), o = {}; if (!h) return o;
    [].forEach.call(h.querySelectorAll('button'), function (b) {
      if (b.closest('#hm') || b.closest('#sx-ahm')) return; var nb = b.querySelector('b'), sp = b.querySelector('span'); if (!nb || !sp) return;
      var lab = (sp.textContent || '').trim(), n = (nb.textContent || '').trim(); if ((NUM.indexOf(lab) < 0 && lab !== '오늘 톡') || !/^\d+$/.test(n) || o[lab]) return;
      var gm = /uniGo\('([A-Za-z0-9]{2,12})'\)/.exec(b.getAttribute('onclick') || '');
      o[lab] = { n: +n, b: b, go: gm ? gm[1] : '' };   // (22f) 옛 칸이 직원 화면 탭으로 가는 것(결재·본사 지시·비상)은 teamGo — 둘러보기에서도 그 탭이 열리게
    });
    return o;
  }
  //  (H161) 옛 홈의 '오늘 알림'·'반복 세대' 띠 — 화면이 그린 줄을 읽어 새 줄로(누르면 옛 [자세히]/[보기], 없으면 [확인])
  function numGo(x) { if (!x) return; if (x.go) teamGo(x.go); else try { x.b.click(); } catch (e) {} }
  function bands() {
    var out = [];
    [].forEach.call(D.querySelectorAll('#al-band .it, #cu-band .it'), function (it) {
      var b = it.querySelector('.tx b'), m = it.querySelector('.mt'), bt = it.querySelectorAll('.bt button'); if (!b) return;
      var go = null, ok = null; [].forEach.call(bt, function (x) { var t = (x.textContent || '').trim(); if (/자세히|보기/.test(t)) go = x; if (t === '확인') ok = x; });
      out.push({ t: (b.textContent || '').trim(), s: m ? (m.textContent || '').trim() : '', cu: !!it.closest('#cu-band'), go: go || ok, ok: ok, it: it });
    });
    return out;
  }
  //  (22f 채점 8) #cu-band 는 '앱 열 때 밀린 정기 작업' 띠 — 전에는 빨간 '반복' 딱지라 법정 안내에도 '반복'이 붙었음 → 법정 · 정기 · 알림
  function bandRows() { return bandList().join(''); }
  //  [자세히]·[보기]가 있으면 그것, 없으면 그 줄 전체를 작은 창으로(누르자마자 [확인]으로 지워지지 않게 — 창 안에 옛 [확인] 그대로)
  function bandList() { return bands().map(function (x) { var more = x.go && x.go !== x.ok; return row(x.t, x.s, tag(/^반복/.test(x.t) ? '반복' : /법정/.test(x.t) ? '법정' : x.cu ? '정기' : '알림', /^반복/.test(x.t) ? 'r' : /법정/.test(x.t) || x.cu ? 'n' : 'a'), function () { if (more) { x.go.click(); return; } var f = fn('mOpen'); if (f && x.it) { f(x.it.outerHTML.replace(/<button([^>]*)onclick="(cuSeen|alSeen)\((\d+)\)"/g, '<button$1onclick="$2($3);mClose()"') + '<div class="bt"><button class="m" onclick="mClose()">닫기</button></div>'); return; } if (x.go) x.go.click(); }, more ? '자세히' : '보기'); }); }
  //  (22f 채점 9) 주기 '월'이 요일(월요일)로 읽힘 → '매달'·'매년'·'n년마다'
  function cyc(c) { var v = String(c || '').trim(), m; if (/^(월|매월|매달|1개월|1달)$/.test(v)) return '매달'; if (/^(년|매년|1년)$/.test(v)) return '매년'; if (/^(주|매주)$/.test(v)) return '매주'; if (/^(일|매일)$/.test(v)) return '매일'; if (v === '분기') return '분기마다'; if (v === '반기') return '반년마다'; if ((m = v.match(/^(\d+)\s*년$/))) return m[1] + '년마다'; if ((m = v.match(/^(\d+)\s*(개월|달|월)$/))) return m[1] + '달마다'; return v; }
  function weekRows(T, end) {
    var R = [];
    vLG().forEach(function (x, i) { if (x.left == null || x.left > dayDiff(T, end)) return; R.push({ d: x.due, l: x.left, t: x.n, s: '법정 · ' + md(x.due) + (x.c ? ' · ' + cyc(x.c) : ''), k: '법정', go: function () { call('show', ['chk']); setTimeout(function () { var e = D.getElementById('lg-list'); if (e) e.scrollIntoView({ block: 'start' }); }, 150); } }); });
    vPM().forEach(function (x) { if (x.left == null || x.left > dayDiff(T, end)) return; R.push({ d: x.next, l: x.left, t: x.n + ' — ' + x.w, s: '정비 · ' + (x.next ? md(x.next) : ''), k: '정비', go: function () { call('show', ['chk']); } }); });
    vCAL().forEach(function (x) { if (!x.d || x.d < T || x.d > end) return; R.push({ d: x.d, l: dayDiff(T, x.d), t: String(x.t || '').replace(/^\[[^\]]*\]\s*/, ''), s: '일정 · ' + (x.d === T ? '오늘' : md(x.d)) + (x.tm ? ' ' + x.tm : ''), k: '일정', go: function () { call('show', ['cal']); } }); });
    R.sort(function (a, b) { return (a.l == null ? 999 : a.l) - (b.l == null ? 999 : b.l); });
    return R;
  }
  function drawPer() {
    var T = today(), wk = addDay(T, 6), me = monthEnd(T) < addDay(T, 13) ? addDay(T, 30) : monthEnd(T);
    var W7 = weekRows(T, wk), M = weekRows(T, me), PDn = vPD().length, cwOpen = vCW().filter(function (x) { return x.st !== '완료'; });
    var seg = ssG('sl:hmseg') || (!W7.length && M.length ? 'm' : 'w'), h = head('개인 홈', tour() ? '예시' : '');
    if (!tour() && invPer()) h += '<div class="hm-pm" role="status"><b>개인 모드예요 · 팀 자료와 따로 저장돼요</b><button type="button" class="hm-x" data-r="' + act(tmGo) + '">팀으로 돌아가기</button></div>';   // (22f H172)
    var f = W7[0] && W7[0].l != null && W7[0].l <= 7 ? W7[0] : null, o = null;
    if (f) o = { t: f.t, s: f.s, tg: lvTag(f.l), go: f.go, b: '열기', b2: f.k === '법정' ? '서식 받기' : '', go2: function () { var l = D.getElementById('cd-lawdocs'); if (l) l.click(); } };
    else if (PDn) o = { t: '미결 ' + PDn + '건 정리', s: '업무일지에서 아직 안 끝난 일', tg: tag('미결', 'a'), go: function () { call('pendShow'); }, b: '목록 보기' };
    h += top(o);
    //  (H162) 이번 주 · 이번 달 해야 할 것(법정 기한 포함)
    var L = seg === 'm' ? M : W7;
    h += '<div class="hm-seg" role="tablist" aria-label="할 일 기간"><button type="button" role="tab" data-seg="w" aria-selected="' + (seg !== 'm') + '">이번 주<i class="' + (W7.some(function (x) { return x.l != null && x.l <= 7; }) ? 'r' : '') + '">' + W7.length + '</i></button><button type="button" role="tab" data-seg="m" aria-selected="' + (seg === 'm') + '">이번 달<i class="a">' + M.length + '</i></button></div>';
    h += '<div class="hm-box">' + (L.length ? L.slice(0, 6).map(function (x) { return row(x.t, x.s, lvTag(x.l), x.go); }).join('') + (L.length > 6 ? '<button type="button" class="hm-more" data-r="' + act(function () { call('show', ['chk']); }) + '">' + (L.length - 6) + '개 더 보기 ›</button>' : '') : '<div class="hm-emp">' + (seg === 'm' ? '이번 달' : '이번 주') + ' 기한 잡힌 일이 없어요. 법정 기한은 점검 화면에서 넣어요.</div>') + '</div>';
    //  미결 · 공용 민원 · 메모(H161: 옛 홈의 일정·메모 살림)
    var mm = vMM(), rest = bandRows();
    if (PDn) rest += row('업무일지 미결 ' + PDn + '건', vPD()[0] ? String(vPD()[0].t || '').replace(/^\[[^\]]*\]\s*/, '') + (PDn > 1 ? ' 외' : '') : '', tag('미결', 'a'), function () { call('pendShow'); });
    if (cwOpen.length) rest += row('공용 민원 ' + cwOpen.length + '건', (cwOpen[0].ho ? cwOpen[0].ho + '호 ' : '') + cwOpen[0].t, tag('민원', 'r'), function () { var i = vCW().indexOf(cwOpen[0]); if (!call('cwLogOpen', [i])) teamGo('cw'); });
    rest += row(mm.length ? '메모 ' + mm.length + '개' : '메모', mm.length ? String(mm[0].t || '') : '혼자 보는 메모 · 지시', mm.length ? tag('메모', 'n') : '', function () { call('show', ['memo']); }, '', 'memo');
    h += '<div class="hm-gh">알림 · 미결 · 민원 · 메모</div><div class="hm-box">' + rest + '</div>';
    //  (H161) 옛 홈 즐겨찾기 순서(AF · [즐겨찾기 편집])를 그대로 — 앞 네 개 + [바꾸기]
    var QI = { photo: 'cam', memo: 'memo', calAdd: 'cal', voice: 'memo', case: 'list', shift: 'send', ai: 'ai', mv: 'bld', qr: 'srch', stock: 'list', forms: 'file', odoc: 'file', chk: 'list', ven: 'bld', team: 'cw', hr: 'cal', lv: 'bld', req: 'file', brief: 'list' };
    var fav = vAF().filter(function (k) { return vAFV()[k]; }).slice(0, 4).map(function (k) { return [QI[k] || 'list', String(vAFV()[k][1]), afv(k)]; });
    if (fav.length < 4) [['photo', 'cam'], ['memo', 'memo'], ['calAdd', 'cal']].forEach(function (x) { if (fav.length < 4 && afv(x[0]) && !fav.some(function (f) { return f[1] === String(vAFV()[x[0]][1]); })) fav.push([x[1], String(vAFV()[x[0]][1]), afv(x[0])]); });
    if (fav.length < 4 && fn('jnOpen')) fav.push(['log', '업무일지', function () { call('jnOpen'); }]);
    h += quick(fav, fn('afvEdit') ? function () { call('afvEdit'); } : null);
    //  (H82) 법정 서류 받기 · 구독 AI 활용은 절대 숨기지 않음
    var lw = D.getElementById('cd-lawdocs');
    h += '<div class="hm-gh">늘 쓰는 것</div><div class="hm-box">' + (lw ? row('법정 서류 받기', '소방·전기·승강기 최신 서식', '', function () { lw.click(); }, '', 'file') : '') + (D.querySelector('#p-home .sb-pub [data-p]') ? row('현장 공공정보', '건축물대장 · 공시가격 같은 것 (옛 홈 카드)', '', function () { HM.fa('', '현장 공공정보'); }, '', 'file') : '') + row('구독 AI 활용(동기화)', '내 AI 앱이 자료를 읽고 아침 브리핑', '', function () { goRow('data-g="Y"'); }, '', 'ai') + '</div>';
    //  (H167 "개인화면은 소장전용으로" · H168 "소장이든 누가하든 다쓸수잇게") 개인 홈 = 소장 일 기준 — 첫 부임 첫 주·첫 달 표(keyword_1223 5번)를 펼쳐 둠. [접기]하면 한 줄, [다시 안 보기]는 전체 기능에서 되살림
    if (!lsG(NK) && lsG('sl:hmnwo') === 0) {
      h += '<div class="hm-box" style="margin-top:16px">' + row('처음 부임했다면', '첫 주 · 첫 달에 챙길 것 펼치기', '', function () { lsS('sl:hmnwo', null); SIG = ''; ensure(); }, '', 'list') + '</div>';
    } else if (!lsG(NK)) {
      var nw = ssG('sl:hmnw') || 0, Q1 = [], Q2 = [];
      Q1.push(['전임자에게 무엇을 받나', '인수인계서 · 서류 뽑기에서', catGo('서류')]);
      if (fn('briefOpen')) Q1.push(['이 건물에 뭐가 밀렸나', '현장 파악: 밀린 일 · 법정 기한 · 필수 서류 한 장', function () { call('briefOpen'); }]);
      if (fn('uniGo')) Q1.push(['어떤 설비가 있나', '설비 대장 · 유효기한 알림', function () { teamGo('eq'); }]);
      Q1.push(['누가 무엇에 선임돼 있나', '법정 업무 담당(소방·전기·승강기)', function () { goRow('data-g="P" data-k="lga"'); }]);
      if (fn('reqOpen')) Q1.push(['현장에 있어야 할 서류', '필수 서류: 있는 것과 없는 것', function () { call('reqOpen'); }]);
      Q2.push(['이번 달 걸리는 법정 점검', '법정 기한 목록 · 완료하면 다음 기한', function () { call('show', ['chk']); }]);
      Q2.push(['업체 정기점검 빠진 것', '정기점검 표', function () { goRow('data-g="S" data-k="정기점검"'); }]);
      if (fn('uniGo')) Q2.push(['지난 점검 지적을 다 고쳤나', '점검 지적사항 · 이행 기한', function () { teamGo('find'); }]);
      Q2.push(['첫 월간 보고', '월간 보고서 · 서류 뽑기에서', catGo('서류')]);
      h += '<div class="hm-gh">처음 부임했다면 <button type="button" class="hm-x" data-r="' + act(function () { lsS('sl:hmnwo', 0); SIG = ''; ensure(); }) + '">접기</button> <button type="button" class="hm-x" data-nk="1">다시 안 보기</button></div><div class="hm-box">' +
        Q1.map(function (x) { return row(x[0], x[1], tag('첫 주', 'n'), x[2]); }).join('') +
        (nw ? Q2.map(function (x) { return row(x[0], x[1], tag('첫 달', 'n'), x[2]); }).join('') +
          '<div class="hm-emp">배치 신고(배치일부터 15일)와 소장 교육(3개월 안)은 아직 날짜를 저절로 잡아 주지 않아요. 일정에 넣어 두면 알려 줘요.</div>' + (afv('calAdd') ? '<button type="button" class="hm-more" data-r="' + act(afv('calAdd')) + '">일정에 넣기 ›</button>' : '')
          : '<button type="button" class="hm-more" data-nw="1">첫 달 · 석 달 안 더 보기 ›</button>') + '</div>';
    }
    h += recentFa(fav.map(function (x) { return x[1]; }).concat(['오늘 업무일지']));
    return h;
  }
  function drawAdm() {
    var N = nums(), T = today(), h = head('관리자 홈', tour() ? '예시' : '');
    //  (22f H169 "관리자중에 미화팀장. 경비팀장 도잇구나") 둘러보기: 누구의 관리자 홈인지 고름 — 팀장은 직원 화면 안 관리자 홈(맡은 팀만)
    if (tour()) h += '<div class="hm-gh">누구 화면으로 볼까요</div><div class="hm-chips" role="group" aria-label="누구 화면"><button type="button" aria-pressed="true">소장</button>' + [['시설', '시설팀장'], ['경비', '경비팀장'], ['미화', '미화팀장']].map(function (x) { return '<button type="button" aria-pressed="false" data-r="' + act(function () { ssS(TVK, x[0]); goRow('data-g="Q" data-k="tadm"'); }) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
    var lg = vLG().filter(function (x) { return x.left != null && x.left <= 31; }).sort(function (a, b) { return a.left - b.left; });
    var o = null;
    if (N['비상'] && N['비상'].n) o = { t: '비상·사고 ' + N['비상'].n + '건 진행 중', s: '팀 비상 화면에서 확인', tg: tag('비상', 'r'), go: function () { numGo(N['비상']); } };
    else if (lg[0] && lg[0].left <= 14) o = { t: lg[0].n, s: '법정 기한 ' + md(lg[0].due) + (lg[0].c ? ' · ' + cyc(lg[0].c) : ''), tg: lvTag(lg[0].left), go: function () { call('show', ['chk']); }, b: '열기', b2: '업체', go2: function () { call('show', ['ven']); } };
    else if (N['서류 지남'] && N['서류 지남'].n) o = { t: '기한 지난 서류 ' + N['서류 지남'].n + '건', s: '필수 서류', tg: tag('지남', 'r'), go: function () { numGo(N['서류 지남']); } };
    else if (N['결재 대기'] && N['결재 대기'].n) o = { t: '결재 기다리는 서류 ' + N['결재 대기'].n + '건', s: '열어서 보고 결재해요', tg: tag('결재', 'a'), go: function () { numGo(N['결재 대기']); } };
    else if (lg[0]) o = { t: lg[0].n, s: '법정 기한 ' + md(lg[0].due), tg: lvTag(lg[0].left), go: function () { call('show', ['chk']); } };
    h += top(o);
    //  (H161) 옛 관리자 홈 숫자 6칸 — 한눈에
    var nk = NUM.filter(function (k) { return N[k] && N[k].n; });   // (22f 고칠 것 6) 0 인 칸은 숨김 — 할 것만 보임(전: 6칸 늘). 다 0 이면 칸 없음, 맨 위 카드가 '할 일 없음'
    if (nk.length) h += '<div class="hm-num" role="group" aria-label="관리할 숫자">' + nk.map(function (k) { var x = N[k]; return '<button type="button" class="' + (x.n ? (k === '미결' || k === '결재 대기' ? '' : 'hot') : 'z') + '" data-r="' + act(function () { numGo(x); }) + '"><b>' + x.n + '</b>' + esc(k) + '</button>'; }).join('') + '</div>';
    var seg = ssG('sl:hmsga') || 'in', IN = [], OUT = [];
    if (N['결재 대기'] && N['결재 대기'].n) IN.push(row('결재 기다리는 서류 ' + N['결재 대기'].n + '건', '직원이 올린 것', tag('결재', 'r'), function () { numGo(N['결재 대기']); }, '보기'));
    if (N['본사 지시'] && N['본사 지시'].n) IN.push(row('본사 지시 ' + N['본사 지시'].n + '건', '본사에서 내려온 일', tag('지시', 'a'), function () { numGo(N['본사 지시']); }, '보기'));
    var cwo = vCW().filter(function (x) { return x.st !== '완료'; });
    if (cwo.length) IN.push(row('공용 민원 ' + cwo.length + '건', (cwo[0].ho ? cwo[0].ho + '호 ' : '') + cwo[0].t + (cwo.length > 1 ? ' 외' : ''), tag('민원', 'r'), function () { teamGo('cw'); }, '보기'));
    //  (22f 고칠 것 7④) 옛 홈이 나았던 것: 팀 톡 내용 미리보기(수만 → 최근 두 줄) · 안전 요약 한 줄(다음 정기 위험성평가 · 개선 남은 줄)
    var tk = []; try { tk = typeof UNI !== 'undefined' && UNI && Array.isArray(UNI.talk) ? UNI.talk.slice(0, 2) : []; } catch (e) { tk = []; }   // eslint-disable-line no-undef
    if (N['오늘 톡'] && N['오늘 톡'].n) IN.push(row('오늘 팀 톡 ' + N['오늘 톡'].n + '개', tk.length ? tk.map(function (m) { return (m.who ? m.who + ': ' : '') + String(m.t || '').slice(0, 30); }).join(' · ') : '직원들이 올린 것', tag('톡', 'n'), function () { call('uniGo', ['']); }, '보기'));
    var sf = null; try { sf = JSON.parse(W.localStorage.getItem('fc:sfsum') || 'null'); } catch (e) { sf = null; }
    if (sf && (sf.next || +sf.open)) { var sdn = /^\d{4}-\d{2}-\d{2}$/.test(String(sf.next || '')) ? dayDiff(today(), sf.next) : null; IN.push(row('안전 · ' + (sdn == null ? '정기 위험성평가 기록 없음' : '정기 위험성평가 ' + (sdn < 0 ? -sdn + '일 지남' : sdn === 0 ? '오늘' : sdn + '일 남음')), (+sf.open ? '개선대책 남은 줄 ' + sf.open + '개' + (+sf.late ? ' (기한 지남 ' + sf.late + ')' : '') : '개선대책 남은 줄 없음'), tag('안전', sdn != null && sdn <= 30 || +sf.late ? 'a' : 'n'), function () { try { SX().pg('safe'); } catch (e) {} }, '보기')); }
    IN = bandList().concat(IN);
    if (N['미결'] && N['미결'].n) IN.push(row('업무일지 미결 ' + N['미결'].n + '건', '직원별 미결 정리', tag('미결', 'a'), function () { numGo(N['미결']); }, '보기'));
    if (fn('jnOpen')) OUT.push(row('오늘 업무일지', '오늘 한 일 남기기', tag('오늘', 'r'), function () { call('jnOpen'); }, '쓰기'));
    lg.slice(0, 3).forEach(function (x) { OUT.push(row(x.n, '법정 · ' + md(x.due), lvTag(x.left), function () { call('show', ['chk']); }, '열기')); });
    if (N['서류 지남'] && N['서류 지남'].n) OUT.push(row('기한 지난 서류 ' + N['서류 지남'].n + '건', '필수 서류', tag('지남', 'r'), function () { numGo(N['서류 지남']); }, '보기'));
    OUT.push(row('파트별 업무보고', '결재로 올리기', '', function () { goRow('data-g="R"'); }, '쓰기'));
    var L = seg === 'out' ? OUT : IN;
    h += '<div class="hm-seg" role="tablist" aria-label="받은 일과 낼 일"><button type="button" role="tab" data-sga="in" aria-selected="' + (seg !== 'out') + '">받은 일<i class="r">' + IN.length + '</i></button><button type="button" role="tab" data-sga="out" aria-selected="' + (seg === 'out') + '">낼 일<i class="a">' + OUT.length + '</i></button></div>';
    h += '<div class="hm-box">' + (L.length ? L.join('') : '<div class="hm-emp">' + (seg === 'out' ? '낼 일이 없어요' : '받은 일이 없어요') + '</div>') + '</div>';
    var fv = afv('forms'); if (seg === 'out' && fv) h += '<button type="button" class="hm-new" data-r="' + act(fv) + '">+ 새로 쓰기 (기안 · 구매 · 안내문)</button>';
    h += quick([fn('uniGo') && ['cw', '민원 적기', function () { teamGo('cwAdd'); }], fn('uniGo') && ['team', '업무분장', function () { teamGo('duty'); }], ['bld', '업체', function () { call('show', ['ven']); }], ['team', '팀원·권한', function () { goRow('data-g="P" data-k="mem"'); }]]);
    //  옛 관리자 홈 카드의 관리자 일 줄(한 번에 가던 곳) 살림
    h += '<div class="hm-gh">관리자 일</div><div class="hm-chips">' + [['점검·법정 기한', 'data-g="a" data-k="chk"'], ['팀 출결', 'data-g="P" data-k="atl"'], ['단지 업무', 'data-g="P" data-k="site"'], ['기업 업무', 'data-g="P" data-k="corp"'], ['안전', 'data-g="P" data-k="safe"'], ['작업허가', 'data-g="W"']].map(function (x) { return '<button type="button" data-r="' + act(function () { goRow(x[1]); }) + '">' + esc(x[0]) + '</button>'; }).join('') + '</div>';
    var lw = D.getElementById('cd-lawdocs');
    h += '<div class="hm-gh">늘 쓰는 것</div><div class="hm-box">' + (lw ? row('법정 서류 받기', '소방·전기·승강기 최신 서식', '', function () { lw.click(); }, '', 'file') : '') + row('구독 AI 활용(동기화)', '내 AI 앱이 자료를 읽고 아침 브리핑', '', function () { goRow('data-g="Y"'); }, '', 'ai') + '</div>';
    //  (22f H169·H170) 팀 일지 · 팀별 현황 — 소장은 세 팀을 다 봄. 경비일지 = 교대 인계장 · 순찰 기록 · 순찰일지(관리자 화면에 있던 것), 미화일지 = 직원 화면 관리자 홈의 일지 설정
    var tj = [];
    if (fn('shiftOpen')) tj.push(row('교대 인계장', '경비일지 · 당직 넘길 때 한 장으로', tag('경비', 'n'), function () { call('shiftOpen'); }, '열기'));
    if (fn('qrPatrolView')) tj.push(row('받은 순찰 기록', '경비일지 · QR 순찰 30일', tag('경비', 'n'), function () { call('qrPatrolView'); }, '보기'));
    if (fn('docOut')) tj.push(row('순찰일지 뽑기', '경비일지 · 30일 치 문서로', tag('경비', 'n'), function () { call('docOut', ['순찰기록']); }, '뽑기'));
    tj.push(row('팀별 현황 · 미화일지', '시설 · 경비 · 미화 팀 숫자와 팀 일지', tag('세 팀', 'n'), function () { ssS(TVK, null); goRow('data-g="Q" data-k="tadm"'); }, '열기'));
    h += '<div class="hm-gh">팀 일지 · 팀별 현황</div><div class="hm-box">' + tj.join('') + '</div>';
    h += recentFa(['업체', '팀원·권한', '업무분장']);
    return h;
  }
  function soon() { toast('본사 기능은 준비 중이에요. 예시 화면이라 눌러도 아무 일도 안 생겨요'); }
  function drawHq() {
    var h = head('본사 홈', tour() ? '지부장 · 지점 12곳 (예시)' : '');
    if (!tour()) {
      h += '<section class="hm-top calm" aria-label="본사 홈"><div class="hm-tags">' + tag('준비 중', 'a') + '</div><div class="hm-tt">본사 홈은 준비 중이에요</div><div class="hm-ts">여러 지점에 일을 내리고, 지점 보고·결재·민원을 한 화면에서 보는 곳이 될 거예요. 지금은 지점 자료를 모으지 않아요.</div>' +
        '<div class="hm-bts"><button type="button" class="hm-p" data-r="' + act(function () { try { SX().pg('hqs'); } catch (e) {} }) + '">본사 업무 안내 보기</button></div></section>';
      return h + recentFa([]);
    }
    h += '<span class="hm-ex">예시 · 준비 중</span><div class="hm-note">본사 기능은 아직 준비 중이에요. 아래는 나올 모습을 보여 주는 예시라, 단추를 눌러도 실제로 보내거나 바꾸지 않아요.</div>';
    h += '<section class="hm-top" aria-label="먼저 할 일"><div class="hm-tags">' + tag('먼저 할 일', 'p') + tag('기한 3일 지남', 'r') + '</div><div class="hm-tt">행복빌딩 소방점검 미실시</div><div class="hm-ts">소장에게 지시 보냄 · 아직 안 읽음</div><div class="hm-bts"><button type="button" class="hm-p" data-soon="1">소장에게 전화</button><button type="button" class="hm-s" data-soon="1">다시 지시</button></div></section>';
    var seg = ssG('sl:hmsgh') || 'in';
    var IN = [['한빛아파트 지출 승인', '펌프 교체 · 견적 3곳 비교됨', tag('결재', 'r'), '승인하기'], ['미래타워 월간 보고', '12월분', tag('새 보고'), '보기'], ['중앙상가 계약 연장', '승강기 유지보수', tag('결재', 'r'), '승인하기'], ['푸른마을 민원 급증', '이번 주 9건', tag('주의', 'a'), '보기']];
    var OUT = [['12월 지점 점검 지시', '12곳 중 9곳 읽음', tag('3곳 안 읽음', 'a'), '보기']];
    h += '<div class="hm-seg" role="tablist" aria-label="받은 일과 낼 일"><button type="button" role="tab" data-sgh="in" aria-selected="' + (seg !== 'out') + '">받은 일<i class="r">' + IN.length + '</i></button><button type="button" role="tab" data-sgh="out" aria-selected="' + (seg === 'out') + '">낼 일<i class="a">' + OUT.length + '</i></button></div>';
    h += '<div class="hm-box">' + (seg === 'out' ? OUT : IN).map(function (x) { return '<button type="button" class="hm-row" data-soon="1"><span class="hm-rb"><span class="hm-rt">' + esc(x[0]) + '</span><span class="hm-rs">' + x[2] + '<span>' + esc(x[1]) + '</span></span></span><span class="hm-act">' + esc(x[3]) + '</span></button>'; }).join('') + '</div>';
    h += '<div class="hm-gh">바로 하기</div><div class="hm-qk">' + [['send', '지점 하달'], ['bld', '지점 현황'], ['news', '공지']].map(function (x) { return '<button type="button" data-soon="1">' + IC(I[x[0]]) + '<span>' + esc(x[1]) + '</span></button>'; }).join('') + '<button type="button" data-fa="1">' + IC(I.srch) + '<span>찾기</span></button></div>';
    h += '<div class="hm-gh">지금 되는 것</div><div class="hm-box">' + row('본사 업무 안내', '본사 기능이 무엇을 하게 될지', '', function () { try { SX().pg('hqs'); } catch (e) {} }, '', 'news') + '</div>';
    return h + recentFa([]);
  }

  // ---------- (22f H169·H170·H173) 직원 화면의 관리자 홈 — 맡은 팀(시설·경비·미화·관리)만 · 위임받은 사람은 맡은 일만 ----------
  //  누가 보나(H173 — 직급 이름이 아니라 관리자급 표시로): 서버가 준 FAV.admin(책임자·파트 담당) · 위임 영역(조직 설정 › 위임, hrMe 의 me.areas)
  //  소장(소유자)은 관리자 화면의 관리자 홈 + 거기 '팀별 현황'으로 이 화면(전체 팀). 둘러보기는 소장 · 시설팀장 · 경비팀장 · 미화팀장을 골라 봄
  //  읽기·저장도 서버가 막음: 위임 영역은 canAdmin_(조직·일지·공유폴더·톡방·안내서 …), 팀원 넣고 빼기와 결제는 소유자만 — 이 화면은 그 위에 보이는 범위만
  var CATS = ['시설', '경비', '미화', '관리'], DLK = 'sl:dlga', TVK = 'sl:tadmv';
  var DLGO = { '조직': 'org', '결재': 'approve', '서명': 'sign', '맞춤': 'org', '근무패턴': 'roster', '근무조': 'roster', '톡방': 'org', '일지': 'org', '공유폴더': 'folder', '안내서': 'guide', '업무분장': 'duty', '재고': 'stock', '양식': 'offi', '설비': 'eq', '작업허가': 'wp', '비상': 'em', '민원': 'cw' };
  var JNM = { '경비': '경비일지', '미화': '미화일지' };
  function vFAV() { try { return typeof FAV !== 'undefined' && FAV ? FAV : null; } catch (e) { return null; } }
  function vHR() { try { return typeof HR !== 'undefined' && HR ? HR : null; } catch (e) { return null; } }
  function vPUI() { try { return typeof PUI !== 'undefined' && PUI ? PUI : null; } catch (e) { return null; } }
  function vFV() { try { return typeof FV !== 'undefined' && FV ? FV : {}; } catch (e) { return {}; } }
  function pcatOf(pn) { try { return (PCAT.find(function (x) { return x[0].test(pn); }) || [0, '시설'])[1]; } catch (e) { return '시설'; } }
  function dlgAreas() { var h = vHR(); if (h && h.me && Array.isArray(h.me.areas)) return h.me.all ? [] : h.me.areas; var c = lsG(DLK); return c && Array.isArray(c.a) && Date.now() - (+c.t || 0) < 864e5 ? c.a : []; }
  //  위임 영역은 직원 화면 첫 자료(FAV)에 없음 → 관리자급이 아닌 사람만 한 번(탭 열린 동안) 서버에 물어 이 기기에 하루 기억
  function dlgPeek() {
    if (!TEAM || tour() || ssG('sl:dlgq')) return; var F = vFAV(); if (!F || F.admin) return; if (typeof run !== 'function') return;
    ssS('sl:dlgq', 1);
    try { run('hrMe', {}, function (h) { try { var a = h && h.me && Array.isArray(h.me.areas) ? h.me.areas : []; lsS(DLK, { a: a, t: Date.now() }); if (typeof hrDraw === 'function') hrDraw(h); try { SX().run(); } catch (e) {} } catch (e) {} }); } catch (e) {}
  }
  HM.dlgKeys = function () { if (!TEAM || tour()) return []; dlgPeek(); var o = {}; dlgAreas().forEach(function (a) { if (DLGO[a]) o[DLGO[a]] = 1; }); return Object.keys(o); };   // (22f) 맡은 일 → 전체 기능에 보일 칸
  HM.tadmOk = function () {
    if (!TEAM) return false; if (tour()) return true;
    var F = vFAV(); if (!F) return false; if (F.admin) return true;
    dlgPeek(); return dlgAreas().length > 0;
  };
  //  보이는 범위: { all, cats, areas, who }
  function tScope() {
    var F = vFAV() || {}, can = (F.ui && F.ui.can) || [];
    if (tour()) { var v = ssG(TVK) || ''; return v && CATS.indexOf(v) >= 0 ? { all: false, cats: [v], areas: [], who: v + '팀장', ex: 1 } : { all: true, cats: ['시설', '경비', '미화'], areas: [], who: '소장', ex: 1 }; }
    if (can.indexOf('소장') >= 0) return { all: true, cats: CATS.slice(), areas: [], who: '책임자' };
    var cats = []; can.forEach(function (m) { if (/^담당:/.test(m)) { var c = pcatOf(m.slice(3)); if (cats.indexOf(c) < 0) cats.push(c); } });
    return { all: false, cats: cats, areas: dlgAreas().slice(), who: cats.length ? cats.join('·') + ' 담당' : '맡은 일' };
  }
  function favFn(k) { var c = {}; try { c = typeof favCat === 'function' ? favCat() : {}; } catch (e) {} var x = c[k] || vFV()[k]; return x && typeof x[2] === 'function' ? x : null; }
  function tGo(f) { return function () { try { SX().pgClose(); } catch (e) {} setTimeout(function () { try { f(); } catch (e) {} }, 60); }; }
  function partsOf(c) { var h = vHR(), L = []; try { (h && h.org && h.org.parts || []).forEach(function (p) { if (pcatOf(p.name) === c) L.push(p.name); }); } catch (e) {} if (!L.length) { var F = vFAV() || {}; ((F.ui && F.ui.can) || []).forEach(function (m) { if (/^담당:/.test(m) && pcatOf(m.slice(3)) === c) L.push(m.slice(3)); }); } return L; }
  function jnOf(c) {
    var h = vHR(), J = (h && h.journals) || [], P = partsOf(c);
    for (var i = 0; i < J.length; i++) { var j = J[i], n = String(j.name || ''), t = String(j.teams || ''); if (n.indexOf(c) >= 0 || (c === '경비' && /순찰/.test(n)) || P.some(function (p) { return t.split(',').map(function (x) { return x.trim(); }).indexOf(p) >= 0; })) return { j: j, i: i }; }
    return null;
  }
  function jnCan() { var h = vHR(); return !!(h && h.me && (h.me.all || (h.me.areas || []).indexOf('일지') >= 0)); }
  function jnMake(c, re) {
    var nm = JNM[c]; if (tour()) { toast('둘러보기에서는 일지를 만들지 않아요'); return; }
    if (!jnCan()) { toast('일지를 만들 권한이 없어요. 책임자에게 부탁해 주세요'); return; }
    var go = function () {
      toast(nm + '를 만드는 중…');
      try { run('hrjnSet', { op: 'add', name: nm, to: nm, mode: '폴더', create: true, rooms: '', teams: partsOf(c).join(','), words: '', on: true }, function (h) { try { if (typeof hrDraw === 'function') hrDraw(h); } catch (e) {} toast(nm + '를 만들었어요'); re(); }); } catch (e) { toast('만들지 못했어요. 다시 눌러 주세요'); }
    };
    var msg = c + ' 팀이 올린 일지 글(' + (c === '미화' ? '구역 · 한 일 · 사진' : '순찰 · 근무 · 특이사항') + ')이 달마다 구글 드라이브 폴더 한 곳에 모여요. 이름 · 넣을 팀 · 단어는 조직 설정 › 일지에서 바꿀 수 있어요.';
    try { if (typeof uiConfirm === 'function') { uiConfirm({ title: nm + '를 만들까요?', help: msg, ok: '만들기' }, go); return; } } catch (e) {}
    if (W.confirm(nm + '를 만들까요?\n' + msg)) go();
  }
  function jnRows(c, re) {
    var R = [];
    if (c === '시설') { if (fn('jnOpen')) R.push(row('업무일지', '오늘 한 일 · 사진 · 민원이 자동으로', tag('시설', 'n'), tGo(function () { call('jnOpen'); }), '열기')); return R; }
    if (!JNM[c]) return R;
    var x = jnOf(c), nm = JNM[c];
    if (x) {
      R.push(row(x.j.name, '팀원 일지 글이 모이는 곳 · 달마다 정리', tag('설정됨', 'n'), function () { try { W.open(x.j.url, '_blank', 'noopener'); } catch (e) {} }, '열기'));
      if (fn('jnPrint')) R.push(row(x.j.name + ' 뽑기', '한 달 치를 PDF로 · 서명 넣기', '', tGo(function () { call('jnPrint', [x.i]); }), '뽑기'));
    } else if (tour() || vHR()) R.push(row(nm, tour() ? '예시 화면에는 아직 없어요 · 만들면 팀원 글이 달마다 모여요' : '아직 없어요 · 만들면 ' + c + ' 팀이 올린 일지 글이 달마다 모여요', tag('없음', 'a'), function () { jnMake(c, re); }, '만들기'));
    else R.push(row(nm, '일지 설정을 읽는 중…', '', function () {}, ''));
    if (c === '경비') { R.push(row('받은 순찰 기록', '경비일지 · QR 순찰 30일 · 경비 사람 것', tag('경비', 'n'), tGo(function () { try { SX().tl('pt'); } catch (e) {} }), '보기')); R.push(row('교대 인계장', '경비일지 · 당직 넘길 때 한 장으로', tag('경비', 'n'), tGo(function () { try { SX().tl('sh'); } catch (e) {} }), '열기')); }
    R.push(row('팀원 보고 확인', '파트별 업무보고 · 근무 · 휴가 결재', tag('확인', 'n'), tGo(function () { var f = favFn('approve'); if (f) f[2](); else goRow('data-g="R"'); }), '열기'));
    return R;
  }
  var TBOX = null, TACT = [], TLC = null, TLT = 0;
  //  (22f 고칠 것 4) 팀별 숫자 — 서버 tlCounts(팀 길). 서버가 아직 옛 판이면 조용히 넘어감 — 팀장 화면에는 현장 전체 숫자를 안 보이고(비상만), '불러오지 못했어요'
  function tlLoad(cb) {
    if (!TEAM || tour() || Date.now() - TLT < 60000) return; TLT = Date.now();
    try { W.google.script.run.withSuccessHandler(function (r) { TLC = r && r.cats ? r : null; if (TLC && cb) cb(); }).withFailureHandler(function () { TLC = null; }).teamApi(W.K || (W.__B || {}).K, 'tlCounts', {}); } catch (e) {}
  }
  HM.tadm = function (root) {
    if (!root) return; css(); TBOX = root;
    if (!root.__tad) { root.__tad = 1; root.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('button') : null; if (!t || !root.contains(t)) return;
      if (t.hasAttribute('data-tv')) { ssS(TVK, t.getAttribute('data-tv') || null); draw(); return; }
      if (t.hasAttribute('data-ts')) { try { SX().pgClose(); } catch (x) {} ssS(MK, null); ssS(HMK, Date.now()); try { SX().adm('home'); } catch (x) {} return; }
      var r = t.getAttribute('data-r'); if (r == null) return; var f = TACT[+r]; if (typeof f === 'function') try { f(); } catch (x) {}
    }); }
    var draw = function () { ACT = []; root.innerHTML = '<div id="hm" class="hm-ta">' + tadmHtml(draw) + '</div>'; TACT = ACT; };
    draw(); tlLoad(function () { if (TBOX === root && root.isConnected) draw(); });
    if (!vHR() && typeof run === 'function' && !tour()) try { run('hrMe', {}, function (h) { try { if (typeof hrDraw === 'function') hrDraw(h); if (h && h.me) lsS(DLK, { a: h.me.areas || [], t: Date.now() }); } catch (e) {} if (TBOX === root && root.isConnected) draw(); }); } catch (e) {}
    else if (!vHR() && tour() && typeof run === 'function') try { run('hrMe', {}, function (h) { try { if (typeof hrDraw === 'function') hrDraw(h); } catch (e) {} if (root.isConnected) draw(); }); } catch (e) {}
  };
  function tadmHtml(re) {
    var S = tScope(), F = vFAV() || {}, k = F.counts || {}, P = vPUI() || {}, h = '';
    var wd = '일월화수목금토'.charAt(kst().getUTCDay());
    h += '<div class="hm-day">' + esc(md(today())) + ' (' + wd + ') · ' + esc(S.all ? '전체 팀' : S.cats.length ? '맡은 팀: ' + S.cats.join(' · ') : '맡은 일만') + (S.ex ? ' · 예시' : '') + '</div>';
    if (S.ex) {
      var v = ssG(TVK) || '';
      h += '<div class="hm-gh">누구 화면으로 볼까요</div><div class="hm-chips" role="group" aria-label="누구 화면">' + [['', '소장'], ['시설', '시설팀장'], ['경비', '경비팀장'], ['미화', '미화팀장']].map(function (x) { return '<button type="button" data-tv="' + x[0] + '" aria-pressed="' + (v === x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
        '<p class="hm-mu">팀장은 자기 팀 것만, 소장은 세 팀을 다 봐요.' + (v ? '' : ' 법정 기한 · 결재 · 업체는 소장의 관리자 홈에 있어요.') + '</p>' + (v ? '' : '<button type="button" class="hm-fa" data-ts="1"><span>소장 관리자 홈으로</span><i>›</i></button>');
    }
    //  먼저 할 일: 맡은 팀 숫자 중 0 아닌 것
    //  (22f 모양 7) 둘러보기 예시 숫자를 예시 민원 목록에 맞춤(예시 민원 3건은 모두 아무도 안 맡음) · '아무도 안 맡은 민원'은 현장 전체 한 수라 팀장 화면에만, 소장 화면에선 팀마다 겹쳐 세지 않음
    var cwFreeT = vCW().filter(function (x) { return x.st === '접수'; }).length; if (!cwFreeT) try { var TD = W.__TH && W.__TH.data, seen = {}; ((TD && TD['in']) || []).concat((TD && TD.out) || []).concat(W.__TH && W.__TH.top ? [W.__TH.top] : []).forEach(function (it) { var j = it && it.job; if (j && j.kind === 'cw' && j.x && j.x.st === '접수' && !seen[j.x.no]) { seen[j.x.no] = 1; cwFreeT++; } }); } catch (e) {}
    //  (22f 작은 것 4) 둘러보기 예시: 서버 tlArea_ 와 같은 낱말로 예시 민원을 팀 쪽에 나눔 + 경비는 경비일지 예시의 '순찰 안 된 곳 1'과 같은 수 · 예시 결재는 0이라 만들지 않음(결재 목록과 어긋나니까)
    var AREA = [[/주차|차량|소음|택배|출입|보안|cctv|순찰|방문객|도난|흡연/i, '경비'], [/청소|쓰레기|분리수거|악취|냄새|오물|낙엽|제설|소독|방역|벌레|해충/, '미화'], [/누수|배관|급수|배수|보일러|난방|전등|조명|형광등|전기|정전|콘센트|차단기|도어|자동문|클로저|승강기|엘리베이터|수도|변기|하수|막힘|방수|감지기|스프링클러|에어컨|냉방|환기|펌프/, '시설']];
    var area = function (t) { var e = AREA.filter(function (a) { return a[0].test(String(t || '')); })[0]; return e ? e[1] : ''; };
    var TCT = null; if (tour()) { TCT = { '시설': { approve: 0, cwMine: 0, cwArea: 0, cwFree: 0 }, '경비': { approve: 0, cwMine: 0, cwArea: 0, cwFree: 0, patrol: 1 }, '미화': { approve: 0, cwMine: 0, cwArea: 0, cwFree: 0 } };
      var exCw = vCW().filter(function (x) { return x.st === '접수'; }); if (!exCw.length) try { var TD2 = W.__TH && W.__TH.data, seen2 = {}; ((TD2 && TD2['in']) || []).concat((TD2 && TD2.out) || []).concat(W.__TH && W.__TH.top ? [W.__TH.top] : []).forEach(function (it) { var j = it && it.job; if (j && j.kind === 'cw' && j.x && j.x.st === '접수' && !seen2[j.x.no]) { seen2[j.x.no] = 1; exCw.push(j.x); } }); } catch (e) {}
      var free0 = 0; exCw.forEach(function (x) { var a = area(x.t); if (a) TCT[a].cwArea++; else free0++; }); Object.keys(TCT).forEach(function (c) { TCT[c].cwFree = free0; }); }
    var hot = [], TC = TCT || TLC && TLC.cats || null, gF = function (id, d) { return function () { var f = favFn(id); if (f) f[2](); else if (d) d(); }; };
    //  (22f 작은 것 4) 팀 몫: 결재 · 팀이 맡은 민원 · 팀 쪽 안 맡은 민원 · (경비) 순찰 안 된 곳 → 그다음에만 현장 전체 안 맡은 민원(팀장 화면)
    var tnum = function (c) { var x = TC && TC[c]; if (!x) return null; var L = [['팀 결재 대기', +x.approve || 0, gF('approve')], ['팀이 맡은 민원', +x.cwMine || 0, gF('cw')], [c + ' 쪽 안 맡은 민원', +x.cwArea || 0, gF('cw')]]; if (c === '경비') L.push(['순찰 안 된 곳', +x.patrol || 0, function () { if (W.__SX && W.__SX.tl) W.__SX.tl('sh'); }]); return L.concat(S.all ? [] : [['안 맡은 민원 · 현장 전체', +x.cwFree || 0, gF('cw')]]); };
    var own = function (y) { return !/현장 전체/.test(y[0]) && y[3] !== '현장'; };
    if (TC) S.cats.forEach(function (c) { (tnum(c) || []).forEach(function (t) { if (t[1] > 0 && !hot.some(function (y) { return y[0] === t[0] && y[3] === c; })) hot.push([t[0], t[1], t[2], c]); }); });
    S.cats.forEach(function (c) { var U = P[c]; if (!U) return; try { U.st(k).forEach(function (t) { if (!S.all && !/비상/.test(t[0])) return; if (+t[1] > 0 && !hot.some(function (y) { return y[0] === t[0]; })) hot.push([t[0], +t[1], t[2], '현장']); }); } catch (e) {} });   // (22f 작은 것 3) 현장 숫자는 팀 이름이 아니라 '현장'
    //  (22f 작은 것 4) 비상 → 팀 몫 → 현장 전체 순. 팀 몫이 하나라도 있으면 현장 전체 줄은 맨 위로 안 옴
    hot.sort(function (a, b) { return (/비상/.test(b[0]) - /비상/.test(a[0])) || (own(b) - own(a)) || b[1] - a[1]; });
    var lab = function (s) { return String(s || '').replace(/^[^\s가-힣A-Za-z0-9]+\s*/, ''); };
    var wide0 = hot.length && (/현장 전체/.test(hot[0][0]) || hot[0][3] === '현장');   // (22f 모양) 현장 전체 숫자가 맨 위면 '경비 팀'이라 적지 않음
    h += hot.length ? top({ t: lab(hot[0][0]).replace(/ · 현장 전체$/, '') + ' ' + hot[0][1] + '건', s: (wide0 ? (/민원/.test(hot[0][0]) ? '현장 전체 · 맡을 사람을 정해요' : '현장 전체') : /비상/.test(hot[0][0]) && !S.all ? '현장 비상' : hot[0][3] + ' 팀') + (hot.length > 1 ? ' · 그 밖에 ' + (hot.length - 1) + '가지' : ''), tg: tag(/비상/.test(hot[0][0]) ? '비상' : wide0 ? '현장' : TC || S.all ? hot[0][3] : '현장', /비상/.test(hot[0][0]) ? 'r' : 'a'), go: tGo(hot[0][2]) }) : top(null);
    var SITE = [];
    //  팀마다 카드: 숫자 · 팀 일지 · 바로 하기
    S.cats.forEach(function (c) {
      var U = P[c]; if (!U) return;
      var st = []; try { st = U.st(k).filter(function (t) { return t[1] !== undefined; }); } catch (e) {}
      h += '<div class="hm-gh">' + esc(c) + ' 팀</div>';
      //  (22f 마지막 확인 1) 팀장 화면: 팀 숫자 중 0 아닌 것만 + 비상은 있을 때만. 현장 전체 칸은 소장 화면에만(위 '팀장은 자기 팀 것만'과 맞춤)
      var tn = tnum(c), em = st.filter(function (t) { return /비상/.test(t[0]) && +t[1] > 0; }), numB = function (t, hot) { var n = +t[1] || 0; return '<button type="button" class="' + (n ? (hot ? 'hot' : '') : 'z') + '" data-r="' + act(tGo(t[2])) + '"><b>' + n + '</b>' + esc(lab(t[0])) + '</button>'; };
      if (S.all) {   // (22f 작은 것 3) 소장 화면: 팀 칸엔 그 팀 숫자만(0은 숨김), 현장 숫자는 아래 '현장 전체' 칸에 한 번만
        var tz = (tn || []).filter(function (t) { return t[1] > 0; });
        h += tz.length ? '<div class="hm-num" role="group" aria-label="' + esc(c) + ' 팀 숫자">' + tz.map(function (t) { return numB(t, false); }).join('') + '</div>' : '<div class="hm-box"><div class="hm-emp">' + (tn ? esc(c) + ' 팀에 지금 기다리는 일이 없어요.' : '팀별 숫자를 불러오지 못했어요.') + '</div></div>';
        st.forEach(function (t) { if (+t[1] > 0 && !SITE.some(function (y) { return y[0] === t[0]; })) SITE.push(t); });
      } else {
        var shown = em.map(function (t) { return numB(t, true); }).concat((tn || []).filter(function (t) { return t[1] > 0; }).map(function (t) { return numB(t, false); }));
        if (shown.length) h += '<div class="hm-num" role="group" aria-label="' + esc(c) + ' 팀 숫자">' + shown.join('') + '</div>';
        else h += '<div class="hm-box"><div class="hm-emp">' + (tn ? esc(c) + ' 팀에 지금 기다리는 일이 없어요.' : '팀별 숫자를 불러오지 못했어요. 비상이 생기면 여기에 떠요.') + '</div></div>';
      }
      var J = jnRows(c, re); if (J.length) h += '<div class="hm-box">' + J.join('') + '</div>';
      var Q = U.items.map(function (id) { var x = favFn(id); return x ? [id, x] : null; }).filter(Boolean).slice(0, 6);
      if (Q.length) h += '<div class="hm-chips">' + Q.map(function (q) { return '<button type="button" data-r="' + act(tGo(q[1][2])) + '">' + esc(q[1][1]) + '</button>'; }).join('') + '</div>';
    });
    if (S.all && SITE.length) h += '<div class="hm-gh">현장 전체</div><div class="hm-num" role="group" aria-label="현장 전체 숫자">' + SITE.slice(0, 6).map(function (t) { return '<button type="button" class="' + (/비상/.test(t[0]) ? 'hot' : '') + '" data-r="' + act(tGo(t[2])) + '"><b>' + (+t[1]) + '</b>' + esc(lab(t[0])) + '</button>'; }).join('') + '</div>';
    //  위임받은 일(H173 '지정한 일 하달받은 사람') — 그 일만
    if (!S.all && S.areas.length) {
      h += '<div class="hm-gh">맡은 일</div><div class="hm-box">' + S.areas.map(function (a) { var x = favFn(DLGO[a] || ''); return row(a, x ? x[1] + '에서 해요' : '조직 설정에서 해요', tag('위임', 'n'), tGo(function () { if (x) x[2](); else { var o = favFn('org'); if (o) o[2](); } }), '열기'); }).join('') + '</div>';
    }
    if (!S.cats.length && !S.areas.length) h += '<div class="hm-box"><div class="hm-emp">맡은 팀이나 맡은 일이 아직 없어요. 책임자가 조직 설정에서 정해요.</div></div>';
    h += '<p class="hm-mu">' + (S.all ? '팀원 넣고 빼기와 결제는 팀을 만든 사람(소유자)만 해요.' : '맡은 팀 · 맡은 일만 보여요. 결제와 팀원 넣고 빼기는 팀을 만든 사람(소유자)만 해요.') + '</p>';
    return h;
  }
  var SIG = '', BOX = null;
  function sig(m) {
    var N = nums(), q = null; try { q = W.__CDP && W.__CDP.wq ? W.__CDP.wq() : null; } catch (e) {}
    return [m, today(), JSON.stringify(q), JSON.stringify(Object.keys(N).map(function (k) { return k + N[k].n; })), vLG().map(function (x) { return x.n + x.left; }).join(), vPM().length, vPD().length, vCW().map(function (x) { return x.st; }).join(), vCAL().length, vMM().length, tour(), ssG('sl:hmseg'), ssG('sl:hmsga'), ssG('sl:hmsgh'), !!lsG(NK), String(lsG('sl:hmnwo')), ssG('sl:hmnw'), (lsG(RK) || []).slice(0, 4).join(), !!D.getElementById('cd-lawdocs'), Object.keys(vAFV()).length, vAF().join(), bands().map(function (x) { return x.t; }).join()].join('|');
  }
  function ensure() {
    if (TEAM) return;
    var on = homeOn();
    D.documentElement.classList.toggle('hm-on', on);
    if (!on) return;
    css();
    var hm = D.getElementById('p-home'), m = mode();
    BOX = D.getElementById('hm');
    if (!BOX) { BOX = D.createElement('section'); BOX.id = 'hm'; BOX.addEventListener('click', onClick); }
    if (BOX.parentNode !== hm || hm.firstChild !== BOX) hm.insertBefore(BOX, hm.firstChild);
    var s = sig(m); if (s === SIG) return; SIG = s;
    ACT = [];
    var fo = D.activeElement && BOX.contains(D.activeElement) ? D.activeElement.getAttribute('data-seg') || D.activeElement.getAttribute('data-sga') || D.activeElement.getAttribute('data-sgh') : null;
    BOX.setAttribute('aria-label', m === 'adm' ? '관리자 홈' : m === 'hq' ? '본사 홈' : '개인 홈');
    BOX.setAttribute('data-m', m);
    BOX.innerHTML = m === 'adm' ? drawAdm() : m === 'hq' ? drawHq() : drawPer();
    if (fo) { var f = BOX.querySelector('[data-seg="' + fo + '"],[data-sga="' + fo + '"],[data-sgh="' + fo + '"]'); if (f) try { f.focus(); } catch (e) {} }
  }
  function onClick(e) {
    var t = e.target && e.target.closest ? e.target.closest('button,a') : null; if (!t || !BOX.contains(t)) return;
    if (t.hasAttribute('data-soon')) { e.preventDefault(); soon(); return; }
    if (t.hasAttribute('data-fa')) { HM.fa('', '', t.classList.contains('hm-sb')); return; }
    if (t.hasAttribute('data-sv')) { var b = D.getElementById('cd-wqn'); if (b) b.click(); var q = D.getElementById('cd-wq'); if (q) q.scrollIntoView({ block: 'center' }); return; }
    if (t.hasAttribute('data-nw')) { ssS('sl:hmnw', 1); SIG = ''; ensure(); return; }
    if (t.hasAttribute('data-nk')) { lsS(NK, 1); SIG = ''; ensure(); return; }
    if (t.hasAttribute('data-seg')) { ssS('sl:hmseg', t.getAttribute('data-seg')); ensure(); return; }
    if (t.hasAttribute('data-sga')) { ssS('sl:hmsga', t.getAttribute('data-sga')); ensure(); return; }
    if (t.hasAttribute('data-sgh')) { ssS('sl:hmsgh', t.getAttribute('data-sgh')); ensure(); return; }
    var r = t.getAttribute('data-r'); if (r == null) return; var f = ACT[+r]; if (typeof f !== 'function') return;
    var lab = t.querySelector('.hm-rt,span'); try { if (lab && !t.closest('.hm-top')) { var nm = (lab.textContent || '').trim(); if (catalog().some(function (x) { return x.lab === nm; })) rcPush(nm); } } catch (x) {}
    try { f(); } catch (x) {}
  }
  if (!TEAM) {
    var tick = function () { try { ensure(); } catch (e) {} };
    setInterval(tick, 700);
    W.addEventListener('sl-wq', function () { SIG = ''; tick(); });
    //  누른 뒤 바로(0.7초 기다리지 않고) 맞는 홈으로 · 다른 묶음이 홈 맨 위에 무엇을 끼워 넣어도 새 홈이 맨 위
    D.addEventListener('click', function () { setTimeout(tick, 0); setTimeout(tick, 160); }, true);
    var moOn = function () { var h = D.getElementById('p-home'); if (!h || h.__hmmo || typeof MutationObserver !== 'function') return; h.__hmmo = 1; new MutationObserver(function () { var b = D.getElementById('hm'); if (b && h.firstElementChild !== b && D.documentElement.classList.contains('hm-on')) h.insertBefore(b, h.firstChild); }).observe(h, { childList: true }); };
    setTimeout(moOn, 0); setTimeout(moOn, 1500);
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else setTimeout(tick, 0);
  }
})();
