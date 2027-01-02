var __LZU={"plans":"admin.m.lz-plans.js?v=6ccd881911","pay":"admin.m.lz-pay.js?v=35f2a8f6a5","card":"admin.m.lz-card.js?v=e449d7fd08","who":"admin.m.lz-who.js?v=c04cdf95ca","ai":"admin.m.lz-ai.js?v=e9ddc54a59","lv":"admin.m.lz-lv.js?v=48812b37a8","mcal":"admin.m.lz-mcal.js?v=16408f1140","ntf":"admin.m.lz-ntf.js?v=ca1915aed2"},__LZS={};function __lzDone(n){var s=__LZS[n];if(!s)s=__LZS[n]={q:[]};s.ok=1;var q=s.q;s.q=[];if(s.t)clearTimeout(s.t);q.forEach(function(f){try{f()}catch(e){console.error(e)}})}
function __lz(n,cb){var s=__LZS[n]||(__LZS[n]={q:[]});if(s.ok)return cb();s.q.push(cb);if(s.el)return;var e=document.createElement("script");e.src=__LZU[n];e.async=true;s.el=e;s.t=setTimeout(function(){s.shown=1;try{toast("불러오는 중이에요",8000)}catch(x){}},300);e.onerror=function(){s.el=null;clearTimeout(s.t);s.q=[];try{toast("화면을 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요",6000)}catch(x){}};document.head.appendChild(e)}
const K=__B.K;const $=id=>document.getElementById(id);const E=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');function EJ(s){return E(s).replace(/'/g,'’').replace(/\\/g,'＼')};
const T=new Date(Date.now()+9*36e5).toISOString().slice(0,10);$('clock').textContent=T.slice(5).replace('-','/');$('ca-d').value=T;
(function () {
  try {
    if (!window.google || !google.script || !google.script.run || window.__fastOn) return;
    window.__fastOn = 1;
    var real = google.script.run;
    var BAT = { teamApi: 1, appApi: 1, pendApi: 1, memoApi: 1, pagesBoot: 1 };
    var READ = { favGet: 1, cw: 1, agreeGet: 1, emNow: 1, jfGet: 1, members: 1, datList: 1, datCards: 1, favApp: 1, signModes: 1, teamCw: 1, pm: 1, legal: 1, cal: 1, uni: 1, setupGet: 1, health: 1, list: 1, hrMe: 1, emList: 1, pdList: 1, eqList: 1, cnList: 1, meetList: 1, cmdList: 1 };
    var QW = { tcAdd: 1, cwNote: 1, cwLog: 1, cwFix: 1, datCardVisit: 1, pdSave: 1 };
    var CD = !!window.__CDP;
    var READX = CD ? { featInfo: 1, wxGet: 1, pubHome: 1, datDong: 1, datTerms: 1, datStore: 1, datAi: 1, ibList: 1, datSaved: 1, datLv: 1, datUse: 1, 'case': 1, boardOpts: 1, stock: 1, career: 1, quizSubj: 1, aiInfo: 1, formList: 1, team: 1, ctrl: 1, talkRooms: 1, talk: 1, hrRoster: 1, sigGet: 1, hoList: 1, ofList: 1, vend: 1 } : {};
    function isRead(a) { return !!(READ[a] || READX[a]); }
    var SENDNOW = { talkPost: 1, ajAdd: 1 }, ARGONLY = { talk: 1 };
    function keyOf(q) { return 'fc:' + String(q || '').replace(/[^\w]/g, '').slice(-24) + ':'; }
    var KEY = keyOf(CD ? String(__LS || '').replace(/[?&]stay=1/g, '') : __LS);
    var Q = [], T = null;
    function isEmpty(o) { if (o == null || o === '') return true; if (typeof o !== 'object') return false; for (var k in o) return false; return true; }
    function act(c) { var a = String(c.args[1] || ''), p = c.args[2]; return (READ[a] || READX[a]) && p && typeof p === 'object' && (p.set || p.preset) ? a + ':set' : a; }
    function h32(t) { var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
    function cacheKey(c) {
      if (!BAT[c.fn] || !isRead(act(c))) return '';
      var rest = c.args.slice(2); if (rest.every(isEmpty)) return ARGONLY[act(c)] ? '' : (c.kp || KEY) + c.fn + ':' + act(c);
      if (!CD) return '';
      var t = ''; try { t = JSON.stringify(rest); } catch (e) { return ''; } return t.length <= 300 ? (c.kp || KEY) + c.fn + ':' + act(c) + ':' + h32(t) : '';
    }
    function lsGet(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
    function lsSet(k, v) { try { var s = JSON.stringify(v); if (s.length < 300000) localStorage.setItem(k, s); } catch (e) {} }
    function isNet(e) { return /network|connection|HTTP 0|offline|Failed to fetch|NetworkError|timed? ?out/i.test(String(e && e.message || e)); }
    var BZ = 0, BT = null, LASTB = null, LASTT = 0;
    document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('button, .chip2, a[onclick], [onclick]'); if (b) { LASTB = b; LASTT = Date.now(); } try { if (OPEN.hold && OPEN.q.length) setTimeout(openFlush, 0); } catch (x) {} }, true);
    function bar() { var x = document.getElementById('ui-busy'); if (!x) { x = document.createElement('div'); x.id = 'ui-busy'; x.setAttribute('role', 'progressbar'); x.setAttribute('aria-label', '처리 중'); (document.body || document.documentElement).appendChild(x); } return x; }
    function busyOn(c) {
      if (c.shown || c.pf || !LASTT || Date.now() - LASTT > 1500) return; BZ++; c.busy = 1; var btn = LASTB && Date.now() - LASTT < 600 && document.contains(LASTB) && LASTB.tagName === 'BUTTON' && !LASTB.closest('.uid-bx') ? LASTB : null;
      c.bt = setTimeout(function () { try { bar().classList.add('on'); if (btn && !btn.classList.contains('ui-bb')) { btn.classList.add('ui-bb'); btn.setAttribute('aria-busy', 'true'); c.btn = btn; } } catch (e) {} }, 150);
    }
    function busyOff(c) {
      if (!c.busy) return; c.busy = 0; clearTimeout(c.bt); BZ = Math.max(0, BZ - 1);
      if (c.btn) { c.btn.classList.remove('ui-bb'); c.btn.removeAttribute('aria-busy'); }
      if (!BZ) { try { var x = document.getElementById('ui-busy'); if (x) x.classList.remove('on'); } catch (e) {} }
    }
    try { var bst = document.createElement('style'); bst.textContent = '#ui-busy{position:fixed;left:0;top:0;height:3px;width:100%;z-index:10002;pointer-events:none;opacity:0;transition:opacity .15s;background:linear-gradient(90deg,transparent 0,#0F766E 30%,#14B8A6 50%,#0F766E 70%,transparent 100%);background-size:200% 100%;animation:uibz 1s linear infinite}#ui-busy.on{opacity:1}@keyframes uibz{from{background-position:100% 0}to{background-position:-100% 0}}' + '.ui-bb{position:relative;-webkit-text-fill-color:transparent!important;pointer-events:none}.ui-bb[data-bzl]{-webkit-text-fill-color:currentColor!important}.ui-bb::after{content:"";position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px 0 0 -8px;border:2px solid currentColor;border-right-color:transparent;border-bottom-color:transparent;border-radius:50%;opacity:.9;animation:uids2 .7s linear infinite}@keyframes uids2{to{transform:rotate(360deg)}}'; (document.head || document.documentElement).appendChild(bst); } catch (e) {}
    function warnShow(v) { try { if (v && typeof v === 'object' && v._warn && v._warn.length) { var w = v._warn.slice(0, 2).join(' / '); setTimeout(function () { try { toast(w, 8000); } catch (e) {} }, 400); } } catch (e) {} }
    var SLOW = [];
    function authNow() { try { return !!(window.__CDP && window.__CDP.authWait && window.__CDP.authWait()); } catch (e) { return false; } }
    var BGW = { cuRun: 1, alRun: 1, datUse: 1 };
    function slowArm(c) { if (c.shown || c.pf || BGW[act(c)]) return; var w = !isRead(act(c)) && c.fn !== 'pagesBoot'; clearTimeout(c.st); var cold = !w && Date.now() - Math.max(PAGE0, AUTHOK) < 90000, lim = w ? 45000 : cold ? 60000 : 25000; c.cold = cold; c.st = setTimeout(function chk() { if (authNow()) { c.st = setTimeout(chk, lim); return; } var since = Date.now() - AUTHOK, L = lim; if (!w && AUTHOK && since < 90000) { L = 60000; c.cold = true; } if (since < L) { c.st = setTimeout(chk, L - since); return; } c.slow = 1; c.w = w; SLOW.push(c); slowBar(); }, lim); }
    var AUTHOK = 0, PAGE0 = Date.now(); window.__slowRearm = function () { AUTHOK = Date.now(); try { SLOW.slice().forEach(function (c) { slowOff(c); slowArm(c); }); } catch (e) {} };
    function slowOff(c) { clearTimeout(c.st); if (!c.slow) return; c.slow = 0; SLOW = SLOW.filter(function (x) { return x !== c; }); if (!SLOW.length) { var b = document.getElementById('ui-slow'); if (b) b.remove(); } }
    function slowBar() {
      try { if (document.getElementById('cd-bar') && window.__CDP && window.__CDP.authWait && window.__CDP.authWait()) { var b0 = document.getElementById('ui-slow'); if (b0) b0.remove(); return; } } catch (e) {}
      var b = document.getElementById('ui-slow'), reads = SLOW.filter(function (x) { return !x.w; });
      if (!b) { b = document.createElement('div'); b.id = 'ui-slow'; b.setAttribute('role', 'status'); b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:10045;max-width:560px;margin:0 auto;display:flex;gap:8px;align-items:center;background:#1f2937;color:#fff;border-radius:16px;padding:8px 8px 8px 16px;font-size:14px;line-height:1.5;box-shadow:0 6px 20px rgba(0,0,0,.2)'; document.body.appendChild(b); }
      var aw = false; try { aw = !!(window.__CDP && window.__CDP.authWait && window.__CDP.authWait()); } catch (e) {}
      b.innerHTML = '<span style="flex:1">' + (aw ? '구글 연결을 다시 받는 중이에요. 화면을 한 번 누르면 이어서 해요.' : reads.length ? (reads.every(function (x) { return x.cold; }) ? '처음 불러오는 데 시간이 걸려요. 서버가 깨어나는 중이라 1분쯤 걸릴 수 있어요.' : '서버 응답이 늦어요. 인터넷 연결을 확인해 주세요.') : '서버 응답이 늦어요. 처리되면 화면이 바뀌어요. 잠시 뒤 반영됐는지 확인해 주세요.') + '</span>' + (reads.length ? '<button type="button" style="min-height:44px;width:auto;margin:0;padding:0 14px;border-radius:12px;border:0;background:#fff;color:#0F766E;font-weight:600">다시 시도</button>' : '') + '<button type="button" aria-label="닫기" style="min-height:44px;width:auto;margin:0;padding:0 10px;border:0;background:transparent;color:#d1d5db">닫기</button>';
      var bs = b.querySelectorAll('button');
      if (reads.length) bs[0].onclick = function () { var r = SLOW.filter(function (x) { return !x.w; }); r.forEach(function (c) { slowOff(c); slowArm(c); send1(c); }); };
      bs[bs.length - 1].onclick = function () { b.remove(); };
    }
    function done(c, v) {
      slowOff(c); if (!isRead(act(c))) { try { if (window.__uxSent) window.__uxSent(c.args); } catch (e) {} if (CD && c.fn !== 'pagesBoot') WRITE_AT = Date.now(); if (CD && c.fn !== 'pagesBoot' && !SOLOR[act(c)] && act(c) !== 'datUse') { WR2 = Date.now(); rsWipe(); } }
      if (c.tw) { var tw = c.tw; c.tw = null; tw.forEach(function (x) { try { done(x, v); } catch (e) {} }); }
      if (c.ck && INF[c.ck] === c) delete INF[c.ck];
      if (c.b1 && !OPEN.b1At) { OPEN.b1At = Date.now(); openTick(); }
      if (c.ob && !OPEN.oAt) { OPEN.oAt = Date.now(); pfSoon(); }
      updOff(c);
      try { if (v && typeof v === 'object' && v.beta === true) window.__BETA = true; } catch (e) {}
      try { if (v && typeof v === 'object' && v.entN !== undefined && window.entTake) window.entTake(v.entN); } catch (e) {}
      busyOff(c); warnShow(v); try { if (window.uiUsrTake) uiUsrTake(v); } catch (e) {}
      if (c.ck) {
        var s = ''; try { s = JSON.stringify(v); } catch (e) {}
        if (c.pf) { var o0 = lsGet(c.ck), s0 = ''; try { s0 = JSON.stringify(o0); } catch (e) {} lsSet(c.ck, v); FRESH[c.ck] = Date.now(); if (s && s !== s0) pfRedraw(c.ck, v); if (c.put) try { c.put(v); } catch (e) {} return; }
        lsSet(c.ck, v); if (CD) FRESH[c.ck] = Date.now(); if (c.shown && s && s === c.shownS) return;
      }
      if (c.put) { try { c.put(v); } catch (e) {} return; }
      if (c.ok) c.ok(v, c.uo);
    }
    function fail(c, e) {
      if (c.ck && INF[c.ck] === c) { delete INF[c.ck]; if (c.tw) { var tw0 = c.tw; c.tw = null; tw0.forEach(function (x) { try { slowArm(x); send1(x); } catch (y) {} }); } }
      slowOff(c); updOff(c, e);
      if (c.pf) { if (c.ob && !OPEN.oAt) { OPEN.oAt = Date.now(); pfSoon(); } return; }
      if (c.tw) { var tw = c.tw; c.tw = null; tw.forEach(function (x) { try { fail(x, e); } catch (y) {} }); }
      if (c.b1 && !OPEN.b1At) { OPEN.b1At = Date.now(); openTick(); }
      if (c.ob && !OPEN.oAt) { OPEN.oAt = Date.now(); pfSoon(); }
      busyOff(c);
      if (isNet(e)) {
        if (c.shown) return;
        if (c.fn === 'teamApi' && QW[act(c)]) {
          var q = lsGet(KEY + 'q') || [], s = JSON.stringify(c.args);
          if (s.length < 900000 && q.length < 50) { q.push([c.fn, c.args]); lsSet(KEY + 'q', q); try { toast('연결이 약해요. 폰에 보관했다가 연결되면 자동으로 보내요', 5000); } catch (x) {} return; }
        }
      }
      if (!/아직 준비 중인 기능이에요/.test(String(e && e.message || e))) errNote('서버 호출 실패 · ' + c.fn + '/' + act(c) + ' · ' + String(e && e.message || e));
      var msg = String(e && e.message || e);
      if (/^🔒/.test(msg)) { try { toast(msg.split(' — ')[0], 4000); setTimeout(function () { try { payOpen(); } catch (x) {} }, 1200); } catch (x) {} if (c.bad) try { c.bad(e, c.uo); } catch (x) {} return; }
      if (c.bad) c.bad(e, c.uo); else { try { toast(/[가-힣]/.test(msg) && !/Exception|TypeError|ReferenceError|undefined/.test(msg) ? msg.replace(/^(Error|Exception):\s*/, '') : '처리하지 못했어요. 잠시 후 다시 해 주세요', 6000); } catch (x) {} }
    }
    function send1(c) { FLY++; var r = real.withSuccessHandler(function (v) { FLY--; done(c, v); }).withFailureHandler(function (e) { FLY--; fail(c, e); }); r[c.fn].apply(r, c.args); }
    var SOLO = { vend: 1, lgaList: 1, lgMine: 1, datUse: 1, cuRun: 1, talk: 1 };
    var FLY = 0;
    function sig(c) { try { return c.fn + '|' + JSON.stringify(c.args); } catch (e) { return ''; } }
    var SOLOR = { talk: 1, lgMine: 1, lgaList: 1 }, SRT = { talk: 150000, lgMine: 300000, lgaList: 300000 }, SF = {}, RS = {}, WR2 = 0, SLAST = {}, SUSE = { talk: 1, lgMine: 1 }, RSK = 'fc:rs:';
    var SDBG = window.__fastSolo = { warm: [], take: [] };
    function sdbg(k, o) { var L = SDBG[k]; L.push(o); if (L.length > 20) L.splice(0, L.length - 20); }
    function soloMe() { try { var me = window.__SL && window.__SL.me ? window.__SL.me() : null; if (!me || me.demo) return ''; if (sessionStorage.getItem('sl:cdtour') || (window.__CDP && window.__CDP.leaving)) return ''; return me.m === 'team' ? 'team' : me.m === 'admin' ? 'admin' : ''; } catch (e) { return ''; } }
    function soloK(m) {
      if (m === 'team') return typeof window.K === 'string' && window.K ? window.K : (window.__B && typeof window.__B.K === 'string' ? window.__B.K : '');
      try { var o = window.__CDP && window.__CDP.other ? window.__CDP.other() : null; return o && o.m === 'team' && typeof o.k === 'string' ? o.k : ''; } catch (e) { return ''; }
    }
    function soloOk(o, a) { return !!o && Date.now() - o.at < (SRT[a] || 0) && o.wr === WR2; }
    function rsPut(s, a, o) { try { var t = JSON.stringify({ s: s, a: a, v: o.v, at: o.at }); if (t.length < 200000) sessionStorage.setItem(RSK + h32(s), t); } catch (e) {} }
    function rsDrop(s) { try { sessionStorage.removeItem(RSK + h32(s)); } catch (e) {} }
    function rsWipe() { try { var ks = []; for (var i = 0; i < sessionStorage.length; i++) ks.push(sessionStorage.key(i)); ks.forEach(function (k) { if (k && k.indexOf(RSK) === 0) sessionStorage.removeItem(k); }); } catch (e) {} }
    function rsLoad() { try { var ks = []; for (var i = 0; i < sessionStorage.length; i++) ks.push(sessionStorage.key(i)); ks.forEach(function (k) { if (!k || k.indexOf(RSK) !== 0) return; var o = null; try { o = JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) {} if (o && o.s && SOLOR[o.a] && Date.now() - (+o.at || 0) < SRT[o.a]) RS[o.s] = { v: o.v, at: +o.at, wr: WR2 }; else sessionStorage.removeItem(k); }); } catch (e) {} }
    function soloWarm(a, why) {
      try {
        var m = soloMe(); if (!CD || !SOLOR[a] || !m || (m === 'admin' && !SUSE[a])) return 'no';
        var K = soloK(m); if (!K) return 'nokey';
        var args = [K, a, {}], s = sig({ fn: 'teamApi', args: args });
        if (SF[s] && SF[s].wr === WR2 && Date.now() - SF[s].at < 20000) return 'inflight';
        if (soloOk(RS[s], a)) return 'fresh';
        var w = { tw: [], wr: WR2, at: Date.now() }; SF[s] = w; FLY++; sdbg('warm', { a: a, why: why, m: m, at: Date.now() - T0 });
        var r = real.withSuccessHandler(function (v) { FLY--; if (SF[s] === w) delete SF[s]; var tw = w.tw; w.tw = []; if (tw.length) tw.forEach(function (x) { try { done(x, v); } catch (e) {} }); else if (w.wr === WR2) { RS[s] = { v: v, at: Date.now(), wr: w.wr }; rsPut(s, a, RS[s]); } })
          .withFailureHandler(function (e) { FLY--; if (SF[s] === w) delete SF[s]; var tw = w.tw; w.tw = []; tw.forEach(function (x) { try { send1(x); } catch (y) {} }); });
        r.teamApi.apply(r, args); return 'sent';
      } catch (e) { return 'err'; }
    }
    function soloTake(c) {
      var a = act(c), s = sig(c), n = Date.now();
      if (a === 'talk') { SLAST.talk = n; if (soloMe() === 'team') lsSet('fc:su:talk', n); }
      var w = SF[s];
      if (w && w.wr === WR2 && n - w.at < 20000) { busyOn(c); slowArm(c); w.tw.push(c); sdbg('take', { a: a, how: 'join', at: n - T0 }); return true; }
      var o = RS[s];
      if (o) { delete RS[s]; rsDrop(s); if (soloOk(o, a)) { sdbg('take', { a: a, how: 'kept', age: n - o.at, at: n - T0 }); setTimeout(function () { try { done(c, o.v); } catch (e) { errNote('화면 그리기 · ' + e.message); } }, 0); return true; } }
      sdbg('take', { a: a, how: 'server', at: n - T0 });
      return false;
    }
    function soloUsed() {
      try {
        var m = soloMe(), n = Date.now(); if (!m) return;
        (m === 'team' ? ['talk'] : ['talk', 'lgMine']).forEach(function (a) { var u = +lsGet('fc:su:' + a) || 0; if (u && n - u < 3 * 864e5 && !(a === 'talk' && SLAST.talk && n - SLAST.talk < 60000)) soloWarm(a, 'used'); });
      } catch (e) {}
    }
    function flush() {
      T = null; var q0 = Q; Q = [];
      if (!q0.length) return;
      if (OPEN.b1) OPEN.sent = 1;
      var q = [], twin = {};
      q0.forEach(function (c) { var k = isRead(act(c)) || c.fn === 'pagesBoot' ? sig(c) : ''; if (k && twin[k]) { twin[k].tw = (twin[k].tw || []).concat([c]); return; } if (k) twin[k] = c; q.push(c); });
      try { if (window.__usePull && !window.__fastNoBatch) { var u = window.__usePull(q.length); if (u) q.push(u); } } catch (e) {}
      if (q.length > 1) { var solo = q.filter(function (c) { return SOLO[act(c)]; }); if (solo.length && solo.length < q.length) { q = q.filter(function (c) { return !SOLO[act(c)]; }); solo.forEach(send1); } }
      if (q.length === 1 || typeof real.batchApi !== 'function' && !window.__fastAny) { q.forEach(send1); return; }
      while (q.length > 16) { var rest = q.splice(16); Q = rest.concat(Q); }
      if (Q.length && !T) T = setTimeout(flush, 0);
      FLY++;
      real.withSuccessHandler(function (rs) {
        FLY--;
        q.forEach(function (c, i) { var r = (rs || [])[i]; if (r && r.e !== undefined) fail(c, new Error(r.e)); else done(c, r ? r.v : null); });
      }).withFailureHandler(function (e) {
        FLY--;
        if (/batchApi|허용되지 않은|is not a function|not found|찾을 수 없/i.test(String(e && e.message || e))) { window.__fastNoBatch = 1; q.forEach(send1); return; }
        q.forEach(function (c) { fail(c, e); });
      }).batchApi(q.map(function (c) { return [c.fn, c.args]; }));
    }
    var T0 = Date.now(), OPEN = { hold: 1, b1: 0, sent: 0, b1At: 0, q: [], t: null, last: 0 };
    function userNow() { return LASTT && LASTT > T0 && Date.now() - LASTT < 1500; }
    function openFlush() { clearTimeout(OPEN.t); OPEN.t = null; if (!OPEN.hold) return; OPEN.hold = 0; if (!OPEN.q.length) return; Q = OPEN.q.concat(Q); OPEN.q = []; clearTimeout(T); flush(); }
    function openTick() {
      if (!OPEN.hold || OPEN.t) return;
      OPEN.t = setTimeout(function () { OPEN.t = null; var n = Date.now(); if (!OPEN.hold) return; if (n - T0 > 12000 || (OPEN.b1At && n - T0 >= 2600 && n - OPEN.b1At >= 500 && n - OPEN.last >= (CD ? 800 : 300)) || (CD && !OPEN.b1 && n - T0 >= 2600 && n - OPEN.last >= 800)) { OPEN.q.forEach(function (c) { c.ob = 1; }); openFlush(); } else openTick(); }, 200);
    }
    window.__openFlush = openFlush;
    setTimeout(function () { if (!OPEN.b1) OPEN.hold = 0; }, 3000);
    var INF = {}, FRESH = {}, WRITE_AT = 0, CB = {}, SIGK = 'fc:sigs', UPD = 0, UPDT = null, PF = { t: null, last: 0, n: 0, on: false }, PF_MS = 120000, PF_MAX = 24;
    function updEl() { var x = document.getElementById('ui-upd'); if (!x) { x = document.createElement('div'); x.id = 'ui-upd'; x.setAttribute('role', 'status'); x.setAttribute('aria-live', 'polite'); x.style.cssText = 'position:fixed;top:calc(8px + env(safe-area-inset-top));right:8px;z-index:10046;background:rgba(17,24,39,.82);color:#fff;font-size:12.5px;line-height:1;padding:6px 10px;border-radius:999px;pointer-events:none;display:none'; (document.body || document.documentElement).appendChild(x); } return x; }
    function updOn(c) { if (!CD || c.pf || c.upd) return; c.upd = 1; UPD++; clearTimeout(UPDT); UPDT = setTimeout(function () { if (UPD > 0) { var x = updEl(); x.textContent = '갱신 중'; x.style.display = ''; } }, 400); }
    function updOff(c, e) {
      if (!c.upd) return; c.upd = 0; UPD = Math.max(0, UPD - 1);
      var x = document.getElementById('ui-upd');
      if (e && isNet(e)) { var y = updEl(); y.textContent = '연결이 안 돼 지난 자료예요'; y.style.display = ''; clearTimeout(UPDT); UPDT = setTimeout(function () { if (!UPD) y.style.display = 'none'; }, 5000); return; }
      if (!UPD && x && x.textContent === '갱신 중') { clearTimeout(UPDT); x.style.display = 'none'; }
    }
    function sigAll() { var a = lsGet(SIGK); return Array.isArray(a) ? a : []; }
    function sigKeep(c) {
      CB[c.ck] = { ok: c.ok, uo: c.uo };
      try { if ((window.__CDP && window.__CDP.leaving) || sessionStorage.getItem('sl:cdtour')) return; } catch (e) {}
      var a = sigAll(), i; for (i = 0; i < a.length; i++) if (a[i] && a[i].k === c.ck) break;
      var e = { k: c.ck, p: KEY, fn: c.fn, a: c.args, t: Date.now() }; if (i < a.length) a.splice(i, 1); a.unshift(e); lsSet(SIGK, a.slice(0, 60));
    }

    var UTCH = (window.WeakSet ? new WeakSet() : null); try { if (UTCH) document.addEventListener('input', function (e) { try { if (e.target && e.target.tagName) UTCH.add(e.target); } catch (x) {} }, true); } catch (e) {}
    function dirtyNow() {
      if (!UTCH) return false; var a = document.querySelectorAll('input,textarea,select');
      for (var i = 0; i < a.length; i++) { var e = a[i]; if (!UTCH.has(e) || !e.offsetParent || e.type === 'search' || e.type === 'file' || e.hasAttribute('data-nobusy')) continue;
        if (e.tagName === 'SELECT' || e.type === 'checkbox' || e.type === 'radio' || e.type === 'range' || e.type === 'color') continue;
        if (String(e.value) !== String(e.defaultValue)) return true; }
      return false;
    }
    function busyNow() {
      var ae = document.activeElement; if (ae && (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable)) return true;
      if (document.querySelector('[data-editing="1"]')) return true;
      if (dirtyNow()) return true;
      var ov = document.querySelectorAll('.ov,.ph-ov,.sl-lg,.uid-bx,[role=dialog]'); for (var i = 0; i < ov.length; i++) { var st = window.getComputedStyle ? getComputedStyle(ov[i]) : null; if (!st || (st.display !== 'none' && st.visibility !== 'hidden')) return true; }
      return false;
    }
    function pfRedraw(ck, v) {
      var cb = CB[ck]; if (!cb || !cb.ok || busyNow()) return;
      var y = window.scrollY || 0; try { cb.ok(v, cb.uo); } catch (e) { errNote('화면 그리기(미리 받기) · ' + e.message); } try { if (window.scrollY !== y) window.scrollTo(0, y); } catch (e) {}
    }
    function pfSoon() { if (!CD || PF.on) return; PF.on = true; clearTimeout(PF.t); PF.t = setTimeout(pfRun, 8000); }
    function pfNext(ms) { clearTimeout(PF.t); PF.t = setTimeout(pfRun, ms); }
    function pfList() {
      var n = Date.now(), seen = {}, out = [], a = sigAll();
      var add = function (e) { if (!e || !e.k || seen[e.k] || out.length >= PF_MAX) return; seen[e.k] = 1; if (FRESH[e.k] && n - FRESH[e.k] < 60000) return; if (!BAT[e.fn] || !Array.isArray(e.a) || !isRead(String(e.a[1] || ''))) return; out.push(e); };
      a.filter(function (e) { return e && e.p === KEY; }).forEach(add);
      try { if (typeof window.K === 'string' && window.K && document.getElementById('mem-list')) { var mc = { fn: 'teamApi', args: [window.K, 'members', {}] }, mk = cacheKey(mc); if (mk) add({ k: mk, fn: mc.fn, a: mc.args, p: KEY }); } } catch (e) {}
      try { if (typeof window.K === 'string' && window.K && document.getElementById('p-ven')) { var vc = { fn: 'appApi', args: [window.K, 'vend', {}] }, vk = cacheKey(vc); if (vk) add({ k: vk, fn: vc.fn, a: vc.args, p: KEY }); } } catch (e) {}
      a.forEach(add);
      return out;
    }
    function pfRun() {
      PF.t = null;
      if (document.hidden) return;
      if (Date.now() - WRITE_AT < 2000 || OPEN.hold || FLY > 0) { pfNext(FLY > 0 ? 800 : 2000); return; }
      var L = pfList(), bw = []; try { bw = (window.__SL && window.__SL.bootWant) ? window.__SL.bootWant() : []; } catch (e) { bw = []; }
      PF.last = Date.now(); PF.n++;
      if (PF.n === 1) soloUsed();
      L.forEach(function (e) { var c = { fn: e.fn, args: e.a.slice(), ok: null, bad: null, uo: undefined, pf: 1, kp: e.p }; c.ck = e.k; Q.push(c); });
      bw.slice(0, Math.max(0, PF_MAX - L.length)).forEach(function (b) { Q.push({ fn: 'pagesBoot', args: [b.a], ok: null, bad: null, pf: 1, put: b.put }); });
      if (Q.length) { clearTimeout(T); flush(); }
      try { if (window.__CDP && window.__CDP.tick) window.__CDP.tick(); } catch (e) {}
      pfNext(PF_MS);
    }
    if (CD) {
      document.addEventListener('visibilitychange', function () { if (document.hidden) { clearTimeout(PF.t); PF.t = null; return; } if (PF.on && !PF.t) pfNext(Math.max(0, PF_MS - (Date.now() - PF.last))); });
      setTimeout(function () { if (!OPEN.oAt) { OPEN.oAt = Date.now(); pfSoon(); } }, 4000);
      (function vt(n) { var w = vendJoin(1); if (w === 'wait' && n < 10 && !(LASTT && LASTT > T0)) setTimeout(function () { vt(n + 1); }, 500); })(0);
      window.__fastPf = { inf: INF, run: function () { pfRun(); }, list: pfList, st: PF, fresh: FRESH };
      rsLoad();
      (function soloGo(n) { try { var o = JSON.parse(sessionStorage.getItem('sl:pggo') || 'null'); if (!o || Date.now() - (+o.t || 0) > 120000 || soloMe() !== 'team') return; var a = o.k === 'desk' ? 'talk' : o.k === 'lgm' ? 'lgMine' : ''; if (!a) return; if (soloWarm(a, 'go') === 'nokey' && n < 30) setTimeout(function () { soloGo(n + 1); }, 100); } catch (e) {} })(0);
      var SHV = null;
      var soloRow = function (e) {
        var t = e && e.target && e.target.closest ? e.target.closest('[data-k="desk"],[data-k="lgm"],#sx-lgm-card') : null; if (!t) return '';
        var g = t.getAttribute('data-g') || '', a = t.id === 'sx-lgm-card' || t.getAttribute('data-k') === 'lgm' ? 'lgMine' : 'talk';
        return t.id === 'sx-lgm-card' || g === 'P' || g === 'Q' ? a : '';
      };
      document.addEventListener('pointerdown', function (e) { var a = soloRow(e); if (!a) return; lsSet('fc:su:' + a, Date.now()); if (a === 'talk' && soloMe() === 'team') soloWarm(a, 'press'); }, true);
      document.addEventListener('mouseover', function (e) { var a = soloRow(e); if (a === 'talk' && soloMe() === 'team') { if (!SHV) SHV = setTimeout(function () { SHV = null; soloWarm(a, 'hover'); }, 150); } else if (!a && SHV) { clearTimeout(SHV); SHV = null; } }, true);
    }
    function vendJoin(late) {
      try {
        var V = window.__fastVend = window.__fastVend || {};
        if (!CD || /m=team/.test(__LS)) { V.why = 'no'; return 'no'; }
        var KK = typeof window.K === 'string' && window.K ? window.K : (window.__B && typeof window.__B.K === 'string' ? window.__B.K : ''), ME = null; try { ME = window.__SL && window.__SL.me ? window.__SL.me() : null; } catch (e) {}
        if (ME && ME.m === 'team') { V.why = 'team'; return 'no'; }
        if (!KK || !(ME && ME.m === 'admin' || document.getElementById('p-ven') || typeof window.loadVen === 'function')) { V.why = 'wait'; V.at = Date.now() - T0; return 'wait'; }
        var c = { fn: 'appApi', args: [KK, 'vend', {}], ok: null, bad: null, pf: 1, kp: KEY }; c.ck = cacheKey(c); if (!c.ck || INF[c.ck] || lsGet(c.ck) != null) { V.why = !c.ck ? 'nokey' : INF[c.ck] ? 'inflight' : 'cached'; V.at = Date.now() - T0; return 'skip'; }
        INF[c.ck] = c; V.why = late ? 'sent' : 'b1'; V.at = Date.now() - T0; if (late) { send1(c); return 'sent'; } Q.push(c); return 'b1';
      } catch (e) {}
    }
    function call(fn, args, ok, bad, uo) {
      var c = { fn: fn, args: [].slice.call(args), ok: ok, bad: bad, uo: uo }; OPEN.last = Date.now();
      c.ck = cacheKey(c);
      if (CD && c.ck && ok) sigKeep(c);
      if (c.ck && ok) { var v = lsGet(c.ck); if (v != null) { c.shown = 1; updOn(c); try { if (window.uiUsrTake) uiUsrTake(v); } catch (e) {} try { c.shownS = JSON.stringify(v); } catch (e) {} setTimeout(function () { try { ok(v, uo); } catch (e) { errNote('화면 그리기 · ' + e.message); } }, 0); } }
      if (CD && c.ck && !c.pf && INF[c.ck]) { var pin = INF[c.ck]; pin.tw = (pin.tw || []).concat([c]); return; }
      if (CD && !c.pf && !c.ck && SOLOR[act(c)] && soloTake(c)) return;
      busyOn(c); slowArm(c);
      var go = function () {
        if (!BAT[c.fn] || window.__fastNoBatch) { send1(c); return; }
        if (CD && !c.pf && SOLO[act(c)] && !window.__fastNoBatch) { send1(c); return; }
        if (CD && OPEN.hold && OPEN.sent && !c.pf && SENDNOW[act(c)]) { Q.push(c); if (!T) T = setTimeout(flush, 20); return; }
        if (OPEN.hold && OPEN.sent && !userNow()) { OPEN.q.push(c); openTick(); return; }
        if (OPEN.hold && OPEN.q.length) { Q = OPEN.q.concat(Q); OPEN.q = []; OPEN.hold = 0; }
        Q.push(c); if (!OPEN.b1) { OPEN.b1 = 1; c.b1 = 1; } if (CD && OPEN.hold && !c.pf) c.ob = 1;
        if (Q.length >= 16) { clearTimeout(T); flush(); } else if (!T) T = setTimeout(flush, 20);
      };
      try { if (window.__fastPre && window.__fastPre(c, go)) return; } catch (e) {}
      go();
    }
    function mk(ok, bad, uo) {
      return new Proxy({}, { get: function (t, name) {
        if (name === 'withSuccessHandler') return function (f) { return mk(f, bad, uo); };
        if (name === 'withFailureHandler') return function (f) { return mk(ok, f, uo); };
        if (name === 'withUserObject') return function (o) { return mk(ok, bad, o); };
        if (typeof name !== 'string') return undefined;
        return function () { call(name, arguments, ok, bad, uo); };
      } });
    }
    window.__fastAny = 1;
    var prox = mk(null, null, undefined);
    try { Object.defineProperty(google.script, 'run', { value: prox, configurable: true, writable: true }); } catch (e) { try { google.script.run = prox; } catch (x) {} }
    function qFlush2() {
      var q = lsGet(KEY + 'q') || []; if (!q.length) return; lsSet(KEY + 'q', []); var n = 0;
      q.forEach(function (a) { var r = real.withSuccessHandler(function () { n++; if (n === q.length) { try { toast('보관했던 ' + n + '건을 보냈어요'); } catch (e) {} } }).withFailureHandler(function (e) { var k = lsGet(KEY + 'q') || []; k.push(a); lsSet(KEY + 'q', k); }); r[a[0]].apply(r, a[1]); });
    }
    window.addEventListener('online', qFlush2); setTimeout(qFlush2, 4000);
    var EQ = [], ET = null, seen = {};
    function errNote(m) {
      m = String(m || '').slice(0, 300); if (!m || seen[m]) return; seen[m] = 1; EQ.push({ m: m, at: new Date().toISOString(), ua: navigator.userAgent.slice(0, 80) });
      if (!ET) ET = setTimeout(function () {
        ET = null; var list = EQ.splice(0, 20); if (!list.length) return;
        var fn = /m=team/.test(__LS) ? 'teamApi' : 'appApi', k = typeof K !== 'undefined' ? K : '';
        try { real.withSuccessHandler(function () {}).withFailureHandler(function () {})[fn](k, 'errLog', { list: list }); } catch (e) {}
      }, 3000);
    }
    window.__errNote = errNote;
    window.addEventListener('error', function (e) { if (e && e.message && !/Script error/.test(e.message)) errNote('화면 · ' + e.message + (e.lineno ? ' @' + e.lineno : '')); });
    window.addEventListener('unhandledrejection', function (e) { errNote('화면(비동기) · ' + String(e && e.reason && (e.reason.message || e.reason))); });
  } catch (e) {}
})();
const QOK={memoApi:['add'],appApi:['calAdd','cwAdd','cwLog','stMove','qrScan','qrNote','pmDone','legalDone']};function qGet(){try{return JSON.parse(localStorage.getItem('fq')||'[]')}catch(e){return[]}}function qSet(a){try{localStorage.setItem('fq',JSON.stringify(a))}catch(e){}}function run(fn,args,ok){const r=google.script.run.withSuccessHandler(function(){try{if(qGet().length)qBadge();else stamp()}catch(e){}if(typeof ok==='function')return ok.apply(this,arguments)}).withFailureHandler(e=>{const m=String(e&&e.message||e);if(/network|connection|HTTP 0|offline/i.test(m)&&(QOK[fn]||[]).indexOf(args[0])>=0){const q=qGet();q.push([fn,args]);qSet(q);qBadge();toast('연결되지 않았어요. 폰에 저장해 두고 연결되면 자동으로 보내요',5000)}else toast(E(m),6000)});r[fn].apply(r,[K].concat(args))}function qBadge(){const n=qGet().length;if(n)$('sync').textContent='· 📴 대기 '+n}function qFlush(){const q=qGet();if(!q.length)return;qSet([]);let n=0;q.forEach(a=>run(a[0],a[1],()=>{n++;if(n===q.length)toast('대기하던 '+n+'건 보냈어요')}))}window.addEventListener('online',qFlush);setTimeout(qFlush,3000);
function toast(h,ms){const t=$('toast');t.innerHTML=h;t.style.display='block';clearTimeout(window._t);window._t=setTimeout(()=>t.style.display='none',ms||3000)}
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>show(a.dataset.p));
const loaded={};function show(p){const _wasP=document.querySelector('section:not(.hide)');if(_wasP&&_wasP.id!=='p-'+p){try{window.scrollTo(0,0);const se=document.scrollingElement;if(se)se.scrollTop=0}catch(e){}}document.querySelectorAll('section').forEach(s=>s.classList.add('hide'));$('p-'+p).classList.remove('hide');document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.p===p));if(!loaded[p]){loaded[p]=1;({cal:loadCal,chk:loadChk,memo:loadMemo,ctl:loadCtl,ven:loadVen,tool:loadTool})[p]&&({cal:loadCal,chk:loadChk,memo:loadMemo,ctl:loadCtl,ven:loadVen,tool:loadTool})[p]()}scrollTo(0,0)}
const dd=l=>l==null?'<span class="dd">날짜없음</span>':l<0?'<span class="dd r">'+(-l)+'일 지남</span>':l===0?'<span class="dd r">오늘</span>':'<span class="dd'+(l<=7?' y':'')+'">D-'+l+'</span>';
const lv=l=>l==null?'':l<=0?'r':l<=7?'y':'g';

let PD=[],PM=[],LG=[],CAL=[];
function pp(i){const x=PD[i];run('pendApi',[x.pin?'unpin':'pin',x.key,''],a=>{drawPend(a);toast(x.pin?'고정 해제 — 기준일이 지나면 목록에서 빠져요':'📌 항시 — 완료할 때까지 계속 보여요',4000)})}
function pendShow(){const e=$('h-pend');if(e&&e.offsetParent){e.scrollIntoView({behavior:'smooth'});return}mOpen('<b style="font-size:17px">업무일지 미결 '+((typeof PD!=='undefined'&&PD)?PD.length:0)+'건</b><div class="mt" style="margin:4px 0 8px">완료하면 목록·브리핑에서 빠져요</div><div id="h-pend-m">'+(e?e.innerHTML:'')+'</div><div class="bt"><button class="m" onclick="mClose()">닫기</button></div>')}
function drawPend(a){PD=a;$('c-pend').textContent=a.length;$('h-pend').innerHTML=a.map((x,i)=>'<div class="it '+(x.pin?'y':'b')+'"><div class="mt">'+(x.pin?'📌 항시 · ':'')+E(x.d)+(x.ho?' · '+E(x.ho)+'호':'')+(x.c?' · '+E(x.c):'')+'</div><div class="tx">'+E(x.t)+'</div>'+(x.a?'<div class="mt">조치: '+E(x.a)+'</div>':'')+(x.note?'<div class="nt">📝 '+E(x.note)+'</div>':'')+'<div class="bt"><button class="g" onclick="pd('+i+')">완료</button><button class="m" onclick="pn('+i+')">메모</button><button class="m" onclick="pp('+i+')">'+(x.pin?'📌 해제':'📌 항시')+'</button></div></div>').join('')||'<div class="empty">미결 없음 👍</div>'}
function pd(i){const x=PD[i];run('pendApi',['done',x.key,''],a=>{drawPend(a);window._lk=x.key;window._lx=x;toast('완료: '+E(x.t.slice(0,24))+'<button onclick="pu()">되돌리기</button><button onclick="pc()">사례로</button>',8000)})}
function pu(){run('pendApi',['undo',window._lk,''],a=>{drawPend(a);toast('되돌렸어요')})}
async function pn(i){const x=PD[i];const n=(await uiP('메모 (예: 12/1 업체 방문, 010-…)',x.note||''));if(n===null)return;run('pendApi',['note',x.key,n],a=>{drawPend(a);toast('메모 저장')})}
function drawNow(){const now=[];PM.filter(x=>x.left!=null&&x.left<=0).forEach(x=>now.push('<div class="it r"><div class="mt">정비 · '+E(x.c)+'</div><div class="tx">'+E(x.n)+' — '+E(x.w)+' '+dd(x.left)+'</div></div>'));
LG.filter(x=>x.left!=null&&x.left<=7).forEach(x=>now.push('<div class="it '+lv(x.left)+'"><div class="mt">법정 · '+E(x.due)+'</div><div class="tx">'+E(x.n)+' '+dd(x.left)+'</div></div>'));
CAL.filter(x=>x.d===T).forEach(x=>now.push('<div class="it b"><div class="mt">일정 '+(x.tm||'종일')+'</div><div class="tx">'+E(x.t)+'</div></div>'));
$('h-now').innerHTML=now.join('')||'<div class="empty">급한 것 없음</div>'}
let LSD=null,LSDQ=0;function lsSvNew(){try{return typeof window.__svAtLeast==='function'&&!!window.__svAtLeast('20261219e')}catch(e){return false}}function lsLoad(){if(LSDQ||!lsSvNew())return;LSDQ=1;try{run('appApi',['lsDue',{}],r=>{LSD=r&&Array.isArray(r.list)?r.list:[];try{drawNow()}catch(e){}})}catch(e){}}{const _dn=drawNow;drawNow=function(){_dn.apply(this,arguments);lsLoad();const h=$('h-now');if(!h||!LSD||!LSD.length||!lsSvNew())return;const em=h.querySelector('.empty');if(em)em.remove();h.insertAdjacentHTML('beforeend',LSD.map((x,i)=>'<div class="it '+lv(x.left)+' ls-due"><div class="mt">임대차 · 만료 '+E(x.end)+' · '+x.n+'일 전부터</div><div class="tx">'+E(x.ho)+'호 계약 만료 '+dd(x.left)+(x.st?' · '+E(x.st):'')+'</div>'+(x.memo?'<div class="mt">'+E(x.memo)+'</div>':'')+'<div class="bt"><button class="m sm ls-nt" onclick="lsNotice('+i+')">안내문 쓰기</button></div></div>').join(''))}}let LDD=null;function ldSvNew(){try{return typeof window.__svAtLeast==='function'&&!!window.__svAtLeast('20261219e')}catch(e){return false}}function ldYm(){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}function ldOpts(L,v){const a=(L||[]).slice();if(v&&a.indexOf(v)<0)a.unshift(v);return a.map(x=>'<option'+(x===v?' selected':'')+'>'+E(x)+'</option>').join('')}function ldRow(k,x,i){return '<div class="ld-it" style="padding:6px 0;border-top:1px solid #eee"><div>'+(x.dn>1?'<span class="mt">같은 줄 '+x.dn+'개 중 '+x.nth+'번째 · </span>':'')+E(x.d)+' · '+E(x.who)+(x.what?' · '+E(x.what):'')+' · <b>'+Number(x.amt||0).toLocaleString('ko-KR')+'원</b></div><select class="ld-ac" data-k="'+k+'" data-i="'+i+'">'+ldOpts(LDD.accts,x.acct)+'</select></div>'}function ldDraw(){const b=$('ld-b');if(!b||!LDD)return;const n=LDD.inv.length+LDD.bank.length;if(!n){b.innerHTML='<div class="mt">'+E(LDD.ym)+' 에 넣은 매입 세금계산서·통장 출금 줄이 없어요'+(LDD.has?'':' — 자료함에 홈택스 세금계산서·은행 거래내역 엑셀을 올리면 들어가요')+'</div>';return}b.innerHTML='<div class="mt">'+E(LDD.ym)+' · 세금계산서 '+LDD.inv.length+'줄 · 통장 출금 '+LDD.bank.length+'줄'+(LDD.more?' · 300줄 넘는 '+LDD.more+'줄은 안 보여요':'')+' — 계정을 고르고 [바뀐 것 저장]을 누르면 다음 월결산 초안에 들어가요</div>'+(LDD.inv.length?'<h3>세금계산서(매입)</h3>'+LDD.inv.map((x,i)=>ldRow('inv',x,i)).join(''):'')+(LDD.bank.length?'<h3>통장 출금</h3>'+LDD.bank.map((x,i)=>ldRow('bank',x,i)).join(''):'')+'<div class="bt" style="margin-top:8px"><button type="button" id="ld-sv" onclick="ldSave()">바뀐 것 저장</button></div>'}function ldLoad(){const b=$('ld-b'),m=$('ld-m');if(!b||!ldSvNew())return;b.innerHTML='<div class="mt">불러오는 중…</div>';run('appApi',['ldList',{ym:(m&&m.value)||ldYm()}],r=>{LDD=r&&Array.isArray(r.inv)&&Array.isArray(r.bank)?r:null;if(!LDD){b.innerHTML='<div class="mt">불러오지 못했어요</div>';return}ldDraw()})}function ldSave(){if(!LDD)return;const it=[];document.querySelectorAll('#ld-b .ld-ac').forEach(s=>{const k=s.getAttribute('data-k'),x=(LDD[k]||[])[+s.getAttribute('data-i')];if(x&&s.value&&s.value!==x.acct)it.push(x.dn>1?{k:k,row:x.row,key:x.key,acct:s.value,dn:x.dn,nth:x.nth}:{k:k,row:x.row,key:x.key,acct:s.value})});if(!it.length){toast('바뀐 계정이 없어요');return}const sv=$('ld-sv');if(sv)sv.disabled=true;run('appApi',['ldSet',{items:it}],r=>{toast('계정 '+((r&&r.saved)||0)+'줄 저장했어요'+(r&&r.stale?' · 그새 바뀐 '+r.stale+'줄은 안 썼어요':''));ldLoad()});setTimeout(()=>{const s2=$('ld-sv');if(s2)s2.disabled=false},4000)}function ldPlace(){if(!ldSvNew())return false;const s=$('p-set')||$('p-ctl');if(!s||$('ld-w'))return !!$('ld-w');const w=document.createElement('div');w.id='ld-w';w.innerHTML='<h2>경리 장부 계정 고치기</h2><div class="card"><div class="mt">자료함에 올린 세금계산서·통장 줄의 계정을 달별로 보고 고쳐요. 관리 화면에서만 보여요.</div><input type="month" id="ld-m" value="'+ldYm()+'"> <button type="button" class="m sm" id="ld-go" onclick="ldLoad()">불러오기</button><div id="ld-b" style="margin-top:8px"></div></div>';s.appendChild(w);return true}(function(){let n=0;const t=setInterval(function(){n++;let done=false;try{done=ldPlace()}catch(e){}if(done||n>40){clearInterval(t);if(!done){const h=function(){let d2=false;try{d2=ldPlace()}catch(e){}if(d2)document.removeEventListener('click',h,true)};document.addEventListener('click',h,true)}}},1500)})();let DRD=null,SPD=null;function drOk(){try{const C=window.__CDP;return typeof window.__svAtLeast==='function'&&!!window.__svAtLeast('20261219e')&&!!(C&&C.cl&&typeof C.cl.doc==='function'&&typeof C.preview==='function')}catch(e){return false}}function drYm(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}function drDraw(){const b=$('dr-b');if(!b||!DRD)return;b.innerHTML='<div class="mt">다음 번호 <b>'+E(DRD.next)+'</b> · 대장 '+DRD.n+'줄</div>'+(DRD.rows||[]).slice(0,10).map(x=>'<div class="mt" style="padding:3px 0;border-top:1px solid #eee">'+E(x.no)+' · '+E(x.d)+' · '+E(x.k)+(x.to?' · '+E(x.to):'')+' · '+E(x.t)+'</div>').join('')}function drLoad(){const b=$('dr-b');if(!b||!drOk())return;run('appApi',['drList',{}],r=>{DRD=r&&Array.isArray(r.rows)?r:null;if(!DRD){b.innerHTML='<div class="mt">불러오지 못했어요</div>';return}drDraw()})}function drAdd(){const t=($('dr-t')||{}).value||'';if(!t.trim()){toast('제목을 적어 주세요');return}const bt=$('dr-go');if(bt)bt.disabled=true;run('appApi',['drAdd',{k:($('dr-k')||{}).value||'기타',to:($('dr-to')||{}).value||'',t:t}],r=>{if(bt)bt.disabled=false;DRD=r;drDraw();if(r&&r.no){toast('문서번호 '+E(r.no)+' — 대장에 적었어요. 서류 뽑기의 문서번호 칸에 넣으면 그대로 찍혀요',8000);const tt=$('dr-t');if(tt)tt.value=''}});setTimeout(()=>{const b2=$('dr-go');if(b2)b2.disabled=false},5000)}function spLoad(){const b=$('sp-b'),m=$('sp-m');if(!b||!drOk())return;b.innerHTML='<div class="mt">불러오는 중…</div>';run('appApi',['spList',{ym:(m&&m.value)||drYm()}],r=>{SPD=r&&Array.isArray(r.rows)?r:null;if(!SPD){b.innerHTML='<div class="mt">불러오지 못했어요</div>';return}b.innerHTML=SPD.rows.length?SPD.rows.map((x,i)=>'<div style="padding:6px 0;border-top:1px solid #eee"><div>'+E(x.d)+' · '+E(x.c||'미분류')+' · <b>'+Number(x.amt||0).toLocaleString('ko-KR')+'원</b> · '+E(x.t)+(x.v?' · '+E(x.v):'')+'</div>'+(x.bad&&x.badWhy==='none'?'<span class="mt">금액이 없어요 · 지출 표에서 금액을 넣어 주세요</span>':(x.bad?'<span class="mt">금액을 읽지 못했어요 · 지출 표에서 숫자로 고쳐 주세요</span>':'<button type="button" class="m sm" onclick="spDoc('+i+')">지출결의서</button>'))+'</div>').join('')+(SPD.more?'<div class="mt">200줄 넘는 '+SPD.more+'줄은 안 보여요</div>':''):'<div class="mt">'+E(SPD.ym)+' 에 적은 지출이 없어요 — 현장 설정 표 목록의 지출 표에 적으면 여기 나와요</div>'})}function spGo(x,no){const C=window.__CDP;toast('지출결의서를 만들고 있어요…',60000);C.cl.doc('spend',{row:x.row,key:x.key,no:no||'',why:(($('sp-why')||{}).value||'')}).then(function(r){C.lastDoc=r;return Promise.resolve(C.preview(r)).then(function(){toast('지출결의서 — 미리보기를 열었어요. [인쇄]나 [PDF 저장]을 눌러 주세요.',6000)})},function(e){toast(E((e&&(e.msg||e.message))||'지출결의서를 만들지 못했어요'),6000)})}function spDoc(i){const x=SPD&&SPD.rows[i];if(!x||!drOk())return;const reg=$('sp-reg');if(reg&&reg.checked){run('appApi',['drAdd',{k:'지출결의',to:x.v||'',t:'지출결의서 '+x.d+' '+x.t,sp:{row:x.row,key:x.key}}],r=>{if(r){DRD=r;drDraw()}spGo(x,r&&r.no||'')});return}spGo(x,'')}function drPlace(){if(!drOk())return false;const s=$('p-set')||$('p-ctl');if(!s||$('dr-w'))return !!$('dr-w');const w=document.createElement('div');w.id='dr-w';w.innerHTML='<h2>문서대장 · 지출결의서</h2><div class="card"><div class="mt">문서번호를 대장에 적고 받아요(머리-연도-번호). 받은 번호를 서류 뽑기의 문서번호 칸에 넣으면 그대로 찍혀요. 관리 화면에서만 보여요.</div>'+'<select id="dr-k"><option>안내문</option><option>공문</option><option>지출결의</option><option>기타</option></select> <input id="dr-to" placeholder="호실·받는 곳" style="width:9em"> <input id="dr-t" placeholder="제목" style="width:14em"> <button type="button" id="dr-go" onclick="drAdd()">번호 받기</button><div id="dr-b" style="margin-top:6px"></div></div>'+'<div class="card"><div class="mt">현장 설정 지출 표의 한 줄로 지출결의서(결재 칸 담당·소장)를 뽑아요.</div><input type="month" id="sp-m" value="'+drYm()+'"> <button type="button" class="m sm" onclick="spLoad()">불러오기</button> <label class="mt"><input type="checkbox" id="sp-reg"> 문서대장 번호도 받기</label><div><input id="sp-why" placeholder="사유(넣으면 결의서에 한 줄)" style="width:100%;margin-top:4px"></div><div id="sp-b" style="margin-top:6px"></div></div>';s.appendChild(w);drLoad();return true}(function(){let n=0;const t=setInterval(function(){n++;let done=false;try{done=drPlace()}catch(e){}if(done||n>40){clearInterval(t);if(!done){const h=function(){let d2=false;try{d2=drPlace()}catch(e){}if(d2)document.removeEventListener('click',h,true)};document.addEventListener('click',h,true)}}},1500)})();function dcOk(){try{const C=window.__CDP;return typeof window.__svAtLeast==='function'&&!!window.__svAtLeast('20261223n')&&!!(C&&C.cl&&typeof C.cl.doc==='function'&&typeof C.preview==='function')}catch(e){return false}}function dcV(id){return (($(id)||{}).value||'').trim()}function dcGo(kind,p,lab,dk,dt){const C=window.__CDP,reg=$('dc-reg');const go=function(no){p.no=no||'';toast(lab+'를 만들고 있어요…',60000);C.cl.doc(kind,p).then(function(r){C.lastDoc=r;return Promise.resolve(C.preview(r)).then(function(){toast(lab+' — 미리보기를 열었어요. [인쇄]나 [PDF 저장]을 눌러 주세요.',6000)})},function(e){toast(E((e&&(e.msg||e.message))||lab+'를 만들지 못했어요'),6000)})};if(reg&&reg.checked&&typeof drOk==='function'&&drOk()){run('appApi',['drAdd',{k:dk,to:'',t:dt}],r=>{if(r&&typeof drDraw==='function'){DRD=r;drDraw()}go(r&&r.no||'')});return}go('')}function dcDraft(){const t=dcV('dc-t'),b=dcV('dc-b');if(!t){toast('기안 제목을 적어 주세요');return}if(!b){toast('기안 내용을 적어 주세요');return}dcGo('draft',{t:t,body:b,to:dcV('dc-to'),ref:dcV('dc-ref'),due:dcV('dc-due'),att:dcV('dc-att')},'기안서','기안','기안 '+t)}function dcRows(){const L=[];document.querySelectorAll('#dc-items .dc-r').forEach(r=>{const g=c=>((r.querySelector('[data-c="'+c+'"]')||{}).value||'').trim();if(g('n'))L.push({n:g('n'),s:g('s'),q:g('q'),u:g('u'),pr:g('pr'),note:g('note')})});return L}function dcAdd(){const w=$('dc-items');if(!w||w.children.length>=30)return;const d=document.createElement('div');d.className='dc-r';d.style.cssText='border:1px solid #e5e7eb;border-radius:12px;padding:8px 10px;margin-top:6px';const no=w.children.length+1;d.innerHTML='<div class="mt"><b>'+no+'번 물품</b></div><div><input data-c="n" placeholder="품명" style="width:100%"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px"><div><input data-c="s" placeholder="규격"></div><div><input data-c="u" placeholder="단위 (개·봉)"></div><div><input data-c="q" inputmode="decimal" placeholder="수량"></div><div><input data-c="pr" inputmode="numeric" placeholder="단가(원)"></div></div>';const pi=d.querySelector('[data-c="pr"]');if(pi)pi.addEventListener('input',function(){const v=pi.value.replace(/[^0-9]/g,'');const f=v?Number(v).toLocaleString('ko-KR'):'';if(f!==pi.value)pi.value=f});w.appendChild(d)}function dcBuy(){const L=dcRows(),why=dcV('dc-why'),k=($('dc-k')||{}).value==='품의'?'품의':'요청';if(!L.length){toast('품명을 한 줄 이상 적어 주세요');return}if(!why){toast('구매 사유(용도)를 적어 주세요');return}dcGo('buy',{kind:k,why:why,ven:dcV('dc-ven'),due:dcV('dc-bdue'),items:L},k==='품의'?'물품 구매 품의서':'물품 구매 요청서','구매',(k==='품의'?'구매 품의 ':'구매 요청 ')+L[0].n+(L.length>1?' 외 '+(L.length-1)+'건':''))}function dcPlace(){if(!dcOk())return false;if($('dc-w'))return true;const s=$('dr-w')||$('p-set')||$('p-ctl');if(!s)return false;const w=document.createElement('div');w.id='dc-w';w.innerHTML='<h2>기안서 · 물품 구매</h2><div class="card"><div class="mt">기안서를 써서 결재 칸(담당·소장)이 있는 문서로 뽑아요.</div><input id="dc-t" placeholder="기안 제목" style="width:100%"><textarea id="dc-b" rows="5" placeholder="기안 내용 (줄을 바꾸면 그대로 들어가요)" style="width:100%;margin-top:4px"></textarea><input id="dc-to" placeholder="수신 (안 쓰면 내부 결재)" style="width:100%;margin-top:4px"><input id="dc-ref" placeholder="참조" style="width:100%;margin-top:4px"><div style="margin-top:4px"><label class="f ux-l" for="dc-due">시행일자</label><input id="dc-due" type="date" style="width:100%"></div><input id="dc-att" placeholder="붙임 (견적서 1부 등)" style="width:100%;margin-top:4px"><button type="button" style="margin-top:6px" onclick="dcDraft()">기안서 뽑기</button></div><div class="card"><div class="mt">물품 구매 요청서나 품의서를 뽑아요. 수량×단가로 금액·합계(한글 금액)를 채워요.</div><select id="dc-k"><option value="요청">구매 요청서</option><option value="품의">구매 품의서</option></select><div id="dc-items"></div><button type="button" class="m sm" style="margin-top:4px" onclick="dcAdd()">줄 더하기</button><input id="dc-why" placeholder="구매 사유(용도)" style="width:100%;margin-top:4px"><input id="dc-ven" placeholder="구매처 (안 정했으면 비움)" style="width:100%;margin-top:4px"><div style="margin-top:4px"><label class="f ux-l" for="dc-bdue">필요일</label><input id="dc-bdue" type="date" style="width:100%"></div><button type="button" style="margin-top:6px" onclick="dcBuy()">구매 서류 뽑기</button></div><label class="mt" style="display:flex;align-items:center;gap:8px;margin:6px 2px"><input type="checkbox" id="dc-reg" style="width:22px;height:22px;min-height:0;margin:0;flex:none"> 문서대장 번호도 받기(기안·구매·보고·요청)</label>';if(s.id==='dr-w')s.parentNode.insertBefore(w,s.nextSibling);else s.appendChild(w);dcAdd();dcAdd();return true}(function(){let n=0;const t=setInterval(function(){n++;let done=false;try{done=dcPlace()}catch(e){}if(done||n>40){clearInterval(t);if(!done){const h=function(){let d2=false;try{d2=dcPlace()}catch(e){}if(d2)document.removeEventListener('click',h,true)};document.addEventListener('click',h,true)}}},1600)})();var RPE=[];function rpHint(){const k=($('rp-k')||{}).value||'사고',H={'사고':['사고 경위 (언제·어디서·무엇이·어떻게)','조치 사항 (누가·무엇을 했는지)','재발 방지 대책'],'작업':['작업 내용','작업 결과','후속 조치'],'점검':['점검 내용','점검 결과(지적 사항)','조치 계획']}[k];['rp-s1','rp-s2','rp-s3'].forEach((id,i)=>{const e=$(id);if(e)e.placeholder=H[i]});const w=$('rp-emw');if(w)w.style.display=k==='사고'?'':'none'}function rpEm(){const sel=$('rp-em');if(!sel)return;run('teamApi',['datRepEm',{}],r=>{RPE=(r&&r.rows)||[];sel.innerHTML='<option value="">비상 발령 기록에서 고르기 (안 골라도 돼요)</option>'+RPE.map(x=>'<option value="'+E(x.no)+'">'+E((x.drill?'[훈련] ':'')+x.sit+(x.sub?' — '+x.sub:'')+' · '+x.at+(x.loc?' · '+x.loc:''))+'</option>').join('');if(!RPE.length)sel.innerHTML='<option value="">비상 발령 기록이 아직 없어요</option>'})}function rpPick(){const v=($('rp-em')||{}).value||'',x=RPE.filter(r=>r.no===v)[0],s1=$('rp-s1');if(s1)s1.placeholder=x?'사고 경위 — 비워 두면 비상 발령 기록(상황·특이사항·발령 시각)으로 채워요':'사고 경위 (언제·어디서·무엇이·어떻게)';if(!x)return;const set=(id,s)=>{const e=$(id);if(e&&!e.value.trim())e.value=s};set('rp-t',(x.drill?'[훈련] ':'')+x.sit+(x.sub?' — '+x.sub:''));set('rp-when',x.at);set('rp-where',x.loc)}var RPH=[],RPK='사고',RPS={};function rpSwap(){const k=($('rp-k')||{}).value||'사고';if(k===RPK){rpHint();return}const ids=['rp-t','rp-when','rp-where','rp-s1','rp-s2','rp-s3','rp-att'],cur={};let had=false;ids.forEach(i=>{const e=$(i);cur[i]=e?e.value:'';if(String(cur[i]).trim())had=true});cur.ph=RPH.slice();if(RPH.length)had=true;RPS[RPK]=cur;const nx=RPS[k]||{};ids.forEach(i=>{const e=$(i);if(e)e.value=nx[i]||''});RPH=(nx.ph||[]).slice();const pn=$('rp-phn');if(pn)pn.textContent=RPH.length?'사진 '+RPH.length+'장 붙임':'';const N={'사고':'사고 보고서','작업':'작업 완료 보고서','점검':'점검 결과 보고서'};if(had&&typeof toast==='function')toast(N[RPK]+'에 적던 글'+(cur.ph.length?'·사진':'')+'은 따로 두었어요. 다시 고르면 돌아와요',5000);RPK=k;rpHint()}function rpShrink(f,cb){const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const m=1024,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.7).split(',')[1])};im.onerror=()=>cb('');im.src=rd.result};rd.readAsDataURL(f)}function rpPh(inp){const fs=[].slice.call(inp.files||[]).slice(0,4);inp.value='';RPH=[];let n=0;const nx=()=>{if(n>=fs.length){const e=$('rp-phn');if(e)e.textContent=RPH.length?'사진 '+RPH.length+'장 붙임':'사진을 읽지 못했어요';return}rpShrink(fs[n++],b=>{if(b&&b.length<=400000)RPH.push(b);nx()})};nx()}function rpGo(){const k=($('rp-k')||{}).value||'사고',em=k==='사고'?(($('rp-em')||{}).value||''):'',t=dcV('rp-t'),s1=dcV('rp-s1');if(!t&&!em){toast('보고서 제목을 적어 주세요');return}if(!s1&&!em){toast('첫 칸('+(k==='사고'?'사고 경위':k==='작업'?'작업 내용':'점검 내용')+')을 적어 주세요');return}const N={'사고':'사고 보고서','작업':'작업 완료 보고서','점검':'점검 결과 보고서'}[k];dcGo('rep',{k:k,em:em,t:t,when:dcV('rp-when'),where:dcV('rp-where'),s1:s1,s2:dcV('rp-s2'),s3:dcV('rp-s3'),att:dcV('rp-att'),ph:RPH.slice(0,4)},N,'보고',N.replace(' 보고서','')+' '+(t||'보고'))}function rpPlace(){const w=$('dc-w');if(!w)return false;if($('rpk-w'))return true;const d=document.createElement('div');d.id='rpk-w';d.className='card';d.innerHTML='<div class="mt"><b>보고서</b> — 사고·작업 완료·점검 결과 보고서를 결재 칸(담당·소장)이 있는 문서로 뽑아요.</div><select id="rp-k" onchange="rpSwap()"><option value="사고">사고 보고서</option><option value="작업">작업 완료 보고서</option><option value="점검">점검 결과 보고서</option></select><div id="rp-emw" style="margin-top:4px"><select id="rp-em" onchange="rpPick()" style="width:100%"><option value="">비상 발령 기록 불러오는 중…</option></select></div><input id="rp-t" placeholder="보고서 제목" style="width:100%;margin-top:4px"><input id="rp-when" placeholder="일시 (예: 12월 26일 14시 30분)" style="width:100%;margin-top:4px"><input id="rp-where" placeholder="장소" style="width:100%;margin-top:4px"><textarea id="rp-s1" rows="3" style="width:100%;margin-top:4px"></textarea><textarea id="rp-s2" rows="3" style="width:100%;margin-top:4px"></textarea><textarea id="rp-s3" rows="2" style="width:100%;margin-top:4px"></textarea><input id="rp-att" placeholder="붙임 (서류 이름 등)" style="width:100%;margin-top:4px"><button type="button" style="margin-top:6px" onclick="$(&quot;rp-ph&quot;).click()">사진 붙이기 (4장까지)</button><input id="rp-ph" type="file" accept="image/*" multiple hidden onchange="rpPh(this)"> <span id="rp-phn" class="mt"></span><br><button type="button" style="margin-top:6px" onclick="rpGo()">보고서 뽑기</button>';const lab=w.querySelector('label.mt');if(lab)w.insertBefore(d,lab);else w.appendChild(d);rpHint();rpEm();return true}(function(){let n=0;const t=setInterval(function(){n++;let done=false;try{done=rpPlace()}catch(e){}if(done||n>60){clearInterval(t);if(!done){const h=function(){let d2=false;try{d2=rpPlace()}catch(e){}if(d2)document.removeEventListener('click',h,true)};document.addEventListener('click',h,true)}}},1700)})();var VQS=[],VQH=[];function vqLoad(){const sel=$('vq-src');if(!sel)return;run('teamApi',['datVreqSrc',{}],r=>{VQS=(r&&r.rows)||[];sel.innerHTML='<option value="">고장 고르기 (공용 민원 · 하자 · 미결) — 안 골라도 돼요</option>'+VQS.map((x,i)=>'<option value="'+i+'">'+E('['+x.src+'] '+x.t+(x.where?' · '+x.where:''))+'</option>').join('');if(!VQS.length)sel.innerHTML='<option value="">안 끝난 고장이 아직 없어요</option>';const c=$('vq-cost');if(c&&!c.value&&r&&r.rule)c.value=r.rule})}
function vqPick(){const x=VQS[+(($('vq-src')||{}).value)];if(!x)return;const set=(id,v)=>{const e=$(id);if(e)e.value=v||''};set('vq-t',x.t);set('vq-where',x.where);set('vq-when',x.when);set('vq-s1',x.what)}
function vqPh(inp){const fs=[].slice.call(inp.files||[]).slice(0,4);inp.value='';VQH=[];let n=0;const nx=()=>{if(n>=fs.length){const e=$('vq-phn');if(e)e.textContent=VQH.length?'사진 '+VQH.length+'장 붙임':'사진을 읽지 못했어요';return}(typeof rpShrink==='function'?rpShrink:function(f,cb){cb('')})(fs[n++],b=>{if(b&&b.length<=400000)VQH.push(b);nx()})};nx()}
function vqRule(){const c=dcV('vq-cost');run('teamApi',['datVreqDoc',{rule:c}],r=>toast(c?'비용 부담 규칙을 이 현장 기본으로 저장했어요':'비용 부담 규칙을 비웠어요'))}
function vqGo(){const t=dcV('vq-t'),s1=dcV('vq-s1');if(!t){toast('요청 제목을 적어 주세요');return}if(!s1){toast('고장 내용을 적어 주세요');return}dcGo('vreq',{t:t,where:dcV('vq-where'),when:dcV('vq-when'),s1:s1,s2:dcV('vq-s2'),ven:dcV('vq-ven'),due:dcV('vq-due'),cost:dcV('vq-cost'),att:'',ph:VQH.slice(0,4)},'업체 수리 요청서','요청','업체 요청 '+t)}
function vqPlace(){const w=$('dc-w');if(!w)return false;if($('vq-w'))return true;if(!$('rpk-w'))return false;const d=document.createElement('div');d.id='vq-w';d.className='card';d.innerHTML='<div class="mt"><b>업체 요청서</b> — 고장을 고르면 내용이 채워지고, 결재 칸(담당·소장)이 있는 수리 요청서로 뽑아요.</div><select id="vq-src" onchange="vqPick()" style="width:100%"><option value="">불러오는 중…</option></select><input id="vq-t" placeholder="요청 제목 (예: 지하 2층 배수펌프 고장)" style="width:100%;margin-top:4px"><input id="vq-where" placeholder="위치" style="width:100%;margin-top:4px"><input id="vq-when" placeholder="발견 일시" style="width:100%;margin-top:4px"><textarea id="vq-s1" rows="3" placeholder="고장 내용" style="width:100%;margin-top:4px"></textarea><textarea id="vq-s2" rows="2" placeholder="요청 사항 (비우면: 점검 후 수리 방법·견적·일정 회신)" style="width:100%;margin-top:4px"></textarea><input id="vq-ven" placeholder="받는 업체" style="width:100%;margin-top:4px"><label class="mt" style="display:block;margin-top:4px">회신 희망일 <input id="vq-due" type="date"></label><textarea id="vq-cost" rows="2" placeholder="비용 부담 — 현장 규칙이 정해지면 적어요 (비우면 문서에 빈칸)" style="width:100%;margin-top:4px"></textarea><button type="button" class="m sm" style="margin-top:4px" onclick="vqRule()">이 비용 부담 글을 현장 기본으로</button><br><button type="button" style="margin-top:6px" onclick="$(&quot;vq-ph&quot;).click()">사진 붙이기 (4장까지)</button><input id="vq-ph" type="file" accept="image/*" multiple hidden onchange="vqPh(this)"> <span id="vq-phn" class="mt"></span><br><button type="button" style="margin-top:6px" onclick="vqGo()">업체 요청서 뽑기</button>';$('rpk-w').insertAdjacentElement('afterend',d);vqLoad();return true}(function(){let n=0;const t=setInterval(function(){n++;let done=false;try{done=vqPlace()}catch(e){}if(done||n>60){clearInterval(t);if(!done){const h=function(){let d2=false;try{d2=vqPlace()}catch(e){}if(d2)document.removeEventListener('click',h,true)};document.addEventListener('click',h,true)}}},1900)})();
function lsNotice(i){const x=LSD&&LSD[i];if(!x)return;try{if($('p-set')&&typeof tab==='function')tab('set');else if(typeof show==='function')show('ctl')}catch(e){}let n=0;const tm=setInterval(()=>{const k=$('cd-dk'),t=$('cd-dnt');if((!k||!t)&&++n<20)return;clearInterval(tm);if(!k||!t){toast('설정의 서류 뽑기에서 안내문 › 임대차 계약 만료 안내를 골라 주세요');return}const ch=el=>{try{el.dispatchEvent(new Event('change'))}catch(e){}};k.value='notice';ch(k);t.value='계약만료';ch(t);const sv=(id,v)=>{const el=$(id);if(el)el.value=String(v==null?'':v)};sv('cd-dnh',x.ho);sv('cd-dnn',x.name);sv('cd-dn1',x.start);sv('cd-dn2',x.end);sv('cd-dna',x.dep);sv('cd-dnb',x.rent);const m=$('cd-dmsg'),go=$('cd-dgo');if(m&&!(go&&go.disabled))m.textContent='[서류 뽑기]를 누르면 '+x.ho+'호 계약 만료 안내문을 만들어요.';const c=$('cd-doc');if(c&&c.scrollIntoView)c.scrollIntoView({block:'start'})},150)}
function pwOn(x){return !!(x&&x.wo)}function pwLeft(x){if(!pwOn(x))return null;const a=new Date(x.wo+'T00:00:00'),b=new Date(T+'T00:00:00');return Math.round((a-b)/864e5)}
function pw(i){const x=PD[i];if(!x)return;const send=(v,done)=>run('pendApi',['wait',x.key,JSON.stringify({who:v.who||'',on:v.on||''})],a=>{if(done)done();drawPend(a);toast(v.on?''+E(v.on.slice(5).replace('-','/'))+'에 다시 보여 드려요':'기다림을 지웠어요')});
if(window.uiForm)uiForm({title:'기다리는 일',help:(x.t||'')+' — 누구를·언제 다시 볼지 적으면 그날 홈 지금 챙길 것에 떠요. 날짜를 비우면 지워요.',fields:[{k:'who',label:'누구를 기다려요',value:x.w||'',placeholder:'예: 승강기 업체 회신 · 302호 연락'},{k:'on',label:'다시 볼 날',type:'date',value:x.wo||''}]},(v,done)=>send(v,done));
else{uiP('누구를 기다려요 (예: 업체 회신)',x.w||'').then(w=>{if(w===null)return;uiP('다시 볼 날 (YYYY-MM-DD, 비우면 지움)',x.wo||'').then(o=>{if(o===null)return;send({who:w,on:String(o||'').trim()})})})}}
{const _dp=drawPend;drawPend=function(a){_dp.apply(this,arguments);try{const h=$('h-pend');if(!h||!Array.isArray(a))return;const its=h.querySelectorAll(':scope > .it');a.forEach((x,i)=>{const el=its[i];if(!el||!x||!x.wv)return;const bt=el.querySelector('.bt');if(bt&&!bt.querySelector('.pw-b'))bt.insertAdjacentHTML('beforeend','<button class="m pw-b" onclick="pw('+i+')">기다림</button>');if(pwOn(x)&&!el.querySelector('.pw-l')){const l=pwLeft(x);el.querySelector('.tx').insertAdjacentHTML('afterend','<div class="mt pw-l">'+(x.w?E(x.w)+' · ':'')+E(x.wo.slice(5).replace('-','/'))+' 다시 보기 '+dd(l)+'</div>')}})}catch(e){}try{drawNow()}catch(e){}}}
{const _dn2=drawNow;drawNow=function(){_dn2.apply(this,arguments);try{const h=$('h-now');if(!h||!Array.isArray(PD))return;h.querySelectorAll('.pw-now').forEach(e=>e.remove());const due=PD.map((x,i)=>[x,i]).filter(z=>pwOn(z[0])&&pwLeft(z[0])<=0);if(!due.length)return;const em=h.querySelector('.empty');if(em)em.remove();h.insertAdjacentHTML('afterbegin',due.map(z=>{const x=z[0];return '<div class="it r pw-now"><div class="mt">다시 볼 날 · '+(x.w?E(x.w):'기다리는 일')+' '+dd(pwLeft(x))+'</div><div class="tx">'+E(x.t)+'</div><div class="bt"><button class="g" onclick="pd('+z[1]+')">완료</button><button class="m" onclick="pw('+z[1]+')">날짜 미루기</button></div></div>'}).join(''))}catch(e){}}}
function dlyRow(x){return '<div class="it '+(x.at?'g':'r')+'"><div class="tx"><b>'+E(x.name)+'</b>'+(x.loc?' <span class="mt">'+E(x.loc)+'</span>':'')+'</div><div class="mt">'+(x.at?'✓ '+E(x.at)+' · '+E(x.how)+(x.by?' · '+E(x.by):''):'안 함')+'</div>'+(x.at?'':'<div class="bt"><button class="m sm" onclick="dlyPhoto(\''+EJ(x.code)+'\')">사진으로 했어요</button></div>')+'</div>'}
function dlyDraw(L){L=Array.isArray(L)?L:[];window._dly=L;const n=L.filter(x=>x.at).length;mOpen('<b style="font-size:17px">매일 하는 일 · 오늘 '+n+'/'+L.length+'</b><div class="mt" style="margin:4px 0 8px">QR을 찍거나 사진을 남긴 것만 했다고 적어요. 안 한 것은 업무일지에 \'안 함\'으로 나가요.</div>'+(L.length?L.map(dlyRow).join(''):'<div class="empty">아직 없어요. QR 목록에서 종류를 \'매일 하는 일\'로 넣고 스티커를 붙여 주세요.</div>')+'<div class="bt"><button class="m" onclick="qrManage()">QR 목록</button><button class="m" onclick="mClose()">닫기</button></div>')}
function dlyOpen(){run('appApi',['dailyDay',{}],dlyDraw)}
function dlyPhoto(code){const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;toast('사진 올리는 중…',30000);createImageBitmap(f).then(b=>{const s=Math.min(1,1280/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',0.8);run('appApi',['dailyPhoto',{code:code,b64:d.slice(d.indexOf(',')+1)}],L=>{dlyDraw(L);toast('사진으로 남겼어요')})}).catch(()=>toast('사진을 읽지 못했어요'))};i.click()}
function mvPlanShow(r,go){window._mvp=r;const L=r.steps||[];mOpen('<b style="font-size:17px">'+E(r.ho)+'호 '+E(r.kind)+' '+E(String(r.date).slice(5).replace('-','/'))+' · 할 일 '+L.length+'개</b><div class="mt" style="margin:4px 0 8px">'+(go?'업무 일정으로 넣었어요'+(r.had?' (이미 있던 '+r.had+'개는 그대로)':''):'아래 날짜로 업무 일정에 넣어요. 순서는 현장마다 [순서 고치기]로 바꿔요.')+'</div>'+(L.map(s=>'<div class="it b"><div class="mt">'+E(s.date.slice(5).replace('-','/'))+' · '+(s.off===0?E(r.kind)+' 날':s.off<0?E(r.kind)+' '+(-s.off)+'일 전':E(r.kind)+' '+s.off+'일 뒤')+'</div><div class="tx">'+E(s.t)+'</div></div>').join('')||'<div class="empty">'+E(r.kind)+' 순서가 없어요. [순서 고치기]로 넣어 주세요.</div>')+'<div class="bt">'+(go?'':'<button onclick="mvPlanGo()"'+(L.length?'':' disabled')+'>일정으로 넣기</button><button class="m" onclick="mvPlanEdit()">순서 고치기</button>')+'<button class="m" onclick="mClose()">닫기</button></div>')}
function mvPlan(){const ho=mvHo();if(!ho)return;const kind=$('mv-st').value;const go=d=>{if(!d)return;run('appApi',['mvPlan',{ho:ho,kind:kind,date:d,dry:1}],r=>mvPlanShow(r,false))};if(window.uiForm)uiForm({title:ho+'호 '+kind+' 날짜',help:'날짜 하나만 넣으면 앞뒤로 할 일을 업무 일정으로 만들어요',fields:[{k:'d',label:kind+' 날짜',type:'date',value:T,required:true}]},(v,done)=>{done();go(v.d)});else uiP(kind+' 날짜 (YYYY-MM-DD)',T).then(go)}
function mvPlanGo(){const r=window._mvp;if(!r)return;run('appApi',['mvPlan',{ho:r.ho,kind:r.kind,date:r.date}],x=>{mvPlanShow(x,true);toast('할 일 '+x.made+'개를 일정에 넣었어요');try{run('appApi',['cal',{}],a=>{CAL=a;drawNow()})}catch(e){}})}
function mvPlanEdit(){const r=window._mvp;if(!r||!window.uiForm)return;uiForm({title:'입주·퇴거 순서',help:'한 줄에 하나: 입주 또는 퇴거, 날짜 차이(앞이면 -, 뒤면 +), 할 일. 예) 퇴거 -7 검침 날짜 잡기',fields:[{k:'t',label:'순서',type:'textarea',value:r.tpl||''}]},(v,done)=>run('appApi',['mvPlanSet',{text:v.t}],()=>{done();run('appApi',['mvPlan',{ho:r.ho,kind:r.kind,date:r.date,dry:1}],x=>mvPlanShow(x,false));toast('순서를 저장했어요')}))}
let SEA=null;function seaDraw(r){SEA=r;const by={};(r.items||[]).forEach((x,i)=>{(by[x.list]=by[x.list]||[]).push([x,i])});mOpen('<b style="font-size:17px">계절 점검표 · '+E(String(r.ym).slice(5).replace(/^0/,''))+'월 '+r.n+'/'+(r.items||[]).length+'</b><div class="mt" style="margin:4px 0 8px">[했어요]를 누르면 오늘 업무일지에 완료로 들어가요. 항목은 현장마다 [항목 고치기]로 바꿔요.</div>'+(Object.keys(by).map(k=>'<h2>'+E(k)+'</h2>'+by[k].map(z=>{const x=z[0];return '<div class="it '+(x.at?'g':'b')+'"><div class="tx">'+E(x.item)+'</div><div class="mt">'+(x.at?'✓ '+E(String(x.at).slice(5,16))+(x.by?' · '+E(x.by):''):'아직')+(x.src?' · 출처: '+E(x.src):'')+'</div><div class="bt"><button class="'+(x.at?'m ':'')+'sm" onclick="seaTick('+z[1]+')">'+(x.at?'되돌리기':'했어요')+'</button></div></div>'}).join('')).join('')||'<div class="empty">이번 달 점검표가 없어요. [항목 고치기]로 달마다 넣어 주세요.</div>')+'<div class="bt"><button class="m" onclick="seaEdit()">항목 고치기</button><button class="m" onclick="mClose()">닫기</button></div>');try{drawNow()}catch(e){}}
function seaOpen(){run('appApi',['seaChk',{}],seaDraw)}
function seaTick(i){const x=SEA&&SEA.items[i];if(!x)return;run('appApi',['seaDone',{list:x.list,item:x.item,on:!x.at}],r=>{seaDraw(r);toast(x.at?'되돌렸어요 (일지 줄도 지웠어요)':'업무일지에 넣었어요')})}
function seaEdit(){if(!SEA||!window.uiForm)return;uiForm({title:'계절 점검표 항목',help:'한 줄에 하나: 달 | 점검표 이름 | 항목 | 출처(선택). 예) 12,1,2 | 동파 대비 | 계량기 보온',fields:[{k:'t',label:'항목',type:'textarea',value:SEA.tpl||''}]},(v,done)=>run('appApi',['seaSet',{text:v.t}],r=>{done();seaDraw(r);toast('항목을 저장했어요')}))}
{const _dn3=drawNow;drawNow=function(){_dn3.apply(this,arguments);try{const h=$('h-now');if(!h)return;h.querySelectorAll('.sea-now').forEach(e=>e.remove());if(SEA===null){SEA=false;try{google.script.run.withSuccessHandler(r=>{if(r&&Array.isArray(r.items))SEA=r;else if(!SEA)SEA=false;try{drawNow()}catch(e){}}).withFailureHandler(()=>{if(!SEA)SEA=false}).appApi(K,'seaChk',{})}catch(e){}return}if(!SEA||!SEA.items||!SEA.items.length||SEA.n>=SEA.items.length)return;const em=h.querySelector('.empty');if(em)em.remove();h.insertAdjacentHTML('beforeend','<div class="it y sea-now"><div class="mt">계절 점검표 · '+E(String(SEA.ym).slice(5).replace(/^0/,''))+'월</div><div class="tx">'+E(Array.from(new Set(SEA.items.map(x=>x.list))).join(' · '))+' '+SEA.n+'/'+SEA.items.length+'</div><div class="bt"><button class="m sm" onclick="seaOpen()">점검표 열기</button></div></div>')}catch(e){}}}
function refPick(cb){const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;createImageBitmap(f).then(b=>{const s=Math.min(1,960/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',0.8);cb(d)}).catch(()=>toast('사진을 읽지 못했어요'))};i.click()}
function refSet(){const r=window._qr;if(!r)return;refPick(d=>{toast('올리는 중…',30000);run('appApi',['qrRef',{code:r.code,b64:d.slice(d.indexOf(',')+1)}],()=>{r.ref=true;qrDraw(r);toast('정상 사진을 등록했어요')})})}
function refCmp(){const r=window._qr;if(!r)return;toast('정상 사진 불러오는 중…',20000);run('appApi',['qrRefGet',{code:r.code}],g=>{try{$('toast').style.display='none'}catch(e){}if(!g||g.none||!g.b64){toast('정상 사진을 불러오지 못했어요');return}const ref='data:image/jpeg;base64,'+g.b64;refPick(d=>{window._refNow=d;mOpen('<b style="font-size:17px">'+E(r.name)+' · 같은 자리에서 찍었나요?</b><div class="mt" style="margin:4px 0 8px">위가 정상일 때, 아래가 지금이에요. 다른 곳이 없으면 [정상]을 눌러요.</div><div class="mt">정상 사진 · '+E(String(g.at||'').slice(0,10))+'</div><img alt="정상 사진" src="'+ref+'" style="width:100%;border-radius:10px;display:block"><div class="mt" style="margin-top:8px">지금</div><img alt="지금 찍은 사진" src="'+d+'" style="width:100%;border-radius:10px;display:block"><div class="bt" style="margin-top:10px"><button class="g" onclick="refSend(1)">정상</button><button style="background:#b91c1c" onclick="refSend(0)">이상</button><button class="m" onclick="refCmp()">다시 찍기</button></div>')})})}
function refSend(ok){const r=window._qr,d=window._refNow;if(!r||!d)return;const go=note=>run('appApi',['qrCheck',{code:r.code,ok:ok?1:0,note:note||'',b64:d.slice(d.indexOf(',')+1)}],x=>{mClose();toast(ok?'정상으로 남겼어요':'이상으로 남겼어요 · 업무일지 미결에 들어가요',5000);run('appApi',['qrScan',{code:r.code,ts:Date.now()}],qrDraw)});if(ok){go('');return}uiP('무엇이 다른가요? (예: 압력계 바늘이 빨간 칸)').then(n=>{if(n&&n.trim())go(n.trim())})}
{const _qd=qrDraw;qrDraw=function(r){_qd.apply(this,arguments);try{if(!r||r.kind!=='설비'||!r.rv)return;const bt=$('qr-out').querySelector('.bt');if(bt)bt.insertAdjacentHTML('beforeend',(r.ref?'<button class="sm" onclick="refCmp()">정상 사진과 비교해 찍기</button>':'')+'<button class="m sm" onclick="refSet()">'+(r.ref?'정상 사진 바꾸기':'정상 사진 등록')+'</button>')}catch(e){}}}
let NUM=null;
function numJ(it,v){if(v>=it.ok[0]&&v<=it.ok[1])return '정상';if(it.warn&&v>=it.warn[0]&&v<=it.warn[1])return '주의';return '즉시 보고'}
function numDraw(r){NUM=r;const C={'정상':'#15803d','주의':'#b45309','즉시 보고':'#b91c1c'};mOpen('<b style="font-size:17px">숫자 판정</b><div class="mt" style="margin:4px 0 8px">숫자를 넣으면 정상·주의·즉시 보고를 바로 보여 줘요. 범위는 현장이 [항목 고치기]로 정하고, 기본값은 법에 있는 값만이에요.</div>'+(r.items||[]).map((it,i)=>'<div class="it b"><div class="tx"><b>'+E(it.n)+'</b> <span class="mt">정상 '+it.ok[0]+'~'+it.ok[1]+E(it.u)+(it.warn?' · 주의 '+it.warn[0]+'~'+it.warn[1]+E(it.u):'')+'</span></div><div class="row"><input id="num-v'+i+'" inputmode="decimal" placeholder="값 ('+E(it.u)+')" oninput="numShow('+i+')"><button class="sm" onclick="numSave('+i+')">기록</button></div><div id="num-j'+i+'" class="mt" aria-live="polite"></div><div class="mt">근거: '+E(it.src||'현장 기준')+(it.d?' · '+E(it.d):'')+'</div></div>').join('')+((r.recent||[]).length?'<h2>최근 기록</h2>'+r.recent.slice(0,8).map(x=>'<div class="mt">'+E(String(x.at).slice(5,16))+' · '+E(x.n)+' '+E(x.v)+E(x.u)+' · <b style="color:'+(C[x.j]||'inherit')+'">'+E(x.j)+'</b>'+(x.by?' · '+E(x.by):'')+'</div>').join(''):'')+'<div class="bt"><button class="m" onclick="numEdit()">항목 고치기</button><button class="m" onclick="mClose()">닫기</button></div>')}
function numShow(i){const it=NUM&&NUM.items[i],el=$('num-v'+i),o=$('num-j'+i);if(!it||!el||!o)return;const s=el.value.trim(),v=Number(s);if(!s||!isFinite(v)){o.innerHTML='';return}const j=numJ(it,v),C={'정상':'#15803d','주의':'#b45309','즉시 보고':'#b91c1c'};o.innerHTML='<b style="font-size:16px;color:'+C[j]+'">'+j+'</b>'+(j==='즉시 보고'?' · 책임자에게 바로 알려 주세요':'')}
function numSave(i){const it=NUM&&NUM.items[i],el=$('num-v'+i);if(!it||!el)return;const v=Number(el.value.trim());if(!el.value.trim()||!isFinite(v)){toast('숫자를 넣으세요');return}run('appApi',['numLog',{n:it.n,v:v}],x=>{toast(x.j+'으로 기록했어요'+(x.j==='즉시 보고'?' · 업무일지 미결에 들어가요':''),5000);run('appApi',['numList',{}],numDraw)})}
function numOpen(){run('appApi',['numList',{}],numDraw)}
function numEdit(){if(!NUM||!window.uiForm)return;uiForm({title:'숫자 판정 항목',help:'한 줄에 하나: 이름 | 단위 | 정상 a~b | 주의 a~b(비워도 됨) | 근거 | 근거 날짜',fields:[{k:'t',label:'항목',type:'textarea',value:NUM.tpl||''}]},(v,done)=>run('appApi',['numSet',{text:v.t}],r=>{done();numDraw(r);toast('항목을 저장했어요')}))}
function hzqDraw(r){window._hzq=r;mOpen('<b style="font-size:17px">입주민 접수 QR</b><div class="mt" style="margin:4px 0 8px">일반(세대 하자) 1장과 자리마다 1장씩 스티커를 만들어요. 자리 QR로 들어오면 같은 고장은 한 건으로 합쳐요. 장난 접수는 자동으로 걸러요.</div>'+(r.items||[]).map((x,i)=>'<div class="it b"><div class="tx"><b>'+(x.at?E(x.at):'일반 · 세대 하자')+'</b></div>'+(String(x.url||'').indexOf('/hz.html#')>=0?'<button class="m sm" onclick="hzqCopy('+i+')">주소 복사</button>':'')+'</div>').join('')+(String(((r.items||[])[0]||{}).url||'').indexOf('/hz.html#')>=0?'<div class="mt" style="margin:8px 0">이 QR은 소장님 구글 허락으로 움직여요. 허락을 거두거나 팀을 새로 만들면 멈추고, 그때는 다시 켜서 새로 인쇄해 붙여야 해요. 팀을 회사·단지 계정으로 만들었다면 소장님이 바뀌어도 그대로 써요.</div>':'')+'<div class="bt"><button onclick="hzqDoc()">QR 스티커 문서 만들기</button><button class="m" onclick="hzqEdit()">자리 고치기</button><button class="m" onclick="mClose()">닫기</button></div>')}
function hzqOpen(){const H=window.__CDP&&window.__CDP.hzBase;if(typeof H!=='function'){run('appApi',['hzQr',{}],hzqDraw);return}toast('접수 QR 상태를 보고 있어요',20000);H().then(b=>{window._hzb=b||{};try{$('toast').style.display='none'}catch(e){}if(!b||!b.base){hzqOff(b||{});return}run('appApi',['hzQr',{base:b.base}],hzqDraw)},()=>hzqOff({msg:'접수 QR 상태를 확인하지 못했어요. 인터넷이 되는 곳에서 다시 열어 주세요.'}))}
function hzqOff(b){mOpen('<b style="font-size:17px">입주민 접수 QR</b><div class="mt" style="margin:6px 0 10px">'+E(b.msg||'입주민 접수 QR이 꺼져 있어요. 설정 › 팀 › 입주민 접수 QR에서 켜 주세요.')+'</div><div class="bt">'+(b.go?'<button onclick="mClose();window.__CDP.hzCard()">켜러 가기</button>':'')+'<button class="m" onclick="mClose()">닫기</button></div>')}
async function hzqCopy(i){const x=((window._hzq||{}).items||[])[+i];if(!x||!x.url)return;const done=()=>toast('주소를 복사했어요',3000);try{navigator.clipboard.writeText(x.url).then(done,async ()=>(await uiP('이 주소를 복사해 주세요',x.url)))}catch(e){(await uiP('이 주소를 복사해 주세요',x.url))}}
function hzqEdit(){const r=window._hzq||{};if(!window.uiForm)return;uiForm({title:'접수 자리',help:'한 줄에 한 자리. 예) 101동 승강기 앞 · 지하 2층 주차장 · 놀이터',fields:[{k:'t',label:'자리',type:'textarea',value:(r.list||[]).join('\n')}]},(v,done)=>run('appApi',['hzQr',{base:(window._hzb||{}).base,text:v.t}],x=>{done();hzqDraw(x);toast('자리를 저장했어요')}))}
function hzqPrint(r){const it=(r&&r.items)||[];if(!it.length||!it.every(x=>String(x.svg||'').indexOf('<svg')===0)){toast('스티커를 만들지 못했어요. 다시 해 주세요',5000);return}let o=document.getElementById('hzq-pr');if(o)o.remove();o=document.createElement('div');o.id='hzq-pr';o.innerHTML='<style>#hzq-pr{position:fixed;inset:0;z-index:95;background:#fff;color:#111;overflow:auto;padding:16px}#hzq-pr .bar{display:flex;gap:8px;margin-bottom:12px}#hzq-pr .st{border:2px dashed #999;border-radius:12px;padding:14px;margin:0 0 14px;text-align:center;page-break-inside:avoid;break-inside:avoid}#hzq-pr .st svg{width:220px;height:220px}#hzq-pr .t{font-size:22px;font-weight:800;margin:6px 0}#hzq-pr .s{font-size:14px;color:#444}@media print{body>*:not(#hzq-pr){display:none!important}#hzq-pr{position:static;padding:0}#hzq-pr .bar{display:none}#hzq-pr .st{page-break-after:always}}</style><div class="bar"><button onclick="window.print()">인쇄</button><button class="m" onclick="hzqPrClose()">닫기</button></div><div class="bar s" style="display:block;text-align:left">이 QR은 소장님 구글 허락으로 움직여요. 허락을 거두거나 팀을 새로 만들면 멈추고, 그때는 다시 켜서 새로 인쇄해 붙여야 해요. 팀을 회사·단지 계정으로 만들었다면 소장님이 바뀌어도 그대로 써요.</div>'+it.map(x=>'<div class="st"><div class="s">'+E(r.site||'')+'</div><div class="t">'+(x.at?'고장·불편 신고 · '+E(x.at):'세대 하자 접수')+'</div>'+x.svg+'<div class="s">휴대폰 카메라로 찍으면 바로 접수돼요. 로그인은 필요 없어요.</div></div>').join('');document.body.appendChild(o)}
function hzqPrClose(){const o=document.getElementById('hzq-pr');if(o)o.remove()}
function hzqDoc(){if(window._hzb&&window._hzb.base){run('appApi',['hzQr',{base:window._hzb.base,svg:1}],hzqPrint);return}toast('스티커 문서 만드는 중…',60000);run('appApi',['hzQrDoc',{base:(window._hzb||{}).base}],x=>{try{$('toast').style.display='none'}catch(e){}if(x&&x.url)window.open(x.url,'_blank','noopener');toast('스티커 '+(x&&x.n||0)+'장을 만들었어요 · 드라이브에 있어요',5000)})}

{const _nd=numDraw;numDraw=function(r){_nd.apply(this,arguments);(r&&r.items||[]).forEach((it,i)=>{const el=$('num-v'+i);if(!el||$('num-p'+i))return;const b=document.createElement('button');b.className='sm';b.id='num-p'+i;b.textContent='사진';b.title='계기 화면 사진에서 숫자 읽기';b.onclick=()=>numPhoto(i);el.parentNode.insertBefore(b,el.nextSibling)})}}
function numPhoto(i){const f=document.createElement('input');f.type='file';f.accept='image/*';f.setAttribute('capture','environment');f.onchange=()=>{const x=f.files&&f.files[0];if(!x)return;const u=URL.createObjectURL(x),im=new Image();im.onload=()=>numCrop(i,im,u);im.onerror=()=>{URL.revokeObjectURL(u);toast('사진을 열지 못했어요. jpg·png 사진으로 골라 주세요')};im.src=u};f.click()}
function numCrop(i,im,u){let ov=$('nr-ov');if(ov)ov.remove();ov=document.createElement('div');ov.id='nr-ov';ov.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;gap:10px';
const tip=document.createElement('div');tip.style.cssText='color:#fff;font-size:14px;text-align:center;max-width:520px';tip.textContent='숫자가 나오는 화면 부분을 손가락으로 끌어 고르세요. 안 고르면 사진 전체를 읽어요. 막대(7자리) 숫자 화면에 맞춰져 있어요.';
const c=document.createElement('canvas'),k=Math.min(1,Math.min(window.innerWidth-24,900)/im.width,(window.innerHeight-170)/im.height);c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.style.cssText='touch-action:none;border-radius:8px;max-width:100%';const g=c.getContext('2d');
let S=null,P=null;const draw=()=>{g.drawImage(im,0,0,c.width,c.height);if(S){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,0,c.width,c.height);g.drawImage(im,S.x/k,S.y/k,S.w/k,S.h/k,S.x,S.y,S.w,S.h);g.strokeStyle='#22c55e';g.lineWidth=3;g.strokeRect(S.x,S.y,S.w,S.h)}};
const pt=e=>{const b=c.getBoundingClientRect();return{x:Math.max(0,Math.min(c.width,(e.clientX-b.left)*c.width/b.width)),y:Math.max(0,Math.min(c.height,(e.clientY-b.top)*c.height/b.height))}};
c.addEventListener('pointerdown',e=>{P=pt(e);S=null;try{c.setPointerCapture(e.pointerId)}catch(_){}});c.addEventListener('pointermove',e=>{if(!P)return;const q=pt(e);S={x:Math.min(P.x,q.x),y:Math.min(P.y,q.y),w:Math.abs(q.x-P.x),h:Math.abs(q.y-P.y)};draw()});c.addEventListener('pointerup',()=>{P=null;if(S&&(S.w<12||S.h<8)){S=null;draw()}});
const row=document.createElement('div');row.style.cssText='display:flex;gap:8px';const go=document.createElement('button');go.className='m';go.id='nr-go';go.textContent='이 부분 읽기';const no=document.createElement('button');no.className='m';no.textContent='닫기';
const end=()=>{ov.remove();URL.revokeObjectURL(u)};no.onclick=end;
go.onclick=()=>{const R=S?{x:S.x/k,y:S.y/k,w:S.w/k,h:S.h/k}:{x:0,y:0,w:im.width,h:im.height},z=Math.min(1,1600/Math.max(R.w,R.h)),o=document.createElement('canvas');o.width=Math.max(1,Math.round(R.w*z));o.height=Math.max(1,Math.round(R.h*z));o.getContext('2d').drawImage(im,R.x,R.y,R.w,R.h,0,0,o.width,o.height);
const b64=o.toDataURL('image/jpeg',0.92).split(',')[1];go.disabled=true;go.textContent='읽는 중…';
google.script.run.withSuccessHandler(x=>{end();const el=$('num-v'+i);if(!x||!x.value){toast('숫자를 찾지 못했어요. 숫자 화면만 크게 골라 다시 하거나 직접 넣어 주세요',5000);return}if(el){el.value=x.value;numShow(i);el.focus()}toast(x.sure?'읽었어요. 숫자가 맞는지 보고 [기록]을 눌러 주세요':'확실하지 않아요. 숫자를 꼭 확인하고 고친 뒤 [기록]을 눌러 주세요',5000)}).withFailureHandler(e=>{go.disabled=false;go.textContent='이 부분 읽기';toast(E((e&&e.message)||'읽지 못했어요. 숫자를 직접 넣어 주세요'),5000)}).appApi(K,'numRead',{b64:b64,mime:'image/jpeg'})};
row.appendChild(go);row.appendChild(no);ov.appendChild(tip);ov.appendChild(c);ov.appendChild(row);document.body.appendChild(ov);draw()}
function loadHome(){run('appApi',['teamCw',{}],r=>cwHome(r.cw));run('pendApi',['list','',''],drawPend);run('appApi',['pm',{}],a=>{PM=a;$('c-pm').textContent=a.filter(x=>x.left!=null&&x.left<=0).length;drawNow();if(loaded.chk)drawPm()});
run('appApi',['legal',{}],a=>{LG=a;$('c-lg').textContent=a.filter(x=>x.left!=null&&x.left<=30).length;drawNow();if(loaded.chk)drawLg()});
run('appApi',['cal',{}],a=>{CAL=a;$('c-cal').textContent=a.filter(x=>x.d===T).length;drawNow();if(loaded.cal)drawCal()})}

const WD='일월화수목금토';
let CALF='전체';const CALC={'개인':['g','🔒'],'업무':['b','💼'],'공유':['y','👥'],'법정':['r','⚖️']};
function drawCal(){const cnt={'전체':0};CAL.forEach(x=>{if(x.d<T)return;cnt['전체']++;cnt[x.cat]=(cnt[x.cat]||0)+1});$('cal-f').innerHTML=['전체','개인','업무'].concat(cnt['공유']||CALF==='공유'?['공유']:[]).concat(['법정']).map(c=>'<button class="'+(CALF===c?'on':'')+'" onclick="CALF=\''+EJ(c)+'\';drawCal()">'+(CALC[c]?CALC[c][1]+' ':'')+c+' '+(cnt[c]||0)+'</button>').join('');let last='',h='';CAL.forEach((x,i)=>{if(x.d<T||(CALF!=='전체'&&x.cat!==CALF))return;if(x.d!==last){last=x.d;const w=WD[new Date(x.d+'T00:00:00').getDay()];h+='<h2>'+(x.d===T?'오늘 ':'')+E(x.d.slice(5))+' ('+w+')</h2>'}const cc=CALC[x.cat]||['g',''];h+='<div class="it '+cc[0]+'"><div class="mt">'+(x.tm||'종일')+' · '+cc[1]+' '+E(x.cat)+(x.cat==='업무'&&/^\[(정비|날씨|미결|검침)/.test(x.t)?' (자동)':'')+'</div><div class="tx">'+E(x.t)+'</div>'+(x.desc?'<details><summary>자세히</summary><div class="mt" style="white-space:pre-wrap">'+E(x.desc)+'</div></details>':'')+'<div class="bt">'+(x.legal?'<button class="g sm" onclick="show(\'chk\')">🔧 점검 탭에서 완료</button>':'<button class="'+(x.mine?'m':'r')+' sm" onclick="calDel('+i+')">삭제</button>')+'</div></div>'});
$('cal-list').innerHTML=h||'<div class="empty">'+(CALF==='전체'?'2주 안 일정 없음':CALF+'일정 없음')+'</div>'}
function loadCal(){if(CAL.length)drawCal();run('appApi',['cal',{}],a=>{CAL=a;drawCal()})}
function calWin(d){d=String(d||'');if(!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(d))return '';const k=n=>new Date(Date.now()+9*36e5+n*864e5).toISOString().slice(0,10);return d<k(0)||d>k(15)?' · '+(+d.slice(5,7))+'/'+(+d.slice(8))+' 일정은 구글 캘린더에 들어갔어요. 앱 목록은 오늘부터 2주 안만 보여요':''}function calAdd(){const c=$('ca-cat').value;const p={date:$('ca-d').value,time:$('ca-t').value,title:$('ca-x').value,cat:c,shared:c==='공유'};run('appApi',['calAdd',p],(S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return a=>{if(!a){toast('예시 화면이라 일정을 저장하지 않아요');return}CAL=a;CALF='전체';drawCal();K('ca-x');K('ca-t');toast((CALC[c]||['',''])[1]+' '+c+'일정 추가'+calWin(p.date),calWin(p.date)?7000:undefined)}})(['ca-x','ca-t'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{})))}
async function calDel(i){const x=CAL[i];if(x.shared){if(!(await uiC('👥 공용 일정이에요. 지우면 같은 현장 모두에게서 지워져요.\n'+x.d+' '+(x.tm||'종일')+' '+x.t)))return;run('appApi',['calDel',{id:x.id,shared:true}],a=>{CAL=a;drawCal();toast('지웠어요')});return}if(x.mine){if(!(await uiC('이 일정을 지울까요?\n'+x.t)))return}else{if(!(await uiC('⚠ 직접 만든 일정이에요 (자동화가 만든 것 아님).\n'+x.d+' '+(x.tm||'종일')+' '+x.t+'\n지울까요?')))return;if(!(await uiC('한 번 더 확인: 구글 캘린더에서도 완전히 지워집니다. 정말 삭제할까요?')))return}
run('appApi',['calDel',{id:x.id,force:!x.mine}],a=>{CAL=a;drawCal();drawNow();toast('삭제했어요')})}


const SPOTS=['현관','거실','주방','싱크대','욕실','세면대·변기','베란다','방1','방2','방3','창문·방충망','벽지','바닥','문·문틀','붙박이장','에어컨','보일러','조명·콘센트','기타'];
$('mv-sp').innerHTML=SPOTS.map(s=>'<option>'+s+'</option>').join('');
function loadTool(){stLoad();crLoad();qzSubj();aiLoad();fmLoad()}
function voice(id){const R=window.SpeechRecognition||window.webkitSpeechRecognition;const fb=()=>{toast('이 화면에서는 음성 인식이 막혀 있어요. 키보드의 마이크 버튼으로 말해 주세요',5000);$(id).focus()};if(!R){fb();return}try{const r=new R();r.lang='ko-KR';r.onresult=e=>{const t=e.results[0][0].transcript,el=$(id);el.value=(el.value?el.value+'\n':'')+t};r.onerror=fb;r.start();toast('말씀하세요',4000)}catch(e){fb()}}
function shiftOpen(){toast('인계장 만드는 중…',30000);run('appApi',['shift',{}],s=>{$('toast').style.display='none';mOpen('<b>🔁 교대 인계 '+E(s.at)+'</b>'+s.sec.map(x=>'<h2>'+E(x.t)+' <small>'+(x.n||x.items.length)+'</small></h2>'+(x.items.length?x.items.map(i=>'<div class="it '+(x.lv||'')+'"><div class="tx">'+E(i)+'</div></div>').join(''):'<div class="empty">없음</div>')).join('')+'<div class="bt"><button onclick="shiftPost()">업무 메모에 올리기</button><button class="m" onclick="docOut(\'교대인계\')">📄 문서로 뽑기</button><button class="m" onclick="mClose()">닫기</button></div><div class="mt">개인일정은 넣지 않아요.</div>')})}
async function shiftPost(){if(!(await uiC('인계 요약을 업무 메모에 올릴까요? (같은 현장 팀원 모두 봐요. 개인일정은 빠져요)')))return;run('appApi',['shiftPost',{}],()=>{mClose();toast('업무 메모에 올렸어요')})}
let MV=null;
function mvHo(){const v=$('mv-ho').value.trim(),ho=v.replace(/[^0-9]/g,'');if(ho.length<3){toast('호실 3~4자리를 먼저 넣으세요');return''}return /동|-| /.test(v)?v:ho}
function mvUp(el){const f=el.files[0];el.value='';if(!f)return;const ho=mvHo();if(!ho)return;const sp=$('mv-sp2').value.trim()||$('mv-sp').value,st=$('mv-st').value;toast('올리는 중…',40000);shrink(f).then(b=>run('appApi',['mvAdd',{ho:ho,st:st,sp:sp,b64:b}],(S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return r=>{K('mv-sp2');mvDraw(r);toast(E(ho)+'호 '+E(sp)+' '+E(st)+' 사진 저장')}})(['mv-sp2'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{}))))}
function mvLoad(){const ho=mvHo();if(ho)run('appApi',['mvList',{ho:ho}],mvDraw)}
function mvDraw(r){MV=r;$('mv-ho').value=r.ho;const f=x=>x?'✓ '+E(String(x.at).slice(5,10)):'—';
$('mv-list').innerHTML='<h2>'+E(r.ho)+'호 <small>입주 '+r.nIn+'장 · 퇴거 '+r.nOut+'장</small></h2>'+(r.spots.map((s,i)=>'<div class="it '+(s.inn&&s.out?'b':'')+'"><div class="tx"><b>'+E(s.sp)+'</b> <span class="mt">입주 '+f(s.inn)+' · 퇴거 '+f(s.out)+'</span></div><div class="bt">'+(s.inn&&s.out?'<button class="sm" onclick="mvCmp('+i+')">비교</button>':'')+'<button class="m sm" onclick="mvDmg('+i+')">손상 추가</button></div></div>').join('')||'<div class="empty">아직 사진 없음 — 입주 때 위치별로 찍어 두세요</div>')
+(r.items.length?'<h2>원상복구 <small>합계 '+r.total.toLocaleString()+'원</small></h2>'+r.items.map(x=>'<div class="it r"><div class="tx">'+E(x.sp)+' · '+E(x.n)+' '+E(x.q)+' × '+Number(x.p||0).toLocaleString()+' = <b>'+Number(x.a||0).toLocaleString()+'원</b></div>'+(x.m?'<div class="mt">'+E(x.m)+'</div>':'')+'<div class="bt"><button class="m sm" onclick="mvDel(\''+EJ(x.key)+'\')">빼기</button></div></div>').join('')+'<div class="bt"><button class="g" onclick="mvRep()">원상복구 표 만들기</button></div>':'')+(cdDocOn()&&(+r.nIn||+r.nOut)?'<div class="bt"><button class="m" onclick="mvZipDl()">입주·퇴거 원본 사진 받기 (zip)</button></div>':'')}
function mvCmp(i){const s=MV.spots[i];toast('사진 불러오는 중…',30000);run('appApi',['mvPair',{ho:MV.ho,sp:s.sp}],r=>{$('toast').style.display='none';window._mp=r;mOpen('<b>'+E(MV.ho)+'호 '+E(s.sp)+'</b><div class="seg" id="mv-m"><button class="on" onclick="mvMode(0)">나란히</button><button onclick="mvMode(1)">겹쳐 보기</button><button onclick="mvMode(2)">차이 표시</button></div><div id="mv-v"></div><div class="mt">차이 표시는 참고용이에요. 찍은 각도·밝기가 다르면 엉뚱한 곳도 빨갛게 나와요. 같은 자리에서 같은 방향으로 찍을수록 정확해요.</div><div class="bt"><button class="g" onclick="mvDmg('+i+')">손상 항목 추가</button><button class="m" onclick="mClose()">닫기</button></div>');mvMode(0)})}
function mvMode(m){document.querySelectorAll('#mv-m button').forEach((b,j)=>b.classList.toggle('on',j===m));const r=window._mp,A='data:image/jpeg;base64,'+r.a,B='data:image/jpeg;base64,'+r.b,v=$('mv-v');
if(m===0)v.innerHTML='<div class="mt">입주 '+E(r.at1)+'</div><img src="'+A+'" style="width:100%;border-radius:8px"><div class="mt">퇴거 '+E(r.at2)+'</div><img src="'+B+'" style="width:100%;border-radius:8px">';
else if(m===1)v.innerHTML='<div style="position:relative"><img src="'+A+'" style="width:100%;display:block;border-radius:8px"><img id="mv-o" src="'+B+'" style="position:absolute;left:0;top:0;width:100%;height:100%;opacity:.5;border-radius:8px"></div><input type="range" min="0" max="100" value="50" oninput="$(\'mv-o\').style.opacity=this.value/100"><div class="mt" style="display:flex;justify-content:space-between"><span>← 입주</span><span>퇴거 →</span></div>';
else mvDiff(A,B)}
function mvDiff(A,B){const ld=s=>new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.src=s});Promise.all([ld(A),ld(B)]).then(ab=>{const a=ab[0],b=ab[1],W=480,H=Math.round(W*b.height/b.width),cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
const g=im=>{x.drawImage(im,0,0,W,H);const d=x.getImageData(0,0,W,H).data,o=new Float32Array(W*H);let s=0;for(let i=0;i<W*H;i++){o[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;s+=o[i]}const mn=s/(W*H);for(let i=0;i<W*H;i++)o[i]-=mn;return o};
const ga=g(a),gb=g(b);x.drawImage(b,0,0,W,H);const img=x.getImageData(0,0,W,H),d=img.data,K=8;let n=0,tot=0;
for(let by=0;by<H;by+=K)for(let bx=0;bx<W;bx+=K){tot++;let s=0,c=0;for(let yy=by;yy<Math.min(H,by+K);yy++)for(let xx=bx;xx<Math.min(W,bx+K);xx++){s+=Math.abs(ga[yy*W+xx]-gb[yy*W+xx]);c++}if(s/c>40){n++;for(let yy=by;yy<Math.min(H,by+K);yy++)for(let xx=bx;xx<Math.min(W,bx+K);xx++){const p=(yy*W+xx)*4;d[p]=Math.min(255,d[p]*.4+200);d[p+1]*=.45;d[p+2]*=.45}}}
x.putImageData(img,0,0);$('mv-v').innerHTML='<img src="'+cv.toDataURL('image/jpeg',.85)+'" style="width:100%;border-radius:8px"><div class="mt">빨간 곳: 입주 때와 많이 달라 보이는 부분 (화면의 '+Math.round(n*100/tot)+'%)</div>'})}
function mvDmg(i){const s=MV.spots[i];mOpen('<b>손상 항목 — '+E(MV.ho)+'호 '+E(s.sp)+'</b><label class="f">항목</label><select id="dm-n" onchange="dmPick()">'+MV.prices.map(p=>'<option>'+E(p.n)+'</option>').join('')+'<option value="">직접 입력</option></select><input id="dm-n2" placeholder="직접 입력할 때 항목" style="margin-top:6px"><div class="row"><input id="dm-q" type="number" value="1" placeholder="수량"><input id="dm-p" type="number" placeholder="단가(원)"></div><div class="mt" id="dm-u"></div><input id="dm-m" placeholder="메모 (예: 벽지 찢김 30cm)" style="margin-top:6px"><div class="bt"><button class="g" onclick="dmSave('+i+')">추가</button><button class="m" onclick="mClose()">취소</button></div><div class="mt">단가를 미리 적어 두면 자동으로 채워져요. 금액은 회사 기준으로 확인하세요.</div>');dmPick()}
function dmPick(){const n=$('dm-n').value,p=MV.prices.find(x=>x.n===n);$('dm-p').value=p&&p.p?p.p:'';$('dm-u').textContent=p&&p.u?'단위: '+p.u:''}
function dmSave(i){const s=MV.spots[i],n=$('dm-n').value||$('dm-n2').value.trim();if(!n){toast('항목을 넣으세요');return}run('appApi',['mvMark',{ho:MV.ho,sp:s.sp,n:n,q:$('dm-q').value,p:$('dm-p').value,m:$('dm-m').value}],r=>{mClose();mvDraw(r);toast('추가했어요')})}
async function mvDel(k){if(!(await uiC('이 항목을 뺄까요?')))return;run('appApi',['mvUnmark',{ho:MV.ho,key:k}],mvDraw)}
function mvZipDl(){if(!MV||!MV.ho)return;toast('사진 원본을 모으고 있어요…',60000);run('appApi',['mvZipGet',{ho:MV.ho}],function(z){if(!z||!z.b64){toast('받을 사진이 없어요',4000);return}const b=atob(z.b64),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const url=URL.createObjectURL(new Blob([u],{type:'application/zip'})),a=document.createElement('a');a.href=url;a.download=z.name||(MV.ho+'호 입퇴거 원본사진.zip');document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(url);a.remove()},4000);toast(E(z.name||'원본사진.zip')+' — 사진 '+(z.n||0)+'장을 받았어요.'+(z.skip?' 너무 크거나 없는 '+z.skip+'장은 이름만 00_빠진파일.txt 에 적었어요.':''),6000)})}async function mvRep(){if(!(await uiC(MV.ho+'호 원상복구 내역 표를 만들까요? '+(cdDocOn()?'(미리보기로 열려요 · 입주·퇴거 사진 포함)':'(입주·퇴거 사진 링크 포함)'))))return;if(cdDocOn()){needSig('원상복구',s=>cdDocGo('mv',{ho:MV.ho,sig:s||''},null,MV.ho+'호 원상복구 내역을 만들고 있어요…'));return}toast('만드는 중…',40000);needSig('원상복구',s=>run('appApi',['mvReport',{ho:MV.ho,sig:s}],docShow))}
function qrShot(el){const f=el.files[0];el.value='';if(!f)return;if(!('BarcodeDetector' in window)){toast('이 폰은 사진으로 QR을 못 읽어요. 스티커 아래 코드(Q0001)를 입력하세요',6000);qrType();return}createImageBitmap(f).then(bm=>new BarcodeDetector({formats:['qr_code']}).detect(bm)).then(a=>{if(!a.length){toast('QR을 못 찾았어요. 가까이서 다시 찍거나 코드 입력');return}qrGo(a[0].rawValue)}).catch(()=>{toast('읽지 못했어요. 코드를 직접 넣어 주세요');qrType()})}
async function qrType(){const c=(await uiP('스티커 아래 코드 (예: Q0001)'));if(c)qrGo(c)}
function qrGo(raw){const eqv=String(raw||'').trim().toUpperCase();if(eqv.indexOf('EQ:')===0){if(typeof eqOpen==='function')eqOpen(eqv.slice(3));else toast('설비 대장 QR이에요. 업무 메모의 설비 화면에서 찍어 주세요',5000);return}const c=String(raw).toUpperCase().match(/Q\d{4}/);if(!c){toast('시설 앱 QR이 아니에요');return}run('appApi',['qrScan',{code:c[0],ts:Date.now()}],qrDraw)}
function qrDraw(r){window._qr=r;if(r.kind==='매일'){const L=Array.isArray(r.day)?r.day:[],n=L.filter(x=>x.at).length;$('qr-out').innerHTML='<div class="it g"><div class="tx">✅ 매일 하는 일 · <b>'+E(r.name)+'</b></div><div class="mt">'+E(r.at)+' · 오늘 '+n+'/'+L.length+'개 했어요</div><div class="bt"><button class="m sm" onclick="dlyOpen()">오늘 목록</button></div></div>';toast('매일 하는 일: '+E(r.name));return}if(r.kind==='순찰'){$('qr-out').innerHTML='<div class="it g"><div class="tx">✅ 순찰 체크 · <b>'+E(r.name)+'</b></div><div class="mt">'+E(r.at)+(r.prev?' · 이전 '+E(r.prev):'')+'</div><div class="bt"><button class="m sm" onclick="qrNote()">특이사항 남기기</button></div></div>';toast('순찰 체크: '+E(r.name));return}
$('qr-out').innerHTML='<div class="it b"><div class="tx"><b>'+E(r.name)+'</b> <span class="mt">'+E(r.code)+(r.loc?' · '+E(r.loc):'')+'</span></div>'+(r.memo?'<div class="mt">'+E(r.memo)+'</div>':'')+'<h2>이력 <small>'+r.hist.length+'건</small></h2>'+(r.hist.map(h=>'<div class="mt">'+E(h.d)+' · '+E(h.src)+' — '+E(h.t)+'</div>').join('')||'<div class="empty">아직 기록 없음</div>')+'<div class="bt"><button class="sm" onclick="qrNote()">한 일 남기기</button></div></div>'}
async function qrNote(){const r=window._qr;const t=(await uiP((r.kind==='순찰'?'순찰 특이사항':'한 일·특이사항')+' — '+r.name));if(!t)return;run('appApi',['qrNote',{code:r.code,text:t}],qrDraw)}
function qrEqLine(){let ok=false;try{ok=typeof window.__svAtLeast==='function'&&!!window.__svAtLeast('20261219e')&&!!(window.__CDP&&window.__CDP.cl&&typeof window.__CDP.cl.doc==='function')}catch(e){}return ok?'<div class="it" id="qr-eqline"><div class="tx"><b>설비 대장 설비</b></div><div class="mt">설비 대장에 넣은 설비도 QR 라벨을 뽑을 수 있어요. 찍으면 설비 화면이 열려요.</div><div class="bt"><button class="m sm" onclick="qrEqPrint()">설비 QR 라벨 뽑기</button></div></div>':''}function qrEqPrint(){const c=window.__CDP&&window.__CDP.cl;if(!c||typeof c.doc!=='function')return;toast('설비 QR 라벨 만드는 중…',60000);c.doc('eqqr',{}).then(function(r){try{$('toast').style.display='none'}catch(e){}if(r&&r.html&&window.P1PRINT&&typeof window.P1PRINT.open==='function')window.P1PRINT.open(r.html,{});else toast('라벨을 만들지 못했어요. 설비 대장에 설비가 있는지 봐 주세요',6000)},function(e){toast(String(e&&e.message||e||'라벨을 만들지 못했어요').slice(0,80),6000)})}
function qrManage(){run('appApi',['qrList',{}],L=>{mOpen('<b>QR 목록</b>'+(L.map(q=>'<div class="it '+(q.kind==='순찰'?'g':'b')+'"><div class="tx"><b>'+E(q.code)+'</b> '+E(q.kind)+' · '+E(q.name)+(q.loc?' <span class="mt">'+E(q.loc)+'</span>':'')+'</div>'+(q.kind==='순찰'?'<div class="mt">마지막 순찰 '+E(q.last||'없음')+'</div>':'')+'</div>').join('')||'<div class="empty">아직 없음</div>')+qrEqLine()+'<label class="f">새로 추가</label><div class="row"><select id="qa-k"><option>설비</option><option>순찰</option><option value="매일">매일 하는 일</option></select><input id="qa-n" placeholder="이름 (예: 급수펌프 1번)"></div><input id="qa-l" placeholder="위치 (예: 지하2층 기계실)" style="margin-top:6px"><div class="bt"><button class="g" onclick="qrAdd()">추가</button></div><div class="bt"><button onclick="qrLabels()">스티커 출력용 PDF</button><button class="m" onclick="docOut(\'순찰기록\')">순찰일지 뽑기 (30일)</button><button class="m" onclick="qrPatrolView()">받은 순찰 기록</button></div><div class="bt"><button class="m" onclick="mClose()">닫기</button></div>')})}
function qrPatrolView(){run('appApi',['qrPatrol',{days:30}],r=>{r=r||{};const R=Array.isArray(r.rows)?r.rows:[];let h='<b>받은 순찰 기록</b><div class="mt">최근 '+E(r.days||30)+'일 · '+E(r.n||0)+'건 · QR 순찰과 회사 PC 가 올린 순찰일지를 함께 보여요</div>',d='';R.forEach(x=>{const dd=String(x.at||'').slice(0,10);if(dd!==d){d=dd;h+='<div class="mt" style="margin-top:10px;font-weight:600">'+E(dd)+'</div>'}h+='<div class="it g" data-pt="1"><div class="tx"><b>'+E(String(x.at||'').slice(11,16)||'—')+'</b> '+E(x.place||'순찰')+(x.who?' <span class="mt">'+E(x.who)+'</span>':'')+(x.src==='PC'?' <span class="mt">· 회사 PC</span>':'')+'<div class="mt">'+E(x.text||'이상 없음')+'</div></div></div>'});if(!R.length)h+='<div class="empty">최근 '+E(r.days||30)+'일 순찰 기록이 없어요. QR 순찰 스티커를 찍거나 회사 PC 가 순찰일지를 올리면 여기에 보여요.</div>';else if((r.n||0)>R.length)h+='<div class="mt">새 것부터 '+R.length+'건만 보여요. 전체는 순찰일지 뽑기로 보세요.</div>';h+='<div class="bt"><button class="m" onclick="docOut(\'순찰기록\')">순찰일지 뽑기 (30일)</button><button class="m" onclick="mClose()">닫기</button></div>';mOpen(h)})}
function qrAdd(){const n=$('qa-n').value.trim();if(!n){toast('이름을 넣으세요');return}const qb=document.querySelector('button[onclick="qrAdd()"]');if(qb){if(qb.disabled)return;qb.disabled=true;qb.textContent='저장 중…';setTimeout(function(){if(qb.isConnected){qb.disabled=false;qb.textContent='추가'}},30000)}toast('QR을 추가하는 중… 조금 걸릴 수 있어요',30000);run('appApi',['qrSave',{kind:$('qa-k').value,name:n,loc:$('qa-l').value}],()=>{qrManage();toast('추가했어요')})}
function qrLabels(){if(cdDocOn()){cdDocGo('qr',{},null,'QR 스티커를 만들고 있어요…');return}toast('스티커 PDF 만드는 중…',60000);run('appApi',['qrLabels',{}],u=>{$('toast').style.display='none';mOpen('<b>QR 스티커</b><div class="mt">A4에 인쇄해서 오려 붙이세요. QR 안에는 코드만 들어 있어서 남이 찍어도 앱 주소·비밀키는 안 보여요.</div><a class="call" href="'+E(u)+'" target="_blank">PDF 열기</a><div class="bt"><button class="m" onclick="mClose()">닫기</button></div>')})}
let ST=[];function stLoad(){run('appApi',['stock',{}],a=>{ST=a;stDraw()})}
const stLow=x=>x.min!==''&&+x.q<=+x.min;
function stDraw(){const q=$('stq').value.trim(),low=ST.filter(stLow).length;$('st-low').textContent=low?'⚠ 부족 '+low:'';$('st-list').innerHTML=ST.map((x,i)=>[x,i]).filter(p=>!q||(p[0].n+p[0].loc).indexOf(q)>=0).map(p=>{const x=p[0],i=p[1];return '<div class="it '+(stLow(x)?'r':'')+'"><div class="sw"><div><b>'+E(x.n)+'</b> <span class="mt">'+E(x.loc)+'</span><div style="font-size:17px;font-weight:700">'+E(x.q)+' '+E(x.u)+(x.min!==''?' <span class="mt">최소 '+E(x.min)+'</span>':'')+'</div></div><div style="display:flex;gap:6px"><button class="r sm" onclick="stMv('+i+',-1)">− 씀</button><button class="g sm" onclick="stMv('+i+',1)">+ 들어옴</button></div></div><div class="bt"><button class="m sm" onclick="stEdit('+i+')">수정</button></div></div>'}).join('')||'<div class="empty">품목 없음 — + 품목으로 추가</div>'}
async function stMv(i,s){const x=ST[i];const n=(await uiP(x.n+' '+(s<0?'사용':'입고')+' 수량','1'));if(n===null)return;const d=Math.abs(+n)*s;if(!d){toast('숫자를 넣으세요');return}const m=s<0?((await uiP('어디에 썼나요? (선택, 예: 812호 전등)',''))||''):'';run('appApi',['stMove',{n:x.n,d:d,m:m}],a=>{ST=a;stDraw();toast(E(x.n)+' '+(d>0?'+':'')+d)})}
function stEdit(i){const x=i>=0?ST[i]:{n:'',u:'개',min:'',loc:''};mOpen('<b>'+(i>=0?'품목 수정':'품목 추가')+'</b><label class="f">품목</label><input id="se-n" value="'+E(x.n)+'"'+(i>=0?' readonly':'')+'><div class="row"><div><label class="f">단위</label><input id="se-u" value="'+E(x.u)+'"></div><div><label class="f">최소 (이하면 경고)</label><input id="se-m" type="number" value="'+E(x.min)+'"></div></div><label class="f">보관 위치</label><input id="se-l" value="'+E(x.loc)+'">'+(i<0?'<label class="f">지금 수량</label><input id="se-q" type="number" value="0">':'')+'<div class="bt"><button class="g" onclick="stSave('+i+')">저장</button><button class="m" onclick="mClose()">취소</button></div>')}
function stSave(i){const p={n:$('se-n').value.trim(),u:$('se-u').value,min:$('se-m').value,loc:$('se-l').value};if(i<0)p.q=$('se-q').value;if(!p.n){toast('품목을 넣으세요');return}run('appApi',['stSave',p],a=>{ST=a;stDraw();mClose();toast('저장')})}
function crLoad(){run('appApi',['career',{}],a=>{$('cr-list').innerHTML=a.length?a.slice(-6).reverse().map(r=>'<div class="it g"><div class="mt">'+E(r.ym)+' · '+E(r.site)+'</div><div class="tx">업무 '+E(r.n)+'건'+(+r.mine?' (내 당직 '+E(r.mine)+')':'')+' · 입주 '+E(r.inn)+' · 퇴거 '+E(r.out)+'</div>'+(r.top?'<div class="mt">'+E(r.top)+'</div>':'')+'</div>').join(''):'매월 1일에 지난달 실적이 자동으로 쌓여요.'})}
function crDoc(){toast('경력기술서 만드는 중…',40000);run('appApi',['careerDoc',{}],u=>{$('toast').style.display='none';if(!u){toast('아직 쌓인 경력기록이 없어요');return}mOpen('<b>경력기술서 초안</b><a class="call" href="'+E(u)+'" target="_blank">문서 열기</a><div class="bt"><button class="m" onclick="mClose()">닫기</button></div>')})}
async function devSend(){const t=$('dev-x').value.trim();if(t.length<5){toast('내용을 조금 더 적어 주세요');return}if(!(await uiC('개발자에게 보낼까요?')))return;run('appApi',['devReq',{text:t}],(S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return ()=>{K('dev-x');toast('보냈어요. 고마워요')}})(['dev-x'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{})))}
function docShow(r){$('toast').style.display='none';mOpen('<b>'+E(r.title||'서류')+'</b><div class="mt">'+(r.tpl?'✅ 우리 현장 양식 적용 ('+E(r.tplName)+')':'기본 양식으로 뽑았어요 · 🧰도구 → 우리 현장 양식에서 회사 양식을 올릴 수 있어요')+'</div>'+(r.url?'<a class="call" href="'+E(r.url)+'" target="_blank">✏️ 편집용 열기 (직접 고치기)</a>':'')+(r.pdf?'<a class="call" style="background:var(--b)" href="'+E(r.pdf)+'" target="_blank">📄 PDF</a>':'')+(r.zip?'<a class="call" style="background:#4b5563" href="'+E(r.zip)+'" target="_blank">🖼 원본사진 (zip)</a>':'')+'<div class="bt"><button class="m" onclick="mClose()">닫기</button></div>')}
function docOut(t){needSig(t,s=>{toast(t+' 뽑는 중…',60000);run('appApi',['docOut',{type:t,sig:s}],docShow)})}
let FM=[];function fmLoad(){run('appApi',['formList',{}],fmDraw)}
function fmDraw(a){FM=a;$('fm-list').innerHTML=a.map((x,i)=>'<div class="it '+(x.tpl?'g':'')+'"><div class="tx"><b>'+E(x.type)+'</b> <span class="mt">'+(x.tpl?(/^[본사]/.test(x.tpl)?'🏢 본사 통합 양식: ':'회사 양식: ')+E(x.tpl)+' ('+E(x.at)+')':'기본 양식')+'</span></div><div class="bt"><button class="sm" onclick="fmPick('+i+')">'+(fmNew()?'양식 파일 올리기':'올리기')+'</button><button class="m sm" onclick="fmLink('+i+')">링크</button>'+(x.tpl?'<button class="m sm" onclick="fmTest('+i+')">시험</button><button class="r sm" onclick="fmDel('+i+')">빼기</button>':'')+'</div></div>').join('')}
function fmNew(){try{const c=window.__CDP&&window.__CDP.cl;return !!(c&&typeof c.formUp==='function')}catch(e){return false}}function fmPick(i){window._fi=i;const el=$('fm-f');if(fmNew())el.setAttribute('accept','.hml,.hwpx,.docx,.xlsx,.hwp,.pdf');el.click()}function fmUpNew(f){const x=FM[window._fi],t=(x&&x.type)||'우리 현장';if(f.size>2*1048576){toast('2MB 이하 파일만 돼요');return}toast(t+' 양식 올리는 중…',60000);window.__CDP.cl.formUp({file:f,name:(t+' 양식').slice(0,40)}).then(r=>{const n=((r&&r.fields)||[]).length;toast(t+' 양식을 올렸어요. 칸 '+n+'개를 찾았어요. 설정의 공식 양식에서 칸을 고치고 [채워서 받기]를 눌러요',8000)},e=>{toast((e&&e.msg)||'올리지 못했어요. 잠시 뒤 다시 해 주세요',6000)})}
function fmUp(el){const f=el.files[0];el.value='';if(!f)return;if(fmNew())return fmUpNew(f);if(f.size>8e6){toast('8MB 이하 파일만 돼요');return}const t=FM[window._fi].type;toast(t+' 양식 올리는 중…',60000);const rd=new FileReader();rd.onload=()=>run('appApi',['formUpload',{type:t,name:f.name,mime:f.type,b64:String(rd.result).split(',')[1]}],a=>{fmDraw(a);toast(t+' 양식 등록 — [시험 출력]으로 맞게 들어가는지 확인하세요',6000)});rd.readAsDataURL(f)}
async function fmLink(i){const t=FM[i].type,u=(await uiP(t+' 양식 — 구글 드라이브 파일 링크 (문서·엑셀·워드)'));if(!u)return;toast('가져오는 중…',60000);run('appApi',['formLink',{type:t,url:u}],a=>{fmDraw(a);toast(t+' 양식 등록',4000)})}
function fmTest(i){toast('예시 데이터로 뽑는 중…',60000);run('appApi',['formTest',{type:FM[i].type}],docShow)}
async function fmDel(i){if(!(await uiC(FM[i].type+' 회사 양식을 빼고 기본 양식으로 돌아갈까요?')))return;run('appApi',['formDel',{type:FM[i].type}],a=>{fmDraw(a);toast('기본 양식으로')})}
let AI=null;function aiLoad(){run('appApi',['aiInfo',{}],a=>{AI=a;$('ai-st').textContent=a.hasKey?((a.list.find(x=>x.id===a.prov)||{}).name||a.prov)+' · '+a.model:'연결 안 됨'})}
function aiQ(t,go){$('ai-q').value=t;if(go)aiAsk();else{const el=$('ai-q');el.focus();el.setSelectionRange(t.length,t.length)}}
function aiAsk(){const q=$('ai-q').value.trim();if(q.length<2){toast('질문을 넣으세요');return}if(!AI||!AI.hasKey){aiSetup();return}$('ai-a').innerHTML='<div class="sk"></div>';run('appApi',['aiAsk',{q:q}],a=>{window._aa=a;$('ai-a').innerHTML='<pre>'+E(a)+'</pre><div class="bt"><button class="m sm" onclick="aiCopy()">복사</button></div><div class="mt">AI 답은 틀릴 수 있어요. 날짜·법령은 원문 확인.</div>'})}
async function aiCopy(){const t=window._aa||'';try{navigator.clipboard.writeText(t).then(()=>toast('복사했어요'),async ()=>(await uiP('복사하세요',t)))}catch(e){(await uiP('복사하세요',t))}}
function aiSetup(){const a=AI||{list:[]};mOpen('<b>🤖 내 AI 연결</b><div class="mt">내가 쓰는 AI 회사의 API 키를 넣어요. 요금은 그 회사에 직접 나가요 (앱 요금 아님). 키는 이 현장 서버에만 저장되고 화면엔 끝 4자리만 보여요.</div><label class="f">AI 회사</label><select id="ai-p" onchange="aiPv()">'+a.list.map(x=>'<option value="'+x.id+'"'+(x.id===a.prov?' selected':'')+'>'+E(x.name)+'</option>').join('')+'</select><div class="mt" id="ai-k-url"></div><label class="f">모델</label><input id="ai-m" value="'+E(a.model||'')+'"><label class="f">API 키 '+(a.hasKey?'(지금: …'+E(a.tail)+' · 바꿀 때만 입력)':'')+'</label><input id="ai-k" type="password" autocomplete="off" placeholder="sk-… / AIza…"><div class="mt">보낼 때 전화·차량번호·메일은 가려요. 그래도 업무일지 내용(호실·민원 등)은 그 AI 회사로 가니 회사 방침을 확인하세요.</div><div class="bt"><button class="g" onclick="aiSave()">저장</button><button onclick="aiTest()">연결 테스트</button></div>'+(a.hasKey?'<div class="bt"><button class="r sm" onclick="aiOff()">연결 끊기 (키 지우기)</button></div>':'')+'<div class="bt"><button class="m" onclick="mClose()">닫기</button></div>');aiPv(1)}
function aiPv(keep){const a=AI||{list:[]},x=a.list.find(o=>o.id===$('ai-p').value);if(!x)return;if(!keep||!$('ai-m').value||x.id!==a.prov)$('ai-m').value=x.id===a.prov&&a.model?a.model:x.model;$('ai-k-url').innerHTML='키 발급: <a href="'+E(x.keyUrl)+'" target="_blank">'+E(x.keyUrl.replace('https://',''))+'</a>'}
function aiSave(){run('appApi',['aiSet',{prov:$('ai-p').value,model:$('ai-m').value,key:$('ai-k').value}],a=>{AI=a;$('ai-k').value='';aiLoad();toast('저장했어요. 연결 테스트를 눌러 보세요')})}
function aiTest(){toast('연결 확인 중…',30000);const k=$('ai-k').value;const go=()=>run('appApi',['aiTest',{}],t=>toast(''+E(String(t).slice(0,40)),4000));if(k)run('appApi',['aiSet',{prov:$('ai-p').value,model:$('ai-m').value,key:k}],a=>{AI=a;$('ai-k').value='';aiLoad();go()});else go()}
async function aiOff(){if(!(await uiC('AI 연결을 끊고 저장된 키를 지울까요?')))return;run('appApi',['aiSet',{off:true}],a=>{AI=a;aiLoad();mClose();toast('연결을 끊었어요')})}


const AFV={photo:['📷','사진',()=>{show('memo');$('ph').click()}],memo:['📝','메모',()=>{show('memo');$('mm').focus()}],voice:['🎤','말로 메모',()=>{show('memo');voice('mm')}],calAdd:['➕','일정',()=>{show('cal');$('ca-x').focus()}],case:['📖','사례',()=>caseOpen({})],
shift:['🔁','인계장',()=>shiftOpen()],ai:['🤖','AI 비서',()=>{show('tool');setTimeout(()=>$('ai-q').focus(),300)}],mv:['🏠','입퇴거',()=>{show('tool');setTimeout(()=>$('mv-ho').focus(),300)}],qr:['🏷','QR 찍기',()=>{show('tool');setTimeout(()=>$('qr-ph').click(),300)}],
stock:['📦','재고',()=>{show('tool');setTimeout(()=>$('st-list').scrollIntoView(),300)}],forms:['📑','양식',()=>{show('tool');setTimeout(()=>$('fm-list').scrollIntoView(),300)}],odoc:['📄','사진대지',()=>{show('chk');setTimeout(()=>$('od-f').scrollIntoView(),300)}],
chk:['🔧','점검',()=>show('chk')],ven:['📞','업체',()=>show('ven')],team:['💬','업무 메모',()=>openTeam()],hr:['🗓','근무·휴가',()=>openTeam()]};

(function(){const st=document.createElement('style');st.textContent='.avw{display:grid;grid-template-columns:repeat(3,1fr) auto;gap:6px;margin:4px 0 10px}.avw button{min-height:44px;font-size:15px;font-weight:700;background:var(--card);color:var(--g,#0f766e);border:2px solid #99f6e4;border-radius:12px;padding:4px 6px;white-space:nowrap}.avw button.on{background:var(--g,#0f766e);color:#fff;border-color:var(--g,#0f766e)}.avw .hb{background:#fef9c3;border-color:#fde047;color:#854d0e}.agrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0 12px}.agrid button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 4px;background:var(--card);color:var(--tx);box-shadow:var(--sh);border-radius:16px;font-size:14px}.agrid button b{font-size:28px}.agrid.d4{grid-template-columns:repeat(4,1fr);gap:6px}.agrid.d4 button{padding:10px 2px;font-size:12.5px}.agrid.d4 button b{font-size:21px}body.aeasy{font-size:17px}body.aeasy .agrid{grid-template-columns:1fr 1fr;gap:12px}body.aeasy .agrid button{padding:22px 6px;font-size:17px;font-weight:700}body.aeasy .agrid button b{font-size:42px}body.aeasy .avw{grid-template-columns:repeat(3,1fr)}body.aeasy .avw .hb{grid-column:1/-1}body.aeasy .avw button{min-height:56px;font-size:17px}body.aeasy .chip b{font-size:28px}body.aeasy .chip span{font-size:15px}body.aeasy nav a{font-size:15px}.atip{background:#fffbeb;border:1px solid #fde68a;border-radius:16px;padding:12px;margin:0 0 10px}.atip b{font-size:17px}.hsec{border-bottom:1px solid var(--ln);padding:10px 0}.hsec summary{font-size:15px!important;color:var(--tx)!important;font-weight:700}.hsec ol{margin:6px 0 0 18px;padding:0}.hsec li{margin:4px 0;line-height:1.5}.mx{position:sticky;top:0;float:right;width:40px;height:40px;min-height:0;padding:0;border-radius:50%;background:#e5e7eb;color:#111;font-size:17px;z-index:3}body.aeasy .mx{width:52px;height:52px;font-size:28px}.dsec{font-weight:700;margin:12px 2px 2px;color:var(--mu)}';document.head.appendChild(st)})();
let AVIEW='';try{AVIEW=localStorage.getItem('aview')||''}catch(e){}
function openTeamGo(go){run('appApi',['team',{}],t=>{window._tu=t.url;if(t.url)window.open(t.url+(t.url.indexOf('?')>=0?'&':'?')+'v=go:'+go,'_top')})}
const AEASY=[['📷','사진·메모',()=>{show('memo');setTimeout(()=>$('ph').click(),200)}],['🎤','말로 메모',()=>{show('memo');setTimeout(()=>voice('mm'),200)}],['📅','오늘 일정',()=>show('cal')],['🔁','교대 인계장',()=>shiftOpen()],['💬','업무 메모',()=>openTeam()],['🚨','비상·사고',()=>openTeamGo('em')]];
const ADASH=[['현장 관리',[['📋','민원','cw'],['✅','결재·근무','hr'],['📌','본사 지시','hqd'],['🚨','비상','em']]],['시설',[['🛠','설비 대장','eq'],['🦺','작업허가','wp'],['📦','재고·비품','stock'],['🔢','계량기','mt']]],['서류·본사',[['📑','공식서류','offi'],['🏢','본사 허브','hq'],['🏛','조직도','chart'],['⚙','현장 설정','set']]]];
function aviewBar(){const h=$('p-home');if(!h)return;let b=$('avw');if(!b){b=document.createElement('div');b.id='avw';h.insertBefore(b,h.firstChild);const e=document.createElement('div');e.id='aex';const ch=h.querySelector('.chips');h.insertBefore(e,ch?ch.nextSibling:b.nextSibling)}
const v=AVIEW||'detail';b.className='avw';b.innerHTML=[['detail','📋 자세히'],['dash','📊 대시보드'],['easy','👵 간단히']].map(x=>'<button class="'+(v===x[0]?'on':'')+'" onclick="aviewSet(\''+EJ(x[0])+'\')">'+x[1]+'</button>').join('')+'<button class="hb" onclick="aHelp()">📖 설명서</button>';aviewApply()}
function aviewSet(v){AVIEW=v;try{localStorage.setItem('aview',v)}catch(e){}aviewBar();toast({detail:'📋 자세한 화면',dash:'📊 대시보드 화면',easy:'👵 간단한 화면 — 큰 글씨'}[v])}
function aviewApply(){const v=AVIEW||'detail',h=$('p-home'),ex=$('aex');document.body.classList.toggle('aeasy',v==='easy');
[...h.children].forEach(el=>{if(el.id==='avw'||el.id==='aex'||el.id==='ahealth')return;let show=true;if(v==='easy')show=el.classList.contains('chips');else if(v==='dash')show=el.classList.contains('chips')||el.classList.contains('srch')||el.id==='h-now'||(el.tagName==='H2'&&el.nextElementSibling&&el.nextElementSibling.id==='h-now');el.style.display=show?'':'none'});
if(v==='easy'){const i=Math.floor(Date.now()/36e5)%AHELP.length,t=AHELP[i];ex.innerHTML='<div class="atip"><div class="mt">💡 알아두면 좋은 기능</div><b>'+t[0]+'</b><div class="mt" style="margin:4px 0">'+E(t[1])+'</div><button class="sm" onclick="aHelp('+i+')">자세히 보기</button></div><div class="agrid">'+AEASY.map((x,i)=>'<button onclick="AEASY['+i+'][2]()"><b>'+x[0]+'</b>'+x[1]+'</button>').join('')+'</div>'}
else if(v==='dash'){ex.innerHTML=ADASH.map(g=>'<div class="dsec">'+g[0]+'</div><div class="agrid d4">'+g[1].map(x=>'<button onclick="openTeamGo(\''+EJ(x[2])+'\')"><b>'+x[0]+'</b>'+x[1]+'</button>').join('')+'</div>').join('')+'<div class="mt" style="margin:-4px 2px 8px">현장 관리 버튼은 업무 메모의 그 화면으로 바로 가요 · 직급별 대시보드는 업무 메모 홈에서</div>'}
else ex.innerHTML=''}

const AHELP=[
['🔀 관리 화면 ⇄ 업무 메모 오가기','한 앱처럼 바로 오가요.',['아래 줄의 💬 업무 메모를 누르면 팀원 화면으로, 업무 메모 왼쪽 위 🏠 관리를 누르면 이 화면으로 돌아와요.','이 화면 첫 칸의 💬 업무 메모 카드에서 오늘 톡 수·결재 대기·본사 지시·비상과 최근 대화 3개를 바로 봐요. 숫자를 누르면 그 탭이 열려요.','⚙️ 설정 → [앱을 열면 먼저 뜰 화면]에서 업무 메모를 고르면 앱을 열 때 업무 메모가 먼저 떠요.']],
['📸 우리 회사 일지 양식으로 뽑기','지금 쓰는 일지를 찍거나 파일로 올리면 같은 모양으로.',['📒 업무일지 → 📸 우리 일지 양식 만들기 → 일지 사진 찍기 / 앨범 / 파일(엑셀·워드·한글 hwpx).','제목·결재칸·머리 칸(일자·날씨·근무자…)·표 열을 읽어서 보여줘요. 틀린 칸은 고치고, 미리보기를 확인한 뒤 [이 모양으로 양식 만들기].','그다음부터 📄 문서를 누르면 그날 일지가 그 모양으로 채워져서 엑셀·워드·한글·PDF 중 고른 형식으로 나와요 (내 드라이브 › 업무일지 폴더에도 저장).','AI 키가 있으면 사진을 AI가 읽고, 없으면 폰 글자 인식·무료 글자 읽기로 읽어요. 더 정확하게 하려면 [AI 앱으로 더 정확하게 읽기] (Gemini·ChatGPT·Claude 앱에 사진과 질문을 넘기고 답을 붙여넣기).','옛 한글(.hwp)은 안을 못 읽어요 — 한글에서 hwpx로 저장하거나 사진으로 찍어 주세요.']],
['🚀 처음 시작하기','이 화면은 내(관리자) 메인 화면, 💬 업무 메모는 팀원과 같이 쓰는 화면이에요.',['위 ‘업무 메모’ 버튼을 누르면 팀원 화면이 열려요. ⚙️ 설정 → 업무 메모에서 팀원을 추가하고 각자 링크를 보내 주세요.','휴대폰 앱(시설ERP)에서는 링크를 한 번만 넣으면 계속 열려요.','글씨가 작으면 맨 위 👵 간단히, 현장 숫자를 한눈에 보려면 📊 대시보드.','모든 화면은 오른쪽 위 닫기 단추로 닫고, 폰 뒤로 버튼으로 이전 화면.']],
['📝 업무일지가 자동으로 써지는 방법','회사 PC 엑셀 일지 → 자동 정리 → 미결·캘린더·브리핑까지.',['💬 설정 › 회사 PC 일지에서 [연결 번호 받기]를 누르고 회사 PC 의 연결하기.bat 에 그 번호를 넣으면, 회사 PC 가 바탕화면 엑셀 업무일지를 하루 몇 번 잠가 맡겨 두고 앱을 열 때(또는 [지금 받기]) 가져와요.','받은 일지는 앱의 업무일지 기록에 날짜·당직·업무·진행여부·분류·호실로 정리돼요 (전화번호·차량번호는 가림).','진행여부에 「진행」이 있으면 미결로 잡혀 메인 화면 [업무일지 미결]에 떠요. 완료하면 목록·브리핑에서 빠져요.','폰에서 한 일(미결 완료·메모·지시·민원)과 업무 메모 글도 업무일지 내용으로 정리돼요. 회사 일지에 되돌려 적기는 같은 화면 「앱에서 적은 것을 회사 일지에」에서 골라요. 기본은 내보내기(원본은 그대로)이고, 원본에 바로 적기는 회사 PC 설정에서도 켜야 하며 적기 전에 원본을 복사해 둬요.','일지 양식이 다르면 💬 설정 › 현장 설정의 「일지 읽기·미결」 묶음(시작표시·끝표시·진행표시 등)을 우리 양식에 맞게 바꿔요.']],
['📅 캘린더에 자동으로 들어가는 것','미결·약속·법정 기한이 내 구글 캘린더에 자동으로.',['날짜·시간이 있는 미결(예: 1407 도배 업체 15시)은 그 시간에 캘린더 일정으로 들어가요.','날짜 없는 미결은 다음 당직일 09:00에 [미결확인] 한 건으로 모아서 넣어요.','📅 일정 탭에서 업무·개인·공유·법정 일정을 직접 추가할 수 있어요. 개인일정은 인계장·업무 메모에 절대 안 올라가요.','소방·전기·승강기 같은 반복 법정 기한은 🔧 점검 탭 [법정 기한]에서 관리하면 30일 전부터 알려줘요.','하루 첫 업로드 때 오늘 할 일 브리핑 메일이 오고, 매일 07:30 자동 점검이 돌아요.']],
['💾 백업하는 방법','자동 백업 + 설정 파일 + 내가 직접 보관.',['자동 백업: 💬 설정 › 자동 백업을 켜면 매주 처음 열 때 기록·설정 사본 1개를 남기고 최근 몇 개만 보관해요. [지금 백업]으로 바로 만들 수도 있어요. 사진·첨부 파일은 넣지 않아요.','「드라이브에 보이게」를 켜면 내 구글 드라이브 폴더에 둬서 직접 볼 수 있고, 끄면 앱만 쓰는 숨김 공간에 둬요. 매주 자동 백업과 드라이브에 보이게는 구독 중이거나 무료 기간일 때 돼요.','현장 설정만 따로: 💬 설정 › 설정 백업·복원에서 [내 폰에 받기]로 파일을 받아 두고, 날아가면 [파일로 복원]으로 되살려요.','모든 자료는 내 구글 계정(드라이브·캘린더)에 있어서, 구글 계정만 지키면 자료가 남아요.']],
['💬 업무 메모·직급별 화면','팀원·소장·본사가 같이 쓰는 화면이에요.',['업무 메모 홈 맨 위에서 📋 자세히 / 📊 대시보드 / 👵 간단히, 그 아래 👤개인 · 👥부서 · 🧑‍💼소장 · 🏢본사 화면을 골라요.','기사·주임·경비·미화는 처음부터 간단한 화면, 관리자급은 대시보드로 열려요.','톡에 사진(카메라·앨범·보드판)을 올리고 댓글을 달 수 있어요. 🔍 모르는 설비 확인은 구글 렌즈 카메라를 바로 열어요.']],
['🚨 비상·사고','화재·정전·누수·승강기 갇힘은 전원 긴급 알림.',['💬 업무 메모 → 🚨 비상에서 종류를 누르면 대처 매뉴얼이 바로 떠요.','위치·특이사항을 적고 2번 확인하면 모든 직원 폰에 긴급 알림이 가요 (잘못 누름 방지).','비상 기능은 언제나 무료예요.']],
['💎 무료·구독','기본은 무료, 관리자 서류는 구독.',['무료: 업무일지 자동 정리·캘린더·미결·톡·민원·일정·근무·휴가·비상·설비·재고·작업허가.','구독: 공식서류(법정 서식 자동 작성)·일지 결재 출력·사진대지·원상복구표·월간 보고서·인수인계서·본사 결재·본사 허브.','구독 기능도 화면은 다 보여요. 🔒 표시를 누르면 안내가 떠요.']]];
function aHelp(open){mOpen('<button class="mx" onclick="mClose()" aria-label="닫기">✕</button><b style="font-size:17px">📖 사용 설명서</b><div class="mt">궁금한 걸 누르세요</div>'+AHELP.map((h,i)=>'<details class="hsec"'+(i===open?' open':'')+'><summary>'+h[0]+'</summary><div class="mt" style="margin:4px 0">'+E(h[1])+'</div><ol>'+h[2].map(x=>'<li>'+E(x)+'</li>').join('')+'</ol></details>').join('')+'<div class="bt" style="margin-top:10px"><button onclick="openTeamGo(\'help\')">업무 메모 기능별 설명서 (바로가기 포함)</button></div>')}

{const _mo=mOpen;mOpen=function(h){_mo(h.indexOf('class="mx"')>=0?h:'<button class="mx" onclick="mClose()" aria-label="닫기">✕</button>'+h)}}
window.facBack=function(){const m=$('modal');if(m&&m.style.display==='flex'){mClose();return true}const cur=(document.querySelector('section:not(.hide)')||{id:'p-home'}).id.slice(2);if(cur!=='home'){show('home');return true}return false};
window.addEventListener('popstate',()=>{if(window.facBack())try{history.pushState({},'')}catch(e){}});try{history.pushState({},'')}catch(e){}
{const _sh=show;show=function(p){_sh(p);try{history.pushState({p:p},'')}catch(e){}}}
document.addEventListener('DOMContentLoaded',()=>setTimeout(aviewBar,300));

let SU=null,SUS=1;
function suOpen(){run('appApi',['setupGet',{}],s=>{SU=s;SUS=1;suDraw()})}
function suChip(k,v,opts){return '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">'+opts.map(o=>'<button class="sm'+(o===v?'':' m')+'" onclick="SU.'+k+'=\''+o.replace(/'/g,'')+'\';suDraw()">'+E(o)+'</button>').join('')+'</div>'}
function suKeep(){['site','me','title','base','mail','mems'].forEach(k=>{const el=$('su-'+k);if(el)SU[k]=el.value})}
function suDraw(){const s=SU,dots='<div class="mt" style="margin:2px 0 8px">'+[1,2,3,4].map(i=>i===SUS?'●':'○').join(' ')+' &nbsp;'+SUS+' / 4</div>';let h='<b style="font-size:17px">🚀 처음 설정</b>'+dots;
if(SUS===1)h+='<label class="f">현장 이름</label><input id="su-site" value="'+E(s.site&&s.site!=='우리 현장'?s.site:'')+'" placeholder="예) 행복빌딩"><label class="f">현장 종류 (필요한 기능만 켜져요, 나중에 바꿀 수 있어요)</label>'+suChip('type',s.type,s.types);
if(SUS===2)h+='<label class="f">내 이름</label><input id="su-me" value="'+E(s.me||'')+'" placeholder="예) 홍길동"><label class="f">직급</label><input id="su-title" value="'+E(s.title||'')+'" placeholder="주임 / 과장 / 소장"><label class="f">근무 형태</label>'+suChip('work',s.work,['격일','주5일','교대'])+'<label class="f">내 당직(출근)일 하루</label><input id="su-base" type="date" value="'+E(s.base||'')+'"><label class="f">알림 받을 메일 (비우면 이 구글 계정)</label><input id="su-mail" value="'+E(s.mail||'')+'" placeholder="비워도 돼요">';
if(SUS===3)h+='<div class="mt">같이 쓸 사람을 한 줄에 한 명씩 적어요. 관리자는 이름 뒤에 * (예: 박과장*). 나중에 ⚙️ 설정 → 업무 메모에서도 추가돼요.</div><textarea id="su-mems" style="min-height:120px;margin-top:6px" placeholder="오주임&#10;박과장*&#10;최기사">'+E(s.mems||'')+'</textarea><div class="mt">지금 등록된 사람: '+s.members.map(m=>E(m.name)+(m.role!=='직원'?'('+E(m.role)+')':'')).join(', ')+'</div>';
if(SUS===4)h+='<div class="atip"><b>📝 업무일지 자동 연결</b><div class="mt" style="margin-top:4px">'+(s.upload?'✅ 마지막으로 받은 업무일지: '+E(s.upload):'💬 설정 › 회사 PC 일지를 연결하면 회사 PC 엑셀 업무일지가 들어와 자동으로 정리·미결·캘린더·브리핑이 시작돼요. 아직 한 번도 안 들어왔어요 — 설명서 「업무일지가 자동으로 써지는 방법」을 보세요.')+'</div></div><div class="atip"><b>💬 업무 메모</b><div class="mt" style="margin-top:4px">팀원은 각자 받은 업무 메모 링크(또는 시설ERP 앱)로 들어와요. ⚙️ 설정 → 업무 메모에서 사람마다 링크를 복사해 보내세요.</div></div><div class="atip"><b>📥 업무 자료</b><div class="mt" style="margin-top:4px">원격검침 엑셀·도면·카톡 업무방 대화·계약서·점검표는 📥 자료 올리기로 모아요. 회사 <b>공유 드라이브</b>가 있으면 자료함으로 지정하세요.</div><div class="bt"><button class="m sm" onclick="datFolderAdd(true)">🏢 공유 드라이브 지정</button></div></div><div class="mt">끝을 누르면 설정이 저장되고, 언제든 ⚙️ 설정에서 바꿀 수 있어요.</div>';
h+='<div class="bt" style="margin-top:12px">'+(SUS>1?'<button class="m" onclick="suKeep();SUS--;suDraw()">← 이전</button>':'<button class="m" onclick="suSkip()">나중에</button>')+(SUS<4?'<button onclick="suNext()">다음 →</button>':'<button onclick="suDone()">✅ 끝</button>')+'</div>';mOpen(h)}
function suNext(){suKeep();if(SUS===1&&!String(SU.site||'').trim()){toast('현장 이름을 넣어 주세요');return}if(SUS===1&&!SU.type){toast('현장 종류를 골라 주세요');return}if(SUS===2&&!String(SU.me||'').trim()){toast('내 이름을 넣어 주세요');return}SUS++;suDraw()}
function suDone(){suKeep();const mems=String(SU.mems||'').split(/\n/).map(x=>x.trim()).filter(x=>x).map(x=>({name:x.replace(/\*$/,'').trim(),role:/\*$/.test(x)?'관리자':'직원'}));toast('저장 중…',20000);run('appApi',['setupSave',{site:SU.site,type:SU.type,me:SU.me,title:SU.title,work:SU.work,base:SU.base,mail:SU.mail,members:mems,done:true}],r=>{mClose();toast('설정했어요'+(r.added.length?' — 팀원 '+r.added.length+'명 추가':'')+(r.fail.length?' (못 넣은 사람: '+r.fail.join(', ')+')':''),6000);setTimeout(()=>location.reload(),1800)})}
function suSkip(){run('appApi',['setupSkip',{}],()=>{mClose();toast('설정에서 언제든 다시 할 수 있어요')})}

function healthLoad(){run('appApi',['health',{}],h=>{const home=$('p-home');if(!home)return;let b=$('ahealth');if(!b){b=document.createElement('div');b.id='ahealth';home.insertBefore(b,home.firstChild)}window._hl=h;b.innerHTML=h.items.length?'<div class="atip" style="'+(h.ok?'':'background:#fef2f2;border-color:#fecaca')+'" onclick="healthOpen()"><b>'+(h.ok?'⚠':'🚨')+' 확인할 것 '+h.items.length+'건</b><div class="mt">'+E(h.items[0].t)+(h.items.length>1?' 외':'')+'</div></div>':''})}
function healthOpen(){const h=window._hl;mOpen('<b style="font-size:17px">🩺 시스템 상태</b><div class="mt">'+E(h.at)+' · 모듈 v'+E(h.v)+'</div>'+h.items.map(x=>'<div class="it '+(x.lv==='r'?'r':'y')+'" style="margin-top:8px"><div class="tx"><b>'+E(x.t)+'</b></div><div class="mt">'+E(x.d)+'</div></div>').join('')+'<div class="bt" style="margin-top:10px"><button class="m" onclick="aHelp(1)">업무일지 연결 설명서</button></div>')}
AHELP.push(['📜 개인정보처리방침·이용약관','자료는 내 구글 계정에만 저장돼요.',['개발자 서버로 업무 자료를 보내지 않아요. 모든 기록은 현장 관리자의 구글 드라이브·캘린더에 있어요.','개인정보처리방침과 이용약관 전문은 아래 버튼으로 열어요.']]);
{const _ah=aHelp;aHelp=function(o){_ah(o);run('appApi',['setupGet',{}],s=>{const w=s.web;if(!w)return;const box=$('mbox');if(box)box.insertAdjacentHTML('beforeend','<div class="bt"><button class="m" onclick="window.open(\''+w+'?p=privacy\',\'_blank\')">개인정보처리방침</button><button class="m" onclick="window.open(\''+w+'?p=terms\',\'_blank\')">이용약관</button><button class="m" onclick="suOpen()">🚀 처음 설정 다시 하기</button></div>')})}}
document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{run('appApi',['setupGet',{}],s=>{if(s.need)suOpen()});healthLoad()},900));


let AJ=null,AJD='';
function ajRun(a,p,cb){run('appApi',[a,p],cb)}

function jnOpen(d){window.__jnSeq=(window.__jnSeq||0)+1;const w='#o'+window.__jnSeq;window.__jnWant=w;if(d&&d!==AJD){try{const sp=document.querySelector('.j2-date span'),t0=new Date(d+'T00:00:00');if(sp&&!isNaN(t0))sp.textContent=(t0.getMonth()+1)+'월 '+t0.getDate()+'일 ('+'일월화수목금토'[t0.getDay()]+') · 불러오는 중…';document.querySelectorAll('.j2-it,.j2-sum').forEach(e=>{e.style.opacity='.35'})}catch(e){}}ajRun('ajList',{date:d||AJD||''},r=>{if(window.__jnWant!==w)return;AJ=r;AJD=r.date;jnDraw()})}
function jnShift(n){const d=new Date(AJD+'T00:00:00');d.setDate(d.getDate()+n);const z=x=>String(x).padStart(2,'0');jnOpen(d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate()))}
function jnDraw(){const r=AJ,mine={};(r.mine||[]).forEach(m=>(mine[m.t]=mine[m.t]||[]).push(m));const W='일월화수목금토'[new Date(r.date+'T00:00:00').getDay()];
let h='<b style="font-size:17px">📒 업무일지</b><div style="display:flex;align-items:center;gap:6px;margin:8px 0"><button class="m sm" onclick="jnShift(-1)">◀</button><b style="flex:1;text-align:center">'+E(r.date)+' ('+W+')</b><button class="m sm" onclick="jnShift(1)">▶</button></div><div class="mt">'+(r.src==='앱'?'📱 폰 기록·업무 메모·민원으로 자동 작성 (엑셀 필요 없음)':'💻 회사 PC 업무일지 엑셀 현장 — 폰 기록도 같이 보여요')+'</div>';
h+=(r.rows.length?r.rows.map((x,i)=>{const m=(mine[x['업무내용']]||[]).shift();return '<div class="card" style="margin:6px 0;padding:10px'+(x['진행여부']==='진행'?';border-left:4px solid #f59e0b':'')+'"><b>'+(i+1)+'.</b> '+E(x['업무내용'])+'<div class="mt">'+(x['진행여부']==='진행'?'⏳ 진행':'✅ 완료')+(x['조치결과']?' · '+E(x['조치결과']):'')+(x['호실']?' · '+E(x['호실'])+'호':'')+' · '+E(x['분류'])+(m?' · <a href="#" onclick="ajDel(\''+EJ(m.key)+'\');return false">지우기</a>':'')+'</div></div>'}).join(''):'<div class="empty">아직 기록이 없어요</div>');
h+='<div class="bt" style="margin-top:10px"><button onclick="ajAddForm()">✏️ 업무 기록</button><button class="m" onclick="ajDoc(false)">📄 문서</button><button class="m" onclick="ajDoc(true)">🖨 PDF</button></div>';
if(r.admin)h+='<div class="mt" style="margin-top:8px">일지 방식: '+['자동','앱','엑셀'].map(s=>'<button class="sm'+(r.srcSet===s?'':' m')+'" onclick="ajRun(\'ajSrc\',{src:\''+EJ(s)+'\',date:AJD},x=>{AJ=x;jnDraw()})">'+s+'</button>').join(' ')+' <button class="sm m" onclick="toast(\'반영 중…\',20000);ajRun(\'ajSync\',{},x=>{toast(x.msg);jnOpen(AJD)})">↻ 지금 반영</button></div>';
mOpen(h)}
function ajAddForm(){mOpen('<b style="font-size:17px">✏️ 업무 기록</b><div class="mt">한 일을 적으면 그날 업무일지에 자동으로 들어가요</div><label class="f">호실 (없으면 비워요)</label><input id="aj-ho" inputmode="numeric" placeholder="예) 812"><label class="f">한 일</label><div class="row"><textarea id="aj-t" style="min-height:90px" placeholder="예) 812호 욕실 천장 누수 확인"></textarea><button class="m" style="flex:0 0 52px" onclick="voice(\'aj-t\')">🎤</button></div><label class="f">상태</label><div class="seg"><button id="aj-s1" class="on" onclick="ajSt(\'완료\')">✅ 완료</button><button id="aj-s2" onclick="ajSt(\'진행\')">⏳ 진행 (미결로)</button></div><label class="f">조치 결과 (선택)</label><input id="aj-a" placeholder="예) 실리콘 보수"><div class="bt" style="margin-top:10px"><button onclick="ajSave()">기록하기</button><button class="m" onclick="AJ?jnDraw():mClose()">취소</button></div>');window._ajs='완료'}
function ajSt(s){window._ajs=s;$('aj-s1').classList.toggle('on',s==='완료');$('aj-s2').classList.toggle('on',s==='진행')}
function ajSave(){const t=$('aj-t').value.trim();if(!t){toast('한 일을 적어 주세요');return}toast('기록 중…',15000);ajRun('ajAdd',{date:AJD||'',ho:$('aj-ho').value,text:t,st:window._ajs,a:$('aj-a').value},r=>{AJ=r;AJD=r.date;toast('업무일지에 넣었어요');jnDraw()})}
function ajDel(k){uiConfirm({title:'이 기록을 삭제할까요?',help:'업무일지에서 빠져요.',ok:'삭제',danger:true},()=>ajRun('ajDel',{key:k,date:AJD},r=>{AJ=r;jnDraw();toast('삭제했어요')}))}
function ajDoc(pdf){toast(pdf?'PDF 만드는 중…':'문서 만드는 중…',30000);ajRun('ajDoc',{date:AJD,pdf:pdf},d=>window.open(pdf?d.pdf:d.url,'_blank'))}
AEASY.splice(1,0,['✏️','업무 기록',()=>ajAddForm()]);AEASY.splice(2,0,['📒','업무일지',()=>jnOpen()]);
ADASH[0][1].unshift(['📒','업무일지','__jn']);
{const _ap=aviewApply;aviewApply=function(){_ap();const ex=$('aex');if(ex)ex.querySelectorAll('button').forEach(b=>{if((b.getAttribute('onclick')||'').indexOf("'__jn'")>=0)b.setAttribute('onclick','jnOpen()')});const h=$('p-home');if(h&&!$('ajbtn')){const bt=h.querySelector('.bt');if(bt)bt.insertAdjacentHTML('afterbegin','<button id="ajbtn" onclick="jnOpen()">📒 오늘 업무일지</button><button class="m" onclick="ajAddForm()">✏️ 업무 기록</button>')}}}
AHELP[1][2].unshift('엑셀이 없어도 돼요: ✏️ 업무 기록에 적거나, 업무 메모에 일한 내용을 올리거나, 민원을 접수·완료하면 그날 업무일지가 자동으로 써져요. 📒 업무일지에서 날짜별로 보고 문서·PDF로 출력해요.');


function aiDataTip(){try{if(!window.__CDP)return '';const B=window.__SLBK,on=!!(B&&typeof B.set==='function'&&B.set().vis);return '<div class="mt ai-dl" style="margin:6px 0">답하려면 드라이브 「시설ERP AI 자료」 폴더를 그 AI 앱에 연결하거나 파일을 같이 올려 주세요.'+(on?'':' <button class="m sm ai-dlgo" onclick="aiDataGo()">AI 자료 켜는 곳</button>')+'</div><div class="mt ai-cp" id="ai-cp" role="status" style="font-weight:600"></div>'}catch(e){return ''}}function aiDataGo(){try{mClose()}catch(e){}try{phClose()}catch(e){}try{if($('p-set')&&typeof tab==='function')tab('set');else if(typeof show==='function')show('ctl')}catch(e){}setTimeout(()=>{const b=$('bk-w');if(b&&b.scrollIntoView)b.scrollIntoView({block:'start'})},600)}function aiCpIn(){try{return !!$('ai-cp')}catch(e){return false}}
function aiCopied(){const c=$('ai-cp');if(c)c.textContent='질문을 복사했어요 — 그 앱에 붙여 넣어 주세요'}
const AIAPPS=[['gemini','Gemini','com.google.android.apps.bard','https://gemini.google.com/app'],['gpt','ChatGPT','com.openai.chatgpt','https://chatgpt.com/?q='],['claude','Claude','com.anthropic.claude','https://claude.ai/new?q=']];
function aiAppGo(i,q){const a=AIAPPS[i];let ok=false;try{if(window.FacAndroid&&FacAndroid.shareTo)ok=FacAndroid.shareTo(a[2],q,'')}catch(e){}if(ok)return;try{navigator.clipboard.writeText(q)}catch(e){}aiCopied();window.open(a[3]+(a[3].slice(-3)==='?q='?encodeURIComponent(q):''),'_blank');if(!aiCpIn())toast('질문을 복사해 뒀어요',4000)}
{const _ask=aiAsk;aiAsk=function(){const q=$('ai-q').value.trim();if(q.length>=2&&(!AI||!AI.hasKey)){mOpen('<b style="font-size:17px">🤖 AI 앱에 물어보기</b><div class="mt" style="margin:6px 0">키 없이 쓰는 AI 앱으로 질문을 넘겨요. 매번 자동으로 받으려면 [AI 연결]에서 키를 넣으세요.</div>'+aiDataTip()+'<div class="agrid d4" style="grid-template-columns:repeat(3,1fr)">'+AIAPPS.map((a,i)=>'<button onclick="aiAppGo('+i+',$(\'ai-q\').value)"><b>'+a[1].split(' ')[0]+'</b>'+a[1].split(' ').slice(1).join(' ')+'</button>').join('')+'</div><div class="bt"><button class="m" onclick="mClose();aiSetup()">🔑 AI 연결(자동)</button></div>');return}return _ask()}}


let DAT=null,DATK='자동';
function datOpen(){ajRun('datList',{},r=>{DAT=r;datDraw()})}
function datDraw(){const r=DAT;let h='<b style="font-size:17px">📥 자료 올리기</b><div class="mt" style="margin:4px 0">원격검침·도면·카톡 업무방·계약서·점검표·매뉴얼·사진 — 업무 자료는 전부 여기로</div><div class="seg" style="flex-wrap:wrap">'+r.kinds.map(k=>'<button class="'+(DATK===k?'on':'')+'" onclick="DATK=\''+EJ(k)+'\';datDraw()">'+E(k)+'</button>').join('')+'</div>'+(DATK==='카톡 대화'?'<div class="mt">카카오톡 업무방 → ≡ → ⚙ 설정 → 대화 내용 내보내기 → 텍스트로 저장한 파일을 올리면 일 관련 대화가 날짜별 업무일지로 들어가요</div>':'')+'<div class="bt"><button onclick="$(\'dat-f\').click()">📎 파일 고르기</button></div><input type="file" id="dat-f" multiple class="hide" onchange="datPick(this)">';
h+='<label class="f">📁 모아둔 폴더 (공유 드라이브 포함)</label>'+r.folders.map(f=>'<div class="mt">📁 '+E(f.name)+' · '+E(f.kind)+'</div>').join('')+'<div class="bt"><button class="m sm" onclick="datFolderAdd(false)">+ 폴더 지정</button><button class="m sm" onclick="datFolderAdd(true)">🏢 공유 드라이브를 자료함으로</button><button class="m sm" onclick="toast(\'가져오는 중…\',60000);ajRun(\'datScan\',{},x=>{DAT=x;datDraw();toast((x.scan||[]).length+\'개 가져옴\')})">↻ 지금 가져오기</button></div>';
h+='<label class="f">최근 자료</label>'+(r.list.slice(0,30).map(x=>'<div class="mt" style="padding:4px 0;border-bottom:1px solid var(--ln)">'+(x.url?'<a href="'+x.url+'" target="_blank">'+E(x.name)+'</a>':E(x.name))+' · '+E(x.kind)+' · '+E(String(x.at).slice(5,16))+'</div>').join('')||'<div class="empty">아직 없어요</div>');mOpen(h)}
function datPick(el){const fs=[...el.files];el.value='';let i=0,res=[];const next=()=>{if(i>=fs.length){toast(''+res.join(' / ').slice(0,180),7000);datDraw();return}const f=fs[i++];if(f.size>25e6){res.push(f.name+' 25MB 넘음');next();return}toast('올리는 중 '+i+'/'+fs.length,60000);const rd=new FileReader();rd.onload=()=>ajRun('datUp',{name:f.name,mime:f.type,b64:String(rd.result).split(',')[1],kind:DATK},x=>{DAT=x;res.push(x.last.name+' → '+x.last.msg);next()});rd.readAsDataURL(f)};next()}
async function datFolderAdd(root){const u=(await uiP(root?'자료함으로 쓸 공유 드라이브(폴더) 주소':'모아둔 드라이브 폴더 주소 (공유 드라이브 폴더도 돼요)',''));if(!u)return;ajRun('datFolder',{url:u,kind:DATK,root:root},x=>{DAT=x;datDraw()})}
AEASY.push(['📥','자료 올리기',()=>datOpen()]);ADASH[2][1].unshift(['📥','자료 올리기','__dat']);try{AFV.lv=['🔧','근처 업체',()=>lvOpen('')];AFV.req=['📋','필수 서류',()=>reqOpen()];AFV.brief=['🧭','현장 파악',()=>briefOpen()];}catch(e){}{const _ap2=aviewApply;aviewApply=function(){_ap2();const h=$('p-home');if(h&&!$('reqbtn')){const bt=h.querySelector('.bt');if(bt)bt.insertAdjacentHTML('beforeend','<button id="reqbtn" class="m" onclick="reqOpen()">📋 필수 서류</button><button id="brfbtn" class="m" onclick="briefOpen()">🧭 현장 파악</button>')}}}
{const _ap2=aviewApply;aviewApply=function(){_ap2();const ex=$('aex');if(ex)ex.querySelectorAll('button').forEach(b=>{if((b.getAttribute('onclick')||'').indexOf("'__dat'")>=0)b.setAttribute('onclick','datOpen()')});const bt=$('ajbtn');if(bt&&!$('datbtn'))bt.insertAdjacentHTML('afterend','<button id="datbtn" class="m" onclick="datOpen()">📥 자료 올리기</button>')}}
AHELP.splice(4,0,['📥 자료 올리기·폴더 지정','업무 자료는 전부 한곳으로.',['원격검침 엑셀·CSV: 자료함에 모아 둬요(ERP 업로드용 변환·급증 찾기는 추가 예정 기능).','도면(PDF·사진·CAD)·계약서·점검표·매뉴얼·사진: 자료함 폴더에 분류해서 보관하고 이름으로 찾아요.','카카오톡 업무방: 대화방 → ≡ → ⚙ 설정 → 대화 내용 내보내기 → 텍스트로 저장한 파일을 올리면, 일 관련 대화가 날짜별 업무일지로 들어가요 (전화번호는 가림).','이미 드라이브에 모아둔 폴더가 있으면 주소만 지정하면 매일 새 파일을 가져와요. 회사에 공유 드라이브가 있으면 자료함 자체를 공유 드라이브로 지정하세요.']]);


function payOpen(){ajRun('payPlans',{},r=>{mOpen('<b style="font-size:17px">💎 구독</b><div class="card" style="margin:8px 0;padding:10px"><b>'+(r.sub.on?'✅ 구독 중 — '+E(r.sub.plan)+' '+r.sub.seats+'명':'무료 이용 중')+'</b><div class="mt">'+(r.sub.on?'만료 '+E(r.sub.until)+' · 쓰는 사람: '+r.seats.map(E).join(', '):((function(){try{return !!window.__CDP||!!(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)}catch(e){return false}})()?'구독하면 서류·서식 횟수 없이 · 자동 백업 · 구글 캘린더 연동 · 광고 없음. 팀은 팀 구독이에요. 무료 기간에는 모든 기능이 열려 있어요.':'구독하면 관리자 서류·팀·본사 기능이 열려요 (아래 한 줄 광고는 무료·구독 모두 보여요)'))+'</div></div>'+r.plans.map(x=>'<div class="mt" style="padding:4px 0">· <b>'+E(x.name)+'</b> — '+E(x.desc)+'</div>').join('')+''+((function(){try{return !!window.__CDP||!!(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)}catch(e){return false}})()?'<div class="mt" style="margin-top:8px">구독 결제는 구글 플레이 앱이 나오면 앱의 💎 구독에서 해요. 플레이 앱은 아직 준비 중(출시 예정)이라 지금은 결제하는 곳이 없어요.</div>':'<div class="mt" style="margin-top:8px">결제는 <b>시설ERP 앱</b> → 업무 메모 → 💎 구독에서 해요 (플레이스토어 정기결제).</div>')+'<div class="bt"><button onclick="openTeamGo(\'home\')">💬 업무 메모 열기</button></div>')})}
AHELP[AHELP.length-2][2].push('구독 상태는 설명서 아래 💎 구독에서 봐요. 결제는 구글 플레이 앱이 나오면 앱의 💎 구독에서 해요(플레이 앱은 아직 준비 중이에요).');
{const _ah2=aHelp;aHelp=function(o){_ah2(o);const box=$('mbox');if(box)box.insertAdjacentHTML('beforeend','<div class="bt"><button class="m" onclick="payOpen()">💎 구독</button></div>')}}


function reqOpen(){ajRun('reqList',{},r=>{const lab={ok:'✅',soon:'⏳',late:'🔴',need:'⚠',off:'—'};let area='',h='<b style="font-size:17px">📋 필수 서류 · 준비율 '+r.score+'%</b><div class="mt">기한 지남 '+r.late+' · 기록 없음 '+r.need+' · 30일 안 '+r.soon+' — 자세한 표시·끄기는 업무 메모 📋 필수 서류에서</div>';const ON=r.list.filter(x=>x.on),AR=[];ON.forEach(x=>{if(AR.indexOf(x.area)<0)AR.push(x.area)});AR.forEach(ar=>{const L=ON.filter(x=>x.area===ar),c=k=>L.filter(x=>x.lv===k).length;h+='<details class="cd-fold" style="border-top:1px solid #e5e7eb"><summary style="display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;cursor:pointer;list-style:none"><b>'+E(ar)+'</b><span class="mt cd-fs">됨 '+c('ok')+'/'+L.length+(c('late')?' · 지남 '+c('late'):'')+(c('need')?' · 기록 없음 '+c('need'):'')+'</span></summary>'+L.map(x=>'<div class="mt" style="padding:3px 0">'+lab[x.lv]+' '+E(x.name)+(x.auto?' · 자동으로 찾음':'')+(x.next?' · 다음 '+E(x.next):x.last?'':' · 기록 없음')+'</div>').join('')+'</details>'});mOpen(h+'<div class="bt"><button onclick="openTeamGo(\'home\')">💬 업무 메모에서 관리</button></div>')})}
ADASH[2][1].unshift(['📋','필수 서류','__req']);
{const _ap3=aviewApply;aviewApply=function(){_ap3();const ex=$('aex');if(ex)ex.querySelectorAll('button').forEach(b=>{if((b.getAttribute('onclick')||'').indexOf("'__req'")>=0)b.setAttribute('onclick','reqOpen()')})}}
AHELP.splice(5,0,['📋 필수 서류 체크리스트','관리업체가 꼭 갖고 있어야 할 기록·서류를 한눈에.',['소방·승강기·저수조·정화조·소독·기계설비·전기·가스·건축물·도면·보험·계약·안전교육 항목마다 주기·근거·마지막 날짜·다음 기한이 보여요.','📥 자료 올리기에 파일을 올리거나 업무일지에 "저수조 청소 완료"처럼 적으면 자동으로 ✅ 표시돼요.','기한 7일 전엔 캘린더에 올라가요. 건물에 안 해당되는 항목은 업무 메모에서 책임자가 꺼요. 주기·대상은 참고용이니 관할 기관에서 꼭 확인하세요.']]);
{const AHF=function(){try{if(AHELP.__f||!(window.__CDP||(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)))return;AHELP.__f=1;const R={'위 ‘업무 메모’ 버튼을 누르면 팀원 화면이 열려요. ⚙️ 설정 → 업무 메모에서 팀원을 추가하고 각자 링크를 보내 주세요.':'아래 줄의 💬 업무 메모를 누르면 팀원과 같이 쓰는 화면이 열려요. 팀원은 설정 › 팀의 [팀원 초대]에 구글 메일을 넣어 초대하고, 초대받은 사람은 같은 구글 계정으로 들어와 [팀 들어가기]를 눌러요(팀은 팀 구독 · 무료 기간에는 열려 있어요).','휴대폰 앱(시설ERP)에서는 링크를 한 번만 넣으면 계속 열려요.':'구글 계정으로 한 번 들어오면 이 기기에서 계속 열려요(쓸 때마다 다시 로그인하지 않아요).','하루 첫 업로드 때 오늘 할 일 브리핑 메일이 오고, 매일 07:30 자동 점검이 돌아요.':'오늘 챙길 일은 앱을 열면 홈의 ‘지금 챙길 것’에 모여요(메일로 보내지 않아요).','무료: 업무일지 자동 정리·캘린더·미결·톡·민원·일정·근무·휴가·비상·설비·재고·작업허가.':'무료: 혼자 쓰는 업무일지·미결·민원·일정·법정 기한·설비·재고·비상(화면 아래에 광고 띠가 나와요). 서류·서식은 무료로 한 달에 정한 횟수까지 뽑아요(서류 뽑기 카드에 보여요).','구독: 공식서류(법정 서식 자동 작성)·일지 결재 출력·사진대지·원상복구표·월간 보고서·인수인계서·본사 결재·본사 허브.':'구독: 서류·서식 횟수 없이 · 자동 백업 · 구글 캘린더 연동 · 광고 없음. 팀(업무 메모로 같이 쓰기·직원 초대·결재)은 팀 구독이에요. 지금은 무료 기간이라 모든 기능이 열려 있어요.'},S={'캘린더에 자동으로':'구글 캘린더 연동을 켜면 날짜 있는 할 일이 앱 전용 달력에.','무료·구독':'혼자 쓰기는 무료, 더 편한 기능과 팀은 구독.'},A={'캘린더에 자동으로':['구글 캘린더 연동은 구독이에요(무료 기간에는 열려 있어요). 앱이 만든 달력 「시설ERP · 현장 이름」 하나에만 넣고, 다른 달력은 읽지도 쓰지도 않아요.'],'백업하는 방법':['외장하드·NAS 에도 두려면: 자동 백업 목록의 [파일로 받기]로 받은 파일을 옮기거나, 「드라이브에 보이게」를 켜고 PC 의 구글 드라이브 앱으로 「시설ERP 백업」 폴더를 그 PC 에 받아 두면 돼요.','AI 자료: 「드라이브에 보이게」를 켜면(구독 중이거나 무료 기간) 이름·전화번호·메일·계좌번호·차 번호를 가린 업무일지 사본이 「시설ERP AI 자료」 폴더에도 들어가요. 내가 쓰는 AI 앱(ChatGPT·Gemini·Claude 등)에 이 폴더만 연결하면 기록을 물어볼 수 있어요.']};AHELP.forEach(h=>{h[2]=h[2].map(x=>R[x]||x);Object.keys(S).forEach(t=>{if(h[0].indexOf(t)>=0)h[1]=S[t]});Object.keys(A).forEach(t=>{if(h[0].indexOf(t)>=0)A[t].forEach(x=>{if(h[2].indexOf(x)<0)h[2].push(x)})})})}catch(e){}};const _ahz=aHelp;aHelp=function(o){AHF();return _ahz(o)};const _avz=aviewApply;aviewApply=function(){AHF();return _avz.apply(this,arguments)}}
{const AHJ=function(){try{if(AHELP.__jb||!(function(){try{return !!window.__CDP||!!(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)}catch(e){return false}})())return;AHELP.__jb=1;const R={'그다음부터 📄 문서를 누르면 그날 일지가 그 모양으로 채워져서 엑셀·워드·한글·PDF 중 고른 형식으로 나와요 (내 드라이브 › 업무일지 폴더에도 저장).':'그다음부터 📄 문서를 누르면 그날 일지가 그 모양으로 채워져 새 창에 열려요. 거기서 인쇄하거나 PDF로 저장해요.','AI 키가 있으면 사진을 AI가 읽고, 없으면 폰 글자 인식·무료 글자 읽기로 읽어요. 더 정확하게 하려면 [AI 앱으로 더 정확하게 읽기] (Gemini·ChatGPT·Claude 앱에 사진과 질문을 넘기고 답을 붙여넣기).':'일지 사진은 내 AI를 연결했을 때 칸 이름을 읽어요. 엑셀·워드(docx)·한글(hwpx) 파일로 올리면 AI 없이도 칸을 읽어요. 파일이 없으면 [직접 만들기]로 칸을 넣어 주세요.'};AHELP.forEach(h=>{if(String(h[0]).indexOf('📸 우리 회사 일지 양식으로 뽑기')===0)h[2]=h[2].map(x=>R[x]||x)})}catch(e){}};const _ahj=aHelp;aHelp=function(o){AHJ();return _ahj(o)};const _avj=aviewApply;aviewApply=function(){AHJ();return _avj.apply(this,arguments)}}

let UNI=null;
function uniUrl(go){const u=(UNI&&UNI.tu)||window._tu||'';return u&&go?u+(u.indexOf('?')>=0?'&':'?')+'v=go:'+go:u}
function uniGo(go){const u=uniUrl(go);if(!u){toast('업무 메모 준비 중… 잠깐만요');run('appApi',['uni',{}],r=>{UNI=r;window._tu=r.tu;if(r.tu)window.open(uniUrl(go),'_top');else toast('설정에서 업무 메모를 먼저 켜 주세요',5000)});return}try{sessionStorage.setItem('uniFrom','app')}catch(e){}window.open(u,'_top')}
openTeam=function(){uniGo('')};openTeamGo=function(g){uniGo(g)};
function endBootEnded(){var K='';try{K=String((window.__B&&window.__B.K)||'')}catch(e){}if(!K)return false;var best=null;[window.localStorage,window.sessionStorage].forEach(function(st){try{for(var i=0;i<st.length;i++){var key=st.key(i);if(String(key).indexOf('sl:boot:')!==0)continue;var v=null;try{v=JSON.parse(st.getItem(key))}catch(e){v=null}if(v&&v.r&&v.r.m==='admin'&&String(v.r.k||'')===K&&(!best||(v.t||0)>(best.t||0)))best=v}}catch(e){}});return !!(best&&best.r&&best.r.ended===1)}
function endBandDraw(){var old=document.getElementById('endband');if(!endBootEnded()){if(old)old.remove();return}if(old||!document.body)return;var d=document.createElement('div');d.id='endband';d.setAttribute('role','status');d.style.cssText='background:#FEF3C7;color:#78350F;border-bottom:1px solid #F59E0B;padding:10px 14px;font-size:14px;font-weight:700;text-align:center;line-height:1.4;position:relative;z-index:50';d.textContent='운영을 끝낸 현장이에요 — 보기·내려받기만 돼요';document.body.insertBefore(d,document.body.firstChild)}
window.endBandDraw=endBandDraw;document.addEventListener('DOMContentLoaded',function(){try{endBandDraw()}catch(e){}});
var AOB_S=[[1,'현장 정보 넣기'],[2,'법정 기한 확인'],[3,'첫 기록']];
function aobKey(){var k='';try{k=String(((window.__CDP&&window.__CDP.conn&&window.__CDP.conn())||{}).k||'')}catch(e){}return 'aob:'+String(k||__LS||'').replace(/[^A-Za-z0-9_]/g,'').slice(-16)}
function aobGet(){try{return JSON.parse(localStorage.getItem(aobKey())||'{}')||{}}catch(e){return {}}}
function aobSet(o){try{localStorage.setItem(aobKey(),JSON.stringify(o))}catch(e){}}
window.aobStep=function(i){var o=aobGet();o['s'+i]=1;aobSet(o);try{if(i===1)openTeamGo('offi');else if(i===2)show('chk');else if(i===3)ajAddForm()}catch(e){}setTimeout(window.aobDraw,50)};
window.aobDraw=function(){var home=document.getElementById('p-home'),old=document.getElementById('aob');if(!home||!window.__CDP||!document.getElementById('p-chk')){if(old)old.remove();return}var o=aobGet();if(!o.s2&&typeof loaded!=='undefined'&&loaded&&loaded.chk){o.s2=1;aobSet(o)}var done=AOB_S.filter(function(x){return o['s'+x[0]]}).length;if(done===AOB_S.length){if(old)old.remove();return}var h=AOB_S.map(function(x,n){var ok=!!o['s'+x[0]];return '<div class="ui3-step'+(ok?' ok':'')+'" data-s="'+x[0]+'" onclick="aobStep('+x[0]+')"><i>'+(ok?'✓':(n+1))+'</i><div><b>'+x[1]+'</b></div><em>›</em></div>'}).join('');if(old){if(old.dataset.h!==h){old.innerHTML=h;old.dataset.h=h}return}var c=document.createElement('div');c.id='aob';c.className='ui3-ob';c.innerHTML=h;c.dataset.h=h;home.insertBefore(c,home.firstChild)};
function uniBadge(c){c=c||{};return (+c.approve||0)+(+c.hqd||0)+(+c.em||0)+(+c.wp||0)+(+c.cmd||0)+(+c.bw||0)}
function uniDraw(){const r=UNI;if(!r)return;const c=r.counts||{},n=uniBadge(c),nb=document.querySelector('#nav-team i');if(nb){nb.textContent=n>99?'99+':n;nb.style.display=n?'':'none'}
const box=$('uni');if(!box)return;if(!r.tu){box.innerHTML='<div class="card uni"><b>💬 업무 메모</b><div class="mt">팀원과 톡·민원·공용일정을 같이 써요. ⚙️ 설정 → 💬 업무 메모에서 켜면 여기 바로 보여요.</div><div class="bt"><button class="sm" onclick="show(\'ctl\')">켜러 가기</button></div></div>';return}
const t=[['💬','오늘 톡',r.today,''],['✅','결재 대기',c.approve,'approve'],['📌','본사 지시',c.hqd,'hqd'],['🚨','비상',c.em,'em'],['📋','서류 지남',c.req,'']].filter(x=>x[2]!=null);
box.innerHTML='<div class="card uni"><div class="uni-h"><b>💬 업무 메모</b><button class="sm" onclick="uniGo(\'\')">열기 ›</button></div><div class="uni-st">'+t.map(x=>'<button class="'+(+x[2]>0&&x[3]?'hot':'')+'" onclick="'+(x[0]==='📋'?'reqOpen()':'uniGo(\''+EJ(x[3])+'\')')+'"><b>'+(+x[2]||0)+'</b><span>'+x[0]+' '+x[1]+'</span></button>').join('')+'</div>'+(r.talk.length?'<div class="uni-tk">'+r.talk.map(m=>'<div onclick="uniGo(\'talk\')"><b>'+E(m.who)+'</b> '+E(m.t)+' <small>'+E(m.at)+'</small></div>').join('')+'</div>':'<div class="mt">아직 대화가 없어요. 첫 공지를 남겨 보세요.</div>')+'</div>';
const s=$('uni-start');if(s)s.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===r.start))}
function uniLoad(){google.script.run.withSuccessHandler(r=>{UNI=r;window._tu=r.tu;uniDraw()}).withFailureHandler(()=>{}).appApi(K,'uni',{})}
function uniStart(v){run('appApi',['uniStart',{v:v}],r=>{if(UNI)UNI.start=r.start;uniDraw();toast(r.start==='team'?'다음부터 앱을 열면 💬 업무 메모가 먼저 떠요':'다음부터 앱을 열면 🏠 관리 화면이 먼저 떠요',4000)})}
(function(){const st=document.createElement('style');st.textContent='nav a{position:relative}nav a i{position:absolute;top:3px;left:55%;background:#dc2626;color:#fff;font-style:normal;font-size:10px;font-weight:700;border-radius:999px;padding:0 5px;min-width:16px;line-height:16px}.uni{border-left:4px solid #0d9488}.uni-h{display:flex;justify-content:space-between;align-items:center}.uni-st{display:grid;grid-template-columns:repeat(auto-fit,minmax(52px,1fr));gap:5px;margin:8px 0}.uni-st button{background:#f3f4f6;color:#111827;border-radius:12px;padding:8px 2px;display:flex;flex-direction:column;align-items:center;min-height:0}.uni-st button b{font-size:17px}.uni-st button span{font-size:12.5px;color:#6b7280}.uni-st button.hot{background:#fef3c7}.uni-st button.hot b{color:#b45309}.uni-tk div{padding:6px 2px;border-top:1px solid var(--ln);font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.uni-tk small{color:var(--mu)}.seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}.seg button{background:var(--card);color:#0f766e;border:2px solid #99f6e4}.seg button.on{background:#0f766e;color:#fff;border-color:#0f766e}body.aeasy .uni-st button b{font-size:28px}body.aeasy .uni-st button span{font-size:15px}body.aeasy .uni-tk div{font-size:17px}@media (prefers-color-scheme:dark){.uni-st button{background:#1f2937;color:#e5e7eb}}';document.head.appendChild(st)})();
document.addEventListener('DOMContentLoaded',()=>{try{const nv=document.querySelector('nav');if(nv&&!$('nav-team')){const a=document.createElement('a');a.id='nav-team';a.innerHTML='<b>💬</b>업무 메모<i style="display:none"></i>';a.onclick=e=>{e.preventDefault();uniGo('')};nv.insertBefore(a,nv.children[1]||null)}
const h=$('p-home');if(h&&!$('uni')){const d=document.createElement('div');d.id='uni';const q=h.querySelector('.qa');h.insertBefore(d,q||h.firstChild)}
const c=$('p-ctl');if(c&&!$('uni-start')){const d=document.createElement('div');d.className='card';d.innerHTML='<b>📱 앱을 열면 먼저 뜰 화면</b><div class="mt">관리 화면과 업무 메모는 아래 💬 버튼·업무 메모의 🏠 버튼으로 바로 오가요.</div><div class="seg" id="uni-start"><button data-v="app" onclick="uniStart(\'app\')">🏠 관리 화면</button><button data-v="team" onclick="uniStart(\'team\')">💬 업무 메모</button></div>';const h2=c.querySelector('h2');c.insertBefore(d,h2?h2.nextSibling:c.firstChild)}}catch(e){}
setTimeout(uniLoad,600)});


let JF=null,JFS=null,JFB='';
function jfSheet(h){(typeof phSheet==='function'?phSheet:mOpen)(h)}
function jfClose(){try{phClose()}catch(e){}try{mClose()}catch(e){}}
const JFFMT=[['sheet','📊 구글 표'],['xlsx','📗 엑셀'],['docx','📘 워드'],['hwpx','📙 한글'],['pdf','🖨 PDF']];
function jfOpen(){ajRun('jfGet',{},r=>{JF=r;jfHome()})}
function jfLinks(fs){return (fs||[]).map(f=>f.err?'<div class="mt">⚠ '+E(f.name)+': '+E(f.err)+'</div>':'<a class="btn jf-f" href="'+E(f.url)+'" target="_blank">'+(JFFMT.find(x=>x[0]===f.k)||['','📄'])[1]+'</a>').join('')}
function jfHome(){const r=JF||{},s=r.spec;let h='<b style="font-size:17px">📸 우리 일지 양식</b>';
if(s){h+='<div class="mt" style="margin:4px 44px 8px 0">지금 일지는 <b>'+E(s.title)+'</b> 모양으로 매일 자동으로 채워져요 ('+s.fmt.map(k=>(JFFMT.find(x=>x[0]===k)||['',k])[1]).join(' · ')+').</div>'+jfPrev(s,1)+'<div class="mt" style="margin-top:8px"><b>빈 양식 받기</b></div><div class="jf-fs">'+jfLinks(r.blank)+'</div><div class="bt" style="margin-top:10px"><button onclick="jfToday()">📄 오늘 일지 이 양식으로 뽑기</button></div><div class="bt"><button class="m" onclick="jfEdit(JF.spec)">✏️ 양식 고치기</button><button class="m" onclick="jfPickUi()">📸 새로 만들기</button></div>'+(r.can?'<div class="bt"><button class="r sm" onclick="(async()=>{if((await uiC(\'우리 양식을 지우고 기본 일지 모양으로 돌아갈까요?\')))ajRun(\'jfDel\',{},x=>{JF=x;jfHome();toast(\'기본 모양으로 돌아갔어요\')})})()">기본 모양으로 돌아가기</button></div>':'');jfSheet(h);return}
jfSheet(h+'<div class="mt" style="margin:6px 44px 10px 0">지금 회사에서 쓰는 일지를 <b>찍거나 파일로 올리면</b> 똑같은 모양(제목·결재칸·머리 칸·표 열)으로 양식을 만들어요. 그다음부터 업무일지가 그 모양으로 매일 자동으로 채워지고, <b>엑셀·워드·한글</b> 중 고른 형식으로 받아요.</div>'+jfPickBtns())}
function jfPickBtns(){return '<div class="jf-ch"><button onclick="jfPick(\'cam\')"><b>📷</b>일지 사진 찍기<span>종이 일지·모니터 화면 그대로</span></button><button onclick="jfPick(\'alb\')"><b>🖼</b>앨범에서 고르기<span>찍어 둔 일지 사진</span></button><button onclick="jfPick(\'file\')"><b>📎</b>파일 올리기<span>엑셀·워드·한글(hwpx)</span></button><button onclick="jfEdit({})"><b>✏️</b>직접 만들기<span>기본 모양에서 고치기</span></button></div><input type="file" id="jf-in" class="hide" onchange="jfGot(this)">'}
function jfPickUi(){jfSheet('<b style="font-size:17px">📸 일지 양식 새로 만들기</b>'+jfPickBtns())}
function jfPick(w){const i=$('jf-in');if(!i)return;i.value='';i.removeAttribute('capture');i.accept=w==='file'?'.xlsx,.xls,.docx,.doc,.hwpx,.hwp,.csv':'image/*';if(w==='cam')i.setAttribute('capture','environment');i.click()}
function jfShrink(f,cb){const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const m=1800,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.85).split(',')[1],'image/jpeg')};im.onerror=()=>cb(String(rd.result).split(',')[1],f.type);im.src=rd.result};rd.readAsDataURL(f)}
function jfGot(inp){const f=inp.files&&inp.files[0];if(!f)return;if(f.size>15e6){toast('파일이 너무 커요 (15MB까지)');return}
const img=/^image\//.test(f.type)||/\.(jpe?g|png|heic|webp)$/i.test(f.name);
const go=(b64,mime)=>{JFB=img?b64:'';let text='';if(img){try{if(window.FacAndroid&&FacAndroid.ocr)text=FacAndroid.ocr(b64)||''}catch(e){}}toast('양식을 읽는 중… (사진은 20초쯤)',40000);ajRun('jfDetect',{b64:b64,mime:mime,name:f.name,text:text},r=>{toast('읽었어요. 맞는지 확인해 주세요',3000);jfEdit(r.spec,img)})};
if(img)jfShrink(f,go);else{const rd=new FileReader();rd.onload=()=>go(String(rd.result).split(',')[1],f.type||'application/octet-stream');rd.readAsDataURL(f)}}
function jfAiApp(){const q=(JF&&JF.prompt)||'이 일지 양식의 모양을 JSON으로 알려 주세요';if(typeof aiApp!=='function'){const ap=typeof AIAPPS!=='undefined'?AIAPPS:[];jfSheet('<b style="font-size:17px">🤖 AI 앱으로 양식 읽기</b><div class="mt" style="margin:6px 0">AI 앱을 누르면 질문이 복사돼요. 그 앱에 <b>일지 사진을 첨부</b>해서 물어보고, 답을 아래에 붙여넣으세요.</div><div class="jf-ch">'+ap.map((a,i)=>'<button onclick="aiAppGo('+i+',JF.prompt)"><b>'+E(String(a[1]).split(' ')[0])+'</b>'+E(String(a[1]).split(' ').slice(1).join(' '))+'</button>').join('')+'</div><textarea id="jf-ai" style="width:100%;min-height:110px;margin-top:8px" placeholder="AI가 준 답 붙여넣기"></textarea><div class="bt"><button onclick="const t=$(\'jf-ai\').value.trim();if(!t){toast(\'답을 붙여넣어 주세요\');return}ajRun(\'jfDetect\',{ai:t},r=>{toast(\'AI가 읽은 모양으로 바꿨어요\');jfEdit(r.spec,true)})">이 답 쓰기</button><button class="m" onclick="jfEdit(JFS||{})">돌아가기</button></div>');return}
aiApp(q,JFB,t=>ajRun('jfDetect',{ai:t},r=>{toast('AI가 읽은 모양으로 바꿨어요');jfEdit(r.spec,true)}),'AI 앱으로 양식 더 정확하게')}
const JFW=[[0.6,'아주 좁게'],[1.2,'좁게'],[2.5,'보통'],[4,'넓게'],[6,'아주 넓게']];
function jfWsel(w){let b=0;JFW.forEach((x,i)=>{if(Math.abs(x[0]-w)<Math.abs(JFW[b][0]-w))b=i});return b}
function jfEdit(s,fromImg){JFS=JSON.parse(JSON.stringify(s||{}));if(!JFS.cols||!JFS.cols.length)JFS.cols=[{n:'No',w:.6},{n:'구분',w:1.2},{n:'업무내용',w:5},{n:'조치결과',w:3},{n:'비고',w:1.2}];
['labels','approval','foot'].forEach(k=>{if(!Array.isArray(JFS[k]))JFS[k]=k==='labels'&&!s.title?['일자','날씨','근무자','작성자']:k==='approval'&&!s.title?['담당','주임','소장']:k==='foot'&&!s.title?['특이사항']:[]});
JFS.title=JFS.title||'업무일지';JFS.rows=JFS.rows||15;JFS.fmt=JFS.fmt&&JFS.fmt.length?JFS.fmt:['sheet','xlsx'];jfEditDraw(fromImg)}
function jfEditDraw(fromImg){const s=JFS;let h='<b style="font-size:17px">✏️ 일지 양식 확인·고치기</b>'+(s.src?'<div class="mt">읽은 곳: '+E(s.src)+' — 틀린 칸은 고쳐 주세요</div>':'')+(fromImg||JFB?'<div class="bt"><button class="sm m" onclick="jfAiApp()">🤖 AI 앱으로 더 정확하게 읽기</button></div>':'');
h+='<div class="jf-ed"><label>제목</label><input id="jf-t" value="'+E(s.title)+'" oninput="JFS.title=this.value;jfPv()">';
h+='<label>머리 칸 <small>(쉼표로 나눠요 · 날짜·근무자·작성자·현장은 자동으로 채워져요)</small></label><input id="jf-l" value="'+E(s.labels.join(', '))+'" oninput="JFS.labels=jfList(this.value);jfPv()">';
h+='<label>결재칸 <small>(없으면 비워요)</small></label><input id="jf-a" value="'+E(s.approval.join(', '))+'" oninput="JFS.approval=jfList(this.value);jfPv()">';
h+='<label>표 열 <small>(No·업무내용·조치결과·구분·호실·진행·담당은 자동으로 채워져요)</small></label><div id="jf-cols">'+jfColsH()+'</div><button class="sm m" onclick="JFS.cols.push({n:\'새 칸\',w:1.2});jfColsR()">+ 열 추가</button>';
h+='<div style="display:flex;gap:8px;margin-top:8px"><div style="flex:1"><label>빈 줄 수</label><input type="number" min="3" max="40" value="'+(+s.rows||15)+'" oninput="JFS.rows=+this.value;jfPv()"></div><div style="flex:2"><label>표 아래 칸</label><input value="'+E(s.foot.join(', '))+'" oninput="JFS.foot=jfList(this.value);jfPv()"></div></div>';
h+='<label>매일 받을 형식</label><div class="jf-fm">'+JFFMT.map(x=>'<label><input type="checkbox" value="'+x[0]+'"'+(s.fmt.indexOf(x[0])>=0?' checked':'')+' onchange="jfFmt()"> '+x[1]+'</label>').join('')+'</div></div>';
h+='<div class="mt" style="margin-top:8px"><b>미리보기</b></div><div id="jf-pv">'+jfPrev(s)+'</div><div class="bt" style="margin-top:10px"><button class="g" onclick="jfSave()">💾 이 모양으로 양식 만들기</button></div>';
jfSheet(h)}
function jfList(v){return String(v||'').split(/[,，\n]/).map(x=>x.trim()).filter(Boolean)}
function jfColsH(){return JFS.cols.map((c,i)=>'<div class="jf-c"><input value="'+E(c.n)+'" oninput="JFS.cols['+i+'].n=this.value;jfPv()"><select onchange="JFS.cols['+i+'].w=+this.value;jfPv()">'+JFW.map((w,k)=>'<option value="'+w[0]+'"'+(k===jfWsel(+c.w||1)?' selected':'')+'>'+w[1]+'</option>').join('')+'</select><button class="sm m" onclick="jfMv('+i+')" aria-label="위로">↑</button><button class="sm r" onclick="JFS.cols.splice('+i+',1);jfColsR()" aria-label="빼기">✕</button></div>').join('')}
function jfColsR(){const b=$('jf-cols');if(b)b.innerHTML=jfColsH();jfPv()}
function jfMv(i){if(i<1)return;const a=JFS.cols;[a[i-1],a[i]]=[a[i],a[i-1]];jfColsR()}
function jfFmt(){JFS.fmt=[...document.querySelectorAll('.jf-fm input:checked')].map(x=>x.value);if(!JFS.fmt.length){JFS.fmt=['sheet'];toast('하나는 골라야 해요')}}
function jfPv(){const p=$('jf-pv');if(p)p.innerHTML=jfPrev(JFS)}
function jfPrev(s,small){const C=(s.cols||[]).filter(c=>c.n),sw=C.reduce((a,c)=>a+(+c.w||1),0)||1,L=s.labels||[],A=s.approval||[];
let h='<div class="jf-pv'+(small?' sm':'')+'"><div class="jf-top"><b>'+E(s.title||'업무일지')+'</b>'+(A.length?'<table class="jf-ap"><tr><td rowspan="2" class="h">결<br>재</td>'+A.map(a=>'<td class="h">'+E(a)+'</td>').join('')+'</tr><tr>'+A.map(()=>'<td class="sg"></td>').join('')+'</tr></table>':'')+'</div>';
if(L.length){h+='<table class="jf-lb">';for(let i=0;i<L.length;i+=2)h+='<tr><td class="h" style="width:17%">'+E(L[i])+'</td><td style="width:33%"'+(L[i+1]==null?' colspan="3"':'')+'></td>'+(L[i+1]!=null?'<td class="h" style="width:17%">'+E(L[i+1])+'</td><td style="width:33%"></td>':'')+'</tr>';h+='</table>'}
h+='<table class="jf-mt"><tr>'+C.map(c=>'<td class="h" style="width:'+Math.round(100*(+c.w||1)/sw)+'%">'+E(c.n)+'</td>').join('')+'</tr>';for(let i=0;i<(small?2:3);i++)h+='<tr>'+C.map(()=>'<td>&nbsp;</td>').join('')+'</tr>';h+='<tr><td colspan="'+C.length+'" class="mt" style="text-align:center">… 빈 줄 '+(+s.rows||15)+'줄</td></tr></table>';
(s.foot||[]).forEach(f=>h+='<table class="jf-lb"><tr><td class="h" style="width:22%">'+E(f)+'</td><td style="height:30px"></td></tr></table>');return h+'</div>'}
function jfSave(){const s=JFS;if(!String(s.title||'').trim()){toast('제목을 넣어 주세요');return}if(!s.cols.filter(c=>c.n.trim()).length){toast('표 열을 하나 이상 넣어 주세요');return}
toast('양식 파일을 만드는 중… (30초쯤)',60000);ajRun('jfSave',{spec:s},r=>{JF=Object.assign(JF||{},r);toast('우리 일지 양식을 만들었어요',4000);jfHome()})}
function jfToday(){jfDay(typeof AJD!=='undefined'&&AJD?AJD:'')}
function jfDay(d){toast('일지 파일 만드는 중… (형식이 많으면 1분쯤)',90000);ajRun('jfDay',{date:d||''},r=>{toast('다 됐어요',2000);jfShow(r)})}
function jfShow(r){jfSheet('<b style="font-size:17px">📄 '+E(r.title||'업무일지')+'</b><div class="mt" style="margin:4px 0 8px">'+((function(){try{return !!window.__CDP||!!(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)}catch(e){return false}})()?'원하는 형식을 눌러 열거나 내려받으세요.':'원하는 형식을 눌러 열거나 내려받으세요. 내 드라이브 › 업무일지 폴더에도 들어가 있어요.')+'</div><div class="jf-fs">'+jfLinks(r.files)+'</div><div class="bt" style="margin-top:10px"><button class="m" onclick="jfClose()">닫기</button></div>')}
{const _ad=typeof ajDoc==='function'?ajDoc:null;ajDoc=function(pdf){if(pdf||!JF||!JF.spec){if(_ad)return _ad(pdf);return}jfDay(typeof AJD!=='undefined'?AJD:'')}}
{const _jd=typeof jnDraw==='function'?jnDraw:null;if(_jd)jnDraw=function(){_jd.apply(this,arguments);try{const b=document.querySelector('button[onclick="ajDoc(true)"]');if(b&&!document.getElementById('jf-btn')){const p=b.parentNode;p.insertAdjacentHTML('afterend','<div class="bt" id="jf-btn"><button class="m" onclick="jfOpen()">📸 우리 일지 양식'+(JF&&JF.spec?' ✓':' 만들기')+'</button></div>')}}catch(e){}}}
setTimeout(()=>{try{ajRun('jfGet',{},r=>{JF=r})}catch(e){}},2500);
(function(){const st=document.createElement('style');st.textContent='.jf-ed label{display:block;margin:8px 0 3px;font-weight:700;font-size:14px}.jf-ed label small{font-weight:400;color:#6b7280}.jf-ed input{width:100%}.jf-c{display:flex;gap:4px;margin-bottom:4px}.jf-c input{flex:2;min-width:0}.jf-c select{flex:1;min-width:0;font-size:12.5px;padding-left:4px;padding-right:2px}.jf-c button{flex:0 0 38px;padding:0}.jf-fm{display:flex;flex-wrap:wrap;gap:6px 12px}.jf-fm label{display:flex;align-items:center;gap:4px;font-weight:400;margin:0}.jf-fm input{width:auto;min-height:0}.jf-pv{background:#fff;color:#111;border:1px solid #cbd5e1;border-radius:12px;padding:10px;font-size:12.5px;overflow-x:auto}.jf-pv.sm{font-size:12.5px}.jf-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:6px}.jf-top b{font-size:15px;align-self:center;flex:1;text-align:center}.jf-pv table{border-collapse:collapse;width:100%;margin-bottom:6px}.jf-pv td{border:1px solid #111;padding:3px 4px;height:20px}.jf-pv td.h{background:#e5e7eb;font-weight:700;text-align:center;white-space:nowrap}.jf-ap{width:auto!important;margin:0!important}.jf-ap td{min-width:38px}.jf-ap td.sg{height:30px}.jf-ch{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.jf-ch button{display:flex;flex-direction:column;align-items:center;padding:14px 6px;font-size:15px;background:#f0fdfa;color:#065f46;border:1px solid #99f6e4;border-radius:16px;min-height:0}.jf-ch button b{font-size:30px}.jf-ch button span{font-size:12.5px;color:#6b7280;font-weight:400}a.jf-f{display:inline-flex;align-items:center;justify-content:center;border-radius:12px;padding:8px 12px;color:#fff;background:#0f766e;text-decoration:none}body.easy .jf-ch{grid-template-columns:1fr}.jf-fs{display:flex;flex-wrap:wrap;gap:6px}.jf-f{min-height:44px;font-size:15px}body.easy .jf-ed label{font-size:17px}body.easy .jf-f{min-height:54px;font-size:17px}';document.head.appendChild(st)})();


let SUP=null,SUPC='오류';
function supSheet(h){(typeof phSheet==='function'?phSheet:mOpen)(h)}
function supClose(){try{phClose()}catch(e){}try{mClose()}catch(e){}}
function supOpen(){ajRun('supGet',{},r=>{SUP=r;supDraw()})}
function supDraw(){const r=SUP||{},w=r.web||'';let h='<b style="font-size:17px">💬 개발자에게 문의</b><div class="mt" style="margin:4px 44px 8px 0">오류·사용법·필요한 기능을 보내 주세요. 현장 자료(일지·민원·이름·연락처)는 가지 않아요.</div>';
if(!r.ready)h+='<div class="sup-w">아직 문의 창구가 연결되지 않은 버전이에요. 앱 업데이트 후 다시 써 주세요.</div>';
h+='<div class="sup-c">'+['오류','사용법','기능 요청','결제·구독','기타'].map(c=>'<button class="'+(c===SUPC?'on':'')+'" onclick="SUPC=\''+EJ(c)+'\';supDraw()">'+c+'</button>').join('')+'</div>';
h+='<textarea id="sup-t" placeholder="무엇이 어떻게 안 되는지, 어느 화면에서인지 적어 주세요. 이름·전화번호 같은 개인정보는 적지 마세요." style="width:100%;min-height:120px">'+E(window._supT||'')+'</textarea>';
h+='<input id="sup-r" placeholder="답장 받을 곳 (선택) — 메일 또는 카톡 아이디" style="width:100%;margin-top:6px"><label class="sup-k"><input type="checkbox" id="sup-i" checked> 앱 상태 같이 보내기 (버전·점검 결과 — 원인 찾기가 빨라요)</label>';
h+='<div class="bt"><button onclick="supSend()" '+(r.ready?'':'disabled')+'>보내기</button></div>';
if(r.admin)h+='<div class="sup-k" style="margin-top:10px"><label><input type="checkbox" '+(r.on?'checked':'')+' onchange="ajRun(\'supSet\',{on:this.checked},x=>{SUP=Object.assign(SUP,x);toast(x.on?\'오류 자동 보고를 켰어요\':\'오류 자동 보고를 껐어요\')})"> 오류·상태 자동 보고 (개발자가 먼저 알고 연락해요 · 숫자·연락처는 지우고 보냄)</label></div>';
if((r.hist||[]).length)h+='<div class="mt" style="margin-top:8px"><b>보낸 문의</b>'+r.hist.map(x=>'<div>'+E(x.at)+' · '+E(x.cat)+' · '+E(x.t).slice(0,40)+'</div>').join('')+'</div>';
h+='<div class="mt" style="margin-top:10px">'+(w?'<a href="'+E(w)+'?p=privacy" target="_blank">개인정보처리방침</a> · <a href="'+E(w)+'?p=terms" target="_blank">이용약관</a> · <a href="'+E(w)+'?p=oss" target="_blank">오픈소스 고지</a> · ':'')+'현장 번호 '+E(r.uid||'')+'</div>';
supSheet(h)}
function supSend(){const t=($('sup-t')||{}).value||'';window._supT=t;if(t.trim().length<5){toast('조금 더 자세히 적어 주세요');return}
toast('보내는 중…',20000);ajRun('supSend',{cat:SUPC,text:t,reply:($('sup-r')||{}).value||'',withInfo:!!($('sup-i')||{}).checked},x=>{window._supT='';toast('보냈어요. 확인하고 답드릴게요',4000);supOpen()})}
document.addEventListener('DOMContentLoaded',()=>{try{const hb=document.getElementById('help-box');if(hb&&!document.getElementById('sup-hb')){hb.insertAdjacentHTML('beforebegin','<div class="bt" id="sup-hb" style="margin:0 2px 8px"><button onclick="supOpen()">💬 개발자에게 문의 · 오류 신고</button></div>')}
const c=document.getElementById('p-ctl');if(c&&!document.getElementById('sup-cc')){const d=document.createElement('div');d.className='card';d.id='sup-cc';d.innerHTML='<b>💬 개발자에게 문의</b><div class="mt">오류·사용법·기능 요청. 오류 자동 보고 설정·약관도 여기 있어요.</div><div class="bt"><button class="sm" onclick="supOpen()">문의하기</button></div>';const u=document.getElementById('uni-start');const anchor=u&&u.parentNode===c?u:(u&&u.closest('.card'));if(anchor&&anchor.parentNode===c)c.insertBefore(d,anchor.nextSibling);else c.appendChild(d)}}catch(e){}});
(function(){const st=document.createElement('style');st.textContent='.sup-c{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.sup-c button{background:#f1f5f9;color:#334155;border:1px solid #cbd5e1;border-radius:999px;padding:6px 12px;min-height:0;font-size:14px}.sup-c button.on{background:#0f766e;color:#fff;border-color:#0f766e}.sup-k{display:block;font-size:12.5px;color:#475569;margin-top:6px}.sup-k input{width:auto;min-height:0;vertical-align:middle}.sup-w{background:#fef3c7;border-radius:12px;padding:8px;margin-bottom:6px;font-size:14px}body.easy .sup-c button{font-size:17px;padding:10px 14px}';document.head.appendChild(st)})();

function iosIs(){const u=navigator.userAgent||'';return /iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&'ontouchend' in document)}

function iosBPos(b){try{if(!b.isConnected)return;let top=innerHeight;[].forEach.call(document.body.querySelectorAll('*'),x=>{if(x===b||b.contains(x))return;const cs=getComputedStyle(x);if(cs.position!=='fixed'&&cs.position!=='sticky')return;if(cs.display==='none'||cs.visibility==='hidden')return;const r=x.getBoundingClientRect();if(r.height<20||r.width<innerWidth*.5||r.top<innerHeight*.6||r.top>=innerHeight)return;top=Math.min(top,r.top)});b.style.bottom=Math.max(8,innerHeight-top+8)+'px'}catch(e){}}
function iosGuide(){document.querySelectorAll('.ios-b').forEach(x=>x.remove());const s=typeof phSheet==='function'?phSheet:mOpen;s('<b style="font-size:17px">아이폰에서 앱처럼 쓰기</b><div class="mt" style="margin:4px 44px 10px 0">아이폰용 앱 대신, 이 화면을 홈 화면에 붙여 두면 아이콘을 눌러 바로 열려요.</div><ol class="ios-ol"><li><b>사파리</b>로 이 주소를 열어요 (카톡·네이버 앱 안이면 오른쪽 아래 ⋯ → <b>Safari로 열기</b>)</li><li>아래 가운데 <b>공유 버튼</b> <span class="ios-i">⬆︎</span> 을 눌러요</li><li><b>홈 화면에 추가</b> → 오른쪽 위 <b>추가</b></li><li>홈 화면의 아이콘으로 열면 끝. 주소가 열쇠라서 다른 사람에게 보내지 마세요</li></ol><div class="mt">알림: 아이폰은 앱 알림 대신 메일·캘린더 알림을 켜 두세요 (⚙️ 설정 → 알림메일, 공용 캘린더 초대 수락).</div><div class="bt"><button class="m" onclick="try{phClose()}catch(e){}try{mClose()}catch(e){}">알겠어요</button></div>')}
document.addEventListener('DOMContentLoaded',()=>{try{if(!iosIs()||window.FacAndroid)return;const st=document.createElement('style');st.textContent='.ios-b{position:fixed;left:8px;right:8px;bottom:calc(70px + env(safe-area-inset-bottom));z-index:4;background:#111827;color:#fff;border-radius:16px;padding:10px 12px;display:flex;gap:8px;align-items:center;box-shadow:0 4px 16px rgba(0,0,0,.3);font-size:14px}.ios-b span{flex:1}.ios-b button{min-height:36px;padding:0 10px;font-size:14px}.ios-ol{margin:0 0 8px 18px;padding:0}.ios-ol li{margin:6px 0;line-height:1.5}.ios-i{display:inline-block;border:1px solid #94a3b8;border-radius:6px;padding:0 5px}input,textarea,select{font-size:15px}';document.head.appendChild(st);
let n=0;try{n=+localStorage.getItem('ios_b')||0}catch(e){}if(n>=1||navigator.standalone||localStorage.getItem('sl:iosb'))return;try{localStorage.setItem('ios_b',n+1)}catch(e){}
setTimeout(()=>{const b=document.createElement('div');b.className='ios-b';b.innerHTML='<span>홈 화면에 추가하면 앱처럼 열려요</span><button onclick="iosGuide()">방법</button><button class="m" onclick="this.parentNode.remove();try{localStorage.setItem(\'ios_b\',9)}catch(e){}" aria-label="안내 닫기">닫기</button>';document.body.appendChild(b);iosBPos(b);addEventListener('resize',function(){iosBPos(b)})},4000)}catch(e){}});

let LLM=null;
{const _pv=typeof aiPv==='function'?aiPv:null;if(_pv)aiPv=function(keep){_pv(keep);llmPanel()}}
function llmPanel(){const sel=$('ai-p');if(!sel)return;const loc=sel.value==='local',k=$('ai-k'),u=$('ai-k-url');
[k,k&&k.previousElementSibling,u].forEach(e=>{if(e)e.style.display=loc?'none':''});sel.parentNode.querySelectorAll('.mt').forEach(e=>{if(/API 키를 넣어요|보낼 때 전화/.test(e.textContent))e.style.display=loc?'none':''});
let box=$('ai-loc');if(!box){box=document.createElement('div');box.id='ai-loc';sel.parentNode.insertBefore(box,(u||sel).nextSibling)}
if(!loc){box.innerHTML=LLM&&LLM.localOnly?'<div class="llm-w">이 현장은 [AI 회사 밖 금지]가 켜져 있어서 클라우드 AI는 막혀요.</div>':'';return}
box.innerHTML='<div class="llm-b">불러오는 중…</div>';run('appApi',['llmInfo',{}],r=>{LLM=r;llmDraw()})}
function llmDraw(){const r=LLM,box=$('ai-loc');if(!box||!r)return;
box.innerHTML='<div class="llm-b"><b>🖥 회사 컴퓨터 AI</b><div class="mt">일지·민원 내용이 <b>회사 밖으로 나가지 않아요</b>. 소장·본사 컴퓨터, 회사 서버, NAS 중 하나에 AI를 깔고 시설ERP 연결기를 켜 두면, 이 앱의 AI 질문·일지 양식 읽기를 그 기기가 처리해요 (답은 그래픽카드 있으면 몇 초, 일반 사무용 PC는 20초~1분).</div>'+
'<ol><li>그 기기에 <b>올라마(Ollama)</b> 설치 → 명령창에서 <code>ollama pull '+E(r.model)+'</code> (사진 읽기까지: <code>ollama pull qwen2.5vl:7b</code>)</li><li>시설ERP 연결기 config.json에 아래 두 줄 추가 후 <code>loop</code>로 켜 두기</li></ol>'+
'<div class="llm-c">"agentKey": "'+E(r.key)+'",<br>"llm": { "url": "http://127.0.0.1:11434", "model": "'+E(r.model)+'", "visionModel": "qwen2.5vl:7b" }</div>'+
'<div class="bt"><button class="sm m" onclick="llmCopy()">복사</button><button class="sm r" onclick="(async()=>{if((await uiC(\'연결기 열쇠를 새로 만들까요? 예전 열쇠를 쓰는 연결기는 바로 끊겨요\')))run(\'appApi\',[\'llmKeyNew\',{}],x=>{LLM=x;llmDraw();toast(\'새 열쇠를 만들었어요. 연결기 설정을 바꿔 주세요\',5000)})})()">열쇠 새로 만들기</button></div>'+
'<div class="mt">연결기 마지막 확인: <b>'+(r.seen||'아직 없음')+'</b> · 권장: 메모리 16GB 이상. 느린 PC는 모델을 qwen2.5:3b로 (빠르지만 덜 정확)</div>'+
'<label class="llm-k"><input type="checkbox" '+(r.localOnly?'checked':'')+' onchange="run(\'appApi\',[\'llmSet\',{localOnly:this.checked}],x=>{LLM=x;toast(x.localOnly?\'클라우드 AI를 막았어요 — AI는 회사 컴퓨터에서만\':\'클라우드 AI 금지를 풀었어요\',4000)})"> <b>AI 회사 밖 금지</b> — ChatGPT·Claude·Gemini로 아무것도 안 보냄 (기업·대단지 보안)</label></div>'}
function llmCopy(){const t='"agentKey": "'+LLM.key+'",\n"llm": { "url": "http://127.0.0.1:11434", "model": "'+LLM.model+'", "visionModel": "qwen2.5vl:7b" }';try{navigator.clipboard.writeText(t).then(()=>toast('복사했어요'),()=>uiCopy('복사',t))}catch(e){uiCopy('복사',t)}}
(function(){const st=document.createElement('style');st.textContent='.llm-b{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:10px;margin:8px 0;font-size:14px;color:#111}.llm-b ol{margin:6px 0 6px 18px;padding:0}.llm-b li{margin:4px 0}.llm-b code{background:#e2e8f0;border-radius:4px;padding:0 4px;font-size:12.5px}.llm-c{background:#0f172a;color:#e2e8f0;border-radius:8px;padding:8px;font:12px/1.5 monospace;word-break:break-all;margin:6px 0}.llm-k{display:block;margin-top:8px;font-size:12.5px}.llm-k input{width:auto;min-height:0;vertical-align:middle}.llm-w{background:#fef3c7;border-radius:12px;padding:8px;font-size:12.5px;margin:6px 0}';document.head.appendChild(st)})();
function plLoc(){var a=arguments,t=this;return __lz("plans",function(){return window["plLoc"].apply(t,a)})}
function plCheap(){var a=arguments,t=this;return __lz("plans",function(){return window["plCheap"].apply(t,a)})}
function plNote(){var a=arguments,t=this;return __lz("plans",function(){return window["plNote"].apply(t,a)})}
function plSw(){var a=arguments,t=this;return __lz("plans",function(){return window["plSw"].apply(t,a)})}
function plIsWeb(){var a=arguments,t=this;return __lz("plans",function(){return window["plIsWeb"].apply(t,a)})}
function plMine(){var a=arguments,t=this;return __lz("plans",function(){return window["plMine"].apply(t,a)})}
function plCss(){var a=arguments,t=this;return __lz("plans",function(){return window["plCss"].apply(t,a)})}
function plE(){var a=arguments,t=this;return __lz("plans",function(){return window["plE"].apply(t,a)})}
function planOpen(){var a=arguments,t=this;return __lz("plans",function(){return window["planOpen"].apply(t,a)})}
function planClose(){var a=arguments,t=this;return __lz("plans",function(){return window["planClose"].apply(t,a)})}
function planTab(){var a=arguments,t=this;return __lz("plans",function(){return window["planTab"].apply(t,a)})}
function plDraw(){var a=arguments,t=this;return __lz("plans",function(){return window["plDraw"].apply(t,a)})}
function plEnt(){var a=arguments,t=this;return __lz("plans",function(){return window["plEnt"].apply(t,a)})}
function plBtn(n){n=n||0;const box=document.querySelector('#ph-ov .ph-bx')||(document.getElementById('modal')&&document.getElementById('modal').style.display!=='none'?document.getElementById('mbox'):null);
 if(box&&/💎 구독/.test(box.textContent||'')){if(!box.querySelector('.pl-open')){const t=[...box.querySelectorAll('b')].find(x=>/💎 구독/.test(x.textContent));(t||box).insertAdjacentHTML(t?'afterend':'afterbegin','<button class="pl-open" onclick="try{phClose()}catch(e){}try{mClose()}catch(e){}planOpen()" style="display:block;width:100%;border:0;border-radius:12px;background:#E6F2F0;color:#134E4A;font-weight:700;font-size:14px;padding:10px;margin:8px 0">📘 개인용 · 팀용 · 단지용 · 기업용 버전 안내 보기</button>')}return}
 if(n<30)setTimeout(()=>plBtn(n+1),100)}
{const _po=typeof payOpen==='function'?payOpen:null;if(_po)payOpen=function(){const r=_po.apply(this,arguments);plBtn();return r}}
{const _pd=typeof payDraw==='function'?payDraw:null;if(_pd)payDraw=function(){const r=_pd.apply(this,arguments);plBtn();return r}}
try{if(typeof FV==='object'&&FV)FV.plans=['📘','버전 안내',()=>planOpen()]}catch(e){}
{const _ah=typeof aHelp==='function'?aHelp:null;if(_ah)aHelp=function(o){const r=_ah.apply(this,arguments);const box=document.getElementById('mbox');if(box&&!box.querySelector('.pl-open'))box.insertAdjacentHTML('beforeend','<button class="pl-open" onclick="try{mClose()}catch(e){}planOpen()" style="display:block;width:100%;border:0;border-radius:12px;background:#E6F2F0;color:#134E4A;font-weight:700;font-size:14px;padding:10px;margin-top:10px">📘 시설ERP 버전 안내 (개인용·팀용·단지용·기업용)</button>');return r}}
(function () {
  if (window.uiSafe) return;
  const ALL = new Set(), SY = [];
  const SYR = /(?:[⌀-⏿①-⓿■-➿⬀-⯿☀-⛿㊗㊙←-⇿⟵-⟿]|[\uD83C-\uD83E][\uDC00-\uDFFF])/;
  function add(s) {
    s = s.trim(); if (s.length < 2 || s.length > 4000 || ALL.has(s)) return;
    ALL.add(s); if (ALL.size > 9000) { const it = ALL.values(); for (let i = 0; i < 1500; i++) ALL.delete(it.next().value); }
    if (SYR.test(s)) { SY.push(s); if (SY.length > 3000) SY.splice(0, 500); }
  }
  function walk(v, d, sys) {
    if (v == null || d > 9) return;
    if (typeof v === 'string') { if (!sys) add(v); return; }
    if (Array.isArray(v)) { for (let i = 0; i < v.length && i < 6000; i++) walk(v[i], d + 1, sys); return; }
    if (typeof v === 'object') { const s2 = sys || v.who === '알림'; for (const k in v) if (k !== 'plans' && k !== 'help') walk(v[k], d + 1, s2); }
  }
  window.uiUsrTake = v => { try { walk(v, 0, false); } catch (e) {} };
  try { if (typeof ME !== 'undefined' && ME) walk(ME, 0, false); } catch (e) {}
  try { if (typeof SITE !== 'undefined') walk(SITE, 0, false); } catch (e) {}
  window.uiSafe = (t, fn, pool) => {
    if (!t) return t; const tt = t.trim(); if (ALL.has(tt)) return t;
    const list = pool === 'all' ? ALL : SY, rg = [];
    list.forEach(u => { if (pool === 'all' && u.length < 5) return; let i = t.indexOf(u); while (i >= 0) { rg.push([i, i + u.length]); i = t.indexOf(u, i + u.length); } });
    if (!rg.length) return fn(t);
    rg.sort((a, b) => a[0] - b[0]); let out = '', at = 0;
    rg.forEach(r => { if (r[1] <= at) return; const st = Math.max(r[0], at); if (st > at) out += fn(t.slice(at, st)); out += t.slice(st, r[1]); at = r[1]; });
    if (at < t.length) out += fn(t.slice(at));
    return out;
  };
})();
(function () {
  if (window.__UI2) return; window.__UI2 = 1;
  const LS = (() => { try { const k = '__t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; } catch (e) { return null; } })();
  const mem = {}; const get = k => { try { return LS ? LS.getItem(k) : mem[k]; } catch (e) { return mem[k]; } }, set = (k, v) => { try { LS ? LS.setItem(k, v) : (mem[k] = v); } catch (e) { mem[k] = v; } };
  const css = ':root{--s1:4px;--s2:8px;--s3:12px;--s4:16px;--s6:24px;--r-in:12px;--r-card:16px;--r-sheet:20px;--fs-cap:13px;--fs-body:15px;--fs-em:16px;--fs-sec:18px;--fs-title:22px;--touch:44px;--c-pri:#0F766E;--c-pri-press:#115E59;--c-pri-soft:rgba(15,118,110,.08);--c-pri-weak:#CCFBF1;--c-on-pri:#FFFFFF;--c-pri-tx:#0F766E;--c-pri-strong:#0B5D57;--c-sub:#334155;--c-danger:#B91C1C;--c-danger-bg:#FEF2F2;--c-warn:#B45309;--c-warn-bg:#FFFBEB;--c-ok:#166534;--c-ok-bg:#F0FDF4;--g-900:#111827;--g-700:#374151;--g-500:#535D6B;--g-300:#D1D5DB;--g-200:#E5E7EB;--g-100:#F3F4F6;--g-50:#F5F6F8;--danger:var(--c-danger);--warn:var(--c-warn)}' + '@media (prefers-color-scheme:dark){:root{--c-pri-soft:rgba(45,212,191,.12);--c-pri-weak:#134E4A;--c-pri-tx:#5EEAD4;--c-pri-strong:#5EEAD4;--c-sub:#CBD5E1;--c-danger:#FCA5A5;--c-danger-bg:rgba(248,113,113,.12);--c-warn:#FCD34D;--c-warn-bg:rgba(251,191,36,.12);--c-ok:#86EFAC;--c-ok-bg:rgba(74,222,128,.12);--g-900:#E5E7EB;--g-700:#D1D5DB;--g-500:#9CA3AF;--g-300:#3B4556;--g-200:#2A3344;--g-100:#1F2937;--g-50:#0B0F17}}' + ':root{--b:var(--c-pri);--b1:#0E3B38;--b2:var(--c-pri);--sub:var(--mu,#64748B);--line:var(--ln,#E2E8F0)}' + ':root{--soft:var(--c-pri-soft)}.tag{color:var(--c-pri-strong)!important;font-size:var(--fs-cap)!important;border-radius:6px!important}.paid-h{color:var(--c-pri-tx)!important}.fv.paid{background:var(--card,#fff)!important;border-color:var(--ln)!important}.nt{color:var(--c-pri-tx)!important}.seg button.on{background:var(--c-pri-soft)!important;color:var(--c-pri-strong)!important;border:1px solid var(--c-pri)!important}header .hd b,header .ti b{font-size:var(--fs-sec)!important;font-weight:700!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}header .hd small,header .ti small{font-size:var(--fs-cap)!important}' + 'body{-webkit-font-smoothing:antialiased}' + 'nav{border-top:1px solid var(--line)!important;box-shadow:0 -2px 10px rgba(15,23,42,.05)!important}' + 'nav a.on, nav a.on b{color:var(--b2)!important}' + '.fvg{gap:8px!important}' + '.fvg .fv,#afv.qa button{border:1px solid var(--line)!important;box-shadow:none!important;border-radius:16px!important;background:var(--card,#fff)!important}' + '.fvg .fv span,#afv.qa button span{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;max-width:100%!important;display:block!important;font-size:var(--fs-cap)!important;color:var(--tx,#334155)!important;opacity:.85}' + '.fvg .fv b,#afv.qa button b{font-size:21px!important}' + '.ui2-hide{display:none!important}' + '@media (prefers-color-scheme: light){:root{--bg:var(--g-50);--ln:var(--g-200);--mu:var(--g-500);--tx:var(--g-900)}}' + 'body{background:var(--bg)!important;color:var(--tx)}' + 'header{background:var(--card)!important;color:var(--tx)!important;border-bottom:1px solid var(--ln)!important;box-shadow:none!important}' + 'header small{color:var(--mu)!important;opacity:1!important}' + 'header .ib,.ib{background:var(--bg)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;border-radius:12px!important;min-width:44px!important;min-height:44px!important}' + 'header .ib span{color:var(--tx)!important}' + '.tabs a{color:var(--mu)!important;font-weight:600!important;border-bottom:2px solid transparent!important;white-space:nowrap;letter-spacing:-.3px}' + '.tabs a.on{color:var(--c-pri-tx)!important;border-bottom-color:var(--c-pri)!important;font-weight:700!important}' + 'h2{font-size:var(--fs-sec)!important;font-weight:700!important;color:var(--tx)!important;letter-spacing:-.2px;margin:18px 2px 8px!important}' + '.mt{color:var(--mu)!important;font-size:var(--fs-cap)}' + '.card{background:var(--card)!important;border:1px solid var(--ln)!important;border-radius:16px!important;box-shadow:none!important;padding:16px!important}' + '.it{background:var(--card)!important;border:1px solid var(--ln)!important;border-radius:16px!important;position:relative;padding:14px 16px!important;min-height:56px;box-shadow:none!important}.it.r,.it.y,.it.g,.it.x{padding-left:30px!important}' + '.it.r::before,.it.y::before,.it.g::before,.it.x::before{content:"";position:absolute;left:14px;top:21px;width:8px;height:8px;border-radius:4px;background:var(--c-pri)}' + '.it.y::before{background:#D97706}.it.r::before{background:#DC2626}.it.g::before{background:#16A34A}.it.x::before{background:var(--g-300)}' + '.it.g,.it.x{opacity:1!important}.it.x{color:var(--mu)}' + 'button{border-radius:12px!important;font-weight:600;letter-spacing:-.1px}' + 'button.b,button.pri{background-color:var(--c-pri)}' + 'button.r{background:var(--card)!important;color:var(--c-danger)!important;border:1px solid var(--g-300)!important}' + 'button.sm{border-radius:12px!important;font-size:var(--fs-cap)!important}' + 'input,select,textarea{border-radius:12px!important;border:1px solid var(--ln)!important;background:var(--card)!important}' + 'input:focus,select:focus,textarea:focus{outline:none!important;border-color:var(--c-pri)!important;box-shadow:0 0 0 3px rgba(15,118,110,.15)!important}' + '.st{background:rgba(15,118,110,.12)!important;color:var(--c-pri-tx)!important;font-weight:700;padding:2px 8px!important;border-radius:6px!important}' + '.st.처리중{background:rgba(217,119,6,.14)!important;color:var(--c-warn)!important}.st.완료{background:rgba(22,163,74,.13)!important;color:var(--c-ok)!important}.st.접수{background:rgba(71,85,105,.12)!important;color:var(--g-700)!important}.st.보류,.st.직원,.st.추방{background:rgba(107,114,128,.14)!important;color:var(--g-700)!important}.st.소유자,.st.관리자{background:rgba(107,114,128,.14)!important;color:var(--g-700)!important}' + '.chip2{border:1px solid var(--ln)!important;border-radius:999px!important;padding:5px 14px!important;min-height:44px!important;font-size:var(--fs-cap)!important;background:var(--card);color:var(--tx)}' +
    '.chip2{display:inline-flex!important;align-items:center!important;justify-content:center;vertical-align:middle;box-sizing:border-box}body.desk #rooms .chip2{justify-content:flex-start!important}' +
    '#fs-ov > div > .x-btn ~ div:first-of-type > button[onclick="fsClose()"]{display:none!important}' +
    '.ph-bx > .x-btn,#fs-ov > div > .x-btn{position:relative!important;float:right;top:auto!important;right:auto!important;margin:-6px -4px 6px 10px}' + '.chip2.on{background:var(--tx)!important;color:var(--card)!important;border-color:var(--tx)!important}' + '.ov{background:rgba(15,23,42,.45)!important}' + '.ov .box,.ph-bx{background:var(--card)!important;color:var(--tx)!important}' + '.ph-bx{border-radius:20px 20px 0 0!important}' + '.ph-ov{background:rgba(15,23,42,.45)!important}' + '.x-btn,.mx,button[aria-label="닫기"]{background:var(--bg)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;border-radius:50%!important;width:36px!important;height:36px!important;min-height:0!important;padding:0!important}' + '.ov .box{border-radius:20px 20px 0 0!important;padding-top:22px!important;position:relative}' + '.ov .box::before{content:"";position:absolute;top:8px;left:50%;width:36px;height:4px;margin-left:-18px;border-radius:2px;background:var(--ln)}' + '#comp .cam,#comp .ui2-plus>button{background:var(--card)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;border-radius:50%!important;width:44px;height:44px;min-height:44px;padding:0!important;display:flex;align-items:center;justify-content:center}' + '#comp textarea{background:var(--bg)!important;border-radius:20px!important}' + '#comp{background:var(--card)!important;border-top:1px solid var(--ln)!important}' + '.vw button,#ui-row .uib{background:var(--card)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;border-radius:999px!important;box-shadow:none!important;font-weight:600;min-height:36px;padding:6px 14px!important}' + '.vw button.on,#ui-row .uib.on{background:var(--c-pri-soft)!important;color:var(--c-pri-strong)!important;border-color:var(--c-pri)!important}' + '.vw{gap:6px}' + '.ui-st button{background:var(--card)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;box-shadow:none!important;border-radius:12px!important}' + '.ui-st button b{color:var(--tx)!important}' + '.ui-st button.hot b{color:var(--c-warn)!important}' + '.ui-st button span{color:var(--mu,#6B7280)!important}' + '.it .bt button:not(.r){background:var(--card)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;box-shadow:none!important;min-height:36px!important;font-size:var(--fs-cap)!important;font-weight:600!important}' + '#backbar{gap:0!important;padding:6px 8px 0!important}' + '#backbar button.m{display:none!important}' + '#backbar button{background:transparent!important;color:var(--mu,#6B7280)!important;border:0!important;box-shadow:none!important;min-height:32px!important;padding:4px 8px!important;font-size:var(--fs-body)!important;font-weight:600!important}' + '#backbar button::before{content:"\\2039";font-size:17px;margin-right:4px;line-height:1}' + '#p-offi a,.ph-bx a,.it a{color:var(--c-pri-tx)!important;text-decoration:none!important;font-weight:600}' + '#p-offi span[style*="--r"]{color:#9CA3AF!important;font-weight:500!important}' + '#p-help .it .mt{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' + '.ph-bx > .mt{line-height:1.55}' + '#toast{border-radius:12px!important;font-size:var(--fs-body)!important;box-shadow:0 8px 24px rgba(15,23,42,.25)!important}' + '.bub{border:1px solid var(--ln);border-radius:4px 14px 14px 14px!important;line-height:1.5}' + '.msg.me .bub{background:var(--c-pri)!important;color:#fff!important;border-color:var(--c-pri);border-radius:16px 4px 14px 14px!important}' + '.empty{color:var(--mu)!important;font-size:var(--fs-cap)}' + '.tip-card{background:var(--card)!important;border:1px solid var(--ln)!important}' + '#ui-strip .ui-hd .mt{display:none}' + '#ui-strip .ui-st{display:flex!important;flex-direction:column;gap:0!important;background:var(--card);border:1px solid var(--ln);border-radius:16px;padding:2px 14px;margin:8px 0 12px}' + '#ui-strip .ui-st button{flex-direction:row-reverse!important;justify-content:space-between!important;align-items:center!important;background:transparent!important;border:0!important;border-top:1px solid var(--ln)!important;border-radius:0!important;padding:13px 0!important;min-height:0!important;box-shadow:none!important;text-align:left!important}' + '#ui-strip .ui-st button.ui2-first{border-top:0!important}' + '#ui-strip .ui-st button b{font-size:15px!important;color:var(--c-pri-tx)!important;font-weight:700}' + '#ui-strip .ui-st button.hot b{color:var(--c-warn)!important}' + '#ui-strip .ui-st button span{font-size:var(--fs-body)!important;color:var(--tx)!important;opacity:1!important;font-weight:500}' + '#ui-strip .ui-st button.hot{border-left:0!important}' + '.ui2-more{display:block;width:100%;margin:6px 0 2px;padding:10px;min-height:44px;border:0;border-radius:12px;background:transparent;color:var(--c-pri-tx);font-size:var(--fs-body);font-weight:600}' + '.ui2-sort{display:block;text-align:right;font-size:var(--fs-cap);color:var(--c-pri-tx);font-weight:600;margin:0 2px 4px;min-height:44px;background:none;border:0;width:100%}' + '.ui2-calm{padding:12px 16px;border-radius:12px;background:var(--c-ok-bg);color:var(--c-ok);font-size:var(--fs-cap);margin:6px 0}' + '#p-home > .bt{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}' + '#p-home > .bt button{min-height:52px;white-space:normal;line-height:1.25}' + '.ui2-small{min-height:34px!important;padding:6px 10px!important;font-size:var(--fs-cap)!important;flex:0 0 auto!important}' + '.ui2-tip{display:inline-flex;align-items:center;min-height:44px;margin:0;font-size:var(--fs-cap);color:var(--c-pri-tx);font-weight:600;background:none;border:0;padding:0 2px}' + '#comp .ui2-pop button{display:flex;align-items:center;gap:6px;padding:8px 12px;border-radius:12px;background:var(--bg,#F5F6F8);color:var(--tx,#111827);font-size:var(--fs-body);white-space:nowrap}' + '.ui-grp{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;background:rgba(100,116,139,.12);border-radius:12px;padding:4px;margin:0 0 10px}' + '.ui-grp button{min-height:44px!important;border:0!important;border-radius:9px!important;background:transparent!important;font-size:var(--fs-cap)!important;font-weight:500;color:var(--tx,#374151)!important;box-shadow:none!important;padding:0 2px!important}' + '.ui-grp button.on{background:var(--card,#fff)!important;color:var(--c-pri-tx)!important;font-weight:700!important;box-shadow:0 1px 2px rgba(0,0,0,.08)!important}' + '.ui2-viewbtn{border:1px solid var(--g-300);background:var(--card,#fff);border-radius:999px;padding:6px 14px;font-size:var(--fs-cap);color:var(--tx,#111827);margin:0 0 8px;min-height:44px}' + '.uni-st button,.chips .chip{border:1px solid var(--line)!important;box-shadow:none!important}' + '.ui-st button span,.uni-st button span{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-size:var(--fs-cap)!important}' + '@media (prefers-color-scheme:dark){.atip,.atip b,.atip .mt{color:#713f12!important}}' + '#backbar{gap:6px!important;justify-content:flex-start!important}' + '#backbar button{min-height:36px!important;padding:6px 14px!important;font-size:var(--fs-body)!important;flex:0 0 auto!important;width:auto!important;border-radius:999px!important}' + '.ui2-icb{display:flex!important;align-items:center;justify-content:center;width:42px;height:42px;margin:0 auto 6px;border-radius:12px;background:var(--c-pri-soft);color:var(--c-pri-tx);font-size:0!important}' + '.ui2-ic{display:block}' + 'nav a b{display:flex;justify-content:center;color:inherit}' + 'nav a{color:var(--mu,#64748B)!important}' + '.fvg .fv,#afv.qa button{padding:12px 4px 10px!important;min-height:92px}' + '.fvg .fv span,#afv.qa button span{font-weight:600!important;letter-spacing:-.2px}' + 'button.m{background:var(--card,#fff)!important;color:var(--tx,#1F2937)!important;border:1px solid var(--line)!important;box-shadow:none!important}' + 'header .tabs a{font-weight:600;letter-spacing:-.2px}' + 'body,button,input,textarea,select{font-family:SisulSans,Pretendard,"Pretendard Variable",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif!important}' + '#toast{bottom:calc(76px + env(safe-area-inset-bottom))!important;background:#111827!important;color:#fff!important;font-size:var(--fs-body)!important}' + '.ui2-plus{position:relative}' + '.ui2-pop{position:absolute;bottom:52px;left:0;background:var(--card,#fff);flex-direction:column;border:1px solid var(--line);border-radius:16px;box-shadow:0 8px 24px rgba(15,23,42,.15);padding:6px;display:flex;gap:6px;z-index:50}';
  try { if (window.__SL) { const fs = document.createElement('style'); fs.textContent = '@font-face{font-family:SisulSans;src:url(sisulsans.woff2) format("woff2");font-weight:400 700;font-display:swap}'; (document.head || document.documentElement).appendChild(fs); } } catch (e) {}
  const st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  const css2 = 'body{font-size:var(--fs-body)}' +
    'input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]),select,textarea{border-radius:var(--r-in)!important;min-height:48px;font-size:var(--fs-em)!important;box-sizing:border-box}' +
    'button.b:not(.sm):not(.ui2-small),button.pri:not(.sm):not(.ui2-small){min-height:48px!important;font-size:var(--fs-em)}' +
    'button{border-radius:var(--r-in)!important;font-weight:600}button:not(.x-btn):not(.mx):not(.chip2):not([aria-label="닫기"]):not(.ui3-x):not(.ui2-tip){min-height:var(--touch)!important}' +
    '.sm{font-size:var(--fs-body)!important}.card,.it{border-radius:var(--r-card)!important}' +
    '.ph-bx,#mbox.box,#fs-ov > div{border-radius:var(--r-sheet) var(--r-sheet) 0 0!important}' +
    '.ph-bx > b:first-of-type,#mbox > b:first-of-type,#fs-ov h3,.j2-top b{font-size:var(--fs-sec)!important;font-weight:700!important;line-height:1.35}' +
    'h2{font-size:var(--fs-sec)!important}.mt,.hint,.desc{font-size:var(--fs-cap)!important}' +
    '[style*="font-weight:700"],[style*="font-weight:700"]{font-weight:700!important}' +
    '[style*="font-size:17px"],[style*="font-size:21px"]{font-size:var(--fs-title)!important}[style*="font-size:17px"],[style*="font-size:17px"]{font-size:var(--fs-sec)!important}[style*="font-size:15px"]{font-size:var(--fs-em)!important}[style*="font-size:15px"]{font-size:var(--fs-em)!important}[style*="font-size:12.5px"],[style*="font-size:14px"],[style*="font-size:14px"]{font-size:var(--fs-body)!important}[style*="font-size:9.5px"],[style*="font-size:10px"],[style*="font-size:10.5px"],[style*="font-size:12.5px"],[style*="font-size:12.5px"],[style*="font-size:12.5px"],[style*="font-size:12.5px"]{font-size:var(--fs-cap)!important}' +
    '.ui2-ol,button.g,button.y,button.m,.pl-open{background:var(--card,#fff)!important;color:var(--g-900)!important;border:1px solid var(--g-300)!important;box-shadow:none!important}' +
    'button.r{background:var(--card,#fff)!important;color:var(--c-danger)!important;border:1px solid var(--g-300)!important;box-shadow:none!important}' +
    '#mbox details.hsec summary{padding:11px 0;line-height:1.4}' +
    '.x-btn,.mx,button[aria-label="닫기"]{width:44px!important;height:44px!important}' +
    '@media (prefers-color-scheme:dark){.ui2-ol,button.g,button.y,button.r,button.m,.pl-open{background:transparent!important}}' +
    'html .it .bt button,html .ui2-small,html .uid-ch button,html .vw button,html #ui-row .uib,html .sup-c button,html .ui3-chip,html .chip2{min-height:var(--touch)!important}html #backbar button{min-height:var(--touch)!important}' +
    '.tabs a{font-size:var(--fs-body)!important}nav a{font-size:var(--fs-cap)!important}.day,.who,.res,.log,.st,small{font-size:var(--fs-cap)!important}.ui3-step b{font-size:var(--fs-body)}';
  const st2 = document.createElement('style'); st2.textContent = css2; (document.head || document.documentElement).appendChild(st2);

  const cnt = () => { try { return JSON.parse(get('ui2_use') || '{}'); } catch (e) { return {}; } };
  const keyOf = b => (b.querySelector('span') ? b.querySelector('span').textContent : b.getAttribute('title') || b.textContent).trim().slice(0, 30);
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.fvg .fv, #afv.qa button');
    if (!b) return; const c = cnt(), k = keyOf(b); if (!k) return; c[k] = (c[k] || 0) + 1; set('ui2_use', JSON.stringify(c));
  }, true);
  const auto = () => get('ui2_sort') === 'auto';
  const openAll = {};
  function arrange(grid, limit, id) {
    if (!grid || grid.dataset.ui2busy) return; grid.dataset.ui2busy = 1;
    try {
      const items = [...grid.children].filter(x => x.matches('button'));
      if (items.length <= 1) return;
      items.forEach((b, i) => { if (b.dataset.ui2i == null) b.dataset.ui2i = i; });
      if (auto()) {
        const c = cnt(); const s = items.slice().sort((a, b) => (c[keyOf(b)] || 0) - (c[keyOf(a)] || 0) || (a.dataset.ui2i - b.dataset.ui2i));
        const extra = [...grid.children].filter(x => !x.matches('button') && !x.classList.contains('ui2-more') && !x.classList.contains('ui2-sort'));
        extra.forEach(x => x.classList.add('ui2-hide'));
        s.forEach(b => grid.appendChild(b));
      }
      if (!auto()) [...grid.children].filter(x => !x.matches('button')).forEach(x => x.classList.toggle('ui2-hide', !openAll[id]));
      const all = [...grid.children].filter(x => x.matches('button') && !x.classList.contains('ui2-more') && !x.classList.contains('ui3-dup'));
      all.forEach((b, i) => b.classList.toggle('ui2-hide', !openAll[id] && i >= limit));
      let more = grid.parentNode.querySelector('.ui2-more[data-for="' + id + '"]');
      if (all.length > limit) {
        if (!more) { more = document.createElement('button'); more.className = 'ui2-more'; more.dataset.for = id; more.onclick = () => { openAll[id] = !openAll[id]; arrange(grid, limit, id); }; grid.after(more); }
        more.textContent = openAll[id] ? '접기 ▲' : '전체 보기 (' + all.length + '개) ▼';
        let so = grid.parentNode.querySelector('.ui2-sort[data-for="' + id + '"]');
        if (!so) { so = document.createElement('button'); so.className = 'ui2-sort'; so.dataset.for = id; so.onclick = () => { set('ui2_sort', auto() ? 'mine' : 'auto'); location.reload(); }; more.after(so); }
        so.textContent = auto() ? '정렬: 많이 쓰는 순 · 내가 정한 순으로 바꾸기' : '정렬: 내가 정한 순 · 많이 쓰는 순으로 바꾸기'; so.classList.toggle('ui2-hide', !openAll[id]);
      } else if (more) more.remove();
    } finally { delete grid.dataset.ui2busy; }
  }
  function calm(box, msg) {
    if (!box) return; const bs = [...box.querySelectorAll(':scope > button')]; if (!bs.length) return;
    let shown = 0; bs.forEach(b => { const n = (b.querySelector('b') || {}).textContent; const z = String(n).trim() === '0'; b.classList.toggle('ui2-hide', z); if (!z) shown++; });
    let c = box.parentNode.querySelector(':scope > .ui2-calm'); const has = [...box.parentNode.children].some(x => x !== box && x.classList.contains('mt') && x.textContent.trim()); if (!shown) { if (!c && !has) { c = document.createElement('div'); c.className = 'ui2-calm'; box.after(c); } if (c) c.textContent = msg; box.classList.add('ui2-hide'); } else { box.classList.remove('ui2-hide'); if (c) c.remove(); }
  }
  function fold(el, label) {
    if (!el || el.dataset.ui2fold) return; el.dataset.ui2fold = 1;
    const b = document.createElement('button'); b.className = 'ui2-viewbtn'; b.textContent = label + ' ▾';
    const open = get('ui2_view_open') === '1'; el.classList.toggle('ui2-hide', !open);
    b.onclick = () => { const o = el.classList.contains('ui2-hide'); el.classList.toggle('ui2-hide', !o); set('ui2_view_open', o ? '1' : '0'); };
    el.before(b);
  }
  function plus() {
    const bar = document.getElementById('comp'); if (!bar || bar.dataset.ui2plus) return;
    const fold = [...bar.querySelectorAll(':scope > button.cam')].filter(b => !/사진/.test(b.getAttribute('aria-label') || ''));
    if (fold.length < 2) return; bar.dataset.ui2plus = 1;
    const wrap = document.createElement('div'); wrap.className = 'ui2-plus'; const pb = document.createElement('button'); pb.type = 'button'; pb.className = 'cam'; pb.textContent = '＋'; pb.setAttribute('aria-label', '더 보기');
    const pop = document.createElement('div'); pop.className = 'ui2-pop ui2-hide';
    fold.forEach(b => { const l = b.getAttribute('aria-label') || ''; b.classList.remove('cam'); b.textContent = b.textContent + ' ' + l; pop.appendChild(b); });
    pb.onclick = e => { e.preventDefault(); e.stopPropagation(); pop.classList.toggle('ui2-hide'); };
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) pop.classList.add('ui2-hide'); });
    pop.addEventListener('click', () => setTimeout(() => pop.classList.add('ui2-hide'), 50));
    wrap.appendChild(pb); wrap.appendChild(pop); bar.insertBefore(wrap, bar.firstChild);
  }
  function talkTop() {
    const p = document.getElementById('p-talk'); if (!p) return;
    p.querySelectorAll('button').forEach(b => { const t = b.textContent.trim(); const c = t.replace(/\s/g, ''); if (/뒤로$/.test(c) && c.length <= 4 || /^⭐홈$/.test(c)) b.classList.add('ui2-small'); });
    p.querySelectorAll('.mt').forEach(m => { if (m.dataset.ui2tip || !/자동 정리/.test(m.textContent) || m.textContent.length < 40) return; m.dataset.ui2tip = 1; m.classList.add('ui2-hide'); const t = document.createElement('button'); t.className = 'ui2-tip'; t.textContent = 'ⓘ 글·사진 자동 정리 안내'; t.onclick = () => m.classList.toggle('ui2-hide'); m.before(t); });
  }

  const IC = {"card": "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 17c.7-1.8 2.2-2.6 4-2.6s3.3.8 4 2.6M15 10h4M15 14h3", "send": "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z", "book": "M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z", "file": "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8", "check": "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11", "upload": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12", "clip": "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 2h6v4H9zM9 12h6M9 16h6", "alert": "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01", "cal": "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "shift": "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 14h2M14 14h2M8 18h2M14 18h2", "box": "M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8", "wrench": "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z", "shield": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4", "users": "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8", "org": "M9 3h6v5H9zM12 8v4M5 12h14M5 12v3M19 12v3M12 12v3M3 15h4v5H3zM10 15h4v5h-4zM17 15h4v5h-4z", "gear": "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z", "search": "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3", "image": "M21 15l-5-5L5 21M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z", "camera": "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "print": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z", "home": "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10", "chart": "M3 3v18h18M7 16v-4M12 16V8M17 16v-7", "swap": "M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3", "pen": "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z", "plus": "M12 5v14M5 12h14", "lib": "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z", "bot": "M12 8V4H8M4 8h16v12H4zM2 14h2M20 14h2M9 13v2M15 13v2", "chat": "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", "phone": "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z", "bag": "M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", "clock": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2", "bld": "M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01", "grid": "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z", "mic": "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3", "key": "M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zM15.5 7.5l3 3L22 7l-3-3", "drop": "M12 2.7l5.7 5.6a8 8 0 1 1-11.3 0z", "zap": "M13 2 3 14h9l-1 8 10-12h-9z", "fire": "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.2 1.2 1.2 2.3 2.5 2.8z", "bell": "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0", "list": "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"};
  Object.assign(IC, { folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', monitor: 'M3 4h18v12H3zM8 20h8M12 16v4', x: 'M18 6 6 18M6 6l12 12', trash: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6', refresh: 'M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6', back: 'M15 18l-6-6 6-6' });
  { const st = document.createElement('style'); st.textContent = '.ui2-icw{display:inline-flex;align-items:center;justify-content:center;vertical-align:-3px;margin-right:4px}.ui2-icw:last-child{margin-right:0}button>.ui2-icw:only-child{margin:0}'; (document.head || document.documentElement).appendChild(st); }
  const MAP = [[/공유폴더|폴더/, 'folder'], [/검침|계량/, 'chart'], [/업무분장|분장/, 'list'], [/안내서|해결방법/, 'lib'], [/특근|연차|휴가|퇴직/, 'cal'], [/출퇴근|출결/, 'clock'], [/도장|서명/, 'pen'], [/구독/, 'card'], [/버전|업데이트/, 'bell'], [/커넥트|동료|누가 쓰면/, 'users'], [/PC/, 'monitor'], [/현장 ?파악/, 'search'], [/용량|계정/, 'gear'], [/법정/, 'shield'], [/관리실 톡|전체 톡|공유/, 'chat'], [/지적사항|지적 사항/, 'alert'], [/명함/, 'card'], [/관리비|퇴거/, 'list'], [/본사/, 'bld'], [/출력|인쇄/, 'print'], [/사진대지/, 'image'], [/사진|카메라/, 'camera'], [/자료 ?올리기|올리기/, 'upload'], [/모르는|검색|찾기/, 'search'], [/월간|보고서|대시보드|통계/, 'chart'], [/보고/, 'send'],
    [/인계|인수인계/, 'swap'], [/결재/, 'check'], [/업무 ?기록|메모/, 'pen'], [/일지/, 'book'], [/서류|양식|공식|서식/, 'file'], [/민원/, 'clip'], [/비상|사고/, 'alert'], [/근무|교대/, 'shift'], [/일정|달력/, 'cal'],
    [/재고|비품/, 'box'], [/작업허가/, 'shield'], [/설비|점검|정비/, 'wrench'], [/조직도|관계도/, 'org'], [/팀원|팀$|직원/, 'users'], [/설정/, 'gear'], [/원상복구|입퇴거|입주|퇴거|^홈|오늘/, 'home'],
    [/사례|매뉴얼|설명서/, 'lib'], [/AI|비서/, 'bot'], [/톡|대화/, 'chat'], [/업체|연락처|전화/, 'phone'], [/도구/, 'bag'], [/녹음|회의/, 'mic'], [/열쇠|키/, 'key'], [/수도|누수|저수조/, 'drop'], [/전기/, 'zap'], [/소방|화재/, 'fire'], [/알림/, 'bell'], [/할 일|미결|목록/, 'list'], [/추가|새로/, 'plus']];
  const icon = (label, sz) => { const k = (MAP.find(m => m[0].test(label)) || [0, 'grid'])[1]; return '<svg class="ui2-ic" width="' + (sz || 22) + '" height="' + (sz || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + IC[k] + '"/></svg>'; };
  window.uiIcon = icon;
  window.betaOn = () => { try { return !!(window.__BETA || (typeof FAV !== 'undefined' && FAV && FAV.beta)); } catch (e) { return !!window.__BETA; } };
  window.betaTag = () => '';
  { const bs = document.createElement('style'); bs.textContent = '.bt-tag{display:inline-block;vertical-align:middle;font-size:var(--fs-cap);font-weight:700;line-height:1.5;padding:1px 7px;border-radius:6px;background:rgba(100,116,139,.13);color:var(--g-700);margin-left:6px;white-space:nowrap;font-style:normal}.fv .bt-tag{position:absolute;top:4px;right:4px;margin:0;font-size:var(--fs-cap);padding:0 5px}'; (document.head || document.documentElement).appendChild(bs); }
  const USR = '#msgs, #cw-list .sp > div > div:not(.mt), .cd-n, .j2-b, .a2-t, .a2-m, .b-li, .bub, #talk-list, #ofeed, #p-em .em-live, input, textarea, [contenteditable], .log, .usr, .ui2-viewbtn, .ui2-more, .ui3-more, .ui3-org-t, .uid-msg, .cd-v, #sm-root, script, style';
  const EMO = /^(?:[←-⇿⌀-➿⬀-⯿㊗㊙]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]|[️‍])+\s*/;
  const strip = el => { if (!el || el.closest(USR)) return; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (n.nodeValue.trim()) { const v = n.nodeValue.replace(/^\s+/, ''); if (EMO.test(v)) { const t = uiSafe(v, x => x.replace(EMO, ''), 'sym'); if (t !== v) n.nodeValue = t; } break; } } };
  const EMG = /(?:[←-⇿⌀-➿⬀-⯿㊗㊙]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]|[️‍])+\s?/g;
  const stripAll = el => { if (!el || el.closest(USR) || el.closest('#p-em')) return; if (!el.textContent.replace(EMG, '').trim()) { EMG.lastIndex = 0; return; } EMG.lastIndex = 0; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (EMG.test(n.nodeValue)) { EMG.lastIndex = 0; const v0 = n.nodeValue, t0 = uiSafe(v0, x => x.replace(/([^ ]) *[→⇒➡➔➜] *(?=[^ ])/g, '$1 › ').replace(EMG, ''), 'sym'); if (t0 !== v0) n.nodeValue = t0; } EMG.lastIndex = 0; } };
  function iconize() {
    document.querySelectorAll('.ph-bx > b, .ph-bx > .mt, .it .bt button, #p-help .it .tx, #p-help .it .mt, [id^=p-] > b, [id^=p-] > div > b:first-child, .card > b, .ph-bx .bt button, .ph-bx > .bt button').forEach(stripAll);
    { const t = document.querySelector('header .ti b'); if (t && /업무 메모/.test(t.textContent)) t.textContent = t.textContent.replace(/\s*업무 메모\s*/, '').trim() || t.textContent; }
    document.querySelectorAll('.fvg .fv, #afv.qa button').forEach(b => { const s = b.querySelector('span'), i = b.querySelector('b'); if (!i || i.dataset.ui2) return; const lab = (s ? s.textContent : b.textContent.replace(i.textContent, '') || b.getAttribute('title') || '').trim(); if (!lab) return; i.dataset.ui2 = 1; i.innerHTML = icon(lab); i.className = (i.className + ' ui2-icb').trim(); });
    document.querySelectorAll('nav a').forEach(a => { const i = a.querySelector('b'); if (!i || i.dataset.ui2) return; const lab = a.textContent.replace(i.textContent, '').trim(); if (!lab) return; i.dataset.ui2 = 1; i.innerHTML = icon(lab, 22); });
    { const u = document.getElementById('uni-own'); if (u && !u.dataset.ui2) { const sp = u.querySelector('span'); u.dataset.ui2 = 1; u.innerHTML = icon('홈', 18) + '<span style="font-size:var(--fs-cap);font-weight:600">' + (sp ? sp.textContent.trim() : '관리') + '</span>'; u.style.cssText += ';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;width:48px;height:44px'; } }
    document.querySelectorAll('header .ib').forEach(b => { if (b.dataset.ui2) return; const t = b.textContent.trim(); if (/^⚙/.test(t)) { b.dataset.ui2 = 1; b.innerHTML = icon('설정', 20); } else if (t === '💬') { b.dataset.ui2 = 1; b.innerHTML = icon('톡', 20); if (document.getElementById('nav-team')) b.classList.add('ui2-hide'); } });
    document.querySelectorAll('#p-home a').forEach(a => { if (/즐겨찾기 편집/.test(a.textContent)) strip(a); });
    document.querySelectorAll('#comp button.cam').forEach(b => { if (b.dataset.ui2) return; const l = b.getAttribute('aria-label') || ''; if (/사진/.test(l)) { b.dataset.ui2 = 1; b.innerHTML = icon('사진', 20); } });
    document.querySelectorAll('main > section > h2, main > section > h3, section .card > .bt button, section > .bt button, #mbox > b, #mbox > details > summary, #mbox .bt button, #mbox > button:not(.mx), .seg button, .atip > b, details.card > summary > b, #team-box .bt button, #p-hr summary').forEach(el => { if (!el.closest('#msgs, .bub, #ofeed, #talk-list, #p-em')) strip(el); });
    document.querySelectorAll('header .tabs a, #p-home > .bt button, #p-talk .bt button, #rooms .chip2, #fv-grid ~ .mt, .ui-hd b, #uni .uni-h b, #p-home > div > b, .ui-st button span, .uni-st button span, .chips .chip span, #backbar button').forEach(strip);
  }
  const SYM = /(?:[⌀-⏿①-⓿■-➿⬀-⯿☀-⛿㊗㊙]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]|[️‍⃣])+/g;
  const ARW = /[←-⇿⟵-⟿➔➜➡]/;
  function sysText(v) {
    let t = v.replace(/[①-⑳]/g, m => String(m.charCodeAt(0) - 0x245F) + '.');
    t = t.replace(/(?:\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]|[☀-➿])\uFE0F?\(([^)]{1,14})\)/g, '‘$1’');
    t = t.replace(SYM, '');
    t = t.replace(/^(\s*)[←-⇿➡➔➜]\s*/, '$1').replace(/\s*[→⇒➡➔➜]\s*$/, '').replace(/\s*[→⇒➡➔➜]\s*/g, ' › ').replace(/\s*⇄\s*/g, '·');
    return t.replace(/ {2,}/g, ' ');
  }
  const SYS_SEL = 'button, summary, label, h1, h2, h3, h4, .mt, .tip, .desc, .hint, .empty, .ui2-calm, nav a, .tabs a, .chip, th, option, #mbox li, .ph-bx li, .hsec li, #mbox > b, #mbox > div:not(.it):not(.card), .ph-bx > b, .ph-bx > div:not(.it), .card > b, .card > div > b:first-child, .atip, .x-sec, .uid-bx h3, .uid-help';
  const EMAP = [[/📷|📸/, 'camera', '사진 찍기'], [/🖼/, 'image', '앨범에서 고르기'], [/📎/, 'clip', '파일 올리기'], [/✏|✍|📝/, 'pen', '직접 쓰기'], [/🎤|🎙/, 'mic', '음성'], [/⚙/, 'gear', '설정'], [/🔍|🔎/, 'search', '찾기'],
    [/🗑/, 'trash', '삭제'], [/✕|✖|❌|×/, 'x', '닫기'], [/🔄|↻|⟳|🔁/, 'refresh', '새로 고침'], [/➕/, 'plus', '추가'], [/📞|☎/, 'phone', '전화'], [/💬/, 'chat', '대화'], [/🔔/, 'bell', '알림'], [/🖨/, 'print', '인쇄'],
    [/⬆|📤/, 'upload', '올리기'], [/📋/, 'list', '목록'], [/📅|🗓|📆/, 'cal', '일정'], [/🏠/, 'home', '홈'], [/📊|📈/, 'chart', '통계'], [/🔑|🗝/, 'key', '열쇠'], [/👥|👤/, 'users', '사람'], [/📁|📂|🗂/, 'file', '폴더'], [/📄|📑|📃/, 'file', '문서'],
    [/🔒|🔐/, 'key', '잠김'], [/⏱|⏰|🕐/, 'clock', '시간'], [/🚨|⚠/, 'alert', '주의'], [/✅|✔|☑|✓/, 'check', '완료'], [/📦/, 'box', '재고'], [/🛠|🔧|🧰/, 'wrench', '도구'], [/💧/, 'drop', '수도'], [/⚡/, 'zap', '전기'], [/🔥|🧯/, 'fire', '소방'], [/📘|📚|📖/, 'book', '안내'], [/↩|◀|‹/, 'back', '뒤로'],
    [/📒|📓|📔/, 'book', '일지'], [/📌/, 'send', '지시'], [/🦺|⛑/, 'shield', '안전'], [/🔢/, 'grid', '숫자'], [/📥/, 'upload', '올리기'], [/🏢|🏬/, 'bld', '건물'], [/🏛/, 'org', '조직']];
  const ALLU = v => { try { return !!window.uiSafe && uiSafe(v, () => '', 'sym') === v && /\S/.test(v); } catch (e) { return false; } };
  const SYMONLY = v => { const t = v.replace(/[\s️‍]/g, ''); if (!t) return false; SYM.lastIndex = 0; const r = t.replace(SYM, '') === '' || /^[✕×✓↻⟳‹]+$/.test(t); SYM.lastIndex = 0; return r; };
  const icFor = v => EMAP.find(m => m[0].test(v));
  const svgOf = (k, sz) => '<svg class="ui2-ic" width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + IC[k] + '"/></svg>';
  function sysTidy() {
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: x => x.nodeType === 1 ? (x.matches(USR) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT });
    const swap = []; let n;
    while ((n = tw.nextNode())) {
      const v = n.nodeValue; if (!v || !v.trim()) continue;
      SYM.lastIndex = 0; if (!SYM.test(v) && !ARW.test(v) && !/[①-⑳]/.test(v)) { SYM.lastIndex = 0; continue; } SYM.lastIndex = 0;
      if (/^\s*[→⇒➡➔➜]\s*$/.test(v)) { n.nodeValue = v.replace(/[→⇒➡➔➜]/, '›'); continue; }
      if (SYMONLY(v)) { swap.push(n); continue; }
      const t = uiSafe(v, sysText, 'sym'); if (!t.trim()) continue;
      if (t !== v) n.nodeValue = (/^\s/.test(v) ? ' ' : '') + t.trim() + (/\s$/.test(v) ? ' ' : '');
    }
    swap.forEach(n => {
      const v = n.nodeValue, p = n.parentElement; if (!p || !n.isConnected) return; if (ALLU(v)) return;
      const host = p.closest('button, a, [role=button], .chip, .chip2, .fv, label, summary, nav a') || p;
      const own = (host.textContent || '').replace(v, '').trim(), m = icFor(v);
      if (!own) {
        if (host === p && !/^(BUTTON|A|LABEL|SUMMARY)$/.test(host.tagName) && !host.hasAttribute('onclick') && !host.matches('.chip, .chip2, [role=button]')) return;
        if (!m) return;
        if (!host.getAttribute('aria-label')) host.setAttribute('aria-label', host.getAttribute('title') || m[2]);
        const sp = document.createElement('span'); sp.className = 'ui2-icw'; sp.innerHTML = svgOf(m[1], 20); n.replaceWith(sp); return;
      }
      if (m) { const sp = document.createElement('span'); sp.className = 'ui2-icw'; sp.innerHTML = svgOf(m[1], 16); n.replaceWith(sp); }
      else n.nodeValue = '';
    });
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => { if (el.closest('#msgs, .bub')) return; const v = el.getAttribute('placeholder'); SYM.lastIndex = 0; if (v && (SYM.test(v) || ARW.test(v))) { SYM.lastIndex = 0; const t = sysText(v).trim(); if (t && t !== v) el.setAttribute('placeholder', t); } SYM.lastIndex = 0; });
    document.querySelectorAll('.bt, .row, #mbox .bt, .ph-bx .bt').forEach(r => {
      const solid = [...r.children].filter(b => b.tagName === 'BUTTON' && !b.classList.contains('ui2-hide') && b.offsetParent !== null && !/(^|\s)(m|r|y|g|ib|cam|chip2|x-btn|mx|ui2-ol|uid-ok|uid-no)(\s|$)/.test(b.className) && getComputedStyle(b).backgroundColor === 'rgb(15, 118, 110)');
      solid.slice(0, -1).forEach(b => b.classList.add('ui2-ol'));
    });
  }
  function tidy() {
    try { iconize(); } catch (e) {}
    try { sysTidy(); } catch (e) {}
    arrange(document.getElementById('fv-grid'), 9, 'fv');
    calm(document.querySelector('#ui-strip .ui-st'), '오늘 급한 일 없어요');
    { const st = document.querySelector('#ui-strip .ui-st'); if (st) { let f = 0; st.querySelectorAll(':scope > button').forEach(b => { const v = !b.classList.contains('ui2-hide'); b.classList.toggle('ui2-first', v && !f); if (v) f = 1; }); } const hb = document.querySelector('#ui-strip .ui-hd b'); if (hb && !hb.dataset.ui2) { hb.dataset.ui2 = 1; hb.textContent = '지금 챙길 것'; } }
    const vw = document.querySelector('#ui-row'); if (vw && vw.children.length && !document.getElementById('ui2-vw')) { const grp = vw.querySelector('.ui-grp'); const d = document.createElement('div'); d.id = 'ui2-vw'; [...vw.children].forEach(c => { if (c !== grp) d.appendChild(c); }); if (grp) vw.appendChild(grp); vw.appendChild(d); fold(d, '보기 방식·세부 화면'); }
    plus(); talkTop();
    arrange(document.getElementById('afv'), 8, 'afv');
    calm(document.querySelector('#uni .uni-st'), '💬 업무 메모: 새로 처리할 것 없음');
    const ch = document.querySelector('#p-home > .chips'); if (ch) { const bs = [...ch.querySelectorAll('.chip')]; bs.forEach(b => b.classList.toggle('ui2-hide', String((b.querySelector('b') || {}).textContent).trim() === '0')); ch.classList.toggle('ui2-hide', bs.every(b => b.classList.contains('ui2-hide'))); }
    document.querySelectorAll('#p-home > .bt button').forEach(b => { if (/교대 인계장 \(당직 넘길 때\)/.test(b.textContent)) { b.textContent = b.textContent.replace(' (당직 넘길 때)', ''); b.title = '당직 넘길 때'; } });
    const avw = document.getElementById('avw'); if (avw) fold(avw, '보기 방식');
    document.querySelectorAll('header .ib').forEach(b => { if (b.textContent.trim() === '💬' && document.getElementById('nav-team')) b.classList.add('ui2-hide'); });
  }
  let tm = 0; const run = () => { if (tm) return; const go = () => { tm = 0; try { obs.disconnect(); tidy(); } catch (e) {} finally { obs.observe(document.body, { childList: true, subtree: true }); } }; tm = window.requestAnimationFrame && document.visibilityState !== 'hidden' ? requestAnimationFrame(go) : setTimeout(go, 60); };
  const obs = new MutationObserver(run);
  const start = () => { tidy(); obs.observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else setTimeout(start, 0);
})();
(function () {
  if (window.uiForm) return;
  const css = '.uid-ov{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:10000;display:flex;align-items:flex-end;justify-content:center;animation:uidf .15s ease-out}' +
    '@keyframes uidf{from{opacity:0}to{opacity:1}}@keyframes uidu{from{transform:translateY(24px)}to{transform:none}}' +
    '.uid-bx{background:var(--card,#fff);color:var(--tx,#111827);width:100%;max-width:520px;max-height:88vh;overflow:auto;border-radius:var(--r-sheet,20px) var(--r-sheet,20px) 0 0;padding:var(--s2,8px) var(--s4,16px) calc(var(--s4,16px) + env(safe-area-inset-bottom));box-sizing:border-box;animation:uidu .18s ease-out}' +
    '.uid-bx .uid-hd{width:36px;height:4px;border-radius:2px;background:var(--ln,#E5E7EB);margin:2px auto var(--s3,12px)}' +
    '.uid-bx h3{margin:0;font-size:var(--fs-sec,18px);font-weight:700;line-height:1.35}' +
    '.uid-bx .uid-help{margin:var(--s1,4px) 0 0;font-size:var(--fs-cap,13px);color:var(--mu,#6B7280);line-height:1.5;white-space:pre-line}' +
    '.uid-f{margin-top:var(--s4,16px)}.uid-f label{display:block;font-size:var(--fs-body,15px);font-weight:600;color:var(--g-700,#374151);margin-bottom:6px}' +
    '.uid-f label i{font-style:normal;font-weight:500;color:var(--mu,#6B7280)}' +
    '.uid-f.big{margin-top:var(--s1,4px)}.uid-f.big label{font-size:var(--fs-sec,18px);font-weight:700;margin-bottom:var(--s3,12px);line-height:1.35}.uid-help + .uid-f.big,.uid-f.big + .uid-gerr{margin-top:var(--s3,12px)}' +
    '.uid-f input,.uid-f select,.uid-f textarea{width:100%;box-sizing:border-box;min-height:var(--touch,44px);font:inherit;font-size:var(--fs-body,15px);padding:10px 12px;border:1px solid var(--ln,#D1D5DB);border-radius:var(--r-in,12px);background:var(--card,#fff);color:var(--tx,#111827);margin:0}' +
    '.uid-f textarea{min-height:88px;resize:vertical}.uid-f input:focus,.uid-f select:focus,.uid-f textarea:focus{outline:none;border-color:var(--c-pri);box-shadow:0 0 0 3px rgba(15,118,110,.15)}' +
    '.uid-f .uid-hint{font-size:var(--fs-cap,13px);color:var(--mu,#6B7280);margin-top:4px}.uid-f .uid-err{font-size:var(--fs-cap,13px);color:var(--c-danger);margin-top:4px;min-height:0}.uid-f.bad input,.uid-f.bad select,.uid-f.bad textarea{border-color:var(--c-danger)}' +
    '.uid-ch{display:flex;flex-wrap:wrap;gap:6px}.uid-ch button{width:auto!important;min-height:36px!important;margin:0!important;padding:6px 14px!important;border-radius:999px!important;border:1px solid var(--ln,#E5E7EB)!important;background:var(--card,#fff)!important;color:var(--tx,#111827)!important;font-size:var(--fs-cap)!important;font-weight:600!important;box-shadow:none!important}' +
    '.uid-ch button.on{background:var(--c-pri)!important;color:#fff!important;border-color:var(--c-pri)!important}' +
    '.uid-msg{margin-top:var(--s3,12px);padding:var(--s3,12px);border-radius:var(--r-in,12px);background:var(--bg,#F5F6F8);font-size:var(--fs-body,15px);line-height:1.55;white-space:pre-line;word-break:keep-all}' +
    '.uid-gerr{margin-top:var(--s3,12px);font-size:var(--fs-cap,13px);color:var(--c-danger)}' +
    '.uid-bt{margin-top:var(--s6,24px);display:flex;flex-direction:column;gap:var(--s2,8px)}' +
    '.uid-bt .uid-ok{width:100%!important;min-height:48px!important;border:0!important;border-radius:var(--r-in,12px)!important;background:var(--c-pri)!important;color:#fff!important;font-size:var(--fs-em,16px)!important;font-weight:700!important;margin:0!important;box-shadow:none!important}' +
    '.uid-bt .uid-ok:focus-visible,.uid-bt .uid-no:focus-visible{outline:none!important;box-shadow:0 0 0 3px rgba(15,118,110,.3)!important}.uid-bt .uid-ok:focus:not(:focus-visible){outline:none!important}' +
    '.uid-bt .uid-ok.dg{background:#DC2626!important}.uid-bt .uid-ok:disabled{opacity:.45!important;cursor:not-allowed}' +
    '.uid-bt .uid-no{width:100%!important;min-height:var(--touch,44px)!important;border:0!important;background:transparent!important;color:var(--mu,#4B5563)!important;font-size:var(--fs-body,15px)!important;font-weight:600!important;margin:0!important;box-shadow:none!important}' +
    '.uid-copy{display:flex;gap:8px;align-items:center}.uid-copy input{flex:1}' +
    '.uid-spin{display:inline-block;width:14px;height:14px;border:2px solid rgba(255,255,255,.5);border-top-color:#fff;border-radius:50%;margin-right:8px;vertical-align:-2px;animation:uids .7s linear infinite}@keyframes uids{to{transform:rotate(360deg)}}' +
    '@media (prefers-color-scheme:dark){.uid-ov{background:rgba(0,0,0,.6)}.uid-f .uid-err,.uid-gerr{color:var(--c-danger)}}';
  const st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const josa = w => { const c = String(w).replace(/\s*\(.*\)\s*$/, '').slice(-1).charCodeAt(0) - 0xAC00; return c >= 0 && c < 11172 && c % 28 ? '을' : '를'; };
  let cur = null;
  function close() { if (!cur) return; const c = cur; cur = null; try { c.ov.remove(); } catch (e) {} document.removeEventListener('keydown', c.key, true); if (c.prevFocus && c.prevFocus.focus) try { c.prevFocus.focus(); } catch (e) {} }
  window.uiClose = close;
  window.uiForm = function (o, cb) {
    close(); o = o || {}; const F = (o.fields || []).map((f, i) => Object.assign({ k: 'f' + i, type: 'text' }, f));
    const ov = document.createElement('div'); ov.className = 'uid-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    let h = '<div class="uid-bx"><div class="uid-hd"></div>' + (o.title ? '<h3>' + esc(o.title) + '</h3>' : '') + (o.help && (o.title || !o.bigLabel) ? '<div class="uid-help">' + esc(o.help) + '</div>' : '') + (o.msg ? '<div class="uid-msg">' + esc(o.msg) + '</div>' : '');
    F.forEach((f, i) => {
      const id = 'uid-' + i, v = f.value == null ? '' : String(f.value), ph = f.placeholder ? ' placeholder="' + esc(f.placeholder) + '"' : '';
      h += '<div class="uid-f' + (o.bigLabel && !o.title && i === 0 ? ' big' : '') + '" data-i="' + i + '"><label for="' + id + '">' + esc(f.label || '') + (f.required ? '' : (f.label && f.optional !== false && !/^(chips|select)$/.test(f.type) ? ' <i>(선택)</i>' : '')) + '</label>';
      if (o.bigLabel && !o.title && i === 0 && o.help) h += '<div class="uid-help" style="margin:-6px 0 10px">' + esc(o.help) + '</div>';
      if (f.type === 'textarea') h += '<textarea id="' + id + '"' + ph + '>' + esc(v) + '</textarea>';
      else if (f.type === 'select') h += '<select id="' + id + '">' + (f.options || []).map(x => { const a = Array.isArray(x) ? x : [x, x]; return '<option value="' + esc(a[0]) + '"' + (String(a[0]) === v ? ' selected' : '') + '>' + esc(a[1]) + '</option>'; }).join('') + '</select>';
      else if (f.type === 'chips') h += '<div class="uid-ch" id="' + id + '" data-v="' + esc(v) + '">' + (f.options || []).map(x => { const a = Array.isArray(x) ? x : [x, x]; return '<button type="button" data-v="' + esc(a[0]) + '"' + (String(a[0]) === v ? ' class="on"' : '') + '>' + esc(a[1]) + '</button>'; }).join('') + '</div>';
      else h += '<input id="' + id + '" type="' + esc(f.type) + '" value="' + esc(v) + '"' + ph + (f.type === 'number' ? ' inputmode="decimal" step="any"' : '') + ' autocomplete="off">';
      h += (f.hint ? '<div class="uid-hint">' + esc(f.hint) + '</div>' : '') + '<div class="uid-err" aria-live="polite"></div></div>';
    });
    h += '<div class="uid-gerr" aria-live="polite"></div><div class="uid-bt"><button type="button" class="uid-ok' + (o.danger ? ' dg' : '') + '">' + esc(o.ok || '저장') + '</button><button type="button" class="uid-no">' + esc(o.cancel || '취소') + '</button></div></div>';
    ov.innerHTML = h; document.body.appendChild(ov);
    const bx = ov.firstChild, okB = bx.querySelector('.uid-ok'), gerr = bx.querySelector('.uid-gerr');
    const val = i => { const f = F[i], e = document.getElementById('uid-' + i); if (!e) return ''; return f.type === 'chips' ? (e.dataset.v || '') : e.value; };
    const vals = () => { const r = {}; F.forEach((f, i) => { r[f.k] = val(i); }); return r; };
    let touched = {};
    function check(show) {
      let ok = true; const all = vals();
      F.forEach((f, i) => {
        const v = String(val(i)).trim(); let m = '';
        if (f.required && !v) m = f.reqMsg || (f.label ? f.label + josa(f.label) + ' 넣어 주세요' : '내용을 넣어 주세요');
        else if (v && f.type === 'date' && !/^\d{4}-\d{2}-\d{2}$/.test(v)) m = '날짜를 골라 주세요';
        else if (v && f.type === 'month' && !/^\d{4}-\d{2}$/.test(v)) m = '달을 골라 주세요';
        else if (v && f.type === 'number' && isNaN(+v)) m = '숫자만 넣어 주세요';
        else if (f.check) m = f.check(v, all) || '';
        if (m) ok = false;
        const box = bx.querySelector('.uid-f[data-i="' + i + '"]');
        if (box) { const vis = show || touched[i]; box.classList.toggle('bad', !!(m && vis)); box.querySelector('.uid-err').textContent = vis ? m : ''; }
      });
      okB.disabled = !ok; return ok;
    }
    F.forEach((f, i) => {
      const e = document.getElementById('uid-' + i); if (!e) return;
      if (f.type === 'chips') e.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; e.dataset.v = b.dataset.v; e.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); touched[i] = 1; check(); });
      else { e.addEventListener('input', () => { touched[i] = 1; check(); }); e.addEventListener('change', () => { touched[i] = 1; check(); }); }
      if (f.type !== 'textarea' && f.type !== 'chips') e.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); okB.click(); } });
    });
    let busy = false, tmr = 0;
    function idle(msg) { busy = false; clearTimeout(tmr); okB.innerHTML = esc(o.ok || '저장'); check(); if (msg) gerr.textContent = msg; }
    okB.onclick = () => {
      if (busy || !check(true)) return; gerr.textContent = ''; const v = vals();
      if (cb && cb.length >= 2) {
        busy = true; okB.disabled = true; okB.innerHTML = '<span class="uid-spin"></span>' + esc(o.busy || '저장 중…');
        tmr = setTimeout(() => idle('응답이 늦어요. 연결을 확인하고 다시 눌러 주세요'), 30000);
        cur.fail = m => idle(String(m || '').replace(/<[^>]*>/g, ''));
        try { cb(v, () => { clearTimeout(tmr); close(); }); } catch (e) { idle('처리하지 못했어요: ' + e.message); }
      } else { close(); if (cb) cb(v); }
    };
    const cancel = () => { if (busy) return; close(); if (o.onCancel) o.onCancel(); };
    bx.querySelector('.uid-no').onclick = cancel;
    ov.addEventListener('click', e => { if (e.target === ov) cancel(); });
    const key = e => { if (e.key === 'Escape') { e.stopPropagation(); cancel(); } };
    document.addEventListener('keydown', key, true);
    cur = { ov: ov, key: key, prevFocus: document.activeElement };
    check(false);
    setTimeout(() => { const e = bx.querySelector('input,select,textarea'); if (e) { e.focus(); if (e.select && e.type === 'text') try { e.select(); } catch (x) {} } else okB.focus(); }, 60);
  };
  window.uiAsk = function (title, label, value, cb, opt) { opt = opt || {}; uiForm({ title: title, help: opt.help, ok: opt.ok, danger: opt.danger, fields: [Object.assign({ k: 'v', label: label, value: value, required: opt.required !== false }, opt.field || {})] }, cb.length >= 2 ? (v, c) => cb(v.v, c) : v => cb(v.v)); };
  window.uiConfirm = function (o, cb) { uiForm({ title: o.title, msg: o.msg, help: o.help, ok: o.ok || '확인', danger: !!o.danger, cancel: o.cancel, fields: [] }, cb && cb.length >= 1 ? (v, c) => cb(c) : () => cb && cb()); };
  const EMJ = /(?:[←-⇿⌀-➿⬀-⯿㊗㊙]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]|[️‍])+\s?/g;
  const clean = t => String(t == null ? '' : t).replace(/([^ ]) *[→⇒➡➔➜] *(?=[^ ])/g, '$1 › ').replace(EMJ, '').replace(/[ \t]+$/gm, '').trim();
  const UIPM = [
    [/^메모 \(예: 12\/1/, '메모', '업체 방문·연락처 등 짧게 적어요.', '메모'],
    [/^스티커 아래 코드/, 'QR 코드 직접 넣기', '스티커 아래 글자를 그대로 적어요.', '코드'],
    [/^순찰 특이사항/, '순찰 기록', '특이사항이 없으면 비워도 돼요.', '특이사항'],
    [/^한 일·특이사항/, '한 일 기록', '무엇을 했는지 짧게 적어요.', '한 일'],
    [/(사용|입고) 수량$/, '수량 입력', '', '수량'],
    [/^어디에 썼나요/, '사용한 곳', '비워도 돼요.', '사용한 곳'],
    [/양식 — 구글 드라이브 파일 링크/, '양식 연결', '문서·엑셀·워드 파일 링크를 붙여 넣어요.', '파일 링크'],
    [/^복사하세요$|^이 링크를 복사해서 보내세요$/, '링크 복사', '길게 눌러 복사해요.', '링크'],
    [/^자료함으로 쓸 공유 드라이브/, '자료함 연결', '공유 드라이브나 폴더 주소를 붙여 넣어요.', '폴더 주소'],
    [/^모아둔 드라이브 폴더 주소/, '서류 폴더 연결', '공유 드라이브 폴더도 돼요.', '폴더 주소'],
    [/^새 현장\(회사\) 이름을 입력하세요/, '새 현장 이름', '', '현장 이름'],
    [/^확인을 위해 새 현장 이름을/, '현장 이름 확인', '같은 이름을 한 번 더 적어요.', '현장 이름'],
    [/^퇴사 정리/, '퇴사 정리', '수신을 끄고 자동 실행을 모두 멈춰요. 자료는 남아요.', '확인 글자 (퇴사)'],
    [/^보고 받을 곳 \(번호\)/, '보고 받을 곳', '', '받을 곳'],
    [/^새 파트 이름/, '새 파트', '예: 전기·기계·소방·영선', '파트 이름'],
    [/^담당자 이름 \(여러 명이면/, '파트 담당자', '여러 명이면 쉼표로, 없으면 비워요.', '담당자'],
    [/ → 새 이름$/, '이름 바꾸기', '', '새 이름'],
    [/ 담당자 \(쉼표로 여러 명/, '파트 담당자', '여러 명이면 쉼표로, 없으면 비워요.', '담당자'],
    [/^총괄\(대표자\) 이름/, '총괄', '여러 명이면 쉼표로 적어요.', '총괄 이름'],
    [/^구독 기능 좌석/, '구독 좌석', '쓸 사람 이름을 쉼표로 적어요.', '이름'],
    [/^업무 이름$/, '업무', '', '업무 이름'],
    [/^담당자$/, '담당자', '', '담당자'],
    [/^부담당/, '부담당', '', '부담당'],
    [/^파트 \(선택\)/, '파트', '', '파트'],
    [/^주기 \(예: 매일/, '주기', '예: 매일·월·반기·년·수시', '주기'],
    [/^선임일/, '선임일', '', '선임일'],
    [/^비고/, '비고', '', '비고'],
    [/^방 이름/, '대화방 이름', '예: 전기팀·관리자방·공지', '방 이름'],
    [/^들어올 사람/, '들어올 사람', '전체·관리자·팀·조·이름을 쉼표로 섞어 적어요.', '대상'],
    [/^조 이름/, '근무조', '예: 1조·A조·주간조', '조 이름'],
    [/^근무패턴: /, '근무패턴', '', '패턴'],
    [/^시작일: 이 조가/, '근무 시작일', '', '시작일'],
    [/^팀·파트 \(선택\)/, '팀·파트', '', '팀·파트'],
    [/^패턴 이름/, '근무패턴 이름', '예: 주당비·야야비·4조2교대', '패턴 이름'],
    [/^근무 순서를 쉼표로/, '근무 순서', '쉼표로 적어요. 요일 근무는 @월화수목금처럼 (공휴일 휴무).', '순서'],
    [/초기화합니다/, '초기화', '되돌릴 수 없어요.', '확인 글자 (초기화)'],
    [/^입사일/, '입사일', '', '입사일'],
    [/ 파트: /, '파트', '', '파트'],
    [/^직책/, '직책', '예: 주임·대리·과장·팀장', '직책'],
    [/ 입사일$/, '입사일', '', '입사일'],
    [/^근무조: /, '근무조', '조에 넣으면 그 조의 패턴·시작일을 따라요. 개인 패턴이면 비워요.', '근무조'],
    [/^시작일: '/, '근무 시작일', '', '시작일'],
    [/^연차 조정/, '연차 조정', '결근 등으로 줄이거나 늘릴 일수 (예: -1). 없으면 비워요.', '조정 일수'],
    [/바꿀 값: /, '근무 바꾸기', '빈칸으로 두면 지워요.', '근무'],
    [/^사유 \(예: 오주임과 교대\)/, '바꾼 사유', '', '사유'],
    [/^일지 이름/, '일지', '예: 전기일지·소방일지·순찰일지', '일지 이름'],
    [/연결할 구글 드라이브 (폴더|파일) 링크 \(비우면/, '드라이브 연결', '비우면 새로 만들어요.', '링크'],
    [/^어느 대화방 글을 넣을까요/, '넣을 대화방', '쉼표로, 비우면 전부예요.', '톡방'],
    [/^어느 팀 사람 글만/, '넣을 팀', '쉼표로, 비우면 전부예요.', '팀'],
    [/^이 단어가 들어간 글만/, '넣을 단어', '쉼표로, 비우면 일지로 분류된 글 전부예요.', '단어'],
    [/^공유폴더 이름/, '공유폴더', '예: 전기팀 자료·도면·점검표', '폴더 이름'],
    [/^연결할 구글 드라이브 폴더 링크/, '폴더 연결', '', '폴더 링크'],
    [/^볼 수 있는 사람/, '볼 수 있는 사람', '전체·관리자·팀:이름·조:이름·사람 이름을 쉼표로 적어요.', '대상'],
    [/^분류 \(예: 민원 처리/, '사례 분류', '예: 민원 처리·인수인계·비상 대응', '분류'],
    [/^제목$/, '제목', '', '제목'],
    [/^내용 \(줄바꿈은 그대로/, '내용', '길면 나중에 고쳐도 돼요.', '내용'],
    [/^볼 사람/, '볼 사람', '전체·관리자·팀:이름·조:이름·사람 이름을 쉼표로 적어요.', '대상'],
    [/ 출력할 달/, '출력할 달', '', '달'],
    [/^누구에게 맡길까요/, '맡길 사람', '', '이름'],
    [/^맡길 영역/, '맡길 영역', '쉼표로 적어요.', '영역'],
    [/^기한 \(YYYY-MM-DD, 비우면 계속\)/, '기한', '비우면 계속 맡겨요.', '기한'],
    [/ — 누가 가져가나요/, '빌려 가기', '', '가져가는 사람'],
    [/^메모 \(선택, 예: 812호 작업용\)/, '메모', '비워도 돼요.', '메모'],
    [/ 상태: /, '상태 바꾸기', '', '상태'],
    [/^메모 \(선택/, '메모', '비워도 돼요.', '메모'],
    [/^장부 이름/, '장부', '', '장부 이름'],
    [/^추가 칸/, '추가 칸', '쉼표로 적어요. 예: 구입일·점검일·제조번호', '칸 이름'],
    [/^분류 \(쉼표/, '분류', '쉼표로 적어요. 예: 전기·설비·소방·청소', '분류'],
    [/^보내는 사람/, '보내는 사람', '팀원 이름 또는 ‘책임자’', '보내는 사람'],
    [/의 보고 받을 곳/, '보고 받을 곳', '쉼표로, 첫 번째가 기본이에요. 이름 또는 표시이름:메일주소', '받을 곳'],
    [/^서식 이름/, '서식 이름', '예: 소방훈련 실시 결과 기록부', '서식 이름'],
    [/^근거 \(선택/, '근거', '예: 소방시설법 시행규칙 별지 서식', '근거'],
    [/^구글 드라이브 파일 링크 \(워드/, '서식 연결', '워드·엑셀·구글 문서 링크를 붙여 넣어요.', '파일 링크'],
    [/칸에 넣을 것$/, '칸 채우는 방법', '', '방법'],
    [/^항상 넣을 글자/, '고정 글자', '', '글자'],
    [/^자동 이름: /, '자동으로 넣을 값', '', '이름'],
    [/^칸 이름 \(서식에/, '칸 추가', '서식에 {{이름}}으로 적었거나 라벨 글자 그대로 적어요.', '칸 이름'],
    [/^이름$/, '이름', '', '이름'],
    [/^근거$/, '근거', '', '근거'],
    [/^항목 이름/, '현장 정보 항목', '예: 사업자번호·수용인원', '항목 이름'],
    [/^비용/, '비용', '숫자만, 비워도 돼요.', '비용 (원)'],
    [/^새 유효기한/, '새 유효기한', '비워도 돼요.', '유효기한'],
    [/^같은 설비 몇 개/, '설비 개수', '예: 소화기 20개', '개수'],
    [/^설비 코드/, '설비 코드', '스티커의 E001 같은 글자를 적어요.', '코드'],
    [/^QR을 못 읽었어요/, 'QR을 못 읽었어요', '코드를 직접 적어 주세요.', '코드'],
    [/^작업 종류: /, '작업 종류', '', '종류'],
    [/^완료 특이사항/, '작업 완료', '예: 잔불 확인 완료', '특이사항'],
    [/잘못 누름 방지/, '비상 발령 확인', '잘못 누름을 막으려고 상황 이름을 그대로 적어요.', '상황 이름'],
    [/^비상 종료 — 조치 결과/, '비상 종료', '예: 오작동·감지기 교체', '조치 결과'],
    [/^상황 \(예: 승강기 고장\)/, '비상 상황', '', '상황'],
    [/^세부 \(선택/, '세부', '예: 사람 갇힘', '세부'],
    [/^행동 순서/, '행동 순서', '줄은 “ / ”로 나눠도 돼요.', '행동 순서'],
    [/^연락처 \(예: 119/, '연락처', '예: 119, 승강기업체 1588-0000', '연락처'],
    [/^메모 \(예: 수직배관/, '메모', '', '메모'],
    [/^이 민원의 분야/, '민원 분야', '비우면 자동으로 나눠요.', '분야'],
    [/^분야 이름/, '민원 분야', '예: 방충망·인터폰', '분야 이름'],
    [/^단어 \(쉼표/, '찾을 단어', '쉼표로 적어요.', '단어'],
    [/^같은 호실 몇 번 이상이면/, '반복 민원 기준', '2 이상 숫자', '횟수'],
    [/^기본 기간/, '기본 기간', '', '일수'],
    [/^빼고 셀 단어/, '빼고 셀 단어', '쉼표로 적어요. 예: 입주·퇴거·방 구경', '단어'],
    [/ 지침/, '검침값', '', '지침'],
    [/^계량기 이름/, '계량기', '예: 전기 메인·수도 메인·발전기 운전시간', '계량기 이름'],
    [/^단위/, '단위', '예: kWh·㎥·h', '단위'],
    [/^배수/, '배수', 'CT 배율 등, 없으면 1', '배수'],
    [/^위치 \(선택\)/, '위치', '', '위치'],
    [/계속하려면 복원/, '설정 복원', '고른 설정이 백업 내용으로 바뀌어요. 지금 상태는 자동 백업돼요.', '확인 글자 (복원)'],
    [/^언제 했나요/, '한 날짜', '', '날짜'],
    [/님에게만 보내세요$/, '개인 링크', '이 사람에게만 보내요.', '링크'],
    [/님을 (추방할까요|내보낼까요)/, '내보내기', '이 사람 링크가 바로 끊겨요.', '사유']
  ];
  window.uiP = function (msg, def) {
    return new Promise(res => {
      const L = clean(msg).split('\n').map(x => x.trim()).filter(x => x); let head = L.shift() || '입력'; const rest = [];
      let opts = []; L.forEach(x => { const parts = x.split(/\s{2,}(?=\d+\))/); parts.forEach(pp => { const m = pp.match(/^(\d+)\)\s*(.+)$/); if (m) opts.push([m[1], m[2]]); else rest.push(pp); }); });
      { const m0 = head.split(/\s{2,}(?=\d+\))/); if (m0.length > 1) { head = m0.shift(); m0.forEach(pp => { const m = pp.match(/^(\d+)\)\s*(.+)$/); if (m) opts.push([m[1], m[2]]); }); } }
      let ph = '', type = 'text', optional = false;
      head = head.replace(/\s*\(예[):]?\s*([^)]*)\)/, (m, x) => { ph = '예: ' + x; return ''; });
      head = head.replace(/\s*\(선택[^)]*\)/, m => { optional = true; const x = m.match(/\(선택\s*[—-]?\s*([^)]*)\)/); if (x && x[1]) rest.unshift(x[1]); return ''; });
      if (/YYYY-MM-DD/.test(msg)) { type = 'date'; head = head.replace(/\s*\(?YYYY-MM-DD[^)]*\)?/, ''); }
      else if (/YYYY-MM\b/.test(msg)) { type = 'month'; head = head.replace(/\s*\(?YYYY-MM\)?/, ''); }
      else if (/수량|배수|\(0~23\)|일수|몇 개|몇 번/.test(head)) type = 'number';
      const dv = def == null ? '' : String(def);
      if (type === 'text' && (/\n/.test(dv) || dv.length > 60 || /내용|특이사항|순서|메모|사유|이유|코멘트/.test(head))) type = 'textarea';
      const danger = /초기화|퇴사|추방|내보낼|복원|삭제/.test(head + ' ' + rest.join(' '));
      const okL = (head + rest.join(' ')).match(/초기화|퇴사|복원/);
      const f = { k: 'v', label: head.replace(/[:：]\s*$/, ''), value: dv, placeholder: ph, type: type, optional: !optional ? false : true, required: false };
      if (opts.length >= 2) { f.type = 'chips'; f.options = opts.map(o => [o[0], o[1]]); f.required = true; f.reqMsg = '하나를 골라 주세요'; f.value = opts.some(o => o[0] === dv) ? dv : ''; }
      let settled = false; const done = v => { if (!settled) { settled = true; res(v); } };
      const first = clean(msg).split('\n')[0] || '', hit = UIPM.find(m => m[0].test(first));
      let title = '', help = rest.join('\n'), big = true;
      if (hit) { title = hit[1]; f.label = hit[3]; help = [hit[2]].concat(rest.filter(x => !/^\(.*\)$/.test(x) || !hit[2])).filter(Boolean).join('\n'); big = false; }
      else { const lab = f.label; const sp = lab.split(/\s+—\s+/); if (sp.length === 2) { title = sp[0]; f.label = sp[1]; big = false; } else if (lab.length <= 18) { title = lab; f.label = ''; big = false; } }
      uiForm({ title: title, help: help, ok: okL ? okL[0] : (opts.length >= 2 ? '다음' : '확인'), danger: danger, fields: [f], onCancel: () => done(null), bigLabel: big }, v => done(v.v));
      const ov = cur && cur.ov; if (ov) { const mo = new MutationObserver(() => { if (!document.body.contains(ov)) { mo.disconnect(); setTimeout(() => done(null), 0); } }); mo.observe(document.body, { childList: true }); }
    });
  };
  window.uiC = function (msg) {
    return new Promise(res => {
      let t = clean(msg), okL = '', noL = '';
      t = t.replace(/\s*\(?확인\s*=\s*([^/)]+?)\s*\/\s*취소\s*=\s*([^)]+?)\)?\s*$/m, (m, a, b) => { okL = a.trim().split(/[:(]/)[0].trim(); noL = b.trim().split(/[:(]/)[0].trim(); return ''; });
      const L = t.split('\n').map(x => x.trim()).filter(x => x); let head = L.shift() || '계속할까요?'; head = head.replace(/\s*\(([^)]{4,})\)\s*$/, (m, x) => { L.unshift(x); return ''; }).replace(/\s+(\S+할까요\?)$/, ' $1');
      const all = head + ' ' + L.join(' ');
      const dg = !okL && /지울|지우|삭제|추방|초기화|끊을|끊고|끊겨|뺄까|빼고|회수|폐기|내보낼|취소할까/.test(all);
      if (!okL) okL = /지울|지우|삭제/.test(all) ? '삭제' : /끊/.test(all) ? '연결 끊기' : /뺄까|빼고/.test(all) ? '빼기' : /초기화/.test(all) ? '초기화' : /회수/.test(all) ? '회수' : /취소할까/.test(all) ? '취소하기' : /보낼까/.test(all) ? '보내기' : /올릴까/.test(all) ? '올리기' : /만들까/.test(all) ? '만들기' : /바꿀까/.test(all) ? '바꾸기' : /저장할까/.test(all) ? '저장' : /추가할까/.test(all) ? '추가' : /승인|반려|완료/.test(head) ? (head.match(/승인|반려|완료/)[0]) : '확인';
      let settled = false; const done = v => { if (!settled) { settled = true; res(v); } };
      uiForm({ title: head, msg: L.join('\n'), ok: okL, cancel: noL || (dg && okL === '취소하기' ? '닫기' : '취소'), danger: dg, fields: [], onCancel: () => done(false) }, () => done(true));
      const ov = cur && cur.ov; if (ov) { const mo = new MutationObserver(() => { if (!document.body.contains(ov)) { mo.disconnect(); setTimeout(() => done(false), 0); } }); mo.observe(document.body, { childList: true }); }
    });
  };
  window.uiCopy = function (title, text, help) {
    uiForm({ title: title, help: help || '길게 눌러 복사하거나 복사 버튼을 누르세요.', ok: '복사', cancel: '닫기', fields: [{ k: 'v', label: /^https?:/.test(String(text)) ? '주소' : '내용', value: text, optional: false, type: String(text).length > 80 && !/^https?:/.test(String(text)) ? 'textarea' : 'text' }] }, () => {
      const done = () => { try { toast('복사했어요'); } catch (e) {} };
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, () => uiCopy(title, text, '자동 복사가 막혀 있어요. 칸을 길게 눌러 복사하세요.')); return; } } catch (e) {}
      uiCopy(title, text, '자동 복사가 막혀 있어요. 칸을 길게 눌러 복사하세요.');
    });
  };
  const tidyMsg = m => {
    let t = String(m == null ? '' : m);
    const parts = t.split(/(<[^>]*>)/); t = parts.map(x => (x[0] === '<' ? x : x.replace(EMJ, '').replace(/\s*[→←⇒]\s*/g, ' ').replace(/\s+—\s+/g, '. ').replace(/!+/g, ''))).join('').replace(/\s{2,}/g, ' ').trim();
    const er = t.match(/^오류[:：]\s*([\s\S]*)$/);
    if (er) { let r = er[1].replace(/^Error[:：]?\s*/i, '').replace(/^Exception[:：]?\s*/i, '').trim(); if (/network|connection|HTTP 0|offline|Failed to fetch/i.test(r)) r = '인터넷 연결이 끊겼어요. 연결을 확인하고 다시 해 주세요'; else if (!/주세요|하세요|해요|돼요|있어요|없어요\.?$/.test(r)) r = '처리하지 못했어요 (' + r + '). 잠시 후 다시 해 주세요'; else r = '처리하지 못했어요. ' + r; t = r; }
    return t;
  };
  window.uiTidyMsg = tidyMsg;
  const hook = () => { if (typeof toast !== 'function' || toast.__uid) return; const _t = toast; window.toast = toast = function (m) { const raw = String(m == null ? '' : m); const args = [].slice.call(arguments); try { args[0] = tidyMsg(raw); } catch (e) {} try { if (cur && cur.fail && /^\s*(오류|📴)/.test(raw)) cur.fail(args[0]); } catch (e) {} return _t.apply(this, args); }; toast.__uid = 1; };
  try { hook(); } catch (e) {} setTimeout(() => { try { hook(); } catch (e) {} }, 0);
})();
var PAY2 = { tab: '', sel: '' };
function pay2Price(){var a=arguments,t=this;return __lz("pay",function(){return window["pay2Price"].apply(t,a)})}
function pay2Css(){var a=arguments,t=this;return __lz("pay",function(){return window["pay2Css"].apply(t,a)})}
function pay2Ic(){var a=arguments,t=this;return __lz("pay",function(){return window["pay2Ic"].apply(t,a)})}
function payDraw2(){var a=arguments,t=this;return __lz("pay",function(){return window["payDraw2"].apply(t,a)})}
function payOpen2() { var R = typeof ajRun === 'function' ? ajRun : run; R('payPlans', {}, function (r) { window.PAY2R = r; try { PAY = r; } catch (e) {} payDraw2(); try { if (window.FacAndroid && FacAndroid.playProducts) FacAndroid.playProducts(r.plans.map(function (x) { return x.id; }).join(',')); } catch (e) {} }); }
setTimeout(function () { window.payDraw = payDraw2; window.payOpen = payOpen2; }, 0);
var ACCT_WHY = ['직원이 바뀌어도 자료·구독이 현장에 남아요', '권한이 한 사람에게 모여 관리가 쉬워요'];
function acctRecHtml(big) {
  return '<div class="p2-acct" style="border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:12px;font-size:14px;line-height:1.5;color:var(--tx)"><b>단지 대표 계정 + 책임자 한 명을 권해요</b><ul style="margin:4px 0 0;padding-left:20px">' + ACCT_WHY.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
    (big ? '<div style="margin-top:6px;color:var(--mu,#535d6b);font-size:12.5px">50인 이상은 메일·실행 한도 때문에 구글 워크스페이스를 권해요. 100인은 워크스페이스가 필요해요.</div>' : '') +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="p2-link" style="min-height:44px" onclick="acctMove()">개인 계정에서 옮기는 순서</button><button type="button" class="p2-link" style="min-height:44px" onclick="acctHandover()">책임자 바꾸는 순서</button></div></div>';
}
function acctList(title, sub, steps, note) {
  var S = typeof phSheet === 'function' ? phSheet : mOpen;
  S('<div style="font-size:17px;font-weight:700;color:var(--tx)">' + title + '</div><div style="font-size:12.5px;color:var(--mu,#535d6b);margin-top:4px">' + sub + '</div><ol style="margin:12px 0 0;padding-left:22px;font-size:14px;line-height:1.6;color:var(--tx)">' + steps.map(function (x) { return '<li style="margin:6px 0">' + x + '</li>'; }).join('') + '</ol>' + (note ? '<div style="border:1px solid rgba(146,64,14,.45);background:rgba(217,119,6,.08);border-radius:12px;padding:12px;margin-top:12px;font-size:14px;line-height:1.5;color:var(--tx)">' + note + '</div>' : ''));
}
function acctMove() {
  acctList('개인 계정에서 단지 대표 계정으로', '지금 개인 구글 계정으로 쓰고 있다면 이 순서로 옮겨요. 자동으로 옮겨 주는 기능은 없어요.', [
    '현장 이름으로 구글 계정을 하나 만들어요 (예: 단지 관리사무소 공용). 비밀번호와 복구 연락처는 관리사무소가 관리해요.',
    '지금 쓰는 앱에서 설정 → 전체 백업을 받아요.',
    '대표 계정으로 로그인해 시설ERP에서 새 현장을 만들어요.',
    '새 현장에서 설정 → 백업으로 되돌리기를 해요.',
    '직원들에게 새 링크를 보내요. 예전 링크는 지난 계정을 바라봐요.',
    '사진·서류 폴더는 드라이브에서 대표 계정으로 소유권 이전을 요청하거나, 공유한 뒤 사본을 만들어요.'
  ], '구독은 결제한 구글 계정에 묶여 있어서 옮겨지지 않아요. 예전 계정의 구독을 해지하고 대표 계정으로 다시 구독해 주세요. 남은 기간 환불은 구글 플레이 정책을 따라요. [확인 필요]');
}
function acctHandover() {
  acctList('책임자 바꾸기', '책임자가 바뀔 때 이 순서로 넘겨요. 현장 대표 계정으로 만들었다면 자료와 구독은 그대로 남아요.', [
    '새 책임자를 직원 목록에서 관리자로 정해요.',
    '인수인계서를 만들어 미결 업무·법정 기한·거래 업체를 넘겨요.',
    '설정 → 알림 메일을 새 책임자 메일로 바꿔요.',
    '결재 라인과 파트 책임자를 새 사람으로 바꿔요.',
    '대표 계정 비밀번호와 복구 연락처를 새 책임자와 함께 바꿔요.',
    '예전 책임자는 직원 목록에서 빼거나 직원으로 바꿔요. 링크는 다시 만들어요.'
  ], '개인 계정으로 만들어 쓰던 현장이라면, 그 사람이 떠나기 전에 먼저 대표 계정으로 옮겨 주세요.');
}
setTimeout(function () {
  try {
    if (typeof payBuy !== 'function' || payBuy.__acct) return; var _pb = payBuy;
    payBuy = function (id) {
      var p = ((window.PAY2R || {}).plans || []).filter(function (x) { return x.id === id; })[0];
      if (!p || !p.big) return _pb.apply(this, arguments); var args = arguments, self = this;
      uiConfirm({ title: '이 계정이 단지 대표 계정인가요?', msg: (p.ws ? '100인은 구글 워크스페이스 대표 계정이 필요해요. 일반 계정은 비상 메일을 하루 100명까지만 보낼 수 있어요. ' : '50인 이상은 현장 대표 계정과 구글 워크스페이스를 권해요. ') + ACCT_WHY.join(' · ') + '.', ok: '대표 계정이 맞아요' }, function () { _pb.apply(self, args); });
    };
    payBuy.__acct = 1;
  } catch (e) {}
}, 0);
function cardRun(){var a=arguments,t=this;return __lz("card",function(){return window["cardRun"].apply(t,a)})}
function cardCss(){var a=arguments,t=this;return __lz("card",function(){return window["cardCss"].apply(t,a)})}
function cardIc(){var a=arguments,t=this;return __lz("card",function(){return window["cardIc"].apply(t,a)})}
function cardOpen(){var a=arguments,t=this;return __lz("card",function(){return window["cardOpen"].apply(t,a)})}
function cardSheet(){var a=arguments,t=this;return __lz("card",function(){return window["cardSheet"].apply(t,a)})}
function cardDraw(){var a=arguments,t=this;return __lz("card",function(){return window["cardDraw"].apply(t,a)})}
function cardMatch(){var a=arguments,t=this;return __lz("card",function(){return window["cardMatch"].apply(t,a)})}
function cardList(){var a=arguments,t=this;return __lz("card",function(){return window["cardList"].apply(t,a)})}
function cardPick(){var a=arguments,t=this;return __lz("card",function(){return window["cardPick"].apply(t,a)})}
function cardShrink(){var a=arguments,t=this;return __lz("card",function(){return window["cardShrink"].apply(t,a)})}
function cardFiles(){var a=arguments,t=this;return __lz("card",function(){return window["cardFiles"].apply(t,a)})}
function cardShow(){var a=arguments,t=this;return __lz("card",function(){return window["cardShow"].apply(t,a)})}
function cardSave(){var a=arguments,t=this;return __lz("card",function(){return window["cardSave"].apply(t,a)})}
function cardVisit(){var a=arguments,t=this;return __lz("card",function(){return window["cardVisit"].apply(t,a)})}
function cardDel(){var a=arguments,t=this;return __lz("card",function(){return window["cardDel"].apply(t,a)})}
function cardAt(){var a=arguments,t=this;return __lz("card",function(){return window["cardAt"].apply(t,a)})}
function cardDel2(){var a=arguments,t=this;return __lz("card",function(){return window["cardDel2"].apply(t,a)})}
setTimeout(function () { try { if (typeof FV === 'object' && FV) FV.card = ['🪪', '명함첩', function () { cardOpen(); }]; } catch (e) {} }, 0);
try { if (typeof FV === 'object' && FV) FV.card = ['🪪', '명함첩', function () { cardOpen(); }]; } catch (e) {}
(function () {
  if (window.__ui3) return; window.__ui3 = 1;
  var css = '' +
    '@keyframes ui3sh{0%{background-position:-200px 0}100%{background-position:calc(200px + 100%) 0}}' +
    '.ui3-sk{display:flex;flex-direction:column;gap:8px;padding:6px 0}.ui3-sk i{display:block;height:14px;border-radius:7px;background:linear-gradient(90deg,var(--ln) 0,rgba(148,163,184,.12) 40px,var(--ln) 80px);background-size:200px 100%;animation:ui3sh 1.2s infinite linear}' +
    '.ui3-sk i:nth-child(1){width:70%}.ui3-sk i:nth-child(2){width:95%}.ui3-sk i:nth-child(3){width:55%}' +
    '.ui3-fold{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.ui3-more{display:inline-block;font-size:var(--fs-cap);font-weight:700;color:var(--c-pri-tx);margin:2px 0 4px;cursor:pointer;user-select:none}' +
    '#p-cw .it .bt{justify-content:flex-end!important;margin-top:6px!important}' +
    '#p-cw .it .bt button{width:auto!important;flex:0 0 auto!important;min-height:44px!important;padding:4px 12px!important;font-size:var(--fs-cap)!important}' +
    '#p-cw .it .tx > b{font-size:15px}' +
    '.ui3-site{display:grid;grid-template-columns:auto 1fr auto;gap:6px 10px;margin-top:10px;font-size:var(--fs-cap);align-items:center}.ui3-site span{color:var(--mu,#6B7280)}.ui3-site b{color:var(--tx);font-weight:600}.ui3-site a{font-size:var(--fs-cap)}' +
    '.ui3-gap{margin-top:10px;width:100%;min-height:42px!important;border-radius:12px!important;background:rgba(180,83,9,.08)!important;color:var(--c-warn)!important;border:1px solid rgba(180,83,9,.3)!important;font-weight:700!important;box-shadow:none!important}' +
    '#backbar{position:relative!important;top:auto!important;z-index:auto!important;box-shadow:none!important;background:transparent!important}' +
    '.ui3-org-t{display:flex;justify-content:space-between;align-items:center;cursor:pointer;padding:4px 0}.ui3-org-t em{font-style:normal;font-size:var(--fs-cap);color:var(--c-pri-tx);font-weight:700}' +
    '.ui3-off,.ui3-dup,#ui-strip .ui-st.ui2-hide{display:none!important}.ui3-rec{display:flex!important;align-items:center;justify-content:center;gap:6px;width:100%;min-height:52px!important;margin:12px 0 4px;background:var(--c-pri,#0F766E)!important;color:var(--c-on-pri,#fff)!important;border:0!important;font-size:var(--fs-em,16px)!important;font-weight:700!important}.ui3-rec span{font-size:17px;line-height:1}' +
    '.ui3-rech{font-size:var(--fs-cap,13px);color:var(--g-700,#374151);text-align:center;margin:0 0 8px}#ui3-me{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:16px 0 0;padding:0 4px}#ui3-me b{font-size:var(--fs-body,15px);color:var(--g-900,#111827);font-weight:600}' +
    '.ui3-tb{background:none!important;border:0!important;box-shadow:none!important;color:var(--c-pri-tx,#0F766E)!important;font-size:var(--fs-body,15px)!important;padding:0 4px!important}#ui3-jobs{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 8px}#ui3-jobs .mt{flex:1 1 100%;margin:0 4px}' +
    '#ui3-jobs button{flex:1 1 calc(33.3% - 8px);min-width:88px;min-height:44px;border:1px solid var(--g-300,#D1D5DB);background:var(--card,#fff);color:var(--g-900,#111827);font-size:var(--fs-body,15px);font-weight:600}#ui3-jobs button.on{background:var(--c-pri-soft)!important;border-color:var(--c-pri,#0F766E)!important;color:var(--c-pri-strong,#0B5D57)!important}' +
    '.ui3-save{display:flex!important;align-items:center;gap:8px;width:100%;min-height:44px;margin:4px 0 8px;padding:8px 12px!important;border:1px solid var(--g-200,#E5E7EB)!important;background:var(--card,#fff)!important;color:var(--g-700,#374151)!important;font-size:var(--fs-body,15px)!important;font-weight:500!important;text-align:left}.ui3-save i{flex:none;width:8px;height:8px;border-radius:4px;background:var(--c-ok,#166534)}.ui3-save span{flex:1}.ui3-save em{font-style:normal;color:var(--g-500,#535D6B)}' +
    '.ph-bx .ui-st{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(60px,1fr));gap:6px}.ph-bx .ui-st > button{min-width:0!important;margin:0!important;padding-left:2px!important;padding-right:2px!important}' +
    '.ui3-ea{display:block;margin:12px auto 0;min-height:44px}nav a{position:relative}nav a i.ui3-nb{position:absolute;top:2px;right:calc(50% - 22px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--c-danger,#B91C1C);color:#fff;font:700 11px/18px sans-serif;font-style:normal}' +
    '.ui3-mseg{display:flex;gap:8px;margin:0 0 12px}.ui3-mseg button{flex:1;min-height:44px}.ui3-ven{display:flex!important;align-items:center;justify-content:space-between;width:100%;min-height:52px!important;margin:0 0 12px;padding:0 16px!important;font-size:var(--fs-em,16px)!important}.ui3-ven em{font-style:normal;color:var(--g-500,#535D6B)}' +
    '.ui3-ob{border:1px solid rgba(15,118,110,.3);background:linear-gradient(135deg,rgba(15,118,110,.09),rgba(15,118,110,.02));border-radius:16px;padding:14px;margin:4px 0 12px}' +
    '.ui3-ob h4{margin:0;font-size:15px;color:var(--tx);display:flex;justify-content:space-between;align-items:center}.ui3-ob h4 small{font-size:var(--fs-cap);color:var(--c-pri-strong);font-weight:700}' +
    '.ui3-bar{height:6px;border-radius:3px;background:var(--ln);margin:8px 0 6px;overflow:hidden}.ui3-bar i{display:block;height:100%;background:var(--c-pri);border-radius:3px}' +
    '.ui3-step{display:flex;align-items:center;gap:12px;padding:10px 2px;border-top:1px solid var(--ln);cursor:pointer}.ui3-step:first-of-type{border-top:0}' +
    '.ui3-step i{flex:0 0 26px;height:26px;border-radius:50%;border:2px solid #0B5D57;color:var(--c-pri-strong);font-style:normal;font-weight:700;font-size:var(--fs-cap);display:flex;align-items:center;justify-content:center}' +
    '.ui3-step.ok i{background:var(--c-pri);color:#fff}.ui3-step.ok b{color:var(--mu,#6B7280);text-decoration:line-through}' +
    '.ui3-step div{flex:1}.ui3-step b{display:block;font-size:14px;color:var(--tx)}.ui3-step span{font-size:var(--fs-cap);color:var(--mu,#6B7280)}.ui3-step em{font-style:normal;color:var(--mu,#9CA3AF);font-size:17px}' +
    '.ui3-ob .ui3-x{background:none!important;border:0!important;color:var(--mu,#6B7280)!important;font-size:var(--fs-cap)!important;min-height:0!important;padding:4px 0!important;box-shadow:none!important;margin-top:4px}' +

    '.seg button{background:var(--card,#fff)!important;color:var(--tx,#111827)!important;border:1px solid var(--ln,#E5E7EB)!important;border-radius:999px!important;box-shadow:none!important;font-weight:600!important;font-size:var(--fs-cap)!important;opacity:1!important}' +
    '.seg button.on{background:var(--c-pri-soft)!important;color:var(--c-pri-strong)!important;border-color:var(--c-pri)!important}' +
    '#cal-f{display:flex!important;flex-wrap:wrap;gap:6px!important}#cal-f button{flex:0 0 auto!important;width:auto!important;min-height:44px!important;padding:6px 14px!important;margin:0!important}' +
    '.chip2.on{background:var(--c-pri-soft)!important;color:var(--c-pri-strong)!important;border-color:var(--c-pri)!important}' +

    '.ui3-empty{display:flex!important;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:28px 16px!important;color:var(--mu,#6B7280)}' +
    '.ui3-empty .ui3-ei{width:44px;height:44px;border-radius:50%;background:var(--c-pri-soft);color:var(--c-pri-tx);display:flex;align-items:center;justify-content:center;margin-bottom:6px}' +
    '.ui3-empty b{display:block;font-size:var(--fs-em);font-weight:700;color:var(--tx,#111827)}.ui3-empty span{display:block;font-size:var(--fs-cap);color:var(--mu,#6B7280)}' +

    '.ui3-note{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin:8px 0!important;padding:10px 12px;border-radius:12px;background:rgba(217,119,6,.08);border:1px solid rgba(217,119,6,.28);color:var(--tx,#111827)!important;font-size:var(--fs-cap)!important}' +
    '.ui3-note > div{flex:1 1 180px;min-width:0}.ui3-note b{display:block;font-size:var(--fs-cap);color:#92400E}.ui3-note span{display:block;font-size:var(--fs-cap);color:var(--mu,#6B7280)}' +
    '.ui3-note button{flex:0 0 auto;width:auto!important;min-height:44px!important;padding:6px 12px!important;border-radius:12px!important;background:#fff!important;color:#92400E!important;border:1px solid rgba(217,119,6,.45)!important;font-weight:700!important;font-size:var(--fs-cap)!important;box-shadow:none!important;margin:0!important}' +
    'table.rs{border-collapse:separate!important;border-spacing:0;border:1px solid var(--ln,#E5E7EB);border-radius:12px;overflow:hidden;font-size:var(--fs-cap)!important;background:var(--card,#fff)}' +
    '.rs th,.rs td{border:0!important;border-bottom:1px solid var(--ln,#E5E7EB)!important;border-left:1px solid var(--ln,#E5E7EB)!important;height:44px;padding:0 4px!important}' +
    '.rs th:first-child,.rs td:first-child{border-left:0!important}.rs tr:last-child td{border-bottom:0!important}' +
    '.rs th{background:var(--g-100)!important;color:var(--mu,#6B7280);font-size:var(--fs-cap);font-weight:700!important}' +
    '.rs td.d{font-size:var(--fs-cap)}.rs tr.we td.d,.rs tr.ho td.d{background:rgba(220,38,38,.04)}.rs tr.td td{background:rgba(13,148,136,.12)!important}' +
    '@media (prefers-color-scheme:dark){table.rs{background:transparent!important}.rs th{background:rgba(148,163,184,.14)!important;color:var(--mu,#9CA3AF)}.rs td{color:var(--tx)}.ui3-note b{color:var(--c-warn)}.ui3-note button{background:transparent!important;color:var(--c-warn)!important;border-color:rgba(251,191,36,.5)!important}}' +

    '#comp textarea::placeholder{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
  css += '.chip2,.seg button,.p2-seg button,.fx-ch button,.uid-ch button,.cd-seg button,.j2-today,.ui3-chip,[role=tab]{min-height:44px!important;position:relative;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}' +
    '.chip2::after,.seg button::after,.p2-seg button::after,.fx-ch button::after,.uid-ch button::after,.cd-seg button::after,.j2-today::after,.ui3-chip::after,[role=tab]::after{content:"";position:absolute;left:0;right:0;top:-4px;bottom:-4px}' +
    '.j2-date button{width:44px!important;height:44px!important;min-height:44px!important}' +
    '.ui3-ob .ui3-x,.ui3-x,.p2-link{min-height:44px!important;padding:10px 4px!important;margin-top:0!important}' +
    '.it .sp > button,.it .sp > a,.it .sp > .st,.it button.sm{white-space:nowrap;flex:none}' +
    '.it .sp{gap:8px}.it .sp > div{min-width:0;overflow-wrap:anywhere}' +
    '.bub,.it .tx,.it .sp > div,.cd-n,.cd-v,.j2-b{overflow-wrap:anywhere;word-break:keep-all}' +
    '#p-home > .chips .chip,#p-home > .chips .chip.on{background:var(--card)!important;color:var(--tx)!important}#p-home > .chips .chip b{color:var(--c-pri-tx)!important}' +
    'body{word-break:keep-all;overflow-wrap:break-word}table th{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  var SKIP = '#msgs, .bub, #ofeed, .cd-r, .cd-v, .p2-c, .p2-b, .p2-t, .p2-st, .p2-safe, .ui3-ob, #ui-strip, .ui-row, input, textarea, select, button, label';
  function skel(root) {
    root.querySelectorAll('div, span').forEach(function (e) {
      if (e.children.length || e.dataset.ui3sk) return; var t = (e.textContent || '').trim();
      if (t === '불러오는 중…' || t === '불러오는 중...' || t === '읽는 중…') { e.dataset.ui3sk = 1; e.innerHTML = '<div class="ui3-sk" aria-label="불러오는 중"><i></i><i></i><i></i></div>'; }
    });
  }
  function fold(root) {
    root.querySelectorAll('.mt, .tip, .tip-tx, .desc').forEach(function (e) {
      if (e.dataset.ui3f || e.classList.contains('nofold') || e.closest(SKIP)) return;
      if (e.querySelector('button, input, select, textarea, a, .bt')) return;
      var t = (e.textContent || '').replace(/\s+/g, ' ').trim(); if (t.length < 90) return;
      e.dataset.ui3f = 1; e.classList.add('ui3-fold');
      var m = document.createElement('span'); m.className = 'ui3-more'; m.textContent = '더보기';
      m.onclick = function (ev) { ev.stopPropagation(); var o = e.classList.toggle('ui3-fold'); m.textContent = o ? '더보기' : '접기'; };
      e.parentNode.insertBefore(m, e.nextSibling);
    });
  }
  function cwTidy() {
    document.querySelectorAll('#p-cw .it .tx > b, #p-cw .it b').forEach(function (b) {
      if (b.dataset.ui3d) return; b.dataset.ui3d = 1; var r = (b.textContent || '').trim(); if (!/^\S{1,8}호$/.test(r)) return;
      var n = b.nextSibling; if (n && n.nodeType === 3 && n.nodeValue.trim().indexOf(r) === 0) n.nodeValue = ' ' + n.nodeValue.trim().slice(r.length).trim();
    });
  }
  function siteTidy() {
    var box = document.getElementById('offi-box'); if (!box || box.dataset.ui3s === box.innerHTML.length + '') return;
    var card = [].slice.call(box.querySelectorAll('.it')).filter(function (x) { return /현장정보/.test((x.querySelector('.tx') || {}).textContent || ''); })[0]; if (!card) return;
    var rows = [].slice.call(card.querySelectorAll(':scope > .mt')).filter(function (m) { return /^•/.test((m.textContent || '').trim()); }); if (!rows.length) return;
    var g = document.createElement('div'); g.className = 'ui3-site'; var empty = [];
    rows.forEach(function (m) {
      var tx = (m.textContent || '').replace(/^•\s*/, ''), k = tx.split(':')[0].trim(), b = m.querySelector('b'), isE = /비어 있음/.test(b ? b.textContent : '');
      var links = [].slice.call(m.querySelectorAll('a'));
      var html = '<span>' + k + '</span><b>' + (isE ? '<span style="color:#9CA3AF;font-weight:500">—</span>' : (b ? b.innerHTML : '')) + '</b><div></div>';
      var tmp = document.createElement('div'); tmp.innerHTML = html; var cells = [].slice.call(tmp.children);
      links.forEach(function (a) { a.style.marginLeft = '6px'; cells[2].appendChild(a); });
      if (isE) { cells.forEach(function (c) { c.style.display = 'none'; c.dataset.ui3e = 1; }); empty.push(k); }
      cells.forEach(function (c) { g.appendChild(c); }); m.remove();
    });
    var bt = card.querySelector(':scope > .bt'); card.insertBefore(g, bt || null);
    if (empty.length) {
      var btn = document.createElement('button'); btn.className = 'ui3-gap'; btn.textContent = '빈 칸 ' + empty.length + '개 채우기 ▾';
      btn.onclick = function () { g.querySelectorAll('[data-ui3e]').forEach(function (c) { c.style.display = ''; }); btn.remove(); };
      card.insertBefore(btn, bt || null);
    }
    box.dataset.ui3s = box.innerHTML.length + '';
  }
  function dupTidy(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, re = /(\d{1,5}호)\s+\1/g;
    while ((n = w.nextNode())) { if (re.test(n.nodeValue)) { re.lastIndex = 0; var p = n.parentNode; if (p && !p.closest('input,textarea,#msgs,.bub')) n.nodeValue = n.nodeValue.replace(re, '$1'); } re.lastIndex = 0; }
    document.querySelectorAll('.it .tx > b').forEach(function (b) { var r = (b.textContent || '').match(/(\d{1,5}호)\s*$/), nx = b.nextSibling; if (r && nx && nx.nodeType === 3 && nx.nodeValue.trim().indexOf(r[1]) === 0) nx.nodeValue = ' ' + nx.nodeValue.trim().slice(r[1].length).trim(); });
  }
  function orgTidy() {
    var b = document.getElementById('org-box'); if (!b || b.classList.contains('hide') || b.querySelector('.ui3-org-t')) return;
    var kids = [].slice.call(b.childNodes); if (kids.length < 3) return;
    var head = document.createElement('div'); head.className = 'ui3-org-t'; head.innerHTML = '<div><b>조직 설정</b> <span class="mt">책임자 전용 · 책임자·위임·보고선·규칙</span></div><em>열기 ▾</em>';
    var body = document.createElement('div'), op0 = !!window.__orgOpen; body.style.display = op0 ? '' : 'none'; if (op0) head.querySelector('em').textContent = '접기 ▴';
    kids.forEach(function (k, i) { if (i < 2) { k.parentNode && k.remove(); } else body.appendChild(k); });
    head.onclick = function () { var o = body.style.display === 'none'; window.__orgOpen = o; body.style.display = o ? '' : 'none'; head.querySelector('em').textContent = o ? '접기 ▴' : '열기 ▾'; };
    b.appendChild(head); b.appendChild(body);
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var EP = { chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', clip: 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 2h6v4H9zM9 12h6M9 16h6', cal: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', card: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 17c.7-1.8 2.2-2.6 4-2.6s3.3.8 4 2.6M15 10h4M15 14h3', book: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z', check: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11', search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35', list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01' };
  var EMP = [[/^첫 글을 올려 보세요$/, 'chat', '아직 글이 없어요', '호실과 한 일을 적으면 업무일지에 자동으로 들어가요. 예: 1203호 변기 필밸브 교체', ['첫 글 쓰기', '#tx']], [/^진행 중인 민원 없음/, 'clip', '진행 중인 민원 없음', '같은 호실 예전 조치를 보여 주고 업무일지에 남겨요. 예: 805호 욕실 천장 누수', ['민원 적기', '#cw-x']], [/^앞으로 5주 안 공용 일정 없음$/, 'cal', '공용 일정 없음', '앞으로 5주 안 일정이 여기에 모여요. 예: 12월 10일 승강기 정기점검', ['일정 적기', '#p-cal #x']]];
  window.ui3Empty = function (icon, title, hint) { return '<div class="empty ui3-empty" data-ui3e="1"><div class="ui3-ei"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + (EP[icon] || EP.clip) + '"/></svg></div><b>' + esc(title) + '</b>' + (hint ? '<span>' + esc(hint) + '</span>' : '') + '</div>'; };
  function emptyTidy() {
    document.querySelectorAll('.empty, .cd-e, .j2-empty, .a2-none').forEach(function (e) {
      if (e.dataset.ui3e || e.children.length) return; var t = (e.textContent || '').trim();
      for (var i = 0; i < EMP.length; i++) if (EMP[i][0].test(t)) { var tmp = document.createElement('div'); tmp.innerHTML = ui3Empty(EMP[i][1], EMP[i][2], EMP[i][3]); var ne0 = tmp.firstChild; if (EMP[i][4]) { var A = EMP[i][4], ab = document.createElement('button'); ab.type = 'button'; ab.className = 'm ui3-ea'; ab.textContent = A[0]; ab.onclick = function () { var f = document.querySelector(A[1]); if (f) { f.scrollIntoView({ block: 'center' }); f.focus(); } }; ne0.appendChild(ab); ne0.dataset.act = '1'; } e.replaceWith(ne0); return; }
      if (!t || /불러오는 중/.test(t)) return; var dash = t.indexOf(' — '), hint = ''; if (dash > 0) { hint = t.slice(dash + 3).trim(); t = t.slice(0, dash).trim(); } if (t.length > 80 || hint.length > 120) return; var tg = /일정/.test(t) ? 'cal' : /대화|글/.test(t) ? 'chat' : /찾|검색/.test(t) ? 'search' : 'list'; var tt = t.replace(/[\s.]+$/, ''); var tmp2 = document.createElement('div'); tmp2.innerHTML = ui3Empty(tg, tt, hint); var ne = tmp2.firstChild; if (e.id) ne.id = e.id; e.replaceWith(ne);
    });
  }
  window.ui3Shift = function (nm) {
    try { var T = (typeof HR !== 'undefined' && HR && HR.team) || []; for (var i = 0; i < T.length; i++) if (T[i].name === nm) { hrEdit(i); return; } } catch (e) {}
    var el = document.getElementById('hr-team'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  function hrTidy() {
    var n = document.getElementById('rs-note'); if (!n) return; var t = (n.textContent || '').trim();
    if (/^근무형태 없는 사람:/.test(t)) {
      var ad = /관리 칸에서/.test(t), names = t.replace(/^근무형태 없는 사람:\s*/, '').split(' — ')[0], first = names.split(',')[0].trim();
      n.classList.add('ui3-note');
      n.innerHTML = '<div><b>근무형태를 안 정한 사람이 있어요</b><span>' + esc(names) + (ad ? ' — 정하면 근무표가 채워져요' : ' — 책임자에게 정해 달라고 하세요') + '</span></div>' + (ad ? '<button type="button" data-n="' + esc(first) + '" onclick="ui3Shift(this.dataset.n)">근무형태 정하기</button>' : '');
    } else if (!/^근무형태를 안 정한/.test(t)) n.classList.remove('ui3-note');
  }
  function tabName() { var t = document.getElementById('t-talk'); if (!t) return; var w = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) { if (/톡\s*$/.test(n.nodeValue) && n.nodeValue.replace(/[^가-힣]/g, '') === '톡') { n.nodeValue = n.nodeValue.replace('톡', '공유'); return; } } }
  function talkInfo() { var r = document.getElementById('rm-info'); if (!r || r.children.length) return; var t = r.textContent || ''; if (/^\s*·\s*/.test(t)) { var v = t.replace(/^\s*·\s*/, ''); r.textContent = /^\d+명/.test(v) ? '참여 ' + v : v; } }
  try { if (typeof tab === 'function') { var _t3 = tab; tab = function (t) { return _t3(t === 'team' ? 'mem' : t); }; } } catch (e) {}
  function obTag() { try { return window.__CDP && window.__CDP.siteTag ? String(window.__CDP.siteTag() || '') : ''; } catch (e) { return ''; } }
  function obKey() { var t = obTag(); return 'ui3ob:' + (t || String(__LS || '').replace(/[^\w]/g, '').slice(-16)); }
  function obGet() { var o; try { o = JSON.parse(localStorage.getItem(obKey()) || '{}') || {}; } catch (e) { o = {}; } try { var t = obTag(); if (t && localStorage.getItem('sl:ob1:' + t)) o.s9 = 1; } catch (e) {} return o; }
  function obSet(o) { try { localStorage.setItem(obKey(), JSON.stringify(o)); } catch (e) {} }
  window.ui3Step = function (i) {
    var o = obGet(); o['s' + i] = 1; obSet(o);
    try { if (i === 9) ajAddForm(); else if (i === 1) tab('offi'); else if (i === 2) { DATK = '자동'; datOpen(); } else if (i === 3) tab('mem'); else if (i === 4) cardOpen(); else if (i === 5) briefOpen(); else if (i === 6) ntfOpen(); else if (i === 7) aiOpen(); else if (i === 8) ugdPick(); } catch (e) {}
    setTimeout(onboard, 50);
  };
  window.ui3Hide = function () { var o = obGet(); o.hide = 1; obSet(o); var c = document.getElementById('ui3-ob'); if (c) c.remove(); };
  function onboard() {
    var home = document.getElementById('p-home'); if (!home || !/m=team/.test(__LS)) return;
    var adm = false; try { adm = typeof ADMIN !== 'undefined' && !!ADMIN; } catch (e) {}
    var o = obGet(), old = document.getElementById('ui3-ob'), LCM = false;
    try { LCM = !!(window.__SL && __SL.me && (__SL.me() || {}).lc); } catch (e) {}
    var S = [[9, '오늘 한 일 한 줄 적기', '적으면 오늘 업무일지에 자동으로 들어가요', typeof ajAddForm === 'function'], [1, '현장 정보 넣기', '현장명·주소·관리자 — 한 번 넣으면 모든 서식에 들어가요', adm && !(typeof TERMS !== 'undefined' && TERMS && (TERMS.off || []).indexOf('offi') >= 0)], [5, '빠른 현장 파악', '쌓인 일지·민원·법정 기한을 한 장으로 봐요', adm], [2, '쌓인 서류 한 번에 정리', '드라이브 폴더 주소만 넣으면 종류별로 나눠 줘요', adm], [3, '직원 초대하기', '링크 하나 보내면 같은 방에서 일해요', adm], [4, '명함 한 장 찍어 보기', '업체 연락처가 자동으로 정리돼요', true], [6, '알림 방법 정하기', '무슨 일을 메일로, 무슨 일을 앱 알림으로 받을지', adm], [8, '민원·사고 해결방법 보기', '누수·정전 같은 24가지, 긴급 번호가 먼저', true], [7, 'AI 도움 살펴보기', '기록 확인을 돕는 AI · 기본 꺼짐 · 내 AI 연결', adm]].filter(function (x) { return x[3] && !(LCM && /^[2367]$/.test(String(x[0]))); }).slice(0, 3);
    var done = S.filter(function (x) { return o['s' + x[0]]; }).length;
    if (o.hide || done === S.length) { if (old) old.remove(); return; }
    var h = '<h4>시작하기 <small>' + done + ' / ' + S.length + '</small></h4><div class="ui3-bar"><i style="width:' + Math.round(done / S.length * 100) + '%"></i></div>' +
      S.map(function (x, n) { var ok = !!o['s' + x[0]]; return '<div class="ui3-step' + (ok ? ' ok' : '') + '" onclick="ui3Step(' + x[0] + ')"><i>' + (ok ? '✓' : (n + 1)) + '</i><div><b>' + x[1] + '</b><span>' + x[2] + '</span></div><em>›</em></div>'; }).join('') +
      '<div style="display:flex;justify-content:space-between"><button class="ui3-x" onclick="ui3Hide()">다음에 할게요</button><button class="ui3-x ui3-who" onclick="whoOpen()">누가 쓰면 좋을까요 ›</button></div>';
    if (old) { if (old.dataset.h !== h) { old.innerHTML = h; old.dataset.h = h; } return; }
    var c = document.createElement('div'); c.id = 'ui3-ob'; c.className = 'ui3-ob'; c.innerHTML = h; c.dataset.h = h;
    var anchor = document.getElementById('ui-strip') || home.firstChild; home.insertBefore(c, anchor);
  }


  function headRole() {
    var me = document.getElementById('me'); if (!me) return; var w = document.createTreeWalker(me, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { var v = n.nodeValue, t = v.replace(/(^|·\s*)(소유자|관리자)(?=\s*$|\s*·)/g, '$1책임자').replace(/책임자(\s*·\s*책임자)+/g, '책임자'); if (t !== v) n.nodeValue = t; }
  }
  function docTerms() {
    document.querySelectorAll('.ph-bx > b, #mbox > b').forEach(function (b) { var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (/^\s*필수 서류\s*$/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace('필수 서류', '법정 서류'); });
    document.querySelectorAll('#p-home label, #p-home button').forEach(function (el) { if (el.children.length) return; var v = el.textContent; if (v === '호실 검색') el.textContent = '호실 찾기'; else if (v === '검색' && el.tagName === 'BUTTON') el.textContent = '찾기'; });
  }



  function adminNav() {
    var nav = document.querySelector('nav'), memo = nav && nav.querySelector('a[data-p=memo]'); if (!memo) return;
    var nt = document.getElementById('nav-team'), ven = nav.querySelector('a[data-p=ven]');
    if (ven && !ven.classList.contains('ui3-off')) ven.classList.add('ui3-off');
    if (nt) {
      if (!nt.classList.contains('ui3-off')) nt.classList.add('ui3-off');
      var ni = nt.querySelector('i'), n = ni && ni.style.display !== 'none' ? (ni.textContent || '').trim() : '', mi = memo.querySelector('i.ui3-nb');
      if (n && n !== '0') { if (!mi) { mi = document.createElement('i'); mi.className = 'ui3-nb'; memo.appendChild(mi); } if (mi.textContent !== n) mi.textContent = n; } else if (mi) mi.remove();
      var pm = document.getElementById('p-memo'), lab = (nt.textContent || '').replace(/\d+\s*$/, '').trim() || '업무공유';
      if (pm && !document.getElementById('ui3-mseg')) { var sg = document.createElement('div'); sg.id = 'ui3-mseg'; sg.className = 'seg ui3-mseg'; sg.innerHTML = '<button type="button" class="on" aria-pressed="true">내 메모</button><button type="button" aria-pressed="false"></button>'; sg.lastChild.onclick = function () { nt.click(); }; pm.insertBefore(sg, pm.firstChild); }
      var sb = document.querySelector('#ui3-mseg button:last-child'); if (sb) { var t2 = lab + (n && n !== '0' ? ' ' + n : '') + ' ›'; if (sb.textContent !== t2) sb.textContent = t2; }
    }
    var pt = document.getElementById('p-tool');
    if (ven && pt && !document.getElementById('ui3-ven')) { var vb = document.createElement('button'); vb.type = 'button'; vb.id = 'ui3-ven'; vb.className = 'm ui3-ven'; vb.innerHTML = '<span>업체 연락처</span><em aria-hidden="true">›</em>'; vb.onclick = function () { try { show('ven'); } catch (e) {} var t = document.querySelector('nav a[data-p=tool]'); if (t) t.classList.add('on'); }; pt.insertBefore(vb, pt.firstChild); }
  }

  window.ui3HealthText = function (h, local) {
    if (h == null) return '점검 결과를 받지 못했어요';
    if (typeof h !== 'object') return String(h);
    var NA = /업로드|자동 작업\(|수신이 꺼져|업무일지가 한 번도 안 들어왔/, items = (h.items || []).filter(function (x) { return x && !(local && NA.test(String(x.t || ''))); });
    var L = ['점검 시각: ' + (h.at || '-')];
    if (!items.length) L.push('모두 정상이에요');
    items.forEach(function (x) { L.push((x.lv === 'r' ? '확인 필요: ' : '살펴보기: ') + String(x.t || '') + (x.d ? ' — ' + String(x.d) : '')); });
    if (local) L.push('회사 PC 업로드·자동 실행: 해당 없음 (폰 안 모드)');
    return L.join('\n');
  };
  function healthFix() { if (window.health && window.health.__ui3 || !document.querySelector('button[onclick="health()"]')) return; var f = window.health = function () {
    try { toast('점검 중…', 20000); } catch (e) {}
    var LCM = false; try { LCM = !!(window.__SL && __SL.me && (__SL.me() || {}).lc); } catch (e) {}
    run('appApi', ['health', {}], function (h) { var t = document.getElementById('toast'); if (t) t.style.display = 'none'; var b = document.getElementById('brief'); if (b) { b.textContent = ui3HealthText(h, LCM); b.classList.remove('hide'); } });
  }; f.__ui3 = 1; }
  function emptyAct() {
    document.querySelectorAll('.ui3-empty:not([data-act])').forEach(function (e) {
      var h = (e.querySelector('span') || {}).textContent || '', m = h.match(/^\+\s*([가-힣A-Za-z·]{1,8})/); if (!m) { e.dataset.act = '0'; return; }
      var sec = e.closest('[id^=p-], .ph-bx, #mbox') || document.body;
      var t = [].slice.call(sec.querySelectorAll('button')).filter(function (b) { return b.offsetParent && !e.contains(b) && new RegExp('^\\+\\s*' + m[1]).test((b.textContent || '').trim()); })[0]; if (!t) return;
      e.dataset.act = '1'; var a = document.createElement('button'); a.type = 'button'; a.className = 'm ui3-ea'; a.textContent = '+ ' + m[1] + ' 추가'; a.onclick = function () { t.click(); }; e.appendChild(a);
    });
  }
  var busy = false, tm = null;
  function tidy() {
    if (busy) return; busy = true;
    try { skel(document.body); fold(document.body); cwTidy(); dupTidy(document.body); orgTidy(); siteTidy(); onboard(); emptyTidy(); emptyAct(); healthFix(); headRole(); docTerms(); adminNav();  hrTidy(); talkInfo(); tabName(); if (typeof window.aobDraw === 'function') window.aobDraw(); if (typeof window.endBandDraw === 'function') window.endBandDraw(); } catch (e) { try { window.__errNote && __errNote('ui3 · ' + e.message); } catch (x) {} }
    busy = false;
  }
  var mo = new MutationObserver(function () { if (busy) return; clearTimeout(tm); tm = setTimeout(tidy, 0); });
  function start() { tidy(); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else setTimeout(start, 0);
})();
(function () {
  if (window.__ui3late) return; window.__ui3late = 1;
  var LK = 'ui3late:' + String(__LS || '').slice(-12) + ':';
  var get = function (k, d) { try { var v = localStorage.getItem(LK + k); return v == null ? d : +v; } catch (e) { return d; } };
  var put = function (k, v) { try { localStorage.setItem(LK + k, String(Math.round(v))); } catch (e) {} };
  var SL = [{ id: 'ahealth', anchor: 'ui2-viewbtn', pos: 'before', d: 69, only: 'afv', mb: 10 }, { id: 'uni', box: 1, d: 251, only: 'afv' }, { id: 'saved-card', anchor: 'ui-strip', pos: 'before', d: 69, only: 'fv-grid', mb: 6 }, { id: 'who-card', anchor: 'ui3-ob', pos: 'append', d: 66, only: 'fv-grid' }];
  var st = document.createElement('style');
  st.textContent = '.ui3-late{border-radius:16px;background:linear-gradient(90deg,var(--ln,#E5E7EB) 0,rgba(148,163,184,.12) 40px,var(--ln,#E5E7EB) 80px);background-size:200px 100%;animation:ui3sh 1.2s linear infinite;opacity:.55;margin:0 0 12px}';
  (document.head || document.documentElement).appendChild(st);
  var T0 = Date.now(), done = {};
  function tick() {
    var late = Date.now() - T0 > 9000;
    SL.forEach(function (s) {
      if (done[s.id]) return;
      if (s.only && !document.getElementById(s.only)) { if (Date.now() - T0 > 3000) done[s.id] = 1; return; }
      var el = document.getElementById(s.id), h = get(s.id, s.d);
      if (s.box) {
        if (!el) return;
        if (el.children.length && el.offsetHeight) { el.classList.remove('ui3-late'); el.style.minHeight = ''; put(s.id, el.offsetHeight); done[s.id] = 1; return; }
        if (late) { el.classList.remove('ui3-late'); el.style.minHeight = ''; put(s.id, 0); done[s.id] = 1; return; }
        if (h > 0 && !el.classList.contains('ui3-late')) { el.classList.add('ui3-late'); el.style.minHeight = h + 'px'; }
        return;
      }
      var sk = document.getElementById(s.id + '-sk');
      if (el && el.offsetHeight) { if (sk) sk.remove(); put(s.id, el.offsetHeight); done[s.id] = 1; return; }
      if (late) { if (sk) sk.remove(); put(s.id, 0); done[s.id] = 1; return; }
      if (sk || !(h > 0)) return;
      var an = document.getElementById(s.anchor); if (!an || !an.offsetParent) return;
      sk = document.createElement('div'); sk.id = s.id + '-sk'; sk.className = 'ui3-late'; sk.style.height = h + 'px'; if (s.mb != null) sk.style.marginBottom = s.mb + 'px'; sk.setAttribute('aria-hidden', 'true');
      if (s.pos === 'before') an.parentNode.insertBefore(sk, an); else if (s.pos === 'prepend') an.insertBefore(sk, an.firstChild); else an.appendChild(sk);
    });
    if (Object.keys(done).length < SL.length && Date.now() - T0 < 15000) setTimeout(tick, 120); else if (lmo) lmo.disconnect();
  }
  var lmo = window.MutationObserver ? new MutationObserver(function () { SL.forEach(function (s) { if (s.box || done[s.id]) return; var el = document.getElementById(s.id), sk = document.getElementById(s.id + '-sk'); if (el && sk) sk.remove(); }); }) : null;
  if (lmo) lmo.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(tick, 0); }); else setTimeout(tick, 0);
})();
(function () {
  if (window.__dlg) return; window.__dlg = 1;
  function has(n, mark) { try { const f = window[n]; return typeof f === 'function' && (!mark || String(f).indexOf(mark) >= 0); } catch (e) { return false; } }
  function put(n, fn) { try { window[n] = fn; } catch (e) {} }
  const D10_ = () => { try { return D10(); } catch (e) { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); } };
  function go() {
    if (typeof uiForm !== 'function') return;
    if (has('del', "run('del'")) put('del', function (i) {
      const x = L[i];
      uiConfirm({ title: '공용 일정을 삭제할까요?', msg: x.d + ' ' + (x.tm || '종일') + ' ' + x.t + (x.who ? ' (' + x.who + ')' : ''), help: '같은 현장 모두에게서 지워져요.', ok: '삭제', danger: true }, () => run('del', { id: x.id }, r => { draw(r); toast('삭제했어요'); }));
    });
    if (has('cwLog', "run('cwLog'")) put('cwLog', function (i, st) {
      const x = C[i], note = ($('cwn' + i) || {}).value || '';
      const send = () => run('cwLog', { no: x.no, st: st, note: note }, r => { cwDraw(r); toast(st === '완료' ? '완료 처리했어요' : '기록했어요'); });
      if (st === '취소') return uiConfirm({ title: '취소로 닫을까요?', msg: '#' + x.no + ' ' + (x.ho ? x.ho + '호 ' : '') + String(x.t || '').slice(0, 40), help: '잘못 적은 민원만 닫아요. 지우지 않고 기록에 남고, [취소 되돌리기]로 다시 열 수 있어요.', ok: '취소로 닫기' }, send);
      if (st !== '완료') return send();
      uiConfirm({ title: '완료로 바꿀까요?', msg: '#' + x.no + ' ' + (x.ho ? x.ho + '호 ' : '') + String(x.t || '').slice(0, 40), ok: '완료로 바꾸기' }, send);
    });
    else if (has('cwLog', "['cwLog'")) put('cwLog', function (i, st) {
      const x = CW[i], note = ($('cwn') || {}).value || '';
      const send = () => run('appApi', ['cwLog', { no: x.no, st: st, note: note }], r => { mClose(); cwHome(r.cw); if (st === '완료') { window._lx = { d: String(x.at).slice(5, 10), t: (x.ho ? x.ho + '호 ' : '') + x.t, a: note, c: '' }; toast('완료했어요<button onclick="pc()">사례로</button>', 8000); } else toast('기록했어요'); });
      if (st === '취소') return uiConfirm({ title: '취소로 닫을까요?', msg: '#' + x.no + ' ' + (x.ho ? x.ho + '호 ' : '') + String(x.t || '').slice(0, 40), help: '잘못 적은 민원만 닫아요. 지우지 않고 기록에 남고, [취소 되돌리기]로 다시 열 수 있어요.', ok: '취소로 닫기' }, send);
      if (st !== '완료') return send();
      uiConfirm({ title: '완료로 바꿀까요?', msg: '#' + x.no + ' ' + (x.ho ? x.ho + '호 ' : '') + String(x.t || '').slice(0, 40), ok: '완료로 바꾸기' }, send);
    });
    if (has('memKick', 'memberKick')) put('memKick', function (i) {
      const m = M[i];
      uiForm({ title: m.name + ' 님을 내보낼까요?', help: '이 사람 링크가 바로 끊겨요. 기록은 남아요.', ok: '내보내기', danger: true, fields: [{ k: 'why', label: '사유', value: '퇴사', required: true }] }, (v, done) => run('memberKick', { row: m.row, why: v.why }, r => { done(); memDraw(r); toast(m.name + ' 님을 내보냈어요. 링크가 끊겼어요'); }));
    });
    if (has('memRole', 'memberRole')) put('memRole', function (i) {
      const m = M[i], to = m.role === '관리자' ? '직원' : '관리자';
      uiConfirm({ title: m.name + ' 님을 ' + to + '(으)로 바꿀까요?', help: to === '관리자' ? '관리자는 직원 추가·내보내기를 할 수 있어요.' : '', ok: to + '(으)로 바꾸기' }, () => run('memberRole', { row: m.row, role: to }, r => { memDraw(r); toast(m.name + ' 님을 ' + to + '(으)로 바꿨어요'); }));
    });
    if (has('memRenew', 'memberRenew')) put('memRenew', function (i) {
      const m = M[i];
      uiConfirm({ title: '링크를 새로 만들까요?', msg: m.name + ' 님', help: '예전 링크는 끊겨요. 링크를 잃어버렸거나 남에게 넘어갔을 때 쓰세요.', ok: '새로 만들기' }, () => run('memberRenew', { row: m.row }, r => { memDraw(r); const j = M.findIndex(x => x.row === m.row); if (j >= 0) memShare(j); }));
    });
    if (has('memBack', 'memberBack')) put('memBack', function (i) {
      const m = M[i];
      uiConfirm({ title: m.name + ' 님을 다시 추가할까요?', help: '새 링크가 만들어져요.', ok: '다시 추가' }, () => run('memberBack', { row: m.row }, r => { memDraw(r); const j = M.findIndex(x => x.row === m.row); if (j >= 0) memShare(j); }));
    });
    if (has('memShare')) { const _ms = window.memShare; put('memShare', function (i) { const m = M[i]; const u = m.url; const txt = m.name + '님 업무 메모 개인 링크예요. 다른 사람에게 주지 마세요.'; const cp = () => uiCopy(m.name + ' 님 링크', u, m.name + ' 님에게만 보내세요.'); try { if (navigator.share) { navigator.share({ title: '업무 메모', text: txt, url: u }).catch(cp); return; } } catch (e) {} cp(); }); }
    if (has('teamShare')) put('teamShare', function () { const u = window._tu; const cp = () => uiCopy('현장 공용 페이지 링크', u, '복사해서 보내세요.'); try { if (navigator.share) { navigator.share({ title: '현장 공용 페이지', text: '민원·공용일정 같이 써요', url: u }).catch(cp); return; } } catch (e) {} cp(); });
    if (has('lvReq', 'needSig')) put('lvReq', function () {
      const p = { act: '신청', from: $('lv-f').value, to: $('lv-t').value || $('lv-f').value, kind: $('lv-k').value, days: $('lv-n').value, why: $('lv-w').value };
      if (!p.from) { toast('시작 날짜를 골라 주세요'); try { $('lv-f').focus(); } catch (e) {} return; }
      uiConfirm({ title: '휴가를 신청할까요?', msg: p.from + (p.to !== p.from ? ' ~ ' + p.to : '') + ' · ' + p.kind + ' · ' + (p.days ? p.days + '일' : '일수는 책임자가 정해요'), help: '관리자 승인 후 근무표·공용 일정에 들어가요.', ok: '신청' }, () => needSig('휴가신청서', s => { p.sig = s; lvGo(p); }));
    });
    if (has('lvAct', 'hrLeave')) put('lvAct', function (no, act) {
      const go2 = () => { if (act === '승인') { needSig('휴가신청서', s => run('hrLeave', { act: act, no: no, sig: s }, h => { hrDraw(h); rsLoad(); toast('승인했어요'); })); return; } run('hrLeave', { act: act, no: no }, h => { hrDraw(h); rsLoad(); toast(act + ' 처리했어요'); }); };
      if (act === '반려' || act === '승인') return go2();
      uiConfirm({ title: '휴가를 ' + act + '할까요?', ok: act, danger: /취소|삭제/.test(act) }, go2);
    });
    if (has('rqAct', 'hrReq')) put('rqAct', function (no, act) {
      const go2 = () => run('hrReq', { no: no, act: act }, h => { hrDraw(h); rsLoad(); toast(act + ' 처리했어요'); });
      if (act === '반려' || act === '승인') return go2();
      uiConfirm({ title: '근무 변경을 ' + act + '할까요?', ok: act, danger: /취소|삭제/.test(act) }, go2);
    });
    if (has('otAct', 'hrOt')) put('otAct', function (no, act) {
      const go2 = () => { const s = $('op-' + no); run('hrOt', { no: no, act: act, pay: s ? s.value : '' }, h => { hrDraw(h); rsLoad(); toast(act + ' 처리했어요'); }); };
      if (act === '반려' || act === '승인') return go2();
      uiConfirm({ title: '특근을 ' + act + '할까요?', ok: act, danger: /취소|삭제/.test(act) }, go2);
    });
    if (has('otReq', 'hrOt')) put('otReq', function () {
      const p = { act: '신청', date: $('ot-d').value, from: $('ot-f').value, to: $('ot-t').value, kind: $('ot-k').value, pay: $('ot-p').value, what: $('ot-w').value, name: $('ot-n').classList.contains('hide') ? '' : $('ot-n').value };
      if (!p.date || !p.from || !p.to) { toast('날짜와 시작·끝 시간을 넣어 주세요'); return; }
      uiConfirm({ title: '특근을 올릴까요?', msg: (p.name || '내') + ' 특근 · ' + p.date + ' ' + p.from + '~' + p.to + ' · ' + p.kind + ' · ' + p.pay, ok: '올리기' }, () => run('hrOt', p, h => { hrDraw(h); $('ot-w').value = ''; toast('특근을 올렸어요'); }));
    });
    if (has('hrJoin', 'hrSet')) put('hrJoin', function () {
      uiForm({ title: '입사일', help: '연차가 입사일 기준으로 계산돼요.', fields: [{ k: 'v', label: '입사일', type: 'date', value: (HR && HR.leave && HR.leave.join) || '', required: true }] }, (v, done) => run('hrSet', { join: v.v }, h => { done(); hrDraw(h); toast('입사일을 저장했어요'); }));
    });
    if (has('rsEdit', 'hrChange')) put('rsEdit', function (d, n) {
      const cur = (RS.days.find(x => x.d === d) || { cells: {} }).cells[n] || '', sv = (RS.shifts || []).map(x => x.v);
      const opts = [['', '비우기']].concat(sv.map(x => [x, x])); if (cur && sv.indexOf(cur) < 0) opts.push([cur, cur]);
      uiForm({ title: d + ' ' + n, help: '관리자는 바로 바뀌고, 내 칸은 윗사람 승인 후 반영돼요.', ok: '변경 요청', fields: [{ k: 'val', label: '근무', type: 'chips', options: opts, value: cur }, { k: 'why', label: '사유', placeholder: '예: 오주임과 교대' }] },
        (v, done) => run('hrChange', { date: d, name: n, val: v.val, why: v.why || '', part: $('rs-p').value }, x => { done(); rsDraw(x); toast(E(x.msg || '요청했어요'), 4000); run('hrMe', {}, hrDraw); }));
    });
    if (has('hrEdit', 'hrSet')) put('hrEdit', function (i) {
      const t = HR.team[i], pts = HR.org.parts.map(p => p.name), CR = HR.crews || [], PT = HR.patterns || [];
      const F = [];
      if (pts.length > 1) F.push({ k: 'part', label: '파트', type: 'select', options: pts, value: t.part || pts[0], required: true });
      F.push({ k: 'title', label: '직책', value: t.title || '', placeholder: '예: 주임, 대리, 과장, 팀장' });
      F.push({ k: 'join', label: '입사일', type: 'date', value: t.join || '' });
      if (CR.length) F.push({ k: 'crew', label: '근무조', type: 'select', options: [['', '조 없음 (개인 패턴)']].concat(CR.map(c => [c.name, c.name])), value: t.crew || '', hint: '조에 넣으면 조의 근무패턴·시작일을 따라가요.' });
      const pOpts = [['', '정하지 않음']].concat(PT.map(p => [p.name, p.name + (p.seq ? ' (' + p.seq.join('·') + ')' : '')])); if (t.type && !PT.some(p => p.name === t.type)) pOpts.push([t.type, t.type + ' (목록에 없음)']);
      F.push({ k: 'type', label: '근무패턴', type: 'select', options: pOpts, value: t.type || ((PT[0] || {}).name || ''), hint: '조가 있으면 무시돼요. 패턴은 조직 설정의 근무패턴에서 추가해요.' });
      F.push({ k: 'base', label: '패턴 시작일', type: 'date', value: t.base || D10_(), hint: '순환 패턴의 첫 근무를 한 날 하루', check: (b, a) => { const pp = PT.find(p => p.name === a.type); return !a.crew && pp && pp.seq && !b ? '순환 패턴은 시작일이 필요해요' : ''; } });
      F.push({ k: 'adj', label: '연차 조정 일수', type: 'number', value: t.adj || '', placeholder: '예: -1', hint: '결근 등으로 줄이거나 늘릴 일수' });
      uiForm({ title: t.name + ' 님 근무 정보', help: '근무형태를 정하면 근무표가 채워져요.', fields: F }, (v, done) => {
        const pp = PT.find(p => p.name === v.type), cw = v.crew || '';
        run('hrSet', { name: t.name, join: v.join, crew: cw, type: cw ? (t.type || '') : v.type, base: cw ? (t.base || '') : (pp && pp.seq ? v.base : (t.base || '')), adj: v.adj, part: pts.length > 1 ? v.part : undefined, title: v.title }, h => { done(); hrDraw(h); rsLoad(); toast('저장했어요'); });
      });
    });
    if (has('calDel', "['calDel'")) put('calDel', function (i) {
      const x = CAL[i], line = x.d + ' ' + (x.tm || '종일') + ' ' + x.t;
      if (x.shared) return uiConfirm({ title: '공용 일정을 삭제할까요?', msg: line, help: '같은 현장 모두에게서 지워져요.', ok: '삭제', danger: true }, () => run('appApi', ['calDel', { id: x.id, shared: true }], a => { CAL = a; drawCal(); toast('삭제했어요'); }));
      const send = () => run('appApi', ['calDel', { id: x.id, force: !x.mine }], a => { CAL = a; drawCal(); drawNow(); toast('삭제했어요'); });
      if (x.mine) return uiConfirm({ title: '일정을 삭제할까요?', msg: x.t, ok: '삭제', danger: true }, send);
      uiConfirm({ title: '직접 만든 일정을 삭제할까요?', msg: line, help: '자동화가 만든 일정이 아니에요. 구글 캘린더에서도 완전히 지워져요.', ok: '삭제', danger: true }, send);
    });
    if (has('pmDone', 'pmDone')) put('pmDone', function (i) { const x = PM[i]; uiConfirm({ title: '오늘 했다고 기록할까요?', msg: x.n + ' ' + x.w, ok: '기록' }, () => run('appApi', ['pmDone', { row: x.row, nw: x.n + '|' + x.w }], a => { PM = a; drawPm(); drawNow(); window._PMU = x.row; toast('기록했어요. 업무일지에도 적어 두세요 <button onclick="pmUndo()">되돌리기</button>', 8000); })); });
    if (has('lgDone', 'legalDone')) put('lgDone', function (i) { const x = LG[i]; uiConfirm({ title: '완료 처리할까요?', msg: x.n + ' (' + x.due + ')', help: '다음 기한으로 넘어가요.', ok: '완료' }, () => run('appApi', ['legalDone', { row: x.row, due: x.due }], a => { LG = a; drawLg(); drawNow(); toast('완료했어요. 다음 기한으로 넘겼어요'); })); });
    if (has('vHide', 'vendHide')) put('vHide', function (i) { const x = VN[i]; uiConfirm({ title: '목록에서 뺄까요?', msg: x['업체'], help: '기록에는 남고 사용 N으로 바뀌어요.', ok: '빼기', danger: true }, () => run('appApi', ['vendHide', { row: x.row, old: x['업체'] }], a => { VN = a; drawVen(); mClose(); toast('목록에서 뺐어요'); })); });
    if (has('teamUninv', 'teamUninvite')) put('teamUninv', function (em) { uiConfirm({ title: '공용 캘린더에서 뺄까요?', msg: em, ok: '빼기', danger: true }, () => run('appApi', ['teamUninvite', { email: em }], t => { drawTeam(t); toast('뺐어요'); })); });
    if (has('teamRenew', 'teamRenew')) put('teamRenew', function () { uiConfirm({ title: '공용 링크를 새로 만들까요?', help: '예전 링크는 바로 안 열려요. 남은 사람들에게 새 링크를 다시 보내야 해요.', ok: '새로 만들기' }, () => run('appApi', ['teamRenew', {}], t => { drawTeam(t); toast('새 링크를 만들었어요. 다시 보내 주세요', 5000); })); });
    if (has('pn', 'pendApi')) put('pn', function (i) { const x = PD[i]; uiForm({ title: '미결 메모', help: x.t || '', fields: [{ k: 'n', label: '메모', type: 'textarea', value: x.note || '', placeholder: '예: 12/1 업체 방문' }] }, (v, done) => run('pendApi', ['note', x.key, v.n], a => { done(); drawPend(a); toast('메모를 저장했어요'); })); });
    if (has('shiftPost', 'shiftPost')) put('shiftPost', function () { uiConfirm({ title: '인계 요약을 올릴까요?', help: '같은 현장 팀원 모두 봐요. 개인 일정은 빠져요.', ok: '올리기' }, () => run('appApi', ['shiftPost', {}], () => { mClose(); toast('인계 요약을 올렸어요'); })); });
    if (has('mvDel', 'mvUnmark')) put('mvDel', function (k) { uiConfirm({ title: '이 항목을 뺄까요?', ok: '빼기', danger: true }, () => run('appApi', ['mvUnmark', { ho: MV.ho, key: k }], mvDraw)); });
    if (has('devSend', 'devReq')) put('devSend', function () { const t = $('dev-x').value.trim(); if (t.length < 5) { toast('내용을 조금 더 적어 주세요'); return; } uiConfirm({ title: '개발자에게 보낼까요?', msg: t.slice(0, 200), ok: '보내기' }, () => run('appApi', ['devReq', { text: t }], () => { $('dev-x').value = ''; toast('보냈어요. 고마워요'); })); });
    if (has('fmDel', 'formDel')) put('fmDel', function (i) { uiConfirm({ title: '기본 양식으로 돌아갈까요?', msg: FM[i].type + ' 회사 양식을 빼요.', ok: '양식 빼기', danger: true }, () => run('appApi', ['formDel', { type: FM[i].type }], a => { fmDraw(a); toast('기본 양식으로 돌아갔어요'); })); });
    if (has('aiOff', 'aiSet')) put('aiOff', function () { uiConfirm({ title: 'AI 연결을 끊을까요?', help: '저장된 키도 지워져요.', ok: '연결 끊기', danger: true }, () => run('appApi', ['aiSet', { off: true }], a => { AI = a; aiLoad(); mClose(); toast('연결을 끊었어요'); })); });
    if (has('aiCopy')) put('aiCopy', function () { const t = window._aa || ''; try { navigator.clipboard.writeText(t).then(() => toast('복사했어요'), () => uiCopy('복사', t)); } catch (e) { uiCopy('복사', t); } });
    if (has('setCopy')) put('setCopy', function (u) { try { navigator.clipboard.writeText(u).then(() => toast('복사했어요. 관리실 PC 브라우저에 붙여 넣고 즐겨찾기 하세요'), () => uiCopy('주소 복사', u)); } catch (e) { uiCopy('주소 복사', u); } });
    if (has('qrType', 'qrGo')) put('qrType', function () { uiAsk('QR 코드 직접 넣기', '스티커 아래 코드', '', c => qrGo(c), { field: { placeholder: '예: Q0001' } }); });
    if (has('qrNote', 'qrNote')) put('qrNote', function () { const r = window._qr; uiAsk(r.name, r.kind === '순찰' ? '순찰 특이사항' : '한 일·특이사항', '', (t, done) => run('appApi', ['qrNote', { code: r.code, text: t }], x => { done(); qrDraw(x); }), { field: { type: 'textarea' } }); });
    if (has('stMv', 'stMove')) put('stMv', function (i, s) {
      const x = ST[i]; const F = [{ k: 'n', label: (s < 0 ? '사용' : '입고') + ' 수량', type: 'number', value: '1', required: true, check: v => (+v ? '' : '0이 아닌 숫자를 넣어 주세요') }]; if (s < 0) F.push({ k: 'm', label: '어디에 썼나요', placeholder: '예: 812호 전등' });
      uiForm({ title: x.n, fields: F }, (v, done) => { const d = Math.abs(+v.n) * s; run('appApi', ['stMove', { n: x.n, d: d, m: v.m || '' }], a => { done(); ST = a; stDraw(); toast(E(x.n) + ' ' + (d > 0 ? '+' : '') + d); }); });
    });
    if (has('uploadOpen', 'uploadOpen')) put('uploadOpen', function () { uiConfirm({ title: '회사 PC 업무일지를 다시 받을까요?', help: '현장을 바꾼 뒤라면 이전 회사 PC의 자동 업로드를 꺼 두었는지 확인하세요.', ok: '다시 받기' }, () => run('appApi', ['uploadOpen', {}], () => { toast('업로드 받기를 시작했어요'); loadCtl(); })); });
    if (has('pcCut', 'pcCut')) put('pcCut', function () { uiConfirm({ title: '회사 PC 업무일지를 그만 받을까요?', help: '업로드만 막히고 자료·알림·앱은 그대로예요. 언제든 다시 연결할 수 있어요.', ok: '그만 받기', danger: true }, () => run('appApi', ['pcCut', {}], c => { drawCtl(c); toast('회사 PC 연결을 끊었어요'); })); });
    if (has('sgDel', 'sigDel')) put('sgDel', function () { uiConfirm({ title: '도장·서명을 삭제할까요?', ok: '삭제', danger: true }, () => run('sigDel', {}, sgDraw)); });
    const yn = (a, b) => [['Y', a], ['N', b]];
    const csv = (L) => (L || []).join(', ');
    if (has('duEdit', 'hrDuty')) put('duEdit', function (row) {
      const d = row ? HR.duties.find(x => x.row === row) : { task: '', kind: '일반', who: '', sub: '', part: '', cycle: '', date: '', note: '' };
      const F = [{ k: 'task', label: '업무 이름', value: d.task, required: true }, { k: 'kind', label: '종류', type: 'chips', options: [['선임', '법정 선임 업무'], ['일반', '일반 업무']], value: d.kind === '선임' ? '선임' : '일반' },
        { k: 'who', label: '담당자', value: d.who, hint: '팀원: ' + HR.members.join(', ') }, { k: 'sub', label: '부담당', value: d.sub }];
      if (HR.org.parts.length > 1) F.push({ k: 'part', label: '파트', type: 'select', options: [['', '파트 없음']].concat(HR.org.parts.map(p => [p.name, p.name])), value: d.part || '' });
      F.push({ k: 'cycle', label: '주기', value: d.cycle, placeholder: '예: 매일, 월, 반기, 년, 수시' }, { k: 'date', label: '선임일', type: 'date', value: d.date, hint: '법정 선임 업무일 때만 저장돼요' }, { k: 'note', label: '비고', value: d.note });
      const save = (v, done) => run('hrDuty', { op: row ? 'edit' : 'add', row: row || '', old: row ? d.task : '', task: v.task, kind: v.kind, who: v.who, sub: v.sub, part: v.part || '', cycle: v.cycle, date: v.kind === '선임' ? v.date : '', note: v.note }, h => { done(); hrDraw(h); toast('저장했어요'); });
      uiForm({ title: row ? '업무 고치기' : '업무 추가', help: '업무분장표에 들어가요.', fields: F }, save);
      if (row) { const bx = document.querySelector('.uid-bt'); if (bx) { const b = document.createElement('button'); b.type = 'button'; b.className = 'uid-no'; b.style.color = '#DC2626'; b.textContent = '이 업무 삭제'; b.onclick = () => uiConfirm({ title: '이 업무를 삭제할까요?', msg: d.task, ok: '삭제', danger: true }, () => run('hrDuty', { op: 'del', row: row, old: d.task }, h => { hrDraw(h); toast('삭제했어요'); })); bx.appendChild(b); } }
    });
    if (has('orgSet', 'hrOrg')) put('orgSet', function (op, i) {
      const o = HR.org, p = i >= 0 ? o.parts[i] : null, hint = '팀원: ' + HR.members.join(', '); const q = { op: op };
      const send = (done) => run('hrOrg', q, h => { done && done(); hrDraw(h); rsLoad(); toast('저장했어요'); });
      if (op === 'add') return uiForm({ title: '파트 추가', fields: [{ k: 'n', label: '파트 이름', required: true, placeholder: '예: 전기, 기계, 소방, 영선' }, { k: 'l', label: '담당자', hint: '여러 명이면 쉼표. ' + hint }] }, (v, done) => { q.name = v.n.trim(); q.leads = v.l || ''; send(done); });
      if (op === 'rename') return uiForm({ title: '파트 이름 바꾸기', fields: [{ k: 'n', label: '새 이름', value: p.name, required: true, check: x => (x === p.name ? '지금 이름과 같아요' : '') }] }, (v, done) => { q.name = p.name; q.to = v.n.trim(); send(done); });
      if (op === 'del') return uiConfirm({ title: p.name + ' 파트를 삭제할까요?', help: '그 파트 사람은 파트 없음으로 바뀌어요.', ok: '삭제', danger: true }, () => { q.name = p.name; send(); });
      if (op === 'leads') return uiForm({ title: p.name + ' 담당자', fields: [{ k: 'n', label: '담당자', value: csv(p.leads), hint: '쉼표로 여러 명, 비우면 없음. ' + hint }] }, (v, done) => { q.name = p.name; q.leads = v.n; send(done); });
      if (op === 'heads') return uiForm({ title: '총괄(대표자)', fields: [{ k: 'n', label: '이름', value: csv(o.heads), hint: '쉼표로 여러 명. ' + hint }] }, (v, done) => { q.leads = v.n; send(done); });
      send();
    });
    if (has('jnEdit', 'hrjnSet')) put('jnEdit', function (i) {
      const j = i >= 0 ? HR.journals[i] : { name: '', mode: '폴더', rooms: '', teams: '', words: '', on: true };
      const F = [{ k: 'name', label: '일지 이름', value: j.name, required: true, placeholder: '예: 전기일지, 소방일지, 순찰일지' }];
      if (i >= 0) F.push({ k: 'chg', label: '저장 위치', type: 'chips', options: [['N', '그대로'], ['Y', '바꾸기']], value: 'N' });
      F.push({ k: 'mode', label: '저장 방식', type: 'chips', options: [['폴더', '폴더 (달마다 새 파일 자동 생성)'], ['파일', '파일 하나에 계속 쌓기']], value: j.mode || '폴더' }, { k: 'url', label: '연결할 드라이브 링크', placeholder: '비우면 새로 만들어요', hint: '저장 위치를 새로 정할 때만 써요' },
        { k: 'rooms', label: '넣을 대화방', value: j.rooms, hint: '쉼표, 비우면 전부. 방: ' + (HR.rooms || []).map(x => x.name).join(', ') }, { k: 'teams', label: '넣을 팀', value: j.teams, hint: '쉼표, 비우면 전부. 팀: ' + HR.org.parts.map(p => p.name).join(', ') }, { k: 'words', label: '이 단어가 들어간 글만', value: j.words, placeholder: '예: 소방, 감지기, 소화기', hint: '비우면 일지로 분류된 글 전부' });
      uiForm({ title: i >= 0 ? '일지 설정 고치기' : '일지 추가', fields: F }, (v, done) => {
        const q = { op: i >= 0 ? 'edit' : 'add', name: j.name || v.name.trim(), to: v.name.trim(), rooms: v.rooms, teams: v.teams, words: v.words, on: true };
        if (i < 0 || v.chg === 'Y') { q.mode = v.mode; if (v.url.trim()) q.url = v.url.trim(); else q.create = true; } else q.mode = j.mode;
        run('hrjnSet', q, h => { done(); hrDraw(h); toast('일지 설정을 저장했어요'); });
      });
    });
    if (has('gdEdit', 'gdSet')) put('gdEdit', function (i) {
      const x = i >= 0 ? GD.list[i] : { no: '', cat: '신입 적응', title: '', body: '', target: '전체', must: false };
      uiForm({ title: i >= 0 ? '안내서 고치기' : '안내서 추가', fields: [{ k: 'cat', label: '분류', value: x.cat, required: true, placeholder: '예: 민원 처리, 인수인계, 신입 적응' }, { k: 'title', label: '제목', value: x.title, required: true }, { k: 'body', label: '내용', type: 'textarea', value: x.body },
        { k: 'target', label: '볼 사람', value: x.target || '전체', required: true, hint: '전체 / 관리자 / 팀:이름 / 조:이름 / 사람 이름, 쉼표' }, { k: 'must', label: '필독', type: 'chips', options: yn('필독 (읽음 확인)', '일반'), value: x.must ? 'Y' : 'N' }] },
        (v, done) => run('gdSet', { op: i >= 0 ? 'edit' : 'add', no: x.no, cat: v.cat, title: v.title, body: v.body, target: v.target, must: v.must === 'Y' }, g => { done(); gdDraw(g); toast('저장했어요'); }));
    });
    if (has('crewEdit', "'crewAdd'")) put('crewEdit', function (i) {
      const c = i >= 0 ? HR.crews[i] : { name: '', pattern: '', start: '', part: '' }, PT = HR.patterns || [];
      if (!PT.length) { toast('근무패턴을 먼저 만들어 주세요'); return; }
      const F = [{ k: 'name', label: '조 이름', value: c.name, required: true, placeholder: '예: 1조, A조, 주간조' }, { k: 'pattern', label: '근무패턴', type: 'select', options: PT.map(p => [p.name, p.name + (p.seq ? ' (' + p.seq.join('·') + ')' : '')]), value: c.pattern || PT[0].name },
        { k: 'start', label: '시작일', type: 'date', value: c.start || D10_(), hint: '이 조가 패턴의 첫 근무를 한 날', check: (v, a) => { const pp = PT.find(p => p.name === a.pattern); return pp && pp.seq && !v ? '순환 패턴은 시작일이 필요해요' : ''; } }];
      if (HR.org.parts.length > 1) F.push({ k: 'part', label: '팀·파트', type: 'select', options: [['', '없음']].concat(HR.org.parts.map(p => [p.name, p.name])), value: c.part || '' });
      uiForm({ title: i >= 0 ? '근무조 고치기' : '근무조 추가', fields: F }, (v, done) => { const pp = PT.find(p => p.name === v.pattern); run('hrOrg', { op: i >= 0 ? 'crewEdit' : 'crewAdd', name: c.name || v.name.trim(), to: v.name.trim(), pattern: pp.name, start: pp.seq ? v.start : (c.start || ''), part: v.part || '' }, h => { done(); hrDraw(h); rsLoad(); toast('근무조를 저장했어요. 사람을 조에 넣어 주세요'); }); });
    });
    if (has('bkBk', 'bkBook')) put('bkBk', function (op, i, d) {
      const b = i >= 0 ? BKD.books[i] : { name: '', kind: '소모품', extra: [], cats: [] }; const q = { op: op, name: b.name };
      const send = (done) => run('bkBook', q, r => { done && done(); bkSet(r); if (op !== 'move') toast('장부를 저장했어요'); else bkBooks(); });
      if (op === 'move') { q.dir = d; return send(); }
      if (op === 'del') return uiConfirm({ title: b.name + ' 장부를 목록에서 뺄까요?', help: '기록은 남아요.', ok: '빼기', danger: true }, () => send());
      uiForm({ title: op === 'add' ? '장부 추가' : '장부 고치기', fields: [{ k: 'n', label: '장부 이름', value: b.name, required: true }, { k: 'kind', label: '종류', type: 'chips', options: [['소모품', '소모품 (입고·사용·최소수량)'], ['비품', '비품 (대여·반납·상태)']], value: b.kind || '소모품' },
        { k: 'ex', label: '추가 칸', value: csv(b.extra), placeholder: '예: 구입일, 점검일, 제조번호', hint: '쉼표로 구분' }, { k: 'cs', label: '분류', value: csv(b.cats), placeholder: '예: 전기, 설비, 소방, 청소', hint: '쉼표로 구분' }] },
        (v, done) => { q.op = op === 'add' ? 'add' : 'edit'; q.to = v.n.trim(); q.kind = v.kind; q.extra = v.ex; q.cats = v.cs; send(done); });
    });
    if (has('fdEdit', 'fdSet')) put('fdEdit', function (i) {
      const f = i >= 0 ? HR.folders[i] : { name: '', target: '전체' }; const F = [{ k: 'n', label: '공유폴더 이름', value: f.name, required: true, placeholder: '예: 전기팀 자료, 도면, 점검표' }];
      if (i < 0) F.push({ k: 'op', label: '폴더', type: 'chips', options: [['create', '새로 만들기'], ['link', '기존 드라이브 폴더 연결']], value: 'create' }, { k: 'url', label: '연결할 드라이브 폴더 링크', check: (v, a) => (a.op === 'link' && !v ? '연결할 폴더 링크를 넣어 주세요' : '') });
      F.push({ k: 't', label: '볼 수 있는 사람', value: f.target, required: true, hint: '쉼표: 전체 / 관리자 / 팀:이름 / 조:이름 / 사람 이름' });
      uiForm({ title: i >= 0 ? '공유폴더 고치기' : '공유폴더 추가', fields: F }, (v, done) => run('fdSet', { op: i >= 0 ? 'edit' : v.op, name: f.name || v.n.trim(), to: v.n.trim(), url: v.op === 'link' ? v.url : '', target: v.t }, () => { done(); run('hrMe', {}, hrDraw); toast('공유폴더를 저장했어요'); }));
    });
    if (has('dlgEdit', 'hrDeleg')) put('dlgEdit', function (i) {
      const d = i >= 0 ? HR.me.delegs[i] : { name: '', areas: [], until: '' }; const F = [];
      if (i < 0) F.push({ k: 'n', label: '누구에게 맡길까요', type: 'select', options: [['', '고르세요']].concat(HR.members.map(m => [m, m])), required: true, reqMsg: '맡길 사람을 골라 주세요' });
      F.push({ k: 'a', label: '맡길 영역', value: csv(d.areas), required: true, hint: '쉼표로. ' + DLG.join(', ') }, { k: 'u', label: '기한', type: 'date', value: d.until || '', hint: '비우면 계속' });
      uiForm({ title: i >= 0 ? d.name + ' 님 위임 고치기' : '권한 위임', fields: F }, (v, done) => { const n = (i >= 0 ? d.name : v.n).trim(); run('hrDeleg', { op: 'set', name: n, areas: v.a, until: v.u }, h => { done(); hrDraw(h); toast(n + ' 님에게 위임했어요'); }); });
    });
    if (has('roomEdit', 'hrRoom')) put('roomEdit', function (i) {
      const r = i >= 0 ? HR.rooms[i] : { name: '', target: '전체', write: '모두', auto: true };
      const tg = '전체 / 관리자 / 팀:' + HR.org.parts.map(p => p.name).join(' 팀:') + ((HR.crews || []).length ? ' / 조:' + HR.crews.map(c => c.name).join(' 조:') : '') + ' / 이름';
      uiForm({ title: i >= 0 ? '대화방 고치기' : '대화방 추가', fields: [{ k: 'n', label: '방 이름', value: r.name, required: true, placeholder: '예: 전기팀, 관리자방, 공지' }, { k: 't', label: '들어올 사람', value: r.target, required: true, hint: '쉼표로 섞어서. ' + tg },
        { k: 'w', label: '글쓰기', type: 'chips', options: [['모두', '모두 글쓰기'], ['책임자', '공지방 (책임자·담당만)']], value: r.write === '책임자' ? '책임자' : '모두' }, { k: 'a', label: '자동 정리', type: 'chips', options: yn('켜기 (민원·하자·일지로 분류)', '끄기 (대화만)'), value: r.auto === false ? 'N' : 'Y' }] },
        (v, done) => run('hrRoom', { op: i >= 0 ? 'edit' : 'add', name: r.name || v.n.trim(), to: v.n.trim(), target: v.t, write: v.w, auto: v.a === 'Y' }, h => { done(); hrDraw(h); RMS = []; ROOM = ''; toast('대화방을 저장했어요'); }));
    });
    if (has('patEdit', 'patSave')) put('patEdit', function (i) {
      const L = (HR.patterns || []).slice(), p = i >= 0 ? L[i] : { name: '', seq: ['주간', '야간', '비번'] }, SV = (HR.shifts || []).map(x => x.v);
      uiForm({ title: i >= 0 ? '근무패턴 고치기' : '근무패턴 추가', fields: [{ k: 'n', label: '패턴 이름', value: p.name, required: true, placeholder: '예: 주당비, 야야비, 4조2교대' },
        { k: 'b', label: '근무 순서', value: p.seq ? p.seq.join(',') : '@' + p.days, required: true, placeholder: '예: 주간,당직,비번', hint: '쉼표로 구분. 요일 근무는 @월화수목금 (공휴일 휴무). 쓸 수 있는 값: ' + SV.join(', '), check: v => { const t = v.trim(); if (t[0] === '@') return t.length > 1 ? '' : '요일을 넣어 주세요'; return t.split(',').some(x => x.trim()) ? '' : '근무 순서를 넣어 주세요'; } }] },
        v => {
          const t = v.b.trim(), np = t[0] === '@' ? { name: v.n.trim(), days: t.slice(1), seq: null } : { name: v.n.trim(), seq: t.split(',').map(x => x.trim()).filter(x => x) };
          const fin = () => { if (i >= 0) L[i] = np; else L.push(np); patSave(L, '근무패턴을 저장했어요. 사람마다 패턴과 시작일을 정해 주세요'); };
          const unk = np.seq ? np.seq.filter(x => SV.indexOf(x) < 0) : [];
          if (unk.length) uiConfirm({ title: '근무값에 없는 값이 있어요', msg: unk.join(', '), help: '근무값에 추가하면 근무표 표시 글자를 정할 수 있어요.', ok: '그래도 저장' }, fin); else fin();
        });
    });
    if (has('bkMv', 'bkMove')) put('bkMv', function (i, s) {
      const x = BKD.items[i];
      uiForm({ title: x['품목'] + ' ' + (s < 0 ? '사용' : '입고'), fields: [{ k: 'n', label: '수량', type: 'number', value: '1', required: true, check: v => (+v ? '' : '0이 아닌 숫자를 넣어 주세요') }, { k: 'm', label: s < 0 ? '어디에 썼나요' : '메모', placeholder: s < 0 ? '예: 812호 전등' : '예: 거래처, 가격' }] },
        (v, done) => { const d = Math.abs(+v.n) * s; run('bkMove', { book: BKN, name: x['품목'], d: d, memo: v.m || '' }, r => { done(); bkSet(r); toast(E(x['품목']) + ' ' + (d > 0 ? '+' : '') + d); }); });
    });
    if (has('bkLend', "run('bkLend'")) put('bkLend', function (i, op) {
      const x = BKD.items[i]; const F = []; if (op === '대여') F.push({ k: 'to', label: '누가 가져가나요', value: BKD.me, required: true }); F.push({ k: 'm', label: '메모', placeholder: '예: 812호 작업용' });
      uiForm({ title: x['품목'] + ' ' + op, fields: F, ok: op }, (v, done) => run('bkLend', { book: BKN, name: x['품목'], op: op, to: v.to || '', memo: v.m || '' }, r => { done(); bkSet(r); toast(E(x['품목']) + ' ' + op + ' 처리했어요'); }));
    });
    if (has('bkState', "run('bkState'")) put('bkState', function (i) {
      const x = BKD.items[i];
      uiForm({ title: x['품목'] + ' 상태', fields: [{ k: 's', label: '상태', type: 'chips', options: BKD.states.map(v => [v, v]), value: x['상태'] || '정상', required: true }, { k: 'm', label: '메모' }] },
        (v, done) => run('bkState', { book: BKN, name: x['품목'], state: v.s.trim(), memo: v.m || '' }, r => { done(); bkSet(r); toast('상태를 ' + v.s + '(으)로 바꿨어요'); }));
    });
    if (has('ofUp', 'ofUpload')) put('ofUp', function (el) {
      const f = el.files[0]; el.value = ''; if (!f) return; if (f.size > 8e6) { toast('8MB 이하 파일만 올릴 수 있어요'); return; }
      uiForm({ title: '서식 올리기', help: f.name, ok: '올리기', fields: [{ k: 'nm', label: '서식 이름', value: f.name.replace(/\.[^.]+$/, ''), required: true, placeholder: '예: 소방훈련 실시 결과 기록부' }, { k: 'bs', label: '근거', placeholder: '예: 소방시설법 시행규칙 별지 서식' }] },
        (v, done) => { const rd = new FileReader(); rd.onerror = () => { done(); toast('파일을 읽지 못했어요. 다시 골라 주세요'); }; rd.onload = () => run('ofUpload', { name: v.nm, file: f.name, mime: f.type, basis: v.bs || '', b64: String(rd.result).split(',')[1] }, r => { done(); ofDraw(r); toast('등록했어요. 칸 맞춤에서 들어갈 값을 확인하세요', 6000); }); rd.readAsDataURL(f); });
    });
    if (has('ofLinkAdd', 'ofLink')) put('ofLinkAdd', function () {
      uiForm({ title: '드라이브 서식 연결', fields: [{ k: 'u', label: '구글 드라이브 파일 링크', required: true, hint: '워드·엑셀·구글 문서', check: v => (/^https?:\/\//.test(v.trim()) ? '' : '링크는 https:// 로 시작해요') }, { k: 'nm', label: '서식 이름' }] },
        (v, done) => run('ofLink', { url: v.u.trim(), name: v.nm || '' }, r => { done(); ofDraw(r); toast('서식을 연결했어요'); }));
    });
    if (has('ofMeta', "op:'meta'")) put('ofMeta', function (i) {
      const f = OF.forms[i];
      uiForm({ title: f.name, ok: '적용', fields: [{ k: 'op', label: '할 일', type: 'chips', required: true, reqMsg: '할 일을 골라 주세요', options: [['1', '이름·근거 바꾸기'], ['2', f.who === '책임자' ? '모두 작성하게' : '책임자만 작성하게'], ['3', '위로'], ['4', '아래로'], ['5', '삭제']], value: '' },
        { k: 'n', label: '이름', value: f.name, hint: '이름·근거 바꾸기를 고를 때 써요', check: (v, a) => (a.op === '1' && !v.trim() ? '이름을 넣어 주세요' : '') }, { k: 'b', label: '근거', value: f.basis || '' }] },
        v => {
          if (v.op === '1') run('ofSet', { name: f.name, op: 'meta', to: v.n.trim(), basis: v.b || '', who: f.who }, ofDraw);
          else if (v.op === '2') run('ofSet', { name: f.name, op: 'meta', basis: f.basis || '', who: f.who === '책임자' ? '모두' : '책임자' }, ofDraw);
          else if (v.op === '3' || v.op === '4') run('ofSet', { name: f.name, op: 'move', dir: v.op === '3' ? -1 : 1 }, ofDraw);
          else if (v.op === '5') uiConfirm({ title: f.name + ' 서식을 삭제할까요?', help: '만든 서류는 남아요.', ok: '삭제', danger: true }, () => run('ofSet', { name: f.name, op: 'del', ok: true }, ofDraw));
        });
    });
    if (has('ofMapEdit', "op:'map'")) put('ofMapEdit', function (i, j, add) {
      const f = OF.forms[i], k = add || Object.keys(f.map)[j], keys = OF.autoKeys || [], cur = f.map[k] || '';
      const v0 = cur === 'in' ? '2' : cur === 'x' ? '4' : /^t:/.test(cur) ? '3' : '1';
      uiForm({ title: '‘' + k + '’ 칸에 넣을 것', fields: [{ k: 'src', label: '넣을 것', type: 'chips', options: [['1', '현장정보 자동'], ['2', '매번 입력'], ['3', '고정 글자'], ['4', '빼기']], value: v0 },
        { k: 'key', label: '자동 이름', type: 'select', options: [['', '고르세요']].concat(keys.map(x => [x, x])), value: /^k:/.test(cur) ? cur.slice(2) : '', check: (v, a) => (a.src === '1' && !v ? '자동으로 넣을 항목을 골라 주세요' : '') },
        { k: 'txt', label: '고정 글자', value: /^t:/.test(cur) ? cur.slice(2) : '', hint: '고정 글자를 고를 때 써요' }] },
        (v, done) => { const s2 = v.src === '2' ? 'in' : v.src === '4' ? 'x' : v.src === '3' ? 't:' + v.txt : 'k:' + v.key.trim(); run('ofSet', { name: f.name, op: 'map', label: k, src: s2, add: !!add }, r => { done(); ofDraw(r); ofMapView(i); }); });
    });
    if (has('eqLogAdd', 'eqLogSend')) put('eqLogAdd', function (k) {
      const F = [{ k: 't', label: k + ' 내용' + (k === '고장' ? ' (증상)' : k === '부품교체' ? ' (어떤 부품)' : ''), type: 'textarea' }];
      if (/수리|교체/.test(k)) F.push({ k: 'cost', label: '비용 (원)', type: 'number' }); if (k === '교체') F.push({ k: 'until', label: '새 유효기한', type: 'date' });
      F.push({ k: 'ph', label: '사진', type: 'chips', options: yn('사진도 붙이기', '사진 없이'), value: 'N' });
      uiForm({ title: '설비 이력: ' + k, fields: F }, v => { window._eqp = { kind: k, text: v.t || '', cost: v.cost || '', until: v.until || '', code: window._eqc }; if (v.ph === 'Y') $('eq-ph').click(); else eqLogSend(); });
    });
    if (has('emRaise', 'emArm')) put('emRaise', function () {
      const m = EMS, nm = m.sit + (m.sub ? ' — ' + m.sub : ''), drill = $('em-drill').checked;
      uiForm({ title: (drill ? '훈련 ' : '') + '비상 알림을 보낼까요?', msg: nm, help: '팀 전원에게 바로 알림이 가요. 잘못 누름을 막으려고 상황 이름을 한 번 더 받아요.', ok: drill ? '훈련 알림 보내기' : '비상 발령', danger: true,
        fields: [{ k: 'ag', label: '상황 이름을 그대로 입력하세요', placeholder: m.sit, required: true, check: v => (v.trim() === String(m.sit).trim() ? '' : '‘' + m.sit + '’ 를 그대로 입력해 주세요') }] },
        (v, done) => run('emArm', { sit: m.sit, sub: m.sub }, t => run('emRaise', { token: t.token, again: v.ag, loc: $('em-loc').value, note: $('em-note').value, drill: drill }, r => { done(); toast('발령했어요' + (r.mailed ? ' · 메일 ' + r.mailed + '명' : ''), 6000); run('emList', {}, emDraw); })));
    });
    if (has('switchSite2', 'switchSite')) put('switchSite2', function () {
      uiForm({ title: '현장 바꾸기', help: '지금 현장 자료를 이전 현장으로 보관하고 새 현장으로 시작해요. 되돌리기 어려워요.', msg: '지금 설정·미결·정비·법정기한은 새 현장에서 비어 있어요.\n이전 자료는 지우지 않고 이름만 바꿔 드라이브에 남겨요.\n앞으로의 자동 일정은 캘린더에서 지워져요.', ok: '현장 바꾸기', danger: true,
        fields: [{ k: 'n', label: '새 현장(회사) 이름', required: true, placeholder: '예: OO오피스텔' }, { k: 'n2', label: '새 현장 이름 한 번 더', required: true, check: (v, a) => (v.trim() === a.n.trim() ? '' : '위에 넣은 이름과 같게 넣어 주세요') }] },
        v => { toast('현장을 바꾸는 중이에요. 1~2분 걸려요', 120000); run('appApi', ['switchSite', { name: v.n, again: v.n2 }], u => { toast('바꿨어요. 새 주소로 이동해요', 4000); setTimeout(() => window.open(u, '_top'), 1500); }); });
    });
    if (has('retire', "['retire'")) put('retire', function () {
      uiForm({ title: '퇴사 정리', help: '수신을 끄고 자동 실행을 모두 멈춰요. 자료는 남아요.', ok: '자동화 멈추기', danger: true, fields: [{ k: 'w', label: '진행하려면 ‘퇴사’ 를 입력하세요', required: true, check: v => (v.trim() === '퇴사' ? '' : '‘퇴사’ 두 글자를 입력해 주세요') }] },
        (v, done) => run('appApi', ['retire', { word: '퇴사' }], () => { done(); toast('퇴사 정리를 마쳤어요. 메일을 확인하세요', 8000); }));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else setTimeout(go, 0);
})();
function jn2Css() {
  if (document.getElementById('jn2-css')) return;
  var s = document.createElement('style'); s.id = 'jn2-css';
  s.textContent = '.j2-date .j2-today{width:auto!important;height:36px!important;min-height:36px!important;padding:0 12px!important;margin-left:6px;border-radius:999px!important;border:0!important;background:rgba(15,118,110,.1)!important;color:#0F766E!important;font-size:12.5px!important;font-weight:700!important;white-space:nowrap}.j2-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;padding-right:48px}.j2-top b{font-size:17px;color:var(--tx)}#j2-pick{min-width:156px!important}.j2-date .ux-dt,.j2-date .ux-dt span{min-width:0;text-align:left}' +
    '.j2-date{display:flex;align-items:center;gap:4px}.j2-date button{width:36px;height:36px;min-height:36px!important;padding:0!important;border-radius:50%!important;background:var(--card)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;box-shadow:none!important}' +
    '.j2-date span{font-size:15px;font-weight:700;color:var(--tx);min-width:118px;text-align:center}.j2-today{font-size:12.5px!important;min-height:28px!important;padding:2px 10px!important;border-radius:999px!important;background:rgba(15,118,110,.1)!important;color:#0F766E!important;border:0!important;font-weight:700!important;box-shadow:none!important}' +
    '.j2-sum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.j2-sum div{border:1px solid var(--ln);border-radius:16px;padding:10px 12px;background:var(--card)}.j2-sum b{display:block;font-size:21px;color:var(--tx);line-height:1.2}.j2-sum span{font-size:12.5px;color:var(--mu,#6B7280)}.j2-sum .y b{color:#B45309}.j2-sum .g b{color:#15803D}' +
    '.j2-add{width:100%;min-height:50px!important;border-radius:16px!important;font-size:15px!important;font-weight:700!important;display:flex;align-items:center;justify-content:center;gap:8px;background:#0F766E!important;color:#fff!important;border:0!important}' +
    '.j2-sec{font-size:12.5px;font-weight:700;color:var(--mu,#6B7280);margin:16px 2px 6px;display:flex;justify-content:space-between}' +
    '.j2-it{display:flex;gap:12px;padding:12px;border:1px solid var(--ln);border-radius:16px;background:var(--card);margin-bottom:6px}' +
    '.j2-ck{flex:0 0 22px;height:22px;border-radius:50%;border:2px solid #D97706;margin-top:1px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:12.5px;font-weight:700}.j2-it.done .j2-ck{background:#15803D;border-color:#15803D}' +
    '.j2-b{flex:1;min-width:0}.j2-b div{font-size:14px;color:var(--tx);line-height:1.45;word-break:keep-all}.j2-b small{display:flex;flex-wrap:wrap;gap:4px 8px;margin-top:4px;font-size:12.5px;color:var(--mu,#6B7280);align-items:center}' +
    '.j2-tag{padding:1px 8px;border-radius:999px;background:var(--bg);border:1px solid var(--ln);font-size:12.5px;color:var(--tx)}.ph-bx a.j2-del,.box a.j2-del,a.j2-del{color:#B91C1C!important;text-decoration:none!important;font-weight:600}' +
    '.j2-empty{text-align:center;padding:26px 12px;border:1.5px dashed var(--ln);border-radius:16px;color:var(--mu,#6B7280);font-size:14px;line-height:1.6}.j2-empty b{display:block;color:var(--tx);font-size:15px;margin-bottom:2px}' +
    '.j2-out{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.j2-out button{min-height:46px!important;border-radius:12px!important;background:var(--card)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;font-weight:700!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;gap:6px}' +
    '.j2-row{display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:12px 2px;border-top:1px solid var(--ln);font-size:14px;color:var(--tx);cursor:pointer}.j2-row em{font-style:normal;color:var(--mu,#6B7280);font-size:12.5px}' +
    '.j2-src{font-size:12.5px;color:var(--mu,#6B7280);margin-top:2px}' +
    '.a2-it{border:1px solid var(--ln);border-radius:16px;padding:12px;background:var(--card);margin-bottom:8px}.a2-h{display:flex;align-items:center;gap:8px}.a2-k{font-size:12.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(15,118,110,.1);color:#0F766E}' +
    '.a2-h b{font-size:15px;color:var(--tx)}.a2-t{font-size:14px;color:var(--tx);margin-top:6px;line-height:1.45}.a2-m{font-size:12.5px;color:var(--mu,#6B7280);margin-top:3px}' +
    '.a2-bt{display:flex;gap:8px;margin-top:10px}.a2-bt button{flex:1;min-height:42px!important;border-radius:12px!important;font-weight:700!important;box-shadow:none!important}.a2-bt .a2-no{background:var(--card)!important;color:#B91C1C!important;border:1px solid rgba(185,28,28,.35)!important}.a2-bt .a2-ok{background:#0F766E!important;color:#fff!important;border:0!important}' +
    '.a2-none{text-align:center;padding:40px 10px;color:var(--mu,#6B7280);font-size:14px;line-height:1.6}.a2-none b{display:block;font-size:17px;color:var(--tx);margin-bottom:4px}';
  document.head.appendChild(s);
}
function j2Ic(d, z) { return '<svg width="' + (z || 18) + '" height="' + (z || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; }
function jnDraw2() {
  var r = AJ; if (!r) return; jn2Css();
  var mine = {}; (r.mine || []).forEach(function (m) { (mine[m.t] = mine[m.t] || []).push(m); });
  var dt = new Date(r.date + 'T00:00:00'), W = '일월화수목금토'[dt.getDay()], today = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
  var rows = r.rows || [], ing = rows.filter(function (x) { return x._ing != null ? !!x._ing : x['진행여부'] === '진행'; }), dn = rows.filter(function (x) { return x._ing != null ? !x._ing : x['진행여부'] !== '진행'; });
  var h = '<div class="j2-top"><b>업무일지</b></div>';
  h += '<div class="j2-date" style="justify-content:center"><button onclick="jnShift(-1)" aria-label="전날">‹</button><span>' + (dt.getMonth() + 1) + '월 ' + dt.getDate() + '일 (' + W + ')</span><button onclick="jnShift(1)" aria-label="다음날">›</button></div>' + '<div class="j2-date" style="justify-content:center;gap:4px;flex-wrap:wrap"><button onclick="jnJump(-1)" aria-label="앞쪽 기록 있는 날" style="width:auto!important;min-width:0!important;padding:0 10px!important;border-radius:999px!important;flex:none;white-space:nowrap;font-size:14px">‹ 앞 기록</button><input type="date" id="j2-pick" value="' + E(r.date) + '" onchange="jnPick(this.value)" aria-label="날짜 고르기" style="width:auto;min-height:40px;padding:0 6px"><button onclick="jnJump(1)" aria-label="뒤쪽 기록 있는 날" style="width:auto!important;min-width:0!important;padding:0 10px!important;border-radius:999px!important;flex:none;white-space:nowrap;font-size:14px">뒤 기록 ›</button></div>';
  if (r.date !== today) h = h.replace('aria-label="다음날">›</button></div>', 'aria-label="다음날">›</button><button class="j2-today" onclick="jnOpen(\''+EJ(today)+'\')">오늘로</button></div>');
  h += '<div class="j2-sum"><div><b>' + rows.length + '</b><span>전체</span></div><div class="y"><b>' + ing.length + '</b><span>진행 중</span></div><div class="g"><b>' + dn.length + '</b><span>완료</span></div></div>';
  h += '<button class="j2-add" onclick="ajAddForm()">' + j2Ic('M12 5v14M5 12h14', 20) + '업무 기록</button>';
  h += '<div class="j2-src">' + (r.src === '앱' ? '폰 기록·대화·민원이 자동으로 들어와요 · 엑셀 필요 없음' : '회사 PC 업무일지 엑셀이 들어오는 현장이에요 · 폰 기록도 같이 보여요') + '</div>';
  var item = function (x) {
    var m = (mine[x['업무내용']] || []).shift(), d = x._ing != null ? !x._ing : x['진행여부'] !== '진행', txt = String(x['업무내용'] || '');
    var cat = (txt.match(/^\[([^\]]+)\]\s*/) || [])[1] || ''; if (cat && !/^민원/.test(cat) && r && Array.isArray(r.cats) && r.cats.indexOf(cat) < 0) cat = ''; if (cat) txt = txt.replace(/^\[[^\]]+\]\s*/, '');
    if (x['호실']) txt = txt.replace(new RegExp('^(' + String(x['호실']).replace(/\W/g, '') + '호\\s*)+'), '');
    return '<div class="j2-it' + (d ? ' done' : '') + '"><div class="j2-ck">' + (d ? '✓' : '') + '</div><div class="j2-b"><div>' + (x['호실'] ? '<b>' + E(x['호실']) + '호</b> ' : '') + E(txt) + '</div><small>' + (cat ? '<span class="j2-tag">' + E(cat) + '</span>' : '') + (x['분류'] && x['분류'] !== cat ? '<span>' + E(x['분류']) + '</span>' : '') + (x['조치결과'] ? '<span>조치: ' + E(x['조치결과']) + '</span>' : '') + (m ? '<a href="#" class="j2-del" onclick="ajDel(\''+EJ(m.key) + '\');return false">지우기</a>' : '') + '</small></div></div>';
  };
  if (!rows.length) h += (typeof ui3Empty === 'function' ? ui3Empty('book', '아직 기록이 없어요', '위 버튼으로 적거나 대화방에 한 일을 올리면 자동으로 여기 들어와요') : '<div class="empty">아직 기록이 없어요</div>');
  if (ing.length) h += '<div class="j2-sec"><span>진행 중</span><span>' + ing.length + '</span></div>' + ing.map(item).join('');
  if (dn.length) h += '<div class="j2-sec"><span>완료</span><span>' + dn.length + '</span></div>' + dn.map(item).join('');
  if (Array.isArray(r.daily) && r.daily.length) h += '<div class="j2-sec"><span>매일 하는 일</span><span>' + r.daily.filter(function (x) { return x.at; }).length + '/' + r.daily.length + '</span></div>' + r.daily.map(function (x) { return '<div class="j2-it' + (x.at ? ' done' : '') + '"><div class="j2-ck">' + (x.at ? '✓' : '') + '</div><div class="j2-b"><div>' + E(x.name) + '</div><small>' + (x.at ? E(x.at) + ' · ' + E(x.how) + (x.by ? ' · ' + E(x.by) : '') : '안 함') + '</small></div></div>'; }).join('');
  h += '<div class="j2-out"><button onclick="ajDoc(false)">' + j2Ic('M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6') + '일지 문서</button><button onclick="ajDoc(true)">' + j2Ic('M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z') + 'PDF</button></div>';
  if (typeof jfOpen === 'function') h += '<div class="j2-row" onclick="jfOpen()"><span>우리 회사 일지 양식으로 뽑기' + (typeof JF !== 'undefined' && JF && JF.spec ? ' · 설정됨' : '') + '</span><em>›</em></div>';
  if (r.admin) h += '<div class="j2-row" onclick="var e=document.getElementById(\'j2-set\');e.style.display=e.style.display===\'none\'?\'block\':\'none\'"><span>일지 방식 · ' + E(r.srcSet || '자동') + '</span><em>바꾸기 ›</em></div><div id="j2-set" style="display:none"><div class="bt" style="margin-top:4px">' + ['자동', '앱', '엑셀'].map(function (s) { return '<button class="sm' + (r.srcSet === s ? '' : ' m') + '" onclick="ajRun(\'ajSrc\',{src:\''+EJ(s)+'\',date:AJD},function(x){AJ=x;jnDraw2();toast(\'일지 방식: ' + s + '\')})">' + s + '</button>'; }).join('') + '<button class="sm m" onclick="toast(\'반영 중…\',20000);ajRun(\'ajSync\',{},function(x){toast(x.msg);jnOpen(AJD)})">지금 반영</button></div><div class="mt">자동 = 최근 2주 안에 엑셀이 들어오면 엑셀, 아니면 앱</div></div>';
  (typeof phSheet === 'function' ? phSheet : mOpen)(h);
}
var A2 = { hr: null, wp: null };
function apvOpen() {
  jn2Css(); var n = 0, fin = function () { if (++n === 2) apvDraw(); };
  (typeof phSheet === 'function' ? phSheet : mOpen)('<div class="j2-top"><b>결재함</b></div><div>불러오는 중…</div>');
  run('hrMe', {}, function (h) { A2.hr = h; try { hrDraw(h); } catch (e) {} fin(); });
  run('wpList', {}, function (w) { A2.wp = w; fin(); });
}
function apvItems() {
  var L = [], h = A2.hr || {}, w = A2.wp || {}, o = h.ot || {};
  (h.pending || []).forEach(function (x) { L.push({ k: '휴가', who: x.name, t: x.kind + ' ' + x.days + '일 · ' + x.from.slice(5) + (x.to && x.to !== x.from ? '~' + x.to.slice(5) : ''), m: [x.why, x.left != null ? '남은 날 ' + x.left + '일' : '', x.stepLab ? '단계 ' + x.stepLab : '', x.log ? '결재: ' + x.log : ''].filter(Boolean).join(' · '), ok: 'apvDo(\'lv\',\''+EJ(x.no)+'\',\'승인\')', no: 'apvDo(\'lv\',\''+EJ(x.no)+'\',\'반려\')' }); });
  (h.changes || []).forEach(function (q) { L.push({ k: '근무 변경', who: q.by, t: q.date.slice(5) + ' ' + q.target + ' → ' + (q.val || '빈칸'), m: [q.why, q.stepLab ? '단계 ' + q.stepLab : ''].filter(Boolean).join(' · '), ok: 'apvDo(\'rq\',\''+EJ(q.no)+'\',\'승인\')', no: 'apvDo(\'rq\',\''+EJ(q.no)+'\',\'반려\')' }); });
  (o.pending || []).forEach(function (x) { L.push({ k: '특근', who: x.name, t: x.date.slice(5) + ' ' + x.from + '~' + x.to + ' · ' + x.hours + '시간 ' + (x.kind || ''), m: [x.what, x.pay ? '수당: ' + x.pay : ''].filter(Boolean).join(' · '), ok: 'apvDo(\'ot\',\''+EJ(x.no)+'\',\'승인\',\''+EJ(x.pay || '') + '\')', no: 'apvDo(\'ot\',\''+EJ(x.no)+'\',\'반려\')' }); });
  if (w.can) (w.rows || []).filter(function (x) { return x.st === '신청'; }).forEach(function (x) { L.push({ k: '작업허가', who: x.by, t: x.kind + ' · ' + x.job, m: [x.loc, x.from + (x.to ? ' ~ ' + x.to : ''), x.vendor].filter(Boolean).join(' · '), ok: 'apvDo(\'wp\',\''+EJ(x.no)+'\',\'approve\')', no: 'apvDo(\'wp\',\''+EJ(x.no)+'\',\'reject\')' }); });
  return L;
}
function apvDraw() {
  var L = apvItems(), h = '<div class="j2-top"><b>결재함</b></div>' + (L.length ? '<div class="mt" style="margin:-2px 0 10px">' + L.length + '건이 내 결재를 기다려요</div>' : '');
  if (!L.length) h += (typeof ui3Empty === 'function' ? ui3Empty('check', '결재할 게 없어요', '휴가·근무 변경·특근·작업허가 요청이 오면 여기 모여요') : '<div class="empty">결재할 게 없어요</div>');
  else h += L.map(function (x) { return '<div class="a2-it"><div class="a2-h"><span class="a2-k">' + E(x.k) + '</span><b>' + E(x.who || '') + '</b></div><div class="a2-t">' + E(x.t) + '</div>' + (x.m ? '<div class="a2-m">' + E(x.m) + '</div>' : '') + '<div class="a2-bt"><button class="a2-no" onclick="' + x.no + '">반려</button><button class="a2-ok" onclick="' + x.ok + '">승인</button></div></div>'; }).join('');
  (typeof phSheet === 'function' ? phSheet : mOpen)(h);
}
function apvDo(t, no, act, pay) {
  var back = function () { toast(act === '반려' || act === 'reject' ? '반려했어요' : '승인했어요'); apvOpen(); };
  if (t === 'lv') { if (act === '승인' && typeof needSig === 'function') needSig('휴가신청서', function (s) { run('hrLeave', { act: act, no: no, sig: s }, back); }); else run('hrLeave', { act: act, no: no }, back); }
  else if (t === 'rq') run('hrReq', { no: no, act: act }, back);
  else if (t === 'ot') run('hrOt', { no: no, act: act, pay: pay || '' }, back);
  else if (t === 'wp') run('wpAct', { no: no, op: act, memo: '' }, back);
}
setTimeout(function () {
  try { if (typeof AJ !== 'undefined') window.jnDraw = jnDraw2; } catch (e) {}
  try { window.AJM = window.AJM || {};
    if (typeof ajRun === 'function' && !window.__ajmW) { window.__ajmW = 1; var _ar = ajRun; window.ajRun = function (a, p, cb) { if (a !== 'ajList' && a !== 'ajMonth') window.AJM = {}; return _ar(a, p, cb); }; }
    window.jnMonth = function (ym, cb) { if (window.AJM[ym]) return cb(window.AJM[ym]); ajRun('ajMonth', { ym: ym }, function (m) { window.AJM[ym] = m; cb(m); }); };
    window.jnPick = function (d) { if (!/^\d{4}-\d{2}-\d{2}$/.test(String(d || ''))) return; window.__jnWant = d; if (!window.AJM[d.slice(0, 7)]) { try { var sp = document.querySelector('.j2-date span'), t0 = new Date(d + 'T00:00:00'); if (sp) sp.textContent = (t0.getMonth() + 1) + '월 ' + t0.getDate() + '일 (' + '일월화수목금토'[t0.getDay()] + ') · 불러오는 중…'; document.querySelectorAll('.j2-it,.j2-sum').forEach(function (e) { e.style.opacity = '.35'; }); } catch (e) {} AJD = d; } jnMonth(d.slice(0, 7), function (m) { if (window.__jnWant !== d) return; var x = (m.days || {})[d] || { rows: [], mine: [] }; AJ = { date: d, rows: x.rows, mine: x.mine, src: m.src, srcSet: m.srcSet, admin: m.admin }; AJD = d; jnDraw(); }); };
    window.jnShift = function (n) { var t = new Date(String(AJD || (AJ && AJ.date)) + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); jnPick(t.toISOString().slice(0, 10)); };
    window.jnJump = function (dir) { var d = String(AJD || (AJ && AJ.date)); window.__jnSeq = (window.__jnSeq || 0) + 1; var w = '#j' + window.__jnSeq; window.__jnWant = w; if (!window.AJM[d.slice(0, 7)]) { try { var sp = document.querySelector('.j2-date span'); if (sp && sp.textContent.indexOf('불러오는 중') < 0) sp.textContent += ' · 불러오는 중…'; document.querySelectorAll('.j2-it,.j2-sum').forEach(function (e) { e.style.opacity = '.35'; }); } catch (e) {} } jnMonth(d.slice(0, 7), function (m) { if (window.__jnWant !== w) return; var ks = Object.keys(m.days || {}).sort(), t = dir > 0 ? ks.filter(function (k) { return k > d; })[0] : ks.filter(function (k) { return k < d; }).pop(); if (t) return jnPick(t); var o = dir > 0 ? m.next : m.prev; if (o) jnPick(o); else toast(dir > 0 ? '뒤에는 기록이 없어요' : '앞에는 기록이 없어요'); }); };
  } catch (e) {}
  try { if (typeof FV === 'object' && FV && /m=team/.test(__LS)) FV.approve = ['✅', '결재함', function () { apvOpen(); }]; } catch (e) {}
}, 0);
function whoCss(){var a=arguments,t=this;return __lz("who",function(){return window["whoCss"].apply(t,a)})}
function wIc(){var a=arguments,t=this;return __lz("who",function(){return window["wIc"].apply(t,a)})}
function wSheet(){var a=arguments,t=this;return __lz("who",function(){return window["wSheet"].apply(t,a)})}
function whoOpen(){var a=arguments,t=this;return __lz("who",function(){return window["whoOpen"].apply(t,a)})}
function briefOpen(){var a=arguments,t=this;return __lz("who",function(){return window["briefOpen"].apply(t,a)})}
function briefDraw(){var a=arguments,t=this;return __lz("who",function(){return window["briefDraw"].apply(t,a)})}
function briefDoc(){var a=arguments,t=this;return __lz("who",function(){return window["briefDoc"].apply(t,a)})}
(function () {
  setTimeout(function () {
    try { if (typeof FV === 'object' && FV) { FV.brief = ['🧭', '현장 파악', function () { briefOpen(); }]; FV.who = ['🙋', '누가 쓰면 좋을까', function () { whoOpen(); }]; } } catch (e) {}
  }, 0);
  var tries = 0, iv = setInterval(function () {
    tries++; if (tries > 40) { clearInterval(iv); return; }
    try {
      if (localStorage.getItem('who_seen')) { clearInterval(iv); return; }
      var agree = [].slice.call(document.querySelectorAll('button')).some(function (b) { return /동의하고 시작/.test(b.textContent) && b.offsetParent; });
      var open = document.querySelector('.ph-ov.on, .ph-ov[style*="flex"], #mbox:not(.hide)');
      if (!agree && !open && document.getElementById('p-home')) { clearInterval(iv); window.__whoOn = 1; whoCard(); }
    } catch (e) { clearInterval(iv); }
  }, 1500);
  window.whoCard = function () {
    try {
      if (localStorage.getItem('who_seen') || document.getElementById('who-card')) return;
      var home = document.getElementById('p-home'); if (!home) return;
      var d = document.createElement('div'); d.id = 'who-card';
      d.style.cssText = 'display:flex;gap:12px;align-items:center;border:1px solid var(--ln);border-radius:16px;padding:12px 8px 12px 14px;margin:10px 0 2px;background:var(--card)';
      d.innerHTML = '<div style="flex:1;cursor:pointer" role="button" onclick="whoOpen()"><b style="font-size:14px;color:var(--tx)">이런 분들이 쓰면 좋아요</b><div class="mt" style="font-size:12.5px">새 현장 첫 출근 · 서류 정리 · 교대 팀 · 인수인계</div></div><button type="button" aria-label="닫기" style="flex:none;min-width:44px;min-height:44px;background:transparent;border:0;color:var(--mu,#6B7280);font-size:17px;box-shadow:none" onclick="try{localStorage.setItem(\'who_seen\',\'1\')}catch(e){}var c=document.getElementById(\'who-card\');if(c)c.remove()">×</button>';
      var ob = document.getElementById('ui3-ob');
      if (ob) ob.appendChild(d); else { var s2 = document.getElementById('ui-strip'); home.insertBefore(d, s2 || home.firstChild); }
    } catch (e) {}
  };
  setInterval(function () { try { if (!localStorage.getItem('who_seen') && document.getElementById('p-home') && window.__whoOn) whoCard(); } catch (e) {} }, 3000);
  setInterval(function () {
    try {
      var p = document.getElementById('p-help'); if (!p || !p.offsetParent || document.getElementById('who-help')) return;
      var d = document.createElement('div'); d.id = 'who-help'; d.className = 'it'; d.style.cursor = 'pointer';
      d.innerHTML = '<div class="tx"><b>누가 쓰면 좋을까요?</b></div><div class="mt">새 현장 첫 출근 · 서류 정리 · 혼자 하는 소장 · 교대 팀 · 업체 출입 · 인수인계 · 사무팀 · 관리회사</div>';
      d.onclick = function () { whoOpen(); }; p.insertBefore(d, p.firstChild);
    } catch (e) {}
  }, 1500);
})();
var DONG = null;
function dongLoad(cb) { (typeof ajRun==='function'?ajRun:run)('datDong', {}, function (r) { DONG = r; try { localStorage.setItem('dong:' + __LS.slice(-12), JSON.stringify(r)); } catch (e) {} dongTidy(); cb && cb(r); }); }
function dongInputs() {
  var L = []; document.querySelectorAll('input').forEach(function (i) {
    if (i.dataset.dong) return;
    var ph = i.getAttribute('placeholder') || '', lb = '', pv = i.previousElementSibling;
    if (pv && /LABEL|DIV|B/.test(pv.tagName)) lb = pv.textContent || '';
    if (/^호실|호수/.test(ph) || /^호실/.test(lb.trim()) || i.id === 'aj-ho') L.push(i);
  });
  return L;
}
function dongTidy() {
  var L = (DONG && DONG.list) || []; if (!L.length) return;
  dongInputs().forEach(function (i) {
    i.dataset.dong = 1; try { i.type = 'text'; } catch (e) {} i.setAttribute('inputmode', 'numeric');
    i.setAttribute('placeholder', '호 (예: 1203)');
    var sel = document.createElement('select'); sel.className = 'dong-sel'; sel.style.cssText = 'flex:0 0 96px;width:96px;min-width:96px;margin-right:6px';
    sel.innerHTML = '<option value="">동</option>' + L.map(function (d) { return '<option>' + E(d) + '</option>'; }).join('');
    var wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;align-items:center;gap:0;flex:1;min-width:0';
    i.parentNode.insertBefore(wrap, i); wrap.appendChild(sel); wrap.appendChild(i); i.style.flex = '1'; i.style.minWidth = '0';
    var cur = (i.value || '').match(/^(\S+동)\s*(\d*)/); if (cur) { sel.value = cur[1]; }
    var comp = function () { var d = (i.value || '').replace(/^\S+동\s*/, '').replace(/\D/g, ''); i.value = sel.value && d ? sel.value + ' ' + d : d; };
    sel.addEventListener('change', comp); i.addEventListener('blur', comp); i.addEventListener('change', comp);
  });
}
function dongSetCard() {
  var p = document.getElementById('p-set'); if (!p || !p.offsetParent || document.getElementById('dong-card') || !DONG || !DONG.can) return;
  var L = DONG.list || [], c = document.createElement('div'); c.id = 'dong-card'; c.className = 'it';
  c.innerHTML = '<div class="tx"><b>세대 표기</b> <span class="mt">' + (L.length ? '여러 동 · ' + L.length + '개 동' : '한 동짜리 · 호수만') + '</span></div>' +
    '<div class="mt" style="margin:6px 0">한 동짜리 건물은 비워 두면 호수만 써요. 여러 동이면 동 이름을 쉼표로 넣으세요. 민원·일지·입주퇴거의 호실 칸 앞에 동 고르기가 생겨요.</div>' +
    '<div class="bt" style="flex-wrap:wrap;gap:6px;margin-bottom:6px">' + [['101동~', '101,102,103,104,105'], ['1동~', '1,2,3,4,5'], ['가동~', '가,나,다,라'], ['A동~', 'A,B,C,D']].map(function (x) { return '<button class="sm m" onclick="document.getElementById(\'dong-in\').value=\'' + x[1].split(',').map(function (y) { return y + '동'; }).join(', ') + '\'">' + x[0] + '</button>'; }).join('') + '</div>' +
    '<input id="dong-in" placeholder="예) 101동, 102동, 103동  ·  가동, 나동  ·  상가동" value="' + E(L.join(', ')) + '">' +
    '<div class="bt" style="margin-top:8px"><button onclick="dongSave()">저장</button>' + (L.length ? '<button class="m" onclick="document.getElementById(\'dong-in\').value=\'\';dongSave()">한 동짜리로 (호수만)</button>' : '') + '</div>';
  p.insertBefore(c, p.firstChild);
}
function dongSave() { var v = document.getElementById('dong-in').value; (typeof ajRun==='function'?ajRun:run)('datDong', { set: 1, list: v }, function (r) { DONG = r; toast(r.list.length ? r.list.length + '개 동으로 저장했어요' : '호수만 쓰도록 바꿨어요'); var c = document.getElementById('dong-card'); if (c) c.remove(); dongSetCard(); }); }
(function () {
  try { var c = localStorage.getItem('dong:' + __LS.slice(-12)); if (c) DONG = JSON.parse(c); } catch (e) {}
  setTimeout(function () { try { dongLoad(); } catch (e) {} }, 1200);
  setInterval(function () { try { dongTidy(); dongSetCard(); } catch (e) {} }, 1200);
})();
var TERMS = null;
(function () {
  var CK = 'terms:' + String(__LS || '').slice(-12); var TRM_DONE = typeof WeakMap === 'function' ? new WeakMap() : { get: function () {}, set: function () {} };
  var TRM_LIST = [], TRM_SIG = '';
  try { var c = localStorage.getItem(CK); if (c) TERMS = JSON.parse(c); } catch (e) {}
  var SKIP = '#msgs, .bub, #ofeed, .j2-b, .cd-n, .cd-v, .a2-t, .a2-m, .b-li, .it .tx > .mt.user, input, textarea, select, script, style, #terms-card';
  var SEL = 'header .tabs a, header .tabs button, .fv, #afv button, nav button, .ui-grp button, .ph-bx > b, .ph-bx .j2-top b, .b-h b, .w-h, .w-top b, .w-sol, .ui3-step b, .ui3-step span, .ui-hd b, #ui-strip *, [id^=p-] > b, [id^=p-] > .it > .tx > b, [id^=p-] > div > b:first-child, .card > b, .bt button, .j2-add, .j2-sec span, .j2-src, .p2-h, .p2-s, .p2-b b, .p2-b span, .p2-t b, .p2-t span, label, .empty, .j2-empty, .a2-none, .cd-h, .cd-s, header .ti b';
  function apply() {
    var m = (TERMS && TERMS.map) || {}, keys = Object.keys(m).sort(function (a, b) { return b.length - a.length; });
    var sig = JSON.stringify(m); if (sig !== TRM_SIG) { TRM_LIST.forEach(function (x) { try { if (x.a) { if (x.n.getAttribute('placeholder') === x.to) { x.n.setAttribute('placeholder', x.from); x.n.removeAttribute('data-trm'); } } else if (x.n.nodeValue === x.to) { x.n.nodeValue = x.from; if (TRM_DONE.delete) TRM_DONE.delete(x.n); } } catch (e) {} }); TRM_LIST = []; TRM_SIG = sig; }
    if (TRM_LIST.length > 3000) TRM_LIST = TRM_LIST.filter(function (x) { return x.n.isConnected; });
    if (keys.length) {
      var tgs = keys.map(function (k, i) { return [String(m[k] || ''), i]; }).filter(function (x) { return x[0]; }).sort(function (a, b) { return b[0].length - a[0].length; });
      var sub = function (v) { if (!v) return v; var hit = false; tgs.forEach(function (x) { if (v.indexOf(x[0]) >= 0) v = v.split(x[0]).join('\u0001' + x[1] + '\u0002'); }); keys.forEach(function (k, i) { if (v.indexOf(k) >= 0) { hit = true; v = v.split(k).join('\u0001' + i + '\u0002'); } }); if (!hit) return null; keys.forEach(function (k, i) { v = v.split('\u0001' + i + '\u0002').join(m[k]); }); return v; };
      document.querySelectorAll(SEL).forEach(function (el) {
        if (el.closest(SKIP)) return;
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) { var v0 = n.nodeValue; if (!v0 || !v0.trim() || (n.parentElement && n.parentElement.closest(SKIP))) continue; if (TRM_DONE.get(n) === v0) continue; var r = window.uiSafe ? uiSafe(v0, function (x) { var y = sub(x); return y == null ? x : y; }, 'all') : sub(v0); if (r != null && r !== v0) { n.nodeValue = r; TRM_DONE.set(n, r); TRM_LIST.push({ n: n, from: v0, to: r }); } }
      });
      document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (i) { var ph = i.getAttribute('placeholder'); if (i.getAttribute('data-trm') === ph) return; var r = sub(ph); if (r != null && r !== ph) { i.setAttribute('placeholder', r); i.setAttribute('data-trm', r); TRM_LIST.push({ a: 1, n: i, from: ph, to: r }); } });
    }
    var OFFL = { req: /필수 서류|법정/, cw: /민원|요청 미처리/, em: /비상/, eq: /설비/, wp: /작업허가/, mt: /검침/, st: /반복 민원/, stock: /재고/, offi: /공식서류/ };
    ((TERMS && TERMS.off) || []).forEach(function (k) {
      var t = document.getElementById('t-' + k); if (t) t.style.display = 'none';
      if (OFFL[k]) document.querySelectorAll('#ui-strip .ui-st, #ui-strip button, .p2-t').forEach(function (b) { if (OFFL[k].test(b.textContent || '')) b.style.display = 'none'; });
    });
    card();
  }
  function load() { (typeof ajRun === 'function' ? ajRun : run)('datTerms', {}, function (r) { TERMS = r; try { localStorage.setItem(CK, JSON.stringify(r)); } catch (e) {} apply(); }); }
  window.termsReload = load;
  function card() {
    var p = document.getElementById('p-set'); if (!p || !p.offsetParent || !TERMS || !TERMS.can || document.getElementById('terms-card')) return;
    var m = TERMS.map || {}, rows = Object.keys(m).map(function (k) { return [k, m[k]]; }); while (rows.length < 4) rows.push(['', '']);
    var c = document.createElement('div'); c.id = 'terms-card'; c.className = 'it';
    c.innerHTML = '<div class="tx"><b>화면 이름 바꾸기</b> <span class="mt">시설 일이 아니어도 우리 팀 말로</span></div>' +
      '<div class="mt" style="margin:6px 0">버튼·탭·제목에 나오는 말을 바꿔요 (직원이 쓴 글은 그대로). 예를 들어 업무일지는 업무 보고로, 민원은 요청으로, 현장은 회사로 바꿀 수 있어요. 쓰지 않는 기능은 위 [현장 유형]에서 <b>일반 회사·팀</b>을 고르거나 [기능 켜기·끄기]에서 끄세요.</div>' +
      '<div class="bt" style="margin-bottom:6px"><button class="sm m" onclick="termsPreset(\'회사·팀용\')">회사·팀용 이름으로 한 번에</button>' + (Object.keys(m).length ? '<button class="sm m" onclick="termsSave({})">원래 이름으로</button>' : '') + '</div>' +
      '<div id="terms-rows">' + rows.map(function (r) { return '<div style="display:flex;gap:6px;align-items:center;margin:4px 0"><input class="tr-a" placeholder="원래 말" value="' + E(r[0]) + '" style="flex:1"><span class="mt" aria-hidden="true">›</span><input class="tr-b" placeholder="바꿀 말" value="' + E(r[1]) + '" style="flex:1"></div>'; }).join('') + '</div>' +
      '<div class="bt" style="margin-top:6px"><button class="sm m" onclick="termsAddRow()">+ 줄 추가</button><button onclick="termsSaveRows()">저장</button></div>';
    var dc = document.getElementById('dong-card'); p.insertBefore(c, dc ? dc.nextSibling : p.firstChild);
  }
  window.termsAddRow = function () { var b = document.getElementById('terms-rows'); if (b) b.insertAdjacentHTML('beforeend', '<div style="display:flex;gap:6px;align-items:center;margin:4px 0"><input class="tr-a" placeholder="원래 말" style="flex:1"><span class="mt" aria-hidden="true">›</span><input class="tr-b" placeholder="바꿀 말" style="flex:1"></div>'); };
  window.termsSaveRows = function () { var o = {}; document.querySelectorAll('#terms-rows > div').forEach(function (d) { var a = d.querySelector('.tr-a').value.trim(), b = d.querySelector('.tr-b').value.trim(); if (a && b) o[a] = b; }); termsSave(o); };
  window.termsSave = function (map) { (typeof ajRun === 'function' ? ajRun : run)('datTerms', { set: 1, map: map }, function (r) { TERMS = r; try { localStorage.setItem(CK, JSON.stringify(r)); } catch (e) {} toast('저장했어요. 화면을 새로 열면 모두 바뀌어요'); var c = document.getElementById('terms-card'); if (c) c.remove(); setTimeout(function () { location.reload(); }, 900); }); };
  window.termsPreset = function (n) { (typeof ajRun === 'function' ? ajRun : run)('datTerms', { set: 1, preset: n }, function (r) { TERMS = r; try { localStorage.setItem(CK, JSON.stringify(r)); } catch (e) {} toast('회사·팀용 이름으로 바꿨어요'); setTimeout(function () { location.reload(); }, 900); }); };
  var tm = null, busy = false, mo = new MutationObserver(function () { if (busy) return; clearTimeout(tm); tm = setTimeout(function () { busy = true; try { apply(); } catch (e) {} setTimeout(function () { busy = false; }, 0); }, 180); });
  function start() { apply(); mo.observe(document.body, { childList: true, subtree: true, characterData: false }); setTimeout(load, 1500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else setTimeout(start, 0);
})();
(function () {
  var ST = null, RQ = {}, seq = 0;
  try { ST = JSON.parse(localStorage.getItem('store:' + __LS.slice(-12)) || 'null'); } catch (e) {}
  function load() { try { (typeof ajRun === 'function' ? ajRun : run)('datStore', {}, function (r) { ST = r; try { localStorage.setItem('store:' + __LS.slice(-12), JSON.stringify(r)); } catch (e) {} }); } catch (e) {} }
  window.__driveDone = function (id, ok, v) { var f = RQ[id]; delete RQ[id]; if (f) f(ok, v); };
  function canDrive() { return ST && ST.mode === '각자' && window.FacAndroid && typeof FacAndroid.driveSave === 'function'; }
  window.storeMode = function () { return ST; };
  window.__fastPre = function (c, go) {
    if (c.fn !== 'teamApi' || c.args[1] !== 'talkPost' || !canDrive()) return false;
    var p = c.args[2] || {}, ph = (p.photos || []).slice(); if (!ph.length) return false;
    try { toast('내 구글 드라이브에 사진 올리는 중…', 20000); } catch (e) {}
    var ids = [], fail = [], left = ph.length, fin = false;
    var end = function () { if (fin) return; fin = true; p.ext = ids.filter(Boolean); p.photos = fail; c.args[2] = p; go(); };
    var to = setTimeout(function () { Object.keys(RQ).forEach(function (k) { if (RQ[k]) RQ[k](false, 'timeout'); }); }, 90000);
    ph.forEach(function (b64, i) {
      var id = 'd' + (++seq) + '_' + Date.now();
      RQ[id] = function (ok, v) { if (ok && v) ids[i] = v; else fail.push(b64); if (--left === 0) { clearTimeout(to); end(); } };
      try { FacAndroid.driveSave(id, '시설ERP_' + new Date().toISOString().slice(0, 19).replace(/\D/g, '') + '_' + (i + 1) + '.jpg', b64, ST.owner || ''); } catch (e) { RQ[id](false, ''); }
    });
    return true;
  };
  var last = Date.now(), n = 0;
  ['touchstart', 'keydown', 'mousedown', 'scroll'].forEach(function (ev) { window.addEventListener(ev, function () { last = Date.now(); }, { passive: true }); });
  setTimeout(function () {
    try {
      if (typeof pingTick !== 'function' || window.__pingWrapped) return; window.__pingWrapped = 1;
      var orig = pingTick;
      window.pingTick = function () { n++; if (Date.now() - last > 300000 && n % 4) return; return orig.apply(this, arguments); };
    } catch (e) {}
  }, 0);
  var CPK = 'copy:' + __LS.slice(-12);
  window.copyNow = function (quiet) {
    if (!(ST && ST.mode === '각자' && window.FacAndroid && typeof FacAndroid.driveSaveDoc === 'function')) { if (!quiet) try { toast(ST && ST.mode !== '각자' ? '부서·기업 구독은 결제자 계정만 기록을 가져요' : '폰 앱에서 할 수 있어요'); } catch (e) {} return; }
    var R = typeof ajRun === 'function' ? ajRun : run, save = function (r, folder, keep, cb) {
      if (!r || r.skip || !r.text) { cb && cb(false); return; }
      var id = 'c' + Date.now() + Math.random().toString(36).slice(2, 6);
      RQ[id] = function (ok) { cb && cb(ok, r); };
      try { FacAndroid.driveSaveDoc(id, r.name, 'application/json', btoa(unescape(encodeURIComponent(r.text))), folder, keep); } catch (e) { delete RQ[id]; cb && cb(false); }
    };
    R('datCopy', {}, function (r) {
      save(r, '시설ERP 기록', 7, function (ok, x) {
        if (ok) { try { localStorage.setItem(CPK, new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10)); } catch (e) {} }
        R('datCopy', { mine: 1 }, function (m) { save(m, '시설ERP 내 기록', 3, function (ok2) { if (!quiet) try { toast(ok ? '사본 저장: 현장 공유 기록' + (ok2 ? ' + 내가 쓴 기록' : '') + ' (연락처는 가림)' : '사본 저장 실패 — 다음에 다시'); } catch (e) {} }); });
      });
    });
  };
  window.copyLast = function () { try { return localStorage.getItem(CPK) || ''; } catch (e) { return ''; } };
  setTimeout(function () { try { if (copyLast() !== new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10)) copyNow(true); } catch (e) {} }, 15000);
  setTimeout(load, 1800);
})();
var FEE = null, FEET = null, FEEV = [], FEEX = [];
function feeRun(a, p, ok) { (typeof ajRun === 'function' ? ajRun : run)(a, p, ok); }
function feeSheet(h) { (typeof phSheet === 'function' ? phSheet : mOpen)(h); }
function feeWon(n) { n = Math.round(+n || 0); return n.toLocaleString() + '원'; }
function feeToday() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function feeCss() {
  if (document.getElementById('fee-css')) return; var s = document.createElement('style'); s.id = 'fee-css';
  s.textContent = '.fee-tile{display:flex;gap:12px;align-items:center;padding:14px;border:1px solid var(--ln);border-radius:16px;background:var(--card);margin:8px 0;cursor:pointer}.fee-tile b{font-size:15px;color:var(--tx)}.fee-ic{flex:0 0 42px;height:42px;border-radius:12px;background:rgba(15,118,110,.1);color:#0F766E;display:flex;align-items:center;justify-content:center;font-size:17px}.fee-f{display:block;margin:10px 0 4px;font-size:12.5px;color:var(--mu);font-weight:600}.fee-in{width:100%;box-sizing:border-box;padding:10px 12px;font-size:15px}.fee-row{display:flex;gap:8px}.fee-row>*{flex:1;min-width:0}.fee-tb{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}.fee-tb td{padding:7px 4px;border-bottom:1px solid var(--ln);vertical-align:top}.fee-tb td.n{text-align:right;white-space:nowrap}.fee-sum{margin-top:12px;padding:14px;border-radius:16px;background:rgba(15,118,110,.08);text-align:center}.fee-sum b{font-size:21px;color:#0F766E}.fee-note{font-size:12.5px;color:var(--mu);margin-top:8px;line-height:1.5}.fee-al{padding:10px 12px;border-radius:12px;border:1px solid var(--ln);margin:6px 0;background:var(--card)}.fee-al.r{border-color:#FCA5A5}.fee-al.y{border-color:#FCD34D}.fee-chk{display:flex;gap:8px;align-items:center}.fee-lock{font-size:12.5px;color:#B45309;margin-left:4px}';
  document.head.appendChild(s);
}
function feeOpen() { feeCss(); try { toast('관리비·퇴거를 여는 중…', 20000); } catch (e) {} feeRun('datFee', {}, function (r) { try { var t = document.getElementById('toast'); if (t) t.style.display = 'none'; } catch (e) {} FEE = r; feeHome(); }); }
function feeHome() {
  var r = FEE || {}, lk = r.beta && typeof betaTag === 'function' ? betaTag() : r.paid ? '' : '<span class="fee-lock">문서는 구독</span>';
  var h = '<div class="j2-top"><b>관리비 · 퇴거</b></div>' +
    '<div class="mt" style="margin:-2px 0 6px">' + (r.last ? '관리비 자료 ' + E(r.last) + ' · ' + r.n + '세대 (' + r.months.length + '개월)' : '먼저 세대별 관리비 엑셀을 한 번 올려 두면 정산·청구가 자동으로 계산돼요') + '</div>' +
    '<div class="fee-tile" onclick="feeSettle()"><div class="fee-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 2h14v20l-2.5-1.5L14 22l-2-1.5-2 1.5-2.5-1.5L5 22zM9 7h6M9 11h6M9 15h4"/></svg></div><div style="flex:1"><b>퇴거 정산</b>' + lk + '<div class="mt">호실·퇴거일·검침값만 넣으면 일할 정산서</div></div><span class="mt">›</span></div>' +
    '<div class="fee-tile" onclick="feeVacant()"><div class="fee-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V21H3zM9 21v-6h6v6"/></svg></div><div style="flex:1"><b>공가 관리비 청구</b>' + lk + '<div class="mt">빈 세대·기간 고르면 청구표 자동</div></div><span class="mt">›</span></div>' +
    '<div class="fee-tile" onclick="feeTrend()"><div class="fee-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18M7 14l4-4 4 4 5-5"/></svg></div><div style="flex:1"><b>호실별 추이 · 이상</b><div class="mt">전기·수도 급증, 미납 누적을 먼저 알려 줘요</div></div><span class="mt">›</span></div>' +
    '<div class="fee-tile" onclick="feeBundle()"><div class="fee-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/></svg></div><div style="flex:1"><b>청구 묶음 정리</b><div class="mt">완료보고서 zip을 올리면 호실별 이력으로' + (r.hist ? ' · 지금 ' + r.hist + '건' : '') + '</div></div><span class="mt">›</span></div>' +
    '<button style="width:100%;margin-top:10px" onclick="feeImportPick()">세대별 관리비 엑셀 올리기</button>' +
    '<input type="file" id="fee-xl" accept=".xlsx,.xls" style="display:none" onchange="feeImport(this)">' +
    '<div class="fee-note">이름·연락처·입주일·계좌 같은 개인정보 열은 가져오지 않아요. 동·호와 항목별 금액만 내 구글 드라이브의 앱 자료에 저장돼요.</div>' +
    ((r.settles || []).length ? '<h2>최근 퇴거 정산</h2>' + r.settles.map(function (x) { return '<div class="it"><div class="tx"><b>' + E(x.ho) + '호</b> <span class="mt">퇴거 ' + E(x.out) + ' · ' + feeWon(x.total) + '</span></div>' + (x.url ? '<div class="bt"><button class="sm" onclick="window.open(\''+EJ(x.url) + '\')">PDF</button></div>' : '') + '</div>'; }).join('') : '');
  feeSheet(h);
}
function feeImportPick() { var i = document.getElementById('fee-xl'); if (i) i.click(); }
function feeB64(file, cb) { var rd = new FileReader(); rd.onload = function () { cb(String(rd.result).split(',')[1]); }; rd.readAsDataURL(file); }
function feeImport(inp) {
  var f = inp.files && inp.files[0]; if (!f) return; toast('관리비 엑셀 읽는 중…');
  feeB64(f, function (b) { feeRun('datFeeImport', { name: f.name, b64: b }, function (r) { toast(r.ym + ' 관리비 ' + r.n + '세대 가져옴'); feeOpen(); }); });
}
function feeSettle() {
  var u = (FEE && FEE.unit) || {};
  var h = '<div class="j2-top"><b>퇴거 정산</b></div><div class="mt" style="margin:-2px 0 4px">기준월 관리비를 퇴거일까지 일할 계산하고, 검침값으로 전기·수도를 더해요</div>' +
    '<div class="fee-row"><div><span class="fee-f">동 (없으면 비움)</span><input class="fee-in" id="st-dong" inputmode="numeric"></div><div><span class="fee-f">호실</span><input class="fee-in" id="st-ho" inputmode="numeric" placeholder="1101"></div></div>' +
    '<span class="fee-f">퇴거일</span><input class="fee-in" type="date" id="st-out" value="' + feeToday() + '">' +
    '<span class="fee-f">일할 기준</span><select class="fee-in" id="st-basis"><option value="달력">달력 일수 (그 달 30·31일)</option><option value="30일">30일 고정</option></select>' +
    '<span class="fee-f">전기 검침 (전월 → 퇴거일 · 단가)</span><div class="fee-row"><input class="fee-in" id="st-ep" inputmode="decimal" placeholder="전월"><input class="fee-in" id="st-ec" inputmode="decimal" placeholder="퇴거일"><input class="fee-in" id="st-eu" inputmode="decimal" placeholder="원/kWh" value="' + (u.eu || '') + '"></div>' +
    '<span class="fee-f">수도 검침 (전월 → 퇴거일 · 단가)</span><div class="fee-row"><input class="fee-in" id="st-wp" inputmode="decimal" placeholder="전월"><input class="fee-in" id="st-wc" inputmode="decimal" placeholder="퇴거일"><input class="fee-in" id="st-wu" inputmode="decimal" placeholder="원/톤" value="' + (u.wu || '') + '"></div>' +
    '<label style="display:flex;gap:8px;align-items:center;margin-top:8px;font-size:14px"><input type="checkbox" id="st-inc" style="width:20px!important;height:20px;flex:0 0 20px;margin:0"> 검침값이 없으면 기준월 전기·수도(가스·급탕·난방 포함)도 일할로 넣기</label>' +
    '<span class="fee-f">이전 미납 관리비</span><input class="fee-in" id="st-un" inputmode="numeric" placeholder="0">' +
    '<span class="fee-f">기타 (원상복구비·열쇠 등, 없으면 비움)</span><div class="fee-row"><input class="fee-in" id="st-xk" placeholder="항목"><input class="fee-in" id="st-xa" inputmode="numeric" placeholder="금액"></div>' +
    '<button style="width:100%;margin-top:14px" onclick="feeSettleGo(0)">계산하기</button><div id="st-out-box"></div>';
  feeSheet(h);
}
function feeSettleP() {
  var g = function (id) { var e = document.getElementById(id); return e ? (e.type === 'checkbox' ? e.checked : e.value.trim()) : ''; };
  var p = { dong: g('st-dong'), ho: g('st-ho'), out: g('st-out'), basis: g('st-basis'), ep: g('st-ep'), ec: g('st-ec'), eu: g('st-eu'), wp: g('st-wp'), wc: g('st-wc'), wu: g('st-wu'), incUse: g('st-inc'), unpaid: g('st-un') };
  if (g('st-xk') && g('st-xa')) p.extra = [{ k: g('st-xk'), amt: g('st-xa') }];
  return p;
}
function feeSettleGo(doc) {
  var p = feeSettleP();
  if (doc) { if (cdDocOn()) { cdDocGo('settle', p, null, '정산서 만드는 중…'); return; } toast('정산서 만드는 중…'); feeRun('datSettleDoc', p, function (r) { toast('정산서 완성 · ' + feeWon(r.total)); window.open(r.pdf); }); return; }
  feeRun('datSettle', p, function (r) {
    var h = '<div class="mt" style="margin-top:14px">기준월 <b>' + E(r.base) + '</b> (그 달 ' + feeWon(r.full) + ') · 일할 <b>' + r.day + '/' + r.div + '일</b>' + (r.knownUnpaid ? ' · 자료상 미납 ' + feeWon(r.knownUnpaid) : '') + '</div>' +
      '<table class="fee-tb">' + r.lines.map(function (x) { return '<tr><td>' + E(x.k) + '<div class="mt">' + E(x.how) + '</div></td><td class="n">' + feeWon(x.amt) + '</td></tr>'; }).join('') + '</table>' +
      '<div class="fee-sum"><div class="mt">정산 합계</div><b>' + feeWon(r.total) + '</b></div>' +
      '<div class="fee-note">해당 월 관리비가 아직 부과 전이면 기준월로 추정한 금액이에요. 실제 부과 뒤 차액을 정산하세요. 10원 단위 반올림.</div>' +
      '<button style="width:100%;margin-top:10px" onclick="feeSettleGo(1)">정산서 PDF 만들기' + (FEE && !FEE.paid ? ' 🔒' : '') + '</button>';
    var b = document.getElementById('st-out-box'); if (b) { b.innerHTML = h; b.scrollIntoView({ behavior: 'smooth' }); }
  });
}
function feeVacant() {
  if (!FEEV.length) FEEV = [{ dong: '', ho: '', from: '', to: '', amt: '' }];
  var last = (FEE && FEE.last) || '';
  var h = '<div class="j2-top"><b>공가 관리비 청구</b></div><div class="mt" style="margin:-2px 0 4px">빈 세대의 공실 기간만큼 해당 월 관리비를 일할해서 청구표를 만들어요</div>' +
    '<span class="fee-f">청구 월 (기준 관리비)</span><input class="fee-in" type="month" id="vc-ym" value="' + E(last) + '">' +
    '<span class="fee-f">청구처</span><input class="fee-in" id="vc-to" placeholder="예: 가나다건물 사업소">' +
    '<div id="vc-rows"></div><button class="m" style="width:100%;margin-top:8px" onclick="feeVacAdd()">+ 세대 추가</button>' +
    '<button style="width:100%;margin-top:10px" onclick="feeVacGo(0)">계산하기</button><div id="vc-out"></div>';
  feeSheet(h); feeVacDraw();
}
function feeVacDraw() {
  var b = document.getElementById('vc-rows'); if (!b) return;
  b.innerHTML = FEEV.map(function (x, i) { return '<div style="border:1px solid var(--ln);border-radius:16px;padding:10px;margin-top:8px"><div class="fee-row"><input class="fee-in" placeholder="동" inputmode="numeric" value="' + E(x.dong) + '" oninput="FEEV[' + i + '].dong=this.value"><input class="fee-in" placeholder="호" inputmode="numeric" value="' + E(x.ho) + '" oninput="FEEV[' + i + '].ho=this.value"></div><div class="fee-row" style="margin-top:6px"><input class="fee-in" type="date" value="' + E(x.from) + '" oninput="FEEV[' + i + '].from=this.value"><input class="fee-in" type="date" value="' + E(x.to) + '" oninput="FEEV[' + i + '].to=this.value"></div><div class="fee-row" style="margin-top:6px"><input class="fee-in" placeholder="금액 직접 (비우면 자동)" inputmode="numeric" value="' + E(x.amt) + '" oninput="FEEV[' + i + '].amt=this.value">' + (FEEV.length > 1 ? '<button class="m sm" style="flex:0 0 auto" onclick="FEEV.splice(' + i + ',1);feeVacDraw()">빼기</button>' : '') + '</div></div>'; }).join('');
}
function feeVacAdd() { var l = FEEV[FEEV.length - 1] || {}; FEEV.push({ dong: l.dong || '', ho: '', from: l.from || '', to: l.to || '', amt: '' }); feeVacDraw(); }
function feeVacGo(doc) {
  var ym = (document.getElementById('vc-ym') || {}).value || '', to = (document.getElementById('vc-to') || {}).value || '';
  var p = { ym: ym, to: to, rows: FEEV.filter(function (x) { return x.ho; }) };
  if (doc) { if (cdDocOn()) { cdDocGo('vacant', p, null, '청구서 만드는 중…'); return; } toast('청구서 만드는 중…'); feeRun('datVacantDoc', p, function (r) { toast('청구서 완성 · ' + feeWon(r.total)); window.open(r.pdf); }); return; }
  feeRun('datVacant', p, function (r) {
    var h = '<table class="fee-tb"><tr><td><b>세대</b></td><td><b>기간</b></td><td class="n"><b>청구액</b></td></tr>' + r.rows.map(function (x) { return '<tr><td>' + (x.동 ? E(x.동) + '-' : '') + E(x.호) + (x.noData ? '<div class="mt warn-t">관리비 자료 없음</div>' : '') + '</td><td>' + E(x.from.slice(5)) + '~' + E(x.to.slice(5)) + '<div class="mt">' + x.days + '/' + x.md + '일 · 월 ' + feeWon(x.full) + '</div></td><td class="n">' + feeWon(x.amt) + '</td></tr>'; }).join('') + '</table>' +
      '<div class="fee-sum"><div class="mt">청구 합계</div><b>' + feeWon(r.total) + '</b></div>' +
      '<button style="width:100%;margin-top:10px" onclick="feeVacGo(1)">청구서 PDF · 정산표 만들기' + (FEE && !FEE.paid ? ' 🔒' : '') + '</button>';
    var b = document.getElementById('vc-out'); if (b) { b.innerHTML = h; b.scrollIntoView({ behavior: 'smooth' }); }
  });
}
function feeTrend() { feeRun('datFeeTrend', {}, function (r) { FEET = r; feeTrendDraw(''); }); }
function feeTrendDraw(q) {
  var r = FEET || { months: [], alerts: [], units: [] };
  if (!r.months.length) { feeSheet('<div class="j2-top"><b>호실별 추이</b></div><div class="empty">관리비 자료가 없어요. 세대별 관리비 엑셀을 매달 올리면 여기서 비교해요.</div><button style="width:100%;margin-top:10px" onclick="feeOpen()">관리비 엑셀 올리러 가기</button>'); return; }
  var L = r.units.filter(function (u) { return !q || u.k.indexOf(q) >= 0 || u.k.replace(/[^0-9]/g, '').indexOf(q) >= 0; });
  var h = '<div class="j2-top"><b>호실별 추이 · 이상</b></div><div class="mt" style="margin:-2px 0 8px">' + E(r.months[0]) + ' ~ ' + E(r.months[r.months.length - 1]) + ' · ' + r.units.length + '세대</div>' +
    (r.alerts.length ? '<h2>먼저 볼 세대 (' + r.alerts.length + ')</h2>' + r.alerts.slice(0, 40).map(function (a) { return '<div class="fee-al ' + (a.lv === 'r' && !/미납/.test(a.kind || '') ? 'y' : a.lv) + '"><b>' + (a.동 ? E(a.동) + '-' : '') + E(a.호) + '호</b> <span class="mt">' + E(a.kind) + '</span><div style="font-size:14px;margin-top:2px">' + E(a.t) + '</div></div>'; }).join('') : '<div class="ui2-calm">이번 달 눈에 띄는 이상이 없어요</div>') +
    '<h2>세대별</h2><input class="fee-in" placeholder="호실 검색" value="' + E(q) + '" oninput="feeTrendDraw(this.value.replace(/\\D/g,\'\'))">' +
    '<table class="fee-tb"><tr><td><b>세대</b></td>' + r.months.map(function (m) { return '<td class="n"><b>' + E(m.slice(5)) + '월</b></td>'; }).join('') + '</tr>' +
    L.slice(0, 120).map(function (u) { return '<tr><td>' + E(u.k) + '</td>' + u.s.map(function (s) { return '<td class="n">' + (s ? Math.round(s[0] / 1000) + '천' + (s[3] ? '<div class="mt" style="color:#B91C1C">미납</div>' : '') : '<span class="mt">-</span>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>' +
    '<div class="fee-note">기준: 전기·수도가 이전 달 평균의 2배 이상, 미납이 2개월 이상 이어지거나 한 달 부과액의 2배 이상.</div>';
  feeSheet(h);
}
function feeBundle() {
  var h = '<div class="j2-top"><b>청구 묶음 정리</b></div><div class="mt" style="margin:-2px 0 8px">메일로 받은 zip이나 완료보고서를 올리면 파일 이름에서 날짜·호실·작업을 읽어 세대 이력으로 정리해요</div>' +
    '<div class="fee-note" style="margin:0 0 10px">예) (본관) 261012 1510호 PCB교체 완료 보고서.pdf → 2026-10-12 · 1510호 · 설비 · PCB교체<br>세대별 관리비 엑셀이 들어 있으면 관리비 자료로도 가져와요 (개인정보 열 제외). 그 밖의 회계 파일은 보관만 해요.</div>' +
    '<input type="file" id="fb-in" multiple accept=".zip,.pdf,.pptx,.hwp,.xlsx,.xls,.jpg,.jpeg,.png" style="display:none" onchange="feeBundleGo(this)">' +
    '<button style="width:100%" onclick="document.getElementById(\'fb-in\').click()">zip · 보고서 파일 고르기</button><div id="fb-out"></div>' +
    '<h2>호실 이력 찾기</h2><div class="fee-row"><input class="fee-in" id="fb-ho" inputmode="numeric" placeholder="호실 (비우면 전체)"><button class="m" style="flex:0 0 auto" onclick="feeHist()">보기</button></div><div id="fb-hist"></div>';
  feeSheet(h);
}
function feeBundleGo(inp) {
  var fs = Array.prototype.slice.call(inp.files || []); if (!fs.length) return;
  var big = fs.reduce(function (a, f) { return a + f.size; }, 0); if (big > 30 * 1024 * 1024) { toast('한 번에 30MB까지 올려 주세요'); return; }
  toast(fs.length + '개 파일 정리 중…'); var out = [], n = 0;
  fs.forEach(function (f, i) { feeB64(f, function (b) { out[i] = { name: f.name, mime: f.type, b64: b }; if (++n === fs.length) feeRun('datBundle', { files: out }, function (r) {
    var h = '<div class="fee-sum" style="text-align:left"><b style="font-size:15px">' + r.n + '개 파일 · 세대 이력 ' + r.hist + '건</b></div>' + r.out.map(function (x) { return '<div class="it"><div class="tx"><b style="font-size:14px">' + E(x.name) + '</b><div class="mt">→ ' + E(x.to) + '</div></div></div>'; }).join('');
    var b = document.getElementById('fb-out'); if (b) b.innerHTML = h; toast('정리 끝 · 세대 이력 ' + r.hist + '건'); }); }); });
}
function feeHist() {
  var ho = ((document.getElementById('fb-ho') || {}).value || '').trim();
  feeRun('datUnitHist', { ho: ho }, function (r) {
    var b = document.getElementById('fb-hist'); if (!b) return;
    b.innerHTML = r.items.length ? r.items.map(function (x) { return '<div class="it"><div class="tx"><b>' + E(x.ho) + '호</b> <span class="mt">' + E(x.d) + ' · ' + E(x.cat) + '</span><div style="font-size:14px">' + E(x.t) + '</div></div>' + (x.id ? '<div class="bt"><button class="sm" onclick="window.open(\'https://drive.google.com/file/d/' + E(x.id) + '/view\')">파일</button></div>' : '') + '</div>'; }).join('') : '<div class="empty">이력이 없어요</div>';
  });
}
setTimeout(function () { try { if (typeof FV === 'object' && FV) FV.fee = ['💰', '관리비·퇴거', function () { feeOpen(); }]; } catch (e) {} }, 0);
try { if (typeof FV === 'object' && FV) FV.fee = ['💰', '관리비·퇴거', function () { feeOpen(); }]; } catch (e) {}

(function () {
  if (window.__useOn) return; window.__useOn = 1;
  var PG = /m=team/.test(__LS) ? 'team' : 'admin', QK = 'use:q:' + PG, LK = 'use:t:' + PG, sent = null;
  function day() { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); }
  function qGet() { try { return JSON.parse(localStorage.getItem(QK) || '{}') || {}; } catch (e) { return {}; } }
  function qSet(o) { try { localStorage.setItem(QK, JSON.stringify(o)); } catch (e) {} }
  function rec(f) { f = String(f || '').replace(/[^\w:\-가-힣]/g, '').slice(0, 40); if (!f) return; var q = qGet(), k = day() + '|' + f; q[k] = (q[k] || 0) + 1; qSet(q); }
  window.useRec = rec;
  window.__usePull = function () {
    if (sent) return null; var q = qGet(), keys = Object.keys(q); if (!keys.length) return null;
    var last = 0; try { last = +localStorage.getItem(LK) || 0; } catch (e) {}
    if (Date.now() - last < 180000 && keys.length < 20) return null;
    var list = keys.slice(0, 60).map(function (k) { var a = k.split('|'); return { d: a[0], f: a[1], n: q[k], s: PG }; }), snap = {}; keys.slice(0, 60).forEach(function (k) { snap[k] = q[k]; });
    sent = snap; var key = typeof K !== 'undefined' ? K : '';
    return { fn: PG === 'team' ? 'teamApi' : 'appApi', args: [key, 'datUse', { list: list }], uo: undefined,
      ok: function () { var q2 = qGet(); Object.keys(snap).forEach(function (k) { q2[k] = (q2[k] || 0) - snap[k]; if (q2[k] <= 0) delete q2[k]; }); qSet(q2); try { localStorage.setItem(LK, String(Date.now())); } catch (e) {} sent = null; },
      bad: function () { sent = null; } };
  };
  function wrap(name, fid) {
    try { var f = window[name]; if (typeof f !== 'function' || f.__use) return; var g = function () { try { rec(fid(arguments)); } catch (e) {} return f.apply(this, arguments); }; g.__use = 1; window[name] = g; } catch (e) {}
  }
  function hook() {
    wrap('tab', function (a) { return 'tab:' + a[0]; });
    wrap('show', function (a) { return 'show:' + a[0]; });
    Object.keys(window).forEach(function (n) { if (/^[a-z][A-Za-z0-9]*Open2?$/.test(n) && n !== 'useOpen' && n !== 'window') wrap(n, function () { return 'open:' + n.replace(/Open2?$/, ''); }); });
  }
  setTimeout(hook, 1500); setTimeout(hook, 4000);
  var NM = { 'tab:home': '홈', 'tab:talk': '업무공유', 'tab:cw': '민원', 'tab:cal': '일정', 'tab:hr': '근무·휴가', 'tab:mem': '팀원', 'tab:set': '설정', 'tab:offi': '공식서류', 'tab:help': '설명서', 'tab:em': '비상', 'tab:eq': '설비', 'tab:stock': '재고', 'tab:wp': '작업허가', 'tab:hq': '본사 허브', 'tab:hqd': '본사 결재',
    'show:home': '관리 홈', 'show:chk': '확인할 것', 'show:cal': '관리 일정', 'show:ctl': '관리 설정', 'show:tool': '도구', 'show:memo': '메모', 'show:mv': '입퇴거',
    'open:find': '점검 지적사항', 'open:fee': '관리비·퇴거', 'open:pay': '구독 화면', 'open:who': '누가 쓰면 좋을까요', 'open:brief': '현장 파악', 'open:card': '명함', 'open:jn': '일지', 'open:apv': '결재', 'open:saved': '아낀 시간', 'open:plan': '버전 안내', 'open:pd': '사진대지', 'open:dat': '자료함', 'open:meet': '회의록', 'open:jf': '일지 양식', 'open:use': '사용 횟수' };
  function nm(f) { return NM[f] || f.replace(/^(tab|show|open):/, ''); }
  window.useOpen = function (days) {
    (typeof ajRun === 'function' ? ajRun : run)('datUseStats', { days: days || 14 }, function (r) {
      var mx = r.items.length ? r.items[0].n : 1;
      var h = '<div style="font-size:17px;font-weight:700;color:var(--tx)">기능별 사용 횟수</div><div class="mt" style="margin:4px 0 10px">이 현장에서 어떤 화면을 많이 열었는지예요. 기능 이름·날짜·횟수만 이 현장 기록(사용기록)에 남고, 개발자에게 보내지 않아요.</div>' +
        '<div style="display:flex;gap:6px;margin-bottom:10px">' + [14, 30].map(function (d) { return '<button style="flex:1;min-height:40px" class="' + (r.days === d ? '' : 'm') + '" onclick="useOpen(' + d + ')">최근 ' + d + '일</button>'; }).join('') + '</div>' +
        (r.items.length ? r.items.map(function (x) { return '<div style="display:flex;align-items:center;gap:10px;min-height:40px;border-top:1px solid var(--ln)"><div style="flex:0 0 42%;font-size:14px;color:var(--tx)">' + E(nm(x.f)) + '</div><div style="flex:1;height:8px;border-radius:4px;background:var(--bg)"><div style="height:8px;border-radius:4px;background:#0F766E;width:' + Math.max(4, Math.round(x.n / mx * 100)) + '%"></div></div><b style="flex:0 0 48px;text-align:right;font-size:14px;color:var(--tx)">' + x.n + '회</b></div>'; }).join('') : (typeof ui3Empty === 'function' ? ui3Empty('chart', '아직 기록이 없어요', '앱을 쓰다 보면 여기에 쌓여요') : '<div class="empty">아직 기록이 없어요</div>')) +
        '<div class="mt" style="margin-top:10px">' + E(r.from) + '부터 · 몇 분씩 모았다가 함께 저장해서 바로 안 보일 수 있어요.</div>';
      (typeof phSheet === 'function' ? phSheet : mOpen)(h);
    });
  };
  function card() {
    var own = PG === 'admin' || (typeof ME !== 'undefined' && ME && (ME.role === '소유자' || ME.role === '관리자'));
    if (!own) return;
    ['p-set', 'p-ctl'].forEach(function (id) {
      var s = document.getElementById(id); if (!s || document.getElementById('use-card')) return;
      var d = document.createElement('div'); d.className = 'card'; d.id = 'use-card';
      d.innerHTML = '<b>기능별 사용 횟수</b><div class="mt" style="margin:4px 0 8px">베타 기간에 어떤 기능을 많이 쓰는지 최근 14일·30일로 봐요.</div><div class="bt"><button class="m" type="button" onclick="useOpen(14)">사용 횟수 보기</button></div>';
      var first = s.querySelector('.card'); s.insertBefore(d, first ? first.nextSibling : null);
    });
  }
  setTimeout(card, 1200); setInterval(function () { try { card(); } catch (e) {} }, 4000);
})();
(function () {
  function card() {
    var s = document.getElementById('p-ctl'); if (!s || document.getElementById('key-card')) return;
    var d = document.createElement('div'); d.className = 'card'; d.id = 'key-card';
    d.innerHTML = '<b>관리 화면 주소 바꾸기</b><div class="mt" style="margin:4px 0 8px">이 화면 주소가 남에게 넘어갔거나 폰을 잃어버렸을 때 써요. 바꾸면 예전 관리 주소와 폰 입력창 주소는 바로 끊겨요. 직원 링크는 그대로예요(직원 링크는 팀원 화면에서 사람마다 새로 만들어요).</div><div class="bt"><button class="m" type="button" onclick="keyRotate()">주소 바꾸기</button></div>';
    s.appendChild(d);
  }
  window.keyRotate = function () {
    uiForm({ title: '관리 화면 주소를 바꿀까요?', help: '예전 주소로는 더 이상 열리지 않아요. 홈 화면 아이콘·북마크도 새 주소로 다시 만들어야 해요.', ok: '주소 바꾸기', danger: true, fields: [{ k: 'c', label: '확인을 위해 바꾸기 라고 적어 주세요', required: true, check: function (v) { return v === '바꾸기' ? '' : '바꾸기 라고 적어 주세요'; } }] },
      function (v, done) { (typeof ajRun === 'function' ? ajRun : run)('adminKeyRotate', { confirm: v.c }, function (r) { done(); if (window.__SL && /#u=/.test(r.url)) { toast('새 주소로 다시 열어요'); setTimeout(function () { location.replace(r.url); }, 800); return; } uiCopy('새 관리 화면 주소', r.url, '이 주소를 복사해 두고 새로 열어 주세요. 예전 주소는 끊겼어요.'); }); });
  };
  setTimeout(card, 1200); setInterval(function () { try { card(); } catch (e) {} }, 4000);
})();
(function () {
  var s = document.createElement('style');
  s.textContent = '.card.uni{border-left:1px solid var(--ln)!important}' +
    '.card.uni .uni-h button{background:transparent!important;color:#0F766E!important;border:0!important;box-shadow:none!important;min-height:44px;padding:0 4px!important;font-weight:700}' +
    '.uni-st{display:flex!important;gap:0!important;border:1px solid var(--ln);border-radius:12px;overflow:hidden;background:var(--card)}' +
    '.uni-st button{flex:1;background:transparent!important;color:var(--tx)!important;border:0!important;border-left:1px solid var(--ln)!important;border-radius:0!important;box-shadow:none!important;min-height:56px!important;padding:8px 2px!important}' +
    '.uni-st button:first-child{border-left:0!important}.uni-st button b{color:var(--tx)!important;font-size:17px!important}.uni-st button span{color:var(--mu,#6B7280)!important}' +
    '.uni-st button.hot{background:transparent!important}.uni-st button.hot b{color:#B45309!important}' +
    '@media (prefers-color-scheme:dark){.atip{background:rgba(217,119,6,.10)!important;border-color:rgba(217,119,6,.35)!important}.atip,.atip b,.atip .mt{color:#FCD34D!important}.atip .mt{color:#E5E7EB!important;opacity:.85}.uni-st button.hot b{color:#FBBF24!important}}';
  (document.head || document.documentElement).appendChild(s);
})();

(function () {
  if (window.__uxOn) return; window.__uxOn = 1;
  try { [['Date', 'toLocaleString'], ['Date', 'toLocaleDateString'], ['Date', 'toLocaleTimeString'], ['Number', 'toLocaleString']].forEach(function (p) { var P = window[p[0]].prototype, o = P[p[1]]; P[p[1]] = function (l, opt) { return o.call(this, l == null ? 'ko-KR' : l, opt); }; }); } catch (e) {}
  var css = '.fl{flex:1;min-width:0}.fl>label.f,label.f.ux-l{display:block;margin:12px 0 6px;font-size:var(--fs-body);font-weight:600;color:var(--g-700)}.row>.fl>label.f{margin-top:0}.row>.fl>input,.row>.fl>select{width:100%}' +
    '#ux-nt{position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:10044;max-width:560px;margin:0 auto;background:var(--card,#fff);color:inherit;border:1px solid var(--line,#e5e7eb);border-radius:16px;padding:16px;box-shadow:0 8px 24px rgba(0,0,0,.16)}#ux-nt b{display:block;font-size:15px}#ux-nt .bt{display:flex;gap:8px;margin-top:12px}#ux-nt button{flex:1;min-height:44px}@media (prefers-color-scheme:dark){.st.접수{color:var(--g-700)!important;background:rgba(148,163,184,.16)!important}.st.처리중{color:var(--c-warn)!important}.st.완료{color:var(--c-ok)!important}.fx-st.s0{color:var(--g-700);background:rgba(148,163,184,.16)}}';
  try { var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st); } catch (e) {}
  function vis(el) { try { var r = el.getBoundingClientRect(), vv = window.visualViewport, h = vv ? vv.height + vv.offsetTop : window.innerHeight; return r.top >= 56 && r.bottom <= h - 12; } catch (e) { return true; } }
  function keep(el) { if (!el || !/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || /^(checkbox|radio|button|submit|file|range)$/.test(el.type)) return; setTimeout(function () { if (document.activeElement === el && !vis(el)) try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }, 320); }
  document.addEventListener('focusin', function (e) { keep(e.target); });
  try { if (window.visualViewport) window.visualViewport.addEventListener('resize', function () { keep(document.activeElement); }); } catch (e) {}
  var DR = 'ux:dr:', SKIP = /연락|전화|휴대|tel|phone|이름|name|메일|mail|비밀|pass|key|열쇠|주소|addr|link|url|링크|검색|search|sig/i, PHONE = /01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}|\d{2,3}-\d{3,4}-\d{4}/;
  function dkey(el) {
    if (!el || el.readOnly || el.disabled) return '';
    if (el.tagName === 'INPUT' && !/^(text|)$/.test(el.type || '')) return '';
    if (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') return '';
    var lb = el.id ? document.querySelector('label[for="' + el.id + '"]') : null, hint = [el.id, el.name, el.placeholder, el.getAttribute('aria-label'), lb && lb.textContent].join(' ');
    if (SKIP.test(hint) || !el.id) return '';
    var sec = el.closest('section,.box,.sheet,[role=dialog]'); return DR + ((sec && sec.id) || '') + '|' + el.id;
  }
  function ssg(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sss(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} }
  document.addEventListener('input', function (e) {
    var el = e.target, k = dkey(el); if (!k) return; var v = String(el.value || '');
    if (v.trim().length < 2 || v.length > 3000 || PHONE.test(v)) { sss(k, null); return; } sss(k, v);
  }, true);
  var told = 0;
  function restore(root) {
    try {
      (root.querySelectorAll ? root.querySelectorAll('input[id],textarea[id]') : []).forEach(function (el) {
        if (el.value || el.__uxR) return; var k = dkey(el); if (!k) return; var v = ssg(k); if (!v) return;
        el.__uxR = 1; el.value = v; if (Date.now() - told > 8000) { told = Date.now(); try { toast('쓰던 글을 다시 넣었어요', 3000); } catch (x) {} }
      });
    } catch (e) {}
  }
  window.__uxSent = function (args) { try { var s = JSON.stringify(args || ''); for (var i = sessionStorage.length - 1; i >= 0; i--) { var k = sessionStorage.key(i); if (k && k.indexOf(DR) === 0) { var v = sessionStorage.getItem(k); if (v && s.indexOf(JSON.stringify(v).slice(1, -1)) >= 0) sessionStorage.removeItem(k); } } } catch (e) {} };
  var LSEC = ['p-set', 'p-ctl', 'set-box', 'ctl-box'];
  function nm(t) { t = String(t || '').replace(/[☀-➿]|[\uD83C-\uD83E][\uDC00-\uDFFF]|️/g, '').trim(); var m = t.match(/^([^(（:]+?)\s*[(（]\s*(?:예\)?|예:)\s*([^)）]*)[)）]\s*$/); if (m) return [m[1].trim(), '예: ' + m[2].trim()]; m = t.match(/^예\)?\s*[:]?\s*(.+)$/); if (m) return ['', '예: ' + m[1].trim()]; return [t, '']; }
  function label(root) {
    LSEC.forEach(function (id) {
      var s = document.getElementById(id); if (!s || (root !== document && !s.contains(root) && !root.contains(s))) return;
      s.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(function (el) {
        if (el.__uxL || el.type === 'checkbox' || el.type === 'radio' || el.type === 'hidden' || el.closest('label') || el.getAttribute('aria-label')) return;
        if (el.id && document.querySelector('label[for="' + el.id + '"]')) return;
        var p = el.previousElementSibling; if (p && p.tagName === 'LABEL') return;
        var x = nm(el.placeholder); if (!x[0]) return; el.__uxL = 1;
        if (!el.id) el.id = 'ux' + Math.random().toString(36).slice(2, 8);
        var l = document.createElement('label'); l.className = 'f ux-l'; l.htmlFor = el.id; l.textContent = x[0]; el.placeholder = x[1];
        if (el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('row')) { var w = document.createElement('div'); w.className = 'fl'; el.parentNode.insertBefore(w, el); w.appendChild(l); w.appendChild(el); }
        else el.parentNode.insertBefore(l, el);
      });
    });
  }
  var DT = { date: '날짜 선택', month: '월 선택', time: '시간 선택', 'datetime-local': '날짜와 시간 선택' };
  function dtTxt(type, v) {
    v = String(v || ''); var m;
    var hm = function (t) { var x = /^(\d{1,2}):(\d{2})/.exec(t); if (!x) return ''; var h = +x[1]; return (h < 12 ? '오전 ' : '오후 ') + ((h % 12) || 12) + ':' + x[2]; };
    if (type === 'date' && (m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v))) return m[1] + '. ' + (+m[2]) + '. ' + (+m[3]) + '.';
    if (type === 'month' && (m = /^(\d{4})-(\d{2})$/.exec(v))) return m[1] + '. ' + (+m[2]) + '.';
    if (type === 'time') return hm(v);
    if (type === 'datetime-local' && (m = /^(\d{4})-(\d{2})-(\d{2})T(.+)$/.exec(v))) return m[1] + '. ' + (+m[2]) + '. ' + (+m[3]) + '. ' + hm(m[4]);
    return '';
  }
  function dtSync(el) { var o = el && el.__uxO; if (!o) return; var t = dtTxt(el.type, el.value); var nt = t || (el.getAttribute('data-ph') || DT[el.type] || ''); if (o.textContent !== nt) o.textContent = nt; o.classList.toggle('ph', !t); o.classList.toggle('dis', !!el.disabled); }
  window.uxDate = function (el) {
    if (!el || el.__uxO || !DT[el.type] || !el.parentNode) return;
    var cs = getComputedStyle(el); if (cs.display === 'none') return;
    var w = document.createElement('span'); w.className = 'ux-dt' + (cs.display === 'block' || el.style.width === '100%' || /flex|grid/.test(getComputedStyle(el.parentNode).display) ? ' blk' : '');
    ['flex', 'width', 'maxWidth', 'minWidth', 'margin', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight'].forEach(function (k) { if (el.style[k]) { w.style[k] = el.style[k]; el.style[k] = ''; } });
    if (el.style.flex === '' && w.style.flex === '' && getComputedStyle(el.parentNode).display.indexOf('flex') >= 0 && cs.flexGrow !== '0') w.style.flex = cs.flexGrow + ' ' + cs.flexShrink + ' ' + cs.flexBasis;
    var mt = cs.marginTop; if (!w.style.marginTop && mt && mt !== '0px') { w.style.marginTop = mt; el.style.marginTop = '0'; }
    el.parentNode.insertBefore(w, el); w.appendChild(el); el.classList.add('ux-di');
    var o = document.createElement('span'); o.className = 'ux-do'; o.setAttribute('aria-hidden', 'true'); w.appendChild(o); el.__uxO = o; try { o.style.left = (parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth) || 13) + 'px'; o.style.fontSize = cs.fontSize; } catch (e) {}
    var ic = document.createElement('span'); ic.className = 'ux-dic'; ic.setAttribute('aria-hidden', 'true');
    ic.innerHTML = el.type === 'time' ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>';
    w.appendChild(ic);
    var ph = el.getAttribute('placeholder'); if (ph && !/^\s*(mm|yyyy|연도)/i.test(ph)) el.setAttribute('data-ph', ph);
    if (!el.getAttribute('aria-label') && !(el.id && document.querySelector('label[for="' + el.id + '"]'))) el.setAttribute('aria-label', DT[el.type]);
    el.addEventListener('input', function () { dtSync(el); }); el.addEventListener('change', function () { dtSync(el); });
    el.addEventListener('click', function () { try { if (el.showPicker && !el.disabled && !el.readOnly) el.showPicker(); } catch (e) {} });
    dtSync(el);
  };
  try {
    var VD = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    Object.defineProperty(HTMLInputElement.prototype, 'value', { configurable: true, enumerable: VD.enumerable, get: function () { return VD.get.call(this); }, set: function (v) { VD.set.call(this, v); if (this.__uxO) dtSync(this); } });
    var DD = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'disabled');
    Object.defineProperty(HTMLInputElement.prototype, 'disabled', { configurable: true, enumerable: DD.enumerable, get: function () { return DD.get.call(this); }, set: function (v) { DD.set.call(this, v); if (this.__uxO) dtSync(this); } });
  } catch (e) {}
  function dates(root) { try { (root.querySelectorAll ? root.querySelectorAll('input[type=date],input[type=month],input[type=time],input[type=datetime-local]') : []).forEach(function (el) { if (!el.__uxO) window.uxDate(el); }); } catch (e) {} }
  var CHIPS = '.fx-ch,.uid-ch,.b-chips,.ui-chips,.sup-c';
  function chipFade(r) { var l = r.scrollLeft > 2, rr = r.scrollLeft + r.clientWidth < r.scrollWidth - 2; r.classList.toggle('ux-fl', l); r.classList.toggle('ux-fr', rr); }
  function chips(root) {
    try { (root.querySelectorAll ? root.querySelectorAll(CHIPS) : []).forEach(function (r) {
      if (!r.__uxC) { r.__uxC = 1; r.addEventListener('scroll', function () { chipFade(r); }, { passive: true }); var on = r.querySelector('.on,[aria-pressed=true]'); if (on && r.scrollWidth > r.clientWidth) { try { r.scrollLeft = Math.max(0, on.offsetLeft - 24); } catch (e) {} } }
      chipFade(r);
    }); } catch (e) {}
  }
  try { window.addEventListener('resize', function () { chips(document); }); } catch (e) {}
  try { var st2 = document.createElement('style'); st2.textContent =
    '.ux-dt{position:relative;display:inline-block;vertical-align:middle;min-width:0}.ux-dt.blk{display:block}.ux-dt>input.ux-di{width:100%!important;color:transparent!important;caret-color:transparent;cursor:pointer;margin:0!important}' +
    '.ux-dt>input.ux-di::-webkit-datetime-edit{opacity:0}.ux-dt>input.ux-di::-webkit-calendar-picker-indicator{opacity:0;position:absolute;inset:0;width:auto;height:auto;cursor:pointer}' +
    '.ux-do{position:absolute;left:13px;right:36px;top:50%;transform:translateY(-50%);pointer-events:none;font-size:15px;color:var(--tx,#111827);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ux-do.ph{color:var(--mu,#6B7280)}.ux-do.dis{opacity:.55}' +
    '.ux-dic{position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--mu,#6B7280);display:flex}' +
    '.jf-ch button{background:var(--card,#fff)!important;color:var(--tx,#111827)!important;border:1px solid var(--ln,#E2E8F0)!important;box-shadow:none!important;font-weight:600!important;gap:4px}.jf-ch button span{color:var(--mu,#6B7280)!important;font-weight:500!important}.jf-ch button svg,.jf-ch button b{color:var(--c-pri-tx)!important}' +
    '.sup-c button{min-height:40px!important;padding:0 14px!important;font-size:var(--fs-body)!important;border-radius:999px!important;box-shadow:none!important}.sup-c button:not(.on){background:var(--card,#fff)!important;color:var(--tx,#111827)!important;border:1px solid var(--ln,#E2E8F0)!important}div.sup-c button.on,div.fx-ch button.on{background:rgba(15,118,110,.12)!important;color:var(--c-pri-tx)!important;border:1px solid var(--c-pri)!important}@media (prefers-color-scheme:dark){div.sup-c button.on,div.fx-ch button.on{background:rgba(45,212,191,.16)!important;color:var(--c-pri-tx)!important;border-color:var(--c-pri-tx)!important}}' +
    '.fx-ch,.uid-ch,.b-chips,.ui-chips,.sup-c{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-padding:0 24px;padding-bottom:2px}' +
    '.fx-ch::-webkit-scrollbar,.uid-ch::-webkit-scrollbar,.b-chips::-webkit-scrollbar,.ui-chips::-webkit-scrollbar,.sup-c::-webkit-scrollbar{display:none}' +
    '.fx-ch>*,.uid-ch>*,.b-chips>*,.ui-chips>*,.sup-c>*{flex:none!important;white-space:nowrap}' +
    '.ux-fr{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}' +
    '.ux-fl{-webkit-mask-image:linear-gradient(90deg,transparent,#000 28px);mask-image:linear-gradient(90deg,transparent,#000 28px)}' +
    '.ux-fl.ux-fr{-webkit-mask-image:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent)}';
    (document.head || document.documentElement).appendChild(st2); } catch (e) {}
  var ARIA = { 'ot-n': '직원', 'ot-k': '근무 종류', 'ot-p': '보상 방법', 'rt-b': '이전 값', 'rt-a': '이후 값', 'bk-c': '분류', 'od-p': '공사명', 'od-k': '공종', 'ca-cat': '일정 종류', 'mv-st': '입주 또는 퇴거', 'mv-sp': '공간', 'qz-s': '과목' };
  function aria(root) {
    try { (root.querySelectorAll ? root.querySelectorAll('select:not([aria-label]),input[type=number]:not([aria-label]),input[id^=cf]:not([aria-label])') : []).forEach(function (el) {
      if (el.closest('label') || (el.id && document.querySelector('label[for="' + el.id + '"]')) || el.placeholder) return;
      var t = ARIA[el.id] || '';
      if (!t) { var p = el.previousElementSibling; if (p && !/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(p.tagName)) t = String(p.textContent || '').trim(); }
      if (!t && el.tagName === 'SELECT' && el.options.length) t = String(el.options[0].textContent || '').replace(/전체\s*/, '').trim();
      if (t && t.length <= 30) el.setAttribute('aria-label', t);
    }); } catch (e) {}
  }
  window.uxPick = function (kind, msg) {
    var go = function () {
      if (window.__SL || !window.google || !google.script) { try { toast('이 화면에서는 드라이브 파일을 고를 수 없어요. 구글로 연 관리 화면에서 골라 주세요', 5000); } catch (e) {} return; }
      run('dfToken', {}, function (t) {
        if (!t || !t.token || !t.key) { try { toast('드라이브 고르기가 아직 준비되지 않았어요. 개발자에게 문의해 주세요', 5000); } catch (e) {} return; }
        var build = function () {
          try {
            var v = new google.picker.DocsView(google.picker.ViewId.DOCS).setIncludeFolders(true).setSelectFolderEnabled(kind === 'folder');
            new google.picker.PickerBuilder().setOAuthToken(t.token).setDeveloperKey(t.key).setAppId(t.app).addView(v).setLocale('ko').setCallback(function (d) {
              if (d.action !== 'picked') return; var ids = (d.docs || []).map(function (x) { return x.id; });
              run('dfPicked', { ids: ids, kind: kind }, function () { try { toast('골랐어요. 다시 해 주세요', 3000); } catch (e) {} });
            }).build().setVisible(true);
          } catch (e) { try { toast('드라이브 고르기를 열지 못했어요', 4000); } catch (x) {} }
        };
        if (window.google.picker) return build();
        var sc = document.createElement('script'); sc.src = 'https://apis.google.com/js/api.js'; sc.onload = function () { try { gapi.load('picker', build); } catch (e) {} }; document.head.appendChild(sc);
      });
    };
    try { uiConfirm({ title: kind === 'folder' ? '폴더를 골라 주세요' : '파일을 골라 주세요', msg: String(msg || '').replace(/^PICK:\w+\s*/, ''), help: '고른 것만 시설ERP가 열 수 있어요. 다른 파일은 보지 않아요.', ok: '드라이브에서 고르기' }, go); } catch (e) { go(); }
  };
  document.addEventListener('DOMContentLoaded', function () {
    try { var t0 = window.toast; if (typeof t0 === 'function' && !t0.__px) { var w = function (m) { var x = String(m == null ? '' : m), k = /^PICK:(folder|file|sheet)\b/.exec(x); if (k) return window.uxPick(k[1], x); return t0.apply(this, arguments); }; w.__px = 1; window.toast = w; } } catch (e) {}
  });
  window.uxBanner = (function () {
    var el = null, on = false, H = 50;
    var css = '#ux-bn{position:fixed;left:0;right:0;bottom:0;z-index:5;height:calc(' + H + 'px + env(safe-area-inset-bottom));padding:0 16px env(safe-area-inset-bottom);display:none;align-items:center;gap:8px;background:var(--card,#fff);border-top:1px solid var(--ln,#E2E8F0);color:var(--tx,#111827);font-size:var(--fs-cap);text-decoration:none}' +
      'html.ux-bn #ux-bn{display:flex}html.ux-bn nav,html.ux-bn .comp{margin-bottom:' + H + 'px!important}html.ux-bn body{padding-bottom:' + (H + 8) + 'px!important}html.ux-bn.ux-kb #ux-bn{display:none}html.ux-bn.ux-kb nav,html.ux-bn.ux-kb .comp{margin-bottom:0!important}' +
      '#ux-bn .t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#ux-bn .k{font-size:var(--fs-cap);color:var(--mu,#6B7280);border:1px solid var(--ln,#E2E8F0);border-radius:4px;padding:0 4px}@media print{#ux-bn{display:none!important}html.ux-bn body{padding-bottom:0!important}}';
    function kb(x) { document.documentElement.classList.toggle('ux-kb', !!x); }
    document.addEventListener('focusin', function (e) { if (on && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) kb(true); });
    document.addEventListener('focusout', function () { if (on) setTimeout(function () { var a = document.activeElement; if (!a || !/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) kb(false); }, 100); });
    try { if (window.visualViewport) { var base = window.visualViewport.height; window.visualViewport.addEventListener('resize', function () { if (!on) return; var h = window.visualViewport.height; if (h > base) base = h; kb(h < base * 0.8); }); } } catch (e) {}
    return {
      show: function (o) {
        if (document.getElementById('sl-demo') || /m=vendor/.test(String(window.__LS || ''))) return false;
        o = o || {}; if (!el) { var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); el = document.createElement('a'); el.id = 'ux-bn'; el.rel = 'noopener'; el.target = '_blank'; document.body.appendChild(el); }
        el.href = /^https:\/\//.test(o.href || '') ? o.href : '#'; el.innerHTML = '<span class="k">' + (o.ad ? '광고' : '안내') + '</span><span class="t"></span>'; el.querySelector('.t').textContent = String(o.text || '').slice(0, 80);
        on = true; document.documentElement.classList.add('ux-bn'); return true;
      },
      hide: function () { on = false; document.documentElement.classList.remove('ux-bn', 'ux-kb'); },
      isOn: function () { return on; }
    };
  })();
  try { var st3 = document.createElement('style'); st3.textContent =
    'html .fx-link.fx-danger{color:var(--c-danger)!important}#pl-ov .pl-hero h2,#pl-ov .pl-hero h1{color:#fff!important}.ui3-who{color:var(--c-pri-tx)!important;font-weight:700!important}.pd-iss{background:var(--c-danger-bg)}.pd-red{color:var(--c-danger)}.pd-it,.pd-it span{color:#7F1D1D!important}.warn-t{color:#92400E!important}.cwp-rc{color:#92400E!important}.fx-st.s2{color:var(--c-ok)!important}.st-ch.pri span{opacity:1!important;color:#fff!important}' +
    '@media (prefers-color-scheme:dark){.ui-grp{background:#1f2937!important}.ui-grp button{color:var(--g-900)!important}.ui-grp button.on{background:#0f3b37!important;color:var(--c-pri-tx)!important}.cwp-r .a b,.ai-a,.nt-a,.fx-vok,.fx-sec,.p2-k,.ui3-more,.lab,em.pd,.fx-d,.lv-tx,a.on,button.sm:not(.b):not(.r):not(.g):not(.m),.cwp-rb a,em{color:var(--c-pri-tx)!important}.fx-st.s1,.fx-d.w,.p2-sm,.cwp-rc,.warn-t{color:var(--c-warn)!important}.fx-st.s2,.p2-sec em{color:var(--c-ok)!important}.fx-link{color:var(--c-danger)!important}.rs tr.we td.d,.rs tr.ho td.d,td.d{color:var(--c-danger)!important}a:not([class]){color:var(--c-pri-tx)}html #p-offi a,html .ph-bx a,html .it a,html a.on,.cd-av,.b-dd,.w-k,.j2-today{color:var(--c-pri-tx)!important}.w-pain,.b-dd.soon,span.y{color:var(--c-warn)!important}.b-dd.late,span.r,.j2-del,html .fx-link{color:var(--c-danger)!important}.sup-k,label{color:var(--g-700)}.bt-tag{color:#E2E8F0}.pl-b .bt-tag{color:#3F4855!important}html .st{color:var(--c-pri-tx)!important}html .j2-today{color:var(--c-pri-tx)!important}html .ph-bx a.j2-del,html .box a.j2-del,html a.j2-del{color:var(--c-danger)!important}html .tabs a.on,.ui3-ob h4 small,.ui3-who{color:var(--c-pri-tx)!important}.ui3-step i,.w-go,.p2-go,.cd-b2{color:var(--c-pri-tx)!important}html .lv-tx,html .fx-vok,html .fx-sec,html .ai-a,html .nt-a,html .p2-k,html .ui3-more,html .lab,html em.pd,html .fx-d,html .cd-av,html .b-dd,html .w-k,html .ui3-step i,html .w-go,html .p2-go,html .cd-b2{color:var(--c-pri-tx)!important}html .fx-st.s1,html .fx-d.w,html .p2-sm,html .cwp-rc,html .warn-t,html .w-pain,html .b-dd.soon,html .ui3-gap{color:var(--c-warn)!important}html .fx-st.s2{color:var(--c-ok)!important}html .b-dd.late,html .fx-link,html .fx-link.fx-danger{color:var(--c-danger)!important}html #ui-strip .ui-st button.hot b{color:var(--c-warn)!important}html #ui-strip .ui-st button b{color:var(--c-pri-tx)!important}.ui3-gap{color:var(--c-warn)!important}[style*="color:#0F766E"],[style*="color: #0F766E"]{color:#5EEAD4!important}[style*="color:#0f766e"],[style*="color: #0f766e"]{color:#5EEAD4!important}[style*="color:#B45309"],[style*="color: #B45309"]{color:#FBBF24!important}[style*="color:#b45309"],[style*="color: #b45309"]{color:#FBBF24!important}[style*="color:#B91C1C"],[style*="color: #B91C1C"]{color:#FCA5A5!important}[style*="color:#b91c1c"],[style*="color: #b91c1c"]{color:#FCA5A5!important}[style*="color:#DC2626"],[style*="color: #DC2626"]{color:#FCA5A5!important}[style*="color:#15803D"],[style*="color: #15803D"]{color:#86EFAC!important}.pd-it,.pd-it span{color:#FECACA!important}.pd-iss{background:rgba(185,28,28,.14)!important}.pd-red{color:var(--c-danger)!important}}' +
    '@media not (prefers-color-scheme:dark){:root{--mu:#535d6b!important}.mt,.sub,.hint{color:var(--g-500)}.res{color:var(--c-pri-strong)!important}.rs tr.we td.d,.rs tr.ho td.d{color:var(--c-danger)!important}.pl-src{color:var(--g-500)!important}span.dd[style]{color:var(--c-ok)!important}.p2-sec em,.p2-k{color:var(--c-ok)!important}span.y,.b-dd.soon,.fx-d.w,.dd.y,.fx-st.s1{color:#92400E!important}.dd:not(.r):not(.y){color:var(--c-ok)}.dd.r{color:var(--c-danger)!important}#pl-ov .n{color:var(--g-500)!important}.ux-dm,.seg button.on,.p2-seg button.on,.cd-seg button.on,.chip2.on,.ui3-chip.on,.uid-ch button.on,.b-chips button.on,.j2-today.on,button[aria-pressed=true],div.fx-ch button.on,div.sup-c button.on{color:var(--c-pri-strong)!important}}' +
    '.st.처리중{background:var(--c-warn-bg)!important;color:#92400E!important}.st.완료{background:var(--c-ok-bg)!important;color:var(--c-ok)!important}.st.접수,.st.보류,.st.직원{background:var(--g-200)!important;color:var(--g-700)!important}.st.추방{background:var(--g-100)!important;color:var(--g-700)!important}.st.관리자{background:var(--g-100)!important;color:var(--g-700)!important}.st.소유자{background:var(--g-100)!important;color:var(--g-700)!important}' +
    '@media (prefers-color-scheme:dark){.st.처리중{background:rgba(251,191,36,.16)!important;color:var(--c-warn)!important}.st.완료{background:rgba(74,222,128,.14)!important;color:var(--c-ok)!important}.st.접수,.st.보류,.st.직원,.st.추방{background:rgba(148,163,184,.16)!important;color:var(--g-700)!important}.st.관리자{background:rgba(96,165,250,.16)!important;color:var(--c-pri-tx)!important}.st.소유자{background:rgba(167,139,250,.16)!important;color:var(--g-700)!important}}' +
    '.seg button.on,.p2-seg button.on,.cd-seg button.on,.chip2.on,.ui3-chip.on,.uid-ch button.on,.b-chips button.on,.j2-today.on,button[aria-pressed=true],button.on:not(.pl-tab){background:rgba(15,118,110,.12)!important;color:var(--c-pri-strong)!important;border:1px solid var(--c-pri)!important;box-shadow:none!important}@media (prefers-color-scheme:dark){.seg button.on,.p2-seg button.on,.cd-seg button.on,.chip2.on,.ui3-chip.on,.uid-ch button.on,.b-chips button.on,.j2-today.on,button[aria-pressed=true],button.on:not(.pl-tab){background:rgba(45,212,191,.16)!important;color:var(--c-pri-tx)!important;border-color:var(--c-pri-tx)!important}}' +
    '.ux-dm{background:rgba(15,118,110,.08)!important;color:var(--c-pri-strong)!important;border:1px solid rgba(15,118,110,.45)!important;box-shadow:none!important}.ux-dm *{color:inherit!important}@media (prefers-color-scheme:dark){.ux-dm{background:rgba(45,212,191,.12)!important;color:var(--c-pri-tx)!important;border-color:rgba(45,212,191,.45)!important}}';
    (document.head || document.documentElement).appendChild(st3); } catch (e) {}
  function cRgb(c) { var m = String(c).match(/rgba?\(([^)]+)\)/); if (!m) return null; var v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; }
  function cLum(c) { var f = function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); }
  function cRatio(a, b) { var x = cLum(a), y = cLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function cBg(el) { var L = []; for (var e = el; e && e.nodeType === 1; e = e.parentElement) { var st = getComputedStyle(e); if (st.backgroundImage && st.backgroundImage !== 'none' && !/gradient/.test(st.backgroundImage)) return null; if (/gradient/.test(st.backgroundImage || '')) { var gs = (st.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(cRgb).filter(Boolean); if (gs.length) { var ga = { r: 0, g: 0, b: 0, a: 1 }; gs.forEach(function (x) { ga.r += x.r / gs.length; ga.g += x.g / gs.length; ga.b += x.b / gs.length; }); L.push(ga); break; } }    var c = cRgb(st.backgroundColor); if (c && c.a > 0) { L.push(c); if (c.a >= 0.99) break; } }
    var base = L.length && L[L.length - 1].a >= 0.99 ? L.pop() : (matchMedia('(prefers-color-scheme: dark)').matches ? { r: 11, g: 15, b: 23 } : { r: 255, g: 255, b: 255 }); for (var i = L.length - 1; i >= 0; i--) { var l = L[i]; base = { r: l.r * l.a + base.r * (1 - l.a), g: l.g * l.a + base.g * (1 - l.a), b: l.b * l.a + base.b * (1 - l.a) }; } return base; }
  var cT = 0;
  function fixContrast() {
    if (window.__UXNET === 0) return;
    try {
      var n = 0, H = window.innerHeight * 2.5, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), tn, done = [];
      while ((tn = w.nextNode()) && n < 2500) {
        var el = tn.parentElement; if (!el || done.indexOf(el) >= 0 || tn.nodeValue.trim().length < 1 || el.closest('script,style,svg,input,textarea,select,[disabled],[data-ux-c]')) continue; done.push(el); n++;
        var r = el.getBoundingClientRect(); if (!r.width) continue;
        var st = getComputedStyle(el), fg = cRgb(st.color), bg = cBg(el); if (!fg || !bg || +st.opacity < 1) continue;
        if (fg.a < 1) fg = { r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a) };
        var px = parseFloat(st.fontSize), need = (px >= 24 || (px >= 18 && +st.fontWeight >= 700)) ? 3.1 : 4.6; if (cRatio(fg, bg) >= need) continue;
        var to = cLum(bg) < 0.25 ? { r: 255, g: 255, b: 255 } : { r: 0, g: 0, b: 0 }, c = fg;
        for (var k = 1; k <= 10 && cRatio(c, bg) < need; k++) { var t = k / 10; c = { r: fg.r + (to.r - fg.r) * t, g: fg.g + (to.g - fg.g) * t, b: fg.b + (to.b - fg.b) * t }; }
        el.style.setProperty('color', 'rgb(' + Math.round(c.r) + ',' + Math.round(c.g) + ',' + Math.round(c.b) + ')', 'important'); el.setAttribute('data-ux-c', '1');
      }
    } catch (e) {}
  }
  var PRI = /rgb\(15, 118, 110\)|rgb\(13, 148, 136\)|rgb\(19, 78, 74\)/;
  function onePrimary() {
    if (window.__UXNET === 0) return;
    try {
      var vis = function (e) { var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
      var sheets = [].slice.call(document.querySelectorAll('.ph-ov,#modal,.uid-ov,[role=dialog],#pl-ov,.ov')).filter(vis);
      var scopes = sheets.length ? [sheets[sheets.length - 1]] : [document.body];
      scopes.forEach(function (root) {
        var L = [].slice.call(root.querySelectorAll('button,a[role=button],a.btn,a.b')).filter(function (b) {
          if (b.classList.contains('ux-dm') || b.classList.contains('on') || b.closest('#sl-demo,nav,header,.tabs,[data-pri-ok],.ux-dt,.fx-ch,.uid-ch,.b-chips,.sup-c,.seg,.p2-seg,.cd-seg,[role=tablist]') || !vis(b)) return false;
          if (root === document.body && sheets.some(function (s) { return s.contains(b); })) return false;
          var r = b.getBoundingClientRect(); return r.width >= 40 && r.height >= 28 && PRI.test(getComputedStyle(b).backgroundColor);
        });
        if (L.length < 2) return;
        var keep = L.reduce(function (a, b) { var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return rb.width * rb.height >= ra.width * ra.height ? b : a; });
        L.forEach(function (b) { if (b !== keep) b.classList.add('ux-dm'); });
      });
    } catch (e) {}
  }
  var moT = null;
  function sweep() { moT = null; restore(document); label(document); dates(document); chips(document); aria(document); onePrimary(); clearTimeout(cT); cT = setTimeout(fixContrast, 60); }
  document.addEventListener('DOMContentLoaded', function () {
    sweep();
    try { new MutationObserver(function () { dates(document); if (!moT) moT = setTimeout(sweep, 120); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    var LK = 'ux:last:' + String(__LS || '').replace(/[^\w]/g, '').slice(-24);
    var fn = typeof window.tab === 'function' ? 'tab' : typeof window.show === 'function' ? 'show' : '';
    var tourX = function () { try { return !!(sessionStorage.getItem('sl:look') || sessionStorage.getItem('sl:cdtour') || document.getElementById('sl-demo')) || /demo\.invalid/.test(String(window.__LS || '')); } catch (e) { return false; } };
    if (fn) {
      var orig = window[fn];
      window[fn] = function (p) { var r = orig.apply(this, arguments); try { if (typeof p === 'string' && /^[a-z0-9]{2,12}$/.test(p) && !tourX()) localStorage.setItem(LK, JSON.stringify({ p: p, t: Date.now() })); } catch (e) {} return r; };
      try { var L = tourX() ? null : JSON.parse(localStorage.getItem(LK) || 'null'); if (L && L.p && L.p !== 'home' && Date.now() - L.t < 30 * 60000 && !(typeof GO !== 'undefined' && GO) && document.getElementById('p-' + L.p)) setTimeout(function () { try { window[fn](L.p); } catch (e) {} }, 400); } catch (e) {}
    }
    setTimeout(function () {
      try {
        var A = window.FacAndroid; if (!A || typeof A.notifyState !== 'function' || A.notifyState() !== 'ask') return;
        if (/demo\.invalid/.test(String(window.__LS || '')) || document.getElementById('sl-demo')) return;
        var nk = 'ux:nask'; var last = +localStorage.getItem(nk) || 0; if (Date.now() - last < 14 * 864e5) return;
        var b = document.createElement('div'); b.id = 'ux-nt'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', '알림 켜기');
        b.innerHTML = '<b>알림을 켤까요</b><div class="mt" style="margin-top:4px">민원 접수, 결재 요청, 비상 상황을 바로 알려 드려요. 알림 내용은 내 현장에서만 보내요.</div><div class="bt"><button type="button" class="m">나중에</button><button type="button">알림 켜기</button></div>';
        var bs = b.querySelectorAll('button'); bs[0].onclick = function () { localStorage.setItem(nk, String(Date.now())); b.remove(); }; bs[1].onclick = function () { b.remove(); try { A.askNotify(); } catch (e) {} };
        window.onNotifyPerm = function (on) { try { toast(on ? '알림을 켰어요' : '알림은 폰 설정 › 앱 › 시설ERP에서 켤 수 있어요', 4000); } catch (e) {} };
        document.body.appendChild(b);
      } catch (e) {}
    }, 6000);
  });
})();
var AIS = { r: null, mine: null };
function aiRun(a, p, ok) { return (typeof ajRun === 'function' ? ajRun : run)(a, p, ok); }
function aiAdminPage() { try { return typeof ajRun === 'function' && /appApi/.test(String(ajRun)); } catch (e) { return false; } }
function aiE(){var a=arguments,t=this;return __lz("ai",function(){return window["aiE"].apply(t,a)})}
function aiSheet(){var a=arguments,t=this;return __lz("ai",function(){return window["aiSheet"].apply(t,a)})}
function aiCss(){var a=arguments,t=this;return __lz("ai",function(){return window["aiCss"].apply(t,a)})}
function aiAskSend(){var a=arguments,t=this;return __lz("ai",function(){return window["aiAskSend"].apply(t,a)})}
function aiAck(){var a=arguments,t=this;return __lz("ai",function(){return window["aiAck"].apply(t,a)})}
function aiOpen(){var a=arguments,t=this;return __lz("ai",function(){return window["aiOpen"].apply(t,a)})}
function aiDraw(){var a=arguments,t=this;return __lz("ai",function(){return window["aiDraw"].apply(t,a)})}
function aiKeyForm(){var a=arguments,t=this;return __lz("ai",function(){return window["aiKeyForm"].apply(t,a)})}
function aiKeySave(){var a=arguments,t=this;return __lz("ai",function(){return window["aiKeySave"].apply(t,a)})}
function aiKeyDel(){var a=arguments,t=this;return __lz("ai",function(){return window["aiKeyDel"].apply(t,a)})}
function aiModels(){var a=arguments,t=this;return __lz("ai",function(){return window["aiModels"].apply(t,a)})}
function aiSlot(){var a=arguments,t=this;return __lz("ai",function(){return window["aiSlot"].apply(t,a)})}
function aiSaveAll(){var a=arguments,t=this;return __lz("ai",function(){return window["aiSaveAll"].apply(t,a)})}
function aiLocal(){var a=arguments,t=this;return __lz("ai",function(){return window["aiLocal"].apply(t,a)})}
function aiExport(){var a=arguments,t=this;return __lz("ai",function(){return window["aiExport"].apply(t,a)})}
function aiStop(){var a=arguments,t=this;return __lz("ai",function(){return window["aiStop"].apply(t,a)})}
function aiAudit(){var a=arguments,t=this;return __lz("ai",function(){return window["aiAudit"].apply(t,a)})}
function aiCheck(){var a=arguments,t=this;return __lz("ai",function(){return window["aiCheck"].apply(t,a)})}
function aiCheckShow(){var a=arguments,t=this;return __lz("ai",function(){return window["aiCheckShow"].apply(t,a)})}
function aiDismiss(){var a=arguments,t=this;return __lz("ai",function(){return window["aiDismiss"].apply(t,a)})}
function aiDraft(){var a=arguments,t=this;return __lz("ai",function(){return window["aiDraft"].apply(t,a)})}
(function () {
  try {
    if (aiAdminPage()) return;
    var _run = run;
    run = function (a, p, ok) {
      return google.script.run.withSuccessHandler(function (r) { try { if (r && r._ai && r._ai.notes && r._ai.notes.length) toast(r._ai.notes[0], 5000); } catch (e) {} if (!ok) return; if (r == null) { var tr = false; try { tr = !!(sessionStorage.getItem('sl:look') || sessionStorage.getItem('sl:cdtour')); } catch (e) {} if (tr) { try { ok(r); } catch (e) { toast('예시 화면이라 이 칸은 비어 있어요. 내 현장에서는 채워져요', 4000); try { [].forEach.call(document.querySelectorAll('.ui3-sk'), function (k) { if (k.offsetParent && k.parentNode) k.parentNode.innerHTML = '<span class="mt">예시 화면이라 이 칸은 비어 있어요</span>'; }); } catch (x) {} } return; }    } ok(r); })   .withFailureHandler(function (e) {
        var m = String(e && e.message || e);
        if (/^ASK:/.test(m)) return aiAskSend(a, p, ok);
        if (/^ACK:/.test(m)) return aiAck(function (lim) { run(a, Object.assign({}, p || {}, { ackBill: 1, ackLimit: lim ? 1 : 0 }), ok); });
        toast(E(m), 6000);
      }).teamApi(K, a, p);
    };
    run.__ai = 1;
  } catch (e) {}
})();

function aiX(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function aiStripCss() { if (document.getElementById('ai-css0')) return; var s = document.createElement('style'); s.id = 'ai-css0'; s.textContent = '.ai-strip{min-height:44px;margin-top:8px}.ai-strip button{width:100%;min-height:44px;border:1px solid var(--ln)!important;border-radius:12px!important;background:var(--card)!important;color:var(--tx)!important;box-shadow:none!important;text-align:left;padding:0 12px!important;font-size:14px!important;font-weight:600}'; document.head.appendChild(s); }
(function () {
  try {
    if (typeof cwOpen === 'function') { var _o = cwOpen; cwOpen = function (i) { var r = _o.apply(this, arguments); try { var x = C[i], f = document.getElementById('cwf' + i); if (x && f && !f.querySelector('.ai-strip')) { aiStripCss();
      var rec = { cat: x.cat || '', ho: x.ho || '', text: x.t || '', contact: !!(x.tel || x.contact || x.tm), st: x.st || '', log: x.log || '' }, d = document.createElement('div'); d.className = 'ai-strip';
      d.innerHTML = '<button type="button" onclick="aiCheck(\'cw\',AIS.cw,\'' + aiX(String(x.no || i)) + '\',0)">확인할 점 보기</button>'; AIS.cw = rec; f.appendChild(d);
      if (AIS.mine && AIS.mine.reply) { var e = document.createElement('div'); e.className = 'ai-strip'; e.innerHTML = '<button type="button" onclick="aiDraft(\'reply\',\'cw\',AIS.cw.text)">답변 문구 초안 (AI)</button>'; f.appendChild(e); } } } catch (e) {} return r; }; }
  } catch (e) {}
  setTimeout(function () { try { aiRun('datAi', {}, function (r) { AIS.mine = r.mine || {}; }); } catch (e) {} }, 3000);
  try { if (typeof FV === 'object' && FV && !FV.aihelp) FV.aihelp = ['✨', 'AI 도움', function () { aiOpen(); }]; } catch (e) {}
})();

function aiStrip(box, feat, rec, rid) { try { if (!box || box.querySelector('.ai-strip[data-f="' + feat + '"]')) return; aiStripCss(); AIS.rec = AIS.rec || {}; AIS.rec[feat] = rec; var d = document.createElement('div'); d.className = 'ai-strip'; d.setAttribute('data-f', feat); d.innerHTML = '<button type="button" onclick="aiCheck(\''+EJ(feat)+'\',AIS.rec[\''+EJ(feat)+'\'],\'' + aiX(String(rid || '')) + '\',0)">확인할 점 보기</button>'; box.appendChild(d); } catch (e) {} }
function aiBox() { return document.querySelector('#ph-ov .ph-bx') || document.getElementById('mbox'); }
(function () {
  var wrap = function (name, after) { try { var f = window[name]; if (typeof f !== 'function' || f.__ai) return; var g = function () { var r = f.apply(this, arguments); try { after.apply(this, arguments); } catch (e) {} return r; }; g.__ai = 1; window[name] = g; } catch (e) {} };
  setTimeout(function () { wrap('jnDraw', function () { var r = typeof AJ !== 'undefined' && AJ; if (!r || !r.rows) return; aiStrip(aiBox(), 'aj', { date: r.date, lines: r.rows.map(function (x) { return { ho: x['호실'] || '', text: x['업무내용'] || '', result: x['조치결과'] || '', st: x['진행여부'] === '진행' ? '진행' : '완료' }; }) }, r.date); }); }, 1200);
  wrap('mrDraw', function () { var L = (typeof MRD !== 'undefined' && MRD.list && MRD.list.units) || []; if (!L.length) return; aiStrip(aiBox(), 'meter', { rows: L.map(function (u) { var c = +u.v; return { ho: (u.dong ? u.dong + '-' : '') + u.ho, cur: isFinite(c) ? c : '', prev: u.diff != null && isFinite(c) ? c - u.diff : null }; }) }, 'mr'); });
  wrap('fxRecDraw', function () { var c = typeof FXD !== 'undefined' && FXD.cur; if (!c || !c.items) return; var due = (c.rec && c.rec.due) || ''; aiStrip(aiBox(), 'find', { items: c.items.map(function (x) { return { text: x.text || '', due: x.due || due, st: /완료/.test(x.st || '') ? '완료' : (x.st || ''), photo: !!((x.pa && x.pa.length) || x.photo) }; }) }, (c.rec && c.rec.id) || ''); });
  wrap('emDraw', function (r) { var n = r && (r.now || (r.list || [])[0]); if (!n || !n.no) return; var rec = {}; if ('at' in n || n.time) rec.at = n.at || n.time || ''; rec.loc = n.loc || ''; rec.act = n.note || n.act || ''; aiStrip(document.getElementById('em-box') || aiBox(), 'em', rec, n.no); });
  setTimeout(function () { wrap('apvDraw', function () { var L = typeof apvItems === 'function' ? apvItems() : []; if (!L.length) return; var req = {}; L.forEach(function (x, i) { req[(i + 1) + '번 ' + (x.k || '') + ' 내용'] = x.t || ''; req[(i + 1) + '번 ' + (x.k || '') + ' 요청한 사람'] = x.who || ''; }); aiStrip(aiBox(), 'apv', { title: '결재함', required: req }, 'apv'); }); }, 1200);
  setTimeout(function () { wrap('reqDraw', function () { var r = typeof REQ !== 'undefined' && REQ; if (!r || !r.list) return; aiStrip(aiBox(), 'due', { rows: r.list.filter(function (x) { return x.on && x.cyc && x.last; }).map(function (x) { return { name: x.name, last: x.last || '', next: x.next || '' }; }) }, 'req'); }); }, 1200);
  try { if (typeof fxRun === 'function' && !fxRun.__ai2) { var xr = fxRun; fxRun = function (a, p, ok) { if (a !== 'datFindOf' && a !== 'datFireOf') return xr.apply(this, arguments); return xr.call(this, a, p, function (r) { var x = ok ? ok(r) : undefined; try { setTimeout(function () { var q = { form: p.form, kind: a === 'datFireOf' ? 'fire' : 'find', id: p.id, ym: p.ym }; aiRun('datReportRec', q, function (rec) { aiStrip(aiBox(), 'report', rec, q.form || ''); }); }, 80); } catch (e) {} return x; }); }; fxRun.__ai2 = 1; } } catch (e) {}
  try { if (typeof feeRun === 'function' && !feeRun.__ai) { var fr = feeRun; feeRun = function (a, p, ok) { if (a !== 'datSettle') return fr.apply(this, arguments); return fr.call(this, a, p, function (r) { var x = ok ? ok(r) : undefined; try { setTimeout(function () { aiStrip(aiBox(), 'fee', { rows: (r.lines || []).map(function (l) { return { ho: l.k, amount: l.amt }; }), total: r.total }, 'stl'); }, 50); } catch (e) {} return x; }); }; feeRun.__ai = 1; } } catch (e) {}
})();
function fxCss(){var a=arguments,t=this;return __lz("lv",function(){return window["fxCss"].apply(t,a)})}
function fxIc(){var a=arguments,t=this;return __lz("lv",function(){return window["fxIc"].apply(t,a)})}
function fxSheet(){var a=arguments,t=this;return __lz("lv",function(){return window["fxSheet"].apply(t,a)})}
function fxToday(){var a=arguments,t=this;return __lz("lv",function(){return window["fxToday"].apply(t,a)})}
function fxRun(){var a=arguments,t=this;return __lz("lv",function(){return window["fxRun"].apply(t,a)})}
function fxE(){var a=arguments,t=this;return __lz("lv",function(){return window["fxE"].apply(t,a)})}
function lvTel(){var a=arguments,t=this;return __lz("lv",function(){return window["lvTel"].apply(t,a)})}
function lvDemo(){var a=arguments,t=this;return __lz("lv",function(){return window["lvDemo"].apply(t,a)})}
function lvAddrAuto(){var a=arguments,t=this;return __lz("lv",function(){return window["lvAddrAuto"].apply(t,a)})}
function lvSido(){var a=arguments,t=this;return __lz("lv",function(){return window["lvSido"].apply(t,a)})}
function lvSgg(){var a=arguments,t=this;return __lz("lv",function(){return window["lvSgg"].apply(t,a)})}
function lvOrder(){var a=arguments,t=this;return __lz("lv",function(){return window["lvOrder"].apply(t,a)})}
function lvBannerNext(){var a=arguments,t=this;return __lz("lv",function(){return window["lvBannerNext"].apply(t,a)})}
function lvLoadPaid(){var a=arguments,t=this;return __lz("lv",function(){return window["lvLoadPaid"].apply(t,a)})}
function lvCss(){var a=arguments,t=this;return __lz("lv",function(){return window["lvCss"].apply(t,a)})}
function lvCall(){var a=arguments,t=this;return __lz("lv",function(){return window["lvCall"].apply(t,a)})}
function lvOpen(){var a=arguments,t=this;return __lz("lv",function(){return window["lvOpen"].apply(t,a)})}
function LVC(){var a=arguments,t=this;return __lz("lv",function(){return window["LVC"].apply(t,a)})}
function lvDraw(){var a=arguments,t=this;return __lz("lv",function(){return window["lvDraw"].apply(t,a)})}
function lvP(){var a=arguments,t=this;return __lz("lv",function(){return window["lvP"].apply(t,a)})}
function lvPick(){var a=arguments,t=this;return __lz("lv",function(){return window["lvPick"].apply(t,a)})}
function lvMap(){var a=arguments,t=this;return __lz("lv",function(){return window["lvMap"].apply(t,a)})}
function lvAddr(){var a=arguments,t=this;return __lz("lv",function(){return window["lvAddr"].apply(t,a)})}
function lvRate(){var a=arguments,t=this;return __lz("lv",function(){return window["lvRate"].apply(t,a)})}
function lvCardCat(){var a=arguments,t=this;return __lz("lv",function(){return window["lvCardCat"].apply(t,a)})}

var LV = { r: null, cat: '', group: '공사·점검', paid: null, rate: {}, rr: 0 };
var LV_MAP = { naver: { name: '네이버 지도', url: 'https://map.naver.com/p/search/{q}' }, kakao: { name: '카카오맵', url: 'https://map.kakao.com/?q={q}' } };
var LV_NEAR = { '공사·점검': ['철물점', '열쇠', '유리·샷시', '페인트', '전기공사', '설비공사', '방수공사', '소방시설'], '물품 구매': ['철물점', '건재상', '전기자재', '배관자재', '소방용품', '공구', '청소용품', '사무용품'] };
var LV_NEAR_CAT = { '소방점검': '소방시설', '전기': '전기공사', '기계설비': '설비공사', '방수': '방수공사', '열쇠': '열쇠', '유리·샷시': '유리·샷시', '도장': '페인트', '전기자재': '전기자재', '배관·설비자재': '배관자재', '소방용품': '소방용품', '청소·위생용품': '청소용품', '공구': '공구', '사무용품': '사무용품' };
function lvE(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
var LV_PH = 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z';

(function () {
  try {
    var _rd = fxRecDraw;
    fxRecDraw = function () {
      _rd();
      try {
        var R = FXD.cur && FXD.cur.rec, cat = R ? (function (c) { return { '소방': '소방점검', '전기': '전기', '기계설비': '기계설비', '승강기': '승강기', '가스': '기계설비', '저수조·수질': '저수조', '건축물 안전': '방수' }[c] || ''; })(R.cat) : '';
        if (!cat || window.__LV_OFF) return; var sec = [].slice.call(document.querySelectorAll('.fx-sec')).filter(function (b) { return /점검업체에 보낼 글/.test(b.textContent); })[0]; if (!sec) return;
        var b = document.createElement('button'); b.className = 'fx-sec'; b.innerHTML = fxIc(LV_PH) + '이 지역 ' + lvE(cat) + ' 업체'; b.onclick = function () { lvOpen(cat); }; sec.parentNode.insertBefore(b, sec.nextSibling);
      } catch (e) {}
    };
  } catch (e) {}
  try { if (typeof FV === 'object' && FV) FV.lv = ['🔧', '근처 업체 찾기', function () { lvOpen(''); }]; } catch (e) {}
  setInterval(function () {
    try {
      var s = document.getElementById('p-set'); if (!s || s.querySelector('#lv-set')) return;
      var d = document.createElement('div'); d.className = 'card'; d.id = 'lv-set';
      d.innerHTML = '<b>근처 업체</b><div class="mt" style="margin:4px 0 8px">점검 기록 화면에 \'이 지역 업체\' 줄을 보여 줘요. 우리 현장 거래 업체가 늘 먼저 나와요.</div><div class="bt"><button class="m" type="button" data-a="t">이 지역 업체 줄 숨기기</button> <button class="m" type="button" data-a="m">업체 광고·제휴 문의</button></div>';
      d.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.getAttribute('data-a') === 't') { fxRun('datLvSet', { show: window.__LV_OFF ? 'Y' : 'N' }, function (r) { window.__LV_OFF = !r.show; b.textContent = r.show ? '이 지역 업체 줄 숨기기' : '이 지역 업체 줄 보이기'; toast(r.show ? '보이게 했어요' : '숨겼어요'); }); } else { fxRun('datLv', {}, function (r) { if (r.mail) location.href = 'mailto:' + r.mail + '?subject=' + encodeURIComponent('시설ERP 업체 광고·제휴 문의'); else if (typeof supOpen === 'function') supOpen(); }); } });
      s.appendChild(d);
      fxRun('datLv', {}, function (r) { window.__LV_OFF = !r.show; var b = d.querySelector('[data-a=t]'); if (b) b.textContent = r.show ? '이 지역 업체 줄 숨기기' : '이 지역 업체 줄 보이기'; });
    } catch (e) {}
  }, 3000);
})();
function lvBuyRow(box, sub) { try { if (!box || box.querySelector('.lv-cnrow')) return; var d = document.createElement('div'); d.className = 'cwp-strip lv-cnrow'; d.innerHTML = '<button type="button" class="cwp-btn" onclick="lvOpen(\'\',\'물품 구매\')"><span class="n">물품 구매 업체<div class="m">' + lvE(sub || '우리 현장 거래 업체 → 광고 업체 → 근처에서 찾기') + '</div></span></button>'; box.appendChild(d); } catch (e) {} }
setTimeout(function () {
  var wrap = function (name, after) { try { var f = window[name]; if (typeof f !== 'function' || f.__lvb) return; var g = function () { var r = f.apply(this, arguments); try { after.apply(this, arguments); } catch (e) {} return r; }; g.__lvb = 1; window[name] = g; } catch (e) {} };
  wrap('bwNew', function (kind) { if (/월마감|급여|근태/.test(kind || '')) return; lvBuyRow(document.getElementById('bw-box')); });
  wrap('bkDraw', function () { lvBuyRow(document.getElementById('bk-box'), '소모품·비품을 살 곳 · 우리 현장 거래 업체가 먼저'); });
  wrap('stDraw', function () { var bx = document.getElementById('st-box') || (document.getElementById('st-list') || {}).parentNode; lvBuyRow(bx, '재고가 모자라면 · 우리 현장 거래 업체가 먼저'); });
  wrap('hqaForm', function () { setTimeout(function () { var bx = document.querySelector('#fs-ov > div') || document.getElementById('fs-ov') || document.querySelector('.uid-ov .uid-box') || document.querySelector('#ph-ov .ph-bx'); lvBuyRow(bx, '지출결의·구매요청 전에 견적 받을 곳'); }, 150); });
  wrap('hqBwDraw', function () { lvBuyRow(document.getElementById('hq-box'), '지출결의·구매요청 전에 견적 받을 곳'); });
}, 1300);
(function () {
  var row = function (box) { lvBuyRow(box); };
  try { if (typeof cnShow === 'function' && !cnShow.__lv) { var cs = cnShow; cnShow = function (box, i) { var r = cs.apply(this, arguments); try { var x = (box === 'in' ? CN.inbox : CN.out)[i]; if (x && /비품|물품|구매|자재|소모품/.test((x.kind || '') + ' ' + (x.title || ''))) row(document.querySelector('#ph-ov .ph-bx') || document.getElementById('mbox')); } catch (e) {} return r; }; cnShow.__lv = 1; } } catch (e) {}
  document.addEventListener('change', function (e) { try { var t = e.target; if (!t || t.id !== 'cn-kind' || !/비품|물품|구매|자재|소모품/.test(t.value)) return; row(t.parentNode); } catch (x) {} });
})();


(function () {
if (window.__entUi) return; window.__entUi = 1;
var css = '.ent-n{background:var(--card,#fff)!important;color:var(--tx,#111827)!important;border:1px solid var(--ln,#E5E7EB);border-left:4px solid #B45309;border-radius:16px;padding:14px 14px 10px;margin:4px 0 12px}' +
'.ent-n.lk{border-left-color:#B91C1C}.ent-n.of{border-left-color:#475569}' +
'.ent-n .ent-t{display:block;font-size:15px;font-weight:700;color:var(--tx,#111827);line-height:1.4}' +
'.ent-n .ent-s{display:block;font-size:13.5px;color:var(--tx,#111827);margin-top:4px;line-height:1.5}' +
'.ent-n ul{margin:6px 0 0;padding-left:18px}.ent-n li{font-size:13.5px;line-height:1.55;color:var(--tx,#111827)}' +
'.ent-n .ent-b{display:flex;gap:8px;align-items:center;margin-top:8px}' +
'.ent-n .ent-go{flex:0 0 auto!important;width:auto!important;min-height:44px!important;padding:8px 16px!important;border-radius:12px!important;background:rgba(15,118,110,.1)!important;color:#0F766E!important;border:1px solid rgba(15,118,110,.35)!important;font-weight:700!important;font-size:14px!important;box-shadow:none!important}' +
'.ent-n .ent-x{flex:0 0 auto!important;width:auto!important;min-height:44px!important;padding:8px 10px!important;background:transparent!important;border:0!important;color:var(--mu,#6B7280)!important;font-weight:600!important;font-size:13.5px!important;box-shadow:none!important}' +
'@media (prefers-color-scheme:dark){.ent-n .ent-go{background:rgba(94,234,212,.1)!important;color:#5EEAD4!important;border-color:rgba(94,234,212,.4)!important}.ent-n{border-left-color:#F59E0B}.ent-n.lk{border-left-color:#F87171}.ent-n.of{border-left-color:#94A3B8}}';
var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
var LAST = null;
function entMd(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); return m ? (+m[2]) + '월 ' + (+m[3]) + '일' : ''; }
function entEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function entHidden(n) { try { return n && n.notice && localStorage.getItem('entN:' + n.notice.until) === '1'; } catch (e) { return false; } }
function entHtml(n) {
if (!n) return '';
if (n.lock) {
var p = String(n.msg || '').split(' · ');
return '<div class="ent-n lk" id="ent-n" role="status"><b class="ent-t">' + entEsc(p[0]) + '</b><span class="ent-s">' + entEsc(p.slice(1).join(' · ')) + '</span><span class="ent-s">혼자 쓰는 기능과 지금까지 기록은 그대로 쓸 수 있어요.</span>' +
'<div class="ent-b"><button type="button" class="ent-go" onclick="entCheck()">다시 확인</button></div></div>';
}
if (n.offline) {
return '<div class="ent-n of" id="ent-n" role="status"><b class="ent-t">구독 확인 서버에 연결되지 않아요</b><span class="ent-s">' + (+n.daysLeft || 0) + '일 안에 연결되면 공유 기능을 그대로 써요. 인터넷 연결을 확인해 주세요.</span>' +
'<div class="ent-b"><button type="button" class="ent-go" onclick="entCheck()">다시 확인</button></div></div>';
}
if (n.notice && !entHidden(n)) {
var d = entMd(n.notice.until);
return '<div class="ent-n" id="ent-n" role="status"><b class="ent-t">' + entEsc(d) + '까지 무료 기간이에요</b><span class="ent-s">그 다음 날부터 공유 기능이 유료로 바뀌어요' + (n.notice.days > 0 ? ' (' + n.notice.days + '일 남음)' : ' (오늘까지)') + '.</span>' +
'<ul><li>업무공유·인수인계·커넥트·결재는 구독으로 써요</li><li>혼자 쓰는 기능은 계속 무료예요</li><li>지금까지 기록은 계속 볼 수 있어요</li></ul>' +
'<div class="ent-b"><button type="button" class="ent-go" onclick="entGo()">요금 보기</button><button type="button" class="ent-x" onclick="entHide()">닫기</button></div></div>';
}
return '';
}
function entDraw() {
var h = document.getElementById('p-home'); if (!h) return;
var old = document.getElementById('ent-n'), s = entHtml(LAST);
if (!s) { if (old) old.remove(); return; }
if (old && old.outerHTML === s) return;
var w = document.createElement('div'); w.innerHTML = s; var el = w.firstChild;
if (old) old.replaceWith(el); else h.insertBefore(el, h.firstChild);
}
function entHomeShown() { var h = document.getElementById('p-home'); return !!(h && !h.classList.contains('hide') && h.offsetParent !== null && h.querySelector('.fv, #fv-grid > *, #ahealth, .card, .it')); }
var PEND = false;
window.entTake = function (n) { try { if (n && n.sl && typeof n.sl === 'object') window.SL_POL = n.sl; else if (n && (n.beta || n.sub)) window.SL_POL = { plan: n.beta ? 'beta' : 'paid', ics: true, bundle: true, draft: true, docs: 0 }; } catch (e) {} var s0 = entHtml(LAST), s1 = entHtml(n || null); LAST = n || null; if (s0 === s1) return; if (entHomeShown() && s1 && !document.getElementById('ent-n')) { PEND = true; return; } PEND = false; entDraw(); };
window.entHide = function () { try { if (LAST && LAST.notice) localStorage.setItem('entN:' + LAST.notice.until, '1'); } catch (e) {} entDraw(); };
window.entGo = function () { try { if (typeof payOpen === 'function') return payOpen(); if (typeof planOpen === 'function') return planOpen('team'); } catch (e) {} };
window.entCheck = function () {
var cb = function (r) { window.entTake(r && r.ent); try { if (typeof toast === 'function') toast(r && r.ent && !r.ent.lock && !r.ent.offline ? '확인됐어요' : '아직 확인되지 않았어요. 잠시 뒤 다시 눌러 주세요'); } catch (e) {} };
try { if (typeof aviewBar === 'function') run('appApi', ['entCheck', {}], cb); else run('entCheck', {}, cb); } catch (e) {}
};
var obs = function () { var h = document.getElementById('p-home'); if (!h || !window.MutationObserver) return false;
new MutationObserver(function (rs) { if (PEND) { var was = h.classList.contains('hide'); for (var i = 0; i < rs.length; i++) if (/(^|\s)hide(\s|$)/.test(rs[i].oldValue || '')) was = true; if (was) { PEND = false; entDraw(); } return; } if (LAST && !document.getElementById('ent-n')) entDraw(); }).observe(h, { childList: true, attributes: true, attributeOldValue: true, attributeFilter: ['class'] }); return true; };
window.entPending = function () { return PEND; };
if (!obs()) document.addEventListener('DOMContentLoaded', obs);
})();


(function () {
if (window.__wxUi) return; window.__wxUi = 1;
var css = '.wx-c{background:var(--card,#fff)!important;color:var(--tx,#111827)!important;border:1px solid var(--ln,#E5E7EB);border-radius:16px;padding:12px 14px;margin:4px 0 12px}' +
'.wx-c .wx-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.wx-c .wx-now{font-size:17px;font-weight:700;color:var(--tx,#111827)}.wx-c .wx-td{font-size:14px;color:var(--tx,#111827)}' +
'.wx-c .wx-src{margin-left:auto;font-size:12.5px;color:var(--mu,#6B7280)}.wx-c .wx-l{display:block;font-size:13.5px;line-height:1.55;color:var(--tx,#111827);margin-top:4px}' +
'.wx-c .wx-w{display:block;margin-top:6px;padding:6px 10px;border-radius:10px;background:#FEE2E2;color:#7F1D1D;font-size:13.5px;font-weight:700}' +
'@media (prefers-color-scheme:dark){.wx-c .wx-w{background:#450A0A;color:#FECACA}}';
var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
var LAST = null, PEND = false, BUSY = false, CALLS = 0;
var LSK = 'wx1:' + (typeof K !== 'undefined' ? String(K).slice(-6) : '');
function wxLs(k, v) { try { if (v === undefined) { var s = localStorage.getItem(k); return s ? JSON.parse(s) : null; } localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
function wxEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function wxN(v) { return typeof v === 'number' && isFinite(v); }
function wxDeg(v) { return wxN(v) ? Math.round(v) + '°' : ''; }
function wxSky(sky, pty) { pty = +pty || 0; if (pty === 1 || pty === 5) return '비'; if (pty === 2 || pty === 6) return '비나 눈'; if (pty === 3 || pty === 7) return '눈'; if (pty === 4) return '소나기'; sky = +sky || 0; return sky === 1 ? '맑음' : sky === 3 ? '구름 많음' : sky === 4 ? '흐림' : ''; }
function wxMd(d) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d || '')); return m ? (+m[2]) + '월 ' + (+m[3]) + '일' : ''; }
function wxToday() { var d = new Date(Date.now() + 9 * 36e5); return d.toISOString().slice(0, 10); }
function wxDayTxt(x, nm) {
if (!x) return '';
var t = [wxDeg(x.tmin), wxDeg(x.tmax)].filter(Boolean).join(' / '), s = wxSky(x.sky, x.pty), extra = '';
if (wxN(x.pop) && x.pop >= 30) extra = ' · 비 올 확률 ' + Math.round(x.pop) + '%';
if (wxN(x.sno) && x.sno >= 1) extra += ' · 눈 ' + x.sno + 'cm';
else if (wxN(x.pcp) && x.pcp >= 1) extra += ' · ' + x.pcp + 'mm';
if (!t && !s) return '';
return '<span class="wx-l">' + nm + ' ' + wxEsc(t) + (s ? ' · ' + wxEsc(s) : '') + wxEsc(extra) + '</span>';
}
function wxTh(o, days) { return wxThRaw(o, days).map(function (x) { return x.day + ' ' + x.k + ' · ' + x.v + (x.td ? ' — ' + x.td : ''); }).slice(0, 3); }
window.__wxWarn = function () { try { var w = LAST && LAST.wx, T = wxToday(); return wxThRaw(LAST, (w && w.days || []).filter(function (x) { return x && x.d > T; }).slice(0, 2)); } catch (e) { return []; } };
function wxThRaw(o, days) {
var th = o && o.th, out = []; if (!th) return out; var n = function (v) { return typeof v === 'number' && isFinite(v); }, T = wxToday();
(days || []).forEach(function (x, i) { if (!x || !x.d) return; var hit = [];
  if (n(x.tmin) && n(th.cold) && x.tmin <= th.cold - 5) hit.push(['강한파', '최저 ' + x.tmin + '℃']); else if (n(x.tmin) && n(th.cold) && x.tmin <= th.cold) hit.push(['한파', '최저 ' + x.tmin + '℃']);
  if (n(x.pcp) && n(th.rain) && x.pcp >= th.rain && !(x.sno > 0)) hit.push(['폭우', '강수 ' + x.pcp + 'mm']);
  if (n(x.sno) && x.sno >= 1) hit.push(['대설', '적설 ' + x.sno + 'cm']);
  if (n(x.gust) && n(th.wind) && x.gust >= th.wind) hit.push(['강풍', '순간풍속 ' + x.gust + 'm/s']); else if (!n(x.gust) && n(x.wsd) && n(th.wind) && x.wsd * 1.5 >= th.wind) hit.push(['강풍', '평균풍속 ' + x.wsd + 'm/s']);
  if (n(x.tmax) && n(th.hot) && x.tmax >= th.hot) hit.push(['폭염', '최고 ' + x.tmax + '℃']);
  var day = x.d === T ? '오늘' : i === 0 ? '내일' : '모레';
  hit.forEach(function (h) { out.push({ d: x.d, day: day, k: h[0], v: h[1], td: (o.todo && o.todo[h[0]]) || '' }); });
});
return out;
}
function wxHtml(o) {
if (!o) return '';
var w = o.wx, T = wxToday(), h = '', days = w && w.days ? w.days.filter(function (x) { return x && x.d >= T; }) : [];
if (days.length || (w && w.now)) {
var d0 = days[0] && days[0].d === T ? days[0] : null, now = w.now, sky0 = now ? wxSky((w.hours && w.hours[0] || d0 || {}).sky, now.pty) : '';
var head = now && wxN(now.t) ? '지금 ' + wxDeg(now.t) + (sky0 ? ' ' + sky0 : '') : (d0 ? '오늘 ' + wxSky(d0.sky, d0.pty) : '');
var tt = d0 ? [wxDeg(d0.tmin), wxDeg(d0.tmax)].filter(Boolean).join(' / ') : '';
var src = w.src === 'kma' ? '기상청' : w.src === 'om' ? 'Open-Meteo' : w.src === 'demo' ? '예시' : '';
var at = ''; try { var a = new Date(w.at); if (!isNaN(a.getTime())) at = ('0' + a.getHours()).slice(-2) + ':' + ('0' + a.getMinutes()).slice(-2); } catch (e) {}
h += '<div class="wx-h"><b class="wx-now">' + wxEsc(head || '날씨') + '</b>' + (tt ? '<span class="wx-td">오늘 ' + wxEsc(tt) + '</span>' : '') + '<span class="wx-src">' + wxEsc(src + (at ? ' · ' + at : '')) + '</span></div>';
var rest = days.filter(function (x) { return x.d > T; });
h += wxDayTxt(rest[0], '내일') + wxDayTxt(rest[1], '모레');
wxTh(o, rest.slice(0, 2)).forEach(function (x) { h += '<span class="wx-w">' + wxEsc(x) + '</span>'; });
}
(o.wrn || []).forEach(function (x) { if (x && x.kind) h += '<span class="wx-w">' + wxEsc(x.kind) + ' 발효 중' + (x.area ? ' · ' + wxEsc(x.area) : '') + '</span>'; });
if (o.hol && o.hol.d) { var dd = Math.round((new Date(o.hol.d + 'T00:00:00+09:00') - new Date(T + 'T00:00:00+09:00')) / 864e5); if (dd >= 0) h += '<span class="wx-l">다음 공휴일 ' + wxEsc(wxMd(o.hol.d)) + ' ' + wxEsc(o.hol.n || '') + (dd === 0 ? ' (오늘)' : ' (' + dd + '일 뒤)') + '</span>'; }
if (!h) return '';
return '<div class="wx-c" id="wx-c" role="region" aria-label="날씨">' + h + '</div>';
}
function wxDraw() {
var hm = document.getElementById('p-home'); if (!hm) return;
var old = document.getElementById('wx-c'), s = wxHtml(LAST);
if (!s) { if (old) old.remove(); return; }
if (old && old.outerHTML === s) return;
var box = document.createElement('div'); box.innerHTML = s; var el = box.firstChild;
if (old) { old.replaceWith(el); return; }
var ent = document.getElementById('ent-n');
if (ent && ent.parentNode === hm) hm.insertBefore(el, ent.nextSibling); else hm.insertBefore(el, hm.firstChild);
}
function wxHomeShown() { var hm = document.getElementById('p-home'); return !!(hm && !hm.classList.contains('hide') && hm.offsetParent !== null && hm.querySelector('.fv, #fv-grid > *, #ahealth, .card, .it')); }
function wxTake(o) { var s0 = wxHtml(LAST), s1 = wxHtml(o); LAST = o; if (s0 === s1) return; if (wxHomeShown() && s1 && !document.getElementById('wx-c')) { PEND = true; return; } PEND = false; wxDraw(); }
function wxOmCode(c) { c = +c; if (c >= 71 && c <= 77 || c === 85 || c === 86) return [4, 3]; if (c >= 80 && c <= 82) return [4, 4]; if (c >= 51 && c <= 67 || c >= 95) return [4, 1]; if (c === 45 || c === 48 || c === 3) return [4, 0]; if (c === 2) return [3, 0]; return [1, 0]; }
function wxOm(need, done) {
var T = wxToday(), n = wxLs('wxom:n') || {}, bad = wxLs('wxom:bad') || 0;
if (n.d !== T) n = { d: T, c: 0 };
if (!window.fetch || n.c >= 6 || Date.now() - bad < 30 * 6e4 || !need || !wxN(need.lat) || !wxN(need.lon)) return done(null);
n.c++; wxLs('wxom:n', n);
var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + need.lat + '&longitude=' + need.lon + '&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_min,temperature_2m_max,precipitation_sum,snowfall_sum,precipitation_probability_max,wind_gusts_10m_max&wind_speed_unit=ms&timezone=Asia%2FSeoul&forecast_days=3';
var ac = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { try { if (ac) ac.abort(); } catch (e) {} }, 8000);
fetch(url, ac ? { signal: ac.signal, cache: 'no-store' } : { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
clearTimeout(tm); var d = j && j.daily; if (!d || !d.time) { wxLs('wxom:bad', Date.now()); return done(null); }
var days = d.time.map(function (t, i) { var c = wxOmCode(d.weather_code ? d.weather_code[i] : 0); return { d: t, tmin: d.temperature_2m_min[i], tmax: d.temperature_2m_max[i], pcp: d.precipitation_sum ? d.precipitation_sum[i] : 0, sno: d.snowfall_sum ? d.snowfall_sum[i] : 0, pop: d.precipitation_probability_max ? d.precipitation_probability_max[i] : null, gust: d.wind_gusts_10m_max ? d.wind_gusts_10m_max[i] : null, sky: c[0], pty: c[1] }; });
var cur = j.current, cc = cur ? wxOmCode(cur.weather_code) : null;
done({ ok: true, src: 'om', now: cur ? { t: cur.temperature_2m, pty: cc[1], sky: cc[0] } : null, days: days, hours: [], at: new Date().toISOString() });
}).catch(function () { clearTimeout(tm); wxLs('wxom:bad', Date.now()); done(null); });
}
function wxSave(o) { wxLs(LSK, { at: Date.now(), o: o }); wxTake(o); }
function wxLoad(force) {
var c = wxLs(LSK), age = c ? Date.now() - (c.at || 0) : 1e12;
if (c && c.o && age < 6 * 36e5 && !LAST) wxTake(c.o);
if ((!force && age < 30 * 6e4) || BUSY || CALLS >= 4) return;
var gr = window.google && google.script && google.script.run; if (!gr || typeof K === 'undefined') return;
BUSY = true; CALLS++;
var ok = function (r) {
BUSY = false; r = r || {};
var o = { wx: r.wx || null, wrn: r.wrn || [], hol: r.hol || null };
if (o.wx || !r.need) return wxSave(o);
wxOm(r.need, function (w) { o.wx = w; wxSave(o); });
};
var bad = function () { BUSY = false; };
try { var x = gr.withSuccessHandler(ok).withFailureHandler(bad); if (typeof aviewBar === 'function') x.appApi(K, 'wxGet', {}); else x.teamApi(K, 'wxGet', {}); } catch (e) { BUSY = false; }
}
window.wxRefresh = function () { wxLoad(true); };
var obs = function () { var hm = document.getElementById('p-home'); if (!hm || !window.MutationObserver) return false;
new MutationObserver(function (rs) {
if (PEND) { var was = hm.classList.contains('hide'); for (var i = 0; i < rs.length; i++) if (/(^|\s)hide(\s|$)/.test(rs[i].oldValue || '')) was = true; if (was) { PEND = false; wxDraw(); } return; }
if (LAST && !document.getElementById('wx-c') && wxHtml(LAST)) wxDraw();
if (!hm.classList.contains('hide')) wxLoad(false);
}).observe(hm, { childList: true, attributes: true, attributeOldValue: true, attributeFilter: ['class'] }); return true; };
window.wxPending = function () { return PEND; };
if (!obs()) document.addEventListener('DOMContentLoaded', obs);
(function () { var c0 = wxLs(LSK); if (c0 && c0.o && Date.now() - (c0.at || 0) < 6 * 36e5) wxTake(c0.o); })();
setTimeout(function () { wxLoad(false); }, 2500);
})();
function mcRun(){var a=arguments,t=this;return __lz("mcal",function(){return window["mcRun"].apply(t,a)})}
function mcE(){var a=arguments,t=this;return __lz("mcal",function(){return window["mcE"].apply(t,a)})}
function mcCss(){var a=arguments,t=this;return __lz("mcal",function(){return window["mcCss"].apply(t,a)})}
function mcOpen(){var a=arguments,t=this;return __lz("mcal",function(){return window["mcOpen"].apply(t,a)})}
function mcDays(){var a=arguments,t=this;return __lz("mcal",function(){return window["mcDays"].apply(t,a)})}
function mcRow(){var a=arguments,t=this;return __lz("mcal",function(){return window["mcRow"].apply(t,a)})}
function mcDraw(){var a=arguments,t=this;return __lz("mcal",function(){return window["mcDraw"].apply(t,a)})}
function mcRead(){var a=arguments,t=this;return __lz("mcal",function(){return window["mcRead"].apply(t,a)})}
let AF=[];function afvLoad(){run('appApi',['favApp',{}],a=>{AF=a;afvDraw()})}
function afvDraw(){const ids=AF.filter(id=>AFV[id]);$('afv').innerHTML=ids.map((id,i)=>'<button onclick="AFV[\''+EJ(id)+'\'][2]()"><b>'+AFV[id][0]+'</b>'+E(AFV[id][1])+'</button>').join('')}
function afvEdit(){let S=AF.filter(id=>AFV[id]);const draw=()=>{const rest=Object.keys(AFV).filter(id=>S.indexOf(id)<0);window._as=S;window._ar=rest;mOpen('<b>⭐ 즐겨찾기 편집</b><div class="mt">메인 화면 위쪽에 이 순서로 나와요</div>'+S.map((id,i)=>'<div class="it g" style="display:flex;align-items:center;gap:6px"><span style="flex:1">'+AFV[id][0]+' '+E(AFV[id][1])+'</span><button class="m sm" onclick="afMv('+i+',-1)">▲</button><button class="m sm" onclick="afMv('+i+',1)">▼</button><button class="r sm" onclick="afRm('+i+')">빼기</button></div>').join('')+'<div class="mt" style="margin-top:8px">더 담기</div><div>'+rest.map((id,j)=>'<span class="tag" style="font-size:12.5px;padding:5px 10px;cursor:pointer" onclick="afAdd('+j+')">+ '+AFV[id][0]+' '+E(AFV[id][1])+'</span>').join('')+'</div><div class="bt"><button class="g" onclick="afSave()">저장</button><button class="m" onclick="mClose()">취소</button></div>')};window._adraw=draw;draw()}
function afMv(i,d){const a=window._as,j=i+d;if(j<0||j>=a.length)return;const t=a[i];a[i]=a[j];a[j]=t;window._adraw()}
function afRm(i){window._as.splice(i,1);window._adraw()}
function afAdd(j){window._as.push(window._ar[j]);window._adraw()}
function afSave(){run('appApi',['favApp',{items:window._as}],a=>{AF=a;afvDraw();mClose();toast('즐겨찾기 저장')})}
afvLoad();


function signPad(title,cb,skip){const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:50;display:flex;align-items:flex-end;justify-content:center';
o.innerHTML='<div style="background:#fff;color:#111;width:100%;max-width:640px;border-radius:20px 18px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom))"><b>✒️ '+E(title)+'</b><div style="font-size:12.5px;color:#666;margin:4px 0 8px">아래 칸에 손가락으로 직접 서명하세요. 이 서류에만 쓰이고 서명 기록이 남아요.</div><canvas width="700" height="260" style="width:100%;height:150px;border:1px dashed #bbb;border-radius:12px;touch-action:none;background:#fff"></canvas><div style="display:flex;gap:6px;margin-top:8px"><button style="flex:1;background:#4b5563">지우기</button><button style="flex:1;background:#6b7280">취소</button><button style="flex:2;background:#16a34a">서명 완료</button>'+(skip?'<button class="sp-skip" style="flex:1;background:#94a3b8">서명 없이</button>':'')+'</div></div>';
document.body.appendChild(o);const c=o.querySelector('canvas'),x=c.getContext('2d');x.lineWidth=6;x.lineCap='round';x.strokeStyle='#111';let dn=false,lx=0,ly=0,dirty=false;const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
c.onpointerdown=e=>{dn=true;[lx,ly]=pos(e);c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!dn)return;const[nx,ny]=pos(e);x.beginPath();x.moveTo(lx,ly);x.lineTo(nx,ny);x.stroke();lx=nx;ly=ny;dirty=true};c.onpointerup=()=>dn=false;
const bs=o.querySelectorAll('button');bs[0].onclick=()=>{x.clearRect(0,0,c.width,c.height);dirty=false};bs[1].onclick=()=>{o.remove();if(typeof toast==='function')toast('서명을 취소했어요 — 서류는 만들지 않았어요')};if(skip&&bs[3])bs[3].onclick=()=>{o.remove();cb('')};
bs[2].onclick=()=>{if(!dirty){toast('서명을 해 주세요');return}const d=x.getImageData(0,0,c.width,c.height).data;let a=c.width,b=c.height,e2=0,f=0;for(let y=0;y<c.height;y++)for(let i=0;i<c.width;i++)if(d[(y*c.width+i)*4+3]>10){if(i<a)a=i;if(i>e2)e2=i;if(y<b)b=y;if(y>f)f=y}
const t=document.createElement('canvas');t.width=e2-a+16;t.height=f-b+16;t.getContext('2d').drawImage(c,a-8,b-8,t.width,t.height,0,0,t.width,t.height);o.remove();cb(t.toDataURL('image/png').split(',')[1])}}
function needSig(doc,cb){const m=(window.SIGM||{})[doc];if(m==='직접서명')signPad(doc+' — 직접 서명',cb,/^(재고|교대인계|순찰기록|원상복구)$/.test(doc));else cb('')}

run('appApi',['signModes',{}],m=>window.SIGM=m);
let QZ=[],QI=0,QO=0;
function qzSubj(){run('appApi',['quizSubj',{}],a=>{$('qz-s').innerHTML='<option value="">전체 과목</option>'+a.map(s=>'<option>'+E(s)+'</option>').join('');if(!a.length)$('qz-box').textContent='문제은행에 문제를 넣으면 시작돼요.'})}
function qzStart(){run('appApi',['quiz',{s:$('qz-s').value}],a=>{QZ=a;QI=0;QO=0;if(!a.length){$('qz-box').textContent='문제가 없어요';return}qzShow()})}
function qzShow(){const q=QZ[QI];$('qz-box').innerHTML='<div class="mt">'+(QI+1)+'/'+QZ.length+' · '+E(q.s)+'</div><div class="tx" style="font-size:15px;margin:6px 0"><b>'+E(q.q)+'</b></div>'+q.o.map((o,i)=>o?'<button class="m qo" style="display:block;width:100%;text-align:left;margin:4px 0" onclick="qzAns('+(i+1)+')">'+(i+1)+'. '+E(o)+'</button>':'').join('')}
function qzAns(n){const q=QZ[QI],ok=n===+q.a;if(ok)QO++;document.querySelectorAll('#qz-box .qo').forEach(b=>b.disabled=true);run('appApi',['quizAns',{row:q.row,ok:ok}],()=>{});$('qz-box').insertAdjacentHTML('beforeend','<div class="it '+(ok?'g':'r')+'"><div class="tx">'+(ok?'⭕ 정답':'❌ 정답은 '+E(q.a)+'번')+'</div>'+(q.e?'<div class="mt">'+E(q.e)+'</div>':'')+'<div class="bt"><button onclick="qzNext()">'+(QI+1<QZ.length?'다음':'결과')+'</button></div></div>')}
function qzNext(){QI++;if(QI<QZ.length)qzShow();else $('qz-box').innerHTML='<div class="big">'+QO+' / '+QZ.length+'</div><div class="mt">틀린 문제는 다음에 더 자주 나와요</div>'}
const ADS=__B.ADS;if(ADS&&ADS.on){const ab=$('adbar');ab.innerHTML='<small>광고</small><span>'+E(ADS.text)+'</span>';if(ADS.url)ab.href=ADS.url;else ab.removeAttribute('href');ab.style.display='flex';document.body.classList.add('ads')}

function drawPm(){$('pm-list').innerHTML=PM.map((x,i)=>'<div class="it '+lv(x.left)+'"><div class="mt">'+E(x.c)+' · 마지막 '+E(x.last||'없음')+(x.next?' · 예정 '+E(x.next):'')+'</div><div class="tx"><b>'+E(x.n)+'</b> — '+E(x.w)+' '+dd(x.left)+'</div>'+(x.how?'<details><summary>방법</summary><div class="mt">'+E(x.how)+'</div></details>':'')+'<div class="bt"><button class="g sm" onclick="pmDone('+i+')">오늘 함</button></div></div>').join('')||'<div class="empty">사용 중인 정비 항목 없음</div>'}
function lgYm(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}function lgHead(){if(!LG.length)return '';const ym=lgYm(),n=LG.filter(x=>String(x.due||'').slice(0,7)===ym).length,pol=(typeof window!=='undefined'&&window.SL_POL)||{};return '<div class="it" id="lg-head"><div class="tx"><b>이번 달 법정 할 일 '+n+'건</b></div><div class="mt">기한은 법정 기한 표(근거 칸)대로예요. 달력에 넣으면 7일 전·1일 전에 폰이 알려 줘요.</div>'+(pol.ics===false?'':'<div class="bt"><button class="g sm" id="lg-ics" onclick="lgIcs()">폰 달력에 넣기 (.ics)</button></div>')+'</div>'}function lgIcsText(L,now){const BS=String.fromCharCode(92),NL=String.fromCharCode(13,10),es=s=>String(s==null?'':s).split(BS).join(BS+BS).split(';').join(BS+';').split(',').join(BS+',').split(String.fromCharCode(13)).join('').split(String.fromCharCode(10)).join(BS+'n'),ymd=s=>String(s||'').replace(/[^0-9]/g,'').slice(0,8),nx=s=>{const d=new Date(+s.slice(0,4),+s.slice(4,6)-1,+s.slice(6,8)+1);return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')},st=(now||new Date()).toISOString().replace(/[-:]/g,'').replace(/[.][0-9]+/,''),o=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AISC.Company//SisulERP//KO','CALSCALE:GREGORIAN','X-WR-CALNAME:시설ERP 법정 기한'];L.forEach(x=>{const d=ymd(x.due);if(d.length!==8)return;o.push('BEGIN:VEVENT','UID:lg-'+(x.row||0)+'-'+d+'@aisc.company','DTSTAMP:'+st,'DTSTART;VALUE=DATE:'+d,'DTEND;VALUE=DATE:'+nx(d),'SUMMARY:'+es('[법정] '+(x.n||'')),'DESCRIPTION:'+es([x.c,x.why,x.who].filter(Boolean).join(' · ')),'TRANSP:TRANSPARENT');['-P7D','-P1D'].forEach(t=>o.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+es(x.n||'법정 기한'),'TRIGGER:'+t,'END:VALARM'));o.push('END:VEVENT')});o.push('END:VCALENDAR');return o.join(NL)+NL}function lgIcs(){const L=LG.filter(x=>x.due);if(!L.length){toast('기한 잡힌 항목이 없어요');return}const b=new Blob([lgIcsText(L)],{type:'text/calendar;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='시설ERP_법정기한.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('달력 파일을 받았어요. 열면 폰 달력에 '+L.length+'건이 들어가요',5000)}function subSvNew(){try{return typeof window.__svAtLeast==='function'&&!!window.__svAtLeast('20261219e')}catch(e){return false}}function lgX(x,i){if(!subSvNew())return '';let h='';if(x.due)h+=x.cal?'<span class="mt lg-cal" style="align-self:center">일정에 넣음</span>':'<button class="m sm lg-cal" onclick="lgCal('+i+')">일정에 넣기</button>';h+='<button class="m sm lg-ed" onclick="lgEd('+i+')">고치기</button>';if(x.undo)h+='<button class="m sm lg-un" onclick="lgUn('+i+')">완료 되돌리기</button>';if(x.own)h+='<span class="mt lg-own" style="align-self:center">직접 고침</span>';return h}function lgCal(i){const x=LG[i];if(!x||!x.due)return;run('appApi',['calAdd',{cat:'법정',title:x.n,date:x.due}],()=>{x.cal=true;drawLg();toast('내 일정에 넣었어요. 앱 일정에 빨간색으로 보여요')})}function lgEd(i){const x=LG[i];if(!x)return;const cy=[['월','매월'],['격월','격월(2개월)'],['분기','분기(3개월)'],['반기','반기(6개월)'],['년','매년'],['2년','2년마다'],['3년','3년마다']];if(x.c&&!cy.some(a=>a[0]===x.c))cy.unshift([x.c,x.c]);const f=[{k:'due',label:'다음 기한',type:'date',value:x.due||''},{k:'cyc',label:'주기',type:'select',options:cy,value:x.c||''},{k:'al',label:'며칠 전에 알릴까요 (쉼표로 · 비우면 30,7,1)',type:'text',value:x.al||'',placeholder:'예: 30,7'}];if(x.own&&x.dc)f.push({k:'def',label:'법으로 정한 기본값('+x.dc+(x.da?' · '+x.da+'일 전':'')+')으로 되돌리기',type:'chips',options:[['','안 함'],['1','기본값으로']],value:''});const send=p=>run('appApi',['legalEdit',p],a=>{LG=a;drawLg();try{drawNow()}catch(e){}toast(p.def?'법으로 정한 기본값으로 되돌렸어요':'고쳤어요')});if(typeof uiForm!=='function'){toast('화면을 다시 열어 주세요');return}uiForm({title:x.n+' 고치기',help:(x.why?'근거: '+x.why+' · ':'')+'기본값과 다르게 바꾸면 직접 고침으로 보여요.',fields:f,ok:'저장'},function(v,close){const p={row:x.row,n:x.n};if(v.def==='1')p.def=1;else{p.due=v.due;p.cyc=v.cyc;p.al=v.al}try{if(typeof close==='function')close()}catch(e){}send(p)})}function lgUn(i){const x=LG[i];if(!x)return;const go=()=>run('appApi',['legalDone',{row:x.row,undo:1}],a=>{LG=a;drawLg();try{drawNow()}catch(e){}toast('완료를 되돌렸어요. 기한이 누르기 전으로 돌아갔어요')});if(typeof uiConfirm==='function')uiConfirm({title:'완료를 되돌릴까요?',msg:x.n,help:'오늘 누른 완료만 되돌릴 수 있어요. 다음 기한과 완료 이력이 누르기 전으로 돌아가요.',ok:'되돌리기'},go);else go()}function drawLg(){$('lg-list').innerHTML=(lgKick(),lgDraftBand())+lgHead()+LG.map((x,i)=>'<div class="it '+lv(x.left)+'"><div class="mt">'+E(x.c)+' · '+E(x.due)+(x.who?' · '+E(x.who):'')+'</div><div class="tx"><b>'+E(x.n)+'</b> '+dd(x.left)+'</div><div class="mt">'+E(x.why)+'</div><div class="bt"><button class="g sm" onclick="lgDone('+i+')">완료</button>'+lgFb(x,i)+''+lgX(x,i)+'</div></div>').join('')||'<div class="empty">기한 잡힌 항목 없음</div>';pfDraw()}let LGFM=null,LGFB=0,LGD={};function lgCk(s){return String(s==null?'':s).split(' ').join('').split(String.fromCharCode(9)).join('').split(String.fromCharCode(160)).join('')}const LGF=[[/승강기/,/승강기/,''],[/업무수행|소방안전관리.{0,6}기록/,/업무수행기록|소방안전관리자?업무|별지제12호(?![0-9의])/,'fire'],[/소방(훈련|교육)|훈련.{0,3}교육/,/소방(훈련|교육)|훈련.{0,8}(결과|기록)/,''],[/작동점검|종합점검|자체점검/,/자체점검|작동점검|종합점검|이행계획/,''],[/소방계획/,/소방계획/,''],[/저수조|물탱크/,/저수조|수질/,'']];function lgFormFor(x,fs){const n=lgCk(x&&x.n),r=LGF.find(a=>a[0].test(n));if(!r||!fs||!fs.length)return null;const f=fs.find(o=>r[1].test(lgCk((o.name||'')+' '+(o.basis||''))));return f?{f:f,k:r[2]}:null}function lgFireForm(fs){const r=LGF.find(a=>a[2]==='fire');return (fs||[]).find(o=>r[1].test(lgCk((o.name||'')+' '+(o.basis||''))))||null}function lgFb(x,i){return lgFormFor(x,LGFM)?'<button class="m sm" onclick="lgFill('+i+')">서식 채우기</button>':''}function lgDraftWin(ms){const k=new Date(ms+324e5),y=k.getUTCFullYear(),m=k.getUTCMonth(),d=k.getUTCDate(),last=new Date(Date.UTC(y,m+1,0)).getUTCDate(),p=(a,b)=>a+'-'+String(b+1).padStart(2,'0');if(d>last-5)return {ym:p(y,m),cur:1};if(d<=5){const q=new Date(Date.UTC(y,m-1,1));return {ym:p(q.getUTCFullYear(),q.getUTCMonth()),cur:0}}return {ym:'',cur:0}}function lgPrevYm(ms){const k=new Date(ms+324e5),q=new Date(Date.UTC(k.getUTCFullYear(),k.getUTCMonth()-1,1));return q.getUTCFullYear()+'-'+String(q.getUTCMonth()+1).padStart(2,'0')}function lgDraftBand(ms){const pol=(typeof window!=='undefined'&&window.SL_POL)||{};if(pol.draft===false)return '';const w=lgDraftWin(ms==null?Date.now():ms);if(!w.ym)return '';const r=LGD[w.ym],mo=+w.ym.slice(5,7);return '<div class="it" id="lg-draft"><div class="tx"><b>'+(w.cur?'이번 달':'지난달('+mo+'월)')+' 기록표 초안이 준비됐어요</b></div><div class="mt">소방안전관리자 업무 수행 기록표를 '+mo+'월 기록'+(r&&r.n!=null?' '+r.n+'건':'')+'으로 미리 만들어 두었어요. 확인만 하고 채우면 돼요.</div><div class="bt"><button class="g sm" id="lg-dgo" onclick="lgDraftOpen()">확인하고 채우기</button></div></div>'}function lgDraftHtml(r,f){r=r||{};const L=r.lines||[],G=(r.groups||[]).filter(g=>g.n>0),B=r.bad||[];return '<h3>'+E(r.ym||'')+' 업무 수행 기록표 초안</h3><div class="mt">'+E(r.period||'')+' · 소방 관련 기록 '+(+r.n||0)+'건'+(f?' · 채울 서식: '+E(f.name):'')+'</div>'+(L.length?'<div id="lg-dl" style="max-height:40vh;overflow:auto;margin:8px 0">'+L.map(t=>'<div class="mt">'+E(t)+'</div>').join('')+(r.more?'<div class="mt">그 밖에 '+r.more+'건</div>':'')+'</div>':'<div class="empty">이 달 소방 관련 기록이 아직 없어요. 비어 있는 칸은 서식에서 직접 적어 주세요.</div>')+(G.length?'<div class="mt"><b>설비별</b> '+G.map(g=>E(g.g)+' '+g.n+'건').join(' · ')+'</div>':'')+'<div class="mt"><b>불량·이상</b> '+(B.length?(r.badN||B.length)+'건 — '+B.slice(0,3).map(E).join(' / '):'없음')+'</div>'+(f?'<div class="bt"><button class="g" id="lg-dfill" onclick="lgDraftGo()">확인하고 채우기</button><button class="m" onclick="mClose()">닫기</button></div>':'<div class="mt">업무 수행 기록표 서식(별지 제12호)이 아직 없어요. 공식 서식 채우기에 먼저 올려 주세요.</div><div class="bt"><button class="g" id="lg-dcard" onclick="lgGoCard()">서식 올리러 가기</button><button class="m" onclick="mClose()">닫기</button></div>')+'<div class="mt">자동 초안은 참고용이에요. 내용을 확인한 뒤 채우고, 서명·제출은 직접 해 주세요.</div>'}function lgRun(a,ok,bad){const r=google.script.run.withSuccessHandler(ok).withFailureHandler(bad||(()=>{}));r.appApi.apply(r,[K].concat(a))}function lgP1(){const c=typeof window!=='undefined'&&window.__CDP&&window.__CDP.cl;return c&&typeof c.formList==='function'?c:null}function lgFmLoad(){if(LGFB)return;LGFB=1;let n=0;const done=a=>{LGFM=a||[];if(loaded.chk)drawLg()},go=()=>{const c=lgP1();if(!c&&++n<10){setTimeout(go,300);return}if(c){c.formList().then(r=>{const a=(r&&r.forms)||(r&&r.r&&r.r.forms)||[];done(a.map(f=>({id:f.id,name:f.name||'',basis:f.basis||''})))},()=>done([]));return}lgRun(['lgForms',{}],r=>done(r&&r.forms),()=>done([]))};go()}function lgKick(){if(LGFM===null)lgFmLoad();const pol=(typeof window!=='undefined'&&window.SL_POL)||{},w=lgDraftWin(Date.now());if(!w.ym||pol.draft===false||LGD[w.ym]||LGD['_'+w.ym])return;LGD['_'+w.ym]=1;lgRun(['lgDraft',{ym:w.ym}],r=>{if(r){LGD[w.ym]=r;if(loaded.chk)drawLg()}})}function lgFill(i){const x=LG[i],m=lgFormFor(x,LGFM);if(!m)return;if(m.k==='fire'){lgDraftOpen();return}lgGo(m.f,'','')}function lgDraftOpen(ym){ym=ym||lgDraftWin(Date.now()).ym||lgPrevYm(Date.now());LGD.cur=ym;toast('초안을 만드는 중…',30000);run('appApi',['lgDraft',{ym:ym}],r=>{$('toast').style.display='none';LGD[ym]=r;mOpen(lgDraftHtml(r,lgFireForm(LGFM)))})}function lgDraftGo(){mClose();const f=lgFireForm(LGFM);if(f)lgGo(f,LGD.cur||'','fire')}function lgGo(f,ym,k){if(lgP1()&&f.id){lgCard(f.id,ym);return}if(k==='fire'){toast('서식에 채우는 중…',60000);run('appApi',['datFireOf',{form:f.name,ym:ym||''}],r=>lgShow(f,r));return}toast('공식서류 화면에서 '+f.name+' [작성]을 눌러 주세요',5000);openTeamGo('offi')}function lgShow(f,r){$('toast').style.display='none';r=r||{};const n=Array.isArray(r.used)?r.used.length:(+r.filled||0);mOpen('<h3>'+E(r.title||f.name)+'</h3><div class="mt">'+(r.ym?E(r.ym)+' 기록으로 ':'')+n+'칸을 채웠어요'+(r.need?' · 직접 서명이 필요해요':'')+'</div><div class="bt">'+(r.url?'<a class="btn sm" href="'+E(r.url)+'" target="_blank">열어서 확인</a>':'')+(r.hwpx?'<a class="btn m sm" href="'+E(r.hwpx)+'" target="_blank">한글 파일 받기</a>':'')+(r.pdf?'<a class="btn m sm" href="'+E(r.pdf)+'" target="_blank">PDF</a>':'')+'<button class="m sm" onclick="mClose()">닫기</button></div><div class="mt">자동으로 채운 내용은 참고용이에요. 확인한 뒤 서명·제출해 주세요.</div>')}function lgNav(){try{if(document.getElementById('p-ctl')&&typeof show==='function')show('ctl');else if(typeof tab==='function')tab('set')}catch(e){}}function lgCard(id,ym){lgNav();let n=0,st=0;const step=()=>{if(++n>50){toast('설정의 공식 서식 채우기에서 [채워서 받기]를 눌러 주세요',6000);return}const fc=document.getElementById('cd-form');if(!fc){setTimeout(step,200);return}const it=Array.prototype.find.call(fc.querySelectorAll('.cd-fi'),e=>e.getAttribute('data-id')===String(id));if(!it){if(!st&&typeof fc.__list==='function'){st=1;try{fc.__list()}catch(e){}}setTimeout(step,200);return}const box=it.querySelector('.cd-fx');if(!box||box.getAttribute('data-open')!=='make'){if(st<2){st=2;const b=it.querySelector('button[data-a="make"]');if(b)b.click()}setTimeout(step,200);return}const mi=box.querySelector('input[type=month]');if(!mi){setTimeout(step,200);return}if(ym)mi.value=ym;try{it.scrollIntoView({block:'start',behavior:'smooth'})}catch(e){}toast('값을 확인하고 [채워서 내려받기]를 누르세요',5000)};step()}function lgGoCard(){mClose();if(lgP1()){lgNav();setTimeout(()=>{const f=document.getElementById('cd-form');if(f&&f.scrollIntoView)f.scrollIntoView()},400);return}openTeamGo('offi')}function pfRange(ms){const k=new Date(ms+324e5),mo=k.getUTCMonth(),f=new Date(Date.UTC(k.getUTCFullYear()-2,mo,k.getUTCDate()));if(f.getUTCMonth()!==mo)f.setUTCDate(0);return {from:f.toISOString().slice(0,10),to:k.toISOString().slice(0,10)}}function pfDraw(){const s=document.getElementById('pf-sec'),b=document.getElementById('pf-box');if(!s||!b)return;const pol=(typeof window!=='undefined'&&window.SL_POL)||{};if(pol.bundle===false){s.style.display='none';b.innerHTML='';return}s.style.display='';const r=pfRange(Date.now());b.innerHTML='<div class="it"><div class="tx"><b>내려받은 서류 2년치를 한 번에</b></div><div class="mt">'+E(r.from)+' ~ '+E(r.to)+' 공식 서식·자료함 파일과 목록(법정 기한 완료 이력 포함)을 zip 하나로 받아요. 점검·조사 때 그대로 보여 주면 돼요.</div><div class="bt"><button class="g sm" id="pf-2y" onclick="pfZip()">최근 2년 묶어 받기</button><button class="m sm" onclick="pfPick()">기간 골라 받기</button></div></div>'}async function pfPick(){const r=pfRange(Date.now()),a=await uiP('시작일 (YYYY-MM-DD)',r.from);if(!a)return;const b=await uiP('끝일 (YYYY-MM-DD)',r.to);if(!b)return;pfZip(a.trim(),b.trim())}function pfZip(from,to){const r=pfRange(Date.now());toast('서류를 묶는 중… 파일이 많으면 1~2분 걸려요',120000);run('appApi',['proofZip',{from:from||r.from,to:to||r.to}],x=>{$('toast').style.display='none';if(!x||!x.rows){toast('그 기간에 묶을 서류가 없어요');return}const s=atob(x.b64||''),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([u],{type:'application/zip'}));a.download=x.name||'시설ERP_증빙묶음.zip';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('묶음을 받았어요 · 파일 '+x.n+'개, 목록 '+x.rows+'줄'+(x.skip?' · 못 넣은 파일 '+x.skip+'개는 00_빠진파일.txt 에 적었어요':''),7000)})}
function loadChk(){loadCase();odLoad();if(PM.length)drawPm();if(LG.length)drawLg();run('appApi',['pm',{}],a=>{PM=a;drawPm()});run('appApi',['legal',{}],a=>{LG=a;drawLg()})}
async function pmDone(i){const x=PM[i];if(!(await uiC(x.n+' '+x.w+'\n오늘 했다고 기록할까요?')))return;run('appApi',['pmDone',{row:x.row,nw:x.n+'|'+x.w}],a=>{PM=a;drawPm();drawNow();toast('기록했어요. 업무일지에도 적어두세요')})}
async function lgDone(i){const x=LG[i];if(!(await uiC(x.n+' ('+x.due+')\n완료 처리하고 다음 기한으로 넘길까요?')))return;run('appApi',['legalDone',{row:x.row,due:x.due}],a=>{LG=a;drawLg();drawNow();toast('완료 · 다음 기한으로')})}

let VN=[];const digits=s=>String(s||'').replace(/[^\d]/g,'');
const fmt=s=>{const d=digits(s);return d.length===11?d.replace(/(\d{3})(\d{4})(\d{4})/,'$1-$2-$3'):d.length===10?(d.startsWith('02')?d.replace(/(\d{2})(\d{4})(\d{4})/,'$1-$2-$3'):d.replace(/(\d{3})(\d{3})(\d{4})/,'$1-$2-$3')):d.length===9?d.replace(/(\d{2})(\d{3})(\d{4})/,'$1-$2-$3'):d.length===8?d.replace(/(\d{4})(\d{4})/,'$1-$2'):String(s||'')};
function loadVen(){run('appApi',['vend',{}],a=>{VN=a;drawVen()})}
function drawVen(){const q=$('vq').value.trim();const L=VN.map((x,i)=>[x,i]).filter(([x])=>!q||(x['업체']+x['분야']+x['담당자']+x['메모']).indexOf(q)>=0);
$('ven-list').innerHTML=L.map(([x,i])=>'<div class="it '+(x['긴급']?'r':x.left!=null&&x.left<=30?'y':'')+'"><div class="mt">'+(x['긴급']?'🚨 긴급 · ':'')+E(x['분야']||'분야 없음')+(x['담당자']?' · '+E(x['담당자']):'')+(x.left!=null?' · 계약 '+(x.left<0?'<b style="color:var(--r)">만료 '+(-x.left)+'일 지남</b>':'D-'+x.left):'')+'</div><div class="tx"><b>'+E(x['업체'])+'</b> '+(x['연락처']?E(fmt(x['연락처'])):'<span class="mt">번호 없음</span>')+'</div>'+(x['메모']?'<div class="mt">'+E(x['메모'])+'</div>':'')+'<div class="ph" style="display:flex;flex-wrap:wrap;gap:8px">'+(x['연락처']?'<button class="g" onclick="vCall('+i+',\'연락처\')">📞 전화</button>':'')+(x['연락처2']?'<button class="g" onclick="vCall('+i+',\'연락처2\')">📞 '+E(fmt(x['연락처2']))+'</button>':'')+(x['연락처']?'<button class="m" onclick="vSms('+i+')">💬 문자</button>':'')+'<button class="m" onclick="vEdit('+i+')">✏️ 수정</button></div></div>').join('')||'<div class="empty">'+(q?'검색 결과 없음':'등록된 업체 없음 · + 추가')+'</div>'}
function mOpen(h){$('mbox').innerHTML=h;$('modal').style.display='flex'}function mClose(){$('modal').style.display='none'}
function vCall(i,c){const x=VN[i],n=digits(x[c]);if(n.length<8){toast('번호가 이상해요: '+E(x[c]));return}
mOpen('<div class="mt">전화 걸기 확인</div><div style="font-size:17px;font-weight:700;margin-top:4px">'+E(x['업체'])+'</div><div class="mt">'+E(x['분야'])+(x['담당자']?' · '+E(x['담당자']):'')+'</div><div class="big">'+E(fmt(n))+'</div><div class="mt">번호가 맞는지 확인하고 누르세요.</div><a class="call" href="tel:'+n+'" target="_top" onclick="setTimeout(mClose,500)">📞 이 번호로 전화</a><div class="bt"><button class="m" onclick="mClose()">취소</button></div>')}
function vSms(i){const x=VN[i],n=digits(x['연락처']);mOpen('<div class="mt">문자 보내기 확인</div><div style="font-size:17px;font-weight:700">'+E(x['업체'])+'</div><div class="big">'+E(fmt(n))+'</div><a class="call" href="sms:'+n+'" target="_top" onclick="setTimeout(mClose,500)">💬 문자 앱 열기</a><div class="bt"><button class="m" onclick="mClose()">취소</button></div>')}
const VF=[['업체','업체명 *'],['분야','분야 (소방·승강기·전기대행·소독·보일러·임대인·본사 등)'],['담당자','담당자'],['연락처','연락처'],['연락처2','연락처2 (야간·긴급)'],['계약시작','계약 시작 (YYYY-MM-DD)'],['계약종료','계약 종료 (YYYY-MM-DD)'],['월금액','월 금액'],['메모','메모 (계약 내용·특이사항)']];
function vEdit(i){const x=i>=0?VN[i]:{};mOpen('<b>'+(i>=0?'업체 수정':'업체 추가')+'</b>'+VF.map(([k,l])=>'<label class="f">'+E(l)+'</label><input id="vf-'+k+'" value="'+E(x[k]||'')+'"'+(/연락처/.test(k)?' inputmode="tel"':'')+(/계약/.test(k)?' type="date"':'')+'>').join('')+'<label class="f"><input type="checkbox" id="vf-긴급" style="width:auto" '+(x['긴급']?'checked':'')+'> 긴급 연락처 (맨 위에 고정)</label><div class="bt"><button class="g" onclick="vSave('+i+')">저장</button><button class="m" onclick="mClose()">취소</button></div>'+(i>=0?'<div class="bt"><button class="r sm" onclick="vHide('+i+')">목록에서 빼기</button></div><div class="mt">고친 내용은 업체 변경 이력에 이전 값과 함께 남아요.</div>':''))}
async function vSave(i){const d={};VF.forEach(([k])=>d[k]=$('vf-'+k).value);d['긴급']=$('vf-긴급').checked;
if(i>=0){const x=VN[i];if(digits(x['연락처'])!==digits(d['연락처'])&&x['연락처']&&!(await uiC('번호를 바꿉니다\n'+fmt(x['연락처'])+' → '+fmt(d['연락처'])+'\n맞나요?')))return}
run('appApi',['vendSave',{row:i>=0?VN[i].row:0,old:i>=0?VN[i]['업체']:'',data:d}],a=>{VN=a;drawVen();mClose();toast('저장했어요')})}
async function vHide(i){const x=VN[i];if(!(await uiC(x['업체']+' 을(를) 목록에서 뺄까요? (기록에는 남고 사용 N으로 바뀜)')))return;run('appApi',['vendHide',{row:x.row,old:x['업체']}],a=>{VN=a;drawVen();mClose();toast('목록에서 뺐어요')})}

let MM=[];function drawMemo(a){MM=a;$('mm-list').innerHTML=a.map((x,i)=>'<div class="it"><div class="tx">'+E(x.t)+'</div><div class="bt"><button class="g sm" onclick="mmDone('+i+')">완료</button></div></div>').join('')||'<div class="empty">없음</div>'}
function loadMemo(){run('memoApi',['list','',''],drawMemo)}
function memo(kind){const t=$('mm').value.trim();if(!t){$('mm-msg').textContent='내용을 적어 주세요';$('mm').focus();return}run('memoApi',['add',t,kind],(S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return r=>{K('mm');$('mm-msg').textContent='저장: '+(r.join(' / ')||'없음');loadMemo()}})(['mm'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{})))}
function mmDone(i){run('memoApi',['done',MM[i].key,''],drawMemo)}

function loadCtl(){loadTeam();run('appApi',['ctrl',{}],drawCtl)}
function drawCtl(c){$('cfg').innerHTML=c.cfg.map((x,i)=>'<div class="it"><div class="sw"><b>'+E(String(x.key).replace(/_/g,' '))+'</b><input id="cf'+i+'" value="'+E(x.val)+'" style="width:45%"></div><div class="mt">'+E(x.desc)+'</div><div class="bt"><button class="sm" onclick="setCfg(\''+EJ(x.key)+'\',\'cf'+i+'\')">저장</button></div></div>').join('');
$('mods').innerHTML=c.mods.map(x=>'<div class="it '+(x.on?'g':'')+'"><div class="sw"><b>'+E(x.name)+'</b><input type="checkbox" '+(x.on?'checked':'')+' onchange="setMod(\''+EJ(x.name)+'\',this.checked)"></div><div class="mt">'+E(x.desc)+'</div></div>').join('');
$('links').innerHTML=c.links?'<a href="'+E(c.links.panel)+'">현장 설정</a><br><a href="'+E(c.links.db)+'">업무일지 DB</a><br><a href="'+E(c.links.folder)+'">출력 폴더</a>':'<div class="mt">이 화면에서는 따로 열 폴더가 없어요. 일지·자료함·설정 메뉴에서 바로 봐요.</div>';
drawPc(c)}
function setMod(n,on){run('appApi',['setMod',{name:n,on:on}],c=>{drawCtl(c);toast(n+' '+(on?'켬':'끔'))})}
function setCfg(key,id){run('appApi',['setCfg',{key:key,val:$(id).value}],c=>{drawCtl(c);toast(key+' 저장')})}
async function switchSite2(){const n=(await uiP('새 현장(회사) 이름을 입력하세요\n예) OO오피스텔'));if(!n||!n.trim())return;const n2=(await uiP('확인을 위해 새 현장 이름을 한 번 더 입력하세요'));if(n2===null)return;
if(!(await uiC('지금 현장 자료를 이전 현장으로 보관하고 "'+n.trim()+'"(으)로 새로 시작합니다.\n- 지금 설정·미결·정비·법정기한은 새 현장에서 비어 있게 됩니다\n- 이전 자료는 지우지 않고 이름만 바꿔 드라이브에 남깁니다\n- 앞으로의 자동 일정은 캘린더에서 지워집니다\n진행할까요?')))return;
if(!(await uiC('마지막 확인: 되돌리기 어렵습니다. 정말 현장을 바꿀까요?')))return;
toast('현장 바꾸는 중… (1~2분)',120000);run('appApi',['switchSite',{name:n,again:n2}],u=>{toast('완료. 새 주소로 이동해요',4000);setTimeout(()=>window.open(u,'_top'),1500)})}
async function retire(){const w=(await uiP('퇴사 정리: 수신을 끄고 자동 실행을 모두 멈춥니다(자료는 남음).\n진행하려면 "퇴사" 두 글자를 입력하세요'));if(w!=='퇴사')return;if(!(await uiC('정말 자동화를 멈출까요?')))return;run('appApi',['retire',{word:w}],()=>toast('퇴사 정리 완료. 메일을 확인하세요',8000))}
function morning(){run('appApi',['morning',{}],()=>toast('아침 메일 보냈어요'))}
function brief(){run('appApi',['brief',{}],t=>{$('brief').textContent=t;$('brief').classList.remove('hide')})}

function unitSearch(){const h=$('uq').value.replace(/[^0-9]/g,'');if(h.length<3){toast('호실 번호 3~4자리를 넣으세요');return}toast('찾는 중…',20000);run('appApi',['unit',{ho:h}],drawUnit)}
function drawUnit(u){$('toast').style.display='none';if(!u||!u.cats||!u.items){toast('호실 기록을 불러오지 못했어요. 잠시 뒤 다시 해 주세요');return}const c=Object.keys(u.cats).sort((a,b)=>u.cats[b]-u.cats[a]).map(k=>'<span class="tag">'+E(k)+' '+u.cats[k]+'</span>').join('');
mOpen('<b style="font-size:17px">'+E(u.ho)+'호</b> <span class="mt">기록 '+u.total+'건'+(u.total>u.items.length?' (최근 '+u.items.length+'건 표시)':'')+'</span>'+(u.watch.length?'<div class="it r"><b>⚠ 주의세대</b><div class="tx">'+u.watch.map(E).join('<br>')+'</div></div>':'')+'<div style="margin:6px 0">'+c+'</div>'+(u.items.map(x=>'<div class="it '+(/진행|열림/.test(x.s)?'y':'')+'"><div class="mt">'+E(x.d)+' · '+E(x.src)+(x.c?' · '+E(x.c):'')+(x.s?' · '+E(x.s):'')+'</div><div class="tx">'+E(x.t)+'</div>'+(x.a?'<div class="mt">'+E(x.a)+'</div>':'')+'</div>').join('')||'<div class="empty">기록 없음</div>')+'<div class="bt"><button class="m" onclick="mClose()">닫기</button></div>')}
function shrink(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,2000/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.85).split(',')[1])};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(f)})}
function photoUp(el){const f=el.files[0];if(!f)return;toast('글자 읽는 중… (10~20초)',60000);shrink(f).then(b=>{const n=new Date(Date.now()+9*36e5).toISOString().slice(0,16).replace(/[-:T]/g,'')+'_사진.jpg';
run('appApi',['photo',{name:n,b64:b}],r=>{el.value='';if(!r.lines.length){toast('글자를 못 읽었어요. 밝은 곳에서 가까이 찍어 보세요 (사진은 저장됨)',6000);return}
$('mm').value=($('mm').value?$('mm').value+'\n':'')+r.lines.join('\n');$('mm-msg').innerHTML='📷 사진 저장됨 · 읽은 글자를 확인하고 틀린 곳은 고친 뒤 메모/지시를 누르세요. 필요 없는 줄은 지우세요. <a href="'+E(r.url)+'">사진 보기</a>';toast('읽었어요 '+r.lines.length+'줄 — 고친 뒤 저장',5000)})}).catch(()=>{el.value='';toast('사진을 열 수 없어요')})}
let CS=[];const CF=[['분야','분야 (기계·전기·소방·관리 등)'],['설비·장소','설비·장소 (예: 급수펌프, 욕실 천장)'],['증상','증상 * (무엇이 어떻게)'],['원인','원인'],['조치','조치 * (어떻게 고쳤나)'],['부품·비용','부품·비용'],['주의·팁','주의·팁 (다음엔 이렇게)']];
function loadCase(){run('appApi',['case',{q:$('csq').value}],drawCase)}
function drawCase(r){CS=r.items;$('case-list').innerHTML='<div class="mt">전체 '+r.n+'건 · '+(r.url?'<a href="'+E(r.url)+'">기록 열기</a> · ':'')+'호실·전화·차량번호는 자동으로 가려 저장</div>'+(r.items.map(x=>'<div class="it g"><div class="mt">'+E(x['날짜'])+(x['분야']?' · '+E(x['분야']):'')+(x['설비·장소']?' · '+E(x['설비·장소']):'')+'</div><div class="tx"><b>'+E(x['증상'])+'</b></div>'+(x['원인']?'<div class="mt">원인: '+E(x['원인'])+'</div>':'')+'<div class="mt">조치: '+E(x['조치'])+'</div>'+(x['주의·팁']?'<div class="nt">💡 '+E(x['주의·팁'])+'</div>':'')+'</div>').join('')||'<div class="empty">아직 없음 — 고장·민원을 해결하면 남겨 두세요. 쌓이면 나만의 해결 사례집이 돼요</div>')+(typeof caseBaseH==='function'?caseBaseH(r):'')}
function caseBaseH(r){const B=(r&&Array.isArray(r.base))?r.base:[];window._CB=B;if(!B.length)return r&&r.baseN?'<div class="bt" style="margin-top:8px"><button class="m sm" onclick="caseBaseAll()">기본 사례 '+E(r.baseN)+'개 보기</button></div>':'';return '<h2 style="margin-top:14px">기본 사례 <small>'+B.length+'건 · 일반 참고</small></h2><div class="mt">'+E(r.baseHead||'')+'</div>'+B.map((x,i)=>'<div class="it"><div class="mt">기본 사례 · '+E(x['분야'])+' · '+E(x['설비·장소'])+'</div><div class="tx"><b>'+E(x['증상'])+'</b></div><div class="mt">원인: '+E(x['원인'])+'</div><div class="mt">조치: '+E(x['조치'])+'</div>'+(x['주의·팁']?'<div class="nt">💡 '+E(x['주의·팁'])+'</div>':'')+(x['출처']?'<div class="mt">출처: '+E(x['출처'])+'</div>':'')+(x['안전']&&r.baseSafe?'<div class="nt">⚠️ '+E(r.baseSafe)+'</div>':'')+'<div class="bt"><button class="m sm" onclick="caseBaseUse('+i+')">내 사례로 남기기</button></div></div>').join('')}
function caseBaseAll(){const q=document.getElementById('csq');if(q)q.value='';run('appApi',['case',{q:'',base:1}],drawCase)}
function caseBaseUse(i){const x=(window._CB||[])[i];if(!x)return;window._csrc='기본 사례';caseOpen({'분야':x['분야'],'설비·장소':x['설비·장소'],'증상':x['증상'],'원인':x['원인'],'조치':x['조치'],'주의·팁':x['주의·팁']})}
function caseOpen(x){mOpen('<b>사례 남기기</b><div class="mt">증상 → 원인 → 조치. 짧게 적어도 돼요.</div>'+CF.map(([k,l])=>'<label class="f">'+E(l)+'</label>'+(/증상|원인|조치|주의/.test(k)?'<textarea id="cf-'+k+'" style="height:64px">'+E(x[k]||'')+'</textarea>':'<input id="cf-'+k+'" value="'+E(x[k]||'')+'">')).join('')+'<div class="bt"><button class="g" onclick="caseSave()">저장</button><button class="m" onclick="mClose()">취소</button></div>')}
function caseSave(){const d={};CF.forEach(([k])=>d[k]=$('cf-'+k).value);d['출처']=window._csrc||'폰 앱';run('appApi',['caseSave',d],r=>{mClose();window._csrc='';if($('case-list'))drawCase(r);toast('사례를 저장했어요')})}
function pc(){const x=window._lx;if(!x)return;window._csrc='업무일지 '+x.d;show('chk');caseOpen({'증상':x.t,'조치':x.a||'','분야':x.c||''})}
function health(){toast('점검 중…',20000);run('appApi',['health',{}],t=>{$('toast').style.display='none';$('brief').textContent=t;$('brief').classList.remove('hide')})}
async function uploadOpen(){if(!(await uiC('회사 PC 업무일지를 다시 받을까요?\n(현장을 바꾼 뒤라면 이전 회사 PC의 자동 업로드는 꺼 두었는지 확인)')))return;run('appApi',['uploadOpen',{}],()=>{toast('업로드 받기 시작');loadCtl()})}
function switchSite(){toast('바뀔 내용 확인 중… (아직 아무것도 안 바뀜)',30000);run('appApi',['switchPreview',{}],L=>{$('toast').style.display='none';mOpen('<b>현장 바꾸기 — 미리보기</b><div class="mt">아직 아무것도 바뀌지 않았어요. 계속하면 아래처럼 바뀝니다.</div>'+L.map(s=>'<div class="it">'+E(s)+'</div>').join('')+'<div class="bt"><button class="r" onclick="mClose();switchSite2()">계속 (새 현장 이름 입력)</button><button class="m" onclick="mClose()">취소</button></div>')})}

function drawPc(c){const p=c.pc||{};$('pc-st').innerHTML=(p.hold?'<span class="dd r">● 끊김</span> · '+(p.manual?'직접 끊어 둠 (업로드만 막힘, 나머지는 그대로)':'현장 바꾼 뒤 대기 중 — 새 회사 PC 세팅 후 다시 받기'):'<span class="dd" style="color:var(--g)">● 연결됨</span>')+'<br>마지막 업로드: '+E(p.last||'없음')+'<br>폰에서 한 일 → 업로드 때 PC 시스템파일 > 받은일지 폴더로 내려가요. 업무일지에 직접 적기: 아래 설정 일지_직접적기=Y';
$('pc-bt').innerHTML=p.hold?'<button class="g" onclick="uploadOpen()">다시 받기 (연결)</button>':'<button class="m" onclick="pcCut()">현장 연결 끊기 (업로드만 멈춤)</button>'}
async function pcCut(){if(!(await uiC('회사 PC에서 오는 업무일지를 더 받지 않을까요?\n- 업로드만 막히고 자료·알림·앱은 그대로예요\n- 언제든 다시 받기로 연결할 수 있어요')))return;run('appApi',['pcCut',{}],c=>{drawCtl(c);toast('현장 연결을 끊었어요')})}
function stamp(){$('sync').textContent='· '+new Date().toTimeString().slice(0,5)+' 갱신'}
function refresh(){const cur=(document.querySelector('section:not(.hide)')||{id:'p-home'}).id.slice(2);Object.keys(loaded).forEach(k=>delete loaded[k]);loadHome();if(cur!=='home'){loaded[cur]=1;const f={cal:loadCal,chk:loadChk,memo:loadMemo,ctl:loadCtl,ven:loadVen,tool:loadTool}[cur];f&&f()}stamp();toast('새로고침',1200)}
stamp();

let CW=[];function cwHome(a){CW=a||[];const open=CW.filter(x=>x.st!=='완료'&&x.st!=='취소');$('h-cwc').textContent=open.length?'미처리 '+open.length+'건':'같은 현장 공유';
$('h-cw').innerHTML=open.map(x=>{const i=CW.indexOf(x);return '<div class="it '+(x.st==='처리중'?'y':'')+'"><div class="mt">#'+E(x.no)+' · '+E(String(x.at).slice(5))+' · 접수 '+E(x.by)+' · <b>'+E(x.st)+'</b></div><div class="tx">'+(x.ho?'<b>'+E(x.ho)+'호</b> ':'')+E(x.t)+'</div>'+(x.tel?'<div class="mt">☎ '+(String(x.tel).indexOf('*')>=0?E(x.tel)+' (가려 저장된 번호)':'<a href="tel:'+E(String(x.tel).replace(/[^0-9]/g,''))+'">'+E(x.tel)+'</a>')+'</div>':'')+(x.log?'<details><summary>처리 기록 '+x.log.split('\n').length+'개 · 마지막: '+E(x.log.split('\n').pop().slice(0,30))+'</summary><div class="mt" style="white-space:pre-wrap">'+E(x.log)+'</div></details>':'')+'<div class="bt"><button class="m sm" onclick="cwLogOpen('+i+')">처리 기록</button></div></div>'}).join('')||'<div class="empty">진행 중인 공용 민원 없음 · 💬 업무 메모 → 👥 팀에서 동료를 추가하면 같이 올리고 처리해요</div>'}
function cwLogOpen(i){const x=CW[i];mOpen('<b>#'+E(x.no)+' '+(x.ho?E(x.ho)+'호 ':'')+'</b>'+E(x.t)+'<div class="mt">접수 '+E(x.by)+' · '+E(x.at)+' · 지금 '+E(x.st)+'</div>'+(x.log?'<pre>'+E(x.log)+'</pre>':'')+'<label class="f">한 일</label><input id="cwn" placeholder="예) 현장 확인, 업체 수요일 방문"><div class="bt"><button class="sm" style="background:var(--y)" onclick="cwLog('+i+',\'처리중\')">처리중</button><button class="m sm" onclick="cwLog('+i+',\'보류\')">보류</button><button class="g sm" onclick="cwLog('+i+',\'완료\')">완료</button></div>'+(x.st==='취소'?'<div class="bt"><button class="m sm" onclick="cwLog('+i+',\'접수\')">취소 되돌리기</button></div>':'<div class="bt"><button class="m sm" onclick="cwLog('+i+',\'취소\')">잘못 적은 민원 — 취소로 닫기</button></div>')+'<div class="mt">상태는 그대로 두고 기록만 남기려면 내용 적고 지금 상태 버튼 · 취소는 지우지 않고 기록에 남아요</div>')}
async function cwLog(i,st){const x=CW[i],note=$('cwn').value;if(st==='완료'&&!(await uiC('#'+x.no+' 완료로 바꿀까요?')))return;if(st==='취소'&&!(await uiC('#'+x.no+' 민원을 취소로 닫을까요? 지우지 않고 기록에 남아요')))return;run('appApi',['cwLog',{no:x.no,st:st,note:note}],r=>{mClose();cwHome(r.cw);if(st==='완료'){window._lx={d:String(x.at).slice(5,10),t:(x.ho?x.ho+'호 ':'')+x.t,a:note,c:''};toast('완료했어요<button onclick="pc()">사례로</button>',8000)}else toast('기록했어요')})}
function loadTeam(){run('appApi',['team',{}],drawTeam)}
function drawTeam(t){window._tu=t.url;$('team-box').innerHTML='<div class="mt" style="margin:6px 0">팀원 '+t.n+'명'+(t.admins&&t.admins.length?' · 관리자: '+t.admins.map(E).join(', '):'')+'</div><div class="bt"><button onclick="openTeam()">💬 업무 메모 열기</button></div><div class="mt">팀원 추가·관리자 지정·내보내기는 업무 메모 → 👥 팀 탭에서 해요.</div>'}
function openTeam(){if(window._tu){window.open(window._tu,'_top');return}run('appApi',['team',{}],t=>{window._tu=t.url;if(t.url)window.open(t.url,'_top')})}
async function teamShare(){const u=window._tu;try{if(navigator.share){navigator.share({title:'현장 공용 페이지',text:'민원·공용일정 같이 써요',url:u}).catch(async ()=>(await uiP('이 링크를 복사해서 보내세요',u)));return}}catch(e){}(await uiP('이 링크를 복사해서 보내세요',u))}
function teamInv(){const em=$('tm-em').value.trim();if(!em)return;run('appApi',['teamInvite',{email:em}],t=>{drawTeam(t);toast('초대했어요 (초대 메일이 가요)')})}
async function teamUninv(em){if(!(await uiC(em+' 을(를) 공용 캘린더에서 뺄까요?')))return;run('appApi',['teamUninvite',{email:em}],t=>{drawTeam(t);toast('뺐어요')})}
async function teamRenew(){if(!(await uiC('공용 링크를 새로 만들까요?\n예전 링크는 바로 안 열려요. 남은 사람들에게 새 링크를 다시 보내야 해요.')))return;run('appApi',['teamRenew',{}],t=>{drawTeam(t);toast('새 링크를 만들었어요. 다시 보내 주세요',5000)})}
function odLoad(){$('od-f').value=T.slice(0,8)+'01';$('od-t').value=T;run('appApi',['boardOpts',{}],o=>{$('od-p').innerHTML='<option value="">공사명 전체</option>'+o.p.map(x=>'<option>'+E(x)+'</option>').join('');$('od-k').innerHTML='<option value="">공종 전체</option>'+o.k.map(x=>'<option>'+E(x)+'</option>').join('');if(!$('od-to').value)$('od-to').value=o.rcpt.join(', ');$('od-r').textContent='보드판 사진 '+o.n+'장 · 사진은 💬 업무 메모의 📋 버튼으로 찍어요'})}
async function odMake(){const to=$('od-to').value.trim();if(to&&!(await uiC(to+'\n에게 사진대지 PDF를 메일로 보낼까요?')))return;$('od-r').textContent='만드는 중… (사진이 많으면 1분쯤)';run('appApi',['photoDoc',{from:$('od-f').value,to:$('od-t').value,p:$('od-p').value,k:$('od-k').value,send:to}],r=>{$('od-r').innerHTML='<b>'+E(r.title)+'</b> · '+r.n+'장'+(r.sent&&r.sent.length?' · ✉️ '+r.sent.map(E).join(', ')+' 에게 보냄':'')+'<br><a href="'+E(r.doc)+'">문서 열기(고치기)</a> · <a href="'+E(r.pdf)+'">PDF</a>';toast(r.sent&&r.sent.length?'사진대지 보냈어요':'사진대지 만들었어요')})}
loadHome();
function errvE(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}function errvOk(){try{if(AL_ADMIN)return true;return typeof ME!=='undefined'&&!!ME&&(ME.role==='소유자'||ME.role==='관리자')}catch(e){return false}}function errvDraw(r){const b=document.getElementById('errv-b');if(!b)return;const L=(r&&r.list)||[];if(!L.length){b.innerHTML='<div style="color:#666">지난 '+((r&&r.days)||7)+'일 동안 적힌 오류가 없어요</div>';return}b.innerHTML='<div style="color:#666;font-size:13px;margin-bottom:4px">지난 '+(r.days||7)+'일 · '+L.length+'가지 · 이름·전화·호실은 가려서 보여요</div>'+L.map(function(x){return '<div class="errv-it" style="padding:6px 0;border-top:1px solid #eee"><b>'+errvE(x.w||'기타')+'</b> · '+errvE(x.n)+'번'+(x.dev?' · '+errvE(x.dev):'')+'<div style="font-size:13px;color:#555;word-break:break-all">'+errvE(x.m)+'</div></div>'}).join('')+'<div style="color:#666;font-size:13px;margin-top:6px">고쳐 달라고 하려면 [오류 신고·기능 요청]의 [신고하기]로 알려 주세요</div>'}function errvLoad(){const b=document.getElementById('errv-b');if(!b)return;b.innerHTML='<div style="color:#666">불러오는 중…</div>';alCall('errView',{},function(r){errvDraw(r)},function(){const c=document.getElementById('errv-b');if(c)c.innerHTML='<div style="color:#c33">불러오지 못했어요. 잠시 뒤 다시 눌러 주세요</div>'})}function errvPlace(n){const s=document.getElementById('p-set')||document.getElementById('p-ctl');if(!s||document.getElementById('errv-w')||!errvOk())return false;const rp=document.getElementById('rp-w');if(!rp&&(n||0)<10)return false;const w=document.createElement('div');w.id='errv-w';w.innerHTML='<h2>최근 앱 오류</h2><div style="background:var(--card,#fff);border-radius:16px;padding:12px;margin:8px 0"><div style="color:#666;font-size:13px;margin-bottom:8px">이 현장에서 앱이 적어 둔 오류를 봐요. 소유자·관리자만 보여요.</div><button type="button" id="errv-go" onclick="errvLoad()">불러오기</button><div id="errv-b" style="margin-top:8px"></div></div>';if(rp&&rp.parentNode===s)s.insertBefore(w,rp.nextSibling);else s.appendChild(w);return true}(function(){let n=0;const t=setInterval(function(){n++;let done=false;try{done=errvPlace(n)}catch(e){}if(done||document.getElementById('errv-w')||n>40)clearInterval(t)},1500)})();var TKS={ac:null,seen:{},n:0,t0:''};function tksOn(){try{return localStorage.getItem('sl:tksnd')==='1'}catch(e){return false}}function tksBeep(){try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return false;if(!TKS.ac)TKS.ac=new C();var a=TKS.ac;if(a.state==='suspended'&&a.resume)a.resume();[0,0.22].forEach(function(d){var o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=880;g.gain.value=0.15;o.connect(g);g.connect(a.destination);o.start(a.currentTime+d);o.stop(a.currentTime+d+0.15)});return true}catch(e){return false}}function tksBtn(){var r=document.getElementById('rm-info');if(!r||!r.parentNode)return;var b=document.getElementById('tk-snd');if(!b){b=document.createElement('button');b.id='tk-snd';b.type='button';b.className='m sm';b.style.margin='4px 0';b.onclick=function(){var on=!tksOn();try{localStorage.setItem('sl:tksnd',on?'1':'0')}catch(e){}if(on){tksBeep();toast('이 기기에서 새 글 알림음을 켰어요. 톡 화면을 열어 둔 동안 울려요')}else toast('알림음을 껐어요');tksBtn()};r.parentNode.insertBefore(b,r.nextSibling)}b.textContent=tksOn()?'🔔 새 글 알림음 켜짐 (이 기기 · 누르면 끔)':'🔕 새 글 알림음 켜기 (관리실 PC 용 · 이 기기만)'}function tksSee(a){var room=typeof ROOM!=='undefined'?ROOM:'',me=(typeof ME!=='undefined'&&ME&&ME.name)||'',cur={},prev=TKS.seen[room],n=0;(a||[]).forEach(function(m){if(!m||m.who===me)return;var k=String(m.at)+'|'+m.who+'|'+String(m.t||'').slice(0,40)+'|'+((m.ids||[]).length);cur[k]=1;if(prev&&!prev[k])n++});TKS.seen[room]=cur;return prev?n:0}function tksTitle(){if(!document.hidden&&TKS.n){TKS.n=0;document.title=TKS.t0||document.title.replace(/^[(]새 글 [0-9]+[)] /,'')}}document.addEventListener('visibilitychange',tksTitle);function tksWrap(){if(typeof talkDraw!=='function'||talkDraw.__tks)return false;var o=talkDraw;talkDraw=function(a){var r=o.apply(this,arguments);try{tksBtn();var k=tksSee(a);if(k>0&&tksOn()){tksBeep();if(document.hidden){if(!TKS.n)TKS.t0=document.title;TKS.n+=k;document.title='(새 글 '+TKS.n+') '+TKS.t0}}}catch(e){}return r};talkDraw.__tks=1;return true}(function(){var n=0;tksWrap();var t=setInterval(function(){n++;tksWrap();if(n>40)clearInterval(t)},1500)})();function pmUndo(){const row=window._PMU;if(!row)return;const x=(typeof PM!=='undefined'?PM:[]).find(o=>o.row===row)||{};const go=()=>{window._PMU=0;try{document.getElementById('toast').style.display='none'}catch(e){}run('appApi',['pmDone',{row:row,undo:1}],a=>{PM=a;if(typeof drawPm==='function')drawPm();if(typeof drawNow==='function')drawNow();toast('되돌렸어요. 마지막 실시일이 전 값으로 돌아갔어요')})};if(typeof uiConfirm==='function')uiConfirm({title:'오늘 함을 되돌릴까요?',msg:((x.n||'')+' '+(x.w||'')).trim(),help:'마지막 실시일·다음 예정이 누르기 전 값으로 돌아가요.',ok:'되돌리기'},go);else go()}let IMP=null;function impPlace(){const s=document.getElementById('p-ctl')||document.getElementById('p-set');if(!s)return false;let sv=false;try{sv=typeof window.__svAtLeast==='function'&&!!window.__svAtLeast('20261219e')}catch(e){}if(!sv)return false;if(document.getElementById('imp-w'))return true;const w=document.createElement('div');w.id='imp-w';w.innerHTML='<h2>엑셀·CSV 리포트 가져오기</h2><div style="background:var(--card,#fff);border-radius:16px;padding:12px;margin:8px 0"><div style="color:#666;font-size:13px;margin-bottom:8px">다른 프로그램에서 받은 검침·설비 점검 리포트, 계측기·제어반 기록(엑셀·CSV)을 기록으로 옮겨요. 한 번 맞춘 열은 같은 모양 파일이 오면 그대로 골라 둬요. 열을 맞추고 미리 본 뒤 저장해요. 같은 파일을 두 번 넣어도 겹치지 않아요.</div><button type="button" id="imp-go" onclick="impPick()">파일 고르기</button><input type="file" id="imp-f" accept=".xlsx,.xls,.csv" style="display:none" onchange="impRead(this)"></div>';s.appendChild(w);return true}(function(){let n=0;const t=setInterval(function(){n++;let d=false;try{d=impPlace()}catch(e){}if(d||n>40){clearInterval(t);if(!d){const h=function(){let d2=false;try{d2=impPlace()}catch(e){}if(d2)document.removeEventListener('click',h,true)};document.addEventListener('click',h,true)}}},1500)})();function impPick(){const f=document.getElementById('imp-f');if(f){f.value='';f.click()}}function impRead(el){const f=el&&el.files&&el.files[0];if(!f)return;if(f.size>10*1024*1024){toast('10MB 넘는 파일은 못 받아요');return}const r=new FileReader();r.onload=function(){const s=String(r.result||''),b64=s.slice(s.indexOf(',')+1);IMP={name:f.name,b64:b64};toast('파일을 읽는 중…',30000);run('appApi',['datImpPeek',{name:f.name,b64:b64}],function(x){try{$('toast').style.display='none'}catch(e){}IMP.peek=x;impStep1()})};r.readAsDataURL(f)}function impStep1(){const x=IMP&&IMP.peek;if(!x)return;const T=x.targets;uiForm({title:'어디에 넣을까요?',help:IMP.name+' · '+x.n+'줄 · 열: '+x.head.filter(Boolean).slice(0,8).join(', '),fields:[{k:'t',label:'넣을 기록',type:'chips',options:Object.keys(T).map(function(k){return [k,T[k].name]}),value:x.guess.target}],ok:'다음'},function(v,close){try{if(typeof close==='function')close()}catch(e){}impStep2(v.t||x.guess.target)})}function impStep2(t){const x=IMP.peek,T=x.targets[t];if(!T)return;const cols=[['','없음']].concat(x.head.map(function(h,i){return [String(i),h||('열 '+(i+1))]}));const f=T.f.map(function(a){const g=x.guess.target===t?x.guess.map[a[0]]:null;return {k:'c_'+a[0],label:a[1]+(a[2]?' (꼭 골라 주세요)':''),type:'select',options:cols,value:g==null?'':String(g)}});f.push({k:'def',label:(t==='mr'?'종류 칸이 없을 때 종류':t==='num'?'항목 칸이 없을 때 항목(긴 모양)':'구분 칸이 없을 때 구분'),type:'select',options:T.kinds.map(function(k){return [k,k]}),value:x.guess.target===t&&x.guess.def&&T.kinds.indexOf(x.guess.def)>=0?x.guess.def:T.kinds[0]});uiForm({title:T.name+' · 열 맞추기',help:(x.guess.saved&&x.guess.target===t?'지난번에 맞춘 열 그대로 골라 뒀어요. 바뀐 곳만 고쳐 주세요.':'파일의 열을 기록 칸에 하나씩 맞춰 주세요. 낱말로 미리 골라 뒀어요.')+(t==='mr'?' 날짜 열을 안 고르면 파일 이름의 날짜(없으면 오늘)로 넣어요.':'')+(t==='num'?' 한 줄에 항목 하나면 항목·값 열을, 항목마다 열이 있으면 그 항목 열을 골라요.':''),fields:f,ok:'미리보기'},function(v,close){const map={};T.f.forEach(function(a){map[a[0]]=v['c_'+a[0]]});IMP.q={name:IMP.name,b64:IMP.b64,t:t,map:map,def:{kind:v.def}};try{if(typeof close==='function')close()}catch(e){}toast('미리 보는 중…',30000);run('appApi',['datImpSave',Object.assign({dry:1},IMP.q)],function(r){try{$('toast').style.display='none'}catch(e){}impPrev(r)})})}function impPrev(r){r=r||{};const B=r.bad||[];mOpen('<h3>'+E(r.name||'')+' 미리보기</h3><div class="mt">새로 넣을 줄 '+(r.add||0)+' · 이미 있어서 건너뛸 줄 '+(r.dup||0)+' · 못 넣는 줄 '+(r.nbad||0)+(r.now?' · <b style="color:#b91c1c">즉시 보고 '+r.now+'개</b>(업무일지에 한 줄로 남겨요)':'')+'</div>'+((r.sample||[]).length?'<div style="margin:8px 0">'+r.sample.map(function(s){return '<div class="mt">'+E(s)+'</div>'}).join('')+'</div>':'')+(B.length?'<div class="mt" style="margin-top:6px"><b>못 넣는 줄</b></div>'+B.slice(0,6).map(function(b){return '<div class="mt">'+b.i+'번째 줄: '+E(b.why)+'</div>'}).join(''):'')+'<div class="bt">'+(r.add?'<button class="g" id="imp-save" onclick="impSave()">'+r.add+'줄 저장</button>':'')+'<button class="m" onclick="mClose()">닫기</button></div>')}function impSave(){if(!IMP||!IMP.q)return;toast('저장하는 중…',60000);run('appApi',['datImpSave',Object.assign({dry:0},IMP.q)],function(r){try{$('toast').style.display='none'}catch(e){}mClose();toast((r&&r.add?r.add:0)+'줄을 '+E((r&&r.name)||'기록')+'에 넣었어요'+(r&&r.dup?' · 이미 있던 '+r.dup+'줄은 건너뜀':''),6000);IMP=null})}let ALN=[],AL_GO=0;const AL_ADMIN=1;function alCall(a,p,ok,bad){try{const r=google.script.run.withSuccessHandler(ok||function(){}).withFailureHandler(bad||function(){});if(AL_ADMIN)r.appApi(K,a,p);else r.teamApi(K,a,p)}catch(e){if(bad)bad(e)}}function alDraw(n){ALN=(n&&n.notes)||[];let b=document.getElementById('al-band');if(!ALN.length){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='al-band';b.style.margin='8px 8px 0';const h=document.getElementById('p-home')||document.querySelector('main')||document.body,wx=document.getElementById('wx-c');if(wx&&wx.parentNode&&h.contains(wx))wx.parentNode.insertBefore(b,wx.nextSibling);else h.insertBefore(b,h.firstChild)}b.innerHTML=ALN.map(function(x,i){return '<div class="it g al-it"><div class="tx"><b>'+E(x.t)+'</b></div>'+(x.d||[]).slice(0,8).map(function(l){return '<div class="mt">'+E(l)+'</div>'}).join('')+'<div class="bt">'+(x.more?'<button class="g sm" onclick="alMore('+i+')">자세히</button>':'')+(alPhYm(x)?'<button class="g sm" onclick="alPhGo('+i+')">사진대지 만들기</button>':'')+'<button class="m sm" onclick="alSeen('+i+')">확인</button></div></div>'}).join('')}function cdDocOn(){const C=window.__CDP;return !!(C&&C.cl&&typeof C.cl.doc==='function'&&typeof C.preview==='function')}function cdDocGo(kind,p,old,busy){if(!cdDocOn()){if(old)old();return}const C=window.__CDP;toast(E(busy||'서류를 만들고 있어요…'),60000);let HD=null;try{if(typeof window.__bzHold==='function')HD=window.__bzHold('불러오는 중…')}catch(x){}const HE=function(){try{if(HD)HD()}catch(x){}HD=null};C.cl.doc(kind,p).then(function(r){HE();C.lastDoc=r;return Promise.resolve(C.preview(r)).then(function(){toast(E((r&&r.title)||'서류')+' — 미리보기를 열었어요. [인쇄]나 [PDF 저장]을 눌러 주세요.'+(r&&r.left!=null?' 이번 달 남은 무료 '+r.left+'번.':''),6000)})},function(e){HE();toast(E((e&&(e.msg||e.message))||'서류를 만들지 못했어요. 설정 › 서류 뽑기에서 다시 해 주세요.'),6000)})}function alPhYm(x){if(!x||x.id!=='mon'||!cdDocOn())return null;if(typeof ME!=='undefined'&&ME&&ME.role&&ME.role!=='소유자')return null;if(!(x.d||[]).some(function(l){return String(l).indexOf('월 보드판 사진 ')>0}))return null;const k=String(x.k||'');if(k.length!==7||k.charAt(4)!=='-')return null;let y=+k.slice(0,4),m=+k.slice(5,7)-1;if(!y||m<0||m>11)return null;if(m<1){m=12;y--}const mm=(m<10?'0':'')+m,ld=new Date(y,m,0).getDate();return{from:y+'-'+mm+'-01',to:y+'-'+mm+'-'+ld,m:m}}function alPhGo(i){const q=alPhYm(ALN[i]);if(!q)return;cdDocGo('photo',{from:q.from,to:q.to,p:'',k:'',sig:''},null,q.m+'월 사진대지를 만들고 있어요. 사진이 많으면 1분쯤 걸려요.')}function alSeen(i){const x=ALN[i];if(!x)return;ALN.splice(i,1);alDraw({notes:ALN});alCall('alSeen',{id:x.id,k:x.k},function(n){alDraw(n)})}function alMore(i){const x=ALN[i];if(!x)return;const tk=String(Date.now()),W0='전체 내용을 받는 중…';const h='<div id="al-full-t" style="font-weight:700;font-size:17px">'+E(x.t)+'</div><div class="al-full" id="al-full" data-tk="'+tk+'" style="white-space:pre-wrap;line-height:1.6;margin-top:8px;font-size:14px">'+E((x.d||[]).join(String.fromCharCode(10)))+'</div><div class="mt" id="al-full-st" style="margin-top:6px">'+W0+'</div><div class="bt" style="margin-top:12px"><button class="m" onclick="mClose()">닫기</button></div>';mOpen(h);const cur=function(){const b=document.getElementById('al-full');return b&&b.getAttribute('data-tk')===tk?b:null},say=function(t){const s=cur()&&document.getElementById('al-full-st');if(s&&s.textContent===W0)s.textContent=t};setTimeout(function(){say('전체 내용이 늦어요. 위는 요약이에요. 잠시 뒤 다시 눌러 보세요.')},20000);alCall('alView',{id:x.id},function(v){const b=cur();if(!b)return;if(v&&v.body){b.textContent=v.body;const t=document.getElementById('al-full-t');if(t&&v.t)t.textContent=v.t}say('')},function(){say('전체 내용을 받지 못했어요. 위는 요약이에요. 잠시 뒤 다시 눌러 보세요.')})}function alDay(){return new Date(Date.now()+324e5).toISOString().slice(0,10)}function alNx(){if(typeof ibGo!=='function')return;if(window.__CDP)ibGo();else setTimeout(ibGo,200)}function alGo(){if(AL_GO)return;AL_GO=1;let d='';try{d=localStorage.getItem('al_d')||''}catch(e){}if(d===alDay()){alNx();return}alCall('alRun',{},function(n){try{if(n&&!n.off&&!(n.notes||[]).length)localStorage.setItem('al_d',alDay())}catch(e){}alDraw(n);if(!window.__CDP)alNx()});if(window.__CDP)alNx()}function alHook(){try{if(typeof cuDraw==='function'){const k=cuDraw;cuDraw=function(n){k(n);setTimeout(alGo,300)}}}catch(e){}let d='';try{d=localStorage.getItem('cu_d')||''}catch(e){}if(d===alDay()||typeof cuKick!=='function')setTimeout(alGo,800);setTimeout(alGo,30000)}setTimeout(alHook,1000);
let CUN=[];const CU_ADMIN=1;function cuCall(a,p,ok){try{const r=google.script.run.withSuccessHandler(ok||function(){}).withFailureHandler(function(){});if(CU_ADMIN)r.appApi(K,a,p);else r.teamApi(K,a,p)}catch(e){}}function cuGoOk(g){if(g==='legal')return !!document.getElementById('lg-list');return g==='roster'&&typeof tab==='function'&&!!document.getElementById('rs-t')}function cuDraw(n){CUN=((n&&n.notes)||[]).concat(n&&n.lgs?[n.lgs]:[]);let b=document.getElementById('cu-band');if(!CUN.length){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='cu-band';b.style.margin='8px 8px 0';const h=document.getElementById('p-home')||document.querySelector('main')||document.body,wx=document.getElementById('wx-c');if(wx&&wx.parentNode&&h.contains(wx))wx.parentNode.insertBefore(b,wx.nextSibling);else h.insertBefore(b,h.firstChild)}b.innerHTML=CUN.map(function(x,i){return '<div class="it g cu-it"><div class="tx"><b>'+E(x.t)+'</b></div>'+(x.d||[]).slice(0,6).map(function(l){return '<div class="mt">'+E(l)+'</div>'}).join('')+'<div class="bt">'+(x.go&&cuGoOk(x.go)?'<button class="g sm" onclick="cuGo('+i+')">보기</button>':'')+'<button class="m sm" onclick="cuSeen('+i+')">확인</button></div></div>'}).join('')}function cuSeen(i){const x=CUN[i];if(!x)return;CUN.splice(i,1);cuDraw({notes:CUN});cuCall('cuSeen',{id:x.id,k:x.k},function(n){cuMark(n);cuDraw(n)})}function cuGo(i){const x=CUN[i];if(x&&x.go==='legal'){try{if(typeof show==='function'&&document.getElementById('p-chk'))show('chk')}catch(e){}setTimeout(function(){const e=document.getElementById('lg-list');if(e)e.scrollIntoView()},400);return}if(x&&x.go==='roster'){tab('hr');setTimeout(function(){const e=document.getElementById('rs-t');if(e)e.scrollIntoView()},500)}}function cuDay(){return new Date(Date.now()+324e5).toISOString().slice(0,10)}function cuMark(n){try{if(n&&!(n.notes||[]).length&&!n.lgs&&!(n.late||[]).length)localStorage.setItem('cu_d',cuDay())}catch(e){}}function cuKick(){let d='';try{d=localStorage.getItem('cu_d')||''}catch(e){}const b=!!window.__CDP&&typeof alGo==='function';if(d!==cuDay())cuCall('cuRun',{},function(n){cuMark(n);cuDraw(n)});if(b)alGo()}setTimeout(cuKick,1500);


function ntfRunA(a, p, ok) { google.script.run.withSuccessHandler(ok).withFailureHandler(function (e) { try { toast(String(e && e.message || e), 6000); } catch (x) {} }).appApi(window.K || (window.__B && window.__B.K) || (typeof K !== 'undefined' ? K : ''), a, p); }
var NTF = { r: null, cap: null };
function ntfE(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfE"].apply(t,a)})}
function ntfN(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfN"].apply(t,a)})}
function ntfCss(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfCss"].apply(t,a)})}
function ntfSheet(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfSheet"].apply(t,a)})}
function ntfOpen(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfOpen"].apply(t,a)})}
function ntfEst(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfEst"].apply(t,a)})}
function ntfDraw(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfDraw"].apply(t,a)})}
function ntfMatrix(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfMatrix"].apply(t,a)})}
function ntfRead(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfRead"].apply(t,a)})}
function ntfPick(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfPick"].apply(t,a)})}
function ntfSaveSite(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfSaveSite"].apply(t,a)})}
function ntfSaveMe(){var a=arguments,t=this;return __lz("ntf",function(){return window["ntfSaveMe"].apply(t,a)})}
function ntfTopic() {
  try { var A = window.FacAndroid; if (!A || typeof A.pushTopic !== 'function' || typeof A.pushToken !== 'function') return; var t = A.pushToken(); if (!t) return;
    ntfRunA('pushTopic', { token: t }, function (x) { try { if (x && x.topic) A.pushTopic(x.topic, x.tag, x.mute || ''); } catch (e) {} }); } catch (e) {}
}

var CAP_TIERS = [
  { n: 1, name: '혼자', acct: '내 구글 계정 그대로', note: '' },
  { n: 2, name: '2인', acct: '내 구글 계정 그대로', note: '' },
  { n: 5, name: '부서 5인', acct: '단지 대표 계정 권장', note: '직원이 바뀌어도 자료·구독이 현장에 남아요' },
  { n: 10, name: '부서 10인', acct: '단지 대표 계정 권장', note: '' },
  { n: 20, name: '부서 20인', acct: '단지 대표 계정 권장', note: '' },
  { n: 50, name: '단지 50인', acct: '단지 대표 계정 · 메일을 많이 쓰면 워크스페이스', note: '비상 발령 메일 한 번이 하루 메일 한도의 절반쯤' },
  { n: 100, name: '단지 100인', acct: '단지 대표 계정 + 워크스페이스 필요', note: '비상 발령 메일 한 번이 일반 계정 하루 한도(100명)를 다 써요' }
];
var CAP_SIM = { 2: { conc: 1, prop: 1150, url: 12, mail: 1 }, 5: { conc: 2, prop: 1525, url: 120, mail: 4 }, 10: { conc: 3, prop: 1910, url: 60, mail: 9 }, 20: { conc: 4, prop: 2860, url: 120, mail: 19 }, 50: { conc: 5, prop: 5710, url: 300, mail: 49 }, 100: { conc: 8, prop: 10460, url: 600, mail: 99 } };

