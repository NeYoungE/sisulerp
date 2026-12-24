/* 시설ERP 공개 서식 채움 페이지 (v12.86 → P3 12/9 '채우기는 결제 서버에서', 로그인 없음) — /form/<서식>/ 에서 씀
 * 이 파일은 껍데기만: 칸을 찾거나 채우는 코드는 없다. 칸 찾기·채우기는 결제 서버(formfill)에서만.
 * ① 법제처 최신본 찾기(law.js locate — 심부름만, 서식 시행일 표시) → ② 결제 서버에 {서식 번호, 법제처 파일 번호} 를 보내 칸 목록(이름·종류만)을 받음
 * — 서버가 법제처 파일을 못 받으면 이 사이트의 보관본(법제처에서 받은 원본 그대로)을 보내 다시 부탁(서버는 지문이 같은 보관본만 받음)
 * ③ 칸 목록으로 입력 칸 → ④ 적은 값을 서버에 한 번 보내 채운 한글(hwpx) 파일을 받아 내려받기. 서버는 값을 저장·기록하지 않음
 * ⑤ 건물 정보(상호·소재지·용도·층수·연면적·등급 등 여러 서식에 되풀이되는 칸)는 이 기기(localStorage)에만 기억해 다음 서식에 자동으로
 * 순수 함수(P1FP)는 Node 시험(t11/t_formpub.js·qa_formsrv.js)에서도 씀
 */
(function (root, make) {
  var m = make();
  if (typeof module === 'object' && module && module.exports) module.exports = m; else { root.P1FP = m; if (root.document) m.boot(root); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var KEY = 'sisulerp_bldg_v1', VMAX = 200, TIMEOUT = 90000;
  // 칸 이름(공백·괄호 뺀 것) → 건물 정보 묶음. 서식마다 같은 뜻을 다른 이름으로 씀(상호·대상명·명칭)
  var GROUPS = [
    ['name', '건물 이름(상호·대상명)', /^(상호|대상명|명칭|대상물명칭|대상물명칭상호|명칭대상|특정소방대상물명칭|소방안전관리대상물명칭)$/],
    ['addr', '소재지(주소)', /^(소재지|주소|대상물소재지)$/],
    ['use', '용도', /^(용도|대상물구분용도)$/],
    ['b', '지하층', /^지하층$/], ['f', '지상층', /^지상층$/],
    ['area', '연면적', /^연면적(㎡|m2)?$/], ['barea', '바닥면적', /^바닥면적(㎡|m2)?$/], ['dong', '동수', /^동수$/],
    ['grade', '등급', /^등급$/], ['ceo', '대표자', /^대표자$/], ['tel', '전화번호', /^전화번호$/]
  ];
  function nz(s) { return String(s == null ? '' : s).replace(/[\s:：()\[\]<>·.]/g, ''); }
  function group(label) { var n = nz(label); for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i][2].test(n)) return GROUPS[i][0]; return ''; }
  // 신청인이 쓰지 않는 칸(서식에 '바탕색이 어두운 칸은 신청인이 작성하지 않으며'), 쪽 표시, 안내 글이 칸으로 잡힌 것 → 화면에 안 보임(채우지 않음)
  function hidden(label) { var n = nz(label); return /^(접수번호|접수일자|접수일시|처리기간|업체코드|앞쪽|뒤쪽|처리절차|처리기관)/.test(n) || /에는해당되는곳에/.test(n) || /귀하$/.test(n); }
  function longish(label) { return /(내용|사항|비고|사유|결과|조치|방법|계획|의견)/.test(nz(label)); }
  // 보이는 글만 다듬는다(칸 열쇠 이름은 그대로): '및'·'또는' 앞뒤 띄우기 · 기간·사유 칸에 잘못 붙은 '성명' 떼기
  function shown(label) {
    var a = String(label).split('/');
    if (a.length === 2 && a[1] === '성명' && /(기간|사유)$/.test(a[0])) a = [a[0]];
    for (var i = 0; i < a.length; i++) a[i] = a[i].replace(/([가-힣])(및|또는)(?=[가-힣])/g, '$1 $2 ');
    return a.join(' · ');
  }
  // 보이는 이름이 같은 칸은 목록에 한 번만 — 뒤의 칸은 앞 칸의 '같은 이름 칸 더'(twins, 자기 칸 번호 그대로)로 접는다
  function fold(fields) {
    var out = [], at = {};
    (fields || []).forEach(function (f) {
      var n = shown(f.label);
      if (Object.prototype.hasOwnProperty.call(at, n)) { var h = at[n]; (h.twins = h.twins || []).push(f); return; }
      var c = {}; Object.keys(f).forEach(function (k) { c[k] = f[k]; }); delete c.twins;
      at[n] = c; out.push(c);
    });
    return out;
  }
  function ymd(s) { s = String(s || '').replace(/\D/g, ''); return s.length === 8 ? s.slice(0, 4) + '. ' + (+s.slice(4, 6)) + '. ' + (+s.slice(6)) + '.' : ''; }
  function memLoad(ls) { try { var o = JSON.parse(ls.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  // 채운 값 V → 기억할 것만 (건물 정보 묶음, 빈 값 제외, 길이 200자까지)
  function memFrom(V) { var o = {}; Object.keys(V || {}).forEach(function (k) { var g = group(k), v = String(V[k] == null ? '' : V[k]).trim(); if (g && v && v.length <= 200) o[g] = v; }); return o; }
  function memSave(ls, V) { var o = memLoad(ls), n = memFrom(V), c = 0; Object.keys(n).forEach(function (k) { o[k] = n[k]; c++; }); if (c) try { ls.setItem(KEY, JSON.stringify(o)); } catch (e) {} return c; }
  function memFor(label, mem) { var g = group(label); return g && mem[g] != null ? mem[g] : ''; }
  // (O43) 서식 번호 → 법 표기. 12 → '제12호', '13의2' → '제13호의2' (법령 본문 표기 '별지 제13호의2서식'). 모양이 다르면 '제<번호>호' 그대로
  function lawNo(no) { var t = String(no == null ? '' : no).trim(), m = /^(\d{1,3})\s*호?\s*(?:의\s*(\d{1,2}))?$/.exec(t); return m ? '제' + (+m[1]) + '호' + (m[2] ? '의' + (+m[2]) : '') : '제' + t + '호'; }
  function formLabel(no) { return '별지 ' + lawNo(no) + '서식'; }
  function fname(title) { return String(title || '서식').replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim() + '.hwpx'; }
  // base64 (보관본 보내기·채운 파일 받기)
  function b64enc(u) { var s = '', CH = 0x8000; for (var i = 0; i < u.length; i += CH) s += String.fromCharCode.apply(null, Array.prototype.slice.call(u.subarray(i, i + CH))); return btoa(s); }
  function b64dec(b) { var s = atob(String(b || '')), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  // 서버로 보낼 값: 칸 번호('3', 같은 이름 다른 자리 '3.1') → 글자(200자까지). 빈 값은 안 보냄
  function pack(list) { var o = {}, bad = ''; (list || []).forEach(function (x) { var v = String(x.v == null ? '' : x.v); if (!v.trim()) return; if (v.length > VMAX) bad = x.label || x.k; o[x.k] = v; }); return { val: o, bad: bad }; }
  function payOk(u) { return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,}\/exec$/.test(String(u || '')) ? String(u) : ''; }
  function ask(W, pay, body) {
    var ctl = typeof W.AbortController === 'function' ? new W.AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, TIMEOUT) : 0;
    return W.fetch(pay, { method: 'POST', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (tm) clearTimeout(tm); return r.ok ? r.json() : { ok: false, error: 'http ' + r.status }; }, function () { if (tm) clearTimeout(tm); return { ok: false, error: 'net' }; });
  }

  function boot(W) {
    var D = W.document, $ = function (id) { return D.getElementById(id); };
    var M; try { M = JSON.parse($('fp-meta').textContent); } catch (e) { return; }
    var L = W.P1LAW, st = $('fp-st'), box = $('fp-fields'), go = $('fp-go'), PAY = payOk(M.pay), S = { fields: [], fh: '', seq: '', b64: '', src: '' };
    var ls = (function () { try { var x = W.localStorage; x.getItem(KEY); return x; } catch (e) { return { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} }; } })();
    function say(t, bad) { st.textContent = t; st.className = bad ? 'st bad' : 'st'; }
    function el(tag, attrs, text) { var e = D.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }
    function memShow() {
      var m = memLoad(ls), names = GROUPS.filter(function (g) { return m[g[0]]; }).map(function (g) { return g[1]; }), b = $('fp-mem');
      if (!b) return; b.hidden = !names.length; $('fp-memlist').textContent = names.join(', ');
    }
    if ($('fp-memdel')) $('fp-memdel').onclick = function () { try { ls.removeItem(KEY); } catch (e) {} memShow(); render(); say('이 기기에 기억한 건물 정보를 지웠어요.'); };
    memShow();
    var dateEl = $('fp-date'); function setDate(t) { if (dateEl) dateEl.textContent = t; }
    if (!PAY) { if (st && !st.hasAttribute('data-off')) say('이 페이지에서 바로 채우기는 아직 열지 않았어요. 원본 서식(한글)을 받아 채워 주세요.'); setDate('보관본 ' + M.got + ' 법제처에서 받음'); return; }   // 채우기가 열리지 않은 빌드: 페이지에 적힌 안내를 그대로 둠
    if (typeof W.fetch !== 'function' || typeof W.atob !== 'function') { say('이 브라우저에서는 채우지 못해요. 아래 법제처 링크에서 원본을 받아 주세요.', true); return; }
    // ① 최신본 찾기 (법제처 — law.js 는 심부름만)
    say('법제처에서 최신 서식을 확인하는 중…');
    var live = L && L.locate ? L.locate(M.law, '별지 ' + lawNo(M.no), { pay: PAY }).then(null, function () { return { error: 'net' }; }) : Promise.resolve({ error: 'skip' });
    function saved() { return W.fetch(M.file, { credentials: 'omit' }).then(function (x) { if (!x.ok) throw new Error('http'); return x.arrayBuffer(); }).then(function (b) { return b64enc(new Uint8Array(b)); }); }
    function fields(seq) {
      say('서식 칸을 읽는 중…');
      return ask(W, PAY, { kind: 'formfill', act: 'fields', id: M.id, seq: seq || '' }).then(function (r) {
        if (r && r.ok) return r;
        if (r && r.need !== 'file') throw new Error(String(r && r.error || 'file'));
        return saved().then(function (b64) { S.b64 = b64; return ask(W, PAY, { kind: 'formfill', act: 'fields', id: M.id, b64: b64 }); }).then(function (r2) { if (!r2 || !r2.ok) throw new Error(String(r2 && r2.error || 'file')); return r2; });
      });
    }
    var liveSeq = '';
    live.then(function (r) {
      liveSeq = r && !r.error && r.seq ? String(r.seq) : '';
      if (r && !r.error && r.form) {
        var fd = ymd(r.form.date), ld = ymd(r.law && r.law.efd);
        setDate((fd ? '서식 시행일 ' + fd : '') + (fd && ld ? ' · ' : '') + (ld ? '법령 시행일 ' + ld : '') + ' (법제처 ' + (L.kstDay ? L.kstDay() : '') + ' 확인)');
      } else setDate('법제처 최신본을 지금 확인하지 못했어요. 아래 보관본(' + M.got + ' 받음)으로 채웁니다.');
      return fields(liveSeq);
    }).then(function (r) {
      S.fh = r.fh; S.seq = r.src === 'live' ? (r.seq || liveSeq || '') : ''; S.src = r.src; if (r.src === 'live') S.b64 = '';
      S.fields = fold((r.fields || []).filter(function (f) { return f && typeof f.label === 'string' && !hidden(f.label); }));
      render();
      var note = r.src === 'live' ? '법제처 최신본을 받았어요.' : '이 사이트 보관본(' + M.got + ' 법제처에서 받은 원본)을 씁니다.';
      if (r.src === 'saved' && liveSeq && M.seq && liveSeq !== M.seq) note += ' 법제처에 보관본과 다른 파일이 있어요 — 제출 전 아래 법제처 링크에서 최신본을 확인해 주세요.';
      else if (r.src === 'saved' && liveSeq && !M.seq) note += ' 최신본과 같은지는 아래 법제처 링크에서 확인해 주세요.';
      say(note + ' 칸 ' + S.fields.length + '개를 채울 수 있어요.' + (S.fields.length < 5 ? ' 이 서식은 칸을 자동으로 일부만 찾았어요 — 내려받은 뒤 한글에서 나머지를 채워 주세요.' : ''));
      go.disabled = false;
    }).then(null, function (e) { say('서식을 불러오지 못했어요' + (e && /잠시/.test(e.message) ? '(사람이 많아요, 잠시 뒤에 다시)' : '') + '. 인터넷을 확인하고 다시 열어 주세요. 원본은 아래 법제처 링크에서 받을 수 있어요.', true); });

    function render() {
      if (!S.fields.length) return;
      var m = memLoad(ls); box.textContent = '';
      S.fields.forEach(function (f) {
        var row = el('div', { 'class': 'row' }), id = 'fp-i' + f.k, pre = memFor(f.label, m);
        var main = control(f, id, f.k, pre, shown(f.label)); main.setAttribute('data-name', f.label); row.appendChild(main);
        var more = Math.min(+f.more || 0, 9), tw = f.twins || [], all = more + tw.length;
        if (all > 0) {   // 같은 이름 칸이 서식에 더 있음(예: 신고인 칸·여러 대상물 줄) — 저절로 같은 값을 넣지 않고 따로 적게
          var dt = el('details', { 'class': 'more' }); dt.appendChild(el('summary', null, '같은 이름 칸이 ' + all + '곳 더 있어요 (필요하면 적기)'));
          for (var j = 1; j <= more; j++) dt.appendChild(control(f, id + '_m' + j, f.k + '.' + j, '', shown(f.label) + ' — ' + (j + 1) + '번째 자리'));
          tw.forEach(function (t, i) { dt.appendChild(control(t, 'fp-i' + t.k, t.k, '', shown(f.label) + ' — ' + (more + i + 2) + '번째 자리')); });
          row.appendChild(dt);
        }
        box.appendChild(row);
      });
    }
    function control(f, id, k, pre, title) {
      var wrap = el('div', { 'class': 'ctl' });
      if (f.kind === 'check' && f.opts && f.opts.length) {
        var fs = el('fieldset', { 'data-k': k }); fs.appendChild(el('legend', null, title));
        f.opts.forEach(function (o, j) { var lb = el('label', { 'class': 'opt' }), c = el('input', { type: 'checkbox', id: id + '_' + j, value: String(o) }); if (pre && pre.split(/\s*,\s*/).indexOf(o) >= 0) c.checked = true; lb.appendChild(c); lb.appendChild(D.createTextNode(' ' + o)); fs.appendChild(lb); });
        wrap.appendChild(fs); return wrap;
      }
      wrap.appendChild(el('label', { 'for': id }, title));
      var a = { id: id, 'data-k': k, maxlength: String(VMAX) };
      var inp = longish(f.label) ? el('textarea', (a.rows = '3', a)) : el('input', (a.type = 'text', a.autocomplete = 'off', a));
      if (pre) { inp.value = pre.slice(0, VMAX); inp.className = 'mem'; inp.title = '이 기기에 기억한 건물 정보'; }
      wrap.appendChild(inp); return wrap;
    }
    function valOf(e) {
      if (e.tagName === 'FIELDSET') return [].filter.call(e.querySelectorAll('input'), function (c) { return c.checked; }).map(function (c) { return c.value; }).join(', ');
      return String(e.value).trim() ? e.value : '';
    }
    function values() {
      var list = [], N = {};
      [].forEach.call(box.querySelectorAll('[data-k]'), function (e) {
        var v = valOf(e), c = e.closest('[data-name]'); if (!v) return;
        list.push({ k: e.getAttribute('data-k'), v: v, label: c ? c.getAttribute('data-name') : '' });
        if (c && !e.closest('details')) N[c.getAttribute('data-name')] = v;
      });
      return { list: list, N: N };
    }
    var busy = false;
    go.onclick = function () {
      if (busy || !S.fh) return;
      var X = values(), pk = pack(X.list);
      if (pk.bad) { say('“' + shown(pk.bad) + '” 칸이 너무 길어요. 한 칸에 ' + VMAX + '자까지 돼요.', true); return; }
      busy = true; go.disabled = true; say('채우는 중… (서버에서 만들어요, 몇 초 걸려요)');
      var body = { kind: 'formfill', act: 'fill', id: M.id, fh: S.fh, val: pk.val }; if (S.seq) body.seq = S.seq; else body.b64 = S.b64;
      ask(W, PAY, body).then(function (r) {
        busy = false; go.disabled = false;
        if (!r || !r.ok || !r.b64) { say(r && r.need === 'fields' ? '서식이 바뀌었어요. 페이지를 다시 열어 주세요.' : '채우지 못했어요' + (r && r.error && !/^(net|http)/.test(r.error) ? ' — ' + String(r.error).slice(0, 60) : '. 인터넷을 확인하고 다시 해 주세요') + '.', true); return; }
        var bytes = b64dec(r.b64), n = memSave(ls, X.N); memShow();
        var url = URL.createObjectURL(new Blob([bytes], { type: 'application/octet-stream' })), a = el('a', { href: url, download: fname(M.title) });
        D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
        say('내려받았어요(한글 hwpx). 칸 ' + (+r.filled || 0) + '곳을 채웠어요.' + (r.lost && r.lost.length ? ' 원본의 ' + r.lost.join('·') + ' 등 일부는 빠졌을 수 있어요 — 한글에서 열어 확인해 주세요.' : '') + (n ? ' 건물 정보는 이 기기에 기억해 다음 서식에 미리 넣어요.' : ''));
        W.__fpLast = { name: fname(M.title), bytes: bytes };   // 화면 시험용
      });
    };
  }
  return { KEY: KEY, VMAX: VMAX, GROUPS: GROUPS, nz: nz, group: group, hidden: hidden, longish: longish, shown: shown, fold: fold, ymd: ymd, memLoad: memLoad, memFrom: memFrom, memSave: memSave, memFor: memFor, fname: fname, lawNo: lawNo, formLabel: formLabel, pack: pack, b64enc: b64enc, b64dec: b64dec, boot: boot };
});
