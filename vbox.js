/* 작성 요청 화면 (O84 — 외부 업체가 링크로 여는 공개 화면). 로그인·앱 이름·현장 이름·쿠키·분석 없음
 *  링크의 # 뒤(서버로 안 감)
 *   v1.<받는 쪽 공개 열쇠(P-256 raw, base64url)>.<우편함 번호(base64url 22자)>.<끝나는 날 YYYYMMDD>.<제목(UTF-8, base64url)>   — 글만(이름·연락처·내용·금액)
 *   v2.<공개 열쇠>.<우편함 번호>.<끝나는 날>.<요청 종류 글자 하나>.<제목>   — (O156a) 종류별 칸 + 사진·파일
 *  보내기 v1: 이 브라우저에서 임시 열쇠쌍(ECDH P-256) → 공유 비밀 → HKDF-SHA-256 → AES-256-GCM 으로 잠가 결제 서버에 {kind:'boxPut', box, e, iv, c} 한 번 POST
 *  보내기 v2: 같은 방법(정보 글 'sl-vbox-2')으로 만든 열쇠 하나로 [머리 길이 4바이트 + 머리(JSON) + 첨부 바이트들]을 33,000바이트씩 잘라 조각마다 잠금
 *            (조각마다 새 iv, 덧붙인 자료 = 우편함 번호 + 'v2.<순서>.<개수>' → 순서를 바꾸거나 빼면 안 풀림). 잠긴 조각(45,000자 안)을 묶음으로 나눠 POST
 *  서버는 잠긴 글만 받음(풀 열쇠 없음). 서버 주소 = 빌드 때 넣는 값(https://script.google.com/macros/s/AKfycbw4wrU0QktSVnC4djqV1owYoa-l76mg2p8fHHqKec1LiZ5Dk1OMN7H0Qy8RSUQULaPzIQ/exec, 앱이 쓰는 결제 서버 주소와 같은 것)
 *  쓰다 만 글은 이 브라우저 IndexedDB('vb-draft')에만 잠깐 둠(글 칸만, 첨부는 안 둠) — 보내면 지움
 */
(function () {
  'use strict';
  var W = window, D = document, PAY = 'https://script.google.com/macros/s/AKfycbw4wrU0QktSVnC4djqV1owYoa-l76mg2p8fHHqKec1LiZ5Dk1OMN7H0Qy8RSUQULaPzIQ/exec';
  /* VBOX-SEAL-START */
  var VB_INFO = 'sl-vbox-1';
  function vbB64u(u8) { var s = ''; for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function vbUnb64u(t) { t = String(t || ''); var b = atob(t.replace(/-/g, '+').replace(/_/g, '/') + '===='.slice(t.length % 4 || 4)), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function vbCat() { var n = 0, i, a = arguments; for (i = 0; i < a.length; i++) n += a[i].length; var o = new Uint8Array(n), k = 0; for (i = 0; i < a.length; i++) { o.set(a[i], k); k += a[i].length; } return o; }
  // 공유 비밀(ECDH) → HKDF-SHA-256(소금 = 우편함 번호, 정보 = 'sl-vbox-1' + 업체 임시 공개 열쇠 + 받는 쪽 공개 열쇠) → AES-256-GCM 열쇠
  function vbAes(subtle, mine, peerRaw, eRaw, dRaw, box, use) {
    return subtle.importKey('raw', peerRaw, { name: 'ECDH', namedCurve: 'P-256' }, false, []).then(function (pk) { return subtle.deriveBits({ name: 'ECDH', public: pk }, mine, 256); })
      .then(function (z) { return subtle.importKey('raw', z, 'HKDF', false, ['deriveKey']); })
      .then(function (hk) { return subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: box, info: vbCat(new TextEncoder().encode(VB_INFO), eRaw, dRaw) }, hk, { name: 'AES-GCM', length: 256 }, false, [use]); });
  }
  // 잠그기: obj(JSON) → { e, iv, c } (모두 base64url). 우편함 번호를 덧붙인 자료(AAD)로 묶음 — 다른 우편함으로 옮기면 안 풀림
  function vbSeal(subtle, rnd, dPub, boxB64, obj) {
    var dRaw = vbUnb64u(dPub), box = vbUnb64u(boxB64), eRaw, iv = rnd(12);
    return subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']).then(function (kp) {
      return subtle.exportKey('raw', kp.publicKey).then(function (r) { eRaw = new Uint8Array(r); return vbAes(subtle, kp.privateKey, dRaw, eRaw, dRaw, box, 'encrypt'); });
    }).then(function (k) { return subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: box }, k, new TextEncoder().encode(JSON.stringify(obj))); })
      .then(function (ct) { return { e: vbB64u(eRaw), iv: vbB64u(iv), c: vbB64u(new Uint8Array(ct)) }; });
  }
  /* VBOX-SEAL-END */
  /* VBOX-SEAL2-START */
  // (O156a) 잠그기 형식 v2 — 본문과 첨부를 같은 열쇠로, 조각마다 순서·개수·우편함 번호를 덧붙인 자료로 묶음
  var VB2_INFO = 'sl-vbox-2', VB2_PB = 33000;   // 조각 하나의 평문 33,000바이트 → 잠긴 글 base64url 44,022자(서버 칸 45,000자 안)
  function vb2Aad(box, i, n) { return vbCat(box, new TextEncoder().encode('v2.' + i + '.' + n)); }
  function vb2Key(subtle, mine, peerRaw, eRaw, dRaw, box, use) {
    return subtle.importKey('raw', peerRaw, { name: 'ECDH', namedCurve: 'P-256' }, false, []).then(function (pk) { return subtle.deriveBits({ name: 'ECDH', public: pk }, mine, 256); })
      .then(function (z) { return subtle.importKey('raw', z, 'HKDF', false, ['deriveKey']); })
      .then(function (hk) { return subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: box, info: vbCat(new TextEncoder().encode(VB2_INFO), eRaw, dRaw) }, hk, { name: 'AES-GCM', length: 256 }, false, [use]); });
  }
  // 묶기: 머리(JSON, 첨부 목록 포함) + 첨부 바이트들 → 한 덩어리
  function vb2Pack(head, bins) {
    var h = new TextEncoder().encode(JSON.stringify(head)), L = new Uint8Array(4);
    L[0] = (h.length >>> 24) & 255; L[1] = (h.length >>> 16) & 255; L[2] = (h.length >>> 8) & 255; L[3] = h.length & 255;
    return vbCat.apply(null, [L, h].concat(bins || []));
  }
  // 잠그기 v2: bytes → { e, n, sz, parts:[{ i, iv, c }] } · sz = 잠긴 글 글자 수 합계(서버가 다 받았을 때 맞춰 봄)
  function vb2Seal(subtle, rnd, dPub, boxB64, bytes) {
    var dRaw = vbUnb64u(dPub), box = vbUnb64u(boxB64), eRaw, n = Math.max(1, Math.ceil(bytes.length / VB2_PB));
    return subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']).then(function (kp) {
      return subtle.exportKey('raw', kp.publicKey).then(function (r) { eRaw = new Uint8Array(r); return vb2Key(subtle, kp.privateKey, dRaw, eRaw, dRaw, box, 'encrypt'); });
    }).then(function (k) {
      var parts = [], q = Promise.resolve();
      for (var i = 0; i < n; i++) (function (i) {
        q = q.then(function () { var iv = rnd(12); return subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: vb2Aad(box, i, n) }, k, bytes.subarray(i * VB2_PB, Math.min(bytes.length, (i + 1) * VB2_PB))).then(function (ct) { parts.push({ i: i, iv: vbB64u(iv), c: vbB64u(new Uint8Array(ct)) }); }); });
      })(i);
      return q.then(function () { return { e: vbB64u(eRaw), n: n, sz: parts.reduce(function (a, p) { return a + p.c.length; }, 0), parts: parts }; });
    });
  }
  // 보내기 v2: 조각을 묶음(최대 20조각·95만 자)으로 나눠 차례로 POST. 첫 묶음에 e·n·sz, 서버가 준 번호(id)로 이어 보냄. 연결이 끊기면 그 묶음만 두 번 더 해 봄
  //  post(body) → Promise(서버 답) · prog(보낸 조각 수, 전체)
  var VB2_BATCH = 20, VB2_BATCH_CH = 950000;
  function vb2Send(post, box, s, prog, extra) {   // extra = 첫 묶음에 같이 실을 것(묶음 표시 g·gj·gm·tot)
    var B = [], cur = [], ch = 0;
    s.parts.forEach(function (p) { if (cur.length && (cur.length >= VB2_BATCH || ch + p.c.length > VB2_BATCH_CH)) { B.push(cur); cur = []; ch = 0; } cur.push(p); ch += p.c.length; });
    if (cur.length) B.push(cur);
    var id = '', k = 0;
    function one(b, tries) {
      var body = id ? { kind: 'boxPut', v: 2, box: box, id: id, parts: b } : { kind: 'boxPut', v: 2, box: box, e: s.e, n: s.n, sz: s.sz, parts: b };
      if (!id && extra) for (var x in extra) body[x] = extra[x];
      return Promise.resolve().then(function () { return post(body); }).then(function (r) { return r; }, function (e) { if (tries > 0) return one(b, tries - 1); throw e; });
    }
    function next() {
      if (k >= B.length) return Promise.resolve({ ok: true, id: id });
      return one(B[k], 2).then(function (r) {
        if (!r || r.ok !== true || !/^i[0-9a-f]{20}$/.test(String(r.id || ''))) return { ok: false, error: String((r && r.error) || '보내지 못했어요. 잠시 뒤 다시 해 주세요') };
        id = r.id; k++; if (prog) prog(Math.min(s.n, +r.got || 0), s.n);
        if (k >= B.length && !r.done) return { ok: false, error: '보내지 못했어요. 처음부터 다시 보내 주세요' };
        return next();
      });
    }
    return next();
  }
  // 많이 보낼 때: 보낼 덩어리 = vb2Pack 과 같은 모양([머리 길이][머리][첨부들]). 8MB(VB2_BUNDLE) 넘으면 묶음 여러 개로 잘라 묶음마다 v2 글 하나로 보냄
  //  묶음 글의 머리 = { v:2, bundle:{ s: 보냄 번호(16바이트), j: 몇째, m: 모두 몇 개, len: 덩어리 전체 길이 }, files:[{ s: 이 묶음 바이트 수 }] } — 잠긴 안쪽이라 바꾸거나 섞으면 받는 쪽이 앎
  //  받는 쪽(앱)은 같은 보냄 번호의 묶음을 모아 m 개가 다 오면 하나로 합침. 8MB 안이면 예전처럼 글 하나(묶음 머리 없음)
  var VB2_BUNDLE = 8000000;
  // 덩어리 읽기 틀: segs = [Uint8Array 또는 { size, slice(a,b) → Promise(Uint8Array) }] (사진·파일은 Blob 그대로 — 한꺼번에 메모리에 올리지 않음)
  function vb2Stream(segs) {
    var off = [], tot = 0;
    segs.forEach(function (x) { var n = x && x.subarray ? x.length : +x.size; off.push([tot, n, x]); tot += n; });
    function read(a, b) {
      var out = new Uint8Array(Math.max(0, b - a)), q = Promise.resolve();
      off.forEach(function (o) {
        var s0 = Math.max(a, o[0]), e0 = Math.min(b, o[0] + o[1]); if (e0 <= s0) return;
        q = q.then(function () { return o[2].subarray ? o[2].subarray(s0 - o[0], e0 - o[0]) : o[2].slice(s0 - o[0], e0 - o[0]); }).then(function (u) { out.set(u, s0 - a); });
      });
      return q.then(function () { return out; });
    }
    return { size: tot, read: read };
  }
  function vb2HeadBytes(head) { var h = new TextEncoder().encode(JSON.stringify(head)), L = new Uint8Array(4); L[0] = (h.length >>> 24) & 255; L[1] = (h.length >>> 16) & 255; L[2] = (h.length >>> 8) & 255; L[3] = h.length & 255; return vbCat(L, h); }
  // 보낼 일 만들기: job = { sid, m, done:[묶음마다 서버 글 번호 또는 ''] } — 이어 보내기 때 done 이 있는 묶음은 건너뜀
  function vb2Job(rnd, size) { var m = Math.max(1, Math.ceil(size / VB2_BUNDLE)); return { sid: vbB64u(rnd(16)), m: m, done: Array.apply(null, Array(m)).map(function () { return ''; }) }; }
  // 차례로 보내기(이어 보내기 같은 함수): prog(보낸 묶음 수, 모두, 지금 묶음 안 비율)
  function vb2SendAll(subtle, rnd, dPub, boxB64, st, job, post, prog) {
    var j = 0;
    function next() {
      while (j < job.m && job.done[j]) j++;
      if (j >= job.m) return Promise.resolve({ ok: true, m: job.m });
      var jj = j, a = jj * VB2_BUNDLE, b = Math.min(st.size, a + VB2_BUNDLE);
      var cnt = function () { return job.done.filter(Boolean).length; };
      if (prog) prog(cnt(), job.m, 0);
      return st.read(a, b).then(function (sl) {
        var bytes = job.m === 1 ? sl : vb2Pack({ v: 2, bundle: { s: job.sid, j: jj, m: job.m, len: st.size }, files: [{ n: '', t: '', s: sl.length, kind: 'part', g: '' }] }, [sl]);
        return vb2Seal(subtle, rnd, dPub, boxB64, bytes);
      }).then(function (s) {
        return vb2Send(post, boxB64, s, function (x, y) { if (prog) prog(cnt(), job.m, y ? x / y : 0); }, { g: job.sid, gj: jj, gm: job.m, tot: st.size });
      }).then(function (r) {
        if (!r || r.ok !== true) return { ok: false, error: (r && r.error) || '보내지 못했어요', at: jj, sent: cnt() };
        job.done[jj] = r.id; if (prog) prog(cnt(), job.m, 0); return next();
      });
    }
    return next();
  }
  /* VBOX-SEAL2-END */
  /* VBOX-FORM-START */
  // (O156a) 종류 표·계산·첨부 한도 — 화면 없이 돌아가는 부분(시험이 이 덩어리만 떼어 돌림)
  /* (O156a) 외부 업체 작성 — 요청 종류 표 하나(여기가 원본). 앱 카드에도 빌드 때 이 표를 그대로 넣음
   *  한 줄 더하면 종류가 늘어남: { k: 링크에 실리는 글자 하나(a-z, 겹치지 않게), name: 이름, to: 받은 뒤 갈 곳(O156c 가 씀), ph: 사진 묶음(전/후 등, 없으면 그냥 '사진'), f: 칸 목록 }
   *  칸: { id, l: 이름, def: 처음 값(sel), t: 'text'|'area'|'date'|'time'|'num'|'money'|'sel'|'multi'|'check'|'rows', req: 꼭 적기, max: 글자 수, o: 고르기 목록, ph: 예시, cols: 줄 칸(rows), calc: 'quote'(품목 금액·공급가·부가세·합계)|'tax'(공급가+부가세=합계), hint: 안내 }
   *  rows 안 칸 t: 'text'|'date'|'qty'(수량)|'money'|'amt'(수량×단가, 자동) · 줄 수는 max
   *  공통 칸(회사 이름·담당자·연락처·사업자등록번호)은 화면이 모든 종류 앞에 붙임
   */
  var VB_KINDS = /* VB-KINDS-START */[
  { k: 'q', name: '견적서', to: 'vend-quote', f: [
    { id: 'tax', l: '과세 구분', t: 'sel', req: 1, o: ['부가세 별도', '부가세 포함', '면세'], def: '부가세 별도' },
    { id: 'items', l: '품목', t: 'rows', req: 1, max: 30, calc: 'quote', cols: [{ id: 'n', l: '품명', t: 'text', max: 60, req: 1 }, { id: 'sp', l: '규격', t: 'text', max: 40 }, { id: 'qty', l: '수량', t: 'qty' }, { id: 'up', l: '단가', t: 'money' }, { id: 'amt', l: '금액', t: 'amt' }] },
    { id: 'valid', l: '견적 유효기간', t: 'text', max: 40, ph: '예) 견적일부터 30일' },
    { id: 'period', l: '공사(납품) 기간', t: 'text', max: 60, ph: '예) 계약 뒤 2주' },
    { id: 'note', l: '비고', t: 'area', max: 1000 }] },
  { k: 'i', name: '점검 결과', to: 'inspect', f: [
    { id: 'field', l: '점검 분야', t: 'sel', req: 1, o: ['소방', '승강기', '전기', '저수조 청소', '방역', '가스', '기계설비', '기타'] },
    { id: 'date', l: '점검일', t: 'date', req: 1 },
    { id: 'target', l: '점검 대상', t: 'text', max: 80, ph: '예) 지하 1층 전기실 수변전설비' },
    { id: 'res', l: '결과', t: 'sel', req: 1, o: ['양호', '불량', '조치 필요'] },
    { id: 'finds', l: '지적 사항', t: 'rows', max: 50, cols: [{ id: 'loc', l: '위치', t: 'text', max: 60 }, { id: 'what', l: '내용', t: 'text', max: 200, req: 1 }, { id: 'due', l: '조치 기한', t: 'date' }] },
    { id: 'next', l: '다음 점검 예정일', t: 'date' }] },
  { k: 'w', name: '작업·공사 완료 보고', to: 'worklog', ph: ['작업 전', '작업 후'], f: [
    { id: 'date', l: '작업일', t: 'date', req: 1 },
    { id: 'did', l: '한 일', t: 'area', req: 1, max: 2000 },
    { id: 'mat', l: '쓴 자재', t: 'area', max: 1000 },
    { id: 'left', l: '남은 일', t: 'area', max: 1000 }] },
  { k: 'd', name: '자료 제출(기타)', to: 'worklog', f: [
    { id: 'title', l: '제목', t: 'text', max: 80 },
    { id: 'body', l: '내용', t: 'area', req: 1, max: 2000 },
    { id: 'amt', l: '금액 (선택)', t: 'money' }] },
  { k: 't', name: '세금계산서·거래명세서', to: 'worklog', f: [
    { id: 'sup', l: '공급자 상호', t: 'text', req: 1, max: 60 },
    { id: 'supno', l: '공급자 사업자등록번호', t: 'text', max: 20, ph: '예) 123-45-67890' },
    { id: 'date', l: '발행일', t: 'date', req: 1 },
    { id: 'tax', l: '과세 구분', t: 'sel', req: 1, o: ['부가세 별도', '부가세 포함', '면세'], def: '부가세 별도' },
    { id: 'supply', l: '공급가', t: 'money', req: 1, calc: 'tax' },
    { id: 'vat', l: '부가세', t: 'money', calc: 'tax' },
    { id: 'items', l: '품목 요약', t: 'area', max: 1000 }], hint: '세금계산서나 거래명세서 파일(또는 사진)을 아래에 붙여 주세요' },
  { k: 'c', name: '계약 서류(계약서 초안)', to: 'worklog', f: [
    { id: 'name', l: '계약 이름', t: 'text', req: 1, max: 80 },
    { id: 'period', l: '계약 기간', t: 'text', max: 60, ph: '예) 2027. 1. 1. ~ 2027. 12. 31.' },
    { id: 'amt', l: '계약 금액', t: 'money' },
    { id: 'pay', l: '대금 지급 조건', t: 'area', max: 1000, ph: '예) 매월 말 세금계산서 발행 뒤 10일 안에 지급' },
    { id: 'warr', l: '하자보수 기간', t: 'text', max: 60 },
    { id: 'special', l: '특약', t: 'area', max: 2000 }], hint: '계약서 초안 파일이 있으면 아래에 붙여 주세요' },
  { k: 's', name: '안전 서류(작업허가용)', to: 'permit', f: [
    { id: 'name', l: '작업 이름', t: 'text', req: 1, max: 80 },
    { id: 'period', l: '작업 기간', t: 'text', max: 60 },
    { id: 'place', l: '작업 장소', t: 'text', max: 80 },
    { id: 'types', l: '작업 종류 (해당하는 것 모두)', t: 'multi', o: ['화기 작업(용접·절단 등)', '높은 곳 작업', '밀폐된 곳 작업', '전기 작업', '무거운 물건 작업'] },
    { id: 'crew', l: '작업자 명단', t: 'rows', max: 30, cols: [{ id: 'n', l: '이름', t: 'text', max: 20, req: 1 }, { id: 'role', l: '맡은 일', t: 'text', max: 40 }, { id: 'lic', l: '자격', t: 'text', max: 60 }] },
    { id: 'edu', l: '작업자 모두 안전교육을 받았어요', t: 'check' }], hint: '보험 증권·자격증 사본은 아래에 파일이나 사진으로 붙여 주세요' },
  { k: 'a', name: '작업·출입 신청', to: 'schedule', f: [
    { id: 'date', l: '날짜', t: 'date', req: 1 },
    { id: 'from', l: '시작 시간', t: 'time' },
    { id: 'to', l: '끝 시간', t: 'time' },
    { id: 'people', l: '인원', t: 'num', max: 4 },
    { id: 'car', l: '차량 번호', t: 'text', max: 60, ph: '여러 대면 쉼표로' },
    { id: 'place', l: '작업 위치', t: 'text', max: 80 },
    { id: 'needs', l: '필요한 것 (해당하는 것 모두)', t: 'multi', o: ['단수', '단전', '소음', '엘리베이터 사용'] }] },
  { k: 'r', name: '하자·AS 처리 결과', to: 'repair', ph: ['처리 전', '처리 후'], f: [
    { id: 'case', l: '접수 내용', t: 'area', req: 1, max: 1000 },
    { id: 'cause', l: '원인', t: 'area', max: 1000 },
    { id: 'fix', l: '조치', t: 'area', req: 1, max: 1000 },
    { id: 'parts', l: '교체 부품', t: 'area', max: 1000 },
    { id: 'prevent', l: '재발 방지', t: 'area', max: 1000 },
    { id: 'warr', l: '보증 기간', t: 'text', max: 60 }] },
  /* (12/21 사15 · 하자 접수 공개 페이지 대신) 입주민에게 보내는 접수 링크 — 회사 칸 대신 이름·연락처(res), 직접 적기만 */
  { k: 'h', name: '하자·불편 접수(입주민)', to: 'repair', res: 1, hint: '고장 난 곳이 보이게 찍어 주세요. 사진이 없어도 보낼 수 있어요', f: [
    { id: 'ho', l: '동·호수', t: 'text', req: 1, max: 20, ph: '예) 905호' },
    { id: 'where', l: '위치', t: 'sel', o: ['거실', '방', '주방', '욕실', '현관', '베란다', '공용부', '기타'] },
    { id: 'case', l: '내용', t: 'area', req: 1, max: 1000, ph: '언제부터 어떤 일이 있는지 적어 주세요' },
    { id: 'when', l: '방문해도 되는 때', t: 'text', max: 80, ph: '예) 평일 오후, 토요일 오전' }] },
  { k: 'n', name: '납품 확인(납품서)', to: 'material', f: [
    { id: 'items', l: '품목', t: 'rows', req: 1, max: 50, cols: [{ id: 'n', l: '품명', t: 'text', max: 60, req: 1 }, { id: 'qty', l: '수량', t: 'qty' }] },
    { id: 'date', l: '납품일', t: 'date', req: 1 },
    { id: 'recv', l: '인수자', t: 'text', max: 40 }] }
]/* VB-KINDS-END */;
  var VB_COMMON = [{ id: 'co', l: '회사 이름', t: 'text', req: 1, max: 60 }, { id: 'who', l: '담당자', t: 'text', max: 40 }, { id: 'tel', l: '연락처', t: 'tel', max: 40 }, { id: 'biz', l: '사업자등록번호 (선택)', t: 'text', max: 20, ph: '예) 123-45-67890' }];
  var VB_RES = [{ id: 'co', l: '이름', t: 'text', req: 1, max: 40 }, { id: 'tel', l: '연락처', t: 'tel', max: 40 }];   // (12/21 사15) 입주민 접수 링크 — 회사·사업자 칸 없음
  function vbCom(K) { return K && K.res ? VB_RES : VB_COMMON; }
  // 기본은 '파일만 올리기' — 업체가 이미 가진 견적서·보고서 파일 + 합계 금액·한 줄 설명. 종류별 칸은 '직접 적기'를 고를 때만
  var VB_FILEF = [{ id: 'famt', l: '합계 금액 (선택)', t: 'money' }, { id: 'fdesc', l: '한 줄 설명', t: 'text', max: 100, ph: '예) 3월 승강기 정기점검 견적' }];
  // 모든 종류에 있는 '링크로 붙이기' — 200MB 넘는 파일(동영상 등)은 공유 주소로
  var VB_LINKF = [{ id: 'links', l: '링크로 붙이기 (선택)', t: 'area', max: 2000, ph: '200MB 넘는 파일(동영상 등)은 구글 드라이브·클라우드 공유 주소를 붙여 주세요' }];
  var VB_LIM = { photos: 30, files: 10, file: 200 * 1048576, side: 1600, head: 200000 };   // 합계 한도는 화면에 없음 — 많으면 묶음으로, 큰 파일은 조각으로 읽어 나눠 보냄
  var VB_BIG = '200MB 넘는 파일은 아래 \'링크로 붙이기\' 칸에 구글 드라이브·클라우드 공유 주소를 붙여 주세요';
  var VB_EXT = /\.(pdf|hwp|hwpx|xls|xlsx|doc|docx|jpg|jpeg|png|gif|webp|heic)$/i;
  // 받침에 맞춘 조사: vbJ('품명', '을', '를') → '품명을'
  // (12/19 [실] 62) 업체 쪽 화면 첫 줄 — 이름이 있으면 '김관리님이 (행복빌딩의) 제목 — 견적서를 요청했어요', 이름이 없으면 '행복빌딩에서 제목 — …' 또는 '제목 — …'(예전 '받는 분님이' 글은 어색했음)
  function vbTop(who, title, kname, res) {
    var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var n = who && String(who.n || '').trim(), p = who && String(who.p || '').trim(), b = who && String(who.b || '').trim();
    // (12/21 크롬 180) 입주민 접수 링크: '김관리님이 … 요청했어요'(업체 말) 대신 '행복빌딩 관리사무소에서 하자·불편 접수를 받아요' · 담당·연락처는 뒤에
    if (res) return (b ? esc(b) + ' ' : '') + '관리사무소에서 하자·불편 접수를 받아요' + (title ? ' — <b>' + esc(title) + '</b>' : '') + (n || p ? ' (담당 ' + esc([n, p].filter(Boolean).join(' · ')) + ')' : '');
    var t = '<b>' + esc(title) + '</b> — ' + esc(vbJ(kname, '을', '를')) + ' 요청했어요';
    if (n) return '<b>' + esc(n) + '</b>' + (p ? ' (' + esc(p) + ')' : '') + '님이 ' + (b ? esc(b) + '의 ' : '') + t;
    return (b ? esc(b) + '에서 ' : '') + t + (p ? ' (연락처 ' + esc(p) + ')' : '');
  }
  function vbJ(w, a, b) { var t = String(w).replace(/\s*\([^)]*\)\s*$/, ''), c = t.charCodeAt(t.length - 1); return t + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? a : b); }
  function vbKind(k) { for (var i = 0; i < VB_KINDS.length; i++) if (VB_KINDS[i].k === k) return VB_KINDS[i]; return null; }
  function vbMoney(v) { var s = String(v == null ? '' : v).replace(/[,\s원]/g, ''); return /^\d{1,13}$/.test(s) ? +s : (s === '' ? null : NaN); }
  function vbQty(v) { var s = String(v == null ? '' : v).replace(/[,\s]/g, ''); return /^\d{1,7}(\.\d{1,2})?$/.test(s) ? +s : (s === '' ? null : NaN); }
  function vbWon(n) { return n == null || isNaN(n) ? '' : String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; }
  // 견적: 줄 금액 = 수량 × 단가(반올림), 줄 금액 합 = S
  // 과세 구분 — 부가세 별도(기본): 공급가 S · 부가세 S의 10%(원 아래 버림) · 합계 S+부가세 / 부가세 포함: 합계 S · 부가세 S의 10/110(원 아래 버림) · 공급가 S−부가세 / 면세: 공급가 S · 부가세 0 · 합계 S
  function vbQuote(rows, tax) {
    var sum = 0;
    var R = (rows || []).map(function (r) { var q = vbQty(r.qty), u = vbMoney(r.up), a = q != null && u != null && !isNaN(q) && !isNaN(u) ? Math.round(q * u) : null; if (a != null) sum += a; return a; });
    if (tax === '면세') return { amts: R, supply: sum, vat: 0, total: sum, tax: tax };
    if (tax === '부가세 포함') { var vi = Math.floor(sum / 11); return { amts: R, supply: sum - vi, vat: vi, total: sum, tax: tax }; }
    var vat = Math.floor(sum / 10);
    return { amts: R, supply: sum, vat: vat, total: sum + vat, tax: '부가세 별도' };
  }
  // 세금계산서·거래명세서: 공급가·부가세는 업체가 적은 그대로, 합계 = 공급가 + 부가세 · 면세면 부가세 0
  function vbTax(f) { var s = vbMoney(f.supply), v = f.tax === '면세' ? 0 : vbMoney(f.vat); return { supply: s, vat: v, total: s != null && !isNaN(s) ? s + (v != null && !isNaN(v) ? v : 0) : null, tax: f.tax || '부가세 별도' }; }
  // 칸 값 검사·정리: raw = { 칸 id: 값 } (rows 는 [{ 칸 id: 값 }]) → { ok, err, f(정리한 값) }
  function vbFields(K, mode) { return mode === 'file' ? VB_FILEF : K.f; }
  function vbClean(kind, raw, mode) {
    var K = vbKind(kind); if (!K) return { ok: false, err: '링크가 맞지 않아요' };
    var out = {}, err = '';
    mode = mode === 'file' ? 'file' : 'form';
    var txt = function (v, n) { return String(v == null ? '' : v).replace(/\r/g, '').trim().slice(0, n || 200); };
    function one(c, v, where) {
      if (err) return undefined;
      var t = c.t, x;
      if (t === 'check') return !!v;
      if (t === 'multi') { x = (Array.isArray(v) ? v : []).filter(function (o) { return (c.o || []).indexOf(o) >= 0; }); if (c.req && !x.length) err = where + vbJ(c.l, '을', '를') + ' 골라 주세요'; return x; }
      if (t === 'sel') { x = (c.o || []).indexOf(v) >= 0 ? v : (c.def || ''); if (c.req && !x) err = where + vbJ(c.l, '을', '를') + ' 골라 주세요'; return x; }
      if (t === 'money' || t === 'num') { x = t === 'num' ? (/^\d{1,6}$/.test(String(v || '').trim()) ? +String(v).trim() : (String(v || '').trim() === '' ? null : NaN)) : vbMoney(v); if (x != null && isNaN(x)) { err = where + vbJ(c.l, '은', '는') + ' 숫자만 적어 주세요'; return null; } if (c.req && x == null) err = where + vbJ(c.l, '을', '를') + ' 적어 주세요'; return x; }
      if (t === 'qty') { x = vbQty(v); if (x != null && isNaN(x)) { err = where + vbJ(c.l, '은', '는') + ' 숫자만 적어 주세요 (소수는 둘째 자리까지)'; return null; } return x; }
      if (t === 'date') { x = /^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) ? String(v) : ''; if (c.req && !x) err = where + vbJ(c.l, '을', '를') + ' 골라 주세요'; return x; }
      if (t === 'time') return /^\d{2}:\d{2}$/.test(String(v || '')) ? String(v) : '';
      if (t === 'amt') return null;
      x = txt(v, c.max || (t === 'area' ? 2000 : 200)); if (c.req && !x) err = where + vbJ(c.l, '을', '를') + ' 적어 주세요'; return x;
    }
    if (K.res) mode = 'form';   // (12/21 사15) 입주민 접수는 직접 적기만
    vbCom(K).forEach(function (c) { out[c.id] = one(c, raw[c.id], ''); });
    vbFields(K, mode).concat(VB_LINKF).forEach(function (c) {
      if (c.t !== 'rows') { out[c.id] = one(c, raw[c.id], ''); return; }
      var rows = (Array.isArray(raw[c.id]) ? raw[c.id] : []).filter(function (r) { return r && c.cols.some(function (cc) { var v = r[cc.id]; return cc.t !== 'amt' && v != null && String(v).trim() !== ''; }); }).slice(0, c.max || 30);
      out[c.id] = rows.map(function (r, i) { var o = {}; c.cols.forEach(function (cc) { o[cc.id] = one(cc, r[cc.id], c.l + ' ' + (i + 1) + '번째 줄 '); }); return o; });
      if (!err && c.req && !rows.length) err = vbJ(c.l, '을', '를') + ' 한 줄 이상 적어 주세요';
      if (c.calc === 'quote' && !err) { var q = vbQuote(out[c.id], out.tax); out[c.id].forEach(function (o, i) { o.amt = q.amts[i]; }); out.sum = { supply: q.supply, vat: q.vat, total: q.total, tax: q.tax }; }
    });
    if (!err && mode === 'form' && K.f.some(function (c) { return c.calc === 'tax'; })) { out.sum = vbTax(out); if (out.tax === '면세') out.vat = 0; }
    out.mode = mode;
    return err ? { ok: false, err: err } : { ok: true, f: out };
  }
  // 사진 크기 맞추기: 긴 변이 side 보다 크면 비율대로 줄임
  function vbFit(w, h, side) { side = side || VB_LIM.side; var m = Math.max(w, h); if (!(m > side)) return [w, h]; var r = side / m; return [Math.max(1, Math.round(w * r)), Math.max(1, Math.round(h * r))]; }
  // 첨부 한도: list = [{ kind:'photo'|'file', size }] 에 add 를 더해도 되는지 → '' 또는 쉬운 안내
  function vbCanAdd(list, add) {
    var ph = list.filter(function (x) { return x.kind === 'photo'; }).length, fi = list.filter(function (x) { return x.kind === 'file'; }).length;
    if (add.kind === 'photo' && ph >= VB_LIM.photos) return '사진은 ' + VB_LIM.photos + '장까지 붙일 수 있어요';
    if (add.kind === 'file') {
      if (fi >= VB_LIM.files) return '파일은 ' + VB_LIM.files + '개까지 붙일 수 있어요';
      if (!VB_EXT.test(String(add.name || ''))) return 'PDF·한글·엑셀·워드·그림 파일만 붙일 수 있어요';
    }
    if ((add.size || 0) > VB_LIM.file) return VB_BIG;
    return '';
  }
  // 보낼 머리(JSON): 종류·칸 값·첨부 목록(이름·종류·크기·사진 묶음) — 바이트는 뒤에 같은 순서로
  function vbHead(kind, f, atts, now, prev) {
    return { v: 2, k: kind, f: f, prev: prev || '', files: atts.map(function (a) { return { n: String(a.name || '').slice(0, 120), t: String(a.type || '').slice(0, 80), s: a.size, kind: a.kind, g: a.tag || '' }; }), at: now };
  }
  // 보낸 내용 글(내려받기용)
  function vbSummary(kind, title, f, atts, when) {
    var K = vbKind(kind), L = ['[' + (K ? K.name : '') + '] ' + (title || ''), '보낸 때: ' + when, ''];
    var val = function (c, v) { if (v == null || v === '' || (Array.isArray(v) && !v.length)) return ''; if (c.t === 'check') return v ? '예' : ''; if (Array.isArray(v)) return v.join(', '); if (c.t === 'money') return vbWon(v); return String(v); };
    vbCom(K).concat(K ? vbFields(K, f.mode) : [], VB_LINKF).forEach(function (c) {
      if (c.t === 'rows') { var rs = f[c.id] || []; if (!rs.length) return; L.push(c.l + ':'); rs.forEach(function (r, i) { L.push('  ' + (i + 1) + '. ' + c.cols.map(function (cc) { var v = cc.t === 'amt' || cc.t === 'money' ? vbWon(r[cc.id]) : r[cc.id]; return v == null || v === '' ? '' : cc.l + ' ' + v; }).filter(Boolean).join(' · ')); }); return; }
      var v = val(c, f[c.id]); if (v) L.push(c.l + ': ' + v);
    });
    if (f.sum && f.mode !== 'file') { if (f.sum.tax && !K.f.some(function (c) { return c.id === 'tax'; })) L.push('과세 구분: ' + f.sum.tax); if (f.sum.supply != null) L.push('공급가: ' + vbWon(f.sum.supply)); if (f.sum.vat != null) L.push('부가세: ' + vbWon(f.sum.vat)); if (f.sum.total != null) L.push('합계: ' + vbWon(f.sum.total)); }
    if (atts.length) { L.push('', '붙인 것:'); atts.forEach(function (a) { L.push('  ' + (a.tag ? a.tag + ' ' : '') + a.name + ' (' + Math.max(1, Math.round(a.size / 1024)) + 'KB)'); }); }
    return L.join('\n') + '\n';
  }
  function vbParse(h) {
    var s = String(h || ''), m, t = '';
    var dec = function (x) { try { return new TextDecoder('utf-8', { fatal: true }).decode(vbUnb64u(x)).slice(0, 40); } catch (e) { return null; } };
    if ((m = /^#v1\.([A-Za-z0-9_-]{87})\.([A-Za-z0-9_-]{22})\.(\d{8})\.([A-Za-z0-9_-]{0,240})$/.exec(s))) { t = dec(m[4]); return t == null ? null : { v: 1, pub: m[1], box: m[2], exp: m[3], title: t }; }
    // v2 링크 끝에 요청한 사람(선택):.<{n: 이름, p: 연락처, b: 건물 표시 이름} JSON, base64url> — # 뒤라 서버로 안 감
    if ((m = /^#v2\.([A-Za-z0-9_-]{87})\.([A-Za-z0-9_-]{22})\.(\d{8})\.([a-z])\.([A-Za-z0-9_-]{0,240})(?:\.([A-Za-z0-9_-]{1,400}))?$/.exec(s))) {
      t = dec(m[5]); if (t == null || !vbKind(m[4])) return null;
      var who = null; if (m[6]) { try { var o = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(vbUnb64u(m[6]))), cl = function (x, n) { return String(x == null ? '' : x).replace(/[\r\n]+/g, ' ').trim().slice(0, n); }; who = { n: cl(o.n, 30), p: cl(o.p, 30), b: cl(o.b, 40) }; } catch (e) { return null; } }
      return { v: 2, pub: m[1], box: m[2], exp: m[3], kind: m[4], title: t, who: who };
    }
    return null;
  }
  /* VBOX-FORM-END */
  W.__VBOX = { fileF: VB_FILEF, linkF: VB_LINKF, lim: VB_LIM, stream: vb2Stream, job: vb2Job, sendAll: vb2SendAll, headBytes: vb2HeadBytes, seal: vbSeal, b64u: vbB64u, unb64u: vbUnb64u, seal2: vb2Seal, pack: vb2Pack, send2: vb2Send, kinds: VB_KINDS, clean: vbClean, quote: vbQuote, fit: vbFit, canAdd: vbCanAdd, parse: vbParse };   // 시험용
  if (!D || !D.getElementById('vb')) return;
  function el(id) { return D.getElementById(id); }
  function msg(t, bad) { var m = el('vb-m'); m.textContent = t || ''; m.className = bad ? 'm bad' : 'm'; }
  function today() { var d = new Date(Date.now() + 9 * 36e5); return d.toISOString().slice(0, 10).replace(/-/g, ''); }
  // 링크 끝난 날이 지난 임시 저장 지우기 — 임시 저장 자료가 이미 있을 때만 엶(없는 저장소를 새로 만들지 않음)
  function draftSweep() {
    try {
      var I = W.indexedDB; if (!I || typeof I.databases !== 'function') return;
      I.databases().then(function (a) {
        if (!(a || []).some(function (d) { return d && d.name === 'vb-draft'; })) return;
        var q = I.open('vb-draft', 1); q.onupgradeneeded = function () { q.result.createObjectStore('d'); };
        q.onsuccess = function () { var db = q.result, t = db.transaction('d', 'readwrite'), st = t.objectStore('d'), td = today(), c = st.openCursor();
          c.onsuccess = function () { var x = c.result; if (!x) return; var v = x.value; if (!v || !/^\d{8}$/.test(String(v.exp || '')) || v.exp < td) x.delete(); x.continue(); };
          t.oncomplete = function () { db.close(); }; };
      }, function () {});
    } catch (e) {}
  }
  draftSweep();
  var L = vbParse(location.hash), busy = false, sent = 0;
  var okPay = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(PAY);
  if (!L) { el('vb-f').style.display = 'none'; msg('링크가 맞지 않아요. 받은 링크를 다시 확인해 주세요', true); return; }
  el('vb-t').textContent = L.title || '';
  el('vb-d').textContent = L.exp.slice(0, 4) + '. ' + (+L.exp.slice(4, 6)) + '. ' + (+L.exp.slice(6, 8)) + '.까지 보낼 수 있어요';
  if (L.exp < today() && L.v !== 2) { el('vb-f').style.display = 'none'; msg('링크가 끝났어요', true); return; }   // v2 는 아래에서 서버의 끝나는 날을 물어봄(늘리기·닫기)
  if (!okPay || !W.crypto || !W.crypto.subtle || !W.fetch) { el('vb-f').style.display = 'none'; msg('이 브라우저에서는 보낼 수 없어요. 다른 브라우저로 열어 주세요', true); return; }
  function postPay(body) { return fetch(PAY, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }).then(function (r) { return r.json(); }); }
  if (L.v === 2) { el('vb-f').style.display = 'none'; gate2(); return; }
  // 받는 분이 링크를 늘리거나 닫을 수 있어서, 링크에 적힌 날 대신 서버의 끝나는 날을 따름(우편함 번호만 보냄 — # 뒤 다른 것은 안 보냄)
  //  링크에 적힌 날이 안 지났으면 화면을 바로 그리고 뒤에서 확인, 지났으면 확인한 뒤 그림. 서버가 '끝났어요'면 요청한 사람 연락처만 보임
  function gate2() {
    var old = L.exp < today(), drawn = false, ymd = function (ms) { return new Date(+ms + 9 * 36e5).toISOString().slice(0, 10).replace(/-/g, ''); };
    var dd = function (y) { return y.slice(0, 4) + '. ' + (+y.slice(4, 6)) + '. ' + (+y.slice(6, 8)) + '.'; };
    var end = function () {
      var F2 = el('vb-f2'), w = L.who, c = w && (w.n || w.p) ? [w.n, w.p].filter(Boolean).join(' · ') : '';
      F2.style.display = 'none';   // 칸은 지우지 않음(그리던 중인 것이 있을 수 있음) — 숨기기만
      el('vb-t').textContent = L.title || ''; el('vb-d').textContent = c ? '요청한 사람: ' + c : '';
      msg('링크가 끝났어요' + (c ? '. 더 보낼 것이 있으면 요청한 분께 연락해 주세요' : ''), true);
    };
    if (old) msg('링크를 확인하는 중이에요'); else { form2(); drawn = true; }
    Promise.resolve().then(function () { return postPay({ kind: 'boxCap', box: L.box }); }).then(function (cp) {
      if (cp && cp.ok === false && cp.error === '링크가 끝났어요') { end(); return; }
      if (cp && cp.ok === true && +cp.exp > Date.now()) {
        var y = ymd(cp.exp); L.exp = y;
        if (!drawn) { msg(''); form2(); drawn = true; } else el('vb-d').textContent = dd(y) + '까지 보낼 수 있어요';
        return;
      }
      if (!drawn) end();
    }, function () { if (!drawn) end(); });
  }
  el('vb-f').onsubmit = function (ev) {
    ev.preventDefault(); if (busy) return;
    var v = function (id, n) { return String(el(id).value || '').replace(/\r/g, '').trim().slice(0, n); };
    var o = { v: 1, n: v('vb-n', 40), p: v('vb-p', 40), b: v('vb-b', 2000), a: v('vb-a', 20) };
    if (!o.n) { msg('이름을 적어 주세요', true); return; }
    if (!o.b) { msg('내용을 적어 주세요', true); return; }
    busy = true; el('vb-go').disabled = true; msg('잠가서 보내는 중이에요');
    vbSeal(W.crypto.subtle, function (n) { return W.crypto.getRandomValues(new Uint8Array(n)); }, L.pub, L.box, o).then(function (x) {
      return postPay({ kind: 'boxPut', box: L.box, e: x.e, iv: x.iv, c: x.c });
    }).then(function (r) {
      if (r && r.ok === true) { sent++; el('vb-b').value = ''; el('vb-a').value = ''; msg('보냈어요. 받는 사람만 열어 볼 수 있어요. 이 창은 닫아도 돼요'); }
      else msg(String((r && r.error) || '보내지 못했어요. 잠시 뒤 다시 해 주세요').slice(0, 60), true);
    }, function () { msg('인터넷 연결을 확인하고 다시 해 주세요', true); }).then(function () { busy = false; el('vb-go').disabled = false; });
  };

  // ===== (O156a) v2 화면: 종류별 칸 · 사진(줄여서)·파일 · 임시 저장 · 잠가서 조각으로 보내기 · 보낸 내용 내려받기 =====
  function form2() {
    var K = vbKind(L.kind), F = el('vb-f2'), atts = [], seq = 0, saveT = 0;
    F.style.display = '';
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var fid = function (c, r) { return 'v2-' + c.id + (r ? '-' + r : ''); };
    function input(c, id, v) {
      var ph = c.ph ? ' placeholder="' + esc(c.ph) + '"' : '', mx = ' maxlength="' + (c.max || 200) + '"';
      if (c.t === 'area') return '<textarea id="' + id + '"' + mx + ph + '>' + esc(v || '') + '</textarea>';
      if (c.t === 'date') return '<input type="date" id="' + id + '" value="' + esc(v || '') + '">';
      if (c.t === 'time') return '<input type="time" id="' + id + '" value="' + esc(v || '') + '">';
      if (c.t === 'money' || c.t === 'num') return '<input id="' + id + '" inputmode="numeric" maxlength="16"' + ph + ' value="' + esc(v == null ? '' : v) + '">';
      if (c.t === 'qty') return '<input id="' + id + '" inputmode="decimal" maxlength="10" value="' + esc(v == null ? '' : v) + '">';
      if (c.t === 'amt') return '<output id="' + id + '" class="amt"></output>';
      if (c.t === 'tel') return '<input type="tel" id="' + id + '"' + mx + ' value="' + esc(v || '') + '">';
      if (c.t === 'sel') { var sv = v || c.def || ''; return '<select id="' + id + '">' + (c.def ? '' : '<option value="">고르기</option>') + c.o.map(function (o) { return '<option' + (o === sv ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>'; }
      return '<input id="' + id + '"' + mx + ph + ' value="' + esc(v || '') + '">';
    }
    function field(c, v) {
      var req = c.req ? ' <span class="s">(꼭)</span>' : '';
      if (c.t === 'check') return '<label class="ck"><input type="checkbox" id="' + fid(c) + '"' + (v ? ' checked' : '') + '> ' + esc(c.l) + '</label>';
      if (c.t === 'multi') return '<fieldset><legend>' + esc(c.l) + req + '</legend>' + c.o.map(function (o, i) { return '<label class="ck"><input type="checkbox" id="' + fid(c, i) + '" value="' + esc(o) + '"' + ((v || []).indexOf(o) >= 0 ? ' checked' : '') + '> ' + esc(o) + '</label>'; }).join('') + '</fieldset>';
      if (c.t === 'rows') return '<fieldset><legend>' + esc(c.l) + req + '</legend><div id="' + fid(c) + '"></div><button type="button" class="sub" data-add="' + c.id + '">줄 더하기</button>' + (c.calc === 'quote' ? '<div class="sum" id="v2-sum"></div>' : '') + '</fieldset>';
      return '<label for="' + fid(c) + '">' + esc(c.l) + req + '</label>' + input(c, fid(c), v);
    }
    function rowHtml(c, r, v) {
      v = v || {};
      return '<div class="row" data-row="' + c.id + '"><div class="rn">' + (r + 1) + '번째 줄 <button type="button" class="x" data-del="' + c.id + '" aria-label="이 줄 빼기">빼기</button></div>' + c.cols.map(function (cc) { var id = 'v2-' + c.id + '-' + r + '-' + cc.id; return '<label for="' + id + '">' + esc(cc.l) + (cc.req ? ' <span class="s">(꼭)</span>' : '') + '</label>' + input(cc, id, v[cc.id]); }).join('') + '</div>';
    }
    var tags = K.ph && K.ph.length ? K.ph : [''];
    var INAPP = /KAKAOTALK|NAVER\(inapp|; wv\)|Line\/|FBAN|FBAV|Instagram|DaumApps|whale\/.*inapp/i.test(String(W.navigator && W.navigator.userAgent || ''));   // 카톡·네이버 등 앱 안 브라우저
    var ALLF = vbCom(K).concat(K.f, VB_FILEF, VB_LINKF), RES = !!K.res;
    // 맨 위: 누가·무엇을·언제까지
    var who = L.who, dd = L.exp.slice(0, 4) + '. ' + (+L.exp.slice(4, 6)) + '. ' + (+L.exp.slice(6, 8)) + '.';
    el('vb-t').innerHTML = vbTop(who, L.title || K.name, K.name, !!K.res);   // (12/19 [실] 62) 요청한 사람 이름이 없으면 이름 없이
    el('vb-d').textContent = dd + '까지 보낼 수 있어요';
    try { D.title = (L.title || K.name) + ' — 작성 요청'; } catch (e) {}
    F.innerHTML = '<div id="v2-sl" style="display:none"></div>' +
      '<h2>' + esc(K.name) + '</h2><fieldset' + (RES ? ' style="display:none"' : '') + '><legend>보내는 방법</legend><label class="ck"><input type="radio" name="v2-mode" id="v2-m-file" value="file"' + (RES ? '' : ' checked') + '> 파일만 올리기 (가진 견적서·보고서 파일 그대로)</label><label class="ck"><input type="radio" name="v2-mode" id="v2-m-form" value="form"' + (RES ? ' checked' : '') + '> 직접 적기 (칸을 하나씩 채움)</label></fieldset>' +
      vbCom(K).map(function (c) { return field(c); }).join('') +
      '<div id="v2-mf">' + VB_FILEF.map(function (c) { return field(c); }).join('') + '</div>' +
      '<div id="v2-mk" style="display:none">' + K.f.map(function (c) { return field(c); }).join('') + (K.f.some(function (c) { return c.calc === 'tax'; }) ? '<div class="sum" id="v2-sum"></div>' : '') + '</div>' +
      '<h2>사진·파일</h2>' + (K.hint ? '<p class="s">' + esc(K.hint) + '</p>' : '') + '<p class="s">사진 30장까지(크기를 줄여서 보내요) · 파일 10개까지(PDF·한글·엑셀·워드·그림, 하나 200MB). 많거나 크면 여러 번에 나눠 저절로 보내요</p>' +
      '<label class="ck"><input type="checkbox" id="v2-orig"> 사진을 원본 그대로 보내기 (도면·글씨 사진 등)</label>' +
      tags.map(function (g, i) { return '<div class="pick">' + (g ? '<b>' + esc(g) + ' 사진</b>' : '') + '<div class="btns"><label class="sub" for="v2-cam' + i + '">사진 찍기</label><input type="file" id="v2-cam' + i + '" class="hid" accept="image/*" capture="environment" data-tag="' + esc(g) + '"><label class="sub" for="v2-pic' + i + '">사진 고르기</label><input type="file" id="v2-pic' + i + '" class="hid" accept="image/*" multiple data-tag="' + esc(g) + '"></div></div>'; }).join('') +
      '<div class="btns"><label class="sub" for="v2-file">파일 고르기</label><input type="file" id="v2-file" class="hid" multiple></div><div id="v2-att"></div>' +
      VB_LINKF.map(function (c) { return field(c); }).join('') +
      '<div id="v2-pg" style="display:none"><progress id="v2-bar" max="100" value="0" style="width:100%;height:16px"></progress><div class="s" id="v2-pgt"></div></div>' +
      '<button type="submit" id="v2-go">보내기</button><button type="button" class="sub" id="v2-re" style="display:none">이어 보내기</button><p class="s">적은 내용과 사진·파일은 이 화면에서 잠근 뒤 보내요. 링크를 보낸 사람만 열어 볼 수 있어요.</p><p class="s" id="v2-dn">이 기기에만 임시 저장돼요. 보내면 지워져요. (사진·파일은 임시 저장하지 않아요)</p>' +
      '<button type="button" class="sub" id="v2-clear">임시 저장 지우기</button>' +
      '<p class="s" id="v2-me"' + (RES ? ' style="display:none"' : '') + '>보내고 나면 회사 이름·담당자·연락처·사업자등록번호를 이 기기에 기억해 다음 요청 때 미리 넣어요. <button type="button" class="sub" id="v2-forget" style="display:none">기억한 회사 정보 지우기</button></p>' +
      '<div id="v2-done" style="display:none"><div class="c" id="v2-rcpt" role="status"></div><p class="s" id="v2-cap"' + (INAPP ? '' : ' style="display:none"') + '>이 화면(앱 안 브라우저)에서는 내려받기가 안 될 수 있어요. 아래 보낸 내용을 화면 캡처해 두세요.</p><pre id="v2-sent" style="white-space:pre-wrap;word-break:break-all;font:14px/1.5 inherit"></pre><button type="button" id="v2-dl"' + (INAPP ? ' style="display:none"' : '') + '>보낸 내용 내려받기</button></div>';
    function mode() { return el('v2-m-form') && el('v2-m-form').checked ? 'form' : 'file'; }
    function showMode() { var f = mode() === 'form'; el('v2-mk').style.display = f ? '' : 'none'; el('v2-mf').style.display = f ? 'none' : ''; }
    if (RES) showMode();   // (12/21 사15) 입주민 접수는 처음부터 칸 적기
    var rowsN = {};
    K.f.forEach(function (c) { if (c.t === 'rows') { rowsN[c.id] = 0; addRow(c); } });
    function rowsOf(c) { return Array.prototype.slice.call(el(fid(c)).querySelectorAll('[data-row="' + c.id + '"]')); }
    function addRow(c, v) { if (rowsOf(c).length >= (c.max || 30)) { msg(vbJ(c.l, '은', '는') + ' ' + (c.max || 30) + '줄까지예요', true); return; } var d = D.createElement('div'); d.innerHTML = rowHtml(c, rowsN[c.id]++, v); el(fid(c)).appendChild(d.firstChild); renum(c); }
    function renum(c) { rowsOf(c).forEach(function (r, i) { r.querySelector('.rn').firstChild.textContent = (i + 1) + '번째 줄 '; }); }
    function read() {
      var o = {}, v = function (id) { var e = el(id); return e ? e.value : ''; };
      ALLF.forEach(function (c) {
        if (c.t === 'check') o[c.id] = !!(el(fid(c)) && el(fid(c)).checked);
        else if (c.t === 'multi') o[c.id] = c.o.filter(function (x, i) { var e = el(fid(c, i)); return e && e.checked; });
        else if (c.t === 'rows') o[c.id] = rowsOf(c).map(function (r) { var x = {}; c.cols.forEach(function (cc) { var e = r.querySelector('[id$="-' + cc.id + '"]'); x[cc.id] = e && 'value' in e ? e.value : ''; }); return x; });
        else o[c.id] = v(fid(c));
      });
      o.mode = mode();
      return o;
    }
    function calc() {
      var raw = read(), sum = el('v2-sum');
      K.f.forEach(function (c) {
        if (c.calc !== 'quote') return;
        var q = vbQuote(raw[c.id], raw.tax); rowsOf(c).forEach(function (r, i) { var o = r.querySelector('output'); if (o) o.textContent = vbWon(q.amts[i]); });
        if (sum) sum.textContent = q.tax === '면세' ? '면세 · 합계 ' + vbWon(q.total) : '공급가 ' + vbWon(q.supply) + ' · 부가세 ' + vbWon(q.vat) + ' · 합계 ' + vbWon(q.total) + (q.tax === '부가세 포함' ? ' (부가세 포함)' : '');
      });
      if (sum && K.f.some(function (c) { return c.calc === 'tax'; })) { var t = vbTax(raw); sum.textContent = t.total == null ? '' : '합계 ' + vbWon(t.total) + (t.tax === '면세' ? ' (면세)' : ''); var ve = el('v2-vat'); if (ve) { ve.disabled = t.tax === '면세'; if (t.tax === '면세') ve.value = ''; } }
    }
    // 임시 저장(이 브라우저 IndexedDB — 글 칸만)
    var DB = null;
    function db() { if (DB) return DB; DB = new Promise(function (ok, bad) { if (!W.indexedDB) { bad(new Error('x')); return; } var q = W.indexedDB.open('vb-draft', 1); q.onupgradeneeded = function () { q.result.createObjectStore('d'); }; q.onsuccess = function () { ok(q.result); }; q.onerror = function () { bad(q.error); }; }); DB.catch(function () { DB = null; }); return DB; }
    function tx(mode, fn) { return db().then(function (d) { return new Promise(function (ok, bad) { var t = d.transaction('d', mode), r = fn(t.objectStore('d')); t.oncomplete = function () { ok(r && 'result' in r ? r.result : undefined); }; t.onerror = function () { bad(t.error); }; }); }); }
    var DK = L.box;
    function save() { clearTimeout(saveT); saveT = setTimeout(function () { tx('readwrite', function (s) { return s.put({ at: Date.now(), k: L.kind, exp: L.exp, f: read() }, DK); }).catch(function () {}); }, 600); }
    function drop() { clearTimeout(saveT); return tx('readwrite', function (s) { return s.delete(DK); }).catch(function () {}); }
    function fill(o) {
      if (el('v2-m-form')) { el('v2-m-form').checked = RES || o.mode === 'form'; el('v2-m-file').checked = !RES && o.mode !== 'form'; showMode(); }
      ALLF.forEach(function (c) {
        var v = o[c.id];
        if (c.t === 'check') { if (el(fid(c))) el(fid(c)).checked = !!v; }
        else if (c.t === 'multi') c.o.forEach(function (x, i) { var e = el(fid(c, i)); if (e) e.checked = (v || []).indexOf(x) >= 0; });
        else if (c.t === 'rows') { el(fid(c)).innerHTML = ''; rowsN[c.id] = 0; (Array.isArray(v) && v.length ? v : [{}]).slice(0, c.max || 30).forEach(function (r) { addRow(c, r); }); }
        else if (el(fid(c))) el(fid(c)).value = v == null ? '' : v;
      });
      calc();
    }
    // 업체 회사 정보 기억: 보낸 뒤 공통 칸(회사 이름·담당자·연락처·사업자등록번호)만 'me:co' 에 1년(보낼 때마다 늘림) — 다음 요청 링크에서 칸이 비어 있으면 미리 넣음
    var MEK = 'me:co';
    function meGet() { if (RES) return Promise.resolve(null); return tx('readonly', function (s) { return s.get(MEK); }).then(function (r) { return r && r.f && r.f.co ? r.f : null; }, function () { return null; }); }
    function mePut(raw) { if (RES) return Promise.resolve(); var f = {}; VB_COMMON.forEach(function (c) { f[c.id] = String(raw[c.id] == null ? '' : raw[c.id]).slice(0, c.max || 60); }); if (!f.co.trim()) return Promise.resolve(); var e = new Date(Date.now() + 9 * 36e5 + 365 * 864e5).toISOString().slice(0, 10).replace(/-/g, ''); return tx('readwrite', function (s) { return s.put({ exp: e, f: f }, MEK); }).then(function () { el('v2-forget').style.display = ''; }, function () {}); }
    function meFill(f) { var any = false; VB_COMMON.forEach(function (c) { var e = el(fid(c)); if (e && !String(e.value || '').trim() && f[c.id]) { e.value = f[c.id]; any = true; } }); return any; }
    tx('readonly', function (s) { return s.get(DK); }).then(function (d) {
      if (d && d.k === L.kind && d.f) { fill(d.f); msg('쓰다 만 글을 불러왔어요'); }
      return meGet().then(function (f) { if (!f) return; el('v2-forget').style.display = ''; if (!(d && d.k === L.kind && d.f) && meFill(f)) msg('지난번에 적은 회사 정보를 넣었어요. 바뀌었으면 고쳐 주세요'); });
    }, function () {});
    el('v2-forget').onclick = function () { if (busy) return; tx('readwrite', function (s) { return s.delete(MEK); }).then(function () { el('v2-forget').style.display = 'none'; msg('이 기기에 기억한 회사 정보를 지웠어요. 적힌 칸은 그대로예요'); }, function () {}); };
    F.addEventListener('input', function () { calc(); save(); });
    F.addEventListener('change', function (ev) { var t = ev.target; if (t && t.type === 'file') { pick(t); return; } if (t && t.name === 'v2-mode') showMode(); calc(); save(); });
    F.addEventListener('click', function (ev) {
      var t = ev.target, a = t && t.getAttribute && t.getAttribute('data-add'), d = t && t.getAttribute && t.getAttribute('data-del'), x = t && t.getAttribute && t.getAttribute('data-rm');
      if (a) { addRow(K.f.filter(function (c) { return c.id === a; })[0]); save(); }
      if (d) { var c = K.f.filter(function (c) { return c.id === d; })[0], r = t.closest('[data-row]'); r.parentNode.removeChild(r); if (!rowsOf(c).length) addRow(c); renum(c); calc(); save(); }
      if (x) { atts = atts.filter(function (z) { return String(z.id) !== x; }); drawAtt(); msg(''); }
    });
    el('v2-clear').onclick = function () { if (busy) return; var o = {}; fill(o); atts = []; drawAtt(); drop(); msg('임시 저장을 지웠어요. 적은 칸도 비웠어요'); };
    // 사진: 이 브라우저에서 긴 변 1600px JPEG 로 다시 만듦(위치 정보 같은 사진 속 정보도 빠짐)
    function decode(file) {
      if (W.createImageBitmap) return W.createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return W.createImageBitmap(file); });
      return new Promise(function (ok, bad) { var r = new FileReader(); r.onload = function () { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = bad; im.src = r.result; }; r.onerror = bad; r.readAsDataURL(file); });
    }
    function shrink(file) {
      return decode(file).then(function (im) {
        var wh = vbFit(im.width, im.height), cv = D.createElement('canvas'); cv.width = wh[0]; cv.height = wh[1]; cv.getContext('2d').drawImage(im, 0, 0, wh[0], wh[1]);
        var t = D.createElement('canvas'), tw = vbFit(wh[0], wh[1], 160); t.width = tw[0]; t.height = tw[1]; t.getContext('2d').drawImage(cv, 0, 0, tw[0], tw[1]);
        return new Promise(function (ok, bad) { cv.toBlob(function (b) { if (b) ok({ blob: b, thumb: t.toDataURL('image/jpeg', 0.6) }); else bad(new Error('x')); }, 'image/jpeg', 0.85); });
      });
    }
    function pick(inp) {
      var fs = Array.prototype.slice.call(inp.files || []), tag = inp.getAttribute('data-tag') || '', isPhoto = inp.id !== 'v2-file';
      inp.value = '';
      var q = Promise.resolve(), warn = '';
      fs.forEach(function (f) {
        q = q.then(function () {
          if (warn) return;
          if (isPhoto && el('v2-orig') && el('v2-orig').checked) {   // 원본 그대로(줄이지 않음)
            var ao = { id: ++seq, kind: 'photo', name: String(f.name || 'photo').slice(0, 120), type: f.type || 'image/jpeg', size: f.size, blob: f, tag: tag, orig: true };
            var wo = vbCanAdd(atts, ao); if (wo) { warn = wo; return; } atts.push(ao); return;
          }
          if (isPhoto) {
            var w0 = vbCanAdd(atts, { kind: 'photo', size: 0 }); if (w0) { warn = w0; return; }
            msg('사진을 줄이는 중이에요');
            return shrink(f).then(function (r) {
              var nm = (String(f.name || 'photo').replace(/\.[^.]*$/, '') || 'photo').slice(0, 80) + '.jpg', a = { id: ++seq, kind: 'photo', name: nm, type: 'image/jpeg', size: r.blob.size, blob: r.blob, thumb: r.thumb, tag: tag };
              var w = vbCanAdd(atts, a); if (w) { warn = w; return; } atts.push(a);
            }, function () { warn = '이 사진은 열 수 없어요. JPG나 PNG 사진으로 다시 골라 주세요'; });
          }
          var a = { id: ++seq, kind: 'file', name: String(f.name || 'file').slice(0, 120), type: f.type || '', size: f.size, blob: f, tag: '' };
          var w = vbCanAdd(atts, a); if (w) { warn = w; return; } atts.push(a);
        });
      });
      q.then(function () { drawAtt(); msg(warn, !!warn); });
    }
    function drawAtt() {
      var box = el('v2-att'), tot = atts.reduce(function (s, a) { return s + a.size; }, 0); box.innerHTML = '';
      atts.forEach(function (a) {
        var d = D.createElement('div'); d.className = 'att';
        if (a.thumb) { var im = D.createElement('img'); im.src = a.thumb; im.alt = ''; d.appendChild(im); }
        var s = D.createElement('span'); s.textContent = (a.tag ? a.tag + ' · ' : '') + (a.orig ? '원본 · ' : '') + a.name + ' (' + Math.max(1, Math.round(a.size / 1024)) + 'KB)'; d.appendChild(s);
        var b = D.createElement('button'); b.type = 'button'; b.className = 'x'; b.textContent = '빼기'; b.setAttribute('data-rm', String(a.id)); d.appendChild(b);
        box.appendChild(d);
      });
      if (atts.length) { var p = D.createElement('p'); p.className = 's'; p.textContent = '사진 ' + atts.filter(function (a) { return a.kind === 'photo'; }).length + '장 · 파일 ' + atts.filter(function (a) { return a.kind === 'file'; }).length + '개 · 모두 ' + (Math.round(tot / 104857.6) / 10) + 'MB'; box.appendChild(p); }
    }
    function bytes(b) { return b.arrayBuffer ? b.arrayBuffer().then(function (x) { return new Uint8Array(x); }) : new Promise(function (ok, bad) { var r = new FileReader(); r.onload = function () { ok(new Uint8Array(r.result)); }; r.onerror = bad; r.readAsArrayBuffer(b); }); }
    var lastSum = '';
    el('v2-dl').onclick = function () {
      if (!lastSum) return;
      var a = D.createElement('a'), u = URL.createObjectURL(new Blob(['﻿' + lastSum], { type: 'text/plain;charset=utf-8' }));
      a.href = u; a.download = '보낸내용-' + new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '-') + '.txt'; D.body.appendChild(a); a.click(); D.body.removeChild(a); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
    };
    // 보낸 목록(이 기기, 링크 끝나면 지움): 'sent:<우편함>' = { exp, list:[{ no(접수 번호), sid, at, mode, n(첨부 수), f(적은 글 — 고쳐 보내기용) }] }
    var SK = 'sent:' + L.box, prev = '';
    function rcpt(sid) { var x = vbUnb64u(sid), h = ''; for (var i = 0; i < 4; i++) h += (x[i] + 256).toString(16).slice(1); return h.toUpperCase().slice(0, 4) + '-' + h.toUpperCase().slice(4, 8); }
    function when(ms) { var d = new Date(ms + 9 * 36e5); return (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일 ' + ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2); }
    function sentList() { return tx('readonly', function (s) { return s.get(SK); }).then(function (r) { return r && Array.isArray(r.list) ? r.list : []; }, function () { return []; }); }
    function drawSent(list) {
      var b = el('v2-sl'); if (!list.length) { b.style.display = 'none'; return; }
      b.style.display = ''; b.className = 'c';
      b.innerHTML = '<b>이 링크로 보낸 것</b>' + list.map(function (x) { return '<div class="s">' + esc(when(x.at)) + ' 보냄 · 접수 번호 ' + esc(x.no) + (x.n ? ' · 첨부 ' + x.n + '개' : '') + (x.prev ? ' · 고친 판' : '') + '</div>'; }).join('') +
        '<button type="button" class="sub" id="v2-fix">고쳐서 다시 보내기</button><p class="s" id="v2-fixm" style="display:none">고쳐서 보내면 받는 분에게 같은 업체의 새 판으로 가요. 사진·파일은 다시 붙여 주세요.</p>';
      el('v2-fix').onclick = function () { var last = list[list.length - 1]; fill(last.f || {}); prev = last.sid; el('v2-fixm').style.display = ''; msg('지난번에 적은 글을 불러왔어요. 고친 뒤 [보내기]를 눌러 주세요'); };
    }
    sentList().then(drawSent);
    // 보내기 = 차례로 묶음 보내기. 끊기면 [이어 보내기] — 이미 간 묶음은 다시 안 보냄(같은 보냄 번호). 적은 글·첨부를 바꾸면 새로 보냄
    var job = null, jobSt = null, jobInfo = null;
    function bar(n, m, f) { el('v2-pg').style.display = ''; el('v2-bar').value = Math.round(((n + (f || 0)) / m) * 100); el('v2-pgt').textContent = m > 1 ? n + '/' + m + ' 묶음 보냄' : Math.round((f || 0) * 100) + '%'; }
    function go() {
      busy = true; el('v2-go').disabled = true; el('v2-re').style.display = 'none'; msg(job.m > 1 ? '여러 번에 나눠 보내는 중이에요. 이 화면을 닫지 마세요' : '보내는 중이에요');
      return vb2SendAll(W.crypto.subtle, function (n) { return W.crypto.getRandomValues(new Uint8Array(n)); }, L.pub, L.box, jobSt, job, postPay, bar).then(function (r) {
        if (r && r.ok === true) {
          var at = Date.now(), sid = job.sid, no = rcpt(sid), I = jobInfo, txt = '접수 번호 ' + no + '\n' + vbSummary(L.kind, L.title, I.f, I.snap, when(at));
          sent++; lastSum = txt; drop(); atts = []; fill({}); drawAtt(); prev = '';
          mePut(I.raw || {}).then(function () { return meGet(); }).then(function (f) { if (f) meFill(f); });   // 다음 것도 바로 보낼 수 있게 회사 칸은 다시 채움
          sentList().then(function (list) { list = list.concat([{ no: no, sid: sid, at: at, mode: I.f.mode, n: I.snap.length, prev: I.prev, f: I.raw }]).slice(-20); drawSent(list); return tx('readwrite', function (s) { return s.put({ exp: L.exp, list: list }, SK); }); }).catch(function () {});
          bar(r.m, r.m, 0); el('v2-done').style.display = ''; el('v2-rcpt').innerHTML = '<b>보냈어요</b><div>접수 번호 <b>' + esc(no) + '</b></div><div class="s">' + esc(when(at)) + ' · ' + (r.m > 1 ? r.m + '묶음 모두 보냄 · ' : '') + '받는 사람만 열어 볼 수 있어요</div>';
          el('v2-sent').textContent = txt; job = null;
          msg((r.m > 1 ? '모두 보냈어요(' + r.m + '묶음). ' : '보냈어요. ') + '접수 번호 ' + no);
        } else { el('v2-re').style.display = ''; msg(String((r && r.error) || '보내지 못했어요').slice(0, 80) + (job.m > 1 ? ' — ' + r.sent + '/' + job.m + ' 묶음까지 갔어요. [이어 보내기]를 누르면 나머지만 보내요' : ''), true); }
      }, function () { el('v2-re').style.display = ''; var c = job.done.filter(Boolean).length; msg('인터넷 연결을 확인하고 [이어 보내기]를 눌러 주세요. ' + (job.m > 1 ? c + '/' + job.m + ' 묶음까지 갔어요. ' : '') + '이미 간 묶음은 다시 보내지 않아요', true); }).then(function () { busy = false; el('v2-go').disabled = false; });
    }
    el('v2-re').onclick = function () { if (busy || !job) return; go(); };
    F.onsubmit = function (ev) {
      ev.preventDefault(); if (busy) return;
      var raw = read(), c = vbClean(L.kind, raw, raw.mode); if (!c.ok) { msg(c.err, true); return; }
      if (c.f.mode === 'file' && !atts.length && !c.f.links) { msg('파일이나 사진을 붙이거나, 링크로 붙이기 칸에 공유 주소를 적어 주세요', true); return; }
      var head = vbHead(L.kind, c.f, atts, Date.now(), prev);
      if (new TextEncoder().encode(JSON.stringify(head)).length > VB_LIM.head) { msg('적은 글이 너무 길어요. 조금 줄여 주세요', true); return; }
      var snap = atts.slice();
      jobSt = vb2Stream([vb2HeadBytes(head)].concat(snap.map(function (a) { return { size: a.size, slice: function (x, y) { return bytes(a.blob.slice(x, y)); } }; })));   // 파일은 조각으로 읽음(통째로 안 올림)
      busy = true; el('v2-go').disabled = true; msg('받을 수 있는 양을 확인하는 중이에요');
      // 보내기 전에 남은 양 확인 — 넘치면 막지 않고 '링크로 붙이기' 안내(확인이 안 되면 그냥 보냄, 서버가 다시 셈)
      Promise.resolve(postPay({ kind: 'boxCap', box: L.box })).then(function (cp) { return cp; }, function () { return null; }).then(function (cp) {
        busy = false; el('v2-go').disabled = false;
        if (cp && cp.ok && jobSt.size > cp.max - cp.used) { msg('이 링크로 더 받을 수 있는 양(' + Math.max(0, Math.round((cp.max - cp.used) / 1048576)) + 'MB)을 넘어요. 큰 파일은 빼고 아래 \'링크로 붙이기\' 칸에 공유 주소를 적어 주세요', true); return; }
        job = vb2Job(function (n) { return W.crypto.getRandomValues(new Uint8Array(n)); }, jobSt.size); jobInfo = { f: c.f, snap: snap, prev: prev, raw: raw };
        go();
      });
    };
    calc();
  }
})();
