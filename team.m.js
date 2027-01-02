var __LZU={"plans":"team.m.lz-plans.js?v=6ccd881911","meet":"team.m.lz-meet.js?v=de178985a9","pay":"team.m.lz-pay.js?v=35f2a8f6a5","card":"team.m.lz-card.js?v=e449d7fd08","who":"team.m.lz-who.js?v=c04cdf95ca","guide":"team.m.lz-guide.js?v=2c0e780da3","lv":"team.m.lz-lv.js?v=298c0ae2fb","ntf":"team.m.lz-ntf.js?v=a9e81241f2","ai":"team.m.lz-ai.js?v=e9ddc54a59","share":"team.m.lz-share.js?v=288eb2fd0a","mcal":"team.m.lz-mcal.js?v=16408f1140","tel":"team.m.lz-tel.js?v=bd9274cc2f"},__LZS={};function __lzDone(n){var s=__LZS[n];if(!s)s=__LZS[n]={q:[]};s.ok=1;var q=s.q;s.q=[];if(s.t)clearTimeout(s.t);q.forEach(function(f){try{f()}catch(e){console.error(e)}})}
function __lz(n,cb){var s=__LZS[n]||(__LZS[n]={q:[]});if(s.ok)return cb();s.q.push(cb);if(s.el)return;var e=document.createElement("script");e.src=__LZU[n];e.async=true;s.el=e;s.t=setTimeout(function(){s.shown=1;try{toast("불러오는 중이에요",8000)}catch(x){}},300);e.onerror=function(){s.el=null;clearTimeout(s.t);s.q=[];try{toast("화면을 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요",6000)}catch(x){}};document.head.appendChild(e)}
const UI=__B.UI;const DESK=!!__B.DESK;const GO=(__B.GO||'');const OWN=(__B.OWN||'');document.addEventListener('DOMContentLoaded',()=>{try{Object.keys(UI.labels).forEach(k=>{const a=document.getElementById('t-'+k);if(a)a.textContent=UI.labels[k]});UI.hide.forEach(k=>{const a=document.getElementById('t-'+k);if(a)a.style.display='none'})}catch(e){}});
const ADS=__B.ADS;document.addEventListener('DOMContentLoaded',()=>{if(window.FacAndroid){try{FacAndroid.setAds(!!(ADS&&ADS.on))}catch(e){}return}if(!ADS||!ADS.on)return;const ab=document.createElement('a');ab.id='adbar';ab.target='_blank';ab.innerHTML='<small>광고</small><span></span>';ab.lastChild.textContent=ADS.text;if(ADS.url)ab.href=ADS.url;document.body.appendChild(ab);ab.style.display='flex';document.body.classList.add('ads')});
const K=__B.K;const ME=__B.ME;const SITE=__B.SITE;const $=id=>document.getElementById(id);const E=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');function EJ(s){return E(s).replace(/'/g,'’').replace(/\\/g,'＼')};
const T=new Date(Date.now()+9*36e5).toISOString().slice(0,10);$('d').value=T;$('me').textContent=ME.name+' · '+ME.role;
const ADMIN=ME.role==='소유자'||ME.role==='관리자';if(ADMIN)$('t-mem').classList.remove('hide');if(ME.role!=='소유자')$('opt-admin').remove();
function toast(h,ms){const t=$('toast');t.innerHTML=h;t.style.display='block';clearTimeout(window._t);window._t=setTimeout(()=>t.style.display='none',ms||2500)}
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
function run(a,p,ok){const fz=window.__fsIn;window.__fsIn=null;google.script.run.withSuccessHandler(ok).withFailureHandler(e=>{if(fz&&fsBack(fz,e))return;toast(E(e.message),6000)}).teamApi(K,a,p)}
function fsBack(fz,e){try{const o=Object.assign({},fz.o,{fields:fz.o.fields.map(f=>Object.assign({},f,{v:fz.r[f.k]}))});fsh(o,fz.cb);toast(E(e&&e.message||'')+' 적은 글은 그대로 두었어요. [저장]을 다시 눌러 주세요',8000);return true}catch(x){return false}}
let CUR='talk';const LD={};
function tab(t){CUR=t;['home','talk','cw','cal','hr','files','guide','stock','offi','eq','wp','em','st','mt','help','set','hq','hqd','chart','mem'].forEach(x=>{$('p-'+x).classList.toggle('hide',x!==t);$('t-'+x).classList.toggle('on',x===t)});$('comp').classList.toggle('hide',t!=='talk');$('pc').classList.toggle('hide',t!=='talk'||!PICS.length);
if(!LD[t]){LD[t]=1;({home:homeLoad,talk:talkLoad,cw:cwLoad,cal:load,hr:hrLoad,files:fdLoad,guide:gdLoad,stock:bkLoad,offi:ofLoad,eq:eqLoad,wp:wpLoad,em:emLoad,st:stLoad,mt:mtLoad,help:hpLoad,set:setLoad,hq:hqLoad,hqd:hqdLoad,chart:chLoad,mem:memLoad})[t]()}}

let PICS=[],TK=[];
function shrink(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1600/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.8).split(',')[1])};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(f)})}
function pickPics(el){const fs=[...el.files].slice(0,6);el.value='';Promise.all(fs.map(shrink)).then(a=>{PICS=a;$('pc').textContent='📷 사진 '+a.length+'장 함께 보냄 (취소: 탭)';$('pc').onclick=()=>{PICS=[];$('pc').classList.add('hide')};$('pc').classList.toggle('hide',!a.length)}).catch(()=>toast('사진을 열 수 없어요'))}
function talkDraw(a){a.forEach(m=>{m.ph=m.ids.filter(x=>x.indexOf('f:')!==0);m.fl=m.ids.filter(x=>x.indexOf('f:')===0).map(x=>{const p=x.split(':');return{id:p[1],name:p.slice(2).join(':')||'파일'}})});TK=a;let h='',last='';a.forEach((m,i)=>{const d=String(m.at).slice(0,10);if(d!==last){last=d;h+='<div class="day">'+(d===T?'오늘':E(d.slice(5)))+'</div>'}
const mine=m.who===ME.name;h+='<div class="msg'+(mine?' me':'')+'">'+(mine?'':'<div class="who">'+E(m.who)+'</div>')+'<div class="bub">'+(m.t?E(m.t):'')+(m.ph.length?'<div class="pics" id="pk'+i+'"><button class="m sm" onclick="pics('+i+')">'+(window.uiIcon?uiIcon('사진',16)+' ':'')+'사진 '+m.ph.length+'장 보기</button></div>':'')+m.fl.map(f=>'<div><button class="m sm" style="margin-top:4px" onclick="fileGet(\''+EJ(f.id)+'\')">'+(window.uiIcon?uiIcon('파일',16)+' ':'')+E(f.name)+'</button></div>').join('')+(m.to?'<div class="mt">받는 사람 '+E(m.to)+'</div>':'')+'</div><div class="mt" style="margin:2px 4px 0">'+E(String(m.at).slice(11))+'</div>'+(m.res?'<div class="res">'+E(m.res)+'</div>':'')+'</div>'});
$('talk-list').innerHTML=h||'<div class="empty">첫 글을 올려 보세요</div>';window.scrollTo(0,document.body.scrollHeight)}
function pics(i){const m=TK[i],box=$('pk'+i);box.innerHTML='<span class="mt">불러오는 중…</span>';let n=0;m.ph.forEach((id,j)=>run('talkImg',{id:id},src=>{if(!n++)box.innerHTML='';const im=document.createElement('img');im.src=src;im.onclick=()=>window.open(src,'_blank');box.appendChild(im)}))}
let ROOM='',RMS=[],FILES=[],RTO='';
function rmLoad(){run('talkRooms',{},a=>{RMS=a;if(!ROOM||!a.some(r=>r.name===ROOM))ROOM=a[0].name;rmDraw()})}
function rmCan(){try{if(typeof HR!=='undefined'&&HR&&HR.me)return !!(HR.me.all||(HR.me.areas||[]).indexOf('조직')>=0);const t=window.__CDP&&window.__CDP.bk&&window.__CDP.bk.team&&window.__CDP.bk.team();return !!(t&&(t.role==='소유자'||t.role==='관리자'))}catch(e){return false}}
function rmNew(){if(typeof HR!=='undefined'&&HR&&HR.rooms)return roomEdit(-1);toast('방 정보를 받는 중…');run('hrMe',{},h=>{hrDraw(h);roomEdit(-1)})}
function rmDraw(){$('rooms').innerHTML=RMS.map(r=>'<span class="chip2'+(r.name===ROOM?' on':'')+'" style="font-size:12.5px;padding:5px 10px" onclick="rmGo(\''+EJ(r.name).replace(/'/g,'')+'\')">'+(r.report?'📨 보고':(r.write==='책임자'?'📢 ':'')+E(r.name))+'</span>').join('')+(rmCan()?'<span class="chip2" id="rm-new" style="font-size:12.5px;padding:5px 10px" onclick="rmNew()">+ 방 만들기</span>':'');const r=RMS.find(x=>x.name===ROOM)||{};
$('rm-info').innerHTML=r.report?'📨 보고 → <b>'+E((RTO&&window._rtoL)||(r.to||[]).join(', ')||'받을 곳 없음')+'</b> '+((r.cand||[]).length>1?'<a href="#" onclick="rmTo();return false">바꾸기</a>':'')+' · 보낸 사람·받는 사람·책임자만 봐요':(r.write==='책임자'?'📢 공지방':'')+(r.auto===false?' · 자동정리 꺼짐':'')+(r.n?' · '+r.n+'명':'');
$('comp').classList.toggle('hide',CUR!=='talk'||r.canWrite===false);if(r.canWrite===false)$('rm-info').innerHTML+=' — 책임자·담당만 글을 써요';RMS.length>1||($('rooms').style.display='none');talkLoad()}
function rmGo(n){ROOM=n;RTO='';if(!RMS.length)rmLoad();else rmDraw()}
async function rmTo(){const r=RMS.find(x=>x.report);const n=(await uiP('보고 받을 곳 (번호):\n'+r.cand.map((c,i)=>(i+1)+') '+c).join('\n'),'1'));if(n===null)return;const i=+n-1;if(!(i>=0&&i<r.cand.length)){toast('번호로 골라 주세요');return}RTO=r.candIds[i];window._rtoL=r.cand[i];rmDraw()}
function pickFiles(el){const fs=[...el.files].slice(0,3);el.value='';if(fs.some(f=>f.size>10e6)){toast('파일은 10MB까지');return}Promise.all(fs.map(f=>new Promise(res=>{const rd=new FileReader();rd.onload=()=>res({name:f.name,mime:f.type,b64:String(rd.result).split(',')[1]});rd.readAsDataURL(f)}))).then(a=>{FILES=a;$('pc').textContent='📎 '+a.map(x=>x.name).join(', ')+' 함께 보냄 (취소: 탭)';$('pc').onclick=()=>{FILES=[];$('pc').classList.add('hide')};$('pc').classList.remove('hide')})}
function fileGet(id){toast('받는 중…',30000);run('talkFile',{id:id},f=>{$('toast').style.display='none';const b=atob(f.b64),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const url=URL.createObjectURL(new Blob([u],{type:f.mime||'application/octet-stream'})),a=document.createElement('a');a.href=url;a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},3000)})}
function talkLoad(){if(!ROOM){rmLoad();return}run('talk',{ch:ROOM},r=>talkDraw(r.talk))}
function talkSend(){const t=$('tx').value.trim();if(!t&&!PICS.length&&!FILES.length)return;const b=document.querySelector('.comp button:last-child');b.disabled=true;toast('보내는 중…',30000);
google.script.run.withSuccessHandler((S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return r=>{b.disabled=false;K('tx');PICS=[];FILES=[];BOARD=null;$('pc').classList.add('hide');talkDraw(r.talk);const last=r.talk[r.talk.length-1];if(r&&r.photoSkip)toast('사진은 지금 저장할 수 없어요. 글은 저장됐어요. (팀 파일이 거의 찼어요 · 관리자에게 알려 주세요)',9000);else toast(last&&last.res?'보냈어요. '+E(last.res):'보냈어요',4000);LD.cw=0}})(['tx'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{}))).withFailureHandler(e=>{b.disabled=false;toast(E(e.message),6000)}).teamApi(K,'talkPost',{text:t,photos:PICS,board:BOARD,files:FILES,ch:ROOM,to:RTO})}
$('tx').addEventListener('input',function(){this.style.height='42px';this.style.height=Math.min(120,this.scrollHeight)+'px'});

const WD='일월화수목금토';let L=[],C=[],M=[];
function draw(r){L=r.items;let last='',h='';L.forEach((x,i)=>{if(x.d<T)return;if(x.d!==last){last=x.d;h+='<h2>'+(x.d===T?'오늘 ':'')+E(x.d.slice(5))+' ('+WD[new Date(x.d+'T00:00:00').getDay()]+')</h2>'}
h+='<div class="it"><div class="sp"><div><div class="mt">'+(x.tm||'종일')+(x.who?' · '+E(x.who):'')+'</div><div>'+E(x.t)+'</div>'+(x.memo?'<div class="mt">'+E(x.memo)+'</div>':'')+'</div><button class="r sm" onclick="del('+i+')">삭제</button></div></div>'});
$('list').innerHTML=h||'<div class="empty">앞으로 5주 안 공용 일정 없음</div>'}
function load(){run('list',{},draw)}
function add(){run('add',{date:$('d').value,time:$('tm').value,title:$('x').value,memo:$('memo').value},(S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return r=>{K('x');K('memo');K('tm');draw(r);toast('추가했어요')}})(['x','memo','tm'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{})))}
async function del(i){const x=L[i];if(!(await uiC(x.d+' '+(x.tm||'종일')+' '+x.t+(x.who?' ('+x.who+')':'')+'\n이 공용 일정을 지울까요? 모두에게서 지워져요')))return;run('del',{id:x.id},r=>{draw(r);toast('지웠어요')})}

const CL={'접수':'','처리중':'y','보류':'','완료':'g','취소':''};
function cwDraw(r){C=r.cw;window._cwAdm=!!r.cwAdm;const open=C.filter(x=>x.st!=='완료'&&x.st!=='취소').length;$('t-cw').textContent=(/⭐/.test(($('t-home')||{}).textContent||'')?'📋 ':'')+'민원'+(open?' ('+open+')':'');
$('cw-list').innerHTML=C.map((x,i)=>'<div class="it '+CL[x.st]+'"><div class="sp"><div><div class="mt">#'+E(x.no)+' · '+E(String(x.at).slice(5))+' · 접수 '+E(x.by)+(x.part?' · <b>'+E(x.part)+' 담당</b>':'')+'</div><div><b>'+(x.ho?E(x.ho)+'호 ':'')+'</b>'+E(x.t)+'</div>'+(x.tel?'<div class="mt">☎ '+(String(x.tel).indexOf('*')>=0?E(x.tel)+' (가려 저장된 번호)':'<a href="tel:'+E(String(x.tel).replace(/[^0-9]/g,''))+'">'+E(x.tel)+'</a>')+'</div>':'')+'</div><span class="st '+E(x.st)+'">'+E(x.st)+'</span></div>'+
(x.log?'<div class="log">'+E(x.log)+'</div>':'')+'<div class="bt"><button class="m sm" onclick="cwOpen('+i+')">처리 기록</button></div><div id="cwf'+i+'" class="hide"><input id="cwn'+i+'" placeholder="한 일 (예: 현장 확인, 업체 수요일 방문)" style="margin-top:6px"><div class="bt"><button class="y sm" onclick="cwLog('+i+',\'처리중\')">처리중</button><button class="m sm" onclick="cwLog('+i+',\'보류\')">보류</button><button class="g sm" onclick="cwLog('+i+',\'완료\')">완료</button>'+(window._cwAdm?(x.st==='취소'?'<button class="m sm" onclick="cwLog('+i+',\'접수\')">취소 되돌리기</button>':'<button class="m sm" onclick="cwLog('+i+',\'취소\')">취소로 닫기</button>'):'')+'</div></div></div>').join('')||'<div class="empty">진행 중인 민원 없음 👍</div>'}
function cwOpen(i){$('cwf'+i).classList.toggle('hide');$('cwn'+i).focus()}
function cwLoad(){run('cw',{},cwDraw)}
function cwAdd(){const t=$('cw-x').value.trim();if(!t){toast('내용을 넣어 주세요');return}run('cwAdd',{ho:$('cw-ho').value,tel:$('cw-tel').value,text:t},(S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return r=>{K('cw-x');K('cw-ho');K('cw-tel');cwDraw(r);toast('올렸어요')}})(['cw-x','cw-ho','cw-tel'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{})))}
async function cwLog(i,st){const x=C[i];if(st==='취소'&&!(await uiC('#'+x.no+' 민원을 취소로 닫을까요? 지우지 않고 기록에 남아요')))return;if(st==='완료'&&!(await uiC('#'+x.no+' '+(x.ho?x.ho+'호 ':'')+x.t.slice(0,30)+'\n완료로 바꿀까요?')))return;run('cwLog',{no:x.no,st:st,note:$('cwn'+i).value},r=>{cwDraw(r);toast(st==='완료'?'완료 처리했어요':'기록했어요')})}

function memDraw(r){M=r.members;const OWN=ME.role==='소유자';
$('mem-list').innerHTML=M.map((m,i)=>{const canEdit=m.role!=='소유자'&&(OWN||m.role==='직원');return '<div class="it '+(m.st==='추방'?'x':'')+'"><div class="sp"><div><b>'+E(m.name)+'</b>'+(m.name===ME.name?' (나)':'')+'<div class="mt">'+(m.email?E(m.email)+' · ':'')+'추가 '+E(m.added)+(m.by?' ('+E(m.by)+')':'')+(m.seen?' · 최근 '+E(m.seen.slice(5)):' · 아직 안 들어옴')+'</div></div><span class="st '+E(m.st==='추방'?'추방':m.role)+'">'+E(m.st==='추방'?'내보냄':m.role)+'</span></div>'+
(canEdit?'<div class="bt">'+(m.st==='사용'?'<button class="sm" onclick="memShare('+i+')">링크</button>'+(OWN?'<button class="m sm" onclick="memRole('+i+')">'+(m.role==='관리자'?'직원으로':'관리자로')+'</button>':'')+'<button class="m sm" onclick="memRenew('+i+')">링크 새로</button><button class="r sm" onclick="memKick('+i+')">내보내기</button>':'<button class="m sm" onclick="memBack('+i+')">다시 추가</button>')+'</div>':(m.name===ME.name&&m.url?'<div class="bt"><button class="m sm" onclick="memShare('+i+')">내 링크 보기</button></div>':''))+'</div>'}).join('')}


let HR=null,RS=null,RYM=new Date(Date.now()+9*36e5).toISOString().slice(0,7);
const D10=()=>new Date(Date.now()+9*36e5).toISOString().slice(0,10);
function hrLoad(){run('hrMe',{},h=>{hrDraw(h);if(!$('rt-j').value&&h.leave&&h.leave.join){$('rt-j').value=h.leave.join}if(!$('rt-e').value)$('rt-e').value=D10();rtCalc(1)});rsLoad();sgLoad();try{const s=JSON.parse(localStorage.getItem('rt')||'null');if(s){['j','e','w','m','b','a','o'].forEach(k=>{if(s[k]!=null)$('rt-'+k).value=s[k]});$('rt-s').checked=true}}catch(e){}if(!$('lv-f').value){$('lv-f').value=D10();$('lv-t').value=D10()}}
function hrDraw(h){HR=h;window.SIGM=h.signModes||{};$('lv-k').innerHTML=h.kinds.map(k=>'<option>'+k+'</option>').join('');const l=h.leave;
$('lv-box').innerHTML=(l?'<div class="kv"><div><b>'+l.total+'</b><span>발생</span></div><div><b>'+l.used+'</b><span>사용</span></div><div><b style="color:var(--b)">'+l.remain+'</b><span>남음</span></div>'+(l.pend?'<div><b style="color:var(--y)">'+l.pend+'</b><span>승인 대기</span></div>':'')+'</div><div>'+E(l.basis)+'</div><div>다음 발생: '+E(l.next.date)+' +'+l.next.add+'일'+(l.next.note?' ('+E(l.next.note)+')':'')+'</div><div>입사일 '+E(l.join)+(l.type?' · '+E(l.type):'')+'</div>':'입사일을 고르면 바로 계산돼요.')+'<div class="row" style="margin-top:6px;align-items:center"><span class="mt" style="flex:0 0 60px">내 입사일</span><input type="date" id="lv-j" value="'+E(l?l.join:'')+'" onchange="hrJoinSet(this.value)"></div><div class="mt">기준: '+E(h.leaveBasis||'입사일')+(h.leaveBasis==='회계연도'?' (시작 '+E(h.fyStart)+')':'')+'</div><details style="margin-top:6px"><summary>🔢 연차 계산해 보기 (저장 안 함)</summary><input type="date" id="lc-j" oninput="lcCalc()" style="margin-top:6px"><div class="mt" id="lc-r" style="margin-top:4px"></div></details>';
$('lv-per').textContent=l?l.from+' ~ '+l.to:'';
$('lv-mine').innerHTML=(h.mine.length?'<div class="mt" style="margin-top:8px">내 신청</div>':'')+h.mine.map(x=>'<div class="it'+(x.st==='승인'?' g':x.st==='신청'?' y':'')+'"><div class="tx">'+E(x.from.slice(5))+(x.to&&x.to!==x.from?'~'+E(x.to.slice(5)):'')+' '+E(x.kind)+' '+x.days+'일 <b>'+E(x.st)+'</b></div>'+(x.why?'<div class="mt">'+E(x.why)+'</div>':'')+'<div class="bt">'+((x.st==='신청'||x.st==='승인')?'<button class="m sm" onclick="lvAct(\''+EJ(x.no)+'\',\'취소\')">취소</button>':'')+'<button class="sm" onclick="lvDoc(\''+EJ(x.no)+'\')">📄 신청서</button></div>'+'</div>').join('');
otDraw(h);$('rq-mine').innerHTML=(h.myReq||[]).length?'<div class="mt" style="margin-top:8px">내 근무 변경 요청</div>'+h.myReq.map(q=>'<div class="it'+(q.st==='승인'?' g':q.st==='신청'?' y':'')+'"><div class="tx">'+E(q.date.slice(5))+' '+E(q.target)+' → '+E(q.val||'빈칸')+' <b>'+E(q.st)+'</b></div>'+(q.log?'<div class="mt">'+E(q.log)+'</div>':'')+(q.st==='신청'?'<div class="bt"><button class="m sm" onclick="rqAct(\''+EJ(q.no)+'\',\'취소\')">취소</button></div>':'')+'</div>').join(''):'';duDraw(h);
$('hr-adm').classList.toggle('hide',!h.me.admin);$('adm-t').textContent='👑 관리 — '+(h.me.all?'전체':h.me.scope.join('·')+' 파트');orgDraw(h);if(h.me.admin){
$('lv-pend').innerHTML='<div class="mt">승인 대기 '+h.pending.length+'건</div>'+(h.pending.map(x=>'<div class="it y"><div class="tx"><b>'+E(x.name)+'</b> '+E(x.from.slice(5))+(x.to&&x.to!==x.from?'~'+E(x.to.slice(5)):'')+' '+E(x.kind)+' '+x.days+'일'+(x.left!=null?' <span class="mt"'+(x.left<0?' style="color:#c62828"':'')+'>남은 날 '+E(x.left)+'일</span>':'')+(x.stepLab?' <span class="mt">['+E(x.stepLab)+']</span>':'')+'</div>'+(x.why?'<div class="mt">'+E(x.why)+'</div>':'')+(x.log?'<div class="mt">결재: '+E(x.log)+'</div>':'')+'<div class="bt"><button class="g sm" onclick="lvAct(\''+EJ(x.no)+'\',\'승인\')">승인</button><button class="r sm" onclick="lvAct(\''+EJ(x.no)+'\',\'반려\')">반려</button><button class="m sm" onclick="lvDoc(\''+EJ(x.no)+'\')">📄</button></div></div>').join('')||'<div class="empty">없음</div>')+'<div class="mt" style="margin-top:6px">근무 변경 요청 '+(h.changes||[]).length+'건</div>'+(h.changes||[]).map(q=>'<div class="it y"><div class="tx">'+E(q.date.slice(5))+' <b>'+E(q.target)+'</b> → '+E(q.val||'빈칸')+(q.stepLab?' <span class="mt">['+E(q.stepLab)+']</span>':'')+'</div><div class="mt">요청 '+E(q.by)+(q.why?' · '+E(q.why):'')+(q.log?' · 결재: '+E(q.log):'')+'</div><div class="bt"><button class="g sm" onclick="rqAct(\''+EJ(q.no)+'\',\'승인\')">승인</button><button class="r sm" onclick="rqAct(\''+EJ(q.no)+'\',\'반려\')">반려</button></div></div>').join('');
$('hr-team').innerHTML='<div class="mt">팀 연차·근무형태 (이름을 누르면 수정)</div>'+h.team.map((t,i)=>'<div class="it" onclick="hrEdit('+i+')"><div class="tx"><b>'+E(t.name)+'</b>'+(t.title?' '+E(t.title):'')+' <span class="mt">['+E(t.part)+']'+(t.crew?' ['+E(t.crew)+']':'')+' '+(t.crew?'조 패턴':t.type?E(t.type):'근무형태 없음')+(t.base?' · 기준 '+E(t.base.slice(5)):'')+'</span></div><div class="mt">'+(t.join?'입사 '+E(t.join)+' · 연차 '+t.remain+'/'+t.total+'일 남음'+(t.adj?' (조정 '+E(t.adj)+')':''):'입사일 없음')+'</div></div>').join('')}}
function orgDraw(h){const b=$('org-box'),OK=h.me.all||(h.me.areas||[]).length>0;b.classList.toggle('hide',!OK);if(!OK)return;const o=h.org,PK=['휴가승인','근무표','연차보기','인사'];
const ch=o.chains||{},CH=[['담당','담당만'],['담당>총괄','담당 → 책임자'],['총괄','책임자만']],su=h.sub||{};
b.innerHTML='<b>🏢 조직 설정</b> <span class="mt">책임자 전용</span><div class="it b"><div class="tx"><b>책임자(총괄·대표자)</b> '+(o.heads.length?E(o.heads.join(', ')):'<span class="mt">없음 (소유자·관리자가 책임자 역할)</span>')+'</div><div class="mt">모든 권한은 책임자에게: 전 파트 열람·최종 승인·담당 지정·권한 주기·업무분장.</div><div class="bt"><button class="sm" onclick="orgSet(\'heads\',\'\')">책임자 지정</button></div></div>'+(h.me.all?dlgDraw(h):'<div class="it y"><div class="tx">🔑 위임받은 설정: '+E((h.me.areas||[]).join(', '))+'</div></div>')
+rlDraw(h)+sgModeDraw(h)+'<div class="it"><div class="tx"><b>결재 단계</b> <span class="mt">신청 → 윗사람 승인 → 확정</span></div>'+['휴가','근무변경','특근'].map(t=>'<div class="mt">'+t+': '+CH.map(c=>'<span class="chip2'+((ch[t]||['담당']).join('>')===c[0]?' on':'')+'" onclick="orgChain(\''+EJ(t)+'\',\''+EJ(c[0])+'\')">'+c[1]+'</span>').join('')+'</div>').join('')+'<div class="mt">담당 단계에 권한 있는 담당자가 없으면 자동으로 다음 단계로 가요.</div></div>'
+'<div class="it"><div class="tx"><b>⭐ 구독</b> '+(su.on?E(su.plan)+(su.plan==='팀'?' '+su.seats+'명':'')+' · ~'+E(su.until):'<span class="mt">없음</span>')+'</div>'+(su.on&&su.plan==='팀'?'<div class="mt">구독 좌석: '+E((su.names||[]).join(', '))+'</div><div class="bt"><button class="sm" onclick="orgSeats()">좌석 배정</button></div>':'<div class="mt">대표자가 플레이스토어·앱스토어에서 팀 플랜을 구매하면 좌석 수만큼 팀원이 시설ERP·서류 기능을 써요.</div>')+'</div>'
+o.parts.map((p,i)=>'<div class="it"><div class="tx"><b>'+E(p.name)+'</b> <span class="mt">담당: '+(p.leads.length?E(p.leads.join(', ')):'없음')+'</span></div>'+p.leads.map(n=>'<div class="mt">'+E(n)+' 권한: '+PK.map(k=>'<span class="chip2'+((o.perms[n]||{})[k]!==false?' on':'')+'" onclick="orgPerm(\''+EJ(n)+'\',\''+EJ(k)+'\')">'+k+'</span>').join('')+'</div>').join('')+(o.custom?'<div class="bt"><button class="m sm" style="flex:0 0 40px" onclick="mvIt(\'part\','+i+',-1)">▲</button><button class="m sm" style="flex:0 0 40px" onclick="mvIt(\'part\','+i+',1)">▼</button><button class="sm" onclick="orgSet(\'leads\','+i+')">담당 지정</button><button class="m sm" onclick="orgSet(\'rename\','+i+')">이름 변경</button><button class="r sm" onclick="orgSet(\'del\','+i+')">삭제</button></div>':'')+'</div>').join('')
+'<div class="it"><div class="tx"><b>🛠 현장 맞춤</b> <span class="mt">현장마다 다른 값</span></div>'+'<div class="mt" style="margin-top:4px"><b>근무패턴</b> <span style="font-size:12.5px">이름 = 근무 순서 (사람마다 패턴 + 시작일)</span></div>'+(h.patterns||[]).map((p,i)=>'<div class="mt">• <b>'+E(p.name)+'</b>: '+(p.seq?E(p.seq.join(' → ')):'요일 '+E(p.days)+' 근무 (공휴일 휴무)')+' <a href="#" onclick="patMv('+i+',-1);return false">▲</a> <a href="#" onclick="patMv('+i+',1);return false">▼</a> <a href="#" onclick="patEdit('+i+');return false">수정</a> <a href="#" onclick="patDel('+i+');return false">삭제</a></div>').join('')+'<div class="bt"><button class="sm" onclick="patEdit(-1)">+ 근무패턴 추가</button></div>'
+'<div class="mt" style="margin-top:6px"><b>📒 일지</b> <span style="font-size:12.5px">일지마다 저장 위치(파일·폴더) + 넣을 글(방·팀·단어)</span></div>'+(h.journals||[]).map((j,i)=>'<div class="mt">• <a href="#" onclick="jnMv('+i+',-1);return false">▲</a> <a href="#" onclick="jnMv('+i+',1);return false">▼</a> <b>'+E(j.name)+'</b> ['+E(j.mode)+'] '+(j.rooms?'방:'+E(j.rooms)+' ':'')+(j.teams?'팀:'+E(j.teams)+' ':'')+(j.words?'단어:'+E(j.words):'')+(!j.rooms&&!j.teams&&!j.words?'일지 글 전부':'')+' <a href="'+E(j.url)+'" target="_blank">열기</a> <a href="#" onclick="jnPrint('+i+');return false">🖨 출력</a> <a href="#" onclick="jnEdit('+i+');return false">수정</a> <a href="#" onclick="jnDel('+i+');return false">삭제</a></div>').join('')+'<div class="bt"><button class="sm" onclick="jnEdit(-1)">+ 일지</button></div>'
+'<div class="mt" style="margin-top:6px"><b>📁 공유폴더</b> <span style="font-size:12.5px">드라이브 폴더 만들기·연결 · 볼 사람 · 지메일 공유</span></div>'+(h.folders||[]).map((f,i)=>'<div class="mt">• <b>'+E(f.name)+'</b>: '+E(f.target)+(f.shared?' · 공유 '+f.shared.split(',').length+'명':'')+' <a href="#" onclick="fdShare('+i+');return false">드라이브 공유</a> <a href="#" onclick="fdEdit('+i+');return false">수정</a> <a href="#" onclick="fdDel('+i+');return false">연결 끊기</a></div>').join('')+'<div class="bt"><button class="sm" onclick="fdEdit(-1)">+ 공유폴더</button></div>'
+'<div class="mt" style="margin-top:6px"><b>대화방</b> <span style="font-size:12.5px">전체·팀·조·관리자·지정 / 📢 공지방 / 자동정리</span></div>'+(h.rooms||[]).map((r,i)=>'<div class="mt">• '+(r.write==='책임자'?'📢 ':'')+'<b>'+E(r.name)+'</b>: '+E(r.target)+' · '+r.n+'명'+(r.auto?'':' · 자동정리 끔')+' <a href="#" onclick="mvIt(\'room\','+i+',-1);return false">▲</a> <a href="#" onclick="mvIt(\'room\','+i+',1);return false">▼</a> <a href="#" onclick="roomEdit('+i+');return false">수정</a> <a href="#" onclick="roomDel('+i+');return false">삭제</a></div>').join('')+'<div class="bt"><button class="sm" onclick="roomEdit(-1)">+ 대화방</button><button class="m sm" onclick="roomAuto()">팀·조마다 방 만들기</button></div>'
+'<div class="mt" style="margin-top:6px"><b>근무조</b> <span style="font-size:12.5px">1조·2조·A조·주간조… 조마다 패턴+시작일</span></div>'+(h.crews||[]).map((c,i)=>'<div class="mt">• <b>'+E(c.name)+'</b>: '+E(c.pattern||'패턴 없음')+(c.start?' · 시작 '+E(c.start):'')+(c.part?' · ['+E(c.part)+']':'')+' <a href="#" onclick="mvIt(\'crew\','+i+',-1);return false">▲</a> <a href="#" onclick="mvIt(\'crew\','+i+',1);return false">▼</a> <a href="#" onclick="crewEdit('+i+');return false">수정</a> <a href="#" onclick="crewDel('+i+');return false">삭제</a></div>').join('')+'<div class="bt"><button class="sm" onclick="crewEdit(-1)">+ 근무조 추가</button></div>'
+(h.cust||[]).filter(c=>c.key!=='근무패턴').map((c,i)=>'<div class="mt" style="margin-top:4px" onclick="custEdit(\''+EJ(c.key)+'\')"><b>'+E(c.key)+'</b>: '+E(c.val||'(비움)')+' <a href="#" onclick="return false">바꾸기</a><br><span style="font-size:12.5px">'+E(c.desc)+'</span></div>').join('')+'<div class="bt"><button class="m sm" onclick="custReset(\'설정\')">설정 초기화</button><button class="m sm" onclick="custReset(\'기록\')">기록 초기화</button><button class="r sm" onclick="custReset(\'전체\')">전체</button></div><div class="mt">초기화해도 지우지 않고 \'(보관 날짜)\' 탭으로 옮겨 둬요.</div></div>'
+'<div class="bt"><button onclick="orgSet(\'add\',-1)">+ 파트 추가</button></div><div class="mt">예) 전기·기계·소방·영선, 또는 하나로 통합. 이름은 언제든 바꿀 수 있어요. 파트가 없으면 전원 \'통합\'. 권한 칩을 누르면 켜고 꺼져요.</div>';orgGate(h)}
async function orgSet(op,i){const o=HR.org,p=i>=0?o.parts[i]:null,ms=HR.members.join(', ');let q={op:op};
if(op==='add'){const n=(await uiP('새 파트 이름 (예: 전기, 기계, 소방, 영선)'));if(!n)return;q.name=n;q.leads=(await uiP('담당자 이름 (여러 명이면 쉼표, 비워도 됨)\n팀원: '+ms,''))||''}
else if(op==='rename'){const n=(await uiP(p.name+' → 새 이름',p.name));if(!n||n===p.name)return;q.name=p.name;q.to=n}
else if(op==='del'){if(!(await uiC(p.name+' 파트를 지울까요? (그 파트 사람은 파트 없음으로)')))return;q.name=p.name}
else if(op==='leads'){const n=(await uiP(p.name+' 담당자 (쉼표로 여러 명, 비우면 없음)\n팀원: '+ms,p.leads.join(', ')));if(n===null)return;q.name=p.name;q.leads=n}
else if(op==='heads'){const n=(await uiP('총괄(대표자) 이름 (쉼표로 여러 명)\n팀원: '+ms,o.heads.join(', ')));if(n===null)return;q.leads=n}
run('hrOrg',q,h=>{hrDraw(h);rsLoad();toast('저장했어요')})}
function orgPerm(n,k){const cur=Object.assign({휴가승인:true,근무표:true,연차보기:true,인사:true},HR.org.perms[n]||{});cur[k]=!cur[k];run('hrOrg',{op:'perm',name:n,perms:cur},h=>{hrDraw(h);toast(n+' '+k+' '+(cur[k]?'켬':'끔'))})}
function orgChain(t,v){run('hrOrg',{op:'chain',type:t,val:v},h=>{hrDraw(h);toast(t+' 결재: '+v.replace('>',' → ').replace('총괄','책임자'))})}
async function orgSeats(){const s=HR.sub;const n=(await uiP('구독 기능 좌석 '+s.seats+'명 (쉼표로)\n팀원: '+HR.members.join(', '),(s.names||[]).join(', ')));if(n===null)return;run('hrOrg',{op:'seats',names:n},h=>{hrDraw(h);toast('좌석을 배정했어요. 다음에 열 때부터 적용돼요')})}
async function rqAct(no,act){if(!(await uiC('근무 변경 '+act+' 할까요?')))return;run('hrReq',{no:no,act:act},h=>{hrDraw(h);rsLoad();toast(act+' 완료')})}
function duDraw(h){const D=h.duties||[],mine=D.filter(d=>d.who===h.me.name||d.sub===h.me.name),all=h.me.all||(h.me.areas||[]).indexOf('업무분장')>=0;$('du-mine').textContent=mine.length?'내 업무 '+mine.length:'';
$('du-box').innerHTML=(D.length?['선임','일반'].map(k=>{const L=D.filter(d=>d.kind===k);return L.length?'<div class="mt" style="margin-top:6px">'+(k==='선임'?'법정 선임':'업무 분장')+'</div>'+L.map(d=>'<div class="it'+(d.who===h.me.name?' g':d.sub===h.me.name?' y':'')+'"'+(all?' onclick="duEdit('+d.row+')"':'')+'><div class="tx"><b>'+E(d.task)+'</b> '+(d.who?E(d.who):'<span class="mt">미지정</span>')+(d.sub?' <span class="mt">(부 '+E(d.sub)+')</span>':'')+'</div>'+(all?'<div style="float:right;margin-top:-22px"><a href="#" onclick="event.stopPropagation();mvIt(\'duty\','+d.row+',-1);return false">▲</a> <a href="#" onclick="event.stopPropagation();mvIt(\'duty\','+d.row+',1);return false">▼</a></div>':'')+(d.part||d.cycle||d.date||d.note?'<div class="mt">'+[d.part?'['+d.part+']':'',d.cycle,d.date?'선임 '+d.date:'',d.note].filter(x=>x).map(E).join(' · ')+'</div>':'')+'</div>').join(''):''}).join(''):'<div class="empty">아직 없음</div>')+(all?'<div class="bt"><button class="sm" onclick="duEdit(0)">+ 업무 추가</button>'+(D.length<3?'<button class="m sm" onclick="duSeed()">기본 목록 넣기</button>':'')+'</div><div class="mt">항목을 누르면 담당자·부담당·선임일을 바꿔요. 바뀌면 업무 메모에 알려요.</div>':'')}
function duSeed(){run('hrDuty',{op:'seed'},h=>{hrDraw(h);toast('기본 목록을 넣었어요. 담당자를 정해 주세요')})}
async function duEdit(row){const d=row?HR.duties.find(x=>x.row===row):{task:'',kind:'일반',who:'',sub:'',part:'',cycle:'',date:'',note:''};const ms=HR.members.join(', ');
if(row&&(await uiC(d.task+'\n이 항목을 지울까요?\n(확인=지우기 / 취소=수정하기)'))){run('hrDuty',{op:'del',row:row,old:d.task},h=>{hrDraw(h);toast('지웠어요')});return}
const t=(await uiP('업무 이름',d.task));if(!t)return;const k=(await uiC('법정 선임 업무인가요? (확인=선임 / 취소=일반 업무)'))?'선임':'일반';const w=(await uiP('담당자\n팀원: '+ms,d.who));if(w===null)return;const s2=(await uiP('부담당 (선택)',d.sub));if(s2===null)return;
const pt=HR.org.parts.length>1?(await uiP('파트 (선택): '+HR.org.parts.map(p=>p.name).join(' / '),d.part)):'';if(pt===null)return;const c=(await uiP('주기 (예: 매일·월·반기·년·수시)',d.cycle));if(c===null)return;const dt=k==='선임'?(await uiP('선임일 (YYYY-MM-DD, 선택)',d.date)):'';if(dt===null)return;const nt=(await uiP('비고 (선택)',d.note));if(nt===null)return;
run('hrDuty',{op:row?'edit':'add',row:row||'',old:row?d.task:'',task:t,kind:k,who:w,sub:s2,part:pt,cycle:c,date:dt,note:nt},h=>{hrDraw(h);toast('저장했어요')})}
async function roomEdit(i){const r=i>=0?HR.rooms[i]:{name:'',target:'전체',write:'모두',auto:true};const n=(await uiP('방 이름 (예: 전기팀, 관리자방, 공지)',r.name));if(!n||!n.trim())return;
const t=(await uiP('들어올 사람 (쉼표로 섞어서)\n전체 / 관리자 / 팀:'+HR.org.parts.map(p=>p.name).join(' 팀:')+((HR.crews||[]).length?' / 조:'+HR.crews.map(c=>c.name).join(' 조:'):'')+' / 이름\n팀원: '+HR.members.join(', '),r.target));if(!t)return;
const w=(await uiC('📢 공지방으로 할까요? (확인=책임자·담당만 글쓰기 / 취소=모두 글쓰기)'))?'책임자':'모두';const a=(await uiC('자동정리를 켤까요? (확인=글을 민원·하자·일지로 자동 분류 / 취소=그냥 대화만)'));
run('hrRoom',{op:i>=0?'edit':'add',name:r.name||n.trim(),to:n.trim(),target:t,write:w,auto:a},h=>{hrDraw(h);RMS=[];ROOM='';toast('대화방을 저장했어요')})}
async function roomDel(i){const r=HR.rooms[i];if(!(await uiC(r.name+' 방을 지울까요? (대화 기록은 남아요)')))return;run('hrRoom',{op:'del',name:r.name},h=>{hrDraw(h);ROOM='';toast('지웠어요')})}
async function roomAuto(){if(!(await uiC('팀(파트)마다, 근무조마다 방을 만들까요? (이미 있는 이름은 건너뜀)')))return;run('hrRoom',{op:'autoTeams'},h=>{hrDraw(h);ROOM='';toast('방을 만들었어요')})}
async function crewEdit(i){const c=i>=0?HR.crews[i]:{name:'',pattern:'',start:'',part:''},PT=HR.patterns||[];const n=(await uiP('조 이름 (예: 1조, A조, 주간조)',c.name));if(!n||!n.trim())return;
const pt=(await uiP('근무패턴: '+PT.map(p=>p.name).join(' / '),c.pattern||(PT[0]||{}).name||''));if(pt===null)return;const pp=PT.find(p=>p.name===pt.trim());if(!pp){toast('패턴 이름을 목록대로');return}
let st=c.start||'';if(pp.seq){st=(await uiP('시작일: 이 조가 \''+EJ(pp.seq[0])+'\'(으)로 근무한 날 (YYYY-MM-DD)\n순서: '+pp.seq.join(' → '),st||D10()));if(st===null)return}
const pa=HR.org.parts.length>1?(await uiP('팀·파트 (선택): '+HR.org.parts.map(p=>p.name).join(' / '),c.part)):'';if(pa===null)return;
run('hrOrg',{op:i>=0?'crewEdit':'crewAdd',name:c.name||n.trim(),to:n.trim(),pattern:pp.name,start:st,part:pa},h=>{hrDraw(h);rsLoad();toast('근무조를 저장했어요. 사람을 조에 넣어 주세요')})}
async function crewDel(i){const c=HR.crews[i];if(!(await uiC(c.name+' 조를 지울까요? (조에 있던 사람은 조 없음)')))return;run('hrOrg',{op:'crewDel',name:c.name},h=>{hrDraw(h);rsLoad();toast('지웠어요')})}
function patStr(L){return L.map(p=>p.name+'='+(p.seq?p.seq.join(','):'@'+p.days)).join('; ')}
function patSave(L,msg){run('hrCust',{op:'set',key:'근무패턴',val:patStr(L)},h=>{hrDraw(h);rsLoad();toast(msg)})}
async function patEdit(i){const L=(HR.patterns||[]).slice(),p=i>=0?L[i]:{name:'',seq:['주간','야간','비번']};const n=(await uiP('패턴 이름 (예: 주당비, 야야비, 4조2교대)',p.name));if(!n||!n.trim())return;
const body=(await uiP('근무 순서를 쉼표로 (예: 주간,당직,비번 / 야간,야간,비번)\n요일 근무는 @월화수목금 처럼 (공휴일 휴무)\n쓸 수 있는 값: '+(HR.shifts||[]).map(x=>x.v).join(', '),p.seq?p.seq.join(','):'@'+p.days));if(!body||!body.trim())return;
const np=body.trim()[0]==='@'?{name:n.trim(),days:body.trim().slice(1),seq:null}:{name:n.trim(),seq:body.split(',').map(x=>x.trim()).filter(x=>x)};if(np.seq&&!np.seq.length)return;
const unk=np.seq?np.seq.filter(v=>!(HR.shifts||[]).some(x=>x.v===v)):[];if(unk.length&&!(await uiC('근무값에 없는 값: '+unk.join(', ')+'\n그래도 저장할까요? (근무값에 추가하면 근무표 표시 글자를 정할 수 있어요)')))return;
if(i>=0)L[i]=np;else L.push(np);patSave(L,'근무패턴 저장 — 사람마다 패턴·시작일을 정하세요')}
async function patDel(i){const L=(HR.patterns||[]).slice();if(!(await uiC(L[i].name+' 패턴을 지울까요? (이 패턴 쓰던 사람은 근무표가 빈칸)')))return;L.splice(i,1);patSave(L,'지웠어요')}
async function custEdit(k){const c=HR.cust.find(x=>x.key===k);const v=(await uiP(c.key+'\n'+c.desc+'\n(비우면 기본값: '+c.def+')',c.val));if(v===null)return;run('hrCust',{op:'set',key:c.key,val:v},h=>{hrDraw(h);rsLoad();toast(c.key+' 저장')})}
async function custReset(w){const m={설정:'조직·권한·결재·현장 맞춤·업무분장을 기본으로',기록:'휴가·근무 변경 기록을 새로 시작 (보관 탭에 남음)',전체:'설정+기록+인사(입사일·근무형태)까지 모두'}[w];const t=(await uiP(m+' 초기화합니다.\n진행하려면 "초기화" 세 글자를 입력하세요'));if(t!=='초기화')return;run('hrCust',{op:'reset',what:w,word:t},h=>{hrDraw(h);rsLoad();toast(w+' 초기화 완료')})}
async function hrJoin(){const v=(await uiP('입사일 (YYYY-MM-DD)',(HR&&HR.leave&&HR.leave.join)||''));if(!v)return;run('hrSet',{join:v},h=>{hrDraw(h);toast('입사일 저장')})}
async function hrEdit(i){const t=HR.team[i];const pts=HR.org.parts.map(p=>p.name);let pt=t.part;if(pts.length>1){pt=(await uiP(t.name+' 파트: '+pts.join(' / '),t.part));if(pt===null)return;pt=pt.trim();if(pts.indexOf(pt)<0){toast('파트 이름을 목록대로 넣으세요');return}}const ti=(await uiP('직책 (예: 주임·대리·과장·팀장, 비워도 됨)',t.title||''));if(ti===null)return;const j=(await uiP(t.name+' 입사일 (YYYY-MM-DD)',t.join||''));if(j===null)return;const CR=HR.crews||[];let cw=t.crew||'';if(CR.length){cw=(await uiP('근무조: '+CR.map(c=>c.name).join(' / ')+'\n(조에 넣으면 조의 근무패턴·시작일을 따라가요. 개인 패턴이면 비우세요)',t.crew||''));if(cw===null)return;cw=cw.trim();if(cw&&!CR.some(c=>c.name===cw)){toast('조 이름을 목록대로');return}}
const PT=HR.patterns||[];let ty=t.type||'',b=t.base||'';if(!cw){ty=(await uiP('근무패턴: '+PT.map(p=>p.name).join(' / ')+'\n(패턴은 조직 설정 → 근무패턴에서 추가·수정)',t.type||(PT[0]||{}).name||''));if(ty===null)return;const pp=PT.find(p=>p.name===ty.trim());if(!pp&&ty.trim()&&!(await uiC('목록에 없는 패턴이에요. 그래도 저장할까요?')))return;if(pp&&pp.seq){b=(await uiP('시작일: \''+EJ(pp.seq[0])+'\'(으)로 근무한 날 하루 (YYYY-MM-DD)\n순서: '+pp.seq.join(' → '),b||D10()));if(b===null)return}}const a=(await uiP('연차 조정 (결근 등으로 줄이거나 늘릴 일수, 예: -1. 없으면 비움)',t.adj||''));if(a===null)return;run('hrSet',{name:t.name,join:j,crew:cw,type:ty,base:b,adj:a,part:pts.length>1?pt:undefined,title:ti},h=>{hrDraw(h);rsLoad();toast('저장')})}
function lvAuto(){const f=$('lv-f').value,t=$('lv-t').value||f,k=$('lv-k').value;if(k==='반차'){$('lv-t').value=f;$('lv-n').value=0.5;return}if(!f||t<f)return;const sq=lvAuto.q=(lvAuto.q||0)+1,v0=$('lv-n').value;run('hrDays',{from:f,to:t,kind:k},n=>{if(sq===lvAuto.q&&$('lv-n').value===v0)$('lv-n').value=n})}
async function lvReq(){const p={act:'신청',from:$('lv-f').value,to:$('lv-t').value||$('lv-f').value,kind:$('lv-k').value,days:$('lv-n').value,why:$('lv-w').value};if(!p.from){toast('날짜를 넣으세요');return}if(!(await uiC(p.from+(p.to!==p.from?' ~ '+p.to:'')+' '+p.kind+' '+(p.days?p.days+'일':'(일수는 책임자가 정해요)')+' 신청할까요?')))return;needSig('휴가신청서',s=>{p.sig=s;lvGo(p)})}
function lvGo(p){run('hrLeave',p,(S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return h=>{hrDraw(h);K('lv-w');toast((h.warn?h.warn+' · ':'신청했어요. ')+'관리자 승인 후 근무표·공용일정에 들어가요',h.warn?7000:undefined)}})(['lv-w'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{})))}
async function lvAct(no,act){if(!(await uiC(act+' 할까요?')))return;if(act==='승인'){needSig('휴가신청서',s=>run('hrLeave',{act:act,no:no,sig:s},h=>{hrDraw(h);rsLoad();toast('승인 완료')}));return}run('hrLeave',{act:act,no:no},h=>{hrDraw(h);rsLoad();toast(act+' 완료')})}
function rsMove(n){const d=new Date(RYM+'-01T00:00:00');d.setMonth(d.getMonth()+n);RYM=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');rsLoad()}
function rsLoad(){$('rs-ym').textContent=RYM;run('hrRoster',{ym:RYM,part:$('rs-p').value},rsDraw)}
function rsDraw(r){RS=r;const SM={};(r.shifts||[]).forEach(x=>SM[x.v]=x.s);const sel=$('rs-p'),cur=sel.value||'전체';sel.innerHTML=['전체'].concat(r.parts.length>1?r.parts:[]).map(p=>'<option'+(p===cur?' selected':'')+'>'+E(p)+'</option>').join('')+(r.crews||[]).map(c=>'<option value="조:'+E(c)+'"'+('조:'+c===cur?' selected':'')+'>'+E(c)+'</option>').join('');sel.classList.toggle('hide',r.parts.length<2&&!(r.crews||[]).length);const ad=HR&&HR.me.admin&&HR.me.perms['근무표'],myN=HR?HR.me.name:'',ck=n=>ad||n===myN,T=D10(),sh=v=>SM[v]!=null?SM[v]:String(v).slice(0,2);
$('rs-note').textContent=r.noType.length?'근무형태 없는 사람: '+r.noType.join(', ')+(ad?' — 관리 칸에서 이름을 눌러 정하세요':' — 책임자에게 정해 달라고 하세요'):(r.shifts||[]).filter(x=>x.s).map(x=>x.s+' '+x.v).join(' · ')+' · 칸을 누르면 변경 요청'+(ad?' (담당 사람)':' (내 칸)');
$('rs-t').innerHTML='<tr><th style="width:52px">날짜</th>'+r.names.map(n=>'<th>'+E(n)+'</th>').join('')+'</tr>'+r.days.map(d=>'<tr class="'+(d.d===T?'td ':'')+(d.w==='일'||d.w==='토'?'we ':'')+(d.hol?'ho':'')+'"><td class="d" title="'+E(d.hol)+'">'+d.d.slice(8)+' '+d.w+'</td>'+r.names.map(n=>'<td class="v-'+E(d.cells[n])+(ck(n)?' ad':'')+'"'+(ck(n)?' onclick="rsEdit(\''+EJ(d.d)+'\',\''+EJ(n)+'\')"':'')+'>'+E(sh(d.cells[n]||''))+'</td>').join('')+'</tr>').join('');
$('rs-cnt').textContent='이번 달 근무: '+r.names.map(n=>n+' '+(r.cnt[n]||0)).join(' · ')}
async function rsEdit(d,n){const v=(await uiP(d+' '+n+'\n바꿀 값: '+(RS.shifts||[]).map(x=>x.v).join(' / ')+' (빈칸=지우기)',(RS.days.find(x=>x.d===d)||{cells:{}}).cells[n]||''));if(v===null)return;const w=(await uiP('사유 (예: 오주임과 교대)',''))||'';run('hrChange',{date:d,name:n,val:v,why:w,part:$('rs-p').value},x=>{rsDraw(x);toast(E(x.msg||'요청했어요'),4000);run('hrMe',{},hrDraw)})}
function rtCalc(q){const g=k=>+($('rt-'+k).value||0),j=$('rt-j').value,e=$('rt-e').value,box=$('rt-r');if(!j||!e||e<j){box.innerHTML=q?'<div class="mt">입사일·마지막 근무일을 넣으면 바로 계산돼요</div>':'<div class="it r"><div class="tx">입사일·마지막 근무일을 확인하세요</div></div>';return}
if($('rt-s').checked){try{const s={};['j','e','w','m','b','a','o'].forEach(k=>s[k]=$('rt-'+k).value);localStorage.setItem('rt',JSON.stringify(s))}catch(x){}}else{try{localStorage.removeItem('rt')}catch(x){}}
const J=new Date(j+'T00:00:00'),Q=new Date(e+'T00:00:00');Q.setDate(Q.getDate()+1);const days=Math.round((Q-J)/864e5);
const P=new Date(Q.getFullYear(),Q.getMonth()-3,1);P.setDate(Math.min(Q.getDate(),new Date(P.getFullYear(),P.getMonth()+1,0).getDate()));const pd=Math.round((Q-P)/864e5);const w3=g('w')||g('m')*3;
if(days<365){box.innerHTML='<div class="it y"><div class="tx">재직 '+days+'일 — 1년(365일) 미만이라 법정 퇴직금 대상이 아니에요.</div><div class="mt">계약을 갱신해 계속 근무한 기간이 1년 이상이면 대상이 돼요. 주 15시간 이상 근무도 조건이에요.</div></div>';return}
if(!w3){box.innerHTML='<div class="mt">재직 '+days+'일 · 3개월 임금이나 월급을 넣으면 금액이 나와요</div>';return}
const avg=(w3+g('b')*3/12+g('a')*3/12)/pd,o=g('o'),use=Math.max(avg,o),amt=Math.floor(use*30*days/365),f=x=>Math.round(x).toLocaleString('ko-KR');
box.innerHTML='<div class="it g"><div class="tx" style="font-size:17px"><b>약 '+f(amt)+'원</b> <span class="mt">(세전)</span></div><div class="mt">재직 '+days+'일 · 1일 평균임금 '+f(avg)+'원'+(o>avg?' → 통상임금 '+f(o)+'원 적용':'')+'<br>= 1일 '+f(use)+'원 × 30일 × '+days+'/365<br>평균임금 = (3개월 임금 '+f(w3)+' + 상여 3/12 '+f(g('b')*3/12)+' + 연차수당 3/12 '+f(g('a')*3/12)+') ÷ '+pd+'일</div><div class="mt" style="margin-top:6px">참고용이에요. 퇴직소득세가 빠지고, 회사 규정·포함 임금 항목에 따라 달라요. 고용노동부 퇴직금 계산기로 한 번 더 확인하세요. 지급은 퇴직 후 14일 이내가 원칙.</div></div>'}


let FAV=null,FVE=false,FVS=null;
const FV={report:['📨','보고',()=>{tab('talk');rmGo('@보고')}],photo:['📷','사진 올리기',()=>{tab('talk');setTimeout(()=>$('tp').click(),300)}],file:['📎','파일 보내기',()=>{tab('talk');setTimeout(()=>$('tf').click(),300)}],board:['📋','보드판 사진',()=>{tab('talk');setTimeout(bdOpen,300)}],pdoc:['📄','사진대지',()=>{tab('talk');setTimeout(pdOpen,300)}],
cw:['📋','민원',()=>tab('cw')],cwAdd:['✏️','민원 올리기',()=>{tab('cw');setTimeout(()=>{const x=$('cw-x');if(x)x.focus()},300)}],cal:['📅','공용일정',()=>tab('cal')],
roster:['🗓','근무표',()=>{tab('hr');setTimeout(()=>$('rs-t').scrollIntoView(),500)}],leave:['🏖','휴가 신청',()=>{tab('hr');setTimeout(()=>$('lv-f').scrollIntoView(),500)}],myleave:['📊','내 연차',()=>tab('hr')],duty:['📌','업무분장',()=>{tab('hr');setTimeout(()=>$('du-box').scrollIntoView(),500)}],
approve:['✅','결재함',()=>{tab('hr');setTimeout(()=>$('hr-adm').scrollIntoView(),500)}],retire:['💰','퇴직금',()=>{tab('hr');setTimeout(()=>$('rt-j').scrollIntoView(),500)}],folder:['📁','공유폴더',()=>tab('files')],stock:['📦','재고·비품',()=>tab('stock')],em:['🚨','비상·사고',()=>tab('em')],eq:['🛠','설비 대장',()=>tab('eq')],eqScan:['📷','설비 QR 찍기',()=>{tab('eq');setTimeout(eqScan,300)}],wp:['🦺','작업허가서',()=>tab('wp')],offi:['📑','공식서류',()=>tab('offi')],st:['📊','반복 민원',()=>tab('st')],mt:['🔢','계량기 검침',()=>tab('mt')],help:['📖','사용 설명서',()=>tab('help')],set:['⚙','현장 설정',()=>tab('set')],hq:['🏢','본사 허브',()=>tab('hq')],hqd:['📌','본사 지시',()=>tab('hqd')],chart:['🏛','조직도·관계도',()=>tab('chart')],ot:['⏱','특근',()=>{tab('hr');setTimeout(()=>$('ot-card').scrollIntoView(),500)}],guide:['📘','안내서',()=>tab('guide')],sign:['✍️','내 도장·서명',()=>{tab('hr');setTimeout(()=>$('sg-c').scrollIntoView(),500)}],org:['🏢','조직 설정',()=>{tab('hr');setTimeout(()=>$('org-box').scrollIntoView(),500)}],team:['👥','팀원',()=>tab('mem')]};
function favBoot(){const c0=typeof CUR!=='undefined'?CUR:'';run('favGet',{},f=>{FAV=f;if(typeof CUR!=='undefined'&&(CUR!==c0||['','talk','home'].indexOf(CUR)<0)){try{if(typeof favDraw==='function')favDraw()}catch(e){}return}const st=f.start||'home',el=$('t-'+st);tab(el&&el.style.display!=='none'?st:'home')})}
function homeLoad(){run('favGet',{},f=>{FAV=f;favDraw()})}
function favCat(){const c={};(FAV.counts.rooms||[]).forEach(r=>c['room:'+r.name]=['💬',r.name+' 톡',()=>{tab('talk');rmGo(r.name)}]);Object.keys(FV).forEach(k=>c[k]=FV[k]);if(!FAV.admin){delete c.approve;delete c.org;delete c.team}if(!FAV.head)delete c.set;(FAV.off||[]).forEach(k=>{delete c[k];if(k==='eq')delete c.eqScan});return c}
function favDraw(){if(!FAV)return;if(FVE){favEditDraw();return}if(typeof uiRow==='function')uiRow();if(typeof EASY!=='undefined'&&EASY){easyHome();return}if(typeof uiHome==='function'&&uiHome())return;const c=favCat(),k=FAV.counts,ids=FAV.items.filter(id=>c[id]);window._fids=ids;
const bd=id=>id==='hq'?k.hq:id==='hqd'?k.hqd:id==='em'?k.em:id==='eq'?k.eq:id==='wp'?k.wp:id==='stock'?k.stock:id==='guide'?k.guide:id==='cw'?k.cw:id==='approve'?k.approve:id==='cal'?k.cal:id==='duty'?k.duty:0;
$('fv-grid').innerHTML=ids.map((id,i)=>'<button class="fv" onclick="favGo('+i+')"><b>'+c[id][0]+'</b><span>'+E(c[id][1])+((id==='leave'||id==='myleave')&&k.leave!=null?' · '+k.leave+'일':'')+'</span>'+(bd(id)?'<i>'+bd(id)+'</i>':'')+'</button>').join('')||'<div class="empty" style="grid-column:1/-1">편집을 눌러 자주 쓰는 걸 담아 두세요</div>';
$('fv-tip').textContent='접속하면 '+({home:'⭐ 홈',talk:'💬 톡',cw:'📋 민원',cal:'📅 일정',hr:'🗓 근무'}[FAV.start]||'⭐ 홈')+'부터 열려요 · 편집에서 바꿔요'}
function favGo(i){const c=favCat(),id=window._fids[i];if(c[id])c[id][2]()}
function favEdit(){if(!FAV)return;FVE=true;FVS={items:FAV.items.filter(id=>favCat()[id]),start:FAV.start};favEditDraw()}
function favEditDraw(){const c=favCat(),sel=FVS.items,rest=Object.keys(c).filter(id=>sel.indexOf(id)<0);window._frest=rest;
$('fv-grid').innerHTML='<div style="grid-column:1/-1"><div class="mt">홈에 나오는 순서</div>'+sel.map((id,i)=>'<div class="it g" style="display:flex;align-items:center;gap:6px"><span style="flex:1">'+c[id][0]+' '+E(c[id][1])+'</span><button class="m sm" onclick="fvMv('+i+',-1)">▲</button><button class="m sm" onclick="fvMv('+i+',1)">▼</button><button class="r sm" onclick="fvRm('+i+')">빼기</button></div>').join('')
+'<div class="mt" style="margin-top:8px">더 담기</div><div>'+rest.map((id,j)=>'<span class="chip2" style="font-size:12.5px;padding:5px 10px" onclick="fvAdd('+j+')">+ '+c[id][0]+' '+E(c[id][1])+'</span>').join('')+'</div>'
+'<div class="mt" style="margin-top:8px">접속하면 먼저 열 화면</div><select id="fv-st">'+[['home','⭐ 홈 (즐겨찾기)'],['talk','💬 톡'],['cw','📋 민원'],['cal','📅 일정'],['hr','🗓 근무']].map(o=>'<option value="'+o[0]+'"'+(FVS.start===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select>'
+'<div class="bt"><button onclick="fvSave()">저장</button><button class="m" onclick="FVE=false;favDraw()">취소</button></div></div>';$('fv-tip').textContent=''}
function fvMv(i,d){const a=FVS.items,j=i+d;if(j<0||j>=a.length)return;const t=a[i];a[i]=a[j];a[j]=t;favEditDraw()}
function fvRm(i){FVS.items.splice(i,1);favEditDraw()}
function fvAdd(j){FVS.items.push(window._frest[j]);favEditDraw()}
function fvSave(){FVS.start=$('fv-st').value;run('favSet',{items:FVS.items,start:FVS.start},f=>{FAV=f;FVE=false;favDraw();toast('즐겨찾기 저장')})}
function mvIt(kind,i,d){const n=kind==='room'?(HR.rooms[i]||{}).name:kind==='part'?(HR.org.parts[i]||{}).name:kind==='crew'?(HR.crews[i]||{}).name:'';run('hrMove',kind==='duty'?{kind:'duty',row:i,dir:d,task:(((HR&&HR.duties)||[]).find(x=>x.row===i)||{}).task}:{kind:kind,name:n,dir:d},h=>{hrDraw(h);RMS=[];toast('순서를 바꿨어요')})}
function patMv(i,d){const L=(HR.patterns||[]).slice(),j=i+d;if(j<0||j>=L.length)return;const t=L[i];L[i]=L[j];L[j]=t;patSave(L,'순서를 바꿨어요')}


let SG=null;
function sgInit(){const c=$('sg-c');if(!c||c._ok)return;c._ok=1;const x=c.getContext('2d');x.lineWidth=6;x.lineCap='round';x.strokeStyle='#111';let dn=false,lx=0,ly=0;
const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
c.onpointerdown=e=>{dn=true;[lx,ly]=pos(e);c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!dn)return;const[nx,ny]=pos(e);x.beginPath();x.moveTo(lx,ly);x.lineTo(nx,ny);x.stroke();lx=nx;ly=ny;c._dirty=1};c.onpointerup=()=>dn=false}
function sgLoad(){sgInit();run('sigGet',{},sgDraw)}
function sgDraw(s){SG=s;$('sg-box').innerHTML=s.has?'등록됨 ('+E(s.kind)+', '+E(s.at)+') <img src="'+s.img+'" style="height:44px;vertical-align:middle;background:#fff;border-radius:6px;margin:0 6px"> <a href="#" onclick="sgDel();return false">지우기</a>':'아직 없음 — 아래에 손가락으로 서명하거나 도장 사진을 찍으세요'}
function sgClear(){const c=$('sg-c');c.getContext('2d').clearRect(0,0,c.width,c.height);c._dirty=0}
function sgTrim(c){const x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height).data;let a=c.width,b=c.height,e=0,f=0;for(let y=0;y<c.height;y++)for(let i=0;i<c.width;i++)if(d[(y*c.width+i)*4+3]>10){if(i<a)a=i;if(i>e)e=i;if(y<b)b=y;if(y>f)f=y}if(e<=a)return null;const o=document.createElement('canvas');o.width=e-a+16;o.height=f-b+16;o.getContext('2d').drawImage(c,a-8,b-8,o.width,o.height,0,0,o.width,o.height);return o}
function sgSave(kind,canvas){const c=canvas||$('sg-c');if(!canvas&&!c._dirty){toast('먼저 서명을 그려 주세요');return}const t=sgTrim(c);if(!t){toast('빈 그림이에요');return}run('sigSet',{b64:t.toDataURL('image/png').split(',')[1],kind:kind},s=>{sgDraw(s);if(!canvas)sgClear();toast(kind+' 저장 — 결재칸에 이걸로 찍혀요')})}
function sgPhoto(el){const f=el.files[0];el.value='';if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=async ()=>{const s=Math.min(1,400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);const g=x.getImageData(0,0,c.width,c.height),d=g.data;
for(let i=0;i<d.length;i+=4){const br=(d[i]+d[i+1]+d[i+2])/3,red=d[i]-(d[i+1]+d[i+2])/2;if(br>170&&red<40)d[i+3]=0;else if(red>=40){d[i]=Math.min(255,d[i]*1.1);d[i+3]=255}else d[i+3]=Math.min(255,(255-br)*1.6)}
x.putImageData(g,0,0);if(!(await uiC('배경을 지운 도장으로 저장할까요? (흰 배경에 또렷하게 찍은 사진일수록 잘 돼요)')))return;sgSave('도장',c)};im.src=r.result};r.readAsDataURL(f)}
async function sgDel(){if(!(await uiC('등록한 도장·서명을 지울까요?')))return;run('sigDel',{},sgDraw)}
function b64dl(f){const b=atob(f.b64),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const url=URL.createObjectURL(new Blob([u],{type:f.mime||'application/pdf'})),a=document.createElement('a');a.href=url;a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},3000)}
function lvDoc(no){if(typeof cdDocGo==='function'&&typeof cdDocOn==='function'&&cdDocOn()){cdDocGo('leave',{no:String(no||'')},null,'휴가신청서 만드는 중…');return}lvDocO(no)}
function lvDocO(no){toast('휴가신청서 만드는 중…',40000);run('hrLvDoc',{no:no},r=>{$('toast').style.display='none';if(r.pdfB64)b64dl({b64:r.pdfB64,name:r.name,mime:'application/pdf'});toast(''+E(r.title)+(r.tpl?' (회사 양식)':'')+' 받았어요'+(r.reported?' · 📨 '+E(r.reported)+'에게 보고':''),5000)})}

let FD=null,FDN='',FDS='';
function fdLoad(){run('fdList',{},L=>{FD=L;if(!L.length){$('fd-rooms').innerHTML='';$('fd-box').innerHTML='<div class="empty">볼 수 있는 공유폴더가 없어요'+(HR&&HR.me&&HR.me.all?' — 🗓근무 → 조직 설정에서 만들거나 연결하세요':'')+'</div>';return}if(!FDN||!L.some(f=>f.name===FDN))FDN=L[0].name;FDS='';fdDraw()})}
function fdDraw(){$('fd-rooms').innerHTML=FD.map((f,i)=>'<span class="chip2'+(f.name===FDN?' on':'')+'" style="font-size:12.5px;padding:5px 10px" onclick="FDN=FD['+i+'].name;FDS=\'\';fdDraw()">📁 '+E(f.name)+'</span>').join('');$('fd-box').innerHTML='<div class="sk"></div>';run('fdFiles',{name:FDN,sub:FDS},fdFiles)}
function fdFiles(r){window._fd=r;const sz=n=>n>1048576?(n/1048576).toFixed(1)+'MB':Math.max(1,Math.round(n/1024))+'KB';
$('fd-box').innerHTML=(r.sub?'<div class="it"><a href="#" onclick="FDS=\''+(r.up||'')+'\';fdDraw();return false">⬆ 위로</a> · <b>'+E(r.path)+'</b></div>':'')+'<div class="bt"><button class="sm" onclick="$(\'fd-f\').click()">⬆ 파일 올리기</button>'+(window.__CDP&&window.__CDP.toDrive&&r.files.length?'<button class="sm" onclick="fdExp()">⬇ 내 드라이브로 내보내기</button>':'')+'</div>'
+r.dirs.map((d,i)=>'<div class="it" onclick="FDS=window._fd.dirs['+i+'].id;fdDraw()"><div class="tx">📁 '+E(d.name)+'</div></div>').join('')
+(r.files.map((x,i)=>'<div class="it" onclick="fdGet('+i+')"><div class="tx">📄 '+E(x.name)+'</div><div class="mt">'+E(x.at)+(x.size?' · '+sz(x.size):'')+'</div></div>').join('')||'<div class="empty">파일 없음</div>')+'<div class="mt" style="margin-top:6px">지메일로 공유받은 사람은 PC의 구글 드라이브 앱에서 이 폴더를 내 컴퓨터 폴더처럼 쓸 수 있어요.</div>'}
function fdExp(){const r=window._fd,L=(r&&r.files||[]).slice(0,30),C=window.__CDP;if(!L.length||!C||!C.toDrive)return;const path=["시설ERP 공유폴더",FDN].concat(r.sub&&r.path?[r.path]:[]);let i=0,put=0,skip=0,bad=0,fid="";toast("내 드라이브로 보내는 중… 0/"+L.length,120000);const one=()=>{if(i>=L.length){toast("내 드라이브 ‘"+path.join("/")+"’에 "+put+"개 넣었어요"+(skip?" · 같은 이름 "+skip+"개는 건너뜀":"")+(bad?" · 못 넣은 것 "+bad+"개":""),8000);if(fid)window._fdUrl="https://drive.google.com/drive/folders/"+fid;return}const x=L[i++];run("fdGet",{name:FDN,sub:FDS,id:x.id},f=>{C.toDrive(path,f).then(o=>{fid=o.folder||fid;if(o.skip)skip++;else put++;toast("내 드라이브로 보내는 중… "+i+"/"+L.length,120000);one()},e=>{bad++;if(/auth/.test(String(e&&(e.code||e.message)||""))){toast("구글 연결이 끝났어요. 다시 연결한 뒤 한 번 더 눌러 주세요",8000);return}one()})})};C.token().then(one,()=>toast("구글 연결을 먼저 해 주세요",6000))}
function fdGet(i){const x=window._fd.files[i];toast('받는 중…',30000);run('fdGet',{name:FDN,sub:FDS,id:x.id},f=>{$('toast').style.display='none';b64dl(f)})}
function fdUp(el){const fs=[...el.files].slice(0,5);el.value='';if(fs.some(f=>f.size>10e6)){toast('10MB까지');return}toast('올리는 중…',60000);let n=0;fs.forEach(f=>{const rd=new FileReader();rd.onload=()=>run('fdUp',{name:FDN,sub:FDS,file:f.name,mime:f.type,b64:String(rd.result).split(',')[1]},r=>{if(++n===fs.length){fdFiles(r);toast('올렸어요')}});rd.readAsDataURL(f)})}

async function jnEdit(i){const j=i>=0?HR.journals[i]:{name:'',mode:'폴더',rooms:'',teams:'',words:'',on:true};const n=(await uiP('일지 이름 (예: 전기일지, 소방일지, 순찰일지)',j.name));if(!n||!n.trim())return;
let q={op:i>=0?'edit':'add',name:j.name||n.trim(),to:n.trim()};if(i<0||(await uiC('저장 위치를 바꿀까요? (취소=그대로)'))){const m=(await uiC('폴더 방식으로 할까요?\n확인=폴더 (그 안에 \'YYYY-MM 일지\' 파일을 달마다 자동 생성)\n취소=파일 방식 (파일 하나에 계속 쌓기)'))?'폴더':'파일';const u=(await uiP(m+' — 연결할 구글 드라이브 '+(m==='폴더'?'폴더':'파일')+' 링크 (비우면 새로 만들어요)',''));if(u===null)return;q.mode=m;if(u.trim())q.url=u.trim();else q.create=true}else q.mode=j.mode;
const r=(await uiP('어느 대화방 글을 넣을까요? (쉼표, 비우면 전부)\n방: '+(HR.rooms||[]).map(x=>x.name).join(', '),j.rooms));if(r===null)return;const t=(await uiP('어느 팀 사람 글만? (쉼표, 비우면 전부)\n팀: '+HR.org.parts.map(p=>p.name).join(', '),j.teams));if(t===null)return;const w=(await uiP('이 단어가 들어간 글만 (쉼표, 비우면 일지로 분류된 글 전부)\n예) 소방, 감지기, 소화기',j.words));if(w===null)return;
q.rooms=r;q.teams=t;q.words=w;q.on=true;run('hrjnSet',q,h=>{hrDraw(h);toast('일지 설정 저장')})}
async function jnDel(i){const j=HR.journals[i];if(!(await uiC(j.name+' 설정을 지울까요? (파일·폴더는 드라이브에 그대로 남아요)')))return;run('hrjnSet',{op:'del',name:j.name},h=>{hrDraw(h);toast('지웠어요')})}
function jnMv(i,d){run('hrjnMove',{name:HR.journals[i].name,dir:d},h=>{hrDraw(h)})}
async function fdEdit(i){const f=i>=0?HR.folders[i]:{name:'',target:'전체'};const n=(await uiP('공유폴더 이름 (예: 전기팀 자료, 도면, 점검표)',f.name));if(!n||!n.trim())return;let op='edit',url='';
if(i<0){op=(await uiC('새 폴더를 만들까요? (확인=새로 만들기 / 취소=기존 드라이브 폴더 연결)'))?'create':'link';if(op==='link'){url=(await uiP('연결할 구글 드라이브 폴더 링크',''));if(!url)return}}
const t=(await uiP('볼 수 있는 사람 (쉼표: 전체 / 관리자 / 팀:이름 / 조:이름 / 사람 이름)',f.target));if(!t)return;run('fdSet',{op:op,name:f.name||n.trim(),to:n.trim(),url:url,target:t},()=>{run('hrMe',{},hrDraw);toast('공유폴더 저장')})}
async function fdDel(i){const f=HR.folders[i];if(!(await uiC(f.name+' 연결을 끊을까요? (드라이브 폴더와 파일은 그대로)')))return;run('fdSet',{op:'del',name:f.name},()=>{run('hrMe',{},hrDraw)})}
async function fdShare(i){const f=HR.folders[i];if(!(await uiC(f.name+'\n대상 팀원 중 지메일이 등록된 사람을 드라이브 편집자로 추가할까요? (구글이 공유 알림 메일을 보내요)')))return;run('fdShare',{name:f.name},r=>{toast('공유: '+r.shared.length+'명'+(r.skipped?' · 지메일 없음 '+r.skipped+'명':''),5000);run('hrMe',{},hrDraw)})}


let GD=null,GDC='전체',GDO='';
function gdLoad(){run('gdList',{},gdDraw)}
function gdDraw(g){GD=g;const cats=['전체'].concat([...new Set(g.list.map(x=>x.cat))]);if(cats.indexOf(GDC)<0)GDC='전체';
$('gd-cats').innerHTML=cats.map(c=>'<span class="chip2'+(c===GDC?' on':'')+'" style="font-size:12.5px;padding:5px 10px" onclick="GDC=\''+EJ(c).replace(/'/g,'')+'\';gdDraw(GD)">'+E(c)+'</span>').join('');
const L=g.list.filter(x=>GDC==='전체'||x.cat===GDC);
$('gd-box').innerHTML=(g.mustLeft?'<div class="it y"><div class="tx">필독 '+g.mustLeft+'개가 남았어요 — 읽고 "읽었어요"를 눌러 주세요</div></div>':'')
+(L.map(x=>{const i=g.list.indexOf(x);return '<div class="it'+(x.must&&!x.read?' y':x.read?' g':'')+'"><div class="tx" onclick="GDO=GDO===\''+EJ(x.no)+'\'?\'\':\''+EJ(x.no)+'\';gdDraw(GD)"><b>'+E(x.title)+'</b> <span class="mt">['+E(x.cat)+']'+(x.must?' · 필독':'')+(x.read?' · ✅ 읽음':'')+'</span></div>'
+(GDO===x.no?'<div style="white-space:pre-wrap;margin:8px 0;font-size:14px">'+E(x.body)+'</div>'+(!x.read?'<div class="bt"><button class="g sm" onclick="gdRead(\''+EJ(x.no)+'\')">읽었어요</button></div>':'')
+(g.all?'<div class="mt">대상: '+E(x.target)+(x.must?' · 안 읽은 사람: '+(x.unread.length?E(x.unread.join(', ')):'없음'):' · 읽은 사람 '+x.readers+'명')+'</div><div class="bt"><button class="m sm" onclick="gdMv(\''+EJ(x.no)+'\',-1)">▲</button><button class="m sm" onclick="gdMv(\''+EJ(x.no)+'\',1)">▼</button><button class="sm" onclick="gdEdit('+i+')">수정</button><button class="r sm" onclick="gdDel(\''+EJ(x.no)+'\')">삭제</button></div>':''):'')+'</div>'}).join('')||'<div class="empty">아직 글이 없어요'+(g.all?' — 아래 기본 안내서를 넣어 보세요':'')+'</div>')
+(g.all?'<div class="bt"><button class="sm" onclick="gdEdit(-1)">+ 글 쓰기</button><button class="m sm" onclick="gdSeed()">기본 안내서 넣기</button></div>'+(g.people.length?'<div class="mt" style="margin-top:6px">필독 남은 사람: '+g.people.map(p=>E(p.name)+' '+p.left).join(' · ')+'</div>':''):'')}
function gdRead(no){run('gdRead',{no:no},g=>{gdDraw(g);toast('확인했어요')})}
function gdMv(no,d){run('gdMove',{no:no,dir:d},gdDraw)}
async function gdDel(no){if(!(await uiC('이 글을 지울까요?')))return;run('gdSet',{op:'del',no:no},gdDraw)}
async function gdSeed(){if(!(await uiC('기본 안내서(민원 처리·인수인계·신입 적응·비상 대응·앱 사용법)를 넣을까요? 현장에 맞게 고쳐 쓰세요')))return;run('gdSeed',{},g=>{gdDraw(g);toast('넣었어요. 현장에 맞게 고쳐 주세요')})}
async function gdEdit(i){const x=i>=0?GD.list[i]:{no:'',cat:'신입 적응',title:'',body:'',target:'전체',must:false};const c=(await uiP('분류 (예: 민원 처리, 인수인계, 신입 적응, 비상 대응, 설비 위치)',x.cat));if(!c)return;const t=(await uiP('제목',x.title));if(!t)return;
const b=(await uiP('내용 (줄바꿈은 그대로 저장돼요. 길면 나중에 고쳐도 돼요)',x.body));if(b===null)return;const tg=(await uiP('볼 사람 (전체 / 관리자 / 팀:이름 / 조:이름 / 사람 이름, 쉼표)',x.target||'전체'));if(!tg)return;const m=(await uiC('필독으로 할까요? (확인=필독, 읽음 확인을 받아요)'));
run('gdSet',{op:i>=0?'edit':'add',no:x.no,cat:c,title:t,body:b,target:tg,must:m},g=>{gdDraw(g);toast('저장했어요')})}


function otDraw(h){const o=h.ot;if(!o)return;try{otBrk(1)}catch(e){}if(!$('ot-d').value)$('ot-d').value=D10();const ks=$('ot-k'),kv=ks.value;ks.innerHTML=o.kinds.map(k=>'<option'+(k.name===kv?' selected':'')+'>'+E(k.name)+'</option>').join('');if(!$('ot-p').options.length){$('ot-p').innerHTML=o.pays.map(x=>'<option>'+x+'</option>').join('');otKind()}
const ns=$('ot-n');if(o.who&&o.who.length>1){ns.classList.remove('hide');const nv=ns.value||h.me.name;ns.innerHTML=o.who.map(n=>'<option'+(n===nv?' selected':'')+'>'+E(n)+'</option>').join('')}
$('ot-dh').textContent='대휴 '+o.dh.left+'일 남음 (적립 '+o.dh.got+' · 사용 '+o.dh.used+', '+o.dh.per+'시간=1일)';
$('ot-mine').innerHTML=(o.mine.length?'<div class="mt" style="margin-top:8px">내 특근</div>':'')+o.mine.slice(0,8).map(x=>'<div class="it'+(x.st==='승인'?' g':x.st==='신청'?' y':'')+'"><div class="tx">'+E(x.date.slice(5))+' '+E(x.from)+'~'+E(x.to)+' <b>'+x.hours+'h</b> '+E(x.kind)+' · '+E(x.pay)+' <b>'+E(x.st)+'</b>'+(x.name!==h.me.name?' <span class="mt">('+E(x.name)+')</span>':'')+'</div>'+(x.what?'<div class="mt">'+E(x.what)+'</div>':'')+((x.st==='신청'||x.st==='승인')?'<div class="bt"><button class="m sm" onclick="otAct(\''+EJ(x.no)+'\',\'취소\')">취소</button></div>':'')+'</div>').join('');
let a='';if(o.pending.length)a+='<div class="mt" style="margin-top:8px">특근 승인 대기 '+o.pending.length+'건</div>'+o.pending.map(x=>'<div class="it y"><div class="tx"><b>'+E(x.name)+'</b> '+E(x.date.slice(5))+' '+E(x.from)+'~'+E(x.to)+' '+x.hours+'h '+E(x.kind)+'</div><div class="mt">'+E(x.what||'')+(x.log?' · 결재: '+E(x.log):'')+'</div><div class="bt"><select id="op-'+x.no+'" style="flex:0 0 90px;min-height:34px;padding:4px">'+o.pays.map(p=>'<option'+(p===x.pay?' selected':'')+'>'+p+'</option>').join('')+'</select><button class="g sm" onclick="otAct(\''+EJ(x.no)+'\',\'승인\')">승인</button><button class="r sm" onclick="otAct(\''+EJ(x.no)+'\',\'반려\')">반려</button></div></div>').join('');
if(o.month)a+='<div class="mt" style="margin-top:8px">이번 달 특근 (확정)</div>'+(o.month.map(m=>'<div class="mt">• '+E(m.name)+' '+m.hours+'시간'+(m.pay?' (특근비 '+m.pay+'h)':'')+' · 대휴 잔여 '+m.dh+'일</div>').join('')||'<div class="mt">없음</div>')+'<div class="bt"><input id="ot-ym" type="month" style="flex:0 0 150px"><button class="sm" onclick="otRep()">📄 월 특근 현황 (본사 보고)</button></div>';
$('ot-adm').innerHTML=a;if($('ot-ym')&&!$('ot-ym').value)$('ot-ym').value=D10().slice(0,7)}
function otKind(){const k=((HR&&HR.ot&&HR.ot.kinds)||[]).find(x=>x.name===$('ot-k').value);if(k)$('ot-p').value=k.pay}
function otNew(){try{return !window.__SL||!!(window.__svAtLeast&&window.__svAtLeast('20261219e'))}catch(e){return false}}
function otBrk(auto){const f=$('ot-f'),t=$('ot-t'),b=$('ot-b'),o=$('ot-bk');if(!f||!t||!b)return;const nw=otNew(),rw=$('ot-br');if(rw)rw.style.display=nw?'':'none';if(o)o.style.display=nw?'':'none';if(!nw){if(o)o.textContent='';return}const m=s=>{const x=/^([0-9]{1,2}):([0-9]{2})$/.exec(String(s||''));return x?(+x[1])*60+(+x[2]):null},a=m(f.value),z=m(t.value);if(a==null||z==null){if(o)o.textContent='';return}let d=z-a;if(d<=0)d+=1440;if(auto&&!b.dataset.me)b.value=d>=480?60:d>=240?30:0;let k=Math.max(0,Math.min(d,Math.round(+b.value||0)));const h=Math.round((d-k)/30)/2;if(o)o.textContent='근무 '+h+'시간'+(k?' (쉬는 시간 '+k+'분 뺌)':' (쉬는 시간 없음)')}
setTimeout(()=>{try{['ot-f','ot-t'].forEach(i=>{const e=$(i);if(e)e.addEventListener('change',()=>otBrk(1))});otBrk(1)}catch(e){}},0);
async function otReq(){const p={act:'신청',brk:$('ot-b')&&otNew()?String(Math.max(0,Math.round(+$('ot-b').value||0))):undefined,date:$('ot-d').value,from:$('ot-f').value,to:$('ot-t').value,kind:$('ot-k').value,pay:$('ot-p').value,what:$('ot-w').value,name:$('ot-n').classList.contains('hide')?'':$('ot-n').value};if(!p.date||!p.from||!p.to){toast('날짜·시간을 넣으세요');return}if(!(await uiC((p.name||'내')+' 특근 '+p.date+' '+p.from+'~'+p.to+(+p.brk?' (쉬는 시간 '+p.brk+'분 뺌)':'')+' ('+p.kind+', '+p.pay+') 올릴까요?')))return;run('hrOt',p,(S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return h=>{hrDraw(h);K('ot-w');toast('특근을 올렸어요')}})(['ot-w'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{})))}
async function otAct(no,act){if(!(await uiC('특근 '+act+' 할까요?')))return;const s=$('op-'+no);run('hrOt',{no:no,act:act,pay:s?s.value:''},h=>{hrDraw(h);rsLoad();toast(act+' 완료')})}
function otRep(){needSig('특근현황',s=>otRep2(s))}
function otRep2(s){cdDocGo('ot',{ym:$('ot-ym')?$('ot-ym').value:'',sig:s||''},function(){otRep2o(s)},'특근 현황 만드는 중…')}
function otRep2o(s){toast('특근 현황 만드는 중…',60000);run('hrOtReport',{ym:$('ot-ym').value,sig:s},r=>{$('toast').style.display='none';toast(E(r.title)+' — '+r.n+'건 '+r.total+'시간'+(r.tpl?' (회사 양식)':'')+(r.reported?' · 📨 '+E(r.reported)+'에게 보고':''),5000);if(r.url)window.open(r.url,'_blank')})}


function signPad(title,cb,skip){const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:50;display:flex;align-items:flex-end;justify-content:center';
o.innerHTML='<div style="background:#fff;color:#111;width:100%;max-width:640px;border-radius:20px 18px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom))"><b>✒️ '+E(title)+'</b><div style="font-size:12.5px;color:#666;margin:4px 0 8px">아래 칸에 손가락으로 직접 서명하세요. 이 서류에만 쓰이고 서명 기록이 남아요.</div><canvas width="700" height="260" style="width:100%;height:150px;border:1px dashed #bbb;border-radius:12px;touch-action:none;background:#fff"></canvas><div style="display:flex;gap:6px;margin-top:8px"><button style="flex:1;background:#4b5563">지우기</button><button style="flex:1;background:#6b7280">취소</button><button style="flex:2;background:#16a34a">서명 완료</button>'+(skip?'<button class="sp-skip" style="flex:1;background:#94a3b8">서명 없이</button>':'')+'</div></div>';
document.body.appendChild(o);const c=o.querySelector('canvas'),x=c.getContext('2d');x.lineWidth=6;x.lineCap='round';x.strokeStyle='#111';let dn=false,lx=0,ly=0,dirty=false;const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
c.onpointerdown=e=>{dn=true;[lx,ly]=pos(e);c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!dn)return;const[nx,ny]=pos(e);x.beginPath();x.moveTo(lx,ly);x.lineTo(nx,ny);x.stroke();lx=nx;ly=ny;dirty=true};c.onpointerup=()=>dn=false;
const bs=o.querySelectorAll('button');bs[0].onclick=()=>{x.clearRect(0,0,c.width,c.height);dirty=false};bs[1].onclick=()=>{o.remove();if(typeof toast==='function')toast('서명을 취소했어요 — 서류는 만들지 않았어요')};if(skip&&bs[3])bs[3].onclick=()=>{o.remove();cb('')};
bs[2].onclick=()=>{if(!dirty){toast('서명을 해 주세요');return}const d=x.getImageData(0,0,c.width,c.height).data;let a=c.width,b=c.height,e2=0,f=0;for(let y=0;y<c.height;y++)for(let i=0;i<c.width;i++)if(d[(y*c.width+i)*4+3]>10){if(i<a)a=i;if(i>e2)e2=i;if(y<b)b=y;if(y>f)f=y}
const t=document.createElement('canvas');t.width=e2-a+16;t.height=f-b+16;t.getContext('2d').drawImage(c,a-8,b-8,t.width,t.height,0,0,t.width,t.height);o.remove();cb(t.toDataURL('image/png').split(',')[1])}}
function needSig(doc,cb){const m=(window.SIGM||{})[doc];if(m==='직접서명')signPad(doc+' — 직접 서명',cb,/^(재고|교대인계|순찰기록|원상복구)$/.test(doc));else cb('')}

function lcAddM(d,n){const x=new Date(d.getFullYear(),d.getMonth()+n,1),l=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();x.setDate(Math.min(d.getDate(),l));return x}
function lcYmd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function lcCalc(){const v=$('lc-j').value,box=$('lc-r');if(!v){box.textContent='';return}const j=new Date(v+'T00:00:00'),t=new Date(D10()+'T00:00:00'),fy=(HR&&HR.leaveBasis)==='회계연도',D=n=>Math.min(25,15+Math.floor((n-1)/2)),db=(a,b)=>Math.round((b-a)/864e5);
if(t<j){box.textContent='입사 전이에요';return}let out='';
if(!fy){let y=0;while(lcAddM(j,12*(y+1))<=t)y++;if(!y){let m=0;while(m<11&&lcAddM(j,m+1)<=t)m++;out='입사 1년 미만 → 지금 '+m+'일 (매달 개근마다 1일, 최대 11일). 1년 되는 '+lcYmd(lcAddM(j,12))+'에 15일'}else out='근속 '+y+'년 → 올해 '+D(y)+'일 (다음 '+lcYmd(lcAddM(j,12*(y+1)))+'부터 '+D(y+1)+'일)'}
else{const fs=String((HR&&HR.fyStart)||'01-01').split('-'),fm=+fs[0]-1,fd=+fs[1];let F1=new Date(j.getFullYear(),fm,fd);while(F1<=j)F1=lcAddM(F1,12);const ann=lcAddM(j,12),mi=(a,b)=>{let c=0;for(let k=1;k<=11;k++){const d=lcAddM(j,k);if(d>=a&&d<b&&d<ann&&d<=t)c++}return c};
if(t<F1){const m=mi(j,F1);out='회계연도 기준 · 입사 첫해 지금 '+m+'일, '+lcYmd(F1)+'에 비례 '+(Math.round(15*db(j,F1)/365*10)/10)+'일'}else{let k=1;while(lcAddM(F1,12*k)<=t)k++;if(k===1){const pro=Math.round(15*db(j,F1)/365*10)/10,m=mi(F1,lcAddM(F1,12));out='회계연도 기준 · 비례 '+pro+'일'+(m?' + 월 개근 '+m+'일':'')}else out='회계연도 기준 · '+(k-1)+'년차 '+D(k-1)+'일'}}
box.textContent=out+' (출근율 80%·개근 가정)'}
function hrJoinSet(v){if(!v)return;run('hrSet',{join:v},h=>{hrDraw(h);toast('입사일을 저장하고 연차를 다시 계산했어요');if(!$('rt-j').value){$('rt-j').value=v;rtCalc(1)}})}
function sgModeDraw(h){if(!h.me.all&&(h.me.areas||[]).indexOf('서명')<0)return'';const L=Object.keys(h.signModes||{});const cv=k=>((h.cust||[]).find(c=>c.key===k)||{}).val==='Y';return '<div class="it b"><div class="tx"><b>👑 마스터 규칙</b></div><div class="mt"><span class="chip2'+(cv('모든서류직접서명')?' on':'')+'" onclick="mRule(\'모든서류직접서명\','+!cv('모든서류직접서명')+')">모든 서류 직접 서명</span><span class="chip2'+(cv('서류직접보고')?' on':'')+'" onclick="mRule(\'서류직접보고\','+!cv('서류직접보고')+')">서류 만들면 바로 윗사람에게 보고</span></div></div><div class="it"><div class="tx"><b>✒️ 서명 방식</b> <span class="mt">기본은 모든 서류 직접 서명(매번 손으로) · 자동 도장은 여기서 고른 서류만'+(cv('모든서류직접서명')?' · 지금은 마스터 규칙으로 전부 직접 서명':'')+'</span></div>'+L.map(d=>'<div class="mt">'+E(d)+': '+['등록도장','직접서명','없음'].map(m=>'<span class="chip2'+(h.signModes[d]===m?' on':'')+'" onclick="sgMode(\''+EJ(d)+'\',\''+EJ(m)+'\')">'+(m==='등록도장'?'자동 도장':m==='직접서명'?'직접 서명만':'없음')+'</span>').join('')+'</div>').join('')+'</div>'}
function mRule(k,on){run('hrCust',{op:'set',key:k,val:on?'Y':'N'},h=>{hrDraw(h);toast((k==='모든서류직접서명'?'모든 서류 직접 서명 ':'서류 바로 보고 ')+(on?'켬':'끔'))})}
function sgMode(d,m){run('hrSignMode',{doc:d,mode:m},h=>{hrDraw(h);toast(d+': '+m)})}
async function jnPrint(i){const j=HR.journals[i];const ym=(await uiP(j.name+' 출력할 달 (YYYY-MM)',D10().slice(0,7)));if(!ym)return;needSig('일지',s=>{if(cdDocOn()){cdDocGo('jn',{name:j.name,ym:ym,sig:s||''},null,'일지 출력 중…');return}toast('일지 출력 중…',60000);run('hrjnPrint',{name:j.name,ym:ym,sig:s},r=>{$('toast').style.display='none';b64dl({b64:r.b64,name:r.name,mime:'application/pdf'});toast(r.n+'건 출력'+(r.reported?' · 📨 '+E(r.reported)+'에게 보고':''),5000)})})}


const DLG=['조직','결재','서명','맞춤','근무패턴','근무조','톡방','일지','공유폴더','안내서','업무분장'];
function dlgDraw(h){return '<div class="it b"><div class="tx"><b>🔑 권한 위임</b> <span class="mt">설정 영역별로 맡기기 · 기한 · 회수</span></div>'+(h.me.delegs||[]).map((d,i)=>'<div class="mt">• <b>'+E(d.name)+'</b>: '+E(d.areas.join(', '))+(d.until?' · ~'+E(d.until):'')+(d.expired?' <span style="color:var(--r)">(기한 지남)</span>':'')+' <a href="#" onclick="dlgEdit('+i+');return false">수정</a> <a href="#" onclick="dlgDel('+i+');return false">회수</a></div>').join('')+'<div class="bt"><button class="sm" onclick="dlgEdit(-1)">+ 위임하기</button></div><div class="mt">책임자 지정·권한 주기·위임·초기화·구독 좌석은 책임자만 해요.</div></div>'}
async function dlgEdit(i){const d=i>=0?HR.me.delegs[i]:{name:'',areas:[],until:''};const n=i>=0?d.name:(await uiP('누구에게 맡길까요?\n팀원: '+HR.members.join(', ')));if(!n)return;
const a=(await uiP('맡길 영역 (쉼표로)\n'+DLG.join(', '),d.areas.join(', ')));if(!a)return;const u=(await uiP('기한 (YYYY-MM-DD, 비우면 계속)',d.until||''));if(u===null)return;
run('hrDeleg',{op:'set',name:n.trim(),areas:a,until:u},h=>{hrDraw(h);toast(n+'에게 위임했어요')})}
async function dlgDel(i){const d=HR.me.delegs[i];if(!(await uiC(d.name+'의 위임을 회수할까요?')))return;run('hrDeleg',{op:'del',name:d.name},h=>{hrDraw(h);toast('회수했어요')})}
function orgGate(h){if(h.me.all)return;const A=k=>(h.me.areas||[]).indexOf(k)>=0,box=$('org-box');
const top=[['책임자','__'],['위임받은','keep'],['마스터 규칙','__'],['서명 방식','서명'],['결재 단계','결재'],['구독','__']],inner={'근무패턴':'근무패턴','📒 일지':'일지','📁 공유폴더':'공유폴더','톡방':'톡방','근무조':'근무조'};
[...box.children].forEach(el=>{const b=el.querySelector('b'),t=b?b.textContent:'';
if(el.classList.contains('it')){const m=top.find(x=>t.indexOf(x[0])>=0);if(m){if(m[1]==='__'||(m[1]!=='keep'&&!A(m[1])))el.style.display='none';return}
if(t.indexOf('현장 맞춤')>=0){let cur='';[...el.children].forEach(c=>{const cb=c.querySelector&&c.querySelector('b'),ct=cb?cb.textContent.trim():'';const k=Object.keys(inner).find(x=>ct===x);
if(k&&c.style.marginTop)cur=inner[k];else if(c.getAttribute&&/custEdit/.test(c.getAttribute('onclick')||''))cur='맞춤';else if(c.classList&&c.classList.contains('bt')&&/초기화/.test(c.textContent))cur='__';else if(c.classList&&c.classList.contains('tx'))return;
if(cur&&(cur==='__'||!A(cur)))c.style.display='none'});return}
if(!A('조직'))el.style.display='none';return}
if(el.classList.contains('bt')&&/파트 추가/.test(el.textContent)&&!A('조직'))el.style.display='none';
if(el.classList.contains('mt')&&!A('조직'))el.style.display='none'})}


let BKD=null,BKN='',BKGONE=false;
function bkLoad(){run('bkList',{book:BKN},bkSet)}
function bkSet(r){BKD=r;BKN=r.book;$('bk-books').innerHTML=r.books.map((b,i)=>'<span class="chip2'+(b.name===BKN?' on':'')+'" style="font-size:12.5px;padding:5px 10px" onclick="BKN=BKD.books['+i+'].name;bkLoad()">'+(b.kind==='비품'?'🧰 ':'📦 ')+E(b.name)+'</span>').join('')+(r.admin?'<span class="chip2" style="font-size:12.5px;padding:5px 10px" onclick="bkBooks()">⚙ 장부</span>':'');
const cs=$('bk-c'),cv=cs.value;cs.innerHTML='<option value="">전체 분류</option>'+r.cats.map(c=>'<option'+(c===cv?' selected':'')+'>'+E(c)+'</option>').join('');bkDraw()}
function bkBuy(x){const n=x['구매처']||'',u=String(x['구매링크']||'');const ok=u.indexOf('https://')===0&&!/[ "'<>]/.test(u);if(!n&&!ok)return '';return ' · 구매처 '+(ok?'<a href="'+E(u)+'" target="_blank" rel="noopener noreferrer" style="font-weight:700">'+E(n||'링크')+' 열기</a>':E(n))}
function bkDraw(){const r=BKD;if(!r)return;const q=$('bk-q').value.trim(),c=$('bk-c').value,eq=r.kind==='비품';
const L=r.items.map((x,i)=>[x,i]).filter(p=>(!c||p[0]['분류']===c)&&(!q||(p[0]['품목']+p[0]['위치']+p[0]['보관자']+p[0]['메모']).indexOf(q)>=0)&&(q||BKGONE||p[0]['상태']!=='폐기'));const GN=r.items.filter(x=>x['상태']==='폐기').length;
const low=x=>x['최소']!==''&&+x['수량']<=+x['최소'];
$('bk-box').innerHTML=(r.admin?'<div class="bt"><button class="sm" onclick="bkEdit(-1)">+ 품목</button><button class="m sm" onclick="bkLog(\'\')">기록 보기</button></div>':'<div class="bt"><button class="m sm" onclick="bkLog(\'\')">기록 보기</button></div>')
+(GN&&!q?'<div class="mt" style="margin:2px 4px 6px"><a href="#" onclick="BKGONE=!BKGONE;bkDraw();return false">'+(BKGONE?'폐기 '+GN+'개 접기':'폐기한 품목 '+GN+'개 보기')+'</a></div>':'')+(L.map(p=>{const x=p[0],i=p[1];return '<div class="it'+(low(x)||x['상태']==='분실'?' r':x['보관자']?' y':'')+'"><div class="tx"><b>'+E(x['품목'])+'</b> <span class="mt">'+[x['분류'],x['위치']].filter(v=>v).map(E).join(' · ')+'</span></div>'
+'<div class="mt">'+(eq?'수량 '+E(x['수량']||'1')+(x['단위']?E(x['단위']):'')+' · 상태 <b>'+E(x['상태']||'정상')+'</b>'+(x['보관자']?' · 📍 '+E(x['보관자'])+' 보관 중':''):'<span style="font-size:17px;font-weight:700;color:var(--tx)">'+E(x['수량'])+' '+E(x['단위'])+'</span>'+(x['최소']!==''?' · 최소 '+E(x['최소']):'')+(low(x)?' <b style="color:var(--r)">부족</b>':'')+bkBuy(x))+r.extra.filter(k=>x[k]).map(k=>' · '+E(k)+' '+E(x[k])).join('')+(x['메모']?' · '+E(x['메모']):'')+'</div>'
+'<div class="bt">'+(eq?(x['보관자']?'<button class="g sm" onclick="bkLend('+i+',\'반납\')">반납</button>':'<button class="sm" onclick="bkLend('+i+',\'대여\')">대여</button>')+'<button class="m sm" onclick="bkState('+i+')">상태</button>':'<button class="r sm" onclick="bkMv('+i+',-1)">− 씀</button><button class="g sm" onclick="bkMv('+i+',1)">+ 들어옴</button>')+'<button class="m sm" onclick="bkLog(\''+EJ(x['품목']).replace(/'/g,'')+'\')">기록</button>'+(r.admin?'<button class="m sm" onclick="bkEdit('+i+')">수정</button>':'')+'</div></div>'}).join('')||'<div class="empty">품목 없음'+(r.admin?' — + 품목으로 추가':'')+'</div>')}
async function bkMv(i,s){const x=BKD.items[i];const n=(await uiP(x['품목']+' '+(s<0?'사용':'입고')+' 수량','1'));if(n===null)return;const d=Math.abs(+n)*s;if(!d){toast('숫자를 넣으세요');return}const m=(await uiP(s<0?'어디에 썼나요? (선택, 예: 812호 전등)':'메모 (선택, 예: 거래처·가격)',''))||'';run('bkMove',{book:BKN,name:x['품목'],d:d,memo:m},r=>{bkSet(r);toast(E(x['품목'])+' '+(d>0?'+':'')+d)})}
async function bkLend(i,op){const x=BKD.items[i];let to='';if(op==='대여'){to=(await uiP(x['품목']+' — 누가 가져가나요?',BKD.me));if(!to)return}const m=(await uiP('메모 (선택, 예: 812호 작업용)',''))||'';run('bkLend',{book:BKN,name:x['품목'],op:op,to:to,memo:m},r=>{bkSet(r);toast(E(x['품목'])+' '+op)})}
async function bkState(i){const x=BKD.items[i];const s=(await uiP(x['품목']+' 상태: '+BKD.states.join(' / '),x['상태']||'정상'));if(!s)return;const m=(await uiP('메모 (선택)',''))||'';run('bkState',{book:BKN,name:x['품목'],state:s.trim(),memo:m},r=>{bkSet(r);toast('상태: '+s)})}
async function bkEdit(i){const x=i>=0?BKD.items[i]:{},f={};const flds=['품목','분류','수량','단위','최소','위치','메모'].concat(BKD.extra);if(BKD.kind==='비품'){const k=flds.indexOf('최소');if(k>=0)flds.splice(k,1)}
for(const k of flds){const hint=k==='분류'&&BKD.cats.length?' ('+BKD.cats.join('/')+')':k==='최소'?' (이하면 부족 알림, 비우면 없음)':'';const v=(await uiP(k+hint,x[k]||(k==='단위'?'개':'')));if(v===null)return;f[k]=v}
run('bkSave',{book:BKN,row:i>=0?x.row:'',f:f},r=>{bkSet(r);toast('저장했어요')});
}
function bkLog(n){run('bkLog',{book:BKN,name:n},L=>{$('bk-box').innerHTML='<div class="bt"><button class="m sm" onclick="bkDraw()">← 목록</button></div><div class="mt">'+E(BKN)+(n?' · '+E(n):'')+' 기록 (최근 50)</div>'+(L.map(x=>'<div class="it"><div class="tx">'+E(x.at.slice(5))+' '+E(x.item)+' <b>'+E(x.kind)+'</b>'+(x.qty?' '+E(x.qty):'')+(x.left!==''?' → '+E(x.left):'')+'</div><div class="mt">'+E(x.who)+(x.memo?' · '+E(x.memo):'')+'</div></div>').join('')||'<div class="empty">기록 없음</div>')})}
function bkBooks(){const B=BKD.books;const h='<div class="mt">장부 설정 — 순서·이름·종류·추가칸·분류</div>'+B.map((b,i)=>'<div class="it"><div class="tx">'+(b.kind==='비품'?'🧰':'📦')+' <b>'+E(b.name)+'</b> <span class="mt">'+E(b.kind)+(b.extra.length?' · 칸: '+E(b.extra.join(', ')):'')+(b.cats.length?' · 분류: '+E(b.cats.join(', ')):'')+'</span></div><div class="bt"><button class="m sm" onclick="bkBk(\'move\','+i+',-1)">▲</button><button class="m sm" onclick="bkBk(\'move\','+i+',1)">▼</button><button class="sm" onclick="bkBk(\'edit\','+i+')">수정</button><button class="r sm" onclick="bkBk(\'del\','+i+')">삭제</button></div></div>').join('')+'<div class="bt"><button onclick="bkBk(\'add\',-1)">+ 장부 추가</button><button class="m" onclick="bkDraw()">← 목록</button></div><div class="mt">예) 소모품(전구·필터), 비품(공구·무전기), 열쇠함, 소방 예비품. 추가칸 예) 구입일, 점검일, 제조번호, 거래처</div>';$('bk-box').innerHTML=h}
async function bkBk(op,i,d){const b=i>=0?BKD.books[i]:{name:'',kind:'소모품',extra:[],cats:[]};let q={op:op,name:b.name};
if(op==='move')q.dir=d;else if(op==='del'){if(!(await uiC(b.name+' 장부를 목록에서 뺄까요? (기록은 남아요)')))return}
else{const n=(await uiP('장부 이름',b.name));if(!n)return;const k=(await uiC('비품 장부인가요? (확인=비품: 대여·반납·상태 / 취소=소모품: 입고·사용·최소수량)'))?'비품':'소모품';const ex=(await uiP('추가 칸 (쉼표, 예: 구입일, 점검일, 제조번호)',b.extra.join(', ')));if(ex===null)return;const cs=(await uiP('분류 (쉼표, 예: 전기, 설비, 소방, 청소)',b.cats.join(', ')));if(cs===null)return;q.op=op==='add'?'add':'edit';q.to=n.trim();q.kind=k;q.extra=ex;q.cats=cs}
run('bkBook',q,r=>{bkSet(r);if(op!=='move')toast('장부 저장');else bkBooks()})}

function rlDraw(h){if(!h.me.all&&(h.me.areas||[]).indexOf('조직')<0)return'';return '<div class="it"><div class="tx"><b>📤 보고선</b> <span class="mt">누가 → 어디로 (팀원은 앱 보고, 본사·회장은 메일)</span></div>'+(h.rlines||[]).map((r,i)=>'<div class="mt">• <b>'+E(r.who)+'</b> → '+E(r.to)+' <a href="#" onclick="rlEdit('+i+');return false">수정</a> <a href="#" onclick="rlDel('+i+');return false">삭제</a></div>').join('')+'<div class="bt"><button class="sm" onclick="rlEdit(-1)">+ 보고선</button></div><div class="mt">\'책임자\'로 정하면 책임자·소유자·관리자 모두에게 적용. 받는 곳 예) 이소장, 본사:hq@company.com, 회장:ceo@company.com</div></div>'}
async function rlEdit(i){const r=i>=0?HR.rlines[i]:{who:'',to:''};const w=i>=0?r.who:(await uiP('보내는 사람 (팀원 이름, 또는 \'책임자\')\n팀원: '+HR.members.join(', '),'책임자'));if(!w)return;const t=(await uiP(w+' 의 보고 받을 곳 (쉼표, 첫 번째가 기본)\n팀원 이름 또는 표시이름:메일주소',r.to));if(!t)return;run('hrRL',{op:'set',who:w.trim(),to:t},h=>{hrDraw(h);toast('보고선 저장')})}
async function rlDel(i){const r=HR.rlines[i];if(!(await uiC(r.who+' 보고선을 지울까요? (기본: 파트 담당 → 책임자)')))return;run('hrRL',{op:'del',who:r.who},h=>{hrDraw(h)})}


function mic(id){if(window.FacAndroid){try{FacAndroid.startVoice();toast('말씀하세요',8000);let n=0;const t=setInterval(()=>{const v=FacAndroid.takeVoice();if(v!=null||++n>120){clearInterval(t);if(v){const el=$(id);el.value=(el.value?el.value+' ':'')+v;toast('받아 적었어요')}}},300)}catch(e){toast('음성 인식 실패')}return}const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){toast('이 브라우저는 음성 인식이 안 돼요. 키보드의 마이크 버튼으로 말해 주세요',5000);return}const r=new R();r.lang='ko-KR';r.interimResults=false;toast('말씀하세요',8000);r.onresult=e=>{const t=e.results[0][0].transcript,el=$(id);el.value=(el.value?el.value+' ':'')+t;toast('받아 적었어요')};r.onerror=e=>{const c=String(e&&e.error||'');toast(c==='not-allowed'||c==='service-not-allowed'?'마이크를 쓸 수 없어요. 주소창 왼쪽 자물쇠를 눌러 마이크를 허용해 주세요':c==='no-speech'?'말소리가 들리지 않았어요. 다시 눌러 말해 주세요':c==='audio-capture'?'마이크를 찾지 못했어요':c==='network'?'인터넷 연결이 필요해요':'음성 인식 실패'+(c?' ('+c+')':''),5000)};try{r.start()}catch(e){toast('음성 인식을 시작 못 했어요')}}
function b64of(f,cb){shrink(f).then(d=>{const s=String(d||'');cb(s.indexOf(',')>=0?s.split(',')[1]:s,'image/jpeg')}).catch(()=>{const rd=new FileReader();rd.onload=()=>cb(String(rd.result).split(',')[1],f.type);rd.readAsDataURL(f)})}
function telLinks(s){return E(s||'').replace(/(\d{2,4}-?\d{3,4}-?\d{4}|1\d{3}-\d{4}|\b1\d{2}\b)/g,m=>'<a href="tel:'+m.replace(/-/g,'')+'" style="color:inherit;font-weight:700">📞 '+m+'</a>')}


let OF=null;
function ofLoad(){run('ofList',{},ofDraw)}
function ofDraw(r){OF=r;const a=r.admin;let h='';
h+=r.forms.map((f,i)=>'<div class="it"><div class="tx"><b>'+E(f.name)+'</b> <span class="mt">'+(f.basis?E(f.basis)+' · ':'')+'자동 '+f.auto+'칸 · 입력 '+f.ask+'칸'+(f.who==='책임자'?' · 책임자만':'')+'</span></div><div class="bt"><button class="sm" onclick="ofMake('+i+')">✍ 작성</button><button class="m sm" onclick="ofLogs('+i+')">기록</button>'+(a?'<button class="m sm" onclick="ofMapView('+i+')">칸 맞춤</button><button class="m sm" onclick="ofMeta('+i+')">설정</button>':'')+'</div></div>').join('')||'<div class="empty">등록된 공식양식이 없어요'+(a?' — 아래에서 올려 주세요':'')+'</div>';
if(a){h+='<div class="it"><div class="tx"><b>+ 공식양식 올리기</b></div><div class="mt">법령정보센터(law.go.kr) 별지서식 등에서 받은 파일을 워드(docx)·엑셀(xlsx)로 올리면, 라벨 옆 빈칸에 현장정보·작성자·날짜가 자동으로 들어가요. 한글(hwp)은 한글에서 [다른 이름으로 저장 → docx] 후 올려요. 칸에 {{현장명}}처럼 적어 두면 그 자리에 정확히 들어가요.</div><div class="bt"><button class="sm" onclick="$(\'of-f\').click()">파일 올리기</button><button class="m sm" onclick="ofLinkAdd()">드라이브 링크</button></div><input type="file" id="of-f" class="hide" accept=".docx,.doc,.xlsx,.xls,.odt,.hwpx,.hwp" onchange="ofUp(this)"><div class="mt">예) '+r.ideas.map(E).join(' · ')+'</div></div>';
h+='<div class="it"><div class="tx"><b>🏢 현장정보</b> <span class="mt">서식에 자동으로 들어갈 값 (한 번만 넣으면 모든 서식에)</span></div>'+r.site.map((s,i)=>'<div class="mt">• '+E(s.key)+': <b>'+(E(s.val)||'<span style="color:var(--r)">비어 있음</span>')+'</b> <a href="#" onclick="ofSite('+i+');return false">수정</a>'+(s.base?'':' <a href="#" onclick="ofSiteDel('+i+');return false">삭제</a>')+'</div>').join('')+(r.fire?'<div class="mt" id="of-fire">🧯 소방 자체점검: '+(r.fire.set?'종합점검 '+r.fire.full+'월 말일까지 · 작동점검 '+r.fire.op+'월 말일까지 (다음 종합 '+E(r.fire.fullDue)+' · 작동 '+E(r.fire.opDue)+') · '+E(r.fire.only):E(r.fire.ask))+' · 근거 '+E(r.fire.law)+'</div>':'')+'<div class="bt"><button class="m sm" onclick="ofSite(-1)">+ 항목 추가</button></div></div>'}
$('offi-box').innerHTML=h}
async function ofUp(el){const f=el.files[0];el.value='';if(!f)return;if(f.size>8e6){toast('8MB 이하만');return}const nm=(await uiP('서식 이름 (예: 소방훈련 실시 결과 기록부)',f.name.replace(/\.[^.]+$/,'')));if(!nm)return;const bs=(await uiP('근거 (선택, 예: 소방시설법 시행규칙 별지 서식)',''))||'';toast('올리는 중… 칸을 찾고 있어요',60000);const rd=new FileReader();rd.onload=()=>run('ofUpload',{name:nm,file:f.name,mime:f.type,basis:bs,b64:String(rd.result).split(',')[1]},r=>{ofDraw(r);toast('등록했어요. [칸 맞춤]에서 들어갈 값을 확인해 주세요',6000)});rd.readAsDataURL(f)}
async function ofLinkAdd(){const u=(await uiP('구글 드라이브 파일 링크 (워드·엑셀·구글 문서)'));if(!u)return;const nm=(await uiP('서식 이름',''))||'';run('ofLink',{url:u,name:nm},r=>{ofDraw(r);toast('등록 완료')})}
function ofSrcLab(s){return s==='x'?'빼기':s==='in'?'✍ 매번 입력':s.slice(0,2)==='k:'?'🔁 '+s.slice(2):s.slice(0,2)==='t:'?'📌 "'+s.slice(2)+'"':s}
function ofMapView(i){const f=OF.forms[i],ks=Object.keys(f.map);$('offi-box').innerHTML='<div class="bt"><button class="m sm" onclick="ofDraw(OF)">← 목록</button><button class="m sm" onclick="run(\'ofSet\',{name:OF.forms['+i+'].name,op:\'rescan\'},r=>{ofDraw(r);ofMapView('+i+');toast(\'다시 훑었어요\')})">서식 다시 훑기</button><button class="m sm" onclick="ofMapAdd('+i+')">+ 칸</button></div><div class="mt"><b>'+E(f.name)+'</b> — 찾은 칸마다 무엇을 넣을지. 🔁=현장정보 자동, ✍=작성할 때 물어봄, 📌=항상 같은 글자</div>'+ks.map((k,j)=>'<div class="it" onclick="ofMapEdit('+i+','+j+')"><div class="tx">'+E(k)+' → <b>'+E(ofSrcLab(f.map[k]))+'</b></div></div>').join('')}
async function ofMapEdit(i,j,add){const f=OF.forms[i],k=add||Object.keys(f.map)[j];const keys=OF.autoKeys;const v=(await uiP('"'+k+'" 칸에 넣을 것\n1) 현장정보 자동 (아래 이름)\n2) 매번 입력\n3) 고정 글자\n4) 빼기\n\n자동 이름: '+keys.join(', ')+'\n\n번호 또는 자동 이름을 넣으세요',f.map[k]&&f.map[k].slice(0,2)==='k:'?f.map[k].slice(2):''));if(v===null)return;let s='';const t=v.trim();
if(t==='2')s='in';else if(t==='4')s='x';else if(t==='3'){const x=(await uiP('항상 넣을 글자',''));if(x===null)return;s='t:'+x}else if(t==='1'){const x=(await uiP('자동 이름: '+keys.join(', ')));if(!x)return;s='k:'+x.trim()}else if(keys.indexOf(t)>=0)s='k:'+t;else{toast('번호나 자동 이름으로');return}
run('ofSet',{name:f.name,op:'map',label:k,src:s,add:!!add},r=>{ofDraw(r);ofMapView(i)})}
async function ofMapAdd(i){const k=(await uiP('칸 이름 (서식에 {{이름}}으로 적었거나 라벨 글자 그대로)'));if(k)ofMapEdit(i,-1,k.trim())}
async function ofMeta(i){const f=OF.forms[i];const op=(await uiP(f.name+'\n1) 이름·근거 바꾸기\n2) 누가 작성: '+(f.who==='책임자'?'책임자만 → 모두로':'모두 → 책임자만으로')+'\n3) 위로  4) 아래로\n5) 삭제','1'));if(!op)return;
if(op==='1'){const n=(await uiP('이름',f.name));if(!n)return;const b=(await uiP('근거',f.basis||''));run('ofSet',{name:f.name,op:'meta',to:n,basis:b||'',who:f.who},ofDraw)}
else if(op==='2')run('ofSet',{name:f.name,op:'meta',basis:f.basis||'',who:f.who==='책임자'?'모두':'책임자'},ofDraw);
else if(op==='3'||op==='4')run('ofSet',{name:f.name,op:'move',dir:op==='3'?-1:1},ofDraw);
else if(op==='5'&&(await uiC(f.name+' 서식을 지울까요? (만든 서류는 남아요)')))run('ofSet',{name:f.name,op:'del',ok:true},ofDraw)}
async function ofSite(i){const s=i>=0?OF.site[i]:null;const k=s?s.key:(await uiP('항목 이름 (예: 사업자번호, 수용인원)'));if(!k)return;const v=(await uiP(k==='사용승인일'?'사용승인일 (예: 2020-03-15) — 소방 종합점검은 그 달, 작동점검은 6개월 뒤 달 말일까지':k,s?s.val:''));if(v===null)return;run('ofSite',{key:k,val:v},r=>{ofDraw(r);toast(ofFcMsg(r)||'저장',6000)})}
async function ofSiteDel(i){const s=OF.site[i];if((await uiC(s.key+' 항목을 지울까요?')))run('ofSite',{key:s.key,op:'del'},ofDraw)}
function ofMake(i){const f=OF.forms[i];run('ofPrep',{name:f.name},async pr=>{const vals={};for(const a of pr.ask){const v=(await uiP(f.name+'\n'+a.label,a.def));if(v===null)return;vals[a.label]=v}
const go=sig=>{toast('서식에 채우는 중…',60000);run('ofMake',{name:f.name,vals:vals,sig:sig||''},r=>{toast('완료',2000);$('offi-box').innerHTML='<div class="it"><div class="tx">✅ <b>'+E(r.title)+'</b></div><div class="mt">'+r.filled+'칸 채움'+(r.need?' · <b style="color:var(--r)">직접 서명 필요</b>':'')+(r.rep?' · 📨 '+E(r.rep)+'에게 보고됨':'')+'</div><div class="bt"><a class="btn sm" href="'+r.url+'" target="_blank">열어서 고치기</a>'+(r.pdf?'<a class="btn m sm" href="'+r.pdf+'" target="_blank">PDF</a>':'')+'<button class="m sm" onclick="ofDraw(OF)">← 목록</button></div><div class="mt">빈칸이 남았으면 [열어서 고치기]에서 바로 채우고, 자주 쓰는 값은 [칸 맞춤]에 등록하세요.</div>'+DISC('자동 작성은 참고용이에요. 내용을 확인한 뒤 제출하고, 제출 책임은 작성자에게 있어요.')+'</div>'})};
if(pr.sign==='직접서명')signPad(f.name+' — 직접 서명',go);else go('')})}
function ofLogs(i){const f=OF.forms[i];run('ofLog',{name:f.name},L=>{$('offi-box').innerHTML='<div class="bt"><button class="m sm" onclick="ofDraw(OF)">← 목록</button></div><div class="mt">'+E(f.name)+' 작성 기록 (보관용)</div>'+(L.map(x=>'<div class="it"><div class="tx">'+E(x.at)+' · '+E(x.who)+'</div><div class="bt">'+(x.url?'<a class="btn m sm" href="'+x.url+'" target="_blank">원본</a>':'')+(x.pdf?'<a class="btn m sm" href="'+x.pdf+'" target="_blank">PDF</a>':'')+'</div></div>').join('')||'<div class="empty">기록 없음</div>')})}


let EQ=null,EQC='';
function eqLoad(){run('eqList',{},eqDraw)}
function eqDraw(r){EQ=r;const a=r.admin,q=(window._eqq||'');let h='';
if(r.due.length)h+='<div class="it r"><div class="tx"><b>⏰ 챙길 것 '+r.due.length+'</b></div>'+r.due.slice(0,8).map(d=>'<div class="mt" onclick="eqOpen(\''+EJ(d.code)+'\')">• '+E(d.name)+' '+E(d.loc||'')+' — '+E(d.what)+(d.date?' '+E(d.date):'')+(d.late?' <b style="color:var(--r)">지남</b>':'')+'</div>').join('')+'</div>';
if(r.due.length)h+=DISC('점검·유효기한 알림은 참고용이에요. 실제 기준은 법령·제조사 기준으로 확인하세요.');h+='<div class="row"><input id="eq-q" placeholder="🔍 설비·위치·코드" value="'+E(q)+'" oninput="window._eqq=this.value;eqList()"><button class="sm" style="flex:0 0 auto" onclick="eqScan()">📷 QR</button></div>';
h+='<div style="display:flex;gap:4px;overflow-x:auto;margin:6px 0">'+['전체'].concat(r.cats).map(c=>'<span class="chip2'+((EQC||'전체')===c?' on':'')+'" onclick="EQC=\''+(c==='전체'?'':c)+'\';eqDraw(EQ)">'+E(c)+'</span>').join('')+'</div>';
if(a)h+='<div class="bt"><button class="sm" onclick="eqEdit(\'\')">+ 설비</button>'+eqQrBtn()+'</div>';
h+='<div id="eq-list"></div><input type="file" id="eq-cam" accept="image/*" capture="environment" class="hide" onchange="eqScanFile(this)"><input type="file" id="eq-ph" accept="image/*" class="hide" onchange="eqPhoto(this)">';
$('eq-box').innerHTML=h;eqList()}
function eqList(){const r=EQ,q=(window._eqq||'').trim();const L=r.items.filter(x=>(!EQC||x['분류']===EQC)&&(!q||(x['설비']+x['위치']+x['코드']+x['메모']).indexOf(q)>=0));
$('eq-list').innerHTML=L.map(x=>'<div class="it'+(x['상태']==='고장'?' r':'')+'" onclick="eqOpen(\''+EJ(x['코드'])+'\')"><div class="tx"><b>'+E(x['설비'])+'</b> <span class="mt">'+[x['분류'],x['위치'],x['코드']].filter(v=>v).map(E).join(' · ')+'</span></div><div class="mt">'+(x['상태']&&x['상태']!=='정상'?'<b>'+E(x['상태'])+'</b> · ':'')+(x['다음점검']?'다음 점검 '+E(x['다음점검'])+' · ':'')+(x['유효기한']?'유효기한 '+E(x['유효기한']):'')+'</div></div>').join('')||'<div class="empty">설비 없음'+(r.admin?' — + 설비로 추가 (소화기처럼 여러 개면 개수만 넣으면 돼요)':'')+'</div>'}
function eqOpen(c){run('eqHist',{code:c},h=>{const x=h.item;window._eqc=c;$('eq-box').innerHTML='<div class="bt"><button class="m sm" onclick="eqDraw(EQ)">← 목록</button>'+(EQ.admin?'<button class="m sm" onclick="eqEdit(\''+EJ(c)+'\')">수정</button>':'')+'</div><div class="it'+(x['상태']==='고장'?' r':'')+'"><div class="tx"><b>'+E(x['설비'])+'</b> <span class="mt">'+E(x['코드'])+'</span></div><div class="mt">'+['분류','위치','제조','설치일','주기','다음점검','유효기한','상태','담당','메모'].filter(k=>x[k]).map(k=>E(k)+': <b>'+E(x[k])+(k==='주기'?'개월':'')+'</b>').join(' · ')+'</div><div class="bt">'+EQ.kinds.map(k=>'<button class="'+(k==='고장'?'r ':k==='수리'||k==='교체'?'g ':'m ')+'sm" onclick="eqLogAdd(\''+EJ(k)+'\')">'+k+'</button>').join('')+'</div></div><div class="mt">이력카드</div>'+(h.log.map(l=>'<div class="it"><div class="tx">'+E(l.at.slice(2,16))+' <b>'+E(l.kind)+'</b> '+E(l.text)+'</div><div class="mt">'+E(l.who)+(l.cost?' · '+E(l.cost)+'원':'')+(l.photo?' · <a href="'+l.photo+'" target="_blank">사진</a>':'')+'</div></div>').join('')||'<div class="empty">이력 없음 — 위 버튼으로 기록하세요</div>')})}
async function eqLogAdd(k){const t=(await uiP(k+' 내용'+(k==='고장'?' (증상)':k==='부품교체'?' (어떤 부품)':''),''));if(t===null)return;const cost=/수리|교체/.test(k)?((await uiP('비용 (선택, 숫자)',''))||''):'';let until='';if(k==='교체'){until=(await uiP('새 유효기한 (선택, 예: 2036-11-26)',''))||''}
window._eqp={kind:k,text:t,cost:cost,until:until,code:window._eqc};if((await uiC('사진도 붙일까요?')))$('eq-ph').click();else eqLogSend()}
function eqPhoto(el){const f=el.files[0];el.value='';if(!f){eqLogSend();return}b64of(f,(b,m)=>{window._eqp.b64=b;window._eqp.mime=m;eqLogSend()})}
function eqLogSend(){const p=window._eqp;run('eqLog',p,()=>{toast(p.kind+' 기록');run('eqList',{},r=>{EQ=r;eqOpen(p.code)})})}
async function eqEdit(c){const x=c?EQ.items.find(o=>o['코드']===c):{};const f={};let n=1;
for(const k of ['설비','분류','위치','제조','설치일','주기','다음점검','유효기한','담당','메모']){const hint=k==='분류'?' ('+EQ.cats.join('/')+')':k==='주기'?' (점검·교체 주기, 개월. 기록하면 다음 점검일 자동)':k==='유효기한'?' (예: 소화기 내용연수 끝나는 날)':k==='위치'&&!c?' (여러 개면 쉼표로: B1 주차장, 1층 로비…)':/일$|점검|기한/.test(k)?' (YYYY-MM-DD)':'';const v=(await uiP(k+hint,x[k]||''));if(v===null)return;f[k]=v}
if(!c){const loc=f['위치'].split(/[,，]/).filter(s=>s.trim()).length;const m=(await uiP('같은 설비 몇 개? (예: 소화기 20개)',loc>1?String(loc):'1'));if(m===null)return;n=+m||1}
run('eqSave',{code:c,f:f,n:n},r=>{eqDraw(r);toast(c?'수정':'추가 '+n+'개')})}
function eqQrOk(){try{const C=window.__CDP;return !!(C&&C.cl&&typeof C.cl.doc==='function'&&typeof C.preview==='function'&&typeof window.__svAtLeast==='function'&&window.__svAtLeast('20261219e'))}catch(e){return false}}function eqQrBtn(){return (!window.__CDP||eqQrOk())?'<button class="m sm" onclick="eqQr()">🏷 QR 라벨 뽑기</button>':''}function eqQr(){const c=EQC;if(window.__CDP){if(!eqQrOk()){toast('설비 QR 라벨은 지금 연결된 서버에서 아직 뽑을 수 없어요',5000);return}const C=window.__CDP;toast('설비 QR 라벨을 만들고 있어요…',60000);C.cl.doc('eqqr',{cat:c||''}).then(function(r){C.lastDoc=r;return Promise.resolve(C.preview(r)).then(function(){toast(E((r&&r.title)||'설비 QR 라벨')+' — 미리보기를 열었어요. [인쇄]나 [PDF 저장]을 눌러 주세요.',6000)})},function(e){toast(E((e&&(e.msg||e.message))||'라벨을 만들지 못했어요. 설비 대장에 설비가 있는지 봐 주세요'),6000)});return}toast('QR 라벨 만드는 중…',60000);run('eqQr',{cat:c},r=>{toast('완료');if(/^https:/.test(String(r&&r.url||'')))window.open(r.url,'_blank');else toast('라벨을 열지 못했어요. 잠시 뒤 다시 해 주세요',5000)})}
async function eqScan(){if(!('BarcodeDetector' in window)){const c=(await uiP('설비 코드 (스티커의 E001 같은 글자)'));if(c)eqOpen(c.trim().toUpperCase());return}$('eq-cam').click()}
function eqScanFile(el){const f=el.files[0];el.value='';if(!f)return;createImageBitmap(f).then(b=>new BarcodeDetector({formats:['qr_code']}).detect(b)).then(L=>{const v=L[0]&&L[0].rawValue||'';if(/^EQ:/.test(v))eqOpen(v.slice(3));else if(v.indexOf('FAC:')===0&&typeof qrGo==='function')qrGo(v);else if(v.indexOf('FAC:')===0)toast('QR 목록(순찰·설비 이력) 스티커예요. 관리 화면의 QR 찍기에서 열어 주세요',5000);else{toast('설비 QR이 아니에요'+(v?': '+E(v.slice(0,20)):''));}}).catch(async ()=>{const c=(await uiP('QR을 못 읽었어요. 코드를 넣으세요'));if(c)eqOpen(c.trim().toUpperCase())})}


let WP=null;
function wpLoad(){run('wpList',{},wpDraw)}
function wpDraw(r){WP=r;const st={'신청':'y','승인':'g','작업중':'g','반려':'r','취소':'','완료':''};
$('wp-box').innerHTML='<div class="bt"><button onclick="wpNew()">+ 작업허가 신청</button></div><div class="mt">화기(용접·그라인더)·고소·밀폐공간·정전 작업 전에 점검표를 다 체크해야 신청돼요. 승인 → 작업 → 완료하면 서명된 허가서 PDF가 보관돼요.</div>'+(r.rows.map(x=>'<div class="it '+(st[x.st]||'')+'"><div class="tx"><b>'+E(x.kind)+'</b> '+E(x.job)+' <span class="mt">'+E(x.no)+' · '+E(x.st)+'</span></div><div class="mt">📍 '+E(x.loc||'-')+' · '+E(x.from)+(x.to?' ~ '+E(x.to):'')+(x.vendor?' · '+E(x.vendor):'')+(x.workers?' · 작업자 '+E(x.workers):'')+' · 신청 '+E(x.by)+(x.ok?' · 승인 '+E(x.ok):'')+(x.memo?'<br>📝 '+E(x.memo):'')+'</div><div class="bt">'+(x.st==='신청'&&r.can?'<button class="g sm" onclick="wpAct(\''+EJ(x.no)+'\',\'approve\')">승인</button><button class="r sm" onclick="wpAct(\''+EJ(x.no)+'\',\'reject\')">반려</button>':'')+(x.st==='승인'?'<button class="sm" onclick="wpAct(\''+EJ(x.no)+'\',\'start\')">작업 시작</button>':'')+(x.st==='승인'||x.st==='작업중'?'<button class="g sm" onclick="wpAct(\''+EJ(x.no)+'\',\'done\')">완료</button>':'')+(x.st==='신청'&&(x.by===r.me||r.can)?'<button class="m sm" onclick="wpAct(\''+EJ(x.no)+'\',\'cancel\')">취소</button>':'')+(x.doc?'<a class="btn m sm" href="'+x.doc+'" target="_blank">허가서 PDF</a>':'')+'</div></div>').join('')||'<div class="empty">최근 작업허가 없음</div>')}
async function wpNew(kk){if(kk===undefined&&typeof fsh==='function'){fsh({title:'작업 종류',desc:'어떤 작업인지 골라요 — 고르면 그 작업의 안전 점검표가 나와요',fields:[{k:'kind',label:'작업 종류',type:'sel',opts:WP.kinds,v:WP.kinds[0]}],ok:'다음'},p=>{if(p&&p.kind)wpNew(String(p.kind))});return}const k=kk!==undefined?kk:(await uiP('작업 종류: '+WP.kinds.join(' / '),WP.kinds[0]));if(!k)return;const kind=k.trim();if(!WP.checks[kind]){toast('목록에 있는 종류로');return}
let h='<div class="it"><div class="tx"><b>🦺 '+E(kind)+' 작업허가 신청</b></div><input id="wp-job" placeholder="작업 내용 (예: B1 배관 용접)"><input id="wp-loc" placeholder="위치 (예: B1 기계실)" style="margin-top:6px"><input id="wp-ven" placeholder="업체 (선택)" style="margin-top:6px"><input id="wp-wk" placeholder="작업자 (선택, 쉼표)" style="margin-top:6px"><div class="row" style="margin-top:6px"><input id="wp-from" type="datetime-local"><input id="wp-to" type="datetime-local"></div><div class="mt" style="margin-top:8px"><b>작업 전 점검 — 전부 체크해야 신청돼요</b></div>'+WP.checks[kind].map((c,i)=>'<label style="display:block;padding:6px 0"><input type="checkbox" class="wp-c" style="width:auto;min-height:0;margin-right:6px" value="'+E(c)+'"> '+E(c)+'</label>').join('')+'<div class="row"><textarea id="wp-memo" placeholder="특이사항 (선택)"></textarea><button class="cam" style="flex:0 0 52px" onclick="mic(\'wp-memo\')">🎤</button></div><div class="bt"><button onclick="wpSend(\''+EJ(kind)+'\')">신청</button><button class="m" onclick="wpDraw(WP)">취소</button></div></div>';$('wp-box').innerHTML=h}
function wpSend(kind){const ck=[...document.querySelectorAll('.wp-c')].filter(x=>x.checked).map(x=>x.value);run('wpAdd',{kind:kind,job:$('wp-job').value,loc:$('wp-loc').value,vendor:$('wp-ven').value,workers:$('wp-wk').value,from:$('wp-from').value.replace('T',' '),to:$('wp-to').value.replace('T',' '),checks:ck,memo:$('wp-memo').value},r=>{wpDraw(r);toast('신청했어요. 책임자가 승인하면 작업할 수 있어요')})}
async function wpAct(no,op){const lab={approve:'승인',reject:'반려',start:'작업 시작',done:'완료',cancel:'취소'}[op];let memo='';if(op==='done'){memo=(await uiP('완료 특이사항 (선택, 예: 잔불 확인 완료)',''));if(memo===null)return}else if(!(await uiC(no+' '+lab+'할까요?')))return;run('wpAct',{no:no,op:op,memo:memo},r=>{wpDraw(r);toast(lab+(op==='done'?' — 허가서 PDF 보관됨':''))})}


let EM=null,EMS=null;
function emLoad(){run('emList',{},emDraw)}
function emGroups(){const g=[];EM.man.forEach((m,i)=>{let x=g.find(o=>o.sit===m.sit);if(!x){x={sit:m.sit,items:[]};g.push(x)}x.items.push(i)});return g}
function emDraw(r){EM=r;const ico={'화재':'🔥','정전':'💡','누수·침수':'💧','승강기 고장':'🛗','가스 누출':'⚠️','지진':'🌐','인명 사고':'🚑'};let h='';
h+=r.active.map(a=>emCard(a)).join('');
h+='<div class="mt">사고를 누르면 대처 매뉴얼이 바로 떠요. 전원 알림은 확인을 두 번 거쳐야 가요.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0">'+emGroups().map(g=>'<button style="padding:18px 6px;font-size:15px;background:#b91c1c" onclick="emPick(\''+EJ(g.sit)+'\')">'+(ico[g.sit]||'🚨')+' '+E(g.sit)+'</button>').join('')+'</div>';
if(r.recent.length)h+='<div class="mt">최근 비상</div>'+r.recent.map(x=>'<div class="mt">• '+E(x.at.slice(5,16))+' '+(x.drill?'[훈련] ':'')+E(x.sit)+(x.sub?' — '+E(x.sub):'')+' ('+E(x.by)+', 종료 '+E(String(x.end).slice(11,16))+')</div>').join('');
if(r.admin)h+='<div class="bt"><button class="m sm" onclick="emManList()">📋 매뉴얼 고치기</button></div>';
$('em-box').innerHTML=h}
function emCard(a){return '<div class="it r"><div class="tx"><b>'+(a.drill?'[훈련] ':'🚨 ')+E(a.sit)+(a.sub?' — '+E(a.sub):'')+'</b> <span class="mt">'+E(a.at.slice(11,16))+' '+E(a.by)+'</span></div><div class="mt">'+(a.loc?'📍 '+E(a.loc)+' ':'')+(a.note?'📝 '+E(a.note):'')+'</div><div class="mt">응답: '+(a.acks.map(x=>E(x.name)+' '+E(x.ans)).join(', ')||'아직 없음')+(a.missing.length?'<br><b>미응답: '+a.missing.map(E).join(', ')+'</b>':'')+'</div><div class="bt"><button class="g sm" onclick="emAck(\''+EJ(a.no)+'\',\'확인\')">확인</button><button class="sm" onclick="emAck(\''+EJ(a.no)+'\',\'가는 중\')">가는 중</button><button class="sm" onclick="emAck(\''+EJ(a.no)+'\',\'현장 도착\')">현장 도착</button><button class="m sm" onclick="emShowMan(\''+EJ(a.sit)+'\',\''+EJ(a.sub||'')+'\')">매뉴얼</button><button class="m sm" onclick="emEnd(\''+EJ(a.no)+'\')">종료</button></div></div>'}
function emPick(sit){const g=emGroups().find(o=>o.sit===sit);if(g.items.length===1){emShow(g.items[0]);return}$('em-box').innerHTML='<div class="bt"><button class="m sm" onclick="emDraw(EM)">← 뒤로</button></div><div class="mt"><b>'+E(sit)+'</b> — 어떤 상황인가요?</div>'+g.items.map(i=>'<button style="width:100%;padding:18px;margin:6px 0;font-size:17px;background:'+(/갇힘/.test(EM.man[i].sub)?'#b91c1c':'#c2410c')+'" onclick="emShow('+i+')">'+E(EM.man[i].sub||sit)+'</button>').join('')}
function emShowMan(sit,sub){const i=EM?EM.man.findIndex(m=>m.sit===sit&&(m.sub||'')===sub):-1;if(i<0){run('emList',{},r=>{EM=r;const j=r.man.findIndex(m=>m.sit===sit&&(m.sub||'')===sub);if(j>=0){tab('em');emShow(j,true)}});return}tab('em');emShow(i,true)}
function emShow(i,only){const m=EM.man[i];EMS=m;$('em-box').innerHTML='<div class="bt"><button class="m sm" onclick="emDraw(EM)">← 뒤로</button></div><div class="it r"><div class="tx" style="font-size:17px"><b>🚨 '+E(m.sit)+(m.sub?' — '+E(m.sub):'')+'</b></div><div style="white-space:pre-wrap;font-size:15px;line-height:1.7;margin:8px 0">'+E(m.act)+'</div>'+(m.call?'<div style="font-size:15px">연락: '+telLinks(m.call)+'</div>':'')+DISC('일반 안내예요. 119 신고와 관리주체 지시가 우선이고, 위험 작업은 전문업체에 맡기세요.')+'</div>'+(only?'':'<div class="it"><div class="tx"><b>전원에게 비상 알림</b> <span class="mt">톡 모든 방 + 메일 + 앱 경보</span></div><div class="row"><input id="em-loc" placeholder="위치 (예: 3호기, B2 전기실)"><button class="cam" style="flex:0 0 52px" onclick="mic(\'em-loc\')">🎤</button></div><div class="row" style="margin-top:6px"><textarea id="em-note" placeholder="특이사항 (예: 2명 갇힘, 연기 많음)"></textarea><button class="cam" style="flex:0 0 52px" onclick="mic(\'em-note\')">🎤</button></div><label style="display:block;padding:6px 0"><input type="checkbox" id="em-drill" style="width:auto;min-height:0;margin-right:6px"> 훈련 (메일 안 보냄, [훈련] 표시)</label><button style="width:100%;padding:16px;font-size:17px;background:#b91c1c" onclick="emRaise()">🚨 전원 비상 알림 보내기</button></div>')}
async function emRaise(){const m=EMS,nm=m.sit+(m.sub?' — '+m.sub:''),drill=$('em-drill').checked;
if(!(await uiC('[1/2] '+(drill?'훈련 ':'')+'"'+nm+'" 비상 알림을 팀 전원에게 보낼까요?')))return;
run('emArm',{sit:m.sit,sub:m.sub},async t=>{const ag=(await uiP('[2/2] 잘못 누름 방지 — 상황 이름을 그대로 입력하세요:\n'+m.sit));if(ag===null){toast('취소했어요');return}
run('emRaise',{token:t.token,again:ag,loc:$('em-loc').value,note:$('em-note').value,drill:drill},r=>{toast('비상을 발령했어요'+(r.mailed?' · 메일 '+r.mailed+'명':''),6000);run('emList',{},emDraw)})})}
let EM3={st:1,lock:0,ph:0};
function em3Html(){const m=EMS;if(!m)return '';const L=(EM&&EM.lock&&EM.lock[m.sit+'|'+(m.sub||'')])||null,s=EM3.st,on=n=>s===n?' style="outline:2px solid #b91c1c;outline-offset:-2px"':' style="opacity:.55"';
let h='<div class="tx"><b>3단계로 하기</b> <span class="mt">잠글 곳 → 사진 → 보고 · 순서대로 누르면 돼요</span></div>';
h+='<div class="it"'+on(1)+'><div class="tx"><b>① 잠글 곳</b>'+(EM3.lock?' ✓':'')+'</div><div style="white-space:pre-wrap;margin:4px 0">'+(L&&L.t?E(L.t):'<span class="mt">아직 등록 안 됨'+(EM&&EM.admin?' — 아래 [잠글 곳 등록]':' — 책임자가 등록해요')+'</span>')+'</div>'+(L&&L.ph?'<div class="mt"><a href="https://drive.google.com/file/d/'+encodeURIComponent(L.ph)+'/view" target="_blank" rel="noopener">위치 사진 보기</a></div>':'')+(s===1?'<div class="bt"><button onclick="em3Go(2,1)">잠갔어요</button><button class="m" onclick="em3Go(2,0)">해당 없음</button>'+(EM&&EM.admin?'<button class="m" onclick="em3Lock()">잠글 곳 등록</button>':'')+'</div>':'')+'</div>';
h+='<div class="it"'+on(2)+'><div class="tx"><b>② 사진</b>'+(EM3.ph?' '+EM3.ph+'장':'')+'</div><div class="mt">현장 모습을 찍어 두면 보고와 나중 기록에 써요</div>'+(s===2?'<div class="bt"><button onclick="em3Shot()">사진 찍기</button><button class="m" onclick="em3Go(3)">'+(EM3.ph?'다음':'건너뛰기')+'</button></div>':'')+'</div>';
h+='<div class="it"'+on(3)+'><div class="tx"><b>③ 보고</b></div>'+(m.call?'<div class="mt">연락: '+telLinks(m.call)+'</div>':'')+(s===3?'<div style="display:grid;gap:8px;margin-top:8px">'+($('em-loc')?'<button onclick="em3All()">전원 비상 알림 (아래 빨간 단추)</button>':'')+'<button class="m" onclick="em3Share()">문자·카톡으로 알리기</button><button class="m" onclick="em3Log()">업무일지에 남기기</button><button class="m sm" onclick="em3Go(1)">처음부터</button></div>':'')+'</div>';
return h}
function em3Draw(){const b=$('em3');if(b)b.innerHTML=em3Html()}
function em3Go(n,lock){if(lock!=null)EM3.lock=lock;EM3.st=n;em3Draw()}
function em3Shot(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;toast('사진 올리는 중…',30000);createImageBitmap(f).then(b=>{const s=Math.min(1,1280/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',0.8);run('emPhoto',{sit:EMS.sit,b64:d.slice(d.indexOf(',')+1)},r=>{EM3.ph++;em3Draw();toast('사진을 남겼어요')})}).catch(()=>toast('사진을 읽지 못했어요'))};i.click()}
function em3Txt(){const m=EMS,lo=$('em-loc')?$('em-loc').value.trim():'',nt=$('em-note')?$('em-note').value.trim():'';return '[비상] '+m.sit+(m.sub?' — '+m.sub:'')+(lo?' · 위치 '+lo:'')+(EM3.lock?' · 잠금 확인':'')+(EM3.ph?' · 사진 '+EM3.ph+'장':'')+(nt?' · '+nt:'')}
function em3Share(){const t=em3Txt();if(navigator.share)navigator.share({text:t}).catch(()=>{});else{try{navigator.clipboard.writeText(t);toast('알릴 글을 복사했어요')}catch(e){toast(E(t),8000)}}}
function em3All(){const l=$('em-loc');if(l){l.scrollIntoView({behavior:'smooth',block:'center'});l.focus()}toast('위치·특이사항을 적고 아래 빨간 단추를 눌러요 (두 번 확인)',5000)}
function em3Log(){const m=EMS,nt=$('em-note')?$('em-note').value:'';run('emLog',{sit:m.sit,sub:m.sub,locked:EM3.lock?1:0,photos:EM3.ph,note:nt},r=>toast('업무일지에 남겼어요 (진행 중)'))}
function em3Lock(){const m=EMS,L=(EM.lock&&EM.lock[m.sit+'|'+(m.sub||'')])||{};const save=(t,b64)=>run('emLock',{sit:m.sit,sub:m.sub,lock:t,b64:b64||''},r=>{EM=r;em3Draw();toast('잠글 곳을 저장했어요')});
if(window.uiForm)uiForm({title:'잠글 곳 · '+m.sit+(m.sub?' — '+m.sub:''),help:'밸브·차단기 같은 잠글 곳의 위치를 누구나 찾게 적어요. 사진은 다음 창에서 고를 수 있어요.',fields:[{k:'t',label:'위치',type:'textarea',value:L.t||'',placeholder:'예: 지하 1층 기계실 문 안쪽 오른쪽 벽 급수 밸브(빨간 손잡이)'}]},(v,done)=>{done();uiC('위치 사진도 넣을까요?').then(y=>{if(!y){save(v.t);return}const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files&&i.files[0];if(!f){save(v.t);return}createImageBitmap(f).then(b=>{const s=Math.min(1,1280/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',0.8);save(v.t,d.slice(d.indexOf(',')+1))}).catch(()=>save(v.t))};i.click()})});
else uiP('잠글 곳 위치',L.t||'').then(t=>{if(t!==null)save(t)})}
{const _es=emShow;emShow=function(i,only){_es.apply(this,arguments);try{EM3={st:1,lock:0,ph:0};const c=$('em-box').querySelector('.it.r');if(c&&!$('em3'))c.insertAdjacentHTML('afterend','<div class="it" id="em3"></div>');em3Draw()}catch(e){}}}
function emAck(no,ans){run('emAck',{no:no,ans:ans},r=>{EMACK[no]=1;$('em-ov').classList.add('hide');if(CUR==='em')run('emList',{},emDraw);toast(ans)})}
async function emEnd(no){const m=(await uiP('비상 종료 — 조치 결과 (예: 오작동, 감지기 교체)',''));if(m===null)return;run('emEnd',{no:no,memo:m},r=>{emDraw(r);toast('종료하고 모두에게 알렸어요')})}
let EMACK={},EMT=0;
function emPoll(){run('emNow',{},r=>{const a=(r.active||[]).filter(x=>!x.mine&&!EMACK[x.no]);if(!a.length){$('em-ov').classList.add('hide');return}const x=a[0];
$('em-ov').innerHTML='<div style="font-size:15px;opacity:.9">'+(x.drill?'[훈련] ':'')+'긴급 알림 · '+E(x.at.slice(11,16))+' '+E(x.by)+'</div><div style="font-size:30px;font-weight:700;margin:10px 0">🚨 '+E(x.sit)+(x.sub?'<br>'+E(x.sub):'')+'</div>'+(x.loc?'<div style="font-size:17px">📍 '+E(x.loc)+'</div>':'')+(x.note?'<div style="font-size:17px;margin-top:6px">📝 '+E(x.note)+'</div>':'')+'<div style="display:grid;gap:10px;margin-top:22px">'+['확인','가는 중','현장 도착','못 감'].map(s=>'<button style="padding:16px;font-size:17px;background:#fff;color:#b91c1c;font-weight:700" onclick="emAck(\''+EJ(x.no)+'\',\''+EJ(s)+'\')">'+s+'</button>').join('')+'<button style="padding:14px;background:#7f1d1d" onclick="$(\'em-ov\').classList.add(\'hide\');emShowMan(\''+EJ(x.sit)+'\',\''+EJ(x.sub||'')+'\')">대처 매뉴얼 보기</button></div>';
$('em-ov').classList.remove('hide');try{navigator.vibrate&&navigator.vibrate([400,200,400,200,800])}catch(e){}try{const c=new (window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=880;o.connect(g);g.connect(c.destination);g.gain.value=.2;o.start();setTimeout(()=>{o.frequency.value=660},400);setTimeout(()=>o.stop(),1200)}catch(e){}})}
setTimeout(emPoll,1500);
function emManList(){$('em-box').innerHTML='<div class="bt"><button class="m sm" onclick="emDraw(EM)">← 뒤로</button><button class="sm" onclick="emManEdit(-1)">+ 상황</button></div><div class="mt">상황(세부)마다 행동 순서와 연락처. 같은 상황에 세부를 여러 개 두면 누를 때 고르게 나와요 (예: 승강기 고장 → 단순 고장 / 사람 갇힘).</div>'+EM.man.map((m,i)=>'<div class="it" onclick="emManEdit('+i+')"><div class="tx"><b>'+E(m.sit)+'</b>'+(m.sub?' — '+E(m.sub):'')+'</div><div class="mt">'+E(m.act.split('\n')[0])+'…</div></div>').join('')}
async function emManEdit(i){const m=i>=0?EM.man[i]:{sit:'',sub:'',act:'',call:''};if(i>=0){const op=(await uiP(m.sit+(m.sub?' — '+m.sub:'')+'\n1) 고치기  2) 지우기','1'));if(!op)return;if(op==='2'){if((await uiC('지울까요?')))run('emMan',{op:'del',sit:m.sit,sub:m.sub},r=>{EM=r;emManList()});return}}
const s=(await uiP('상황 (예: 승강기 고장)',m.sit));if(!s)return;const sb=(await uiP('세부 (선택, 예: 사람 갇힘)',m.sub));if(sb===null)return;const a=(await uiP('행동 순서 (줄은 " / "로 구분해도 돼요)',m.act.replace(/\n/g,' / ')));if(a===null)return;const c=(await uiP('연락처 (예: 119, 승강기업체 1588-0000)',m.call));if(c===null)return;
run('emMan',{sit:m.sit||s,sub:m.sub||'',nsit:s,nsub:sb,act:a.replace(/\s*\/\s*/g,'\n'),call:c},r=>{EM=r;emManList();toast('저장')})}


let ST=null;
function stLoad(d){run('cwStats',{days:d||''},stDraw)}
function stDraw(r){if(!r||!r.rooms){$('st-box').innerHTML='<div class="mt" style="margin:6px 0">'+(sessionStorage.getItem('sl:look')?'예시 화면에서는 반복 민원 통계를 보여 주지 않아요. 내 현장에서는 민원 기록으로 세대별 횟수를 세어요.':'반복 민원 통계를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.')+'</div>';return}ST=r;const nc={'지켜보기':'y','근본수리 진행':'y','해결':'g'};
$('st-box').innerHTML='<div class="row">'+[30,90,180,365].map(x=>'<span class="chip2'+(x===r.days?' on':'')+'" onclick="stLoad('+x+')">'+x+'일</span>').join('')+'</div><div class="mt" style="margin:6px 0">'+r.days+'일 민원 '+r.total+'건 — 같은 호실 '+r.min+'번 이상 = 근본 수리 후보. 제외 단어: '+E(r.exclude||'없음')+'</div>'
+(r.admin?'<div class="bt"><button class="m sm" onclick="stCats()">분야·단어 편집</button><button class="m sm" onclick="stOpt()">기준·제외 설정</button></div>':'')
+'<div class="it"><div class="tx"><b>분야별</b></div><div class="mt">'+(r.cats.map(c=>E(c.cat)+' <b>'+c.n+'</b>').join(' · ')||'없음')+'</div></div>'
+(r.rooms.map((x,i)=>'<div class="it'+(x.note?' '+(nc[x.note.st]||''):(x.n>=3?' r':' y'))+'"><div class="tx"><b>'+E(x.room)+(x.room==='공용'?'':'호')+'</b> '+x.n+'번 <span class="mt">'+E(x.top)+'</span></div>'+(x.note?'<div class="mt">📝 <b>'+E(x.note.st)+'</b> '+E(x.note.memo||'')+' ('+E(x.note.who)+' '+E(String(x.note.at).slice(5,10))+')</div>':'')+'<div class="mt">'+x.items.map((t,j)=>E(t.at)+' '+E(t.text)+' <a href="#" onclick="stFix('+i+','+j+');return false">['+E(t.cat)+(t.fixed?'*':'')+']</a>').join('<br>')+'</div><div class="bt"><button class="sm" onclick="stNote('+i+')">상태·메모</button></div></div>').join('')||'<div class="empty">반복 민원 없음 👍</div>')
+(r.done.length?'<details><summary class="mt">해결·제외한 호실 '+r.done.length+'</summary>'+r.done.map(d=>'<div class="mt">• '+E(d.room)+' '+E(d.st)+' '+E(d.memo||'')+' ('+E(String(d.at).slice(0,10))+') <a href="#" onclick="stUndo(\''+EJ(d.room)+'\');return false">되돌리기</a></div>').join('')+'</details>':'')
+'<div class="mt" style="margin-top:6px">[분야]를 누르면 그 민원만 분야를 바로잡아요(*표시). \'해결\'로 두면 그 뒤에 들어온 민원만 다시 세요.</div>'}
async function stNote(i){const x=ST.rooms[i];const s=(await uiP(x.room+' 상태: '+ST.states.join(' / ')+(ST.admin?'':' (제외는 책임자만)'),x.note?x.note.st:'지켜보기'));if(!s)return;const m=(await uiP('메모 (예: 수직배관 교체 견적 요청, 12/5 업체 방문)',x.note?x.note.memo:''));if(m===null)return;run('cwNote',{room:x.room,st:s.trim(),memo:m,days:ST.days},r=>{stDraw(r);toast('저장')})}
function stUndo(room){run('cwNote',{room:room,op:'del',days:ST.days},stDraw)}
async function stFix(i,j){const t=ST.rooms[i].items[j];const c=(await uiP('이 민원의 분야\n'+t.text+'\n\n'+ST.catList.map(c=>c.name).join(' / ')+' / 기타\n(비우면 자동 분류로)',t.cat));if(c===null)return;run('cwFix',{no:t.no,cat:c.trim(),days:ST.days},stDraw)}
function stCats(){$('st-box').innerHTML='<div class="bt"><button class="m sm" onclick="stDraw(ST)">← 뒤로</button><button class="sm" onclick="stCatEdit(-1)">+ 분야</button></div><div class="mt">민원 내용에 단어가 들어 있으면 그 분야로 셉니다. 위에 있는 분야가 먼저.</div>'+ST.catList.map((c,i)=>'<div class="it"><div class="tx"><b>'+E(c.name)+'</b></div><div class="mt">'+E(c.words)+'</div><div class="bt"><button class="m sm" onclick="run(\'cwCat\',{op:\'move\',name:ST.catList['+i+'].name,dir:-1},r=>{ST=r;stCats()})">▲</button><button class="m sm" onclick="run(\'cwCat\',{op:\'move\',name:ST.catList['+i+'].name,dir:1},r=>{ST=r;stCats()})">▼</button><button class="sm" onclick="stCatEdit('+i+')">수정</button><button class="r sm" onclick="(async()=>{if((await uiC(\'지울까요?\')))run(\'cwCat\',{op:\'del\',name:ST.catList['+i+'].name},r=>{ST=r;stCats()})})()">삭제</button></div></div>').join('')}
async function stCatEdit(i){const c=i>=0?ST.catList[i]:{name:'',words:''};const n=(await uiP('분야 이름 (예: 방충망, 인터폰)',c.name));if(!n)return;const w=(await uiP('단어 (쉼표, 예: 방충망, 모기장)',c.words.replace(/\|/g,', ')));if(w===null)return;run('cwCat',{name:c.name||n,to:n,words:w},r=>{ST=r;stCats();toast('저장')})}
async function stOpt(){const m=(await uiP('같은 호실 몇 번 이상이면 반복 민원? (2 이상)',String(ST.min)));if(m===null)return;const d=(await uiP('기본 기간 (일)',String(ST.days)));if(d===null)return;const x=(await uiP('빼고 셀 단어 (쉼표, 예: 입주, 퇴거, 방 구경)',ST.exclude));if(x===null)return;run('cwOpt',{min:m,days:d,exclude:x},r=>{stDraw(r);toast('저장')})}


let MT=null;
function mtLoad(){run('mtList',{},mtDraw)}
function mtDraw(r){MT=r;$('mt-box').innerHTML=(typeof meterOpen==='function'?'<button class="m sm" id="mt-unit" style="margin:0 0 8px" onclick="meterOpen()">세대 검침 (호실별 전기·수도·가스)</button>':'')+'<div class="mt">공용 계량기(전기 메인·수도 메인·가스·발전기 운전시간 등)를 사진으로 검침해요. '+(r.ai?'AI가 숫자를 읽고, 맞는지 확인만 하면 돼요.':'사진을 찍으면 폰이 숫자를 읽어 넣어 줘요(키 없이). 맞는지 확인만 하면 돼요.')+' 최근 평균의 '+E((r.spikeRule||{}).r||2)+'배 이상이거나 작년 같은 달의 '+E((r.spikeRule||{}).y||1.2)+'배 이상 쓰면 ⚠ 표시(현장 설정에서 바꿈).</div>'+(r.meters.map((m,i)=>'<div class="it'+(m.spike?' r':'')+'"><div class="tx"><b>'+E(m.name)+'</b> <span class="mt">'+E(m.loc||'')+'</span></div><div class="mt">'+(m.last?'지난 '+E(m.last.at.slice(5,16))+' · '+E(m.last.v)+' '+E(m.unit)+(m.last.use!==''?' · 사용 <b>'+E(m.last.use)+'</b>':'')+(m.last.swap?' · <b>계량기 교체(새로 시작)</b>':''):'기록 없음')+(m.spike?' <b style="color:var(--r)">⚠ '+E(m.why||'급증')+' — 누수·고장 확인</b>':'')+'</div><div class="bt"><button class="sm" onclick="mtShot('+i+')">📷 검침</button><button class="m sm" onclick="mtType('+i+')">숫자로</button><button class="m sm" onclick="mtHist('+i+')">기록</button>'+(r.admin?'<button class="m sm" onclick="mtSet('+i+')">설정</button>':'')+'</div></div>').join('')||'<div class="empty">계량기 없음</div>')+(r.admin?'<div class="bt"><button class="m sm" onclick="mtSet(-1)">+ 계량기</button></div>':'')+'<input type="file" id="mt-cam" accept="image/*" capture="environment" class="hide" onchange="mtFile(this)">'}
{const _mdY=mtDraw;mtDraw=function(r){_mdY(r);try{const L=(r.meters||[]).filter(m=>m.yoy);if(!L.length)return;const box=$('mt-box');const has=L.filter(m=>m.yoy.last>0);box.insertAdjacentHTML('beforeend','<div class="card" id="mt-yoy"><b>작년 같은 달과 비교</b>'+(has.length?has.map(m=>{const d=m.yoy.cur-m.yoy.last,pc=Math.round(d/m.yoy.last*100);return '<div class="mt">'+E(m.name)+': 이번 달 '+m.yoy.cur+(m.unit?' '+E(m.unit):'')+' · 작년 같은 달 '+m.yoy.last+(m.unit?' '+E(m.unit):'')+' ('+(pc>0?'+':'')+pc+'%)</div>'}).join(''):'<div class="mt">작년 같은 달 기록이 쌓이면 여기서 나란히 보여 줘요(난방·냉방 철 비교).</div>')+'</div>')}catch(e){}}}
function mtShot(i){window._mti=i;$('mt-cam').click()}
function mtFile(el){const f=el.files[0];el.value='';if(!f)return;const m=MT.meters[window._mti];b64of(f,(b,mm)=>{const ask=async v=>{const x=(await uiP(m.name+' 지침'+(v?' (AI가 읽은 값 — 맞는지 확인)':''),v||''));if(x===null)return;mtSave(m,x,b,mm)};if(!MT.ai){ask('');return}toast('사진 읽는 중…',30000);google.script.run.withSuccessHandler(r=>{toast('읽었어요',1000);ask(r.value)}).withFailureHandler(e=>{toast(E(e.message),4000);ask('')}).teamApi(K,'mtRead',{b64:b,mime:mm})})}
async function mtType(i){const m=MT.meters[i];const x=(await uiP(m.name+' 지침 ('+(m.unit||'')+')',''));if(x)mtSave(m,x,'','')}
function mtSave(m,v,b,mm,reset){google.script.run.withSuccessHandler(r=>{mtDraw(r);toast(r&&r.alert?'⚠ '+E(r.alert)+(r.cw?' · 공용 민원에 올렸어요':'')+(+r.told>0?' · 책임자에게 알렸어요':''):'저장',r&&r.alert?7000:0)}).withFailureHandler(async e=>{if(/작아요/.test(e.message)&&(await uiC(e.message+'\n\n계량기를 교체했나요? [확인]을 누르면 교체로 저장해요 (이번 사용량은 셈하지 않고 새로 시작)')))mtSave(m,v,b,mm,true);else toast(E(e.message),6000)}).teamApi(K,'mtSave',{name:m.name,value:v,b64:b,mime:mm,reset:!!reset})}
function mtHist(i){const m=MT.meters[i];$('mt-box').innerHTML='<div class="bt"><button class="m sm" onclick="mtDraw(MT)">← 목록</button></div><div class="mt">'+E(m.name)+' 최근 기록</div>'+m.hist.map(h=>'<div class="it"><div class="tx">'+E(h.at.slice(0,16))+' · '+E(h.v)+' '+E(m.unit)+(h.use!==''?' · 사용 '+E(h.use):'')+(h.swap?' · 계량기 교체(새로 시작)':'')+'</div><div class="mt">'+E(h.who)+'</div></div>').join('')}
async function mtSet(i){const m=i>=0?MT.meters[i]:{name:'',unit:'',mul:'1',loc:''};if(i>=0){const op=(await uiP(m.name+'\n1) 고치기  2) 지우기','1'));if(!op)return;if(op==='2'){if((await uiC('지울까요? (기록은 남아요)')))run('mtSet',{name:m.name,op:'del'},mtDraw);return}}
const n=i>=0?m.name:(await uiP('계량기 이름 (예: 전기 메인, 수도 메인, 발전기 운전시간)'));if(!n)return;const u=(await uiP('단위 (kWh, ㎥, h…)',m.unit));if(u===null)return;const mu=(await uiP('배수 (CT 배율 등, 없으면 1)',m.mul||'1'));if(mu===null)return;const l=(await uiP('위치 (선택)',m.loc));run('mtSet',{name:n,unit:u,mul:mu,loc:l||''},mtDraw)}


const HELP=[
['📸','우리 일지 양식','home','📒 업무일지 → 📸 우리 일지 양식 만들기에서 지금 회사 일지를 찍거나(사진) 엑셀·워드·한글(hwpx) 파일로 올리면 제목·결재칸·머리 칸·표 열을 읽어 같은 모양 양식을 만들어요. 그다음부터 📄 일지 문서가 그 모양으로 채워져 엑셀·워드·한글·PDF 중 고른 형식으로 나와요.'],
['🏠','관리 화면 ⇄ 업무 메모','home','현장 주인(소유자)은 업무 메모 왼쪽 위 🏠 관리로 관리 화면에 가고, 관리 화면 아래 💬 업무 메모로 돌아와요. 앱을 열 때 먼저 뜰 화면은 관리 화면 ⚙️ 설정에서 골라요.'],
['👤','직급별 화면','home','홈 맨 위 버튼으로 화면을 바꿔요. 🏢 본사(책임자·본부장/지부장·경리/인사·본사 직원마다 다른 대시보드), 단지업무 안에 🧑‍💼 소장(민원·결재·본사 지시)·☎️ 관리실, 🛠 시설·🛡 경비·🧹 미화·🗂 관리(경리) 담당 — 파트 성격에 맞춘 대시보드, 👷 직원(사진·보고·근무표·휴가), ☎️ 관리실(민원 접수), ⭐ 내 것(내가 편집한 즐겨찾기). 모든 직급 화면을 둘러볼 수 있고, 내 권한·구독 밖 화면을 누르면 구독 안내가 떠요. 관리자급(담당·소장·본사)은 처음부터 대시보드(지금 처리할 일 숫자판)로, 기사·주임·경비·미화 등은 처음부터 쉬운 화면(글씨 크게·큰 버튼 7개)으로 열려요. 홈 맨 위 📋 자세히 / 📊 대시보드 / 👵 간단히로 언제든 바꿔요.'],
['📒','업무일지 (엑셀 없이)','home','✏️ 업무 기록에 한 일을 적거나, 업무 메모에 일한 내용(호실·사진 포함)을 올리거나, 민원을 접수·완료하면 그날 업무일지가 자동으로 써져요. 진행으로 적은 건 미결로 잡혀 캘린더·브리핑에 올라가요. 📒 업무일지에서 날짜별로 보고, 📄 일지 문서·🖨 PDF로 출력(PDF는 구독). 회사 PC 일지 연결로 엑셀을 받는 현장은 받은 일지가 먼저이고, 책임자가 일지 방식(자동·앱·엑셀)을 고를 수 있어요.'],
['📋','필수 서류 체크리스트','home','소방(업무수행 기록·자체점검·계획서·교육), 승강기(월 자체점검·정기검사), 저수조(월 위생점검·반기 청소·연 수질검사), 정화조, 소독, 기계설비, 전기, 가스, 건축물, 도면, 보험·계약, 안전교육을 한눈에. 자료를 올리거나 업무일지에 적으면 자동으로 완료 표시, 기한 7일 전 캘린더. 안 해당되는 항목은 책임자가 끄기.'],
['💎','구독 (플레이 결제)','home','구글 플레이 앱이 나오면 앱의 💎 구독에서 개인 / 현장 5·10·20인 중 골라 플레이스토어로 결제해요. 결제가 확인되면 이 현장 구독이 켜지고, 소장이 쓸 사람(좌석)을 배정해요. 해지·환불은 플레이스토어 정기결제에서, 폰을 바꾸면 🔄 구매 복원. 플레이 앱은 아직 준비 중이라 지금은 결제하는 곳이 없어요. 구독 상태는 설정의 구독 보기에서 봐요.'],
['📥','자료 올리기 (검침·도면·카톡·업무자료)','home','📥 자료 올리기에서 원격검침 엑셀(모아 두기 — 변환·이상 체크는 추가 예정 기능), 도면(PDF·사진·CAD), 카카오톡 업무방 대화 내보내기(일 관련 대화 → 날짜별 업무일지), 계약서·점검표·매뉴얼·사진을 올려요. 드라이브 폴더를 지정해 매일 가져오기는 추가 예정 기능이에요.'],
['📷','사진 올리기·댓글','talk','톡의 카메라 단추를 누르면 찍기 / 앨범에서 여러 장 / 동산보드형(보드판 넣어 찍기) 중에서 골라요. 미리보기에서 사진을 빼거나 더 넣고, 아래 코멘트 칸(🎤 말로도)에 설명을 적어 같이 올려요. 올라간 모르는 설비는 사진 › 모르는 설비 확인(또는 홈의 모르는 설비 확인)으로 구글 렌즈 카메라를 바로 열어 비춰 봐요. 올라간 사진을 누르면 크게 보고 🔍 사진 확인(구글 렌즈)으로 부품·모델명·글자를 찾아요(앱은 구글 앱으로 바로, PC는 사진 복사 후 렌즈 창에서 붙여넣기). 사진 아래 💬 댓글로 팀원이 의견을 달 수 있고, 올린 사람에게 알림이 가요.'],
['←','뒤로가기·닫기','home','화면 위 ← 뒤로로 이전 화면, ⭐ 홈으로 처음 화면. 폰의 뒤로 버튼도 똑같이 돼요(열린 창이 있으면 먼저 닫힘, 홈에서 두 번 누르면 앱 종료). 모든 창은 오른쪽 위 닫기 단추로 닫아요.'],
['⭐','홈·즐겨찾기','home','자주 쓰는 것만 홈에 모아요. 홈의 [편집]으로 넣고 빼고 순서를 바꾸고, 접속하자마자 뜰 화면도 골라요.'],
['🚨','비상·사고','em','화재·정전·누수·승강기(단순 고장/사람 갇힘)·가스·지진·인명사고. 누르면 대처 매뉴얼이 바로 뜨고, [전원 비상 알림]은 확인 2번 후 톡 전체 방과 앱 경보로 가요(메일은 보내지 않아요). 위치·특이사항을 적고, 받은 사람은 확인/가는 중/현장 도착으로 응답해요. 훈련 모드도 있어요.'],
['💬','톡·보고','talk','팀·조·관리자방·전체방으로 나눠 대화. 📨 보고는 보고선(팀원→담당, 소장→본사·회장)으로 바로 가요. 받는 곳이 메일 주소면 내 메일 앱에 받는 사람·제목·글이 채워져 열리고, 보내기는 메일 앱에서 직접 눌러요. 마이크 단추로 말하면 글로 받아 적어요.'],
['📋','민원','cw','접수→처리→완료. 30일 넘으면 정리되고, 꼭 남길 건 [항시]로 두면 완료 전까지 계속 떠요.'],
['📊','반복 민원','st','같은 호실·분야에서 여러 번 난 민원을 모아 근본 수리할 곳을 찾아요. 분야·단어·기준 횟수·뺄 단어는 현장에 맞게 고치고, 호실마다 상태(지켜보기·근본수리 진행·해결·제외)와 메모를 남겨요. 해결로 두면 그 뒤 민원만 다시 세요.'],
['🛠','설비 대장','eq','설비마다 이력카드 (고장·수리·점검·부품교체). 주기를 넣으면 다음 점검일이 자동으로 잡히고, 유효기한(소화기 내용연수 등)이 다가오면 홈에 떠요. QR 라벨을 뽑아 붙이고 카메라로 찍으면 바로 그 설비 카드가 열려요.'],
['🦺','작업허가서','wp','화기·고소·밀폐공간·정전 작업 전 점검표를 전부 체크해야 신청돼요. 책임자 승인 → 작업 → 완료하면 서명된 허가서 PDF가 보관돼요. 점검표는 맞춤에서 바꿔요.'],
['📑','공식서류','offi','법정 서식(워드·엑셀)을 한 번 올려 두면 현장정보·작성자·날짜가 자동으로 채워져요. 매번 다른 값만 물어보고, 지난번 값을 기본으로 보여줘요.'],
['📦','재고·비품','stock','장부를 여러 개 (소모품·비품·열쇠함…). 소모품은 −씀/+들어옴, 비품은 대여/반납/상태. 최소 수량 아래로 떨어지면 알림.'],
['🔢','계량기 검침','mt','공용 계량기를 사진으로 검침. AI를 연결하면 숫자를 자동으로 읽고, 사용량이 평소 2배 넘으면 경고해요.'],
['📅','일정','cal','개인·업무·공유·법정 일정을 나눠 봐요. 법정 일정은 기한 전에 알려요.'],
['🗓','근무·휴가','hr','근무표(3교대·4교대·격일·주당비 등 맞춤 패턴), 조, 연차 자동 계산(입사일/회계연도), 퇴직금(나만 봄), 휴가·근무변경·특근 신청과 단계별 결재.'],
['✍','서명·도장','hr','기본은 모든 서류 직접 서명(매번 손으로). 도장·서명을 등록해 두면 책임자가 고른 서류에만 자동으로 찍혀요.'],
['📁','공유폴더','files','구글 드라이브 폴더를 팀과 나눠 쓰고, 일지마다 폴더를 정해 두면 올린 파일이 알아서 들어가요.'],
['📘','안내서','guide','민원 처리법·인수인계·신입 적응 같은 읽을거리. 필수로 정하면 누가 아직 안 읽었는지 보여요.'],
['🏢','본사 허브 (본사·지부)','hq','본사에도 같은 앱을 설치하고 현장 유형을 \'본사·지부\'로. 본사 팀장=책임자, 본부장·지부장=파트 담당, 소장=팀원. 현장마다 연결 코드를 받아 붙이면 FM(미결·민원·법정·설비·작업허가·재고·휴가·특근)과 AM(호실·임대 만료·입퇴거·업체 계약·지출)을 신호등으로 한 화면에. 공지·지시(기한·완료 추적)를 여러 현장에 한 번에, 📣 소장 커맨드(현장 카드의 [📣 소장에게] 또는 위 버튼 — 자주 쓰는 말·긴급, 소장이 👀 확인·✅ 회신하면 바로 보임. 본부장·지부장은 자기 현장만), 🏭 사업체·계약(경비·미화·소독·시설·관리실 등 명의가 다른 사업체를 한 본사에서, 사업체별 현장·월 계약·인원·만료), 📄 통합 양식 배포(본사 양식이 지점 기본 양식이 되고, ‘본사 양식 우선’이면 지점 양식보다 먼저), 현장 보고는 본사 보고함으로. [부서] 보기는 현장마다 전기·기계·소방·영선·경비·미화·서무·관리 같은 부서별 인원·휴가·특근·업무를 한눈에. 현장 결재(지출결의 등)는 🧾 결재함, 본사가 낸 구독은 현장 설정에서 배정. 💼 경리·인사 업무함: 지점들이 낸 월마감·급여 자료·전도금 청구·증빙을 확인·보완요청·지급완료, 월마감 현황표(현장 × 3개월)로 누가 안 냈는지 한눈에. 본사 직원(경리·인사·총무)도 같은 앱으로 휴가·결재·톡·일정까지.'],
['📌','본사 지시·결재·제출','hqd','💼 본사 제출: 월마감(지출·예산·업체계약·특근 자동 집계), 급여·근태 자료(사람별 휴가·특근 자동), 전도금 청구, 증빙·기타를 첨부와 함께 본사 경리·인사로 — 확인·보완요청·지급완료가 톡·알림으로 오고, 건마다 본사와 대화. 본사에서 온 지시를 보고 완료 처리 — 결과 메모가 본사 지시 현황에 바로 보여요. 지출결의·구매요청·공사·용역은 [본사 결재 올리기]로 본부장 → 팀장 결재, 결과는 업무 메모·알림으로.'],
['🏛','조직도·관계도','chart','조직(총괄·파트·담당·팀원·직책)으로 조직도가 자동으로 그려지고, 건물주·위탁사·협력업체·관청 같은 관계는 직접 넣어요. 본사에서는 회사 조직도 아래에 본부·지부별 지점이 붙고, 지점을 누르면 그 소장이 만든 관계도가 이어져요.'],
['⚙','현장 설정','set','현장 유형(임대형·아파트·오피스텔·업무시설·창고)에 맞게 기능 켜기·끄기, 💾 설정 백업·복원(내 구글 드라이브에 자동 백업, 파일로 받기). 관리실 PC 에서는 같은 앱에 팀원 구글 계정으로 들어와요.'],
['🔑','관리자 설정','hr','조직(파트·담당·직책), 결재 단계, 대화방, 근무패턴, 맞춤 항목, 보고선, 권한 위임(기한 지정)까지 전부 바꿀 수 있고, 초기화도 돼요.']];
function hpLoad(){hpDraw('')}
function kuHelp(){try{if(HELP.__k||!(function(){try{return !!window.__CDP||!!(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)}catch(e){return false}})())return;HELP.__k=1;HELP.forEach(function(h){if(h[2]==='hq'&&String(h[3]).indexOf('본사에도 같은 앱을 설치')===0){const k=h[3].indexOf('로. ');if(k>0)h[3]=h[3].slice(k+3)}if(h[2]==='set')h[3]=String(h[3]).split('💾 설정 백업·복원(내 구글 드라이브에 자동 백업, 파일로 받기).').join('💾 설정 백업·복원([지금 백업]·파일로 받기 — 내 구글 드라이브에 매주 자동 백업은 구독이고, 무료 기간에는 열려 있어요).')})}catch(e){}}const _hpdk=hpDraw;hpDraw=function(q){kuHelp();return _hpdk(q)}
const HPF={chart:'chart',hq:'hq',hqd:'hqd',em:'em',eq:'eq',wp:'wp',offi:'offi',stock:'stock',mt:'mt',st:'st',files:'folder',guide:'guide'};
function hpDraw(q){const off=(FAV&&FAV.off)||[];$('help-box').innerHTML='<div class="row"><input id="hp-q" placeholder="🔍 찾기 (예: 서명, 소화기, 보고)" value="'+E(q)+'" oninput="hpDraw(this.value)"></div><div class="mt" style="margin:6px 0">이런 것도 돼요 — 누르면 바로 가요. 일부는 책임자·위임받은 사람만 써요.</div>'+HELP.filter(h=>off.indexOf(HPF[h[2]])<0&&(!q||(h[1]+h[3]).indexOf(q)>=0)).map((h,i)=>'<div class="it" onclick="hpGo(\''+EJ(h[2])+'\')"><div class="tx">'+h[0]+' <b>'+E(h[1])+'</b></div><div class="mt">'+E(h[3])+'</div></div>').join('')+'<div class="mt" style="margin-top:8px">더 필요한 기능은 주인 앱 [설정 → 📮 개발자에게 요청]으로 보내 주세요. <a href="#" onclick="termsShow();return false">이용 안내·면책 다시 보기</a></div>'+DISC('법정기한·점검 주기는 참고용이에요. 관할 기관과 최신 법령으로 최종 확인하세요.');const el=$('hp-q');if(q){el.focus();el.setSelectionRange(q.length,q.length)}}
function hpGo(t){tab(t)}


function fsh(o,cb){let ov=$('fs-ov');if(!ov){ov=document.createElement('div');ov.id='fs-ov';ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:60;display:flex;align-items:flex-end;justify-content:center';document.body.appendChild(ov)}
const F=o.fields.map((f,i)=>{const id='fs-'+i,v=f.v==null?'':String(f.v),lab='<div class="mt" style="margin:8px 0 3px"><b>'+E(f.label)+'</b>'+(f.hint?' <span>'+E(f.hint)+'</span>':'')+'</div>';
if(f.type==='sel')return lab+'<div id="'+id+'" data-v="'+E(v)+'" style="display:flex;flex-wrap:wrap;gap:4px">'+f.opts.map(x=>'<span class="chip2'+(x===v?' on':'')+'" onclick="fsPick(\''+EJ(id)+'\',this)" data-x="'+E(x)+'">'+E(x)+'</span>').join('')+'</div>';
if(f.type==='area')return lab+'<div class="row"><textarea id="'+id+'" style="min-height:90px">'+E(v)+'</textarea><button class="cam" style="flex:0 0 52px" onclick="mic(\''+EJ(id)+'\')">🎤</button></div>';
if(f.type==='chk')return '<label style="display:block;padding:8px 0"><input type="checkbox" id="'+id+'" style="width:auto;min-height:0;margin-right:6px"'+(f.v?' checked':'')+'> '+E(f.label)+'</label>';
return lab+'<input id="'+id+'" type="'+(f.type||'text')+'" value="'+E(v)+'" placeholder="'+E(f.ph||'')+'"'+(f.type==='number'?' inputmode="decimal"':'')+'>'}).join('');
ov.innerHTML='<div style="background:var(--card);width:100%;max-width:640px;max-height:88vh;overflow:auto;border-radius:16px 16px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom))"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">'+E(o.title)+'</b><button class="m sm" onclick="fsClose()">✕</button></div>'+(o.desc?'<div class="mt">'+E(o.desc)+'</div>':'')+F+'<div class="bt" style="margin-top:12px"><button id="fs-ok">'+E(o.ok||'저장')+'</button>'+(o.del?'<button class="r" id="fs-del">'+E(o.delLabel||'삭제')+'</button>':'')+'<button class="m" onclick="fsClose()">취소</button></div></div>';
ov.style.display='flex';$('fs-ok').onclick=()=>{const r={};o.fields.forEach((f,i)=>{const el=$('fs-'+i);r[f.k]=f.type==='sel'?el.dataset.v:f.type==='chk'?el.checked:el.value.trim()});const miss=o.fields.find(f=>f.req&&!r[f.k]);if(miss){toast(miss.label+'을(를) 넣어 주세요');return}fsClose();window.__fsIn={o:o,cb:cb,r:r};try{cb(r)}finally{window.__fsIn=null}};if(o.del)$('fs-del').onclick=()=>{fsClose();o.del()};const first=ov.querySelector('input,textarea');if(first&&!/Mobi/.test(navigator.userAgent))first.focus()}
function fsPick(id,el){const w=$(id);w.dataset.v=el.dataset.x;w.querySelectorAll('.chip2').forEach(x=>x.classList.toggle('on',x===el))}
function fsClose(){const o=$('fs-ov');if(o)o.style.display='none'}


function eqEdit(c){const x=c?EQ.items.find(o=>o['코드']===c):{};fsh({title:c?'설비 수정 · '+c:'+ 설비 추가',desc:c?'':'소화기처럼 여러 개면 위치를 쉼표로 쓰거나 개수만 넣으세요.',fields:[{k:'설비',label:'설비 이름',v:x['설비'],req:1,ph:'예: 분말소화기 3.3kg'},{k:'분류',label:'분류',type:'sel',opts:EQ.cats,v:x['분류']||EQ.cats[0]},{k:'위치',label:'위치',v:x['위치'],ph:c?'':'B1 주차장, 1층 로비…'},{k:'n',label:'개수',type:'number',v:'',hint:c?'':'(비우면 위치 개수 또는 1)'},{k:'제조',label:'제조사·모델',v:x['제조']},{k:'설치일',label:'설치일',type:'date',v:x['설치일']},{k:'주기',label:'점검·교체 주기 (개월)',type:'number',v:x['주기'],hint:'기록하면 다음 점검일 자동'},{k:'다음점검',label:'다음 점검일',type:'date',v:x['다음점검']},{k:'유효기한',label:'유효기한',type:'date',v:x['유효기한'],hint:'예: 소화기 내용연수 끝나는 날'},{k:'담당',label:'담당',v:x['담당']},{k:'메모',label:'메모',type:'area',v:x['메모']}].filter(f=>!(c&&f.k==='n')),del:c&&EQ.admin?async ()=>{if((await uiC(x['설비']+' 을(를) 대장에서 지울까요? (이력은 남아요)')))run('eqDel',{code:c},eqDraw)}:null},r=>{const n=+r.n||Math.max(1,(r['위치']||'').split(/[,，]/).filter(s=>s.trim()).length);delete r.n;run('eqSave',{code:c,f:r,n:c?1:n},q=>{eqDraw(q);toast(c?'수정':'추가 '+n+'개')})})}
function bkEdit(i){const x=i>=0?BKD.items[i]:{},eq=BKD.kind==='비품';const fl=[{k:'품목',label:'품목',v:x['품목'],req:1},{k:'분류',label:'분류',type:BKD.cats.length?'sel':'text',opts:BKD.cats,v:x['분류']||(BKD.cats[0]||'')},{k:'수량',label:'수량',type:'number',v:x['수량']||(eq?'1':'')},{k:'단위',label:'단위',v:x['단위']||'개'}];if(!eq)fl.push({k:'최소',label:'최소 수량',type:'number',v:x['최소'],hint:'이하면 부족 알림'});fl.push({k:'위치',label:'위치',v:x['위치']},{k:'메모',label:'메모',v:x['메모']});if(!eq)fl.push({k:'구매처',label:'구매처',v:x['구매처'],ph:'예: 자재 쇼핑몰, 동네 철물점'},{k:'구매링크',label:'구매 링크 (선택)',v:x['구매링크'],ph:'https://…',hint:'모자랄 때 목록에서 눌러 바로 열어요'});BKD.extra.forEach(k=>fl.push({k:k,label:k,v:x[k],type:/일$/.test(k)?'date':'text'}));
fsh({title:i>=0?'품목 수정':'+ 품목',fields:fl},f=>run('bkSave',{book:BKN,row:i>=0?x.row:'',f:f},r=>{bkSet(r);toast('저장했어요')}))}
function mtSet(i){const m=i>=0?MT.meters[i]:{name:'',unit:'',mul:'1',loc:''};fsh({title:i>=0?'계량기 설정':'+ 계량기',fields:[{k:'name',label:'이름',v:m.name,req:1,ph:'전기 메인, 수도 메인, 발전기 운전시간'},{k:'unit',label:'단위',v:m.unit,ph:'kWh, ㎥, h'},{k:'mul',label:'배수',type:'number',v:m.mul||'1',hint:'CT 배율 등'},{k:'loc',label:'위치',v:m.loc}],del:i>=0?async ()=>{if((await uiC('지울까요? (기록은 남아요)')))run('mtSet',{name:m.name,op:'del'},mtDraw)}:null},r=>run('mtSet',r,mtDraw))}
function ofSite(i){const s=i>=0?OF.site[i]:null;fsh({title:s?'현장정보 · '+s.key:'+ 현장정보 항목',fields:(s?[]:[{k:'key',label:'항목 이름',req:1,ph:'예: 사업자번호, 수용인원'}]).concat([(s&&s.key==='사용승인일')?{k:'val',label:'사용승인일',v:s.val,type:'date',hint:'건축물관리대장 날짜 — 소방 종합점검은 그 달, 작동점검은 6개월 뒤 달 말일까지 (소방시설법 시행규칙 별표 3)'}:{k:'val',label:'값',v:s?s.val:'',type:'area'}])},r=>run('ofSite',{key:s?s.key:r.key,val:r.val},q=>{ofDraw(q);toast(ofFcMsg(q)||'저장',6000)}))}
function emManEdit(i){const m=i>=0?EM.man[i]:{sit:'',sub:'',act:'',call:''};fsh({title:i>=0?'매뉴얼 고치기':'+ 비상 상황',desc:'같은 상황에 세부를 여러 개 두면 누를 때 고르게 나와요.',fields:[{k:'nsit',label:'상황',v:m.sit,req:1,ph:'승강기 고장'},{k:'nsub',label:'세부 (선택)',v:m.sub,ph:'사람 갇힘'},{k:'act',label:'행동 순서 (한 줄에 하나)',type:'area',v:m.act,req:1},{k:'call',label:'연락처',v:m.call,ph:'119, 승강기업체 1588-0000'}],del:i>=0?async ()=>{if((await uiC('지울까요?')))run('emMan',{op:'del',sit:m.sit,sub:m.sub},r=>{EM=r;emManList()})}:null},r=>run('emMan',Object.assign({sit:m.sit||r.nsit,sub:m.sub||''},r),q=>{EM=q;emManList();toast('저장')}))}
function stCatEdit(i){const c=i>=0?ST.catList[i]:{name:'',words:''};fsh({title:i>=0?'분야 수정':'+ 분야',fields:[{k:'to',label:'분야 이름',v:c.name,req:1,ph:'방충망'},{k:'words',label:'단어 (쉼표)',v:c.words.replace(/\|/g,', '),ph:'방충망, 모기장'}]},r=>run('cwCat',{name:c.name||r.to,to:r.to,words:r.words},q=>{ST=q;stCats();toast('저장')}))}
function stOpt(){fsh({title:'반복 민원 기준',fields:[{k:'min',label:'같은 호실 몇 번 이상',type:'number',v:ST.min},{k:'days',label:'기본 기간 (일)',type:'number',v:ST.days},{k:'exclude',label:'빼고 셀 단어 (쉼표)',v:ST.exclude,hint:'입주·퇴거·방 구경은 현장 기능 켜기에 따라 자동'}]},r=>run('cwOpt',r,q=>{stDraw(q);toast('저장')}))}
function stNote(i){const x=ST.rooms[i];fsh({title:x.room+(x.room==='공용'?'':'호')+' 상태·메모',fields:[{k:'st',label:'상태',type:'sel',opts:ST.admin?ST.states:ST.states.filter(s=>s!=='제외'),v:x.note?x.note.st:'지켜보기'},{k:'memo',label:'메모',type:'area',v:x.note?x.note.memo:'',ph:'수직배관 교체 견적 요청, 12/5 업체 방문'}]},r=>run('cwNote',{room:x.room,st:r.st,memo:r.memo,days:ST.days},q=>{stDraw(q);toast('저장')}))}
function rlEdit(i){const r=i>=0?HR.rlines[i]:{who:'책임자',to:''};fsh({title:'📤 보고선',desc:'받는 곳: 팀원 이름 또는 표시이름:메일주소 (쉼표, 첫 번째가 기본)',fields:[{k:'who',label:'보내는 사람',type:'sel',opts:['책임자'].concat(HR.members),v:r.who},{k:'to',label:'받는 곳',v:r.to,req:1,ph:'이소장, 본사:hq@company.com, 회장:ceo@company.com'}]},x=>run('hrRL',{op:'set',who:x.who,to:x.to},h=>{hrDraw(h);toast('보고선 저장')}))}


function ofFcMsg(r){const k=r&&r.fcKeep;return k&&k.length?'저장했어요 · 손으로 고친 날짜는 그대로 뒀어요: '+k.join(', ')+' — 새 사용승인일에 맞추려면 법정 기한에서 날짜를 고쳐 주세요':''}
function setApprHtml(s){if(!s||!s.apprOk)return '';return '<div class="it" id="set-appr-c"><div class="tx"><b>📅 사용승인일</b> <span class="mt">건축물관리대장 날짜 — 소방 종합점검은 그 달, 작동점검은 6개월 뒤 달 말일까지 (소방시설법 시행규칙 별표 3)</span></div>'+(s.apprRaw&&!s.appr?'<div class="mt">지금 적힌 값: '+E(s.apprRaw)+' (날짜로 골라 저장해 주세요)</div>':'')+'<div class="bt"><input type="date" id="set-appr" aria-label="사용승인일" value="'+E(s.appr||'')+'" style="width:auto;min-height:0"><button class="sm" onclick="setAppr()">저장</button></div></div>'}
function setAppr(){const el=$('set-appr'),v=el?el.value:'';if(!v){toast('날짜를 골라 주세요');return}run('ofSite',{key:(SET.site&&SET.site.apprKey)||'사용승인일',val:v},r=>{toast(ofFcMsg(r)||'저장했어요 · 소방 점검 날짜를 맞췄어요',6000);setLoad()})}

let SET={};
function setLoad(){run('cfgSite',{},s=>{SET.site=s;pushCard();if(FAV&&FAV.head&&!s.hq)google.script.run.withSuccessHandler(x=>{SET.hq=x;setDraw()}).withFailureHandler(()=>{}).teamApi(K,'hqLink',{op:'get'});if(FAV&&FAV.head)google.script.run.withSuccessHandler(o=>{SET.off=o;setDraw()}).withFailureHandler(()=>{}).teamApi(K,'offGet',{});setDraw();google.script.run.withSuccessHandler(b=>{SET.bk=b;setDraw()}).withFailureHandler(e=>{SET.bk={error:e.message};setDraw()}).teamApi(K,'cfgList',{})})}
function setDraw(){const s=SET.site;if(!s)return;let h='';
h+='<div class="it"><div class="tx"><b>🏢 현장 유형</b> <span class="mt">고르면 맞는 기능만 켜져요 (아래에서 하나씩 바꿀 수 있어요)</span></div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px">'+s.types.map(t=>'<span class="chip2'+(t===s.type?' on':'')+'" onclick="setType(\''+EJ(t)+'\')">'+E(t)+'</span>').join('')+'</div></div>';h+=setApprHtml(s);
h+='<div class="it"><div class="tx"><b>🔌 기능 켜기·끄기</b> <span class="mt">끄면 홈·설명서에서 숨고, 반복 민원 분야·제외 단어도 따라 바뀌어요</span></div>'+s.feats.map(f=>'<label style="display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-bottom:1px solid var(--ln,#e5e7eb)"><input type="checkbox" style="width:auto;min-height:0;margin-top:3px"'+(f.on?' checked':'')+' onchange="setFeat(\''+EJ(f.key)+'\',this.checked)"><span><b>'+E(f.name)+'</b><br><span class="mt">'+E(f.desc)+'</span></span></label>').join('')+'</div>';
if(SET.off)h+='<div class="it"><div class="tx"><b>🖥 관리실 톡창</b> <span class="mt">관리실 PC 브라우저에 즐겨찾기로 두는 주소 · 구글 로그인 없이 · Enter로 바로 보내기 · 비상 경보도 떠요</span></div>'+(SET.off.on?'<div class="mt" style="word-break:break-all;margin:6px 0"><b>'+E(SET.off.url)+'</b></div><div class="bt"><button class="sm" onclick="setCopy(SET.off.url)">주소 복사</button><a class="btn m sm" href="'+SET.off.url+'" target="_blank">열어 보기</a><button class="m sm" onclick="(async()=>{if((await uiC(\'새 주소를 만들면 지금 주소는 바로 끊겨요. 할까요?\')))run(\'offNew\',{},o=>{SET.off=o;setDraw();toast(\'새 주소 — 관리실 PC 즐겨찾기를 바꿔 주세요\',5000)})})()">주소 새로 만들기</button><button class="r sm" onclick="(async()=>{if((await uiC(\'관리실 톡창을 끌까요?\')))run(\'offStop\',{},o=>{SET.off=o;setDraw()})})()">끄기</button></div><div class="mt">마지막 접속: '+E(SET.off.seen||'-')+' · 주소가 새면 [주소 새로 만들기]로 끊으세요.</div>':'<div class="bt"><button onclick="run(\'offMake\',{},o=>{SET.off=o;setDraw()})">관리실 톡창 만들기</button></div>')+'</div>';
const b=SET.bk;h+='<div class="it"><div class="tx"><b>💾 설정 백업·복원</b> <span class="mt">현장 설정(조직·결재·대화방·근무패턴·맞춤·보고선·매뉴얼·분류·현장정보·양식 목록·대장…)을 파일로</span></div>';
if(b&&b.error)h+='<div class="mt">'+E(b.error)+'</div>';else if(b){h+='<div class="mt">저장 위치: <b>'+E(b.folder||'출력폴더 / 설정백업')+'</b> · 자동 '+E(b.auto)+' · 최근 '+E(b.keep)+'개 보관 · 대장 '+(b.lists?'포함':'빼고')+'</div><div class="bt"><button class="sm" onclick="setBackup()">지금 백업</button><button class="m sm" onclick="setDown()">내 폰에 받기</button><button class="m sm" onclick="$(\'cfg-f\').click()">파일로 복원</button>'+(b.head?'<button class="m sm" onclick="setOpt()">위치·주기</button>':'')+'</div><input type="file" id="cfg-f" class="hide" accept=".json,application/json" onchange="setFile(this)">'+(b.list.map((x,i)=>'<div class="mt" style="display:flex;justify-content:space-between;align-items:center;padding:4px 0">'+E(x.at)+' · '+E(x.name.replace(/^설정백업_[^_]+_\d+_\d+_?/,'').replace('.json','')||'수동')+' <a href="#" onclick="setPeek(\''+EJ(x.id)+'\');return false">살펴보기·복원</a></div>').join('')||'<div class="mt">아직 백업 없음</div>')}else h+='<div class="mt">불러오는 중…</div>';
h+='<div class="mt" style="margin-top:6px">공유 드라이브 폴더를 정해 두면 현장 사람(책임자)들이 같이 보관해요. 복원 전에는 지금 상태를 자동으로 한 번 더 백업해요.</div></div>';
h+=hqLinkHtml();h+=pushHtml();h+='<div class="it"><div class="tx"><b>🔧 다른 설정</b></div><div class="bt"><button class="m sm" onclick="tab(\'hr\');setTimeout(()=>{const e=$(\'org-box\');e&&e.scrollIntoView()},700)">조직·결재·서명·위임·보고선·맞춤</button><button class="m sm" onclick="tab(\'offi\')">현장정보·공식양식</button><button class="m sm" onclick="tab(\'em\')">비상 매뉴얼</button><button class="m sm" onclick="tab(\'st\')">반복 민원 분야</button><button class="m sm" onclick="tab(\'help\')">📖 설명서</button></div></div>';
$('set-box').innerHTML=h}
async function setType(t){if(t!=='직접 고르기'&&!(await uiC('"'+t+'" 기본 기능으로 바꿀까요? (기능 켜기·끄기가 그 유형 기본으로 바뀌어요)')))return;run('cfgSiteSet',{type:t},s=>{SET.site=s;setDraw();favReload();toast('현장 유형: '+t)})}
function setFeat(k,on){run('cfgSiteSet',{key:k,on:on},s=>{SET.site=s;setDraw();favReload()})}
function favReload(){try{run('favGet',{},f=>{FAV=f;favDraw()})}catch(e){}}
async function setCopy(u){try{navigator.clipboard.writeText(u).then(()=>toast('복사했어요. 관리실 PC 브라우저에 붙여 넣고 즐겨찾기에 추가해 주세요'))}catch(e){(await uiP('복사하세요',u))}}
function setBackup(){toast('백업 중…',30000);run('cfgBackup',{},r=>{SET.bk=Object.assign(SET.bk||{},{list:r.list});setDraw();toast('백업했어요 ('+r.n+'개 묶음)')})}
function setDown(){toast('준비 중…',20000);run('cfgDownload',{},t=>{if(window.FacAndroid){const ok=FacAndroid.saveFile('설정백업_'+new Date().toISOString().slice(0,10)+'.json','application/json',btoa(unescape(encodeURIComponent(t))));toast(ok?'다운로드/시설ERP 폴더에 저장했어요':'저장 실패',5000);return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download='설정백업_'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();toast('내려받았어요. 폰 다운로드 폴더에 있어요',5000)})}
function setFile(el){const f=el.files[0];el.value='';if(!f)return;const rd=new FileReader();rd.onload=()=>setPeek(null,String(rd.result));rd.readAsText(f)}
function setPeek(id,text){run('cfgPeek',id?{id:id}:{text:text},p=>{fsh({title:'백업 살펴보기',desc:p.at+' · '+(p.by||'')+(p.other?' · ⚠ 다른 현장('+p.site+') 백업이에요':''),fields:p.sheets.map(s=>({k:s.name,label:s.name+' — 백업 '+s.rows+'줄 / 지금 '+s.now+'줄',type:'chk',v:true})),ok:'고른 것 복원',},async sel=>{const only=Object.keys(sel).filter(k=>sel[k]);if(!only.length)return;const ag=(await uiP('[확인] 고른 '+only.length+'개 설정이 백업 내용으로 바뀌어요. (지금 상태는 자동 백업됨)\n계속하려면 복원 이라고 입력하세요'));if(ag===null)return;run('cfgRestore',Object.assign(id?{id:id}:{text:text},{again:ag,only:only}),r=>{toast('복원했어요: '+r.done.length+'개 — 새로고침합니다',4000);setTimeout(()=>location.reload(),1500)})})})}
function setOpt(){const b=SET.bk;fsh({title:'백업 위치·주기',fields:[{k:'folder',label:'저장 폴더 (구글 드라이브·공유 드라이브 폴더 링크)',v:'',ph:b.folder?'지금: '+b.folder+' (비우면 그대로)':'비우면 출력폴더/설정백업'},{k:'auto',label:'자동 백업',type:'sel',opts:['끔','매일','매주','매월'],v:b.auto},{k:'keep',label:'보관 개수',type:'number',v:b.keep},{k:'lists',label:'설비 대장·재고 장부도 같이 백업',type:'chk',v:b.lists}]},r=>{const q={auto:r.auto,keep:r.keep,lists:r.lists};if(r.folder)q.folder=r.folder;run('cfgOpt',q,x=>{SET.bk=x;setDraw();toast('저장')})})}


function deskInit(){document.body.classList.add('desk');const m=$('me');if(m)m.textContent='🖥 관리실 톡창 · Enter 보내기, Shift+Enter 줄바꿈';tab('talk');
$('tx').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();talkSend()}});
let last='',base=document.title;window._tk=(()=>{if(CUR!=='talk')return;run('talk',{ch:ROOM},r=>{const a=r.talk,l=a.length?a[a.length-1]:null,key=l?l.at+l.who+l.t:'';if(last&&key!==last&&l&&l.who!==ME.name){document.title='(새 글) '+base;try{const c=new (window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=740;o.connect(g);g.connect(c.destination);g.gain.value=.15;o.start();setTimeout(()=>o.stop(),250)}catch(e){}}last=key;talkDraw(a)})});
window.addEventListener('focus',()=>{document.title=base});
document.addEventListener('dragover',e=>e.preventDefault());document.addEventListener('drop',e=>{e.preventDefault();const fs=[...e.dataTransfer.files];if(!fs.length)return;const im=fs.filter(f=>/^image\//.test(f.type)),ot=fs.filter(f=>!/^image\//.test(f.type));if(im.length)pickPics({files:im,value:''});if(ot.length)pickFiles({files:ot,value:''})})}
document.addEventListener('DOMContentLoaded',()=>{if(typeof DESK!=='undefined'&&DESK)setTimeout(deskInit,300)});


document.addEventListener('DOMContentLoaded',()=>{if(!window.FacAndroid)return;document.body.classList.add('inapp');let n=0;const t=setInterval(()=>{let tk='';try{tk=FacAndroid.pushToken()}catch(e){}if(tk||++n>20){clearInterval(t);if(tk&&localStorage.getItem('pushTk')!==tk)google.script.run.withSuccessHandler(()=>{try{localStorage.setItem('pushTk',tk)}catch(e){}}).withFailureHandler(()=>{}).teamApi(K,'pushReg',{token:tk,dev:'android'})}},1500)});
function pushCard(){if(!FAV||!FAV.head)return;google.script.run.withSuccessHandler(p=>{SET.push=p;setDraw()}).withFailureHandler(()=>{}).teamApi(K,'pushGet',{})}
function pushHtml(){const p=SET.push;if(!p)return '';return '<div class="it"><div class="tx"><b>📲 앱 푸시</b> <span class="mt">안드로이드 앱이 꺼져 있어도 비상·보고·톡·결재 알림 (FCM, 무료)</span></div><div class="mt">'+(p.on?'연결됨 · 프로젝트 '+E(p.project)+' · 등록 기기 '+p.devices+'대 (내 기기 '+p.mine+')':'아직 연결 안 됨')+'</div><div class="bt">'+(p.owner?'<button class="sm" onclick="pushSet()">'+(p.on?'키 바꾸기':'연결하기')+'</button>'+(p.on?'<button class="r sm" onclick="(async()=>{if((await uiC(\'푸시 연결을 끊을까요?\')))run(\'pushCfg\',{off:true},x=>{SET.push=x;setDraw()})})()">끊기</button>':''):'')+(p.on?'<button class="m sm" onclick="run(\'pushTest\',{},x=>toast(x.sent?\'보냈어요 — 폰 알림 확인\':\'내 폰이 등록 안 됐어요 (앱으로 접속해야 해요)\',5000))">내 폰으로 시험</button>':'')+'</div>'+(p.owner&&!p.on?'<div class="mt">파이어베이스 콘솔(무료) → 프로젝트 → 설정 → 서비스 계정 → 새 비공개 키 → 받은 JSON 내용을 붙여넣어요. 키는 다시 화면에 안 나와요.</div>':'')+'</div>'}
function pushSet(){fsh({title:'앱 푸시 연결 (소유자)',desc:'파이어베이스 서비스 계정 키(JSON) 전체를 붙여넣으세요. 다른 사람에게 보내지 마세요.',fields:[{k:'json',label:'서비스 계정 키 JSON',type:'area',req:1}]},r=>run('pushCfg',{json:r.json},x=>{SET.push=x;setDraw();toast('푸시 연결됨')}))}


let HQ=null,HQP='',HQV='fm',HQSEL={};
function hqLoad(){run('hqList',{},r=>{HQ=r;hqDraw();const old=r.sites.some(s=>!s.synced||(Date.now()-new Date(String(s.synced).replace(' ','T')+':00+09:00'))>36e5);if(old&&r.sites.length){toast('현장 요약 받는 중…',20000);run('hqSync',{},x=>{HQ=x;hqDraw();toast('최신으로 받았어요')})}})}
function hqDraw(){const r=HQ;if(!r)return;const S=r.sites.filter(s=>!HQP||s.part===HQP),cnt=[0,0,0];S.forEach(s=>cnt[s.risk.lv]++);const unread=r.inbox.filter(x=>x.unread).length;
let h='<div class="row" style="gap:6px"><div class="it" style="flex:1;text-align:center;margin:0"><b style="font-size:21px;color:var(--r)">'+cnt[2]+'</b><div class="mt">🔴 바로 볼 곳</div></div><div class="it" style="flex:1;text-align:center;margin:0"><b style="font-size:21px;color:#b45309">'+cnt[1]+'</b><div class="mt">🟡 챙길 곳</div></div><div class="it" style="flex:1;text-align:center;margin:0"><b style="font-size:21px;color:var(--g)">'+cnt[0]+'</b><div class="mt">🟢 정상</div></div></div>';
h+='<div style="display:flex;gap:4px;overflow-x:auto;margin:8px 0">'+['전체'].concat(r.parts).map(p=>'<span class="chip2'+((HQP||'전체')===p?' on':'')+'" onclick="HQP=\''+(p==='전체'?'':E(p))+'\';hqDraw()">'+E(p)+'</span>').join('')+'<span style="flex:1"></span><span class="chip2'+(HQV==='fm'?' on':'')+'" onclick="HQV=\'fm\';hqDraw()">FM 시설</span><span class="chip2'+(HQV==='am'?' on':'')+'" onclick="HQV=\'am\';hqDraw()">AM 자산</span><span class="chip2'+(HQV==='pt'?' on':'')+'" onclick="HQV=\'pt\';hqDraw()">부서</span></div>';
h+='<div class="bt"><button class="sm" onclick="toast(\'받는 중…\',20000);run(\'hqSync\',{},x=>{HQ=x;hqDraw();toast(\'받았어요\')})">↻ 동기화</button>'+(r.lead?'<button class="sm" onclick="hqSendForm()">📢 공지·📌 지시</button>':'')+'<button class="m sm" onclick="hqApv()">🧾 결재함'+(r.apvTodo?' ('+r.apvTodo+')':'')+'</button><button class="m sm" onclick="hqBw()">💼 경리·인사 업무함'+(r.bwTodo?' ('+r.bwTodo+')':'')+'</button><button class="m sm" onclick="cmdOpen()">📣 소장 커맨드</button><button class="m sm" onclick="hqDirs()">지시 현황</button><button class="m sm" onclick="hqInbox()">📨 보고함'+(unread?' ('+unread+')':'')+'</button>'+(r.all?'<button class="m sm" onclick="bizOpen()">🏭 사업체·계약</button><button class="m sm" onclick="hqFormsOpen()">📄 통합 양식 배포</button><button class="m sm" onclick="hqAddForm()">+ 현장 연결</button>':'')+'</div>';
h+=S.sort((a,b)=>b.risk.lv-a.risk.lv).map(s=>{const i=r.sites.indexOf(s),f=(s.sum||{}).fm||{},a=(s.sum||{}).am||{},col=['g','y','r'][s.risk.lv];
if(HQV==='pt'){const P=(s.sum||{}).parts||[];return '<div class="it '+col+'"><div class="tx" onclick="hqSite('+i+')"><b>'+E(s.name)+'</b> <span class="mt">'+E(s.part||'')+(s.head?' · 소장 '+E(s.head):'')+'</span></div><table style="width:100%;font-size:12.5px;margin-top:6px;border-collapse:collapse"><tr class="mt"><td>부서</td><td>인원</td><td>휴가</td><td>특근(월)</td><td>업무</td><td>담당</td></tr>'+(P.map(x=>'<tr style="border-top:1px solid #e5e7eb"><td><b>'+E(x.part)+'</b></td><td>'+x.n+'</td><td>'+(x.off?'<b style="color:#b45309">'+x.off+'</b>':0)+'</td><td>'+x.ot+'h</td><td>'+x.duty+'</td><td>'+E(x.lead||'-')+'</td></tr>').join('')||'<tr><td colspan=6 class="mt">부서 정보 없음 (동기화 필요)</td></tr>')+'</table></div>'}
const kp=HQV==='fm'?[['미결',f.pending,f.pendingOld?f.pendingOld+' 오래됨':''],['민원',f.cw,f.cwOld?f.cwOld+' 지연':''],['법정 30일',f.legal30,f.legalLate?f.legalLate+' 지남':''],['설비',(f.eqBroken||0)+(f.eqLate||0),f.eqSoon?f.eqSoon+' 임박':''],['작업허가',f.wp,''],['재고 부족',f.low,''],['오늘 휴가',f.offToday,''],['특근(월)',f.otHours!=null?f.otHours+'h':'','']]:[['호실',a.units,''],['임대만료 90일',a.leaseEnd90,a.leaseEnd30?a.leaseEnd30+' (30일)':''],['이번달 입주',a.moveIn,''],['퇴거 예정',a.moveOut,''],['업체계약 만료',a.vendEnd60,'60일 내'],['지출(월)',a.spend!=null?Math.round(a.spend/1e4)+'만':'',a.budget?'예산 '+Math.round(a.spend/a.budget*100)+'%':'']];
return '<div class="it '+col+'"><label style="float:right;font-size:12.5px" onclick="event.stopPropagation()"><input type="checkbox" style="width:auto;min-height:0" '+(HQSEL[s.name]?'checked':'')+' onchange="HQSEL[\''+EJ(s.name)+'\']=this.checked"> 선택</label><div class="tx" onclick="hqSite('+i+')"><b>'+E(s.name)+'</b> <span class="mt">'+[s.part,s.head?'소장 '+s.head:''].filter(x=>x).map(E).join(' · ')+'</span></div>'+(s.err?'<div class="mt" style="color:var(--r)">⚠ '+E(s.err)+'</div>':'')+(s.risk.why.length?'<div class="mt">'+s.risk.why.slice(0,3).map(E).join(' · ')+'</div>':'')+'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:6px" onclick="hqSite('+i+')">'+kp.map(k=>'<div style="background:var(--bg,#f3f4f6);border-radius:8px;padding:5px;text-align:center"><b>'+(k[1]===undefined||k[1]===''?'-':E(k[1]))+'</b><div class="mt" style="font-size:12.5px">'+E(k[0])+(k[2]?'<br>'+E(k[2]):'')+'</div></div>').join('')+'</div><div class="mt" style="font-size:12.5px;margin-top:4px;display:flex;justify-content:space-between;align-items:center"><span>받은 시각 '+E(String(s.synced||'-').slice(5,16))+'</span>'+(r.lead?'<button class="sm" onclick="event.stopPropagation();cmdNew([\''+EJ(s.name)+'\'])">📣 소장에게</button>':'')+'</div></div>'}).join('')||'<div class="empty">연결된 현장이 없어요'+(r.all?' — + 현장 연결 (각 현장 책임자가 현장 설정 → 본사 연결에서 코드를 줘요)':'')+'</div>';
$('hq-box').innerHTML=h}
function hqSite(i){const s=HQ.sites[i],f=(s.sum||{}).fm||{},a=(s.sum||{}).am||{};$('hq-box').innerHTML='<div class="bt"><button class="m sm" onclick="hqDraw()">← 전체</button>'+(HQ.all?'<button class="m sm" onclick="hqEditForm('+i+')">현장 설정</button>':'')+'</div><div class="it '+['g','y','r'][s.risk.lv]+'"><div class="tx"><b style="font-size:17px">'+E(s.name)+'</b> <span class="mt">'+E(s.part||'')+(s.head?' · 소장 '+E(s.head):'')+'</span></div><div class="mt">'+(s.risk.why.map(E).join('<br>')||'특이사항 없음')+'</div></div><div class="it"><div class="tx"><b>FM 시설 운영</b></div><div class="mt">미결 '+(f.pending??'-')+' (7일 넘음 '+(f.pendingOld??'-')+') · 공용 민원 '+(f.cw??'-')+' · 비상 30일 '+(f.em30??'-')+'회<br>다가오는 법정: '+((f.legalNext||[]).map(E).join(', ')||'-')+'<br>반복 민원: '+((f.repeat||[]).map(E).join(', ')||'-')+'<br>설비 고장 '+(f.eqBroken??'-')+' · 점검 지남 '+(f.eqLate??'-')+' · 임박 '+(f.eqSoon??'-')+' · 작업허가 진행 '+(f.wp??'-')+' · 재고 부족 '+(f.low??'-')+'<br>오늘 휴가 '+(f.offToday??'-')+'명 · 이번 달 특근 '+(f.otHours??'-')+'시간</div></div><div class="it"><div class="tx"><b>AM 자산 운영</b></div><div class="mt">호실 '+(a.units??'-')+' · 이번 달 입주 '+(a.moveIn??'-')+' · 퇴거 예정 '+(a.moveOut??'-')+'<br>임대 만료 90일 내 '+(a.leaseEnd90??'-')+': '+((a.leaseList||[]).map(E).join(', ')||'-')+'<br>업체 계약 만료 60일 내 '+(a.vendEnd60??'-')+' · 이번 달 지출 '+(a.spend!=null?a.spend.toLocaleString()+'원':'-')+(a.budget?' / 예산 '+a.budget.toLocaleString()+'원':'')+'</div></div><div class="it"><div class="tx"><b>본사 지시</b></div><div class="mt">'+(((s.sum||{}).dir||[]).slice(-8).reverse().map(d=>E(d.no)+' '+E(d.st)+(d.by?' ('+E(d.by)+')':'')+(d.memo?' — '+E(d.memo):'')).join('<br>')||'없음')+'</div></div>'}
function hqSendForm(){const names=HQ.sites.filter(s=>HQSEL[s.name]).map(s=>s.name);fsh({title:'📢 공지 · 📌 지시 보내기',desc:names.length?'보낼 현장: '+names.join(', '):'현장 카드에서 [선택]을 체크하거나, 아래에서 전체 선택',fields:[{k:'kind',label:'종류',type:'sel',opts:['공지','지시'],v:'지시',hint:'지시는 기한·완료를 추적'},{k:'all',label:'보이는 현장 전부에 보내기',type:'chk',v:!names.length},{k:'title',label:'제목',req:1,ph:'예: 동절기 동파 대비 점검'},{k:'body',label:'내용',type:'area',ph:'점검 항목, 보고 방법…'},{k:'due',label:'기한 (지시)',type:'date'}],ok:'보내기'},async r=>{const tg=r.all?HQ.sites.filter(s=>!HQP||s.part===HQP).map(s=>s.name):names;if(!tg.length){toast('현장을 고르세요');return}if(!(await uiC(tg.length+'개 현장에 '+r.kind+'를 보낼까요?')))return;run('hqSend',{kind:r.kind,title:r.title,body:r.body,due:r.due,sites:tg},x=>{HQ=x;HQSEL={};hqDraw();toast(r.kind+' 보냈어요 — 업무 메모·앱 알림으로 가요',5000)})})}
function hqDirs(){$('hq-box').innerHTML='<div class="bt"><button class="m sm" onclick="hqDraw()">← 전체</button><button class="m sm" onclick="toast(\'받는 중…\',20000);run(\'hqSync\',{},x=>{HQ=x;hqDirs()})">↻ 현황 새로</button></div>'+(HQ.dirs.map(d=>{const done=d.st.filter(x=>x.st==='완료').length;return '<div class="it'+(d.kind==='지시'&&done<d.st.length?(d.due&&d.due<new Date(Date.now()+9*36e5).toISOString().slice(0,10)?' r':' y'):'')+'"><div class="tx">'+(d.kind==='지시'?'📌':'📢')+' <b>'+E(d.title)+'</b> <span class="mt">'+E(d.at.slice(5,16))+' '+E(d.who)+(d.due?' · 기한 '+E(d.due):'')+'</span></div>'+(d.kind==='지시'?'<div class="mt">완료 '+done+'/'+d.st.length+'</div><div class="mt">'+d.st.map(x=>(x.st==='완료'?'✅ ':'⏳ ')+E(x.site)+(x.by?' ('+E(x.by)+')':'')+(x.memo?' — '+E(x.memo):'')).join('<br>')+'</div>':'<div class="mt">'+d.st.map(x=>E(x.site)).join(', ')+'</div>')+'</div>'}).join('')||'<div class="empty">보낸 공지·지시 없음</div>')}
function hqInbox(){$('hq-box').innerHTML='<div class="bt"><button class="m sm" onclick="hqDraw()">← 전체</button></div><div class="mt">현장에서 보고선 \'본사(허브)\'로 보낸 보고</div>'+(HQ.inbox.map(x=>'<div class="it'+(x.unread?' y':'')+'"><div class="tx"><b>'+E(x.site)+'</b> · '+E(x.who)+' <span class="mt">'+E(x.at.slice(5,16))+'</span></div><div class="mt" style="white-space:pre-wrap">'+E(x.text)+'</div></div>').join('')||'<div class="empty">보고 없음</div>');if(HQ.inbox.some(x=>x.unread))run('hqInRead',{},x=>{HQ=x})}
function hqAddForm(){fsh({title:'+ 현장 연결',desc:'현장 책임자가 [현장 설정 → 🏢 본사 연결]에서 만든 연결 코드를 붙여넣어요.',fields:[{k:'code',label:'연결 코드',type:'area',req:1},{k:'name',label:'현장 이름 (비우면 현장 이름 그대로)'},{k:'part',label:'본부·지부',type:HQ.parts.length?'sel':'text',opts:HQ.parts.concat(['']),v:HQ.parts[0]||'',hint:'본사 조직의 파트 이름 = 본부·지부'},{k:'head',label:'소장 (본사 팀원 이름)'}],ok:'연결'},r=>{toast('연결하는 중…',20000);run('hqAdd',r,x=>{HQ=x;hqDraw();toast('연결했어요')})})}
function hqEditForm(i){const s=HQ.sites[i];fsh({title:'현장 설정 · '+s.name,desc:'구독: '+(s.sub?s.sub+'까지':'없음'),fields:[{k:'name',label:'현장 이름',v:s.name},{k:'part',label:'본부·지부',v:s.part},{k:'head',label:'소장',v:s.head},{k:'sub',label:'본사 구독 배정 — 이 날짜까지 유료 기능 (비우면 그대로)',type:'date'},{k:'seats',label:'좌석 수',type:'number',v:''}],del:async ()=>{if((await uiC(s.name+' 연결을 끊을까요? (현장 자료는 그대로)')))run('hqEdit',{site:s.name,del:true},x=>{HQ=x;hqDraw()})},delLabel:'연결 끊기'},r=>{const go=()=>run('hqEdit',{site:s.name,name:r.name,part:r.part,head:r.head},x=>{HQ=x;hqDraw();toast('저장')});if(r.sub)run('hqSub',{site:s.name,until:r.sub,seats:r.seats||1},()=>{toast('구독 배정');go()});else go()})}
function hqApv(){run('hqaList',{},a=>{$('hq-box').innerHTML='<div class="bt"><button class="m sm" onclick="hqLoad()">← 전체</button></div><div class="mt">현장에서 올린 본사 결재 — 본부장(지부장) → '+(a.cap?a.cap.toLocaleString()+'원 이상은 ':'')+'팀장</div>'+(a.list.map((x,i)=>'<div class="it'+(x.mine?' y':x.st==='반려'?' r':'')+'"><div class="tx">🧾 <b>'+E(x.title)+'</b> <span class="mt">'+E(x.site)+' · '+E(x.kind)+(x.amount?' · '+(+x.amount).toLocaleString()+'원':'')+' · '+E(x.st)+(x.st==='결재중'?' ('+(x.step==='2'?'팀장':'본부장')+' 차례)':'')+'</span></div><div class="mt" style="white-space:pre-wrap">'+E(x.who)+' '+E(x.at.slice(5,16))+(x.body?'\n'+E(x.body):'')+(x.log?'\n기록: '+E(x.log):'')+'</div>'+(x.mine?'<div class="bt"><button class="g sm" onclick="hqApvAct(\''+EJ(x.no)+'\',true)">승인</button><button class="r sm" onclick="hqApvAct(\''+EJ(x.no)+'\',false)">반려</button></div>':'')+'</div>').join('')||'<div class="empty">결재 없음</div>')})}
function hqApvAct(no,ok){fsh({title:ok?'승인':'반려',fields:[{k:'note',label:'의견 (현장에 보임)',type:'area'}],ok:ok?'승인':'반려'},r=>run('hqaAct',{no:no,ok:ok,note:r.note},()=>{toast(ok?'승인 — 현장에 알렸어요':'반려 — 현장에 알렸어요');hqApv()}))}


let HQD=null;
function hqdLoad(){cmdLoad();bwLoad();run('hqdList',{},r=>{hqdDraw(r);run('hqaMine',{},a=>{HQA=a;hqaDraw()})})}
let HQA=null;
function hqaDraw(){const a=HQA;if(!a)return;if(!a.can&&!a.list.length){const e0=$('hqa-box');if(e0)e0.remove();return}let el=$('hqa-box');if(!el){el=document.createElement('div');el.id='hqa-box';$('hqd-box').after(el)}el.innerHTML='<div class="it"><div class="tx"><b>🧾 본사 결재</b> <span class="mt">지출결의·구매요청·공사·용역 → 본부장 → 팀장, 결과는 업무 메모로</span></div>'+(a.can?'<div class="bt"><button class="sm" onclick="hqaForm()">+ 본사 결재 올리기</button></div>':'')+(a.list.map(x=>'<div class="mt" style="padding:4px 0;border-top:1px solid #e5e7eb">'+(x.st==='승인'?'✅':x.st==='반려'?'↩':'⏳')+' <b>'+E(x.title)+'</b> '+E(x.kind)+(x.amount?' '+(+x.amount).toLocaleString()+'원':'')+' · '+E(x.st)+(x.by?' ('+E(x.by)+')':'')+(x.note?' — '+E(x.note):'')+'</div>').join('')||'<div class="mt">올린 결재 없음</div>')+'</div>'}
function hqaForm(){fsh({title:'+ 본사 결재 올리기',fields:[{k:'kind',label:'종류',type:'sel',opts:HQA.kinds,v:HQA.kinds[0]},{k:'title',label:'제목',req:1,ph:'예: 지하 배수펌프 교체'},{k:'amount',label:'금액 (원)',type:'number'},{k:'body',label:'내용',type:'area',ph:'사유, 업체, 견적 비교, 일정…'}],ok:'본사로 올리기'},r=>run('hqaAdd',r,a=>{HQA=a;hqaDraw();toast('본사로 올렸어요')}))}
function hqdDraw(r){HQD=r;const T=new Date(Date.now()+9*36e5).toISOString().slice(0,10);$('hqd-box').innerHTML='<div class="mt">'+E(r.hub||'본사')+'에서 온 지시 — 완료하면 본사에 자동으로 보여요</div>'+(r.list.map((x,i)=>'<div class="it'+(x.st==='완료'?'':(x.due&&x.due<T?' r':' y'))+'"><div class="tx">📌 <b>'+E(x.title)+'</b> <span class="mt">'+E(x.at.slice(5,10))+(x.due?' · 기한 '+E(x.due):'')+' · '+E(x.st)+'</span></div><div class="mt" style="white-space:pre-wrap">'+E(x.body)+'</div>'+(x.st==='완료'?'<div class="mt">✅ '+E(x.by)+' '+E(String(x.done).slice(5,16))+(x.memo?' — '+E(x.memo):'')+'</div>':'')+(r.can?'<div class="bt">'+(x.st==='완료'?'<button class="m sm" onclick="run(\'hqdDone\',{no:HQD.list['+i+'].no,undo:true},hqdDraw)">완료 취소</button>':'<button class="g sm" onclick="hqdDone('+i+')">완료</button>')+'</div>':'')+'</div>').join('')||'<div class="empty">본사 지시 없음</div>')}
function hqdDone(i){const x=HQD.list[i];fsh({title:'완료 · '+x.title,fields:[{k:'memo',label:'결과 메모 (본사에 보임)',type:'area',ph:'예: 보온재 12곳 보강, 사진은 업무 메모'}],ok:'완료'},r=>run('hqdDone',{no:x.no,memo:r.memo},q=>{hqdDraw(q);toast('완료했어요. 본사에 반영돼요')}))}
function hqLinkHtml(){const L=SET.hq;if(!L)return '';return '<div class="it"><div class="tx"><b>🏢 본사 연결</b> <span class="mt">본사 허브가 이 현장 요약(숫자·호실, 개인정보 없음)을 보고, 공지·지시를 보내요</span></div>'+(L.on?'<div class="mt">'+(L.linked?'연결됨: <b>'+E(L.hub)+'</b>':'코드 만들었음 — 본사에 전달하세요')+'</div><div class="bt"><button class="sm" onclick="setCopy(SET.hq.code)">연결 코드 복사</button><button class="m sm" onclick="(async()=>{if((await uiC(\'새 코드를 만들면 본사 연결이 끊겨요. 할까요?\')))run(\'hqLink\',{op:\'new\'},x=>{SET.hq=x;setDraw()})})()">코드 새로</button><button class="r sm" onclick="(async()=>{if((await uiC(\'본사 연결을 끊을까요?\')))run(\'hqLink\',{op:\'off\'},x=>{SET.hq=x;setDraw()})})()">끊기</button></div><div class="mt">본사 보고: 보고선 받는 곳에 \'본사(허브)\'를 넣으면 📨 보고가 본사 보고함으로 가요.</div>':'<div class="bt"><button onclick="run(\'hqLink\',{op:\'make\'},x=>{SET.hq=x;setDraw()})">연결 코드 만들기</button></div>')+'</div>'}


let BW=null,BWF=[];
function bwLoad(){google.script.run.withSuccessHandler(r=>{BW=r;bwDraw()}).withFailureHandler(()=>{}).teamApi(K,'bwList',{})}
function bwTable(rows){if(!rows||!rows.length)return '';return '<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12.5px;margin-top:6px;min-width:100%">'+rows.map((r,i)=>'<tr'+(i?' style="border-top:1px solid #e5e7eb"':' class="mt"')+'>'+r.map(c=>'<td style="padding:3px 6px;white-space:nowrap">'+(typeof c==='number'?c.toLocaleString():E(c))+'</td>').join('')+'</tr>').join('')+'</table></div>'}
function bwThread(th){return (th||[]).map(t=>'<div class="mt" style="margin-top:4px;padding:5px 8px;border-radius:8px;background:'+(t.side==='본사'?'#ecfeff':'#f3f4f6')+'"><b>'+E(t.side)+' '+E(t.who)+'</b> '+E(String(t.at).slice(5,16))+'<br>'+E(t.text)+'</div>').join('')}
function bwDraw(){const r=BW;if(!r)return;let el=$('bw-box');if(!el){el=document.createElement('div');el.id='bw-box';($('hqa-box')||$('hqd-box')).after(el)}const st={'제출':'y','보완요청':'r','확인':'g','지급완료':'g'};
el.innerHTML='<div class="it"><div class="tx"><b>💼 본사 제출</b> <span class="mt">'+(r.kinds.indexOf('급여·근태 자료')<0?'월마감은 앱 기록으로 자동 집계 → 본사가 확인·보완요청 (첨부는 지점 드라이브에만)':'월마감·급여 자료는 앱 기록으로 자동 집계 → 본사 경리·인사가 확인·보완요청·지급')+'</span></div>'+(r.can&&r.linked?'<div class="bt">'+r.kinds.map(k=>'<button class="sm" onclick="bwNew(\''+EJ(k)+'\')">+ '+k+'</button>').join('')+'</div>':'<div class="mt">'+(r.linked?'제출은 책임자·담당·경리(서무·관리) 파트만':'본사 연결 후 사용')+'</div>')+(r.list.map((x,i)=>'<div class="it '+(st[x.st]||'')+'" onclick="bwOpen('+i+')"><div class="tx"><b>'+E(x.kind)+'</b> '+E(x.ym)+' <span class="mt">'+E(x.title)+(x.amount?' · '+(+x.amount).toLocaleString()+'원':'')+' · <b>'+E(x.st)+'</b></span></div>'+(x.th.length?'<div class="mt">💬 '+E(x.th[x.th.length-1].text).slice(0,60)+'</div>':'')+'</div>').join('')||'<div class="mt">제출한 건 없음</div>')+'</div>'}
function bwNew(kind){BWF=[];const ym=new Date(Date.now()+9*36e5).toISOString().slice(0,7),auto=kind==='월마감'||kind==='급여·근태 자료';
$('bw-box').innerHTML='<div class="it"><div class="tx"><b>+ '+E(kind)+'</b></div>'+(auto||kind==='증빙·기타 제출'?'<div class="mt">기간</div><input id="bw-ym" type="month" value="'+ym+'"'+(auto?' onchange="bwPrev(\''+EJ(kind)+'\')"':'')+'>':'')+(kind==='전도금 청구'?'<div class="mt">청구 금액 (원)</div><input id="bw-amt" type="number" inputmode="decimal">':'')+(kind==='증빙·기타 제출'?'<div class="mt">제목</div><input id="bw-title" placeholder="예: 11월 세금계산서 수취분">':'')+(BW.biz&&BW.biz.length?'<div class="mt">어느 사업체 건인가요?</div><select id="bw-biz"><option value="">(공통)</option>'+BW.biz.map(b=>'<option>'+E(b)+'</option>').join('')+'</select>':'')+'<div id="bw-prev" class="mt"></div><div class="mt">'+(kind==='전도금 청구'?'사용 계획·내역':'메모')+'</div><div class="row"><textarea id="bw-memo"></textarea><button class="cam" style="flex:0 0 52px" onclick="mic(\'bw-memo\')">🎤</button></div><div class="mt">첨부 (영수증·세금계산서 사진·엑셀, 5개·8MB까지)</div><input type="file" multiple id="bw-f" onchange="bwFiles(this)"><div id="bw-fl" class="mt"></div><div class="bt"><button onclick="bwSend(\''+EJ(kind)+'\')">본사로 제출</button><button class="m" onclick="bwDraw()">취소</button></div></div>';if(auto)bwPrev(kind)}
function bwPrev(kind){const ym=$('bw-ym').value;$('bw-prev').innerHTML='집계 중…';run('bwAuto',{kind:kind,ym:ym},a=>{$('bw-prev').innerHTML='<b>자동 집계 ('+E(a.ym)+')</b>'+(a.total?' 합계 '+a.total.toLocaleString()+'원':'')+bwTable(a.rows)+(a.note?'<div>'+E(a.note)+'</div>':'')+(a.rows.length<2?'<div>기록이 없어요 — 지출·예산·휴가·특근을 앱에 기록하면 채워져요</div>':'')})}
function bwFiles(el){const fs=[...el.files].slice(0,5);BWF=[];let n=0;fs.forEach(f=>{const done=(b,m)=>{BWF.push({name:f.name,mime:m||f.type,b64:b});if(++n===fs.length)$('bw-fl').textContent=BWF.map(x=>x.name).join(', ')};if(/^image\//.test(f.type))b64of(f,done);else{const rd=new FileReader();rd.onload=()=>done(String(rd.result).split(',')[1],f.type);rd.readAsDataURL(f)}})}
function bwSend(kind){const p={biz:($('bw-biz')||{}).value||'',kind:kind,ym:($('bw-ym')||{}).value||'',amount:($('bw-amt')||{}).value||'',title:($('bw-title')||{}).value||'',memo:$('bw-memo').value,files:BWF};if(kind==='전도금 청구'&&!p.amount){toast('금액을 넣으세요');return}toast('본사로 보내는 중…',30000);run('bwSubmit',p,r=>{if(r&&Array.isArray(r.list))BW=r;bwDraw();toast('제출했어요. 본사 확인 결과는 알림으로 와요',5000);setTimeout(bwLoad,800)})}
function bwOpen(i){const x=BW.list[i];$('bw-box').innerHTML='<div class="bt"><button class="m sm" onclick="bwDraw()">← 목록</button></div><div class="it"><div class="tx"><b>'+E(x.kind)+'</b> '+E(x.ym)+' · '+E(x.st)+'</div><div class="mt">'+E(x.title)+(x.amount?' · '+(+x.amount).toLocaleString()+'원':'')+' · '+E(x.who)+' '+E(String(x.at).slice(5,16))+(x.files?' · 첨부: '+E(x.files):'')+'</div>'+bwTable((x.body||{}).rows)+((x.body||{}).note?'<div class="mt">'+E(x.body.note)+'</div>':'')+bwThread(x.th)+(BW.can?'<div class="row" style="margin-top:6px"><textarea id="bw-rep" placeholder="'+(x.st==='보완요청'?'보완한 내용 (첨부도 가능)':'본사에 한마디')+'"></textarea></div><input type="file" multiple id="bw-f" onchange="bwFiles(this)"><div class="bt"><button class="sm" onclick="bwRep(\''+EJ(x.no)+'\')">'+(x.st==='보완요청'?'보완해서 다시 제출':'보내기')+'</button></div>':'')+'</div>';BWF=[]}
function bwRep(no){const t=$('bw-rep').value.trim();if(!t&&!BWF.length){toast('내용을 적어 주세요');return}run('bwReply',{no:no,text:t,files:BWF},r=>{if(r&&Array.isArray(r.list))BW=r;bwDraw();toast('보냈어요');setTimeout(bwLoad,800)})}


let HBW=null,HBWK='',HBWB='';
function hqBw(){run('hqBw',{},r=>{HBW=r;hqBwDraw()})}
function hqBwDraw(){const r=HBW,stc={'제출':'#f59e0b','보완요청':'#dc2626','확인':'#16a34a','지급완료':'#16a34a','':'#d1d5db'};const L=r.list.filter(x=>(!HBWK||x.kind===HBWK)&&(!HBWB||((x.body||{}).biz||'')===HBWB));
$('hq-box').innerHTML='<div class="bt"><button class="m sm" onclick="hqLoad()">← 전체</button></div><div class="it"><div class="tx"><b>📅 월마감 현황</b></div><div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12.5px;width:100%"><tr class="mt"><td>현장</td>'+r.yms.map(y=>'<td>'+E(y.slice(2))+'</td>').join('')+'</tr>'+r.grid.map(g=>'<tr style="border-top:1px solid #e5e7eb"><td><b>'+E(g.site)+'</b></td>'+g.m.map(s=>'<td><span style="display:inline-block;padding:2px 6px;border-radius:6px;color:#fff;background:'+stc[s]+'">'+(s||'미제출')+'</span></td>').join('')+'</tr>').join('')+'</table></div></div><div style="display:flex;gap:4px;overflow-x:auto;margin:6px 0">'+['전체'].concat(r.kinds).map(k=>'<span class="chip2'+((HBWK||'전체')===k?' on':'')+'" onclick="HBWK=\''+(k==='전체'?'':k)+'\';hqBwDraw()">'+E(k)+'</span>').join('')+'</div>'+(L.map(x=>{const i=r.list.indexOf(x);return '<div class="it'+(x.st==='제출'?' y':x.st==='보완요청'?' r':'')+'" onclick="hqBwOpen('+i+')"><div class="tx"><b>'+E(x.site)+'</b> '+E(x.kind)+' '+E(x.ym)+' <span class="mt">'+(x.amount?(+x.amount).toLocaleString()+'원 · ':'')+'<b>'+E(x.st)+'</b> · '+E(x.who)+' '+E(String(x.at).slice(5,10))+'</span></div></div>'}).join('')||'<div class="empty">제출된 건 없음</div>')}
function hqBwOpen(i){const x=HBW.list[i];$('hq-box').innerHTML='<div class="bt"><button class="m sm" onclick="hqBwDraw()">← 업무함</button></div><div class="it"><div class="tx"><b>'+E(x.site)+'</b> · '+E(x.kind)+' '+E(x.ym)+' · <b>'+E(x.st)+'</b></div><div class="mt">'+E(x.title)+(x.amount?' · '+(+x.amount).toLocaleString()+'원':'')+' · 제출 '+E(x.who)+' '+E(String(x.at).slice(5,16))+(x.by?' · 처리 '+E(x.by):'')+'</div>'+bwTable((x.body||{}).rows)+((x.body||{}).note?'<div class="mt">'+E(x.body.note)+'</div>':'')+(x.files.length?'<div class="bt">'+x.files.map((u,j)=>'<a class="btn m sm" href="'+u+'" target="_blank">첨부 '+(j+1)+'</a>').join('')+'</div>':'')+bwThread(x.th)+(HBW.can?'<div class="bt" style="margin-top:8px"><button class="g sm" onclick="hqBwAct('+i+',\'확인\')">확인</button><button class="r sm" onclick="hqBwAct('+i+',\'보완요청\')">보완요청</button>'+(x.kind==='전도금 청구'?'<button class="sm" onclick="hqBwAct('+i+',\'지급완료\')">💸 지급완료</button>':'')+'<button class="m sm" onclick="hqBwAct('+i+',\'의견\')">의견</button></div>':'')+'</div>'}
function hqBwAct(i,op){const x=HBW.list[i];fsh({title:op+' · '+x.site,fields:[{k:'text',label:op==='보완요청'?'보완할 내용 (지점에 보임)':op==='지급완료'?'지급 메모 (예: 11/28 계좌 송금)':'의견 (지점에 보임)',type:'area',req:op==='보완요청'||op==='의견'}],ok:op},r=>run('hqBwAct',{no:x.no,op:op,text:r.text},q=>{HBW=q;hqBwDraw();toast(op+' — 지점에 알렸어요')}))}


let CH=null,CHO={};
function chLoad(){run('relList',{},r=>{CH=r;chDraw()})}
function chNode(n,t,cls){return '<div class="chn '+(cls||'')+'"><b>'+E(n)+'</b>'+(t?'<span>'+E(t)+'</span>':'')+'</div>'}
function chSite(t,open){if(!t)return '<div class="mt">관계도 정보 없음 (동기화 필요)</div>';const up={};(t.rel||[]).forEach(r=>{(up[r.up||'']=up[r.up||'']||[]).push(r)});
return (t.rel||[]).filter(r=>!r.up||!t.heads.some(h=>h.n===r.up)&&!t.parts.some(p=>p.name===r.up)).length?'<div class="chrow">'+(t.rel||[]).filter(r=>!r.up).map(r=>chNode(r.n,r.k,'rel')).join('')+'</div><div class="chline"></div>':'' }
function chTree(t,editable){const relOf=k=>(t.rel||[]).filter(r=>r.up===k).map(r=>chNode(r.n,r.k+(r.m?' · '+r.m:''),'rel')).join('');
return chSite(t)+'<div class="chrow">'+(t.heads.length?t.heads.map(h=>chNode(h.n,h.t||'책임자','head')).join(''):chNode(t.site,'현장','head'))+'</div>'+(relOf(t.site)?'<div class="chrow">'+relOf(t.site)+'</div>':'')+'<div class="chline"></div><div class="chrow wrap">'+t.parts.map(p=>'<div class="chcol"><div class="chn part"><b>'+E(p.name)+'</b></div>'+p.leads.map(l=>chNode(l.n,l.t||'담당','lead')).join('')+p.members.map(m=>chNode(m.n,m.t)).join('')+relOf(p.name)+'</div>').join('')+'</div>'}
function chDraw(){const t=CH;let h='<style>.chrow{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:4px 0}.chrow.wrap{align-items:flex-start}.chcol{display:flex;flex-direction:column;gap:4px;align-items:stretch;min-width:92px;padding:4px;border:1px dashed #cbd5d1;border-radius:12px}.chn{background:var(--card);border:1px solid #d1d5db;border-radius:8px;padding:5px 8px;text-align:center;font-size:12.5px}.chn span{display:block;font-size:12.5px;color:#6b7280}.chn.head{background:#134e4a;color:#fff;border:0}.chn.head span{color:#ccfbf1}.chn.part{background:#0f766e;color:#fff;border:0}.chn.lead{border-color:#0f766e;border-width:2px}.chn.rel{background:#fef3c7;border-color:#f59e0b}.chn.site{background:#ecfeff;border-color:#06b6d4}.chline{height:10px;border-left:2px solid #cbd5d1;width:0;margin:0 auto}</style>';
h+='<div class="mt">조직(총괄·파트·담당·팀원·직책)은 자동, 노란 칸은 직접 넣는 관계(건물주·위탁사·협력업체·관청…)예요.'+(t.can?' 파트·담당·직책은 🗓 근무 → 조직 설정에서.':'')+'</div>';
if(t.can)h+='<div class="bt"><button class="sm" onclick="chEdit(-1)">+ 관계 넣기</button>'+((t.rel||[]).length?'<button class="m sm" onclick="chList()">관계 고치기</button>':'')+'</div>';
h+='<div class="it" style="overflow-x:auto">'+chTree(t)+'</div>';
if(t.sites){h+='<div class="mt" style="margin-top:8px"><b>지점</b> — 본부·지부별, 누르면 지점 관계도</div>';const parts=[...new Set(t.sites.map(s=>s.part||'(본부 없음)'))];h+=parts.map(pt=>'<div class="it"><div class="tx"><b>'+E(pt)+'</b></div><div class="chrow wrap">'+t.sites.filter(s=>(s.part||'(본부 없음)')===pt).map((s,i)=>{const k=t.sites.indexOf(s);return '<div class="chcol" onclick="CHO['+k+']=!CHO['+k+'];chDraw()">'+chNode(s.name,s.head?'소장 '+s.head:'','site')+(CHO[k]?'<div onclick="event.stopPropagation()">'+(s.tree?chTree(s.tree):'<div class="mt">동기화 후 보여요</div>')+'</div>':'')+'</div>'}).join('')+'</div></div>').join('')}
$('chart-box').innerHTML=h}
function chEdit(i){const r=i>=0?CH.rel[i]:{n:'',k:'협력업체',up:'',c:'',m:''};const ups=[CH.site].concat(CH.heads.map(h=>h.n)).concat(CH.parts.map(p=>p.name));fsh({title:i>=0?'관계 고치기':'+ 관계 넣기',desc:'예) 가나다건물(소유주) · 한빛관리(위탁사) · ○○승강기(협력업체) · ○○소방서(관청)',fields:[{k:'name',label:'이름',v:r.n,req:1},{k:'kind',label:'구분',type:'sel',opts:CH.kinds,v:r.k},{k:'up',label:'어디에 붙일까',type:'sel',opts:['(맨 위)'].concat(ups),v:r.up||'(맨 위)'},{k:'contact',label:'연락 (선택)',v:r.c},{k:'memo',label:'메모 (선택)',v:r.m}],del:i>=0?()=>run('relSet',{name:r.n,del:true},x=>{CH=x;chDraw()}):null},x=>run('relSet',{old:r.n,name:x.name,kind:x.kind,up:x.up==='(맨 위)'?'':x.up,contact:x.contact,memo:x.memo},y=>{CH=y;chDraw();toast('저장')}))}
function chList(){$('chart-box').innerHTML='<div class="bt"><button class="m sm" onclick="chDraw()">← 관계도</button></div>'+CH.rel.map((r,i)=>'<div class="it" onclick="chEdit('+i+')"><div class="tx"><b>'+E(r.n)+'</b> <span class="mt">'+E(r.k)+(r.up?' · '+E(r.up)+' 아래':'')+(r.c?' · '+E(r.c):'')+'</span></div></div>').join('')}


const TERMS_TXT='<b>시설ERP 이용 안내 (꼭 읽어 주세요)</b><br><br>① <b>자료 보관</b>: 모든 자료는 현장 책임자(또는 본인)의 구글 계정에 저장돼요. 앱 개발자는 자료를 보관하지 않아요.<br>② <b>참고용</b>: 법정기한·점검 주기·서식 자동 작성·AI 답변은 업무를 돕는 참고 자료예요. 최종 확인과 제출 책임은 사용자에게 있고, 법령은 관할 기관·최신 법령으로 확인하세요.<br>③ <b>비상</b>: 비상 매뉴얼은 일반 안내예요. <b>119 신고와 관리주체 지시가 우선</b>이고, 위험 작업은 전문업체에 맡기세요.<br>④ <b>알림</b>: 인터넷·기기 상태에 따라 알림이 늦거나 오지 않을 수 있어요. 중요한 일은 직접 확인하세요.<br>⑤ <b>개인정보</b>: 입주민 등 다른 사람의 정보는 업무에 필요한 만큼만 넣고, 회사 규정을 따르세요.<br>⑥ <b>금지</b>: 앱과 코드의 복제·재배포·역설계는 금지돼요.<br><br>개발자는 고의·중대한 과실이 없는 한 앱 사용으로 생긴 손해에 책임지지 않으며, 서비스는 예고 후 바뀌거나 중단될 수 있어요.';
function termsShow(){if(document.getElementById('terms-ov'))return;const o=document.createElement('div');o.id='terms-ov';o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:90;display:flex;align-items:center;justify-content:center;padding:16px';o.innerHTML='<div style="background:var(--card);max-width:560px;max-height:86vh;overflow:auto;border-radius:16px;padding:18px;font-size:14px;line-height:1.6">'+TERMS_TXT+'<div class="bt" style="margin-top:14px"><button onclick="termsOk()">동의하고 시작</button></div></div>';document.body.appendChild(o)}
function termsOk(){try{localStorage.setItem('terms_v','2026-11-26')}catch(e){}const o=document.getElementById('terms-ov');if(o)o.remove();setTimeout(easyAsk,600);google.script.run.withFailureHandler(()=>{}).teamApi(K,'agree',{})}
document.addEventListener('DOMContentLoaded',()=>{let v='';try{v=localStorage.getItem('terms_v')||''}catch(e){}if(v==='2026-11-26')return;google.script.run.withSuccessHandler(r=>{if(r&&r.ok){try{localStorage.setItem('terms_v',r.v)}catch(e){}}else termsShow()}).withFailureHandler(()=>termsShow()).teamApi(K,'agreeGet',{})});
const DISC=t=>'<div class="mt" style="font-size:12.5px;margin-top:6px">ⓘ '+t+'</div>';


let EASY=false;try{EASY=localStorage.getItem('easy')==='Y'}catch(e){}
function easyApply(){document.body.classList.toggle('easy',EASY);const b=$('easy-btn');if(b)b.textContent=EASY?'🔍 기본 화면':'🔍 글씨 크게';if(CUR==='home')favDraw()}
function easySet(on){EASY=!!on;try{localStorage.setItem('easy',EASY?'Y':'N')}catch(e){}easyApply();toast(EASY?'글씨를 크게 했어요 (홈 위 같은 단추로 되돌려요)':'기본 화면으로 바꿨어요')}
const EASY_ITEMS=[['📷','사진 올리기',()=>{tab('talk');setTimeout(photoPick,300)}],['🎤','말로 보고·글쓰기',()=>{tab('talk');setTimeout(()=>mic('tx'),400)}],['📋','민원',()=>tab('cw')],['📅','오늘 일정',()=>tab('cal')],['🗓','내 근무표',()=>tab('hr')],['🚨','비상·사고',()=>tab('em')]];
function easyHome(){const k=(FAV&&FAV.counts)||{};$('fv-grid').innerHTML=EASY_ITEMS.map((x,i)=>'<button class="fv" onclick="EASY_ITEMS['+i+'][2]()"><b>'+x[0]+'</b><span>'+x[1]+'</span>'+((x[1]==='민원'&&k.cw)?'<i>'+k.cw+'</i>':(x[1]==='비상·사고'&&k.em)?'<i>'+k.em+'</i>':'')+'</button>').join('')+'<button class="fv" style="grid-column:1/-1" onclick="EASY=false;favDraw();EASY=true">⋯ <span>다른 기능 더 보기</span></button>';$('fv-tip').textContent='크게 보기 중 · 위의 🔍 기본 화면을 누르면 원래대로'}
function easyAsk(){let asked='';try{asked=localStorage.getItem('easy_asked')||''}catch(e){}if(asked)return;try{localStorage.setItem('easy_asked','Y')}catch(e){}fsh({title:'화면을 크게 볼까요?',desc:'글씨와 버튼을 크게 하고, 자주 쓰는 6가지만 보여 줘요. 언제든 홈 위 🔍 버튼으로 바꿀 수 있어요.',fields:[{k:'big',label:'글씨 크게·쉬운 화면으로',type:'chk',v:true}],ok:'정했어요'},r=>easySet(r.big))}
document.addEventListener('DOMContentLoaded',()=>{easyApply();setTimeout(()=>{let v='';try{v=localStorage.getItem('terms_v')||''}catch(e){}if(v)easyAsk()},2500)});


function hqFormsOpen(){run('hqForms',{},f=>{const sel=HQ.sites.filter(s=>HQSEL[s.name]).map(s=>s.name);if(!f.items.length){toast('본사에 등록된 양식이 없어요. 우리 현장 양식이나 공식서류에 먼저 올려 주세요',6000);return}
fsh({title:'📄 통합 양식 배포',desc:'고른 양식이 '+(sel.length?sel.join(', '):'보이는 현장 전부')+'에 가요. 지점에 자체 양식이 없으면 이게 기본이 되고, [본사 양식 우선]이면 지점 양식보다 먼저 써요.',fields:f.items.map(x=>({k:x.key,label:(x.offi?'📑 공식서류 · ':'📄 ')+x.type+' — '+x.name,type:'chk',v:false})).concat([{k:'_force',label:'본사 양식 우선 (지점 자체 양식보다 먼저)',type:'chk',v:false}]),ok:'배포'},r=>{const items=f.items.map(x=>x.key).filter(k=>r[k]);if(!items.length){toast('양식을 고르세요');return}toast('보내는 중…',60000);run('hqFormSend',{items:items,sites:sel,force:r._force},()=>{toast('배포했어요. 지점 업무공유에 알림이 가요',5000)})})})}


let BZ=null;
function bizOpen(){run('bizList',{},b=>{b=b||{};b.biz=b.biz||[];b.contracts=b.contracts||[];BZ=b;bizDraw()})}
function bizDraw(){const b=BZ,won=n=>n?(Math.round(n/1e4)).toLocaleString()+'만':'-';let h='<div class="bt"><button class="m sm" onclick="hqLoad()">← 전체</button>'+(b.all?'<button class="sm" onclick="bizEdit(-1)">+ 사업체</button><button class="sm" onclick="bizCon(-1)">+ 현장 계약</button>':'')+'</div><div class="mt">명의(법인·사업자)가 달라도 한 본사에서 — 경비·미화·소독·시설·관리실… 사업체별로 현장·월 매출·인원·계약 만료를 봐요.</div>';
h+=(b.biz.map((x,i)=>'<div class="it'+(x.over?' r':x.soon?' y':'')+'" onclick="'+(b.all?'bizEdit('+i+')':'')+'"><div class="tx"><b>🏭 '+E(x.name)+'</b> <span class="mt">'+x.fields.map(E).join('·')+(x.ceo?' · 대표 '+E(x.ceo):'')+'</span></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:6px">'+[['현장',x.sites],['월 계약',won(x.fee)],['인원',x.n],['만료 임박',x.soon+(x.over?' (+'+x.over+' 지남)':'')]].map(k=>'<div style="background:var(--bg,#f3f4f6);border-radius:8px;padding:5px;text-align:center"><b>'+k[1]+'</b><div class="mt" style="font-size:12.5px">'+k[0]+'</div></div>').join('')+'</div></div>').join('')||'<div class="empty">사업체가 없어요'+(b.all?' — + 사업체로 명의별로 넣어 주세요 (예: ○○시설관리(주), ○○경비(주), ○○환경)':'')+'</div>');
h+='<div class="mt" style="margin-top:8px"><b>현장별 계약</b></div>'+(b.contracts.map((c,i)=>'<div class="it'+(c.over?' r':c.soon?' y':'')+'" onclick="'+(b.all?'bizCon('+i+')':'')+'"><div class="tx"><b>'+E(c.site)+'</b> · '+E(c.field)+' <span class="mt">'+E(c.biz)+'</span></div><div class="mt">'+(c.from||c.to?E(c.from||'?')+' ~ '+E(c.to||'?'):'기간 미입력')+(c.fee?' · 월 '+c.fee.toLocaleString()+'원':'')+(c.n?' · '+c.n+'명':'')+(c.over?' · <b style="color:var(--r)">계약 지남</b>':c.soon?' · <b>60일 내 만료</b>':'')+'</div></div>').join('')||'<div class="mt">현장 계약 없음</div>');
$('hq-box').innerHTML=h}
function bizEdit(i){const x=i>=0?BZ.biz[i]:{name:'',fields:[],regno:'',ceo:'',memo:''};fsh({title:i>=0?'사업체 · '+x.name:'+ 사업체 (명의)',desc:'예) ○○시설관리(주) — 시설·관리실 / ○○경비(주) — 경비·주차 / ○○환경 — 미화·소독',fields:[{k:'name',label:'사업체 이름 (명의)',v:x.name,req:1},{k:'fields',label:'사업 분야 (쉼표)',v:x.fields.join(', '),ph:BZ.fields.join(', ')},{k:'regno',label:'사업자번호 (선택)',v:x.regno},{k:'ceo',label:'대표 (선택)',v:x.ceo},{k:'memo',label:'메모',v:x.memo}],del:i>=0?async ()=>{if((await uiC(x.name+' 사업체를 지울까요? (현장 계약 기록은 남아요)')))run('bizSet',{name:x.name,del:true},b=>{BZ=b;bizDraw()})}:null},r=>run('bizSet',Object.assign({old:x.name},r),b=>{BZ=b;bizDraw();toast('저장했어요. 지점 제출 화면에도 사업체 목록이 보여요')}))}
function bizCon(i){if(!BZ.biz.length){toast('사업체를 먼저 넣어 주세요');return}const c=i>=0?BZ.contracts[i]:{site:BZ.sites[0]||'',biz:BZ.biz[0].name,field:'시설',from:'',to:'',fee:'',n:'',memo:''};fsh({title:i>=0?'현장 계약 고치기':'+ 현장 계약',fields:[{k:'site',label:'현장',type:'sel',opts:BZ.sites,v:c.site},{k:'biz',label:'사업체',type:'sel',opts:BZ.biz.map(x=>x.name),v:c.biz},{k:'field',label:'분야',type:'sel',opts:BZ.fields,v:c.field},{k:'from',label:'계약 시작',type:'date',v:c.from},{k:'to',label:'계약 종료',type:'date',v:c.to},{k:'fee',label:'월 금액 (원)',type:'number',v:c.fee||''},{k:'n',label:'투입 인원',type:'number',v:c.n||''},{k:'memo',label:'메모',v:c.memo}],del:i>=0?()=>run('bizSite',{site:c.site,biz:c.biz,field:c.field,del:true},b=>{BZ=b;bizDraw()}):null},r=>{const go=()=>run('bizSite',r,b=>{BZ=b;bizDraw();toast('저장')});if(i>=0&&(r.site!==c.site||r.biz!==c.biz||r.field!==c.field))run('bizSite',{site:c.site,biz:c.biz,field:c.field,del:true},go);else go()})}


const UIM={
'본사':{ic:'🏢',d:'현장 전체를 한눈에 — 보고·결재·지시·통합 양식',items:['hq','approve','chart','cal','offi','help','set'],st:k=>[['🏢 안 읽은 보고',k.hq,()=>tab('hq')],['✅ 결재 대기',k.approve,()=>favGoId('approve')],['🚨 비상',k.em,()=>tab('em')],['📅 오늘 일정',k.cal,()=>tab('cal')]]},
'소장':{ic:'🧑‍💼',d:'우리 현장 관리 — 본사 커맨드·결재·민원·보고',items:['report','approve','cw','card','fee','hqd','em','cal','roster','stock','eq','wp','offi','team','chart','set','lens'],st:k=>[['📣 본사 지시',k.hqd,()=>tab('hqd')],['📋 민원 미처리',k.cw,()=>tab('cw')],['✅ 결재 대기',k.approve,()=>favGoId('approve')],['🚨 비상 진행',k.em,()=>tab('em')],['🛠 점검 임박',k.eq,()=>tab('eq')],['🦺 작업허가',k.wp,()=>tab('wp')],['📦 재고 부족',k.stock,()=>tab('stock')],['📅 오늘 일정',k.cal,()=>tab('cal')]]},
'담당':{ic:'🧑‍🔧',d:'우리 파트 — 민원 처리·작업허가·근무',items:['report','cw','card','fee','approve','duty','roster','eq','wp','stock','cal','em','lens'],st:k=>[['📋 민원 미처리',k.cw,()=>tab('cw')],['✅ 결재 대기',k.approve,()=>favGoId('approve')],['🚨 비상 진행',k.em,()=>tab('em')],['🛠 점검 임박',k.eq,()=>tab('eq')],['🦺 작업허가',k.wp,()=>tab('wp')],['📦 재고 부족',k.stock,()=>tab('stock')]]},
'직원':{ic:'👷',d:'내 일 — 사진·보고·민원·근무표·휴가',items:['photo','report','cwAdd','cw','card','cal','roster','leave','duty','em','help','lens'],st:k=>[['📅 오늘 일정',k.cal,()=>tab('cal')],['📌 내 업무',k.duty,()=>favGoId('duty')],['🏖 남은 연차',k.leave==null?'-':k.leave+'일',()=>tab('hr')]]},
'관리실':{ic:'☎️',d:'관리실 접수 — 민원 받기·전달·비상',items:['cwAdd','cw','card','fee','report','photo','em','cal','folder'],st:k=>[['📋 민원 미처리',k.cw,()=>tab('cw')],['🚨 비상',k.em,()=>tab('em')]]}};
let UIMODE='';try{UIMODE=localStorage.getItem('uim')||''}catch(e){}
function uiCur(){const u=FAV&&FAV.ui;if(!u)return'my';if(UIMODE==='my'||u.can.indexOf(UIMODE)>=0)return UIMODE;return u.custom?'my':u.def}
function uiSet(m){UIMODE=m;try{localStorage.setItem('uim',m)}catch(e){}favDraw();toast((m==='my'?'⭐ 내 즐겨찾기':UIM[m].ic+' '+m+' 화면')+'으로 바꿨어요')}
function favGoId(id){const c=favCat();if(c[id])c[id][2]()}
function uiRow(){uiAuto();const r=$('ui-row');if(!r||!FAV||!FAV.ui)return;const cur=uiCur(),L=FAV.ui.can.concat(['my']);
r.innerHTML=L.map(m=>'<button class="uib'+(cur===m?' on':'')+'" onclick="uiSet(\''+EJ(m)+'\')">'+(m==='my'?'⭐ 내 화면':UIM[m].ic+' '+m)+'</button>').join('')}
function uiHome(){const m=uiCur(),s=$('ui-strip');if(m==='my'){if(s)s.innerHTML='';return false}
const U=UIM[m],c=favCat(),k=FAV.counts||{},ids=U.items.filter(id=>c[id]);window._fids=ids;
const tiles=U.st(k).filter(t=>t[1]!==undefined);window._uist=tiles;
if(s)s.innerHTML='<div class="ui-hd"><b>'+U.ic+' '+m+' 대시보드</b><span class="mt"> · '+U.d+'</span></div><div class="ui-st">'+tiles.map((t,i)=>'<button class="'+(+t[1]>0?'hot':'')+'" onclick="_uist['+i+'][2]()"><b>'+(t[1]==null||t[1]===''?0:t[1])+'</b><span>'+t[0]+'</span></button>').join('')+'</div>';
const bd=id=>({hq:k.hq,hqd:k.hqd,em:k.em,eq:k.eq,wp:k.wp,stock:k.stock,cw:k.cw,approve:k.approve,cal:k.cal,duty:k.duty})[id]||0;
$('fv-grid').innerHTML=ids.map((id,i)=>'<button class="fv" onclick="favGo('+i+')"><b>'+c[id][0]+'</b><span>'+E(c[id][1])+'</span>'+(bd(id)?'<i>'+bd(id)+'</i>':'')+'</button>').join('');
$('fv-tip').textContent='직급에 맞춘 화면이에요 · 내 마음대로 쓰려면 ⭐ 내 것 → 편집';return true}
if(typeof fvSave==='function'){const _fvS=fvSave;fvSave=function(){UIMODE='my';try{localStorage.setItem('uim','my')}catch(e){}return _fvS.apply(this,arguments)}}


let CMD=null,CMDF='';
function cmdOpen(){run('cmdList',{},r=>{CMD=r;cmdDraw()})}
function cmdSt(x){return x.st==='회신'?'✅ 회신':x.st==='확인'?'👀 확인함':x.st==='실패'?'⚠ 실패':'⏳ 아직 안 봄'}
function cmdDraw(){const r=CMD,L=r.list.filter(x=>!CMDF||(CMDF==='open'?x.st!=='회신':x.site===CMDF));
let h='<div class="bt"><button class="m sm" onclick="hqLoad()">← 전체</button>'+(r.lead?'<button class="sm" onclick="cmdNew([])">📣 새 커맨드</button>':'')+'<button class="m sm" onclick="cmdOpen()">↻</button></div><div class="mt">현장 소장에게 바로 시켜요 — 받으면 👀 확인, 처리하면 ✅ 회신이 여기 떠요.</div>';
h+='<div style="display:flex;gap:4px;overflow-x:auto;margin:6px 0">'+[['','전체'],['open','처리 중 '+r.open]].concat(r.sites.map(s=>[s,s])).map(f=>'<span class="chip2'+(CMDF===f[0]?' on':'')+'" onclick="CMDF=\''+EJ(f[0])+'\';cmdDraw()">'+E(f[1])+'</span>').join('')+'</div>';
h+=L.map(x=>'<div class="it'+(x.st==='회신'?'':x.urgent?' r':' y')+'"><div class="tx">'+(x.urgent?'🔴 ':'📣 ')+'<b>'+E(x.site)+'</b> <span class="mt">'+E(x.to)+' · '+E(String(x.at).slice(5,16))+' · '+E(x.by)+'</span></div><div>'+E(x.text)+'</div><div class="mt"><b>'+cmdSt(x)+'</b>'+(x.seen&&x.st!=='보냄'?' '+E(String(x.seen).slice(11,16)):'')+(x.reply?'<br>↩ '+E(x.rby)+': '+E(x.reply)+' <span class="mt">'+E(String(x.rat).slice(5,16))+'</span>':'')+'</div></div>').join('')||'<div class="empty">보낸 커맨드가 없어요</div>';
$('hq-box').innerHTML=h}
function cmdNew(sites){const go=r0=>{const all=(r0.sites||[]);fsh({title:'📣 소장에게 커맨드',desc:sites.length?'받는 현장: '+sites.join(', '):'현장을 고르세요 (본부장·지부장은 자기 현장만 보여요)',fields:(sites.length?[]:[{k:'site',label:'현장',type:'sel',opts:['(내 현장 전부)'].concat(all),v:all[0]||''}]).concat([{k:'pre',label:'자주 쓰는 말',type:'sel',opts:['(직접 쓰기)'].concat(r0.presets),v:r0.presets[0]},{k:'text',label:'직접 쓰기 / 덧붙이기',type:'area',ph:'예: 3시까지 누수 사진 올려 주세요'},{k:'urgent',label:'🔴 긴급 (알림 크게)',type:'chk',v:false}]),ok:'보내기'},async r=>{const tx=[r.pre&&r.pre!=='(직접 쓰기)'?r.pre:'',r.text||''].filter(x=>x).join(' — ');if(!tx){toast('내용을 적어 주세요');return}const tg=sites.length?sites:(r.site==='(내 현장 전부)'?all:[r.site]);if(tg.length>1&&!(await uiC(tg.length+'개 현장 소장에게 보낼까요?')))return;run('cmdSend',{sites:tg,text:tx,urgent:!!r.urgent},x=>{CMD=x;CMDF='';cmdDraw();toast('보냈어요. 소장 폰에 알림이 가요',5000)})})};if(CMD)go(CMD);else run('cmdList',{},r=>{CMD=r;go(r)})}

let CMS=null;
function cmdLoad(){run('cmdMine',{},r=>{CMS=r;cmsDraw()})}
function cmsDraw(){const b=$('cmd-box');if(!b||!CMS)return;const L=CMS.list.filter(x=>x.st!=='회신'),D=CMS.list.filter(x=>x.st==='회신').slice(0,5);if(!CMS.list.length){b.innerHTML='';return}
b.innerHTML='<div class="mt" style="margin:2px 2px 6px"><b>📣 본사에서 온 지시</b>'+(L.length?' · 처리할 것 '+L.length:'')+'</div>'+L.map(x=>'<div class="it '+(x.urgent?'r':'y')+'"><div class="tx">'+(x.urgent?'🔴 <b>긴급</b> ':'📣 ')+E(x.text)+'</div><div class="mt">'+E(x.from)+' · '+E(String(x.at).slice(5,16))+(x.st==='확인'?' · 👀 확인함':'')+'</div>'+(CMS.can?'<div class="bt">'+(x.st==='받음'?'<button class="m sm" onclick="run(\'cmdAck\',{no:\''+EJ(x.no)+'\'},r=>{CMS=r;cmsDraw();toast(\'본사에 확인했다고 갔어요\')})">👀 확인했어요</button>':'')+'<button class="sm" onclick="cmsReply(\''+EJ(x.no)+'\')">✅ 처리·회신</button></div>':'')+'</div>').join('')+(D.length?'<details><summary class="mt">회신한 지시 '+D.length+'</summary>'+D.map(x=>'<div class="it"><div class="tx">✅ '+E(x.text)+'</div><div class="mt">↩ '+E(x.rby)+': '+E(x.reply)+'</div></div>').join('')+'</details>':'')}
function cmsReply(no){fsh({title:'✅ 처리·회신',desc:'본사에 바로 보여요',fields:[{k:'reply',label:'회신',type:'area',v:'처리했어요',ph:'예: 사진 톡에 올렸어요 / 3시에 전화드렸어요'}],ok:'회신 보내기'},r=>run('cmdReply',{no:no,reply:r.reply},x=>{CMS=x;cmsDraw();toast('회신했어요')}))}


let PV=[];
try{FV.photo[2]=()=>{tab('talk');setTimeout(photoPick,300)}}catch(e){}
function phSheet(h){let o=$('ph-ov');if(!o){o=document.createElement('div');o.id='ph-ov';o.className='ph-ov';document.body.appendChild(o)}o.innerHTML='<div class="ph-bx">'+h+'</div>';o.onclick=e=>{if(e.target===o)phClose()}}
function phClose(){const o=$('ph-ov');if(o)o.remove()}
function photoPick(){phSheet('<b style="font-size:17px">📷 사진 올리기</b><div class="mt">어떻게 올릴까요?</div><div class="ph-ch"><button onclick="phClose();$(\'tpc\').click()"><b>📷</b>카메라로 찍기</button><button onclick="phClose();lensCam()"><b>🔍</b>모르는 설비 확인<span>구글 렌즈 카메라로 비춰서 이름·모델 찾기</span></button><button onclick="phClose();const t=$(\'tp\');t.onchange=()=>pickPics2(t);t.click()"><b>🖼</b>앨범에서 고르기<span>여러 장 (6장까지)</span></button><button onclick="phClose();bdOpen()"><b>📋</b>동산보드형<span>보드판(장소·공종·내용) 넣어 찍기</span></button></div><button class="m" style="width:100%;margin-top:8px" onclick="phClose()">닫기</button>')}
function pickPics2(el){const add=[...el.files];el.value='';if(!add.length)return;toast('사진 준비 중…',8000);Promise.all(add.slice(0,6).map(shrink)).then(a=>{PV=PV.concat(a).slice(0,6);if(add.length+PV.length>6+a.length)toast('한 번에 6장까지예요');phPrev()}).catch(()=>toast('사진을 열 수 없어요'))}
function phPrev(){if(!PV.length){phClose();return}const cm=($('ph-cm')||{}).value||'';phSheet('<b style="font-size:17px">📷 사진 '+PV.length+'장</b><div class="ph-th">'+PV.map((s,i)=>'<div><img src="data:image/jpeg;base64,'+s+'"><button onclick="PV.splice('+i+',1);phPrev()">✕</button></div>').join('')+(PV.length<6?'<label class="ph-add" onclick="$(\'tp\').onchange=()=>pickPics2($(\'tp\'));$(\'tp\').click()">＋<span>더 넣기</span></label>':'')+'</div><div class="mt" style="margin-top:8px">💬 코멘트 (사진 아래에 같이 올라가요)</div><div style="display:flex;gap:6px;align-items:flex-start"><textarea id="ph-cm" rows="3" style="flex:1" placeholder="예: 812호 욕실 천장 누수 — 윗집 확인 필요">'+E(cm)+'</textarea><button class="m" style="min-width:52px" onclick="mic(\'ph-cm\')">🎤</button></div><div class="mt">올릴 방: <b>'+E(ROOM||'')+'</b></div><div class="bt"><button onclick="phSend()">보내기</button><button class="m" onclick="PV=[];phClose()">취소</button></div>')}
function phSend(){const cm=($('ph-cm').value||'').trim();PICS=PV.slice();PV=[];phClose();const t=$('tx');t.value=(t.value.trim()?t.value.trim()+'\n':'')+cm;$('pc').classList.add('hide');talkSend()}

let TCN={};
if(typeof talkDraw==='function'){const _td=talkDraw;talkDraw=function(a){_td.apply(this,arguments);try{tcMark()}catch(e){}}}
function tcMark(){if(!TK||!TK.length)return;const keys=TK.filter(m=>m.key).map(m=>m.key).slice(-60);run('tcCount',{keys:keys},c=>{TCN=c||{};tcBtns()})}
function tcBtns(){document.querySelectorAll('#talk-list .msg').forEach((el,i)=>{const m=TK[i];if(!m||!m.key)return;const n=TCN[m.key]||0;if(!n&&!(m.ph&&m.ph.length))return;let b=el.querySelector('.tc-b');if(!b){b=document.createElement('div');b.className='tc-b';el.appendChild(b)}b.innerHTML='<button class="tc-open" onclick="tcOpen('+i+')">💬 '+(n?'댓글 '+n:'댓글 달기')+'</button><div id="tc'+i+'"></div>'})}
function tcOpen(i){const m=TK[i],box=$('tc'+i);if(box.dataset.on){box.innerHTML='';delete box.dataset.on;return}box.dataset.on='1';box.innerHTML='<span class="mt">불러오는 중…</span>';run('tcList',{key:m.key},r=>tcDraw(i,r))}
function tcDraw(i,r){const box=$('tc'+i);if(!box)return;TCN[r.key]=r.list.length;box.innerHTML='<div class="tc-l">'+r.list.map(c=>'<div class="tc-c"><b>'+E(c.who)+'</b> '+E(c.t)+' <span class="mt">'+E(String(c.at).slice(5,16))+'</span>'+(c.mine?' <a href="#" class="mt" onclick="run(\'tcDel\',{key:\''+EJ(r.key)+'\',at:\''+EJ(c.at)+'\'},x=>tcDraw('+i+',x));return false">지우기</a>':'')+'</div>').join('')+'</div><div style="display:flex;gap:4px;margin-top:4px"><input id="tci'+i+'" placeholder="댓글 쓰기" style="flex:1" onkeydown="if(event.key===\'Enter\')tcAdd('+i+')"><button class="sm" onclick="tcAdd('+i+')">올리기</button></div>';const b=box.parentNode.querySelector('.tc-open');if(b)b.textContent='💬 댓글 '+r.list.length}
function tcAdd(i){const m=TK[i],v=$('tci'+i).value.trim();if(!v)return;run('tcAdd',{key:m.key,text:v},r=>{tcDraw(i,r);toast('댓글 올렸어요')})}


function lensGo(src){const b64=String(src).split(',')[1]||'';try{if(window.FacAndroid&&FacAndroid.lens&&FacAndroid.lens(b64)){toast('구글 렌즈로 넘겼어요');return}}catch(e){}
const open=()=>window.open('https://lens.google.com/','_blank');
try{fetch(src).then(r=>r.blob()).then(bl=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);c.toBlob(p=>p?ok(p):no(),'image/png')};im.onerror=no;im.src=URL.createObjectURL(bl)})).then(png=>navigator.clipboard.write([new ClipboardItem({'image/png':png})])).then(()=>{open();toast('사진을 복사했어요. 렌즈 창에서 붙여 넣어 주세요(Ctrl+V)',7000)}).catch(()=>{lensSave(src);open()})}catch(e){lensSave(src);open()}}
function lensSave(src){const a=document.createElement('a');a.href=src;a.download='사진확인.jpg';document.body.appendChild(a);a.click();a.remove();toast('사진을 저장했어요. 렌즈 창에서 그 사진을 올려 주세요',7000)}
function picView(src){phSheet('<img src="'+src+'" style="width:100%;border-radius:12px;max-height:60vh;object-fit:contain;background:#000"><div class="bt"><button onclick="lensGo(\''+src.replace(/'/g,'')+'\')">🔍 사진 확인 (구글 렌즈)</button><button class="m" onclick="window.open(\''+src.replace(/'/g,'')+'\',\'_blank\')">크게</button><button class="m" onclick="phClose()">닫기</button></div><div class="mt">렌즈로 부품·모델명·글자·고장 부위를 찾아봐요</div>')}
if(typeof pics==='function'){pics=function(i){const m=TK[i],box=$('pk'+i);box.innerHTML='<span class="mt">불러오는 중…</span>';let n=0;m.ph.forEach(id=>run('talkImg',{id:id},src=>{if(!n++)box.innerHTML='';const w=document.createElement('span');w.className='pic-w';const im=document.createElement('img');im.src=src;im.onclick=()=>picView(src);const lb=document.createElement('button');lb.className='lens-b';lb.textContent='🔍';lb.title='사진 확인 (구글 렌즈)';lb.onclick=e=>{e.stopPropagation();lensGo(src)};w.appendChild(im);w.appendChild(lb);box.appendChild(w)}))}}


function lensCam(){if(arguments[0]!==1&&!(window.FacAndroid&&FacAndroid.lensCam)&&typeof uiC==='function'){uiC('사진으로 찾는 구글 화면이 새 창으로 열려요. 열까요?').then(function(y){if(y)lensCam(1)});return}try{if(window.FacAndroid&&FacAndroid.lensCam&&FacAndroid.lensCam()){toast('구글 렌즈 카메라를 열었어요. 모르는 설비에 비춰 보세요',5000);return}}catch(e){}
const ua=navigator.userAgent;
if(/Android/i.test(ua)){window.open('intent://lens/#Intent;scheme=googleapp;package=com.google.android.googlequicksearchbox;S.browser_fallback_url=https%3A%2F%2Flens.google.com%2F;end','_top');return}
if(/iPhone|iPad/i.test(ua)){window.open('googleapp://lens','_top');setTimeout(()=>window.open('https://lens.google.com/','_blank'),1500);return}
window.open('https://lens.google.com/','_blank');toast('렌즈 카메라는 폰에서 열려요. PC에서는 사진을 올려 확인해 주세요',6000)}
try{FV.lens=['🔍','모르는 설비 확인',lensCam]}catch(e){}
EASY_ITEMS.splice(5,0,['🔍','모르는 설비 확인',lensCam]);


function uiAuto(){if(!FAV||!FAV.ui)return;let set=null;try{set=localStorage.getItem('easy')}catch(e){}if(set!==null)return;const mgr=FAV.ui.can.some(x=>x==='소장'||x==='본사'||/^담당/.test(x));
try{localStorage.setItem('easy_asked','Y')}catch(e){}EASY=!mgr;try{localStorage.setItem('easy',EASY?'Y':'N')}catch(e){}document.body.classList.toggle('easy',EASY);const b=$('easy-btn');if(b)b.textContent=EASY?'🔍 기본 화면':'🔍 글씨 크게'}


const PCAT=[[/전기|기계|시설|설비|소방|영선|건축|통신|승강/,'시설'],[/경비|보안|주차|안전/,'경비'],[/미화|청소|환경|소독|방역|조경/,'미화'],[/관리|경리|회계|서무|총무|인사|행정|사무/,'관리']];
const PUI={
'시설':{ic:'🛠',items:['report','cw','card','wp','eq','eqScan','lens','stock','mt','roster','duty','em'],d:'민원 처리·설비 점검·작업허가·재고',st:k=>[['📋 민원 미처리',k.cw,()=>tab('cw')],['🛠 점검 임박',k.eq,()=>tab('eq')],['🦺 작업허가',k.wp,()=>tab('wp')],['📦 재고 부족',k.stock,()=>tab('stock')],['🚨 비상',k.em,()=>tab('em')],['✅ 결재',k.approve,()=>favGoId('approve')]]},
'경비':{ic:'🛡',items:['report','cwAdd','cw','card','photo','roster','leave','duty','approve','em','cal'],d:'근무·순찰·민원 접수·비상',st:k=>[['🚨 비상',k.em,()=>tab('em')],['📋 민원 미처리',k.cw,()=>tab('cw')],['✅ 근무·휴가 결재',k.approve,()=>favGoId('approve')],['📅 오늘 일정',k.cal,()=>tab('cal')]]},
'미화':{ic:'🧹',items:['photo','report','cw','card','roster','leave','approve','stock','duty','em'],d:'구역 사진·민원·근무·소모품',st:k=>[['📋 민원 미처리',k.cw,()=>tab('cw')],['📦 소모품 부족',k.stock,()=>tab('stock')],['✅ 근무·휴가 결재',k.approve,()=>favGoId('approve')],['📅 오늘 일정',k.cal,()=>tab('cal')]]},
'관리':{ic:'🗂',items:['report','approve','hqd','offi','stock','roster','leave','cal','folder','chart'],d:'결재·본사 업무(월마감·급여)·서류',st:k=>[['✅ 결재 대기',k.approve,()=>favGoId('approve')],['📌 본사 지시·업무',k.hqd,()=>tab('hqd')],['📋 민원',k.cw,()=>tab('cw')],['📅 오늘 일정',k.cal,()=>tab('cal')]]}};
function uiDef(m){if(UIM[m])return Object.assign({name:m},UIM[m]);if(/^담당:/.test(m)){const pn=m.slice(3),c=(PCAT.find(x=>x[0].test(pn))||[0,'시설'])[1],P=PUI[c];return {name:pn+' 담당',ic:P.ic,items:P.items,d:pn+' — '+P.d,st:P.st}}return null}
uiRow=function(){uiAuto();const r=$('ui-row');if(!r||!FAV||!FAV.ui)return;const cur=uiCur(),L=FAV.ui.can.concat(['my']);
r.innerHTML=L.map(m=>{const u=m==='my'?null:uiDef(m);return u||m==='my'?'<button class="uib'+(cur===m?' on':'')+'" onclick="uiSet(\''+EJ(m)+'\')">'+(m==='my'?'⭐ 내 화면':u.ic+' '+E(u.name))+'</button>':''}).join('')};
uiSet=function(m){UIMODE=m;try{localStorage.setItem('uim',m)}catch(e){}favDraw();const u=uiDef(m);toast((m==='my'?'⭐ 내 즐겨찾기':(typeof UIGN!=='undefined'?UIGN[uiGrp(m)]+' · ':'')+u.name+' 화면')+'으로 바꿨어요')};
uiHome=function(){const m=uiCur(),s=$('ui-strip');if(m==='my'){if(s)s.innerHTML='';return false}const U=uiDef(m);if(!U){if(s)s.innerHTML='';return false}
const c=favCat(),k=FAV.counts||{},ids=U.items.filter(id=>c[id]);window._fids=ids;const tiles=U.st(k).filter(t=>t[1]!==undefined);window._uist=tiles;const dash=m!=='직원'&&m!=='관리실';
if(s)s.innerHTML='<div class="ui-hd"><b>'+(typeof uiGrp==='function'&&m!=='my'?UIGN[uiGrp(m)]+' · ':'')+U.ic+' '+E(U.name)+'</b><span class="mt"> · '+E(U.d)+'</span></div><div class="ui-st">'+tiles.map((t,i)=>'<button class="'+(+t[1]>0?'hot':'')+'" onclick="_uist['+i+'][2]()"><b>'+(t[1]==null||t[1]===''?0:t[1])+'</b><span>'+t[0]+'</span></button>').join('')+'</div>';
const bd=id=>({hq:k.hq,hqd:k.hqd,em:k.em,eq:k.eq,wp:k.wp,stock:k.stock,cw:k.cw,approve:k.approve,cal:k.cal,duty:k.duty})[id]||0;
$('fv-grid').innerHTML=ids.map((id,i)=>'<button class="fv" onclick="favGo('+i+')"><b>'+c[id][0]+'</b><span>'+E(c[id][1])+'</span>'+(bd(id)?'<i>'+bd(id)+'</i>':'')+'</button>').join('');
$('fv-tip').textContent='직급·파트에 맞춘 화면이에요 · 내 마음대로 쓰려면 ⭐ 내 것 → 편집';return true};


const _uiRow0=uiRow;uiRow=function(){_uiRow0();const r=$('ui-row');if(r&&FAV)r.innerHTML+='<button class="uib" style="background:#fef9c3;border-color:#fde047;color:#854d0e" onclick="tab(\'help\')">✨ 이런 것도 돼요</button>';
try{if(typeof kuHelp==='function')kuHelp()}catch(e){}const s=$('ui-strip');if(s&&EASY&&typeof HELP!=='undefined'&&HELP.length){const L=HELP.filter(h=>h[2]&&h[2]!=='home'),i=Math.floor(Date.now()/36e5)%L.length,h=L[i];window._tip=h;
s.innerHTML='<div class="tip-card"><div class="mt">💡 오늘의 기능</div><b>'+h[0]+' '+E(h[1])+'</b><div class="tip-tx">'+E([...String(h[3])].slice(0,70).join(''))+([...String(h[3])].length>70?'…':'')+'</div><div class="bt"><button onclick="tab(window._tip[2])">써 보기</button><button class="m" onclick="tab(\'help\')">다른 기능 보기</button></div></div>'}};


function uiGrp(m){return m==='my'?'개인':/^본사/.test(m)?'본사':(m==='소장'||m==='관리실')?'단지':'부서'}
var UIGN={'개인':'개인업무','부서':'부서업무','단지':'단지업무','본사':'기업업무'};
const _uiRow1=uiRow;uiRow=function(){_uiRow1();const r=$('ui-row');if(!r||!FAV||!FAV.ui)return;const cur=uiCur(),L=FAV.ui.can.concat(['my']),G=['개인','부서','단지','본사'].filter(g=>L.some(m=>uiGrp(m)===g)),cg=uiGrp(cur);
const GI=UIGN;
const top='<div class="mt" style="margin:0 4px 2px;font-size:12.5px">개인업무 · 부서업무 · 단지업무 · 기업업무 — 고른 범위의 업무만 보여요</div><div class="ui-grp">'+G.map(g=>'<button class="'+(g===cg?'on':'')+'" onclick="uiSet(\''+EJ(L.find(m=>uiGrp(m)===g&&m!=='my'&&m!=='관리실')||L.find(m=>uiGrp(m)===g))+'\')">'+GI[g]+'</button>').join('')+'</div>';
const subs=[...r.querySelectorAll('.uib')].filter(b=>{const m=(b.getAttribute('onclick')||'').match(/uiSet\('(.+?)'\)/);return !m||uiGrp(m[1])===cg});
r.innerHTML='';const wrap=document.createElement('div');wrap.className='ui-row';subs.forEach(b=>wrap.appendChild(b));r.className='';r.innerHTML=top;r.appendChild(wrap)};


UIM['본사'].d='회사 전체 — 현장 위험·보고·결재·커맨드·사업체';
const hqBwGo=()=>{tab('hq');setTimeout(()=>{try{hqBw()}catch(e){}},900)};
UIM['본사:본부장']={ic:'🧭',name:'본부장·지부장',d:'내 본부 현장 — 보고·소장 커맨드·결재',items:['hq','approve','cal','chart','report','help'],st:k=>[['🏢 안 읽은 보고',k.hq,()=>tab('hq')],['✅ 결재 대기',k.approve,()=>favGoId('approve')],['🚨 비상',k.em,()=>tab('em')],['📅 오늘 일정',k.cal,()=>tab('cal')]]};
UIM['본사:경리']={ic:'💼',name:'경리·인사',d:'지점 월마감·급여·전도금 받기, 결재',items:['hq','approve','offi','folder','cal','roster','help'],st:k=>[['💼 확인할 제출',k.bw,hqBwGo],['✅ 결재 대기',k.approve,()=>favGoId('approve')],['📅 오늘 일정',k.cal,()=>tab('cal')]]};
UIM['본사:직원']={ic:'🧑‍💻',name:'본사 직원',d:'내 일 — 보고·일정·근무·휴가',items:['report','photo','cal','roster','leave','folder','help'],st:k=>[['📅 오늘 일정',k.cal,()=>tab('cal')],['🏖 남은 연차',k.leave==null?'-':k.leave+'일',()=>tab('hr')]]};
{const _d=uiDef;uiDef=function(m){const u=_d(m);if(u&&UIM[m]&&UIM[m].name)u.name=UIM[m].name;if(u&&m==='본사')u.name='본사 책임자';return u}}


function uiLocked(m){return m!=='my'&&FAV&&FAV.ui&&FAV.ui.can.indexOf(m)<0}
uiCur=function(){const u=FAV&&FAV.ui;if(!u)return'my';const L=u.all||u.can;if(UIMODE==='my'||L.indexOf(UIMODE)>=0)return UIMODE;return u.custom?'my':u.def};
function subPop(m){const u=uiDef(m)||{name:m,ic:'🔒'};const g=uiGrp(m);phSheet('<b style="font-size:17px">🔒 '+u.ic+' '+E(u.name)+' — 구독형 기능</b><div class="tip-tx" style="margin:8px 0">둘러보기만 할 수 있어요. '+(g==='본사'?'기업 구독':(g==='단지'?'단지 구독':'부서 구독'))+'에 들어 있거나 그 직급으로 등록되면 바로 쓸 수 있어요.</div><div class="mt">· 기본 일지·톡·민원·비상은 누구나 무료<br>· 관리자 서류·대시보드·본사 기능은 구독 (소장이 인원수만큼, 본사는 현장·인원만큼)</div><div class="bt"><button onclick="phClose();tab(\'help\')">구독·기능 알아보기</button><button class="m" onclick="phClose()">닫기</button></div>')}
{const _row=uiRow;uiRow=function(){if(FAV&&FAV.ui&&FAV.ui.all){const c=FAV.ui.can;FAV.ui.can=FAV.ui.all;try{_row()}finally{FAV.ui.can=c}const r=$('ui-row');if(r)r.querySelectorAll('.uib').forEach(b=>{const mm=(b.getAttribute('onclick')||'').match(/uiSet\('(.+?)'\)/);if(mm&&uiLocked(mm[1])){b.classList.add('lk');b.innerHTML+=' 🔒'}})}else _row()}}
{const _home=uiHome;uiHome=function(){const m=uiCur(),r=_home();window._uilock=uiLocked(m);if(r&&window._uilock){const s=$('ui-strip');if(s){const pay=!!(FAV&&FAV.paywall)&&!/^본사/.test(m);if(pay)s.querySelectorAll('.ui-st button').forEach(b=>b.setAttribute('onclick','subPop(\''+m.replace(/'/g,'')+'\')'));else s.querySelectorAll('.ui-st button').forEach(b=>b.setAttribute('onclick','toast(uiLockWhy(\''+m.replace(/'/g,'')+'\'))'));s.insertAdjacentHTML('afterbegin','<div class="lk-bar"'+(pay?' onclick="subPop(\''+m.replace(/'/g,'')+'\')"':'')+'>'+uiLockWhy(m)+'</div>')}}return r}}function uiLockWhy(m){if(/^본사/.test(m))return '👀 둘러보기 중 — 본사 화면은 설정에서 본사 모드를 켜야 써요';if(FAV&&FAV.paywall)return '👀 둘러보기 중 — 눌러서 쓰려면 구독이 필요해요';return '👀 둘러보기 중 — 이 화면은 소장·담당 권한이 있어야 써요'}
{const _go=favGo;favGo=function(i){if(window._uilock&&!EASY){const m=uiCur();if(FAV&&FAV.paywall&&!/^본사/.test(m))subPop(m);else toast(uiLockWhy(m));return}return _go(i)}}
{const _set=uiSet;uiSet=function(m){_set(m);if(uiLocked(m))toast('둘러보기 중이에요. 누르면 구독 안내가 떠요',3500)}}


const PAIDV=[['📑','공식서류','법정 서식 자동 작성',()=>tab('offi')],['📄','사진대지','사진 → 서류 자동',()=>{tab('talk');setTimeout(()=>{try{pdOpen()}catch(e){}},300)}],['🖨','일지 결재 출력','업무일지 PDF·결재칸',()=>tab('help')],['🏠','원상복구표','퇴거 점검 → 표 자동',()=>tab('help')],['📊','월간 보고서','한 달 업무 자동 요약',()=>tab('help')],['🤝','인수인계서','교대·퇴사 인계 자동',()=>tab('help')],['🧾','본사 결재','소장 → 본사 결재 올리기',()=>tab('hqd')],['🏢','본사 허브','현장 여러 곳 한눈에',()=>tab('hq')]];
const PAIDFV={offi:'공식서류',pdoc:'사진대지',hq:'본사 허브'};
function isPaid(){return !FAV||!FAV.paywall||!!FAV.paid}
function featPop(ic,name,desc,why){phSheet('<b style="font-size:17px">🔒 '+ic+' '+E(name)+'</b><div class="tip-tx" style="margin:8px 0">'+E(desc||'')+'</div><div class="mt">'+(why==='perm'?'책임자·담당 권한이 있어야 써요 — 소장에게 권한을 받으면 열려요.':'💎 구독 기능이에요 — 본인 구독, 소장(현장) 구독, 본사 구독 중 하나로 열려요.<br>기본 일지·톡·민원·일정·근무·비상은 계속 무료예요.')+'</div><div class="bt"><button onclick="phClose();tab(\'help\')">'+(why==='perm'?'설명서 보기':'구독·기능 알아보기')+'</button><button class="m" onclick="phClose()">닫기</button></div>')}
{const _cat=favCat;favCat=function(){const c=_cat(),full={};(FAV.counts.rooms||[]).forEach(r=>full['room:'+r.name]=['💬',r.name+' 톡',()=>{tab('talk');rmGo(r.name)}]);Object.keys(FV).forEach(k=>full[k]=FV[k]);(FAV.off||[]).forEach(k=>{delete full[k];if(k==='eq')delete full.eqScan});
Object.keys(full).forEach(k=>{if(!c[k]){const f=full[k];c[k]=[f[0],f[1],()=>featPop(f[0],f[1],'','perm')];c[k].lk='perm'}else if(PAIDFV[k]&&!isPaid()){const f=c[k];c[k]=[f[0],f[1],()=>featPop(f[0],f[1],(PAIDV.find(p=>p[1]===PAIDFV[k])||[])[2],'paid')];c[k].lk='paid'}});return c}}
function paidSec(){const g=$('fv-grid');if(!g||!FAV)return;const ok=isPaid(),bt=typeof betaOn==='function'&&betaOn();g.insertAdjacentHTML('beforeend','<div class="paid-h" style="grid-column:1/-1">'+(bt?'구독 예정 기능 <span class="mt">— 베타 기간에는 무료</span>':'💎 구독 기능 '+(ok?'<span class="mt">— 사용 중</span>':'<span class="mt">— 눌러서 둘러보기</span>'))+'</div>'+PAIDV.map((p,i)=>'<button class="fv paid'+(ok?'':' lk')+'" onclick="paidGo('+i+')"><b>'+p[0]+'</b><span>'+E(p[1])+'</span>'+(bt?betaTag():ok?'':'<i class="lk-i">🔒</i>')+'</button>').join(''))}
function paidGo(i){const p=PAIDV[i];if(isPaid())p[3]();else featPop(p[0],p[1],p[2],'paid')}
function lockMark(){const g=$('fv-grid');if(!g||!window._fids)return;const c=favCat(),bt=typeof betaOn==='function'&&betaOn();g.querySelectorAll('button.fv').forEach((b,i)=>{const id=window._fids[i];if(id&&c[id]&&c[id].lk&&!b.classList.contains('paid')){b.classList.add('lk');if(!b.querySelector('.lk-i'))b.insertAdjacentHTML('beforeend','<i class="lk-i">🔒</i>')}else if(bt&&id&&PAIDFV[id]&&!b.classList.contains('paid')&&!b.querySelector('.bt-tag')){b.style.position='relative';b.insertAdjacentHTML('beforeend',betaTag())}})}
{const _fd=favDraw;favDraw=function(){_fd();if(!FAV||FVE)return;try{if(!EASY){lockMark();paidSec()}}catch(e){}}}


let VIEW='';try{VIEW=localStorage.getItem('view')||''}catch(e){}
function viewCur(){if(!VIEW)VIEW=EASY?'easy':'dash';return VIEW}
function viewSet(v){if(v==='dash'&&FAV&&FAV.ui&&uiCur()==='my'){UIMODE=FAV.ui.def;try{localStorage.setItem('uim',UIMODE)}catch(e){}}VIEW=v;try{localStorage.setItem('view',v)}catch(e){}EASY=v==='easy';try{localStorage.setItem('easy',EASY?'Y':'N')}catch(e){}document.body.classList.toggle('easy',EASY);favDraw();toast({detail:'📋 자세한 화면 — 모든 기능',dash:'📊 대시보드 화면',easy:'👵 간단한 화면 — 큰 글씨'}[v])}
function drawDetail(){const c=favCat(),k=FAV.counts||{},ids=Object.keys(c).filter(id=>!/^eqScan$/.test(id));window._fids=ids;const s=$('ui-strip');if(s)s.innerHTML='';
const bd=id=>({hq:k.hq,hqd:k.hqd,em:k.em,eq:k.eq,wp:k.wp,stock:k.stock,cw:k.cw,approve:k.approve,cal:k.cal,duty:k.duty})[id]||0;
$('fv-grid').innerHTML='<div class="paid-h" style="grid-column:1/-1;color:#0f766e">🧰 모든 기능</div>'+ids.map((id,i)=>'<button class="fv" onclick="favGo('+i+')"><b>'+c[id][0]+'</b><span>'+E(c[id][1])+'</span>'+(bd(id)?'<i>'+bd(id)+'</i>':'')+'</button>').join('');
$('fv-tip').textContent='자세한 화면 · 일부는 권한·구독이 필요해요';window._uilock=false;lockMark();paidSec()}
{const _fd2=favDraw;favDraw=function(){if(!FAV)return _fd2();if(!FVE&&viewCur()==='detail'){if(EASY){EASY=false;document.body.classList.remove('easy')}uiRow();drawDetail();return}return _fd2()}}
{const _r2=uiRow;uiRow=function(){_r2();const r=$('ui-row');if(!r)return;const eb=$('easy-btn');if(eb)eb.style.display='none';const v=viewCur();
r.insertAdjacentHTML('afterbegin','<div class="vw">'+[['detail','📋 자세히'],['dash','📊 대시보드'],['easy','👵 간단히']].map(x=>'<button class="'+(v===x[0]?'on':'')+'" onclick="viewSet(\''+EJ(x[0])+'\')">'+x[1]+'</button>').join('')+'</div>');
if(v==='easy'){r.querySelectorAll('.ui-grp,.ui-row,.mt').forEach(x=>{if(!x.closest('.vw'))x.style.display='none'})}}}
{const _h2=uiHome;uiHome=function(){if(viewCur()!=='dash'){const s=$('ui-strip');if(s&&viewCur()!=='easy')s.innerHTML='';return false}return _h2()}}


let TABH=[],TABBACK=false;
{const _tab=tab;tab=function(t){const prev=CUR;_tab(t);if(prev!==t){try{window.scrollTo(0,0);const se=document.scrollingElement;if(se)se.scrollTop=0}catch(e){}}if(!TABBACK&&prev&&prev!==t){TABH.push(prev);if(TABH.length>30)TABH.shift();try{history.pushState({t:t},'')}catch(e){}}TABBACK=false;backBar()}}
function ovOpen(){const ids=['ph-ov','fs-ov','terms-ov'];for(const id of ids){const o=$(id);if(o&&!o.classList.contains('hide')&&getComputedStyle(o).display!=='none'&&o.innerHTML)return o}const bd=$('bd');if(bd&&!bd.classList.contains('hide'))return bd;return null}
function ovClose(o){if(o.id==='terms-ov')return false;if(o.id==='bd'){o.classList.add('hide');return true}if(o.id==='fs-ov'){fsClose();return true}o.remove();return true}
window.facBack=function(){const o=ovOpen();if(o&&ovClose(o))return true;if(CUR&&CUR!=='home'){TABBACK=true;tab(TABH.pop()||'home');return true}return false};
window.addEventListener('popstate',()=>{if(!window.facBack())try{history.pushState({},'')}catch(e){}});
try{history.pushState({t:'start'},'')}catch(e){}
function backBar(){let b=$('backbar');if(!b){b=document.createElement('div');b.id='backbar';b.innerHTML='<button onclick="facBack()">← 뒤로</button><button class="m" onclick="TABH=[];tab(\'home\')">⭐ 홈</button>';const h=$('p-home');if(h&&h.parentNode)h.parentNode.insertBefore(b,h)}b.style.display=CUR&&CUR!=='home'?'flex':'none'}

{const _ps=phSheet;phSheet=function(h){_ps('<button class="x-btn" onclick="phClose()" aria-label="닫기">✕</button>'+h)}}
{const _fs=fsh;fsh=function(o,cb){_fs(o,cb);const ov=$('fs-ov');if(ov){const box=ov.firstElementChild;if(box&&!box.querySelector('.x-btn')){box.style.position='relative';box.insertAdjacentHTML('afterbegin','<button class="x-btn" onclick="facBack()" aria-label="닫기">✕</button>')}}}}
document.addEventListener('DOMContentLoaded',()=>setTimeout(backBar,500));


document.addEventListener('DOMContentLoaded',()=>{if(typeof GO!=='undefined'&&GO&&GO!=='home')setTimeout(()=>{if($('p-'+GO)&&(typeof CUR==='undefined'||['','talk','home'].indexOf(CUR)>=0))tab(GO)},1200)});


let AJ=null,AJD='';
function ajRun(a,p,cb){run(a,p,cb)}
function jnOpen(d){window.__jnSeq=(window.__jnSeq||0)+1;const w='#o'+window.__jnSeq;window.__jnWant=w;if(d&&d!==AJD){try{const sp=document.querySelector('.j2-date span'),t0=new Date(d+'T00:00:00');if(sp&&!isNaN(t0))sp.textContent=(t0.getMonth()+1)+'월 '+t0.getDate()+'일 ('+'일월화수목금토'[t0.getDay()]+') · 불러오는 중…';document.querySelectorAll('.j2-it,.j2-sum').forEach(e=>{e.style.opacity='.35'})}catch(e){}}ajRun('ajList',{date:d||AJD||''},r=>{if(window.__jnWant!==w)return;AJ=r;AJD=r.date;jnDraw()})}
function jnShift(n){const d=new Date(AJD+'T00:00:00');d.setDate(d.getDate()+n);jnOpen(d.toISOString().slice(0,10).replace(/(\d+)-(\d+)-(\d+)/,(m,a,b,c)=>a+'-'+b+'-'+c))}
function jnDraw(){const r=AJ,mine={};(r.mine||[]).forEach(m=>(mine[m.t]=mine[m.t]||[]).push(m));const W='일월화수목금토'[new Date(r.date+'T00:00:00').getDay()];
let h='<b style="font-size:17px">📒 업무일지</b><div style="display:flex;align-items:center;gap:6px;margin:8px 0"><button class="m sm" onclick="jnShift(-1)">◀</button><b style="flex:1;text-align:center">'+E(r.date)+' ('+W+')</b><button class="m sm" onclick="jnShift(1)">▶</button></div>';
h+='<div class="mt">'+(r.src==='앱'?'📱 폰 기록·업무 메모·민원으로 자동 작성돼요 (엑셀 필요 없음)':'💻 회사 PC 업무일지 엑셀이 들어오는 현장이에요. 폰 기록은 아래에 같이 보여요')+'</div>';
h+=(r.rows.length?r.rows.map((x,i)=>{const m=(mine[x['업무내용']]||[]).shift();return '<div class="it'+(x['진행여부']==='진행'?' y':'')+'" style="margin-top:6px"><div class="tx"><b>'+(i+1)+'.</b> '+E(x['업무내용'])+'</div><div class="mt">'+(x['진행여부']==='진행'?'⏳ 진행':'✅ 완료')+(x['조치결과']?' · '+E(x['조치결과']):'')+(x['호실']?' · '+E(x['호실'])+'호':'')+' · '+E(x['분류'])+(m?' · <a href="#" onclick="ajDel(\''+EJ(m.key)+'\');return false">지우기</a>':'')+'</div></div>'}).join(''):'<div class="empty">아직 기록이 없어요 — ✏️ 업무 기록으로 적거나, 업무 메모에 일한 내용을 올리면 자동으로 들어와요</div>');
h+='<div class="bt" style="margin-top:10px"><button onclick="ajAddForm()">✏️ 업무 기록</button><button class="m" onclick="ajDoc(false)">📄 일지 문서</button><button class="m" onclick="ajDoc(true)">🖨 PDF</button></div>';
if(r.admin)h+='<div class="mt" style="margin-top:8px">일지 방식: '+['자동','앱','엑셀'].map(s=>'<button class="sm'+(r.srcSet===s?'':' m')+'" onclick="ajRun(\'ajSrc\',{src:\''+EJ(s)+'\',date:AJD},x=>{AJ=x;jnDraw();toast(\'일지 방식: '+s+'\')})">'+s+'</button>').join(' ')+' <button class="sm m" onclick="toast(\'반영 중…\',20000);ajRun(\'ajSync\',{},x=>{toast(x.msg);jnOpen(AJD)})">↻ 지금 반영</button><br>자동 = 최근 2주 안에 엑셀이 들어오면 엑셀, 아니면 앱</div>';
if(typeof phSheet==='function')phSheet(h);else mOpen(h)}
function ajAddForm(){const go=()=>fsh({title:'✏️ 업무 기록',desc:'한 일을 적으면 오늘 업무일지에 자동으로 들어가요',fields:[{k:'ho',label:'호실 (없으면 비워요)',ph:'예) 812',type:'number'},{k:'text',label:'한 일',type:'area',req:1,ph:'예) 812호 욕실 천장 누수 확인, 윗집 배관 점검 요청'},{k:'st',label:'상태',type:'sel',opts:['완료','진행'],v:'완료',hint:'진행이면 미결로 잡혀 캘린더에 올라가요'},{k:'a',label:'조치 결과 (선택)',ph:'예) 실리콘 보수'},{k:'closeCw',label:'이 호실 열린 민원도 완료 처리',type:'chk',v:false}],ok:'기록하기'},p=>{p.date=AJD||'';toast('기록 중…',15000);ajRun('ajAdd',p,r=>{AJ=r;AJD=r.date;toast('업무일지에 넣었어요');jnDraw()})});go()}
function ajDel(k){uiConfirm({title:'이 기록을 삭제할까요?',help:'업무일지에서 빠져요.',ok:'삭제',danger:true},()=>ajRun('ajDel',{key:k,date:AJD},r=>{AJ=r;jnDraw();toast('삭제했어요')}))}
function ajDoc(pdf){toast(pdf?'PDF 만드는 중…':'일지 문서 만드는 중…',30000);ajRun('ajDoc',{date:AJD,pdf:pdf},d=>{toast('열어요');window.open(pdf?d.pdf:d.url,'_blank')})}
try{FV.jn=['📒','업무일지',()=>jnOpen()];FV.jnAdd=['✏️','업무 기록',()=>ajAddForm()]}catch(e){}
try{UIM['직원'].items.unshift('jnAdd');UIM['소장'].items.splice(1,0,'jn');UIM['관리실'].items.splice(1,0,'jnAdd');Object.keys(PUI).forEach(k=>{PUI[k].items.splice(1,0,'jnAdd','jn')});UIM['본사:직원'].items.unshift('jnAdd')}catch(e){}
EASY_ITEMS.splice(1,0,['✏️','업무 기록',()=>ajAddForm()]);


function aiDataTip(){try{if(!window.__CDP)return '';const B=window.__SLBK,on=!!(B&&typeof B.set==='function'&&B.set().vis);return '<div class="mt ai-dl" style="margin:6px 0">답하려면 드라이브 「시설ERP AI 자료」 폴더를 그 AI 앱에 연결하거나 파일을 같이 올려 주세요.'+(on?'':' <button class="m sm ai-dlgo" onclick="aiDataGo()">AI 자료 켜는 곳</button>')+'</div><div class="mt ai-cp" id="ai-cp" role="status" style="font-weight:600"></div>'}catch(e){return ''}}function aiDataGo(){try{mClose()}catch(e){}try{phClose()}catch(e){}try{if($('p-set')&&typeof tab==='function')tab('set');else if(typeof show==='function')show('ctl')}catch(e){}setTimeout(()=>{const b=$('bk-w');if(b&&b.scrollIntoView)b.scrollIntoView({block:'start'})},600)}function aiCpIn(){try{return !!$('ai-cp')}catch(e){return false}}
function aiCopied(){const c=$('ai-cp');if(c)c.textContent='질문을 복사했어요 — 그 앱에 붙여 넣어 주세요'}
const AIAPPS=[['gemini','Gemini','com.google.android.apps.bard','https://gemini.google.com/app'],['gpt','ChatGPT','com.openai.chatgpt','https://chatgpt.com/?q='],['claude','Claude','com.anthropic.claude','https://claude.ai/new?q=']];
function aiApp(prompt,b64,cb,title){window._aiq={p:prompt,b:b64||'',cb:cb};const S=typeof phSheet==='function'?phSheet:mOpen;
S('<b style="font-size:17px">🤖 '+E(title||'AI 앱에 물어보기')+'</b><div class="mt" style="margin:6px 0">쓰는 AI 앱을 누르면 '+(b64?'사진과 ':'')+'질문이 넘어가요. 답이 나오면 복사해서 아래에 붙여넣으세요.</div>'+aiDataTip()+'<div class="agrid3">'+AIAPPS.map((a,i)=>'<button onclick="aiAppGo('+i+')">'+a[1]+'</button>').join('')+'</div><label class="mt" style="display:block;margin-top:10px"><b>AI 답 붙여넣기</b></label><textarea id="ai-paste" style="min-height:110px;width:100%" placeholder="AI가 준 답을 여기에 붙여넣기"></textarea><div class="bt"><button onclick="aiAppDone()">이 답 쓰기</button></div><div class="mt" style="margin-top:6px">매번 붙여넣기 없이 자동으로 하려면 ⚙ 설정 → AI 연결(키)</div>')}
function aiAppGo(i){const a=AIAPPS[i],q=window._aiq;let ok=false;try{if(window.FacAndroid&&FacAndroid.shareTo)ok=FacAndroid.shareTo(a[2],q.p,q.b||'')}catch(e){}
if(ok){toast(a[1]+'으로 넘겼어요 — 답을 복사해 오세요',5000);return}
try{navigator.clipboard.writeText(q.p)}catch(e){}aiCopied();window.open(a[3]+(a[3].slice(-3)==='?q='?encodeURIComponent(q.p):''),'_blank');if(!aiCpIn())toast((q.b?'사진은 그 화면에서 첨부해 주세요 · ':'')+'질문을 복사해 뒀어요',6000);else if(q.b){const cp=$('ai-cp');if(cp)cp.textContent=cp.textContent+' · 사진은 그 화면에서 첨부해 주세요'}}
function aiAppDone(){const t=($('ai-paste')||{}).value||'';if(!t.trim()){toast('AI 답을 붙여넣어 주세요');return}const q=window._aiq;try{phClose()}catch(e){}try{mClose()}catch(e){}if(q&&q.cb)q.cb(t.trim())}

function devOcr(b64){try{if(window.FacAndroid&&FacAndroid.ocr)return FacAndroid.ocr(b64)||''}catch(e){}return null}
function digitsOf(t){const c=String(t||'').replace(/,/g,'').match(/\d+(\.\d+)?/g)||[];return c.sort((a,b)=>b.replace('.','').length-a.replace('.','').length)[0]||''}

mtFile=function(el){const f=el.files[0];el.value='';if(!f)return;const m=MT.meters[window._mti];b64of(f,(b,mm)=>{
const ask=(v,src)=>{fsh({title:m.name+' 지침',desc:v?('읽은 값 ('+src+') — 맞는지 확인하세요'):'숫자를 넣어 주세요',fields:[{k:'v',label:'지침 ('+(m.unit||'')+')',type:'number',v:v||'',req:1}],ok:'저장'},r=>mtSave(m,r.v,b,mm));const ov=$('fs-ov');if(ov&&ov.firstElementChild)ov.firstElementChild.insertAdjacentHTML('beforeend','<div class="bt"><button class="m sm" onclick="fsClose();aiApp(\'이 사진은 계량기입니다. 표시된 누적 지침 숫자만 숫자로 답해 주세요.\',window._mtb,v=>{const d=digitsOf(v);fsh({title:\''+EJ(m.name).replace(/'/g,'')+' 지침\',desc:\'AI 앱 답 — 맞는지 확인\',fields:[{k:\'v\',label:\'지침\',type:\'number\',v:d,req:1}],ok:\'저장\'},r=>mtSave(MT.meters[window._mti],r.v,window._mtb,window._mtm))},\'계량기 읽기\')">🤖 AI 앱에 물어보기</button></div>')};
window._mtb=b;window._mtm=mm;const d=devOcr(b),dv=d?digitsOf(d):'';if(dv){ask(dv,'폰 글자 인식');return}
toast('사진 읽는 중…',30000);google.script.run.withSuccessHandler(r=>{toast('읽었어요',1000);ask(r.value,r.ocr?'구글 글자 인식':'AI')}).withFailureHandler(e=>{toast(E(e.message),4000);ask('','')}).teamApi(K,'mtRead',{b64:b,mime:mm})})};


let DAT=null,DATK='자동';
const DATHOW={'원격검침':'원격검침 프로그램에서 받은 엑셀·CSV를 올려 자료함에 모아 둬요(ERP 업로드용 변환·급증 찾기는 추가 예정 기능)','도면':'건축·전기·소방·설비 도면(PDF·사진·CAD)을 올리면 자료함/도면에 모여서 폰에서 바로 찾아봐요','카톡 대화':'카카오톡 업무방 → 오른쪽 위 ≡ → ⚙ 설정 → 대화 내용 내보내기 → 텍스트로 저장한 파일을 올려요. 일 관련 대화가 날짜별 업무일지로 들어가요 (전화번호는 가림)','자동':'파일 이름과 내용을 보고 알아서 나눠요'};
function datOpen(){run('datList',{},r=>{DAT=r;datDraw()})}
function datDraw(){const r=DAT,S=typeof phSheet==='function'?phSheet:mOpen;
let h='<b style="font-size:17px">📥 자료 올리기</b><div class="mt" style="margin:4px 0">업무 자료는 전부 여기로 — 원격검침, 도면, 카톡 업무방, 계약서·점검표·매뉴얼·사진</div><div style="display:flex;flex-wrap:wrap;gap:4px;margin:6px 0">'+r.kinds.map(k=>'<span class="chip2'+(DATK===k?' on':'')+'" onclick="DATK=\''+EJ(k)+'\';datDraw()">'+E(k)+'</span>').join('')+'</div><div class="mt">'+E(DATHOW[DATK]||'자료함/'+DATK+' 폴더에 보관하고 이름으로 찾아요')+'</div>';
h+='<div class="bt" style="margin-top:8px"><button onclick="$(\'dat-f\').click()">📎 파일 고르기 (여러 개)</button></div><input type="file" id="dat-f" multiple class="hide" onchange="datPick(this)">';
h+='<div class="mt" style="margin-top:12px"><b>📁 모아둔 폴더 지정</b> — 이미 드라이브(공유 드라이브 포함)에 모아둔 폴더가 있으면 주소만 넣으세요. 매일 새 파일을 알아서 가져와요.</div>'+(r.folders.map(f=>'<div class="it" style="margin-top:4px"><div class="tx">📁 '+E(f.name)+' <span class="mt">'+E(f.kind)+(f.at?' · 확인 '+E(String(f.at).slice(5,16)):'')+'</span></div>'+(r.admin?'<div class="bt"><button class="m sm" onclick="run(\'datFolder\',{url:\''+EJ(f.id)+'\',del:true},x=>{DAT=x;datDraw()})">빼기</button></div>':'')+'</div>').join('')||'')+(r.admin?'<div class="bt"><button class="m sm" onclick="datFolderAdd(false)">+ 폴더 지정</button><button class="m sm" onclick="datFolderAdd(true)">🏢 공유 드라이브를 자료함으로</button><button class="m sm" onclick="toast(\'폴더 확인 중…\',60000);run(\'datScan\',{},x=>{DAT=x;datDraw();toast((x.scan||[]).length?x.scan.length+\'개 가져옴\':\'새 파일 없음\',4000)})">↻ 지금 가져오기</button></div>':'')+'<div class="mt">자료함 위치: '+(r.rootSet?'🏢 지정한 공유 드라이브':(r.root?'내 드라이브 출력폴더/자료함':'이 앱 안 (파일은 아래 목록에서 열어요)'))+(r.root?' · <a href="'+r.root+'" target="_blank">열기</a>':'')+'</div>';
h+='<div class="mt" style="margin-top:12px"><b>최근 자료</b></div><input id="dat-q" placeholder="🔍 이름으로 찾기 (예: 3층 소방도면)" onkeydown="if(event.key===\'Enter\')run(\'datList\',{q:this.value},x=>{DAT=x;datDraw()})">'+(r.list.map(x=>'<div class="it" style="margin-top:4px"><div class="tx">'+(x.url?'<a href="'+x.url+'" target="_blank">':'')+E(x.name)+(x.url?'</a>':'')+'</div><div class="mt">'+E(x.kind)+' · '+E(String(x.at).slice(5,16))+' · '+E(x.by)+(x.memo?' · '+E(x.memo):'')+'</div></div>').join('')||'<div class="empty">아직 올린 자료가 없어요</div>');
S(h)}
function datPick(el){const fs=[...el.files];el.value='';if(!fs.length)return;let i=0,res=[];const next=()=>{if(i>=fs.length){toast(''+res.join(' / ').slice(0,200),7000);datDraw();return}const f=fs[i++];if(f.size>25e6){res.push(f.name+': 25MB 넘음 — 폴더 지정으로');next();return}toast('올리는 중 ('+i+'/'+fs.length+') '+f.name,60000);const rd=new FileReader();rd.onload=()=>run('datUp',{name:f.name,mime:f.type,b64:String(rd.result).split(',')[1],kind:DATK},x=>{DAT=x;res.push(x.last.name+' → '+x.last.msg);next()});rd.readAsDataURL(f)};next()}
async function datFolderAdd(root){const u=(await uiP(root?'자료함으로 쓸 공유 드라이브(또는 폴더) 주소를 붙여넣으세요':'모아둔 드라이브 폴더 주소를 붙여넣으세요 (공유 드라이브 폴더도 돼요)\n분류: '+DATK,''));if(!u)return;run('datFolder',{url:u,kind:DATK,root:root},x=>{DAT=x;datDraw();toast(root?'자료함을 공유 드라이브로 바꿨어요':'폴더 지정 — 매일 새 파일을 가져와요')})}
try{FV.dat=['📥','자료 올리기',()=>datOpen()]}catch(e){}
try{UIM['소장'].items.splice(3,0,'dat');PUI['시설'].items.push('dat');PUI['관리'].items.push('dat');UIM['본사'].items.push('dat')}catch(e){}


let PAY=null,PAYP={};
function payOpen(){run('payPlans',{},r=>{PAY=r;payDraw();try{if(window.FacAndroid&&FacAndroid.playProducts)FacAndroid.playProducts(r.plans.map(x=>x.id).join(','))}catch(e){}})}
function payDraw(){const r=PAY,app=!!(window.FacAndroid&&FacAndroid.playBuy),S=typeof phSheet==='function'?phSheet:mOpen;
let h='<b style="font-size:17px">💎 구독</b><div class="mt" style="margin:4px 0">'+((function(){try{return !!window.__CDP||!!(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)}catch(e){return false}})()?'혼자 쓰는 업무일지·민원·일정 같은 기본 기능은 무료예요(화면 아래에 광고 띠가 나와요). 구독하면 서류·서식 횟수 없이 · 자동 백업 · 구글 캘린더 연동이 되고 광고가 나오지 않아요. 팀(같이 쓰기·직원 초대·결재)은 팀 구독이에요. 무료 기간에는 모든 기능이 열려 있어요.':'기본 일지·톡·민원·일정·근무·비상은 계속 무료예요. 구독하면 관리자 서류(공식서류·사진대지·일지 출력·원상복구표·월간 보고서·인수인계서)·팀·본사 기능이 열려요. (아래 한 줄 광고는 무료·구독 모두 보여요)')+'</div>';
h+='<div class="it '+(r.sub.on?'g':'')+'" style="margin:8px 0"><div class="tx"><b>'+(r.sub.on?'✅ 구독 중 — '+E(r.sub.plan)+' '+r.sub.seats+'명':'무료 이용 중')+'</b></div><div class="mt">'+(r.sub.on?'만료 '+E(r.sub.until)+(r.src?' · '+E(r.src):'')+' · 쓰는 사람: '+r.seats.map(E).join(', '):'아래에서 고르세요')+'</div></div>';
h+=r.plans.map(x=>'<div class="it" style="margin-top:6px"><div class="tx"><b>'+E(x.name)+'</b> <span class="mt">'+(PAYP[x.id]?E(PAYP[x.id].price)+' / 월':'')+'</span></div><div class="mt">'+E(x.desc)+'</div>'+(app?'<div class="bt"><button class="sm'+(r.product===x.id&&r.sub.on?' m':'')+'" onclick="payBuy(\''+EJ(x.id)+'\')">'+(r.product===x.id&&r.sub.on?'구독 중':'구독하기')+'</button></div>':'')+'</div>').join('');
h+=app?'<div class="bt" style="margin-top:8px"><button class="m sm" onclick="FacAndroid.playRestore();toast(\'구매 내역 확인 중…\')">🔄 구매 복원</button></div><div class="mt">결제·해지·환불은 플레이스토어 정기결제에서 관리돼요.</div>':((function(){try{return !!window.__CDP||!!(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)}catch(e){return false}})()?'<div class="atip" style="margin-top:8px">구독 결제는 구글 플레이 앱이 나오면 앱에서 해요. 플레이 앱은 아직 준비 중(출시 예정)이라 지금은 결제하는 곳이 없어요.</div>':'<div class="atip" style="margin-top:8px">구독은 <b>시설ERP 앱(플레이스토어)</b>에서 해요. 앱에서 같은 업무 메모 링크로 들어가면 이 화면에 [구독하기]가 보여요.</div>');
h+=refHtml(r);if(!r.ready)h+='<div class="mt" style="margin-top:6px">⚠ 결제 확인 서버 준비 중 — 출시 전 시험 단계예요</div>';S(h)}
function payBuy(id){try{FacAndroid.playBuy(id)}catch(e){toast('앱에서만 구독할 수 있어요')}}
window.onPlay=function(j){if(!j)return;if(j.type==='products'){(j.list||[]).forEach(x=>PAYP[x.id]=x);if(PAY)payDraw()}
else if(j.type==='purchase'){toast('결제 확인 중…',30000);run('payReg',{productId:j.p.productId,token:j.p.token,orderId:j.p.orderId},r=>{PAY=r;payDraw();toast('구독이 켜졌어요',5000);try{if(!j.p.acked)FacAndroid.playAck(j.p.token)}catch(e){}})}
else if(j.type==='restore'){const L=(j.list||[]).filter(x=>x.state===1);if(!L.length){toast('복원할 구독이 없어요');return}let i=0;const nx=()=>{if(i>=L.length)return;const x=L[i++];run('payReg',{productId:x.productId,token:x.token},r=>{PAY=r;payDraw();toast('구독을 복원했어요');nx()})};nx()}
else if(j.type==='cancel')toast('결제를 취소했어요');else if(j.type==='error')toast(E(j.msg||'결제 오류'),5000)};
try{FV.pay=['💎','구독',()=>payOpen()]}catch(e){}
{const _fp=featPop;featPop=function(ic,name,desc,why){_fp(ic,name,desc,why);if(why!=='perm'){const b=document.querySelector('#ph-ov .bt button');if(b){b.textContent='💎 구독 보기';b.setAttribute('onclick','phClose();payOpen()')}}}}
{const _sp=subPop;subPop=function(m){_sp(m);const b=document.querySelector('#ph-ov .bt button');if(b){b.textContent='💎 구독 보기';b.setAttribute('onclick','phClose();payOpen()')}}}


let REQ=null;
function reqOpen(){run('reqList',{},r=>{REQ=r;reqDraw()})}
function reqDraw(){const r=REQ,S=typeof phSheet==='function'?phSheet:mOpen,col={ok:'g',soon:'y',late:'r',need:'y',off:''},lab={ok:'✅ 됨',soon:'⏳ 곧',late:'🔴 지남',need:'⚠ 기록 없음',off:'끔'};
let h='<b id="req-hd" style="font-size:17px">📋 필수 서류</b><div class="mt" style="margin:4px 0">관리업체가 꼭 갖고 있어야 할 기록·서류예요. 자료 올리기나 업무일지에 적히면 자동으로 완료 표시가 되고, 기한 7일 전엔 캘린더에 올라가요. 대상·주기는 건물마다 달라서 안 해당되는 건 끄세요.</div><div class="ui-st" style="margin:8px 0"><button class="'+(r.score<70?'hot':'')+'"><b>'+r.score+'%</b><span>준비율</span></button><button class="'+(r.late?'hot':'')+'"><b>'+r.late+'</b><span>기한 지남</span></button><button class="'+(r.need?'hot':'')+'"><b>'+r.need+'</b><span>기록 없음</span></button><button><b>'+r.soon+'</b><span>30일 안</span></button></div>';
let area='';r.list.forEach(x=>{if(x.area!==area){area=x.area;h+='<div class="mt" style="margin:10px 2px 2px"><b>'+E(area)+'</b></div>'}
h+='<details class="cd-fold it '+(col[x.lv]||'')+'" data-fid="'+E(x.id)+'"'+(window.REQ_OPEN===x.id?' open data-keep="1"':'')+' style="margin-top:4px'+(x.on?'':';opacity:.5')+'"><summary style="display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;cursor:pointer;list-style:none"><b>'+E(x.name)+'</b><span class="mt cd-fs" style="white-space:nowrap">'+(x.waitLab?x.waitLab:lab[x.lv]+(x.wait?' · 저장 중':''))+(x.next&&x.left!=null?' · '+(x.left<0?(-x.left)+'일 지남':'D-'+x.left):'')+'</span></summary><div class="mt">'+(x.last?'마지막 '+E(x.last):'')+(x.next?' · 다음 '+E(x.next)+(x.left!=null?' ('+(x.left<0?(-x.left)+'일 지남':'D-'+x.left)+')':''):'')+(x.cyc?' · '+(x.cyc>=12?(x.cyc/12)+'년':x.cyc+'개월')+'마다':' · 보관')+'<br>'+E(x.law)+(x.file?' · <a href="'+x.file+'" target="_blank">파일</a>':'')+reqAutoTag(x)+'</div><div class="bt">'+reqUnBtn(r,x)+(r.can&&x.on&&!x.wait?'<button class="sm" onclick="window.REQ_OPEN=\''+EJ(x.id)+'\';reqDone(\''+EJ(x.id)+'\')">✔ 했어요</button><button class="m sm" onclick="DATK=\'자동\';phClose();datOpen()">📎 올리기</button>':'')+(r.admin&&!x.wait?'<button class="m sm" onclick="reqOnGo(\''+EJ(x.id)+'\','+(!x.on)+')">'+(x.on?'해당 없음':'다시 켜기')+'</button>':'')+'</div></details>'});
h+='<div class="mt" style="margin-top:8px">ⓘ 주기·대상은 참고용이에요. 정확한 의무는 관할 기관·법령정보센터에서 확인하세요.</div>';S(h)}
function reqSvNew(){try{return typeof window.__svAtLeast==='function'&&!!window.__svAtLeast('20261219e')}catch(e){return false}}function reqAutoTag(x){return x.auto&&reqSvNew()?'<br><span class="req-auto">자동으로 찾음'+(x.why?' (근거: '+E(x.why)+')':'')+'</span>':''}function reqUnBtn(r,x){return r.can&&x.on&&x.auto&&reqSvNew()?'<button class="m sm req-un" onclick="reqUn('+r.list.indexOf(x)+')">✔ 풀기</button>':''}function reqUn(i){const x=REQ&&REQ.list&&REQ.list[i];if(!x)return;window.REQ_OPEN=x.id;const go=()=>run('reqUn',{id:x.id},r=>{REQ=r;reqDraw();toast('자동 표시를 풀었어요')});if(typeof uiConfirm==='function')uiConfirm({title:'자동 표시를 풀까요?',msg:x.name,help:'자동으로 찾은 근거가 맞지 않으면 풀어 주세요. 같은 근거로는 다시 표시하지 않아요.',ok:'풀기'},go);else go()}
async function reqDone(id){const d=(await uiP('언제 했나요? (YYYY-MM-DD)',new Date(Date.now()+9*36e5).toISOString().slice(0,10)));if(!d)return;const rx=(REQ&&REQ.list||[]).find(o=>o.id===id),fx=!!(rx&&rx.last&&d<rx.last&&typeof reqSvNew==='function'&&reqSvNew());window.REQ_OPEN=id;const old=reqNow(rx,x=>{x.lv='ok';x.last=d;x.next='';x.left=null});toast(fx?'날짜를 '+E(d)+' 로 바로잡았어요':'표시했어요');reqGo('reqDone',{id:id,date:d,fix:fx?1:0},old)}
function reqVis(){return !!document.getElementById('req-hd')}
function reqNow(rx,fn){const old=REQ?JSON.parse(JSON.stringify(REQ)):null;if(!rx)return old;if(REQ&&/^(late|need|soon)$/.test(rx.lv)&&REQ[rx.lv]>0)REQ[rx.lv]--;fn(rx);rx.wait=1;if(reqVis())reqDraw();return old}
function reqGo(a,p,old){google.script.run.withSuccessHandler(r=>{if(r&&Array.isArray(r.list)){REQ=r;if(reqVis())reqDraw()}try{if(typeof window.__afHomeMark==='function')window.__afHomeMark()}catch(e){}}).withFailureHandler(e=>{if(old)REQ=old;if(reqVis())reqDraw();toast(E(String(e&&e.message||e||'저장하지 못했어요'))+' — 누르기 전으로 되돌렸어요',7000)}).teamApi(K,a,p)}
function reqOnGo(id,on){window.REQ_OPEN=id;const rx=(REQ&&REQ.list||[]).find(o=>o.id===id);const old=reqNow(rx,x=>{x.on=on;if(on)x.waitLab='켜는 중';else x.lv='off'});toast(on?'다시 켰어요':'해당 없음으로 껐어요');reqGo('reqOn',{id:id,on:on},old)}
try{FV.req=['📋','필수 서류',()=>reqOpen()]}catch(e){}
try{UIM['소장'].items.splice(2,0,'req');UIM['소장'].st=(f=>k=>f(k).concat([['📋 필수 서류',k.req,()=>reqOpen()]]))(UIM['소장'].st);PUI['시설'].items.push('req');PUI['관리'].items.push('req')}catch(e){}
function uniHome(){if(!OWN)return;try{sessionStorage.setItem('uniFrom','team')}catch(e){}window.open(OWN,'_top')}
document.addEventListener('DOMContentLoaded',()=>{if(!OWN)return;try{const hd=document.querySelector('header .hd');if(hd&&!document.getElementById('uni-own')){const b=document.createElement('button');b.id='uni-own';b.className='ib uni-own';b.innerHTML='🏠<span>관리</span>';b.setAttribute('aria-label','관리 화면');b.onclick=uniHome;hd.insertBefore(b,hd.firstChild)}const st=document.createElement('style');st.textContent='.uni-own{width:auto!important;flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:46px;height:44px;padding:0 6px;font-size:17px;line-height:1;background:rgba(255,255,255,.15);border-radius:12px;color:#fff}.uni-own span{font-size:10px;margin-top:2px}body.easy .uni-own{min-width:58px;height:54px;font-size:21px}body.easy .uni-own span{font-size:12.5px}';document.head.appendChild(st)}catch(e){}});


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



let PINGV=null;window._live=null;
function liveSet(kind,fn){window._live={kind:kind,fn:fn}}
function liveOff(){window._live=null}
function liveBusy(){const a=document.activeElement;return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.offsetParent)}
function liveRefresh(){const L=window._live;if(L&&!liveBusy()&&document.getElementById('ph-ov')){try{L.fn()}catch(e){}}if(CUR==='home'&&typeof favReload==='function'&&!document.getElementById('ph-ov'))try{favReload()}catch(e){}}
function pingTick(){if(document.visibilityState!=='visible')return;google.script.run.withSuccessHandler(r=>{if(!r)return;if(PINGV){if(r.ev!==PINGV.ev)emPoll();if(r.tv!==PINGV.tv&&CUR==='talk'){if(window._tk)window._tk();else if(!($('tx')||{}).value)talkLoad()}if(r.cv!==PINGV.cv||r.tv!==PINGV.tv)liveRefresh()}PINGV=r}).withFailureHandler(()=>{}).teamApi(K,'ping',{})}
setInterval(function(){pingTick()},15000);setTimeout(pingTick,2000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){pingTick();if(CUR==='talk')talkLoad()}});
{const _pc=typeof phClose==='function'?phClose:null;if(_pc)phClose=function(){liveOff();return _pc.apply(this,arguments)}}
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
const ITOK={};
{const _op=window.onPlay,IT={};if(typeof _op==='function')window.onPlay=function(j){if(!j)return;
 if(j.type==='integrity'){const w=IT[j.for];if(w){delete IT[j.for];clearTimeout(w.t);w.go(j.it||'')}return}
 const tk=j.type==='purchase'?[j.p&&j.p.token].filter(x=>x):j.type==='restore'?(j.list||[]).filter(x=>x.state===1).map(x=>x.token):[];
 if(tk.length&&!j._it&&window.FacAndroid&&typeof FacAndroid.integrity==='function'){let n=tk.length;const done=()=>{if(--n===0){j._it=1;_op(j)}};
  tk.forEach(t=>{IT[t]={go:it=>{if(it)ITOK[t]=it;done()},t:setTimeout(()=>{if(IT[t]){delete IT[t];done()}},10000)};try{FacAndroid.integrity(t)}catch(e){clearTimeout(IT[t].t);delete IT[t];done()}});return}
 return _op(j)}}
{const _r=typeof run==='function'?run:null;if(_r)run=function(a,p,ok){if(a==='payReg'&&p&&p.token&&ITOK[p.token])p.it=ITOK[p.token];return _r(a,p,ok)}}
let CN=null,CNT='in';
const CN_IC={'시설':'🔧','미화':'🧹','경비':'🛡','관리':'📋','경리':'💳'};
function cnOpen(t){CNT=t||CNT;run('cnList',{},r=>{CN=r;cnDraw()})}
function cnS(h){(typeof phSheet==='function'?phSheet:mOpen)(h)}
function cnStc(s){return {'요청':'#475569','접수':'#475569','처리중':'#B45309','완료':'#0F766E','반려':'#B91C1C','취소':'#6B7280'}[s]||'#6B7280'}
function cnDraw(){const r=CN;if(!r)return;if(CNT==='new')liveOff();else liveSet('cn',()=>run('cnList',{},x=>{CN=x;if(window._live&&window._live.kind==='cn')cnDraw()}));let h='<b style="font-size:17px">🔗 커넥트</b><div class="mt" style="margin:2px 0 8px">파트끼리 요청·인계 — 시설 이상, 휴지 없음, 청소, 확인, 자료</div>';
 if(!r.parts.length){h+='<div class="it"><div class="tx"><b>먼저 파트를 만들어야 해요</b></div><div class="mt">시설·관리·경리·경비·미화처럼 파트가 있어야 서로 요청할 수 있어요.</div>'+(r.all?'<div class="bt"><button onclick="run(\'cnSeed\',{},x=>{CN=x;cnDraw();toast(\'기본 파트를 만들었어요. 근무 → 조직에서 직원 파트를 정하세요\',6000)})">기본 파트 만들기 (시설·관리·경리·경비·미화)</button></div>':'<div class="mt">책임자(소장)에게 파트를 만들어 달라고 하세요.</div>')+'</div>';cnS(h);return}
 h+='<div class="bt" style="flex-wrap:wrap">'+[['in','받은 요청'+(r.todo?' ('+r.todo+')':'')],['out','보낸 요청'],['new','+ 새 요청']].map(x=>'<button class="sm'+(CNT===x[0]?'':' m')+'" onclick="CNT=\''+EJ(x[0])+'\';cnDraw()">'+x[1]+'</button>').join('')+'</div>';
 if(CNT==='new'){h+=cnNewHtml()}
 else{const L=CNT==='in'?r.inbox:r.out;if(r.late&&CNT==='in')h+='<div class="mt" style="color:#B91C1C;margin:4px 0">⏰ 기한 지난 요청 '+r.late+'건</div>';
  h+=L.length?L.map((x,i)=>'<div class="it" style="margin-top:6px;border-left:4px solid '+cnStc(x.st)+'" onclick="cnShow(\''+EJ(CNT)+'\','+i+')"><div class="tx"><b>'+E(x.title)+'</b> <span class="st" style="background:'+cnStc(x.st)+'">'+E(x.st)+'</span></div><div class="mt">'+E(x.kind)+' · '+E(x.from)+' '+E(x.by)+' → '+E(x.who||x.to)+(x.due?' · 기한 '+E(x.due.slice(5)):'')+(x.late?' ⏰':'')+' · '+E(String(x.at).slice(5,16))+'</div></div>').join(''):'<div class="mt" style="margin:12px 0">'+(CNT==='in'?'받은 요청이 없어요':'보낸 요청이 없어요')+'</div>'}
 cnS(h)}
function cnNewHtml(){const r=CN;let h='<div class="mt" style="margin:8px 0 4px"><b>빠른 요청</b> — 누르면 바로 보내요 (위치만 적으면 돼요)</div><input id="cn-loc" placeholder="위치 (예: 3층 남자화장실, 812호, 지하 주차장)" style="width:100%;margin-bottom:6px"><label class="mt" style="display:block;margin-bottom:6px">📷 사진 붙이기 (선택) <input id="cn-pic" type="file" accept="image/*" capture="environment" multiple onchange="cnPic(this)"></label><div id="cn-pv" class="mt"></div>';
 const G={};(r.quick||[]).filter(q=>r.parts.indexOf(q.part)>=0).forEach(q=>{(G[q.part]=G[q.part]||[]).push(q)});
 Object.keys(G).forEach(pt=>{h+='<div style="margin:6px 0"><b>'+(CN_IC[pt]||'📌')+' '+E(pt)+'</b><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">'+G[pt].map(q=>'<button class="sm m" onclick="cnQuick(\''+EJ(pt)+'\',\''+EJ(q.kind)+'\',\''+EJ(q.item).replace(/'/g,'')+'\')">'+E(q.item)+'</button>').join('')+'</div></div>'});
 if(r.all||(r.leads||[]).length)h+='<div class="bt"><button class="m sm" onclick="cnQEdit()">✏️ 빠른 요청 항목 만들기·지우기</button></div>';
 h+='<div class="mt" style="margin:12px 0 4px"><b>직접 쓰기</b></div><select id="cn-to" style="width:100%">'+r.parts.map(p=>'<option>'+E(p)+'</option>').join('')+'</select>';
 h+='<select id="cn-who" style="width:100%;margin-top:4px"><option value="">파트 전체에게</option>'+r.people.map(p=>'<option value="'+E(p.name)+'">'+E(p.name)+' ('+E(p.part)+')</option>').join('')+'</select>';
 h+='<select id="cn-kind" style="width:100%;margin-top:4px">'+r.kinds.map(k=>'<option>'+E(k)+'</option>').join('')+'</select><input id="cn-title" placeholder="제목" style="width:100%;margin-top:4px"><textarea id="cn-body" placeholder="내용 (선택)" style="width:100%;margin-top:4px;min-height:60px"></textarea><input id="cn-due" type="date" style="width:100%;margin-top:4px"><div class="bt"><button onclick="cnSend()">보내기</button></div>';return h}
let CNP=[];function cnPic(el){const fs=[...(el.files||[])].slice(0,3);CNP=[];Promise.all(fs.map(f=>new Promise(res=>{const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1600/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*s);cv.height=Math.round(im.height*s);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);res(cv.toDataURL('image/jpeg',0.8).split(',')[1])};im.src=rd.result};rd.readAsDataURL(f)}))).then(a=>{CNP=a;const pv=$('cn-pv');if(pv)pv.textContent='📷 사진 '+a.length+'장 붙임'})}
function cnQuick(to,kind,t){const loc=($('cn-loc')||{}).value||'';toast('보내는 중…',8000);run('cnNew',{to:to,kind:kind,title:(loc?loc.trim()+' ':'')+t,photos:CNP},r=>{CNP=[];CN=r;CNT='out';cnDraw();toast(''+to+'에 보냈어요')})}
function cnSend(){const v=id=>($(id)||{}).value||'';if(!v('cn-title').trim()){toast('제목을 넣으세요');return}run('cnNew',{to:v('cn-who')?'':v('cn-to'),who:v('cn-who'),kind:v('cn-kind'),title:v('cn-title'),body:v('cn-body'),due:v('cn-due'),photos:CNP},r=>{CNP=[];CN=r;CNT='out';cnDraw();toast('보냈어요')})}
function cnShow(box,i){const x=(box==='in'?CN.inbox:CN.out)[i];if(!x)return;const no=x.no;liveSet('cn',()=>run('cnList',{},y=>{CN=y;const L=box==='in'?CN.inbox:CN.out,j=L.findIndex(z=>z.no===no);if(window._live&&window._live.kind==='cn'&&j>=0)cnShow(box,j)}));let h='<b style="font-size:17px">'+E(x.title)+'</b><div class="mt">'+E(x.kind)+' · '+E(x.from)+' '+E(x.by)+' → '+E(x.who||x.to)+(x.due?' · 기한 '+E(x.due):'')+'</div>'+(x.body?'<div class="card" style="margin:8px 0;padding:8px;white-space:pre-wrap">'+E(x.body)+'</div>':'');
 h+=((x.pics||[]).length?'<div id="cn-imgs" style="display:flex;gap:4px;flex-wrap:wrap;margin:6px 0"></div>':'')+'<div style="margin:8px 0"><span class="st" style="background:'+cnStc(x.st)+'">'+E(x.st)+'</span>'+(x.doer?' <span class="mt">'+E(x.doer)+' '+E(String(x.doneAt).slice(5,16))+'</span>':'')+'</div>';
 h+=(x.th||[]).map(t=>'<div class="mt" style="padding:3px 0;border-top:1px solid var(--ln)">'+E(String(t.at).slice(5,16))+' <b>'+E(t.who)+'</b> '+E(t.act)+(t.text?': '+E(t.text):'')+'</div>').join('');
 const btn=(a,l,c)=>'<button class="sm'+(c?' '+c:'')+'" onclick="cnAct(\''+EJ(x.no)+'\',\''+EJ(a)+'\')">'+l+'</button>';
 let b='';if(x.open&&x.inbox){if(x.st==='요청')b+=btn('접수','👀 접수');if(x.st!=='처리중')b+=btn('처리중','🔧 처리중','m');b+=btn('완료','✅ 완료');b+=btn('반려','↩ 반려','m')}
 if(x.open&&x.mine&&!x.inbox)b+=btn('취소','✖ 취소','m');b+=btn('메모','💬 메모','m');
 h+='<div class="bt" style="flex-wrap:wrap">'+b+'</div><div class="bt"><button class="m sm" onclick="cnDraw()">← 목록</button></div>';cnS(h);(x.pics||[]).forEach(id=>run('talkImg',{id:id},u=>{const b=$('cn-imgs');if(b)b.insertAdjacentHTML('beforeend','<img src="'+u+'" style="width:31%;border-radius:8px">')}))}
function cnAct(no,act){const go=text=>run('cnAct',{no:no,act:act,text:text||''},r=>{CN=r;cnDraw();toast(act==='완료'?'완료했어요. 업무일지에 들어가요':'처리했어요')});
 if(act==='반려')return uiForm({title:'요청을 반려할까요?',help:'반려 이유는 요청한 사람에게 보여요.',ok:'반려',danger:true,fields:[{k:'t',label:'반려 이유',type:'textarea',required:true,reqMsg:'반려 이유를 적어 주세요'}]},v=>go(v.t));
 if(act==='완료')return uiForm({title:'완료 처리',help:'적은 내용은 업무일지에 들어가요.',ok:'완료',fields:[{k:'t',label:'처리 내용',type:'textarea'}]},v=>go(v.t));
 if(act==='메모')return uiForm({title:'메모 남기기',ok:'저장',fields:[{k:'t',label:'메모',type:'textarea',required:true}]},v=>go(v.t));
 if(act==='취소')return uiConfirm({title:'이 요청을 취소할까요?',ok:'요청 취소',danger:true,cancel:'닫기'},()=>go(''));
 go('')}
function cnQEdit(){liveOff();const r=CN,can=r.all?r.parts:(r.leads||[]);let h='<b style="font-size:17px">✏️ 빠른 요청 항목</b><div class="mt" style="margin:2px 0 8px">'+(r.all?'모든 파트':'내가 담당하는 파트('+can.map(E).join(', ')+')')+'의 버튼을 만들고 지워요. 받는 파트가 자기 일을 정하면 돼요.</div>';
 can.forEach(pt=>{const L=(r.quick||[]).filter(q=>q.part===pt);h+='<div style="margin:8px 0"><b>'+(CN_IC[pt]||'📌')+' '+E(pt)+'</b><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">'+(L.length?L.map(q=>'<span class="st" style="background:#E6F2F0;color:#134E4A">'+E(q.item)+' <a style="cursor:pointer;color:#B91C1C" onclick="cnQDel(\''+EJ(pt)+'\',\''+EJ(q.item).replace(/'/g,'')+'\')">✕</a></span>').join(''):'<span class="mt">항목 없음</span>')+'</div></div>'});
 h+='<div class="mt" style="margin-top:10px"><b>항목 추가</b></div><select id="cq-part" style="width:100%">'+can.map(p=>'<option>'+E(p)+'</option>').join('')+'</select><select id="cq-kind" style="width:100%;margin-top:4px">'+r.kinds.map(k=>'<option>'+E(k)+'</option>').join('')+'</select><input id="cq-item" placeholder="버튼 이름 (예: 옥상 문 잠김, 분리수거장 정리)" style="width:100%;margin-top:4px"><div class="bt"><button onclick="cnQAdd()">추가</button>'+(r.all?'<button class="m sm" onclick="(async()=>{if((await uiC(\'빠른 요청 항목을 기본으로 되돌릴까요?\')))run(\'cnQReset\',{},x=>{CN=x;cnQEdit()})})()">기본으로</button>':'')+'</div><div class="bt"><button class="m sm" onclick="CNT=\'new\';cnDraw()">← 새 요청</button></div>';cnS(h)}
function cnQAdd(){const v=id=>($(id)||{}).value||'';if(!v('cq-item').trim()){toast('버튼 이름을 넣으세요');return}run('cnQAdd',{part:v('cq-part'),kind:v('cq-kind'),item:v('cq-item')},x=>{CN=x;cnQEdit();toast('추가했어요')})}
async function cnQDel(pt,it){if(!(await uiC('"'+it+'" 버튼을 지울까요?')))return;run('cnQDel',{part:pt,item:it},x=>{CN=x;cnQEdit()})}
try{if(typeof FV==='object'&&FV)FV.cn=['🔗','커넥트',()=>cnOpen('in')]}catch(e){}
let RP=null;
function rpOpen(ymd){run('pdList',{ymd:ymd||''},r=>{RP=r;rpDraw()})}
function rpDraw(){const r=RP;if(!r)return;liveSet('rp',()=>run('pdList',{ymd:RP.ymd},x=>{RP=x;if(window._live&&window._live.kind==='rp')rpDraw()}));const S=typeof phSheet==='function'?phSheet:mOpen;const day=k=>{const d=new Date(Date.now()+9*36e5-k*864e5);return d.toISOString().slice(0,10)};
 let h='<b style="font-size:17px">📊 파트별 업무보고</b><div class="mt" style="margin:2px 0 6px">업무 메모에 쓴 일과 커넥트 요청이 파트별로 저절로 모여요 · 매일 '+r.hour+'시에 소장·파트 담당에게 알림</div>';
 h+='<div class="bt">'+[['오늘',day(0)],['어제',day(1)]].map(x=>'<button class="sm'+(r.ymd===x[1]?'':' m')+'" onclick="rpOpen(\''+EJ(x[1])+'\')">'+x[0]+'</button>').join('')+'<input type="date" value="'+r.ymd+'" onchange="rpOpen(this.value)" aria-label="날짜 고르기" style="flex:1 1 100%;grid-column:1/-1;min-width:160px"></div>';
 h+='<div class="it '+(r.issues?'':'g')+'" style="margin:6px 0"><div class="tx"><b>'+E(r.ymd)+' · 한 일 '+r.done+'건 · ⚠ 특이사항 '+r.issues+'건</b></div></div>';
 r.parts.forEach((g,gi)=>{h+='<div class="card" style="margin:8px 0;padding:10px"><b>'+E(g.part)+'</b> <span class="mt">'+E(g.people.join(', ')||'인원 없음')+'</span>'+(g.open?'<div class="mt">받은 요청 미완료 '+g.open+(g.late?' · <b class="pd-red">기한 지남 '+g.late+'</b>':'')+'</div>':'');
  if(g.issues.length)h+='<div class="pd-iss" style="margin-top:6px;padding:6px 8px;border-radius:8px"><b class="pd-red">⚠ 특이사항</b>'+g.issues.map(x=>'<div class="mt pd-it">'+E(x.t)+' '+E(x.text)+(x.who?' <span>/ '+E(x.who)+'</span>':'')+'</div>').join('')+'</div>';
  h+='<div class="mt" style="margin-top:6px"><b>한 일 '+g.done.length+'건</b></div>'+(g.done.length?g.done.slice(0,40).map(x=>'<div class="mt">'+E(x.t)+' <b>'+E(x.who)+'</b> '+E(x.text)+(x.pic?' 📷':'')+'</div>').join(''):'<div class="mt">기록 없음</div>')+(g.note?'<div class="mt" style="margin-top:4px">📝 '+E(g.note)+'</div>':'');
  const sg=g.sign||{},stc={'자동':'#6B7280','작성중':'#B45309','수정중':'#DC2626','반려':'#B91C1C','담당 확인':'#2563EB','소장 결재':'#15803D','본사 보고':'#7C3AED','본사 확인':'#7C3AED','본사 반려':'#B91C1C'}[g.st]||'#6B7280';
  h+='<div class="mt" style="margin-top:6px"><span class="st" style="background:'+stc+'">'+E(g.st==='자동'?'자동 작성':g.st)+'</span>'+(sg.lead?' 담당 '+E(sg.lead):'')+(sg.head?' · 소장 '+E(sg.head):'')+(sg.hq?' · 본사 보고 '+E(String(sg.hq).slice(5,16)):'')+'</div>'+((g.notes||[]).length?'<div style="margin-top:6px;padding:6px 8px;background:#F8FAFC;border-radius:8px">'+g.notes.map(n=>'<div class="mt"'+(n.kind==='반려'?' style="color:#B91C1C"':'')+'>'+({'반려':'↩ 반려','승인':'✅ 승인 의견','코멘트':'💬'}[n.kind]||'💬')+' <b>'+E(n.who)+'</b> '+E(n.at)+' — '+E(n.text)+'</div>').join('')+'</div>':'');
  const ed=r.all||(r.leads||[]).indexOf(g.part)>=0;h+='<div class="bt" style="flex-wrap:wrap">'+(ed?'<button class="sm m" onclick="rpEdit('+gi+')">✏️ 편집</button><button class="sm m" onclick="rpSign('+gi+')">'+(r.all?'결재 서명':'서명')+'</button>':'')+(ed&&/담당 확인|소장 결재|본사 보고/.test(g.st)?'<button class="sm m" onclick="rpRecall('+gi+')">↩ 회수 (다시 쓰기)</button>':'')+(r.all&&/담당 확인|소장 결재|본사 보고/.test(g.st)?'<button class="sm" style="background:#B91C1C" onclick="rpReject('+gi+')">↩ 반려</button>':'')+(ed?'<button class="sm m" onclick="rpNote('+gi+')">💬 코멘트</button>':'')+'<button class="sm m" onclick="rpPrint('+gi+')">🖨 인쇄</button></div></div>'});
 h+='<div class="bt"><button class="m sm" onclick="rpPrint(-1)">🖨 전체 인쇄</button><button class="m sm" onclick="rpPc()">💻 PC에서 열기</button></div>';
 if(r.all){h+='<div class="bt"><button class="sm" onclick="rpUp()">'+(r.hub?'🏢 본사로 보고 올리기':'📋 보고 글 만들기 (복사)')+'</button><button class="m sm" onclick="rpHour()">⏰ 알림 시각</button></div>'}
 S(h)}
function rpUp(){run('pdUp',{ymd:RP.ymd},r=>{RP=r;rpDraw();if(r.sent)toast(''+r.sent);else if(r.text){try{navigator.clipboard.writeText(r.text);toast('보고 글을 복사했어요. 카톡이나 메일에 붙여 넣어 주세요',6000)}catch(e){uiCopy('보고 글',r.text,'복사해서 카톡·메일에 붙여 넣으세요.')}}})}
function rpHour(){uiForm({title:'파트 보고 알림 시각',help:'매일 이 시각에 파트 보고 알림을 보내요.',fields:[{k:'h',label:'시각 (0~23시)',type:'number',value:String(RP.hour||18),required:true,check:v=>(/^\d{1,2}$/.test(v)&&+v<=23?'':'0부터 23 사이 숫자를 넣어 주세요')}]},(v,done)=>run('pdSet',{hour:v.h,ymd:RP.ymd},r=>{done();RP=r;rpDraw();toast('매일 '+r.hour+'시에 보내요')}))}
try{if(typeof FV==='object'&&FV)FV.pd=['📊','파트 보고',()=>rpOpen()]}catch(e){}

const rpLines=L=>(L||[]).map(x=>(x.t?x.t+' ':'')+(x.who?x.who+': ':'')+x.text).join('\n');
const rpParse=t=>String(t||'').split('\n').map(l=>l.trim()).filter(l=>l).map(l=>{const m=l.match(/^(\d{1,2}:\d{2})?\s*(?:([^:：]{1,10})[:：]\s*)?(.*)$/);return{t:m[1]||'',who:m[2]||'',text:m[3]||l}});
function rpEdit(i){liveOff();const g=RP.parts[i];const S=typeof phSheet==='function'?phSheet:mOpen;
 S('<b style="font-size:17px">✏️ '+E(g.part)+' 업무일지 '+E(RP.ymd)+'</b><div class="mt" style="margin:2px 0 8px">한 줄에 하나씩. 넣고·빼고·고치면 돼요. 형식: <code>09:10 박기사: 내용</code> (시각·이름은 빼도 돼요)</div><div class="mt"><b>⚠ 특이사항</b></div><textarea id="rp-iss" style="width:100%;min-height:90px">'+E(rpLines(g.issues))+'</textarea><div class="mt" style="margin-top:6px"><b>한 일</b></div><textarea id="rp-done" style="width:100%;min-height:200px">'+E(rpLines(g.done))+'</textarea><div class="mt" style="margin-top:6px"><b>메모 (건의·전달)</b></div><textarea id="rp-note" style="width:100%;min-height:50px">'+E(g.note||'')+'</textarea><div class="mt" style="margin:6px 0;color:#B45309">저장하면 서명이 풀리고 다시 서명해야 해요</div><div class="bt"><button onclick="rpSave('+i+')">저장</button><button class="m" onclick="rpDraw()">취소</button></div>')}
function rpSave(i){const g=RP.parts[i];run('pdSave',{ymd:RP.ymd,part:g.part,done:rpParse($('rp-done').value),issues:rpParse($('rp-iss').value),note:$('rp-note').value},r=>{RP=r;rpDraw();toast('저장했어요. 서명하면 위로 올라가요')})}
function rpSign(i){const g=RP.parts[i];const go=sig=>run('pdSign',{ymd:RP.ymd,part:g.part,sig:sig||''},r=>{RP=r;rpDraw();toast(RP.all?'✍️ 소장 결재 완료'+(RP.hub?' — 본사 보고까지 갔어요':''):'✍️ 서명 — 소장에게 결재 요청을 보냈어요',6000)});
 if(typeof signPad==='function'){signPad(g.part+' 업무일지 '+RP.ymd+' — 서명',go);const o=document.body.lastElementChild;if(o&&o.querySelector('canvas'))o.style.zIndex='10001'}else uiConfirm({title:g.part+' 업무일지에 서명할까요?',ok:'서명'},()=>go(''))}
function rpReject(i){const g=RP.parts[i];uiForm({title:g.part+' 업무일지를 반려할까요?',help:'담당에게 알림이 가고 서명이 풀려요.',ok:'반려',danger:true,fields:[{k:'w',label:'반려 이유',type:'textarea',required:true,reqMsg:'반려 이유를 적어 주세요'}]},(v,done)=>run('pdReject',{ymd:RP.ymd,part:g.part,why:v.w},r=>{done();RP=r;rpDraw();toast('반려했어요',5000)}))}
function rpNote(i){const g=RP.parts[i];uiForm({title:'코멘트 남기기',help:'담당·소장이 보고, 상대에게 알림이 가요.',ok:'남기기',fields:[{k:'t',label:'코멘트',type:'textarea',required:true}]},(v,done)=>run('pdComment',{ymd:RP.ymd,part:g.part,text:v.t},r=>{done();RP=r;rpDraw();toast('코멘트를 남겼어요')}))}
function rpRecall(i){const g=RP.parts[i];uiForm({title:'업무일지를 회수할까요?',help:'서명이 풀리고 소장·본사에는 ‘수정중’으로 보여요.',ok:'회수',fields:[{k:'w',label:'회수 이유',type:'textarea'}]},(v,done)=>run('pdRecall',{ymd:RP.ymd,part:g.part,why:v.w||''},r=>{done();RP=r;rpDraw();toast('회수했어요. 고친 뒤 다시 서명하세요',6000)}))}
function rpPc(){run('pdPc',{},r=>{const S=typeof phSheet==='function'?phSheet:mOpen;S('<b style="font-size:17px">💻 PC에서 열기</b><div class="mt" style="margin:4px 0 8px">아래 주소를 PC 브라우저(크롬·엣지)에 붙여 넣으면 휴대폰과 같은 화면이 열려요. 즐겨찾기에 넣어 두세요. <b>내 전용 주소라 남에게 보내지 마세요.</b></div><div class="card" style="padding:8px;word-break:break-all;font-size:12.5px">'+E(r.url||'주소를 아직 못 만들었어요')+'</div><div class="bt"><button onclick="(async()=>{try{navigator.clipboard.writeText(\''+EJ(r.url)+'\');toast(\'복사했어요 — 카톡 나에게 보내기로 PC에 옮기세요\',5000)}catch(e){(await uiP(\'복사\',\''+EJ(r.url)+'\'))}})()">주소 복사</button></div><div class="mt" style="margin-top:10px">관리실 공용 PC에서 톡만 크게 띄우려면 <b>관리실 톡창</b> 주소:</div><div class="card" style="padding:8px;word-break:break-all;font-size:12.5px">'+E(r.desk||'')+'</div><div class="bt"><button class="m" onclick="try{navigator.clipboard.writeText(\''+EJ(r.desk)+'\');toast(\'복사했어요\')}catch(e){}">톡창 주소 복사</button></div>')})}
function rpPrint(i){const L=i<0?RP.parts:[RP.parts[i]];const imgs=[];L.forEach(g=>{const s=g.sign||{};if(s.leadImg)imgs.push(s.leadImg);if(s.headImg)imgs.push(s.headImg)});const got={};let n=imgs.length;
 const done=()=>{const box=(t,nm,id,at)=>'<td style="border:1px solid #000;width:90px;height:70px;text-align:center;vertical-align:bottom;font-size:12.5px">'+(id&&got[id]?'<img src="'+got[id]+'" style="max-width:84px;max-height:44px"><br>':'')+E(nm||'')+'<br><span style="color:#555">'+E(String(at||'').slice(5,16))+'</span></td>';
  let h='<html lang="ko"><head><meta charset="utf-8"><title>'+E(RP.site+' 업무일지 '+RP.ymd)+'</title><style>@page{size:A4;margin:14mm}body{font-family:"Malgun Gothic","Apple SD Gothic Neo",sans-serif;font-size:12.5px;color:#000}h1{font-size:17px;text-align:center;margin:0 0 6px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #000;padding:4px 6px;vertical-align:top}th{background:#eee}.pb{page-break-after:always}</style></head><body>';
  L.forEach((g,k)=>{const s=g.sign||{};h+='<div class="'+(k<L.length-1?'pb':'')+'"><table style="border:0;margin-bottom:6px"><tr><td style="border:0;vertical-align:middle"><h1>'+E(g.part)+' 업무일지</h1><div>'+E(RP.site)+' · '+E(RP.ymd)+' · 근무자: '+E(g.people.join(', '))+'</div></td><td style="border:0;width:200px"><table><tr><th style="font-size:12.5px">담당</th><th style="font-size:12.5px">소장</th></tr><tr>'+box('담당',s.lead,s.leadImg,s.leadAt)+box('소장',s.head,s.headImg,s.headAt)+'</tr></table></td></tr></table>';
   h+='<table><tr><th style="width:52px">시각</th><th style="width:70px">담당</th><th>업무 내용</th></tr>'+(g.done.length?g.done.map(x=>'<tr><td>'+E(x.t)+'</td><td>'+E(x.who)+'</td><td>'+E(x.text)+'</td></tr>').join(''):'<tr><td colspan="3">기록 없음</td></tr>')+'</table>';
   h+='<table style="margin-top:8px"><tr><th style="text-align:left">특이사항</th></tr><tr><td style="height:60px">'+(g.issues.length?g.issues.map(x=>E((x.t?x.t+' ':'')+x.text+(x.who?' / '+x.who:''))).join('<br>'):'없음')+'</td></tr><tr><th style="text-align:left">건의·전달</th></tr><tr><td style="height:40px">'+E(g.note||'')+'</td></tr></table><div style="margin-top:6px;font-size:10px;color:#555">시설ERP 자동 작성 · 출력 '+E(new Date(Date.now()+9*36e5).toISOString().slice(0,16).replace('T',' '))+'</div></div>'});
  rpPrOut(h+'</body></html>',RP.site+' 업무일지 '+RP.ymd)};
 if(!n)done();else imgs.forEach(id=>run('pdSigImg',{id:id},r=>{got[id]=r.url;if(--n===0)done()}))}
function rpPrOut(html,nm){try{const C=window.__CDP;if(C&&typeof C.preview==='function'){Promise.resolve(C.preview({title:nm,html:html})).then(function(){toast(E(nm)+' — 미리보기를 열었어요. [인쇄]나 [PDF 저장]을 눌러 주세요.',6000)});return}}catch(e){}facPrint(html,nm)}
function facPrint(html,name){try{if(window.FacAndroid&&FacAndroid.printHtml){FacAndroid.printHtml(html,name||'시설ERP');return}}catch(e){}
 const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);const d=f.contentWindow.document;d.open();d.write(html);d.close();setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){const w=window.open('','_blank');if(w){w.document.write(html);w.document.close();w.print()}}setTimeout(()=>f.remove(),60000)},400)}
try{if(typeof FV==='object'&&FV)FV.pc=['💻','PC에서 열기',()=>rpPc()]}catch(e){}
{const _hs=typeof hqSite==='function'?hqSite:null;if(_hs)hqSite=function(i){const r=_hs.apply(this,arguments);try{const s=HQ.sites[i],L=((s.sum||{}).pj||[]).slice(-40).reverse();const box=$('hq-box');if(box&&L.length)box.insertAdjacentHTML('beforeend','<div class="card" style="margin:8px 0;padding:10px"><b>📊 파트 업무일지 (최근 7일)</b>'+L.map(x=>'<div class="mt">'+E(String(x.d).slice(5))+' '+E(x.p)+' — <b style="color:'+({'수정중':'#DC2626','소장 결재':'#15803D','본사 보고':'#7C3AED','담당 확인':'#2563EB'}[x.st]||'#6B7280')+'">'+E(x.st)+'</b></div>').join('')+'</div>')}catch(e){}return r}}
function mgS(){var a=arguments,t=this;return __lz("meet",function(){return window["mgS"].apply(t,a)})}
function meetOpen(){var a=arguments,t=this;return __lz("meet",function(){return window["meetOpen"].apply(t,a)})}
function meetDraw(){var a=arguments,t=this;return __lz("meet",function(){return window["meetDraw"].apply(t,a)})}
function mgTitle(){var a=arguments,t=this;return __lz("meet",function(){return window["mgTitle"].apply(t,a)})}
function meetRec(){var a=arguments,t=this;return __lz("meet",function(){return window["meetRec"].apply(t,a)})}
function meetUpload(){var a=arguments,t=this;return __lz("meet",function(){return window["meetUpload"].apply(t,a)})}
function meetLive(){var a=arguments,t=this;return __lz("meet",function(){return window["meetLive"].apply(t,a)})}
function meetWrite(){var a=arguments,t=this;return __lz("meet",function(){return window["meetWrite"].apply(t,a)})}
function meetSend(){var a=arguments,t=this;return __lz("meet",function(){return window["meetSend"].apply(t,a)})}
function meetShow(){var a=arguments,t=this;return __lz("meet",function(){return window["meetShow"].apply(t,a)})}
function meetView(){var a=arguments,t=this;return __lz("meet",function(){return window["meetView"].apply(t,a)})}
function meetRead(){var a=arguments,t=this;return __lz("meet",function(){return window["meetRead"].apply(t,a)})}
function mgTask(){var a=arguments,t=this;return __lz("meet",function(){return window["mgTask"].apply(t,a)})}
function mgAdd(){var a=arguments,t=this;return __lz("meet",function(){return window["mgAdd"].apply(t,a)})}
function mgRead(){var a=arguments,t=this;return __lz("meet",function(){return window["mgRead"].apply(t,a)})}
function meetSave(){var a=arguments,t=this;return __lz("meet",function(){return window["meetSave"].apply(t,a)})}
function meetDo(){var a=arguments,t=this;return __lz("meet",function(){return window["meetDo"].apply(t,a)})}
function meetPrint(){var a=arguments,t=this;return __lz("meet",function(){return window["meetPrint"].apply(t,a)})}
try{if(typeof FV==='object'&&FV)FV.meet=['🎙','회의록',()=>meetOpen()]}catch(e){}
function refHtml(r){const f=r.ref||{},d=f.days||30;let h='<div class="it" style="margin-top:10px;background:#FFF7E6"><div class="tx"><b>🎁 친구 초대 — 친구가 구독하면 나도 친구도 '+d+'일씩 추가</b></div>';
 if((f.mine||[]).length)h+='<div class="mt">내 초대 코드: <b style="font-size:15px;letter-spacing:1px">'+f.mine.map(E).join(', ')+'</b> <button class="sm m" onclick="refShare(\''+EJ(f.mine[0])+'\')">공유</button><br>친구가 💎 구독 화면에서 이 코드를 넣고 구독하면, 친구의 첫 결제가 확인된 뒤(무료 체험 기간 뒤) 나와 친구 구독 만료가 각각 '+d+'일씩 뒤로 밀려요 (추가 결제 없음). 1년에 12명까지.</div>';
 else h+='<div class="mt">구독하면 내 초대 코드가 생겨요.</div>';
 if(f.bonus)h+='<div class="mt" style="margin-top:6px;color:#92400E"><b>🎁 무료 보너스 '+f.bonus+'일</b> — 지금 만료일에 들어 있어요 (결제한 기간과 따로 기록 · 환불·현금 전환 대상 아님)</div>';h+='<div class="mt" style="margin-top:6px">초대받았나요? 구독하기 전에 친구 코드를 넣으면 나도 '+d+'일 더 받아요'+(f.inCode?' (넣은 코드: <b>'+E(f.inCode)+'</b>)':'')+'</div><div class="row"><input id="ref-in" placeholder="R로 시작하는 8자" maxlength="8" style="text-transform:uppercase"><button class="sm" style="flex:0 0 70px" onclick="refSet()">넣기</button></div><div class="mt" style="font-size:12.5px">초대로 받은 일수는 무료 보너스라 환불·현금 전환이 안 돼요.</div></div>';return h}
function refSet(){const e=document.getElementById('ref-in'),c=e?e.value:'';run('payRefSet',{code:c},r=>{PAY=r;payDraw();toast(c?'✅ 초대 코드를 넣었어요':'초대 코드를 지웠어요')})}
function refShare(c){const t='시설ERP 같이 써요! 💎 구독 화면에서 초대 코드 '+c+' 를 넣어 주세요.';try{if(navigator.share){navigator.share({text:t});return}}catch(e){}try{navigator.clipboard.writeText(t);toast('복사했어요')}catch(e){uiCopy('복사',t)}}
{const _r=typeof run==='function'?run:null;if(_r)run=function(a,p,ok,fail){
 const rej=p&&((/^hr(Leave|Req|Ot)$/.test(a)&&p.act==='반려')||(a==='wpAct'&&p.op==='reject')),apv=p&&((/^hr(Leave|Req|Ot)$/.test(a)&&p.act==='승인'&&p.no)||(a==='wpAct'&&p.op==='approve'));
 const self=this,args=arguments;
 if(rej&&p.note==null&&typeof uiForm==='function'){uiForm({title:'반려할까요?',help:'반려 이유는 올린 사람에게 보여요.',ok:'반려',danger:true,fields:[{k:'t',label:'반려 이유',type:'textarea',required:true,reqMsg:'반려 이유를 적어 주세요',placeholder:'예: 날짜가 겹쳐요. 다른 날로 다시 올려 주세요'}]},v=>{p.note=v.t.trim();_r.apply(self,args)});return}
 else if(apv&&p.note==null&&typeof uiForm==='function'){uiForm({title:'승인할까요?',ok:'승인',fields:[{k:'t',label:'승인 의견',type:'textarea',placeholder:'비워 두어도 돼요'}]},v=>{p.note=(v.t||'').trim();_r.apply(self,args)});return}
 return _r.apply(this,arguments)}}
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


  var RK = [['#ent-n', -1], ['.lc-inapp', 0], ['#wx-c', 0.5], ['.lc-card,#ui3-save', 1], ['#ui-strip', 2], ['#fx-alert', 3], ['#fx-valert', 4], ['#ui3-rec', 5], ['#ui3-rech', 6], ['.ui3-fvh', 7], ['#fv-grid', 8], ['.ui2-more', 9], ['.ui2-sort', 10], ['#fv-tip', 11], ['#ask-box', 12], ['#ui3-me', 14], ['#ui3-jobs', 15], ['#ui-row', 16], ['#ui3-ob', 20], ['#who-card', 31], ['#saved-card,#saved-card-sk', 30], ['.sb-pub', 40], ['#ui3-book', 95]];
  function rank(el) { for (var i = 0; i < RK.length; i++) if (el.matches(RK[i][0])) return RK[i][1]; return 50; }
  function homeOrder(home) {
    var kids = [].slice.call(home.children); kids.forEach(function (k, i) { k.__o = i; });
    var want = kids.slice().sort(function (a, b) { return rank(a) - rank(b) || a.__o - b.__o; });
    for (var i = 0; i < want.length; i++) if (home.children[i] !== want[i]) home.insertBefore(want[i], home.children[i]);
  }
  var JOBS = [['시설·소방', '시설'], ['전기·기계', '시설'], ['소장', ''], ['경비', '경비'], ['미화', '미화'], ['사무·경리', '관리']];
  function lsG(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lsS(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function pcat(pn) { try { return (PCAT.find(function (x) { return x[0].test(pn); }) || [0, '시설'])[1]; } catch (e) { return '시설'; } }
  window.ui3JobMode = function (job) {
    var can = []; try { can = (FAV && FAV.ui && FAV.ui.can) || []; } catch (e) {} var c = (JOBS.filter(function (j) { return j[0] === job; })[0] || [])[1]; if (c == null) return '';
    if (!c) return can.indexOf('소장') >= 0 ? '소장' : '';
    var m = can.filter(function (x) { return /^담당:/.test(x) && x !== '담당:통합' && pcat(x.slice(3)) === c; })[0]; if (m) return m;
    var fb = c === '시설' ? ['담당:통합', '담당', '직원'] : c === '관리' ? ['관리실', '직원'] : ['직원'];
    return fb.filter(function (x) { return can.indexOf(x) >= 0; })[0] || '';
  };
  window.ui3Job = function (job, quiet) {
    var m = ui3JobMode(job); if (!m) { try { toast('이 화면은 책임자만 고를 수 있어요'); } catch (e) {} return; }
    lsS('sl:job', job); try { UIMODE = m; localStorage.setItem('uim', m); favDraw(); } catch (e) {}
    if (!quiet) { try { toast(job + ' 화면으로 바꿨어요'); } catch (e) {} var p = document.getElementById('ui3-jobs'); if (p) p.classList.add('ui3-off'); var r = document.getElementById('ui-row'); if (r) r.classList.add('ui3-off'); }
  };
  function meName() {
    var cur = 'my'; try { cur = uiCur(); } catch (e) {} var job = lsG('sl:job');
    if (job && ui3JobMode(job) === cur) return job + ' 화면';
    if (cur === 'my') return '내 즐겨찾기'; var u = null; try { u = uiDef(cur); } catch (e) {} return ((u && u.name) || cur) + ' 화면';
  }
  window.ui3Me = function () { var p = document.getElementById('ui3-jobs'), r = document.getElementById('ui-row'); if (!p) return; var o = p.classList.contains('ui3-off'); p.classList.toggle('ui3-off', !o); if (r) r.classList.toggle('ui3-off', !o); var b = document.querySelector('#ui3-me button'); if (b) { b.textContent = o ? '접기' : '바꾸기'; b.setAttribute('aria-expanded', o ? 'true' : 'false'); } };
  var TERM = [[/^필수 서류$/, '법정 서류'], [/^공식서류$/, '서식 채우기']];
  function terms(root) {
    root.querySelectorAll('#fv-grid .fv > span, #ui-strip .ui-st button > span, .ui3-step b').forEach(function (sp) { var w = document.createTreeWalker(sp, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) { var v = n.nodeValue.trim(); for (var i = 0; i < TERM.length; i++) if (TERM[i][0].test(v)) { n.nodeValue = n.nodeValue.replace(v, TERM[i][1]); break; } } });
  }
  function dupTiles(grid) {
    var seen = {}; [].slice.call(grid.querySelectorAll(':scope > .fv')).forEach(function (b) { var sp = b.querySelector('span'), k = (sp ? sp.textContent : b.textContent).replace(/\s+/g, '').replace(/\d+$/, ''); if (!k) return; var d = !!seen[k]; seen[k] = 1; b.classList.toggle('ui3-dup', d); });
  }

  function headRole() {
    var me = document.getElementById('me'); if (!me) return; var w = document.createTreeWalker(me, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { var v = n.nodeValue, t = v.replace(/(^|·\s*)(소유자|관리자)(?=\s*$|\s*·)/g, '$1책임자').replace(/책임자(\s*·\s*책임자)+/g, '책임자'); if (t !== v) n.nodeValue = t; }
  }
  function docTerms() {
    document.querySelectorAll('.ph-bx > b, #mbox > b').forEach(function (b) { var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (/^\s*필수 서류\s*$/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace('필수 서류', '법정 서류'); });
    document.querySelectorAll('#p-home label, #p-home button').forEach(function (el) { if (el.children.length) return; var v = el.textContent; if (v === '호실 검색') el.textContent = '호실 찾기'; else if (v === '검색' && el.tagName === 'BUTTON') el.textContent = '찾기'; });
  }

  function home() {
    var hm = document.getElementById('p-home'), grid = document.getElementById('fv-grid'); if (!hm || !grid || !hm.contains(grid)) return;
    dupTiles(grid); terms(hm);
    var LCM = false, DEMO = false; try { var me = window.__SL && __SL.me && __SL.me(); LCM = !!(me && me.lc); DEMO = !!(me && me.demo); } catch (e) {}
    if (!LCM && !DEMO && !document.getElementById('ui3-save') && !hm.querySelector('.lc-card')) { var sv = document.createElement('button'); sv.type = 'button'; sv.id = 'ui3-save'; sv.className = 'ui3-save'; sv.innerHTML = '<i aria-hidden="true"></i><span>내 구글 드라이브에 저장돼요 · 구글 계정은 설정에서</span><em aria-hidden="true">›</em>'; sv.onclick = function () { try { tab('set'); } catch (e) {} }; hm.insertBefore(sv, hm.firstChild); }
    if (typeof ajAddForm === 'function' && !document.getElementById('ui3-rec')) {
      var rb = document.createElement('button'); rb.type = 'button'; rb.id = 'ui3-rec'; rb.className = 'ui3-rec'; rb.innerHTML = '<span aria-hidden="true">+</span> 오늘 한 일 적기';
      rb.onclick = function () { var o = obGet(); if (!o.s9) { o.s9 = 1; obSet(o); var h = document.getElementById('ui3-rech'); if (h) h.remove(); setTimeout(onboard, 50); } try { ajAddForm(); } catch (e) {} };
      hm.appendChild(rb);
    }
    { var o = obGet(), hh = document.getElementById('ui3-rech'); if (!o.s9 && !o.hide && document.getElementById('ui3-rec') && !hh) { hh = document.createElement('div'); hh.id = 'ui3-rech'; hh.className = 'ui3-rech'; hh.textContent = '첫 기록을 남겨 볼까요? 한 줄이면 돼요'; hm.appendChild(hh); } else if (hh && o.s9) hh.remove(); }
    [].slice.call(hm.children).forEach(function (k) { if (k.tagName === 'DIV' && !k.id && k.firstElementChild && k.firstElementChild.tagName === 'B' && /^즐겨찾기/.test(k.firstElementChild.textContent.trim())) k.classList.add('ui3-fvh'); });
    { var mo2 = hm.querySelector('.ui2-more'), tip = document.getElementById('fv-tip'); if (tip) tip.classList.toggle('ui3-off', !(mo2 && /접기/.test(mo2.textContent))); }
    var row = document.getElementById('ui-row');
    if (row && row.children.length) {
      var me2 = document.getElementById('ui3-me'), jb = document.getElementById('ui3-jobs');
      if (!me2) { me2 = document.createElement('div'); me2.id = 'ui3-me'; me2.innerHTML = '<b></b><button type="button" class="ui3-tb" aria-expanded="false" onclick="ui3Me()">바꾸기</button>'; hm.appendChild(me2); row.classList.add('ui3-off'); }
      var nm = '내 화면: ' + meName(); if (me2.firstChild.textContent !== nm) me2.firstChild.textContent = nm;
      var opts = JOBS.filter(function (j) { return ui3JobMode(j[0]); }), cur = 'my'; try { cur = uiCur(); } catch (e) {}
      var job = lsG('sl:job'), jh = '<div class="mt">주로 하는 일을 고르면 그 일에 맞는 칸이 먼저 보여요</div>' + opts.map(function (j) { var on = ui3JobMode(j[0]) === cur && (!job || job === j[0] || ui3JobMode(job) !== cur); return '<button type="button" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '" onclick="ui3Job(\''+EJ(j[0])+'\')">' + j[0] + '</button>'; }).join('');
      if (!jb) { jb = document.createElement('div'); jb.id = 'ui3-jobs'; jb.className = 'ui3-off'; hm.appendChild(jb); }
      if (jb.dataset.h !== jh) { jb.innerHTML = jh; jb.dataset.h = jh; }
      if (job && !lsG('sl:jobset') && FAV && FAV.ui) { lsS('sl:jobset', '1'); if (ui3JobMode(job) && ui3JobMode(job) !== cur) setTimeout(function () { ui3Job(job, true); }, 0); }
    }
    homeOrder(hm);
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
    try { skel(document.body); fold(document.body); cwTidy(); dupTidy(document.body); orgTidy(); siteTidy(); onboard(); emptyTidy(); emptyAct(); healthFix(); headRole(); docTerms(); adminNav(); home(); hrTidy(); talkInfo(); tabName(); } catch (e) { try { window.__errNote && __errNote('ui3 · ' + e.message); } catch (x) {} }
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
  function card() {
    var p = document.getElementById('p-set'); if (!p || !p.offsetParent || document.getElementById('bk-full')) return;
    var base = [].slice.call(p.querySelectorAll('.it')).filter(function (x) { return /설정 백업·복원/.test(x.textContent || ''); })[0]; if (!base) return;
    var c = document.createElement('div'); c.id = 'bk-full'; c.className = 'it';
    var usbPick = !!window.showSaveFilePicker, bkNew=!!window.__CDP;
    if (bkNew) { c.innerHTML = '<div class="tx"><b>전체 백업 · 여러 곳에 보관</b> <span class="mt">설정 + 업무 기록 전부</span></div>' +
      '<div class="mt" style="margin:6px 0">업무일지·민원·결재·근무·명함·자료 목록까지 한 파일로 받아요. 구글 드라이브 사본은 설정의 <b>자동 백업</b>이 하루 여러 번 넣어요. 받은 파일은 USB·외장하드에도 두세요.</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
      '<button onclick="bkFull(\'usb\')">' + (usbPick ? 'USB·PC 폴더에' : 'USB·폰·PC에 받기') + '</button>' +
      '<button class="m" onclick="var f=document.getElementById(\'cfg-f\');if(f)f.click()">파일에서 복원</button></div>';
      base.parentNode.insertBefore(c, base.nextSibling); return; }
    c.innerHTML = '<div class="tx"><b>전체 백업 · 여러 곳에 보관</b> <span class="mt">설정 + 업무 기록 전부</span></div>' +
      '<div class="mt" style="margin:6px 0">업무일지·민원·결재·근무·명함·자료 목록까지 한 파일로 저장해요. 사진·첨부파일은 구글 드라이브에 그대로 있어요.</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
      '<button onclick="bkFull(\'drive\')">구글 드라이브에</button>' +
      '<button class="m" onclick="bkFull(\'usb\')">' + (usbPick ? 'USB·PC 폴더에' : 'USB·폰·PC에 받기') + '</button>' +
      '<button class="m" onclick="bkFull(\'mail\')">내 메일로 보내기' + (typeof betaOn === 'function' && betaOn() ? '' : ' · 구독') + '</button>' +
      '<button class="m" onclick="var f=document.getElementById(\'cfg-f\');if(f)f.click()">파일에서 복원</button></div>' +
      '<label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:14px"><input type="checkbox" id="bk-auto" style="width:auto;min-height:0" onchange="bkAuto(this.checked)"> 자동 백업에 업무 기록도 포함 ' + (typeof betaOn === 'function' && betaOn() ? betaTag() : '<span class="mt">구독</span>') + '</label>' +
      '<div class="mt" style="margin-top:8px;line-height:1.5">• USB: PC는 저장할 곳에서 USB를 고르면 바로 들어가요. 폰은 [다운로드]에 저장되니 USB(OTG)나 외장 메모리로 옮기세요.<br>• 복원: 위 목록의 [살펴보기·복원]이나 [파일에서 복원] → 어떤 탭을 되살릴지 고르고 \'복원\'을 입력해요. 복원 전 지금 상태를 자동 백업해요.<br>• 여러 곳에: 드라이브(자동 주기) + USB + 메일로 나눠 두면 한 곳이 날아가도 안전해요.</div>';
    base.parentNode.insertBefore(c, base.nextSibling);
    (typeof run === 'function' ? run : ajRun)('cfgFull', { op: 'get' }, function (r) { var b = document.getElementById('bk-auto'); if (b) b.checked = !!r.auto; });
  }
  window.bkAuto = function (on) { var bx = document.getElementById('bk-auto'); if (bx) bx.checked = false; (typeof run === 'function' ? run : ajRun)('cfgFull', { op: 'auto', on: on ? 1 : 0 }, function (r) { if (bx) bx.checked = !!r.auto; toast(r.auto ? '자동 백업(' + r.every + ')에 업무 기록도 넣어요' : '자동 백업은 설정만 해요'); }, function (e) { var b = document.getElementById('bk-auto'); if (b) b.checked = false; }); };
  window.bkFull = function (where) {
    var R = typeof run === 'function' ? run : ajRun;
    if (where === 'drive') { toast('드라이브에 저장 중…', 30000); R('cfgFull', { op: 'drive' }, function (r) { toast('저장했어요 · ' + r.tabs + '개 탭 · ' + r.rows.toLocaleString() + '줄 · ' + r.kb + 'KB'); try { setLoad(); } catch (e) {} }); return; }
    if (where === 'mail') { toast('메일 보내는 중…', 30000); R('cfgFull', { op: 'mail' }, function (r) { toast(r.to + ' 로 보냈어요 (' + r.kb + 'KB)'); }); return; }
    toast('백업 파일 만드는 중…', 30000);
    R('cfgFull', { op: 'down' }, function (r) {
      var blob = new Blob([r.text], { type: 'application/json' });
      var plain = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = r.name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000); toast('받았어요 · ' + r.name); };
      try {
        if (window.FacAndroid && FacAndroid.saveFile) { var ok = FacAndroid.saveFile(r.name, 'application/json', btoa(unescape(encodeURIComponent(r.text)))); if (ok) { toast('다운로드/시설ERP 폴더에 저장했어요. USB로 옮겨 주세요'); return; } }
        if (window.showSaveFilePicker) {
          window.showSaveFilePicker({ suggestedName: r.name, types: [{ description: '시설ERP 백업', accept: { 'application/json': ['.json'] } }] })
            .then(function (h) { return h.createWritable().then(function (w) { return w.write(blob).then(function () { return w.close(); }); }); })
            .then(function () { toast('저장했어요 · ' + r.kb + 'KB'); }).catch(function (e) { if (e && e.name === 'AbortError') return; plain(); });
          return;
        }
      } catch (e) {}
      plain();
    });
  };
  function qcard() {
    var p = document.getElementById('p-set'); if (!p || !p.offsetParent || document.getElementById('q-card')) return;
    var c = document.createElement('div'); c.id = 'q-card'; c.className = 'it'; c.innerHTML = '<div class="tx"><b>저장공간</b> <span class="mt">현장을 만든 구글 계정의 드라이브</span></div><div class="mt">불러오는 중…</div>';
    p.insertBefore(c, p.firstChild);
    (typeof run === 'function' ? run : ajRun)('datQuota', {}, function (q) {
      var gb = function (b) { return (b / 1073741824).toFixed(b < 10737418240 ? 1 : 0) + 'GB'; };
      var pct = q.pct == null ? null : q.pct, col = pct == null ? '#0F766E' : pct >= 95 ? '#B91C1C' : pct >= 80 ? '#B45309' : '#0F766E';
      c.innerHTML = '<div class="tx"><b>저장공간</b> <span class="mt">' + (q.acct ? E(q.acct) + ' 계정의 구글 드라이브' : '현장을 만든 구글 계정의 드라이브') + '</span></div>' +
        (q.limit ? '<div style="display:flex;justify-content:space-between;font-size:12.5px;margin:8px 0 4px"><b style="color:' + col + '">' + gb(q.used) + ' / ' + gb(q.limit) + '</b><span class="mt">' + pct + '%</span></div><div style="height:8px;border-radius:4px;background:var(--ln);overflow:hidden"><i style="display:block;height:100%;width:' + Math.min(100, pct) + '%;background:' + col + '"></i></div>' : '<div class="mt" style="margin-top:6px">용량 정보를 못 읽었어요</div>') +
        (window.storeMode && storeMode() && storeMode().mode === '각자' ? '<div class="mt nofold" style="margin-top:8px;color:#0F766E;font-weight:700">지금: 사진은 찍은 사람 드라이브에, 현장 공유 사본은 \'시설ERP 기록\'(현장에서 빠지면 14일 뒤 앱을 열 때 삭제), 내가 쓴 기록은 \'시설ERP 내 기록\'에 매일 · 연락처는 가림 (마지막: ' + ((window.copyLast && copyLast()) || '아직') + ')</div><button class="sm m" style="margin-top:6px" onclick="copyNow()">지금 내 사본 저장</button>' : '<div class="mt nofold" style="margin-top:8px;color:#B45309;font-weight:700">지금: 사진·기록 모두 이 결제자(메인) 계정 드라이브 하나에만 있어요 — 구독이 끝나거나 이 계정이 사라지면 모두가 기록을 잃을 수 있어요. 전체 백업을 여러 곳에 두세요.</div>') + '<div class="mt" style="margin-top:8px;line-height:1.5">글 기록은 이 계정 드라이브에 저장돼요. 지메일·구글 포토와 같이 쓰는 공간이에요. 사진은 줄여서 올려 15GB면 약 4~5만 장. 80%가 넘으면 책임자에게 알려 드려요. 모자라면 구글 원으로 늘리거나, 현장 전용 계정으로 옮기세요.</div>';
    });
  }
  setInterval(function () { try { qcard(); card(); } catch (e) {} }, 1200);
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
var SAVED = null;
function savedFmt(min) { var h = Math.floor(min / 60), m = min % 60; return h ? h + '시간' + (m >= 10 ? ' ' + m + '분' : '') : m + '분'; }
function savedOpen() {
  var r = SAVED; if (!r) return;
  var h = '<div class="j2-top"><b>이번 달 앱이 아낀 시간</b></div><div class="mt" style="margin:-2px 0 12px">' + E(r.ym.replace('-', '년 ')) + '월 · 어림값</div>' +
    '<div style="border:1px solid var(--ln);border-radius:16px;padding:16px;background:var(--card);text-align:center"><div style="font-size:30px;font-weight:700;color:#0F766E">' + savedFmt(r.min) + '</div><div class="mt">만큼의 일을 앱이 대신했어요</div></div>' +
    (r.items.length ? r.items.map(function (x) { return '<div style="display:flex;gap:10px;padding:11px 2px;border-bottom:1px solid var(--ln)"><div style="flex:1"><b style="font-size:14px;color:var(--tx)">' + E(x.k) + '</b><div class="mt">' + E(x.note) + '</div></div><div style="text-align:right"><b style="color:var(--tx)">' + x.n + '건</b><div class="mt">' + savedFmt(x.min) + '</div></div></div>'; }).join('') : '<div class="mt" style="padding:16px 2px">아직 이번 달 기록이 없어요. 대화방에 한 일을 올리거나 민원을 접수하면 여기 쌓여요.</div>') +
    (r.more ? '<div style="margin-top:14px;border-radius:16px;padding:14px;background:rgba(15,118,110,.07);border:1px solid rgba(15,118,110,.25)"><b style="color:#0F766E">구독하면 약 ' + savedFmt(r.more) + ' 더</b><div class="mt" style="margin-top:2px">' + E(r.moreNote) + '</div><button style="width:100%;margin-top:10px" onclick="payOpen()">구독 안내 보기</button></div>' : '') +
    '<div class="mt" style="text-align:center;margin-top:12px">건당 시간은 손으로 할 때 걸리는 평균으로 어림한 값이에요</div>';
  (typeof phSheet === 'function' ? phSheet : mOpen)(h);
}
(function () {
  var CK = 'saved:' + __LS.slice(-12);
  try { SAVED = JSON.parse(localStorage.getItem(CK) || 'null'); } catch (e) {}
  function load() { (typeof ajRun === 'function' ? ajRun : run)('datSaved', {}, function (r) { SAVED = r; try { localStorage.setItem(CK, JSON.stringify(r)); } catch (e) {} draw(true); }); }
  function draw(force) {
    var home = document.getElementById('p-home'); if (!home || !SAVED || SAVED.min < 1) return;
    var c = document.getElementById('saved-card');
    var h = '<div style="display:flex;align-items:center;gap:12px"><div style="flex:0 0 40px;height:40px;border-radius:12px;background:rgba(15,118,110,.1);color:#0F766E;display:flex;align-items:center;justify-content:center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2"/></svg></div><div style="flex:1"><div style="font-size:12.5px;color:var(--mu,#6B7280)">이번 달 앱이 아낀 시간</div><b style="font-size:17px;color:var(--tx)">' + savedFmt(SAVED.min) + '</b></div><span style="color:var(--mu,#9CA3AF);font-size:17px">›</span></div>';
    if (c) { if (force || c.dataset.h !== h) { c.innerHTML = h; c.dataset.h = h; } return; }
    c = document.createElement('div'); c.id = 'saved-card'; c.className = 'it'; c.style.cursor = 'pointer'; c.innerHTML = h; c.dataset.h = h; c.onclick = savedOpen;
    var a = document.getElementById('ui-strip'); home.insertBefore(c, a || home.firstChild);
  }
  window.savedLine = function () { return SAVED && SAVED.min > 0 ? '<div style="margin:10px 0 0;padding:10px 12px;border-radius:12px;background:rgba(15,118,110,.07);font-size:14px;color:var(--tx)" onclick="savedOpen()">이번 달 앱이 <b>' + savedFmt(SAVED.min) + '</b> 아꼈어요' + (SAVED.more ? ' · 구독하면 약 ' + savedFmt(SAVED.more) + ' 더' : '') + '</div>' : ''; };
  setInterval(function () { try { draw(false); } catch (e) {} }, 1500);
  setTimeout(load, 2500); setInterval(load, 30 * 60 * 1000);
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

var FXD = { list: null, cur: null, f: '남은', img: {}, parsed: null, draft: null };
function fxRun(a, p, ok) { (typeof ajRun === 'function' ? ajRun : run)(a, p, ok); }
function fxSheet(h) { (typeof phSheet === 'function' ? phSheet : mOpen)(h); }
function fxE(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function fxToday() { var d = new Date(Date.now() + 9 * 36e5); return d.toISOString().slice(0, 10); }
function fxAdd(base, n) { if (!/^\d{4}-\d{2}-\d{2}$/.test(base || '')) return ''; var d = new Date(base + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function fxIc(d, sz) { return '<svg width="' + (sz || 20) + '" height="' + (sz || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
var FX_IC = { list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01', file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8', send: 'M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z', pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z', plus: 'M12 5v14M5 12h14', cam: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', alert: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01', up: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12', link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7' };
function fxCss() {
  if (document.getElementById('fx-css')) return; var s = document.createElement('style'); s.id = 'fx-css';
  s.textContent = '.fx-h{font-size:17px;font-weight:700;color:var(--tx);margin:2px 0 4px}.fx-s{font-size:14px;color:var(--mu,#6B7280);line-height:1.5}' +
    '.fx-cta{width:100%;min-height:48px!important;border-radius:12px!important;background:#0F766E!important;color:#fff!important;border:0!important;font-weight:700!important;font-size:15px!important;margin-top:14px}' +
    '.fx-sec{width:100%;min-height:44px!important;border-radius:12px!important;background:var(--card)!important;color:var(--tx)!important;border:1px solid var(--ln)!important;font-weight:600!important;box-shadow:none!important;display:flex!important;align-items:center;gap:10px;justify-content:flex-start!important;padding:0 14px!important;margin-top:8px}' +
    '.fx-sec svg{color:#0F766E;flex:none}.fx-link{background:none!important;border:0!important;color:var(--mu,#6B7280)!important;text-decoration:underline;min-height:44px!important;font-size:12.5px!important;box-shadow:none!important;padding:0 6px!important}' +
    '.fx-rec{display:flex;gap:12px;align-items:center;padding:14px;border:1px solid var(--ln);border-radius:16px;background:var(--card);margin-top:8px;cursor:pointer;min-height:44px}' +
    '.fx-rec b{font-size:15px;color:var(--tx)}.fx-num{flex:0 0 46px;text-align:center}.fx-num b{display:block;font-size:17px;color:#0F766E}.fx-num span{font-size:12.5px;color:var(--mu,#6B7280)}' +
    '.fx-d{display:inline-block;font-size:12.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(15,118,110,.1);color:#0F766E;margin-left:4px}.fx-d.w{background:rgba(217,119,6,.14);color:#B45309}.fx-d.x{background:rgba(220,38,38,.12);color:#B91C1C}' +
    '.fx-st{display:inline-block;font-size:12.5px;font-weight:700;padding:3px 9px;border-radius:999px;white-space:nowrap}.fx-st.s0{background:rgba(71,85,105,.12);color:#334155}.fx-st.s1{background:rgba(217,119,6,.14);color:#B45309}.fx-st.s2{background:rgba(22,163,74,.12);color:#15803D}.fx-st.s3{background:rgba(100,116,139,.15);color:var(--mu,#475569)}' +
    '.fx-it{display:flex;gap:10px;align-items:flex-start;padding:12px 2px;border-top:1px solid var(--ln);cursor:pointer;min-height:44px}.fx-it:first-child{border-top:0}.fx-no{flex:0 0 26px;height:26px;border-radius:8px;background:var(--bg);color:var(--mu,#6B7280);font-size:12.5px;font-weight:700;display:flex;align-items:center;justify-content:center}' +
    '.fx-it .tx{flex:1;min-width:0}.fx-it .lc{font-size:12.5px;font-weight:700;color:var(--mu,#6B7280)}.fx-it .t{font-size:14px;color:var(--tx);line-height:1.45;word-break:keep-all}.fx-it .sd{font-size:12.5px;color:var(--mu,#6B7280);margin-top:2px}' +
    '.fx-row{display:flex;gap:6px;margin:12px 0 4px}.fx-row div{flex:1;border-radius:12px;background:var(--bg);padding:10px 4px;text-align:center}.fx-row b{display:block;font-size:17px;color:var(--tx)}.fx-row span{font-size:12.5px;color:var(--mu,#6B7280)}' +
    '.fx-ch{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 2px}.fx-ch button{min-height:36px!important;padding:0 12px!important;border-radius:999px!important;border:1px solid var(--ln)!important;background:var(--card)!important;color:var(--tx)!important;font-weight:600!important;font-size:12.5px!important;box-shadow:none!important}.fx-ch button.on{background:#0F766E!important;border-color:#0F766E!important;color:#fff!important}' +
    '.fx-l{display:block;font-size:12.5px;font-weight:600;color:var(--mu,#6B7280);margin:12px 0 4px}.fx-in{width:100%;box-sizing:border-box;min-height:44px;padding:10px 12px;font-size:15px;border:1px solid var(--ln);border-radius:12px;background:var(--card);color:var(--tx)}textarea.fx-in{min-height:88px;line-height:1.5}' +
    '.fx-note{font-size:12.5px;color:var(--mu,#6B7280);line-height:1.5;margin-top:6px}.fx-warn{border-radius:12px;padding:12px 14px;background:rgba(217,119,6,.09);border:1px solid rgba(217,119,6,.3);font-size:12.5px;color:var(--tx);line-height:1.55;margin:10px 0}' +
    '.fx-ph{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.fx-ph img,.fx-ph .ph0{width:72px;height:72px;border-radius:12px;object-fit:cover;background:var(--bg);border:1px solid var(--ln)}.fx-ph button{width:72px;height:72px;min-height:72px!important;border-radius:12px!important;border:1px dashed var(--ln)!important;background:var(--card)!important;color:#0F766E!important;box-shadow:none!important;display:flex!important;align-items:center;justify-content:center;padding:0!important}' +
    '.fx-tb{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:6px}.fx-tb th,.fx-tb td{border:1px solid var(--ln);padding:6px;text-align:left;vertical-align:top;color:var(--tx)}.fx-tb th{background:var(--bg);font-weight:700;font-size:12.5px}' +
    '.fx-doc h4{font-size:15px;margin:18px 0 4px;color:var(--tx)}.fx-kv{display:grid;grid-template-columns:110px 1fr;gap:4px 10px;font-size:14px;margin-top:6px}.fx-kv span{color:var(--mu,#6B7280)}.fx-kv b{font-weight:600;color:var(--tx)}' +
    '.fx-pv{border:1px solid var(--ln);border-radius:12px;padding:10px;margin-top:8px}.fx-pv input{margin-top:4px}.fx-pv label{display:flex;gap:8px;align-items:center;font-size:12.5px;font-weight:700;color:var(--tx);min-height:32px}' +
    '#fx-alert{display:flex;gap:12px;align-items:center;cursor:pointer;border-radius:16px;padding:12px 14px;margin:0 0 10px;background:rgba(217,119,6,.09);border:1px solid rgba(217,119,6,.3);color:var(--tx)}#fx-alert.x{background:rgba(220,38,38,.08);border-color:rgba(220,38,38,.3)}#fx-alert svg{color:#B45309;flex:none}#fx-alert.x svg{color:#B91C1C}#fx-alert b{font-size:14px}#fx-alert div div{font-size:12.5px;color:var(--mu,#6B7280)}';
  document.head.appendChild(s);
}
function fxDday(left) { if (left == null || left === '') return ''; var n = +left; return '<span class="fx-d' + (n < 0 ? ' x' : n <= 7 ? ' w' : '') + '">' + (n < 0 ? (-n) + '일 지남' : n === 0 ? '오늘까지' : 'D-' + n) + '</span>'; }
function fxStc(st) { return 'fx-st s' + Math.max(0, ['미조치', '조치 중', '조치 완료', '오지적'].indexOf(st || '미조치')); }
var FX_CATS = ['소방', '전기', '기계설비', '승강기', '가스', '저수조·수질', '건축물 안전', '기타'];
function fxCatOf(r) { return FX_CATS.indexOf(r && r.cat) >= 0 ? r.cat : '소방'; }
function fxKind(r) { var c = fxCatOf(r); return (c === '소방' ? (r.kind ? '소방 ' + r.kind + '점검' : '소방 자체점검') : c + ' 점검') + (r.date ? ' · ' + r.date : ''); }
function fxCatSet(c) { FXD.cat = c; fxHome(); }
function fxCatPick(b) { fxChip(b); var k = document.getElementById('fx-kindw'); if (k) k.style.display = b.getAttribute('data-c') === '소방' ? '' : 'none'; }

function findOpen() { fxCss(); fxRun('datFind', {}, function (r) { FXD.list = r; if (r && r.beta) window.__BETA = true; fxHome(); }); }
function fxHome() {
  var r = FXD.list || { recs: [] }, h = '<div class="fx-h">점검 지적사항</div><div class="fx-s">소방·전기·승강기 같은 점검에서 받은 지적을 조치 완료까지 챙겨요.</div>';
  h += '<button class="fx-cta" onclick="fxNew()">점검 결과 넣기</button>';
  var cnt = {}; r.recs.forEach(function (x) { var c = fxCatOf(x); cnt[c] = (cnt[c] || 0) + (+x.remain || 0); });
  var used = FX_CATS.filter(function (c) { return r.recs.some(function (x) { return fxCatOf(x) === c; }); }), cur = used.indexOf(FXD.cat) >= 0 ? FXD.cat : '';
  if (used.length > 1) h += '<div class="fx-ch" id="fx-catf" aria-label="분야"><button type="button" class="' + (cur ? '' : 'on') + '" onclick="fxCatSet(\'\')">전체</button>' + used.map(function (c, i) { return '<button type="button" class="' + (cur === c ? 'on' : '') + '" onclick="fxCatSet(FX_CATS[' + FX_CATS.indexOf(c) + '])">' + c + (cnt[c] ? ' ' + cnt[c] : '') + '</button>'; }).join('') + '</div>';
  r = { recs: r.recs.filter(function (x) { return !cur || fxCatOf(x) === cur; }) };
  if (!r.recs.length) h += (typeof ui3Empty === 'function' ? ui3Empty('check', '아직 넣은 점검 결과가 없어요', '점검업체가 준 결과를 붙여 넣거나 엑셀 파일을 올려 주세요') : '<div class="empty">아직 넣은 점검 결과가 없어요</div>');
  else h += r.recs.map(function (x) {
    return '<div class="fx-rec" onclick="fxRec(\''+EJ(x.id) + '\')"><div class="fx-num"><b>' + x.remain + '</b><span>남음</span></div><div style="flex:1;min-width:0"><b>' + fxE(fxKind(x)) + '</b>' + (x.remain ? fxDday(x.left) : '') +
      '<div class="fx-s">' + fxE([x.company, '지적 ' + x.n + '건', x.wrong ? '오지적 ' + x.wrong : '', x.done ? '완료 ' + x.done : ''].filter(Boolean).join(' · ')) + '</div></div><span class="fx-s">›</span></div>';
  }).join('');
  fxSheet(h);
}
function fxNew(edit) {
  fxCss(); var R = edit && FXD.cur ? FXD.cur.rec : (FXD.draft || {}), add = !!(edit && FXD.cur);
  var v = function (k) { return fxE(R[k] || ''); };
  var h = '<div class="fx-h">' + (add ? '점검 기록 고치기' : '점검 결과 넣기') + '</div><div class="fx-s">' + (add ? '기록 정보를 고치거나 지적을 더 넣어요.' : '점검 정보와 지적 내용을 넣어 주세요. 모르는 칸은 비워도 돼요.') + '</div>' +
    '<span class="fx-l">점검 분야</span><div class="fx-ch" id="fx-cat">' + FX_CATS.map(function (c) { return '<button type="button" data-c="' + c + '" class="' + (fxCatOf(R) === c ? 'on' : '') + '" onclick="fxCatPick(this)">' + c + '</button>'; }).join('') + '</div>' +
    '<div id="fx-kindw"' + (fxCatOf(R) === '소방' ? '' : ' style="display:none"') + '><span class="fx-l">점검 종류</span><div class="fx-ch" id="fx-kind">' + ['작동', '종합'].map(function (k) { return '<button type="button" class="' + (R.kind === k ? 'on' : '') + '" onclick="fxChip(this)">' + k + '점검</button>'; }).join('') + '</div></div>' +
    '<label class="fx-l" for="fx-date">점검일</label><input class="fx-in" id="fx-date" type="date" value="' + v('date') + '">' +
    '<label class="fx-l" for="fx-co">점검업체</label><input class="fx-in" id="fx-co" value="' + v('company') + '" placeholder="예: 가나소방">' +
    '<label class="fx-l" for="fx-sub">보고서 제출일</label><input class="fx-in" id="fx-sub" type="date" value="' + v('submitted') + '">' +
    '<label class="fx-l" for="fx-rc">접수번호</label><input class="fx-in" id="fx-rc" value="' + v('receipt') + '">' +
    '<label class="fx-l" for="fx-due">이행 기한</label><input class="fx-in" id="fx-due" type="date" value="' + v('due') + '">' +
    '<div class="fx-ch"><button type="button" onclick="fxPre(10)">제출일 +10일 (참고)</button><button type="button" onclick="fxPre(20)">제출일 +20일 (참고)</button></div>' +
    '<div class="fx-note">이행 기한은 점검 분야·종류와 지적 내용에 따라 달라요. 정확한 기한은 관할 기관에 꼭 확인해 주세요.</div>' +
    '<span class="fx-l">지적 내용 ' + (add ? '더 넣기' : '') + '</span><div class="fx-ch" id="fx-how"><button type="button" class="on" onclick="fxHow(this,0)">붙여 넣기</button><button type="button" onclick="fxHow(this,1)">엑셀 파일</button><button type="button" onclick="fxHow(this,2)">한 건씩 직접</button></div>' +
    '<div id="fx-how0"><textarea class="fx-in" id="fx-txt" style="min-height:130px" placeholder="한 줄에 한 건씩 붙여 넣어 주세요&#10;예: 1. B1 기계실 - 소화펌프 압력스위치 작동 불량 (NFTC 102)"></textarea><div class="fx-note">점검업체 보고서의 지적 목록을 복사해 그대로 붙여 넣으면 위치·지적 내용·관련 기준으로 나눠요.</div></div>' +
    '<div id="fx-how1" style="display:none"><button type="button" class="fx-sec" onclick="document.getElementById(\'fx-xl\').click()">' + fxIc(FX_IC.up) + '<span id="fx-xln">결과 엑셀(xlsx) 고르기</span></button><input type="file" id="fx-xl" accept=".xlsx,.xls" style="display:none" onchange="fxXl(this)"><div class="fx-note">표 머리에 ‘위치’·‘지적 내용(불량 내용)’ 칸이 있으면 읽어요. 한글·PDF는 내용을 복사해 붙여 넣어 주세요.</div></div>' +
    '<div id="fx-how2" style="display:none"><div class="fx-note">저장한 뒤 기록 화면에서 ‘지적 한 건 추가’로 넣어요.</div></div>' +
    '<button class="fx-cta" onclick="fxNext(' + (add ? 1 : 0) + ')">다음</button>' + (add ? '' : '<div style="text-align:center"><button class="fx-link" onclick="fxBack()">목록으로</button></div>');
  fxSheet(h); FXD.xl = null;
}
function fxChip(b) { var p = b.parentNode; p.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); }
function fxHow(b, i) { fxChip(b); [0, 1, 2].forEach(function (k) { var e = document.getElementById('fx-how' + k); if (e) e.style.display = k === i ? '' : 'none'; }); FXD.how = i; }
function fxPre(n) { var s = (document.getElementById('fx-sub') || {}).value || (document.getElementById('fx-date') || {}).value || ''; if (!s) { toast('보고서 제출일(또는 점검일)을 먼저 넣어 주세요'); return; } document.getElementById('fx-due').value = fxAdd(s, n); toast('참고용으로 ' + n + '일 뒤를 넣었어요. 관할 소방서 기한과 맞는지 확인해 주세요', 4500); }
function fxXl(inp) { var f = inp.files && inp.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { FXD.xl = { name: f.name, b64: String(rd.result).split(',')[1] }; var n = document.getElementById('fx-xln'); if (n) n.textContent = f.name; }; rd.readAsDataURL(f); }
function fxForm() {
  var g = function (id) { return ((document.getElementById(id) || {}).value || '').trim(); }, k = document.querySelector('#fx-kind button.on'), c = document.querySelector('#fx-cat button.on');
  var cat = c ? c.getAttribute('data-c') : '소방';
  return { id: FXD.cur && FXD.editing ? FXD.cur.rec.id : '', cat: cat, kind: k && cat === '소방' ? k.textContent.replace('점검', '') : '', date: g('fx-date'), company: g('fx-co'), submitted: g('fx-sub'), receipt: g('fx-rc'), due: g('fx-due') };
}
function fxNext(add) {
  FXD.editing = !!add; var R = fxForm(), how = FXD.how || 0, txt = ((document.getElementById('fx-txt') || {}).value || '').trim();
  FXD.draft = R;
  var go = function (rows) { fxRun('datFindSave', { rec: R, rows: rows || [] }, function (r) { FXD.cur = r; FXD.draft = null; FXD.list = null; toast(rows && rows.length ? '지적 ' + rows.length + '건을 넣었어요' : '저장했어요'); fxRecDraw(); }); };
  if (how === 1 && FXD.xl) return fxRun('datFindParse', { b64: FXD.xl.b64, name: FXD.xl.name }, function (r) { fxPreview(R, r); });
  if (how === 1) { toast('엑셀 파일을 골라 주세요'); return; }
  if (how === 0 && txt) return fxRun('datFindParse', { text: txt }, function (r) { fxPreview(R, r); });
  if (!add && !R.date && !R.company) { toast('점검일이나 점검업체를 넣어 주세요'); return; }
  go([]);
}
function fxPreview(R, r) {
  var m = r.meta || {}; ['kind', 'date', 'company', 'submitted', 'receipt'].forEach(function (k) { if (!R[k] && m[k]) R[k] = m[k]; });
  FXD.parsed = { R: R, rows: r.rows };
  var h = '<div class="fx-h">읽은 내용 확인</div><div class="fx-s">지적 ' + r.rows.length + '건을 읽었어요. 틀린 곳은 고치고, 넣지 않을 건은 체크를 빼 주세요.</div>' +
    (m.kind || m.date || m.company ? '<div class="fx-kv" style="margin-top:10px">' + [['점검 종류', R.kind ? R.kind + '점검' : ''], ['점검일', R.date], ['점검업체', R.company], ['접수번호', R.receipt]].filter(function (x) { return x[1]; }).map(function (x) { return '<span>' + x[0] + '</span><b>' + fxE(x[1]) + '</b>'; }).join('') + '</div>' : '') +
    r.rows.map(function (x, i) {
      return '<div class="fx-pv"><span class="fx-pvh" style="display:flex;gap:8px;align-items:center;font-size:13px;font-weight:700;min-height:32px"><input type="checkbox" id="fxp-k' + i + '" checked style="width:20px;height:20px" aria-label="' + (i + 1) + '번 넣기"> ' + (i + 1) + '번</span>' +
        '<input class="fx-in" id="fxp-l' + i + '" value="' + fxE(x.loc) + '" placeholder="위치" aria-label="위치">' +
        '<textarea class="fx-in" id="fxp-t' + i + '" style="min-height:60px;margin-top:4px" aria-label="지적 내용">' + fxE(x.text) + '</textarea>' +
        '<input class="fx-in" id="fxp-s' + i + '" value="' + fxE(x.std) + '" placeholder="관련 기준 (NFPC·NFTC 조항)" aria-label="관련 기준"></div>';
    }).join('') + '<button class="fx-cta" onclick="fxSaveParsed()">' + r.rows.length + '건 저장</button><div style="text-align:center"><button class="fx-link" onclick="fxNew(' + (FXD.editing ? 1 : 0) + ')">다시 넣기</button></div>';
  fxSheet(h);
}
function fxSaveParsed() {
  var P = FXD.parsed; if (!P) return; var rows = [];
  P.rows.forEach(function (x, i) { var k = document.getElementById('fxp-k' + i); if (k && !k.checked) return; var g = function (p) { return ((document.getElementById('fxp-' + p + i) || {}).value || '').trim(); }; if (g('t')) rows.push({ loc: g('l'), text: g('t'), std: g('s'), no: x.no || '' }); });
  if (!rows.length) { toast('넣을 지적을 하나 이상 남겨 주세요'); return; }
  fxRun('datFindSave', { rec: P.R, rows: rows }, function (r) { FXD.cur = r; FXD.parsed = null; FXD.draft = null; FXD.list = null; toast('지적 ' + rows.length + '건을 넣었어요'); fxRecDraw(); });
}
function fxBack() { if (FXD.list) fxHome(); else findOpen(); }
function fxRec(id) { fxCss(); fxRun('datFindRec', { id: id }, function (r) { FXD.cur = r; FXD.f = '남은'; fxRecDraw(); }); }
function fxDelFold(m) { var L = String(m || '').split(' / ').filter(function (x) { return x.indexOf('[지적 지움') === 0; }); if (!L.length) return '';
  return '<details class="fx-del" style="margin-top:8px"><summary class="fx-s" style="cursor:pointer">지운 기록 ' + L.length + '건</summary>' + L.map(function (x) { return '<div class="fx-s" style="margin:4px 0 0 10px">' + fxE(x.replace('[지적 지움 ', '').replace(']', ' ·')) + '</div>'; }).join('') + '</details>'; }
function fxRecDraw() {
  var D = FXD.cur; if (!D) return; var R = D.rec, I = D.items || [];
  var F = { '남은': function (x) { return x.st !== '조치 완료' && x.st !== '오지적'; }, '전체': function () { return true; }, '완료': function (x) { return x.st === '조치 완료'; }, '오지적': function (x) { return x.st === '오지적'; } };
  var L = I.filter(F[FXD.f] || F['전체']);
  var h = '<div class="fx-h">' + fxE(fxKind(R)) + '</div><div class="fx-s">' + fxE([R.company, R.receipt ? '접수 ' + R.receipt : '', R.submitted ? '제출 ' + R.submitted : ''].filter(Boolean).join(' · ') || '점검 정보를 넣으면 서식 내용이 더 채워져요') + '</div>';
  if (R.due) h += '<div class="fx-s" style="margin-top:6px">이행 기한 <b style="color:var(--tx)">' + fxE(R.due) + '</b>' + (R.remain ? fxDday(R.left) : ' <span class="fx-d">모두 끝남</span>') + '</div>';
  else h += '<div class="fx-s" style="margin-top:6px">이행 기한을 넣으면 남은 날짜를 알려 드려요 · <a href="#" onclick="fxEdit();return false">넣기</a></div>';
  h += '<div class="fx-row"><div><b>' + R.remain + '</b><span>남음</span></div><div><b>' + R.prog + '</b><span>조치 중</span></div><div><b>' + R.done + '</b><span>완료</span></div><div><b>' + R.wrong + '</b><span>오지적</span></div></div>';
  h += fxDelFold(R.memo);
  h += '<div class="fx-ch">' + ['남은', '전체', '완료', '오지적'].map(function (k) { return '<button type="button" class="' + (FXD.f === k ? 'on' : '') + '" onclick="FXD.f=\''+EJ(k)+'\';fxRecDraw()">' + k + (k === '남은' ? ' 것' : '') + '</button>'; }).join('') + '</div>';
  h += L.length ? '<div style="margin-top:6px">' + L.map(function (x) {
    return '<div class="fx-it" onclick="fxItem(\''+EJ(x.id) + '\')"><div class="fx-no">' + fxE(x.no || '') + '</div><div class="tx">' + (x.loc ? '<div class="lc">' + fxE(x.loc) + '</div>' : '') + '<div class="t">' + fxE(x.text) + '</div>' + (x.std ? '<div class="sd">' + fxE(x.std) + '</div>' : '') + '</div><span class="' + fxStc(x.st) + '">' + fxE(x.st || '미조치') + '</span></div>';
  }).join('') + '</div>' : (typeof ui3Empty === 'function' ? ui3Empty('check', FXD.f === '남은' ? '남은 지적이 없어요' : '해당하는 지적이 없어요', FXD.f === '남은' && I.length ? '모두 조치했거나 오지적으로 정리했어요' : '') : '<div class="empty">없어요</div>');
  h += '<button class="fx-sec" onclick="fxItemNew()">' + fxIc(FX_IC.plus) + '지적 한 건 추가</button>' +
    '<button class="fx-sec" onclick="fxSum()">' + fxIc(FX_IC.list) + '요약 보기</button>' +
    '<button class="fx-sec" onclick="fxDoc()">' + fxIc(FX_IC.file) + '서식에 옮겨 적을 내용</button>' +
    '<button class="fx-sec" onclick="fxMsg()">' + fxIc(FX_IC.send) + '점검업체에 보낼 글</button>' +
    (typeof fxV === 'function' ? '<button class="fx-sec" onclick="fxV()">' + fxIc(FX_IC.link) + '점검업체 링크' + fxVBadge(R.id) + '</button>' : '') +
    '<button class="fx-sec" onclick="fxEdit()">' + fxIc(FX_IC.pen) + '기록 고치기 · 지적 더 넣기</button>' +
    '<div style="display:flex;justify-content:space-between;margin-top:6px"><button class="fx-link" onclick="fxBack()">목록으로</button>' + ((FXD.list && FXD.list.canDel) || !FXD.list ? '<button class="fx-link" onclick="fxRecDel()">이 기록 지우기</button>' : '') + '</div>';
  fxSheet(h);
}
function fxEdit() { FXD.editing = true; fxNew(1); }
function fxRecDel() {
  var R = FXD.cur && FXD.cur.rec; if (!R) return;
  uiConfirm({ title: '이 점검 기록을 지울까요?', msg: fxKind(R) + ' · 지적 ' + R.n + '건', help: '지적·조치 기록이 모두 지워져요. 올린 사진 파일은 드라이브에 남아요.', ok: '삭제', danger: true }, function () { fxRun('datFindRecDel', { id: R.id }, function (r) { FXD.list = r; FXD.cur = null; toast('지웠어요'); fxHome(); }); });
}
function fxFind(id) { var I = (FXD.cur && FXD.cur.items) || []; for (var i = 0; i < I.length; i++) if (I[i].id === id) return I[i]; return null; }
function fxItemNew() {
  uiForm({ title: '지적 한 건 추가', help: '점검업체 보고서에 있는 대로 적어 주세요.', ok: '추가', fields: [{ k: 'loc', label: '위치', placeholder: '예: B1 기계실', optional: true }, { k: 'text', label: '지적 내용', type: 'textarea', required: true }, { k: 'std', label: '관련 기준', placeholder: '예: NFTC 102 2.2.1', optional: true }] },
    function (v, done) { fxRun('datFindSave', { rec: Object.assign({}, FXD.cur.rec), rows: [v] }, function (r) { done(); FXD.cur = r; toast('추가했어요'); fxRecDraw(); }); });
}
function fxItem(id) {
  var x = fxFind(id); if (!x) return; FXD.it = id; var st = x.st || '미조치';
  var h = '<div class="fx-h">' + (x.no ? x.no + '번 지적' : '지적 사항') + '</div>' +
    '<label class="fx-l" for="fxi-loc">위치</label><input class="fx-in" id="fxi-loc" value="' + fxE(x.loc) + '">' +
    '<label class="fx-l" for="fxi-text">지적 내용</label><textarea class="fx-in" id="fxi-text" style="min-height:64px">' + fxE(x.text) + '</textarea>' +
    '<label class="fx-l" for="fxi-std">관련 기준</label><input class="fx-in" id="fxi-std" value="' + fxE(x.std) + '" placeholder="NFPC·NFTC 조항">' +
    '<span class="fx-l">상태</span><div class="fx-ch" id="fxi-st">' + ['미조치', '조치 중', '조치 완료', '오지적'].map(function (k) { return '<button type="button" class="' + (st === k ? 'on' : '') + '" onclick="fxChip(this);fxStHint()">' + k + '</button>'; }).join('') + '</div>' +
    '<div class="fx-note" id="fxi-hint"></div>' +
    '<label class="fx-l" for="fxi-act">조치 내용</label><textarea class="fx-in" id="fxi-act" placeholder="예: 압력스위치 교체 후 작동 확인">' + fxE(x.act) + '</textarea>' +
    '<div style="display:flex;gap:8px"><div style="flex:1"><label class="fx-l" for="fxi-date">조치일</label><input class="fx-in" id="fxi-date" type="date" value="' + fxE(x.date) + '"></div><div style="flex:1"><label class="fx-l" for="fxi-by">조치자</label><input class="fx-in" id="fxi-by" value="' + fxE(x.by) + '"></div></div>' +
    '<label class="fx-l" for="fxi-note" id="fxi-notel">메모</label><textarea class="fx-in" id="fxi-note">' + fxE(x.note) + '</textarea>' +
    '<span class="fx-l">조치 전 사진</span><div class="fx-ph" id="fxi-pb">' + fxThumbs(x.pb) + '<button type="button" aria-label="조치 전 사진 추가" onclick="fxPick(\'전\')">' + fxIc(FX_IC.cam, 22) + '</button></div>' +
    '<span class="fx-l">조치 후 사진</span><div class="fx-ph" id="fxi-pa">' + fxThumbs(x.pa) + '<button type="button" aria-label="조치 후 사진 추가" onclick="fxPick(\'후\')">' + fxIc(FX_IC.cam, 22) + '</button></div>' +
    '<input type="file" id="fxi-file" accept="image/*" style="display:none" onchange="fxPhoto(this)">' +
    '<button class="fx-cta" onclick="fxItemSave()">저장</button>' +
    (typeof fxVCorr === 'function' && st !== '오지적' ? '<button class="fx-sec" onclick="fxVCorr()">' + fxIc(FX_IC.send) + '업체에 오지적 정정 요청</button>' : '') +
    '<div style="display:flex;justify-content:space-between"><button class="fx-link" onclick="fxRecDraw()">기록으로</button><button class="fx-link" onclick="fxItemDel()">이 지적 지우기</button></div>';
  fxSheet(h); fxStHint(); fxLoadImgs(x.pb.concat(x.pa));
}
function fxStHint() {
  var b = document.querySelector('#fxi-st button.on'), st = b ? b.textContent : '', e = document.getElementById('fxi-hint'), l = document.getElementById('fxi-notel');
  if (e) e.textContent = st === '조치 완료' ? '조치 내용을 적어야 완료로 바꿀 수 있어요. 조치일을 비우면 오늘로 넣어요.' : st === '오지적' ? '오지적은 남은 지적에서 빠져요. 아래 근거와 사진은 정정 요청에 그대로 써요.' : '';
  if (l) l.textContent = st === '오지적' ? '오지적 근거' : '메모';
}
function fxThumbs(ids) { return (ids || []).map(function (id) { return FXD.img[id] ? '<img src="' + FXD.img[id] + '" alt="사진">' : '<div class="ph0" data-fximg="' + fxE(id) + '"></div>'; }).join(''); }
function fxLoadImgs(ids) {
  (ids || []).forEach(function (id) {
    if (FXD.img[id]) return;
    fxRun('datFindImg', { id: id }, function (u) { FXD.img[id] = u; document.querySelectorAll('[data-fximg="' + id + '"]').forEach(function (d) { var im = document.createElement('img'); im.src = u; im.alt = '사진'; d.replaceWith(im); }); });
  });
}
function fxPick(side) { FXD.side = side; var i = document.getElementById('fxi-file'); if (i) { i.value = ''; i.click(); } }
function fxPhoto(inp) {
  var f = inp.files && inp.files[0]; if (!f || !FXD.it) return; toast('사진 올리는 중', 20000);
  var send = function (b, m) { fxRun('datFindPhoto', { id: FXD.it, side: FXD.side, b64: b, mime: m || 'image/jpeg' }, function (r) { FXD.cur = r; toast('사진을 올렸어요'); var keep = fxVals(); fxItem(FXD.it); fxRestore(keep); }); };
  if (typeof b64of === 'function') return b64of(f, send);
  var rd = new FileReader(); rd.onload = function () { var im = new Image(); im.onload = function () { var s = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); send(c.toDataURL('image/jpeg', 0.8).split(',')[1], 'image/jpeg'); }; im.onerror = function () { send(String(rd.result).split(',')[1], f.type); }; im.src = rd.result; }; rd.readAsDataURL(f);
}
function fxVals() { var g = function (id) { return (document.getElementById(id) || {}).value || ''; }, b = document.querySelector('#fxi-st button.on'); return { loc: g('fxi-loc'), text: g('fxi-text'), std: g('fxi-std'), act: g('fxi-act'), date: g('fxi-date'), by: g('fxi-by'), note: g('fxi-note'), st: b ? b.textContent : '' }; }
function fxRestore(v) { if (!v) return; ['loc', 'text', 'std', 'act', 'date', 'by', 'note'].forEach(function (k) { var e = document.getElementById('fxi-' + k); if (e) e.value = v[k]; }); if (v.st) document.querySelectorAll('#fxi-st button').forEach(function (b) { b.classList.toggle('on', b.textContent === v.st); }); fxStHint(); }
function fxItemSave() {
  var v = fxVals(); v.id = FXD.it;
  if (v.st === '조치 완료' && !v.act.trim()) { toast('조치 내용을 적어 주세요'); var a = document.getElementById('fxi-act'); if (a) a.focus(); return; }
  if (v.st === '오지적' && !v.note.trim()) { toast('오지적 근거를 적어 주세요'); var n = document.getElementById('fxi-note'); if (n) n.focus(); return; }
  fxRun('datFindSet', v, function (r) { FXD.cur = r; FXD.list = null; toast(v.st === '조치 완료' ? '조치 완료로 바꿨어요' : '저장했어요'); fxRecDraw(); });
}
function fxItemDel() { var x = fxFind(FXD.it); if (!x) return; uiConfirm({ title: '이 지적을 지울까요?', msg: (x.loc ? x.loc + ' · ' : '') + String(x.text).slice(0, 60), help: '잘못 넣은 건만 지워 주세요. 오지적은 지우지 말고 오지적으로 두면 근거가 남아요.', ok: '삭제', danger: true }, function () { fxRun('datFindDel', { id: x.id }, function (r) { FXD.cur = r; toast('지웠어요'); fxRecDraw(); }); }); }
function fxSum() {
  var D = FXD.cur; if (!D) return; var R = D.rec, I = D.items || [], g = function (st) { return I.filter(function (x) { return (x.st || '미조치') === st; }); };
  var sec = function (t, L, f) { return L.length ? '<h4>' + t + ' ' + L.length + '건</h4>' + L.map(function (x) { return '<div class="fx-it" style="cursor:default"><div class="fx-no">' + fxE(x.no) + '</div><div class="tx">' + (x.loc ? '<div class="lc">' + fxE(x.loc) + '</div>' : '') + '<div class="t">' + fxE(x.text) + '</div>' + (f ? '<div class="sd">' + f(x) + '</div>' : '') + '</div></div>'; }).join('') : ''; };
  var h = '<div class="fx-doc"><div class="fx-h">요약</div><div class="fx-kv">' + [['점검', fxKind(R)], ['점검업체', R.company], ['접수번호', R.receipt], ['이행 기한', R.due ? R.due + (R.remain && R.left != null ? (R.left < 0 ? ' (' + (-R.left) + '일 지남)' : ' (' + R.left + '일 남음)') : '') : '정하지 않음'], ['지적', R.n + '건 · 남음 ' + R.remain + '건']].filter(function (x) { return x[1]; }).map(function (x) { return '<span>' + x[0] + '</span><b>' + fxE(x[1]) + '</b>'; }).join('') + '</div>' +
    sec('미조치', g('미조치')) + sec('조치 중', g('조치 중'), function (x) { return fxE([x.by, x.act].filter(Boolean).join(' · ')); }) + sec('조치 완료', g('조치 완료'), function (x) { return fxE((x.date ? x.date + ' · ' : '') + (x.act || '')); }) + sec('오지적 (남은 수에서 뺌)', g('오지적'), function (x) { return '근거: ' + fxE(x.note || ''); }) +
    '</div><button class="fx-cta" onclick="fxRecDraw()">기록으로</button>';
  fxSheet(h);
}
function fxSite() { try { return typeof SITE !== 'undefined' ? SITE : ''; } catch (e) { return ''; } }
function fxDocText() {
  var D = FXD.cur, R = D.rec, I = (D.items || []).filter(function (x) { return x.st !== '오지적'; }), done = I.filter(function (x) { return x.st === '조치 완료'; }), W = (D.items || []).filter(function (x) { return x.st === '오지적'; });
  var t = '[이행계획서 (별지 제10호서식)에 옮겨 적을 내용]\n대상물: ' + fxSite() + '\n점검 구분: ' + (R.kind ? R.kind + '점검' : '') + '\n점검일: ' + (R.date || '') + '\n점검업체: ' + (R.company || '') + '\n접수번호: ' + (R.receipt || '') + '\n';
  t += I.map(function (x, i) { return (i + 1) + '. 지적: ' + (x.loc ? x.loc + ' — ' : '') + x.text + (x.std ? ' [' + x.std + ']' : '') + '\n   이행 계획: ' + (x.act || '(적어 주세요)') + '\n   완료 예정일: ' + (R.due || '(적어 주세요)'); }).join('\n');
  t += '\n\n[이행완료 보고서 (별지 제11호서식)에 옮겨 적을 내용]\n';
  t += done.length ? done.map(function (x, i) { return (i + 1) + '. 지적: ' + (x.loc ? x.loc + ' — ' : '') + x.text + '\n   이행(조치) 내용: ' + x.act + '\n   완료일: ' + (x.date || '') + '\n   사진: 조치 전 ' + x.pb.length + '장 · 조치 후 ' + x.pa.length + '장'; }).join('\n') : '(아직 조치 완료한 지적이 없어요)';
  if (W.length) t += '\n\n[오지적으로 뺀 지적 (정정 요청)]\n' + W.map(function (x, i) { return (i + 1) + '. ' + (x.loc ? x.loc + ' — ' : '') + x.text + '\n   근거: ' + (x.note || ''); }).join('\n');
  return t;
}
function fxDoc() {
  var D = FXD.cur; if (!D) return; var R = D.rec, I = (D.items || []).filter(function (x) { return x.st !== '오지적'; }), done = I.filter(function (x) { return x.st === '조치 완료'; }), W = (D.items || []).filter(function (x) { return x.st === '오지적'; });
  var kv = function (L) { return '<div class="fx-kv">' + L.map(function (x) { return '<span>' + x[0] + '</span><b>' + fxE(x[1] || '—') + '</b>'; }).join('') + '</div>'; };
  var h = '<div class="fx-doc"><div class="fx-h">서식에 옮겨 적을 내용</div>' +
    '<div class="fx-warn">제출할 때는 반드시 <b>공식 서식</b>(소방시설 자체점검 결과 이행계획서 별지 제10호서식 · 이행완료 보고서 별지 제11호서식)을 써 주세요. 이 화면은 서식이 아니라, 서식 칸에 옮겨 적을 내용을 모아 둔 참고 자료예요. 칸 이름은 서식 판에 따라 조금 다를 수 있어요.</div>' +
    '<h4>이행계획서 (별지 제10호서식)</h4>' + kv([['대상물', fxSite()], ['점검 구분', R.kind ? R.kind + '점검' : ''], ['점검일', R.date], ['점검업체', R.company], ['접수번호', R.receipt]]) +
    '<table class="fx-tb"><tr><th style="width:28px">번호</th><th>지적(불량) 내용</th><th>이행 계획</th><th style="width:78px">완료 예정일</th></tr>' + I.map(function (x, i) { return '<tr><td>' + (i + 1) + '</td><td>' + fxE((x.loc ? x.loc + ' — ' : '') + x.text) + (x.std ? '<br><small>' + fxE(x.std) + '</small>' : '') + '</td><td>' + fxE(x.act || '(적어 주세요)') + '</td><td>' + fxE(R.due || '(적어 주세요)') + '</td></tr>'; }).join('') + '</table>' +
    '<h4>이행완료 보고서 (별지 제11호서식)</h4>' + (done.length ? '<table class="fx-tb"><tr><th style="width:28px">번호</th><th>지적 내용</th><th>이행(조치) 내용</th><th style="width:78px">완료일</th></tr>' + done.map(function (x, i) { return '<tr><td>' + (i + 1) + '</td><td>' + fxE((x.loc ? x.loc + ' — ' : '') + x.text) + '</td><td>' + fxE(x.act) + '</td><td>' + fxE(x.date) + '</td></tr>'; }).join('') + '</table>' +
      '<div class="fx-note">첨부할 조치 전·후 사진</div>' + done.map(function (x, i) { var ids = x.pb.concat(x.pa); return ids.length ? '<div class="fx-s" style="margin-top:8px">' + (i + 1) + '번 · 전 ' + x.pb.length + '장 · 후 ' + x.pa.length + '장</div><div class="fx-ph">' + fxThumbs(ids) + '</div>' : ''; }).join('') : '<div class="fx-note">아직 조치 완료한 지적이 없어요. 조치하면 여기에 채워져요.</div>') +
    (W.length ? '<h4>오지적으로 뺀 지적</h4>' + W.map(function (x, i) { return '<div class="fx-s">' + (i + 1) + '. ' + fxE((x.loc ? x.loc + ' — ' : '') + x.text) + '<br>근거: ' + fxE(x.note || '') + '</div>'; }).join('') : '') + '</div>';
  var forms = D.forms || [];
  h += '<button class="fx-cta" onclick="uiCopy(\'서식에 옮겨 적을 내용\', fxDocText(), \'복사해서 메모나 문서에 붙여 넣으세요.\')">내용 복사</button>';
  if (forms.length) h += '<span class="fx-l">공식서류에 등록한 서식에 채우기</span>' + forms.map(function (n, i) { return '<button class="fx-sec" onclick="fxOf(' + i + ')">' + fxIc(FX_IC.file) + fxE(n) + '</button>'; }).join('') + '<div class="fx-note">등록한 서식 원본에 점검일·지적 내용·조치 내용 칸만 채워요. 서식 모양은 바꾸지 않아요.</div>';
  else h += '<div class="fx-note" style="margin-top:12px">공식 서식 파일(한글을 워드로 바꾼 docx 또는 엑셀)을 ‘공식서류’에 올려 두면, 그 서식 원본의 점검일·지적 내용 칸을 채워 드려요.</div>';
  h += '<div style="text-align:center"><button class="fx-link" onclick="fxRecDraw()">기록으로</button></div>';
  fxSheet(h); var all = []; done.forEach(function (x) { all = all.concat(x.pb, x.pa); }); fxLoadImgs(all);
}
function fxOf(i) {
  var n = (FXD.cur.forms || [])[i]; if (!n) return;
  uiConfirm({ title: n + ' 서식에 채울까요?', help: '등록한 서식 원본을 복사해서 맞는 칸에만 채워요. 다 채운 뒤 내용을 꼭 확인해 주세요.', ok: '채우기' }, function () {
    fxRun('datFindOf', { id: FXD.cur.rec.id, form: n }, function (r) { toast('서식에 ' + (r.used || []).length + '칸을 채웠어요'); fxSheet('<div class="fx-h">서식을 채웠어요</div><div class="fx-s">채운 칸: ' + fxE((r.used || []).join(', ')) + '</div><div class="fx-warn">빈 칸·서명은 직접 확인해서 채워 주세요.</div>' + (r.url ? '<button class="fx-cta" onclick="window.open(\''+EJ(r.url) + '\')">서식 열기</button>' : '') + (r.pdf ? '<button class="fx-sec" onclick="window.open(\''+EJ(r.pdf) + '\')">' + fxIc(FX_IC.file) + 'PDF 열기</button>' : '') + '<div style="text-align:center"><button class="fx-link" onclick="fxDoc()">돌아가기</button></div>'); });
  });
}
function fxMsgText(kind) {
  var D = FXD.cur, R = D.rec, I = D.items || [], site = fxSite(), head = (R.company ? R.company + ' 담당자님, ' : '담당자님, ') + '안녕하세요. ' + (site ? site + ' ' : '') + '시설 담당입니다.\n';
  var ref = (R.date ? R.date + ' ' : '') + (R.kind ? R.kind + '점검' : '자체점검') + (R.receipt ? ' (접수번호 ' + R.receipt + ')' : '');
  if (kind === 'wrong') { var W = I.filter(function (x) { return x.st === '오지적'; }); return head + ref + ' 결과 중 아래 지적은 현장 확인 결과 사실과 달라 정정을 요청드립니다.\n\n' + W.map(function (x, i) { return (i + 1) + '. ' + (x.no ? '[' + x.no + '번] ' : '') + (x.loc ? x.loc + ' — ' : '') + x.text + '\n   확인 내용: ' + (x.note || ''); }).join('\n') + '\n\n확인용 사진은 따로 보내 드리겠습니다. 검토 후 회신 부탁드립니다. 감사합니다.'; }
  var L = I.filter(function (x) { return x.st === '미조치' || x.st === '조치 중' || !x.st; });
  return head + ref + ' 지적 사항 중 아래 건의 수리 견적을 요청드립니다.\n\n' + L.map(function (x, i) { return (i + 1) + '. ' + (x.loc ? x.loc + ' — ' : '') + x.text + (x.std ? ' [' + x.std + ']' : ''); }).join('\n') + '\n\n' + (R.due ? '이행 기한이 ' + R.due + '이라 그 전에 마칠 수 있는 일정도 함께 알려 주시면 감사하겠습니다.' : '가능한 공사 일정도 함께 알려 주시면 감사하겠습니다.') + '\n감사합니다.';
}
function fxMsg() {
  var I = (FXD.cur && FXD.cur.items) || [], w = I.filter(function (x) { return x.st === '오지적'; }).length, r = I.filter(function (x) { return x.st === '미조치' || x.st === '조치 중' || !x.st; }).length;
  var h = '<div class="fx-h">점검업체에 보낼 글</div><div class="fx-s">글을 만들어 드려요. 앱이 보내지 않아요. 복사해서 문자·메일로 보내 주세요.</div>' +
    '<button class="fx-sec" onclick="' + (w ? 'uiCopy(\'오지적 정정 요청\', fxMsgText(\'wrong\'), \'보내기 전에 내용을 확인해 주세요.\')' : 'toast(\'오지적으로 둔 지적이 없어요\')') + '">' + fxIc(FX_IC.alert) + '오지적 정정 요청 · ' + w + '건</button>' +
    '<button class="fx-sec" onclick="' + (r ? 'uiCopy(\'수리 견적 요청\', fxMsgText(\'quote\'), \'보내기 전에 내용을 확인해 주세요.\')' : 'toast(\'남은 지적이 없어요\')') + '">' + fxIc(FX_IC.send) + '수리 견적 요청 · ' + r + '건</button>' +
    '<div style="text-align:center;margin-top:6px"><button class="fx-link" onclick="fxRecDraw()">기록으로</button></div>';
  fxSheet(h);
}
function fxAlertDraw() {
  try {
    var home = document.getElementById('p-home'); if (!home || typeof FAV === 'undefined' || !FAV) return;
    var L = FAV.findDue || [], c = document.getElementById('fx-alert');
    if (!L.length) { if (c) c.remove(); return; }
    fxCss(); var x = L[0], late = x.left < 0, n = L.reduce(function (a, y) { return a + y.remain; }, 0);
    var h = fxIc(FX_IC.alert, 22) + '<div style="flex:1"><b>점검 지적 ' + n + '건 · 이행 기한 ' + (late ? (-x.left) + '일 지남' : x.left === 0 ? '오늘' : x.left + '일 남음') + '</b><div>' + fxE(fxKind(x)) + (L.length > 1 ? ' 외 ' + (L.length - 1) + '건' : '') + '</div>' + (function () { var C = FAV.findCat || {}, ks = FX_CATS.filter(function (k) { return C[k]; }); return ks.length > 1 ? '<div>' + fxE(ks.map(function (k) { return k + ' ' + C[k]; }).join(' · ')) + '</div>' : ''; })() + '</div><span class="fx-s">›</span>';
    if (!c) { c = document.createElement('div'); c.id = 'fx-alert'; c.setAttribute('role', 'button'); c.onclick = function () { var y = (FAV.findDue || [])[0]; if (y) { fxCss(); fxRec(y.id); } else findOpen(); }; var s = document.getElementById('ui-strip'); home.insertBefore(c, s || home.firstChild); }
    c.className = late ? 'x' : ''; if (c.dataset.h !== h) { c.innerHTML = h; c.dataset.h = h; }
  } catch (e) {}
}
(function () {
  try { if (typeof FV === 'object' && FV) FV.find = ['🧯', '점검 지적사항', function () { findOpen(); }]; } catch (e) {}
  try { ['소장', '담당'].forEach(function (k) { var u = UIM[k]; if (u && u.items && u.items.indexOf('find') < 0) { var i = u.items.indexOf('fee'); u.items.splice(i >= 0 ? i + 1 : u.items.length, 0, 'find'); } }); } catch (e) {}
  try { ['소장', '담당'].forEach(function (k) { var u = UIM[k]; if (u && u.items && u.items.indexOf('mt') < 0) { var i = u.items.indexOf('eq'); u.items.splice(i >= 0 ? i + 1 : u.items.length, 0, 'mt'); } }); } catch (e) {}
  try { if (typeof favDraw === 'function') { var _fd = favDraw; favDraw = function () { var r = _fd.apply(this, arguments); fxAlertDraw(); return r; }; } } catch (e) {}
})();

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

var FXV = { st: null };
function fxVBadge(rec) { try { var L = (FXD.list && FXD.list.vend && FXD.list.vend.recs) || []; for (var i = 0; i < L.length; i++) if (L[i].id === rec) return ' <span class="fx-d w">확인 전 ' + L[i].n + '</span>'; } catch (e) {} return ''; }
function fxVCan() { return !FXD.list || !!FXD.list.canDel; }
function fxV() { var R = FXD.cur && FXD.cur.rec; if (!R) return; fxCss(); fxRun('datFindV', { id: R.id }, function (r) { FXV.st = r; fxVDraw(); }); }
function fxVCopy(t, msg) {
  var done = function () { toast(msg || '복사했어요'); };
  try { if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(t).then(done, function () { fxVCopy2(t); done(); }); return; } } catch (e) {}
  fxVCopy2(t); done();
}
function fxVCopy2(t) { try { var a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); } catch (e) {} }
function fxVKind(k) { return { find: '지적 추가', file: '결과 파일', quote: '견적', done: '조치 완료', corrq: '정정 요청' }[k] || k; }
function fxVSubTxt(s) {
  var d = s.d || {};
  if (s.kind === 'find') return (d.loc ? d.loc + ' · ' : '') + d.text + (d.std ? ' (' + d.std + ')' : '');
  if (s.kind === 'quote') return Number(d.amount || 0).toLocaleString('ko-KR') + '원' + (d.valid ? ' · ' + d.valid + '까지' : '') + (d.memo ? ' · ' + d.memo : '');
  if (s.kind === 'done') return (d.note || '') + (s.files ? ' · 사진 ' + s.files + '장' : '');
  if (s.kind === 'file') return (d.name || '파일') + (s.files > 1 ? ' 외 ' + (s.files - 1) + '개' : '');
  if (s.kind === 'corrq') return '사유: ' + d.reason;
  return '';
}
function fxVDraw() {
  var V = FXV.st, R = FXD.cur && FXD.cur.rec; if (!V || !R) return; var L = V.link, can = fxVCan();
  var h = '<div class="fx-h">점검업체 링크</div><div class="fx-s">' + fxE(fxKind(R)) + '</div>';
  if (!L) {
    h += '<div class="fx-note" style="margin-top:12px">링크를 만들면 점검업체가 <b>이 점검 기록 하나만</b> 볼 수 있어요. 업체는 지적 추가·결과 파일·견적·조치 완료를 올릴 수 있고, 올린 것은 여기서 수락해야 반영돼요. 다른 기록·직원·민원·세대 자료는 볼 수 없어요. 링크는 자동으로 보내지 않아요.</div>';
    if (can) h += '<span class="fx-l">기한</span><div class="fx-ch" id="fxv-days">' + [[7, '7일'], [30, '30일'], [90, '90일']].map(function (x) { return '<button type="button" data-d="' + x[0] + '" class="' + (x[0] === 30 ? 'on' : '') + '" onclick="fxChip(this)">' + x[1] + '</button>'; }).join('') + '</div><button class="fx-cta" onclick="fxVNew()">링크 만들기</button>';
    else h += '<div class="fx-note">링크는 책임자·관리자만 만들 수 있어요.</div>';
  } else {
    h += '<div class="fx-s" style="margin-top:12px">' + (L.expired ? '<span class="fx-d x">기한 지남</span>' : '<span class="fx-d' + (L.left <= 3 ? ' w' : '') + '">' + (L.left === 0 ? '오늘까지' : L.left + '일 남음') + '</span>') + ' ' + fxE(L.exp) + '까지' + (L.last ? ' · 마지막으로 연 때 ' + fxE(String(L.last).slice(5)) : ' · 아직 열지 않았어요') + '</div>';
    h += '<label class="fx-l" for="fxv-url">링크</label><input class="fx-in" id="fxv-url" readonly value="' + fxE(L.url) + '" onclick="this.select()">';
    h += '<button class="fx-cta" onclick="fxVCopyMsg()">업체에 보낼 글 복사</button><button class="fx-sec" onclick="fxVCopy(document.getElementById(\'fxv-url\').value,\'링크를 복사했어요\')">' + fxIc(FX_IC.link) + '링크만 복사</button>';
    if (window.__SL && /demo\.invalid/.test(L.url) && window.__SL.vdemo) h += '<button class="fx-sec" onclick="fxVDemo()">' + fxIc(FX_IC.list) + '업체 화면 미리 보기 (체험)</button>';
    if (can) h += '<button class="fx-sec" onclick="fxVDo(\'datFindVExt\',\'기한을 30일 늘렸어요\')">' + fxIc(FX_IC.plus) + '기한 30일 늘리기</button><button class="fx-sec" onclick="fxVRot()">' + fxIc(FX_IC.pen) + '새 링크로 바꾸기</button>';
  }
  var P = (V.subs || []).filter(function (s) { return s.st === '확인 전' && s.kind !== 'corrq'; }), C = (V.subs || []).filter(function (s) { return s.kind === 'corrq'; }), O = (V.subs || []).filter(function (s) { return s.st !== '확인 전' && s.kind !== 'corrq'; });
  h += '<div class="fx-l" style="margin-top:16px">업체가 올린 것 · 확인 전 ' + P.length + '건</div>';
  h += P.length ? P.map(function (s) {
    var it = s.item ? fxFind(s.item) : null;
    return '<div class="fx-vs"><div class="k"><span class="fx-st s1">업체 등록 · 확인 전</span> ' + fxE(fxVKind(s.kind)) + (it ? ' · ' + fxE(it.no ? it.no + '번 지적' : '지적') : '') + ' · ' + fxE(String(s.at).slice(5)) + '</div><div class="t">' + fxE(fxVSubTxt(s)) + '</div>' +
      (s.files ? '<div class="fx-vf">' + (s.fileIds || []).map(function (f, i) { return '<button type="button" class="fx-link" onclick="fxVFile(\''+EJ(f) + '\')">파일 ' + (i + 1) + ' 보기</button>'; }).join('') + '</div>' : '') +
      '<div class="fx-vb"><button type="button" class="fx-sec" onclick="fxVSub(\''+EJ(s.id) + '\',0)">거절</button><button type="button" class="fx-sec fx-vok" onclick="fxVSub(\''+EJ(s.id) + '\',1)">' + (s.kind === 'done' ? '완료로 확인' : s.kind === 'find' ? '지적에 넣기' : '수락') + '</button></div></div>';
  }).join('') : '<div class="fx-s">새로 올린 것이 없어요.</div>';
  if (C.length) h += '<div class="fx-l" style="margin-top:16px">정정 요청</div>' + C.map(function (s) { var it = fxFind(s.item); return '<div class="fx-vs"><div class="k"><span class="fx-st ' + (s.st === '정정됨' ? 's2' : s.st === '정정 거절' ? 's3' : 's1') + '">' + fxE(s.st) + '</span> ' + fxE(it ? (it.no ? it.no + '번 · ' : '') + it.text : '') + '</div><div class="t">' + fxE(fxVSubTxt(s)) + (s.ans ? ' · 업체 답: ' + fxE(s.ans) : '') + '</div></div>'; }).join('');
  if (O.length) h += '<div class="fx-l" style="margin-top:16px">처리한 것</div>' + O.slice(-10).reverse().map(function (s) { return '<div class="fx-vs"><div class="k"><span class="fx-st ' + (s.st === '수락' ? 's2' : 's3') + '">' + fxE(s.st) + '</span> ' + fxE(fxVKind(s.kind)) + ' · ' + fxE(String(s.when || '').slice(5)) + '</div><div class="t">' + fxE(fxVSubTxt(s)) + (s.ans ? ' · ' + fxE(s.ans) : '') + '</div></div>'; }).join('');
  h += '<div class="fx-l" style="margin-top:16px">활동 기록</div>' + ((V.act || []).length ? '<div class="fx-tl">' + V.act.slice(0, 30).map(function (a) { return '<div><span>' + fxE(String(a.at).slice(5)) + '</span><b>' + fxE(a.who) + '</b> ' + fxE(a.kind) + (a.item ? ' · ' + fxE(a.item) : '') + (a.text ? '<div class="fx-s">' + fxE(a.text) + '</div>' : '') + '</div>'; }).join('') + '</div>' : '<div class="fx-s">아직 기록이 없어요.</div>');
  h += '<div style="display:flex;justify-content:space-between;margin-top:8px"><button class="fx-link" onclick="fxRecDraw()">기록으로</button>' + (L && can ? '<button class="fx-link fx-danger" onclick="fxVOff()">링크 거두기</button>' : '') + '</div>';
  fxVCss(); fxSheet(h);
}
function fxVCss() {
  if (document.getElementById('fxv-css')) return; var s = document.createElement('style'); s.id = 'fxv-css';
  s.textContent = '.fx-vs{border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:8px;background:var(--card)}.fx-vs .k{font-size:12.5px;color:var(--mu,#6B7280)}.fx-vs .t{font-size:14px;color:var(--tx);margin-top:4px;line-height:1.5;word-break:keep-all}.fx-vb{display:flex;gap:8px;margin-top:8px}.fx-vb .fx-sec{flex:1;justify-content:center!important;margin-top:0}.fx-vok{border-color:#0F766E!important;color:#0F766E!important}.fx-vf{display:flex;flex-wrap:wrap;gap:4px}' +
    '.fx-tl>div{padding:8px 0;border-top:1px solid var(--ln);font-size:14px;color:var(--tx)}.fx-tl>div:first-child{border-top:0}.fx-tl span{display:inline-block;min-width:96px;color:var(--mu,#6B7280);font-size:12.5px}' +
    '#fx-valert{display:flex;gap:12px;align-items:center;padding:12px 16px;border-radius:16px;margin:0 0 12px;background:rgba(217,119,6,.1);border:1px solid rgba(217,119,6,.35);color:var(--tx);cursor:pointer;min-height:44px}#fx-valert svg{color:#B45309;flex:none}#fx-valert b{font-size:15px}#fx-valert div{font-size:12.5px;color:var(--mu,#6B7280)}';
  document.head.appendChild(s);
}
function fxVSet(r, msg) { FXV.st = r; if (r && r.cur) FXD.cur = r.cur; if (msg) toast(msg); fxVDraw(); try { FXD.list = null; } catch (e) {} }
function fxVNew() { var b = document.querySelector('#fxv-days button.on'), d = b ? +b.getAttribute('data-d') : 30; fxRun('datFindVNew', { id: FXD.cur.rec.id, days: d }, function (r) { fxVSet(r, '링크를 만들었어요. 복사해서 업체에 보내 주세요'); }); }
function fxVDo(a, msg) { fxRun(a, { id: FXD.cur.rec.id, days: 30 }, function (r) { fxVSet(r, msg); }); }
function fxVRot() { uiConfirm({ title: '새 링크로 바꿀까요?', msg: '지금 링크는 바로 끊겨요.', help: '업체에 새 링크를 다시 보내야 해요. 기한은 그대로예요.', ok: '새 링크로 바꾸기' }, function () { fxVDo('datFindVRot', '새 링크로 바꿨어요. 업체에 다시 보내 주세요'); }); }
function fxVOff() { uiConfirm({ title: '링크를 거둘까요?', msg: '업체가 이 링크로 더 이상 들어올 수 없어요.', help: '업체가 이미 올린 것과 활동 기록은 남아요. 필요하면 새 링크를 만들 수 있어요.', ok: '링크 거두기', danger: true }, function () { fxVDo('datFindVOff', '링크를 거뒀어요'); }); }
function fxVCopyMsg() {
  var R = FXD.cur.rec, L = FXV.st.link; if (!L) return;
  var t = '[' + (typeof SITE !== 'undefined' && SITE ? SITE : '관리사무소') + '] ' + fxKind(R) + (R.date ? ' (' + R.date + ')' : '') + ' 지적 사항 확인 링크예요.\n이 링크로 지적 내용 확인, 결과 파일·견적·조치 완료를 올려 주세요. 올리신 것은 저희가 확인한 뒤 반영돼요.\n' + L.url + '\n(' + L.exp + '까지 열려요)';
  fxVCopy(t, '보낼 글을 복사했어요. 문자나 카톡에 붙여 넣어 주세요');
}
function fxVSub(sid, ok) {
  var go = function (reason) { fxRun('datFindVSub', { sid: sid, ok: ok ? 'Y' : 'N', reason: reason || '' }, function (r) { fxVSet(r, ok ? '반영했어요' : '거절했어요'); }); };
  if (ok) return go('');
  uiForm({ title: '거절할까요?', help: '업체 화면에 거절과 이유가 보여요.', ok: '거절', fields: [{ k: 'r', label: '이유 (선택)', type: 'textarea', optional: true }] }, function (v, done) { done(); go(v.r); });
}
function fxVFile(fid) { fxRun('datFindVFile', { fid: fid }, function (r) { if (r && r.img) { var w = '<div class="fx-h">' + fxE(r.name) + '</div><img src="' + r.img + '" alt="' + fxE(r.name) + '" style="width:100%;border-radius:12px;margin-top:8px"><button class="fx-link" onclick="fxVDraw()">돌아가기</button>'; fxSheet(w); } else if (r && r.url) window.open(r.url, '_blank'); }); }
function fxVCorr() {
  var x = fxFind(FXD.it); if (!x) return;
  uiForm({ title: '업체에 오지적 정정 요청', help: '업체 링크로 들어온 업체가 동의하면 이 지적이 정정됨(오지적)으로 바뀌어요. 링크가 없으면 먼저 점검업체 링크를 만들어 주세요.', ok: '요청 보내기', fields: [{ k: 'r', label: '정정을 요청하는 이유', type: 'textarea', required: true, placeholder: '예: 해당 위치에는 감지기 설치 대상이 아니에요' }] },
    function (v, done) { fxRun('datFindVCorr', { id: FXD.cur.rec.id, fid: x.id, reason: v.r }, function (r) { done(); FXV.st = r; if (r.cur) FXD.cur = r.cur; toast('정정을 요청했어요. 업체 화면에 보여요'); fxVDraw(); }); });
}
function fxVDemo() { try { var u = FXV.st.link.url, k = /[#&?]k=(v[0-9a-f]{32})/.exec(u); if (k) window.__SL.vdemo(k[1]); } catch (e) {} }
function fxVAlert() {
  try {
    var home = document.getElementById('p-home'); if (!home || typeof FAV === 'undefined' || !FAV) return;
    var a = FAV.findVend, c = document.getElementById('fx-valert');
    if (!a || !a.pending) { if (c) c.remove(); return; }
    fxCss(); fxVCss();
    var h = fxIc(FX_IC.link, 22) + '<div style="flex:1"><b>점검업체가 올린 것 ' + a.pending + '건</b><div>확인하고 수락하면 지적에 반영돼요</div></div><span class="fx-s">›</span>';
    if (!c) { c = document.createElement('div'); c.id = 'fx-valert'; c.setAttribute('role', 'button'); c.tabIndex = 0; c.onclick = function () { var y = ((FAV.findVend || {}).recs || [])[0]; if (!y) return findOpen(); fxCss(); fxRun('datFindRec', { id: y.id }, function (r) { FXD.cur = r; FXD.f = '남은'; fxV(); }); }; var s = document.getElementById('fx-alert') || document.getElementById('ui-strip'); home.insertBefore(c, s ? s.nextSibling : home.firstChild); }
    if (c.dataset.h !== h) { c.innerHTML = h; c.dataset.h = h; }
  } catch (e) {}
}
(function () { var t = setInterval(function () { if (typeof FAV !== 'undefined' && FAV) fxVAlert(); }, 1500); setTimeout(function () { clearInterval(t); setInterval(fxVAlert, 6000); }, 30000); })();

(function () {
  try {
    var _new = fxNew;
    fxNew = function (add) {
      _new(add);
      try {
        var how = document.getElementById('fx-how'); if (!how || document.getElementById('fx-how3')) return;
        var b = document.createElement('button'); b.type = 'button'; b.textContent = '사진·PDF'; b.onclick = function () { fxHow4(b); }; how.insertBefore(b, how.children[1] || null);
        var d = document.createElement('div'); d.id = 'fx-how3'; d.style.display = 'none';
        d.innerHTML = '<button type="button" class="fx-sec" onclick="document.getElementById(\'fx-ocr\').click()">' + fxIc(FX_IC.cam) + '<span id="fx-ocrn">결과표 사진 찍기 · PDF 고르기</span></button><input type="file" id="fx-ocr" accept="image/*,application/pdf" style="display:none" onchange="fxOcrPick(this)"><div class="fx-note">지적 목록이 보이게 반듯하게 찍어 주세요. 글자 읽기(OCR)로 읽어서 틀릴 수 있어요. 다음 화면에서 하나씩 확인해요.</div>';
        var h0 = document.getElementById('fx-how0'); h0.parentNode.insertBefore(d, h0);
      } catch (e) {}
    };
    var _how = fxHow;
    fxHow = function (b, i) { _how(b, i); var e = document.getElementById('fx-how3'); if (e) e.style.display = 'none'; };
    var _next = fxNext;
    fxNext = function (add) {
      if (FXD.how === 3) {
        FXD.editing = !!add; var R = fxForm(); FXD.draft = R;
        if (!FXD.ocr) { toast('결과표 사진이나 PDF를 골라 주세요'); return; }
        return fxRun('datFindOcr', { b64: FXD.ocr.b64, mime: FXD.ocr.mime, name: FXD.ocr.name }, function (r) { fxPreview(R, r); });
      }
      return _next(add);
    };
    var _pv = fxPreview;
    fxPreview = function (R, r) {
      _pv(R, r);
      try {
        if (r && r.sid) FXD.parsed.sid = r.sid;
        if (r && r.ocr) {
          var s = document.querySelector('.fx-h'); if (!s) return; var n = document.createElement('div'); n.className = 'fx-ocrw'; n.setAttribute('role', 'note');
          n.innerHTML = fxIc(FX_IC.alert, 18) + '<div><b>' + fxE(r.ocr) + '로 읽었어요</b><div>틀릴 수 있어요. 원본과 한 건씩 비교하고 고쳐 주세요.' + (r.sid ? ' 업체가 올린 파일이에요. 저장하면 그 파일을 수락한 것으로 남아요.' : '') + '</div></div>';
          s.parentNode.insertBefore(n, s.nextSibling.nextSibling);
          fxOcrCss();
        }
      } catch (e) {}
    };
    var _sp = fxSaveParsed;
    fxSaveParsed = function () {
      var sid = FXD.parsed && FXD.parsed.sid;
      if (!sid) return _sp();
      var _run = fxRun, n0 = 0;
      fxRun = function (a, p, ok) {
        if (a !== 'datFindSave') return _run(a, p, ok); fxRun = _run; n0 = (p.rows || []).length;
        return _run(a, p, function (r) { ok(r); _run('datFindVSub', { sid: sid, ok: 'Y', reason: '글자 읽기로 지적 ' + n0 + '건 넣음' }, function () { toast('업체 파일을 수락하고 지적 ' + n0 + '건을 넣었어요'); }); });
      };
      _sp(); fxRun = _run;
    };
  } catch (e) {}
})();
function fxHow4(b) { fxChip(b); [0, 1, 2].forEach(function (k) { var e = document.getElementById('fx-how' + k); if (e) e.style.display = 'none'; }); var e3 = document.getElementById('fx-how3'); if (e3) e3.style.display = ''; FXD.how = 3; }
function fxOcrPick(inp) {
  var f = inp.files && inp.files[0]; if (!f) return; if (f.size > 10 * 1024 * 1024) { toast('파일이 너무 커요. 10MB까지 읽을 수 있어요'); return; }
  var rd = new FileReader(); rd.onload = function () { FXD.ocr = { name: f.name, mime: f.type || (/\.pdf$/i.test(f.name) ? 'application/pdf' : 'image/jpeg'), b64: String(rd.result).split(',')[1] }; var n = document.getElementById('fx-ocrn'); if (n) n.textContent = f.name; }; rd.readAsDataURL(f);
}
function fxOcrCss() { if (document.getElementById('fxo-css')) return; var s = document.createElement('style'); s.id = 'fxo-css'; s.textContent = '.fx-ocrw{display:flex;gap:8px;align-items:flex-start;border:1px solid rgba(217,119,6,.4);background:rgba(217,119,6,.1);border-radius:12px;padding:12px;margin:12px 0 4px;font-size:14px;color:var(--tx)}.fx-ocrw svg{color:#B45309;flex:none;margin-top:2px}.fx-ocrw div div{font-size:12.5px;color:var(--mu,#6B7280);margin-top:2px}'; document.head.appendChild(s); }
function fxVOcr(sid) { var R = Object.assign({}, FXD.cur.rec); FXD.editing = true; fxRun('datFindOcr', { sid: sid }, function (r) { fxPreview(R, r); }); }
(function () {
  try {
    var _vd = fxVDraw;
    fxVDraw = function () {
      _vd();
      try { (FXV.st.subs || []).forEach(function (s) { if (s.kind !== 'file' || s.st !== '확인 전') return; var bt = [].slice.call(document.querySelectorAll('.fx-vs .fx-vb button')).filter(function (b) { return (b.getAttribute('onclick') || '').indexOf(s.id) >= 0; })[0]; if (!bt) return; var box = bt.closest('.fx-vs'); if (box.querySelector('.fx-vocr')) return; var x = document.createElement('button'); x.type = 'button'; x.className = 'fx-sec fx-vocr'; x.innerHTML = fxIc(FX_IC.list) + '사진에서 지적 읽기'; x.onclick = function () { fxVOcr(s.id); }; box.appendChild(x); }); } catch (e) {}
    };
  } catch (e) {}
})();

var MRD = { list: null, ho: '', dong: '', photo: null, ocr: '' };
function mrRun(a, p, ok) { (typeof ajRun === 'function' ? ajRun : run)(a, p, ok); }
function meterOpen() { fxCss(); mrCss(); mrRun('datMeterList', {}, function (r) { MRD.list = r; mrDraw(); }); }
function mrCss() { if (document.getElementById('mr-css')) return; var s = document.createElement('style'); s.id = 'mr-css'; s.textContent = '.mr-u{display:flex;gap:12px;align-items:center;padding:12px 0;border-top:1px solid var(--ln);cursor:pointer;min-height:48px}.mr-u:first-of-type{border-top:0}.mr-u .tx{flex:1;min-width:0}.mr-u b{font-size:15px;color:var(--tx)}.mr-u .m{font-size:12.5px;color:var(--mu,#6B7280)}.mr-big{font-size:28px;font-weight:700;letter-spacing:.02em;color:var(--tx)}.mr-cmp{display:flex;gap:8px;margin-top:12px}.mr-cmp div{flex:1;background:var(--bg);border-radius:12px;padding:12px 4px;text-align:center}.mr-cmp b{display:block;font-size:17px;color:var(--tx)}.mr-cmp span{font-size:12.5px;color:var(--mu,#6B7280)}.mr-w{border:1px solid rgba(217,119,6,.4);background:rgba(217,119,6,.1);border-radius:12px;padding:12px;margin-top:12px;font-size:14px;color:var(--tx)}'; document.head.appendChild(s); }
function mrDraw() {
  var r = MRD.list || { units: [] }, U = r.units || [];
  var h = '<div class="fx-h">세대 검침</div><div class="fx-s">호실별 전기·수도·가스·난방·온수·냉방 검침을 사진으로 남겨요. 지난 검침과 차이를 보고, 줄었거나 갑자기 늘면(작년 같은 달과도 견줘요) 알려 드려요. 세입자 이름·연락처는 받지 않아요.</div>' +
    '<button class="fx-cta" onclick="mrNew()">검침 넣기</button>';
  h += U.length ? '<div class="fx-l" style="margin-top:16px">호실별 최근 검침' + (r.flags ? ' · 확인할 것 ' + r.flags + '건' : '') + '</div><div>' + U.map(function (u) {
    return '<div class="mr-u" role="button" tabindex="0" onclick="mrUnit(\''+EJ(u.ho) + '\',\''+EJ(u.dong) + '\')"><div class="tx"><b>' + fxE((u.dong ? u.dong + '동 ' : '') + u.ho + '호') + ' · ' + fxE(u.kind) + '</b><div class="m">' + fxE(u.date) + ' · 지침 ' + fxE(u.v) + (u.diff != null ? ' · 지난번보다 ' + (u.diff >= 0 ? '+' : '') + fxE(u.diff) : (u.swap ? ' · 계량기 교체(새 시작)' : ' · 첫 검침')) + '</div>' + (u.flag ? '<div class="m warn-t">' + fxE(u.flag) + '</div>' : '') + '</div>' + (u.flag ? '<span class="fx-st s1">확인</span>' : '<span class="fx-s">›</span>') + '</div>';
  }).join('') + '</div>' : (typeof ui3Empty === 'function' ? ui3Empty('zap', '아직 검침 기록이 없어요', '검침 넣기로 첫 사진을 남겨 보세요') : '');
  fxSheet(h);
}
function mrNew(ho, dong, kind) {
  MRD.photo = null; MRD.ocr = '';
  var h = '<div class="fx-h">검침 넣기</div>' +
    '<div style="display:flex;gap:8px"><div style="flex:0 0 34%"><label class="fx-l" for="mr-dong">동 (선택)</label><input class="fx-in" id="mr-dong" inputmode="numeric" value="' + fxE(dong || '') + '"></div><div style="flex:1"><label class="fx-l" for="mr-ho">호실</label><input class="fx-in" id="mr-ho" inputmode="numeric" placeholder="예: 1203" value="' + fxE(ho || '') + '"></div></div>' +
    '<span class="fx-l">종류</span><div class="fx-ch" id="mr-kind">' + ['전기', '수도', '가스', '난방', '온수', '냉방'].map(function (k) { return '<button type="button" class="' + ((kind || '전기') === k ? 'on' : '') + '" onclick="fxChip(this)">' + k + '</button>'; }).join('') + '</div>' +
    '<label class="fx-l" for="mr-date">검침 날짜</label><input class="fx-in" id="mr-date" type="date" value="' + fxToday() + '">' +
    '<button type="button" class="fx-sec" onclick="document.getElementById(\'mr-file\').click()">' + fxIc(FX_IC.cam) + '<span id="mr-pn">계량기 사진 찍기</span></button><input type="file" id="mr-file" accept="image/*" capture="environment" style="display:none" onchange="mrPhoto(this)">' +
    '<label class="fx-l" for="mr-v">지침</label><input class="fx-in" id="mr-v" inputmode="decimal" placeholder="사진을 찍으면 읽어서 넣어요"><div class="fx-note" id="mr-hint">사진에서 읽은 숫자는 틀릴 수 있어요. 계량기와 같은지 확인해 주세요.</div>' +
    (mrSwapOk() ? '<label class="fx-s mr-swap" style="display:flex;gap:6px;align-items:center;margin:6px 0"><input type="checkbox" id="mr-swap"> 계량기를 새로 바꿨어요 (이 숫자부터 새로 셈)</label>' : '') +
    '<div id="mr-cmp"></div><button class="fx-cta" onclick="mrCheck()">확인</button><div style="text-align:center"><button class="fx-link" onclick="meterOpen()">목록으로</button></div>';
  fxSheet(h);
}
function mrVals() { var g = function (id) { return ((document.getElementById(id) || {}).value || '').trim(); }, k = document.querySelector('#mr-kind button.on'); return { dong: g('mr-dong'), ho: g('mr-ho'), kind: k ? k.textContent : '전기', date: g('mr-date'), value: g('mr-v'), memo: (document.getElementById('mr-swap') || {}).checked ? '계량기 교체' : '' }; }
function mrSwapOk() { try { return typeof window.__svAtLeast !== 'function' || !!window.__svAtLeast('20261219e'); } catch (e) { return false; } }
function mrPhoto(inp) {
  var f = inp.files && inp.files[0]; if (!f) return;
  var img = new Image(), rd = new FileReader();
  rd.onload = function () { img.onload = function () { var c = document.createElement('canvas'), s = Math.min(1, 1600 / Math.max(img.width, img.height)); c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); MRD.photo = c.toDataURL('image/jpeg', 0.85).split(',')[1]; var n = document.getElementById('mr-pn'); if (n) n.textContent = '사진 읽는 중'; mrRun('datMeterRead', { b64: MRD.photo, mime: 'image/jpeg' }, function (r) { if (n) n.textContent = '사진을 다시 찍기'; var v = document.getElementById('mr-v'); if (v && r.value) v.value = r.value; var hn = document.getElementById('mr-hint'); if (hn) hn.textContent = (r.value ? r.how + '로 ' + r.value + '을(를) 읽었어요. ' : '숫자를 읽지 못했어요. ') + '계량기와 같은지 확인해 주세요.'; }); }; img.src = rd.result; };
  rd.readAsDataURL(f);
}
function mrCheck() {
  var v = mrVals(); if (!v.ho) { toast('호실을 넣어 주세요'); return; } if (!v.value) { toast('지침을 넣어 주세요'); return; }
  mrRun('datMeterCheck', v, function (x) {
    var box = document.getElementById('mr-cmp'); if (!box) return;
    box.innerHTML = '<div class="mr-cmp"><div><b>' + (x && x.prev != null ? fxE(x.prevRaw || x.prev) : '없음') + '</b><span>지난 검침' + (x && x.prevDate ? ' ' + fxE(x.prevDate.slice(5)) : '') + '</span></div><div><b>' + fxE(v.value) + '</b><span>이번</span></div><div><b>' + (x && x.diff != null ? (x.diff >= 0 ? '+' : '') + fxE(x.diff) : '-') + '</b><span>차이' + (x && x.days ? ' · ' + x.days + '일' : '') + '</span></div></div>' + (x && x.flag ? '<div class="mr-w">' + fxE(x.flag) + '</div>' : '');
    var b = document.querySelector('#mr-cmp + .fx-cta'); if (b) { b.textContent = '저장'; b.onclick = mrSave; }
  });
}
function mrSave() { var v = mrVals(); if (MRD.photo) v.b64 = MRD.photo; mrRun('datMeterSave', v, function (r) { MRD.list = r.list; toast('검침을 저장했어요'); mrUnit(v.ho, v.dong); }); }
function mrUnit(ho, dong) {
  MRD.ho = ho; MRD.dong = dong || '';
  mrRun('datMeterHist', { ho: ho, dong: dong || '' }, function (r) {
    var h = '<div class="fx-h">' + fxE((r.dong ? String(r.dong).replace(/동$/, '') + '동 ' : '') + r.ho + '호') + ' 검침</div>';
    h += (r.kinds || []).map(function (k) { return '<div class="fx-l" style="margin-top:12px">' + fxE(k.kind) + '</div>' + k.hist.map(function (x) { return '<div class="mr-u" style="cursor:default"><div class="tx"><b>' + fxE(x.raw) + '</b><div class="m">' + fxE(x.date) + (x.diff != null ? ' · ' + (x.diff >= 0 ? '+' : '') + fxE(x.diff) + (x.days ? ' (' + x.days + '일)' : '') : (x.swap ? ' · 계량기 교체(새 시작)' : ' · 첫 검침')) + (x.photo ? ' · 사진 있음' : '') + '</div>' + (x.flag ? '<div class="m warn-t">' + fxE(x.flag) + '</div>' : '') + '</div><button type="button" class="fx-link" onclick="mrDel(\''+EJ(x.id) + '\')">지우기</button></div>'; }).join(''); }).join('');
    h += '<button class="fx-cta" onclick="mrNew(MRD.ho,MRD.dong)">이 호실 검침 넣기</button><div style="text-align:center"><button class="fx-link" onclick="meterOpen()">목록으로</button></div>';
    fxSheet(h);
  });
}
function mrDel(id) { uiConfirm({ title: '이 검침 기록을 지울까요?', msg: '사진 파일은 드라이브에 남아요.', ok: '삭제', danger: true }, function () { mrRun('datMeterDel', { id: id }, function (r) { MRD.list = r; toast('지웠어요'); mrUnit(MRD.ho, MRD.dong); }); }); }
(function () {
  try {
    if (typeof feeSettle !== 'function') return; var _fs = feeSettle;
    feeSettle = function () {
      _fs();
      var ho = document.getElementById('st-ho'); if (!ho) return;
      var hint = document.createElement('div'); hint.className = 'mt'; hint.id = 'st-mr'; hint.style.margin = '4px 0 0'; ho.closest('.fee-row').parentNode.insertBefore(hint, ho.closest('.fee-row').nextSibling);
      var fill = function () {
        var h = ho.value.trim(); if (!/^\d{1,5}$/.test(h)) return; var dg = (document.getElementById('st-dong') || {}).value || '';
        mrRun('datMeterSettle', { ho: h, dong: dg }, function (o) {
          var put = function (id, v) { var e = document.getElementById(id); if (e && !e.value && v !== '' && v != null) e.value = v; };
          var t = [];
          if (o['전기']) { put('st-ep', o['전기'].prev); put('st-ec', o['전기'].cur); t.push('전기 ' + (o['전기'].prev ? o['전기'].prev + '(' + o['전기'].prevDate.slice(5) + ') → ' : '') + o['전기'].cur + '(' + o['전기'].curDate.slice(5) + ')'); }
          if (o['수도']) { put('st-wp', o['수도'].prev); put('st-wc', o['수도'].cur); t.push('수도 ' + (o['수도'].prev ? o['수도'].prev + '(' + o['수도'].prevDate.slice(5) + ') → ' : '') + o['수도'].cur + '(' + o['수도'].curDate.slice(5) + ')'); }
          hint.textContent = t.length ? '세대 검침에서 넣었어요: ' + t.join(' · ') + '. 퇴거일 검침이 아니면 고쳐 주세요.' : ''; var fl = ['전기', '수도'].filter(function (k) { return o[k] && o[k].swap; }); if (fl.length) hint.textContent += ' ' + fl.join('·') + ': ' + o[fl[0]].flag;
        });
      };
      ho.addEventListener('change', fill); ho.addEventListener('blur', fill);
    };
  } catch (e) {}
})();

var ASK = { q: '', r: null };
function askOpen(q) {
  q = String(q == null ? ((document.getElementById('ask-q') || {}).value || '') : q).trim(); if (!q) { toast('찾을 말을 넣어 주세요'); return; }
  ASK.q = q; fxCss(); askCss(); fxSheet('<div class="fx-h">기록 물어보기</div><div class="fx-s">' + fxE(q) + '</div><div class="ui3-sk" style="height:64px;margin-top:12px;border-radius:12px;background:var(--bg)"></div><div class="ui3-sk" style="height:64px;margin-top:8px;border-radius:12px;background:var(--bg)"></div>');
  var sq = ASK.sq = (ASK.sq || 0) + 1; ASK.ok = 0;
  mrRun('datAsk', { q: q }, function (r) { if (ASK.sq !== sq) return; ASK.ok = sq; ASK.r = r; askDraw(); });
  setTimeout(function () { if (ASK.sq !== sq || ASK.ok === sq) return; var h = [].slice.call(document.querySelectorAll('.fx-h')).filter(function (x) { return x.textContent === '기록 물어보기'; }).pop(); if (!h || !h.parentNode || !h.parentNode.querySelector('.ui3-sk')) return;
    fxSheet('<div class="fx-h">기록 물어보기</div><div class="fx-s">' + fxE(q) + ' · 답을 받지 못했어요</div><div class="fx-note">인터넷 연결을 확인한 뒤 다시 찾아 주세요.</div><button class="fx-sec" id="ask-again" onclick="askOpen(ASK.q)">다시 찾기</button>'); }, 20000);
}
function askMore(cat) { mrRun('datAsk', { q: ASK.q, more: cat }, function (r) { ASK.r = r; askDraw(cat); }); }
function askCss() { if (document.getElementById('ask-css')) return; var s = document.createElement('style'); s.id = 'ask-css'; s.textContent = '#ask-box{display:flex;gap:8px;margin:0 0 12px}#ask-box input{flex:1;min-width:0}#ask-box button{flex:none;min-width:64px}.ask-g{margin-top:16px}.ask-g h3{font-size:15px;font-weight:700;margin:0 0 4px;color:var(--tx)}.ask-r{display:flex!important;gap:12px;padding:12px 0!important;border:0!important;border-top:1px solid var(--ln)!important;border-radius:0!important;cursor:pointer;min-height:44px!important;width:100%;background:transparent!important;box-shadow:none!important;text-align:left!important;color:var(--tx)!important;font:inherit!important;font-weight:400!important;justify-content:flex-start!important}.ask-r:first-of-type{border-top:0}.ask-r .d{flex:0 0 76px;font-size:12.5px;color:var(--mu,#6B7280)}.ask-r .t{flex:1;min-width:0;font-size:14px;color:var(--tx);line-height:1.45;word-break:keep-all}.ask-q{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.ask-q span{font-size:12.5px;padding:4px 10px;border-radius:999px;background:var(--bg);color:var(--mu,#6B7280)}.ask-ai{border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:12px;background:var(--card)}.ask-ai .lab{font-size:12.5px;font-weight:600;color:#0F766E}.ask-ai p{margin:4px 0 0;font-size:14px;line-height:1.6;color:var(--tx)}.ask-ai ol{margin:8px 0 0;padding-left:20px;font-size:12.5px;color:var(--mu,#6B7280)}'; document.head.appendChild(s); }
function askDraw(focus) {
  var r = ASK.r; if (!r) return; var Q = r.q || {};
  var chips = [Q.ho ? Q.ho + '호' : '', Q.from ? (Q.from === Q.to ? Q.from : Q.from + ' ~ ' + Q.to) : '', (Q.cats || []).join(' · '), Q.st].concat(Q.words || []).filter(Boolean);
  var h = '<div class="fx-h">기록 물어보기</div><div class="fx-s">' + fxE(r.q.q) + ' · ' + (r.total ? r.total + '건' : '찾은 기록 없음') + '</div>' + (chips.length ? '<div class="ask-q" aria-label="이렇게 찾았어요">' + chips.map(function (c) { return '<span>' + fxE(c) + '</span>'; }).join('') + '</div>' : '');
  if (r.ai && r.total) h += '<button class="fx-sec" id="ask-sum" onclick="askSum()">' + fxIc(FX_IC.list) + '요약해 줘</button><div class="fx-note">누르면 찾은 기록에서 전화번호·이름·메일을 가린 글만 이 현장에 설정한 AI로 보내요.</div><div id="ask-ai"></div>';
  h += (r.groups || []).map(function (g) {
    return '<div class="ask-g"><h3>' + fxE(g.cat) + ' ' + g.n + '건</h3>' + g.rows.map(function (x, i) { return '<button type="button" class="ask-r" onclick="askGo(\''+EJ(g.cat) + '\',' + i + ')"><span class="d">' + fxE(x.d) + '</span><span class="t">' + fxE(x.t) + (x.s ? ' <span class="fx-st ' + (/완료|정정/.test(x.s) ? 's2' : /지남/.test(x.s) ? 's3' : 's1') + '">' + fxE(x.s) + '</span>' : '') + '</span></button>'; }).join('') + (g.more ? '<button type="button" class="fx-link" onclick="askMore(\''+EJ(g.cat) + '\')">더 보기</button>' : '') + '</div>';
  }).join('');
  if (!r.total) h += (typeof ui3Empty === 'function' ? ui3Empty('search', '찾은 기록이 없어요', '호실(1203), 기간(지난달·3개월·2026-10), 종류(민원·지적·검침), 상태(미결·완료)로 찾아보세요') : '');
  fxSheet(h);
  if (focus) { try { var t = [].slice.call(document.querySelectorAll('.ask-g h3')).filter(function (x) { return x.textContent.indexOf(focus) === 0; })[0]; if (t) t.scrollIntoView({ block: 'start' }); } catch (e) {} }
}
function askGo(cat, i) {
  var g = (ASK.r.groups || []).filter(function (x) { return x.cat === cat; })[0], x = g && g.rows[i]; if (!x) return; var o = x.open || {};
  try {
    if (o.kind === 'find') { fxRun('datFindRec', { id: o.id }, function (r) { FXD.cur = r; FXD.f = '전체'; fxRecDraw(); }); return; }
    if (o.kind === 'meter') return mrUnit(o.ho, o.dong);
    if (o.kind === 'card' && typeof cardOpen === 'function') { if (typeof phClose === 'function') phClose(); return cardOpen(); }
    if (o.kind === 'jn' && typeof jnOpen === 'function') { if (typeof phClose === 'function') phClose(); return jnOpen(); }
    if ((o.kind === 'cw' || o.kind === 'cal') && typeof tab === 'function') { if (typeof phClose === 'function') phClose(); tab(o.kind); return; }
    if (o.kind === 'unit') return askOpen(o.ho + '호');
  } catch (e) {}
  fxSheet('<div class="fx-h">' + fxE(cat) + '</div><div class="fx-s">' + fxE(x.d) + '</div><p style="font-size:15px;line-height:1.6;color:var(--tx)">' + fxE(x.t) + '</p>' + (x.s ? '<span class="fx-st s1">' + fxE(x.s) + '</span>' : '') + '<div class="fx-note">' + (o.kind === 'legal' ? '법정 기한은 관리 화면 일정에서 고칠 수 있어요.' : '') + '</div><button class="fx-link" onclick="askDraw()">결과로 돌아가기</button>');
}
function askSum() {
  var b = document.getElementById('ask-sum'); if (b) { b.disabled = true; b.lastChild.textContent = '정리하는 중'; }
  mrRun('datAskSum', { q: ASK.q, go: 'Y' }, function (r) {
    var box = document.getElementById('ask-ai'); if (b) b.remove(); if (!box) return;
    box.innerHTML = '<div class="ask-ai"><div class="lab">AI가 정리했어요 · 틀릴 수 있어요</div><p>' + fxE(r.text) + '</p><div class="fx-note" style="margin-top:8px">근거로 보낸 기록 ' + r.sent + '건 (가린 글)</div><ol>' + (r.cites || []).slice(0, 12).map(function (c) { return '<li>' + fxE(String(c).replace(/^\[\d+\]\s*/, '')) + '</li>'; }).join('') + '</ol></div>';
  });
}
function askBox() {
  try {
    var home = document.getElementById('p-home'); if (!home || document.getElementById('ask-box')) return; askCss();
    var d = document.createElement('form'); d.id = 'ask-box'; d.setAttribute('role', 'search'); d.onsubmit = function (e) { e.preventDefault(); askOpen(); };
    d.innerHTML = '<label for="ask-q" class="ux-sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">기록 물어보기</label><input id="ask-q" type="search" enterkeyhint="search" autocomplete="off" placeholder="예: 1203호 지난달 민원" aria-label="기록 물어보기"><button type="submit">찾기</button>';
    var s = document.getElementById('fx-alert') || document.getElementById('fx-valert'); home.insertBefore(d, home.firstChild);
  } catch (e) {}
}
(function () {
  try { if (typeof FV === 'object' && FV) { FV.meter = ['⚡', '세대 검침', function () { meterOpen(); }]; FV.ask = ['🔍', '기록 물어보기', function () { if (typeof tab === 'function') tab('home'); setTimeout(function () { askBox(); var bx = document.getElementById('ask-box'); if (bx) bx.classList.add('sx-show'); var q = document.getElementById('ask-q'); if (q) { q.scrollIntoView({ block: 'center' }); q.focus(); } }, 300); }]; } } catch (e) {}
  setTimeout(askBox, 300); setInterval(askBox, 2000);
})();

(function () {
  try {
    var _of = fxOf;
    fxOf = function (i) {
      FXD.lastOf = null;
      var _sh = fxSheet; fxSheet = function (h) { fxSheet = _sh; try { var r = FXD.lastOf; if (r && r.hwpx) h = h.replace('</div><div class="fx-warn">', '</div><div class="fx-note">' + fxE(r.note || '') + (r.more ? ' ' + fxE(r.more) : '') + '</div><div class="fx-warn">') + '<button class="fx-cta" onclick="window.open(FXD.lastOf.hwpx)">한글 파일 받기</button>'; else if (r && r.more) h = h.replace('<div class="fx-warn">', '<div class="fx-note">' + fxE(r.more) + '</div><div class="fx-warn">'); } catch (e) {} return _sh(h); };
      var _run = fxRun; fxRun = function (a, p, ok) { fxRun = _run; return _run(a, p, function (r) { if (a === 'datFindOf') FXD.lastOf = r; ok(r); }); };
      _of(i);
    };
    var _home = fxHome;
    fxHome = function () {
      _home();
      try {
        var F = (FXD.list && FXD.list.fireForms) || []; if (!F.length) return; var bx = document.querySelector('.ph-bx .fx-cta, .uid-sh .fx-cta'); var host = bx ? bx.parentNode : null; if (!host || host.querySelector('#fx-fire')) return;
        var d = document.createElement('div'); d.id = 'fx-fire'; d.innerHTML = '<span class="fx-l">월간 소방안전관리 업무수행기록</span>' + F.map(function (n, i) { return '<button class="fx-sec" data-i="' + i + '">' + fxIc(FX_IC.file) + fxE(n) + '에 지난달 기록 채우기</button>'; }).join('') + '<div class="fx-note">업무일지의 소방 관련 기록을 등록한 서식 원본의 칸에만 채워요. 서식 모양은 바꾸지 않아요.</div>';
        d.addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (!b) return; var n = F[+b.getAttribute('data-i')]; uiConfirm({ title: n + '에 채울까요?', help: '지난달 업무일지에서 소방 관련 기록을 모아 맞는 칸에만 채워요. 다 채운 뒤 내용을 꼭 확인하고 서명해 주세요.', ok: '채우기' }, function () { fxRun('datFireOf', { form: n }, function (r) { toast('서식에 ' + (r.used || []).length + '칸을 채웠어요'); fxSheet('<div class="fx-h">서식을 채웠어요</div><div class="fx-s">' + fxE(r.ym || '') + ' · 채운 칸: ' + fxE((r.used || []).join(', ')) + '</div>' + (r.note ? '<div class="fx-note">' + fxE(r.note) + '</div>' : '') + '<div class="fx-warn">빈 칸·서명은 직접 확인해서 채워 주세요.</div>' + (r.hwpx ? '<button class="fx-cta" onclick="window.open(\''+EJ(r.hwpx) + '\')">한글 파일 받기</button>' : r.url ? '<button class="fx-cta" onclick="window.open(\''+EJ(r.url) + '\')">서식 열기</button>' : '') + '<button class="fx-link" onclick="fxHome()">목록으로</button>'); }); }); });
        host.appendChild(d);
      } catch (e) {}
    };
  } catch (e) {}
})();
(function () {
  try {
    if (typeof paidSec !== 'function' || typeof PAIDV === 'undefined') return;
    paidSec = function () { var g = document.getElementById('fv-grid'); if (!g || typeof FAV === 'undefined' || !FAV) return; g.insertAdjacentHTML('beforeend', '<div class="paid-h" style="grid-column:1/-1">서류 만들기</div>' + PAIDV.map(function (p, i) { return '<button class="fv paid" onclick="paidGo(' + i + ')"><b>' + p[0] + '</b><span>' + E(p[1]) + '</span></button>'; }).join('')); };
  } catch (e) {}
})();

var CWP = { t: 0, last: '', r: null, i: -1 };
function cwpCss() { if (document.getElementById('cwp-css')) return; var s = document.createElement('style'); s.id = 'cwp-css'; s.textContent = '.cwp-strip{min-height:44px;margin-top:8px;display:flex;align-items:center}.cwp-btn{display:flex!important;align-items:center;gap:8px;width:100%;min-height:44px!important;border:1px solid var(--ln)!important;border-radius:12px!important;background:var(--card)!important;color:var(--tx)!important;font-size:14px!important;font-weight:600;padding:0 12px!important;text-align:left;box-shadow:none!important}.cwp-btn .n{flex:1;min-width:0}.cwp-btn .m{font-size:12.5px;color:var(--mu,#6B7280);font-weight:500}.cwp-0{font-size:12.5px;color:var(--mu,#6B7280);padding:0 4px}.cwp-r{padding:12px 0;border-top:1px solid var(--ln)}.cwp-r:first-of-type{border-top:0}.cwp-r .h{font-size:12.5px;color:var(--mu,#6B7280)}.cwp-r .t{font-size:14px;color:var(--tx);margin-top:2px;line-height:1.5;word-break:keep-all}.cwp-r .a{font-size:14px;color:var(--tx);margin-top:4px}.cwp-r .a b{font-weight:600;color:#0F766E}.cwp-rc{display:inline-block;font-size:12px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(217,119,6,.14);color:#B45309;margin-left:4px}.cwp-rb{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.cwp-rb button{min-height:40px!important}@media (prefers-color-scheme:dark){.cwp-rc{color:#FBBF24}}'; document.head.appendChild(s); }
function cwpRun(a, p, ok) { (typeof ajRun === 'function' ? ajRun : run)(a, p, ok); }
function cwpE(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function cwpLine(r) {
  if (!r) return '';
  if (!r.n && !r.link.length) return '<div class="cwp-0">' + (r.ho ? '이 호실은 처음 접수된 민원이에요' : '비슷한 예전 민원이 없어요') + '</div>';
  return '<button type="button" class="cwp-btn" onclick="cwpOpen()"><span class="n">이전 조치 ' + (r.same.length + r.sim.length) + '건' + (r.recur ? '<span class="cwp-rc">재발 · 이 호실 ' + cwpE(r.cat) + ' ' + r.recur.n + '번째</span>' : '') + '<div class="m">' + cwpE([r.same.length ? '같은 호실 ' + r.same.length : '', r.sim.length ? '비슷한 민원 ' + r.sim.length : '', r.link.length ? '관련 기록 ' + r.link.length : ''].filter(Boolean).join(' · ')) + '</div></span><span class="m">›</span></button>';
}
function cwpFetch(ho, text, no, box) {
  var key = [ho, text, no].join('|'); if (key === CWP.last && CWP.r) { box.innerHTML = cwpLine(CWP.r); return; } CWP.last = key;
  if (!ho && String(text || '').trim().length < 2) { box.innerHTML = ''; return; }
  cwpRun('datCwPrev', { ho: ho, text: text, no: no || '' }, function (r) { if (CWP.last !== key) return; CWP.r = r; box.innerHTML = cwpLine(r); });
}
function cwpHook() {
  var x = document.getElementById('cw-x'), ho = document.getElementById('cw-ho'); if (!x || x.__cwp) return; x.__cwp = 1; cwpCss();
  var box = document.createElement('div'); box.className = 'cwp-strip'; box.id = 'cwp-reg'; box.setAttribute('aria-live', 'polite'); x.parentNode.insertBefore(box, x.nextSibling);
  var go = function () { clearTimeout(CWP.t); CWP.t = setTimeout(function () { CWP.i = -1; cwpFetch((ho && ho.value || '').trim(), (x.value || '').trim(), '', box); }, 450); };
  x.addEventListener('input', go); if (ho) ho.addEventListener('input', go);
}
function cwpOpen() {
  var r = CWP.r; if (!r) return; cwpCss();
  var row = function (x) {
    return '<div class="cwp-r"><div class="h">' + cwpE(x.d) + (x.ho ? ' · ' + cwpE(x.ho) + '호' : '') + ' · ' + cwpE(x.st) + (x.days != null ? ' · ' + x.days + '일 걸림' : '') + (x.recur ? '<span class="cwp-rc">재발</span>' : '') + '</div><div class="t">' + cwpE(x.t) + '</div>' +
      (x.act ? '<div class="a"><b>조치</b> ' + cwpE(x.act) + (x.who ? ' · ' + cwpE(x.who) : '') + '</div>' : '<div class="a" style="color:var(--mu,#6B7280)">조치 기록 없음</div>') +
      '<div class="cwp-rb">' + (x.act ? '<button type="button" class="m sm" onclick="cwpUse(\'' + cwpE(x.no) + '\')">이 조치 그대로 쓰기</button>' : '') + (x.vendor && x.vendor.tel ? '<a class="m sm" style="display:inline-flex;align-items:center;min-height:40px;padding:0 12px;border:1px solid var(--ln);border-radius:12px;text-decoration:none;color:var(--tx)" href="tel:' + cwpE(String(x.vendor.tel).replace(/[^\d+]/g, '')) + '">우리 거래 업체 ' + cwpE(x.vendor.company) + ' 전화</a>' : '') + '</div></div>';
  };
  var h = '<div class="fx-h" style="font-size:17px;font-weight:700">이전 조치</div><div class="fx-s" style="font-size:12.5px;color:var(--mu,#6B7280)">' + cwpE([r.ho ? r.ho + '호' : '', r.cat].filter(Boolean).join(' · ')) + (r.recur ? ' · 최근 ' + r.recur.days + '일 안에 같은 일이 있었어요' : '') + '</div>';
  if (r.ai && (r.same.length + r.sim.length)) h += '<button class="m" id="cwp-ai" style="width:100%;margin-top:12px" onclick="cwpSum()">비슷한 사례 정리해 줘</button><div class="mt" style="font-size:12.5px">누르면 전화번호·이름·메일을 가린 기록만 설정한 AI로 보내요.</div><div id="cwp-aib"></div>';
  h += (r.same.length ? '<h3 style="font-size:15px;margin:16px 0 4px">같은 호실 ' + r.same.length + '건</h3>' + r.same.map(row).join('') : '') + (r.sim.length ? '<h3 style="font-size:15px;margin:16px 0 4px">비슷한 민원 ' + r.sim.length + '건</h3>' + r.sim.map(row).join('') : '') +
    (r.link.length ? '<h3 style="font-size:15px;margin:16px 0 4px">이 호실 관련 기록</h3>' + r.link.map(function (l) { return '<div class="cwp-r"><div class="h">' + cwpE(l.d) + ' · ' + cwpE(l.src) + (l.st ? ' · ' + cwpE(l.st) : '') + '</div><div class="t">' + cwpE(l.t) + '</div></div>'; }).join('') : '') +
    (!r.n && !r.link.length ? '<div class="cwp-0" style="padding:16px 0">' + (r.ho ? '이 호실은 처음 접수된 민원이에요' : '비슷한 예전 민원이 없어요') + '</div>' : '');
  (typeof phSheet === 'function' ? phSheet : mOpen)(h);
}
function cwpUse(no) {
  var x = (CWP.r.same.concat(CWP.r.sim)).filter(function (y) { return String(y.no) === String(no); })[0]; if (!x) return;
  var t = CWP.i >= 0 ? document.getElementById('cwn' + CWP.i) : null;
  if (t) { t.value = x.act; try { if (typeof phClose === 'function') phClose(); } catch (e) {} t.focus(); toast('조치 내용을 넣었어요. 고쳐서 저장해 주세요'); return; }
  try { navigator.clipboard.writeText(x.act).then(function () { toast('조치 내용을 복사했어요'); }, function () { toast(x.act, 6000); }); } catch (e) { toast(x.act, 6000); }
}
function cwpSum() { var b = document.getElementById('cwp-ai'); if (b) { b.disabled = true; b.textContent = '정리하는 중'; } var q = CWP.last.split('|'); cwpRun('datCwPrevSum', { ho: q[0], text: q[1], no: q[2], go: 'Y' }, function (r) { if (b) b.remove(); var bx = document.getElementById('cwp-aib'); if (bx) bx.innerHTML = '<div style="border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:12px"><div style="font-size:12.5px;font-weight:600;color:#0F766E">AI가 정리했어요 · 틀릴 수 있어요</div><p style="margin:4px 0 0;font-size:14px;line-height:1.6">' + cwpE(r.text) + '</p><div class="mt" style="font-size:12.5px;margin-top:6px">근거로 보낸 기록 ' + r.sent + '건 (가린 글)</div></div>'; }); }
(function () {
  try {
    if (typeof cwOpen === 'function') {
      var _o = cwOpen;
      cwOpen = function (i) {
        var r = _o.apply(this, arguments);
        try { var x = C[i], f = document.getElementById('cwf' + i); if (x && f && !f.querySelector('.cwp-strip')) { cwpCss(); var box = document.createElement('div'); box.className = 'cwp-strip'; var n = document.getElementById('cwn' + i); n.parentNode.insertBefore(box, n.nextSibling); CWP.i = i; CWP.last = ''; cwpFetch(x.ho || '', x.t || '', x.no, box); } } catch (e) {}
        return r;
      };
    }
  } catch (e) {}
  setTimeout(cwpHook, 500); setInterval(cwpHook, 2500);
})();
var GDS = { r: null };
function ugdList(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdList"].apply(t,a)})}
function ugdBody(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdBody"].apply(t,a)})}
function ugdCss(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdCss"].apply(t,a)})}
function ugdSection(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdSection"].apply(t,a)})}
function ugdEm(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdEm"].apply(t,a)})}
function ugdLoad(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdLoad"].apply(t,a)})}
function ugdCheck(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdCheck"].apply(t,a)})}
function ugdEdit(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdEdit"].apply(t,a)})}
function ugdReset(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdReset"].apply(t,a)})}
function ugdRedraw(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdRedraw"].apply(t,a)})}
function ugdPick(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdPick"].apply(t,a)})}
function ugdOpen(){var a=arguments,t=this;return __lz("guide",function(){return window["ugdOpen"].apply(t,a)})}
(function () {
  try {
    var _po = cwpOpen;
    cwpOpen = function () {
      var r = CWP.r; if (!r) return; ugdCss(); var q = CWP.last.split('|');
      ugdLoad(q[1] || '', r.cat || '', '', function (g) {
        _po();
        try {
          var root = document.querySelector('.ph-bx,#mbox') || document.body, first = root.querySelector('.fx-h');
          if (first) first.insertAdjacentHTML('afterend', ugdEm(g));
          root.insertAdjacentHTML('beforeend', ugdSection(g));
        } catch (e) {}
      });
    };
    if (typeof FV === 'object' && FV && !FV.sguide) FV.sguide = ['📖', '해결방법', function () { ugdPick(); }];
  } catch (e) {}
})();
(function () {
  try {
    var _l = cwpLine;
    cwpLine = function (r) { var h = _l(r); if (r && !r.n && !r.link.length && r.gk) h = '<button type="button" class="cwp-btn" onclick="cwpOpen()"><span class="n">보편적 해결방법<div class="m">' + cwpE(r.gk) + '</div></span></button>'; return h; };
  } catch (e) {}
  try {
    if (typeof eqOpen === 'function') { var _e = eqOpen; eqOpen = function (c) { var r = _e.apply(this, arguments); setTimeout(function () { try { var b = document.getElementById('eq-box'); if (!b || b.querySelector('.gd-eq') || !b.querySelector('.it.r')) return; var t = (b.querySelector('.it.r').innerText || '').slice(0, 200); cwpRun('datGuide', { text: t }, function (g) { if (!g || !g.guide || b.querySelector('.gd-eq')) return; ugdCss(); cwpCss(); GDS.r = g; var d = document.createElement('div'); d.className = 'cwp-strip gd-eq'; d.innerHTML = '<button type="button" class="cwp-btn" onclick="ugdOpen(\'' + cwpE(g.guide.key) + '\')"><span class="n">보편적 해결방법<div class="m">' + cwpE(g.guide.title) + '</div></span></button>'; var it = b.querySelector('.it.r'); it.parentNode.insertBefore(d, it.nextSibling); }); } catch (e) {} }, 400); return r; }; }
  } catch (e) {}
  try {
    if (typeof emShow === 'function') { var _s = emShow; emShow = function (i) { var r = _s.apply(this, arguments); try { var m = EM.man[i], b = document.getElementById('em-box'); if (m && b) cwpRun('datGuide', { text: [m.sit, m.sub].join(' ') }, function (g) { if (!g || !g.guide || b.querySelector('.gd-eq')) return; ugdCss(); cwpCss(); GDS.r = g; b.insertAdjacentHTML('beforeend', '<div class="cwp-strip gd-eq"><button type="button" class="cwp-btn" onclick="ugdOpen(\'' + cwpE(g.guide.key) + '\')"><span class="n">보편적 해결방법 · 처리 뒤 정리용<div class="m">' + cwpE(g.guide.title) + '</div></span></button></div>'); }); } catch (e) {} return r; }; }
  } catch (e) {}
})();

var LV = { r: null, cat: '', group: '공사·점검', paid: null, rate: {}, rr: 0 };
var LV_MAP = { naver: { name: '네이버 지도', url: 'https://map.naver.com/p/search/{q}' }, kakao: { name: '카카오맵', url: 'https://map.kakao.com/?q={q}' } };
var LV_NEAR = { '공사·점검': ['철물점', '열쇠', '유리·샷시', '페인트', '전기공사', '설비공사', '방수공사', '소방시설'], '물품 구매': ['철물점', '건재상', '전기자재', '배관자재', '소방용품', '공구', '청소용품', '사무용품'] };
var LV_NEAR_CAT = { '소방점검': '소방시설', '전기': '전기공사', '기계설비': '설비공사', '방수': '방수공사', '열쇠': '열쇠', '유리·샷시': '유리·샷시', '도장': '페인트', '전기자재': '전기자재', '배관·설비자재': '배관자재', '소방용품': '소방용품', '청소·위생용품': '청소용품', '공구': '공구', '사무용품': '사무용품' };
function lvE(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
var LV_PH = 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z';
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
function capOpen(){var a=arguments,t=this;return __lz("ntf",function(){return window["capOpen"].apply(t,a)})}
function capPct(){var a=arguments,t=this;return __lz("ntf",function(){return window["capPct"].apply(t,a)})}
function capDraw(){var a=arguments,t=this;return __lz("ntf",function(){return window["capDraw"].apply(t,a)})}
function capPhoto(){var a=arguments,t=this;return __lz("ntf",function(){return window["capPhoto"].apply(t,a)})}
function ntfTopic() {
  try { var A = window.FacAndroid; if (!A || typeof A.pushTopic !== 'function' || typeof A.pushToken !== 'function') return; var t = A.pushToken(); if (!t) return;
    run('pushTopic', { token: t }, function (x) { try { if (x && x.topic) A.pushTopic(x.topic, x.tag, x.mute || ''); } catch (e) {} }); } catch (e) {}
}

(function () {
  try { if (typeof FV === 'object' && FV) { if (!FV.ntf) FV.ntf = ['🔔', '알림 방법', function () { ntfOpen(); }]; if (!FV.cap) FV.cap = ['💽', '용량과 계정', function () { capOpen(); }]; } } catch (e) {}
  setTimeout(ntfTopic, 4000);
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

function shareText(){var a=arguments,t=this;return __lz("share",function(){return window["shareText"].apply(t,a)})}
function shareOpen(){var a=arguments,t=this;return __lz("share",function(){return window["shareOpen"].apply(t,a)})}
function shareCopy(){var a=arguments,t=this;return __lz("share",function(){return window["shareCopy"].apply(t,a)})}
function shareSend(){var a=arguments,t=this;return __lz("share",function(){return window["shareSend"].apply(t,a)})}
(function () { try { if (typeof FV === 'object' && FV && !FV.share) FV.share = ['📣', '동료에게 알리기', function () { shareOpen(); }]; } catch (e) {} })();
(function () { try { if (!/iPhone|iPad|iPod/.test(navigator.userAgent || '')) return; document.addEventListener('focusin', function (e) { var t = e.target; if (!t || !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || !t.closest('.ph-bx,#mbox,.mbox')) return; setTimeout(function () { try { t.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (x) {} }, 300); }); } catch (e) {} })();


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
function telBoot() {
  try { sessionStorage.setItem('sl:sxtel', '1'); } catch (e) {}
  try { window.dispatchEvent(new Event('sl:tel')); } catch (e) {}
}
function telFav() {
  if (typeof FVE !== 'undefined' && FVE) return;
  var g = document.getElementById('fv-grid');
  if (!g || document.getElementById('fv-tel')) return;
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'fv'; b.id = 'fv-tel';
  b.setAttribute('aria-label', '전화 — 업체·비상 번호');
  b.innerHTML = '<b>📞</b><span>전화</span>';
  b.onclick = function () { telOpen(); };
  g.appendChild(b);
}
telBoot();
function telPre() {
  try {
    if (typeof __LZU === 'undefined' || typeof __LZS === 'undefined' || !__LZU || !__LZU.tel) return;
    var s = __LZS.tel || (__LZS.tel = { q: [] }); if (s.ok || s.el) return;
    var e = document.createElement('script'); e.src = __LZU.tel; e.async = true; s.el = e;
    e.onerror = function () { if (s.ok) return; var q = s.q; s.el = null; s.q = []; if (q.length) { try { __lz('tel', function () { q.forEach(function (f) { try { f(); } catch (x) {} }); }); } catch (x) {} } };
    document.head.appendChild(e);
  } catch (e) {}
}
setTimeout(telPre, 2500);
(function () {
  if (typeof favDraw !== 'function') return;
  var f0 = favDraw;
  favDraw = function () { var r = f0.apply(this, arguments); try { telFav(); } catch (e) {} return r; };
})();
function telE(){var a=arguments,t=this;return __lz("tel",function(){return window["telE"].apply(t,a)})}
function telNum(){var a=arguments,t=this;return __lz("tel",function(){return window["telNum"].apply(t,a)})}
function telKind(){var a=arguments,t=this;return __lz("tel",function(){return window["telKind"].apply(t,a)})}
function telRows(){var a=arguments,t=this;return __lz("tel",function(){return window["telRows"].apply(t,a)})}
function telPc(){var a=arguments,t=this;return __lz("tel",function(){return window["telPc"].apply(t,a)})}
function telTour(){var a=arguments,t=this;return __lz("tel",function(){return window["telTour"].apply(t,a)})}
function telToast(){var a=arguments,t=this;return __lz("tel",function(){return window["telToast"].apply(t,a)})}
function telKey(){var a=arguments,t=this;return __lz("tel",function(){return window["telKey"].apply(t,a)})}
function telApi(){var a=arguments,t=this;return __lz("tel",function(){return window["telApi"].apply(t,a)})}
function telCss(){var a=arguments,t=this;return __lz("tel",function(){return window["telCss"].apply(t,a)})}
function telOpen(){var a=arguments,t=this;return __lz("tel",function(){return window["telOpen"].apply(t,a)})}
function telLoad(){var a=arguments,t=this;return __lz("tel",function(){return window["telLoad"].apply(t,a)})}
function telRe(){var a=arguments,t=this;return __lz("tel",function(){return window["telRe"].apply(t,a)})}
function telSave(){var a=arguments,t=this;return __lz("tel",function(){return window["telSave"].apply(t,a)})}
function telShow(){var a=arguments,t=this;return __lz("tel",function(){return window["telShow"].apply(t,a)})}
function telKeyDn(){var a=arguments,t=this;return __lz("tel",function(){return window["telKeyDn"].apply(t,a)})}
function telSig(){var a=arguments,t=this;return __lz("tel",function(){return window["telSig"].apply(t,a)})}
function telOn(){var a=arguments,t=this;return __lz("tel",function(){return window["telOn"].apply(t,a)})}
function telOff(){var a=arguments,t=this;return __lz("tel",function(){return window["telOff"].apply(t,a)})}
function telClose(){var a=arguments,t=this;return __lz("tel",function(){return window["telClose"].apply(t,a)})}
function telBody(){var a=arguments,t=this;return __lz("tel",function(){return window["telBody"].apply(t,a)})}
function telRow(){var a=arguments,t=this;return __lz("tel",function(){return window["telRow"].apply(t,a)})}
function telTog(){var a=arguments,t=this;return __lz("tel",function(){return window["telTog"].apply(t,a)})}
function telFind(){var a=arguments,t=this;return __lz("tel",function(){return window["telFind"].apply(t,a)})}
function telCopy(){var a=arguments,t=this;return __lz("tel",function(){return window["telCopy"].apply(t,a)})}
function telAdmOk(){var a=arguments,t=this;return __lz("tel",function(){return window["telAdmOk"].apply(t,a)})}
function telAdm(){var a=arguments,t=this;return __lz("tel",function(){return window["telAdm"].apply(t,a)})}
function telCard(){var a=arguments,t=this;return __lz("tel",function(){return window["telCard"].apply(t,a)})}
function telPnSave(){var a=arguments,t=this;return __lz("tel",function(){return window["telPnSave"].apply(t,a)})}
function telErr(){var a=arguments,t=this;return __lz("tel",function(){return window["telErr"].apply(t,a)})}
function telMeEdit(){var a=arguments,t=this;return __lz("tel",function(){return window["telMeEdit"].apply(t,a)})}
function telMngOpen(){var a=arguments,t=this;return __lz("tel",function(){return window["telMngOpen"].apply(t,a)})}
function telMngClose(){var a=arguments,t=this;return __lz("tel",function(){return window["telMngClose"].apply(t,a)})}
function telMngDraw(){var a=arguments,t=this;return __lz("tel",function(){return window["telMngDraw"].apply(t,a)})}
function telMngSave(){var a=arguments,t=this;return __lz("tel",function(){return window["telMngSave"].apply(t,a)})}
function telPeer(){var a=arguments,t=this;return __lz("tel",function(){return window["telPeer"].apply(t,a)})}

function memLoad(){run('members',{},memDraw)}
async function memShare(i){const m=M[i];const u=m.url;const txt=m.name+'님 업무 메모 개인 링크예요. 다른 사람에게 주지 마세요.';try{if(navigator.share){navigator.share({title:'업무 메모',text:txt,url:u}).catch(async ()=>(await uiP('이 링크를 '+m.name+'님에게만 보내세요',u)));return}}catch(e){}(await uiP('이 링크를 '+m.name+'님에게만 보내세요',u))}
function memAdd(){const n=$('m-name').value.trim();if(!n){toast('이름을 넣어 주세요');return}run('memberAdd',{name:n,role:$('m-role').value,email:$('m-email').value},(S=>{const K=i=>{const a=S[i];if(!a)return;const c=a[0].value;if(c===a[1])a[0].value='';else if(a[1]&&c.indexOf(a[1])===0)a[0].value=c.slice(a[1].length).trimStart()};return r=>{K('m-name');K('m-email');memDraw(r);const i=M.findIndex(m=>m.name===n&&m.st==='사용');toast('추가했어요. 링크를 보내 주세요');if(i>=0)memShare(i)}})(['m-name','m-email'].reduce((o,i)=>{const e=$(i);if(e)o[i]=[e,e.value];return o},{})))}
async function memKick(i){const m=M[i];const why=(await uiP(m.name+' 님을 내보낼까요? 이 사람 링크가 바로 끊겨요.\n사유 (예: 퇴사)','퇴사'));if(why===null)return;run('memberKick',{row:m.row,why:why},r=>{memDraw(r);toast(m.name+' 내보냄 — 링크 끊김')})}
async function memRole(i){const m=M[i],to=m.role==='관리자'?'직원':'관리자';if(!(await uiC(m.name+' 님을 '+to+'(으)로 바꿀까요?'+(to==='관리자'?'\n관리자는 직원 추가·내보내기를 할 수 있어요':''))))return;run('memberRole',{row:m.row,role:to},r=>{memDraw(r);toast(m.name+' → '+to)})}
async function memRenew(i){const m=M[i];if(!(await uiC(m.name+' 님 링크를 새로 만들까요? 예전 링크는 끊겨요 (링크를 잃어버렸거나 남에게 넘어갔을 때)')))return;run('memberRenew',{row:m.row},r=>{memDraw(r);const j=M.findIndex(x=>x.row===m.row);if(j>=0)memShare(j)})}
async function memBack(i){const m=M[i];if(!(await uiC(m.name+' 님을 다시 추가할까요? 새 링크가 만들어져요')))return;run('memberBack',{row:m.row},r=>{memDraw(r);const j=M.findIndex(x=>x.row===m.row);if(j>=0)memShare(j)})}
function loadAll(){Object.keys(LD).forEach(k=>delete LD[k]);LD[CUR]=1;(({home:homeLoad,talk:talkLoad,cw:cwLoad,cal:load,hr:hrLoad,mem:memLoad,files:fdLoad,guide:gdLoad,stock:bkLoad,offi:ofLoad,eq:eqLoad,wp:wpLoad,em:emLoad,st:stLoad,mt:mtLoad,help:hpLoad,set:setLoad,hq:hqLoad,hqd:hqdLoad,chart:chLoad})[CUR]||homeLoad)();emPoll()}


let BOARD=null;const BK='bd1';
function bdLoad(){try{return JSON.parse(localStorage.getItem(BK)||'{}')}catch(e){return {}}}
function bdOpen(){const s=bdLoad();$('bd-p').value=s.p||'';$('bd-k').value=s.k||'';$('bd-l').value='';$('bd-c').value='';$('bd-g').value=s.g||'작업 전';$('bd').classList.remove('hide');
run('boardOpts',{},o=>{$('bd-pl').innerHTML=o.p.map(x=>'<option value="'+E(x)+'">').join('');$('bd-kl').innerHTML=o.k.map(x=>'<option value="'+E(x)+'">').join('');$('bd-ll').innerHTML=o.l.map(x=>'<option value="'+E(x)+'">').join('')})}
function bdClose(){$('bd').classList.add('hide')}
function bdShoot(){const b={p:$('bd-p').value.trim()||SITE,k:$('bd-k').value.trim(),l:$('bd-l').value.trim(),c:$('bd-c').value.trim(),g:$('bd-g').value,d:T};
if(!b.l&&!b.c){toast('위치나 내용을 적어 주세요');return}try{localStorage.setItem(BK,JSON.stringify({p:b.p,k:b.k,g:b.g}))}catch(e){}window._bd=b;$('bp').click()}
function boardify(f,b){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1600/Math.max(im.width,im.height));const W=Math.round(im.width*s),H=Math.round(im.height*s);const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0,W,H);
const rows=[['공사명',b.p],['공종',b.k],['위치',b.l],['내용',b.c],['일자',b.d+(b.g?' ('+b.g+')':'')]].filter(rw=>rw[1]);const fs=Math.max(14,Math.round(Math.min(W,H)*0.034)),lh=Math.round(fs*1.75),c1=Math.round(fs*3.6),bw=Math.min(W-20,Math.max(Math.round(W*0.5),fs*16)),bh=lh*rows.length,bx=10,by=H-bh-10;
x.fillStyle='rgba(255,255,255,0.93)';x.fillRect(bx,by,bw,bh);x.strokeStyle='#111';x.lineWidth=Math.max(1,Math.round(fs/9));x.strokeRect(bx,by,bw,bh);x.textBaseline='middle';
rows.forEach((rw,i)=>{const y=by+i*lh;if(i){x.beginPath();x.moveTo(bx,y);x.lineTo(bx+bw,y);x.stroke()}x.fillStyle='#111';x.font='700 '+fs+'px sans-serif';x.fillText(rw[0],bx+Math.round(fs*0.4),y+lh/2);x.font=fs+'px sans-serif';let t=String(rw[1]);const mw=bw-c1-Math.round(fs*0.8);if(x.measureText(t).width>mw){while(t.length>1&&x.measureText(t+'…').width>mw)t=t.slice(0,-1);t+='…'}x.fillText(t,bx+c1+Math.round(fs*0.4),y+lh/2)});
x.beginPath();x.moveTo(bx+c1,by);x.lineTo(bx+c1,by+bh);x.stroke();res(c.toDataURL('image/jpeg',0.85).split(',')[1])};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(f)})}
function bdPick(el){const fs=[...el.files].slice(0,6),b=window._bd;el.value='';if(!fs.length||!b)return;toast('보드판 붙이는 중…',20000);Promise.all(fs.map(f=>boardify(f,b))).then(a=>{PICS=a;BOARD=b;bdClose();$('t-talk').click&&tab('talk');
if(!$('tx').value.trim())$('tx').value='[보드] '+[b.l,b.k,b.c].filter(x=>x).join(' ')+(b.g?' ('+b.g+')':'');$('pc').textContent='📋 보드판 사진 '+a.length+'장 — 보내기 누르면 올라가요 (취소: 탭)';$('pc').onclick=()=>{PICS=[];BOARD=null;$('pc').classList.add('hide')};$('pc').classList.remove('hide');toast('보드판 사진 '+a.length+'장 준비됨. 보내기 누르세요',4000)}).catch(()=>toast('사진을 열 수 없어요'))}
function pdOpen(){const d=new Date(Date.now()+9*36e5);$('pd-f').value=T.slice(0,8)+'01';$('pd-t').value=T;$('pdoc').classList.remove('hide');run('boardOpts',{},o=>{$('pd-p').innerHTML='<option value="">전체</option>'+o.p.map(x=>'<option>'+E(x)+'</option>').join('');$('pd-k').innerHTML='<option value="">전체</option>'+o.k.map(x=>'<option>'+E(x)+'</option>').join('');$('pd-n').textContent='보드판 사진 전체 '+o.n+'장';$('pd-rc').innerHTML=o.rcpt.length?o.rcpt.map(e=>'<label style="display:flex;gap:8px;align-items:center;margin:4px 0"><input type="checkbox" class="pd-to" value="'+E(e)+'" style="width:auto;min-height:0;transform:scale(1.3)"> '+E(e)+'</label>').join(''):'<div class="mt">보낼 담당자가 아직 없어요 (책임자가 설정 › 사진대지 받는 사람에 메일을 넣으면 여기서 골라 보낼 수 있어요)</div>'})}
function pdMake(){if(!window._pdS&&(window.SIGM||{})['사진대지']==='직접서명'){needSig('사진대지',s=>{window._pdS=s||'-';pdMake()});return}const _sg=window._pdS&&window._pdS!=='-'?window._pdS:'';window._pdS='';$('pd-r').innerHTML='만드는 중… (사진이 많으면 1분쯤)';const to=[...document.querySelectorAll('.pd-to')].filter(c=>c.checked).map(c=>c.value);run('photoDoc',{sig:_sg,from:$('pd-f').value,to:$('pd-t').value,p:$('pd-p').value,k:$('pd-k').value,send:to.join(','),note:$('pd-note').value},r=>{$('pd-r').innerHTML='<b>'+E(r.title)+'</b> · '+r.n+'장'+(r.sent&&r.sent.length?' · ✉️ '+r.sent.map(E).join(', ')+' 에게 보냄':'')+'<br><a href="'+E(r.pdf)+'" target="_blank">📄 PDF 열기·저장</a>'+(r.doc?' · <a href="'+E(r.doc)+'" target="_blank">문서로 고치기</a>':'')+'<div class="mt">PDF 링크는 7일 뒤 닫혀요. 원본 문서는 관리자 드라이브 사진대지 폴더에 남아요.</div>'})}
favBoot();run('cw',{},r=>{const open=r.cw.filter(x=>x.st!=='완료').length;$('t-cw').textContent=(/⭐/.test(($('t-home')||{}).textContent||'')?'📋 ':'')+'민원'+(open?' ('+open+')':'');C=r.cw});
function errvE(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}function errvOk(){try{if(AL_ADMIN)return true;return typeof ME!=='undefined'&&!!ME&&(ME.role==='소유자'||ME.role==='관리자')}catch(e){return false}}function errvDraw(r){const b=document.getElementById('errv-b');if(!b)return;const L=(r&&r.list)||[];if(!L.length){b.innerHTML='<div style="color:#666">지난 '+((r&&r.days)||7)+'일 동안 적힌 오류가 없어요</div>';return}b.innerHTML='<div style="color:#666;font-size:13px;margin-bottom:4px">지난 '+(r.days||7)+'일 · '+L.length+'가지 · 이름·전화·호실은 가려서 보여요</div>'+L.map(function(x){return '<div class="errv-it" style="padding:6px 0;border-top:1px solid #eee"><b>'+errvE(x.w||'기타')+'</b> · '+errvE(x.n)+'번'+(x.dev?' · '+errvE(x.dev):'')+'<div style="font-size:13px;color:#555;word-break:break-all">'+errvE(x.m)+'</div></div>'}).join('')+'<div style="color:#666;font-size:13px;margin-top:6px">고쳐 달라고 하려면 [오류 신고·기능 요청]의 [신고하기]로 알려 주세요</div>'}function errvLoad(){const b=document.getElementById('errv-b');if(!b)return;b.innerHTML='<div style="color:#666">불러오는 중…</div>';alCall('errView',{},function(r){errvDraw(r)},function(){const c=document.getElementById('errv-b');if(c)c.innerHTML='<div style="color:#c33">불러오지 못했어요. 잠시 뒤 다시 눌러 주세요</div>'})}function errvPlace(n){const s=document.getElementById('p-set')||document.getElementById('p-ctl');if(!s||document.getElementById('errv-w')||!errvOk())return false;const rp=document.getElementById('rp-w');if(!rp&&(n||0)<10)return false;const w=document.createElement('div');w.id='errv-w';w.innerHTML='<h2>최근 앱 오류</h2><div style="background:var(--card,#fff);border-radius:16px;padding:12px;margin:8px 0"><div style="color:#666;font-size:13px;margin-bottom:8px">이 현장에서 앱이 적어 둔 오류를 봐요. 소유자·관리자만 보여요.</div><button type="button" id="errv-go" onclick="errvLoad()">불러오기</button><div id="errv-b" style="margin-top:8px"></div></div>';if(rp&&rp.parentNode===s)s.insertBefore(w,rp.nextSibling);else s.appendChild(w);return true}(function(){let n=0;const t=setInterval(function(){n++;let done=false;try{done=errvPlace(n)}catch(e){}if(done||document.getElementById('errv-w')||n>40)clearInterval(t)},1500)})();var TKS={ac:null,seen:{},n:0,t0:''};function tksOn(){try{return localStorage.getItem('sl:tksnd')==='1'}catch(e){return false}}function tksBeep(){try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return false;if(!TKS.ac)TKS.ac=new C();var a=TKS.ac;if(a.state==='suspended'&&a.resume)a.resume();[0,0.22].forEach(function(d){var o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=880;g.gain.value=0.15;o.connect(g);g.connect(a.destination);o.start(a.currentTime+d);o.stop(a.currentTime+d+0.15)});return true}catch(e){return false}}function tksBtn(){var r=document.getElementById('rm-info');if(!r||!r.parentNode)return;var b=document.getElementById('tk-snd');if(!b){b=document.createElement('button');b.id='tk-snd';b.type='button';b.className='m sm';b.style.margin='4px 0';b.onclick=function(){var on=!tksOn();try{localStorage.setItem('sl:tksnd',on?'1':'0')}catch(e){}if(on){tksBeep();toast('이 기기에서 새 글 알림음을 켰어요. 톡 화면을 열어 둔 동안 울려요')}else toast('알림음을 껐어요');tksBtn()};r.parentNode.insertBefore(b,r.nextSibling)}b.textContent=tksOn()?'🔔 새 글 알림음 켜짐 (이 기기 · 누르면 끔)':'🔕 새 글 알림음 켜기 (관리실 PC 용 · 이 기기만)'}function tksSee(a){var room=typeof ROOM!=='undefined'?ROOM:'',me=(typeof ME!=='undefined'&&ME&&ME.name)||'',cur={},prev=TKS.seen[room],n=0;(a||[]).forEach(function(m){if(!m||m.who===me)return;var k=String(m.at)+'|'+m.who+'|'+String(m.t||'').slice(0,40)+'|'+((m.ids||[]).length);cur[k]=1;if(prev&&!prev[k])n++});TKS.seen[room]=cur;return prev?n:0}function tksTitle(){if(!document.hidden&&TKS.n){TKS.n=0;document.title=TKS.t0||document.title.replace(/^[(]새 글 [0-9]+[)] /,'')}}document.addEventListener('visibilitychange',tksTitle);function tksWrap(){if(typeof talkDraw!=='function'||talkDraw.__tks)return false;var o=talkDraw;talkDraw=function(a){var r=o.apply(this,arguments);try{tksBtn();var k=tksSee(a);if(k>0&&tksOn()){tksBeep();if(document.hidden){if(!TKS.n)TKS.t0=document.title;TKS.n+=k;document.title='(새 글 '+TKS.n+') '+TKS.t0}}}catch(e){}return r};talkDraw.__tks=1;return true}(function(){var n=0;tksWrap();var t=setInterval(function(){n++;tksWrap();if(n>40)clearInterval(t)},1500)})();function pmUndo(){const row=window._PMU;if(!row)return;const x=(typeof PM!=='undefined'?PM:[]).find(o=>o.row===row)||{};const go=()=>{window._PMU=0;try{document.getElementById('toast').style.display='none'}catch(e){}run('appApi',['pmDone',{row:row,undo:1}],a=>{PM=a;if(typeof drawPm==='function')drawPm();if(typeof drawNow==='function')drawNow();toast('되돌렸어요. 마지막 실시일이 전 값으로 돌아갔어요')})};if(typeof uiConfirm==='function')uiConfirm({title:'오늘 함을 되돌릴까요?',msg:((x.n||'')+' '+(x.w||'')).trim(),help:'마지막 실시일·다음 예정이 누르기 전 값으로 돌아가요.',ok:'되돌리기'},go);else go()}let ALN=[],AL_GO=0;const AL_ADMIN=0;function alCall(a,p,ok,bad){try{const r=google.script.run.withSuccessHandler(ok||function(){}).withFailureHandler(bad||function(){});if(AL_ADMIN)r.appApi(K,a,p);else r.teamApi(K,a,p)}catch(e){if(bad)bad(e)}}function alDraw(n){ALN=(n&&n.notes)||[];let b=document.getElementById('al-band');if(!ALN.length){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='al-band';b.style.margin='8px 8px 0';const h=document.getElementById('p-home')||document.querySelector('main')||document.body,wx=document.getElementById('wx-c');if(wx&&wx.parentNode&&h.contains(wx))wx.parentNode.insertBefore(b,wx.nextSibling);else h.insertBefore(b,h.firstChild)}b.innerHTML=ALN.map(function(x,i){return '<div class="it g al-it"><div class="tx"><b>'+E(x.t)+'</b></div>'+(x.d||[]).slice(0,8).map(function(l){return '<div class="mt">'+E(l)+'</div>'}).join('')+'<div class="bt">'+(x.more?'<button class="g sm" onclick="alMore('+i+')">자세히</button>':'')+(alPhYm(x)?'<button class="g sm" onclick="alPhGo('+i+')">사진대지 만들기</button>':'')+'<button class="m sm" onclick="alSeen('+i+')">확인</button></div></div>'}).join('')}function cdDocOn(){const C=window.__CDP;return !!(C&&C.cl&&typeof C.cl.doc==='function'&&typeof C.preview==='function')}function cdDocGo(kind,p,old,busy){if(!cdDocOn()){if(old)old();return}const C=window.__CDP;toast(E(busy||'서류를 만들고 있어요…'),60000);let HD=null;try{if(typeof window.__bzHold==='function')HD=window.__bzHold('불러오는 중…')}catch(x){}const HE=function(){try{if(HD)HD()}catch(x){}HD=null};C.cl.doc(kind,p).then(function(r){HE();C.lastDoc=r;return Promise.resolve(C.preview(r)).then(function(){toast(E((r&&r.title)||'서류')+' — 미리보기를 열었어요. [인쇄]나 [PDF 저장]을 눌러 주세요.'+(r&&r.left!=null?' 이번 달 남은 무료 '+r.left+'번.':''),6000)})},function(e){HE();toast(E((e&&(e.msg||e.message))||'서류를 만들지 못했어요. 설정 › 서류 뽑기에서 다시 해 주세요.'),6000)})}function alPhYm(x){if(!x||x.id!=='mon'||!cdDocOn())return null;if(typeof ME!=='undefined'&&ME&&ME.role&&ME.role!=='소유자')return null;if(!(x.d||[]).some(function(l){return String(l).indexOf('월 보드판 사진 ')>0}))return null;const k=String(x.k||'');if(k.length!==7||k.charAt(4)!=='-')return null;let y=+k.slice(0,4),m=+k.slice(5,7)-1;if(!y||m<0||m>11)return null;if(m<1){m=12;y--}const mm=(m<10?'0':'')+m,ld=new Date(y,m,0).getDate();return{from:y+'-'+mm+'-01',to:y+'-'+mm+'-'+ld,m:m}}function alPhGo(i){const q=alPhYm(ALN[i]);if(!q)return;cdDocGo('photo',{from:q.from,to:q.to,p:'',k:'',sig:''},null,q.m+'월 사진대지를 만들고 있어요. 사진이 많으면 1분쯤 걸려요.')}function alSeen(i){const x=ALN[i];if(!x)return;ALN.splice(i,1);alDraw({notes:ALN});alCall('alSeen',{id:x.id,k:x.k},function(n){alDraw(n)})}function alMore(i){const x=ALN[i];if(!x)return;const tk=String(Date.now()),W0='전체 내용을 받는 중…';const h='<div id="al-full-t" style="font-weight:700;font-size:17px">'+E(x.t)+'</div><div class="al-full" id="al-full" data-tk="'+tk+'" style="white-space:pre-wrap;line-height:1.6;margin-top:8px;font-size:14px">'+E((x.d||[]).join(String.fromCharCode(10)))+'</div><div class="mt" id="al-full-st" style="margin-top:6px">'+W0+'</div><div class="bt" style="margin-top:12px"><button class="m" onclick="phClose()">닫기</button></div>';phSheet(h);const cur=function(){const b=document.getElementById('al-full');return b&&b.getAttribute('data-tk')===tk?b:null},say=function(t){const s=cur()&&document.getElementById('al-full-st');if(s&&s.textContent===W0)s.textContent=t};setTimeout(function(){say('전체 내용이 늦어요. 위는 요약이에요. 잠시 뒤 다시 눌러 보세요.')},20000);alCall('alView',{id:x.id},function(v){const b=cur();if(!b)return;if(v&&v.body){b.textContent=v.body;const t=document.getElementById('al-full-t');if(t&&v.t)t.textContent=v.t}say('')},function(){say('전체 내용을 받지 못했어요. 위는 요약이에요. 잠시 뒤 다시 눌러 보세요.')})}function alDay(){return new Date(Date.now()+324e5).toISOString().slice(0,10)}function alNx(){if(typeof ibGo!=='function')return;if(window.__CDP)ibGo();else setTimeout(ibGo,200)}function alGo(){if(AL_GO)return;AL_GO=1;let d='';try{d=localStorage.getItem('al_d')||''}catch(e){}if(d===alDay()){alNx();return}alCall('alRun',{},function(n){try{if(n&&!n.off&&!(n.notes||[]).length)localStorage.setItem('al_d',alDay())}catch(e){}alDraw(n);if(!window.__CDP)alNx()});if(window.__CDP)alNx()}function alHook(){try{if(typeof cuDraw==='function'){const k=cuDraw;cuDraw=function(n){k(n);setTimeout(alGo,300)}}}catch(e){}let d='';try{d=localStorage.getItem('cu_d')||''}catch(e){}if(d===alDay()||typeof cuKick!=='function')setTimeout(alGo,800);setTimeout(alGo,30000)}setTimeout(alHook,1000);let IBN=[];function ibDraw(n){IBN=(n&&n.items)||[];let b=document.getElementById('ib-band');if(!IBN.length){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='ib-band';b.style.margin='8px 8px 0';const h=document.getElementById('p-home')||document.querySelector('main')||document.body,wx=document.getElementById('wx-c');if(wx&&wx.parentNode&&h.contains(wx))wx.parentNode.insertBefore(b,wx.nextSibling);else h.insertBefore(b,h.firstChild)}b.innerHTML='<div class="it g ib-it"><div class="tx"><b>새 알림 '+IBN.length+'건</b></div>'+IBN.slice(0,5).map(function(x){return '<div class="mt">'+E(x.t)+(x.b?' — '+E(x.b):'')+'</div>'}).join('')+(IBN.length>5?'<div class="mt">외 '+(IBN.length-5)+'건</div>':'')+'<div class="bt"><button class="m sm" onclick="ibSeen()">확인</button></div></div>'}function ibSeen(){IBN=[];ibDraw({items:[]});alCall('ibSeen',{all:1},function(n){ibDraw(n)})}function ibGo(){alCall('ibList',{},function(n){ibDraw(n)})}
let CUN=[];const CU_ADMIN=0;function cuCall(a,p,ok){try{const r=google.script.run.withSuccessHandler(ok||function(){}).withFailureHandler(function(){});if(CU_ADMIN)r.appApi(K,a,p);else r.teamApi(K,a,p)}catch(e){}}function cuGoOk(g){if(g==='legal')return !!document.getElementById('lg-list');return g==='roster'&&typeof tab==='function'&&!!document.getElementById('rs-t')}function cuDraw(n){CUN=((n&&n.notes)||[]).concat(n&&n.lgs?[n.lgs]:[]);let b=document.getElementById('cu-band');if(!CUN.length){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='cu-band';b.style.margin='8px 8px 0';const h=document.getElementById('p-home')||document.querySelector('main')||document.body,wx=document.getElementById('wx-c');if(wx&&wx.parentNode&&h.contains(wx))wx.parentNode.insertBefore(b,wx.nextSibling);else h.insertBefore(b,h.firstChild)}b.innerHTML=CUN.map(function(x,i){return '<div class="it g cu-it"><div class="tx"><b>'+E(x.t)+'</b></div>'+(x.d||[]).slice(0,6).map(function(l){return '<div class="mt">'+E(l)+'</div>'}).join('')+'<div class="bt">'+(x.go&&cuGoOk(x.go)?'<button class="g sm" onclick="cuGo('+i+')">보기</button>':'')+'<button class="m sm" onclick="cuSeen('+i+')">확인</button></div></div>'}).join('')}function cuSeen(i){const x=CUN[i];if(!x)return;CUN.splice(i,1);cuDraw({notes:CUN});cuCall('cuSeen',{id:x.id,k:x.k},function(n){cuMark(n);cuDraw(n)})}function cuGo(i){const x=CUN[i];if(x&&x.go==='legal'){try{if(typeof show==='function'&&document.getElementById('p-chk'))show('chk')}catch(e){}setTimeout(function(){const e=document.getElementById('lg-list');if(e)e.scrollIntoView()},400);return}if(x&&x.go==='roster'){tab('hr');setTimeout(function(){const e=document.getElementById('rs-t');if(e)e.scrollIntoView()},500)}}function cuDay(){return new Date(Date.now()+324e5).toISOString().slice(0,10)}function cuMark(n){try{if(n&&!(n.notes||[]).length&&!n.lgs&&!(n.late||[]).length)localStorage.setItem('cu_d',cuDay())}catch(e){}}function cuKick(){let d='';try{d=localStorage.getItem('cu_d')||''}catch(e){}const b=!!window.__CDP&&typeof alGo==='function';if(d!==cuDay())cuCall('cuRun',{},function(n){cuMark(n);cuDraw(n)});if(b)alGo()}setTimeout(cuKick,1500);
