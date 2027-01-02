




(function () {
  'use strict';
  var V = '066541387f', FILES = {"admin":{"css":"admin.css?v=2df9e50ae4","ui":["admin.ui.js?v=3ec6ec79a6","admin.ui.m.js?v=c5d8d16fd4"],"js":["admin.js?v=97e7fc0267","admin.m.js?v=96b67c6187"]},"team":{"css":"team.css?v=662318dd89","ui":["team.ui.js?v=33891c4321","team.ui.m.js?v=2d25b671ca"],"js":["team.js?v=a5df83c010","team.m.js?v=16c7e26f05"]},"start":"start.js?v=ce1805e080","vendor":"vendor.js?v=7d2d4cb9a2","fc":"fc.js?v=ca642d05a8","wt":"wt.js?v=cd3c7bfe7b","jq":"jq.js?v=4b0145676e","sx":"sx.js?v=92f72505a3","sub":"sub.js?v=a32c6b98ff","cd":"cd.js?v=b05280f290","lc":"lc.js?v=324f0d57fb","look":"look.js?v=7fb6471e36"}, DEV = false, EXEC_HOSTS = [];
  var W = window, D = document, CK = 'sl:conn', NK = 'sl:nav', BOOT_AGE = 15 * 60 * 1000;

  var DK = 'sl:demo', DEMO_U = 'https://demo.invalid/exec';
  function demoOn() { return !!(FILES.demo && ssg(DK)); }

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

  function normU(u) {
    u = String(u || '').trim(); if (!u) return '';
    if (u === DEMO_U) return demoOn() ? DEMO_U : '';
    if (/^AKfy[\w-]{20,}$/.test(u)) return 'https://script.google.com/macros/s/' + u + '/exec';
    var x; try { x = new URL(u); } catch (e) { return ''; }
    if (!/\/exec$/.test(x.pathname) || x.username || x.password || x.port) { if (!(DEV && x.port)) return ''; }

    if (x.protocol === 'https:' && x.hostname === 'script.google.com' && /^\/(a\/macros\/[\w.\-]+|macros)\/s\/[\w-]{20,}\/exec$/.test(x.pathname)) return x.origin + x.pathname;
    if (x.protocol === 'https:' && EXEC_HOSTS.indexOf(x.hostname) >= 0) return x.origin + x.pathname;
    if (DEV && x.protocol === 'http:' && /^(127\.0\.0\.1|localhost)$/.test(x.hostname)) return x.origin + x.pathname;
    return '';
  }
  function depId(u) { var m = /\/s\/([\w-]{20,})\/exec$/.exec(String(u || '')); return m ? m[1] : ''; }

  var VK = 'sl:vend';
  function okVKey(k) { return /^v[0-9a-f]{32}$/.test(String(k || '')); }
  function conn() {
    var tp = W.__TRP && W.__TRP.conn(); if (tp) return tp;
    var cd = W.__CDP && W.__CDP.conn(); if (cd) return cd;
    var lc = W.__LCP && W.__LCP.conn(); if (lc) return lc;
    if (demoOn()) { var d = ssg(DK); return d && okKey(d.k) ? { u: DEMO_U, k: d.k, m: d.m === 'admin' ? 'admin' : d.m === 'vendor' ? 'vendor' : 'team', v: '' } : null; }
    var vd = ssg(VK); if (vd && okVKey(vd.k) && normU(vd.u) === vd.u) return { u: vd.u, k: vd.k, m: 'vendor', v: '' };
    var c = lsg(CK); return c && c.u && okKey(c.k) && normU(c.u) === c.u ? c : null;
  }
  function setConn(c) { if (W.__TRP && c.u === W.__TRP.u) return;
    if (W.__CDP && c.u === W.__CDP.u) { if (W.__CDP.view) W.__CDP.view(c); return; }
    if (c.u === DEMO_U) { sss(DK, { m: c.m === 'admin' ? 'admin' : c.m === 'vendor' ? 'vendor' : 'team', k: c.k }); return; } if (c.m === 'vendor') { sss(VK, { u: c.u, k: c.k }); return; } lss(CK, { u: c.u, k: c.k, m: c.m === 'team' ? 'team' : 'admin', v: c.v === 'desk' ? 'desk' : '' }); aSave({ u: c.u, k: c.k, m: c.m === 'team' ? 'team' : 'admin' }); }

  function aSave(o) { try { if (W.FacAndroid && W.FacAndroid.saveConn) W.FacAndroid.saveConn(o ? JSON.stringify(o) : ''); } catch (e) {} }
  function aLoad() { try { var t = W.FacAndroid && W.FacAndroid.loadConn && W.FacAndroid.loadConn(); var o = t ? JSON.parse(t) : null; return o && normU(o.u) === o.u && o.u !== DEMO_U && okKey(o.k) ? { u: o.u, k: o.k, m: o.m === 'team' ? 'team' : 'admin', v: '' } : null; } catch (e) { return null; } }
  function vendOn() { return !!ssg(VK) || ((ssg(DK) || {}).m === 'vendor'); }
  function bget(k) { return demoOn() || vendOn() || lookOn() ? ssg(k) : lsg(k); }
  function bset(k, v) { if (demoOn() || vendOn() || lookOn()) sss(k, v); else lss(k, v); }
  var RTV = (function () { try { var m = /[?&]v=([\w-]+)/.exec((D.currentScript && D.currentScript.src) || ''); return m ? m[1] : ''; } catch (e) { return ''; } })();
  function bootKey(c, stay) { return 'sl:boot:' + h32(c.u + '|' + c.m + '|' + c.k + '|' + (c.v || '') + '|' + (stay ? 's' : '') + '|' + RTV); }


  var NETERR = 'NetworkError: Connection failure due to HTTP 0';

  var PUB = 'https://aisc.company/', INAPP = location.hostname === 'appassets.androidplatform.net', LEG = ["https://neyounge.github.io/sisulerp/"];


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

  var DW = null, DQ = {}, DN = 0, DINIT = null;
  function dmsg(m) { return new Promise(function (ok, bad) { m.id = ++DN; var t = setTimeout(function () { delete DQ[m.id]; bad(new Error('체험 화면이 늦어요. 다시 시도해 주세요')); }, 15000); DQ[m.id] = function (d) { clearTimeout(t); if (d.ok) ok(d); else bad(new Error('체험 화면을 준비하지 못했어요')); }; DW.postMessage(m); }); }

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

  var SNAP = null;
  function demoKeep() { return demoInit().then(function () { return dmsg({ op: 'dump' }); }).then(function (d) { try { W.sessionStorage.setItem('sl:dfs', JSON.stringify(d.r)); } catch (e) {} }, function () {}); }
  function demoPost(body) {
    return demoInit().then(function () { return dmsg({ op: 'post', engine: FILES.demo.e, body: body }); }).then(function (d) {
      var j = null; try { j = JSON.parse(d.text); } catch (e) {} if (!j || typeof j !== 'object') throw new Error('체험 화면 응답을 읽지 못했어요'); return j;
    });
  }
  function post(u, body) {
    try { if (body && typeof body === 'object' && !body.pb && base()) body.pb = base(); } catch (e) {}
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



  var BZ = { b: null, t: 0, n: 0 }, BZRD = /(List|Load|Get|Mine|Info|Find|Search|Read|Hist|Peek|Pull|Boot|Poll|Ping|Ask|View)$|^(get|list|load|read|find|init|boot|feat|hist|ask|search)/;




  var BZRD2 = /^(?:dat(?:CwPrev|Lv|Ai|AiModels|List|Dong|Terms|Store|Saved|Quota|Use|UseStats|Fee|FeeTrend|Card|Guide|Find|FindOf|FireOf|Vacant|UnitHist|Brief|Folder)|mcal|cfgMcal|ctrl|team)$/;
  function bzRead(fn) { fn = String(fn || ''); return fn === '@open' || BZRD.test(fn) || BZRD2.test(fn); }

  function bzShut(b) { var t = String(b.textContent || '').replace(/\s+/g, ''), l = String(b.getAttribute('aria-label') || '') + ' ' + String(b.getAttribute('title') || ''); return /^(×|✕|✖|x|X|닫기|취소)$/.test(t) || /닫기/.test(l); }
  function bzOk(b) { if (!b || b.disabled || b.hasAttribute('data-nobusy') || /^t-/.test(b.id || '') || bzShut(b)) return false; try { if (b.closest('nav,[role=tablist],#tabs,#ui3-nav,.bnav')) return false; } catch (e) {} return true; }

  function bzClick(e) { var b = null; try { b = e.target && e.target.closest ? e.target.closest('button') : null; } catch (x) {} BZ.b = bzOk(b) ? b : null; BZ.t = BZ.b ? Date.now() : 0; }

  var BZMK = /Print$/;
  function bzWord(fn) { fn = String(fn || ''); return bzRead(fn) ? '불러오는 중…' : BZMK.test(fn) ? '만드는 중…' : /send|talk|post|mail/i.test(fn) ? '보내는 중…' : '저장 중…'; }

  function bzOpen(b) { if (!b) return false; var t = String(b.textContent || '').replace(/\s+/g, ''), l = String(b.getAttribute('aria-label') || '') + ' ' + String(b.getAttribute('title') || ''); return b.id === 'cd-gear' || (!t && /설정|열기|보기|메뉴/.test(l)) || /^(⚙️?|설정|열기|보기|더보기|자세히)$/.test(t); }

  function bzSibs(b) { var p = b.parentElement; if (!p) return []; var a = [].filter.call(p.children, function (x) { return x !== b && x.tagName === 'BUTTON'; }); return a.length && a.length <= 3 ? a.filter(function (x) { return x.__bzs ? true : !x.disabled && bzOk(x); }) : []; }
  function bzPill() {
    var p = D.getElementById('bz-pill');

    var cp = D.querySelector('#hm .hm-sv, #th .th-sv');
    if (cp && cp.offsetParent) {
      if (p) p.remove();
      if (BZ.n) { if (cp.__t0 == null) cp.__t0 = cp.textContent; cp.textContent = BZ.w || '저장 중…'; }
      else if (cp.__t0 != null) { cp.textContent = cp.__t0; cp.__t0 = null; try { W.dispatchEvent(new Event('sl-wq')); } catch (e) {} }
      return;
    }
    if (!BZ.n) { if (p) p.remove(); return; }
    if (p || !D.body) return; p = D.createElement('div'); p.id = 'bz-pill'; p.setAttribute('role', 'status'); p.textContent = BZ.w || '저장 중…';
    p.style.cssText = 'position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483000;background:rgba(30,30,30,.86);color:#fff;font-size:13px;padding:7px 14px;border-radius:999px;pointer-events:none';
    D.body.appendChild(p);
  }

  function bzCss() { if (D.getElementById('bz-css') || !D.head) return; var st = D.createElement('style'); st.id = 'bz-css'; st.textContent = 'button.ui-bb[data-bzl]{color:inherit!important}button.ui-bb[data-bzl]::after{content:none!important;display:none!important}'; D.head.appendChild(st); }
  function bzStart(fn) {
    if (!BZ.t || Date.now() - BZ.t > 800) return null;
    var b = BZ.b, op = bzOpen(b), w = op ? '불러오는 중…' : bzWord(fn), tk = { b: null, done: 0, rd: op || bzRead(fn), sb: [] }; if (!tk.rd) { BZ.n++; BZ.w = w; }
    if (b && b.isConnected) {
      tk.b = b;
      if (!tk.rd) bzSibs(b).forEach(function (x) { x.disabled = true; x.__bzs = (x.__bzs || 0) + 1; tk.sb.push(x); });
      if (!b.__bz) {
        b.__bz = 0; b.__bzd = b.disabled; b.disabled = true; b.setAttribute('aria-busy', 'true'); b.setAttribute('data-bzl', '1'); bzCss();

        var own = /중…\s*$|중\.\.\.\s*$/.test(String(b.textContent || '')), bare = op && !String(b.textContent || '').trim();
        if (own || bare) {}
        else if (!b.firstElementChild && b.textContent.length <= 24) { b.__bzt = b.textContent; b.textContent = w; }
        else { var m = D.createElement('small'); m.setAttribute('data-bz', '1'); m.textContent = w; m.style.cssText = 'display:block;font-size:11px;opacity:.75'; b.appendChild(m); }
      }
      b.__bz++;
    }
    setTimeout(function () { if (!tk.done && !tk.rd && (!tk.b || !tk.b.isConnected)) bzPill(); }, 400);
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
        var a = [].slice.call(arguments), bz = null; try { bz = bzStart(n === 'teamApi' || n === 'appApi' ? a[1] : n); var fn0 = n === 'teamApi' || n === 'appApi' ? a[1] : n; if (!bz && BZMK.test(String(fn0 || ''))) bz = { hold: bzHold('만드는 중…', 60000) }; } catch (e) {}
        api(n, a).then(function (r) { try { bzEnd(bz); } catch (e) {} if (s) setTimeout(function () { s(r, u); }, 0); },
          function (e) { try { bzEnd(bz); } catch (x) {} setTimeout(function () { if (f) f(e, u); else if (W.console) console.error(e && e.message); }, 0); });
      };
    } });
  }
  function installRun() {
    W.google = W.google || {}; W.google.script = W.google.script || {};
    W.google.script.run = mk(null, null, undefined);
    try { if (!W.__bzOn) { W.__bzOn = 1; D.addEventListener('click', bzClick, true); } } catch (e) {}
    W.google.script.host = W.google.script.host || { close: function () {}, setHeight: function () {}, setWidth: function () {}, editor: { focus: function () {} } };
  }
  function fetchBoot(c, nav) { return post(c.u, { kind: 'boot', k: c.k, m: c.m, v: c.v || '', stay: nav && nav.stay ? 1 : 0 }); }

  function bootKey0(c, stay) { return 'sl:boot:' + h32(c.u + '|' + c.m + '|' + c.k + '|' + (c.v || '') + '|' + (stay ? 's' : '')); }
  function bootOf(c, stay) {
    var b = bget(bootKey(c, stay)); if (b && b.r) return b;
    var o = bget(bootKey0(c, stay)); if (o && o.r && (!o.r.m || o.r.m === c.m)) return { r: o.r, t: 0 };
    if (!stay) return b;
    var b0 = bget(bootKey(c, 0)); return b0 && b0.r && (!b0.r.m || (b0.r.m === c.m && (!b0.r.k || b0.r.k === c.k))) ? b0 : b;
  }
  function storeBoot(c, nav, r) {
    var t = { r: r, t: Date.now() };
    bset(bootKey(c, nav && nav.stay), t); try { bset(bootKey0(c, nav && nav.stay), t); } catch (e) {}
    if (r && r.m && (r.m !== c.m || r.k !== c.k)) { var c2 = { u: c.u, k: r.k, m: r.m, v: c.v }; bset(bootKey(c2, false), t); }
  }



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
    if (W.__CDP && c.u === W.__CDP.u && W.__CDP.mine && x.origin + x.pathname === base() && /[#&]u=/.test(x.hash || '')) {
      try { var hp0 = new URLSearchParams(x.hash.slice(1)), x2 = new URL(hp0.get('u') || ''); ['k', 'm', 'v', 'stay'].forEach(function (n) { if (hp0.get(n)) x2.searchParams.set(n, hp0.get(n)); }); if (W.__CDP.mine(x2)) x = x2; } catch (e) {}
    }
    if (x.origin + x.pathname === base() && (x.hash || '').length > 2 && /[#&]u=/.test(x.hash) && /[#&]k=/.test(x.hash)) { location.replace(x.href); return true; }
    if (target && !/^_(top|self|parent)$/.test(target)) return false;
    var cdOk = !!(W.__CDP && c.u === W.__CDP.u && W.__CDP.mine && W.__CDP.mine(x));
    var nu = normU(x.origin + x.pathname); if (!nu && !cdOk) return false;
    if (!(cdOk || nu === c.u || (depId(nu) && depId(nu) === depId(c.u)))) return false;
    var k = x.searchParams.get('k'), m = x.searchParams.get('m') || '', v = x.searchParams.get('v') || '';
    if (!okKey(k) || (m && m !== 'team')) return false;
    setConn({ u: c.u, k: k, m: m === 'team' ? 'team' : 'admin', v: v === 'desk' ? 'desk' : '' });
    sss(NK, { stay: x.searchParams.get('stay') ? 1 : 0, go: /^go:[a-z]+$/.test(v) ? v.slice(3) : '' });
    location.replace(location.pathname + location.search);
    return true;
  }
  function installNav() {
    var oo = W.open;
    W.open = function (url, target) { try { if (W.__SLLGPASS && /^https:\/\/accounts\.google\.com\//.test(String(url || ''))) return oo.apply(W, arguments); if (url && navTo(url, target)) return W; } catch (e) {} return oo.apply(W, arguments); };
    D.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
      if (navTo(a.getAttribute('href'), a.getAttribute('target') || '_self')) e.preventDefault();
    }, true);
  }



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

  function demoBar() {
    if (D.getElementById('sl-demo')) return;
    var st = D.createElement('style');
    st.textContent = ':root{--sl-dh:52px}html.sl-dmin{--sl-dh:40px}' +
      'nav,.comp,#adbar,.ux-bottom{margin-bottom:var(--sl-dh)!important}#toast{margin-bottom:var(--sl-dh)!important}.pc{margin-bottom:var(--sl-dh)}' +
      '#sl-demo{position:fixed;left:0;right:0;bottom:0;z-index:6;height:calc(var(--sl-dh) + env(safe-area-inset-bottom));box-sizing:border-box;padding:0 8px env(safe-area-inset-bottom) 16px;display:flex;align-items:center;gap:4px;background:#134e4a;color:#fff;font:600 14px/1.3 SisulSans,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}' +
      '#sl-demo .t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#sl-demo button{min-height:40px;padding:0 12px;border:0;border-radius:12px;background:transparent;color:#ccfbf1;font:inherit;white-space:nowrap;cursor:pointer}' +
      '#sl-demo button.p{background:#fff;color:#0f766e}#sl-demo button.i{min-width:40px;padding:0;display:flex;align-items:center;justify-content:center}' +
      'html.sl-dmin #sl-demo{justify-content:center;padding-left:8px}html.sl-dmin #sl-demo .t,html.sl-dmin #sl-demo .x,html.sl-dmin #sl-demo .p,html.sl-dmin #sl-demo .i,html.sl-dmin #sl-demo .v{display:none}#sl-demo .chip{display:none}' +
      '@media (max-width:480px){#sl-demo .l{display:none}#sl-demo{gap:2px;padding-left:10px}#sl-demo button{padding:0 8px;font-size:13px}}@media (max-width:359px){#sl-demo .v{display:none}}html.sl-dmin #sl-demo .chip{display:flex;align-items:center;gap:6px;min-height:32px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;font-size:12.5px}';
    D.head.appendChild(st);
    var dlook = lookOn(), dmode = ((dlook ? ssg(LKK) : ssg(DK)) || {}).m === 'admin' ? 'admin' : 'team';
    var b = D.createElement('div'); b.id = 'sl-demo'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', '체험 안내');
    var chev = function (up) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6') + '"/></svg>'; };
    b.innerHTML = '<span class="t">체험 중<span class="l"> · 예시 자료예요</span></span><button type="button" class="x" aria-label="체험 그만하기">그만하기</button><button type="button" class="p">시험판 시작하기</button><button type="button" class="i" aria-label="체험 띠 접기">' + chev(false) + '</button><button type="button" class="chip" aria-label="체험 띠 펼치기">체험 중 ' + chev(true) + '</button>' + '<button type="button" class="v">' + (dmode === 'admin' ? '직원 화면' : '개인 화면') + '</button>';
    var bs = b.querySelectorAll('button'), H = D.documentElement;
    var vb = b.querySelector('.v'); if (vb) vb.onclick = function () { var to = dmode === 'admin' ? 'team' : 'admin'; if (dlook) sss(LKK, { m: to }); else sss(DK, { m: to, k: '' }); location.replace(location.pathname); };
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

  function startScreens(kind) {
    W.__SL._ = { esc: esc, normU: normU, okKey: okKey, conn: conn, setConn: setConn, clearAll: clearAll, lsg: lsg, lss: lss, ssg: ssg, sss: sss, demo: FILES.demo ? function (m) { sss(DK, { m: m || 'team', k: '' }); location.replace(location.pathname); } : FILES.look ? function () { sss(LKK, { m: 'admin' }); try { W.sessionStorage.setItem('sl:orgfirst', '1'); } catch (e) {} location.replace(location.pathname); } : null, look: !FILES.demo && !!FILES.look, V: V, PUB: PUB, INAPP: INAPP };
    D.write('<script src="' + FILES.start + '"><\/script><script>__ST.show(' + JSON.stringify(String(kind || '')) + ')<\/script>');
  }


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
        d.querySelector('button').onclick = askClear; if (W.__CDP) { d.style.display = 'none'; d.hidden = true; } s.appendChild(d);
        if (id === 'p-help' || id === 'p-set') { var g = D.createElement('div'); g.className = 'card sl-clear2'; g.innerHTML = '<b>도움말 · 자료 지우기</b><div class="mt" style="margin:4px 0 8px">자주 묻는 질문과 내 자료 지우는 방법을 볼 수 있어요.</div><div class="bt"><button class="m" type="button">도움말</button> <button class="m" type="button">자료 지우는 방법</button></div>';
          var gb = g.querySelectorAll('button'); gb[0].onclick = function () { location.assign('help.html'); }; gb[1].onclick = function () { location.assign('delete.html'); }; s.appendChild(g); }
      };
      put();
      try { new MutationObserver(function () { if (!s.querySelector('.sl-clear')) setTimeout(put, 50); }).observe(s, { childList: true }); } catch (e) {}
    });
  }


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





  function webLand() { return (D.documentElement.getAttribute('data-land') || '') === '1' && !W.FacAndroid && !INAPP; }
  function startCd(q) { return webLand() && /[?&]start=1(&|$)/.test(q) && !linkHash(location.hash || '') && !conn() && !lsg('sl:lc') && !aLoad(); }








  var LG_SC = ['https://www.googleapis.com/auth/drive.appdata', 'https://www.googleapis.com/auth/userinfo.email'], LG = { s: 0 };
  function lgCid() { var a = D.getElementById('sl-try'), c = a ? a.getAttribute('data-cid') || '' : ''; return /^[\w-]+\.apps\.googleusercontent\.com$/.test(c) ? c : ''; }
  function lgGis() { return W.google && W.google.accounts && W.google.accounts.oauth2; }
  function lgTokOk() { var t = lsg('sl:cdt'); return !!(t && t.t && Date.now() < t.e - 120000); }
  function lgIab() { return /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp|; wv\)/i.test(navigator.userAgent || ''); }

  function lgPlain() { return !webLand() || !D.documentElement.classList.contains('sl-land') || lgIab() || !!conn() || !!lsg('sl:lc') || !!aLoad() || !!lsg('sl:cdk') || lgTokOk() || !!ssg('sl:cdsw') || !lgCid(); }
  function lgLoad() { if (lgGis() || LG.s || lgPlain()) return; LG.s = 1; var s = D.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onerror = function () { LG.s = 0; }; (D.head || D.documentElement).appendChild(s); }
  function lgGo() { location.assign(location.pathname + '?start=1'); }
  function lgTok(r) {
    var G = lgGis();
    if (!r || r.error || !r.access_token) { sss('sl:cdgo', 'fail'); return lgGo(); }
    if (G && G.hasGrantedAllScopes && !G.hasGrantedAllScopes.apply(null, [r].concat(LG_SC))) { sss('sl:cdgo', 'scope'); return lgGo(); }
    lss('sl:cdt', { t: r.access_token, e: Date.now() + (Number(r.expires_in) || 3600) * 1000, sc: 0 });
    try { W.localStorage.removeItem('sl:cdacct'); } catch (e) {}
    lss('sl:cd', 1); lgGo();
  }

  function lgLink(e) { var a = e.target && e.target.closest ? e.target.closest('a#sl-try, a.jt-sb, a.jw-go') : null; return a && /[?&]start=1$/.test(a.getAttribute('href') || '') ? a : null; }
  function lgClick(e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !lgLink(e)) return;
    var HC = D.documentElement.classList, cg = D.getElementById('cd-go');
    if (HC.contains('sl-pre') && cg && !cg.disabled) { e.preventDefault(); cg.click(); return; }
    if (lgPlain()) return;
    var G = lgGis(); if (!G) return;
    e.preventDefault();
    try {
      G.initTokenClient({ client_id: lgCid(), scope: LG_SC.join(' '), include_granted_scopes: false, callback: lgTok,
        error_callback: function () { lgGo(); } }).requestAccessToken({ prompt: 'consent' });
    } catch (x) { lgGo(); }
  }
  try {
    D.addEventListener('click', lgClick, true);
    ['pointerover', 'touchstart', 'focusin'].forEach(function (t) { D.addEventListener(t, function (e) { if (lgLink(e)) lgLoad(); }, { capture: true, passive: true }); });
    W.addEventListener('load', function () { setTimeout(lgLoad, 800); });
  } catch (e) {}





  function lgTourOk() { return webLand() && !lgIab() && !lsg(CK) && !lsg('sl:lc') && !aLoad() && !lsg('sl:cdk') && !lgTokOk() && !ssg('sl:cdsw') && !!lgCid(); }
  W.__SLLG = {
    pre: function () { if (lgGis() || LG.s || !lgTourOk()) return; LG.s = 1; var s = D.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onerror = function () { LG.s = 0; }; (D.head || D.documentElement).appendChild(s); },
    go: function (before) {
      var G = lgGis(); if (!G || !lgTourOk()) return false;
      var bf = function () { try { if (before) before(); } catch (e) {} };
      try {
        W.__SLLGPASS = 1;
        G.initTokenClient({ client_id: lgCid(), scope: LG_SC.join(' '), include_granted_scopes: false, callback: function (r) { bf(); lgTok(r); },
          error_callback: function () { bf(); lgGo(); } }).requestAccessToken({ prompt: 'consent' });
        W.__SLLGPASS = 0;
        return true;
      } catch (x) { W.__SLLGPASS = 0; return false; }
    }
  };


  function cdLand(q) { return webLand() && !/[?&](cd|start)=1(&|$)/.test(q) && lsg('sl:cd') && !lsg('sl:cdacct') && !lsg('sl:cdk') && !lsg('sl:cdt') && !ssg('sl:cdtour') && !lsg(CK) && !lsg('sl:lc') && !linkHash(location.hash || '') && !(W.navigator && W.navigator.standalone) && !(W.matchMedia && W.matchMedia('(display-mode: standalone)').matches); }


  function joinHash() {
    var h = location.hash || ''; if (!/^#tj=/.test(h)) return;
    var p = null; try { p = new URLSearchParams(h.slice(1)); } catch (e) { p = null; }
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
    var tf = p ? String(p.get('tj') || '') : '', tn = p ? String(p.get('tn') || '') : '';
    if (!/^[\w-]{10,200}$/.test(tf) || !/^n1\.[\w-]{40,4000}$/.test(tn)) return;
    lss('sl:cdjoin', { tf: tf, tn: tn, at: Date.now() }); if (FILES.cd) lss('sl:cd', 1);
  }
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
    if (p.has('demo') && FILES.look) { sss(LKK, { m: p.get('demo') === 'admin' ? 'admin' : 'team' }); try { W.sessionStorage.setItem('sl:orgfirst', '1'); } catch (e) {} try { history.replaceState(history.state, '', location.pathname); } catch (e) {} return ''; }
    if (p.has('vendors')) return 'vendors';
    if (!p.has('u') && !p.has('k')) return '';
    var u = normU(p.get('u')), k = p.get('k'), m = p.get('m'), v = p.get('v') || '';
    if (m === 'vendor') return 'badlink';
    if (!u || !okKey(k)) return 'badlink';
    var nc = { u: u, k: k, m: m === 'team' ? 'team' : 'admin', v: v === 'desk' ? 'desk' : '' }, nav = { stay: p.get('stay') ? 1 : 0, go: /^go:[a-z]+$/.test(v) ? v.slice(3) : '' }, old = conn();
    if (old && old.u !== u) { sss('sl:pend', { c: nc, nav: nav }); return 'switch'; }
    setConn(nc); sss(NK, nav); if (p.get('moved')) sss('sl:moved', 1);
    return '';
  }

  function regSW(warm) {
    try {
      if (INAPP || /FacilityApp\//.test(navigator.userAgent)) return;
      if (!('serviceWorker' in navigator) || !/^https:|^http:\/\/(127\.0\.0\.1|localhost)/.test(location.href)) return;
      navigator.serviceWorker.register('sw.js').catch(function () {});


      var had = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!had) return; var ae = D.activeElement, busy = ae && (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable);
        var n = 0; try { n = +(W.sessionStorage.getItem('sl:swrl') || 0); } catch (e) {}
        if (busy || n >= 1) return; try { W.sessionStorage.setItem('sl:swrl', String(n + 1)); } catch (e) {} location.reload();
      });

      if (warm) navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage({ warm: warm }); }).catch(function () {});
    } catch (e) {}
  }

  function start(c, b, nav) {
    var r = b.r;
    W.__B = { K: c.k, SITE: r.SITE || '', ME: r.ME || null, ADS: r.ADS || null, UI: r.UI || { labels: {}, hide: [] }, DESK: c.v === 'desk', GO: nav.go || '', OWN: r.OWN || '', scope: r.scope || '' };
    W.__LS = (c.m === 'team' ? '?m=team&k=' : '?k=') + c.k + (nav.stay ? '&stay=1' : '');
    if (nav.go) sss(NK, { stay: nav.stay, go: '' });
    installRun(); installNav();
    D.title = r.title || '시설ERP';
    if (c.m === 'vendor') { W.__VEND = { k: c.k, site: r.SITE || '', shell: 1, demo: c.u === DEMO_U ? 1 : 0, u: c.u === DEMO_U ? '' : c.u }; D.write('<script src="' + FILES.vendor + '"><\/script>'); if (c.u === DEMO_U) D.addEventListener('DOMContentLoaded', demoBar); return; }
    var F = FILES[c.m], i = r.scope === '개인업무' && F.ui.length > 1 ? 1 : 0;
    D.write('<link rel="stylesheet" href="' + F.css + '"><script src="' + F.ui[i] + '"><\/script><script src="' + F.js[Math.min(i, F.js.length - 1)] + '"><\/script>' + (FILES.sx ? '<script src="' + FILES.sx + '"><\/script>' : ''));
    D.addEventListener('DOMContentLoaded', function () { setTimeout(addClearCard, 600); if (ssg('sl:moved')) { sss('sl:moved', null); setTimeout(function () { try { W.toast('새 주소(' + location.host + ')로 옮겼어요. 홈 화면 아이콘도 새로 추가해 주세요', 6000); } catch (e) {} }, 1500); } if (c.u === DEMO_U) demoBar(); });
    if (c.u === DEMO_U && c.m !== 'vendor') demoInit().then(function (r) { var want = c.m === 'admin' ? r.admin : r.owner; if (want && want !== c.k) { sss(DK, { m: c.m, k: '' }); location.reload(); } }, function () {});
    W.addEventListener('load', function () {
      regSW([F.css, F.ui[i], F.js[Math.min(i, F.js.length - 1)]]);
      if (fakeU(c.u) || Date.now() - (b.t || 0) < BOOT_AGE) return;
      setTimeout(function () {
        var got = function (j) {
          if (j && j.ok && j.r) storeBoot(c, nav, j.r);
          else if (j && (j.bad || j.gone)) { var cc = conn(); if (cc) { cc.bad = 1; lss(CK, Object.assign(cc, { bad: 1, msg: String(j.error || '') })); } try { W.toast(String(j.error || '링크가 바뀌었어요'), 8000); } catch (e) {} }
        };
        try { W.google.script.run.withSuccessHandler(got).withFailureHandler(function () {}).pagesBoot({ k: c.k, m: c.m, v: c.v || '', stay: nav && nav.stay ? 1 : 0 }); }
        catch (e) { fetchBoot(c, nav).then(got, function () {}); }
      }, 2500);
    });
  }






  var CP_PH = '글·사진 남기기', CP_LAST = '';
  var CP_CSS = 'html.sxph.sxtm #p-home{padding-bottom:76px}';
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
      var r = e.getBoundingClientRect(); if (!(r.height > 0) || r.top < ih * 0.4 || r.bottom > ih + 2) return;
      seen++; if (r.top < top) top = r.top;
    });
    if (!seen || !(ih > 0)) return;
    var b = Math.max(0, Math.round(ih - top)), k = b + '|' + ih + '|' + c.offsetHeight;
    if (k === CP_LAST) return; CP_LAST = k;
    c.style.setProperty('bottom', b + 'px', 'important'); c.style.setProperty('margin-bottom', '0px', 'important'); c.__slb = b;

    if (t) {
      t.style.removeProperty('padding-bottom');
      var m = D.querySelector('main'), sp = D.getElementById('sx-bt-sp');
      var room = (m ? cpPx(W.getComputedStyle(m).paddingBottom) : 0) + (sp ? sp.offsetHeight : 0) + (D.body ? cpPx(W.getComputedStyle(D.body).paddingBottom) : 0);
      var need = Math.ceil(b + c.offsetHeight + 8 - room);
      if (need > cpPx(W.getComputedStyle(t).paddingBottom)) t.style.setProperty('padding-bottom', need + 'px', 'important');
    }
  }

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

    sw: function () { regSW(); },
    me: function () { var c = conn(); return c ? { m: c.m, demo: fakeU(c.u), lc: !!(W.__LCP && W.__LCP.conn()) } : null; }, nu: normU, F: FILES,

    bootWant: function () {
      var o = W.__CDP && W.__CDP.other ? W.__CDP.other() : null; if (!o || !okKey(o.k)) return [];
      var c = { u: W.__CDP.u, k: o.k, m: o.m === 'team' ? 'team' : 'admin', v: '' }, nav = { stay: o.stay ? 1 : 0 }, b = bootOf(c, nav.stay);
      if (b && b.r && Date.now() - (b.t || 0) < BOOT_AGE) return [];
      return [{ a: { k: c.k, m: c.m, v: '', stay: nav.stay }, put: function (j) { if (j && j.ok && j.r) storeBoot(c, nav, j.r); } }];
    },

    vpost: function (u, k, a, p) { var nu = u === DEMO_U && demoOn() ? DEMO_U : normU(u); if (!nu || !okVKey(k)) return Promise.reject(new Error('링크를 읽지 못했어요')); return post(nu, { kind: 'api', fn: 'vendorApi', args: [k, a, p || {}] }).then(function (j) { if (j && j.ok) return j.r; throw new Error(String((j && j.error) || '오류')); }); },
    vopen: function (u, k) { var nu = normU(u); if (!nu || !okVKey(k)) return false; Object.keys(W.sessionStorage).forEach(function (x) { if (/^sl:boot:/.test(x)) sss(x, null); }); sss(VK, { u: nu, k: k }); location.replace(location.pathname); return true; },
    vlist: function () { sss(VK, null); location.replace(location.pathname + '#vendors'); },
    vsite: function () { var go = function () { sss(VK, null); if (demoOn()) { sss(DK, { m: 'team', k: '' }); } Object.keys(W.sessionStorage).forEach(function (x) { if (/^sl:boot:/.test(x)) sss(x, null); }); location.replace(location.pathname); }; if (demoOn()) demoKeep().then(go, go); else go(); },
    vdemo: function (k) { if (!demoOn() || !okVKey(k)) return; demoKeep().then(function () { Object.keys(W.sessionStorage).forEach(function (x) { if (/^sl:boot:/.test(x)) sss(x, null); }); sss(DK, { m: 'vendor', k: k }); location.replace(location.pathname); }); },
    boot: function () {
      var HC = D.documentElement.classList; HC.add('sl-app');
      if (legacyHop()) return;
      joinHash();

      if (/[?&]home=1(&|$)/.test(location.search) && (D.documentElement.getAttribute('data-land') || '') === '1' && !INAPP && !linkHash(location.hash || '')) { HC.remove('sl-app'); HC.add('sl-land'); regSW(); return; }


      if (webLand() && !W.__TRP && /[?&]start=1(&|$)/.test(location.search) && !/(^#|&)demo=/.test(location.hash || '')) { try { sss(LKK, null); sss(DK, null); sss('sl:cdtour', null); } catch (e) {} }
      if (lookOn() && !W.__TRP) { D.write('<script src="' + FILES.look + '"><\/script>'); return; }


      var lookPend = !!(FILES.look && !FILES.demo && /(^#|&)demo=/.test(location.hash || ''));
      if (FILES.cd && !lookOn() && !lookPend) { var cq = location.search; if (/[?&]cd=0/.test(cq)) lss('sl:cd', null); else if (/[?&]cd=1/.test(cq)) lss('sl:cd', 1); else if (startCd(cq)) lss('sl:cd', 1); else if (cdLand(cq)) { HC.remove('sl-app'); HC.add('sl-land'); regSW(); return; } if (lsg('sl:cd') && !W.__CDP) { D.write('<script src="' + FILES.cd + '"><\/script>'); return; } }
      if (FILES.lc && lsg('sl:lc') && !W.__LCP) { D.write('<script src="' + FILES.lc + '"><\/script>'); return; }
      W.addEventListener('hashchange', function () { if (linkHash(location.hash || '')) location.reload(); });
      var hk = readHash();
      if (lookOn() && !W.__TRP) { D.write('<script src="' + FILES.look + '"><\/script>'); return; }
      if (hk === 'clear') { regSW(); return screen('clear'); }
      if (hk === 'switch') { regSW(); return screen('switch'); }
      var c = conn();
      if (!c && !demoOn() && hk !== 'clear') { var ac = aLoad(); if (ac) { lss(CK, ac); c = conn(); } }
      if (!c && demoOn()) { regSW(); return demoStart((ssg(DK) || {}).m); }
      if (!c) { regSW(); if (!W.FacAndroid && !(W.navigator && W.navigator.standalone) && !(W.matchMedia && W.matchMedia('(display-mode: standalone)').matches)) { HC.remove('sl-app'); if (FILES.cd && !hk && !lsg('sl:cd') && !/[?&]start=1/.test(location.search) && D.documentElement.getAttribute('data-land') === '1') { HC.add('sl-land'); return; } }    if (FILES.start) return startScreens(hk === 'badlink' ? 'badlink' : /^start:/.test(hk) ? hk.slice(6) : ''); return screen(hk === 'badlink' ? 'badlink' : 'none'); }
      if (/^start:/.test(hk) && FILES.start) { regSW(); return startScreens(hk.slice(6)); }
      var raw = lsg(CK); if (raw && raw.bad && c.u !== DEMO_U && c.m !== 'vendor') { regSW(); return screen('bad', raw.msg); }
      var nav = ssg(NK) || { stay: 0, go: '' };
      var b = bootOf(c, nav.stay);
      if (b && b.r && b.r.m && (b.r.m !== c.m || b.r.k !== c.k)) {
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
