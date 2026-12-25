/* 시설ERP 바깥 화면 실행기 (rt.js) — build_pages.js 가 버전·파일 목록을 채움
 *  · 연결 정보(주소 u · 열쇠 k · 화면 m)는 이 기기 localStorage 에만 둠. 열쇠는 연결한 서버 주소로만 보냄, 기록하지 않음
 *  · google.script.run 을 fetch 로 흉내 (client_fast.js 가 그대로 감싸서 묶음·캐시·보관함을 씀)
 *  · 첫 자료(boot)는 폰에 저장했다가 다음엔 바로 그리고, 오래되면 뒤에서 새로 받음
 */
(function () {
  'use strict';
  var V = 'cc8f7e23a9', FILES = {"admin":{"css":"admin.css?v=2df9e50ae4","ui":["admin.ui.js?v=5ad33f1070","admin.ui.m.js?v=383c0feb7c"],"js":["admin.js?v=1f1ea33ea5","admin.m.js?v=5f26ad7386"]},"team":{"css":"team.css?v=d9196b504a","ui":["team.ui.js?v=33891c4321","team.ui.m.js?v=2d25b671ca"],"js":["team.js?v=08c8dc807f","team.m.js?v=827f24c66e"]},"start":"start.js?v=ce1805e080","vendor":"vendor.js?v=7d2d4cb9a2","fc":"fc.js?v=ca642d05a8","wt":"wt.js?v=cd3c7bfe7b","jq":"jq.js?v=4b0145676e","sx":"sx.js?v=da6e37d8f5","sub":"sub.js?v=56abca0cfc","cd":"cd.js?v=9b24833be9","lc":"lc.js?v=ec9ae6c132","look":"look.js?v=c323a7e19b"}, DEV = false, EXEC_HOSTS = [];
  var W = window, D = document, CK = 'sl:conn', NK = 'sl:nav', BOOT_AGE = 15 * 60 * 1000;
  // v12.53 체험(둘러보기): 예시 현장을 이 기기 메모리에서 돌림 (체험 워커 + 같은 엔진). 계정·인터넷 없이, 새로 고침하면 처음 자료로
  var DK = 'sl:demo', DEMO_U = 'https://demo.invalid/exec';
  function demoOn() { return !!(FILES.demo && ssg(DK)); }
  // 운영판 둘러보기: look.js 가 빌드 때 떠 둔 예시 응답만 돌려줌(엔진 없음). 체험 엔진이 있는 개발판은 예전 체험 그대로
  var LKK = 'sl:look';
  function lookOn() { return !!(FILES.look && !FILES.demo && ssg(LKK)); }
  function fakeU(u) { return u === DEMO_U || !!(W.__TRP && u === W.__TRP.u); }
  function lsg(k) { try { var v = W.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lss(k, v) { try { W.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ssg(k) { try { var v = W.sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function sss(k, v) { try { if (v == null) W.sessionStorage.removeItem(k); else W.sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function h32(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function okKey(k) { return /^[A-Za-z0-9_-]{6,64}$/.test(String(k || '')); }
  // 허용 주소: 구글 서버 웹앱(/exec), https 의 다른 /exec (기업판 서버), 개발용 http://127.0.0.1·localhost
  function normU(u) {
    u = String(u || '').trim(); if (!u) return '';
    if (u === DEMO_U) return demoOn() ? DEMO_U : '';
    if (/^AKfy[\w-]{20,}$/.test(u)) return 'https://script.google.com/macros/s/' + u + '/exec';
    var x; try { x = new URL(u); } catch (e) { return ''; }
    if (!/\/exec$/.test(x.pathname) || x.username || x.password || x.port) { if (!(DEV && x.port)) return ''; }
    // v12.50 운영판: 구글 서버 웹앱 주소만 (script.google.com/macros/s/<id>/exec, 회사 계정 /a/macros/<도메인>/s/<id>/exec)
    if (x.protocol === 'https:' && x.hostname === 'script.google.com' && /^\/(a\/macros\/[\w.\-]+|macros)\/s\/[\w-]{20,}\/exec$/.test(x.pathname)) return x.origin + x.pathname;
    if (x.protocol === 'https:' && EXEC_HOSTS.indexOf(x.hostname) >= 0) return x.origin + x.pathname;   // 기업판 서버(빌드 때 정한 주소만)
    if (DEV && x.protocol === 'http:' && /^(127\.0\.0\.1|localhost)$/.test(x.hostname)) return x.origin + x.pathname;   // 개발판만
    return '';
  }
  function depId(u) { var m = /\/s\/([\w-]{20,})\/exec$/.exec(String(u || '')); return m ? m[1] : ''; }
  // v12.54 점검업체 링크(m=vendor): 이 탭 세션에만 둠 → 이 기기에 저장된 내 현장 연결(관리·직원)을 바꾸지 않음
  var VK = 'sl:vend';
  function okVKey(k) { return /^v[0-9a-f]{32}$/.test(String(k || '')); }
  function conn() {
    var tp = W.__TRP && W.__TRP.conn(); if (tp) return tp;   // 운영판 둘러보기(look.js)
    var cd = W.__CDP && W.__CDP.conn(); if (cd) return cd;   // P2 새 통로 모드(새 구조 화면, 개발판)
    var lc = W.__LCP && W.__LCP.conn(); if (lc) return lc;   // v12.61 폰 안 모드(lc.js) — 체험·업체 화면 중에는 null
    if (demoOn()) { var d = ssg(DK); return d && okKey(d.k) ? { u: DEMO_U, k: d.k, m: d.m === 'admin' ? 'admin' : d.m === 'vendor' ? 'vendor' : 'team', v: '' } : null; }
    var vd = ssg(VK); if (vd && okVKey(vd.k) && normU(vd.u) === vd.u) return { u: vd.u, k: vd.k, m: 'vendor', v: '' };
    var c = lsg(CK); return c && c.u && okKey(c.k) && normU(c.u) === c.u ? c : null;
  }
  function setConn(c) { if (W.__TRP && c.u === W.__TRP.u) return;   // 둘러보기 예시는 연결로 저장하지 않음
    if (W.__CDP && c.u === W.__CDP.u) { if (W.__CDP.view) W.__CDP.view(c); return; }   // (W5) 새 통로 모드: 관리 화면 ⇄ 팀 화면 바꾸기는 새 구조 화면이 기억(이 탭 동안). 예전 연결(sl:conn)·앱 백업에 새 통로 주소를 쓰지 않음
    if (c.u === DEMO_U) { sss(DK, { m: c.m === 'admin' ? 'admin' : c.m === 'vendor' ? 'vendor' : 'team', k: c.k }); return; } if (c.m === 'vendor') { sss(VK, { u: c.u, k: c.k }); return; } lss(CK, { u: c.u, k: c.k, m: c.m === 'team' ? 'team' : 'admin', v: c.v === 'desk' ? 'desk' : '' }); aSave({ u: c.u, k: c.k, m: c.m === 'team' ? 'team' : 'admin' }); }
  // v12.60 안드로이드 앱: 연결 정보를 앱의 한 파일에도 적어 둠(안드로이드 백업 → 새 폰 복원). 앱 빌드 스위치가 꺼져 있으면 앱이 무시함
  function aSave(o) { try { if (W.FacAndroid && W.FacAndroid.saveConn) W.FacAndroid.saveConn(o ? JSON.stringify(o) : ''); } catch (e) {} }
  function aLoad() { try { var t = W.FacAndroid && W.FacAndroid.loadConn && W.FacAndroid.loadConn(); var o = t ? JSON.parse(t) : null; return o && normU(o.u) === o.u && o.u !== DEMO_U && okKey(o.k) ? { u: o.u, k: o.k, m: o.m === 'team' ? 'team' : 'admin', v: '' } : null; } catch (e) { return null; } }
  function vendOn() { return !!ssg(VK) || ((ssg(DK) || {}).m === 'vendor'); }
  function bget(k) { return demoOn() || vendOn() || lookOn() ? ssg(k) : lsg(k); }
  function bset(k, v) { if (demoOn() || vendOn() || lookOn()) sss(k, v); else lss(k, v); }
  var RTV = (function () { try { var m = /[?&]v=([\w-]+)/.exec((D.currentScript && D.currentScript.src) || ''); return m ? m[1] : ''; } catch (e) { return ''; } })();   // 화면 판이 바뀌면 폰에 저장한 첫 자료(광고 글 등)를 다시 받음
  function bootKey(c, stay) { return 'sl:boot:' + h32(c.u + '|' + c.m + '|' + c.k + '|' + (c.v || '') + '|' + (stay ? 's' : '') + '|' + RTV); }

  // ----- 서버 호출 -----
  var NETERR = 'NetworkError: Connection failure due to HTTP 0';   // google.script.run 이 내던 것과 같은 글 (client_fast 의 보관함이 알아봄)
  // 앱 안(appassets…)에서 열렸으면 다른 사람에게 보낼 링크는 공개 셸 주소로 (빌드 때 SISULERP_SHELL_URL). 없으면 서버 기본(웹앱 주소)
  var PUB = 'https://aisc.company/', INAPP = location.hostname === 'appassets.androidplatform.net', LEG = ["https://neyounge.github.io/sisulerp/"];
  // v12.54 예전 주소(github.io)에서 열리면: 받은 링크는 그대로, 아니면 이 기기에 저장된 연결을 새 주소로 넘기고(주소 뒤 #, 서버로 안 감) 여기 저장한 것은 지움.
  //  같은 github.io 의 다른 저장소 자료는 건드리지 않음(sl:·ux: 로 시작하는 것만 지움)
  function legacyHop() {
    try {
      if (INAPP || !PUB || lsg('sl:lc') || LEG.indexOf(location.origin + location.pathname.replace(/[^\/]*$/, '')) < 0) return false;
      var h = location.hash || '', c = lsg(CK), q = '';
      if (h.length > 2) q = h;
      else if (c && c.u && okKey(c.k) && normU(c.u) === c.u) q = '#u=' + encodeURIComponent(c.u) + '&k=' + c.k + (c.m === 'team' ? '&m=team' : '') + (c.v ? '&v=' + c.v : '') + '&moved=1';
      var ks = []; for (var i = 0; i < W.localStorage.length; i++) ks.push(W.localStorage.key(i)); ks.forEach(function (k) { if (/^(sl|ux):/.test(k)) W.localStorage.removeItem(k); });
      try { W.sessionStorage.clear(); } catch (e) {}
      try { if (W.caches) caches.keys().then(function (x) { x.forEach(function (k) { if (/^sisul-/.test(k)) caches.delete(k); }); }); } catch (e) {}
      location.replace(PUB + q); return true;
    } catch (e) { return false; }
  }
  function base() { return INAPP ? PUB : location.origin + location.pathname; }
  // 체험 워커: 같은 요청(JSON)을 메모리 엔진에 넘김. 15초 안에 답이 없으면 실패로 (화면이 다시 시도 안내)
  var DW = null, DQ = {}, DN = 0, DINIT = null;
  function dmsg(m) { return new Promise(function (ok, bad) { m.id = ++DN; var t = setTimeout(function () { delete DQ[m.id]; bad(new Error('체험 화면이 늦어요. 다시 시도해 주세요')); }, 15000); DQ[m.id] = function (d) { clearTimeout(t); if (d.ok) ok(d); else bad(new Error('체험 화면을 준비하지 못했어요')); }; DW.postMessage(m); }); }
  // v12.54 처음 받을 때 얼마나 받았는지 보여 줌 (받은 파일은 서비스 워커·브라우저 캐시에 남아 워커가 다시 받지 않음)
  function demoFetch(onp) {
    if (!onp || !W.fetch) return Promise.resolve();
    return fetch(FILES.demo.e).then(function (r) {
      if (!r.ok || !r.body || !r.body.getReader) return r.text();
      var rd = r.body.getReader(), got = 0, N = FILES.demo.n || 0;
      var pump = function () { return rd.read().then(function (x) { if (x.done) return; got += x.value.length; if (N) onp(Math.min(1, got / N)); return pump(); }); };
      return pump();
    }).catch(function () {});
  }
  function demoInit(onp) {
    if (DINIT) return DINIT;
    if (onp) { DINIT = demoFetch(onp).then(function () { onp(1, 1); DINIT = null; return demoInit(); }); return DINIT; }
    try { DW = new Worker(FILES.demo.w); } catch (e) { return (DINIT = Promise.reject(new Error('이 브라우저에서는 체험 화면을 열 수 없어요'))); }
    DW.onmessage = function (e) { var d = e.data || {}, f = DQ[d.id]; if (f) { delete DQ[d.id]; f(d); } };
    var snap = ssg('sl:dfs'); sss('sl:dfs', null); SNAP = snap;
    DINIT = dmsg({ op: 'init', engine: FILES.demo.e, snap: snap }).then(function (d) { return d.r; });
    return DINIT;
  }
  // 역할을 바꿀 때만 지금 메모리 자료를 이 탭 세션에 잠깐 맡김 (다음 워커가 받아 쓰고 지움). 너무 크면 처음 예시로
  var SNAP = null;
  function demoKeep() { return demoInit().then(function () { return dmsg({ op: 'dump' }); }).then(function (d) { try { W.sessionStorage.setItem('sl:dfs', JSON.stringify(d.r)); } catch (e) {} }, function () {}); }
  function demoPost(body) {
    return demoInit().then(function () { return dmsg({ op: 'post', engine: FILES.demo.e, body: body }); }).then(function (d) {
      var j = null; try { j = JSON.parse(d.text); } catch (e) {} if (!j || typeof j !== 'object') throw new Error('체험 화면 응답을 읽지 못했어요'); return j;
    });
  }
  function post(u, body) {
    try { if (body && typeof body === 'object' && !body.pb && base()) body.pb = base(); } catch (e) {}   // v12.50 서버가 링크를 이 바깥 화면 모양으로 만들도록
    if (u === DEMO_U) return demoPost(body);
    if (W.__TRP && u === W.__TRP.u) return W.__TRP.post(body);
    if (W.__CDP && u === W.__CDP.u) return W.__CDP.post(body);
    if (W.__LCP && u === W.__LCP.u) return W.__LCP.post(body);
    return fetch(u, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = null; try { j = JSON.parse(t); } catch (e) {}
          if (!j || typeof j !== 'object') throw new Error(r.ok ? '서버 응답을 읽지 못했어요. 잠시 뒤 다시 시도해 주세요' : '서버 오류 (HTTP ' + r.status + ')');
          return j;
        });
      }, function () { throw new Error(NETERR); });
  }
  function api(fn, args) {
    var c = conn(); if (!c) return Promise.reject(new Error('연결 정보가 없어요'));
    return post(c.u, { kind: 'api', fn: fn, args: args }).then(function (j) { if (j.ok) return j.r; var e = new Error(String(j.error || '오류')); throw e; });
  }
  // (12/19 [실] 26·12) 서버를 부르는 단추는 누르는 즉시 잠그고 '저장 중…' — 한 곳(서버 부름 흉내)에서 공통으로. 두 번 눌림을 막음
  //  누른 지 0.8초 안에 시작한 서버 부름만 그 단추에 묶음 · 탭·아래 메뉴 단추는 빼고 · 답이 오면(실패도) 되돌림 · 25초 넘으면 되돌림
  //  단추가 창과 함께 사라졌으면(날짜 창 [확인] 등) 0.4초 뒤 화면 아래에 작은 '저장 중…' 띠
  var BZ = { b: null, t: 0, n: 0 }, BZRD = /(List|Load|Get|Mine|Info|Find|Search|Read|Hist|Peek|Pull|Boot|Poll|Ping|Ask|View)$|^(get|list|load|read|find|init|boot|feat|hist|ask|search)/;
  //  (12/19 [실] 51) 읽기인데 이름이 위 꼴에 안 맞던 것(민원 [처리 기록]이 부르는 이전 조치 찾기 등) — '저장 중…'으로 보이지 않게 읽기로 셈
  //  (12/19 서브 계정 · 서16 68) 달력 묶음 열기(관리 appApi 'mcal' · 팀 teamApi 'cfgMcal')도 읽기 — '저장 중…'으로 뜨던 것. 저장(mcalSave·cfgMcalSave)은 그대로 저장
  //  (12/19 [실] 12차 73) 설정 톱니(관리 화면 설정을 열 때 부르는 'ctrl'·'team')도 읽기 — 둘 다 값만 돌려줌(설정을 바꾸는 setMod·setCfg 등은 다른 이름).
  //   이름 전체가 같을 때만(쓰기는 그대로 '저장 중…')
  var BZRD2 = /^(?:dat(?:CwPrev|Lv|Ai|AiModels|List|Dong|Terms|Store|Saved|Quota|Use|UseStats|Fee|FeeTrend|Card|Guide|Find|FindOf|FireOf|Vacant|UnitHist|Brief|Folder)|mcal|cfgMcal|ctrl|team)$/;
  function bzRead(fn) { fn = String(fn || ''); return fn === '@open' || BZRD.test(fn) || BZRD2.test(fn); }
  //  (12/19 [실] 51) 닫기·취소 단추(창을 닫는 단추)는 묶지 않음 — 닫은 뒤 뒤에서 목록을 다시 받는 부름에 '저장 중…' 띠가 뜨지 않게
  function bzShut(b) { var t = String(b.textContent || '').replace(/\s+/g, ''), l = String(b.getAttribute('aria-label') || '') + ' ' + String(b.getAttribute('title') || ''); return /^(×|✕|✖|x|X|닫기|취소)$/.test(t) || /닫기/.test(l); }
  function bzOk(b) { if (!b || b.disabled || b.hasAttribute('data-nobusy') || /^t-/.test(b.id || '') || bzShut(b)) return false; try { if (b.closest('nav,[role=tablist],#tabs,#ui3-nav,.bnav')) return false; } catch (e) {} return true; }
  //  (12/19 [실] 51) 묶을 단추가 아닌 누름(탭·아래 메뉴·닫기·단추 아닌 곳)은 시각도 남기지 않음 — 탭을 옮긴 뒤 화면을 불러오는 부름에 '저장 중…' 띠가 뜨던 것
  function bzClick(e) { var b = null; try { b = e.target && e.target.closest ? e.target.closest('button') : null; } catch (x) {} BZ.b = bzOk(b) ? b : null; BZ.t = BZ.b ? Date.now() : 0; }
  //  (12/20 [실] 17차 95) 서류를 만드는 부름(일지 [출력]의 달 고르기 뒤 'hrjnPrint' 등 — 이름이 Print 로 끝남)은 '만드는 중…' · 20초쯤 걸려 60초까지 둠
  var BZMK = /Print$/;
  function bzWord(fn) { fn = String(fn || ''); return bzRead(fn) ? '불러오는 중…' : BZMK.test(fn) ? '만드는 중…' : /send|talk|post|mail/i.test(fn) ? '보내는 중…' : '저장 중…'; }
  //  (12/20 [실] 17차 94) 화면을 여는 단추(팀 화면 머리줄 톱니 등)는 그 뒤 부름이 쓰기 이름이어도 '저장 중…'을 붙이지 않음 — 읽기처럼 셈, 글자 없는 그림 단추는 글을 바꾸지 않음(잠금만)
  function bzOpen(b) { if (!b) return false; var t = String(b.textContent || '').replace(/\s+/g, ''), l = String(b.getAttribute('aria-label') || '') + ' ' + String(b.getAttribute('title') || ''); return b.id === 'cd-gear' || (!t && /설정|열기|보기|메뉴/.test(l)) || /^(⚙️?|설정|열기|보기|더보기|자세히)$/.test(t); }
  //  (12/19 [실] 53) 같은 줄(같은 부모)의 다른 단추도 저장이 끝날 때까지 잠금 — 필수 서류 한 줄이 '저장 중…'일 때 [했어요]·[올리기]가 눌리던 것. 단추 4개 넘는 묶음(도구 줄 등)은 건드리지 않음 · 읽기는 잠그지 않음
  function bzSibs(b) { var p = b.parentElement; if (!p) return []; var a = [].filter.call(p.children, function (x) { return x !== b && x.tagName === 'BUTTON'; }); return a.length && a.length <= 3 ? a.filter(function (x) { return x.__bzs ? true : !x.disabled && bzOk(x); }) : []; }
  function bzPill() {
    var p = D.getElementById('bz-pill');
    if (!BZ.n) { if (p) p.remove(); return; }
    if (p || !D.body) return; p = D.createElement('div'); p.id = 'bz-pill'; p.setAttribute('role', 'status'); p.textContent = BZ.w || '저장 중…';
    p.style.cssText = 'position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483000;background:rgba(30,30,30,.86);color:#fff;font-size:13px;padding:7px 14px;border-radius:999px;pointer-events:none';
    D.body.appendChild(p);
  }
  //  (12/19 [실] 60) 엔진의 '불러오는 중' 표시(.ui-bb)는 단추 글자를 투명하게 하고 흰 돌림표를 얹음 — 이 잠금이 글자('불러오는 중…')를 넣은 단추에서는 글자를 보이고 돌림표를 끔(밝은 단추에서 4초쯤 빈 단추로 보이던 것)
  function bzCss() { if (D.getElementById('bz-css') || !D.head) return; var st = D.createElement('style'); st.id = 'bz-css'; st.textContent = 'button.ui-bb[data-bzl]{color:inherit!important}button.ui-bb[data-bzl]::after{content:none!important;display:none!important}'; D.head.appendChild(st); }
  function bzStart(fn) {
    if (!BZ.t || Date.now() - BZ.t > 800) return null;
    var b = BZ.b, op = bzOpen(b), w = op ? '불러오는 중…' : bzWord(fn), tk = { b: null, done: 0, rd: op || bzRead(fn), sb: [] }; if (!tk.rd) { BZ.n++; BZ.w = w; }   // 읽기는 아래 띠 셈에 넣지 않음
    if (b && b.isConnected) {
      tk.b = b;
      if (!tk.rd) bzSibs(b).forEach(function (x) { x.disabled = true; x.__bzs = (x.__bzs || 0) + 1; tk.sb.push(x); });
      if (!b.__bz) {
        b.__bz = 0; b.__bzd = b.disabled; b.disabled = true; b.setAttribute('aria-busy', 'true'); b.setAttribute('data-bzl', '1'); bzCss();   // (12/19 [실] 60) 이 잠금 글이 엔진 돌림표(.ui-bb — 글자를 투명하게)에 가려 빈 단추로 보이지 않게
        //  (12/20 [실] 17차 99) 엔진 창이 단추에 제 글('저장 중…' + 돌림표)을 이미 넣었으면 덧붙이지 않음 — 일지 추가 창 [저장]에 두 줄로 겹쳐 나오던 것 · 글자 없는 여는 그림 단추도 그대로
        var own = /중…\s*$|중\.\.\.\s*$/.test(String(b.textContent || '')), bare = op && !String(b.textContent || '').trim();
        if (own || bare) {}
        else if (!b.firstElementChild && b.textContent.length <= 24) { b.__bzt = b.textContent; b.textContent = w; }
        else { var m = D.createElement('small'); m.setAttribute('data-bz', '1'); m.textContent = w; m.style.cssText = 'display:block;font-size:11px;opacity:.75'; b.appendChild(m); }
      }
      b.__bz++;
    }
    setTimeout(function () { if (!tk.done && !tk.rd && (!tk.b || !tk.b.isConnected)) bzPill(); }, 400);   // (12/19 [실] 51) 읽기는 아래 띠를 띄우지 않음
    tk.tm = setTimeout(function () { bzEnd(tk); }, BZMK.test(String(fn || '')) ? 60000 : 25000);
    return tk;
  }
  function bzEnd(tk) {
    if (tk && tk.hold) { try { tk.hold(); } catch (e) {} tk.hold = null; return; }
    if (!tk || tk.done) return; tk.done = 1; clearTimeout(tk.tm); if (!tk.rd) BZ.n = Math.max(0, BZ.n - 1);
    (tk.sb || []).forEach(function (x) { if (x.__bzs && !--x.__bzs) x.disabled = false; });
    var b = tk.b;
    if (b && b.__bz && !--b.__bz) {
      b.disabled = !!b.__bzd; b.removeAttribute('aria-busy'); b.removeAttribute('data-bzl');
      if (b.__bzt != null) { if (b.textContent === bzWord('') || b.textContent === '불러오는 중…' || b.textContent === '보내는 중…' || b.textContent === '만드는 중…') b.textContent = b.__bzt; b.__bzt = null; }
      var m = b.querySelector('small[data-bz]'); if (m) m.remove();
    }
    bzPill();
  }
  //  (12/19 [실] 12차 73) 서버 부름 흉내(google.script.run)를 거치지 않는 여는 단추(서류 미리보기 cdDocGo 등 — 새 통로 fetch)는 위 잠금이 못 잡아 4~5초 아무 표시가 없었음
  //   → 화면 코드가 W.__bzHold(글) 을 부르면 방금 누른 단추를 바로 '불러오는 중…'(읽기처럼 — 옆 단추는 안 잠금)으로, 단추가 없거나 사라졌으면 아래 작은 띠. 돌려받은 함수를 부르면 되돌림(25초 넘으면 저절로)
  function bzHold(w, ms) {
    w = String(w || '불러오는 중…'); ms = Math.min(Math.max(+ms || 25000, 1000), 90000); var tk = null, pl = null, done = 0;
    try { if (BZ.t && Date.now() - BZ.t <= 800 && BZ.b && BZ.b.isConnected) { var o = BZ.w; tk = bzStart('@open'); BZ.w = o; if (tk && ms !== 25000) { clearTimeout(tk.tm); tk.tm = setTimeout(function () { bzEnd(tk); }, ms); } if (tk && tk.b && tk.b.__bzt != null && tk.b.textContent === '불러오는 중…' && w !== '불러오는 중…') tk.b.textContent = w; } } catch (e) {}
    if (!tk || !tk.b) { try { if (D.body && !D.getElementById('bz-pill2')) { pl = D.createElement('div'); pl.id = 'bz-pill2'; pl.setAttribute('role', 'status'); pl.textContent = w; pl.style.cssText = 'position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483000;background:rgba(30,30,30,.86);color:#fff;font-size:13px;padding:7px 14px;border-radius:999px;pointer-events:none'; D.body.appendChild(pl); } } catch (e) {} }
    var end = function () { if (done) return; done = 1; clearTimeout(t); try { if (tk) { if (tk.b && tk.b.__bzt != null && tk.b.textContent === w) tk.b.textContent = '불러오는 중…'; bzEnd(tk); } } catch (e) {} try { if (pl) pl.remove(); } catch (e) {} };
    var t = setTimeout(end, ms);
    return end;
  }
  try { W.__bzHold = bzHold; } catch (e) {}
  function mk(s, f, u) {
    return new Proxy({}, { get: function (t, n) {
      if (n === 'withSuccessHandler') return function (x) { return mk(x, f, u); };
      if (n === 'withFailureHandler') return function (x) { return mk(s, x, u); };
      if (n === 'withUserObject') return function (x) { return mk(s, f, x); };
      if (typeof n !== 'string' || n === 'then') return undefined;
      return function () {
        var a = [].slice.call(arguments), bz = null; try { bz = bzStart(n === 'teamApi' || n === 'appApi' ? a[1] : n); var fn0 = n === 'teamApi' || n === 'appApi' ? a[1] : n; if (!bz && BZMK.test(String(fn0 || ''))) bz = { hold: bzHold('만드는 중…', 60000) }; } catch (e) {}   // (12/20 [실] 17차 95) 달 고르는 창을 거쳐 누름이 0.8초를 넘겨도 서류 만들기는 아래 띠
        api(n, a).then(function (r) { try { bzEnd(bz); } catch (e) {} if (s) setTimeout(function () { s(r, u); }, 0); },
          function (e) { try { bzEnd(bz); } catch (x) {} setTimeout(function () { if (f) f(e, u); else if (W.console) console.error(e && e.message); }, 0); });
      };
    } });
  }
  function installRun() {
    W.google = W.google || {}; W.google.script = W.google.script || {};
    W.google.script.run = mk(null, null, undefined);
    try { if (!W.__bzOn) { W.__bzOn = 1; D.addEventListener('click', bzClick, true); } } catch (e) {}   // (12/19 [실] 26)
    W.google.script.host = W.google.script.host || { close: function () {}, setHeight: function () {}, setWidth: function () {}, editor: { focus: function () {} } };
  }
  function fetchBoot(c, nav) { return post(c.u, { kind: 'boot', k: c.k, m: c.m, v: c.v || '', stay: nav && nav.stay ? 1 : 0 }); }
  // (13c ㉣) stay=1(🏠 관리로 돌아가기)일 때: 그 열쇠로 저장된 것이 없으면 보통(stay 0) 저장을 씀 — 단 그것이 '팀 화면으로 넘기는' 첫 자료면 안 씀(stay 는 그 넘김만 막는 값)
  function bootKey0(c, stay) { return 'sl:boot:' + h32(c.u + '|' + c.m + '|' + c.k + '|' + (c.v || '') + '|' + (stay ? 's' : '')); }   // 판 번호 없는 열쇠 — 새 판 첫 열기에 지난 판 첫 자료로 먼저 그림
  function bootOf(c, stay) {
    var b = bget(bootKey(c, stay)); if (b && b.r) return b;
    var o = bget(bootKey0(c, stay)); if (o && o.r && (!o.r.m || o.r.m === c.m)) return { r: o.r, t: 0 };   // t 0: 그린 뒤 바로 뒤에서 새로 받음
    if (!stay) return b;
    var b0 = bget(bootKey(c, 0)); return b0 && b0.r && (!b0.r.m || (b0.r.m === c.m && (!b0.r.k || b0.r.k === c.k))) ? b0 : b;
  }
  function storeBoot(c, nav, r) {
    var t = { r: r, t: Date.now() };
    bset(bootKey(c, nav && nav.stay), t); try { bset(bootKey0(c, nav && nav.stay), t); } catch (e) {}
    if (r && r.m && (r.m !== c.m || r.k !== c.k)) { var c2 = { u: c.u, k: r.k, m: r.m, v: c.v }; bset(bootKey(c2, false), t); }
  }

  // ----- 다른 화면으로 가기: 내 서버 주소(열쇠 포함)를 열면 이 화면 안에서 바꿔 엶 -----
  // v12.50 개인정보처리방침·이용약관·오픈소스 고지: 서버 주소를 열지 않고 이 화면 안에서 (서버에서 글만 받아 옴)
  function legalShow(p) {
    var c = conn(); if (!c) return false;
    if (!/^(privacy|terms|oss)$/.test(p)) return false;
    var ov = D.createElement('div'); ov.className = 'sl-lg'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="sl-lg-h"><b>' + ({ privacy: '개인정보처리방침', terms: '이용약관', oss: '오픈소스 고지' })[p] + '</b><button type="button" aria-label="닫기">닫기</button></div><div class="sl-lg-b"><div class="sl-sp"></div></div>';
    D.body.appendChild(ov); ov.querySelector('button').onclick = function () { ov.remove(); };
    post(c.u, { kind: 'legal', p: p }).then(function (j) {
      var bx = ov.querySelector('.sl-lg-b'); if (!bx) return;
      if (!j || !j.ok) { bx.innerHTML = '<div class="sl-m" style="padding:20px">' + esc((j && j.error) || '불러오지 못했어요') + '</div>'; return; }
      var f = D.createElement('iframe'); f.setAttribute('sandbox', ''); f.setAttribute('title', '안내'); f.srcdoc = String(j.html || ''); bx.innerHTML = ''; bx.appendChild(f);
    }, function () { var bx = ov.querySelector('.sl-lg-b'); if (bx) bx.innerHTML = '<div class="sl-m" style="padding:20px">인터넷 연결을 확인하고 다시 열어 주세요.</div>'; });
    return true;
  }
  function navTo(url, target) {
    var c = conn(); if (!c) return false;
    var x; try { x = new URL(String(url), location.href); } catch (e) { return false; }
    if (W.__TRP && c.u === W.__TRP.u) { var lp2 = x.searchParams.get('p'); if (x.origin !== location.origin && lp2 && /^(privacy|terms|oss)$/.test(lp2)) return legalShow(lp2); var tn = W.__TRP.nav(x); if (tn !== null) return tn; }
    if (c.u === DEMO_U) {
      if (x.hostname === 'demo.invalid') {
        if (/^\/(files|sheet|doc)\//.test(x.pathname)) { demoDoc(); return true; }
        var dk = x.searchParams.get('k'); if (/\/exec$/.test(x.pathname) && okKey(dk)) { setConn({ u: DEMO_U, k: dk, m: x.searchParams.get('m') === 'team' ? 'team' : 'admin' }); location.replace(location.pathname); return true; }
        if (x.searchParams.get('p')) return legalShow(x.searchParams.get('p'));
        demoDoc(); return true;
      }
      if (/(^|\.)google\.com$/.test(x.hostname) && /\/(document|spreadsheets|file|drive)\//.test(x.pathname)) { demoDoc(); return true; }
    }
    { var lp = x.searchParams.get('p'), nu0 = normU(x.origin + x.pathname); if (lp && /^(privacy|terms|oss)$/.test(lp) && nu0 && (nu0 === c.u || (depId(nu0) && depId(nu0) === depId(c.u)))) return legalShow(lp); }
    if (W.__CDP && c.u === W.__CDP.u && W.__CDP.mine && x.origin + x.pathname === base() && /[#&]u=/.test(x.hash || '')) {   // (W5) 새 통로 모드: 서버가 이 화면 모양(#u=…&k=…)으로 준 관리 ⇄ 시설톡 주소 → 아래 보통 주소 길로
      try { var hp0 = new URLSearchParams(x.hash.slice(1)), x2 = new URL(hp0.get('u') || ''); ['k', 'm', 'v', 'stay'].forEach(function (n) { if (hp0.get(n)) x2.searchParams.set(n, hp0.get(n)); }); if (W.__CDP.mine(x2)) x = x2; } catch (e) {}
    }
    if (x.origin + x.pathname === base() && (x.hash || '').length > 2 && /[#&]u=/.test(x.hash) && /[#&]k=/.test(x.hash)) { location.replace(x.href); return true; }   // 바깥 화면 모양 링크(#u=…&k=…)도 이 화면 안에서
    if (target && !/^_(top|self|parent)$/.test(target)) return false;
    var cdOk = !!(W.__CDP && c.u === W.__CDP.u && W.__CDP.mine && W.__CDP.mine(x));   // (W5) 새 통로 모드: 서버가 만든 화면 주소(관리 ⇄ 시설톡, 주소는 서버 흉내 값)는 내 열쇠일 때만
    var nu = normU(x.origin + x.pathname); if (!nu && !cdOk) return false;
    if (!(cdOk || nu === c.u || (depId(nu) && depId(nu) === depId(c.u)))) return false;
    var k = x.searchParams.get('k'), m = x.searchParams.get('m') || '', v = x.searchParams.get('v') || '';
    if (!okKey(k) || (m && m !== 'team')) return false;   // ?p=privacy 같은 안내 쪽, 하자 화면(m=hz)은 그냥 엶
    setConn({ u: c.u, k: k, m: m === 'team' ? 'team' : 'admin', v: v === 'desk' ? 'desk' : '' });
    sss(NK, { stay: x.searchParams.get('stay') ? 1 : 0, go: /^go:[a-z]+$/.test(v) ? v.slice(3) : '' });
    location.replace(location.pathname + location.search);
    return true;
  }
  function installNav() {
    var oo = W.open;
    W.open = function (url, target) { try { if (W.__SLLGPASS && /^https:\/\/accounts\.google\.com\//.test(String(url || ''))) return oo.apply(W, arguments); if (url && navTo(url, target)) return W; } catch (e) {} return oo.apply(W, arguments); };   // (12/21 [실] 24차 168) 예시 화면 [시험판 시작하기]가 여는 구글 로그인 창만은 예시 링크 막기를 거치지 않음
    D.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
      if (navTo(a.getAttribute('href'), a.getAttribute('target') || '_self')) e.preventDefault();
    }, true);
  }

  // ----- 체험: 예시 문서 미리 보기 · 위쪽 띠 · 나가기 -----
  // 예시 문서: A4 한 장(794px) 틀을 창 폭에 맞게 통째로 줄여 보임(폰에서도 잘리지 않게 · 두 손가락으로 키우기 가능)
  function a4Fit(bx, f) {
    var A4 = 794;
    bx.style.cssText = 'flex:1;overflow:hidden;position:relative;background:#e5e7eb;touch-action:pan-x pan-y pinch-zoom';
    f.style.cssText = 'display:block;width:' + A4 + 'px;border:0;background:#fff;transform-origin:0 0';
    function fit() {
      if (!bx.isConnected) { W.removeEventListener('resize', fit); return; }
      var w = bx.clientWidth, h = bx.clientHeight; if (!w || !h) return;
      var s = Math.min(1, w / A4);
      f.style.transform = s < 1 ? 'scale(' + s + ')' : '';
      f.style.height = Math.ceil(h / s) + 'px';
      f.style.marginLeft = s < 1 ? '0' : Math.floor((w - A4) / 2) + 'px';
    }
    fit(); W.addEventListener('resize', fit);
    return fit;
  }
  function demoDoc() {
    var ov = D.createElement('div'); ov.className = 'sl-lg'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="sl-lg-h"><b>예시 문서</b><button type="button">닫기</button></div><div class="sl-lg-b"></div>';
    D.body.appendChild(ov); ov.querySelector('button').onclick = function () { ov.remove(); };
    var f = D.createElement('iframe'); f.setAttribute('sandbox', ''); f.setAttribute('title', '예시 문서'); f.src = 'sample.html'; var bx = ov.querySelector('.sl-lg-b'); bx.appendChild(f); a4Fit(bx, f);
    try { W.toast('체험 중에는 예시 문서를 보여 드려요', 3000); } catch (e) {}
  }
  function demoExit(to) { var ks = []; try { for (var i = 0; i < W.sessionStorage.length; i++) ks.push(W.sessionStorage.key(i)); } catch (e) {} ks.forEach(function (k) { if (/^sl:(boot:|demo|nav|dfs|vend)/.test(k)) sss(k, null); }); location.replace(location.pathname + (to === 'make' ? '?start=1' : to ? '#start=' + to : '')); }
  // v12.54 체험 띠: 화면 맨 아래 얇은 띠가 제 자리를 차지함(아래 메뉴·입력창·본문이 그만큼 위로). 작은 칩으로 접을 수 있고, 아래에서 올라오는 창이 열리면 그 아래에 있음
  function demoBar() {
    if (D.getElementById('sl-demo')) return;
    var st = D.createElement('style');
    st.textContent = ':root{--sl-dh:52px}html.sl-dmin{--sl-dh:40px}' +
      'nav,.comp,#adbar,.ux-bottom{margin-bottom:var(--sl-dh)!important}#toast{margin-bottom:var(--sl-dh)!important}.pc{margin-bottom:var(--sl-dh)}' +
      '#sl-demo{position:fixed;left:0;right:0;bottom:0;z-index:6;height:calc(var(--sl-dh) + env(safe-area-inset-bottom));box-sizing:border-box;padding:0 8px env(safe-area-inset-bottom) 16px;display:flex;align-items:center;gap:4px;background:#134e4a;color:#fff;font:600 14px/1.3 SisulSans,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}' +
      '#sl-demo .t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#sl-demo button{min-height:40px;padding:0 12px;border:0;border-radius:12px;background:transparent;color:#ccfbf1;font:inherit;white-space:nowrap;cursor:pointer}' +
      '#sl-demo button.p{background:#fff;color:#0f766e}#sl-demo button.i{min-width:40px;padding:0;display:flex;align-items:center;justify-content:center}' +
      'html.sl-dmin #sl-demo{justify-content:center;padding-left:8px}html.sl-dmin #sl-demo .t,html.sl-dmin #sl-demo .x,html.sl-dmin #sl-demo .p,html.sl-dmin #sl-demo .i,html.sl-dmin #sl-demo .v{display:none}#sl-demo .chip{display:none}' +
      '@media (max-width:379px){#sl-demo .l{display:none}}html.sl-dmin #sl-demo .chip{display:flex;align-items:center;gap:6px;min-height:32px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;font-size:12.5px}';
    D.head.appendChild(st);
    var dlook = lookOn(), dmode = ((dlook ? ssg(LKK) : ssg(DK)) || {}).m === 'admin' ? 'admin' : 'team';
    var b = D.createElement('div'); b.id = 'sl-demo'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', '체험 안내');
    var chev = function (up) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6') + '"/></svg>'; };
    b.innerHTML = '<span class="t">체험 중<span class="l"> · 예시 자료예요</span></span><button type="button" class="x" aria-label="체험 그만하기">그만하기</button><button type="button" class="p">시험판 시작하기</button><button type="button" class="i" aria-label="체험 띠 접기">' + chev(false) + '</button><button type="button" class="chip" aria-label="체험 띠 펼치기">체험 중 ' + chev(true) + '</button>' + '<button type="button" class="v">' + (dmode === 'admin' ? '직원 화면' : '개인 화면') + '</button>';
    var bs = b.querySelectorAll('button'), H = D.documentElement;
    var vb = b.querySelector('.v'); if (vb) vb.onclick = function () { var to = dmode === 'admin' ? 'team' : 'admin'; if (dlook) sss(LKK, { m: to }); else sss(DK, { m: to, k: '' }); location.replace(location.pathname); };   // (12/19) 둘러보기는 관리자 화면부터 — 직원 화면은 이 단추로 오간다
    var setMin = function (on) { H.classList.toggle('sl-dmin', !!on); sss('sl:dmin', on ? 1 : null); };
    bs[0].onclick = function () { demoExit(''); }; bs[1].onclick = function () { demoExit('make'); };
    bs[2].onclick = function () { setMin(true); }; bs[3].onclick = function () { setMin(false); };
    if (ssg('sl:dmin')) H.classList.add('sl-dmin');
    var pb = 0; try { pb = parseFloat(getComputedStyle(D.body).paddingBottom) || 0; } catch (e) {} D.body.style.setProperty('padding-bottom', 'calc(' + pb + 'px + var(--sl-dh))', 'important');
    H.classList.add('sl-demo'); D.body.appendChild(b);
  }
  function demoStart(m) {
    screen('demo');
    var bar = D.getElementById('sl-pbi'), pt = D.getElementById('sl-pbt'), pbx = D.getElementById('sl-pb');
    demoInit(function (f, done) { var v = Math.round(f * 90); if (bar) bar.style.width = (done ? 94 : v) + '%'; if (pbx) pbx.setAttribute('aria-valuenow', String(done ? 94 : v)); if (pt) pt.textContent = done ? '예시 현장을 만들고 있어요' : '화면 파일 받는 중 ' + v + '%'; }).then(function (r) {
      var k = m === 'admin' ? r.admin : r.owner; sss(DK, { m: m === 'admin' ? 'admin' : 'team', k: k });
      var c = conn(); return fetchBoot(c, {}).then(function (j) { if (!j || !j.ok || !j.r) throw new Error(String((j && j.error) || '')); storeBoot(c, {}, j.r); if (SNAP) { try { W.sessionStorage.setItem('sl:dfs', JSON.stringify(SNAP)); } catch (e) {} } location.reload(); });
    }).catch(function () { sss(DK, null); screen('error', '체험 화면을 준비하지 못했어요. 이 브라우저가 너무 오래됐거나 메모리가 부족할 수 있어요.'); });
  }
  // ----- 처음 화면(환영·둘러보기·구글 계정으로 시작·도움말)은 start.js 에 (연결된 뒤에는 받지 않음) -----
  function startScreens(kind) {
    W.__SL._ = { esc: esc, normU: normU, okKey: okKey, conn: conn, setConn: setConn, clearAll: clearAll, lsg: lsg, lss: lss, ssg: ssg, sss: sss, demo: FILES.demo ? function (m) { sss(DK, { m: m || 'team', k: '' }); location.replace(location.pathname); } : FILES.look ? function () { sss(LKK, { m: 'admin' }); location.replace(location.pathname); } : null, look: !FILES.demo && !!FILES.look, V: V, PUB: PUB, INAPP: INAPP };
    D.write('<script src="' + FILES.start + '"><\/script><script>__ST.show(' + JSON.stringify(String(kind || '')) + ')<\/script>');
  }

  // ----- 연결 정보 지우기 (설정·설명서 끝에 작은 카드) -----
  function clearAll() {
    aSave(null);
    try { W.localStorage.clear(); } catch (e) {}
    try { W.sessionStorage.clear(); } catch (e) {}
    try { if (W.caches) caches.keys().then(function (ks) { ks.forEach(function (k) { if (/^sisul-/.test(k)) caches.delete(k); }); }); } catch (e) {}
  }
  function askClear() {
    var go = function (ok) { if (!ok) return; clearAll(); location.replace(location.pathname); };
    try { if (typeof W.uiC === 'function') { W.uiC('이 기기에 저장된 연결 정보(주소·접속 코드)와 저장해 둔 화면 자료를 지울까요? 다시 쓰려면 관리자에게 받은 링크를 다시 열어야 해요.').then(go); return; } } catch (e) {}
    go(W.confirm('이 기기의 연결 정보를 지울까요?'));
  }
  function addClearCard() {
    ['p-ctl', 'p-set', 'p-help'].forEach(function (id) {
      var s = D.getElementById(id); if (!s) return;
      var put = function () {
        if (s.querySelector('.sl-clear')) return;
        var d = D.createElement('div'); d.className = 'card sl-clear';
        d.innerHTML = '<b>이 기기 연결</b><div class="mt" style="margin:4px 0 8px">이 화면은 이 기기에 저장된 주소와 접속 코드로 열려요. 다른 사람이 쓰는 기기라면 지워 두세요.</div><div class="bt"><button class="m" type="button">연결 정보 지우기</button></div>';
        d.querySelector('button').onclick = askClear; if (W.__CDP) { d.style.display = 'none'; d.hidden = true; } s.appendChild(d);   // (15v 다13) 새 구조(구글 로그인)는 주소·접속 코드로 열리지 않음 — [연결 정보 지우기]가 이 기기 저장을 통째 지워 새 구조 표시(sl:cd)까지 없앰. 나가기는 설정 › 구글 계정 [로그아웃]
        if (id === 'p-help' || id === 'p-set') { var g = D.createElement('div'); g.className = 'card sl-clear2'; g.innerHTML = '<b>도움말 · 자료 지우기</b><div class="mt" style="margin:4px 0 8px">자주 묻는 질문과 내 자료 지우는 방법을 볼 수 있어요.</div><div class="bt"><button class="m" type="button">도움말</button> <button class="m" type="button">자료 지우는 방법</button></div>';
          var gb = g.querySelectorAll('button'); gb[0].onclick = function () { location.assign('help.html'); }; gb[1].onclick = function () { location.assign('delete.html'); }; s.appendChild(g); }
      };
      put();
      try { new MutationObserver(function () { if (!s.querySelector('.sl-clear')) setTimeout(put, 50); }).observe(s, { childList: true }); } catch (e) {}
    });
  }

  // ----- 시작 화면 (연결 정보 없음 · 불러오는 중 · 오류) -----
  function screen(kind, msg) {
    D.title = '시설ERP';
    var b = D.body || D.documentElement, h = '';
    if (kind === 'none') h = '<div class="sl-c"><b>연결 정보가 없어요</b><div class="sl-m">처음 화면에서 구글 계정으로 시작해 주세요.</div><button id="sl-st">처음 화면으로</button></div>';
    else if (kind === 'demo') h = '<div class="sl-c"><b>체험 화면을 준비하고 있어요</b><div class="sl-m">처음 한 번만 화면 파일을 받고, 예시 현장은 이 기기 안에서 만들어요. 계정은 쓰지 않아요.</div><div id="sl-pb" class="sl-pb" role="progressbar" aria-label="체험 준비" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="sl-pbi"></i></div><div class="sl-m" id="sl-pbt" aria-live="polite">화면 파일 받는 중 0%</div></div>';
    else if (kind === 'loading') h = '<div class="sl-c"><b>처음 여는 중이에요</b><div class="sl-m">내 현장 서버에서 화면 정보를 받고 있어요. 다음부터는 바로 열려요.</div><div class="sl-sp"></div></div>';
    else if (kind === 'error') h = '<div class="sl-c"><b>서버에 연결하지 못했어요</b><div class="sl-m">' + esc(msg) + '</div><button id="sl-re">다시 시도</button><button id="sl-cl" class="sl-g">연결 정보 지우기</button></div>';
    else if (kind === 'bad') h = '<div class="sl-c"><b>링크가 바뀌었거나 끊겼어요</b><div class="sl-m">' + esc(msg || '저장된 접속 코드로 열 수 없어요.') + ' 관리자에게 새 링크를 받아 열어 주세요.</div><button id="sl-re">다시 확인</button><button id="sl-cl" class="sl-g">연결 정보 지우기</button></div>';
    else if (kind === 'clear') h = '<div class="sl-c"><b>연결 정보 지우기</b><div class="sl-m">이 기기에 저장된 주소·접속 코드와 저장해 둔 화면 자료를 지워요.</div><button id="sl-yes">지우기</button><button id="sl-no" class="sl-g">취소</button></div>';
    else if (kind === 'switch') h = '<div class="sl-c"><b>다른 현장 링크예요</b><div class="sl-m">이 기기는 이미 다른 현장(서버)에 연결돼 있어요. 바꾸면 지금 연결 정보와 저장해 둔 화면 자료를 지우고 새 링크로 열어요. 모르는 사람이 보낸 링크라면 바꾸지 마세요.</div><button id="sl-sw">새 링크로 바꾸기</button><button id="sl-no" class="sl-g">그대로 두기</button></div>';
    else if (kind === 'badlink') h = '<div class="sl-c"><b>링크를 읽지 못했어요</b><div class="sl-m">링크가 잘렸거나 지원하지 않는 주소예요. 관리자에게 받은 링크 전체를 다시 열어 주세요.</div></div>';
    try { D.body.style.margin = '0'; } catch (e) {}
    var root = D.getElementById('sl'); if (!root) { root = D.createElement('div'); root.id = 'sl'; b.appendChild(root); }
    root.innerHTML = '<header class="sl-h"><b>시설ERP</b></header><main class="sl-main">' + h + '</main>';
    var on = function (id, f) { var x = D.getElementById(id); if (x) x.onclick = f; };
    on('sl-re', function () { var c = conn(); if (c) { delete c.bad; setConn(c); } location.reload(); });
    on('sl-cl', function () { clearAll(); location.replace(location.pathname); });
    on('sl-yes', function () { clearAll(); location.replace(location.pathname); });
    on('sl-no', function () { sss('sl:pend', null); location.replace(location.pathname); });
    on('sl-sw', function () { var pd = ssg('sl:pend'); clearAll(); if (pd && pd.c) { setConn(pd.c); sss(NK, pd.nav); } location.replace(location.pathname); });
    on('sl-st', function () { location.replace(location.pathname + '?start=1'); });
  }

  // ----- 주소 뒤 #u=…&k=…&m=… 읽고 바로 지움 -----
  // (v13.02) 다시 읽어야 하는 링크 표시인가: readHash 가 읽는 이름(#u=·#k=·#clear·#start=·#demo=·#vendors)만. 화면 안 '#위치' 링크를 누를 때마다 앱 전체가 다시 열리던 것(그 사이 하던 일이 끊김) 막음
  // (12/20 H39) 웹 메인의 [시험판 시작하기](?start=1) → '어떻게 시작할까요' 없이 새 구조 로그인 화면(?cd=1 과 같은 길)
  //  이 기기에 예전 기억(연결 sl:conn · 폰 안 sl:lc · 앱 백업)이 있으면 지금처럼 쓰던 화면 · (12/20 H60) 다른 시작 길(고르기 화면)은 없앰 — ?start=1 은 늘 로그인 화면
  function webLand() { return (D.documentElement.getAttribute('data-land') || '') === '1' && !W.FacAndroid && !INAPP; }
  function startCd(q) { return webLand() && /[?&]start=1(&|$)/.test(q) && !linkHash(location.hash || '') && !conn() && !lsg('sl:lc') && !aLoad(); }
  // ----- (12/20 H39 판 z) 메인 첫 화면 [시험판 시작하기] → 그 누름에서 바로 구글 창 -----
  //  구글 창(팝업)은 사람이 누른 그 순간에만 열려서, 주소를 옮긴 뒤(?start=1 로그인 화면)에는 [구글로 시험판 시작하기]를 한 번 더 눌러야 했음
  //  → 메인 첫 화면(html.sl-land)에서는 구글 로그인 부품을 미리 받아 두고, [시험판 시작하기]를 누른 그 순간 같은 창에서 구글 창을 엶.
  //    받은 증표는 로그인 화면이 쓰는 자리(sl:cdt)에 두고 ?start=1 로 → 로그인 화면이 '내 현장 찾기'부터 이어 감(로그인 화면의 [구글로 시험판 시작하기]와 같은 범위·같은 물음)
  //  창이 막히거나 닫힘 · 부품이 아직 안 옴 · 앱 안 브라우저 · 클라이언트 번호 없음 → 예전처럼 ?start=1([구글로 시험판 시작하기] 단추가 있는 화면)
  //  이미 로그인·현장 기억이 있으면 창 없이 ?start=1(바로 앱) · 로그인 전 한 장(html.sl-pre)에서 왼쪽 메뉴 [시험판 시작하기] = 그 화면의 [구글로 시험판 시작하기]를 누른 것과 같음
  //  범위 두 개는 로그인 화면의 범위와 같아야 함(시험이 대조)
  var LG_SC = ['https://www.googleapis.com/auth/drive.appdata', 'https://www.googleapis.com/auth/userinfo.email'], LG = { s: 0 };
  function lgCid() { var a = D.getElementById('sl-try'), c = a ? a.getAttribute('data-cid') || '' : ''; return /^[\w-]+\.apps\.googleusercontent\.com$/.test(c) ? c : ''; }
  function lgGis() { return W.google && W.google.accounts && W.google.accounts.oauth2; }
  function lgTokOk() { var t = lsg('sl:cdt'); return !!(t && t.t && Date.now() < t.e - 120000); }
  function lgIab() { return /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp|; wv\)/i.test(navigator.userAgent || ''); }
  //  창 없이 그냥 ?start=1 로 갈 때: 메인 첫 화면이 아님 · 앱 안 브라우저 · 이미 쓰는 연결·현장(sl:conn·sl:lc·앱 백업·sl:cdk) · 살아 있는 증표 · '다른 계정으로' 중 · 번호 없음
  function lgPlain() { return !webLand() || !D.documentElement.classList.contains('sl-land') || lgIab() || !!conn() || !!lsg('sl:lc') || !!aLoad() || !!lsg('sl:cdk') || lgTokOk() || !!ssg('sl:cdsw') || !lgCid(); }
  function lgLoad() { if (lgGis() || LG.s || lgPlain()) return; LG.s = 1; var s = D.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onerror = function () { LG.s = 0; }; (D.head || D.documentElement).appendChild(s); }
  function lgGo() { location.assign(location.pathname + '?start=1'); }
  function lgTok(r) {
    var G = lgGis();
    if (!r || r.error || !r.access_token) { sss('sl:cdgo', 'fail'); return lgGo(); }
    if (G && G.hasGrantedAllScopes && !G.hasGrantedAllScopes.apply(null, [r].concat(LG_SC))) { sss('sl:cdgo', 'scope'); return lgGo(); }   // 체크 칸을 하나 끄고 허락함 — 증표는 두지 않음
    lss('sl:cdt', { t: r.access_token, e: Date.now() + (Number(r.expires_in) || 3600) * 1000, sc: 0 });
    try { W.localStorage.removeItem('sl:cdacct'); } catch (e) {}   // 계정 메일은 로그인 화면이 이 증표로 다시 물어 둠([구글로 시험판 시작하기]와 같음)
    lss('sl:cd', 1); lgGo();
  }
  //  [시험판 시작하기]로 보는 링크: 메인 #sl-try · 머리줄 .jt-sb · 공개 왼쪽 메뉴 .jw-go (#demo= 가 붙은 [예시 화면 바로 보기]·'시설ERP' 글자는 아님)
  function lgLink(e) { var a = e.target && e.target.closest ? e.target.closest('a#sl-try, a.jt-sb, a.jw-go') : null; return a && /[?&]start=1$/.test(a.getAttribute('href') || '') ? a : null; }
  function lgClick(e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !lgLink(e)) return;
    var HC = D.documentElement.classList, cg = D.getElementById('cd-go');
    if (HC.contains('sl-pre') && cg && !cg.disabled) { e.preventDefault(); cg.click(); return; }   // 로그인 전 한 장: 같은 누름으로 그 화면 단추
    if (lgPlain()) return;   // 링크대로(?start=1)
    var G = lgGis(); if (!G) return;   // 부품이 아직 안 옴 → 링크대로(로그인 화면의 단추)
    e.preventDefault();
    try {
      G.initTokenClient({ client_id: lgCid(), scope: LG_SC.join(' '), include_granted_scopes: true, callback: lgTok,
        error_callback: function () { lgGo(); } }).requestAccessToken({ prompt: 'consent' });   // 창이 막힘·닫힘 → 로그인 화면
    } catch (x) { lgGo(); }
  }
  try {
    D.addEventListener('click', lgClick, true);
    ['pointerover', 'touchstart', 'focusin'].forEach(function (t) { D.addEventListener(t, function (e) { if (lgLink(e)) lgLoad(); }, { capture: true, passive: true }); });
    W.addEventListener('load', function () { setTimeout(lgLoad, 800); });   // 메인 첫 화면이면 미리(누르기 전에 부품이 와 있어야 그 누름에서 창이 열림)
  } catch (e) {}
  // ----- (12/21 [실] 23차 161) 예시 화면(둘러보기) 안 [시험판 시작하기]도 메인을 거치지 않고 그 누름에서 바로 구글 창 -----
  //  아래 띠 [시험판 시작하기] · 머리줄·왼쪽 메뉴 [로그인](둘 다 아래 띠 단추를 누름)이 메인 소개 쪽으로 가서 [시험판 시작하기]를 한 번 더 눌러야 했음
  //  예시 화면도 같은 문서(index.html)라 메인 [시험판 시작하기]와 같은 부품·번호(#sl-try data-cid)·범위(LG_SC)·받은 뒤 길(lgTok → ?start=1)을 씀
  //  창을 못 여는 경우(웹 메인 문서가 아님 · 앱 안 브라우저 · 이 기기에 예전 연결·현장·살아 있는 증표 · 번호 없음 · 부품이 아직 안 옴) go 는 false → look.js 가 예전처럼 ?start=1(로그인 화면)
  //  예시 화면의 연결(conn)은 견본이라 보지 않고, 이 기기에 저장된 진짜 연결(sl:conn)만 봄
  function lgTourOk() { return webLand() && !lgIab() && !lsg(CK) && !lsg('sl:lc') && !aLoad() && !lsg('sl:cdk') && !lgTokOk() && !ssg('sl:cdsw') && !!lgCid(); }
  W.__SLLG = {
    pre: function () { if (lgGis() || LG.s || !lgTourOk()) return; LG.s = 1; var s = D.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onerror = function () { LG.s = 0; }; (D.head || D.documentElement).appendChild(s); },
    go: function (before) {
      var G = lgGis(); if (!G || !lgTourOk()) return false;
      var bf = function () { try { if (before) before(); } catch (e) {} };
      try {
        W.__SLLGPASS = 1;   // (12/21 [실] 24차 168) 이 누름에서 여는 구글 창은 예시 화면의 링크 막기(W.open)를 거치지 않게
        G.initTokenClient({ client_id: lgCid(), scope: LG_SC.join(' '), include_granted_scopes: true, callback: function (r) { bf(); lgTok(r); },
          error_callback: function () { bf(); lgGo(); } }).requestAccessToken({ prompt: 'consent' });   // 창이 막힘·닫힘 → 로그인 화면
        W.__SLLGPASS = 0;
        return true;
      } catch (x) { W.__SLLGPASS = 0; return false; }
    }
  };
  //  새 구조 기억(sl:cd)만 있고 새 구조 로그인 기억(계정 sl:cdacct · 현장 sl:cdk · 증표 sl:cdt)도 둘러보기(sl:cdtour)도 없으면 깨끗한 주소는 메인 화면 — 로그인하지 않고 나간 사람이 다시 열 때
  //  홈 화면 앱(standalone)·예전 연결이 남은 기기는 그대로(로그인한 사람을 메인으로 돌려보내지 않게)
  function cdLand(q) { return webLand() && !/[?&](cd|start)=1(&|$)/.test(q) && lsg('sl:cd') && !lsg('sl:cdacct') && !lsg('sl:cdk') && !lsg('sl:cdt') && !ssg('sl:cdtour') && !lsg(CK) && !lsg('sl:lc') && !linkHash(location.hash || '') && !(W.navigator && W.navigator.standalone) && !(W.matchMedia && W.matchMedia('(display-mode: standalone)').matches); }
  function linkHash(h) {
    if (h.length < 2) return false;
    var p; try { p = new URLSearchParams(h.slice(1)); } catch (e) { return true; }
    var ks = ['u', 'k', 'clear', 'start', 'demo', 'vendors'];
    for (var i = 0; i < ks.length; i++) if (p.has(ks[i])) return true;
    return false;
  }
  function readHash() {
    var h = location.hash || ''; if (h.length < 2) return '';
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
    var p; try { p = new URLSearchParams(h.slice(1)); } catch (e) { return 'badlink'; }
    if (p.has('clear')) return 'clear';
    if (p.has('start')) return 'start:' + String(p.get('start') || '').replace(/[^a-z]/g, '').slice(0, 12);
    if (p.has('demo') && FILES.demo) { sss(DK, { m: p.get('demo') === 'admin' ? 'admin' : 'team', k: '' }); return ''; }
    if (p.has('demo') && FILES.look) { sss(LKK, { m: p.get('demo') === 'admin' ? 'admin' : 'team' }); try { history.replaceState(history.state, '', location.pathname); } catch (e) {} return ''; }   // 운영판: 예전 체험 링크(#demo)는 둘러보기로
    if (p.has('vendors')) return 'vendors';
    if (!p.has('u') && !p.has('k')) return '';
    var u = normU(p.get('u')), k = p.get('k'), m = p.get('m'), v = p.get('v') || '';
    if (m === 'vendor') return 'badlink';   // (12/20 H60) 예전 업체 링크는 없앰 — 외부 업체 작성은 작성 링크 쪽(write.html)
    if (!u || !okKey(k)) return 'badlink';   // 주소와 열쇠는 늘 함께 바꿈 (주소만 바꿔 저장된 열쇠를 다른 곳으로 보내게 하지 못하게)
    var nc = { u: u, k: k, m: m === 'team' ? 'team' : 'admin', v: v === 'desk' ? 'desk' : '' }, nav = { stay: p.get('stay') ? 1 : 0, go: /^go:[a-z]+$/.test(v) ? v.slice(3) : '' }, old = conn();
    if (old && old.u !== u) { sss('sl:pend', { c: nc, nav: nav }); return 'switch'; }   // 다른 서버 링크: 묻고 나서 예전 자료를 다 지우고 바꿈
    setConn(nc); sss(NK, nav); if (p.get('moved')) sss('sl:moved', 1);
    return '';
  }

  function regSW(warm) {
    try {
      if (INAPP || /FacilityApp\//.test(navigator.userAgent)) return;   // 앱은 셸 파일을 앱 안에 갖고 있음
      if (!('serviceWorker' in navigator) || !/^https:|^http:\/\/(127\.0\.0\.1|localhost)/.test(location.href)) return;
      navigator.serviceWorker.register('sw.js').catch(function () {});
      // 새 판을 올린 직후 첫 열기: 옛 서비스 워커가 저장해 둔 옛 화면을 주고, 그사이 새 서비스 워커가 자리를 잡음(controllerchange)
      //  → 예전엔 한 번 더 열어야 새 판. 이미 서비스 워커가 있던 화면(옛 판)이면 그때 한 번만 다시 읽음 — 칸에 적는 중이면 다시 읽지 않음(다음 열 때 새 판)
      var had = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!had) return; var ae = D.activeElement, busy = ae && (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable);
        var n = 0; try { n = +(W.sessionStorage.getItem('sl:swrl') || 0); } catch (e) {}
        if (busy || n >= 1) return; try { W.sessionStorage.setItem('sl:swrl', String(n + 1)); } catch (e) {} location.reload();
      });
      // 처음 열 때는 서비스 워커가 생기기 전에 화면 파일을 받았으므로, 준비되면 지금 쓰는 파일을 저장해 달라고 함 (다음엔 끊겨도 열림)
      if (warm) navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage({ warm: warm }); }).catch(function () {});
    } catch (e) {}
  }

  function start(c, b, nav) {
    var r = b.r;
    W.__B = { K: c.k, SITE: r.SITE || '', ME: r.ME || null, ADS: r.ADS || null, UI: r.UI || { labels: {}, hide: [] }, DESK: c.v === 'desk', GO: nav.go || '', OWN: r.OWN || '', scope: r.scope || '' };
    W.__LS = (c.m === 'team' ? '?m=team&k=' : '?k=') + c.k + (nav.stay ? '&stay=1' : '');
    if (nav.go) sss(NK, { stay: nav.stay, go: '' });   // 바로가기(go:)는 한 번만
    installRun(); installNav();
    D.title = r.title || '시설ERP';
    if (c.m === 'vendor') { W.__VEND = { k: c.k, site: r.SITE || '', shell: 1, demo: c.u === DEMO_U ? 1 : 0, u: c.u === DEMO_U ? '' : c.u }; D.write('<script src="' + FILES.vendor + '"><\/script>'); if (c.u === DEMO_U) D.addEventListener('DOMContentLoaded', demoBar); return; }
    var F = FILES[c.m], i = r.scope === '개인업무' && F.ui.length > 1 ? 1 : 0;
    D.write('<link rel="stylesheet" href="' + F.css + '"><script src="' + F.ui[i] + '"><\/script><script src="' + F.js[Math.min(i, F.js.length - 1)] + '"><\/script>' + (FILES.sx ? '<script src="' + FILES.sx + '"><\/script>' : ''));   // v12.60 sx.js: 설정 줄이기 · 내 폰 옮기기
    D.addEventListener('DOMContentLoaded', function () { setTimeout(addClearCard, 600); if (ssg('sl:moved')) { sss('sl:moved', null); setTimeout(function () { try { W.toast('새 주소(' + location.host + ')로 옮겼어요. 홈 화면 아이콘도 새로 추가해 주세요', 6000); } catch (e) {} }, 1500); } if (c.u === DEMO_U) demoBar(); });
    if (c.u === DEMO_U && c.m !== 'vendor') demoInit().then(function (r) { var want = c.m === 'admin' ? r.admin : r.owner; if (want && want !== c.k) { sss(DK, { m: c.m, k: '' }); location.reload(); } }, function () {});
    W.addEventListener('load', function () {
      regSW([F.css, F.ui[i], F.js[Math.min(i, F.js.length - 1)]]);
      if (fakeU(c.u) || Date.now() - (b.t || 0) < BOOT_AGE) return;
      setTimeout(function () {   // 오래된 첫 자료는 뒤에서 새로 받아 다음에 열 때 씀 (v12.50 화면을 열 때 나가는 두 번째 묶음에 얹어서)
        var got = function (j) {
          if (j && j.ok && j.r) storeBoot(c, nav, j.r);
          else if (j && (j.bad || j.gone)) { var cc = conn(); if (cc) { cc.bad = 1; lss(CK, Object.assign(cc, { bad: 1, msg: String(j.error || '') })); } try { W.toast(String(j.error || '링크가 바뀌었어요'), 8000); } catch (e) {} }
        };
        try { W.google.script.run.withSuccessHandler(got).withFailureHandler(function () {}).pagesBoot({ k: c.k, m: c.m, v: c.v || '', stay: nav && nav.stay ? 1 : 0 }); }
        catch (e) { fetchBoot(c, nav).then(got, function () {}); }
      }, 2500);
    });
  }

  // ----- (12/21 [실] 23차 93) 폰 폭 직원 화면(아래 탭 줄이 있는 화면: html.sxph.sxtm) -----
  //  ① 홈 맨 아래 여백을 [기록] 둥근 단추 높이만큼 더 둠 — 끝까지 내리면 마지막 즐겨찾기 칸이 단추 위로 올라옴(단추가 칸을 덮지 않음)
  //  ② '공유' 탭 글쓰기 칸을 실제로 보이는 아래 띠들(아래 탭 줄 · 광고 띠 · 예시 화면 띠) 가운데 가장 위 띠 바로 위에 둠 — 광고 띠 높이가 바뀌어도 겹치지 않게
  //     띠 높이를 잴 수 없는 곳(재는 값이 0)에서는 손대지 않음(원래 자리 규칙 그대로) · 넓은 폭으로 바뀌면 되돌림
  //  ③ 좁은 글쓰기 칸에서 안내 글이 잘리던 것 → 폰 폭에서만 짧은 안내 글
  var CP_PH = '글·사진 남기기', CP_LAST = '';
  var CP_CSS = 'html.sxph.sxtm #p-home{padding-bottom:76px}';   // 단추 높이 52 + 틈 24
  function cpPx(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }
  function cpFit() {
    var H = D.documentElement, on = H.classList.contains('sxph') && H.classList.contains('sxtm');
    if (on && !D.getElementById('sl-cp-css')) { var st = D.createElement('style'); st.id = 'sl-cp-css'; st.textContent = CP_CSS; (D.head || H).appendChild(st); }
    var x = D.getElementById('tx');
    if (x) {
      if (on && (x.getAttribute('placeholder') || '').length > 9 && x.getAttribute('placeholder') !== CP_PH) { x.setAttribute('data-sl-ph', x.getAttribute('placeholder')); x.setAttribute('placeholder', CP_PH); }
      else if (!on && x.hasAttribute('data-sl-ph')) { x.setAttribute('placeholder', x.getAttribute('data-sl-ph')); x.removeAttribute('data-sl-ph'); }
    }
    var c = D.getElementById('comp'), t = D.getElementById('p-talk'); if (!c) return;
    if (!on) { if (c.__slb != null) { c.style.removeProperty('bottom'); c.style.removeProperty('margin-bottom'); if (t) t.style.removeProperty('padding-bottom'); c.__slb = null; CP_LAST = ''; } return; }
    if (c.classList.contains('hide')) return;
    var ih = W.innerHeight || H.clientHeight || 0, top = ih, seen = 0;
    ['sx-bt', 'adbar', 'sl-demo', 'ux-bn'].forEach(function (id) {
      var e = D.getElementById(id); if (!e || e.hidden) return;
      var s = W.getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || s.position !== 'fixed') return;
      var r = e.getBoundingClientRect(); if (!(r.height > 0) || r.top < ih * 0.4 || r.bottom > ih + 2) return;   // 화면 아래쪽에 붙어 화면 안에 보이는 띠만(키보드가 올라와 화면 밖으로 밀린 띠는 안 셈 — 그때는 지난 자리 그대로)
      seen++; if (r.top < top) top = r.top;
    });
    if (!seen || !(ih > 0)) return;
    var b = Math.max(0, Math.round(ih - top)), k = b + '|' + ih + '|' + c.offsetHeight;
    if (k === CP_LAST) return; CP_LAST = k;
    c.style.setProperty('bottom', b + 'px', 'important'); c.style.setProperty('margin-bottom', '0px', 'important'); c.__slb = b;
    //  대화 끝이 글쓰기 칸 뒤에 숨지 않게: 지금 있는 아래 여백(본문·아래 탭 자리·예시 띠 자리)으로 모자랄 때만 더함
    if (t) {
      t.style.removeProperty('padding-bottom');
      var m = D.querySelector('main'), sp = D.getElementById('sx-bt-sp');
      var room = (m ? cpPx(W.getComputedStyle(m).paddingBottom) : 0) + (sp ? sp.offsetHeight : 0) + (D.body ? cpPx(W.getComputedStyle(D.body).paddingBottom) : 0);
      var need = Math.ceil(b + c.offsetHeight + 8 - room);
      if (need > cpPx(W.getComputedStyle(t).paddingBottom)) t.style.setProperty('padding-bottom', need + 'px', 'important');
    }
  }
  //  폰 폭 표시(html.sxph)가 붙어 있는 동안만 0.7초마다 다시 잼(광고 띠는 나중에 높이가 바뀜) · 표시가 떨어지면 멈추고 한 번 되돌림
  var CP_T = null;
  function cpWatch() {
    var ph = D.documentElement.classList.contains('sxph');
    if (ph && !CP_T) { CP_T = setInterval(cpFit, 700); cpFit(); } else if (!ph && CP_T) { clearInterval(CP_T); CP_T = null; cpFit(); }
  }
  try { W.addEventListener('resize', function () { CP_LAST = ''; cpFit(); }); new MutationObserver(cpWatch).observe(D.documentElement, { attributes: true, attributeFilter: ['class'] }); cpWatch(); } catch (e) {}
  W.__SLCP = cpFit;

  W.__SL = {
    v: V,
    site: function (html) { return String(html).split('%%SL_SITE%%').join(esc((W.__B || {}).SITE || '')); },
    clear: askClear,
    // 새 통로(?cd=1) 첫 화면(로그인 전·현장 찾기)은 boot 를 다시 부르지 않아 서비스 워커가 안 붙던 것 — 그 화면도 붙임
    sw: function () { regSW(); },
    me: function () { var c = conn(); return c ? { m: c.m, demo: fakeU(c.u), lc: !!(W.__LCP && W.__LCP.conn()) } : null; }, nu: normU, F: FILES,
    // (13c ㉣) 새 통로 모드: 다른 쪽 화면(관리 ⇄ 팀)의 첫 자료가 없거나 15분 지났으면 미리 받기(client_fast)가 같이 받아 둠 → 넘어갈 때 boot 왕복·두 번째 다시 읽기 없이 바로 그림
    bootWant: function () {
      var o = W.__CDP && W.__CDP.other ? W.__CDP.other() : null; if (!o || !okKey(o.k)) return [];
      var c = { u: W.__CDP.u, k: o.k, m: o.m === 'team' ? 'team' : 'admin', v: '' }, nav = { stay: o.stay ? 1 : 0 }, b = bootOf(c, nav.stay);
      if (b && b.r && Date.now() - (b.t || 0) < BOOT_AGE) return [];
      return [{ a: { k: c.k, m: c.m, v: '', stay: nav.stay }, put: function (j) { if (j && j.ok && j.r) storeBoot(c, nav, j.r); } }];
    },
    // 업체가 이 기기에 저장한 여러 현장 링크 — 링크마다 그 현장 창구에 요약만 물어봄 (주소·열쇠 확인은 같은 규칙)
    vpost: function (u, k, a, p) { var nu = u === DEMO_U && demoOn() ? DEMO_U : normU(u); if (!nu || !okVKey(k)) return Promise.reject(new Error('링크를 읽지 못했어요')); return post(nu, { kind: 'api', fn: 'vendorApi', args: [k, a, p || {}] }).then(function (j) { if (j && j.ok) return j.r; throw new Error(String((j && j.error) || '오류')); }); },
    vopen: function (u, k) { var nu = normU(u); if (!nu || !okVKey(k)) return false; Object.keys(W.sessionStorage).forEach(function (x) { if (/^sl:boot:/.test(x)) sss(x, null); }); sss(VK, { u: nu, k: k }); location.replace(location.pathname); return true; },
    vlist: function () { sss(VK, null); location.replace(location.pathname + '#vendors'); },
    vsite: function () { var go = function () { sss(VK, null); if (demoOn()) { sss(DK, { m: 'team', k: '' }); } Object.keys(W.sessionStorage).forEach(function (x) { if (/^sl:boot:/.test(x)) sss(x, null); }); location.replace(location.pathname); }; if (demoOn()) demoKeep().then(go, go); else go(); },
    vdemo: function (k) { if (!demoOn() || !okVKey(k)) return; demoKeep().then(function () { Object.keys(W.sessionStorage).forEach(function (x) { if (/^sl:boot:/.test(x)) sss(x, null); }); sss(DK, { m: 'vendor', k: k }); location.replace(location.pathname); }); },
    boot: function () {
      var HC = D.documentElement.classList; HC.add('sl-app');   // v12.55 소개 글은 연결 전 처음 화면에서만 (앱·체험·업체 화면·안드로이드 앱에서는 숨김)
      if (legacyHop()) return;
      //  (12/20) 주소에 home=1 이면 기억(연결·새 구조·둘러보기)이 있어도 앱으로 넘어가지 않고 메인 화면(처음 온 사람과 같은 첫 화면). [시험판 시작하기](?start=1)는 평소대로. 받은 링크(#u=…)가 같이 있으면 링크가 먼저
      if (/[?&]home=1(&|$)/.test(location.search) && (D.documentElement.getAttribute('data-land') || '') === '1' && !INAPP && !linkHash(location.hash || '')) { HC.remove('sl-app'); HC.add('sl-land'); regSW(); return; }
      //  (12/20 H40) [시험판 시작하기](start=1 · #demo= 없음)는 둘러보던 기억(이 탭)이 남아 있어도 예시 화면이 아니라 로그인 화면으로 — 둘러보기 기억을 먼저 지움
      //   단, 방금 이 쪽에서 둘러보기를 켠 것(#demo= 를 읽고 둘러보기 묶음이 다시 부른 차례 — __TRP 가 있음)은 지우지 않음: 지우면 [예시 화면 바로 보기]가 로그인 화면으로 가 버림(판 v 에서 실제로 그랬음)
      if (webLand() && !W.__TRP && /[?&]start=1(&|$)/.test(location.search) && !/(^#|&)demo=/.test(location.hash || '')) { try { sss(LKK, null); sss(DK, null); sss('sl:cdtour', null); } catch (e) {} }
      if (lookOn() && !W.__TRP) { D.write('<script src="' + FILES.look + '"><\/script>'); return; }   // 운영판 둘러보기: look.js 가 받아서 다시 boot
      //  (12/19 54) 둘러보기(look) 중에는 새 통로 화면(cd.js)을 띄우지 않음 — 로그인한 사람이 둘러보기를 열면 cd.js 가 같이 떠서 진짜 현장 연결로 미리 받기·현장 정보 부르기를 하고,
      //   견본 답이 진짜 현장 저장 자리에 들어가 나간 뒤 견본 숫자·타일이 보였음. 주소의 #demo= 는 readHash 가 아래에서 읽으므로 여기서 먼저 봄
      var lookPend = !!(FILES.look && !FILES.demo && /(^#|&)demo=/.test(location.hash || ''));
      if (FILES.cd && !lookOn() && !lookPend) { var cq = location.search; if (/[?&]cd=0/.test(cq)) lss('sl:cd', null); else if (/[?&]cd=1/.test(cq)) lss('sl:cd', 1); else if (startCd(cq)) lss('sl:cd', 1); else if (cdLand(cq)) { HC.remove('sl-app'); HC.add('sl-land'); regSW(); return; } if (lsg('sl:cd') && !W.__CDP) { D.write('<script src="' + FILES.cd + '"><\/script>'); return; } }   // P2 새 통로 모드: 개발판에만 FILES.cd
      if (FILES.lc && lsg('sl:lc') && !W.__LCP) { D.write('<script src="' + FILES.lc + '"><\/script>'); return; }   // v12.61 폰 안 모드: lc.js 가 받아서 다시 boot
      W.addEventListener('hashchange', function () { if (linkHash(location.hash || '')) location.reload(); });   // 열린 화면에서 새 링크(#u=…·#clear)를 열면 다시 읽음 — (v13.02) 같은 쪽 안 링크(#위치)는 다시 읽지 않음
      var hk = readHash();
      if (lookOn() && !W.__TRP) { D.write('<script src="' + FILES.look + '"><\/script>'); return; }
      if (hk === 'clear') { regSW(); return screen('clear'); }
      if (hk === 'switch') { regSW(); return screen('switch'); }
      var c = conn();
      if (!c && !demoOn() && hk !== 'clear') { var ac = aLoad(); if (ac) { lss(CK, ac); c = conn(); } }   // v12.60 새 폰: 앱 백업에서 되살린 연결
      if (!c && demoOn()) { regSW(); return demoStart((ssg(DK) || {}).m); }
      if (!c) { regSW(); if (!W.FacAndroid && !(W.navigator && W.navigator.standalone) && !(W.matchMedia && W.matchMedia('(display-mode: standalone)').matches)) { HC.remove('sl-app'); if (FILES.cd && !hk && !lsg('sl:cd') && !/[?&]start=1/.test(location.search) && D.documentElement.getAttribute('data-land') === '1') { HC.add('sl-land'); return; } }   /* (15b-pub · 결정 2절) 처음 온 사람(연결·새 구조 기억 없음)은 첫 화면 = 메인 화면. [시험판 시작하기](?start=1)·앱·홈 화면 앱은 그대로 */ if (FILES.start) return startScreens(hk === 'badlink' ? 'badlink' : /^start:/.test(hk) ? hk.slice(6) : ''); return screen(hk === 'badlink' ? 'badlink' : 'none'); }
      if (/^start:/.test(hk) && FILES.start) { regSW(); return startScreens(hk.slice(6)); }
      var raw = lsg(CK); if (raw && raw.bad && c.u !== DEMO_U && c.m !== 'vendor') { regSW(); return screen('bad', raw.msg); }   // v12.54 끊긴 저장 연결이 있어도 체험·업체 화면은 열림
      var nav = ssg(NK) || { stay: 0, go: '' };
      var b = bootOf(c, nav.stay);
      if (b && b.r && b.r.m && (b.r.m !== c.m || b.r.k !== c.k)) {   // 관리 화면을 열면 팀 화면으로 가도록 해 둔 현장
        c = { u: c.u, k: b.r.k, m: b.r.m, v: c.v }; setConn(c); nav = { stay: 0, go: nav.go };
      }
      if (b && b.r) return start(c, b, nav);
      regSW(); screen('loading');
      var lt1 = setTimeout(function () { var x = D.querySelector('#sl .sl-c'); if (!x || D.getElementById('sl-rc')) return; var m = D.createElement('div'); m.className = 'sl-m'; m.textContent = '오래 걸리면 구글 연결이 끝났을 수 있어요. 아래 단추를 눌러 주세요.'; var bt = D.createElement('button'); bt.id = 'sl-rc'; bt.textContent = '다시 연결'; bt.onclick = function () { bt.textContent = '연결하는 중…'; }; x.appendChild(m); x.appendChild(bt); }, 2500);
      var lt2 = setTimeout(function () { var x = D.querySelector('#sl .sl-c'); if (!x || D.getElementById('sl-rl')) return; var bt = D.createElement('button'); bt.id = 'sl-rl'; bt.className = 'sl-g'; bt.textContent = '다시 시도'; bt.onclick = function () { location.reload(); }; x.appendChild(bt); }, 8000);
      fetchBoot(c, nav).then(function (j) { clearTimeout(lt1); clearTimeout(lt2); return j; }, function (e) { clearTimeout(lt1); clearTimeout(lt2); throw e; }).then(function (j) {
        if (j && j.ok && j.r) { storeBoot(c, nav, j.r); location.reload(); return; }
        if (j && (j.bad || j.gone)) { lss(CK, Object.assign(conn() || {}, { bad: 1, msg: String(j.error || '') })); return screen('bad', j.error); }
        screen('error', (j && j.error) || '알 수 없는 오류');
      }, function (e) { screen('error', /NetworkError/.test(String(e && e.message)) ? '인터넷 연결을 확인하고 다시 시도해 주세요.' : String(e && e.message || e)); });
    }
  };
})();
