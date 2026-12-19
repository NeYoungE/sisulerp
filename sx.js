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
  // v12.67 폰 안 모드에서 뜻이 없는 카드·단추: 관리 화면 주소(앱스 스크립트 배포 주소)·회사 PC 업로드·이 기기 연결(주소+열쇠) · 아침 메일(메일을 못 보냄)·오늘 브리핑(회사 PC 가 만드는 파일)
  var LOCAL_OFF = /^(관리 화면 주소 바꾸기|회사 PC 연결|이 기기 연결)/;
  // (O98) 새 구조(구글 로그인 새 구조 화면 — window.__CDP)에서 옛 구조 카드·글: 회사 PC 연결 카드 숨김 · [아침 메일 지금 받기] 숨김 · 업무 메모 설명의 '개인 링크(구글 계정 없어도 됨)' 문장 바꿈
  //   (알림 방법 설명의 '메일'은 새 구조 화면에서 고침). 예전 구조·폰 안 모드는 그대로
  function cdp() { try { return !!W.__CDP; } catch (e) { return false; } }
  var CDP_OFF = /^(회사 PC 연결|내 폰 옮기기)/,   // 새 구조: 새 폰은 구글로 다시 들어오면 됨 — [QR·링크 보기]는 '아직 준비 중'이라 카드 숨김('만들 것')
      CDP_OLD = '사람마다 개인 링크(구글 계정 없어도 됨), 나간 사람은 추방.', CDP_NEW = '같이 쓰는 사람은 자기 구글 계정으로 들어와요.';
  function cdpText(x) { [].forEach.call(x.querySelectorAll('.mt'), function (m) { if (!m.children.length && m.textContent.indexOf(CDP_OLD) >= 0) m.textContent = m.textContent.split(CDP_OLD).join(CDP_NEW); }); }
  // 처음에 보이는 핵심 카드 (제목 앞부분). 나머지는 '더 보기' 뒤로
  var CORE = TEAM ? /^(구독과 내 자료|이 자료는 이 폰에만|현장 유형|기능 켜기|전체 백업|앱 푸시|다른 설정|이 기기 연결|내 폰 옮기기|한 달 반복 업무)/
    : /^(구독과 내 자료|이 자료는 이 폰에만|업무 메모|업무공유|회사 PC 연결|아침 메일|개발자에게 문의|이 기기 연결|내 폰 옮기기|한 달 반복 업무)/;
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
  function run() {
    var sec = D.getElementById(SEC); if (!sec || busy) return; busy = true;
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
    c.querySelector('button').onclick = function () { try { if (typeof W.openTeamGo === 'function') return W.openTeamGo('set'); W.openTeam(); } catch (e) { toast('팀 화면을 열지 못했어요'); } };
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
  W.__SX = { run: run, open: function (v) { OPEN = v !== false; run(); }, move: moveOpen };
  // v12.62 구독 안내 · 폰 안으로 내려받기 · 무료 공공정보 칸 (sub.js)
  if (SL.F && SL.F.sub && !W.__SUB) { var sbs = D.createElement('script'); sbs.src = SL.F.sub; sbs.async = true; (D.head || D.documentElement).appendChild(sbs); }
  var t = null, obs = function () { clearTimeout(t); t = setTimeout(run, 60); };
  function hook() { var sec = D.getElementById(SEC); if (!sec) return false; try { new MutationObserver(function (ms) { if (!busy) obs(); }).observe(sec, { childList: true, subtree: true }); } catch (e) {} run(); return true; }
  if (!hook()) D.addEventListener('DOMContentLoaded', function () { hook() || setTimeout(hook, 800); });
})();
