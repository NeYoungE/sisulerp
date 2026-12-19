/* 시설ERP 폰 안 모드 (lc.js) — v12.61 '처음엔 로그인 없이 바로 쓰기'
 *  · 구글 로그인·설치 없이 이 기기 안에서 내 현장을 돌림: 체험과 같은 체험 워커 + 같은 엔진, mode 'local'
 *  · 자료는 이 기기 IndexedDB 에만 (워커가 요청마다 바뀐 파일만 한 번에 저장하고, 저장이 끝난 뒤 화면에 답함)
 *  · 잃어버림 대비: 홈 안내(이 폰에만 있어요 · 마지막 백업), 설정 '파일로 백업 받기 / 파일에서 되돌리기', 7일 넘게 백업이 없으면 알림
 *  · 구글 계정 연결: 기존 설치 길로 구글 현장을 만들고 링크를 열면 여기서 자료를 옮김(server_v184 lcMove) → 줄 수가 맞을 때만 '옮김' 표시(지우지 않음)
 *  · rt.js 가 이 기기에 'sl:lc' 가 있을 때만 받음. 체험·업체 화면 중에는 conn() 이 null 이라 끼어들지 않음
 */
(function () {
  'use strict';
  var W = window, D = document, S = W.__SL, F = S.F || {}, LK = 'sl:lc', CK = 'sl:conn', LCU = 'https://local.invalid/exec', DAY = 864e5;
  function lsg(k) { try { var v = W.localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  // v12.67 처음 화면으로: 주소의 # 만 바꾸면(같은 주소) 다시 읽지 않아 되살리기 화면에 그대로 남던 것 → # 을 바꾼 뒤 한 번 새로 읽음
  function goStart(h) { try { location.replace(location.pathname + '#start=' + h); } catch (e) {} setTimeout(function () { location.reload(); }, 30); }
  function lss(k, v) { try { if (v == null) W.localStorage.removeItem(k); else W.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function ssg(k) { try { var v = W.sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function sss(k, v) { try { if (v == null) W.sessionStorage.removeItem(k); else W.sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function h32(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function bootKey(c) { return 'sl:boot:' + h32(c.u + '|' + c.m + '|' + c.k + '|' + (c.v || '') + '|'); }
  function okKey(k) { return /^[A-Za-z0-9_-]{6,64}$/.test(String(k || '')); }
  function ymd(t) { var d = new Date(t); return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.'; }
  function ago(t) { if (!t) return ''; var n = Math.floor((Date.now() - t) / DAY); return n <= 0 ? '오늘' : n + '일 전'; }
  function toast(t, ms) { try { if (typeof W.toast === 'function') return W.toast(t, ms || 4000); } catch (e) {} }
  function ios() { var ua = navigator.userAgent || ''; return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in D); }
  function standalone() { return !!(navigator.standalone || (W.matchMedia && W.matchMedia('(display-mode: standalone)').matches)); }
  var M = lsg(LK) || {};
  function demoOrVend() { return !!(ssg('sl:demo') || ssg('sl:vend')); }
  function conn() { if (demoOrVend() || !okKey(M.k)) return null; return { u: LCU, k: M.k, m: M.m === 'admin' ? 'admin' : 'team', v: '' }; }

  // ----- 워커 -----
  var WK = null, Q = {}, N = 0, INIT = null, INFO = null, HALT = false;
  function wmsg(m, ms) {
    return new Promise(function (ok, bad) {
      m.id = ++N; var t = setTimeout(function () { delete Q[m.id]; bad(new Error('시간이 너무 오래 걸려요. 다시 시도해 주세요')); }, ms || 60000);
      Q[m.id] = function (d) { clearTimeout(t); if (d.ok) ok(d); else { var tk = !!d.taken || d.error === 'taken', e = new Error(tk ? '다른 창에서 이 현장을 열어서 여기서는 멈췄어요' : String(d.error || '오류')); e.taken = tk; e.code = String(d.error || ''); bad(e); } };
      WK.postMessage(m);
    });
  }
  function init(create, ro) {
    if (INIT) return INIT;
    if (!F.demo || !W.Worker || !W.indexedDB) return (INIT = Promise.reject(new Error('noworker')));
    try { WK = new Worker(F.demo.w); } catch (e) { return (INIT = Promise.reject(new Error('noworker'))); }
    WK.onmessage = function (e) { var d = e.data || {}, f = Q[d.id]; if (f) { delete Q[d.id]; f(d); } };
    INIT = wmsg({ op: 'init', engine: F.demo.e, mode: 'local', create: create || null, eb: F.demo.n || 0, restoreOnly: !!ro }, 180000).then(function (d) { INFO = d.r || {}; return INFO; });
    return INIT;
  }
  function wop(m, ms) { return init().then(function (r) { if (r.empty && m.op !== 'restore') throw new Error('empty'); return wmsg(m, ms); }).then(function (d) { return d.r; }); }
  function post(body) {
    if (HALT) return Promise.reject(new Error('다른 창에서 이 현장을 열어서 여기서는 멈췄어요'));
    return init().then(function (r) {
      if (r.empty) throw new Error('이 폰에 저장된 현장 자료가 없어요');
      return wmsg({ op: 'post', engine: F.demo.e, mode: 'local', body: body }, 90000);
    }).then(function (d) {
      saveState(d.saveErr || '');
      var j = null; try { j = JSON.parse(d.text); } catch (e) {} if (!j || typeof j !== 'object') throw new Error('응답을 읽지 못했어요'); return j;
    }, function (e) { if (e.taken) halt(); if (/^(broken|newer|noworker|empty)$/.test(String(e && e.message))) throw new Error(failText(e)); throw e; });
  }
  function flush() { if (WK && INFO && !INFO.empty && !HALT) { try { WK.postMessage({ op: 'flush', id: 0 }); } catch (e) {} } }
  W.__LCP = { u: LCU, conn: conn, post: post, info: function () { return INFO; }, op: function (m) { return wop(m); } };

  // ----- 화면 틀 (연결 전 화면: 만들기·옮기기·되살리기) -----
  function root(title, body) {
    var r = D.getElementById('sl'); if (!r) { r = D.createElement('div'); r.id = 'sl'; (D.body || D.documentElement).appendChild(r); }
    try { D.body.style.margin = '0'; } catch (e) {}
    r.style.cssText = 'position:fixed;inset:0;z-index:10060;overflow:auto';
    D.documentElement.classList.add('sl-app');
    r.innerHTML = '<header class="sl-h"><b>' + esc(title) + '</b></header><main class="sl-main">' + body + '</main>'; W.scrollTo(0, 0); return r;
  }
  function on(id, f) { var x = D.getElementById(id); if (x) x.onclick = f; }
  var CSS = '#sl .lc-t{width:100%;border-collapse:collapse;font-size:var(--fs-body,15px);margin-top:8px}#sl .lc-t td{padding:6px 4px;border-bottom:1px solid var(--g-200,#e5e7eb)}#sl .lc-t td:last-child{text-align:right;white-space:nowrap}#sl .lc-ok{color:#047857;font-weight:600}#sl .lc-no{color:var(--c-danger,#b91c1c);font-weight:600}' +
    '#sl .lc-warn{background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:12px;margin-top:12px;font-size:var(--fs-body,15px);color:#7c2d12}#sl .lc-step{font-size:var(--fs-body,15px);color:var(--g-700,#4b5563);margin-top:8px}' +
    '@media (prefers-color-scheme:dark){#sl .lc-t td{border-color:var(--g-200,#2a3344)}#sl .lc-ok{color:#6ee7b7}#sl .lc-no{color:var(--c-danger,#fca5a5)}#sl .lc-warn{background:#2a1a0c;border-color:#7c2d12;color:#fed7aa}#sl .lc-step{color:var(--g-500,#9ca3af)}}';
  function style() { if (D.getElementById('lc-css')) return; var st = D.createElement('style'); st.id = 'lc-css'; st.textContent = CSS + APPCSS; (D.head || D.documentElement).appendChild(st); }
  function progress(f) { var b = D.getElementById('sl-pbi'), x = D.getElementById('sl-pb'); var v = Math.round(f * 100); if (b) b.style.width = v + '%'; if (x) x.setAttribute('aria-valuenow', String(v)); }
  function engineFetch(onp) {   // 처음 한 번 엔진 파일 받는 진행 (받은 파일은 브라우저·서비스 워커 캐시에 남음)
    if (!W.fetch) return Promise.resolve();
    return fetch(F.demo.e).then(function (r) {
      if (!r.ok || !r.body || !r.body.getReader) return r.text();
      var rd = r.body.getReader(), got = 0, n = F.demo.n || 0;
      var pump = function () { return rd.read().then(function (x) { if (x.done) return; got += x.value.length; if (n) onp(Math.min(1, got / n)); return pump(); }); };
      return pump();
    }).catch(function () {});
  }
  function failText(e) {
    var m = String(e && e.message || e);
    if (m === 'noworker' || /blocked|InvalidState|UnknownError|SecurityError/i.test(m)) return '이 브라우저에서는 폰 안 현장을 저장할 수 없어요. 시크릿(사생활 보호) 창이면 일반 창으로 열어 주세요.';
    if (m === 'broken') return '이 폰에 저장된 자료가 깨져서 열지 못했어요. 받아 둔 백업 파일이 있으면 되돌릴 수 있어요.';
    if (m === 'newer') return '더 새 버전의 앱에서 만든 자료예요. 앱을 업데이트한 뒤 열어 주세요.';
    if (/save:quota/.test(m)) return '폰 저장 공간이 부족해서 현장을 만들지 못했어요. 공간을 비운 뒤 다시 시도해 주세요.';
    return '현장을 열지 못했어요. 다시 시도해 주세요.';
  }
  function storeBoot(c, r) { var t = { r: r, t: Date.now() }; lss(bootKey(c), t); if (r && r.m && (r.m !== c.m || r.k !== c.k)) lss(bootKey({ u: c.u, k: r.k, m: r.m, v: '' }), t); }
  function clearBoots() { var ks = []; try { for (var i = 0; i < W.localStorage.length; i++) ks.push(W.localStorage.key(i)); } catch (e) {} ks.forEach(function (k) { if (/^sl:boot:/.test(k)) lss(k, null); }); }
  function persist() { try { if (navigator.storage && navigator.storage.persist) return navigator.storage.persisted().then(function (p) { return p || navigator.storage.persist(); }).catch(function () { return false; }); } catch (e) {} return Promise.resolve(false); }

  // ----- 처음 만들기 / 다시 열기 (열쇠가 아직 없을 때) -----
  function prepare() {
    style();
    root('시설ERP', '<div class="sl-c"><b>' + (M.create ? '내 현장을 이 폰에 만들고 있어요' : '이 폰의 현장을 열고 있어요') + '</b><div class="sl-m">처음 한 번만 화면 파일을 받아요. 자료는 이 폰 안에만 저장돼요.</div><div id="sl-pb" class="sl-pb" role="progressbar" aria-label="준비" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="sl-pbi"></i></div><div class="sl-m" id="sl-pbt" aria-live="polite">화면 파일 받는 중</div></div>');
    var pt = D.getElementById('sl-pbt');
    engineFetch(function (f) { progress(f * 0.8); if (pt) pt.textContent = '화면 파일 받는 중 ' + Math.round(f * 100) + '%'; }).then(function () {
      progress(0.85); if (pt) pt.textContent = M.create ? '현장을 만들고 있어요' : '자료를 읽고 있어요';
      return init(M.create);
    }).then(function (r) {
      if (r.empty) return empty();
      M.k = M.m === 'admin' ? r.admin : r.owner; delete M.create; delete M.restore; lss(LK, M);
      var c = conn();
      return post({ kind: 'boot', k: c.k, m: c.m, v: '', stay: 0 }).then(function (j) {
        if (!j || !j.ok || !j.r) throw new Error(String((j && j.error) || '첫 화면을 받지 못했어요'));
        storeBoot(c, j.r); progress(1); sss('sl:lcfirst', 1);
        return persist().then(function () { location.replace(location.pathname); });
      });
    }).catch(function (e) { fail(e); });
  }
  function fail(e) {
    var m = String(e && e.message || e);
    root('시설ERP', '<div class="sl-c"><b>폰 안 현장</b><div class="sl-m" role="alert">' + esc(failText(e)) + '</div>' +
      (m === 'broken' ? '<button type="button" id="lc-rf">백업 파일에서 되돌리기</button>' : '<button type="button" id="lc-re">다시 시도</button>') +
      '<button type="button" class="sl-g" id="lc-home">처음 화면으로</button></div>');
    on('lc-re', function () { location.reload(); });
    on('lc-rf', function () { restorePick(true); });
    on('lc-home', function () { if (!okKey(M.k)) lss(LK, null); goStart('choose'); });
  }
  function empty() {   // 표시는 있는데 자료가 없음 (브라우저가 지웠거나 앱 데이터를 지움)
    root('시설ERP', '<div class="sl-c"><b>이 폰에 저장된 현장 자료가 없어요</b><div class="sl-m">브라우저나 폰이 저장 공간을 정리하면서 지웠거나, 앱 데이터를 지운 것 같아요. 받아 둔 백업 파일이 있으면 그대로 되살릴 수 있어요.</div>' +
      '<button type="button" id="lc-rf">백업 파일에서 되돌리기</button><button type="button" class="sl-g" id="lc-new">새로 시작하기</button><button type="button" class="sl-g" id="lc-home">처음 화면으로</button></div>');
    on('lc-rf', function () { restorePick(true); });
    on('lc-new', function () { lss(LK, null); goStart('quick'); });
    on('lc-home', function () { lss(LK, null); goStart('choose'); });
  }

  // ----- 백업 파일 받기 / 되돌리기 -----
  // 파일 이름: 앱은 한글 이름 그대로(다운로드/시설ERP), 브라우저는 영문(크롬이 한글 이름을 'download' 로 바꾸는 경우가 있어서)
  // v12.67 백업 파일 이름: 사람이 알아보게 '시설ERP백업_현장이름_2026-12-06.json' (못 쓰는 글자 뺌, 이름이 비면 생략). 되살리기는 이름이 아니라 내용(app·f)으로 고름 → 옛 이름도 그대로 됨
  function fname(site) { var d = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), nm = String(site || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30);
    return '시설ERP백업_' + (nm ? nm + '_' : '') + d + '.json'; }
  // iab = 인앱 브라우저(카카오톡·네이버·인스타그램·페이스북·라인 등): 내려받기·공유가 막히는 곳이 많음 → 사파리·크롬에서 열도록 안내
  function iab() { return /KAKAOTALK|NAVER\(inapp|NAVER\/|Instagram|FBAN|FBAV|FB_IAB|\bLine\/|DaumApps/i.test(navigator.userAgent || '') && !W.FacAndroid; }
  function mobile() { return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') || ios(); }
  function copyUrl() { var u = location.origin + location.pathname; (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast('주소를 복사했어요. ' + (ios() ? '사파리' : '크롬') + ' 주소 칸에 붙여 넣어 주세요', 6000); }, function () { W.prompt('이 주소를 복사해 ' + (ios() ? '사파리' : '크롬') + '에서 열어 주세요', u); }); }
  function inAppMsg() { return '이 앱 안의 브라우저에서는 백업 파일 저장이 안 될 수 있어요. ' + (ios() ? '사파리' : '크롬') + '에서 열어 주세요.'; }
  function sumRows(cn) { var n = 0; Object.keys(cn || {}).forEach(function (id) { var t = cn[id].tabs || {}; Object.keys(t).forEach(function (k) { n += Math.max(0, t[k] - 1); }); }); return n; }
  function stamp() {
    return wop({ op: 'meta', set: { lastBackup: Date.now() } }).then(function (m) { if (INFO) INFO.lastBackup = m.lastBackup; paint(); });
  }
  function bkAsk(txt, name, how) {   // 저장했는지 사용자가 답해야 '마지막 백업'을 찍음 (내려받기는 저장 여부를 알 수 없음)
    var old = D.querySelector('.lc-bk'); if (old) old.remove();
    var b = D.createElement('div'); b.className = 'lc-sheet lc-bk'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', '백업 파일 저장 확인');
    b.innerHTML = '<b>백업 파일을 저장했나요?</b><div class="lc-bkn">' + esc(name) + ' · ' + Math.max(1, Math.round(txt.length / 1024)) + 'KB' + (how ? ' · ' + esc(how) : '') + '</div>' +
      '<div class="lc-bkm">시설ERP 백업 파일이에요. 되살릴 때 ‘백업 파일로 되살리기’에서 이 파일을 고르면 돼요.</div>' +
      (iab() ? '<div class="lc-bkm lc-bkw">' + esc(inAppMsg()) + ' <button type="button" class="lc-cp">주소 복사</button></div>' : '') +
      '<div class="lc-row"><button type="button" class="p lc-ok1">저장했어요</button><button type="button" class="lc-again">다시 하기</button></div>';
    D.body.appendChild(b);
    b.querySelector('.lc-ok1').onclick = function () { b.remove(); stamp().then(function () { toast('마지막 백업 날짜를 남겼어요. 폰 밖(PC·메일·드라이브)에도 한 부 옮겨 두세요', 6000); }, function () {}); };
    b.querySelector('.lc-again').onclick = function () { b.remove(); backup(); };
    var cp = b.querySelector('.lc-cp'); if (cp) cp.onclick = copyUrl;
  }
  function backup() {
    toast('백업 파일을 만들고 있어요', 20000);
    return wop({ op: 'backup' }, 120000).then(function (x) {
      var txt = JSON.stringify(x), name = fname(x.site);   // 저장 형식(내용)은 그대로
      if (W.FacAndroid && W.FacAndroid.saveFile) {   // 우리 안드로이드 앱: 다운로드/시설ERP 폴더에 실제로 씀(안드로이드 10+) → 바로 찍음
        var ok = false; try { var bb = new TextEncoder().encode(txt), s = '', CH = 0x8000; for (var i = 0; i < bb.length; i += CH) s += String.fromCharCode.apply(null, bb.subarray(i, i + CH)); ok = !!W.FacAndroid.saveFile(name, 'application/json', btoa(s)); } catch (e) { ok = false; }
        if (!ok) throw new Error('파일을 저장하지 못했어요. 폰 저장 공간을 확인해 주세요');
        return stamp().then(function () { toast('백업 파일을 저장했어요 (' + name + ' · 다운로드/시설ERP 폴더). 폰 밖(PC·메일·드라이브)에도 한 부 옮겨 두세요', 7000); });
      }
      var file = null; try { file = new File([txt], name, { type: 'application/json' }); } catch (e) {}
      // 폰 브라우저: 공유 창(파일에 저장·드라이브·메일)을 먼저. 끝까지 고르면 바로 찍음, 취소·실패면 찍지 않음
      if (file && mobile() && navigator.canShare && navigator.share) { var can = false; try { can = navigator.canShare({ files: [file] }); } catch (e) {}
        if (can) return navigator.share({ files: [file], title: name }).then(function () { return stamp().then(function () { toast('백업 파일을 보냈어요. 저장한 곳을 기억해 두세요', 6000); }); }, function (e) {
          if (e && e.name === 'AbortError') { toast('저장을 취소했어요. 마지막 백업 날짜는 그대로예요', 5000); return; }
          dl(txt, name); bkAsk(txt, name, '내려받기');
        });
      }
      dl(txt, name); bkAsk(txt, name, ios() ? '파일 앱 › 다운로드' : '다운로드 폴더');
    }).catch(function (e) { toast(String(e && e.message || '백업 파일을 만들지 못했어요'), 6000); });
  }
  function dl(txt, name) {   // 내려받기 (octet-stream: 브라우저가 글자 미리보기로 열지 않고 파일로 받게)
    var blob = new Blob([txt], { type: 'application/octet-stream' }), a = D.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.rel = 'noopener'; D.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 60000);
  }
  // 인앱 브라우저면 폰 안 모드 홈 맨 위에 한 줄 띠 (start.js 처음 화면 띠와 같은 글·단추). 닫으면 이 세션 동안만 숨김 → 자료가 있으니 다음에 다시 보임
  function iabName(ua) { ua = ua == null ? (navigator.userAgent || '') : ua; var L = [[/KAKAOTALK/i, '카카오톡'], [/NAVER\(inapp|NAVER\//, '네이버 앱'], [/Instagram/, '인스타그램'], [/FBAN|FBAV|FB_IAB/, '페이스북'], [/\bLine\//, '라인'], [/DaumApps/, '다음 앱']]; for (var i = 0; i < L.length; i++) if (L[i][0].test(ua)) return L[i][1]; return '앱'; }
  function iabOpen(ua, u) { ua = ua == null ? (navigator.userAgent || '') : ua; if (/KAKAOTALK/i.test(ua)) return 'kakaotalk://web/openExternal?url=' + encodeURIComponent(u); if (/Android/i.test(ua)) return 'intent://' + u.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end'; return ''; }
  function inAppBar() {
    if (!iab() || ssg('sl:iabx')) return; var hm = D.getElementById('p-home'); if (!hm || hm.querySelector('.lc-inapp')) return;
    var u = location.href.split('#')[0], o = iabOpen(null, u), d = D.createElement('div'); d.className = 'lc-inapp'; d.setAttribute('role', 'note');
    d.innerHTML = '<span>' + esc(iabName() + ' 안에서 열었어요. 사파리(또는 크롬)에서 열면 저장·백업이 제대로 돼요.' + (o ? '' : ' 오른쪽 위 메뉴에서 ‘다른 브라우저로 열기’를 누르세요.')) + '</span><div class="lc-iab-b">' + (o ? '<button type="button" class="lc-go">' + (ios() ? '사파리로 열기' : '크롬으로 열기') + '</button>' : '') + '<button type="button" class="lc-cp">주소 복사</button><button type="button" class="lc-ix" aria-label="안내 닫기">닫기</button></div>';
    var g = d.querySelector('.lc-go'); if (g) g.onclick = function () { location.href = o; };
    d.querySelector('.lc-cp').onclick = copyUrl; d.querySelector('.lc-ix').onclick = function () { sss('sl:iabx', 1); d.remove(); };
    hm.insertBefore(d, hm.firstChild);
  }

  function restorePick(pre) {
    var inp = D.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json'; inp.style.display = 'none'; D.body.appendChild(inp);
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; inp.remove(); if (!f) return;
      var rd = new FileReader(); rd.onload = function () {
        var x = null; try { x = JSON.parse(String(rd.result)); } catch (e) {}
        if (!x || x.app !== '시설ERP 폰 안 현장' || !x.f) { alertMsg('시설ERP 폰 안 현장 백업 파일이 아니에요. 구글 현장의 ‘전체 백업’ 파일은 구글 현장 설정에서 되돌려 주세요.'); return; }
        var q = '‘' + (x.site || '현장') + '’ 백업(' + ymd(x.at) + ', 기록 ' + sumRows(x.counts) + '줄)으로 ' + (pre ? '되살릴까요?' : '지금 이 폰의 자료를 바꿀까요? 지금 자료는 직전 저장본으로 한 번 남겨 둬요.');
        ask(q).then(function (yes) { if (!yes) return;
          (pre ? (function () { try { if (WK) WK.terminate(); } catch (e) {} WK = null; INIT = null; return init(null, true); })() : Promise.resolve()).then(function () { return wop({ op: 'restore', data: x }, 120000); }).then(function () {
            M = { m: M.m === 'admin' ? 'admin' : 'team', k: '' }; lss(LK, M); clearBoots(); location.replace(location.pathname);
          }).catch(function (e) { alertMsg(String(e && e.taken ? '다른 창에서 이 현장을 열고 있어요. 그 창을 닫고 다시 해 주세요.' : (e && e.message) || '되돌리지 못했어요')); });
        });
      }; rd.readAsText(f);
    };
    inp.click();
  }
  function ask(q) {
    var box = D.querySelector('#sl .sl-c');   // 연결 전 화면(깨짐·비었음·옮기기)은 앱 화면 위에 덮여 있어서, 앱의 확인 창이 그 아래로 숨음 → 같은 화면 안에서 물음
    if (box && D.getElementById('sl').getClientRects().length) return new Promise(function (ok) {
      var d = D.createElement('div'); d.className = 'lc-ask'; d.setAttribute('role', 'alertdialog');
      d.innerHTML = '<div class="sl-m" style="color:inherit;font-weight:600;margin-top:12px">' + esc(q) + '</div><button type="button" class="lc-y">네, 할게요</button><button type="button" class="sl-g lc-n">취소</button>';
      box.appendChild(d); d.scrollIntoView({ block: 'center' });
      d.querySelector('.lc-y').onclick = function () { d.remove(); ok(true); }; d.querySelector('.lc-n').onclick = function () { d.remove(); ok(false); };
    });
    try { if (typeof W.uiC === 'function') return Promise.resolve(W.uiC(q)); } catch (e) {} return Promise.resolve(W.confirm(q));
  }
  function alertMsg(t) { if (typeof W.toast === 'function' && D.getElementById('toast')) return toast(t, 7000); var m = D.querySelector('#sl [role=alert]'); if (m) m.textContent = t; else W.alert(t); }

  // ----- 구글 현장으로 옮기기 -----
  function target() {
    var h = location.hash || '', t = null;
    if (/[#&]u=/.test(h) && /[#&]k=/.test(h)) {
      try { var p = new URLSearchParams(h.slice(1)), u = S.nu(p.get('u')), k = p.get('k'), m = p.get('m'); if (u && u !== LCU && okKey(k) && m !== 'vendor') t = { u: u, k: k, m: m === 'team' ? 'team' : 'admin' }; } catch (e) {}
      if (t) { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} sss('sl:lcmv', t); }
    }
    if (!t) t = ssg('sl:lcmv');
    if (!t) { var c = lsg(CK); if (c && c.u && okKey(c.k) && S.nu(c.u) === c.u) t = { u: c.u, k: c.k, m: c.m === 'team' ? 'team' : 'admin' }; }
    return t;
  }
  function rpost(t, p, act) {
    return fetch(t.u, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ kind: 'api', fn: t.m === 'team' ? 'teamApi' : 'appApi', args: [t.k, act || 'lcMove', p] }), redirect: 'follow', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' })
      .then(function (r) { return r.text(); }, function () { throw new Error('인터넷 연결을 확인하고 다시 시도해 주세요'); })
      .then(function (s) { var j = null; try { j = JSON.parse(s); } catch (e) {} if (!j) throw new Error('구글 현장의 응답을 읽지 못했어요. 구글 현장이 최신 버전인지 확인해 주세요'); if (!j.ok) throw new Error(String(j.error || '구글 현장에서 거절했어요')); return j.r; });
  }
  function moveScreen(t) {
    style();
    root('구글 현장으로 옮기기', '<div class="sl-c"><b>이 폰의 자료를 구글 현장으로 옮길까요</b><div class="sl-m">방금 연결한 구글 현장으로 이 폰 안의 기록·설정·사진을 옮겨요. 옮긴 뒤 탭마다 줄 수를 맞춰 보여 드리고, 모두 맞을 때만 이 폰 자료를 ‘옮김’으로 표시해요. 이 폰 자료는 지우지 않아요.</div>' +
      '<div class="lc-warn">이미 기록이 있는 구글 현장에는 옮기지 않아요(그 현장 자료를 덮어쓰지 않게). 방금 새로 만든 현장에만 옮겨져요.</div>' +
      '<button type="button" id="lc-mv">옮기기 시작</button><button type="button" class="sl-g" id="lc-bk">먼저 백업 파일 받기</button><button type="button" class="sl-g" id="lc-skip">옮기지 않고 구글 현장만 열기</button><button type="button" class="sl-g" id="lc-later">지금은 안 할래요</button><div class="sl-m" role="alert" id="lc-err"></div></div>');
    on('lc-mv', function () { runMove(t); });
    on('lc-bk', function () { backup(); });
    on('lc-skip', function () { ask('이 폰의 자료는 이 폰에 그대로 남고, 구글 현장은 빈 채로 열려요. 이 폰 자료는 나중에 처음 화면의 ‘이 폰에 저장된 현장’에서 다시 열 수 있어요. 열까요?').then(function (y) { if (!y) return; sss('sl:lcmv', null); lss(CK, { u: t.u, k: t.k, m: t.m, v: '' }); lss(LK, null); location.replace(location.pathname); }); });
    on('lc-later', function () { sss('sl:lcmv', null); var c = lsg(CK); if (c && c.u === t.u) lss(CK, null); location.replace(location.pathname); });
  }
  function runMove(t) {
    var box = D.querySelector('#sl .sl-c'), log = function (s) { var e = D.getElementById('lc-steps'); if (e) e.insertAdjacentHTML('beforeend', '<div class="lc-step">' + esc(s) + '</div>'); };
    box.innerHTML = '<b>옮기는 중이에요</b><div class="sl-m">화면을 닫지 말고 기다려 주세요. 사진이 많으면 몇 분 걸려요.</div><div id="sl-pb" class="sl-pb" role="progressbar" aria-label="옮기기" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="sl-pbi"></i></div><div id="lc-steps" aria-live="polite"></div>';
    var data = null, map = {}, nf = 0;
    wop({ op: 'move' }, 120000).then(function (d) {
      data = d; log('이 폰 자료: 시트 ' + d.sheets.length + '개 · 사진·파일 ' + d.files.length + '개');
      return rpost(t, { op: 'check' });
    }).then(function (c) {
      if (!c.fresh) throw new Error('이 구글 현장에는 이미 기록이 있어요(' + Object.keys(c.busy || {}).map(function (k) { return k + ' ' + c.busy[k] + '줄'; }).join(', ') + '). 덮어쓰지 않으려고 멈췄어요. 새로 만든 구글 현장의 링크로 다시 해 주세요.');
      log('구글 현장 확인: ' + (c.site || '') + ' (빈 현장)');
      var big = data.files.filter(function (f) { return f.size > 20e6; }); if (big.length) throw new Error('20MB가 넘는 파일이 있어 옮기지 못해요: ' + big.map(function (f) { return f.name; }).join(', '));
      var i = 0, step = function () {
        if (i >= data.files.length) return Promise.resolve();
        var f = data.files[i++];
        return wop({ op: 'file', fid: f.id }).then(function (b) { return rpost(t, { op: 'file', name: b.name, mime: b.mime, b64: b.b64 }); }).then(function (r) { map[f.id] = r.id; nf++; progress(0.1 + 0.6 * nf / Math.max(1, data.files.length)); return step(); });
      };
      return step();
    }).then(function () {
      if (data.files.length) log('사진·파일 ' + nf + '개 올림');
      var ids = Object.keys(map), fix = function (tabs) { var s = JSON.stringify(tabs); ids.forEach(function (o) { s = s.split(o).join(map[o]); }); return JSON.parse(s); };
      var order = data.sheets.slice().sort(function (a, b) { return (a.role === 'PANEL_ID' ? 0 : 1) - (b.role === 'PANEL_ID' ? 0 : 1); }), j = 0;
      var step = function () {
        if (j >= order.length) return Promise.resolve();
        var s = order[j++], tabs = fix(s.tabs), size = JSON.stringify(tabs).length;
        if (size > 20e6) throw new Error('‘' + s.name + '’ 시트가 너무 커서(20MB 넘음) 한 번에 못 옮겨요');
        return rpost(t, { op: 'sheet', role: s.role, name: s.name, tabs: tabs }).then(function (r) { log('‘' + s.name + '’ 탭 ' + r.done.length + '개 옮김'); progress(0.7 + 0.2 * j / order.length); return step(); });
      };
      return step();
    }).then(function () { return rpost(t, { op: 'props', props: data.props }); })
      .then(function () { return rpost(t, { op: 'count', books: data.sheets.map(function (s) { return { key: s.id, role: s.role, name: s.name }; }) }); })
      .then(function (r) {
        progress(0.95);
        var rows = [], bad = 0, byKey = {}; (r.books || []).forEach(function (b) { byKey[b.key] = b; });
        data.sheets.forEach(function (s) {
          var loc = (data.counts[s.id] || {}).tabs || {}, got = byKey[s.id] || { tabs: {} };
          Object.keys(loc).forEach(function (tab) {
            var a = Math.max(0, loc[tab] - 1); if (!a && !got.tabs[tab]) return;
            var keep = tab === '팀원' || (tab === '설정' && s.role === 'PANEL_ID'), b = Math.max(0, (got.tabs[tab] || 0) - 1), ok = keep || a === b;
            if (!ok) bad++; rows.push([s.name + ' › ' + tab, keep ? '그대로 둠' : a + ' → ' + b, ok]);
          });
        });
        return { rows: rows, bad: bad };
      }).then(function (res) {
        var tbl = '<table class="lc-t">' + res.rows.map(function (x) { return '<tr><td>' + esc(x[0]) + '</td><td class="' + (x[2] ? 'lc-ok' : 'lc-no') + '">' + esc(x[1]) + '</td></tr>'; }).join('') + '</table>';
        if (res.bad) { box.innerHTML = '<b>줄 수가 맞지 않는 탭이 있어요</b><div class="sl-m">이 폰 자료는 그대로예요(‘옮김’으로 바꾸지 않았어요). 다시 시도하거나 개발자에게 문의해 주세요.</div>' + tbl + '<button type="button" id="lc-again">다시 시도</button><button type="button" class="sl-g" id="lc-later">이 폰 현장으로 돌아가기</button>';
          on('lc-again', function () { location.reload(); }); on('lc-later', function () { sss('sl:lcmv', null); var c = lsg(CK); if (c && c.u === t.u) lss(CK, null); location.replace(location.pathname); }); return; }
        return rpost(t, { op: 'done' }).catch(function () {}).then(function () { return wop({ op: 'meta', set: { moved: { at: Date.now(), n: res.rows.length } } }); }).then(function () {
          progress(1);
          box.innerHTML = '<b>옮겼어요</b><div class="sl-m">탭마다 줄 수가 모두 맞아요. 이제부터는 구글 현장에서 써요. 이 폰 안 자료는 ‘옮김’으로 표시해 두고 지우지 않았어요(처음 화면에서 다시 볼 수 있어요).</div>' + tbl + '<button type="button" id="lc-open">구글 현장 열기</button>';
          on('lc-open', function () { sss('sl:lcmv', null); clearBoots(); lss(CK, { u: t.u, k: t.k, m: t.m, v: '' }); lss(LK, null); location.replace(location.pathname); });
        });
      }).catch(function (e) {
        box.innerHTML = '<b>옮기지 못했어요</b><div class="sl-m" role="alert">' + esc(String(e && e.message || e)) + '</div><div class="sl-m">이 폰 자료는 그대로예요.</div><button type="button" id="lc-again">다시 시도</button><button type="button" class="sl-g" id="lc-later">이 폰 현장으로 돌아가기</button>';
        on('lc-again', function () { location.reload(); }); on('lc-later', function () { sss('sl:lcmv', null); var c = lsg(CK); if (c && c.u === t.u) lss(CK, null); location.replace(location.pathname); });
      });
  }

  // ----- v12.62 구글 현장 → 폰 안으로 내려받기 (lcMove 의 반대: 구글 엔진 lcPull 로 읽고, 이 기기 엔진의 lcMove 로 씀) -----
  //  · 구글 쪽에는 아무것도 쓰지 않음 · 이 기기에 이미 폰 안 자료가 있으면 먼저 묻고(백업 받기 → 지우고 받기) · 끝나면 탭마다 줄 수를 맞춰 보여 줌
  function reinit(create) { try { if (WK) WK.terminate(); } catch (e) {} WK = null; INIT = null; INFO = null; return init(create); }
  function lpost(act, p) {
    return wmsg({ op: 'post', engine: F.demo.e, mode: 'local', body: { kind: 'api', fn: 'appApi', args: [INFO.admin, act, p] } }, 120000).then(function (d) {
      var j = null; try { j = JSON.parse(d.text); } catch (e) {} if (!j || !j.ok) throw new Error(String(j && j.error || '이 기기에 저장하지 못했어요')); return j.r;
    });
  }
  function pullCancel() { sss('sl:lcpull', null); lss(LK, null); location.replace(location.pathname); }
  function pullScreen(t) {
    style();
    root('폰 안으로 내려받기', '<div class="sl-c"><b>구글 현장 자료를 이 기기 안으로 내려받을까요</b><div class="sl-m">이 구글 현장의 기록·설정·사진을 이 기기 안(폰 안 현장)으로 복사해요. 구글에 있는 자료는 지우거나 바꾸지 않아요. 받은 뒤 탭마다 줄 수를 맞춰 보여 드려요.</div>' +
      '<div class="lc-warn">폰 안 현장은 이 기기에만 저장돼요. 받은 뒤 백업 파일을 한 부 받아 두세요. 맞교대·직원 초대·메일 알림·캘린더는 폰 안에서는 안 돼요.</div>' +
      '<label style="display:flex;gap:10px;align-items:center;min-height:44px;margin-top:8px;font-weight:600"><input type="checkbox" id="lc-ph" checked style="width:22px;height:22px">사진·파일도 내려받기</label>' +
      '<button type="button" id="lc-pl">내려받기 시작</button><button type="button" class="sl-g" id="lc-pc">그만두기</button><div class="sl-m" role="alert" id="lc-err"></div></div>');
    on('lc-pl', function () { runPull(t, !!(D.getElementById('lc-ph') || {}).checked); });
    on('lc-pc', pullCancel);
  }
  function pullIds(books, files) {   // 시트 글에 번호가 나오는 현장 폴더 파일 + 드라이브 주소 꼴 번호
    var s = JSON.stringify(books), o = {}, re = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&(?:amp;)?)?id=)([\w-]{20,})/g, m;
    (files || []).forEach(function (f) { if (f && f.id && String(f.id).length >= 10 && s.indexOf(f.id) >= 0 && (f.size || 0) <= 20e6) o[f.id] = 1; });
    while ((m = re.exec(s))) o[m[1]] = 1; return Object.keys(o);
  }
  function runPull(t, photos) {
    var box = D.querySelector('#sl .sl-c'), log = function (s) { var e = D.getElementById('lc-steps'); if (e) e.insertAdjacentHTML('beforeend', '<div class="lc-step">' + esc(s) + '</div>'); };
    var L = null, books = [], map = {}, nf = 0, skip = 0;
    var busy = function () { box.innerHTML = '<b>내려받는 중이에요</b><div class="sl-m">화면을 닫지 말고 기다려 주세요. 사진이 많으면 몇 분 걸려요.</div><div id="sl-pb" class="sl-pb" role="progressbar" aria-label="내려받기" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="sl-pbi"></i></div><div id="lc-steps" aria-live="polite"></div>'; };
    busy();
    rpost(t, { op: 'list' }, 'lcPull').then(function (r) {
      L = r; log('구글 현장: ' + (r.site || '') + ' · 시트 ' + r.books.length + '개');
      return reinit(null);
    }).then(function (r) {
      if (r && !r.empty) return new Promise(function (ok, bad) {
        box.innerHTML = '<b>이 기기에 이미 폰 안 현장 자료가 있어요</b><div class="sl-m">내려받으려면 이 기기의 예전 폰 안 자료를 지워야 해요. 먼저 백업 파일을 받아 두세요(받은 파일로 언제든 되살릴 수 있어요).</div><button type="button" id="lc-wb">예전 자료 백업 파일 받기</button><button type="button" class="sl-g" id="lc-wx">예전 자료 지우고 내려받기</button><button type="button" class="sl-g" id="lc-pc2">그만두기</button>';
        on('lc-wb', function () { backup(); });
        on('lc-pc2', function () { bad(new Error('cancel')); });
        on('lc-wx', function () { ask('이 기기의 예전 폰 안 자료를 지우고 구글 현장 자료로 바꿀까요? 백업 파일을 받지 않았다면 되살릴 수 없어요.').then(function (y) { if (!y) return; busy(); wmsg({ op: 'wipe' }, 60000).then(function () { ok(); }, bad); }); });
      });
    }).then(function () {
      return reinit({ site: L.site, me: L.me || '관리자', type: L.type || '' });
    }).then(function (r) {
      if (!r || r.empty || !r.admin) throw new Error('이 기기에 현장을 만들지 못했어요');
      return lpost('lcMove', { op: 'check' });
    }).then(function (c) {
      if (!c.fresh) throw new Error('이 기기 현장이 비어 있지 않아 멈췄어요');
      var i = 0, step = function () {
        if (i >= L.books.length) return Promise.resolve();
        var b = L.books[i++];
        return rpost(t, { op: 'sheet', key: b.key }, 'lcPull').then(function (s) { books.push(s); progress(0.05 + 0.3 * i / L.books.length); return step(); });
      };
      return step();
    }).then(function () {
      log('시트 ' + books.length + '개 받음');
      var ids = photos ? pullIds(books, L.files) : [], j = 0;
      if (ids.length) log('사진·파일 ' + ids.length + '개 받는 중');
      var step = function () {
        if (j >= ids.length) return Promise.resolve();
        var id = ids[j++];
        return rpost(t, { op: 'file', id: id }, 'lcPull').then(function (f) {
          if (!f || !f.b64) { skip++; return; }
          return lpost('lcMove', { op: 'file', name: f.name, mime: f.mime, b64: f.b64 }).then(function (x) { if (x && x.id) { map[id] = x.id; nf++; } });
        }, function () { skip++; }).then(function () { progress(0.35 + 0.4 * j / ids.length); return step(); });
      };
      return step();
    }).then(function () {
      if (nf || skip) log('사진·파일 ' + nf + '개 받음' + (skip ? ' · ' + skip + '개는 받지 못함(현장 폴더 밖·큰 파일·구글 문서)' : ''));
      var ids = Object.keys(map), fix = function (tabs) { var s = JSON.stringify(tabs); ids.forEach(function (o) { s = s.split(o).join(map[o]); }); return JSON.parse(s); };
      var order = books.slice().sort(function (a, b) { return (a.role === 'PANEL_ID' ? 0 : 1) - (b.role === 'PANEL_ID' ? 0 : 1); }), k = 0;
      var step = function () {
        if (k >= order.length) return Promise.resolve();
        var s = order[k++];
        return lpost('lcMove', { op: 'sheet', role: s.role, name: s.name, tabs: fix(s.tabs) }).then(function (r) { log('‘' + s.name + '’ 탭 ' + (r.done || []).length + '개 저장'); progress(0.75 + 0.15 * k / order.length); return step(); });
      };
      return step();
    }).then(function () { return lpost('lcMove', { op: 'props', props: L.props || {} }); })
      .then(function () { return lpost('lcMove', { op: 'count', books: L.books.map(function (b) { return { key: b.key, role: b.role, name: b.name }; }) }); })
      .then(function (r) {
        progress(0.95);
        var rows = [], bad = 0, byKey = {}; (r.books || []).forEach(function (b) { byKey[b.key] = b; });
        L.books.forEach(function (b) {
          var got = byKey[b.key] || { tabs: {} };
          Object.keys(b.tabs || {}).forEach(function (tab) {
            var a = Math.max(0, b.tabs[tab] - 1); if (!a && !got.tabs[tab]) return;
            var keep = tab === '팀원' || (tab === '설정' && b.role === 'PANEL_ID'), n = Math.max(0, (got.tabs[tab] || 0) - 1), okk = keep || a === n;
            if (!okk) bad++; rows.push([b.name + ' › ' + tab, keep ? '이 기기 것 그대로' : a + ' → ' + n, okk]);
          });
        });
        var tbl = '<table class="lc-t">' + rows.map(function (x) { return '<tr><td>' + esc(x[0]) + '</td><td class="' + (x[2] ? 'lc-ok' : 'lc-no') + '">' + esc(x[1]) + '</td></tr>'; }).join('') + '</table>';
        if (bad) { box.innerHTML = '<b>줄 수가 맞지 않는 탭이 있어요</b><div class="sl-m">구글 현장 자료는 그대로예요. 다시 시도하거나 개발자에게 문의해 주세요.</div>' + tbl + '<button type="button" id="lc-again">다시 시도</button><button type="button" class="sl-g" id="lc-pc">구글 현장으로 돌아가기</button>'; on('lc-again', function () { location.reload(); }); on('lc-pc', pullCancel); return; }
        progress(1);
        var nm = { m: t.m === 'team' ? 'team' : 'admin', k: t.m === 'team' ? INFO.owner : INFO.admin };
        box.innerHTML = '<b>내려받았어요</b><div class="sl-m">탭마다 줄 수가 모두 맞아요. 이제부터 이 기기 안(폰 안 현장)에서 써요. 구글 현장 자료는 그대로 남아 있어요. 먼저 백업 파일을 한 부 받아 두세요.</div>' + tbl + '<button type="button" id="lc-open">폰 안 현장 열기</button>';
        on('lc-open', function () { var c = lsg(CK); if (c) lss('sl:lcfrom', c); lss(CK, null); sss('sl:lcpull', null); clearBoots(); M = nm; lss(LK, nm); sss('sl:lcfirst', 1); location.replace(location.pathname); });
      }).catch(function (e) {
        if (e && e.message === 'cancel') return pullCancel();
        box.innerHTML = '<b>내려받지 못했어요</b><div class="sl-m" role="alert">' + esc(String(e && e.message || e)) + '</div><div class="sl-m">구글 현장 자료는 그대로예요.</div><button type="button" id="lc-again">다시 시도</button><button type="button" class="sl-g" id="lc-pc">구글 현장으로 돌아가기</button>';
        on('lc-again', function () { location.reload(); }); on('lc-pc', pullCancel);
      });
  }

  // ----- 앱 화면 안: 홈 안내 · 설정 카드 · 저장 오류 · 다른 창 · 7일 알림 · 안 되는 입구 숨기기 -----
  var APPCSS = '.lc-card{border:2px solid var(--c-pri,#0f766e)!important}.lc-card b{font-size:16px}.lc-card .lc-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.lc-card .lc-row button{flex:1 1 140px;min-height:44px}' +
    '.lc-bar{position:fixed;left:0;right:0;top:0;z-index:10040;background:#b91c1c;color:#fff;padding:calc(10px + env(safe-area-inset-top)) 12px 10px 16px;display:flex;gap:8px;align-items:center;font:600 14px/1.4 SisulSans,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}.lc-bar span{flex:1}.lc-bar button{min-height:44px;border:0;border-radius:10px;background:#fff;color:#b91c1c;font:inherit;padding:0 12px}' +
    '.lc-sheet{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:10030;background:var(--card,#fff);color:var(--g-900,#111827);border:1px solid var(--g-300,#d1d5db);border-radius:16px;padding:16px;box-shadow:0 6px 20px rgba(0,0,0,.16);font:15px/1.5 SisulSans,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}.lc-sheet b{display:block;font-size:16px;margin-bottom:4px}.lc-sheet .lc-row{display:flex;gap:8px;margin-top:12px}.lc-sheet button{flex:1;min-height:44px;border:0;border-radius:12px;font:inherit;font-weight:600;background:var(--g-100,#f3f4f6);color:var(--g-900,#111827)}.lc-sheet button.p{background:var(--c-pri,#0f766e);color:#fff}' +
    '@media (prefers-color-scheme:dark){.lc-sheet{background:var(--card,#161b26);color:var(--g-900,#e5e7eb);border-color:var(--g-200,#2a3344)}.lc-sheet button{background:#1f2937;color:var(--g-900,#e5e7eb)}}' +
    '.lc-bkn{font-size:13px;color:var(--g-700,#374151);word-break:break-all}.lc-bkm{font-size:14px;margin-top:8px;line-height:1.55}.lc-bkw{color:var(--c-warn,#b45309)}.lc-sheet button.lc-cp,.lc-inapp button{flex:none;min-height:44px;padding:0 12px;border:1px solid var(--g-300,#d1d5db);border-radius:12px;background:var(--card,#fff);color:var(--g-900,#111827);font:inherit;font-weight:600}' +
    '.lc-inapp{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:4px 0 8px;padding:8px 12px;border:1px solid var(--g-200,#e5e7eb);border-radius:12px;font-size:14px;line-height:1.45;color:var(--g-700,#374151)}.lc-inapp span{flex:1 1 200px}.lc-iab-b{display:flex;gap:6px;flex-wrap:wrap}.lc-inapp button.lc-ix{border:0;background:transparent}' +
    '@media (prefers-color-scheme:dark){.lc-bkn,.lc-inapp{color:#cbd5e1}.lc-bkw{color:#fcd34d}.lc-sheet button.lc-cp,.lc-inapp button{background:#1f2937;color:#e5e7eb;border-color:#2a3344}.lc-inapp{border-color:#2a3344}}' +
    '.lc-card.lc-ok > .mt:not(.lc-last){display:none}.lc-card.lc-ok b{font-size:15px}.lc-card.lc-ok .lc-last{color:var(--c-ok,#166534)}.lc-card.lc-ok{border-width:1px!important}' +
    'html.lc-on .sl-clear,html.lc-on #bk-full,html.lc-on #t-mem,html.lc-on .lc-hide,html.lc-on .sx-mods{display:none!important}';
  function lastText() { if (INFO && INFO.moved) return '구글 현장으로 옮긴 자료예요 (' + ymd(INFO.moved.at || Date.now()) + ') · 새 기록은 구글 현장에 하세요'; var lb = INFO && INFO.lastBackup; return lb ? '마지막 백업 ' + ymd(lb) + ' (' + ago(lb) + ')' : '아직 백업 파일을 받지 않았어요'; }
  function cardHtml(full) {
    return '<b>이 자료는 이 폰에만 있어요</b><div class="mt" style="margin:6px 0 0;line-height:1.55">폰을 잃어버리거나 앱을 지우면 기록이 사라져요. 백업 파일을 받아 PC·메일·드라이브에 한 부 옮겨 두세요.</div>' +
      '<div class="mt lc-last" style="margin-top:6px;font-weight:600">' + esc(lastText()) + '</div>' +
      '<div class="lc-row"><button type="button" class="lc-b1">파일로 백업 받기</button>' + (full ? '<button type="button" class="m lc-b2">파일에서 되돌리기</button>' : '') + '<button type="button" class="m lc-b3">구글 계정 연결</button></div>' +
      (full ? '<div class="mt lc-st" style="margin-top:10px;line-height:1.55"></div>' : '');
  }
  // 단추는 문서 한 곳에서 받음 (화면 코드가 설정 칸을 innerHTML 로 다시 그려도 그대로 동작)
  function wire() {}
  D.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('.lc-card .lc-b1,.lc-card .lc-b2,.lc-card .lc-b3'); if (!t) return;
    e.preventDefault(); if (t.classList.contains('lc-b1')) backup(); else if (t.classList.contains('lc-b2')) restorePick(false); else if (W.__SUB) W.__SUB.gate(connectGoogle); else connectGoogle();
  });
  function putCard(id, full) {
    var s = D.getElementById(id); if (!s) return;
    var put = function () {
      if (s.querySelector('.lc-card')) return;
      var c = D.createElement('div'); c.className = 'card lc-card'; c.setAttribute('role', 'region'); c.setAttribute('aria-label', '이 폰 안 현장'); c.innerHTML = cardHtml(full); wire(c);
      s.insertBefore(c, s.firstChild); if (full) status(c); okMark();
    };
    put(); try { new MutationObserver(function () { if (!s.querySelector('.lc-card')) setTimeout(put, 50); }).observe(s, { childList: true }); } catch (e) {}
  }
  function status(c) {
    var el = c.querySelector('.lc-st'); if (!el) return;
    var parts = ['자료는 이 기기 안(' + (W.FacAndroid ? '시설ERP 앱' : '이 브라우저') + ')에만 저장돼요. 다른 앱·브라우저에서는 안 보여요.'];
    var est = navigator.storage && navigator.storage.estimate ? navigator.storage.estimate().catch(function () { return null; }) : Promise.resolve(null);
    var per = navigator.storage && navigator.storage.persisted ? navigator.storage.persisted().catch(function () { return null; }) : Promise.resolve(null);
    Promise.all([est, per]).then(function (x) {
      if (x[0] && x[0].usage != null) parts.push('쓰는 공간 ' + (x[0].usage / 1048576).toFixed(1) + 'MB');
      if (x[1] === true) parts.push('저장 공간이 부족해도 지우지 않도록 요청돼 있어요');
      else if (x[1] === false) parts.push('저장 공간이 부족하면 폰이 지울 수 있어요 — 홈 화면에 추가해 두면 덜 지워져요');
      if (ios() && !standalone()) parts.push('아이폰 사파리는 7일 넘게 안 열면 지울 수 있어요. 공유 › 홈 화면에 추가해서 쓰세요');
      el.textContent = parts.join(' · ');
    });
  }
  function paint() { [].forEach.call(D.querySelectorAll('.lc-card .lc-last'), function (x) { x.textContent = lastText(); }); okMark(); }
  // v12.67 홈 카드: 7일 안에 백업했으면 한 줄로 작게(설명 숨김), 백업 전·7일 지남이면 지금처럼 크게
  function okMark() { var lb = INFO && INFO.lastBackup, ok = !!(lb && !(INFO && INFO.moved) && Date.now() - lb < 7 * 864e5); [].forEach.call(D.querySelectorAll('#p-home .lc-card'), function (c) { c.classList.toggle('lc-ok', ok); }); }
  var saveBar = null;
  function saveState(err) {
    if (!err) { if (saveBar) { saveBar.remove(); saveBar = null; } return; }
    if (!D.body) return;
    if (!saveBar) { saveBar = D.createElement('div'); saveBar.className = 'lc-bar'; saveBar.setAttribute('role', 'alert'); D.body.appendChild(saveBar); }
    saveBar.innerHTML = '<span>' + (err === 'quota' ? '폰 저장 공간이 부족해서 마지막 기록을 저장하지 못했어요. 공간을 비우고 다시 저장을 눌러 주세요' : '마지막 기록을 폰에 저장하지 못했어요. 다시 저장을 눌러 주세요') + '</span><button type="button">다시 저장</button>';
    saveBar.querySelector('button').onclick = function () { wop({ op: 'flush' }).then(function (r) { saveState(r && r.err || ''); if (r && !r.err) toast('저장했어요'); }, function () {}); };
  }
  function halt() {
    if (HALT) return; HALT = true;
    var ov = D.createElement('div'); ov.className = 'sl-lg'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="sl-lg-h"><b>다른 창에서 열었어요</b></div><div class="sl-lg-b" style="overflow:auto;padding:16px;font-size:15px;line-height:1.6"><p style="margin:0 0 12px">이 현장을 다른 창(탭)이나 다른 화면에서 열어서, 자료가 엇갈리지 않게 여기서는 멈췄어요. 여기서 확인받은 기록은 모두 저장돼 있어요.</p><button type="button" style="width:100%;min-height:48px;border:0;border-radius:12px;background:var(--c-pri,#0f766e);color:#fff;font:inherit;font-weight:600">여기서 다시 열기</button></div>';
    (D.body || D.documentElement).appendChild(ov); ov.querySelector('button').onclick = function () { location.reload(); };
  }
  function nudge() {
    if (!INFO || INFO.empty || HALT || D.querySelector('.lc-sheet')) return;
    var lb = INFO.lastBackup || 0, made = INFO.created || 0, now = Date.now();
    var due = lb ? now - lb > 7 * DAY : (made && now - made > DAY);
    if (!due || (INFO.nudged && now - INFO.nudged < DAY) || ssg('sl:lcn')) return;
    sss('sl:lcn', 1);
    var b = D.createElement('div'); b.className = 'lc-sheet'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', '백업 알림');
    b.innerHTML = '<b>' + (lb ? '백업한 지 ' + ago(lb) + '가 지났어요' : '아직 백업 파일이 없어요') + '</b><div>이 현장 자료는 이 폰에만 있어요. 백업 파일을 받아 두면 폰을 바꾸거나 잃어버려도 되살릴 수 있어요.</div><div class="lc-row"><button type="button" class="p">지금 백업 받기</button><button type="button">나중에</button></div>';
    var bs = b.querySelectorAll('button'), done = function () { b.remove(); wop({ op: 'meta', set: { nudged: Date.now() } }).then(function () { if (INFO) INFO.nudged = Date.now(); }, function () {}); };
    bs[0].onclick = function () { done(); backup(); }; bs[1].onclick = done;
    D.body.appendChild(b);
  }
  function connectGoogle() {
    var ov = D.createElement('div'); ov.className = 'sl-lg'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    var oauth = /^https:\/\/script\.google\.com\//.test(String((S._ || {}).OAUTH || ''));
    ov.innerHTML = '<div class="sl-lg-h"><b>구글 계정 연결</b><button type="button" aria-label="닫기">닫기</button></div><div class="sl-lg-b" style="overflow:auto;padding:16px;font-size:15px;line-height:1.6">' +
      '<p style="margin:0 0 8px">구글 계정에 현장을 만들면 이 폰 자료를 그리로 옮겨요. 그 뒤로는 자료가 내 구글 드라이브·시트에 저장되고, 맞교대·직원 초대·메일 알림·캘린더·회사 PC 업로드·백업이 모두 돼요.</p>' +
      '<ol style="padding-left:20px;margin:8px 0"><li>먼저 아래에서 <b>백업 파일</b>을 받아 두세요(만일을 위해).</li><li><b>구글 현장 만들기</b>를 눌러 안내대로 설치해요. 기존 설치 과정과 같아요.</li><li>설치 끝에 나온 링크를 이 화면에서 열면(또는 ‘초대 링크가 있어요’에 붙여 넣으면) 옮기기 화면이 나와요.</li><li>옮긴 뒤 탭마다 줄 수를 맞춰 보여 드려요. 이 폰 자료는 지우지 않아요.</li></ol>' +
      '<div style="display:grid;gap:8px;margin-top:12px"><button type="button" class="lc-x1" style="min-height:48px;border:0;border-radius:12px;background:var(--g-100,#f3f4f6);color:var(--g-900,#111827);font:inherit;font-weight:600">백업 파일 받기</button><button type="button" class="lc-x2" style="min-height:48px;border:0;border-radius:12px;background:var(--c-pri,#0f766e);color:#fff;font:inherit;font-weight:600">구글 현장 만들기</button><button type="button" class="lc-x3" style="min-height:48px;border:0;border-radius:12px;background:var(--g-100,#f3f4f6);color:var(--g-900,#111827);font:inherit;font-weight:600">설치를 마쳤어요 · 링크 붙여 넣기</button></div></div>';
    D.body.appendChild(ov);
    var q = function (s, f) { ov.querySelector(s).onclick = f; };
    q('[aria-label="닫기"]', function () { ov.remove(); });
    q('.lc-x1', backup);
    q('.lc-x2', function () { flush(); location.assign(location.pathname + (oauth ? '#start=choose' : '#start=make')); });
    q('.lc-x3', function () { flush(); location.assign(location.pathname + '#start=invite'); });
  }
  W.__LCP.connect = connectGoogle;   // v12.62 sub.js 구독 안내의 '구글 계정 연결하기'
  // 기기 안 파일(사진·첨부) 열기: 드라이브 주소·기기 안 주소 → 워커에서 꺼내 이 화면에서 보여 줌
  function fileId(u) { var m = /drive\.google\.com\/file\/d\/([\w-]{10,})/.exec(u) || /local\.invalid\/files\/([\w-]{10,})/.exec(u) || /[?&]id=([\w-]{10,})/.exec(/drive\.google\.com/.test(u) ? u : ''); return m ? m[1] : ''; }
  function showFile(id) {
    wop({ op: 'file', fid: id }).then(function (f) {
      var bin = atob(f.b64), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([a], { type: f.mime }));
      if (/^image\//.test(f.mime)) {
        var ov = D.createElement('div'); ov.className = 'sl-lg'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
        ov.innerHTML = '<div class="sl-lg-h"><b>' + esc(f.name) + '</b><button type="button">닫기</button></div><div class="sl-lg-b" style="display:flex;align-items:center;justify-content:center;background:#000"><img alt="' + esc(f.name) + '" style="max-width:100%;max-height:100%;object-fit:contain"></div>';
        ov.querySelector('img').src = url; D.body.appendChild(ov); ov.querySelector('button').onclick = function () { ov.remove(); URL.revokeObjectURL(url); };
      } else { var l = D.createElement('a'); l.href = url; l.download = f.name; D.body.appendChild(l); l.click(); setTimeout(function () { l.remove(); URL.revokeObjectURL(url); }, 4000); }
    }, function () { toast('구글 계정을 연결하면 쓸 수 있어요 · 이 파일은 이 폰에서 열 수 없어요', 5000); });
  }
  function navLocal(url) {
    var u = String(url || ''); if (!u) return false;
    var x = null; try { x = new URL(u, location.href); } catch (e) { return false; }
    if (x.hostname === 'local.invalid' && /\/exec$/.test(x.pathname)) {
      var k = x.searchParams.get('k'), m = x.searchParams.get('m'), lp = x.searchParams.get('p');
      if (lp) { if (/^(privacy|terms)$/.test(lp)) { location.assign(lp + '.html'); return true; } if (lp === 'oss') { location.assign('font-license.txt'); return true; } return false; }
      if (okKey(k)) { M.k = k; M.m = m === 'team' ? 'team' : 'admin'; lss(LK, M); location.replace(location.pathname); return true; }
      return false;
    }
    var id = fileId(u); if (id && (x.hostname === 'local.invalid' || /(^|\.)google\.com$/.test(x.hostname))) { showFile(id); return true; }
    if (x.hostname === 'local.invalid' || (/(^|\.)google\.com$/.test(x.hostname) && /\/(document|spreadsheets|forms|drive|calendar)\//.test(x.pathname))) { toast('구글 계정을 연결하면 쓸 수 있어요 · 이 폰 안 현장에서는 구글 문서·시트를 열 수 없어요', 5000); return true; }
    return false;
  }
  function installLocalNav() {
    var oo = W.open;
    W.open = function (url, t) { try { if (conn() && navLocal(url)) return W; } catch (e) {} return oo.apply(W, arguments); };
    D.addEventListener('click', function (e) { if (!conn()) return; var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; if (navLocal(a.getAttribute('href'))) e.preventDefault(); }, true);
  }
  // 안 되는 입구 숨기기: 팀 화면 '팀' 탭(직원 초대) · 이 기기 연결 지우기 · 구글 드라이브 전체 백업 카드 · 구독·푸시·회사 PC·업체 링크 카드 (글자로 찾음)
  var HIDE_RE = /^(구독|요금|앱 푸시|푸시 알림|회사 PC|PC 업로드|업무일지 자동 업로드|점검 업체|업체 링크|직원 초대|팀원 초대|내 폰 옮기기|이 기기 연결|본사|커넥트|AI 연결|AI 도움|설정 백업·복원|하자 접수)/;
  function hideCards() {
    var tv = D.getElementById('terms-ov');   // 첫 실행 이용 안내: 폰 안 모드의 저장 위치를 한 줄 덧붙임 (안내 글 자체는 store/ 수정안대로 승인 뒤 바꿈)
    if (tv && !tv.querySelector('.lc-tn')) { var bt = tv.querySelector('button'), n = D.createElement('div'); n.className = 'lc-tn'; n.style.cssText = 'margin:12px 0 0;padding:10px 12px;border-radius:12px;background:var(--c-ok-bg,#ecfdf5);color:#065f46;font-size:var(--fs-body,15px);line-height:1.5'; n.textContent = '지금은 로그인 없이 쓰는 ‘폰 안 현장’이라 자료가 이 폰 안에만 저장돼요. 구글 계정을 연결하면 내 구글 계정으로 옮겨요.'; if (bt && bt.parentNode) bt.parentNode.insertBefore(n, bt); }
    [].forEach.call(D.querySelectorAll('#p-set .card,#p-set .it,#p-ctl .card,#p-ctl .it,#p-help .card'), function (c) {
      if (c.classList.contains('lc-card') || c.classList.contains('lc-hide')) return;
      var b = c.querySelector('b'), t = (b && b.textContent || '').trim(); if (t && HIDE_RE.test(t)) c.classList.add('lc-hide');
    });
  }
  function inApp() {
    style(); D.documentElement.classList.add('lc-on');
    putCard('p-home', false); putCard('p-set', true); putCard('p-ctl', true);
    inAppBar(); { var ih = D.getElementById('p-home'); if (ih && iab()) try { new MutationObserver(function () { if (!ih.querySelector('.lc-inapp') && !ssg('sl:iabx')) setTimeout(inAppBar, 50); }).observe(ih, { childList: true }); } catch (e) {} }
    hideCards(); try { new MutationObserver(function () { clearTimeout(hideCards.t); hideCards.t = setTimeout(hideCards, 120); }).observe(D.body, { childList: true, subtree: true }); } catch (e) {}
    if (ssg('sl:lcfirst')) { sss('sl:lcfirst', null); setTimeout(function () { try { if (typeof W.tab === 'function' && D.getElementById('p-home')) W.tab('home'); } catch (e) {} if (ios() && !standalone()) toast('아이폰은 공유 › 홈 화면에 추가해서 써야 자료가 오래 남아요', 8000); }, 400); }
    INIT && INIT.then(function () { paint(); setTimeout(nudge, 2500); }, function () {});
  }

  // ----- 시작 -----
  W.addEventListener('pagehide', flush);
  D.addEventListener('visibilitychange', function () { if (D.visibilityState === 'hidden') flush(); });
  var h = location.hash || '';
  if (/[#&](demo|vendors|clear)(=|&|$)/.test(h) || /[#&]m=vendor/.test(h) || demoOrVend()) { S.boot(); return; }
  if (/^#start=/.test(h)) { S.boot(); return; }
  if (M.pull && !okKey(M.k)) { var pt = ssg('sl:lcpull'); if (pt && pt.u && okKey(pt.k)) { pullScreen(pt); return; } lss(LK, null); S.boot(); return; }   // v12.62 구글 → 폰 안
  var t = target();
  if (t && !(INFO && INFO.moved)) {
    if (!okKey(M.k)) { sss('sl:lcmv', null); lss(LK, null); S.boot(); return; }
    moveScreen(t); return;
  }
  if (M.restore && !okKey(M.k)) { style(); root('백업 파일로 되살리기', '<div class="sl-c"><b>받아 둔 백업 파일을 골라 주세요</b><div class="sl-m">‘시설ERP_폰백업_…json’ 또는 ‘SisulERP_phone_backup_…json’ 파일이에요. 고르면 이 폰에 그대로 되살려요.</div><button type="button" id="lc-rf">파일 고르기</button><button type="button" class="sl-g" id="lc-home">처음 화면으로</button><div class="sl-m" role="alert"></div></div>'); on('lc-rf', function () { restorePick(true); }); on('lc-home', function () { lss(LK, null); goStart('choose'); }); return; }
  if (!okKey(M.k)) { prepare(); return; }
  init().then(function (r) {
    if (r.empty) { empty(); return; }
    var want = M.m === 'admin' ? r.admin : r.owner;
    if (want && [r.admin, r.owner].indexOf(M.k) < 0) { M.k = want; lss(LK, M); clearBoots(); location.replace(location.pathname); }
  }, function (e) { fail(e); });
  installLocalNav();
  D.addEventListener('DOMContentLoaded', function () { if (conn()) setTimeout(inApp, 300); });
  S.boot();
})();
