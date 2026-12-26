



(function (root, make) {
  var m = make();
  if (typeof module === 'object' && module && module.exports) module.exports = m; else root.P1LAW = m;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var CFG = { TIMEOUT: 15000, MAXHOP: 4, MAXTXT: 3e6 };
  function cfg(o) { if (o) for (var k in o) CFG[k] = o[k]; return CFG; }
  function kstDay(now) { return new Date((now == null ? Date.now() : +now) + 9 * 3600000).toISOString().slice(0, 10); }
  function payOk(u) { u = String(u || '').trim(); return /^https:\/\/script\.google\.com\/(macros|a\/macros\/[\w.\-]+)\/s\/[\w-]{20,}\/exec$/.test(u) ? u : ''; }

  function lawUrlOk(u) { return /^https:\/\/www\.law\.go\.kr\/DRF\/law(Search|Service)\.do\?[^\s#]{1,1500}$/.test(String(u || '')); }
  function get(url, o) {
    o = o || {}; if (typeof fetch !== 'function') return Promise.reject(new Error('nofetch'));
    var ctl = typeof AbortController === 'function' ? new AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, CFG.TIMEOUT) : 0;
    return fetch(url, { mode: 'cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'strict-origin-when-cross-origin', signal: ctl ? ctl.signal : undefined }).then(function (r) {
      if (tm) clearTimeout(tm); if (!r.ok) throw new Error('http ' + r.status); return r.text();
    }, function (e) { if (tm) clearTimeout(tm); throw e; });
  }
  function ask(pay, body, F) {
    return Promise.resolve().then(function () { return F(pay, { method: 'POST', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) }); })
      .then(function (r) { return r.ok ? r.json() : { ok: false, error: 'http ' + r.status }; });
  }

  function locate(lawName, form, o) {
    o = o || {}; var pay = payOk(o.pay), G = o.get || get, F = o.fetch || (typeof fetch === 'function' ? fetch : null);
    if (!pay) return Promise.resolve({ error: 'nopay' }); if (!F) return Promise.resolve({ error: 'net' });
    var s = { law: String(lawName || ''), form: String(form || ''), today: o.today || kstDay(o.now) }, hop = 0;
    function turn(x) {
      return ask(pay, { kind: 'lawgo', s: s, x: x }, F).then(function (r) {
        if (!r || typeof r !== 'object') return { error: 'file' };
        if (r.ok === false) return { error: r.code || 'file', msg: String(r.error || '').slice(0, 80) };
        if (r.done) return { law: r.law || null, next: r.next || null, form: r.form || {}, seq: String(r.seq || ''), count: r.count };
        if (r.error) return { error: r.error, msg: r.msg };
        if (!r.u || !lawUrlOk(r.u) || ++hop > CFG.MAXHOP) return { error: 'file' };
        s = r.s; return G(r.u).then(function (t) { return turn(String(t).slice(0, CFG.MAXTXT)); });
      });
    }
    return turn('').catch(function () { return { error: 'net' }; });
  }

  function fileUrl(pay, seq) { pay = payOk(pay); seq = String(seq || ''); return pay && /^\d{1,15}$/.test(seq) ? pay + '?v=pub&api=lawfile&seq=' + seq : ''; }
  function b64len(b) { b = String(b || '').replace(/\s/g, ''); var p = /==$/.test(b) ? 2 : /=$/.test(b) ? 1 : 0; return Math.floor(b.length / 4) * 3 - p; }
  function parseFile(j) {
    if (!j || typeof j !== 'object') return { error: 'file', msg: '' };
    if (!j.ok) return { error: 'file', msg: String(j.error || '').slice(0, 80) };
    var b = String(j.b64 || '').replace(/\s/g, ''), kind = String(j.kind || '');
    if (!b || !/^[A-Za-z0-9+/]+={0,2}$/.test(b) || b.length % 4) return { error: 'file', msg: 'shape' };
    if (j.len != null && +j.len !== b64len(b)) return { error: 'file', msg: 'len' };
    if (kind === 'pdf') return { error: 'pdf' };
    if (kind !== 'hwp' && kind !== 'zip') return { error: 'file', msg: 'kind' };
    return { kind: kind, len: b64len(b), b64: b };
  }
  function getFile(pay, seq, o) {
    o = o || {}; var u = fileUrl(pay, seq); if (!u) return Promise.resolve({ error: payOk(pay) ? 'noseq' : 'nopay' });
    var F = o.fetch || (typeof fetch === 'function' ? fetch : null); if (!F) return Promise.resolve({ error: 'net' });
    return Promise.resolve().then(function () { return F(u, { credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }); })
      .then(function (r) { return r.ok ? r.json() : { ok: false, error: 'http ' + r.status }; }).then(parseFile, function () { return { error: 'net' }; });
  }
  function fetchForm(lawName, form, o) {
    o = o || {};
    return locate(lawName, form, o).then(function (L) {
      if (L.error) return L;
      if (!/^\d{1,15}$/.test(L.seq)) { L.error = 'noseq'; return L; }
      return getFile(o.pay, L.seq, o).then(function (f) { if (f.error) { L.error = f.error; L.msg = f.msg; return L; } L.file = f; return L; });
    }, function () { return { error: 'net' }; });
  }

  var BMAX = 80;
  function basisOf(r) { return ['법제처', r.efd || '', r.seq || '', String(r.form || '').replace(/\|/g, ' '), String(r.law || '').replace(/\|/g, ' ')].join('|'); }
  function parseBasis(s) {
    s = String(s || ''); if (s.indexOf('법제처|') !== 0 || s.length >= BMAX) return null;
    var a = s.split('|'); if (a.length !== 5 || !a[3] || !a[4] || !/^\d{0,8}$/.test(a[1]) || !/^\d{0,15}$/.test(a[2])) return null;
    return { efd: a[1], seq: a[2], form: a[3], law: a[4] };
  }

  function changed(rec, cur) {
    if (!cur || cur.error || !cur.form || !cur.seq) return 'no';
    if (cur.seq === String(rec.seq || '')) return 'same';
    if (rec.date && cur.form.date && rec.date === cur.form.date) return 'moved';
    return 'maybe';
  }
  var EMSG = { law: '법제처가 요청을 받지 않았어요', empty: '법제처 응답이 비어 있어요', nolaw: '그 이름의 법령을 찾지 못했어요. 법령 이름을 정확히 넣어 주세요', noform: '그 법령에서 이 서식을 찾지 못했어요. ‘별지 제12호’처럼 넣거나 서식 제목 일부를 넣어 주세요',
    nofile: '이 서식은 법제처에 파일이 없어요', pdf: '이 서식은 PDF 로만 있어 채울 수 없어요', nopay: '파일을 대신 받아 줄 서버 주소가 없어요(준비 중)', noseq: '서식 파일 주소를 읽지 못했어요', file: '서식 파일을 받지 못했어요. 잠시 뒤 다시 해 주세요', net: '인터넷 연결을 확인하고 다시 해 주세요', input: '법령 이름과 서식을 넣어 주세요' };
  function emsg(code) { return EMSG[code] || EMSG.file; }
  return { cfg: cfg, kstDay: kstDay, payOk: payOk, lawUrlOk: lawUrlOk, get: get, locate: locate, fileUrl: fileUrl, b64len: b64len, parseFile: parseFile, getFile: getFile, fetchForm: fetchForm, basisOf: basisOf, parseBasis: parseBasis, changed: changed, emsg: emsg, BMAX: BMAX };
});
