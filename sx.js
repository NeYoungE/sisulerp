





(function () {
  'use strict';
  var W = window, D = document, SL = W.__SL || {}, ME = SL.me ? SL.me() : null;
  if (!ME || (ME.m !== 'team' && ME.m !== 'admin')) return;
  var TEAM = ME.m === 'team', SEC = TEAM ? 'p-set' : 'p-ctl', LOCAL = !!ME.lc;

  var LOCAL_OFF = /^(관리 화면 주소 바꾸기|회사 PC 연결|이 기기 연결)/;


  function cdp() { try { return !!W.__CDP; } catch (e) { return false; } }
  var CDP_OFF = /^(회사 PC 연결|내 폰 옮기기)/,
      CDP_OLD = '사람마다 개인 링크(구글 계정 없어도 됨), 나간 사람은 추방.', CDP_NEW = '같이 쓰는 사람은 자기 구글 계정으로 들어와요.';
  function cdpText(x) { [].forEach.call(x.querySelectorAll('.mt'), function (m) { if (!m.children.length && m.textContent.indexOf(CDP_OLD) >= 0) m.textContent = m.textContent.split(CDP_OLD).join(CDP_NEW); }); }


  var CORE = TEAM ? /^(세팅 불러오기|서류 칸 고치기|도움말|구독과 내 자료|이 자료는 이 폰에만|현장 유형|기능 켜기|전체 백업|앱 푸시|다른 설정|이 기기 연결|내 폰 옮기기|한 달 반복 업무)/
    : /^(세팅 불러오기|서류 칸 고치기|도움말|구독과 내 자료|이 자료는 이 폰에만|업무 메모|업무공유|회사 PC 연결|아침 메일|개발자에게 문의|이 기기 연결|내 폰 옮기기|한 달 반복 업무)/;



  var SC_APP = /^(도움말|앱을 열면|기능별 사용|개발자에게|만든 사람|이 기기 연결|내 폰 옮기기|앱 정보|바로가기|앱 푸시|구독과 내 자료|이 자료는 이 폰에만)/,
      SC_ADM = /^(서류 칸 고치기|외부 업체|현장 맞춤|기능 켜기|현장 설정|현장 유형|세대 표기|저장공간|근처 업체|관리실 톡창|설정 백업|전체 백업|다른 설정|세팅 불러오기)/,
      SC_LAB = { app: '앱 전체', per: '개인', team: '팀', adm: '관리자', all: '전체' },
      SC_TXT = { app: '첫 화면·이 기기·도움말·구독처럼 앱 전체에 쓰는 것만 모았어요.', per: '내 기록·알림·연결처럼 나한테만 쓰는 것이에요.', team: '팀에서 같이 쓰는 것 중 내가 고르는 것이에요.', adm: '서류·현장·기능 켜기처럼 관리하는 사람이 정하는 것이에요.', all: '모든 설정이에요.' },
      SCOPE = 'all', SC_AT = 0, SC_MY = false, SC_PEND = '', SC_WASV = false, SC_HID = 0, SCK = 'sl:setsc';
  try { var sc0 = JSON.parse(W.sessionStorage.getItem(SCK) || 'null'); W.sessionStorage.removeItem(SCK); if (sc0 && Date.now() - (+sc0.t || 0) < 30000 && SC_LAB[sc0.sc]) SC_PEND = sc0.sc; } catch (e) {}
  function scAdmOk() { try { return canAdm() || tadmOk(); } catch (e) { return false; } }
  function scKey(x) { var b = x.querySelector('summary b,summary,b,strong'), t = (b ? b.textContent : '') || ''; t = t.replace(/^[^가-힣A-Za-z0-9]+/, '').trim(); if (!t) t = String(x.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40); return t; }
  function scOf(x) {
    var k = scKey(x), own = TEAM ? 'team' : 'per';
    var c = SC_APP.test(k) ? 'app' : SC_ADM.test(k) ? 'adm' : own;
    if (c === 'adm' && !scAdmOk()) c = own;
    return c;
  }
  function scKids(sec) { return [].slice.call(sec.children).filter(function (x) { return x.tagName !== 'H2' && x.tagName !== 'STYLE' && x.tagName !== 'SCRIPT' && !x.classList.contains('sx-tg') && !x.classList.contains('sx-scb') && x.id !== 'hold'; }); }
  function scApply(sec) {
    var have = {};
    scKids(sec).forEach(function (x) {
      if (x.id === 'set-box') {
        var any = false;
        [].forEach.call(x.children, function (y) { if (!y.classList.contains('it')) return; var c = scOf(y); if (!y.classList.contains('sx-h')) have[c] = 1; var off = SCOPE !== 'all' && c !== SCOPE; y.classList.toggle('sx-so', off); if (!off) any = true; });
        x.classList.toggle('sx-so', SCOPE !== 'all' && !any); return;
      }
      var c = scOf(x); if (!x.classList.contains('sx-h') && !x.classList.contains('hide')) have[c] = 1;
      x.classList.toggle('sx-so', SCOPE !== 'all' && c !== SCOPE);
    });
    var bar = sec.querySelector(':scope > .sx-scb');
    if (!bar) {
      bar = D.createElement('div'); bar.className = 'card sx-scb';
      bar.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button[data-sc]'); if (!b) return; scSet(b.getAttribute('data-sc')); run(); try { sideSoon(); } catch (e2) {} });
    }

    var f0 = sec.firstElementChild, want = f0 && f0.tagName === 'H2' && f0 !== bar ? f0.nextElementSibling : f0;
    if (want !== bar) sec.insertBefore(bar, f0 && f0.tagName === 'H2' ? f0.nextSibling : f0);
    var keys = ['app', 'per', 'team', 'adm'].filter(function (k) { return have[k]; }).concat(['all']);
    var sig = SCOPE + '|' + keys.join(',');
    if (bar.getAttribute('data-sig') !== sig) {
      bar.setAttribute('data-sig', sig);
      bar.innerHTML = '<b>' + esc(SC_LAB[SCOPE] === '전체' ? '설정 전체' : SC_LAB[SCOPE] + ' 설정') + '</b><div class="mt">' + esc(SC_TXT[SCOPE]) + '</div><div class="sx-scc" role="group" aria-label="설정 묶음">' +
        keys.map(function (k) { return '<button type="button" data-sc="' + k + '"' + (k === SCOPE ? ' aria-pressed="true" class="on" style="background:var(--pri,#0F766E);border-color:var(--pri,#0F766E);color:#fff"' : ' aria-pressed="false"') + '>' + esc(SC_LAB[k]) + '</button>'; }).join('') + '</div>';
    }
  }
  function scSet(sc) { SCOPE = SC_LAB[sc] ? sc : 'all'; SC_AT = Date.now(); }

  function scWrap() {
    ['tab', 'show'].forEach(function (f) {
      var o = W[f]; if (typeof o !== 'function' || o.__sxsc) return;
      var w = function (k) { var b4 = SCOPE; if ((f === 'tab' && k === 'set') || (f === 'show' && k === 'ctl')) { if (SC_PEND) { scSet(SC_PEND); SC_PEND = ''; } else if (!SC_MY) scSet('all'); } var r = o.apply(this, arguments); if (b4 !== SCOPE) setTimeout(function () { run(); try { sideSoon(); } catch (e) {} }, 0); return r; };
      w.__sxsc = 1; W[f] = w;
    });
  }
  function scTick() {
    scWrap();
    var v = false; try { v = setOn(); } catch (e) {}
    if (!v && SC_WASV) SC_HID = Date.now();
    if (v && !SC_WASV) { if (SC_PEND) { scSet(SC_PEND); SC_PEND = ''; run(); } else if (SC_AT <= SC_HID && SCOPE !== 'all') { scSet('all'); run(); try { sideSoon(); } catch (e) {} } }
    SC_WASV = v;
  }
  function setGoSc(sc) {
    scSet(sc);
    var other = (TEAM && sc === 'per') || (!TEAM && sc === 'team');
    if (other) { try { W.sessionStorage.setItem(SCK, JSON.stringify({ sc: sc, t: Date.now() })); } catch (e) {} if (TEAM) goAdm('ctl'); else goTeam('set'); return; }
    SC_MY = true; try { if (TEAM) goSet(); else if (typeof W.show === 'function') W.show('ctl'); } finally { SC_MY = false; }
    run(); try { sideSoon(); } catch (e) {}
    try { var sec = D.getElementById(SEC); if (sec && sec.scrollIntoView) sec.scrollIntoView({ block: 'start' }); } catch (e) {}
  }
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

  css.textContent += '.avw button.hb[onclick^="aHelp"]{display:none!important}#cd-ahelp{display:none!important}';
  css.textContent += '.sx-so{display:none!important}.sx-scc{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.sx-scc button,#p-ctl .sx-scc button,#p-set .sx-scc button{flex:0 0 auto;width:auto;min-height:40px;margin:0;padding:0 14px;border-radius:999px;border:1px solid var(--g-300,#d1d5db);background:transparent;color:inherit;font:600 14px/1 inherit;cursor:pointer}.sx-scc button.on,#p-ctl .sx-scc button.on,#p-set .sx-scc button.on{background:var(--pri,#0F766E);border-color:var(--pri,#0F766E);color:#fff}';
  D.head.appendChild(css);
  function title(el) {
    var b = el.querySelector('summary b,summary,b,strong'); if (!b) return '';
    return (b.textContent || '').replace(/^[^가-힣A-Za-z0-9]+/, '').trim();
  }
  function blocks(sec) {
    var L = [].slice.call(sec.children).filter(function (x) { return !x.classList.contains('sx-tg') && !x.classList.contains('sx-scb') && !x.classList.contains('sb-about') && x.tagName !== 'H2' && x.id !== 'hold' && x.id !== 'set-box' && !x.querySelector('h2') && title(x); });
    var box = D.getElementById('set-box'); if (TEAM && box && sec.contains(box)) L = L.concat([].slice.call(box.children).filter(function (x) { return x.classList.contains('it') && title(x); }));
    return L;
  }
  var OPEN = false, busy = false;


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
        if (!TEAM && /^기능 켜기·끄기$/.test(t) && x.tagName === 'DETAILS') { x.classList.add('sx-h'); return; }
        if (LOCAL && LOCAL_OFF.test(t)) { x.classList.add('sx-h'); return; }
        if (cdp()) { if (CDP_OFF.test(t)) { x.classList.add('sx-h'); return; } cdpText(x); }
        if (CORE.test(t)) x.classList.remove('sx-x'); else { x.classList.add('sx-x'); n++; }
        if (TEAM && /^기능 켜기·끄기/.test(t)) addMods(x);
      });
      try { scApply(sec); } catch (e) {}
      var tg = sec.querySelector(':scope > .sx-tg');
      if (!tg) { tg = D.createElement('div'); tg.className = 'card sx-tg'; tg.innerHTML = '<button type="button" class="m"></button><div class="mt"></div>'; tg.querySelector('button').onclick = function () { OPEN = !OPEN; run(); if (OPEN) try { tg.previousElementSibling && tg.scrollIntoView({ block: 'end' }); } catch (e) {} }; }
      if (sec.lastElementChild !== tg) sec.appendChild(tg);
      if (LOCAL) [].forEach.call(sec.querySelectorAll('button[onclick="morning()"],button[onclick="brief()"]'), function (b) { b.classList.add('sx-h'); });
      else if (cdp()) [].forEach.call(sec.querySelectorAll('button[onclick="morning()"]'), function (b) { b.classList.add('sx-h'); });

      sec.classList.remove('sx-on'); var vis = [].slice.call(sec.querySelectorAll('.sx-x')).filter(function (x) { return W.getComputedStyle(x).display !== 'none'; }); n = vis.length;
      var names = vis.map(title).filter(Boolean).slice(0, 4);
      var op = OPEN || n <= 1 || SCOPE !== 'all';
      sec.classList.toggle('sx-on', !op);
      var bt = tg.querySelector('button'), lb = op ? '간단히 보기' : '더 보기 · 고급 설정 ' + n + '개';
      if (bt.textContent !== lb) bt.textContent = lb;
      var mt = tg.querySelector('.mt'), ms = op ? '' : names.join(' · ') + (n > names.length ? ' 등' : '') + ' 설정이 여기 있어요. 바꾼 값은 그대로 남아 있어요.';
      if (mt.textContent !== ms) mt.textContent = ms;
      tg.style.display = n > 1 && SCOPE === 'all' ? '' : 'none';
    } finally { busy = false; }
  }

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
    c.querySelector('button').onclick = function () { var w = D.getElementById('cd-set-w'); if (w && w.offsetParent !== null) { var p = w.parentNode; while (p && p !== D.body) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentNode; } try { w.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {} return; }    try { if (typeof W.openTeamGo === 'function') return W.openTeamGo('set'); W.openTeam(); } catch (e) { toast('팀 화면을 열지 못했어요'); } };
    var ref = sec.querySelector(':scope > .sx-tg'); sec.insertBefore(c, ref || null);
  }

  function addMcal(sec) {
    if (sec.querySelector('.sx-mc') || typeof W.mcOpen !== 'function') return;
    var c = D.createElement('div'); c.className = 'card sx-mc';
    c.innerHTML = '<b>한 달 반복 업무 (달력 묶음)</b><div class="mt" style="margin:4px 0 8px">매달 정해진 날 하는 일(검침, 지출결의, 월간 보고 같은 것)을 한 번에 넣어요. 날짜는 바꾸고 필요 없는 건 끌 수 있어요.</div><div class="bt"><button type="button" class="m">달력 묶음 열기</button></div>';
    c.querySelector('button').onclick = function () { W.mcOpen(); };
    var ref = sec.querySelector(':scope > .sx-tg'); sec.insertBefore(c, ref || null);
  }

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



  var HOMEU = location.hostname === 'appassets.androidplatform.net' ? 'https://aisc.company/?home=1' : location.pathname + '?home=1';
  function goHomeApp() { try { ssS('sl:sxhm', null); } catch (e) {} try { if (TEAM && typeof W.tab === 'function') { try { W.TABH = []; } catch (e) {} W.tab('home'); } else if (typeof W.show === 'function') W.show('home'); W.scrollTo(0, 0); } catch (e) {} }
  function goSet() { try { if (D.getElementById('p-set') && typeof W.tab === 'function') W.tab('set'); else if (typeof W.show === 'function') W.show('ctl'); } catch (e) {} }
  var BR_CSS = 'header .ti .sx-aisc{display:block;font-size:10px;line-height:11px;font-weight:600;letter-spacing:.2px;color:var(--mu,#6B7280)!important;text-decoration:none;margin:-2px 0 1px;white-space:nowrap}' +
    'header .ti b.sx-ht{cursor:pointer}' +
    'html.wide header .ti .sx-aisc{display:none}';

  function brand() {
    var ti = D.querySelector('header .ti'), b = ti && ti.querySelector('b'); if (!b) return false;
    if (!D.getElementById('sx-br-css')) { var st = D.createElement('style'); st.id = 'sx-br-css'; st.textContent = BR_CSS; (D.head || D.documentElement).appendChild(st); }
    if (!ti.querySelector('.sx-aisc')) { var a = D.createElement('a'); a.className = 'sx-aisc'; a.href = HOMEU; a.textContent = 'AISC.company'; a.setAttribute('aria-label', 'AISC.company 메인 화면으로'); ti.insertBefore(a, ti.firstChild); }
    if (!b.classList.contains('sx-ht')) { b.classList.add('sx-ht'); b.setAttribute('role', 'link'); b.setAttribute('title', '홈으로'); b.addEventListener('click', goHomeApp); }
    return true;
  }

  function admBack() {
    if (TEAM || typeof W.facBack !== 'function') return;
    var h = D.getElementById('p-home'); if (!h || !h.parentNode) return;
    var bb = D.getElementById('backbar');
    if (!bb) { bb = D.createElement('div'); bb.id = 'backbar'; bb.className = 'sx-bb'; bb.innerHTML = '<button type="button">← 뒤로</button>'; bb.querySelector('button').onclick = function () { try { W.facBack(); } catch (e) {} }; h.parentNode.insertBefore(bb, h); }
    if (!bb.classList.contains('sx-bb')) return;
    var cur = D.querySelector('main > section:not(.hide)'); bb.style.display = cur && cur.id !== 'p-home' ? 'flex' : 'none';
    sideSoon();
  }
  function navBoot() {
    var n = 0, tick = function () { var ok = brand(); admBack(); try { titleFix(); } catch (e) {} if (ok) { if (!TEAM) { try { var ps = [].slice.call(D.querySelectorAll('main > section')); if (W.MutationObserver) { var mo = new MutationObserver(admBack); ps.forEach(function (p) { mo.observe(p, { attributes: true, attributeFilter: ['class'] }); }); } } catch (e) {} } try { var hd = D.querySelector('header'); if (hd && W.MutationObserver) new MutationObserver(function () { brand(); }).observe(hd, { childList: true, subtree: true }); } catch (e) {} return; } if (++n < 40) setTimeout(tick, 250); };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else tick();
  }
  try { navBoot(); } catch (e) {}




  var APPH = location.hostname === 'appassets.androidplatform.net', LBASE = APPH ? 'https://aisc.company' : '';


  var YES24 = 'https://m.yes24.com/goods/detail/205911930';
  var MORE = [

    ['fac', '법정 서류', 'file', [['법정 서류 받기', LBASE + '/docs/'], ['법정 점검 한눈 달력', LBASE + '/lp/law-calendar.html'], ['소방 자체점검 도우미', LBASE + '/lp/fire-selfcheck.html'], ['선임·점검 기한 안내', LBASE + '/guide/']]],
    ['lpf', '업무 양식', 'tool', [['업무일지 양식', LBASE + '/lp/work-log.html'], ['순찰·일일 점검표', LBASE + '/lp/patrol-check.html'], ['민원·하자 접수 대장', LBASE + '/lp/complaint-log.html'], ['교대 인수인계서', LBASE + '/lp/handover.html']]],
    ['calc', '실무 계산기', 'calc', [['전압강하 계산기', LBASE + '/calc/voltage-drop/'], ['차단기 용량 계산기', LBASE + '/calc/breaker/'], ['계산기 모두 보기', LBASE + '/calc/']]],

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

  function tabI(lab) { try { if (typeof W.uiIcon === 'function') return String(W.uiIcon(lab, 20)).replace('<svg ', '<svg aria-hidden="true" '); } catch (e) {} return svgI('dot'); }
  function ssG(k) { try { var v = W.sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function ssS(k, v) { try { if (v == null) W.sessionStorage.removeItem(k); else W.sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function tourNow() { try { return !!(W.sessionStorage.getItem('sl:look') || W.sessionStorage.getItem('sl:cdtour')); } catch (e) { return false; } }
  function demoBtn(c) { var b = D.getElementById('sl-demo'); return b ? b.querySelector('button.' + c) : null; }
  function who() { try { var c = W.__CDP; return c && typeof c.who === 'function' ? c.who() || null : null; } catch (e) { return null; } }

  function loginSt() { if (tourNow()) return 'tour'; var o = who(); if (!o) return ''; return o.login ? 'in' : 'out'; }
  function canAdm() {
    if (!TEAM) return true;
    if (tourNow()) return !!demoBtn('v');
    try { var o = W.__CDP && typeof W.__CDP.other === 'function' ? W.__CDP.other() : null; if (o && o.m === 'admin') return true; } catch (e) {}
    return typeof W.uniHome === 'function' && !!D.getElementById('uni-own');
  }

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




  var LASTK = 'ux:last:' + String(location.search || '').replace(/[^\w]/g, '').slice(-24), GO_AT = 0;
  function goSeed() {
    var g = ssG(GOK); if (!g || Date.now() - (+g.t || 0) > 30000 || g.s !== (TEAM ? 'team' : 'admin')) return;
    var p = String(g.p || ''); if (!/^[a-z0-9]{2,12}$/.test(p)) return;
    if (tourNow()) return;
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


  var TELK = 'sl:sxtel', TELGO = 'sl:sxtelgo';
  function telVis() {
    var f = typeof W.telOpen === 'function';
    if (f) { try { W.sessionStorage.setItem(TELK, '1'); } catch (e) {} }
    if (TEAM) return f;

    try { return W.sessionStorage.getItem(TELK) !== '0'; } catch (e) { return true; }
  }
  function telGo() {
    if (TEAM) { if (typeof W.telOpen === 'function') try { W.telOpen(); } catch (e) {} return; }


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
  function doLogout() { try { var c = W.__CDP; if (c && typeof c.out === 'function') c.out(); } catch (e) {} }
  function hmGo() {
    try { newsClose(); pgClose(1); sheetClose(); } catch (e) {}
    try { var hmm = !TEAM && W.__HM && typeof W.__HM.mode === 'function' ? W.__HM.mode() : ''; if (hmm && W.__HM.go(hmm)) { sideSoon(); return; } } catch (e) {}
    ssS(HMK, null); try { scOff(); } catch (e) {}
    if (TEAM && typeof W.tab === 'function') { W.tab('home'); try { if (typeof W.favDraw === 'function') W.favDraw(); } catch (e) {} }
    else if (typeof W.show === 'function') W.show('home');
    try { W.scrollTo(0, 0); } catch (e) {} sideSoon();
  }

  var mask = function (m) { m = String(m || ''); var x = /^([^@]+)(@.*)$/.exec(m); if (!x) return m; var l = x[1], n = l.length; return (n >= 6 ? l.slice(0, 2) + new Array(n - 4).join('*') + l.slice(-3) : l.slice(0, 1) + new Array(n).join('*')) + x[2]; };

  var HB_CSS = 'header .sx-hb{display:inline-flex!important;align-items:center;justify-content:center;gap:4px;flex:0 0 auto;min-width:44px;height:44px;padding:0 8px;box-sizing:border-box;white-space:nowrap}' +
    'header .sx-hb .sx-hl{display:none}header .sx-hb[hidden]{display:none!important}header.sx-hsw-on #uni-own{display:none!important}' +
    'header .ti{min-width:0;flex:1 1 auto}header .ti>b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}' +
    '#sx-side{display:none}' +

    'header>.tabs #t-mem{display:none!important}' +
    '.sx-dot{display:inline-block;flex:none;width:8px;height:8px;border-radius:50%;background:var(--c-danger,#B91C1C);margin-left:6px}' +

    '.ph-ov{justify-content:center}@media (min-width:900px){.ph-ov>.ph-bx{max-width:760px}}header .ib[data-ui2]{display:inline-flex;align-items:center;justify-content:center}' +
    '@media (max-width:1023.98px){html.sxph header .ib[aria-label="설정"],html.sxph header .ib[aria-label="시설톡"],html.sxph header .ib[aria-label="업무공유"],html.sxph header .ib[onclick="openTeam()"]{display:none!important}' +
    'html.sxph header .ib{min-width:44px;min-height:44px}html.sxph header .ti{white-space:nowrap;overflow:hidden}html.sxph header .ti>b{display:block}html.sxph header .ti small{white-space:nowrap}' +

    'html.sxph header .ti{display:block!important;text-overflow:ellipsis;flex:1 1 auto;min-width:0}' +
    'html.sxph header #cd-mode{margin:0 4px!important;padding:0 5px!important;font-size:10.5px!important;line-height:14px!important}' +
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

    var rc = D.getElementById('sx-hrc') || hbMake('sx-hrc'); if (rf.nextSibling !== rc) rf.parentNode.insertBefore(rc, rf.nextSibling);
    hbSet(rc, 'pen', '기록', recGo); rc.hidden = true;
    var ca = canAdm();
    hbSet(sw, 'adm', '홈', hmGo); sw.hidden = false; hdr.classList.remove('sx-hsw-on');
    try { var ck = D.getElementById('clock'), sy = D.getElementById('sync'), tt = [(ck && ck.textContent || '').trim(), (sy && sy.textContent || '').trim()].filter(Boolean).join(' · '), t2 = '새로고침' + (tt ? ' (' + tt + ')' : ''); if (rf.title !== t2) rf.title = t2; } catch (e) {}
    var ls = loginSt(), fa = !!W.FacAndroid || APPH;
    lg.hidden = true; void ls; void fa;
    updMove();
    return true;
  }


  function updMove() {
    if (!updMove.o && D.body && W.MutationObserver) { updMove.o = 1; try { new MutationObserver(function () { var x = D.getElementById('ui-upd'); if (PH && x && x.parentNode === D.body) updMove(); }).observe(D.body, { childList: true }); } catch (e) {} }
    var u = D.getElementById('ui-upd'), ti = D.querySelector('header .ti'); if (!u) return;
    if (PH && ti) { if (u.parentNode !== ti) ti.appendChild(u); }
    else if (!PH && u.parentNode !== D.body && D.body) D.body.appendChild(u);
  }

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
      if (ok) { try { var hd = D.querySelector('header'); if (hd && W.MutationObserver) { var q = 0; new MutationObserver(function () { if (q) return; q = 1; setTimeout(function () { q = 0; hdBtns(); }, 60); }).observe(hd, { childList: true, subtree: true }); } } catch (e) {} setTimeout(hdBtns, 1500); setTimeout(hdBtns, 4000);
        if (!gone) { var g = 0, t2 = function () { if (!goApply() && ++g < 20) setTimeout(t2, 250); }; setTimeout(t2, 250); }
        try { telApply(); } catch (e) {} try { sideApply(); } catch (e) {}
        setTimeout(function () { uniFix(1); }, 3000); setTimeout(function () { uniFix(2); }, 7000); setTimeout(function () { uniFix(3); }, 10500);
        return; }
      if (++n < 40) setTimeout(tick, 250);
    };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else tick();
  }
  try { hbBoot(); } catch (e) {}






  var WIDE_ON = true;
  var WIDE_MQ = '(min-width:1024px)', WIDE_W = 224;
  var WIDE_CSS = '@media ' + WIDE_MQ + '{' +
    'html.wide body{padding-left:' + WIDE_W + 'px!important}' +
    'html.wide body main{max-width:1080px!important;padding:16px 28px!important}' +

    'html.wide body>nav,html.wide header>.tabs{display:none!important}' +
    'html.wide header{padding-bottom:10px!important}' +
    'html.wide #sx-side{display:block!important;position:fixed;top:0;bottom:0;left:0;width:' + WIDE_W + 'px;box-sizing:border-box;padding:0 10px 16px;overflow-y:auto;z-index:6;background:var(--card,#fff);border-right:1px solid var(--ln,#e5e7eb);font-family:inherit}' +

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
    'html.wide #sx-side .sx-mo .sx-r3{padding-left:54px;min-height:36px;font-size:13.5px}' +
    'html.wide #sx-side .sx-r.on{background:var(--c-pri-soft,rgba(15,118,110,.08))!important;color:var(--c-pri-tx,#0F766E)!important;font-weight:700}' +
    'html.wide #sx-side .sx-r:hover{background:rgba(100,116,139,.10)}' +
    'html.wide #sx-side .sx-r:focus-visible{outline:2px solid var(--c-pri,#0F766E)!important;outline-offset:-2px}' +
    'html.wide #sx-side .sx-sep{height:1px;margin:8px 6px;background:var(--ln,#e5e7eb)}' +

    'html.wide #sx-side .sx-gh{min-height:36px;margin-top:6px;padding:6px 12px;font-size:12.5px;line-height:18px;font-weight:800;letter-spacing:.3px;color:var(--mu,#6B7280)!important}' +
    'html.wide #sx-side .sx-gs .sx-r{padding-left:12px;font-size:15px}' +

    'html.wide #sx-side .sx-gh.sx-ghon{color:var(--c-pri-tx,#0F766E)!important}' +
    'html.wide #sx-side .sx-gs{margin:0 0 4px 16px;padding-left:4px;border-left:2px solid var(--ln,#e5e7eb)}html.wide #sx-side .sx-gs .sx-r{padding-left:8px}' +
    'html.wide #sx-side .sx-gs .sx-mo{margin:0 0 2px 22px;padding-left:4px;border-left:2px solid var(--ln,#e5e7eb)}html.wide #sx-side .sx-gs .sx-mo .sx-r3{padding-left:8px}' +
    'html.wide #sx-side .sx-r .sx-t{white-space:normal;text-overflow:clip;line-height:20px;word-break:keep-all}' +
    'html.wide #sx-side .sx-ac{display:flex;align-items:center;gap:8px;margin:0 0 6px;padding:6px 12px;font-size:12px;line-height:16px;color:var(--mu,#6B7280)}' +
    'html.wide #sx-side .sx-ac .sx-am{flex:1 1 auto;min-width:0;overflow-wrap:anywhere;white-space:normal;line-height:1.3}' +
    'html.wide #sx-side .sx-ac button{flex:none;min-height:32px;padding:0 10px;border:1px solid var(--ln,#d1d5db);border-radius:8px;background:none;font:inherit;font-size:12px;font-weight:600;color:var(--tx,#111827);cursor:pointer;width:auto;margin:0}' +
    'html.wide #sx-side .sx-ac button.p{border-color:var(--c-pri,#0F766E);color:var(--c-pri-tx,#0F766E);min-height:40px;width:100%;font-size:14px}' +

    'html.wide #adbar{left:' + WIDE_W + 'px!important;bottom:0!important}' +
    'html.wide .comp,html.wide #ux-bn,html.wide #sl-demo,html.wide .ux-bottom{left:' + WIDE_W + 'px!important}' +
    'html.wide #toast{left:' + (WIDE_W + 10) + 'px!important}' +
    'html.wide #cd-nc-t{left:' + (WIDE_W + 12) + 'px!important}' +
    'html.wide #ui-upd{top:calc(68px + env(safe-area-inset-top))!important}' +

    'html.wide #h-now,html.wide #h-pend,html.wide #h-cw{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));column-gap:12px;align-items:start}' +
    'html.wide body:not(.easy) #p-home .fvg{grid-template-columns:repeat(6,minmax(0,1fr))!important}' +
    '}';
  function wideMq() { try { return !!(W.matchMedia && W.matchMedia(WIDE_MQ).matches); } catch (e) { return false; } }
  function wideBar() { var n = D.querySelector('body > nav'); if (n && n.querySelector('a[data-p]')) return { el: n, adm: 1 }; var t = D.querySelector('header > .tabs'); return t ? { el: t, adm: 0 } : null; }

  function memOk(a) { return !a.classList.contains('hide') && !a.hasAttribute('data-look-off') && !a.hidden && !D.documentElement.classList.contains('lc-on'); }
  function vis(a) { try { return W.getComputedStyle(a).display !== 'none' && !a.hasAttribute('data-look-off') && !a.hidden; } catch (e) { return a.style.display !== 'none'; } }
  function labOf(a) { var c = a.cloneNode(true); [].forEach.call(c.querySelectorAll('b,i,svg,.ui2-icw'), function (x) { x.remove(); }); return (c.textContent || '').replace(/^[^가-힣A-Za-z0-9\[(（【「]+/, '').replace(/\s+/g, ' ').trim(); }

  var ADM_DEF = [['home', '오늘'], ['cal', '일정'], ['chk', '점검'], ['ven', '업체'], ['memo', '메모'], ['tool', '도구']];
  var TEAM_DEF = [['home', '홈'], ['talk', '공유'], ['cw', '민원'], ['cal', '일정'], ['hr', '근무']];

  function labFix(l) { l = String(l || ''); var c = l.indexOf(']'); if (c > 0 && l.lastIndexOf('[', c) < 0) l = '[' + l; c = l.indexOf(')'); if (c > 0 && l.lastIndexOf('(', c) < 0) l = '(' + l; return l; }

  function tLab(k, l) { return k === 'talk' ? '공유' : String(l || '').replace(/\s*\(\d+\)$/, ''); }
  function ssTabs(k, def) { var s = ssG(k); if (!Array.isArray(s) || !s.length) return def; var L = s.filter(function (x) { return Array.isArray(x) && x.length > 1; }).map(function (x) { return [x[0], k === 'sl:sxteam' ? tLab(x[0], labFix(x[1])) : labFix(x[1])]; }); return L.length ? L : def; }
  function admTabs() {
    var n = !TEAM && D.querySelector('body > nav'); if (!n) return { list: ssTabs('sl:sxadm', ADM_DEF), on: '' };
    var list = [], on = '';
    [].forEach.call(n.querySelectorAll('a[data-p]'), function (a) { var p = a.getAttribute('data-p'); if (!p || a.id === 'nav-team' || a.classList.contains('cd-wx') || !vis(a)) return; var l = labOf(a); if (!l) return; list.push([p, l]); if (a.classList.contains('on')) on = p; });
    if (list.length) ssS('sl:sxadm', list);
    return { list: list.length ? list : ADM_DEF, on: on };
  }

  function teamTabs() {
    var t = TEAM && D.querySelector('header > .tabs'); if (!t) return { list: ssTabs('sl:sxteam', TEAM_DEF), on: '' };
    var list = [], on = '';
    [].forEach.call(t.querySelectorAll('a[id^="t-"]'), function (a) { var k = a.id.slice(2); if (!/^[a-z]+$/.test(k) || k === 'set' || !(k === 'mem' ? memOk(a) : vis(a))) return; var l = tLab(k, labOf(a)); if (!l) return; list.push([k, l]); if (a.classList.contains('on')) on = k; });
    if (list.length) ssS('sl:sxteam', list);
    return { list: list.length ? list : TEAM_DEF, on: on };
  }
  function setOn() { var s = D.getElementById(TEAM ? 'p-set' : 'p-ctl'); return !!(s && !s.classList.contains('hide')); }

  var EXK = 'sl:sxexp', EXP = (function () { var o = ssG(EXK) || {}, r = { per: !!o.per, staff: !!o.staff, adm: !!o.adm,    hq: !!o.hq, more: !!o.more }; Object.keys(o).forEach(function (k) { if (/^mo_[a-z]+$/.test(k)) r[k] = !!o[k]; }); return r; })(), LASTG = '';
  function expSave() { var o = { per: EXP.per, staff: EXP.staff, adm: EXP.adm, hq: EXP.hq, more: EXP.more }; Object.keys(EXP).forEach(function (k) { if (/^mo_/.test(k)) o[k] = !!EXP[k]; }); ssS(EXK, o); }
  function row(ic, lab, attr, on, sub, dot) { return '<a class="sx-r' + (on ? ' on' : '') + '" role="button" tabindex="0" ' + attr + (on ? ' aria-current="page"' : '') + '><span class="sx-i">' + ic + '</span><span class="sx-t">' + esc(lab) + '</span>' + (dot ? DOT : '') + (sub != null ? '<span class="sx-cv" aria-hidden="true">›</span>' : '') + '</a>'; }


  var DOT = '<span class="sx-dot" role="img" aria-label="안 본 것 있음"></span>';

  function bdOn(el) { if (!el) return false; var L = el.querySelectorAll('i:not(.ui3-nb), .nb, .bd, .badge'); for (var j = 0; j < L.length; j++) { var x = L[j]; if (x.hidden || x.style.display === 'none') continue; try { if (W.getComputedStyle(x).display === 'none') continue; } catch (e) {} var t = (x.textContent || '').trim(); if (t && t !== '0') return true; } return false; }
  function dotA(k) { return !TEAM && bdOn(D.querySelector('body > nav a[data-p="' + k + '"]')); }
  function dotT(k) { return TEAM && bdOn(D.getElementById('t-' + k)); }
  function dotTeam() { if (!TEAM) return bdOn(D.getElementById('nav-team')); return teamTabs().list.some(function (x) { return dotT(x[0]); }); }



  var NEWS_BETA = true, NEWS_PCT = { at: '12월 22일', web: [69.1, 83.7], app: [59.9, 77.0] };
  function newsPct() { var P = NEWS_PCT, row = function (t, v) { return '<div style="padding:16px;border:1px solid var(--ln,#e5e7eb);border-radius:14px;background:var(--card,#fff);margin:0 0 10px;font-size:18px"><b>' + t + ' ' + v + '%</b></div>'; }; return row('웹 완성', P.web[0]) + row('앱 완성', P.app[0]); }
  var NEWS = [
    ['1월 2일', ['수정함']],
    ['12월 28일', ['수정함']],
    ['12월 27일', ['수정함']],
    ['12월 22일', ['수정함']],
    ['12월 21일', ['수정함']],
    ['12월 20일', ['수정함']]
  ];

  var NEWS_FULL = [
    ['12월 22일', ['설정에 ‘서류 칸 고치기’를 넣었어요. 업무일지·특근 현황·순찰 일지·교대 인계·재고 서류의 칸 이름·순서·너비를 바꾸고, 안 쓰는 칸은 숨기고, 확인·서명 같은 빈 칸을 더할 수 있어요. 바꾼 모양은 이 현장 모두에게 같이 적용돼요.', '계량기·세대 검침 사진의 숫자, 일지 양식 사진의 칸 이름, 점검 결과표 사진의 지적 내용을 이 폰 안에서 읽어요. 사진은 서버로 보내지 않아요. 처음 한 번은 글자 읽기 파일을 받느라 조금 걸려요.', '메뉴의 설정 바로 아래에 도움말을 넣었어요. 예시 화면으로 둘러보기와 구글 계정으로 시작하는 방법이 그 안에 있어요.', '팀으로 쓸 때 개인일정은 팀 파일이 아니라 내 구글 계정에 따로 저장해요. 예전 개인일정은 일정 화면 위 안내에서 골라 옮겨요.', '관리자 세팅을 내 계정과 팀에 같이 남겨요. 설정의 세팅 불러오기에서 내 세팅 · 되돌리기 · 회사 세팅을 골라요.', '구글 캘린더에 팀일정과 개인일정을 따로 넣어 같이 봐요. 지울 때는 그 달력만 지워요.']],
    ['12월 21일', ['다른 앱(메일·카톡 등)에서 [공유]를 누르면 시설ERP 기록 칸에 바로 들어가요. 홈 화면에 설치한 웹 앱에서 돼요.', '입주민에게 하자·불편 접수 링크를 보낼 수 있어요. 입주민이 동·호수와 사진을 보내면 업무 기록으로 들어와요.', '업체 연락처가 연결을 다시 받는 동안에도 지난 목록을 먼저 보여 줘요.', '메뉴에 「안전」이 생겼어요. 작업 전 안전점검회의(TBM) · 아차사고 · 위험성 평가표 · 안전보건교육 일지를 한곳에서 적고, 다음 정기 위험성평가 기한을 알려 줘요.', 'TBM을 적을 때 오늘 승인된 작업허가를 고르면 작업·장소·위험 요인·점검표가 채워져요. 관리자 홈에 「안전」 길과 정기평가 기한·남은 대책이 보여요.', '위험성 평가 탭 아래에 「이번 반기 기록 모음」(TBM·아차사고·평가표·교육 횟수)이 생겼고, 한 장으로 인쇄할 수 있어요.']],
    ['12월 20일', ['왼쪽 메뉴를 개인 · 직원 · 관리자 세 묶음으로 나눴어요. 관리자 묶음은 관리 권한이 있는 사람에게만 보여요.', '폰 화면을 새로 정리했어요. 아래 탭 다섯 칸과 더보기에서 어디든 바로 가요.', '안 본 업무공유 글이 있으면 메뉴에 작은 점이 보여요.', '홈페이지와 안내 글·계산기에도 PC 왼쪽 메뉴가 생겼어요.', '예시 문서의 결재란을 문서 맨 위로 옮겼고, 폰에서도 A4 한 장으로 보여요.', '도움말을 지금 화면에 맞게 새로 썼어요.', '첫 화면을 새로 꾸몄어요. [시험판 시작하기]를 누르면 바로 구글 로그인 화면으로 가요.', 'PC에서는 왼쪽에 메뉴가 늘 보여요.', '머리줄에서 개인 화면과 직원 화면을 바로 오가고, 로그인·로그아웃도 할 수 있어요.', '실무 계산기(전압강하·차단기 용량)와 거시경제 알림 (텔레그램) 안내가 생겼어요.', '법정 업무 안내 글을 더 넣었어요.']]
  ];


  var NW_CSS = '#sx-news{position:fixed;left:0;right:0;top:0;bottom:0;z-index:30;display:flex;flex-direction:column;background:var(--bg,#F3F4F6);color:var(--tx,#111827)}' +
    '#sx-news .sx-nwh{flex:none;display:flex;align-items:center;gap:8px;min-height:52px;padding:4px 12px;box-sizing:border-box;background:var(--card,#fff);border-bottom:1px solid var(--ln,#e5e7eb)}' +
    '#sx-news .sx-nwh b{flex:1 1 auto;font-size:17px}' +
    '#sx-news .sx-nwh button{flex:none;width:auto;min-height:44px;min-width:60px;margin:0;padding:0 12px;border:0;border-radius:10px;background:none;font:inherit;font-size:15px;font-weight:600;color:var(--c-pri-tx,#0F766E);cursor:pointer}' +
    '#sx-news .sx-nwb{flex:1 1 auto;overflow:auto;-webkit-overflow-scrolling:touch;padding:16px;font-size:15px;line-height:1.6}' +
    '#sx-news .sx-nwb>div{max-width:760px}' +
    '#sx-news .sx-nwbk{display:none}' +
    '@media (max-width:1023.98px){#sx-news .sx-nwbk{display:inline-block}#sx-news .sx-nwx{display:none}html.sxph #sx-news{bottom:calc(' + 58 + 'px + env(safe-area-inset-bottom) + var(--sl-dh,0px))}}' +
    '@media ' + '(min-width:1024px)' + '{html.wide #sx-news{left:224px;z-index:5;border-left:0}html.wide #sx-news .sx-nwh{padding-right:84px}}';
  function newsTop() { try { var h = D.querySelector('header'); if (!h) return 0; var r = h.getBoundingClientRect(); return Math.max(0, Math.round(r.bottom)); } catch (e) { return 0; } }
  function newsClose() { var ov = D.getElementById('sx-news'); if (!ov) return; ov.remove(); W.removeEventListener('keydown', newsKey); W.removeEventListener('resize', newsPlace); try { fabDraw(); } catch (e) {} sideSoon(); }
  function newsKey(e) { if (e.key === 'Escape') newsClose(); }
  function newsPlace() { var ov = D.getElementById('sx-news'); if (!ov) return; ov.style.top = wideMq() && D.documentElement.classList.contains('wide') ? newsTop() + 'px' : ''; }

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





  var ADM_ONLY = { ven: '업체 연락처' }, TEAM_ADM = { mem: '팀원·권한' };


  var HMK = 'sl:sxhm';

  function hmOn(cs) { var v = +ssG(HMK) || 0; if (!v) return false; if (TEAM) { if (Date.now() - v > 30000) ssS(HMK, null); return false; } if (cs && cs !== 'home') { ssS(HMK, null); return false; } return true; }
  function curSec() { var s = D.querySelector('main > section:not(.hide)'); return s && s.id ? s.id.replace(/^p-/, '') : ''; }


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
    if (W.__HM && typeof W.__HM.cur === 'function') on = false;
    if (!on) { if (c) c.remove(); return; }
    if (!D.getElementById('sx-ahm-css')) { var st = D.createElement('style'); st.id = 'sx-ahm-css'; st.textContent = AHM_CSS; (D.head || D.documentElement).appendChild(st); }
    var L = ahmChips(), refs = AHM_REF.slice(), ord = L.map(function (x) { return x[0]; });
    var links = [['ven', '업체 연락처']].concat(teamKnown() ? [['mem', '팀원·권한'], ['site', '단지 업무']] : []).concat([['corp', '기업 업무'], ['safe', '안전']]);

    var sfs = sfSum(), sfl = sfs ? [sfs.dn !== null && sfs.dn <= 30 ? '정기 위험성평가 ' + (sfs.dn < 0 ? -sfs.dn + '일 지남' : sfs.dn === 0 ? '오늘' : sfs.dn + '일 남음') : '', sfs.open ? '남은 개선대책 ' + sfs.open + (sfs.late ? '(기한 지남 ' + sfs.late + ')' : '') : ''].filter(Boolean).join(' · ') : '';
    var html = '<h2>관리자 홈</h2><div class="sx-ahs">팀과 현장을 관리하는 곳이에요. 숫자를 누르면 그 목록으로 가요.</div>' +
      '<a href="/docs/" target="_blank" rel="noopener" class="sx-ahlaw" style="display:inline-block;margin:8px 0 2px;padding:6px 12px;border:1px solid var(--pri,#0F766E);border-radius:999px;color:var(--pri,#0F766E);font-size:14px;font-weight:600;text-decoration:none">📄 법정 서류 받기 (최신 서식)</a>' +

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

  function symLab() { [].forEach.call(D.querySelectorAll('main button:not([aria-label])'), function (b) { var t = (b.textContent || '').trim(); if (t === '‹' || t === '<') b.setAttribute('aria-label', '이전'); else if (t === '›' || t === '>') b.setAttribute('aria-label', '다음'); }); }

  function titleFix() {
    if (!TEAM) return; var t = String(D.title || ''), b = t, p;
    do { p = b; b = b.replace(/\s*(·|-|\|)?\s*(시설ERP|업무 메모|업무공유|시설톡|업무 공유)\s*$/, ''); } while (b !== p);
    var want = (b.trim() ? b.trim() + ' ' : '') + '업무공유 · 시설ERP'; if (t !== want) D.title = want;
  }

  function teamKnown() { if (TEAM) return true; var s = ssG('sl:sxteam'); if (Array.isArray(s) && s.length) return true; if (tourNow()) return true; try { return !('_tu' in W) || W._tu === undefined || !!W._tu; } catch (e) { return true; } }









  var SCK = 'sl:sxsc', DN = false;
  if (TEAM) { try { var sc0 = ssG(SCK); ssS(SCK, null); if (sc0 && Date.now() - (+sc0 || 0) < 30000) DN = true; } catch (e) {} }
  function scOn() { return TEAM && DN; }
  function scOff() { if (!DN) return; DN = false; try { if (typeof W.favDraw === 'function' && D.getElementById('p-home') && !D.getElementById('p-home').classList.contains('hide')) W.favDraw(); } catch (e) {} }

  var HOME_OFF = { card: 1, req: 1, lens: 1, help: 1, find: 1, fee: 1, hqd: 1, hq: 1, offi: 1, team: 1, chart: 1, set: 1, folder: 1 };
  var STF_CSS = ['#ui3-rec', '#ui3-rech', '#ask-box', '#ui3-me', '#ui3-jobs', '#ui3-ob', '#saved-card', '#saved-card-sk', '.sb-pub', '#ui3-save', '#fv-tip'].map(function (x) { return '#p-home.sx-stf>' + x; }).join(',') + ',#p-home.sx-stf>.ui3-fvh>span{display:none!important}' +
    '#p-home .sx-fvn{display:block;margin:2px 0 0;font-size:12.5px;font-weight:400;color:var(--mu,#6B7280)}' +
    '#p-home>#ask-box.sx-show:not(#th):not(#cd-wq){display:flex!important}';
  function favObj() { try { return typeof FAV !== 'undefined' ? FAV : null; } catch (e) { return null; } }
  function uGrp(m) { try { if (typeof W.uiGrp === 'function') return W.uiGrp(m); } catch (e) {} return m === 'my' ? '개인' : /^본사/.test(m) ? '본사' : (m === '소장' || m === '관리실') ? '단지' : '부서'; }
  function hqRole() { var f = TEAM && favObj(), u = f && f.ui; return !!(u && (u.can || []).some(function (m) { return /^본사/.test(m); })); }

  function hqdOk() {
    if (!TEAM) return ssG('sl:sxhqd') === 1;
    var f = favObj(), ok = !!(f && D.getElementById('p-hqd') && (f.off || []).indexOf('hqd') < 0 && !tourNow());
    if (f) ssS('sl:sxhqd', ok ? 1 : 0); return ok;
  }

  function scGo() { if (TEAM) { DN = true; if (typeof W.tab === 'function') W.tab('home'); try { if (typeof W.favDraw === 'function') W.favDraw(); } catch (e) {} try { W.scrollTo(0, 0); } catch (e) {} sideSoon(); } else { ssS(SCK, Date.now()); goTeam('home'); } }

  function stfHome() {
    if (!TEAM) return; var hm = D.getElementById('p-home'); if (!hm) return;
    if (!D.getElementById('sx-stf-css')) { var st = D.createElement('style'); st.id = 'sx-stf-css'; st.textContent = STF_CSS; (D.head || D.documentElement).appendChild(st); }
    if (!hm.classList.contains('sx-stf')) hm.classList.add('sx-stf');
    var dn = scOn(), fh = null;
    [].forEach.call(hm.children, function (k) { if (fh || k.tagName !== 'DIV' || k.id) return; var b = k.firstElementChild; if (b && b.tagName === 'B' && (k.classList.contains('ui3-fvh') || /^(⭐\s*)?즐겨찾기/.test(b.textContent.trim()))) fh = k; });
    if (fh) {
      if (!fh.classList.contains('ui3-fvh')) fh.classList.add('ui3-fvh');
      var b = fh.firstElementChild, tt = dn ? '단지 업무' : '업무공유', nt = dn ? '소장·관리실이 보는 현장 관리 화면이에요' : '같이 일하는 사람들과 나누는 부서 업무예요';
      var cur = b.firstChild && b.firstChild.nodeType === 3 ? b.firstChild.nodeValue : '';
      if (cur !== tt) { b.textContent = tt; }

      if (!b.__sxmo && W.MutationObserver) { b.__sxmo = 1; try { new W.MutationObserver(function () { var c0 = b.firstChild && b.firstChild.nodeType === 3 ? b.firstChild.nodeValue : ''; if (c0 !== '업무공유' && c0 !== '단지 업무') stfHome(); }).observe(b, { characterData: true, childList: true, subtree: true }); } catch (e) {} }
      var n = b.querySelector('.sx-fvn'); if (!n) { n = D.createElement('span'); n.className = 'sx-fvn'; b.appendChild(n); } if (n.textContent !== nt) n.textContent = nt;
    }
    lgmSoon(hm);
  }

  var LGM = { at: 0, x: null, t: 0 };

  var LGP = {};
  function lgPre(k) { var e = LGP[k]; if (e && Date.now() - e.at < 300000) return e.p; var p = api(k === 'lga' ? 'lgaList' : 'lgMine', {}); LGP[k] = { at: Date.now(), p: p }; p.then(null, function () { if (LGP[k] && LGP[k].p === p) delete LGP[k]; }); return p; }

  var LGW = {};
  (function lgWarm(n) { setTimeout(function () { try { if (!tourNow() && who()) { if (TEAM) { if (!LGW.m) { LGW.m = 1; LGW.a = 1; var pm = lgPre('lgm'); if (canAdm()) pm.then(function () { lgPre('lga'); }, function () { lgPre('lga'); }); } } else { LGW.m = 1; if (!LGW.a && canAdm()) { LGW.a = 1; lgPre('lga'); } } }    } catch (e) {} if (n < 30 && !(LGW.a && LGW.m)) lgWarm(n + 1); }, n ? 2000 : 2500); })(0);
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

    try { var addN = function (U) { if (U && Array.isArray(U.items) && U.items.indexOf('ntf') < 0) U.items.push('ntf'); }; if (typeof UIM !== 'undefined') { addN(UIM['직원']); addN(UIM['담당']); } if (typeof PUI !== 'undefined') Object.keys(PUI).forEach(function (k) { addN(PUI[k]); }); } catch (e) {}

    if (typeof W.uiDef === 'function' && !W.uiDef.__sc) { var d0 = W.uiDef, d1 = function (m) { var u = d0.apply(this, arguments); if (!u || scOn() || uGrp(m) !== '부서' || !Array.isArray(u.items)) return u; var o = {}; for (var k in u) o[k] = u[k]; o.items = u.items.filter(function (x) { return !HOME_OFF[x]; }); return o; }; d1.__sc = 1; W.uiDef = d1; }

    if (typeof W.viewCur === 'function' && !W.viewCur.__sc) { var v0 = W.viewCur, v1 = function () { var v = v0.apply(this, arguments); return v === 'detail' && stfMode() ? 'dash' : v; }; v1.__sc = 1; W.viewCur = v1; }

    if (typeof W.favDraw === 'function' && !W.favDraw.__sc) { var f0 = W.favDraw, f1 = function () { var x = f0.apply(this, arguments); try { var g = D.getElementById('fv-grid'); if (g) [].forEach.call(g.querySelectorAll(':scope > .paid-h, :scope > .fv.paid'), function (y) { y.remove(); }); stfHome(); } catch (e) {} return x; }; for (var fk in f0) try { f1[fk] = f0[fk]; } catch (e) {} f1.__sc = 1; W.favDraw = f1; }
    W.uiRow = function () {
      var o = r0.apply(this, arguments);
      try {
        var r = D.getElementById('ui-row'); hqdOk();
        if (r) [].forEach.call(r.querySelectorAll(':scope > .ui-grp, :scope > .mt'), function (x) { x.remove(); });
        stfHome();
        var fe = D.querySelector('#p-home button[onclick="favEdit()"]'); if (fe) fe.classList.add('sx-h');
      } catch (e) {}
      return o;
    };

    if (typeof W.tab === 'function' && !W.tab.__sc) { var tb = W.tab, g = function (t) { t = String(t || ''); if (t !== 'home') DN = false; var x = tb.apply(this, arguments); if (t === 'home') try { if (typeof W.favDraw === 'function') W.favDraw(); } catch (e) {} sideSoon(); return x; }; for (var k in tb) try { g[k] = tb[k]; } catch (e) {} g.__sc = 1; W.tab = g; }
    try { if (favObj() && typeof W.favDraw === 'function') W.favDraw(); } catch (e) {}
  }
  try { scHook(); if (TEAM) { if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { try { scHook(); } catch (e) {} }); setTimeout(function () { try { scHook(); } catch (e) {} }, 1500); } } catch (e) {}
  var TAG = function (t) { return '<span class="sx-tag" style="display:inline-block;margin-left:6px;padding:1px 7px;border-radius:9px;font-size:11px;font-weight:700;line-height:16px;letter-spacing:0;vertical-align:1px;background:#FEF3C7;color:#92400E">' + esc(t) + '</span>'; };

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
  function sfPpl(name, sel) {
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



  var TL = { tab: 'pt', P: null, S: null, busy: false, err: '' };
  function tlInit(tab) {
    sfCss(); if (tab) TL.tab = tab; TL.P = TL.S = null; TL.err = '';
    if (tourNow()) {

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
    if (TL.err && !(TL.tab === 'pt' ? TL.P : TL.S)) h += /모르는 요청/.test(TL.err) ? '<div class="sf-bx"><b>이 화면은 새 서버 판이 올라가면 보여요.</b><p class="sf-mu" style="margin:6px 0 0">그동안 순찰 기록과 교대 인계장은 소장 화면에서 볼 수 있어요.</p></div>'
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
        if (W.__TH && W.__TH.ks) h += '<button type="button" class="sf-go" data-tk="1" style="background:#fff;color:var(--c-pri,#0F766E);border:1px solid var(--c-pri,#0F766E);margin-top:8px">카톡으로 보내기</button>';
      }
    }
    root.innerHTML = h;
    [].forEach.call(root.querySelectorAll('[data-tt]'), function (b) { b.onclick = function () { TL.tab = b.getAttribute('data-tt'); tlDraw(); }; });
    var tk = root.querySelector('[data-tk]'); if (tk) tk.onclick = function () {
      var S2 = TL.S || {}, site = ''; try { site = String((typeof SITE !== 'undefined' && SITE) || '').replace(/\s*\(예시\)\s*$/, '').trim(); } catch (e) {}
      W.__TH.ks({ title: '카톡으로 보내기 · 교대 인계장', text: function () { var L = [(site ? '[' + site + '] ' : '') + '교대 인계장 · ' + (S2.at || '') + (S2.only ? ' · 경비' : '')]; (S2.sec || []).forEach(function (x) { if (!x.items || !x.items.length) return; L.push(''); L.push('■ ' + x.t); x.items.slice(0, 20).forEach(function (i) { L.push('· ' + i); }); }); return L.join('\n'); } });
    };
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
  function sfPrint() {
    var L = SF.L || {}, R = L.ra || [], th = ['번호', '종류·날짜', '작업', '유해·위험 요인', '현재 조치', '가능성×중대성', '위험성', '개선대책(종류)', '담당·기한', '이행일·대책 뒤', '참여 근로자'];
    var rows = R.map(function (x) { return [x.no, x.kind + ' ' + x.date, x.work, x.hz, x.now, x.lik && x.sev ? x.lik + '×' + x.sev : '', x.lv, x.fix ? x.fix + (x.ft ? ' (' + x.ft + ')' : '') : '', [x.who, x.due].filter(Boolean).join(' · '), x.done ? x.done + ' → ' + x.after + ' (확인 ' + x.ok + ')' : '', x.joined]; });
    var html = '<!doctype html><meta charset="utf-8"><title>위험성평가표</title><style>body{font:12px/1.45 sans-serif;margin:16mm}h1{font-size:18px;margin:0 0 4px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:4px;vertical-align:top;text-align:left}th{background:#eee}@page{size:A4 landscape;margin:10mm}</style>' +
      '<h1>위험성평가표</h1><p>뽑은 날 ' + esc(sfToday()) + ' · 허용 기준: 가능성×중대성 1~2 하(허용) · 3~4 중 · 6~9 상 · 기록 3년 보존</p><table><thead><tr>' + th.map(function (t) { return '<th>' + esc(t) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c == null ? '' : c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    try { var w = W.open('', '_blank'); if (!w) { toast('팝업이 막혀 인쇄 창을 열지 못했어요'); return; } w.document.write(html); w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 300); } catch (e) { toast('인쇄 창을 열지 못했어요'); }
  }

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
  function sfOut(f) {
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


  var SUBM = {"fc":"fc.js?v=ca642d05a8","wt":"wt.js?v=cd3c7bfe7b","jq":"jq.js?v=4b0145676e"};
  try { W.__SLJQ = SUBM && SUBM.jq || ''; } catch (e) {}
  function smKey() { var k = String(W.K || (W.__B || {}).K || ''), h = 0; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; return h.toString(36); }
  function smPrint(html) { try { var w = W.open('', '_blank'); if (!w) { toast('팝업이 막혀 인쇄 창을 열지 못했어요'); return; } w.document.write(html); w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 300); } catch (e) { toast('인쇄 창을 열지 못했어요'); } }

  var SMS = { t: 0, msg: '', bad: false };
  function smNote(t, bad) { var r = D.getElementById('sm-root'); if (!r || !t) return; var n = D.getElementById('sm-note'); if (!n) { n = D.createElement('p'); n.id = 'sm-note'; n.className = 'sf-mu'; n.style.cssText = 'margin:0 0 8px;font-size:13px'; r.parentNode.insertBefore(n, r); } n.textContent = t; n.style.color = bad ? 'var(--c-danger,#b91c1c)' : ''; }
  function smPush(sk, key, v) {
    var LS = W.localStorage; try { LS.setItem(key + '.dirty', '1'); } catch (e) {}
    clearTimeout(SMS.t); SMS.t = setTimeout(function () {
      api('smPut', { k: sk, v: v }).then(function (x) { if (!x || !x.at) throw new Error('준비 중'); try { LS.setItem(key + '.at', String(x.at)); LS.removeItem(key + '.dirty'); } catch (e) {} SMS.msg = '팀 파일에 저장했어요 ' + String(x.at).slice(11, 16); SMS.bad = false; smNote(SMS.msg); })
        .catch(function (e) { SMS.msg = '팀 파일에 올리지 못했어요 — 이 기기에는 남아 있고, 다음에 열 때 다시 올려요'; SMS.bad = true; smNote(SMS.msg, true); });
    }, 2000);
  }


  function smFind(payload) {
    if (tourNow()) { toast('둘러보기라 지적 기록에 저장하지 않아요'); return Promise.resolve(); }
    return api('datFindSave', payload).then(function (r) { toast('지적 ' + ((payload && payload.rows) || []).length + '건을 점검 지적 기록에 넣었어요'); return r; });
  }
  function smTourSeed(k, mem, key) {
    var t = new Date(Date.now() + 9 * 36e5), y0 = t.getUTCFullYear(), m0 = t.getUTCMonth() + 1, p2 = function (n) { return ('0' + n).slice(-2); };
    var ymOf = function (back) { var d = new Date(Date.UTC(y0, m0 - 1 - back, 1)); return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1); };
    var dayOf = function (back) { var d = new Date(Date.UTC(y0, m0 - 1, t.getUTCDate()) - back * 864e5); return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate()); };
    if (k === 'fire' && W.FCCORE) {
      var C = W.FCCORE, st = C.blank(y0); st.head = { org: '행복빌딩 (예시)', kind: '공동주택', addr: '', mgrPos: '소장', mgrName: '예시 소장', mgrTel: '' }; ['1', '5', '6'].forEach(function (u) { st.use[u] = true; });
      var L = C.items(st), done = [m0 - 2, m0 - 1].filter(function (m) { return m >= 1; });
      done.forEach(function (m) { L.forEach(function (x) { try { C.setMark(st, m, x.key, C.markOf(st, m, x.key) === 'na' ? 'na' : 'ok'); } catch (e) {} }); st.log[m] = { date: y0 + '-' + p2(m) + '-' + p2(8 + m % 7), who: '시설 담당', chk: '예시 소장' }; });
      if (done.length && L[0]) { var lm = done[done.length - 1]; try { C.setMark(st, lm, L[0].key, 'bad'); C.setNote(st, lm, L[0].key, { loc: '3층 복도', memo: '소화기 압력계 바늘이 빨간 칸 · 교체 요청함' }); } catch (e) {} }
      mem[key + '.' + y0] = JSON.stringify(st);
    }
    if (k === 'water' && W.WTCORE) {
      var W2 = W.WTCORE, s2 = W2.blank(); s2.site = { name: '행복빌딩 (예시)', owner: '관리사무소', use: '공동주택', useEtc: '' };
      var a = W2.addTank(s2, '지하 기계실 1호'), b = W2.addTank(s2, '옥상 2호');
      [2, 1].forEach(function (back, i) { var ym = ymOf(back); [a, b].forEach(function (tk) { W2.ALL.forEach(function (x) { W2.setMark(s2, ym, tk.id, x.key, 'ok'); }); W2.sheet(s2, ym, tk.id).date = ym + '-' + p2(5 + i); W2.sheet(s2, ym, tk.id).who = '시설 담당'; }); });
      var cur = ymOf(0); W2.ALL.slice(0, 9).forEach(function (x) { W2.setMark(s2, cur, a.id, x.key, 'ok'); });
      try { W2.setMark(s2, cur, a.id, '5.1', 'bad'); W2.setNote(s2, cur, a.id, '5.1', '맨홀 잠금장치가 헐거워 손으로 열림'); } catch (e) {}
      var hs = Date.UTC(y0, m0 <= 6 ? 0 : 6, 1), sinceH = Math.round((Date.UTC(y0, m0 - 1, t.getUTCDate()) - hs) / 864e5); W2.addClean(s2, { tank: a.id, date: dayOf(Math.min(20, sinceH)), company: '예시 위생업체', why: 'half', after: { cl: 0.6, ph: 7.1, tu: 0.12 } });
      var all = {}; (W2.IT.TEST_ITEMS || []).forEach(function (q) { all[q] = 'ok'; });
      W2.addTest(s2, { tank: a.id, date: dayOf(280), lab: '예시 먹는물 수질검사기관', res: all, notice: dayOf(270) });
      W2.addTest(s2, { tank: b.id, date: dayOf(340), lab: '예시 먹는물 수질검사기관', res: all, notice: dayOf(330) });
      mem[key] = JSON.stringify(s2);
    }
  }
  function smInit(k) {
    var name = k === 'fire' ? 'FCUI' : 'WTUI', src = SUBM && SUBM[k === 'fire' ? 'fc' : 'wt'], root = D.getElementById('sm-root'); if (!root) return;
    var go = function () {
      var r = D.getElementById('sm-root'); if (!r || !W[name]) return; r.innerHTML = '';
      var mem = {}, key = (k === 'fire' ? 'fc.v1.' : 'wt.v1.') + smKey(), sk = k === 'fire' ? 'fc' : 'wt', LS = W.localStorage;
      var store = tourNow() ? { getItem: function (x) { return x in mem ? mem[x] : null; }, setItem: function (x, v) { mem[x] = String(v); }, removeItem: function (x) { delete mem[x]; } }
        : { getItem: function (x) { return LS.getItem(x); }, setItem: function (x, v) { LS.setItem(x, v); if (x === key) smPush(sk, key, String(v)); }, removeItem: function (x) { LS.removeItem(x); } };
      var mount = function () { var r2 = D.getElementById('sm-root'); if (!r2) return; r2.innerHTML = ''; try { W[name].mount(r2, k === 'fire' ? { storage: store, key: key, onPrint: smPrint, onFindings: smFind } : { storage: store, key: key, onPrint: smPrint }); } catch (e) { r2.innerHTML = '<p class="sf-mu">화면을 열지 못했어요. 다시 눌러 주세요.</p>'; } if (!tourNow()) smNote(SMS.msg || '', SMS.bad); };

      if (tourNow() && k === 'fire') { var y0 = new Date().getFullYear(); mem[key + '.' + y0] = JSON.stringify({ v: 1, year: y0, head: { org: '행복빌딩 (예시)', kind: '공동주택', addr: '', mgrPos: '소장', mgrName: '예시 소장', mgrTel: '' }, use: { '1': true, '5': true, '6': true }, marks: {}, notes: {}, log: {}, sent: {}, log7: [] }); }

      if (tourNow()) try { smTourSeed(k, mem, key); } catch (e) {}
      if (tourNow()) { mount(); return; }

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

    if (tourNow()) { LG.demo = true; LG.L = lgDemo(k); k === 'lga' ? lgaDraw() : lgmDraw(); var q0 = lgRoot(); if (q0) q0.insertAdjacentHTML('afterbegin', '<div class="sf-bx" style="margin:0 0 10px"><b>예시 자료예요 · 둘러보기에서는 저장하지 않아요.</b></div>'); return; }
    LG.demo = false;
    lgPre(k).then(function (x) { if (!x || !Array.isArray(k === 'lga' ? x.kinds : x.items) || (k === 'lgm' && !('me' in x))) throw new Error('모르는 요청: ' + k);    LG.L = x; k === 'lga' ? lgaDraw() : lgmDraw(); }).catch(function (e) { var q = lgRoot(); var m = String(e && e.message || ''); if (/모르는 요청/.test(m)) m = '아직 준비 중인 기능이에요. 잠시 뒤 다시 열어 주세요.'; if (q) q.innerHTML = '<div class="sf-bx"><b>불러오지 못했어요.</b><p class="sf-mu" style="margin:6px 0 0">' + esc(m) + '</p></div>'; });
  }
  function lgDemo(k) {
    var T = [['fire','소방','소방 선임',3],['elec','전기','전기 선임',2],['mech','기계설비','시설 담당',2],['elev','승강기','시설 담당',1],['water','저수조·위생','시설 담당',2],['gas','가스','',1],['bld','건축물·시설물','',1],['etc','그 밖','',0]];
    if (k === 'lga') return { boss: true, me: '관리자', people: ['소방 선임', '전기 선임', '시설 담당'],
      kinds: T.map(function (t) { return { k: t[0], t: t[1], who: t[2], n: t[3], now: t[2] ? [t[2]] : [] }; }),
      log: [{ at: '12-15 09:10', k: 'elec', from: '시설 담당', to: '전기 선임', by: '관리자', n: 2 }] };

    var t0 = new Date(Date.now() + 9 * 36e5), base = Date.UTC(t0.getUTCFullYear(), t0.getUTCMonth(), t0.getUTCDate());
    var dd = function (n) { var x = new Date(base + n * 864e5); return x.getUTCFullYear() + '-' + ('0' + (x.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + x.getUTCDate()).slice(-2); };
    return { me: '소방 선임', items: [
      { n: '소방안전관리 업무 수행 기록 작성', kt: '소방', due: dd(8), left: 8, cyc: '월 1회', law: '화재예방법 시행규칙 제34조' },
      { n: '소방시설 작동점검', kt: '소방', due: dd(18), left: 18, cyc: '1년', law: '소방시설법 제22조' },
      { n: '소방훈련·교육 실시', kt: '소방', due: dd(44), left: 44, cyc: '1년', law: '화재예방법 제37조' }] };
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

      return '<div class="sf-it" style="padding:12px 14px;margin:0 0 10px;border:1px solid var(--ln,#e5e7eb);border-radius:14px;background:var(--card,#fff)"><b>' + esc(x.n) + '</b> <span class="sf-mu">' + esc(x.kt) + '</span><div' + (late ? ' style="color:var(--c-danger,#b91c1c)"' : near ? ' style="color:var(--c-pri-tx,#0F766E)"' : ' class="sf-mu"') + '>' + esc(x.due || '기한 없음') + (x.due ? ' · ' + lgDays(x.left) : '') + (x.cyc ? ' · ' + esc(x.cyc) : '') + '</div>' + (x.law ? '<div class="sf-mu" style="font-size:13px">' + esc(x.law) + '</div>' : '') + '</div>';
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
    if (k === 'tlg') return '<div id="sf-root"><div id="tl-root"><p class="sf-mu">불러오는 중…</p></div></div>';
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
    try { ov.setAttribute('tabindex', '-1'); ov.style.outline = 'none'; ov.focus(); } catch (e) {}
  }





  var SIDEGO = 'sl:sxside';
  function sideApi() { try { var s = W.__CDP && W.__CDP.side; return s && typeof s.now === 'function' ? s : null; } catch (e) { return null; } }
  function sideNow() { var s = sideApi(), f = TEAM || teamKnown() ? 'team' : 'mine'; try { return s ? s.now() : f; } catch (e) { return f; } }
  function sideHasTeam() { var s = sideApi(); try { return s ? !!s.team() : (TEAM || teamKnown()); } catch (e) { return false; } }
  function admTwo(L, pg) {
    var now = sideNow(), syn = { a: 'data-g="P" data-k="syn"', lab: '항목마다 동기화', ic: svgI('sw'), on: pg === 'syn', dot: false };
    var blk = function (w, lab) {
      var here = w === now, rows = w === 'team' && !sideHasTeam() ? [{ a: 'data-g="T"', lab: '팀 만들기(업무공유 시작)', ic: svgI('team'), on: false, dot: false }] : L.filter(function (r) { return r.a.indexOf('data-sc=') < 0; }).concat([syn], L.filter(function (r) { return r.a.indexOf('data-sc=') >= 0; }));
      return '<div class="sx-sh2" role="presentation" style="display:flex;align-items:center;gap:6px;padding:10px 12px 4px 16px;font-size:12px;font-weight:700;color:var(--mu,#6B7280);letter-spacing:.02em">' + esc(lab) +
        (here ? '<span style="font-weight:600;font-size:11px;padding:0 6px;border-radius:8px;background:var(--soft,#ECFDF5);color:var(--c-pri,#0F766E)">지금 여기</span>' : '') + '</div>' +
        rows.map(function (r) { return row(r.ic, r.lab, here || r.a === 'data-g="T"' ? r.a : r.a + ' data-side="' + w + '"', here && r.on, null, here && r.dot); }).join('');
    };
    return blk('team', '팀 관리자') + blk('mine', '개인 계정 관리자');
  }

  function sideGo(t) {
    var w = t.getAttribute('data-side'), s = sideApi();
    if (tourNow() || !s) { toast('둘러보기에서는 ' + (w === 'team' ? '팀 관리자' : '개인 계정 관리자') + ' 쪽으로 바꾸지 않아요'); return; }
    ssS(SIDEGO, { g: t.getAttribute('data-g') || '', k: t.getAttribute('data-k') || '', sc: t.getAttribute('data-sc') || '', t: Date.now() });
    toast(w === 'team' ? '팀 관리자 쪽(팀 파일)으로 바꿔 열어요' : '개인 계정 관리자 쪽(내 현장)으로 바꿔 열어요');
    Promise.resolve().then(function () { return w === 'team' ? s.goTeam() : s.goMine(); }).catch(function (e) { ssS(SIDEGO, null); toast(String(e && (e.msg || e.message) || '바꾸지 못했어요')); });
  }
  function sideApply() {
    var g = ssG(SIDEGO); if (!g) return; ssS(SIDEGO, null); if (Date.now() - (+g.t || 0) > 60000 || !/^[A-Za-z]{1,3}$/.test(String(g.g || ''))) return;

    setTimeout(function () { try { var r = D.createElement('a'); r.setAttribute('data-g', g.g); if (g.k) r.setAttribute('data-k', String(g.k).slice(0, 20)); if (g.sc && SC_LAB[g.sc]) r.setAttribute('data-sc', g.sc); sideClick({ target: r, preventDefault: function () {} }); } catch (e) {} }, 700);
  }
  function groups(o) {
    o = o || {}; var sk = o.skip || [];
    var ca = canAdm(), A = admTabs(), T = teamTabs(), so = setOn(), pg = pgKind(), nw = !!D.getElementById('sx-news') || !!pg, cs = curSec(), G = { per: [], staff: [], adm: [] };
    var hm = hmOn(cs), here = function (k) { return !TEAM && !so && !nw && (cs ? cs === k : A.on === k); };

    var LEG = [];
    if (ca) A.list.forEach(function (x) {
      if (Object.prototype.hasOwnProperty.call(ADM_ONLY, x[0])) return;
      if (sk.indexOf(x[0]) >= 0) return;
      if (x[0] === 'chk') { LEG.push({ a: 'data-g="a" data-k="chk"', lab: '점검·법정 기한', ic: tabI(x[1]), on: here('chk'), dot: dotA('chk') }); return; }
      G.per.push({ a: 'data-g="a" data-k="' + esc(x[0]) + '"', lab: x[0] === 'home' ? '홈' : x[1], ic: tabI(x[0] === 'home' ? '홈' : x[1]),    on: here(x[0]) && !(hm && x[0] === 'home') && !(x[0] === 'home' && W.__HM && W.__HM.cur && W.__HM.cur() && W.__HM.cur() !== 'per'), dot: dotA(x[0]) });
    });

    G.per.push({ a: 'data-g="Y"', lab: '구독 AI 활용(동기화)', ic: svgI('news'), on: false, dot: false });

    if (TEAM && !ca && !tourNow()) G.per = [];
    var tk = teamKnown(), memIn = false;
    if (tk) T.list.forEach(function (x) {
      if (Object.prototype.hasOwnProperty.call(TEAM_ADM, x[0])) { memIn = true; return; }
      G.staff.push({ a: 'data-g="t" data-k="' + esc(x[0]) + '"', lab: x[1], ic: tabI(x[1]), on: TEAM && !so && !nw && T.on === x[0] && !(x[0] === 'home' && scOn()), dot: dotT(x[0]) });
    });

    [['safe', '안전'], ['fire', '소방 외관점검표'], ['water', '저수조 관리']].forEach(function (x) { var r = { a: 'data-g="P" data-k="' + x[0] + '"', lab: x[1], ic: svgI(x[0] === 'water' ? 'drop' : x[0] === 'fire' ? 'fire' : 'safe'), on: pg === x[0], dot: false };    if (ca) LEG.push(r); else if (TEAM) G.staff.push(r);    });

    if (tk) G.staff.push({ a: TEAM ? 'data-g="P" data-k="desk"' : 'data-g="Q" data-k="desk"', lab: '관리실 톡창', ic: tabI('관리실 톡창'), on: pg === 'desk', dot: false });
    if (tk) G.staff.push({ a: TEAM ? 'data-g="P" data-k="lgm"' : 'data-g="Q" data-k="lgm"', lab: '내 법정 업무', ic: svgI('file'), on: pg === 'lgm', dot: false });

    G.top = [];
    if (tk && telVis()) G.top.push({ a: 'data-g="tel"', lab: '전화', ic: svgI('tel'), on: false, dot: false });
    else if (!tk) G.staff.push({ a: 'data-g="T"', lab: '업무공유 시작', ic: svgI('team'), on: false, dot: false });
    if (ca) G.adm.push({ a: 'data-g="H"', lab: '관리자 홈', ic: svgI('adm'), on: hm && here('home'), dot: false });

    else if (tadmOk()) G.adm.push({ a: 'data-g="P" data-k="tadm"', lab: '관리자 홈', ic: svgI('adm'), on: pg === 'tadm', dot: false });
    LEG.forEach(function (r) { G.adm.push(r); });
    if (ca) G.adm.push({ a: 'data-g="P" data-k="lga"', lab: '법정 업무 담당', ic: svgI('team'), on: pg === 'lga', dot: false });


    var wpR = { a: 'data-g="W"', lab: '작업허가', ic: svgI('key'), on: false, dot: false }; if (ca) G.adm.push(wpR); else if (TEAM && tk) G.staff.push(wpR);


    if (tk) G.staff.push({ a: 'data-g="P" data-k="att"', lab: '출퇴근', ic: svgI('clock'), on: pg === 'att', dot: false });
    if (tk) G.staff.push({ a: 'data-g="R"', lab: '파트별 업무보고', ic: svgI('brief'), on: false, dot: false });
    if (ca) { G.adm.push({ a: 'data-g="S" data-k="정기점검"', lab: '정기점검 표', ic: svgI('list'), on: false, dot: false }); G.adm.push({ a: 'data-g="S" data-k="임대차"', lab: '임대차 표', ic: svgI('bld'), on: false, dot: false }); G.adm.push({ a: 'data-g="F"', lab: '관리비·퇴거', ic: svgI('brief'), on: false, dot: false }); }
    if (ca) G.adm.push({ a: 'data-g="a" data-k="ven"', lab: ADM_ONLY.ven, ic: tabI('업체'), on: !TEAM && !so && !nw && cs === 'ven', dot: false });


    if (memIn || (!TEAM && ca && tk)) G.adm.push({ a: TEAM ? 'data-g="t" data-k="mem"' : 'data-g="P" data-k="mem"', lab: TEAM_ADM.mem, ic: svgI('team'), on: TEAM ? !so && !nw && T.on === 'mem' : pg === 'mem', dot: false });

    if (ca && tk) G.adm.push({ a: TEAM ? 'data-g="D"' : 'data-g="P" data-k="site"', lab: '단지 업무', ic: svgI('bld'), on: TEAM ? !so && !nw && T.on === 'home' && scOn() : pg === 'site', dot: false });
    if (ca && tk) G.adm.push({ a: 'data-g="P" data-k="atl"', lab: '팀 출결', ic: svgI('clock'), on: pg === 'atl', dot: false });
    if (ca) G.adm.push({ a: 'data-g="P" data-k="corp"', lab: '기업 업무', ic: svgI('send'), on: pg === 'corp', dot: false });


    var sOn = function (k) { return so && !nw && !pg && SCOPE === k; };
    if (G.per.length) G.per.push({ a: 'data-g="s" data-sc="per"', lab: '개인 설정', ic: svgI('gear'), on: sOn('per'), dot: false });
    if (tk && G.staff.length) G.staff.push({ a: 'data-g="s" data-sc="team"', lab: '팀 설정', ic: svgI('gear'), on: sOn('team'), dot: false });
    if (ca || tadmOk()) G.adm.push({ a: 'data-g="s" data-sc="adm"', lab: '관리자 설정', ic: svgI('gear'), on: sOn('adm'), dot: false });
    G.hq = [];

    G.hqOne = !!(ca || hqRole());

    var tO = D.documentElement.hasAttribute('data-sltel') && !!D.querySelector('#ph-ov .tel-sh');
    if (tO) ['top', 'per', 'staff', 'adm', 'hq'].forEach(function (k) { (G[k] || []).forEach(function (r) { r.on = r.a === 'data-g="tel"'; }); });
    return G;
  }
  function gHead(k, lab, open, dot, tag, here) { return '<a class="sx-r sx-gh' + (here && !open ? ' sx-ghon' : '') + '" role="button" tabindex="0" data-x="' + k + '" aria-expanded="' + (open ? 'true' : 'false') + '"><span class="sx-t">' + esc(lab) + (tag ? TAG(tag) : '') + '</span>' + (dot ? DOT : '') + '<span class="sx-cv" aria-hidden="true">›</span></a>'; }
  function sideHtml(o) {
    o = o || {};
    var ls = loginSt(), fa = !!W.FacAndroid || APPH, h = '', so = setOn(), nw = !!D.getElementById('sx-news'), pgo = !!pgKind(), G = groups(o);

    var cg = ['per', 'staff', 'adm', 'hq'].filter(function (k) { return G[k].some(function (r) { return r.on; }); })[0] || '';
    LASTG = cg;
    if (!o.sheet) h += '<div class="sx-wb"><a href="' + esc(HOMEU) + '">AISC.company</a><button type="button" aria-label="시설ERP 홈으로">시설ERP</button></div>';
    if (ls === 'in') { var wo = who() || {}; h += '<div class="sx-ac"><span class="sx-am" title="로그인한 구글 계정">' + (esc(mask(wo.mail)).replace('@', '<wbr>@') || '로그인됨') + '</span><button type="button" data-a="out">로그아웃</button></div>'; }
    else if (ls === 'tour' || (ls === 'out' && !fa)) h += '<div class="sx-ac"><button type="button" class="p" data-a="in">로그인</button></div>';
    G.top.forEach(function (r) { h += row(r.ic, r.lab, r.a, r.on, null, r.dot); });
    [['per', '개인'], ['staff', '직원(팀)'], ['adm', '관리자']].forEach(function (g) {
      var L = G[g[0]]; if (!L.length) return;
      var open = !!EXP[g[0]], rdot = L.some(function (r) { return r.dot; });

      var hdot = (!open && rdot) || (g[0] === 'staff' && !TEAM && dotTeam());
      h += gHead(g[0], g[1], open, hdot, g[2], L.some(function (r) { return r.on; })) + '<div class="sx-sub sx-gs" data-sub="' + g[0] + '"' + (open ? '' : ' hidden') + '>' + (g[0] === 'adm' && canAdm() ? admTwo(L, pgKind()) : L.map(function (r) { return row(r.ic, r.lab, r.a, r.on, null, r.dot); }).join('')) + '</div>';
    });

    if (G.hqOne) { var hqOn = pgKind() === 'hqs' || !!(W.__HM && W.__HM.cur && W.__HM.cur() === 'hq'), hqO = !!EXP.hq; h += gHead('hq', '본사 (예정)', hqO, false, '', hqOn) + '<div class="sx-sub sx-gs" data-sub="hq"' + (hqO ? '' : ' hidden') + '>' + row(svgI('brief'), '본사 홈', 'data-g="P" data-k="hqs"', hqOn || !!(W.__HM && W.__HM.cur && W.__HM.cur() === 'hq')) + '</div>'; }
    h += '<div class="sx-sep"></div>';
    h += row(svgI('gear'), '설정', 'data-g="s" data-sc="app"', so && !nw && !pgo && (SCOPE === 'app' || SCOPE === 'all'));

    h += '<a class="sx-r" href="help.html" data-in="1"><span class="sx-i">' + svgI('help') + '</span><span class="sx-t">도움말</span></a>';
    h += row(svgI('news'), '업데이트 소식', 'data-a="news"', nw);
    h += gHead('more', '더보기', !!EXP.more);

    var lk = function (lab, u, ext, ic, cls) { return '<a class="sx-r' + (cls || '') + '" href="' + esc(u) + '"' + (ext || fa ? ' target="_blank" rel="noopener noreferrer"' : ' data-in="1"') + '>' + (ic ? '<span class="sx-i">' + svgI(ic) + '</span>' : '') + '<span class="sx-t">' + esc(lab) + '</span></a>'; };
    h += '<div class="sx-sub sx-gs" data-sub="more"' + (EXP.more ? '' : ' hidden') + '>' + MORE.map(function (m) {
      if (!Array.isArray(m[3])) return lk(m[1], m[3], 0, m[2]);
      var xk = 'mo_' + m[0], op = !!EXP[xk];
      return '<a class="sx-r sx-mg" role="button" tabindex="0" data-x="' + xk + '" aria-expanded="' + (op ? 'true' : 'false') + '"><span class="sx-i">' + svgI(m[2]) + '</span><span class="sx-t">' + esc(m[1]) + '</span><span class="sx-cv" aria-hidden="true">›</span></a>' +
        '<div class="sx-sub sx-mo" data-sub="' + xk + '"' + (op ? '' : ' hidden') + '>' + m[3].map(function (c) { return lk(c[0], c[1], c[2], '', ' sx-r3'); }).join('') + '</div>';
    }).join('') + '</div>';
    return h;
  }

  var APPK = 'jw:app';


  function jwKey(u) { try { var x = new URL(u, location.href); return x.origin + x.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/') + x.search; } catch (e) { return ''; } }
  function markApp(href) { try { W.sessionStorage.setItem(APPK, JSON.stringify({ u: location.pathname, at: Date.now() })); W.sessionStorage.setItem('sl:fromapp', '1'); if (href) W.sessionStorage.setItem('jw:from', JSON.stringify({ to: jwKey(href), at: Date.now() })); } catch (e) {} }
  function sideClick(e) {
    var lk = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (lk && !lk.closest('.sx-wb')) { if (lk.hasAttribute('data-in')) markApp(lk.href); return; }
    var t = e.target && e.target.closest ? e.target.closest('[data-a],[data-x],[data-g],.sx-wb button') : null; if (!t) return;
    if (t.tagName === 'A' && t.hasAttribute('href')) return;
    e.preventDefault();
    var a = t.getAttribute('data-a'), x = t.getAttribute('data-x'), g = t.getAttribute('data-g'), k = t.getAttribute('data-k') || '';
    if (x) { EXP[x] = !EXP[x]; expSave(); t.setAttribute('aria-expanded', EXP[x] ? 'true' : 'false'); var sb = t.parentNode.querySelector('[data-sub="' + x + '"]'); if (sb) sb.hidden = !EXP[x]; SIDE_SIG = ''; return; }
    if (a === 'news') { if (D.getElementById('sx-news')) newsClose(); else newsOpen(); return; }
    newsClose(); GO_AT = 0; if (g !== 'P') pgClose(1); if (g && g !== 'D') scOff();
    if (t.matches('.sx-wb button')) { goHomeApp(); return; }
    if (a === 'acc') { try { if (W.__HM && typeof W.__HM.acc === 'function') W.__HM.acc(); } catch (e) {} return; }
    if (a === 'fa') { try { if (W.__HM && typeof W.__HM.fa === 'function') W.__HM.fa(); } catch (e) {} return; }
    if (a === 'in') { doLogin(); return; }
    if (a === 'out') { doLogout(); return; }
    if (t.hasAttribute('data-side')) { sideGo(t); return; }
    if (g === 'P' && t.getAttribute('data-k') === 'hqs' && W.__HM && typeof W.__HM.go === 'function' && W.__HM.go('hq')) { sideSoon(); return; }
    if (g === 'H' && W.__HM && typeof W.__HM.go === 'function' && W.__HM.go('adm')) { sideSoon(); return; }
    if (g) ssS('sl:hmk', null);
    if (g) { var h0 = ssG(HMK); ssS(HMK, g === 'H' ? Date.now() : null); if (h0 && g !== 'H') sideSoon(); }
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
    if (g === 's') { setGoSc(t.getAttribute('data-sc') || 'app'); }
  }


  function rpGo() {
    if (typeof W.rpOpen === 'function' && D.getElementById('p-talk')) { toast('파트별 업무보고를 불러오고 있어요'); try { W.rpOpen(); } catch (e) {} return; }
    try { W.sessionStorage.setItem('sl:rpgo', String(Date.now())); } catch (e) {}
    toast('직원 화면으로 넘어가서 파트별 업무보고를 열어요'); goTeam('home');
  }
  (function rpAfter(n) { setTimeout(function () { var f = 0; try { f = +W.sessionStorage.getItem('sl:rpgo') || 0; } catch (e) {} if (!f) return; if (Date.now() - f > 120000) { try { W.sessionStorage.removeItem('sl:rpgo'); } catch (e) {} return; } if (typeof W.rpOpen === 'function' && D.getElementById('p-talk')) { try { W.sessionStorage.removeItem('sl:rpgo'); W.rpOpen(); } catch (e) {} return; } if (n < 60) rpAfter(n + 1); }, 1000); })(0);

  (function pgAfter(n) { setTimeout(function () { var o = null; try { o = JSON.parse(W.sessionStorage.getItem('sl:pggo') || 'null'); } catch (e) {} if (!o || !o.k) return; if (Date.now() - (+o.t || 0) > 120000) { try { W.sessionStorage.removeItem('sl:pggo'); } catch (e) {} return; } if (TEAM && D.getElementById('p-home')) { try { W.sessionStorage.removeItem('sl:pggo'); pgOpen(o.k); } catch (e) {} return; } if (n < 300) pgAfter(n + 1); }, 200); })(0);
  var TBGO = 0;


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
    if (ah) { if (a.parentNode) a.parentNode.removeChild(a); return; }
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
  function syBk() {
    var t0 = Date.now(); try { goSet(); } catch (e) {}
    (function look() {
      var c = D.getElementById('bk-w') || D.getElementById('bk-w0') || D.getElementById('eng-sync'), d = D.getElementById('bk-sync');
      if (c && c.offsetParent !== null) { if (d) d.open = true; var sc = function () { try { var hd = D.querySelector('header,.hd,#hd,.sx-hb'), hh = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0; W.scrollTo({ top: Math.max(0, (W.scrollY || 0) + c.getBoundingClientRect().top - hh - 12), behavior: 'smooth' }); } catch (e) { try { c.scrollIntoView({ block: 'start' }); } catch (e2) {} } }; sc(); setTimeout(sc, 600); return; }
      if (Date.now() - t0 > 8000) { toast('설정 › 자동 백업에서 \'드라이브에 보이게\'를 켜요.'); return; }
      setTimeout(look, 250);
    })();
  }

  function syCard() {
    var s = D.getElementById('p-set'); if (!s || D.getElementById('sx-sync') || D.getElementById('eng-sync') || D.getElementById('bk-w') || D.getElementById('bk-w0')) return;
    var w = D.createElement('div'); w.id = 'sx-sync';
    w.innerHTML = '<h2 style="margin-top:6px">구독 AI 활용(동기화)</h2><div class="sx-syc" style="background:var(--card,#fff);border-radius:16px;padding:12px;margin:8px 0;line-height:1.6"><div>구독하면 기록이 내 구글 드라이브로 저절로 동기화돼서, 쓰고 있는 AI 앱(제미나이·ChatGPT·Claude 등)이 매일 읽고 진단·보고해 줘요. API 키가 필요 없어요.</div><button type="button" class="m" style="margin-top:8px;width:100%" data-g="Y">쓰는 법 보기</button></div>';
    w.querySelector('[data-g="Y"]').onclick = function () { syGo(); };
    var tm = s.querySelector(':scope > #cd-team-w'); s.insertBefore(w, tm ? tm.nextSibling : s.firstChild);
  }

  var TBEX = {
    '임대차': { cap: '호실별 임대차 계약 — 줄마다 적은 안내일(며칠 전)부터 홈 [지금 챙길 것]에 보이고, 계약만료 60·30·7일 전과 당일엔 더 크게 보여요. 연락상태에 연장·재계약·퇴실확정을 적으면 홈에서 빠져요.', head: ['호실', '임차인', '계약시작', '계약만료', '보증금', '월임대료', '연락상태', '비고', '안내일(며칠 전)'],
      rows: [['101', '예시상회', '2025-03-01', '2027-02-28', '30,000,000', '1,200,000', '', '', ''], ['205', '예시의원', '2024-07-01', '2027-01-20', '50,000,000', '2,000,000', '통화함, 답 기다림', '', '45'], ['B103', '예시창고', '2026-01-01', '2026-12-31', '10,000,000', '500,000', '퇴거 예정', '원상복구 확인', '']] },
    '정기점검': { cap: '정기 점검 업체·주기 — 사용이 Y인 줄은 업무일지에 검색어가 마지막으로 나온 날부터 주기일보다 오래되면 기록이 빠졌다고 알려 줘요.', head: ['업체·점검', '주기일', '업무일지 검색어(정규식)', '사용', '비고'],
      rows: [['승강기 자체점검(예시 업체)', '30', '승강기|엘리베이터', 'Y', '매달'], ['저수조 청소', '180', '저수조', 'Y', '반기 1회'], ['소방 작동점검', '365', '작동점검', 'Y', '종합점검과 다른 달'], ['정화조 청소', '365', '정화조', 'Y', '']] }
  };
  function tbEx(name) {
    var x = TBEX[name]; if (!x) return false;
    try { syClose(); } catch (e) {} var o0 = D.getElementById('sx-tbx'); if (o0) o0.remove();
    var td = 'padding:6px 8px;border-bottom:1px solid var(--ln,#e5e7eb);white-space:nowrap;text-align:left';
    var ov = D.createElement('div'); ov.id = 'sx-tbx'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', name + ' 표 예시');
    ov.innerHTML = '<div data-sclose="1" style="position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:2147483000"></div><div style="position:fixed;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:var(--card,#fff);color:var(--tx,#111827);border-radius:16px 16px 0 0;padding:12px 16px;z-index:2147483001;max-width:720px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>' + esc(name) + ' 표 · 예시</b><button type="button" class="sx-shx" data-sclose="1" style="min-height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--ln,#d1d5db);background:transparent;color:inherit;font:inherit">닫기</button></div>'
      + '<p style="margin:6px 0 10px;color:var(--mu,#6b7280);font-size:14px;line-height:1.5">' + esc(x.cap) + '</p><div style="overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--ln,#e5e7eb);border-radius:12px"><table style="border-collapse:collapse;font-size:13px;min-width:100%"><thead><tr>' + x.head.map(function (h) { return '<th style="' + td + ';background:var(--bg,#f3f4f6)">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>'
      + x.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td style="' + td + '">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'
      + '<p style="margin:10px 0 4px;color:var(--mu,#6b7280);font-size:13px;line-height:1.5">지어낸 예시예요. 시작하면 설정 › 현장 설정의 표 목록에서 내 현장 표를 열어 줄을 더하고 고쳐요.</p></div>';
    D.body.appendChild(ov);
    ov.addEventListener('click', function (e) { var t = e.target && e.target.closest ? e.target.closest('[data-sclose]') : null; if (t) ov.remove(); });
    try { ov.querySelector('.sx-shx').focus(); } catch (e) {}
    return true;
  }
  function tbGo(name) {
    var me = ++TBGO, t0 = Date.now();
    try { if (TEAM) goSet(); else if (typeof W.show === 'function') W.show('ctl'); } catch (e) {}
    toast(name + ' 표를 여는 중이에요');
    (function look() {
      if (me !== TBGO) return;
      var b = [].filter.call(D.querySelectorAll('.cd-set-tb'), function (x) { return x.getAttribute('data-t') === name; })[0];
      if (b) { var p = b.parentNode; while (p && p !== D.body) { if (p.tagName === 'DETAILS') p.open = true; if (p.hidden) p.hidden = false; p = p.parentNode; } try { b.click(); } catch (e) {} var tn = 0, sc = function () { var x = D.getElementById('cd-set-tab') || b; try { var hd = D.querySelector('header,.hd,#hd,.sx-hb'), hh = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0; W.scrollTo({ top: Math.max(0, (W.scrollY || 0) + x.getBoundingClientRect().top - hh - 12), behavior: 'smooth' }); } catch (e) { try { x.scrollIntoView({ block: 'start' }); } catch (e2) {} } }; (function wt() { var bx = D.getElementById('cd-set-tab'); if ((!bx || !bx.querySelector('table')) && ++tn < 24) { setTimeout(wt, 250); return; } sc(); setTimeout(sc, 700); setTimeout(sc, 1600); })();       return; }
      if (Date.now() - t0 > 2500 && tourNow()) { if (!tbEx(name)) toast('예시 화면에는 ' + name + ' 표 예시가 없어요 · 시작하면 설정의 표 목록에서 열려요', 5000); return; }
      if (Date.now() - t0 > 30000) { toast('설정 › 현장 설정의 표 목록에서 ' + name + '을 눌러 주세요.'); return; }
      setTimeout(look, 500);
    })();
  }
  var SIDE_SIG = '';
  function sideDraw() {
    var sd = D.getElementById('sx-side'); if (!sd) return;
    var h = sideHtml(); if (h === SIDE_SIG) return;
    var ae = D.activeElement, fk = ae && sd.contains(ae) ? (ae.getAttribute('data-g') || '') + '|' + (ae.getAttribute('data-k') || '') + '|' + (ae.getAttribute('data-x') || '') + '|' + (ae.getAttribute('data-a') || '') : null;
    SIDE_SIG = h; sd.innerHTML = h;
    if (fk) { var c = [].filter.call(sd.querySelectorAll('[data-g],[data-x],[data-a]'), function (y) { return (y.getAttribute('data-g') || '') + '|' + (y.getAttribute('data-k') || '') + '|' + (y.getAttribute('data-x') || '') + '|' + (y.getAttribute('data-a') || '') === fk; })[0]; if (c) try { c.focus(); } catch (e) {} }
    if (loginSt() === 'in' && W.__CDP && typeof W.__CDP.mail === 'function' && !(who() || {}).mail && !sideDraw.m) { sideDraw.m = 1; try { W.__CDP.mail().then(function () { sideDraw(); }, function () {}); } catch (e) {} }
  }
  var SQ = 0;
  function sideSoon() { if (SQ) return; SQ = 1; setTimeout(function () { SQ = 0; sideDraw(); phDraw(); try { ahmSync(); titleFix(); symLab(); } catch (e) {} try { syCard(); lawLink2(); } catch (e) {} }, 50); }

  function wideExtra(bar) {
    var on = wideMq(), sd = D.getElementById('sx-side');
    phSet(!on && !!W.matchMedia);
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

      try { if (W.MutationObserver) { var mo = new MutationObserver(sideSoon); mo.observe(bar.el, { attributes: true, childList: true, subtree: true, characterData: true }); [].forEach.call(D.querySelectorAll('main > section'), function (p) { mo.observe(p, { attributes: true, attributeFilter: ['class'] }); }); } } catch (e) {}
      try { var mq = W.matchMedia(WIDE_MQ), ch = function () { var b = wideBar(); if (b) wideExtra(b); }; if (mq.addEventListener) mq.addEventListener('change', ch); else if (mq.addListener) mq.addListener(ch); } catch (e) {}
      setTimeout(sideSoon, 1500); setTimeout(sideSoon, 4000); setTimeout(sideSoon, 8000);
    }
    return true;
  }
  function wideBoot() { if (!WIDE_ON) return; var n = 0, tick = function () { if (wideSet()) return; if (++n < 40) setTimeout(tick, 250); }; if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else tick(); }
  try { wideBoot(); } catch (e) {}
  try { W.addEventListener('sl:tel', function () { SIDE_SIG = ''; sideSoon(); }); } catch (e) {}




  var PH = false, PH_SIG = '', BT_H = 58;
  var PH_CSS = '#sx-bt,#sx-bt-sp,#sx-fab{display:none}' +
    '@media (max-width:1023.98px){' +
    'html.sxph body>nav{display:none!important}' +
    'html.sxph #sx-bt{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:8;height:' + BT_H + 'px;box-sizing:content-box;padding:0 0 env(safe-area-inset-bottom);margin-bottom:var(--sl-dh,0px);background:var(--card,#fff);border-top:1px solid var(--ln,#e5e7eb)}html:has(#sx-pg) #sx-bt,html:has(#sx-news) #sx-bt{z-index:31}' +


    '#sl-demo .v{display:none!important}' +
    'html.sxph #sx-bt{margin-bottom:0!important}' +
    'html.sxph{--sl-dh:0px!important}html.sxph #sl-demo{position:static!important;left:auto!important;right:auto!important;bottom:auto!important;transform:none;display:flex;height:44px!important;width:max-content;max-width:calc(100% - 24px);margin:10px auto 6px;padding:0 4px 0 14px!important;border:1px solid #fcd34d;border-radius:22px;background:#fffbeb!important;color:#78350f!important;box-shadow:none;font-size:13.5px!important}' +
    'html.sxph #sl-demo .l{display:none!important}html.sxph #sl-demo button{min-height:36px!important;color:#92400e!important}html.sxph #sl-demo button.p{background:#0f766e!important;color:#fff!important}' +
    '@media (prefers-color-scheme:dark){html.sxph #sl-demo{background:#3a2a05!important;color:#fde68a!important;border-color:#5a4210}html.sxph #sl-demo button{color:#fcd34d!important}}' +
    'html.sxph #sx-bt .sx-b{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:0 2px;font-size:11.5px;line-height:14px;color:var(--mu,#6B7280)!important;text-decoration:none!important;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}' +
    'html.sxph #sx-bt .sx-b.on{color:var(--c-pri-tx,#0F766E)!important;font-weight:700}' +

    'html.sxph #sx-bt .sx-b.sx-bc{color:var(--c-pri-tx,#0F766E)!important;font-weight:700}html.sxph #sx-bt .sx-bc .sx-bi{width:46px;height:46px;margin-top:-18px;border-radius:50%;background:var(--c-pri,#0F766E);color:#fff;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(15,118,110,.35)}html.sxph #sx-bt .sx-bc .sx-bi svg{width:26px;height:26px}' +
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
    '#sx-sh .sx-mo .sx-r3{padding-left:60px;font-size:15px}' +
    '#sx-sh .sx-r.on{background:var(--c-pri-soft,rgba(15,118,110,.08));color:var(--c-pri-tx,#0F766E)!important;font-weight:700}' +

    '#sx-sh .sx-r{min-height:52px;font-weight:600;gap:12px}#sx-sh .sx-r .sx-i{color:var(--c-pri,#0F766E);flex-basis:28px}#sx-sh .sx-r svg{width:22px;height:22px}#sx-sh .sx-gh{font-size:15px;font-weight:700;letter-spacing:0}' +
    '#sx-sh .sx-r:focus-visible{outline:2px solid var(--c-pri,#0F766E);outline-offset:-2px}' +
    '#sx-sh .sx-shx:focus:not(:focus-visible),#sx-sh .sx-r:focus:not(:focus-visible){outline:none!important;box-shadow:none!important}' +
    '#sx-sh .sx-sep{height:1px;margin:6px;background:var(--ln,#e5e7eb)}' +
    '#sx-sh .sx-gh{min-height:40px;margin-top:4px;font-size:13px;font-weight:800;letter-spacing:.3px;color:var(--mu,#6B7280)!important}#sx-sh .sx-gs .sx-r{padding-left:12px;font-size:16px}#sx-sh .sx-gh.sx-ghon{color:var(--c-pri-tx,#0F766E)!important}#sx-sh .sx-gs{margin:0 0 4px 14px;padding-left:4px;border-left:2px solid var(--ln,#e5e7eb)}#sx-sh .sx-gs .sx-r{padding-left:8px}#sx-sh .sx-gs .sx-mo{margin:0 0 2px 22px;padding-left:4px;border-left:2px solid var(--ln,#e5e7eb)}#sx-sh .sx-gs .sx-mo .sx-r3{padding-left:8px}#sx-sh .sx-r .sx-t{white-space:normal;word-break:keep-all}' +
    '#sx-sh .sx-ac{display:flex;align-items:center;gap:8px;margin:0 0 4px;padding:6px 12px;font-size:13px;color:var(--mu,#6B7280)}#sx-sh .sx-ac .sx-am{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#sx-sh .sx-ac button{flex:none;min-height:44px;width:auto;margin:0;padding:0 14px;border:1px solid var(--ln,#d1d5db);border-radius:10px;background:none;font:inherit;font-size:14px;font-weight:600;color:var(--tx,#111827);cursor:pointer}#sx-sh .sx-ac button.p{width:100%;border-color:var(--c-pri,#0F766E);color:var(--c-pri-tx,#0F766E)}' +
    '@media print{#sx-bt,#sx-bt-sp,#sx-fab,#sx-sh{display:none!important}}';


  var PH_G = [['per', '개인', ''], ['staff', '직원(팀)', 'team'], ['adm', '관리자', 'bld'], ['hq', '본사', 'brief']];

  var T0 = Date.now();
  function tadmOk() { try { return !!(TEAM && W.__HM && typeof W.__HM.tadmOk === 'function' && W.__HM.tadmOk()); } catch (e) { return false; } }
  function admShow() { var c = canAdm() || tadmOk(); try { if (c) W.localStorage.setItem('sl:sxca', '1'); else if (Date.now() - T0 < 8000 && W.localStorage.getItem('sl:sxca') === '1') return true; else W.localStorage.removeItem('sl:sxca'); } catch (e) {} return c; }
  function phItems() {
    var G = groups({}), L = [];
    G.top.forEach(function (r) { L.push({ a: r.a, lab: r.lab, ic: r.ic, on: r.on, dot: r.dot }); });
    PH_G.forEach(function (g) {
      var rows = g[0] === 'hq' ? (G.hqOne ? [{ on: pgKind() === 'hqs', dot: false }] : []) : G[g[0]]; if (!rows || !rows.length) return;
      var ic = g[2] ? svgI(g[2]) : tabI('오늘');

      if (!tourNow() && (g[0] === 'hq' || (g[0] === 'adm' && !admShow()))) return;
      var hmk = W.__HM && typeof W.__HM.cur === 'function' ? W.__HM.cur() : '';
      var toHome = g[0] !== 'staff' ? !!hmk || !!(W.__HM && W.__HM.ok && W.__HM.ok(g[0])) : rows.some(function (r) { return /data-g="t"/.test(r.a); });
      var onx = hmk && g[0] !== 'staff' ? hmk === g[0] : hmk && g[0] === 'staff' ? false : rows.some(function (r) { return r.on; });
      L.push({ a: 'data-a="grp" data-k="' + g[0] + '"' + (toHome ? '' : ' aria-haspopup="dialog"'), lab: g[1], ic: ic, on: onx, dot: rows.some(function (r) { return r.dot; }) || (g[0] === 'staff' && !TEAM && dotTeam()) });
    });

    if ((TEAM && W.__TH && typeof W.__TH.cap === 'function') || (!TEAM && W.__HM && typeof W.__HM.cap === 'function')) L.splice(Math.floor((L.length + 1) / 2), 0, { a: 'data-a="mk" class="sx-bc"', lab: '적기', ic: svgI('plus'), on: false, dot: false, c: 1 });
    L.push({ a: 'data-a="more" aria-haspopup="dialog"', lab: '메뉴', ic: svgI('menu'), on: false, dot: false });
    return { list: L, skip: [] };
  }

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
    if (a === 'grp' && k === 'staff' && staffHome()) return;
    if (a === 'grp' && k !== 'staff') { try { if (W.__HM && typeof W.__HM.go === 'function' && W.__HM.go(k)) { newsClose(); pgClose(1); sheetClose(); sideSoon(); return; } } catch (e) {} }
    if (a === 'mk') { try { if (TEAM && W.__TH && typeof W.__TH.cap === 'function') { W.__TH.cap(); return; } if (!TEAM && W.__HM && typeof W.__HM.cap === 'function') { W.__HM.cap(); return; } } catch (e) {} }
    if (a === 'grp') { sheetOpen(k); return; }
    if (g === 'tel') { telGo(); return; }
    if (a === 'rec') { recGo(); return; }
    newsClose(); pgClose(1); GO_AT = 0; if (g) { ssS(HMK, null); scOff(); }
    if (g === 'a') { if (TEAM) goAdm(k); else if (typeof W.show === 'function') W.show(k); }
    else if (g === 't') goTeam(k);
    else if (g === 'T') goTeam('');
    sideSoon();
  }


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

  function sheetClose() { var ov = D.getElementById('sx-sh'); if (!ov) return; ov.remove(); W.removeEventListener('keydown', sheetKey); fabDraw(); try { var m = D.querySelector('#sx-bt [data-a="more"]'); if (m) m.focus(); } catch (e) {} }

  function grpHtml(k) { var G = groups({}); if (k === 'hq') return row(svgI('brief'), '본사 홈', 'data-g="P" data-k="hqs"', pgKind() === 'hqs' || (W.__HM && W.__HM.cur && W.__HM.cur() === 'hq')); if (k === 'adm' && canAdm()) return admTwo(G.adm || [], pgKind()); return (G[k] || []).map(function (r) { return row(r.ic, r.lab, r.a, r.on, null, r.dot); }).join(''); }
  function sheetKey(e) { if (e.key === 'Escape') sheetClose(); }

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
      if (t.hasAttribute('data-x')) { sideClick(e); return; }
      if (t.tagName === 'A' && t.hasAttribute('href')) { sideClick(e); setTimeout(sheetClose, 0); return; }
      sideClick(e); sheetClose(); sideSoon();
    });
    ov.addEventListener('keydown', keyAct);
    W.addEventListener('keydown', sheetKey);
    fabDraw();
    try { ov.querySelector('.sx-shx').focus(); } catch (e) {}
  }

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

    PH_SIG = ''; phDraw();
  }



  var ORG = [
    { h: '혼자 쓰기', d: '팀 없이 혼자 관리하는 소장·관리자', n: [['혼자 쓰는 소장 · 관리자', 'per', '개인 홈 · 모든 기능']] },
    { h: '현장 (아파트 · 건물)', d: '소장 아래 네 팀 · 팀장은 자기 팀만, 직원은 맡은 칸만', top: ['소장', 'adm', '관리자 홈 · 네 팀 전부'], cols: [
      ['관리', [['관리팀장', 't:관리', '관리팀 관리자 홈'], ['관리대리 · 서무 · 경리', 'staff', '직원 화면']]],
      ['시설', [['시설팀장 · 과장', 't:시설', '시설팀 관리자 홈'], ['대리 · 주임 · 기사', 'staff', '직원 화면']]],
      ['경비', [['경비팀장', 't:경비', '경비팀 관리자 홈'], ['경비원', 'staff', '직원 화면']]],
      ['미화', [['미화팀장', 't:미화', '미화팀 관리자 홈'], ['미화원', 'staff', '직원 화면']]]] },
    { h: '본사 (예시 · 준비 중)', d: '여러 현장을 한곳에서 보는 화면', n: [['사장 · 부사장', 'hq', '본사 홈'], ['지부장', 'hq', '본사 홈'], ['본사 경리 · 서무 · 관리부서', 'hq', '본사 홈']] }
  ];
  function orgCss() {
    if (D.getElementById('sx-org-css')) return;
    var c = D.createElement('style'); c.id = 'sx-org-css';
    c.textContent = '#sx-org{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.45);display:flex;align-items:flex-end;justify-content:center}' +
      '#sx-org .og-b{background:var(--card,#fff);color:var(--g-900,#111827);width:100%;max-width:640px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom))}' +
      '@media (min-width:700px){#sx-org{align-items:center}#sx-org .og-b{border-radius:20px}}' +
      '#sx-org .og-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}#sx-org .og-x.og-xt{display:block;flex:none;width:40px;min-height:40px;height:40px;margin:-6px -6px 0 0;padding:0;border:0;border-radius:20px;background:transparent;color:inherit;font-size:20px;line-height:40px;cursor:pointer}' +
      '#sx-org h2{font-size:20px;margin:0 0 4px}#sx-org .og-d{font-size:14px;color:var(--g-700,#4b5563);margin:0 0 12px}' +
      '#sx-org .og-s{border:1px solid var(--g-200,#e5e7eb);border-radius:16px;padding:12px;margin-top:10px}#sx-org .og-h{font-weight:700;font-size:15px}#sx-org .og-sd{font-size:13px;color:var(--g-700,#4b5563);margin:2px 0 8px}' +
      '#sx-org button.og-n{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;min-height:52px;margin:6px 0 0;padding:8px 12px;border:1px solid var(--g-300,#d1d5db);border-radius:12px;background:var(--card,#fff);color:inherit;font:inherit;text-align:left;cursor:pointer}' +
      '#sx-org button.og-n b{font-size:15px}#sx-org button.og-n span{font-size:12px;color:var(--pri,#0F766E)}#sx-org button.og-top{border-color:var(--pri,#0F766E);border-width:2px}' +
      '#sx-org .og-c{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px;padding-top:8px;border-top:2px solid var(--g-200,#e5e7eb)}@media (min-width:560px){#sx-org .og-c{grid-template-columns:repeat(4,minmax(0,1fr))}}' +
      '#sx-org .og-ct{font-size:13px;font-weight:700;color:var(--g-700,#4b5563);text-align:center}#sx-org .og-col{border-left:2px solid var(--g-200,#e5e7eb);padding-left:8px}' +
      '#sx-org .og-x{display:block;width:100%;min-height:48px;margin-top:14px;border-radius:12px;border:1px solid var(--g-300,#d1d5db);background:transparent;color:inherit;font:600 15px/1 inherit;cursor:pointer}' +
      '@media (prefers-color-scheme:dark){#sx-org .og-b,#sx-org button.og-n{background:var(--card,#161b26);color:var(--g-900,#e5e7eb)}}';
    D.head.appendChild(c);
  }
  function orgBtn(n, top) { return '<button type="button" class="og-n' + (top ? ' og-top' : '') + '" data-og="' + esc(n[1]) + '"><b>' + esc(n[0]) + '</b><span>' + esc(n[2]) + ' ›</span></button>'; }
  function orgClose() { var o = D.getElementById('sx-org'); if (o) o.remove(); W.removeEventListener('keydown', orgKey); }
  function orgKey(e) { if (e.key === 'Escape') orgClose(); }
  function orgOpen() {
    if (!tourNow()) return false;
    orgCss(); orgClose();
    var h = '<div class="og-b" role="dialog" aria-modal="true" aria-labelledby="sx-org-h"><div class="og-hd"><h2 id="sx-org-h">누구 화면으로 볼까요</h2><button type="button" class="og-x og-xt" aria-label="닫기">✕</button></div><p class="og-d">직급마다 보이는 화면이 달라요. 사람을 누르면 그 사람이 보는 화면이 열려요.</p>';
    ORG.forEach(function (g) {
      h += '<div class="og-s"><div class="og-h">' + esc(g.h) + '</div><div class="og-sd">' + esc(g.d) + '</div>';
      if (g.top) h += orgBtn(g.top, 1) + '<div class="og-c">' + g.cols.map(function (c) { return '<div class="og-col"><div class="og-ct">' + esc(c[0]) + '</div>' + c[1].map(function (n) { return orgBtn(n); }).join('') + '</div>'; }).join('') + '</div>';
      else h += g.n.map(function (n) { return orgBtn(n); }).join('');
      h += '</div>';
    });
    h += '<button type="button" class="og-x">닫고 지금 화면 보기</button></div>';
    var o = D.createElement('div'); o.id = 'sx-org'; o.innerHTML = h;
    o.addEventListener('click', function (e) {
      if (e.target === o || (e.target.closest && e.target.closest('.og-x'))) { orgClose(); return; }
      var b = e.target.closest && e.target.closest('button[data-og]'); if (b) orgGo(b.getAttribute('data-og'));
    });
    D.body.appendChild(o); W.addEventListener('keydown', orgKey);
    try { var bx = o.querySelector('.og-b'); bx.setAttribute('tabindex', '-1'); bx.style.outline = 'none'; bx.focus({ preventScroll: true }); } catch (e) {}
    return true;
  }
  function orgGo(k) {
    orgClose(); try { pgClose(1); } catch (e) {}
    var HM = W.__HM || {};
    if (k === 'per' || k === 'adm' || k === 'hq') { ssS('sl:tadmv', null); try { if (typeof HM.go === 'function' && HM.go(k)) return; } catch (e) {} if (k === 'hq') { pgOpen('hqs'); return; } goAdm('home'); return; }
    if (k.indexOf('t:') === 0) {
      ssS('sl:tadmv', k.slice(2));
      if (TEAM) { pgOpen('tadm'); return; }
      try { W.sessionStorage.setItem('sl:pggo', JSON.stringify({ k: 'tadm', t: Date.now() })); } catch (e) {}
      goTeam('home'); return;
    }
    ssS('sl:tadmv', null);
    if (TEAM) { try { if (typeof W.tab === 'function') W.tab('home'); } catch (e) {} return; }
    goTeam('home');
  }

  setTimeout(function () { try { if (tourNow() && W.sessionStorage.getItem('sl:orgfirst')) { W.sessionStorage.removeItem('sl:orgfirst'); orgOpen(); } } catch (e) {} }, 1600);
  W.__SX = { org: orgOpen, scope: function (k) { if (k) { scSet(k); run(); } return SCOPE; }, run: run, open: function (v) { OPEN = v !== false; run(); }, move: moveOpen, pg: function (k) { pgOpen(k); }, tl: function (t) { TL.tab = t || 'pt'; pgOpen('tlg'); }, staffRows: staffRows, goRow: goRow, groups: function () { return groups({}); }, tabs: function () { return phItems().list.map(function (x) { return x.lab; }); }, tour: function () { return tourNow(); }, canAdm: function () { return canAdm(); }, team: function () { return teamKnown(); }, adm: function (p) { goAdm(p); }, login: function () { doLogin(); }, logout: function () { doLogout(); }, pgClose: function () { pgClose(1); } };

  if (SL.F && SL.F.sub && !W.__SUB) { var sbs = D.createElement('script'); sbs.src = SL.F.sub; sbs.async = true; (D.head || D.documentElement).appendChild(sbs); }
  var t = null, obs = function () { clearTimeout(t); t = setTimeout(run, 60); };
  function hook() { var sec = D.getElementById(SEC); if (!sec) return false; try { new MutationObserver(function (ms) { if (!busy) obs(); }).observe(sec, { childList: true, subtree: true }); } catch (e) {} run(); return true; }
  if (!hook()) D.addEventListener('DOMContentLoaded', function () { hook() || setTimeout(hook, 800); });
  try { scWrap(); setInterval(scTick, 600); } catch (e) {}
})();

;







(function () {
  'use strict';
  var W = window, D = document, SL = W.__SL || {}, ME = SL.me ? SL.me() : null;
  if (!ME || W.__TH) return;

  var PERS = ME.m !== 'team';
  var TH = W.__TH = { on: true, data: null, side: 'in', at: 0, busy: 0 };
  var GRAY = '#56616D', RED = '#B42318';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(t) { try { W.toast(t, 3500); } catch (e) {} }
  function fav() { try { return typeof FAV !== 'undefined' ? FAV : null; } catch (e) { return null; } }
  function cat() { try { hideWrap(); return typeof W.favCat === 'function' ? W.favCat() : {}; } catch (e) { return {}; } }
  function has(k) { return !!cat()[k]; }




  var WK = [['시설', /전기|기계|시설|설비|소방|영선|건축|통신|승강|보일러|펌프|공무/], ['경비', /경비|보안|주차|순찰|방범/], ['미화', /미화|청소|환경|소독|방역|조경|분리수거|쓰레기/], ['선임', /선임|안전관리자/], ['민원', /민원/], ['검침', /검침|계량/]];
  var WK_ALL = WK.map(function (x) { return x[0]; });
  var WK_Q = { '시설': [['eq', '설비 점검', 'grid'], ['wp', '작업허가', 'pen'], ['stock', '재고', 'grid']], '경비': [['tlg', '경비일지', 'pen'], ['roster', '근무표', 'cal']], '미화': [['photo', '구역 사진', 'cam'], ['stock', '소모품', 'grid']],
    '선임': [['duty', '업무분장·선임', 'cal']], '민원': [['cw', '민원', 'talk']], '검침': [['mt', '계량기 검침', 'clock']] };


  var CWP = ['시설', '경비', '미화', '관리'];
  function cwHasP(x) { return !!x && Object.prototype.hasOwnProperty.call(x, 'part'); }

  var CWG = [['시설', /누수|물이 ?(새|떨어)|배관|수도|온수|난방|보일러|변기|하수|막혔|막힘|전등|조명|전기|정전|콘센트|차단기 내려|엘리베이터|승강기|도어 ?클로저|도어락|문이 안|방수|천장|벽 ?균열/], ['경비', /주차|차단기|택배|출입|방문객|순찰|cctv|CCTV|도난|분실/], ['미화', /청소|쓰레기|분리수거|악취|냄새|오물|얼룩|낙엽|눈 ?치우|토사물/]];


  function cwStaffOf(h) {
    if (!h || !Array.isArray(h.partsOn)) return null;
    var src = h.partsOn.slice();
    ((h.org && h.org.parts) || []).forEach(function (pt) { if (pt && (pt.leads || []).length) src.push(pt.name); });
    (h.duties || []).forEach(function (d) { if (d && (d.who || d.sub)) src.push([d.task, d.kind, d.part].join(' ')); });
    return CWP.filter(function (k) { return src.some(function (q) { q = String(q || ''); return k === '관리' ? /관리|경리|서무|사무/.test(q) && !/시설|설비/.test(q) : wkOf(q).indexOf(k) >= 0; }); });
  }
  function cwOn(p) { return !!p && !!TH.cwStaff && TH.cwStaff.indexOf(p) >= 0; }



  var CWGD = [
    [/가스 ?냄새|가스 ?샌|가스 ?누/, '가스 냄새', ['콕·중간밸브·용기밸브를 잠그고 창문과 문을 열어 환기해요', '환풍기·선풍기·전등 스위치 같은 전기 기구는 만지지 않아요(불꽃)', '도시가스사나 LPG 판매점에 점검을 받은 뒤 다시 써요. 크면 119에 알리고 이웃에도 알려요'], '밸브를 잠그고 창문을 열어 두세요. 스위치는 만지지 말아 주세요. 바로 가겠습니다.', '인천소방본부 가스사고 행동요령(2009 보도자료, 최신 안내와 함께 볼 것)', 'https://www.incheon.go.kr/119/NE030401/1287083'],
    [/갇|엘리베이터.*멈|승강기.*멈|엘베.*멈/, '승강기 갇힘', ['안에 있는 사람과 인터폰·비상벨로 계속 이야기하며 안심시켜요', '억지로 문을 열거나 직접 꺼내지 않아요. 유지관리업체와 119에 바로 알려요', '관리사무소와 연결이 안 된 사람은 승강기 번호 일곱 자리를 119에 알리면 위치를 찾을 수 있어요'], '구조 인력이 오고 있어요. 문을 억지로 열지 말고 안에서 기다려 주세요.', '도봉구청 재난유형별 행동요령(엘리베이터에 갇혔을 때)', 'https://www.dobong.go.kr/Contents.asp?code=10010083&tab=16'],
    [/화재 ?경보|비상벨|경보가 ?울|사이렌/, '화재경보 울림', ['수신기에서 어느 구역인지 보고 그 자리에 먼저 가서 불인지 확인해요', '불이 아니면(비화재보) 원인(습기·먼지·조리 연기)을 적고 감지기를 살펴요(고장사례의 \'비화재보\' 줄)', '불이면 119 신고와 대피 방송이 먼저예요'], '경보가 울린 곳을 확인하고 있어요. 확인되면 바로 방송하겠습니다.', '', ''],
    [/정전|전기가 ?나갔|전기 ?안 ?들어|불이 ?다 ?꺼/, '정전', ['우리 집만인지 이웃도 같이인지 먼저 물어요', '우리 집만이면 플러그를 빼고 스위치를 끈 뒤 분전반 누전차단기·개폐기를 확인해요. 세대 안 설비 문제면 전기공사업체에 수리를 맡겨요', '이웃도 같이면 단지 설비나 한전 선로 문제일 수 있어요. 한전 신고는 국번 없이 123이에요'], '우리 세대만인지 확인해 볼게요. 단지 설비 문제면 바로 복구하고 알려 드릴게요.', '도봉구청 재난유형별 행동요령(정전 및 전력부족)', 'https://www.dobong.go.kr/Contents.asp?code=10010083&tab=16'],
    [/층간|윗집.*(쿵|소리|소음)|발망치|뛰는 소리/, '층간소음', ['언제·어떤 소리인지(뛰는 소리, 음향기기 등) 날짜와 시각을 받아 적어요', '관리주체는 소음을 낸 세대에 중단을 권고하고, 사실 확인을 위해 세대 안 확인 등 조사를 할 수 있어요', '권고 뒤에도 계속되면 층간소음관리위원회 조정을 안내해요(700세대 이상 의무관리 단지는 위원회를 꼭 둬요)', '욕실·화장실 급배수 소리와 사람 목소리는 층간소음 기준의 대상이 아니에요'], '기록해 두신 날짜와 시각을 바탕으로 해당 세대에 먼저 말씀드리고 결과를 알려 드릴게요.', '기준(노력 기준, dB(A)): 뛰는 소리 1분 등가 주간 39·야간 34, 최고 주간 57·야간 52 / 음향기기 5분 등가 주간 45·야간 40 (주간 06~22시). 공동주택관리법 제20조, 공동주택 층간소음의 범위와 기준에 관한 규칙 제3조·별표', 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1890/2-1-1-5/parsed/content.view.html'],
    [/흡연|담배|담배 ?냄새|베란다.*냄새/, '간접흡연(발코니·화장실)', ['어디서(발코니, 화장실, 복도) 언제 냄새가 나는지 적어요', '피해 세대가 요청하면 관리주체는 흡연 세대에 중단을 권고하고, 사실 확인을 위한 조사를 할 수 있어요', '복도·계단·엘리베이터·지하주차장은 세대 절반 이상이 신청하면 시·군·구가 금연구역으로 정할 수 있어요(발코니는 대상이 아니에요)'], '말씀하신 곳과 시간대를 적어 두었어요. 해당 세대에 권고하고 알려 드릴게요.', '공동주택관리법 제20조의2, 국민건강증진법 제9조제5항. 간접흡연은 공동주택관리분쟁조정위원회 조정 대상이 아니에요', 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1409/1-1-3-3/parsed/content.view.html'],
    [/개 ?짖|강아지|반려|애완|고양이|배설물|개똥/, '반려동물(짖음·배설물)', ['단지 관리규약에서 반려동물 규정을 먼저 봐요', '공동주거생활에 피해를 주는 가축 사육은 관리주체 동의 사항이에요(장애인 보조견은 빼요)', '외출 때 생긴 배설물은 바로 치워야 하고, 소변은 엘리베이터·계단 같은 공용 공간 것도 포함돼요'], '관리규약을 확인하고 해당 세대에 안내드릴게요.', '공동주택관리법 시행령 제19조제2항제4호, 동물보호법 제16조제2항(배설물 수거, 어기면 50만원 이하 과태료 제101조)', 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1409/1-1-2-7/parsed/content.view.html'],
    [/관리비|고지서|부과/, '관리비 문의', ['관리비 내역은 다음 달 말일까지 단지 홈페이지·동별 게시판·공동주택관리정보시스템에 공개돼요. 어디서 보는지 안내해요', '세대별 부과 내역과 미납 세대는 게시판에 공개하지 않아요', '항목별 계산이 궁금하면 경리 담당에게 넘겨 답하게 해요'], '이번 달 내역은 게시판과 관리정보시스템에서 보실 수 있어요. 궁금한 항목은 확인해서 알려 드릴게요.', '공동주택관리법 제23조제4항, 시행령 제23조 (이 앱 안내 글 \'관리비 공개\')', 'https://aisc.company/guide/공동주택-관리비-공개-다음-달-말일까지/'],
    [/하자|입주.*(불량|갈라|들뜸)|새 ?집.*(불량|하자)/, '하자(세대 안)', ['사진과 날짜를 남기고, 집을 넘겨받은 날부터 담보책임기간 안인지 봐요', '세대 안 하자는 입주자가 청구하고 관리사무소에 대신 맡길 수 있어요. 공용부분은 입주자대표회의·관리주체 쪽이에요', '청구를 받은 사업주체는 15일 안에 고치거나 언제 고칠지 서면으로 알려야 해요. 15일째에 답이 왔는지 봐요'], '사진을 찍어 하자 청구에 넣고, 시공사 답을 받으면 알려 드릴게요.', '공동주택관리법 제36조제3항, 시행령 제38조제2항 (이 앱 안내 글 \'하자보수 청구\')', 'https://aisc.company/guide/공동주택-하자보수-청구-15일-이내-보수-또는-계획-통보/'],
    [/벌레|바퀴|모기|소독|해충|방역/, '벌레·소독', ['300세대 이상 단지는 법으로 정한 소독을 해요. 4~9월은 3개월에 한 번, 10~3월은 6개월에 한 번이에요', '다음 소독 날짜를 안내하고, 공용부에 벌레가 많으면 추가 방역을 검토해요'], '다음 단지 소독 날짜를 알려 드릴게요. 공용부는 확인해 볼게요.', '감염병예방법 시행규칙 제36조제4항·별표 7 (이 앱 안내 글 \'소독\')', 'https://aisc.company/guide/소독-의무-시설-공동주택-300세대-이상-사무실-2천제곱미터/'],
    [/누수|물이 ?샌|물샘|천장.*물|물 ?떨어/, '누수(윗집·배관)', ['젖은 곳 사진과 날짜를 남기고, 윗집 욕실·배관에서 물을 쓸 때 심해지는지 봐요', '윗집 세대 안 문제인지 공용 배관인지 원인을 먼저 확인해요. 원인이 나오기 전엔 누구 책임이라고 말하지 않아요', '필요하면 누수 탐지 업체를 부르고 결과를 두 세대에 같이 알려요'], '원인을 먼저 확인해야 해서, 윗집과 시간을 맞춰 함께 보겠습니다.', '', ''],
    [/물이 ?안 ?나|단수|수압|물줄기/, '물이 안 나옴·수압', ['우리 집만인지 여러 세대인지 먼저 물어요', '여러 세대면 저수조 수위·가압 펌프 압력을 봐요(고장사례의 \'물줄기가 약하다\' 줄)', '단지 공사나 상수도 공급 문제면 안내문으로 알려요'], '여러 세대인지 확인하고, 설비 문제면 바로 손보겠습니다.', '', ''],
    [/난방|보일러|추워|온수 ?안/, '난방·온수 안 됨', ['보일러 에러 코드와 난방수 압력계를 같이 물어요(고장사례의 \'보일러 에러\' 줄)', '세대 보일러는 제조사 서비스, 중앙·지역난방은 관리사무소 설비를 봐요'], '에러 번호를 알려 주시면 맞는 곳에 바로 연결해 드릴게요.', '', ''],
    [/막힘|역류|하수|배수|변기 ?막/, '배수 막힘·역류', ['1층 역류면 공용 배수관 아래쪽 막힘일 수 있어요. 윗세대에 물 사용을 잠시 줄여 달라고 안내해요', '세대 안 막힘인지 공용 배관인지 먼저 가려요'], '원인을 확인할 때까지 물 사용을 잠시 줄여 주세요.', '', ''],
    [/전등|조명|불이 ?안|센서등/, '공용 조명 고장', ['위치(동·층·계단)를 받아 적어요', '같은 회로 다른 등이 켜지는지 보고 램프·컨버터를 바꿔요(고장사례의 \'복도등\' 줄)'], '위치를 확인해 바로 교체하겠습니다.', '', ''],
    [/주차|차 ?빼|이중 ?주차|무단 ?주차/, '주차', ['단지 관리규약의 주차 규정을 먼저 봐요', '차 앞 연락처로 연락하거나 등록 차량이면 세대에 연락해요', '반복되면 규약에 따른 안내문을 붙여요'], '차주에게 연락해 보고 결과를 알려 드릴게요.', '', ''],
    [/택배|방문객|배달/, '택배·방문', ['보관 장소와 받는 시간을 안내해요', '분실은 배송 기사·택배사에 먼저 확인하도록 안내하고, 관리사무소 보관분은 장부를 봐요'], '보관 장부를 확인해 볼게요.', '', ''],
    [/도어락|도어 ?클로저|현관문|문이 ?안|열쇠/, '현관문·도어락', ['세대 안 설비인지 공용 출입문인지 먼저 가려요', '세대 도어락은 관리규약에서 관리 범위를 보고, 범위 밖이면 업체를 안내해요'], '세대 설비라 업체를 연결해 드릴게요.', '', ''],
    [/결로|곰팡이|습기/, '결로·곰팡이', ['생긴 곳(외벽 쪽, 창가, 천장) 사진을 남겨요', '환기와 실내 습도를 먼저 안내하고, 입주 초기면 하자 줄을 같이 봐요'], '사진을 남겨 두고 원인을 같이 확인해 볼게요.', '', ''],
    [/쓰레기|분리수거|재활용|음식물/, '쓰레기·분리수거', ['배출 요일·장소를 안내해요(지자체마다 다름)', '무단 배출이 반복되면 안내문을 붙여요'], '배출 요일과 장소를 다시 안내해 드릴게요.', '', '']
  ];
  function cwGuide(t) { t = String(t || ''); for (var i = 0; i < CWGD.length; i++) if (CWGD[i][0].test(t)) return CWGD[i]; return null; }
  function cwGuideHtml(g) {
    if (!g) return '';
    return '<details class="th-cd" id="th-cwg"><summary style="font-size:16px;font-weight:700;cursor:pointer">대응 요령 · ' + esc(g[1]) + '</summary>' +
      '<ol style="margin:8px 0 0 18px;padding:0;font-size:15px;line-height:1.55">' + g[2].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<div class="th-mu" style="margin:8px 0 0">입주민에게: ' + esc(g[3]) + '</div>' +
      '<div class="th-mu" style="margin:6px 0 0;font-size:13px">' + (g[4] ? '근거: ' + esc(g[4]) + (g[5] ? ' · <a href="' + esc(g[5]) + '" target="_blank" rel="noopener">출처</a>' : '') : '현장 절차예요(법 조항 아님). 단지 관리규약과 현장 판단이 먼저예요') + '</div></details>';
  }

  function cwEff(x) { return x && cwOn(x.part) ? x.part : ''; }
  function cwGuessP(t) { t = String(t || ''); var g = wkOf(t).filter(function (k) { return CWP.indexOf(k) >= 0; }); CWG.forEach(function (x) { if (x[1].test(t) && g.indexOf(x[0]) < 0) g.push(x[0]); }); return g.length === 1 && cwOn(g[0]) ? g[0] : ''; }
  function wkOf(s) { s = String(s || ''); var o = []; WK.forEach(function (x) { if (x[1].test(s)) o.push(x[0]); }); return o; }
  function wkCalc(h) {
    if (!h || !h.me) return []; var me = h.me.name, o = [];
    function put(a) { a.forEach(function (k) { if (o.indexOf(k) < 0) o.push(k); }); }
    put(wkOf(h.me.part));
    (h.duties || []).forEach(function (d) { if (d && me && (d.who === me || d.sub === me)) put(wkOf([d.task, d.kind, d.part].join(' '))); });
    return WK_ALL.filter(function (k) { return o.indexOf(k) >= 0; });
  }
  var WK_SS = 'sl:thwk';
  function wkTourGet() { try { var v = W.sessionStorage.getItem(WK_SS); return v == null ? null : JSON.parse(v); } catch (e) { return null; } }
  function wkTourSet(a) { try { W.sessionStorage.setItem(WK_SS, JSON.stringify(a)); } catch (e) {} }
  function wkLoad() {
    if (PERS) { TH.wk = []; return Promise.resolve(); }
    if (thTour()) { var t = wkTourGet(); TH.wk = Array.isArray(t) ? t : []; TH.cwStaff = TH.cwStaff || CWP.slice(); return Promise.resolve(); }
    return call('hrMe', {}).then(function (h) { TH.wk = wkCalc(h); TH.cwStaff = cwStaffOf(h); }, function () { TH.wk = TH.wk || []; });
  }
  function wkHit(x) { var k = wkOf(String(x.t || '') + ' ' + String(x.s || '')); if (x.job && x.job.kind === 'cw') k.push('민원'); if (x.wk) k = k.concat(x.wk); return (TH.wk || []).some(function (w) { return k.indexOf(w) >= 0; }); }
  function wkSort(L) { if (!(TH.wk || []).length) return L; var a = [], b = []; L.forEach(function (x) { (wkHit(x) ? a : b).push(x); }); return a.concat(b); }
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
  function newSv() { try { return !(typeof W.__svAtLeast === 'function' && W.__SVER && !W.__svAtLeast('20261222d')); } catch (e) { return true; } }
  function sxPg(k) { try { if (W.__SX && typeof W.__SX.pg === 'function') { W.__SX.pg(k); return true; } } catch (e) {} return false; }

  var ICON = {
    grid: '<path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3"/>',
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
    'html:not(.sxph) body.ads #th-fab{bottom:calc(68px + env(safe-area-inset-bottom))}' +
    'html.sxph #th-fab{bottom:calc(72px + env(safe-area-inset-bottom))}html.sxph body.ads #th-fab{bottom:calc(122px + env(safe-area-inset-bottom))}html.ux-bn #th-fab{bottom:calc(122px + env(safe-area-inset-bottom))}' +
    'html.th-fab #p-home{padding-bottom:120px}' +
    'html.sxph #th-fab{display:none!important}html.sxph.th-fab #p-home{padding-bottom:24px}' +
    '#th .th-day{display:flex;align-items:center;justify-content:space-between;gap:8px}#th .th-sv{flex:none;display:inline-flex;align-items:center;justify-content:center;line-height:1.2;min-height:32px;padding:0 10px;border:0;border-radius:16px;background:#E8F5EF;color:#0F5132;font:inherit;font-size:13.5px;font-weight:700;width:auto;margin:0;cursor:default}#th .th-sv.w{background:#FFF4DB;color:#7A4B00;cursor:pointer}#th .th-sv.r{background:#FDE8E7;color:#9B1C1C;cursor:pointer}' +
    '#th .th-fa{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;margin:14px 0 0;padding:0 16px;border:0;border-radius:16px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:17px;font-weight:700;cursor:pointer;text-align:left}#th .th-fa svg{width:24px;height:24px;color:var(--c-pri,#0F766E)}#th .th-fa span{flex:1}#th .th-fa i{font-style:normal;font-size:14px;font-weight:600;color:' + GRAY + '}' +
    '#th-sh .th-lnks .th-lnk{min-height:48px;padding:0 16px;border:1px solid var(--ln,#d1d5db);border-radius:12px;background:#fff;text-decoration:none!important;font-weight:700}' +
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
    'html.th-on #ui-strip{display:none!important}html.th-on header>.tabs{display:none!important}' +
    'html.th-fold #p-home>:not(#th):not(#cd-wq){display:none!important}' +
    '#th .th-fold{display:block;width:100%;min-height:48px;margin:10px 0 0;border:1px solid var(--ln,#d1d5db);border-radius:14px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:16px;font-weight:700;cursor:pointer}' +
    '#th-fab.ux-dm,#th .th-p.ux-dm,#th-sh .th-big.ux-dm{background:var(--c-pri,#0F766E)!important;color:#fff!important;border:0!important}#th-fab.ux-dm *{color:#fff!important}' +
    '@media (min-width:900px){#th{max-width:760px}}html:has(#sx-pg) #th-fab{z-index:32}html:has(.ph-ov) #th-fab,html:has(#fs-ov) #th-fab{display:none!important}' +
    '#th .th-nt{margin:0 0 12px;padding:2px 10px 8px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--ln,#d1d5db)}#th .th-nth{display:flex;align-items:center;gap:6px;min-height:44px;font-weight:800;font-size:15px}#th .th-nth>span{flex:none}#th .th-nth>i{flex:1}#th .th-nth button{min-height:44px;width:auto;margin:0;padding:0 10px;border:0;border-radius:10px;background:transparent;color:var(--c-pri-tx,#0F766E);font:inherit;font-size:15px;font-weight:700;cursor:pointer}#th .th-nth .th-ntp{flex:0 1 auto;min-width:0;text-align:left;background:#F1F5F9;color:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:36px}#th .th-nth .th-ntok{margin-right:-6px}' +
    '#th .th-ntr{display:flex;gap:8px;align-items:center;width:100%;min-height:44px;margin:4px 0 0;padding:6px 10px;border:0;border-radius:12px;background:#FEF2F2;color:inherit;font:inherit;font-size:15px;line-height:1.35;text-align:left;cursor:pointer}#th .th-ntr b{flex:none;color:#B91C1C}#th .th-ntr span{flex:1;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#th .th-nts{font-size:13px;color:var(--mu,#6b7280);margin:6px 2px 0}' +
    '@media (prefers-color-scheme:dark){#th .th-ntr{background:#3b1d1d}#th .th-ntr b{color:#fca5a5}#th .th-nth .th-ntp{background:#2a2f36}}' +
    '#th .th-wk{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 4px 10px;font-size:15px}#th .th-wk b{color:var(--c-pri,#0F766E)}#th .th-wk span{font-size:13px;color:' + GRAY + '}' +
    '#th .th-wkc{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:-4px 4px 12px}#th .th-wkc{flex-wrap:nowrap;overflow-x:auto}#th .th-wkc button{flex:none}#th .th-wkc span{flex:none;font-size:13px;color:' + GRAY + '}#th .th-wkc button{min-height:32px;padding:3px 10px;border:1px solid var(--ln,#d1d5db);border-radius:999px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:14px;cursor:pointer}#th .th-wkc button[aria-pressed=true]{background:var(--c-pri,#0F766E)!important;color:#fff!important;border-color:transparent!important;opacity:1!important}' +
    '@media print{#th,#th-fab,#th-sh{display:none!important}}';

  function css() { if (D.getElementById('th-css')) return; var s = D.createElement('style'); s.id = 'th-css'; s.textContent = CSS; (D.head || D.documentElement).appendChild(s); }


  function load() {
    var T = today(), c = cat(), k = (fav() || {}).counts || {}, jobs = [], R = { in: [], out: [], T: T };
    jobs.push(newSv() ? call('tfInfo', {}).then(function (r) { TH.tf = r && typeof r === 'object' ? r : null; }, function () { TH.tf = null; }) : Promise.resolve());
    jobs.push(newSv() ? call('pnList', {}).then(function (r) { TH.pn = r && Array.isArray(r.list) ? r : null; if (r && r.me && !TH.me) TH.me = { name: String(r.me), admin: !!r.admin }; }, function () { TH.pn = null; }) : Promise.resolve());
    var wkP = wkLoad();
    var meQ = (newSv() ? call('atMine', {}) : Promise.resolve(null)).then(function (a) { if (a && a.name) TH.me = { name: String(a.name), admin: !!a.boss }; return a; }, function () { return null; });
    function add(side, g, row) { row.g = g; R[side].push(row); }
    if (c.em && +k.em > 0) add('in', 'today', { t: '비상·사고 ' + k.em + '건 진행 중', s: '비상 화면에서 확인해요', red: 1, em: +k.em, go: function () { go('em'); } });
    if (c.cw) jobs.push(Promise.all([meQ, wkP]).then(function () { return call('cw', {}); }).then(function (r) {
      if (r && r.cw) pendFix(r.cw);
      var me = meName(), adm = meAdm(), open = ((r && r.cw) || []).filter(function (x) { return x.st !== '완료' && x.st !== '취소'; }), myP = (TH.wk || []).filter(function (k) { return CWP.indexOf(k) >= 0; });
      TH.cwp = ((r && r.cw) || []).some(cwHasP);

      if (adm && TH.cwp && open.some(function (x) { return x.part; })) { var pc = {}; open.forEach(function (x) { var q = !x.part ? '정하지 않음' : cwOn(x.part) || !TH.cwStaff ? x.part : x.part + '(사람 없음)'; pc[q] = (pc[q] || 0) + 1; }); add('in', 'none', { wk: ['민원'], t: '남은 민원 ' + open.length + '건 · 담당별', s: Object.keys(pc).sort(function (a, b) { var o = function (q) { var i = CWP.indexOf(q.replace(/\(사람 없음\)$/, '')); return i < 0 ? 9 : i; }; return o(a) - o(b); }).map(function (q) { return q + ' ' + pc[q]; }).join(' · '), go: function () { go('cw'); } }); }
      open.forEach(function (x) {
        var cs = cwState(x), mine = !!(cs.own && me && cs.own.who === me), hlp = !!cs.help && !mine && (cs.help.to === me || (cs.help.to === '관리자' && adm));
        if (cs.own && !mine && !hlp) return;
        if (!adm && !mine && !hlp && cwEff(x) && myP.length && myP.indexOf(cwEff(x)) < 0) return;
        var d = String(x.at || '').slice(0, 10), g = hlp ? 'today' : d && d < T ? 'past' : 'today';
        add('in', g, { t: hoPre(x) + String(x.t || ''), s: hlp ? '도움 요청 · ' + cs.help.who : mine ? '민원 · 내가 하는 중' + (x.st === '보류' ? ' · 멈춤' : '') : '민원 · ' + (x.part ? x.part + ' 담당' + (TH.cwStaff && !cwOn(x.part) ? '(사람 없어 모두에게)' : '') + ' · ' : '') + md(d) + ' 접수 · 맡은 사람 없음', red: g === 'past' || hlp, wk: cwEff(x) ? [cwEff(x)] : [], job: { kind: 'cw', x: x } });
      });
    }).catch(function () {}));
    if (c.hqd) jobs.push(call('hqdList', {}).then(function (r) {
      ((r && r.list) || []).filter(function (x) { return x.st !== '완료' && x.st !== '취소'; }).forEach(function (x) {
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
    if (c.duty && +k.duty > 0) add('in', 'none', { wk: ['선임'], t: '내 업무분장 ' + k.duty + '개', s: '맡은 일 목록', go: function () { go('duty'); } });
    jobs.push(meQ.then(function (a) {
      if (!a || !a.today) return;
      if (!a.inAt) add('out', 'today', { t: '출근 찍기', s: '누르면 팀 관리자에게 출결이 가요', go: function () { if (!sxPg('att')) toast('메뉴의 출퇴근에서 찍어요'); } });
      else if (!a.outAt) add('out', 'today', { t: '퇴근 찍기', s: '출근 ' + a.inAt, go: function () { if (!sxPg('att')) toast('메뉴의 출퇴근에서 찍어요'); } });
    }));
    if (c.report) add('out', 'today', { t: '오늘 업무 보고 올리기', s: '보고 대화방에 사진과 글로', go: function () { go('report'); } });
    if (c.eq && +k.eq > 0) add('out', 'none', { wk: ['시설'], t: '점검 다가온 설비 ' + k.eq + '대', s: '점검하고 결과를 남겨요', go: function () { go('eq'); } });
    if (c.wp && +k.wp > 0) add('out', 'none', { wk: ['시설'], t: '작업허가서 ' + k.wp + '건', s: '진행 중인 작업', go: function () { go('wp'); } });
    if (c.stock && +k.stock > 0) add('out', 'none', { wk: ['시설', '미화'], t: '모자란 재고 ' + k.stock + '개', s: '구매 요청할 것', go: function () { go('stock'); } });
    jobs.push(wkP);
    return Promise.all(jobs).then(function () { R.in = wkSort(R.in); R.out = wkSort(R.out); return R; });
  }


  var GRP = [['past', '지남'], ['today', '오늘'], ['next', '앞으로'], ['none', '날짜 없음']];
  function first(R) {
    var pick = null;
    ['past', 'today'].some(function (g) { return R.in.concat(R.out).some(function (x) { if (x.g === g && (x.red || x.job)) { pick = x; return true; } return false; }); });
    return pick || R.in.filter(function (x) { return x.g === 'today'; })[0] || null;
  }
  function rowHtml(x, i, side) {
    return '<button type="button" class="th-row" data-side="' + side + '" data-i="' + i + '"><span class="th-rb"><span class="th-rt">' + esc(x.t) + '</span><span class="th-rs">' + esc(x.s) + '</span></span><span class="th-cv" aria-hidden="true">›</span></button>';
  }

  function tfBand() {
    var t = TH.tf; if (!t) return '';
    if (t.full) return '<div class="th-tf r" role="status"><b>사진은 지금 저장할 수 없어요</b>팀 파일이 거의 찼어요(' + esc(t.mb) + 'MB / 30MB). 글 · 민원 · 일정은 그대로 저장돼요.' + (t.admin ? ' 사진을 따로 저장하는 길을 준비하고 있어요.' : ' 관리자에게 알려 주세요.') + '</div>';
    if (t.warn) return '<div class="th-tf" role="status"><b>팀 파일이 ' + esc(t.mb) + 'MB예요</b>26MB가 되면 사진은 저장할 수 없게 돼요(팀 파일 한 개 한도 30MB). 글 · 민원 · 일정은 계속 저장돼요. 구글 드라이브 용량과는 따로예요.</div>';
    return '';
  }





  var NT_K = 'sl:thnt', NT_GAP = 5 * 60000;
  function ntGet() { try { var v = JSON.parse(W.localStorage.getItem(NT_K) || 'null'); return v && typeof v === 'object' ? v : null; } catch (e) { return null; } }
  function ntPut(v) { try { W.localStorage.setItem(NT_K, JSON.stringify(v)); } catch (e) {} }
  function ntKey(x) { var j = x.job; if (x.em) return 'em'; if (j && j.kind === 'cw') return 'cw:' + String(j.x.no || j.x.at || '') + (cwState(j.x).help ? ':h' : ''); if (j && j.kind === 'hqd') return 'hqd:' + String(j.x.at || '') + ':' + String(j.x.title || '').slice(0, 30); return ''; }
  function ntLv(x) { var j = x.job; if (x.em) return 'now'; if (j && j.kind === 'hqd') return 'now'; if (j && j.kind === 'cw') return cwState(j.x).help ? 'now' : 'pack'; return 'home'; }
  function ntMine(x) { var j = x.job, me = meName(); if (!me || !j || j.kind !== 'cw') return false; var cs = cwState(j.x); return cs.help ? cs.help.who === me : String(j.x.by || '') === me; }
  function ntCheck(R) {
    if (!R || !R.in) return;
    var cur = {}, em = 0, ap = 0; R.in.forEach(function (x) { var k = ntKey(x); if (k && k !== 'em') cur[k] = x; if (x.em) em = x.em; });
    try { ap = +(((fav() || {}).counts || {}).approve) || 0; } catch (e) { ap = 0; }
    var keys = Object.keys(cur);
    if (thTour()) {
      try { if (W.sessionStorage.getItem('sl:thntx')) { TH.nt = null; return; } } catch (e) {}
      var cws = keys.filter(function (k) { return /^cw:/.test(k) && !/:h$/.test(k); }), h1 = keys.filter(function (k) { return /:h$/.test(k); }).slice(0, 1), c2;
      var nw = h1.map(function (k) { return cur[k]; }); if (!nw.length && cws.length) { var e0 = {}, kl = cws[cws.length - 1]; for (var q in cur[kl]) e0[q] = cur[kl][q]; e0.ntLab = '도움 요청 · 박주임'; nw = [e0]; cws = cws.slice(0, -1); }
      c2 = cws.slice(0, 2);
      TH.nt = { now: nw, pack: c2.length, packT: c2.length ? '새 민원 ' + c2.length + '건' : '', ex: 1 }; if (!TH.nt.now.length && !TH.nt.pack) TH.nt = null; return;
    }
    var st = ntGet(), t = Date.now();
    if (!st || !Array.isArray(st.k)) { ntPut({ k: keys, em: em, ap: ap, pAt: 0, pend: [] }); TH.nt = null; return; }
    var seen = {}; st.k.forEach(function (k) { seen[k] = 1; });
    var now = [], pend = Array.isArray(st.pend) ? st.pend.filter(function (k) { return cur[k]; }) : [];
    keys.forEach(function (k) { var x = cur[k]; if (seen[k] || ntMine(x)) return; if (ntLv(x) === 'now') now.push(x); else if (ntLv(x) === 'pack' && pend.indexOf(k) < 0) pend.push(k); });
    if (em > (+st.em || 0)) now.unshift(R.in.filter(function (x) { return x.em; })[0]);
    var apNew = Math.max(0, ap - (+st.ap || 0)), packDue = !!(pend.length || apNew) && (!!st.pShow || t - (+st.pAt || 0) >= NT_GAP);
    TH.nt = now.length || packDue ? { now: now, pack: packDue ? pend.length : 0, ap: packDue ? apNew : 0, packT: packDue ? [pend.length ? '새 민원 ' + pend.length + '건' : '', apNew ? '새 결재 ' + apNew + '건' : ''].filter(Boolean).join(' · ') : '' } : null;
    st.pend = pend; if (packDue && !st.pShow) { st.pAt = t; st.pShow = 1; } ntPut(st);
    TH.ntCur = { k: keys, em: em, ap: ap };
  }
  function ntSeen() {
    if (thTour()) { try { W.sessionStorage.setItem('sl:thntx', '1'); } catch (e) {} TH.nt = null; return; }
    var st = ntGet() || {}, c = TH.ntCur || {}, keep = st.pShow ? [] : (Array.isArray(st.pend) ? st.pend : []);
    ntPut({ k: (c.k || st.k || []).filter(function (k) { return keep.indexOf(k) < 0; }), em: c.em != null ? c.em : st.em, ap: st.pShow ? (c.ap != null ? c.ap : st.ap) : st.ap, pAt: st.pAt || 0, pShow: 0, pend: keep }); TH.nt = null;
  }

  function hoPre(x) { var h = String(x && x.ho || '').trim(); if (!h) return ''; return String(x.t || '').replace(/\s+/g, '').indexOf(h.replace(/\s+/g, '') + '호') === 0 ? '' : h + '호 '; }
  function ntBand() {
    var n = TH.nt; if (!n) return '';
    var rows = n.now.slice(0, 3).map(function (x, i) { var j = x.job, cs = j && j.kind === 'cw' ? cwState(j.x) : null, k = x.ntLab ? x.ntLab : x.em ? '비상' : cs && cs.help ? '도움 요청 · ' + cs.help.who : j && j.kind === 'hqd' ? '지시' : '새로';
      return '<button type="button" class="th-ntr" data-nt="' + i + '"><b>' + esc(k) + '</b><span>' + esc(x.t) + '</span></button>'; }).join('');
    if (n.now.length > 3) rows += '<div class="th-nts">그 밖에 ' + (n.now.length - 3) + '건은 아래 받은 일에 있어요</div>';

    return '<section class="th-nt" role="status" aria-label="새로 온 것"><div class="th-nth"><span>새로 온 것' + (n.ex ? ' (예시)' : '') + '</span>' + (n.packT ? '<button type="button" class="th-ntp" data-nt="pack">' + esc(n.packT) + ' ›</button>' : '') + '<i></i><button type="button" class="th-ntok" data-nt="ok">확인</button></div>' + rows + '</section>';
  }
  function ntTap(v) {
    var n = TH.nt; if (v === 'ok') { ntSeen(); draw(); return; }
    if (v === 'pack') { ntSeen(); TH.side = 'in'; draw(); try { var g = D.querySelector('#th .th-gh'); if (g) g.scrollIntoView({ block: 'start' }); } catch (e) {} return; }
    var x = n && n.now[+v]; ntSeen(); draw(); if (!x) return; if (x.job) jobOpen(x); else if (x.go) x.go();
  }
  TH.ntCheck = ntCheck; TH.ntState = function () { return { nt: TH.nt, st: ntGet() }; };

  function wkBand() {
    if (PERS) return ''; var w = TH.wk || [], tour = thTour();
    if (!w.length && !tour) return '';
    var h = '<div class="th-wk"><b>맡은 일</b> ' + (w.length ? esc(w.join(' · ')) : '정해지지 않음 · 기본 화면') + (tour ? '' : '<span>업무분장·조직 기준</span>') + '</div>';
    if (tour) h += '<div class="th-wkc" role="group" aria-label="맡은 일 바꿔 보기"><span>바꿔 보기</span>' + WK_ALL.map(function (k) { return '<button type="button" data-wk="' + k + '" aria-pressed="' + (w.indexOf(k) >= 0) + '">' + k + '</button>'; }).join('') + '<button type="button" data-wk="" aria-pressed="' + !w.length + '">없음</button></div>';
    return h;
  }
  function draw() {
    var box = D.getElementById('th'); if (!box) return; var R = TH.data;
    var wd = '일월화수목금토'.charAt(kst().getUTCDay());
    var h = '<div class="th-day"><span>' + esc(md(today())) + ' (' + wd + ')' + (R ? '' : ' · 불러오는 중…') + '</span>' + svChip() + '</div>';
    h += tfBand();
    h += ntBand();
    h += wkBand();
    if (R) {
      var f = first(R);
      if (f) {
        var fcs = f.job && f.job.kind === 'cw' ? cwState(f.job.x) : null, free = !!(fcs && f.job.x.st === '접수' && !fcs.own);
        var lab = free ? '제가 할게요' : f.job ? '열기' : '바로 가기';

        var snap = !!(f.job && !(TH.tf && TH.tf.full) && (f.job.kind === 'cw' ? !!(fcs && fcs.own && meName() && fcs.own.who === meName()) : !!f.job.can));
        h += '<section class="th-top" aria-label="먼저 할 일"><div class="th-tags"><span class="th-tg">먼저 할 일</span>' + (f.g === 'past' ? '<span class="th-tg r">지남</span>' : f.red ? '<span class="th-tg r">오늘</span>' : '<span class="th-tg n">오늘</span>') + '</div>' +
          '<div class="th-tt">' + esc(f.t) + '</div><div class="th-ts">' + esc(fcs && fcs.own ? String(f.s || '').replace(/맡은 사람 없음/, fcs.own.who === meName() ? '내가 하는 중' : fcs.own.who + ' 님이 하는 중') : f.s) + '</div>' +
          (snap ? '<div class="th-bts"><button type="button" class="th-p" data-top="snap">사진 찍고 끝내기</button><button type="button" class="th-s" data-top="1">열기</button></div></section>' :
          '<div class="th-bts"><button type="button" class="th-p" data-top="' + (free ? 'take' : '1') + '">' + lab + '</button>' + (free ? '<button type="button" class="th-s" data-top="1">보기</button>' : '') + (!free && typeof W.telOpen === 'function' ? '<button type="button" class="th-s" data-tel="1">전화</button>' : '') + '</div></section>');
        TH.top = f;
      } else {
        TH.top = null;
        h += '<section class="th-top calm" aria-label="먼저 할 일"><div class="th-tags"><span class="th-tg n">먼저 할 일</span></div><div class="th-tt">급한 일이 없어요</div><div class="th-ts">새로 생기면 여기 맨 위에 떠요</div></section>';
      }
      var vis = function (x) { return x !== TH.top; };
      var nIn = R.in.filter(vis).length, nOut = R.out.filter(vis).length, rIn = R.in.some(function (x) { return vis(x) && x.g === 'past'; }), rOut = R.out.some(function (x) { return vis(x) && x.g === 'past'; });
      h += '<div class="th-seg" role="tablist" aria-label="할 일 나누기"><button type="button" role="tab" data-seg="in" aria-selected="' + (TH.side === 'in') + '">받은 일<i class="' + (rIn ? 'r' : '') + '">' + nIn + '</i></button><button type="button" role="tab" data-seg="out" aria-selected="' + (TH.side === 'out') + '">낼 일<i class="' + (rOut ? 'r' : '') + '">' + nOut + '</i></button></div>';
      var L = R[TH.side], any = false;
      GRP.forEach(function (g) {
        var rows = []; L.forEach(function (x, i) { if (x.g === g[0] && vis(x)) rows.push(rowHtml(x, i, TH.side)); });
        if (!rows.length) return; any = true;
        h += '<div class="th-gh' + (g[0] === 'past' ? ' r' : '') + '">' + g[1] + '</div><div class="th-box">' + rows.join('') + '</div>';
      });

      var onTop = !!(TH.top && L.indexOf(TH.top) >= 0);
      if (!any) h += '<div class="th-box" style="margin-top:10px"><div class="th-emp">' + (onTop ? '위 먼저 할 일 말고는 ' : '') + (TH.side === 'in' ? '받은 일이 없어요' : '낼 일이 없어요') + '</div></div>';
      var Q = [], WKN = TH.wk || [];
      WKN.forEach(function (w) { (WK_Q[w] || []).forEach(function (q) { if (Q.length >= 4 || Q.some(function (y) { return y[0] === q[0]; })) return; if (q[0] === 'tlg' ? !!(W.__SX && W.__SX.tl) : has(q[0])) Q.push(q); }); });
      var Q0 = Q.length;

      if ((has('cwAdd') || has('cw')) && !(W.__SX && D.getElementById('sx-bt')) && !D.getElementById('th-fab')) Q.push(['cwNew', '민원 접수', 'pen']);
      function qAdd(q) { if (Q.length < 4 && !Q.some(function (y) { return y[0] === q[0]; })) Q.push(q); }
      if (newSv()) qAdd(['att', '출퇴근', 'clock']);
      if (has('cal')) qAdd(['cal', '일정', 'cal']);
      if (has('roster')) qAdd(['roster', '근무표', 'cal']);
      if (Q.length < 3 && has('report')) qAdd(['report', '보고', 'talk']);
      if (Q.length) h += '<div class="th-gh">바로 하기</div><div class="th-qk' + (Q.length === 3 ? ' q3' : '') + '">' + Q.slice(0, 4).map(function (q) { return '<button type="button" data-q="' + q[0] + '">' + ic(q[2]) + esc(q[1]) + '</button>'; }).join('') + '</div>';

      TH.Q = Q.slice(0, 4);
      var rc = []; try { rc = W.__HM && typeof W.__HM.recent === 'function' ? W.__HM.recent('team', Q.map(function (q) { return q[1]; }), 4) : []; } catch (e) { rc = []; }
      if (rc.length) h += '<div class="th-gh">최근 쓴 것</div><div class="th-qk">' + rc.map(function (r, i) { var ig = ''; try { ig = typeof W.uiIcon === 'function' ? W.uiIcon(r.lab, 26) : ''; } catch (e) {} return '<button type="button" data-rc="' + i + '">' + ig + esc(r.lab) + '</button>'; }).join('') + '</div>';
      TH.rc = rc;
      h += '<button type="button" class="th-fa" data-fa="1">' + ic('grid') + '<span>전체 기능</span><i>찾기 ›</i></button>' +
        '<button type="button" class="th-fold" data-fold="1" aria-expanded="' + !fold() + '">' + (fold() ? '즐겨찾기 · 법정 서류 · 알림 더 보기' : '더 보기 접기') + '</button>';
    }
    box.innerHTML = h;
  }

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

  function claim(x, take, btn) {
    var lab = btn ? btn.textContent : ''; if (btn) { btn.disabled = true; btn.textContent = '맡는 중…'; }
    return call('cw', {}).then(function (r) {
      var y = ((r && r.cw) || []).filter(function (q) { return String(q.no) === String(x.no); })[0];
      if (!y) throw new Error('민원을 찾지 못했어요 (지워졌을 수 있어요)');
      var c2 = cwState(y);
      if (!take && (y.st !== '접수' || c2.own)) { shClose(); toast(c2.own ? c2.own.who + ' 님이 먼저 맡았어요' : '이미 처리되고 있어요'); refresh(true); return null; }
      return call('cwLog', { no: x.no, st: '처리중', note: take ? '제가 할게요 (넘겨받음)' : '제가 할게요' });
    }).then(function (r) {


      if (!r && thTour()) { tourMine(); return; }
      if (!r) return; pendSet(x.no, take ? '제가 할게요 (넘겨받음)' : '제가 할게요'); shClose(); toast('맡았어요. 팀 모두에게 하는 사람이 보여요'); try { if (r.cw && typeof W.cwDraw === 'function') W.cwDraw(r); } catch (q) {} refresh(true); },
      function (er) { if (thTour()) { tourMine(); return; } if (btn) { btn.disabled = false; btn.textContent = lab; } toast(String(er && er.message || '적지 못했어요')); });
    function tourMine() { var nw = kst().toISOString(), me = meName() || '나'; if (!TH.me) TH.me = { name: me, admin: meAdm() }; x.st = '처리중'; x.log = (x.log ? x.log + '\n' : '') + nw.slice(5, 10) + ' ' + nw.slice(11, 16) + ' ' + me + ' [처리중]: 제가 할게요'; if (D.getElementById('th-sh') && TH.jit) jobOpen(TH.jit); else draw(); toast('맡았어요 (둘러보기라 저장하지 않아요)'); }
  }

  function snapIn() {
    var f = D.getElementById('th-snap'); if (f) return f; if (!D.body) return null;
    f = D.createElement('input'); f.type = 'file'; f.id = 'th-snap'; f.accept = 'image/*'; f.setAttribute('capture', 'environment'); f.hidden = true;
    f.addEventListener('change', function () { var fs = [].slice.call(f.files || []), it = TH.snapIt || TH.top; if (fs.length && it && it.job) jobOpen(it, { done: 'ok', files: fs }); try { f.value = ''; } catch (e) {} });
    D.body.appendChild(f); return f;
  }
  function onClick(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-nt],[data-seg],[data-i],[data-top],[data-tel],[data-q],[data-tb],[data-fold],[data-fv],[data-all],[data-sxr],[data-fa],[data-rc],[data-sv],[data-wk]') : null; if (!t) return;
    if (t.hasAttribute('data-nt')) { ntTap(t.getAttribute('data-nt')); return; }
    if (t.hasAttribute('data-fa')) { if (W.__HM && typeof W.__HM.fa === 'function') W.__HM.fa('team'); return; }
    if (t.hasAttribute('data-rc')) { var rr = (TH.rc || [])[+t.getAttribute('data-rc')]; if (rr && W.__HM) W.__HM.run('team', rr); return; }
    if (t.hasAttribute('data-sv')) { var wb = D.getElementById('cd-wqn'); if (wb) wb.click(); return; }
    if (t.hasAttribute('data-all')) { TH.all = !TH.all; draw(); return; }
    if (t.hasAttribute('data-sxr')) { var xr = (TH.xr || [])[+t.getAttribute('data-sxr')]; if (xr && W.__SX && typeof W.__SX.goRow === 'function') W.__SX.goRow(xr.a); return; }
    if (t.hasAttribute('data-fv')) { var fx = cat()[t.getAttribute('data-fv')]; if (fx) try { fx[2](); } catch (x) {} return; }
    if (t.hasAttribute('data-tb')) { try { W.tab(t.getAttribute('data-tb')); W.scrollTo(0, 0); } catch (x) {} return; }
    if (t.hasAttribute('data-fold')) { foldSet(!fold()); draw(); return; }
    if (t.getAttribute('data-top') === 'take' && TH.top && TH.top.job) { claim(TH.top.job.x, false, t); return; }
    if (t.getAttribute('data-top') === 'snap' && TH.top && TH.top.job) { TH.snapIt = TH.top; var sf = snapIn(); if (sf) sf.click(); else jobOpen(TH.top, { done: 'ok' }); return; }
    if (t.hasAttribute('data-seg')) { TH.side = t.getAttribute('data-seg'); draw(); try { D.querySelector('#th [data-seg="' + TH.side + '"]').focus(); } catch (x) {} return; }
    if (t.hasAttribute('data-tel')) { try { W.telOpen(); } catch (x) {} return; }
    if (t.hasAttribute('data-wk')) { var wv = t.getAttribute('data-wk'), cur = (TH.wk || []).slice(); if (wv === '') cur = []; else { var wi = cur.indexOf(wv); if (wi >= 0) cur.splice(wi, 1); else cur.push(wv); } TH.wk = WK_ALL.filter(function (k) { return cur.indexOf(k) >= 0; }); wkTourSet(TH.wk); if (TH.data) { TH.data.in = wkSort(TH.data.in); TH.data.out = wkSort(TH.data.out); } draw(); return; }
    if (t.hasAttribute('data-q')) { var q = t.getAttribute('data-q'); if (q === 'tlg') { if (!(W.__SX && W.__SX.tl && (W.__SX.tl(), true))) go('patrol'); return; } if (q === 'att') { if (!sxPg('att')) toast('메뉴의 출퇴근에서 찍어요'); } else if (q === 'cwNew') capOpen('cw'); else go(q); return; }
    var it = t.hasAttribute('data-top') ? TH.top : (TH.data && TH.data[t.getAttribute('data-side')] || [])[+t.getAttribute('data-i')];
    if (!it) return;
    if (it.job) jobOpen(it); else if (it.go) it.go();
  }
  var MO = null, MV = { n: 0, t: 0 };
  function top1(hm, box) {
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
    load().then(function (R) { TH.data = R; TH.at = Date.now(); TH.busy = 0; try { ntCheck(R); } catch (e) {} draw(); }, function () { TH.busy = 0; draw(); });
  }
  TH.refresh = refresh;
  TH.cap = function () { capOpen(); };
  TH.capCw = function () { capOpen('cw'); };

  (function cwOne(n) { try { if (typeof FV !== 'undefined' && FV && FV.cwAdd) { FV.cwAdd[2] = function () { capOpen('cw'); }; return; } } catch (e) {} if (n < 40) setTimeout(function () { cwOne(n + 1); }, 250); })(0);

  if (typeof W.qrGo !== 'function') W.qrGo = function (raw) {
    var c = String(raw || '').toUpperCase().match(/Q\d{4}/); if (!c) { toast('시설 앱 QR이 아니에요'); return; }
    if (thTour()) { toast('순찰 체크 (둘러보기라 저장하지 않아요)'); return; }
    try { W.google.script.run.withSuccessHandler(function (r) { toast('순찰 체크 · ' + (r && r.name || '') + (r && r.prev ? ' · 이전 ' + r.prev : '')); }).withFailureHandler(function (e) { var m = String(e && e.message || e || '').replace(/^Error:\s*/, ''); toast(/모르는 요청/.test(m) ? '순찰 체크는 새 서버 판이 올라가면 돼요' : m || '순찰을 적지 못했어요'); }).teamApi(W.K || (W.__B || {}).K, 'tlScan', { code: c[0], ts: Date.now() }); } catch (e) { toast('연결하지 못했어요'); }
  };

  function svChip() {
    var q = null; try { q = W.__CDP && typeof W.__CDP.wq === 'function' ? W.__CDP.wq() : null; } catch (e) { q = null; }
    if (!q) return '';
    if (q.bad) return '<button type="button" class="th-sv r" data-sv="1" aria-label="못 보낸 기록 ' + q.bad + '건, 눌러서 다시 보내기">못 보냄 ' + q.bad + '건 · 다시 보내기</button>';
    if (q.off) return '<button type="button" class="th-sv w" data-sv="1">폰에만 ' + q.off + '건 · 연결되면 보내요</button>';
    if (q.n) return '<button type="button" class="th-sv w" data-sv="1">보내는 중 ' + q.n + '건</button>';
    return '<span class="th-sv" role="status">✓ 저장됨</span>';
  }
  W.addEventListener('sl-wq', function () { var d = D.querySelector('#th .th-day'); if (!d) return; var o = d.querySelector('.th-sv'), x = D.createElement('div'); x.innerHTML = svChip(); var n = x.firstChild; if (o && n) d.replaceChild(n, o); else if (n) d.appendChild(n); else if (o) o.remove(); });

  TH.items = function () {
    var out = [], cc = cat();
    (TH.Q || []).forEach(function (q) { out.push({ lab: q[1], run: function () { var b = D.querySelector('#th [data-q="' + q[0] + '"]'); if (b) b.click(); } }); });
    if (D.getElementById('p-talk')) out.push({ lab: '공유', run: function () { try { W.tab('talk'); W.scrollTo(0, 0); } catch (x) {} } });
    Object.keys(cc).forEach(function (id) { if (/^room:/.test(id) && id !== 'room:전체') return; var x = cc[id]; out.push({ lab: String(x[1]), run: function () { try { x[2](); } catch (e) {} } }); });
    var L = []; try { L = W.__SX && typeof W.__SX.staffRows === 'function' ? W.__SX.staffRows() : []; } catch (e) { L = []; }
    L.forEach(function (r) { if (/data-g="T"/.test(r.a)) return; out.push({ lab: r.lab, run: function () { if (W.__SX && W.__SX.goRow) W.__SX.goRow(r.a); } }); });
    return out;
  };



  var WHY = ['부품 기다림', '업체 기다림', '못 들어감', '그 밖'], HELP_RE = /^\[도움 요청 → ([^\]]{1,40})\]\s*/;
  function helpTo() { var b = TH.pn && TH.pn.myBoss; return b && b.name ? b : null; }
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


  var CWPEND = {};
  function pendSet(no, note) { var me = meName(); if (!me) return; var nw = kst().toISOString(); CWPEND[String(no)] = { t: Date.now(), line: nw.slice(5, 10) + ' ' + nw.slice(11, 16) + ' ' + me + ' [처리중]: ' + note }; }
  function pendFix(list) {
    (list || []).forEach(function (x) { var k = String(x && x.no), p = CWPEND[k]; if (!p) return; if (Date.now() - p.t > 18e4) { delete CWPEND[k]; return; }
      if (x.st === '완료' || x.st === '취소') { delete CWPEND[k]; return; }
      var cs = cwState(x); if (cs.own) { delete CWPEND[k]; return; }
      x.st = '처리중'; x.log = (x.log ? x.log + '\n' : '') + p.line; });
    return list;
  }
  function meAdm() { return !!((TH.me && TH.me.admin) || (fav() || {}).admin); }
  function sheet(title, body, okLab, onOk, left) {
    shClose(); css();
    var ov = D.createElement('div'); ov.id = 'th-sh'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', title);
    ov.innerHTML = '<div class="th-bk" data-x="1"></div><div class="th-pn"><div class="th-hd"><button type="button" data-x="1">' + esc(left || (okLab ? '취소' : '닫기')) + '</button><b>' + esc(title) + '</b>' + (okLab ? '<button type="button" class="ok" data-ok="1">' + esc(okLab) + '</button>' : '<span style="min-width:64px"></span>') + '</div><div class="th-bd">' + body + '</div></div>';
    D.body.appendChild(ov); fab();
    ov.addEventListener('click', function (e) { var t = e.target; if (t.closest && t.closest('[data-x]')) { shClose(); return; } if (onOk && t.closest && t.closest('[data-ok]')) { onOk(); } });
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') shClose(); });
    try { var pn = ov.querySelector('.th-pn'); pn.setAttribute('tabindex', '-1'); pn.style.outline = 'none'; pn.focus(); } catch (e) {}
    return ov;
  }
  function shClose() { var o = D.getElementById('th-sh'); if (o) o.remove(); fab(); }
  function dot(n, kind) { var bg = kind === 'done' ? '#0F766E' : kind === 'now' ? '#E3F1EF' : '#fff', fg = kind === 'done' ? '#fff' : kind === 'now' ? '#0F766E' : '#8a939c', bd = kind === 'done' ? '0' : '2px solid ' + (kind === 'now' ? '#0F766E' : '#d1d5db'); return '<span class="th-dot" style="background:' + bg + ';color:' + fg + ';border:' + bd + '">' + n + '</span>'; }
  function stepHtml(S) { return '<div class="th-cd">' + S.map(function (s, i) { return '<div class="th-st">' + dot(i + 1, s[2]) + '<span><b style="font-size:17px">' + esc(s[0]) + '</b><span class="th-mu" style="display:block;margin-top:0">' + esc(s[1]) + '</span></span></div>'; }).join('') + '</div>'; }





  function admCut(c) {
    if (!c || thTour()) return c; var F = fav(); if (!F || F.admin) return c;
    var dk = {}; try { (W.__HM && typeof W.__HM.dlgKeys === 'function' ? W.__HM.dlgKeys() : []).forEach(function (k) { dk[k] = 1; }); } catch (e) {}
    var FVx = {}; try { FVx = typeof FV !== 'undefined' && FV ? FV : {}; } catch (e) {}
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

  (function cwWrap(n) { setTimeout(function () { var f = W.cwDraw; if (typeof f !== 'function') { if (n < 40) cwWrap(n + 1); return; } if (f.__th) return;
    var g = function (r) { if (!r || !r.cw) { try { W.toast(thTour() ? '둘러보기라 저장하지 않아요. 로그인하면 팀 모두에게 올라가요' : '받은 답이 비어 있어요. 다시 눌러 주세요', 4000); } catch (e) {} return; } return f.apply(this, arguments); };
    g.__th = 1; W.cwDraw = g; }, 300); })(0);



  var KS_TEL = /0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}/g, KS_TITLE = /^(고객|입주민|입주자|관리자|기사|소장|주임|대리|과장|팀장|부장|세대주|업체|사장|선생|어르신|아버|어머|형|누|언|동대표|회장|위원|직원|경비|미화|담당|대표|선임|센터장)$/;
  function ksMask(t, pii) {
    t = String(t || '');
    ((pii && pii.tels) || []).forEach(function (v) { v = String(v || '').trim(); if (v.replace(/\D/g, '').length >= 7) t = t.split(v).join('(연락처 뺌)'); });
    t = t.replace(KS_TEL, '(연락처 뺌)');
    ((pii && pii.names) || []).forEach(function (n) { n = String(n || '').trim(); if (n.length >= 2) t = t.split(n).join(n.charAt(0) + '○○'); });
    return t.replace(/([가-힣]{2,4})(\s?)(님|씨)(?=[\s,.!?)~]|$)/g, function (a, nm, sp, h) { return KS_TITLE.test(nm) || /(주임|대리|과장|팀장|소장|기사|님)$/.test(nm) ? a : nm.charAt(0) + '○○' + sp + h; });
  }

  function ksOpen(o) {
    var N = W.navigator || {}, files = (o.files || []).filter(Boolean), gen = function (w) { var t = typeof o.text === 'function' ? o.text(!!w) : String(o.text || ''); return w ? t : ksMask(t, o.pii); };
    var canFiles = false; try { canFiles = !!(files.length && N.canShare && N.canShare({ files: files })); } catch (e) {}
    var canShare = typeof N.share === 'function', andr = !!(W.FacAndroid && typeof W.FacAndroid.share === 'function'), hasPii = gen(true) !== gen(false), ed = false;
    var body = '<div class="th-mu" style="margin:0 2px 8px">카톡을 고르고 보낼 방을 고르면 가요. 방에 저절로 가지 않아요. 아래 글은 고쳐서 보내도 돼요.</div>' +
      '<textarea id="th-ks-t" rows="9" maxlength="3000" aria-label="보낼 글" style="min-height:180px;line-height:1.5"></textarea>' +
      (hasPii ? '<label style="display:flex;gap:8px;align-items:center;min-height:44px;margin:8px 2px 0;font-size:16px"><input type="checkbox" id="th-ks-p" style="width:22px;height:22px"> 입주민 연락처·이름도 넣기</label><div class="th-mu" style="margin:0 2px">기본으로 빼 두었어요. 단톡방에는 여러 사람이 보니 꼭 필요할 때만 켜 주세요.</div>' : '') +
      (files.length ? '<div class="th-mu" style="margin:8px 2px 0">' + (canFiles ? '사진·파일 ' + files.length + '개도 같이 가요.' : '이 기기에서는 사진·파일을 같이 못 보내요. 아래 [사진·파일 받기]로 받은 뒤 카톡에서 따로 올려 주세요.') + '</div>' : '') +
      (thTour() ? '<div class="th-mu" style="margin:8px 2px 0">둘러보기라 예시 글이에요.</div>' : '') +
      '<button type="button" class="th-big" id="th-ks-go">' + (canShare || andr ? '카톡으로 보내기' : '글 복사하기') + '</button>' +
      '<div class="th-lnks">' + (canShare || andr ? '<button type="button" class="th-lnk" id="th-ks-cp">글만 복사</button>' : '') + (files.length && !canFiles ? '<button type="button" class="th-lnk" id="th-ks-dl">사진·파일 받기</button>' : '') + '</div>' +
      '<div class="th-mu" id="th-ks-m" role="status" style="margin:4px 2px 0"></div>';
    var ov = sheet(o.title || '카톡으로 보내기', body, '', shClose), ta = ov.querySelector('#th-ks-t'), pc = ov.querySelector('#th-ks-p'), say = function (t) { var m = ov.querySelector('#th-ks-m'); if (m) m.textContent = t; };
    ta.value = gen(false);
    ta.addEventListener('input', function () { ed = true; });
    if (pc) pc.addEventListener('change', function () { if (ed && !W.confirm('고친 글이 처음 글로 돌아가요. 바꿀까요?')) { pc.checked = !pc.checked; return; } ta.value = gen(pc.checked); ed = false; });
    var copy = function (t) { try { if (N.clipboard && N.clipboard.writeText) return N.clipboard.writeText(t).then(function () { return true; }, function () { return false; }); } catch (e) {} try { ta.select(); return Promise.resolve(!!D.execCommand('copy')); } catch (e) { return Promise.resolve(false); } };
    var dl = function () { files.forEach(function (f) { try { var a = D.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name || '파일'; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 30000); } catch (e) {} }); say('받았어요. 카톡 방에서 + 를 눌러 올려 주세요.'); };
    var cpb = ov.querySelector('#th-ks-cp'); if (cpb) cpb.addEventListener('click', function () { copy(ta.value.trim()).then(function (y) { say(y ? '복사했어요. 카톡 방 입력칸에 붙여 넣어 주세요.' : '복사하지 못했어요. 글을 길게 눌러 복사해 주세요.'); }); });
    var dlb = ov.querySelector('#th-ks-dl'); if (dlb) dlb.addEventListener('click', dl);
    ov.querySelector('#th-ks-go').addEventListener('click', function () {
      var t = ta.value.trim(); if (!t) { say('보낼 글이 비어 있어요.'); return; }
      if (canShare) {
        var d = { title: o.title || '시설ERP', text: t }, pre = Promise.resolve(false);
        if (canFiles) { d.files = files; pre = copy(t); }
        pre.then(function (cp) {
          return N.share(d).then(function () { say(canFiles ? (cp ? '보냈어요. 글이 안 보이면 대화창에 붙여 넣어 주세요(복사해 뒀어요).' : '보냈어요.') : '보냈어요.'); }, function (e) { if (e && e.name === 'AbortError') return; copy(t).then(function (y) { say(y ? '공유 창을 못 열어 글을 복사했어요. 카톡 방에 붙여 넣어 주세요.' : '공유 창을 못 열었어요. [글만 복사]를 눌러 주세요.'); }); });
        });
        return;
      }
      if (andr) { try { W.FacAndroid.share(t); say('공유 창을 열었어요.'); return; } catch (e) {} }
      copy(t).then(function (y) { say(y ? '글을 복사했어요. PC 카톡 방에 붙여 넣어 주세요.' + (files.length ? ' 사진·파일은 [사진·파일 받기]로 받은 뒤 끌어다 놓아 주세요.' : '') : '복사하지 못했어요. 글을 끌어 골라 복사해 주세요.'); });
    });
    return ov;
  }
  TH.ks = ksOpen; TH.ksMask = ksMask;
  TH.cwStaffOf = cwStaffOf;

  function ksJob(x, isCw, it) {
    var site = ''; try { site = String((typeof SITE !== 'undefined' && SITE) || W.SITE || '').replace(/\s*\(예시\)\s*$/, '').trim(); } catch (e) {}
    return function (w) {
      var L = [], lg = isCw ? logs(x) : [];
      L.push((site ? '[' + site + '] ' : '') + (isCw ? '민원 #' + x.no : '지시 #' + x.no) + (x.ho ? ' · ' + x.ho + (/호$/.test(String(x.ho)) ? '' : '호') : ''));
      L.push((isCw ? '접수 ' : '지시 ') + String(x.at || '').slice(5, 16).replace('T', ' ') + (x.by ? ' · ' + x.by : '') + (x.due ? ' · 기한 ' + md(x.due) : ''));
      L.push('내용: ' + String(isCw ? x.t || it.t || '' : x.body || x.t || it.t || '').trim());
      if (isCw && w && x.tel && !/\*/.test(String(x.tel))) L.push('연락처: ' + x.tel);
      L.push('상태: ' + (x.st || (isCw ? '접수' : '할 일')) + (x.done ? ' (' + String(x.done).slice(5, 16).replace('T', ' ') + ')' : ''));
      if (lg.length) { L.push('처리 기록'); lg.slice(-8).forEach(function (g) { L.push('- ' + g.at + ' ' + g.who + (g.st ? ' [' + g.st + ']' : '') + (g.note ? ': ' + g.note : '')); }); }
      return L.join('\n');
    };
  }
  TH.ksJob = ksJob;
  function jobOpen(it, pre) {
    TH.jit = it;
    var j = it.job, x = j.x, isCw = j.kind === 'cw', st = { done: '', why: '', help: false };
    var cs = isCw ? cwState(x) : { own: null, help: null }, me = meName(), mine = !!(cs.own && me && cs.own.who === me), adm = meAdm();
    var free = isCw && x.st === '접수' && !cs.own, take = isCw && !mine && !!cs.help && (cs.help.to === me || (cs.help.to === '관리자' && adm));
    var hb = helpTo();
    var canDo = isCw ? mine : !!j.can;
    var steps = isCw
      ? [['접수', (x.by || '') + ' · ' + String(x.at || '').slice(5, 16), 'done'],
         ['맡음', cs.own ? cs.own.who + (mine ? ' (나)' : '') + ' · ' + cs.own.at : '맡은 사람 없음', cs.own ? 'done' : 'now'],
         ['처리', x.st === '보류' ? '멈춤' : cs.own ? '하는 중' : '', cs.own ? 'now' : 'todo'],
         ['끝', '했어요를 누르면 완료로 바뀌어요', 'todo']]
      : [['지시', '본사 · ' + String(x.at || '').slice(5, 10) + (x.due ? ' · 기한 ' + md(x.due) : ''), 'done'], ['하기', '지금 할 차례', 'now'], ['보고', '했어요를 누르면 본사에 바로 보여요', 'todo']];

    var sub = String(it.s || ''); if (isCw && cs.own) sub = sub.replace(/맡은 사람 없음/, mine ? '내가 하는 중' : cs.own.who + ' 님이 하는 중');
    var body = (String(it.t || '').length > 16 ? '<div style="margin:0 2px 4px;font-size:17px;font-weight:700">' + esc(it.t) + '</div>' : '') + '<div class="th-mu" style="margin:0 2px 10px">' + esc(sub) + '</div>' +
      (!isCw && x.body ? '<div class="th-cd"><div style="white-space:pre-wrap;font-size:17px">' + esc(x.body) + '</div></div>' : '') +
      (cs.help ? '<div class="th-cd"><div class="th-mu" style="margin:0;color:' + RED + '">도움 요청 · ' + esc(cs.help.who) + ' ' + esc(cs.help.at) + ' → ' + esc(cs.help.to) + (cs.help.msg ? ' — ' + esc(cs.help.msg) : '') + '</div></div>' : '');
    if (isCw) body += cwGuideHtml(cwGuide(String(x.t || it.t || '') + ' ' + String(x.body || '')));

    if (isCw && cwHasP(x)) body += '<div class="th-cd" id="th-pt"><div style="display:flex;align-items:center;gap:8px"><div style="flex:1;font-size:16px">담당 <b>' + esc(x.part || '정하지 않음') + '</b>' + (!x.part ? '<span class="th-mu" style="margin:0"> · 모두에게 보여요</span>' : TH.cwStaff && !cwOn(x.part) ? '<span class="th-mu" style="margin:0"> · 이 담당에 사람이 없어 모두에게 보여요</span>' : '') + '</div>' + (x.st !== '완료' ? '<button type="button" class="th-lnk" data-pt="1" style="margin:0">담당 바꾸기</button>' : '') + '</div>' +
      '<div id="th-pts" hidden style="margin-top:8px"><div class="th-ch">' + CWP.concat(['']).map(function (q) { return '<button type="button" data-ptv="' + q + '" aria-pressed="' + String((x.part || '') === q) + '">' + (q || '모두') + '</button>'; }).join('') + '</div><div class="th-mu" style="margin-top:6px">고르면 바로 바뀌고 처리 기록에 남아요.</div></div></div>';

    if (isCw && x.tel) { var td = String(x.tel).replace(/[^0-9+]/g, ''); body += /\*/.test(String(x.tel)) || td.length < 7 ? '<div class="th-mu" style="margin:0 2px 10px">연락처 ' + esc(x.tel) + ' (예전에 가려 저장된 번호)</div>' : '<a class="th-call" href="tel:' + esc(td) + '" style="margin:0 0 10px">☎ 연락처 ' + esc(x.tel) + ' 전화</a>'; }

    if (free || take) body += '<button type="button" class="th-big" id="th-take" style="margin-top:0">' + (take ? '제가 할게요 (넘겨받기)' : '제가 할게요') + '</button><div class="th-mu" style="margin:6px 2px 12px">누르면 이름과 시각이 남고, 팀 모두에게 하는 사람이 보여요.</div>';
    else if (isCw && !mine) body += '<div class="th-cd"><div class="th-mu" style="margin:0">' + (cs.own ? esc(cs.own.who) + ' 님이 하고 있어요.' : '지금은 볼 수만 있어요.') + '</div></div>';
    if (canDo) {
      body += '<div id="th-pick" class="th-two"><button type="button" class="th-fill" data-dn="ok">했어요</button>' + (isCw ? '<button type="button" data-dn="ng">못 했어요</button>' : '') + '</div>' +
        '<div id="th-form" hidden><div class="th-q" id="th-fq" style="margin:2px 2px 8px"></div>' +
        '<div id="th-why" hidden><label class="th-l" style="margin-top:0">이유</label><div class="th-ch">' + WHY.map(function (w) { return '<button type="button" data-why="' + esc(w) + '" aria-pressed="false">' + esc(w) + '</button>'; }).join('') + '</div></div>' +
        '<label class="th-l" for="th-cmt">코멘트 (안 적어도 돼요)</label><textarea id="th-cmt" maxlength="300" placeholder="예: 펌프 압력 정상으로 돌림"></textarea>' +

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

    if (isCw && adm && x.st !== '완료' && x.st !== '취소') body += '<div class="th-lnks"><button type="button" class="th-lnk" data-cxl="1">잘못 적은 민원이면 취소로 닫기</button></div>';
    body += '<div class="th-lnks"><button type="button" class="th-lnk" data-ks="1">카톡으로 보내기</button></div>';
    var ov = sheet(it.t, body, '', shClose), DP = [];
    ov.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-pt],[data-ptv]') : null; if (!t || t.disabled) return;
      if (t.hasAttribute('data-pt')) { var bx = ov.querySelector('#th-pts'); if (bx) bx.hidden = !bx.hidden; return; }
      var v = t.getAttribute('data-ptv') || ''; if (v === (x.part || '')) { ov.querySelector('#th-pts').hidden = true; return; }
      [].forEach.call(ov.querySelectorAll('[data-ptv]'), function (b) { b.disabled = true; });
      call('cwLog', { no: x.no, part: v }).then(function (r) { done(r, '담당을 ' + (v || '모두') + '로 바꿨어요'); }, function (er) { [].forEach.call(ov.querySelectorAll('[data-ptv]'), function (b) { b.disabled = false; }); toast(String(er && er.message || '바꾸지 못했어요')); });
    });
    ov.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-ks]')) ksOpen({ title: '카톡으로 보내기 · ' + docName(x, isCw), text: ksJob(x, isCw, it), pii: { tels: x.tel ? [x.tel] : [] } }); });
    function dthumbs() { var b = ov.querySelector('#th-dths'), n = ov.querySelector('#th-dnote'); if (!b) return; b.innerHTML = DP.map(function (q, i) { return '<div><img alt="끝낸 사진 ' + (i + 1) + '" src="data:image/jpeg;base64,' + q + '"><button type="button" data-drm="' + i + '" aria-label="사진 ' + (i + 1) + ' 빼기">✕</button></div>'; }).join(''); if (n) { n.hidden = !DP.length; n.textContent = DP.length ? '사진 ' + DP.length + '장은 적기를 누르면 보고 대화방에 이 일 번호와 같이 올라가요.' : ''; } }
    function dadd(el) { var fs = [].slice.call(el.files || []).slice(0, 6 - DP.length); el.value = ''; if (!fs.length) return; if (typeof W.shrink !== 'function') { toast('사진을 열 수 없어요'); return; } Promise.all(fs.map(W.shrink)).then(function (a) { DP = DP.concat(a).slice(0, 6); dthumbs(); }, function () { toast('사진을 열 수 없어요'); }); }
    function dsend(cm) {
      if (thTour()) return;
      try {
        if (typeof W.tab !== 'function' || typeof W.rmGo !== 'function' || typeof W.talkSend !== 'function' || !D.getElementById('tx')) throw new Error('x');

        var nr = repNone(); W.tab('talk'); W.rmGo(nr ? '전체' : '@보고'); PICS = DP.slice();
        if (nr) setTimeout(function () { toast('보고 받을 사람이 정해지지 않아 끝낸 사진은 전체 방에 올렸어요'); }, 4500);

        try { BOARD = { p: docName(x, isCw), k: isCw ? '민원 처리' : '지시 처리', l: x.ho ? x.ho + '호' : '', c: bdTxt(x, isCw, it, cm), g: st.done === 'ok' ? '작업 후' : '작업 중' }; } catch (q) {}
        D.getElementById('tx').value = ('[' + (isCw ? '민원 #' + x.no : '지시 #' + x.no) + ' ' + (st.done === 'ok' ? '끝냄' : '못 함') + '] ' + String(it.t || '') + (cm ? ' — ' + cm : '')).slice(0, 500);
        W.talkSend(); TH.at = 0;
      } catch (er) { toast('처리 기록은 남았어요. 사진은 보고 대화방에서 다시 올려 주세요'); }
    }
    ['th-dcam', 'th-dpick'].forEach(function (id) { var f = ov.querySelector('#' + id); if (f) f.addEventListener('change', function () { dadd(this); }); });

    if (pre && pre.done && canDo) { st.done = pre.done; if (pre.files && pre.files.length) dadd({ files: pre.files, set value(v) {} }); setTimeout(function () { try { sync(); var g = ov.querySelector('#th-go'); if (g) g.focus(); } catch (q) {} }, 0); }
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
      var t = e.target.closest ? e.target.closest('[data-dn],[data-why],[data-help],[data-drop],[data-cxl],[data-back],#th-go,#th-take,#th-hgo,[data-dcap],[data-drm]') : null; if (!t || t.disabled) return;
      if (t.hasAttribute('data-dcap')) { var fi = ov.querySelector(t.getAttribute('data-dcap') === 'cam' ? '#th-dcam' : '#th-dpick'); if (fi) fi.click(); return; }
      if (t.hasAttribute('data-drm')) { DP.splice(+t.getAttribute('data-drm'), 1); dthumbs(); return; }
      if (t.hasAttribute('data-dn')) { st.done = t.getAttribute('data-dn'); st.why = ''; st.help = false; sync(); try { ov.querySelector('#th-cmt').focus(); } catch (q) {} return; }
      if (t.hasAttribute('data-back')) { st.done = ''; st.why = ''; st.help = false; sync(); return; }
      if (t.hasAttribute('data-why')) { st.why = t.getAttribute('data-why'); sync(); return; }
      if (t.hasAttribute('data-help')) { st.help = !st.help; st.done = ''; sync(); if (st.help) try { ov.querySelector('#th-hcm').focus(); } catch (q) {} return; }
      if (t.hasAttribute('data-cxl')) { var qq = '#' + x.no + ' 민원을 취소로 닫을까요? 지우지 않고 기록에 남아요. 관리 화면 공용 민원에서 되돌릴 수 있어요.'; Promise.resolve(typeof W.uiC === 'function' ? W.uiC(qq) : W.confirm(qq)).then(function (y) { if (!y) return; busy(t, '닫는 중…'); call('cwLog', { no: x.no, st: '취소', note: '잘못 적은 민원' }).then(function (r) { done(r, '취소로 닫았어요'); }, fail(t, '취소')); }); return; }
      if (t.hasAttribute('data-drop')) { busy(t, '내려놓는 중…'); call('cwLog', { no: x.no, st: '접수', note: '내려놓기' }).then(function (r) { done(r, '내려놓았어요. 다른 사람이 맡을 수 있어요'); }, fail(t, '내려놓기')); return; }
      if (t.id === 'th-take') { claim(x, take, t); return; }
      if (t.id === 'th-hgo') { var hc = String((ov.querySelector('#th-hcm') || {}).value || '').trim(); busy(t, '전달하는 중…'); call('cwLog', { no: x.no, st: x.st, note: '[도움 요청 → ' + (hb ? hb.name : '관리자') + ']' + (hc ? ' ' + hc : '') }).then(function (r) { done(r, (hb ? hb.name + ' 님' : '관리자') + '에게 전달했어요'); }, fail(t, '민원 전달')); return; }
      if (t.id === 'th-go') {
        var cm = String((ov.querySelector('#th-cmt') || {}).value || '').trim(); busy(t, '적는 중…');
        var p = isCw ? call('cwLog', { no: x.no, st: st.done === 'ok' ? '완료' : '보류', note: st.done === 'ok' ? cm : '[' + st.why + ']' + (cm ? ' ' + cm : '') }) : call('hqdDone', { no: x.no, memo: cm });
        var ok1 = function (r) { done(r, st.done === 'ok' ? '했어요로 적었어요' : '못 했어요로 적었어요'); var np = DP.length; if (np) dsend(cm); if (st.done === 'ok') setTimeout(function () { docAsk(it.t, np, docName(x, isCw), function (w) { var t0 = ksJob(x, isCw, it)(w).replace(/상태: .*$/m, '상태: 끝냄'); return t0 + (cm && t0.indexOf(cm) < 0 ? '\n한 일: ' + cm : ''); }, [x.tel]); }, 400); };
        p.then(ok1, function (er) { if (thTour()) { ok1(null); return; } t.disabled = false; sync(); toast(String(er && er.message || '적지 못했어요')); });
      }
    });
    sync();
  }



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

  if (!PERS) { var eqIv = setInterval(function () { if (typeof W.eqScanFile !== 'function') return; clearInterval(eqIv);
    W.eqScanFile = function (el) { var f = el.files && el.files[0]; el.value = ''; if (!f) return; qrRead(f).then(qrRoute, function () { toast('QR을 못 읽었어요. 코드를 적어 주세요'); qrManual(); }); };
    W.eqScan = function () { var c = D.getElementById('eq-cam'); if (c && coarse()) c.click(); else qrManual(); }; }, 500); setTimeout(function () { clearInterval(eqIv); }, 30000); }

  function bdTxt(x, isCw, it, cm) {
    var cut = function (v) { return String(v || '').replace(/0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}/g, '').replace(/\s+/g, ' ').trim(); };
    var what = cut(x && x.t || it && it.t), did = cut(cm);
    if (what && x && x.tel) what = what.split(String(x.tel)).join('').trim();
    return ((isCw ? '민원: ' : '지시: ') + (what || '-') + (did && did !== what ? ' · 한 일: ' + did : '')).slice(0, 200);
  }
  function docName(x, isCw) { return (isCw ? '민원 #' : '지시 #') + x.no + (x.ho ? ' ' + x.ho + '호' : ''); }


  function docAsk(title, np, pname, kst, ktel) {
    var c = cat(), R = [];
    if (np) R.push(['pd', '이 일 사진대지 PDF 만들기', '사진 ' + np + '장 · 민원 내용 · 위치 · 한 일이 채워져요']);
    if (has('report')) R.push(['rp', '보고로 올리기', '보고 대화방에 끝낸 일을 한 줄로']);
    if (!R.length) return;
    if (kst) R.push(['ks', '카톡으로 알리기', '쓰던 카톡 방에 끝낸 일을 글로 (보내기 전에 고칠 수 있어요)']);
    var body = '<div class="th-cd"><div class="th-q">끝냈어요. 서류로도 남길까요?</div><div class="th-mu">' + esc(title || '') + ' · 오늘 업무일지에는 따로 안 해도 들어가요.' + (np ? '' : ' 사진이 없어 사진대지는 만들지 않아요.') + '</div></div>' +
      R.map(function (r) { return '<button type="button" class="th-big" style="margin-top:10px;background:#fff;color:var(--c-pri-tx,#0F766E);border:1px solid #d1d5db" data-da="' + r[0] + '">' + esc(r[1]) + '<span style="display:block;font-size:13.5px;font-weight:500;color:' + GRAY + ';margin-top:2px">' + esc(r[2]) + '</span></button>'; }).join('') +
      '<div class="th-mu" id="th-dres" role="status" style="margin-top:10px"></div><button type="button" class="th-lnk" data-x="1" style="margin-top:8px">괜찮아요</button>';
    var ov = sheet('서류로 남기기', body, '', null, '닫기'), res = ov.querySelector('#th-dres'), tries = 0;
    function make(btn) {
      if (thTour()) { res.innerHTML = '둘러보기라 서류를 만들지 않아요. 로그인하면 <b>' + esc(pname) + ' 사진대지</b> PDF가 이 자리에 바로 나와요.'; return; }
      btn.disabled = true; res.textContent = '만드는 중… (사진이 올라가는 동안 잠깐 걸려요)';
      var T = today();
      call('photoDoc', { from: T, to: T, p: pname, k: '', send: '', note: '', sig: '', ui: 'th' }).then(function (r) {
        btn.disabled = false;
        if (r && r.shown) { res.innerHTML = '<b>' + esc(r.title || pname) + '</b> — 미리보기를 열었어요. [인쇄]나 [PDF 저장]을 눌러 주세요.'; return; }
        res.innerHTML = '<b>' + esc(r.title || pname) + '</b> · ' + (+r.n || 0) + '장<br>' + (r.pdf ? '<a href="' + esc(r.pdf) + '" target="_blank" rel="noopener">PDF 열기 · 저장</a>' : '') + (r.doc ? ' · <a href="' + esc(r.doc) + '" target="_blank" rel="noopener">문서로 고치기</a>' : '');
      }, function (er) {
        var m = String(er && er.message || '');
        if (/보드판 사진이 없|기록이 아직 없/.test(m) && tries < 6) { tries++; res.textContent = '사진이 아직 올라가는 중이에요… (' + tries + ')'; setTimeout(function () { make(btn); }, 4000); return; }
        btn.disabled = false; res.textContent = m || '만들지 못했어요';
      });
    }
    ov.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('[data-da]') : null; if (!t) return; var k = t.getAttribute('data-da');
      if (k === 'pd') { make(t); return; }
      shClose(); if (k === 'ks') { try { ksOpen({ title: '끝낸 일', text: kst, pii: { tels: ktel || [] } }); } catch (q) {} return; } if (k === 'rp') { try { var f = c.report; if (f) f[2](); } catch (q) {} } });
  }


  function pastDoc(x) {
    var pname = docName(x, true), from = String(x.at || '').slice(0, 10) || today(), to = String(x.done || '').slice(0, 10) || today();
    if (to < from) to = from;
    var ov = sheet('이 일 서류', '<div class="th-cd"><div class="th-q">' + esc(hoPre(x) + String(x.t || '')) + '</div><div class="th-mu">민원 #' + esc(x.no) + ' · ' + esc(md(from)) + ' 접수' + (x.done ? ' · ' + esc(md(to)) + ' 끝냄' : '') + '</div></div><div class="th-mu" id="th-pres" role="status" style="margin-top:10px">사진대지를 만드는 중…</div>', '', null, '닫기'), res = ov.querySelector('#th-pres');
    if (thTour()) { res.innerHTML = '둘러보기라 서류를 만들지 않아요. 로그인하면 <b>' + esc(pname) + ' 사진대지</b> PDF가 이 자리에 바로 나와요.'; return; }
    call('photoDoc', { from: from, to: to, p: pname, k: '', send: '', note: '', sig: '', ui: 'th' }).then(function (r) {
      if (r && r.shown) { res.innerHTML = '<b>' + esc(r.title || pname) + '</b> — 미리보기를 열었어요. [인쇄]나 [PDF 저장]을 눌러 주세요.'; return; }
      res.innerHTML = '<b>' + esc(r.title || pname) + '</b> · ' + (+r.n || 0) + '장<br>' + (r.pdf ? '<a href="' + esc(r.pdf) + '" target="_blank" rel="noopener">PDF 열기 · 저장</a>' : '') + (r.doc ? ' · <a href="' + esc(r.doc) + '" target="_blank" rel="noopener">문서로 고치기</a>' : '');
    }, function (er) { var m = String(er && er.message || ''); res.textContent = /보드판 사진이 없|기록이 아직 없/.test(m) ? '이 민원은 끝낼 때 올린 사진이 없어 사진대지를 만들지 않았어요. 처리 기록은 민원 목록에 그대로 있어요.' : (m || '만들지 못했어요'); });
  }
  TH.pastDoc = pastDoc;
  function cwDocBtns() {
    var L = D.getElementById('cw-list'), C0 = null; try { C0 = typeof C !== 'undefined' ? C : null; } catch (e) {}
    if (!L || !Array.isArray(C0)) return;
    if (!PERS) [].forEach.call(L.children, function (el, i) { var x = C0[i]; if (!x || x.st !== '완료' || el.querySelector('[data-pdoc]')) return; var bt = el.querySelector('.bt'); if (!bt) return;
      var b = D.createElement('button'); b.className = 'sm'; b.type = 'button'; b.setAttribute('data-pdoc', String(i)); b.textContent = '서류 보기'; b.addEventListener('click', function () { pastDoc(x); }); bt.appendChild(b); });
    [].forEach.call(L.children, function (el, i) { var x = C0[i]; if (!x || el.querySelector('[data-pks]')) return; var bt = el.querySelector('.bt'); if (!bt) return;
      var b = D.createElement('button'); b.className = 'sm m'; b.type = 'button'; b.setAttribute('data-pks', String(i)); b.textContent = '카톡으로'; b.addEventListener('click', function () { ksOpen({ title: '카톡으로 보내기 · ' + docName(x, true), text: ksJob(x, true, { t: x.t }), pii: { tels: x.tel ? [x.tel] : [] } }); }); bt.appendChild(b); });
  }
  (function cwHook(n) {
 if (typeof W.cwDraw === 'function' && !W.cwDraw.__thDoc) { var o = W.cwDraw, f = function () { var r = o.apply(this, arguments); try { cwDocBtns(); } catch (e) {} return r; }; f.__thDoc = 1; W.cwDraw = f; try { cwDocBtns(); } catch (e) {} } if (n < 40) setTimeout(function () { cwHook(n + 1); }, 500); })(0);

  function talkKs(a) {
    var L = D.getElementById('talk-list'); if (!L || !a || !W.__TH || !W.__TH.ks) return;
    var ms = L.querySelectorAll('.msg'); if (ms.length !== a.length) return;
    var site = String((typeof SITE !== 'undefined' && SITE) || W.SITE || '').replace(/\s*\(예시\)\s*$/, '');
    Array.prototype.forEach.call(ms, function (el, i) {
      if (el.querySelector('[data-tks]')) return; var m = a[i] || {};
      var b = D.createElement('button'); b.type = 'button'; b.className = 'm sm'; b.setAttribute('data-tks', String(i)); b.style.cssText = 'margin:2px 4px 0;font-size:12px'; b.textContent = '카톡으로';
      b.onclick = function () {
        var ph = (m.ids || []).filter(function (x) { return String(x).indexOf('f:') !== 0; }).length, fl = (m.ids || []).length - ph;
        var t = (site ? '[' + site + '] ' : '') + '업무공유 · ' + String(m.at || '').slice(5, 16).replace('T', ' ') + (m.who ? ' · ' + m.who : '') + '\n' + String(m.t || '') + (ph || fl ? '\n(' + [ph ? '사진 ' + ph + '장' : '', fl ? '파일 ' + fl + '개' : ''].filter(Boolean).join(' · ') + '은 앱에서 볼 수 있어요)' : '');
        W.__TH.ks({ title: '업무공유 글', text: t });
      };
      el.appendChild(b);
    });
  }
  (function talkHook(n) { if (typeof W.talkDraw === 'function' && !W.talkDraw.__thKs) { var o = W.talkDraw, f = function (a) { var r = o.apply(this, arguments); try { talkKs(a); } catch (e) {} return r; }; f.__thKs = 1; W.talkDraw = f; } if (n < 40) setTimeout(function () { talkHook(n + 1); }, 500); })(0);

  function jnKs() {
    var aj = (typeof AJ !== 'undefined' && AJ) || null; if (!aj || !W.__TH || !W.__TH.ks) return;
    var doc = D.querySelector('button[onclick="ajDoc(false)"]'); if (!doc || doc.parentNode.querySelector('[data-jks]')) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'm'; b.setAttribute('data-jks', '1'); b.textContent = '카톡으로 보내기';
    b.onclick = function () {
      var site = String((typeof SITE !== 'undefined' && SITE) || W.SITE || '').replace(/\s*\(예시\)\s*$/, '');
      var rows = aj.rows || [], L = [(site ? '[' + site + '] ' : '') + '업무일지 · ' + String(aj.date || '')];
      rows.forEach(function (x, i) { L.push((i + 1) + '. ' + String(x['업무내용'] || '') + ' — ' + (x['진행여부'] === '진행' ? '진행' : '완료') + (x['조치결과'] ? ' · ' + x['조치결과'] : '') + (x['호실'] ? ' · ' + x['호실'] + '호' : '')); });
      if (!rows.length) L.push('적힌 일이 없어요');
      W.__TH.ks({ title: '업무일지', text: L.join('\n') });
    };
    doc.parentNode.appendChild(b);
  }
  (function jnHook(n) { if (typeof W.jnDraw === 'function' && !W.jnDraw.__thKs) { var o = W.jnDraw, f = function () { var r = o.apply(this, arguments); try { jnKs(); } catch (e) {} return r; }; f.__thKs = 1; W.jnDraw = f; } if (n < 40) setTimeout(function () { jnHook(n + 1); }, 500); })(0);

  function calWin(d) { d = String(d || ''); if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return ''; var k = function (n) { return new Date(Date.now() + 9 * 36e5 + n * 864e5).toISOString().slice(0, 10); }; return d < k(0) || d > k(15) ? ' · ' + (+d.slice(5, 7)) + '/' + (+d.slice(8)) + ' 일정은 구글 캘린더에 들어갔어요. 앱 목록은 오늘부터 2주 안만 보여요' : ''; }

  function guess(text, photos) {
    var s = String(text || ''), g = { dong: '', ho: '', date: '', time: '' };
    var sp = s.replace(/0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}/g, ' ');
    var m = /(\d{2,4})\s*-\s*(\d{2,4})(?!\d)(?!\s*(?:원|개|대|명|시|분|일|월|년|번|층|m|M))/.exec(sp); if (m) { g.dong = m[1]; g.ho = m[2]; }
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


  function repInfo(L) { var r = (Array.isArray(L) ? L : []).filter(function (x) { return x && x.report; })[0]; return r ? !((r.to || []).length || (r.cand || []).length) : null; }
  function repNone() { try { if (typeof RMS !== 'undefined' && Array.isArray(RMS) && RMS.length) { var v = repInfo(RMS); if (v !== null) TH.norep = v; } } catch (e) {} return TH.norep === true; }
  var NOREP = '보고 받을 사람이 정해지지 않아 보고는 빠졌어요. 조직 설정에서 보고선을 정하면 보여요.';
  function kinds() { var L = []; if (PERS) { L.push('cw'); if (typeof W.ajRun === 'function') L.push('aj'); L.push('cal'); return L; } var nr = has('report') && repNone(); if (has('cwAdd') || has('cw')) L.push('cw'); if (has('report') && !nr) L.push('rep'); if (nr) L.push('aj'); if (has('cal')) L.push('cal'); return L; }
  function capOpen(fix) {
    var K = kinds(); if (!K.length) { toast('이 현장은 적을 곳이 꺼져 있어요'); return; }
    if (typeof fix !== 'string' || K.indexOf(fix) < 0) fix = '';
    var S = { photos: [], kind: fix, touched: !!fix, part: '', ptE: false }, PT = !PERS && !!TH.cwp;
    var body = '<div class="th-cd"><div class="th-q" id="th-ask">무엇을 적을까요?</div><div class="th-mu">사진을 찍거나 글로 적으면 종류와 장소를 짐작해서 물어봐요. 누르기 전에는 저장하지 않아요.</div></div>' +
      (TH.tf && TH.tf.full ? '<div class="th-mu" id="th-nopic" style="color:#B91C1C">사진은 지금 저장할 수 없어요. 팀 파일이 거의 찼어요. 글은 그대로 저장돼요.</div>' :
      '<div class="th-two"><button type="button" data-cap="cam">사진 찍기</button><button type="button" data-cap="pick">앨범에서</button></div>') +

      (PERS || (cat().eqScan && !cat().eqScan.lk) ? '<button type="button" class="th-s" data-qr="1" style="margin-top:10px;width:100%">QR 찍기 · 설비 이력 · 순찰 체크</button><input type="file" id="th-qr" accept="image/*" capture="environment" hidden>' : '') +
      '<input type="file" id="th-cam" accept="image/*" capture="environment" hidden><input type="file" id="th-pick" accept="image/*" multiple hidden>' +
      '<div class="th-th" id="th-ths"></div>' +
      (W.__SLOCR ? '<button type="button" class="th-s" id="th-ocr" hidden style="margin-top:10px;width:100%">사진 속 글자 읽기 (폰 안에서)</button>' : '') +
      '<label class="th-l" for="th-tx">내용</label><textarea id="th-tx" maxlength="500" placeholder="예: 102동 지하 펌프실 급수 안 나옴"></textarea>' +
      '<div class="th-mu">키보드의 마이크를 누르면 말로 적을 수 있어요.</div>' +
      '<label class="th-l">종류</label><div class="th-ch" id="th-kd">' + K.map(function (k) { return '<button type="button" data-kd="' + k + '" aria-pressed="false">' + KIND[k] + '</button>'; }).join('') + '</div>' +
      (!PERS && has('report') ? '<div class="th-mu" id="th-norep"' + (K.indexOf('rep') < 0 ? '' : ' hidden') + '>' + NOREP + '</div>' : '') +
      '<div id="th-pl"><div class="th-row2"><span><label class="th-l" for="th-dong">동</label><input type="text" id="th-dong" inputmode="numeric" placeholder="예: 102"></span><span><label class="th-l" for="th-ho">호</label><input type="text" id="th-ho" inputmode="numeric" placeholder="예: 812"></span></div></div>' +
      '<div id="th-telw" hidden><label class="th-l" for="th-tel">연락처 (선택)</label><input type="tel" id="th-tel" inputmode="tel" autocomplete="off" maxlength="30" placeholder="예: 010-1234-5678"><div class="th-mu">연락처 칸 번호는 그대로 남아 눌러서 전화할 수 있어요. 내용 글에 적은 번호는 가려져요.</div></div>' +
      (PT ? '<div id="th-ptw" hidden><label class="th-l">담당</label><div class="th-ch" id="th-ptc">' + [''].concat(CWP).map(function (q) { return '<button type="button" data-ptk="' + q + '" aria-pressed="false">' + (q || '모두') + '</button>'; }).join('') + '</div><div class="th-mu" id="th-ptn">모두로 두면 누구나 받아요.</div></div>' : '') +
      '<div id="th-dt" hidden><label class="th-l">날짜와 시간</label><div class="th-row2"><input type="date" id="th-d" aria-label="날짜"><input type="time" id="th-t" aria-label="시간 (안 적어도 돼요)"></div></div>' +
      '<div class="th-mu" id="th-note"></div>' +
      '<button type="button" class="th-big" id="th-save" disabled>내용을 적어 주세요</button>' +
      (PERS ? '<div class="th-two" style="margin-top:10px">' + (typeof W.datOpen === 'function' ? '<button type="button" data-pg="datOpen">자료 올리기</button>' : '') + (typeof W.jnOpen === 'function' ? '<button type="button" data-pg="jnOpen">오늘 업무일지</button>' : '') + '</div>' : '');
    var ov = sheet(fix === 'cw' ? '민원 접수' : '새로 적기', body, '', null, '취소');
    var $ = function (id) { return ov.querySelector('#' + id); };
    function upd(auto) {
      var tx = $('th-tx').value.trim();
      if (auto) {
        var g = guess(tx, S.photos);
        if (g.kind === 'rep' && K.indexOf('rep') < 0 && K.indexOf('aj') >= 0) g.kind = 'aj';
        if (K.indexOf(g.kind) < 0) g.kind = K[0];
        if (!S.touched) S.kind = g.kind;
        if (!$('th-dong').dataset.e) $('th-dong').value = g.dong; if (!$('th-ho').dataset.e) $('th-ho').value = g.ho;
        if (!$('th-tel').dataset.e) { var pm = tx.match(/0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}/); $('th-tel').value = pm ? pm[0] : ''; }
        if (!$('th-d').dataset.e) $('th-d').value = g.date || ''; if (!$('th-t').dataset.e) $('th-t').value = g.time || '';
      }
      if (!S.kind) S.kind = K[0];
      [].forEach.call(ov.querySelectorAll('[data-kd]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-kd') === S.kind)); });
      $('th-dt').hidden = S.kind !== 'cal'; $('th-pl').hidden = S.kind === 'cal'; $('th-telw').hidden = S.kind !== 'cw';
      if (PT) { if (auto && !S.ptE) S.part = cwGuessP(tx); $('th-ptw').hidden = S.kind !== 'cw'; [].forEach.call(ov.querySelectorAll('[data-ptk]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ptk') === S.part)); }); $('th-ptn').textContent = !S.part ? '모두로 두면 누구나 받아요.' : TH.cwStaff && !cwOn(S.part) ? S.part + ' 담당에 사람이 없어 모두에게 보여요.' : S.part + ' 담당에게 먼저 보여요' + (S.ptE ? '.' : ' (내용을 보고 골라 뒀어요).'); }
      var dong = $('th-dong').value.trim(), ho = $('th-ho').value.trim(), place = (dong ? dong + '동 ' : '') + (ho ? ho + '호 ' : '');
      var okk = S.kind === 'rep' ? !!(tx || S.photos.length) : S.kind === 'cal' ? !!(tx && $('th-d').value) : !!tx;
      var ask = !okk ? '무엇을 적을까요?' : S.kind === 'cal' ? md($('th-d').value) + ' 일정으로 적을까요?' : place.trim() + (place ? ' ' : '') + KIND[S.kind] + '으로 적을까요?';
      if (S.kind === 'rep' && okk) ask = (place ? place.trim() + ' ' : '') + '보고로 올릴까요?';
      $('th-ask').textContent = ask.replace(/^\s+/, '');
      var pn = PERS && S.photos.length ? ' 사진 ' + S.photos.length + '장은 자료 올리기(사진)에 같이 들어가요.' : '';
      $('th-note').textContent = S.kind === 'cw' ? '민원 목록에 올라가고 같은 현장 사람이 봐요.' + (pn || (S.photos.length ? ' 사진은 민원에 붙지 않아요. 사진도 보내려면 보고를 고르세요.' : ''))
        : S.kind === 'aj' ? '오늘 업무일지에 한 줄로 들어가요.' + (pn || (!PERS && S.photos.length ? ' 사진은 업무 기록에 붙지 않아요. 사진도 남기려면 민원이나 자료 올리기를 쓰세요.' : ''))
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
    ['th-dong', 'th-ho', 'th-d', 'th-t', 'th-tel'].forEach(function (id) { $(id).addEventListener('input', function () { this.dataset.e = '1'; upd(false); }); });
    ov.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-cap],[data-qr],[data-pg],[data-kd],[data-ptk],[data-rm],#th-ocr,#th-save') : null; if (!t) return;
      if (t.hasAttribute('data-ptk')) { S.part = t.getAttribute('data-ptk') || ''; S.ptE = true; upd(false); return; }
      if (t.hasAttribute('data-pg')) { var pf = W[t.getAttribute('data-pg')]; shClose(); if (typeof pf === 'function') setTimeout(function () { try { pf(); } catch (x) {} }, 60); return; }
      if (t.hasAttribute('data-qr')) { if (!coarse()) { shClose(); qrManual(); return; } var qi = $('th-qr'); if (qi) qi.click(); return; }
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

      var pup = function (msg) { var P = PERS && !thTour() ? S.photos.slice() : []; shClose(); if (!P.length) { toast(msg); return; } var i = 0, nm = today().replace(/-/g, '') + '_' + kst().toISOString().slice(11, 16).replace(':', ''); (function next() { if (i >= P.length) { toast(msg + ' · 사진 ' + P.length + '장은 자료 올리기(사진)에'); return; } var k = i++; call('datUp', { name: nm + '_' + (k + 1) + '.jpg', mime: 'image/jpeg', b64: P[k], kind: '사진' }).then(next, function () { toast(msg + ' · 사진은 못 올렸어요'); }); })(); };
      if (S.kind === 'aj') {
        call('ajAdd', { date: '', ho: ho, text: ((dong && tx.indexOf(dong + '동') < 0 ? dong + '동 ' : '') + tx), st: '완료', a: '' }).then(function (r) { pup('업무 기록으로 적었어요 · 오늘 업무일지에 들어가요' + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); }, fail);
        return;
      }
      if (PERS && S.kind === 'cal') {
        var cs = D.getElementById('ca-cat'), cat0 = cs && cs.options && cs.options[0] ? cs.options[0].value : '업무';
        call('calAdd', { date: $('th-d').value, time: $('th-t').value, title: tx, cat: cat0, shared: false }).then(function (r) { pup('일정으로 적었어요' + calWin($('th-d').value) + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); }, fail);
        return;
      }
      if (S.kind === 'cw') {
        var text = (dong && tx.indexOf(dong + '동') < 0 ? dong + '동 ' : '') + tx;
        call('cwAdd', PT ? { ho: ho, tel: String($('th-tel').value || '').trim().slice(0, 30), text: text, part: S.part } : { ho: ho, tel: String($('th-tel').value || '').trim().slice(0, 30), text: text }).then(function (r) { if (PERS) pup('민원으로 적었어요' + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); else { shClose(); toast('민원으로 적었어요' + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); } try { if (r && r.cw && typeof W.cwDraw === 'function') W.cwDraw(r); } catch (q) {} refresh(true); }, fail);
      } else if (S.kind === 'cal') {
        call('add', { date: $('th-d').value, time: $('th-t').value, title: tx, memo: '' }).then(function (r) { shClose(); toast('일정으로 적었어요' + (!r && thTour() ? ' (둘러보기라 저장하지 않아요)' : '')); refresh(true); }, fail);
      } else {
        var place = (dong ? dong + '동 ' : '') + (ho ? ho + '호 ' : '');
        try {
          if (typeof W.tab !== 'function' || typeof W.rmGo !== 'function' || typeof W.talkSend !== 'function' || !D.getElementById('tx')) throw new Error('보고 대화방을 열지 못했어요');
          W.tab('talk'); W.rmGo('@보고');
          PICS = S.photos.slice();
          var el = D.getElementById('tx'); el.value = (place + tx).trim();
          var pc = D.getElementById('pc'); if (pc) pc.classList.add('hide');
          shClose(); W.talkSend(); TH.at = 0;
        } catch (er) { fail(er); }
      }
    }
    upd(true);

    if (!PERS && has('report') && TH.norep == null) call('talkRooms', {}).then(function (a) {
      var v = repInfo(a); if (v === null) return; TH.norep = v; if (!v || !ov.isConnected) return;
      K = kinds(); var kd = $('th-kd'); if (kd) kd.innerHTML = K.map(function (k) { return '<button type="button" data-kd="' + k + '" aria-pressed="false">' + KIND[k] + '</button>'; }).join('');
      var nn = $('th-norep'); if (nn) nn.hidden = false;
      if (!S.touched && S.kind === 'rep') S.kind = 'aj';
      upd(true);
    }, function () {});
  }


  function homeOn() { var hm = D.getElementById('p-home'); return !!(hm && !hm.classList.contains('hide')); }
  function fab() {
    var f = D.getElementById('th-fab');
    if (!f) { css(); f = D.createElement('button'); f.type = 'button'; f.id = 'th-fab'; f.innerHTML = ic('plus') + '<span>사진·글로 적기</span>'; f.addEventListener('click', function () { capOpen(); }); D.body.appendChild(f); }
    var pg = D.getElementById('sx-pg'), pgk = pg ? pg.getAttribute('data-k') : '';
    var on = (homeOn() || pgk === 'tadm' || pgk === 'tlg') && !D.getElementById('th-sh') && !D.getElementById('sx-sh') && !D.getElementById('hm-ov') && (!pg || pgk === 'tadm' || pgk === 'tlg') && !D.getElementById('sx-news') && kinds().length > 0;
    D.documentElement.classList.toggle('th-fab', on);
  }


  function hook() {
    if (typeof W.favDraw === 'function' && !W.favDraw.__th) {
      var fd = W.favDraw, nf = function () { var r = fd.apply(this, arguments); try { if (TH.on) refresh(false); } catch (e) {} try { fab(); } catch (e) {} return r; };
      nf.__th = 1; W.favDraw = nf; try { favDraw = nf; } catch (e) {}
    }
    if (typeof W.tab === 'function' && !W.tab.__th) {
      var tb = W.tab, nt = function () { var r = tb.apply(this, arguments); try { fab(); } catch (e) {} return r; };
      nt.__th = 1; W.tab = nt; try { tab = nt; } catch (e) {}
    }
    if (typeof W.loadAll === 'function' && !W.loadAll.__th) {
      var la = W.loadAll, nl = function () { TH.at = 0; return la.apply(this, arguments); };
      nl.__th = 1; W.loadAll = nl; try { loadAll = nl; } catch (e) {}
    }
  }
  if (PERS) setInterval(function () { try { fab(); } catch (e) {} }, 1500);
  if (!PERS) {
  hook();
  if (fav() && homeOn()) refresh(true);
  setInterval(function () { try { hook(); fab(); } catch (e) {} }, 1500);
  }


  function roomTargets(t) { return String(t || '전체').split(',').map(function (x) { return x.trim(); }).filter(function (x) { return x; }); }
  function roomSheet(i) {
    var HRx = null; try { HRx = typeof HR !== 'undefined' ? HR : null; } catch (e) { HRx = null; }
    if (!HRx || !HRx.rooms) { if (typeof W.__oldRoomEdit === 'function') return W.__oldRoomEdit(i); return; }
    var r = i >= 0 ? HRx.rooms[i] : { name: '', target: '전체', write: '모두', auto: true }, cur = roomTargets(r.target), on = {};
    cur.forEach(function (x) { on[x] = 1; });
    var parts = ((HRx.org && HRx.org.parts) || []).map(function (p) { return p.name; }).filter(function (n) { return n && n !== '통합'; }), crews = (HRx.crews || []).map(function (c) { return c.name; }), mem = (HRx.members || []).slice();
    var grp = [['전체', '모두'], ['관리자', '책임자·관리자']].concat(parts.map(function (n) { return ['팀:' + n, n + ' 팀']; })).concat(crews.map(function (n) { return ['조:' + n, n + ' 근무조']; }));
    var chip = function (k, l) { return '<label class="rm-ck" style="display:inline-flex;align-items:center;gap:6px;margin:0 8px 8px 0;padding:6px 10px;border:1px solid var(--line,#D0D5DD);border-radius:18px;font-size:14px"><input type="checkbox" value="' + esc(k) + '"' + (on[k] ? ' checked' : '') + '>' + esc(l) + '</label>'; };
    var ov = D.createElement('div'); ov.className = 'rm-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '대화방');
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(16,24,40,.45);display:flex;align-items:flex-end;justify-content:center';
    ov.innerHTML = '<div class="rm-sh" style="background:var(--bg,#fff);color:var(--ink,#101828);width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom))">' +
      '<h2 style="margin:0 0 12px;font-size:19px">' + (i >= 0 ? '대화방 고치기' : '대화방 만들기') + '</h2>' +
      '<label style="display:block;font-size:14px;color:' + GRAY + ';margin-bottom:4px" for="rm-name">방 이름</label><input id="rm-name" maxlength="15" placeholder="예: 전기팀, 관리자방, 공지" value="' + esc(r.name) + '" style="width:100%;box-sizing:border-box;font-size:16px;padding:10px 12px;border:1px solid var(--line,#D0D5DD);border-radius:10px;margin-bottom:14px">' +
      '<div style="font-size:14px;color:' + GRAY + ';margin-bottom:6px">들어올 사람</div><div id="rm-grp">' + grp.map(function (g) { return chip(g[0], g[1]); }).join('') + '</div>' +
      (mem.length ? '<details' + (cur.some(function (x) { return mem.indexOf(x) >= 0; }) ? ' open' : '') + ' style="margin:2px 0 12px"><summary style="font-size:14px;color:' + GRAY + ';padding:4px 0">한 사람씩 고르기 (' + mem.length + '명)</summary><div id="rm-mem" style="margin-top:8px">' + mem.map(function (n) { return chip(n, n); }).join('') + '</div></details>' : '') +
      '<label style="display:flex;gap:10px;align-items:flex-start;margin:6px 0 10px;font-size:15px"><input type="checkbox" id="rm-note"' + (r.write === '책임자' ? ' checked' : '') + '><span>📢 공지방<br><small style="color:' + GRAY + '">책임자·담당만 글을 쓰고, 나머지는 읽기만 해요</small></span></label>' +
      '<label style="display:flex;gap:10px;align-items:flex-start;margin:0 0 14px;font-size:15px"><input type="checkbox" id="rm-auto"' + (r.auto === false ? '' : ' checked') + '><span>자동정리<br><small style="color:' + GRAY + '">글을 민원·하자·일지로 알아서 나눠 적어요. 끄면 대화만 해요</small></span></label>' +
      '<p id="rm-msg" role="status" style="min-height:18px;margin:0 0 8px;font-size:14px;color:' + RED + '"></p>' +
      '<div style="display:grid;gap:8px"><button type="button" data-a="save" style="font-size:16px;padding:12px;border-radius:12px;border:0;background:var(--c-pri,#0F766E);color:#fff">저장</button>' +
      (i >= 0 ? '<button type="button" data-a="del" style="font-size:15px;padding:11px;border-radius:12px;border:1px solid var(--line,#D0D5DD);background:transparent;color:' + RED + '">이 방 지우기 (대화 기록은 남아요)</button>' : '') +
      '<button type="button" data-a="x" style="font-size:15px;padding:11px;border-radius:12px;border:1px solid var(--line,#D0D5DD);background:transparent;color:inherit">닫기</button></div></div>';
    if (!D.getElementById('rm-css')) { var st = D.createElement('style'); st.id = 'rm-css';
      st.textContent = '.rm-ov input[type=checkbox]{width:20px!important;height:20px!important;min-width:0!important;min-height:0!important;flex:none!important;margin:0!important;padding:0!important;accent-color:var(--c-pri,#0F766E)}.rm-ov label{text-align:left!important;width:auto!important;min-height:0!important}.rm-ov .rm-ck{line-height:1.3!important;white-space:nowrap}.rm-ov label>span{flex:1;line-height:1.45}';
      D.head.appendChild(st); }
    D.body.appendChild(ov);
    var $q = function (s) { return ov.querySelector(s); }, msg = function (t) { $q('#rm-msg').textContent = t; }, close = function () { ov.remove(); };
    ov.onclick = function (e) { if (e.target === ov) close(); }; $q('[data-a=x]').onclick = close;

    var all = $q('#rm-grp input[value="전체"]'), sync = function () { Array.prototype.forEach.call(ov.querySelectorAll('.rm-ck input'), function (x) { if (x !== all) x.parentNode.style.opacity = all.checked ? '.45' : '1'; }); };
    all.onchange = sync; sync();
    $q('[data-a=save]').onclick = function () {
      var nm = String($q('#rm-name').value || '').trim().replace(/[,:]/g, '').slice(0, 15); if (!nm) { msg('방 이름을 적어 주세요'); return; }
      var dup = (HRx.rooms || []).some(function (x, k) { return k !== i && x.name === nm; }); if (dup) { msg('같은 이름의 방이 있어요'); return; }
      var picks = Array.prototype.filter.call(ov.querySelectorAll('.rm-ck input'), function (x) { return x.checked; }).map(function (x) { return x.value; });
      if (!picks.length) { msg('들어올 사람을 하나 이상 골라 주세요'); return; }
      var tg = picks.indexOf('전체') >= 0 ? '전체' : picks.join(',');
      var wr = $q('#rm-note').checked ? '책임자' : '모두', au = !!$q('#rm-auto').checked, demo = false; try { demo = !!(SL.me && (SL.me() || {}).demo); } catch (e) { demo = false; }
      if (demo) {
        var nr = { name: nm, target: tg, write: wr, auto: au, canWrite: true, n: 0 };
        try { if (i >= 0 && HRx.rooms[i]) Object.assign(HRx.rooms[i], nr); else HRx.rooms.push(nr); } catch (e) {}
        try { if (Array.isArray(RMS)) { var k = RMS.findIndex(function (x) { return x.name === (r.name || nm); }); if (k >= 0) RMS[k] = Object.assign({}, RMS[k], nr); else RMS.splice(Math.max(0, RMS.length - (RMS.some(function (x) { return x.report; }) ? 1 : 0)), 0, nr); } if (typeof W.rmDraw === 'function') W.rmDraw(); } catch (e) {}
        close(); toast('둘러보기라 이 기기 화면에만 보여요. 시험판에서는 팀 모두에게 방이 생겨요'); return;
      }
      var b = this; b.disabled = true; b.textContent = '저장하는 중…';
      try { W.run('hrRoom', { op: i >= 0 ? 'edit' : 'add', name: r.name || nm, to: nm, target: tg, write: wr, auto: au }, function (h) { close(); try { W.hrDraw(h); } catch (e) {} try { RMS = []; ROOM = ''; } catch (e) {} toast('대화방을 저장했어요'); }); }
      catch (e) { b.disabled = false; b.textContent = '저장'; msg('저장하지 못했어요. 다시 해 주세요'); }
    };
    var del = $q('[data-a=del]'); if (del) del.onclick = function () { close(); if (typeof W.roomDel === 'function') W.roomDel(i); };
    try { $q('#rm-name').focus(); } catch (e) {}
    return ov;
  }
  function roomHook() {

    if (!PERS && typeof W.rmCan === 'function' && !W.rmCan.__rs) { var oc = W.rmCan, fc = function () { var d = false; try { d = !!(SL.me && (SL.me() || {}).demo); } catch (e) { d = false; } return d || oc(); }; fc.__rs = 1; W.rmCan = fc; try { if (typeof W.rmDraw === 'function' && D.getElementById('rooms') && !D.getElementById('rm-new')) W.rmDraw(); } catch (e) {} }
    if (PERS || typeof W.roomEdit !== 'function' || W.roomEdit.__rs) return; W.__oldRoomEdit = W.roomEdit; var f = function (i) { return roomSheet(+i); }; f.__rs = 1; W.roomEdit = f; }
  roomHook(); setInterval(function () { try { roomHook(); } catch (e) {} }, 2000);
  TH._t = { guess: guess, load: load, first: first, capOpen: capOpen, jobOpen: jobOpen, roomSheet: roomSheet };
})();

;









(function () {
  'use strict';
  var W = window, D = document, SL = W.__SL || {}, ME = SL.me ? SL.me() : null;
  if (!ME || W.__HM) return;
  var TEAM = ME.m === 'team';
  var HM = W.__HM = {};
  var GRAY = '#56616D', RED = '#B42318', AMB = '#8A4B00';
  var HMK = 'sl:sxhm', MK = 'sl:hmk', RK = 'sl:hmrc', NK = 'sl:hmnew';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(t, ms) { try { W.toast(t, ms || 3500); } catch (e) {} }
  function ssG(k) { try { var v = W.sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function ssS(k, v) { try { if (v == null) W.sessionStorage.removeItem(k); else W.sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lsG(k) { try { var v = W.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsS(k, v) { try { if (v == null) W.localStorage.removeItem(k); else W.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function SX() { return W.__SX || {}; }
  function tour() { try { return !!SX().tour(); } catch (e) { return false; } }
  function canAdm() { try { return !!SX().canAdm(); } catch (e) { return !TEAM; } }
  function fn(n) { return typeof W[n] === 'function' ? W[n] : null; }
  function call(n, a) { var f = fn(n); if (!f) return false; try { f.apply(W, a || []); } catch (e) {} return true; }



  function reLeft(a, k) { var T = today(); return a.map(function (x) { var d = String(x && x[k] || ''); return /^\d{4}-\d{2}-\d{2}$/.test(d) ? Object.assign({}, x, { left: dayDiff(T, d) }) : x; }); }
  function vLG() { try { return typeof LG !== 'undefined' && Array.isArray(LG) ? reLeft(LG, 'due') : []; } catch (e) { return []; } }
  function vPM() { try { return typeof PM !== 'undefined' && Array.isArray(PM) ? reLeft(PM, 'next') : []; } catch (e) { return []; } }
  function vSEA() { try { return typeof SEA !== 'undefined' && SEA && Array.isArray(SEA.items) ? SEA : null; } catch (e) { return null; } }
  function vPD() { try { return typeof PD !== 'undefined' && Array.isArray(PD) ? PD : []; } catch (e) { return []; } }
  function vCW() { try { return typeof CW !== 'undefined' && Array.isArray(CW) ? CW : []; } catch (e) { return []; } }
  function vCAL() { try { return typeof CAL !== 'undefined' && Array.isArray(CAL) ? CAL : []; } catch (e) { return []; } }
  function vMM() { try { return typeof MM !== 'undefined' && Array.isArray(MM) ? MM : []; } catch (e) { return []; } }
  function vAF() { try { return typeof AF !== 'undefined' && Array.isArray(AF) ? AF : []; } catch (e) { return []; } }
  function vAFV() { try { return typeof AFV !== 'undefined' && AFV ? AFV : {}; } catch (e) { return {}; } }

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


  var CSS = '#hm{margin:0 0 18px;font-size:17px;color:var(--tx,#111827)}' +
    '#hm [hidden],#hm-ov [hidden]{display:none!important}' +
    '#hm .hm-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 4px 2px}#hm .hm-hd h2{margin:0;font-size:24px;font-weight:800;letter-spacing:-.3px}' +
    '.hm-alt{display:flex;align-items:center;gap:8px;cursor:default}.hm-alt .hm-alb{display:flex;gap:6px;flex:0 0 auto}.hm-alt .hm-alb button{min-height:44px;width:auto;margin:0;padding:0 12px;border-radius:12px;border:1px solid #d1d5db;background:#fff;color:#111827;font:600 14.5px/1 inherit;cursor:pointer}' +
    '#hm .hm-day{font-size:15px;color:' + GRAY + ';margin:2px 4px 12px}' +
    '#hm .hm-ex{display:inline-block;margin:0 0 10px 4px;padding:3px 10px;border-radius:12px;background:#FFF4DB;color:' + AMB + ';font-size:13.5px;font-weight:800}' +
    '#hm .hm-note{margin:0 0 12px;padding:12px 14px;border-radius:14px;background:#FFF8E6;border:1px solid #F3D48B;color:#5C3D00;font-size:15px;line-height:1.5}' +
    '#hm .hm-sv{flex:none;display:inline-flex;align-items:center;justify-content:center;line-height:1.2;min-height:32px;padding:0 10px;border:0;border-radius:16px;background:#E8F5EF;color:#0F5132;font:inherit;font-size:13.5px;font-weight:700;width:auto;margin:0;cursor:default}#hm .hm-sv.w{background:#FFF4DB;color:#7A4B00;cursor:pointer}#hm .hm-sv.r{background:#FDE8E7;color:#9B1C1C;cursor:pointer}' +
    '#hm .hm-top{background:var(--card,#fff);border:2px solid var(--c-pri,#0F766E);border-radius:20px;padding:16px;box-shadow:0 1px 3px rgba(0,0,0,.06)}#hm .hm-top.calm{border-color:var(--ln,#e5e7eb)}' +
    '#hm .hm-tags{display:flex;gap:6px;flex-wrap:wrap}#hm .hm-tg{font-size:13px;font-weight:700;padding:3px 10px;border-radius:12px;background:rgba(15,118,110,.1);color:var(--c-pri-tx,#0F766E)}' +
    '#hm .hm-tg.r{background:#FDE8E7;color:' + RED + '}#hm .hm-tg.a{background:#FFF4DB;color:' + AMB + '}#hm .hm-tg.n{background:#EEF0F2;color:#3A434D}.hm-tg.g{background:#E3F4EC;color:#0B6B3A}#hm .hm-tg.p{background:var(--c-pri,#0F766E);color:#fff}' +
    '#hm .hm-tt{font-size:22px;font-weight:800;line-height:1.3;margin:8px 0 2px;word-break:keep-all}#hm .hm-ts{font-size:15px;color:' + GRAY + ';line-height:1.4}' +
    '#hm .hm-bts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}' +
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
    '#hm .hm-chips+:not(.hm-gh),#hm .hm-num+:not(.hm-gh),#hm .hm-box+:not(.hm-gh):not(.hm-fa),#hm .hm-mu+:not(.hm-gh),#hm .hm-fa+:not(.hm-gh){margin-top:14px}' +
    '#hm .hm-chips{display:flex;gap:8px;flex-wrap:wrap}#hm .hm-chips button{min-height:44px;margin:0;width:auto;padding:0 14px;border:1px solid var(--ln,#d1d5db);border-radius:22px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:15px;font-weight:700;cursor:pointer}' +
    '#hm .hm-fa{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;margin:14px 0 0;padding:0 16px;border:0;border-radius:16px;background:var(--card,#fff);color:var(--tx,#111827);font:inherit;font-size:17px;font-weight:700;cursor:pointer;text-align:left}#hm .hm-fa svg{width:24px;height:24px;color:var(--c-pri,#0F766E)}#hm .hm-fa span{flex:1}#hm .hm-fa i{font-style:normal;font-size:14px;font-weight:600;color:' + GRAY + '}' +
    '#hm .hm-sb{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;margin:0 0 12px;padding:0 14px;border:1px solid var(--ln,#d1d5db);border-radius:14px;background:var(--card,#fff);color:' + GRAY + ';font:inherit;font-size:16px;font-weight:600;cursor:pointer;text-align:left}#hm .hm-sb svg{width:20px;height:20px}' +
    '#hm .hm-det{margin:0 12px 12px;padding:10px 12px 12px;border-radius:14px;background:#F4F5F7;font-size:15px;line-height:1.5}#hm .hm-detb{overflow-wrap:anywhere}#hm .hm-det .hm-seg{margin:4px 0 10px}#hm .hm-det .hm-seg button{font-size:14px;min-height:48px;padding:0 4px}#hm .hm-det .hm-x{min-height:48px;padding:0 12px}#hm .hm-det .hm-s{min-height:48px!important}' +
    '#hm .hm-x{min-height:36px;margin:0;width:auto;padding:0 10px;border:0;background:none;font:inherit;font-size:14px;font-weight:700;color:' + GRAY + ';cursor:pointer}' +
    'html.hm-on #p-home>:not(#hm):not(#cd-wq){display:none!important}' +
    'html.hm-on #ui-strip{display:none!important}' +

    '#hm-ov{position:fixed;inset:0;z-index:70;display:flex;flex-direction:column;background:var(--bg,#F2F2F7);color:var(--tx,#111827);font-size:17px}' +
    '#hm-ov .hm-oh{display:flex;align-items:center;gap:6px;min-height:56px;padding:6px 8px;padding-top:calc(6px + env(safe-area-inset-top));background:var(--card,#fff);border-bottom:1px solid var(--ln,#e5e5ea)}' +
    '#hm-ov .hm-oh b{flex:1;text-align:center;font-size:18px}#hm-ov .hm-oh button{min-height:44px;min-width:64px;width:auto;margin:0;border:0;background:none;font:inherit;font-size:17px;font-weight:700;color:var(--c-pri-tx,#0F766E);cursor:pointer}#hm-ov .hm-oh span{min-width:64px}' +
    '#hm-ov .hm-ob{flex:1;overflow-y:auto;padding:12px 14px calc(24px + env(safe-area-inset-bottom));max-width:760px;width:100%;box-sizing:border-box;margin:0 auto}' +
    '#hm-ov .hm-sq{position:sticky;top:-12px;z-index:1;background:var(--bg,#F2F2F7);padding:0 0 8px}' +
    '#hm-ov input[type=search]{width:100%;box-sizing:border-box;min-height:50px;margin:0;border:1px solid var(--ln,#d1d5db);border-radius:14px;padding:0 14px;font:inherit;font-size:17px;background:var(--card,#fff);color:var(--tx,#111827)}' +
    '#hm-ov .hm-gh{font-size:15px;font-weight:800;color:' + GRAY + ';margin:16px 6px 6px}#hm-ov .hm-gh small{font-weight:600;margin-left:6px}' +
    '#hm-ov .hm-box{background:var(--card,#fff);border-radius:16px;overflow:hidden}' +
    '#hm-ov .hm-row{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;box-sizing:border-box;padding:8px 14px;margin:0;border:0;border-top:1px solid var(--ln,#ececf0);border-radius:0;background:none;text-align:left;font:inherit;color:inherit;cursor:pointer;text-decoration:none}' +
    '#hm-ov .hm-row:first-child{border-top:0}#hm-ov .hm-more{display:block;width:100%;min-height:48px;margin:0;border:0;border-top:1px solid var(--ln,#ececf0);background:none;font:inherit;font-size:15px;font-weight:700;color:var(--c-pri-tx,#0F766E);cursor:pointer}#hm-ov .hm-rb{flex:1;min-width:0}#hm-ov .hm-rt{display:block;font-size:17px;font-weight:700;line-height:1.35;word-break:keep-all}#hm-ov .hm-rs{display:block;font-size:14px;color:' + GRAY + ';margin-top:2px}#hm-ov .hm-cv{flex:none;font-size:22px;color:#9AA1A9}' +
    '#hm-ov .hm-row mark{background:#FFF1B8;color:inherit;border-radius:3px}' +
    '#hm-ov .hm-emp{font-size:15px;color:' + GRAY + ';padding:16px 14px;line-height:1.5}' +
    '#hm-ov .hm-acc{background:var(--card,#fff);border-radius:16px;padding:16px;display:flex;gap:12px;align-items:center}#hm-ov .hm-av{flex:none;width:52px;height:52px;border-radius:26px;background:#E3F2EF;color:var(--c-pri-tx,#0F766E);display:flex;align-items:center;justify-content:center}#hm-ov .hm-av svg{width:28px;height:28px}#hm-ov .hm-acc span.hm-av{display:flex;margin:0}' +
    '#hm-ov .hm-acc b{display:block;font-size:18px}#hm-ov .hm-acc span{display:block;font-size:14.5px;color:' + GRAY + ';margin-top:2px;word-break:break-all}' +
    '#hm-ov .hm-btn{min-height:44px;margin:0;width:auto;padding:0 16px;border:1px solid var(--c-pri,#0F766E);border-radius:12px;background:var(--card,#fff);color:var(--c-pri-tx,#0F766E);font:inherit;font-size:15px;font-weight:800;cursor:pointer;flex:none}' +
    '#hm-ov .hm-mv>.card,#hm-ov .hm-mv>section,#hm-ov .hm-mv>div{margin:0!important;border:0!important;border-radius:16px!important;box-shadow:none!important;background:var(--card,#fff)!important}' +
    '#hm-ov .hm-box .hm-row{border-radius:0!important;box-shadow:none!important}#hm-ov .hm-acc b{color:var(--tx,#111827)}#hm-ov .hm-mv>section.sb-about{padding:14px 16px 8px!important}#hm-ov .sb-about .sb-ar span:last-child{word-break:keep-all;overflow-wrap:break-word}' +
    '' +
    '#hm-ov .hm-mv{display:flex;flex-direction:column;gap:10px}' +
    '@keyframes hmfl{0%{box-shadow:0 0 0 3px var(--c-pri,#0F766E)}100%{box-shadow:0 0 0 0 rgba(0,0,0,0)}}.hm-flash{animation:hmfl 1.8s ease-out 1}' +
    '@media (min-width:900px){#hm .hm-qk{grid-template-columns:repeat(4,minmax(0,140px))}#hm{max-width:760px}}' +
    '@media (prefers-color-scheme:dark){#hm .hm-seg{background:#2a2f36}#hm .hm-seg button{color:#c9ced4}#hm .hm-seg button[aria-selected="true"]{background:#3a414a;color:#fff}#hm .hm-rs,#hm .hm-ts,#hm .hm-day,#hm .hm-gh,#hm .hm-emp{color:#aeb6bf}#hm .hm-alt .hm-alb button,#hm-ov .hm-alt .hm-alb button{background:#2a2f36;border-color:#3a414a;color:#e5e7eb}}' +
    '@media print{#hm,#hm-ov{display:none!important}}';
  function css() { if (D.getElementById('hm-css')) return; var s = D.createElement('style'); s.id = 'hm-css'; s.textContent = CSS; (D.head || D.documentElement).appendChild(s); }


  function svChip() {
    var q = null; try { q = W.__CDP && typeof W.__CDP.wq === 'function' ? W.__CDP.wq() : null; } catch (e) { q = null; }
    if (!q) return '';
    if (q.bad) return '<button type="button" class="hm-sv r" data-sv="1" aria-label="못 보낸 기록 ' + q.bad + '건, 눌러서 다시 보내기">못 보냄 ' + q.bad + '건 · 다시 보내기</button>';
    if (q.off) return '<button type="button" class="hm-sv w" data-sv="1">폰에만 ' + q.off + '건 · 연결되면 보내요</button>';
    if (q.n) return '<button type="button" class="hm-sv w" data-sv="1">보내는 중 ' + q.n + '건</button>';
    return '<span class="hm-sv" role="status">✓ 저장됨</span>';
  }



  var GRPS = [
    ['work', '일·민원', /민원|업무일지|업무 기록|업무 메모|^메모|말로 메모|일정|인계|보고|지시|결재|업무분장|사례|미결|입퇴거|관리비|임대차|현장 파악|단지 업무|기업 업무|회의록|AI 비서|기록 물어보기|해결방법|호실/],
    ['fac', '설비·점검', /점검|법정|설비|소방|저수조|안전|작업허가|정비|검침|QR|재고|모르는 설비|지적|업체|승강기/],
    ['doc', '사진·서류', /사진|서류|양식|서식|자료|파일|대지|보드판|도장|공식|명함|폴더|증빙|건축물|사업자|단지 정보|상가/],
    ['hr', '근무·휴가', /근무|휴가|연차|출퇴근|출결|특근|퇴직금|팀원|조직|권한/],
    ['talk', '소통', /톡|공유|전화|알림|커넥트|동료|브리핑|구독 AI|AI 도움/],
    ['set', '설정·도움말', /설정|설명서|안내서|도움말|버전|구독|용량|PC|기능|앱 정보|문의|신고|퇴사|이직|연결|주소|맞춤|백업|기기|캘린더|아침 메일|바로가기|누가 쓰면|만든 사람|첫 화면|먼저 뜰/]
  ];

  var SYN = [
    [/^공유$|전체 톡|팀 톡/, '대화방 대화 단톡 채팅 메신저 카톡 글 남기기'],
    [/휴가|연차/, '연차 휴가 월차 반차 쉬는날 휴무'], [/근무/, '근무표 교대 스케줄 당직 야간 순번'], [/^민원$|민원 올리기|민원 접수|공용 민원/, '누수 고장 하자 세대 불편 신고 접수 요청 물샘'],
    [/사례/, '누수 고장 해결 사례집'], [/반복 민원/, '누수 반복 세대'], [/검침/, '검침 계량기 전기 수도 가스 세대검침'], [/소방 외관점검표/, '소화기 소화전 감지기 소방 점검표 외관점검 별지6'],
    [/점검·법정|법정 기한|^점검$/, '법정 점검 기한 소방 승강기 전기 정기검사 신고'], [/작업허가/, '열쇠 작업 허가 화기 밀폐 고소'], [/인계/, '열쇠 인수인계 교대 인계'],
    [/재고/, '열쇠 열쇠대여 비품 재고 소모품 구매 대여 반납 빌려줌 돌려받음 보관자 공구'], [/도장/, '도장 서명 사인 날인'], [/결재/, '결재 도장 승인 기안'], [/퇴직금/, '퇴직금 퇴직 계산'],
    [/사진대지/, '사진대지 공사사진 사진 서류 보드판'], [/비상/, '비상 사고 긴급 화재 정전 단수 누수'], [/^전화$/, '전화 비상연락 연락처 긴급번호 상급자'],
    [/업체/, '업체 전화 연락처 거래처 수리 출장'], [/필수 서류/, '서류 법정서류 비치'], [/법정 서류 받기/, '서식 법정 서류 양식 다운로드 한글 hwp'],
    [/출퇴근|출결/, '출근 퇴근 출결 근태'], [/업무일지/, '일지 업무일지 일일보고 일보'], [/현장 파악/, '인수인계 처음 부임 현장파악 새 현장'],
    [/구독 AI/, 'AI 동기화 브리핑 제미나이 챗GPT 클로드 분석 자동'], [/양식/, '기안 구매 품의 지출결의 안내문 공문 서식'], [/관리비/, '관리비 퇴거 정산'],
    [/저수조/, '물탱크 저수조 수질 청소'], [/안전/, '위험성평가 산업안전 안전 TBM'], [/파트별 업무보고|파트 보고/, '보고 결재 일일보고'], [/AI 비서/, '질문 AI 비서 물어보기'],
    [/자료 올리기/, '원격검침 검침 엑셀 도면 카톡 대화 계약서 점검표 자료함'], [/점검·법정 기한/, '증빙 묶음 zip 조사 대비 2년치 사진대지 사례'],
    [/아침 메일/, '상태 점검 브리핑 오류 자동 실행 업로드 백업'], [/오늘 브리핑/, '알아둘 것 오늘의 학습 대응 요령 아침 요약'], [/^설정$|현장 설정|현장 맞춤/, '분류 낱말 일상점검 사업자등록번호 문서번호 소방등급 당직 발신인 발신연락처 계절 미결기준 임대차 안내일 세무 노무 기한 용어 탭 이름'],
    [/즐겨찾기|바로가기/, '즐겨찾기 바로 하기 빠른 단추 순서'],
    [/^지점 연결하기$|^본사 홈$/, '본사 지부 지점 현장 연결 코드 신호등 빨강 노랑 초록'], [/^본사 지시 보내기$/, '하달 지시 공문 전달 커맨드 회신'], [/^본사 보고 결재$/, '결재 보고 파트 업무일지 일일보고 반려 승인'], [/^본사 월마감·증빙$/, '월마감 마감 증빙 영수증 경리 지출 보완'], [/^본사 양식 배포$/, '양식 서식 배포 통합 양식 한글 엑셀 워드'], [/^사업체·지점 계약$/, '사업체 법인 명의 계약 월금액 인원 만료 용역'],
    [/숫자 판정/, '전압 주파수 압력 온도 수치 범위 정상 이상 판정 기준 측정값'],
    [/^검침 파일 바꾸기$/, '검침 원격검침 XpERP 보낼파일 변환 엑셀 지침 사용량 전기 수도 가스 난방 급증 관리 프로그램 올리기'],
    [/계절 점검표/, '계절 동파 한파 장마 호우 태풍 폭염 여름 겨울 점검표 체크리스트'],
    [/업체 요청서/, '수리 요청서 수리요청 고장 의뢰 업체 수리 출장 요청'], [/^서류 뽑기$/, '출력 인쇄 문서 보고서 월간 점검 묶음 견적 비교표 업무일지 뽑기'],
    [/매일 하는 일/, '일상점검 체크리스트 매일 점검 루틴 할일 QR 사진 안함'],
    [/현장 측정/, '소음 소음계 소리 데시벨 진동 흔들림 수평 수평계 기울기 위치 좌표 GPS 조도 밝기 자기장 기압 NFC 스티커 측정 센서'],
    [/^현장 설정$/, '개인정보 가림 개인정보가림 전화번호 차량번호 가리기 일지 설정 일지 읽기 미결 기준 일상점검 알림 메일 기본값 되돌리기'], [/^알림 방법$/, '알림 받기 알림 설정 푸시 받을 알림'],
  ];

  var MOVED = { '내 연차': '개인', '퇴직금': '개인', '내 도장·서명': '개인', '결재함': '관리자', '사용 설명서': '도움말', '안내서': '도움말', '현장 설정': '설정' };
  var TFAV = [['report', '보고'], ['photo', '사진 올리기'], ['file', '파일 보내기'], ['board', '보드판 사진'], ['pdoc', '사진대지'], ['cw', '민원'], ['cwAdd', '민원 올리기'], ['cal', '공용일정'], ['roster', '근무표'], ['leave', '휴가 신청'], ['myleave', '내 연차'], ['duty', '업무분장'], ['approve', '결재함'], ['retire', '퇴직금'], ['folder', '공유폴더'], ['stock', '재고·비품'], ['em', '비상·사고'], ['eq', '설비 대장'], ['eqScan', '설비 QR 찍기'], ['wp', '작업허가서'], ['offi', '공식서류'], ['st', '반복 민원'], ['mt', '계량기 검침'], ['chart', '조직도·관계도'], ['ot', '특근'], ['sign', '내 도장·서명'], ['org', '조직 설정'], ['lens', '모르는 설비 확인'], ['pd', '파트 보고'], ['meet', '회의록'], ['card', '명함첩'], ['find', '점검 지적사항'], ['meter', '세대 검침'], ['ask', '기록 물어보기'], ['sguide', '해결방법'], ['help', '사용 설명서'], ['guide', '안내서'], ['ntf', '알림 방법'], ['set', '현장 설정']];
  function grpOf(lab) { for (var i = 0; i < GRPS.length; i++) if (GRPS[i][2].test(lab)) return GRPS[i][0]; return 'etc'; }
  function synOf(lab) { var s = ''; SYN.forEach(function (x) { if (x[0].test(lab)) s += ' ' + x[1]; }); return s; }
  function norm(s) { return String(s || '').toLowerCase().replace(/[\s·()\-,./]/g, ''); }

  function cardsOf(sec, where, open) {
    var s = D.getElementById(sec), out = []; if (!s) return out;
    [].forEach.call(s.children, function (c) {
      if (c.tagName === 'H2' || c.id === 'cd-wq') return;
      if (c.classList && c.classList.contains('sx-h')) return;
      var h = c.querySelector('summary, b, h3, h2'); var t = h ? (h.textContent || '').replace(/\s+/g, ' ').trim() : '';
      t = t.replace(/\s*\d+개.*$/, '').replace(/›$/, '').trim(); if (!t || t.length > 30 || /^더 보기/.test(t)) return;
      out.push({ lab: t, sub: where, src: 'card', run: function () { open(); setTimeout(function () { var el = c; try { unfold(el); if (el.tagName === 'DETAILS') el.open = true; var d = el.closest('details'); if (d) d.open = true; W.__hmUser = 0; pin(el, 1); el.classList.remove('hm-flash'); void el.offsetWidth; el.classList.add('hm-flash'); } catch (e) {} }, 120); } });
    });
    return out;
  }


  function pin(el, smooth) { try { el.style.scrollMarginTop = '84px'; el.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' }); [700, 1600].forEach(function (ms) { setTimeout(function () { try { if (W.__hmUser) return; var t = el.getBoundingClientRect().top; if (t < 70 || t > 200) el.scrollIntoView({ block: 'start' }); } catch (e) {} }, ms); }); } catch (e) {} }
  try { ['touchstart', 'wheel', 'keydown'].forEach(function (t) { D.addEventListener(t, function () { W.__hmUser = Date.now(); }, { capture: true, passive: true }); }); } catch (e) {}
  function unfold(el) { try { var sec = el && el.closest && el.closest('.sx-on'); if (sec && el.closest('.sx-x')) { var b = sec.querySelector(':scope > .sx-tg button'); if (b) b.click(); } } catch (e) {} }
  function goRow(a) { try { SX().goRow(a); } catch (e) {} }


  var HFK = 'sl:hmfav';
  function teamGo(k, card) { ssS(HFK, { k: String(k || ''), c: card || '', t: Date.now() }); if (!call('uniGo', [k])) ssS(HFK, null); }
  if (TEAM) (function hfRun(n) { setTimeout(function () {
    var o = ssG(HFK); if (!o || !o.k) return; if (Date.now() - (+o.t || 0) > 120000 || !/^[A-Za-z0-9]{2,12}$/.test(o.k)) { ssS(HFK, null); return; }
    var F = vFAV(), go = null;
    if (D.getElementById('p-' + o.k) && fn('tab')) go = function () { W.tab(o.k); };
    else if (F) { var x = favFn(o.k); if (x) go = function () { x[2](); }; }
    if (go) { ssS(HFK, null); setTimeout(function () { try { go(); } catch (e) {} if (o.c) setTimeout(function () { try { var cs = D.querySelectorAll('#p-' + o.k + ' summary, #p-' + o.k + ' b, #p-' + o.k + ' h3'); for (var i = 0; i < cs.length; i++) if ((cs[i].textContent || '').trim().indexOf(o.c) === 0) { var el = cs[i].closest('details') || cs[i].parentNode; unfold(el); if (el.tagName === 'DETAILS') el.open = true; W.__hmUser = 0; setTimeout(function () { pin(el); }, 120); break; } } catch (e) {} }, 400); }, 300); return; }
    if (n < 60) hfRun(n + 1); else ssS(HFK, null);
  }, 250); })(0);

  function briefShow() {
    var ph = typeof W.phSheet === 'function', mo = !ph && typeof W.mOpen === 'function';
    var sheet = function (t) {
      t = String(t || ''); var k = t.indexOf('[오늘의 알아둘 것'), tip = k >= 0 ? t.slice(k).trim() : '', rest = k >= 0 ? t.slice(0, k).trim() : t;
      var tm = /^\[오늘의 알아둘 것 · ([^\]]{1,20})\]\s*([^\n]*)\n?([\s\S]*)$/.exec(tip);
      var h = '<b style="display:block;font-size:17px;min-height:48px;line-height:48px;margin:0 52px 6px 0">오늘 브리핑</b>' +
        (tm ? '<div style="border-radius:14px;padding:12px 14px;margin:0 0 12px;background:rgba(15,118,110,.10);border:1px solid var(--c-pri,#0F766E)"><div style="font-size:13px;font-weight:700;color:var(--c-pri-tx,#0F766E)">오늘의 알아둘 것 · ' + esc(tm[1]) + '</div><div style="font-size:16px;font-weight:800;margin:4px 0">' + esc(tm[2]) + '</div><div style="font-size:15px;line-height:1.6;white-space:pre-wrap">' + esc(tm[3].trim()) + '</div></div>' : '') +
        '<div style="white-space:pre-wrap;font-size:15px;line-height:1.6;max-height:62vh;overflow:auto">' + esc(tm ? rest : t) + '</div>';
      if (ph) W.phSheet(h); else if (mo) W.mOpen(h); else toast(String(t).slice(0, 200));
    };
    if (typeof W.run !== 'function') { call('brief'); return; }
    sheet('불러오는 중…');
    try { W.run('appApi', ['brief', {}], function (t) { sheet(typeof t === 'string' && t ? t : '오늘 브리핑이 아직 없어요. 업무 기록을 적으면 생겨요.'); }); } catch (e) { sheet('불러오지 못했어요. 잠시 뒤 다시 눌러 주세요.'); }
  }
  function catalog() {
    var L = [], seen = {};
    var byLab = {}, PS = { '개인': 1, '직원(팀)': 1 };
    function add(x) { var k = x.lab + '|' + (x.sub || ''); if (!x.lab || seen[k]) return; seen[k] = 1;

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
    add({ lab: '본사 홈', sub: tour() ? '예시 · 준비 중' : hbOff() ? '준비 중' : '지점 신호등 · 지시 · 보고 결재 · 월마감 · 양식 · 계약', run: function () { HM.go('hq'); } });
    if (!tour() && !hbOff()) [['지점 연결하기', '지점 소장이 보낸 연결 코드 넣기', '', 'work'], ['본사 지시 보내기', '지점 소장에게 지시 · 회신 보기', 'cmd', 'work'], ['본사 보고 결재', '소장이 결재한 파트 업무일지 확인·반려', 'rep', 'work'],
      ['본사 월마감·증빙', '지점이 낸 월마감·증빙 확인·보완 요청', 'bw', 'doc'], ['본사 양식 배포', '양식 파일을 지점 공식 양식으로(한 지점 · 모든 지점)', 'all', 'doc'], ['사업체·지점 계약', '사업체별 지점·월 금액·인원 · 계약 끝 알림', 'etc', 'work']].forEach(function (q) {
      add({ lab: q[0], sub: '본사 · ' + q[1], grp: q[3], run: function () { hqGo(q[2]); } }); });
    if (fn('numOpen')) add({ lab: '숫자 판정', sub: '숫자를 넣으면 정상·주의·즉시 보고 · 근거와 날짜', grp: 'fac', run: function () { call('numOpen'); } });
    if (W.__MTRX) add({ lab: '검침 파일 바꾸기', sub: '원격검침 엑셀 → 관리 프로그램(XpERP 등)에 올릴 파일 · 확인할 점', grp: 'fac', run: function () { W.__MTRX.open(); } });
    if (fn('seaOpen')) add({ lab: '계절 점검표', sub: '달마다 점검표 · 했어요 하면 업무일지에', grp: 'fac', run: function () { call('seaOpen'); } });
    if (fn('dlyOpen')) add({ lab: '매일 하는 일', sub: 'QR·사진으로 한 것만 · 안 한 것은 안 함', grp: 'fac', run: function () { call('dlyOpen'); } });

    if (D.getElementById('cd-doc')) add({ lab: '서류 뽑기', sub: '업무일지 · 월간 업무보고 · 월간 점검 묶음 · 견적 비교표 · 사진대지 · 안내문', grp: 'set', run: function () { try { if (D.getElementById('p-set') && typeof W.tab === 'function') W.tab('set'); else call('show', ['ctl']); } catch (e) {} setTimeout(function () { var c = D.getElementById('cd-doc'); if (c) { unfold(c); c.scrollIntoView({ block: 'start' }); } }, 200); } });
    add({ lab: '현장 측정', sub: W.FacAndroid ? '소리 · 흔들림 · 수평 · 밝기 · 자기장 · 기압 · NFC' : '소리 · 흔들림 · 수평 · 위치', grp: 'fac', run: function () { if (W.__MEAS) W.__MEAS.open(); } });
    if (TEAM) {
      var T = []; try { T = W.__TH && typeof W.__TH.items === 'function' ? W.__TH.items() : []; } catch (e) { T = []; }
      var SC = cardsOf('p-set', '설정', function () { try { W.tab('set'); } catch (e) {} }), SCL = {}; SC.forEach(function (y) { SCL[y.lab] = 1; });
      T.forEach(function (x) { if (x.lab === '현장 설정' && SCL[x.lab]) return; add({ lab: x.lab, sub: '직원(팀)', run: x.run }); });
      SC.forEach(add);
    } else {
      var A = vAFV();
      Object.keys(A).forEach(function (k) { var x = A[k]; if (!x || typeof x[2] !== 'function') return; add({ lab: String(x[1]), sub: '개인', run: function () { try { x[2](); } catch (e) {} } }); });

      [['오늘 업무일지', 'jnOpen'], ['업무 기록', 'ajAddForm'], ['자료 올리기', 'datOpen'], ['교대 인계장', 'shiftOpen'], ['필수 서류', 'reqOpen'], ['현장 파악', 'briefOpen'], ['미결 목록', 'pendShow']].forEach(function (x) { if (fn(x[1])) add({ lab: x[0], sub: '개인', run: function () { call(x[1]); } }); });
      if (fn('uniGo')) add({ lab: '팀 톡 · 업무 메모', sub: '직원(팀)', run: function () { call('uniGo', ['']); } });

      var tk = false; try { tk = !!SX().team(); } catch (e) {}


      var LB = {}; L.forEach(function (y) { LB[y.lab] = 1; });
      if (fn('uniGo')) TFAV.forEach(function (x) { if (!tk && (LB[x[1]] || LB[String(x[1]).split('·')[0]])) return; add({ lab: x[1], sub: tk ? '직원(팀)' : '직원 화면 · 내 현장', run: function () { teamGo(x[0], x[0] === 'set' ? '현장 설정' : ''); } }); });
      if (fn('brief')) add({ lab: '오늘 브리핑', sub: '밀린 일 · 오늘의 알아둘 것', grp: 'talk', run: briefShow });
      var lw = D.getElementById('cd-lawdocs'); if (lw) add({ lab: '법정 서류 받기', sub: '최신 서식', run: function () { lw.click(); } });
      [].forEach.call(D.querySelectorAll('#p-home .sb-pub [data-p]'), function (b) { var t = (b.textContent || '').trim(); add({ lab: t, sub: '현장 공공정보', grp: 'doc', run: function () { var x = [].filter.call(D.querySelectorAll('#p-home .sb-pub [data-p]'), function (y) { return (y.textContent || '').trim() === t; })[0] || b; x.click(); } });    });
      add({ lab: '처음 부임했다면', sub: '첫 주 · 첫 달 챙길 것', grp: 'work', run: function () { lsS(NK, null); lsS('sl:hmnwo', null); HM.go('per'); setTimeout(function () { var e = D.querySelector('#hm [data-nk]'); if (e) e.scrollIntoView({ block: 'start' }); }, 150); } });
      if (D.getElementById('uq') && fn('unitSearch')) add({ lab: '호실 찾기', sub: '호실 번호로 기록 모아 보기', grp: 'work', run: function () { HM.fa('', '호실 '); } });
      cardsOf('p-tool', '도구', function () { call('show', ['tool']); }).forEach(add);
      cardsOf('p-ctl', '설정', function () { call('show', ['ctl']); }).forEach(add);
    }
    return L;
  }


  function rcPush(lab) { var a = lsG(RK) || []; a = [lab].concat(a.filter(function (x) { return x !== lab; })).slice(0, 12); lsS(RK, a); }
  HM.recent = function (kind, ex, n) {
    var a = lsG(RK) || [], C = catalog(), out = []; ex = ex || [];
    a.forEach(function (lab) { if (out.length >= (n || 4) || ex.indexOf(lab) >= 0) return; var x = C.filter(function (c) { return c.lab === lab; })[0]; if (x) out.push(x); });
    return out;
  };
  HM.run = function (kind, x) { if (!x) return; try { rcPush(x.lab); } catch (e) {} ovClose(); try { x.run(); } catch (e) {} };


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

      hit.sort(function (a, b) { var A = norm(C[a].lab).indexOf(qq) >= 0 ? 0 : 1, B = norm(C[b].lab).indexOf(qq) >= 0 ? 0 : 1; return A - B; });
      var ho = !TEAM && num.length >= 3 && num.length <= 4 && D.getElementById('uq') && fn('unitSearch');
      h += '<div class="hm-gh">찾은 것 ' + (hit.length + (ho ? 1 : 0)) + '개</div><div class="hm-box">';
      if (ho) h += '<button type="button" class="hm-row" data-ho="' + num + '"><span class="hm-rb"><span class="hm-rt">' + num + '호 기록 모아 보기</span><span class="hm-rs">민원·업무일지·메모에서 이 호실</span></span><span class="hm-cv" aria-hidden="true">›</span></button>';
      h += hit.map(function (i) { return rowH(C[i], i, q.trim()); }).join('');
      if (!hit.length && !ho) h += '<div class="hm-emp">‘' + esc(q) + '’로 찾은 기능이 없어요. 다른 말로 찾아보세요. 예: 연차, 누수, 소화기, 사진대지</div>';
      return h + '</div>';
    }
    var rc = HM.recent('', [], 4);

    if (rc.length) h += '<div class="hm-gh">최근 쓴 것</div><div class="hm-box">' + rc.map(function (x) { var j = -1; C.some(function (c, k) { if (c.lab === x.lab) { j = k; return true; } return false; }); return j < 0 ? '' : rowH(C[j], j, ''); }).join('') + '</div>';
    GRPS.concat([['etc', '그 밖']]).forEach(function (g) {
      var ix = []; C.forEach(function (x, i) { if (x.grp === g[0]) ix.push(i); }); if (!ix.length) return;
      var op = FA.open && FA.open[g[0]], cut = op ? ix : ix.slice(0, 6);
      h += '<div class="hm-gh">' + esc(g[1]) + '<small>' + ix.length + '</small></div><div class="hm-box">' + cut.map(function (i) { return rowH(C[i], i, ''); }).join('') + (ix.length > cut.length ? '<button type="button" class="hm-more" data-og="' + g[0] + '">' + esc(g[1]) + ' ' + (ix.length - cut.length) + '개 더 보기 ›</button>' : '') + '</div>';
    });
    return h;
  }


  HM.cap = function () {
    if (W.__TH && typeof W.__TH.cap === 'function') { W.__TH.cap(); return; }
    var R = [];
    if (fn('ajAddForm')) R.push(['aj', '업무 기록', '한 일을 사진 · 글로 남겨요', function () { call('ajAddForm'); }]);
    if (fn('datOpen')) R.push(['dat', '자료 올리기', '사진 · 문서를 현장 자료로', function () { call('datOpen'); }]);
    if (fn('jnOpen')) R.push(['jn', '오늘 업무일지', '오늘 한 일 · 사진 · 민원이 자동으로', function () { call('jnOpen'); }]);
    var tk = false; try { tk = !!SX().team(); } catch (e) {}
    if (fn('uniGo')) R.push(['cw', '민원 적기', tk || tour() ? '직원 화면의 [적기] 창으로 · 팀이 같이 봐요' : '직원 화면의 [적기] 창으로 · 내 현장 민원', function () { teamGo('cwAdd'); }]);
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

    inp.addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; var v = String(inp.value || '').trim(), m = v.match(/^(\d{1,4}\s*동\s*)?\d{2,5}\s*호?$/); if (!m || !D.getElementById('uq') || !fn('unitSearch')) return; e.preventDefault(); D.getElementById('uq').value = v.replace(/\s*호$/, ''); ovClose(); call('unitSearch'); });
    if (q || kb || W.matchMedia('(min-width: 900px)').matches) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 50);
  };
  HM.items = function () { return catalog().map(function (x) { return { lab: x.lab, sub: x.sub || '', grp: x.grp }; }); };
  HM.find = function (q) { FA = FA || { C: catalog() }; FA.C = catalog(); var qq = norm(q); return FA.C.filter(function (x) { return norm(x.lab + ' ' + (x.sub || '') + ' ' + x.syn).indexOf(qq) >= 0; }).map(function (x) { return x.lab; }); };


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
    var hmMask = function (m) { m = String(m || ''); var x = /^([^@]+)(@.*)$/.exec(m); if (!x) return m; var l = x[1], n = l.length; return (n >= 6 ? l.slice(0, 2) + new Array(n - 4).join('*') + l.slice(-3) : l.slice(0, 1) + new Array(n).join('*')) + x[2]; };
    var who = tr ? '<b>예시 화면이에요</b><span>로그인하면 내 구글 계정과 구독이 여기 보여요</span>' : mail ? '<b>' + esc(hmMask(mail)) + '</b><span>구글 계정으로 로그인됨</span>' : '<b>로그인 안 됨</b><span>구글 계정으로 로그인하면 내 드라이브에 저장돼요</span>';
    var btn = tr || !(w && w.login) ? '<button type="button" class="hm-btn" data-ac="in">로그인</button>' : '<button type="button" class="hm-btn" data-ac="out">로그아웃</button>';
    var rows = [['sync', '구독 AI 활용(동기화)', '내 AI 앱이 시설ERP 자료를 읽게'], ['fa', '전체 기능 찾기', '']];
    if (canAdm() && !TEAM) rows.unshift(['mem', '팀원·권한', '내 팀 사람 넣고 빼기']);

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

    function mv(sel, to) { var el = D.querySelector(sel); if (!el || el.closest('#hm-ov')) return; MOVEDEL.push({ el: el, p: el.parentNode, n: el.nextSibling }); to.appendChild(el); }
    var m1 = o.querySelector('#hm-mv'), m2 = o.querySelector('#hm-mv2');
    ['.sb-card', '.sx-mv', '.sl-clear'].forEach(function (s) { mv(s, m1); });
    ['.sl-clear2', '.sb-about'].forEach(function (s) { mv(s, m2); });
    if (!m1.children.length) m1.outerHTML = '<div class="hm-box"><div class="hm-emp">구독과 내 자료는 로그인한 뒤에 보여요</div></div>';
    if (!m2.children.length) m2.remove();
  };


  function mode() { var h = ssG(MK); if (h === 'hq') return 'hq'; if (+ssG(HMK) && canAdm()) return 'adm'; return 'per'; }
  function homeOn() { var h = D.getElementById('p-home'); return !!h && !h.classList.contains('hide') && !D.getElementById('sx-pg') && !D.getElementById('sx-news'); }
  HM.mode = function () { return TEAM ? '' : mode(); };
  HM.cur = function () { if (TEAM) return ''; return homeOn() ? mode() : ''; };
  HM.ok = function (k) { return (k === 'per' && !(TEAM && !canAdm() && !tour())) || k === 'hq' || (k === 'adm' && (canAdm() || HM.tadmOk())); };
  HM.go = function (k) {
    if (!HM.ok(k)) return false;
    ovClose();
    if (TEAM && k === 'adm' && !canAdm()) { try { SX().pg('tadm'); } catch (e) { return false; } return true; }
    if (TEAM) {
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
      '<button type="button" class="hm-sb" data-fa="1">' + IC(I.srch) + '<span>' + (TEAM ? '기능 찾기' : '기능 · 호실 찾기') + '</span></button>';
  }

  var NUM = ['미결', '법정 30일', '결재 대기', '본사 지시', '비상', '서류 지남'];
  function nums() {
    var h = D.getElementById('p-home'), o = {}; if (!h) return o;
    [].forEach.call(h.querySelectorAll('button'), function (b) {
      if (b.closest('#hm') || b.closest('#sx-ahm')) return; var nb = b.querySelector('b'), sp = b.querySelector('span'); if (!nb || !sp) return;
      var lab = (sp.textContent || '').trim(), n = (nb.textContent || '').trim(); if ((NUM.indexOf(lab) < 0 && lab !== '오늘 톡') || !/^\d+$/.test(n) || o[lab]) return;
      var gm = /uniGo\('([A-Za-z0-9]{2,12})'\)/.exec(b.getAttribute('onclick') || '');
      o[lab] = { n: +n, b: b, go: gm ? gm[1] : '' };
    });
    return o;
  }

  function numGo(x) { if (!x) return; if (x.go) teamGo(x.go); else try { x.b.click(); } catch (e) {} }
  function bands() {
    var out = [];
    [].forEach.call(D.querySelectorAll('#al-band .it, #cu-band .it'), function (it) {
      var b = it.querySelector('.tx b'), m = it.querySelector('.mt'), bt = it.querySelectorAll('.bt button'); if (!b) return;
      var go = null, ok = null, ex = 0; [].forEach.call(bt, function (x) { var t = (x.textContent || '').trim(); if (/자세히|보기/.test(t)) go = x; else if (t === '확인') ok = x; else if (t) ex++; });
      out.push({ t: (b.textContent || '').trim(), s: m ? (m.textContent || '').trim() : '', cu: !!it.closest('#cu-band'), go: go || ok, ok: ok, ex: ex, it: it });
    });
    return out;
  }

  function bandRows() { return bandList().join(''); }


  function bandList() { return bands().map(function (x) { var more = x.go && x.go !== x.ok && !x.ex; return row(x.t, x.s, tag(/^반복/.test(x.t) ? '반복' : /법정/.test(x.t) ? '법정' : x.cu ? '정기' : '알림', /^반복/.test(x.t) ? 'r' : /법정/.test(x.t) || x.cu ? 'n' : 'a'), function () { if (more) { x.go.click(); return; } var f = fn('mOpen'); if (f && x.it) { f(x.it.outerHTML.replace(/<button([^>]*)onclick="(cuSeen|alSeen)\((\d+)\)"/g, '<button$1onclick="$2($3);mClose()"') + '<div class="bt"><button class="m" onclick="mClose()">닫기</button></div>'); return; } if (x.go) x.go.click(); }, more ? '자세히' : '보기'); }); }

  function cyc(c) { var v = String(c || '').trim(), m; if (/^(월|매월|매달|1개월|1달)$/.test(v)) return '매달'; if (/^(년|매년|1년)$/.test(v)) return '매년'; if (/^(주|매주)$/.test(v)) return '매주'; if (/^(일|매일)$/.test(v)) return '매일'; if (v === '분기') return '분기마다'; if (v === '반기') return '반년마다'; if ((m = v.match(/^(\d+)\s*년$/))) return m[1] + '년마다'; if ((m = v.match(/^(\d+)\s*(개월|달|월)$/))) return m[1] + '달마다'; return v; }

  function mdYm(t) {
    var y = +t.slice(0, 4), m = +t.slice(5, 7), d = +t.slice(8, 10), pad = function (n) { return (n < 10 ? '0' : '') + n; };
    if (d >= 25) return { ym: y + '-' + pad(m), due: monthEnd(t) };
    if (d <= 5) return { ym: (m === 1 ? y - 1 : y) + '-' + pad(m === 1 ? 12 : m - 1), due: t.slice(0, 8) + '05' };
    return null;
  }
  function mdRows(T) {
    var C = W.__CDP, L = [];
    if (tour()) { var z = mdYm(T); if (z) L = [{ k: 'month', ym: z.ym, due: z.due, t: (+z.ym.slice(5, 7)) + '월 월간 업무보고 초안', paid: true }]; }
    else if (C && C.mdList) { try { L = C.mdList(T) || []; } catch (e) { L = []; } }
    return L.map(function (x) { return { d: x.due, l: dayDiff(T, x.due), t: x.t, s: x.paid ? '초안이 준비돼요 · 보고 인쇄·PDF로 내요' : '누르면 그 달로 맞춰져요 · [만들기]로 초안', k: '서류', go: function () { if (tour()) { toast('예시 화면이라 서류를 만들지 않아요'); return; } if (C && C.mdOpen) C.mdOpen(x.k, x.ym); } }; });
  }
  function weekRows(T, end) {
    var R = [];
    vLG().forEach(function (x, i) { if (x.left == null || x.left > dayDiff(T, end)) return; R.push({ d: x.due, l: x.left, t: x.n, s: '법정 · ' + md(x.due) + (x.c ? ' · ' + cyc(x.c) : ''), k: '법정', go: function () { call('show', ['chk']); setTimeout(function () { var e = D.getElementById('lg-list'); if (e) e.scrollIntoView({ block: 'start' }); }, 150); } }); });
    vPM().forEach(function (x) { if (x.left == null || x.left > dayDiff(T, end)) return; R.push({ d: x.next, l: x.left, t: x.n + ' — ' + x.w, s: '정비 · ' + (x.next ? md(x.next) : ''), k: '정비', go: function () { call('show', ['chk']); } }); });

    var lgKey = function (d, n) { return d + '|' + String(n || '').replace(/^\[[^\]]*\]\s*/, '').replace(/\s+/g, '').replace(/기한$/, ''); }, lgSeen = {};
    R.forEach(function (r) { if (r.k === '법정') lgSeen[lgKey(r.d, r.t)] = 1; });
    vCAL().forEach(function (x) { if (!x.d || x.d < T || x.d > end) return; if (lgSeen[lgKey(x.d, x.t)]) return; R.push({ d: x.d, l: dayDiff(T, x.d), t: String(x.t || '').replace(/^\[[^\]]*\]\s*/, ''), s: '일정 · ' + (x.d === T ? '오늘' : md(x.d)) + (x.tm ? ' ' + x.tm : ''), k: '일정', go: function () { call('show', ['cal']); } }); });
    mdRows(T).forEach(function (x) { if (x.l <= dayDiff(T, end)) R.push(x); });
    var se = vSEA(); if (se && se.items.length && se.n < se.items.length) { var me0 = monthEnd(T); R.push({ d: me0, l: dayDiff(T, me0), t: '계절 점검표 ' + se.n + '/' + se.items.length, s: '계절 · ' + se.items.map(function (x) { return x.list; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(' · ') + ' · 이번 달', k: '계절', go: function () { call('seaOpen'); } }); }
    vPD().forEach(function (x) { if (!x || !x.wo || x.wo > end) return; R.push({ d: x.wo, l: dayDiff(T, x.wo), t: String(x.t || '').replace(/^\[[^\]]*\]\s*/, ''), s: '다시 볼 날 · ' + (x.wo <= T ? '오늘' : md(x.wo)) + (x.w ? ' · ' + x.w : ''), k: '기다림', go: function () { call('pendShow'); } }); });

    try { (typeof W.__wxWarn === 'function' ? W.__wxWarn() : []).forEach(function (x) { if (!x || !x.d || x.d > end) return; R.push({ d: x.d, l: dayDiff(T, x.d), t: x.k + ' 대비 — ' + x.v, s: '날씨 · ' + md(x.d) + (x.td ? ' · ' + x.td : ''), k: '날씨', go: function () { if (fn('seaOpen')) call('seaOpen'); } }); }); } catch (e) {}
    R.sort(function (a, b) { return (a.l == null ? 999 : a.l) - (b.l == null ? 999 : b.l); });
    return R;
  }
  function drawPer() {
    var T = today(), wk = addDay(T, 6), me = monthEnd(T) < addDay(T, 13) ? addDay(T, 30) : monthEnd(T);
    var W7 = weekRows(T, wk), M = weekRows(T, me), PDn = vPD().length, cwOpen = vCW().filter(function (x) { return x.st !== '완료'; });
    var seg = ssG('sl:hmseg') || (!W7.length && M.length ? 'm' : 'w'), h = head('개인 홈', tour() ? '예시' : '');
    if (!tour() && invPer()) h += '<div class="hm-pm" role="status"><b>개인 모드예요 · 팀 자료와 따로 저장돼요</b><button type="button" class="hm-x" data-r="' + act(tmGo) + '">팀으로 돌아가기</button></div>';
    var f = W7[0] && W7[0].l != null && W7[0].l <= 7 ? W7[0] : null, o = null;
    if (f) o = { t: f.t, s: f.s, tg: lvTag(f.l), go: f.go, b: '열기', b2: f.k === '법정' ? '서식 받기' : '', go2: function () { var l = D.getElementById('cd-lawdocs'); if (l) l.click(); } };
    else if (PDn) o = { t: '미결 ' + PDn + '건 정리', s: '업무일지에서 아직 안 끝난 일', tg: tag('미결', 'a'), go: function () { call('pendShow'); }, b: '목록 보기' };
    h += top(o);

    var L = seg === 'm' ? M : W7;
    h += '<div class="hm-seg" role="tablist" aria-label="할 일 기간"><button type="button" role="tab" data-seg="w" aria-selected="' + (seg !== 'm') + '">이번 주<i class="' + (W7.some(function (x) { return x.l != null && x.l <= 7; }) ? 'r' : '') + '">' + W7.length + '</i></button><button type="button" role="tab" data-seg="m" aria-selected="' + (seg === 'm') + '">이번 달<i class="a">' + M.length + '</i></button></div>';

    h += '<div class="hm-box">' + (L.length ? L.map(function (x, i) { var r = row(x.t, x.s, lvTag(x.l), x.go); return i < 6 ? r : r.replace('class="hm-row"', 'class="hm-row hm-xr" style="display:none"'); }).join('') + (L.length > 6 ? '<button type="button" class="hm-more hm-xm" data-r="' + act(function () { [].forEach.call(D.querySelectorAll('#hm .hm-xr'), function (e) { e.style.display = ''; }); var m = D.querySelector('#hm .hm-xm'); if (m) m.remove(); }) + '">' + (L.length - 6) + '개 더 보기 ›</button>' : '') : '<div class="hm-emp">' + (seg === 'm' ? '이번 달' : '이번 주') + ' 기한 잡힌 일이 없어요. 법정 기한은 점검 화면에서 넣어요.</div>') + '</div>';

    var mm = vMM(), rest = bandRows();
    if (PDn) rest += row('업무일지 미결 ' + PDn + '건', vPD()[0] ? String(vPD()[0].t || '').replace(/^\[[^\]]*\]\s*/, '') + (PDn > 1 ? ' 외' : '') : '', tag('미결', 'a'), function () { call('pendShow'); });
    if (cwOpen.length) rest += row('공용 민원 ' + cwOpen.length + '건', (cwOpen[0].ho ? cwOpen[0].ho + '호 ' : '') + cwOpen[0].t, tag('민원', 'r'), function () { var i = vCW().indexOf(cwOpen[0]); if (!call('cwLogOpen', [i])) teamGo('cw'); });
    rest += row(mm.length ? '메모 ' + mm.length + '개' : '메모', mm.length ? String(mm[0].t || '') : '혼자 보는 메모 · 지시', mm.length ? tag('메모', 'n') : '', function () { call('show', ['memo']); }, '', 'memo');
    h += '<div class="hm-gh">알림 · 미결 · 민원 · 메모</div><div class="hm-box">' + rest + '</div>';

    var QI = { photo: 'cam', memo: 'memo', calAdd: 'cal', voice: 'memo', case: 'list', shift: 'send', ai: 'ai', mv: 'bld', qr: 'srch', stock: 'list', forms: 'file', odoc: 'file', chk: 'list', ven: 'bld', team: 'cw', hr: 'cal', lv: 'bld', req: 'file', brief: 'list' };
    var fav = vAF().filter(function (k) { return vAFV()[k]; }).slice(0, 4).map(function (k) { return [QI[k] || 'list', String(vAFV()[k][1]), afv(k)]; });
    if (fav.length < 4) [['photo', 'cam'], ['memo', 'memo'], ['calAdd', 'cal']].forEach(function (x) { if (fav.length < 4 && afv(x[0]) && !fav.some(function (f) { return f[1] === String(vAFV()[x[0]][1]); })) fav.push([x[1], String(vAFV()[x[0]][1]), afv(x[0])]); });
    if (fav.length < 4 && fn('jnOpen')) fav.push(['log', '업무일지', function () { call('jnOpen'); }]);
    h += quick(fav, fn('afvEdit') ? function () { call('afvEdit'); } : null);

    var lw = D.getElementById('cd-lawdocs');
    h += '<div class="hm-gh">늘 쓰는 것</div><div class="hm-box">' + (lw ? row('법정 서류 받기', '소방·전기·승강기 최신 서식', '', function () { lw.click(); }, '', 'file') : '') + (D.querySelector('#p-home .sb-pub [data-p]') ? row('현장 공공정보', '건축물대장 · 공시가격 같은 것 (옛 홈 카드)', '', function () { HM.fa('', '현장 공공정보'); }, '', 'file') : '') + row('구독 AI 활용(동기화)', '내 AI 앱이 자료를 읽고 아침 브리핑', '', function () { goRow('data-g="Y"'); }, '', 'ai') + '</div>';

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
          '<div class="hm-emp">현장 정보에 소장 배치일을, 업무분장에 선임일을 넣으면 배치 신고(15일)·소방 선임 신고(14일)·승강기 선임 통보(30일) 기한이 법정 기한에 저절로 들어가요. 소장 교육은 교육 기관 안내대로 일정에 넣어 주세요.</div>'    + (afv('calAdd') ? '<button type="button" class="hm-more" data-r="' + act(afv('calAdd')) + '">일정에 넣기 ›</button>' : '')
          : '<button type="button" class="hm-more" data-nw="1">첫 달 · 석 달 안 더 보기 ›</button>') + '</div>';
    }
    h += recentFa(fav.map(function (x) { return x[1]; }).concat(['오늘 업무일지']));
    return h;
  }
  function drawAdm() {
    var N = nums(), T = today(), h = head('관리자 홈', tour() ? '예시' : '');

    if (tour()) h += '<div class="hm-gh">누구 화면으로 볼까요</div><div class="hm-chips" role="group" aria-label="누구 화면"><button type="button" aria-pressed="true">소장</button>' + [['관리', '관리팀장'], ['시설', '시설팀장'], ['경비', '경비팀장'], ['미화', '미화팀장']].map(function (x) { return '<button type="button" aria-pressed="false" data-r="' + act(function () { ssS(TVK, x[0]); goRow('data-g="Q" data-k="tadm"'); }) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
    var lg = vLG().filter(function (x) { return x.left != null && x.left <= 31; }).sort(function (a, b) { return a.left - b.left; });
    var o = null;
    if (N['비상'] && N['비상'].n) o = { t: '비상·사고 ' + N['비상'].n + '건 진행 중', s: '팀 비상 화면에서 확인', tg: tag('비상', 'r'), go: function () { numGo(N['비상']); } };
    else if (lg[0] && lg[0].left <= 14) o = { t: lg[0].n, s: '법정 기한 ' + md(lg[0].due) + (lg[0].c ? ' · ' + cyc(lg[0].c) : ''), tg: lvTag(lg[0].left), go: function () { call('show', ['chk']); }, b: '열기', b2: '업체', go2: function () { call('show', ['ven']); } };
    else if (N['서류 지남'] && N['서류 지남'].n) o = { t: '기한 지난 서류 ' + N['서류 지남'].n + '건', s: '필수 서류', tg: tag('지남', 'r'), go: function () { numGo(N['서류 지남']); } };
    else if (N['결재 대기'] && N['결재 대기'].n) o = { t: '결재 기다리는 서류 ' + N['결재 대기'].n + '건', s: '열어서 보고 결재해요', tg: tag('결재', 'a'), go: function () { numGo(N['결재 대기']); } };
    else if (lg[0]) o = { t: lg[0].n, s: '법정 기한 ' + md(lg[0].due), tg: lvTag(lg[0].left), go: function () { call('show', ['chk']); } };
    h += top(o);

    var nk = NUM.filter(function (k) { return N[k] && N[k].n; });
    if (nk.length) h += '<div class="hm-num" role="group" aria-label="관리할 숫자">' + nk.map(function (k) { var x = N[k]; return '<button type="button" class="' + (x.n ? (k === '미결' || k === '결재 대기' ? '' : 'hot') : 'z') + '" data-r="' + act(function () { numGo(x); }) + '"><b>' + x.n + '</b>' + esc(k) + '</button>'; }).join('') + '</div>';
    var seg = ssG('sl:hmsga') || 'in', IN = [], OUT = [];
    if (N['결재 대기'] && N['결재 대기'].n) IN.push(row('결재 기다리는 서류 ' + N['결재 대기'].n + '건', '직원이 올린 것', tag('결재', 'r'), function () { numGo(N['결재 대기']); }, '보기'));
    if (N['본사 지시'] && N['본사 지시'].n) IN.push(row('본사 지시 ' + N['본사 지시'].n + '건', '본사에서 내려온 일', tag('지시', 'a'), function () { numGo(N['본사 지시']); }, '보기'));
    var cwo = vCW().filter(function (x) { return x.st !== '완료'; });
    if (cwo.length) IN.push(row('공용 민원 ' + cwo.length + '건', (cwo[0].ho ? cwo[0].ho + '호 ' : '') + cwo[0].t + (cwo.length > 1 ? ' 외' : ''), tag('민원', 'r'), function () { teamGo('cw'); }, '보기'));

    var tk = []; try { tk = typeof UNI !== 'undefined' && UNI && Array.isArray(UNI.talk) ? UNI.talk.slice(0, 2) : []; } catch (e) { tk = []; }
    if (N['오늘 톡'] && N['오늘 톡'].n) IN.push(row('오늘 팀 톡 ' + N['오늘 톡'].n + '개', tk.length ? tk.map(function (m) { return (m.who ? m.who + ': ' : '') + String(m.t || '').slice(0, 30); }).join(' · ') : '직원들이 올린 것', tag('톡', 'n'), function () { call('uniGo', ['']); }, '보기'));
    var sf = null; try { sf = JSON.parse(W.localStorage.getItem('fc:sfsum') || 'null'); } catch (e) { sf = null; }
    if (sf && (sf.next || +sf.open)) { var sdn = /^\d{4}-\d{2}-\d{2}$/.test(String(sf.next || '')) ? dayDiff(today(), sf.next) : null; IN.push(row('안전 · ' + (sdn == null ? '정기 위험성평가 기록 없음' : '정기 위험성평가 ' + (sdn < 0 ? -sdn + '일 지남' : sdn === 0 ? '오늘' : sdn + '일 남음')), (+sf.open ? '개선대책 남은 줄 ' + sf.open + '개' + (+sf.late ? ' (기한 지남 ' + sf.late + ')' : '') : '개선대책 남은 줄 없음'), tag('안전', sdn != null && sdn <= 30 || +sf.late ? 'a' : 'n'), function () { try { SX().pg('safe'); } catch (e) {} }, '보기')); }
    IN = bandList().concat(IN);
    if (N['미결'] && N['미결'].n) IN.push(row('업무일지 미결 ' + N['미결'].n + '건', '직원별 미결 정리', tag('미결', 'a'), function () { numGo(N['미결']); }, '보기'));
    if (fn('jnOpen')) OUT.push(row('오늘 업무일지', '오늘 한 일 남기기', tag('오늘', 'r'), function () { call('jnOpen'); }, '쓰기'));
    lg.slice(0, 3).forEach(function (x) { OUT.push(row(x.n, '법정 · ' + md(x.due), lvTag(x.left), function () { call('show', ['chk']); }, '열기')); });
    if (N['서류 지남'] && N['서류 지남'].n) OUT.push(row('기한 지난 서류 ' + N['서류 지남'].n + '건', '필수 서류', tag('지남', 'r'), function () { numGo(N['서류 지남']); }, '보기'));
    mdRows(today()).forEach(function (x) { OUT.push(row(x.t, x.s, lvTag(x.l), x.go, '열기')); });
    OUT.push(row('파트별 업무보고', '결재로 올리기', '', function () { goRow('data-g="R"'); }, '쓰기'));
    var L = seg === 'out' ? OUT : IN;
    h += '<div class="hm-seg" role="tablist" aria-label="받은 일과 낼 일"><button type="button" role="tab" data-sga="in" aria-selected="' + (seg !== 'out') + '">받은 일<i class="r">' + IN.length + '</i></button><button type="button" role="tab" data-sga="out" aria-selected="' + (seg === 'out') + '">낼 일<i class="a">' + OUT.length + '</i></button></div>';
    h += '<div class="hm-box">' + (L.length ? L.join('') : '<div class="hm-emp">' + (seg === 'out' ? '낼 일이 없어요' : '받은 일이 없어요') + '</div>') + '</div>';
    var fv = afv('forms'); if (seg === 'out' && fv) h += '<button type="button" class="hm-new" data-r="' + act(fv) + '">+ 새로 쓰기 (기안 · 구매 · 안내문)</button>';
    h += quick([fn('uniGo') && ['cw', '민원 적기', function () { teamGo('cwAdd'); }], fn('uniGo') && ['team', '업무분장', function () { teamGo('duty'); }], ['bld', '업체', function () { call('show', ['ven']); }], ['team', '팀원·권한', function () { goRow('data-g="P" data-k="mem"'); }]]);

    h += '<div class="hm-gh">관리자 일</div><div class="hm-chips">' + [['점검·법정 기한', 'data-g="a" data-k="chk"'], ['팀 출결', 'data-g="P" data-k="atl"'], ['단지 업무', 'data-g="P" data-k="site"'], ['기업 업무', 'data-g="P" data-k="corp"'], ['안전', 'data-g="P" data-k="safe"'], ['작업허가', 'data-g="W"']].map(function (x) { return '<button type="button" data-r="' + act(function () { goRow(x[1]); }) + '">' + esc(x[0]) + '</button>'; }).join('') + '</div>';
    var lw = D.getElementById('cd-lawdocs');
    h += '<div class="hm-gh">늘 쓰는 것</div><div class="hm-box">' + (lw ? row('법정 서류 받기', '소방·전기·승강기 최신 서식', '', function () { lw.click(); }, '', 'file') : '') + row('구독 AI 활용(동기화)', '내 AI 앱이 자료를 읽고 아침 브리핑', '', function () { goRow('data-g="Y"'); }, '', 'ai') + '</div>';

    var tj = [];
    if (fn('shiftOpen')) tj.push(row('교대 인계장', '경비일지 · 당직 넘길 때 한 장으로', tag('경비', 'n'), function () { call('shiftOpen'); }, '열기'));
    if (fn('qrPatrolView')) tj.push(row('받은 순찰 기록', '경비일지 · QR 순찰 30일', tag('경비', 'n'), function () { call('qrPatrolView'); }, '보기'));
    if (fn('docOut')) tj.push(row('순찰일지 뽑기', '경비일지 · 30일 치 문서로', tag('경비', 'n'), function () { call('docOut', ['순찰기록']); }, '뽑기'));
    tj.push(row('팀별 현황 · 미화일지', '시설 · 경비 · 미화 팀 숫자와 팀 일지', tag('세 팀', 'n'), function () { ssS(TVK, null); goRow('data-g="Q" data-k="tadm"'); }, '열기'));
    h += '<div class="hm-gh">팀 일지 · 팀별 현황</div><div class="hm-box">' + tj.join('') + '</div>';
    h += recentFa(['업체', '팀원·권한', '업무분장']);
    return h;
  }

  var HBSEND = {}, HBK = 'sl:hbsites', HBS = 'sl:hbsum', HBTN = /^n1\.[\w-]{40,4000}$/, HBBUSY = 0, HBPULL = 0;
  function hbSave(L) { lsS(HBK, L); try { var cp = W.__CDP; if (cp && typeof cp.hbPush === 'function') cp.hbPush(L); } catch (e) {} }
  function hbList() { var a = lsG(HBK); return Array.isArray(a) ? a.filter(function (x) { return x && HBTN.test(String(x.tn || '')); }).slice(0, 60) : []; }
  function hbKey(tn) { return String(tn).slice(-24); }
  function hqGo(tb) { if (tb === 'all') { HM.go('hq'); setTimeout(function () { try { hbFormPick(hbList()); } catch (e) {} }, 300); return; } if (tb) { ssS('sl:hbtab', tb); var L = hbList(); if (L.length && !ssG('sl:hbopen')) ssS('sl:hbopen', hbKey(L[0].tn)); } HM.go('hq'); if (!tb) setTimeout(function () { try { hbAdd(); } catch (e) {} }, 300); }

  var TOURHB = null;
  function tourHb() {
    if (TOURHB) return TOURHB; var now = Date.now(), ymd = function (d) { return new Date(now + 9 * 36e5 + d * 864e5).toISOString().slice(0, 10); }, ex = function (c) { return 'n1.예시xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx' + c; };
    var L = [{ tn: ex('A'), nm: '행복빌딩', at: now }, { tn: ex('B'), nm: '한빛아파트', at: now }, { tn: ex('C'), nm: '미래타워', at: now }], C = {};
    C[hbKey(L[0].tn)] = { site: '행복빌딩', t: now - 6e4, lv: 2, why: ['법정기한 지남 1 (소방시설 작동점검)', '3일 넘은 민원 2'], n: { legalLate: 1, pending: 3, cw: 4, cwOld: 2 },
      cmd: [{ st: '회신', text: '소방시설 작동점검 일정 잡고 알려 주세요', at: ymd(-1) + ' 09:10', reply: '1월 8일 오전으로 업체와 잡았어요' }, { st: '', text: '설 연휴 비상연락망 올려 주세요', at: ymd(0) + ' 08:30', urgent: 1 }],
      rep: [{ ymd: ymd(-1), part: '시설', st: '소장 결재', text: '행복빌딩 시설 업무일지 ' + ymd(-1) + '\n⚠ 특이사항 1건\n  - 10:00 급수 펌프 소음 / 김시설\n한 일 3건\n  - 09:00 김시설: 지하 기계실 순회 점검\n  - 13:00 김시설: 공용 전등 교체 4개\n  - 15:00 이시설: 소화기 압력 확인' }, { ymd: ymd(-2), part: '경비', st: '본사 확인', text: '행복빌딩 경비 업무일지 ' + ymd(-2) + '\n한 일 2건' }],
      bw: [{ no: 'B1', kind: '월마감', ym: ymd(-20).slice(0, 7), title: '행복빌딩 월마감', st: '제출', amount: '4820000', rows: [['분류', '지출', '월예산', '집행률'], ['수선유지비', 1250000, 1500000, '83%'], ['전기료', 2870000, 3000000, '96%'], ['소모품', 700000, 600000, '117%']], note: '소모품은 한파 대비 열선 구입', files: 2, th: [] }] };
    C[hbKey(L[1].tn)] = { site: '한빛아파트', t: now - 3e5, lv: 1, why: ['30일 안 법정 기한 2', '재고 부족 1'], n: { legal30: 2, low: 1 }, cmd: [], rep: [], bw: [] };
    C[hbKey(L[2].tn)] = { site: '미래타워', t: now - 9e5, lv: 0, why: [], n: {}, cmd: [], rep: [{ ymd: ymd(-1), part: '시설', st: '본사 확인', text: '미래타워 시설 업무일지 ' + ymd(-1) + '\n한 일 5건' }], bw: [] };
    var ct = {}; ct[hbKey(L[0].tn)] = { biz: '에이시설관리(주)', field: '시설·경비', from: ymd(-335), to: ymd(30), fee: 9800000, n: 4, memo: '' }; ct[hbKey(L[1].tn)] = { biz: '에이시설관리(주)', field: '시설', from: ymd(-200), to: ymd(165), fee: 6200000, n: 3, memo: '' }; ct[hbKey(L[2].tn)] = { biz: '비미화(주)', field: '미화', from: ymd(-100), to: ymd(265), fee: 3100000, n: 2, memo: '' };
    TOURHB = { L: L, C: C, biz: { at: now, list: [{ nm: '에이시설관리(주)', field: '시설·경비' }, { nm: '비미화(주)', field: '미화' }], ct: ct } };
    return TOURHB;
  }
  function tg() { if (!tour()) return false; toast('본사 기능은 준비 중이에요. 예시 화면이라 실제로 보내거나 바꾸지 않아요'); return true; }
  function hbLv(lv) { return lv === 2 ? tag('빨강', 'r') : lv === 1 ? tag('노랑', 'a') : tag('초록', 'g'); }
  function hbAgo(t) { var m = Math.round((Date.now() - (+t || 0)) / 60000); return m < 1 ? '방금' : m < 60 ? m + '분 전' : m < 1440 ? Math.round(m / 60) + '시간 전' : Math.round(m / 1440) + '일 전'; }
  function hbErrT(e) { var w = e && e.why, k = e && e.p1; return w === 'hbmany' ? '오늘은 이 지점에 지시를 더 보낼 수 없어요(하루 50개)' : w === 'hbrep' ? '그 보고를 찾지 못했어요. 지점이 회수해서 고치는 중일 수 있어요' : w === 'hbbw' ? '그 제출 건을 찾지 못했어요' : w === 'formmany' ? '지점 서식이 30개로 꽉 찼어요. 지점 소장이 안 쓰는 서식을 지워야 해요' : w === 'formbig' ? '양식 파일이 2MB를 넘어요' : w === 'formbad' || w === 'formhwp' || w === 'formpdf' ? '양식 파일을 읽지 못했어요. 한글(hwpx·hml)·워드·엑셀 파일로 보내 주세요' : w === 'hbwho' ? '이 코드는 지점 소장이 넣은 본사 메일로 로그인해야 열려요' : w === 'teamoff' ? '지점 소장이 연결을 껐거나 구글 허락이 바뀌었어요. 새 코드를 받아 주세요' : k === 'net' ? '인터넷 연결을 확인하고 다시 해 주세요' : '지금 열지 못했어요. 잠시 뒤 다시 봐 주세요'; }
  function hbGet(x) { var cl = null; try { cl = W.__CDP && W.__CDP.cl; } catch (e) {} if (!cl || typeof cl.call !== 'function') return Promise.reject({ why: 'x' }); return cl.call('team', { act: 'hbSum', tn: x.tn }, { t2: 1 }); }
  function hbPut(x, r, err) { var c = lsG(HBS) || {}, k = hbKey(x.tn), o = c[k] || {}; if (r) o = { site: String(r.site || '').slice(0, 60), lv: r.lv === 2 || r.lv === 1 ? r.lv : 0, why: (Array.isArray(r.why) ? r.why : []).map(String).slice(0, 12), n: r.n && typeof r.n === 'object' ? r.n : {}, t: Date.now() }; else o.err = String(err || '').slice(0, 120); c[k] = o; lsS(HBS, c); }
  function hbOne(x) { if (tg()) return; toast('새로 보고 있어요'); return hbGet(x).then(function (r) { hbPut(x, r); }, function (e) { hbPut(x, null, hbErrT(e)); }).then(function () { SIG = ''; ensure(); }); }
  function hbAll() { if (tg()) return; var L = hbList(); if (!L.length || HBBUSY) return; HBBUSY = 1; toast('지점 ' + L.length + '곳을 새로 보고 있어요'); var i = 0;
    (function nx() { if (i >= L.length) { HBBUSY = 0; SIG = ''; ensure(); return; } var x = L[i++]; hbGet(x).then(function (r) { hbPut(x, r); }, function (e) { hbPut(x, null, hbErrT(e)); }).then(nx); })(); }


  function askT(msg) { try { if (typeof W.uiP === 'function') return Promise.resolve(W.uiP(msg, '')).then(function (v) { return v == null ? '' : String(v); }, function () { return ''; }); } catch (e) {} return Promise.resolve(String(W.prompt(msg) || '')); }
  function hbAdd() { if (tg()) return;
    return askT('지점 소장이 보낸 본사 연결 코드를 붙여 넣어 주세요').then(function (c0) { var c = c0.trim(); if (!c) return;
    if (!HBTN.test(c)) { toast('연결 코드 모양이 아니에요. 지점 소장이 [연결 코드 복사]로 보낸 글을 그대로 붙여 넣어 주세요'); return; }
    var L = hbList(); if (L.some(function (x) { return x.tn === c; })) { toast('이미 연결한 지점이에요'); return; }
    toast('지점을 확인하고 있어요');
    return hbGet({ tn: c }).then(function (r) { L.push({ tn: c, nm: String(r && r.site || '').slice(0, 60), at: Date.now() }); hbSave(L); hbPut({ tn: c }, r); SIG = ''; ensure(); toast('연결했어요: ' + (r && r.site || '지점')); }, function (e) { toast(hbErrT(e)); });
    });
  }



  var HBLD = {}, HBER = {};
  function hbLd(x, kd, act, put) { if (tour()) return; var cl = null; try { cl = W.__CDP && W.__CDP.cl; } catch (e) {} if (!cl) return; var id = hbKey(x.tn) + '|' + kd; if (HBLD[id]) return; HBLD[id] = 1; delete HBER[id];
    cl.call('team', { act: act, tn: x.tn }, { t2: 1 }).then(function (r) { delete HBLD[id]; put(x, r && r.list); SIG = ''; ensure(); }, function () { delete HBLD[id]; HBER[id] = 1; SIG = ''; ensure(); }); }
  function hbWait(x, kd, load) { var id = hbKey(x.tn) + '|' + kd;
    if (HBER[id]) return '<span class="hm-rs">불러오지 못했어요.</span> <button type="button" class="hm-x" data-r="' + act(function () { delete HBER[id]; load(x); }) + '">다시</button>';
    if (!HBLD[id]) setTimeout(function () { load(x); }, 0);
    return '<span class="hm-rs">불러오는 중이에요</span>'; }
  function hbCmdTag(st) { return st === '회신' ? tag('회신', 'g') : st === '확인' ? tag('확인함', 'a') : tag('아직 안 봄', 'n'); }
  function hbCmdHtml(c, x) { var L = Array.isArray(c.cmd) ? c.cmd : null; if (!L) return x ? hbWait(x, 'c', hbCmdLoad) : '<span class="hm-rs">불러오는 중이에요</span>'; if (!L.length) return '<span class="hm-rs">보낸 지시가 없어요</span>';
    return L.slice(0, 8).map(function (z) { return hbCmdTag(z.st) + ' ' + (z.urgent ? tag('긴급', 'r') + ' ' : '') + esc(z.text) + ' <span class="hm-rs">' + esc(String(z.at || '').slice(5, 16)) + '</span>' + (z.reply ? '<br>↳ ' + esc(z.reply) : ''); }).join('<br>'); }
  function hbCmdPut(x, L) { var c = lsG(HBS) || {}, k = hbKey(x.tn), o = c[k] || {}; o.cmd = Array.isArray(L) ? L.slice(0, 20).map(function (z) { return { no: String(z.no || ''), at: String(z.at || ''), text: String(z.text || '').slice(0, 500), urgent: z.urgent ? 1 : 0, st: String(z.st || ''), reply: String(z.reply || '').slice(0, 500) }; }) : o.cmd; c[k] = o; lsS(HBS, c); }
  function hbCmdLoad(x) { hbLd(x, 'c', 'hbCmds', hbCmdPut); }
  function hbCmdNew(x, nm) { if (tg()) return;
    return askT((nm || '지점') + ' 소장에게 보낼 지시를 적어 주세요 (500자까지). 입주민 이름·번호는 적지 말아 주세요').then(function (t0) { var t = t0.trim(); if (!t) return;
    var cl = null; try { cl = W.__CDP && W.__CDP.cl; } catch (e) {} if (!cl) return;


    var k = hbKey(x.tn), pv = HBSEND[k]; if (pv && pv.busy) { toast('아직 보내는 중이에요. 조금만 기다려 주세요'); return; }
    var tx = t.slice(0, 500), cid = pv && pv.t === tx && Date.now() - pv.at < 5 * 60e3 ? pv.cid : hbCid(); HBSEND[k] = { t: tx, cid: cid, at: Date.now(), busy: 1 };
    toast('지시를 보내고 있어요. 지점 파일에 적느라 30초쯤 걸릴 수 있어요', 30000);
    return cl.call('team', { act: 'hbCmd', tn: x.tn, text: tx, cid: cid }, { t2: 1 }).then(function () { HBSEND[k] = null; toast('보냈어요. 소장이 확인·회신하면 여기 보여요'); hbCmdLoad(x); }, function (e) {
      HBSEND[k].busy = 0; var kd = e && e.p1; if (kd !== 'net' && kd !== 'unknown') { toast(hbErrT(e)); return; }
      toast('응답이 늦어요. 들어갔는지 확인하고 있어요', 20000);
      setTimeout(function () { cl.call('team', { act: 'hbCmds', tn: x.tn }, { t2: 1 }).then(function (r) { var L = (r && r.list) || []; hbCmdPut(x, L); SIG = ''; ensure();
        toast(L.some(function (c) { return String(c.text || '') === tx; }) ? '보냈어요. 소장이 확인·회신하면 여기 보여요' : '아직 안 보여요. 잠시 뒤 [새로 보기]로 확인하고, 없으면 다시 보내 주세요(두 번 들어가지 않아요)'); }, function () { toast('아직 확인하지 못했어요. 잠시 뒤 [새로 보기]로 확인해 주세요(다시 보내도 두 번 들어가지 않아요)'); }); }, 15000);
    });
    });
  }
  function hbCid() { var a = ''; try { var u = new Uint8Array(9); W.crypto.getRandomValues(u); for (var i = 0; i < u.length; i++) a += (u[i] % 36).toString(36); } catch (e) { a = Math.random().toString(36).slice(2, 11); } return (Date.now().toString(36) + a).toUpperCase().slice(0, 18); }

  function hbRepTag(st) { return st === '본사 확인' ? tag('확인함', 'g') : st === '본사 반려' ? tag('반려', 'r') : tag('새 보고', 'a'); }
  function hbRepHtml(x, c) { var L = Array.isArray(c.rep) ? c.rep : null; if (!L) return hbWait(x, 'r', hbRepLoad); if (!L.length) return '<span class="hm-rs">지난 14일 소장 결재한 보고가 없어요</span>';
    var ro = ssG('sl:hbrep') || '';
    return L.slice(0, 10).map(function (z) { var id = hbKey(x.tn) + '|' + z.ymd + '|' + z.part, open = ro === id;
      return hbRepTag(z.st) + ' <button type="button" class="hm-x" data-r="' + act(function () { ssS('sl:hbrep', open ? null : id); SIG = ''; ensure(); }) + '">' + esc(z.ymd.slice(5) + ' ' + z.part) + (open ? ' 접기' : ' 보기') + '</button>' +
        (z.why ? '<br>↳ 반려: ' + esc(z.why) : '') +
        (open ? '<br><span style="white-space:pre-wrap">' + esc(z.text || '') + '</span><br>' + (z.st === '본사 확인' ? '' : '<button type="button" class="hm-x" data-r="' + act(function () { hbRepOk(x, z, 1); }) + '">확인</button> ') + (z.st === '본사 반려' ? '' : '<button type="button" class="hm-x" data-r="' + act(function () { hbRepOk(x, z, 0); }) + '">반려</button>') : '');
    }).join('<br>'); }
  function hbRepPut(x, L) { var c = lsG(HBS) || {}, k = hbKey(x.tn), o = c[k] || {}; o.rep = Array.isArray(L) ? L.slice(0, 30).map(function (z) { return { ymd: String(z.ymd || ''), part: String(z.part || '').slice(0, 20), st: String(z.st || ''), text: String(z.text || '').slice(0, 1900), why: String(z.why || '').slice(0, 200) }; }) : o.rep; c[k] = o; lsS(HBS, c); }
  function hbRepLoad(x) { hbLd(x, 'r', 'hbReps', hbRepPut); }
  function hbRepOk(x, z, ok) { if (tg()) return;
    return (ok ? Promise.resolve('') : askT('반려 까닭을 적어 주세요 (200자까지). 지점 소장에게 그대로 보여요')).then(function (w0) { var why = w0.trim(); if (!ok && !why) return;
    var cl = null; try { cl = W.__CDP && W.__CDP.cl; } catch (e) {} if (!cl) return;
    toast(ok ? '확인하고 있어요' : '반려하고 있어요');
    return cl.call('team', { act: 'hbRepOk', tn: x.tn, ymd: z.ymd, part: z.part, ok: ok ? 1 : 0, why: why.slice(0, 200) }, { t2: 1 }).then(function () { toast(ok ? '확인했어요' : '반려했어요. 지점 소장에게 알림이 가요'); hbRepLoad(x); }, function (e) { toast(hbErrT(e)); });
    });
  }

  var HBZ = 'sl:hbbiz';
  function hbBiz() { if (tour()) return tourHb().biz; var b = lsG(HBZ) || {}; return { at: +b.at || 0, list: Array.isArray(b.list) ? b.list : [], ct: b.ct && typeof b.ct === 'object' ? b.ct : {} }; }
  function hbBizSave(b) { b.at = Date.now(); lsS(HBZ, b); hbSave(hbList()); SIG = ''; ensure(); }
  function hbBizAdd() { if (tg()) return;
    return askT('사업체(명의) 이름을 적어 주세요. 예: ○○시설관리(주)').then(function (n0) { var nm = n0.replace(/[\r\n<>]+/g, ' ').trim().slice(0, 40); if (!nm) return;
    var b = hbBiz(); if (b.list.some(function (x) { return x.nm === nm; })) { toast('이미 있는 사업체예요'); return; }
    return askT('사업 분야를 적어 주세요 (없으면 빈칸). 예: 시설·경비·미화').then(function (f0) { var fd = f0.replace(/[\r\n<>]+/g, ' ').trim().slice(0, 40);
    b = hbBiz(); if (b.list.some(function (x) { return x.nm === nm; })) { toast('이미 있는 사업체예요'); return; }
    b.list.push({ nm: nm, field: fd, no: '', ceo: '' }); hbBizSave(b); toast('사업체를 더했어요');
    }); });
  }
  function hbBizDel(nm) { if (tg()) return; var b = hbBiz(); b.list = b.list.filter(function (x) { return x.nm !== nm; }); Object.keys(b.ct).forEach(function (k) { if (b.ct[k] && b.ct[k].biz === nm) b.ct[k].biz = ''; }); hbBizSave(b); }
  function hbDay(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; }
  function hbLeft(to) { var t = hbDay(to); if (!isFinite(t)) return null; var n = new Date(Date.now() + 9 * 36e5), d0 = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()); return Math.round((t - d0) / 864e5); }
  function hbCtTxt(c) { if (!c || !(c.biz || c.from || c.to || c.fee || c.n)) return '<span class="hm-rs">적은 계약이 없어요</span>'; var lf = hbLeft(c.to);
    return esc([c.biz || '사업체 없음', c.field, (c.from || '?') + ' ~ ' + (c.to || '?'), c.fee ? '월 ' + c.fee.toLocaleString() + '원' : '', c.n ? c.n + '명' : ''].filter(function (x) { return x; }).join(' · ')) + (lf != null && lf <= 60 ? ' ' + tag(lf < 0 ? '계약 끝남' : '끝까지 ' + lf + '일', lf < 0 ? 'r' : 'a') : '') + (c.memo ? '<br><span class="hm-rs">' + esc(c.memo) + '</span>' : ''); }
  function hbCtForm(k) { var b = hbBiz(), c = b.ct[k] || {}, iv = function (id, v, ph, ty) { return '<input id="' + id + '" type="' + (ty || 'text') + '" value="' + esc(v == null ? '' : v) + '" placeholder="' + esc(ph) + '" style="width:100%;margin:3px 0;padding:6px 8px;border:1px solid #d1d5db;border-radius:8px">'; };
    return '<select id="hm-ct-biz" style="width:100%;margin:3px 0;padding:6px 8px;border:1px solid #d1d5db;border-radius:8px"><option value="">사업체 고르기</option>' + b.list.map(function (x) { return '<option' + (x.nm === c.biz ? ' selected' : '') + '>' + esc(x.nm) + '</option>'; }).join('') + '</select>' +
      iv('hm-ct-field', c.field, '분야 (예: 시설·경비)') + '<label class="hm-rs">시작</label>' + iv('hm-ct-from', c.from, '', 'date') + '<label class="hm-rs">끝</label>' + iv('hm-ct-to', c.to, '', 'date') + iv('hm-ct-fee', c.fee || '', '월 금액(원)', 'number') + iv('hm-ct-n', c.n || '', '인원(명)', 'number') + iv('hm-ct-memo', c.memo, '메모 (입주민 정보는 적지 말아 주세요)') +
      '<button type="button" class="hm-x" data-r="' + act(function () { hbCtSave(k); }) + '">저장</button> <button type="button" class="hm-x" data-r="' + act(function () { ssS('sl:hbct', null); SIG = ''; ensure(); }) + '">취소</button>'; }
  function hbCtSave(k) { if (tg()) return; var v = function (id) { var e = D.getElementById(id); return e ? String(e.value || '').trim() : ''; }, b = hbBiz();
    b.ct[k] = { biz: v('hm-ct-biz').slice(0, 40), field: v('hm-ct-field').slice(0, 40), from: v('hm-ct-from').slice(0, 10), to: v('hm-ct-to').slice(0, 10), fee: Math.min(+v('hm-ct-fee').replace(/[^\d]/g, '') || 0, 9999999999), n: Math.min(+v('hm-ct-n').replace(/[^\d]/g, '') || 0, 9999), memo: v('hm-ct-memo').slice(0, 200) };
    ssS('sl:hbct', null); hbBizSave(b); toast('계약을 저장했어요. 이 본사 계정에만 남아요'); }
  function hbBizHtml(L, C0) { var b = hbBiz(), ed = !!ssG('sl:hbbized'); if (!L.length && !b.list.length) return '';
    var by = {}; b.list.forEach(function (x) { by[x.nm] = { n: 0, fee: 0, ppl: 0, field: x.field }; }); var soon = [];
    L.forEach(function (x) { var k = hbKey(x.tn), c = b.ct[k]; if (!c) return; if (c.biz && by[c.biz]) { by[c.biz].n++; by[c.biz].fee += c.fee || 0; by[c.biz].ppl += c.n || 0; } var lf = hbLeft(c.to); if (lf != null && lf <= 60) soon.push(((C0[k] || {}).site || x.nm || '지점') + ' ' + (lf < 0 ? '끝남' : lf + '일')); });
    return '<div class="hm-gh">사업체·계약</div><div class="hm-box"><div class="hm-det" style="margin:12px">' +
      (b.list.length ? b.list.map(function (x) { var y = by[x.nm]; return '<b>' + esc(x.nm) + '</b><br>' + esc([x.field, '지점 ' + y.n + '곳', '월 ' + y.fee.toLocaleString() + '원', y.ppl + '명'].filter(function (q) { return q; }).join(' · ')) + (ed ? ' <button type="button" class="hm-x" data-r="' + act(function () { hbBizDel(x.nm); }) + '">빼기</button>' : ''); }).join('<br>') : '<span class="hm-rs">사업체를 더하면 사업체별 지점 수·월 금액·인원이 모여요</span>') +
      (soon.length ? '<br>' + tag('계약 60일 안', 'a') + ' ' + esc(soon.join(' · ')) : '') +
      '<div class="hm-bts" style="margin-top:10px">' + (ed || !b.list.length ? '<button type="button" class="hm-s" style="min-height:48px" data-r="' + act(hbBizAdd) + '">사업체 더하기</button>' + (L.length ? '<button type="button" class="hm-s" style="min-height:48px" data-r="' + act(function () { hbFormPick(hbList()); }) + '">양식 모든 지점에 보내기</button>' : '') + (b.list.length ? '<button type="button" class="hm-x" data-r="' + act(function () { ssS('sl:hbbized', null); SIG = ''; ensure(); }) + '">다 했어요</button>' : '') : '<button type="button" class="hm-x" data-r="' + act(function () { ssS('sl:hbbized', 1); SIG = ''; ensure(); }) + '">사업체·양식 고치기</button>') + '</div><div class="hm-rs" style="margin-top:6px">사업체·계약은 본사 계정에만 남고 지점으로 안 가요</div></div></div>'; }

  function hbBwTag(st) { return st === '확인' ? tag('확인함', 'g') : st === '보완요청' ? tag('보완 요청함', 'r') : tag('새 제출', 'a'); }
  function hbBwHtml(x, c) { var L = Array.isArray(c.bw) ? c.bw : null; if (!L) return hbWait(x, 'b', hbBwLoad); if (!L.length) return '<span class="hm-rs">지점이 낸 월마감·증빙이 없어요</span>';
    var bo = ssG('sl:hbbw') || '';
    return L.slice(0, 10).map(function (z) { var id = hbKey(x.tn) + '|' + z.no, open = bo === id;
      var tb = open && z.rows && z.rows.length > 1 ? '<br>' + z.rows.slice(0, 20).map(function (rw) { return rw.map(function (v) { return typeof v === 'number' ? v.toLocaleString() : esc(v); }).join(' · '); }).join('<br>') : '';
      return hbBwTag(z.st) + ' <button type="button" class="hm-x" data-r="' + act(function () { ssS('sl:hbbw', open ? null : id); SIG = ''; ensure(); }) + '">' + esc(z.kind + ' ' + z.ym) + (open ? ' 접기' : ' 보기') + '</button> <span class="hm-rs">' + esc(z.title) + '</span>' +
        (open ? tb + (z.amount ? '<br>합계 ' + (+z.amount).toLocaleString() + '원' : '') + (z.note ? '<br>' + esc(z.note) : '') + (z.files ? '<br>첨부 ' + z.files + '개 · 파일은 지점 드라이브에 있어요' : '') +
          (z.th || []).map(function (t) { return '<br>↳ ' + esc(t.side) + ': ' + esc(t.text); }).join('') + '<br>' +
          (z.st === '확인' ? '' : '<button type="button" class="hm-x" data-r="' + act(function () { hbBwSet(x, z, '확인'); }) + '">확인</button> ') + '<button type="button" class="hm-x" data-r="' + act(function () { hbBwSet(x, z, '보완요청'); }) + '">보완 요청</button>' : '');
    }).join('<br>'); }
  function hbBwPut(x, L) { var c = lsG(HBS) || {}, k = hbKey(x.tn), o = c[k] || {}; o.bw = Array.isArray(L) ? L.slice(0, 20) : o.bw; c[k] = o; lsS(HBS, c); }
  function hbBwLoad(x) { hbLd(x, 'b', 'hbBw', hbBwPut); }
  function hbBwSet(x, z, st) { if (tg()) return;
    return (st === '보완요청' ? askT('무엇을 보완할지 적어 주세요 (1000자까지). 지점 소장·제출자에게 그대로 보여요') : Promise.resolve('')).then(function (t0) { var t = t0.trim(); if (st === '보완요청' && !t) return;
    var cl = null; try { cl = W.__CDP && W.__CDP.cl; } catch (e) {} if (!cl) return;
    return cl.call('team', { act: 'hbBwSet', tn: x.tn, no: z.no, st: st, text: t.slice(0, 1000) }, { t2: 1 }).then(function () { toast(st === '확인' ? '확인했어요' : '보완 요청을 보냈어요'); hbBwLoad(x); }, function (e) { toast(hbErrT(e)); });
    });
  }

  var HBFX = /\.(hwpx|hml|docx|xlsx)$/i;
  function hbFormPick(xs) { if (tg()) return;
    var inp = D.createElement('input'); inp.type = 'file'; inp.accept = '.hwpx,.hml,.docx,.xlsx'; inp.style.display = 'none'; D.body.appendChild(inp);
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0]; inp.remove(); if (!f) return;
      if (!HBFX.test(f.name)) { toast('한글(hwpx·hml)·워드(docx)·엑셀(xlsx) 양식만 보낼 수 있어요. 옛 한글(.hwp)은 한글에서 hwpx 로 저장해 주세요'); return; }
      if (f.size > 2 * 1048576) { toast('양식 파일은 2MB까지 보낼 수 있어요'); return; }
      var rd = new FileReader(); rd.onload = function () { var b64 = String(rd.result || '').replace(/^data:[^,]*,/, ''); hbFormSend(xs, f.name, b64); }; rd.onerror = function () { toast('파일을 읽지 못했어요'); }; rd.readAsDataURL(f);
    });
    inp.click();
  }
  function hbFormSend(xs, file, b64) {
    var cl = null; try { cl = W.__CDP && W.__CDP.cl; } catch (e) {} if (!cl) return;
    if (HBSEND.form) { toast('양식을 보내고 있어요. 지점마다 30초쯤 걸려요'); return; } HBSEND.form = 1;
    var nm = String(file).replace(/\.[^.]+$/, '').slice(0, 34), ok = 0, bad = [], C = lsG(HBS) || {};
    toast('양식을 보내고 있어요 (' + xs.length + '곳). 지점마다 30초쯤 걸릴 수 있어요', 20000);
    return xs.reduce(function (p, x) { return p.then(function () { return cl.call('team', { act: 'hbForm', tn: x.tn, name: nm, file: file, b64: b64 }, { t2: 1 }).then(function () { ok++; }, function (e) { var c = C[hbKey(x.tn)] || {}; bad.push((c.site || x.nm || '지점') + ': ' + hbErrT(e)); }); }); }, Promise.resolve())
      .then(function () { HBSEND.form = 0; toast(bad.length ? (ok ? ok + '곳에 보냈어요. ' : '') + '못 보낸 곳 ' + bad.length + '곳 — ' + bad.slice(0, 2).join(' / ') : '[본사] ' + nm + ' 양식을 ' + ok + '곳에 보냈어요. 지점 공식 양식에 들어갔고, 소장에게 칸 확인을 부탁했어요', 9000); xs.forEach(hbCmdLoad); });
  }
  function hbDel(x, nm) { if (tg()) return; var go = function (y) { if (!y) return; hbSave(hbList().filter(function (z) { return z.tn !== x.tn; })); var c = lsG(HBS) || {}; delete c[hbKey(x.tn)]; lsS(HBS, c); ssS('sl:hbopen', null); SIG = ''; ensure(); };
    var q = (nm || '이 지점') + ' 연결을 이 기기에서 뺄까요? 지점 자료는 그대로예요. 다시 보려면 코드를 다시 붙여 넣어요.'; try { if (typeof W.uiC === 'function') return Promise.resolve(W.uiC(q)).then(go); } catch (e) {} go(W.confirm(q)); }
  function soon() { toast('본사 기능은 준비 중이에요. 예시 화면이라 눌러도 아무 일도 안 생겨요'); }
  function hbOff() { return !!W.SL_HBOFF; }
  function drawHqOff() {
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
  function drawHq() {
    if (hbOff()) return drawHqOff();
    var h = head('본사 홈', tour() ? '지점 3곳 (예시)' : '');
    if (!tour() && !HBPULL) { HBPULL = 1; try { var cp0 = W.__CDP; if (cp0 && typeof cp0.hbPull === 'function') cp0.hbPull(hbList()).then(function (M) { var L0 = hbList(); if (Array.isArray(M) && M.length !== L0.length) lsS(HBK, M); SIG = ''; ensure(); }, function () {}); } catch (e) {} }
    if (tour()) h += '<span class="hm-ex">예시 · 준비 중</span><div class="hm-note">본사 기능은 아직 준비 중이에요. 아래는 지점 셋을 연결한 예시예요. 지점을 눌러 탭을 넘겨 볼 수 있어요. 단추를 눌러도 실제로 보내거나 바꾸지 않아요.</div>';
    {
      var TH = tour() ? tourHb() : null, L = TH ? TH.L : hbList(), C0 = TH ? TH.C : (lsG(HBS) || {});
      h += '<section class="hm-top calm" aria-label="지점 신호등"><div class="hm-tags">' + tag('지점 ' + L.length + '곳', 'n') + '</div><div class="hm-tt">' + (L.length ? '지점 신호등' : '지점을 연결해 주세요') + '</div><div class="hm-ts">' +
        (L.length ? '빨강은 법정 기한 지남·비상·설비 고장, 노랑은 오래된 미결·민원·30일 안 기한이에요. 숫자와 이유만 보여요.' : '지점 소장이 팀 설정 › 본사 연결에서 이 계정 메일을 넣고 켜면 연결 코드가 나와요. 그 코드를 받아 붙여 넣으면 지점 신호등을 봐요. 지점 자료는 지점 드라이브에 그대로 있어요.') + '</div>' +
        '<div class="hm-bts"><button type="button" class="hm-p" ' + (TH ? 'data-soon="1"' : 'data-r="' + act(hbAdd) + '"') + '>지점 연결하기</button>' + (L.length ? '<button type="button" class="hm-s" data-r="' + act(hbAll) + '">모두 새로 보기</button>' : '') + '</div></section>';
      if (L.length) {
        var op = ssG('sl:hbopen') || '', rows = L.map(function (x) { var c = C0[hbKey(x.tn)] || {}; return { x: x, c: c, o: c.err && !c.site ? 3 : c.lv === 2 ? 0 : c.lv === 1 ? 1 : c.t ? 2 : 3 }; }).sort(function (a, b) { return a.o - b.o; });
        h += '<div class="hm-gh">지점 ' + L.length + '곳</div><div class="hm-box">' + rows.map(function (y) {
          var c = y.c, k = hbKey(y.x.tn), nm = c.site || y.x.nm || '지점', sub = c.err ? c.err : c.t ? ((c.why || []).slice(0, 2).join(' · ') || '문제 없음') + ' · ' + hbAgo(c.t) : '아직 안 봤어요';
          var r1 = row(nm, sub, c.err ? tag('못 봄', 'n') : c.t ? hbLv(c.lv) : tag('새로 보기', 'n'), function () { ssS('sl:hbopen', op === k ? null : k); SIG = ''; ensure(); if (op !== k) { hbCmdLoad(y.x); hbRepLoad(y.x); hbBwLoad(y.x); } }, op === k ? '접기' : '자세히');
          if (op !== k) return r1;
          var n = c.n || {}, NL = [['법정 기한 지남', n.legalLate], ['30일 안 법정 기한', n.legal30], ['비상', n.em], ['미결', n.pending], ['7일 넘은 미결', n.pendingOld], ['민원', n.cw], ['3일 넘은 민원', n.cwOld], ['설비 고장', n.eqBroken], ['점검 지남', n.eqLate], ['재고 부족', n.low], ['오늘 휴가', n.offToday]].filter(function (z) { return typeof z[1] === 'number' && z[1] > 0; });

          var CM = Array.isArray(c.cmd) ? c.cmd : [], RP = Array.isArray(c.rep) ? c.rep : [], BW0 = Array.isArray(c.bw) ? c.bw : [], tb = ssG('sl:hbtab') || 'sum';
          var nC = CM.filter(function (z) { return z.st === '회신'; }).length, nR = RP.filter(function (z) { return z.st !== '본사 확인' && z.st !== '본사 반려'; }).length, nB = BW0.filter(function (z) { return z.st === '제출'; }).length;
          var T = [['sum', '요약', 0], ['cmd', '지시', nC], ['rep', '보고', nR], ['bw', '월마감', nB], ['etc', '양식·계약', 0]];
          var seg = '<div class="hm-seg" role="tablist" style="margin:4px 0 10px">' + T.map(function (t) { return '<button type="button" role="tab" aria-selected="' + (tb === t[0]) + '" data-r="' + act(function () { ssS('sl:hbtab', t[0]); SIG = ''; ensure(); }) + '">' + t[1] + (t[2] ? '<i class="a">' + t[2] + '</i>' : '') + '</button>'; }).join('') + '</div>';
          var body = tb === 'cmd' ? '<button type="button" class="hm-s" style="min-height:44px;margin:0 0 10px" data-r="' + act(function () { hbCmdNew(y.x, nm); }) + '">지시 보내기</button><br>' + hbCmdHtml(c, y.x)
            : tb === 'rep' ? '<div class="hm-rs" style="margin:0 0 8px">소장이 결재한 파트 업무일지예요(지난 14일). 보기를 눌러 확인하거나 반려해요.</div>' + hbRepHtml(y.x, c)
            : tb === 'bw' ? '<div class="hm-rs" style="margin:0 0 8px">지점이 낸 월마감·증빙이에요. 첨부 파일은 지점 드라이브에 있어요.</div>' + hbBwHtml(y.x, c)
            : tb === 'etc' ? '<b>양식</b><br><button type="button" class="hm-s" style="min-height:44px;margin:6px 0 12px" data-r="' + act(function () { hbFormPick([y.x]); }) + '">이 지점에 양식 보내기</button><br><b>계약</b><br>' + (ssG('sl:hbct') === k ? hbCtForm(k) : hbCtTxt(hbBiz().ct[k]) + '<br><button type="button" class="hm-x" data-r="' + act(function () { ssS('sl:hbct', k); SIG = ''; ensure(); }) + '">계약 적기</button>')
            : ((c.why || []).length ? '<b>이유</b><br>' + c.why.map(esc).join('<br>') + '<br>' : '') + '<b>숫자</b><br>' + (NL.length ? NL.map(function (z) { return esc(z[0]) + ' ' + z[1]; }).join(' · ') : '걸린 것 없음') + '<br>' +
              '<button type="button" class="hm-x" data-r="' + act(function () { hbOne(y.x); }) + '">새로 보기</button> <button type="button" class="hm-x" data-r="' + act(function () { hbDel(y.x, nm); }) + '">연결 빼기</button>';
          return r1 + '<div class="hm-det">' + seg + '<div class="hm-detb">' + body + '</div></div>';
        }).join('') + '</div>';
      }
      h += hbBizHtml(L, C0);
      if (!L.length) h += '<div class="hm-gh">지금 되는 것</div><div class="hm-box">' + row('본사 업무 안내', '지점 신호등·지시·보고 결재·월마감 증빙·양식 배포·사업체 계약이 돼요', '', function () { try { SX().pg('hqs'); } catch (e) {} }, '', 'news') + '</div>';
      return h + recentFa([]);
    }
  }





  var CATS = ['시설', '경비', '미화', '관리'], DLK = 'sl:dlga', TVK = 'sl:tadmv';
  var DLGO = { '조직': 'org', '결재': 'approve', '서명': 'sign', '맞춤': 'org', '근무패턴': 'roster', '근무조': 'roster', '톡방': 'org', '일지': 'org', '공유폴더': 'folder', '안내서': 'guide', '업무분장': 'duty', '재고': 'stock', '양식': 'offi', '설비': 'eq', '작업허가': 'wp', '비상': 'em', '민원': 'cw' };
  var JNM = { '경비': '경비일지', '미화': '미화일지' };
  function vFAV() { try { return typeof FAV !== 'undefined' && FAV ? FAV : null; } catch (e) { return null; } }
  function vHR() { try { return typeof HR !== 'undefined' && HR ? HR : null; } catch (e) { return null; } }
  function vPUI() { try { return typeof PUI !== 'undefined' && PUI ? PUI : null; } catch (e) { return null; } }
  function vFV() { try { return typeof FV !== 'undefined' && FV ? FV : {}; } catch (e) { return {}; } }
  function pcatOf(pn) { try { return (PCAT.find(function (x) { return x[0].test(pn); }) || [0, '시설'])[1]; } catch (e) { return '시설'; } }
  function dlgAreas() { var h = vHR(); if (h && h.me && Array.isArray(h.me.areas)) return h.me.all ? [] : h.me.areas; var c = lsG(DLK); return c && Array.isArray(c.a) && Date.now() - (+c.t || 0) < 864e5 ? c.a : []; }

  function dlgPeek() {
    if (!TEAM || tour() || ssG('sl:dlgq')) return; var F = vFAV(); if (!F || F.admin) return; if (typeof run !== 'function') return;
    ssS('sl:dlgq', 1);
    try { run('hrMe', {}, function (h) { try { var a = h && h.me && Array.isArray(h.me.areas) ? h.me.areas : []; lsS(DLK, { a: a, t: Date.now() }); if (typeof hrDraw === 'function') hrDraw(h); try { SX().run(); } catch (e) {} } catch (e) {} }); } catch (e) {}
  }
  HM.dlgKeys = function () { if (!TEAM || tour()) return []; dlgPeek(); var o = {}; dlgAreas().forEach(function (a) { if (DLGO[a]) o[DLGO[a]] = 1; }); return Object.keys(o); };
  HM.tadmOk = function () {
    if (!TEAM) return false; if (tour()) return true;
    var F = vFAV(); if (!F) return false; if (F.admin) return true;
    dlgPeek(); return dlgAreas().length > 0;
  };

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
      h += '<div class="hm-gh">누구 화면으로 볼까요</div><div class="hm-chips" role="group" aria-label="누구 화면">' + [['', '소장'], ['관리', '관리팀장'], ['시설', '시설팀장'], ['경비', '경비팀장'], ['미화', '미화팀장']].map(function (x) { return '<button type="button" data-tv="' + x[0] + '" aria-pressed="' + (v === x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
        '<p class="hm-mu">팀장은 자기 팀 것만, 소장은 세 팀을 다 봐요.' + (v ? '' : ' 법정 기한 · 결재 · 업체는 소장의 관리자 홈에 있어요.') + '</p>' + (v ? '' : '<button type="button" class="hm-fa" data-ts="1"><span>소장 관리자 홈으로</span><i>›</i></button>');
    }


    var cwFreeT = vCW().filter(function (x) { return x.st === '접수'; }).length; if (!cwFreeT) try { var TD = W.__TH && W.__TH.data, seen = {}; ((TD && TD['in']) || []).concat((TD && TD.out) || []).concat(W.__TH && W.__TH.top ? [W.__TH.top] : []).forEach(function (it) { var j = it && it.job; if (j && j.kind === 'cw' && j.x && j.x.st === '접수' && !seen[j.x.no]) { seen[j.x.no] = 1; cwFreeT++; } }); } catch (e) {}

    var AREA = [[/주차|차량|소음|택배|출입|보안|cctv|순찰|방문객|도난|흡연/i, '경비'], [/청소|쓰레기|분리수거|악취|냄새|오물|낙엽|제설|소독|방역|벌레|해충/, '미화'], [/누수|배관|급수|배수|보일러|난방|전등|조명|형광등|전기|정전|콘센트|차단기|도어|자동문|클로저|승강기|엘리베이터|수도|변기|하수|막힘|방수|감지기|스프링클러|에어컨|냉방|환기|펌프/, '시설']];
    var area = function (t) { var e = AREA.filter(function (a) { return a[0].test(String(t || '')); })[0]; return e ? e[1] : ''; };
    var TCT = null; if (tour()) { TCT = { '시설': { approve: 0, cwMine: 0, cwArea: 0, cwFree: 0 }, '경비': { approve: 0, cwMine: 0, cwArea: 0, cwFree: 0, patrol: 1 }, '미화': { approve: 0, cwMine: 0, cwArea: 0, cwFree: 0 }, '관리': { approve: 0, cwMine: 0, cwArea: 0, cwFree: 0 } };
      var exCw = vCW().filter(function (x) { return x.st === '접수'; }); if (!exCw.length) try { var TD2 = W.__TH && W.__TH.data, seen2 = {}; ((TD2 && TD2['in']) || []).concat((TD2 && TD2.out) || []).concat(W.__TH && W.__TH.top ? [W.__TH.top] : []).forEach(function (it) { var j = it && it.job; if (j && j.kind === 'cw' && j.x && j.x.st === '접수' && !seen2[j.x.no]) { seen2[j.x.no] = 1; exCw.push(j.x); } }); } catch (e) {}
      var free0 = 0; exCw.forEach(function (x) { var a = area(x.t); if (a) TCT[a].cwArea++; else free0++; }); Object.keys(TCT).forEach(function (c) { TCT[c].cwFree = free0; }); }
    var hot = [], TC = TCT || TLC && TLC.cats || null, gF = function (id, d) { return function () { var f = favFn(id); if (f) f[2](); else if (d) d(); }; };

    var tnum = function (c) { var x = TC && TC[c]; if (!x) return null; var L = [['팀 결재 대기', +x.approve || 0, gF('approve')], ['팀이 맡은 민원', +x.cwMine || 0, gF('cw')], [c + ' 쪽 안 맡은 민원', +x.cwArea || 0, gF('cw')]]; if (c === '경비') L.push(['순찰 안 된 곳', +x.patrol || 0, function () { if (W.__SX && W.__SX.tl) W.__SX.tl('sh'); }]); return L.concat(S.all ? [] : [['안 맡은 민원 · 현장 전체', +x.cwFree || 0, gF('cw')]]); };
    var own = function (y) { return !/현장 전체/.test(y[0]) && y[3] !== '현장'; };
    if (TC) S.cats.forEach(function (c) { (tnum(c) || []).forEach(function (t) { if (t[1] > 0 && !hot.some(function (y) { return y[0] === t[0] && y[3] === c; })) hot.push([t[0], t[1], t[2], c]); }); });
    S.cats.forEach(function (c) { var U = P[c]; if (!U) return; try { U.st(k).forEach(function (t) { if (!S.all && !/비상/.test(t[0])) return; if (+t[1] > 0 && !hot.some(function (y) { return y[0] === t[0]; })) hot.push([t[0], +t[1], t[2], '현장']); }); } catch (e) {} });

    hot.sort(function (a, b) { return (/비상/.test(b[0]) - /비상/.test(a[0])) || (own(b) - own(a)) || b[1] - a[1]; });
    var lab = function (s) { return String(s || '').replace(/^[^\s가-힣A-Za-z0-9]+\s*/, ''); };
    var wide0 = hot.length && (/현장 전체/.test(hot[0][0]) || hot[0][3] === '현장');
    h += hot.length ? top({ t: lab(hot[0][0]).replace(/ · 현장 전체$/, '') + ' ' + hot[0][1] + '건', s: (wide0 ? (/민원/.test(hot[0][0]) ? '현장 전체 · 맡을 사람을 정해요' : '현장 전체') : /비상/.test(hot[0][0]) && !S.all ? '현장 비상' : hot[0][3] + ' 팀') + (hot.length > 1 ? ' · 그 밖에 ' + (hot.length - 1) + '가지' : ''), tg: tag(/비상/.test(hot[0][0]) ? '비상' : wide0 ? '현장' : TC || S.all ? hot[0][3] : '현장', /비상/.test(hot[0][0]) ? 'r' : 'a'), go: tGo(hot[0][2]) }) : top(null);
    var SITE = [];

    S.cats.forEach(function (c) {
      var U = P[c]; if (!U) return;
      var st = []; try { st = U.st(k).filter(function (t) { return t[1] !== undefined; }); } catch (e) {}
      h += '<div class="hm-gh">' + esc(c) + ' 팀</div>';

      var tn = tnum(c), em = st.filter(function (t) { return /비상/.test(t[0]) && +t[1] > 0; }), numB = function (t, hot) { var n = +t[1] || 0; return '<button type="button" class="' + (n ? (hot ? 'hot' : '') : 'z') + '" data-r="' + act(tGo(t[2])) + '"><b>' + n + '</b>' + esc(lab(t[0])) + '</button>'; };
      if (S.all) {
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
    return [m, today(), JSON.stringify(q), JSON.stringify(Object.keys(N).map(function (k) { return k + N[k].n; })), vLG().map(function (x) { return x.n + x.left; }).join(), vPM().length, vPD().length, vPD().map(function (x) { return x && x.wo || ''; }).join(), vSEA() ? vSEA().n + '/' + vSEA().items.length : '', vCW().map(function (x) { return x.st; }).join(), vCAL().length, (function () { try { return typeof W.__wxWarn === 'function' ? W.__wxWarn().map(function (x) { return x.d + x.k; }).join() : ''; } catch (e) { return ''; } })(), vMM().length, tour(), ssG('sl:hmseg'), ssG('sl:hmsga'), ssG('sl:hmsgh'), !!lsG(NK), String(lsG('sl:hmnwo')), ssG('sl:hmnw'), (lsG(RK) || []).slice(0, 4).join(), !!D.getElementById('cd-lawdocs'), Object.keys(vAFV()).length, vAF().join(), bands().map(function (x) { return x.t; }).join()].join('|');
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

    if (BOX.classList.contains('hide')) BOX.classList.remove('hide');
    Array.prototype.forEach.call(BOX.querySelectorAll('section.hide'), function (x) { x.classList.remove('hide'); });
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

    D.addEventListener('click', function () { setTimeout(tick, 0); setTimeout(tick, 160); }, true);
    var moOn = function () { var h = D.getElementById('p-home'); if (!h || h.__hmmo || typeof MutationObserver !== 'function') return; h.__hmmo = 1; new MutationObserver(function () { var b = D.getElementById('hm'); if (b && h.firstElementChild !== b && D.documentElement.classList.contains('hm-on')) h.insertBefore(b, h.firstChild); }).observe(h, { childList: true }); };
    setTimeout(moOn, 0); setTimeout(moOn, 1500);
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', tick); else setTimeout(tick, 0);
  }
})();

;







(function () {
  'use strict';
  var W = window, D = document;
  if (W.__MEAS) return;
  var NOTE = '법정 계측기 아님 · 참고용';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(t) { try { W.toast(t, 3500); } catch (e) {} }
  function fa() { try { return W.FacAndroid && typeof W.FacAndroid.sensors === 'function' ? W.FacAndroid : null; } catch (e) { return null; } }
  function faList() { var f = fa(); if (!f) return {}; try { return JSON.parse(f.sensors() || '{}') || {}; } catch (e) { return {}; } }
  function bleSt() { var f = fa(); try { return f && typeof f.bleState === 'function' ? String(f.bleState() || '') : ''; } catch (e) { return ''; } }
  var RUN = { stop: null, key: '' };
  function stopAll() { try { if (RUN.stop) RUN.stop(); } catch (e) {} RUN.stop = null; RUN.key = ''; }

  function can() {
    var a = faList(), inApp = !!W.FacAndroid;
    return {
      sound: !!(W.navigator.mediaDevices && W.navigator.mediaDevices.getUserMedia && (W.AudioContext || W.webkitAudioContext)),
      shake: 'DeviceMotionEvent' in W, level: 'DeviceOrientationEvent' in W,
      loc: !inApp && !!W.navigator.geolocation, locWhy: inApp ? '앱 안에서는 위치를 쓰지 않아요. 같은 주소를 크롬에서 열면 돼요.' : '',
      light: !!a.light, mag: !!a.mag, press: !!a.press, nfc: !!a.nfc || (!fa() && 'NDEFReader' in W), nfcOn: !!a.nfcOn || (!fa() && 'NDEFReader' in W), wnfc: !fa() && 'NDEFReader' in W, app: !!fa(),
      ble: bleSt() !== '', bleSt: bleSt()
    };
  }
  var ITEMS = [
    ['sound', '소리 크기', '마이크로 주변 소리의 크기를 비교해요(상대값 dBFS · 0에 가까울수록 큼)'],
    ['shake', '흔들림', '폰을 바닥·기계 위에 두면 흔들림 세기(m/s²)를 보여요'],
    ['level', '수평', '폰을 면 위에 두면 앞뒤·좌우 기울기(°)를 보여요'],
    ['loc', '위치', '지금 자리의 위도·경도와 오차(m)를 적어 둬요'],
    ['light', '밝기 (앱)', '조도 센서로 밝기(lx)를 보여요 — 센서가 화면 위쪽에 있어요'],
    ['mag', '자기장 (앱)', '자기장 세기(µT)를 보여요 — 전선·모터 가까이에서 바뀌어요'],
    ['press', '기압 (앱)', '기압(hPa)을 보여요'],
    ['nfc', 'NFC 스티커', '폰 뒷면을 대면 태그 번호·주소·순찰 코드를 읽어요. [스티커에 쓰기]로 순찰 QR과 같은 코드를 새 스티커에 넣어요'],
    ['ble', '온도·습도 (블루투스 · 앱)', '블루투스 표준 환경 센서(Environmental Sensing)를 10초 찾아 온도(°C)·습도(%)를 한 번 읽어요. 제조사 고유 방식 센서는 지원 안 함']
  ];
  function css() {
    if (D.getElementById('ms-css')) return;
    var c = D.createElement('style'); c.id = 'ms-css';
    c.textContent = '#ms-ov{position:fixed;inset:0;z-index:2147482000;background:var(--bg,#f6f7f9);color:var(--g-900,#111827);display:flex;flex-direction:column}' +
      '#ms-ov .ms-h{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--ln,#e5e7eb)}#ms-ov .ms-h b{flex:1;font-size:17px}' +
      '#ms-ov button{min-height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--ln,#d1d5db);background:var(--card,#fff);color:inherit;font:inherit;cursor:pointer;width:auto;margin:0}' +
      '#ms-ov .ms-b{flex:1;overflow:auto;padding:12px 14px calc(16px + env(safe-area-inset-bottom))}#ms-ov .ms-it{background:var(--card,#fff);border-radius:14px;padding:12px;margin:0 0 10px}' +
      '#ms-ov .ms-t{font-weight:700}#ms-ov .ms-d{font-size:13px;color:var(--mt,#56616D);margin:2px 0 8px}#ms-ov .ms-v{font-size:30px;font-weight:700;margin:6px 0;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}#ms-ov .ms-it[data-k="nfc"] .ms-v,#ms-ov .ms-it[data-k="loc"] .ms-v,#ms-ov .ms-it[data-k="ble"] .ms-v{font-size:18px}' +
      '#ms-ov .ms-n{font-size:12px;color:#B45309}#ms-ov .ms-row{display:flex;gap:8px;flex-wrap:wrap}#ms-ov .ms-why{font-size:13px;color:var(--mt,#56616D)}' +
      '#ms-ov .ms-lv{position:relative;width:180px;height:180px;border-radius:50%;border:2px solid var(--ln,#d1d5db);margin:8px auto}#ms-ov .ms-lv i{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:var(--pri,#0F766E)}' +
      '@media (prefers-color-scheme:dark){#ms-ov{background:#0f141c;color:#e5e7eb}#ms-ov .ms-it,#ms-ov button{background:#161b26;color:#e5e7eb}}';
    D.head.appendChild(c);
  }
  function close() { stopAll(); var o = D.getElementById('ms-ov'); if (o) o.remove(); W.removeEventListener('keydown', key); D.documentElement.style.overflow = ''; }
  function key(e) { if (e.key === 'Escape') close(); }
  function open() {
    close(); css();
    var C = can(), h = '<div class="ms-h"><button type="button" data-x="1">닫기</button><b>현장 측정</b></div><div class="ms-b"><div class="ms-why" style="margin:0 0 10px">' + esc(NOTE) + '이에요. 비교·기록용으로 써 주세요. 값은 저장하지 않고 [복사]로 메모에 붙여요.</div>';
    ITEMS.forEach(function (x) {
      var k = x[0], ok = C[k], why = '';
      if (!ok) {
        if (k === 'loc' && C.locWhy) why = C.locWhy;
        else if (/^(light|mag|press|nfc|ble)$/.test(k)) { if (C.app) return; why = ''; }
        else why = '이 브라우저에서는 쓸 수 없어요.';
        if (!why) return;
      }
      if (k === 'nfc' && ok && !C.nfcOn) why = '폰 설정에서 NFC 를 켜 주세요.';
      if (k === 'ble' && ok) { if (C.bleSt === 'none') return; if (C.bleSt === 'old') why = '안드로이드 12 이상에서 돼요(11 이하는 위치 권한이 필요해서 넣지 않았어요).'; else if (C.bleSt === 'off') why = '폰 설정에서 블루투스를 켜 주세요.'; }
      h += '<div class="ms-it" data-k="' + k + '"><div class="ms-t">' + esc(x[1]) + '</div><div class="ms-d">' + esc(x[2]) + '</div>' +
        (why ? '<div class="ms-why">' + esc(why) + '</div>' : '<div class="ms-v" aria-live="polite">—</div>' + (k === 'level' ? '<div class="ms-lv" aria-hidden="true"><i></i></div>' : '') + '<div class="ms-n">' + esc(NOTE) + '</div><div class="ms-row" style="margin-top:8px"><button type="button" data-go="' + k + '">' + (k === 'nfc' ? '읽기' : '재기 시작') + '</button>' + (k === 'nfc' ? '<button type="button" data-nw="1">스티커에 쓰기</button>' : '') + '<button type="button" data-cp="' + k + '">복사</button></div>') + '</div>';
    });
    if (!C.app) h += '<div class="ms-why">밝기 · 자기장 · 기압 · ' + (C.wnfc ? '' : 'NFC 스티커 · ') + '블루투스 온도·습도는 안드로이드 앱에서 돼요(센서가 있는 폰만). 아이폰은 안 돼요.</div>';
    h += '</div>';
    var o = D.createElement('div'); o.id = 'ms-ov'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', '현장 측정'); o.innerHTML = h;
    o.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('button'); if (!t) return;
      if (t.hasAttribute('data-x')) { close(); return; }
      if (t.hasAttribute('data-nw')) { nfcWrite(); return; }
      if (t.hasAttribute('data-qg')) { var q = t.getAttribute('data-qg'); close(); try { W.qrGo(q); } catch (e3) {} return; }
      if (t.hasAttribute('data-cp')) { var it = t.closest('.ms-it'), v = it && it.querySelector('.ms-v'), s = it ? it.querySelector('.ms-t').textContent + ' ' + (v ? v.textContent : '') + ' (' + NOTE + ')' : ''; try { W.navigator.clipboard.writeText(s).then(function () { toast('복사했어요'); }, function () { toast(s); }); } catch (e2) { toast(s); } return; }
      var k = t.getAttribute('data-go'); if (!k) return;
      if (RUN.key === k) { stopAll(); paint(); return; }
      go(k);
    });
    D.body.appendChild(o); W.addEventListener('keydown', key); D.documentElement.style.overflow = 'hidden';
  }
  function box(k) { return D.querySelector('#ms-ov .ms-it[data-k="' + k + '"]'); }
  function show(k, s) { var b = box(k), v = b && b.querySelector('.ms-v'); if (v) v.textContent = s; }
  function paint() { [].forEach.call(D.querySelectorAll('#ms-ov [data-go]'), function (b) { var g = b.getAttribute('data-go'); b.textContent = g === RUN.key ? '멈추기' : (g === 'nfc' ? '읽기' : '재기 시작'); }); }

  function nfcShow(o) {
    o = o || {}; var u = Array.isArray(o.uri) ? o.uri : [], tx = Array.isArray(o.txt) ? o.txt : [], fac = tx.filter(function (x) { return /^FAC:[A-Za-z0-9]{1,12}$/.test(x); })[0];
    show('nfc', (fac ? '순찰 코드 ' + fac.slice(4) : (u.concat(tx).length ? u.concat(tx).join(' · ') : '주소 없음')) + ' · 태그 ' + String(o.id || ''));
    var b = box('nfc'), old = b && b.querySelector('[data-qg]'); if (old) old.remove();
    if (fac && b && typeof W.qrGo === 'function') { var bt = D.createElement('button'); bt.type = 'button'; bt.setAttribute('data-qg', fac); bt.textContent = '순찰 체크'; b.querySelector('.ms-row').appendChild(bt); }
  }
  function nfcWrite() {
    var ask = typeof W.uiP === 'function' ? W.uiP('스티커에 넣을 순찰 QR 코드 (QR 목록의 코드, 예: Q0001)') : Promise.resolve(W.prompt('스티커에 넣을 순찰 QR 코드 (QR 목록의 코드, 예: Q0001)'));
    Promise.resolve(ask).then(function (c) {
      c = String(c || '').trim().replace(/^FAC:/i, ''); if (!c) return;
      if (!/^[A-Za-z0-9]{1,12}$/.test(c)) { toast('코드는 영문·숫자 12자까지예요.'); return; }
      var t = 'FAC:' + c, F = fa(); stopAll(); paint();
      if (F && typeof F.nfcWrite === 'function') {
        W.__faNfc = function (o) { if (o && o.w) { RUN.key = ''; paint(); show('nfc', o.ok ? '썼어요 · ' + c + ' · 태그 ' + String(o.id || '') : '쓰지 못했어요(잠긴 스티커이거나 자리가 모자라요)'); toast(o.ok ? '스티커에 썼어요' : '쓰지 못했어요'); RUN.stop = null; try { F.nfcStop(); } catch (e) {} } else nfcShow(o); };
        if (!F.nfcWrite(t)) { toast('NFC 를 켜 주세요.'); return; }
        RUN.key = 'nfc'; paint(); show('nfc', '새 스티커에 폰 뒷면을 대 주세요 (' + c + ' 쓰기)'); RUN.stop = function () { try { F.nfcStop(); } catch (e) {} };
        return;
      }
      if ('NDEFReader' in W) {
        show('nfc', '새 스티커에 폰 뒷면을 대 주세요 (' + c + ' 쓰기)');
        new W.NDEFReader().write(t).then(function () { show('nfc', '썼어요 · ' + c); toast('스티커에 썼어요'); }, function () { show('nfc', '쓰지 못했어요(NFC 허용·켜기를 봐 주세요)'); toast('쓰지 못했어요'); });
      }
    });
  }
  function f1(n, d) { return (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  function askMotion(Ev) { try { if (Ev && typeof Ev.requestPermission === 'function') return Ev.requestPermission(); } catch (e) {} return Promise.resolve('granted'); }
  function go(k) {
    stopAll(); RUN.key = k; paint();
    if (k === 'sound') {
      W.navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
        if (RUN.key !== 'sound') { st.getTracks().forEach(function (t) { t.stop(); }); return; }
        var AC = W.AudioContext || W.webkitAudioContext, ac = new AC(), src = ac.createMediaStreamSource(st), an = ac.createAnalyser(); an.fftSize = 2048; src.connect(an);
        var buf = new Float32Array(an.fftSize), peak = -Infinity, tm = setInterval(function () { an.getFloatTimeDomainData(buf); var s = 0; for (var i = 0; i < buf.length; i++) s += buf[i] * buf[i]; var db = 20 * Math.log10(Math.sqrt(s / buf.length) || 1e-9); if (db > peak) peak = db; show('sound', f1(db, 1) + ' dBFS · 가장 큼 ' + f1(peak, 1)); }, 250);
        RUN.stop = function () { clearInterval(tm); try { st.getTracks().forEach(function (t) { t.stop(); }); ac.close(); } catch (e) {} };
      }, function () { RUN.key = ''; paint(); show('sound', '—'); toast('마이크를 쓸 수 없어요. 브라우저에서 마이크를 허용해 주세요.'); });
      return;
    }
    if (k === 'shake') {
      askMotion(W.DeviceMotionEvent).then(function (p) {
        if (p !== 'granted') { RUN.key = ''; paint(); toast('움직임 센서를 허용해 주세요.'); return; }
        var prev = null, mx = 0, f = function (e) { var a = e.accelerationIncludingGravity; if (!a || a.x == null) return; if (prev) { var d = Math.sqrt(Math.pow(a.x - prev.x, 2) + Math.pow(a.y - prev.y, 2) + Math.pow(a.z - prev.z, 2)); if (d > mx) mx = d; show('shake', f1(d, 2) + ' m/s² · 가장 큼 ' + f1(mx, 2)); } prev = { x: a.x, y: a.y, z: a.z }; };
        W.addEventListener('devicemotion', f); RUN.stop = function () { W.removeEventListener('devicemotion', f); };
      }, function () { RUN.key = ''; paint(); toast('움직임 센서를 쓸 수 없어요.'); });
      return;
    }
    if (k === 'level') {
      askMotion(W.DeviceOrientationEvent).then(function (p) {
        if (p !== 'granted') { RUN.key = ''; paint(); toast('움직임 센서를 허용해 주세요.'); return; }
        var f = function (e) { if (e.beta == null || e.gamma == null) return; show('level', '앞뒤 ' + f1(e.beta, 1) + '° · 좌우 ' + f1(e.gamma, 1) + '°'); var i = box('level') && box('level').querySelector('.ms-lv i'); if (i) { var x = Math.max(-1, Math.min(1, e.gamma / 20)), y = Math.max(-1, Math.min(1, e.beta / 20)); i.style.transform = 'translate(' + (x * 70) + 'px,' + (y * 70) + 'px)'; } };
        W.addEventListener('deviceorientation', f); RUN.stop = function () { W.removeEventListener('deviceorientation', f); };
      }, function () { RUN.key = ''; paint(); toast('움직임 센서를 쓸 수 없어요.'); });
      return;
    }
    if (k === 'loc') {
      show('loc', '찾는 중…');
      W.navigator.geolocation.getCurrentPosition(function (p) { show('loc', f1(p.coords.latitude, 6) + ', ' + f1(p.coords.longitude, 6) + ' · 오차 ' + Math.round(p.coords.accuracy) + 'm'); RUN.key = ''; paint(); },
        function () { show('loc', '—'); RUN.key = ''; paint(); toast('위치를 쓸 수 없어요. 브라우저에서 위치를 허용해 주세요.'); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
      return;
    }
    if (k === 'nfc' && !fa() && 'NDEFReader' in W) {
      var rd = new W.NDEFReader(), ac = W.AbortController ? new W.AbortController() : null, td = function (r) { try { return new W.TextDecoder(r.encoding || 'utf-8').decode(r.data); } catch (e) { return ''; } };
      rd.onreading = function (e) { var uri = [], txt = []; ((e.message && e.message.records) || []).forEach(function (r) { if (r.recordType === 'url' || r.recordType === 'absolute-url') uri.push(td(r).slice(0, 500)); else if (r.recordType === 'text') txt.push(td(r).slice(0, 500)); }); nfcShow({ id: String(e.serialNumber || '').replace(/:/g, '').toUpperCase(), uri: uri, txt: txt }); };
      rd.scan(ac ? { signal: ac.signal } : undefined).then(function () { show('nfc', '스티커에 폰 뒷면을 대 주세요'); }, function () { RUN.key = ''; paint(); toast('NFC 를 쓸 수 없어요. NFC 를 켜고 허용해 주세요.'); });
      RUN.stop = function () { try { if (ac) ac.abort(); } catch (e) {} };
      return;
    }
    var F = fa(); if (!F) { RUN.key = ''; paint(); return; }
    if (k === 'nfc') {
      W.__faNfc = nfcShow;
      if (!F.nfcStart()) { RUN.key = ''; paint(); toast('NFC 를 켜 주세요.'); return; }
      show('nfc', '스티커에 폰 뒷면을 대 주세요');
      RUN.stop = function () { try { F.nfcStop(); } catch (e) {} };
      return;
    }
    if (k === 'ble') {
      if (typeof F.bleStart !== 'function') { RUN.key = ''; paint(); return; }
      var found = [], bad = 0, draw = function (tail) { show('ble', (found.length ? found.join(' · ') : (tail || '찾는 중…')) + (bad ? ' · 표준 아닌 기기 ' + bad + '대(지원 안 함)' : '')); };
      W.__faBle = function (o) {
        o = o || {};
        if (o.e) { RUN.key = ''; paint(); show('ble', '—'); toast(o.e === 'perm' ? '근처 기기 권한을 허용해 주세요.' : '블루투스로 찾지 못했어요. 블루투스를 켜 주세요.'); return; }
        if (o.s === 'scan') { draw('찾는 중… (10초)'); return; }
        if (o.s === 'done') { RUN.key = ''; paint(); draw(found.length || bad ? '' : '표준 환경 센서를 못 찾았어요'); return; }
        if (o.std === false) { bad++; draw(); return; }
        var t = typeof o.t === 'number' ? f1(o.t, 1) + '°C' : '', hh = typeof o.h === 'number' ? f1(o.h, 0) + '%' : '';
        found.push(String(o.n || '이름 없음').slice(0, 20) + ' ' + ([t, hh].filter(Boolean).join(' ') || '값 모름'));
        draw();
      };
      if (!F.bleStart()) { RUN.key = ''; paint(); toast('블루투스를 켜 주세요.'); return; }
      draw('찾는 중… (10초)');
      RUN.stop = function () { try { F.bleStop(); } catch (e) {} };
      return;
    }
    var unit = { light: ' lx', mag: ' µT', press: ' hPa' }[k], dig = { light: 0, mag: 1, press: 1 }[k];
    W.__faSensor = function (o) { if (o && o.k === k) show(k, f1(+o.v || 0, dig) + unit); };
    if (!F.sensorStart(k)) { RUN.key = ''; paint(); toast('이 폰에는 그 센서가 없어요.'); return; }
    RUN.stop = function () { try { F.sensorStop(); } catch (e) {} };
  }
  W.__MEAS = { open: open, close: close, can: can };
})();
