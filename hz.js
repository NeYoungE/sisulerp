





(function () {
  'use strict';
  var SRV = 'https://sisulerp-t2-256089618496.asia-northeast3.run.app', D = document, $ = function (i) { return D.getElementById(i); }, T0 = Date.now(), PH = [];
  function say(t, k) { var m = $('hz-m'); m.textContent = t || ''; m.className = 'm' + (k ? ' ' + k : ''); }
  var H = String(location.hash || '').replace(/^#/, ''), Q = {};
  H.split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) { try { Q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); } catch (e) {} } });
  var TN = String(Q.t || ''), AT = String(Q.at || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 40);
  function stop(t) { say(t, 'e'); $('hz-go').disabled = true; [].forEach.call(D.querySelectorAll('#hz-f input,#hz-f textarea'), function (x) { x.disabled = true; }); }
  if (!/^https:\/\//.test(SRV)) { stop('접수 화면이 아직 준비 중이에요. 관리사무소에 직접 알려 주세요.'); return; }
  if (!/^n1\.[\w.-]{20,6000}$/.test(TN)) { stop('QR 주소가 맞지 않아요. 스티커를 다시 찍어 보시고, 안 되면 관리사무소에 직접 알려 주세요.'); return; }
  if (AT) { $('hz-h').textContent = '고장·불편 신고'; $('hz-s').textContent = '자리: ' + AT + ' · 관리사무소에 바로 전달돼요. 로그인은 필요 없어요.'; $('hz-hol').textContent = '호 (선택)'; }
  else { $('hz-h').textContent = '세대 하자 접수'; $('hz-hol').textContent = '호 (꼭 적기)'; $('hz-text').placeholder = '예) 욕실 벽 타일 들뜸, 두드리면 빈 소리'; }
  function shrink(f) {
    return new Promise(function (ok, no) {
      var r = new FileReader(); r.onerror = no; r.onload = function () {
        var im = new Image(); im.onerror = no; im.onload = function () {
          var s = Math.min(1, 1280 / Math.max(im.width, im.height)), c = D.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', 0.75).split(',')[1]);
        }; im.src = r.result;
      }; r.readAsDataURL(f);
    });
  }
  $('hz-ph').onchange = function () {
    var fs = [].slice.call(this.files || [], 0, 3 - PH.length);
    Promise.all(fs.map(shrink)).then(function (A) {
      A.forEach(function (b) { if (PH.length < 3 && b.length < 450000) { PH.push(b); var i = D.createElement('img'); i.alt = '붙인 사진'; i.src = 'data:image/jpeg;base64,' + b; $('hz-pv').appendChild(i); } });
      if (PH.length >= 3) $('hz-ph').disabled = true;
    }, function () { say('사진을 읽지 못했어요. 다른 사진으로 해 주세요.', 'e'); });
  };
  var MSG = { teamoff: '이 접수 QR은 지금 쓰지 않아요. 관리사무소에 직접 알려 주세요.', limit: '접수가 많아 잠시 멈췄어요. 급하면 관리사무소에 전화해 주세요.', bad: '보낸 내용이 맞지 않아요. 다시 해 주세요.' };
  $('hz-f').onsubmit = function (ev) {
    ev.preventDefault(); var b = $('hz-go'); if (b.disabled) return;
    var text = String($('hz-text').value || '').trim(), ho = String($('hz-ho').value || '').trim();
    if (!AT && !ho) { say('호수를 적어 주세요.', 'e'); return; }
    if (text.length < 2 && !PH.length) { say('내용이나 사진을 넣어 주세요.', 'e'); return; }
    b.disabled = true; say('보내고 있어요.'); var tx0 = $('hz-text').value;
    var body = { tn: TN, at: AT, dong: $('hz-dong').value, ho: ho, text: text, tel: $('hz-tel').value, photos: PH, hp: $('hz-hp').value, t0: T0 };
    fetch(SRV + '/hz', { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' })
      .then(function (r) { if (r.status === 429) return { ok: false, err: 'limit' }; if (r.status === 413) return { ok: false, err: 'big' }; return r.json(); })
      .then(function (j) {
        if (j && j.ok && j.r && j.r.no) {
          say(j.r.same ? '같은 고장이 이미 접수돼 있어요(' + j.r.no + '). 함께 알렸어요. 고맙습니다.' : '접수됐어요. 접수 번호 ' + j.r.no + '. 고맙습니다.', 'g');
          var ct = $('hz-text').value; if (ct === tx0) $('hz-text').value = ''; else if (tx0 && ct.indexOf(tx0) === 0) $('hz-text').value = ct.slice(tx0.length).replace(/^\s+/, ''); PH = []; $('hz-pv').innerHTML = ''; $('hz-ph').disabled = false; $('hz-ph').value = ''; T0 = Date.now();
          setTimeout(function () { b.disabled = false; }, 3000); return;
        }
        var NG = { place: '이 접수 QR은 지금 쓰지 않아요. 관리사무소에 직접 알려 주세요.', fast: '잠시 뒤 다시 눌러 주세요.', ho: '호수를 숫자로 적어 주세요(예: 1203).', empty: '내용이나 사진을 넣어 주세요.', many: '접수가 많아 잠시 멈췄어요. 급하면 관리사무소에 전화해 주세요.', auto: '접수되지 않았어요. 관리사무소에 전화해 주세요.' };
        if (j && j.ok && j.r && j.r.ng) { say(NG[j.r.ng] || '접수하지 못했어요. 잠시 뒤 다시 해 주시고, 급하면 관리사무소에 전화해 주세요.', 'e'); b.disabled = false; return; }
        var w = j && (j.err === 'big' ? '사진이 너무 커요. 사진을 줄이거나 빼고 보내 주세요.' : MSG[j.why] || MSG[j.err] || (j.err === 'engine' && j.why ? String(j.why) : '')) || '접수하지 못했어요. 잠시 뒤 다시 해 주시고, 급하면 관리사무소에 전화해 주세요.';
        say(w, 'e'); b.disabled = false;
      }, function () { say('인터넷 연결을 확인하고 다시 눌러 주세요.', 'e'); b.disabled = false; });
  };
})();
