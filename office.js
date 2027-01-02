




(function () {
  'use strict';
  var SRV = 'https://sisulerp-t2-256089618496.asia-northeast3.run.app', D = document, $ = function (i) { return D.getElementById(i); };
  var TN = String(location.hash || '').replace(/^#/, ''), last = '', seen = {}, unread = 0, au = null, busy = 0, T0 = D.title;
  function say(t) { $('of-m').textContent = t || ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  if (!/^https:\/\//.test(SRV)) { say('관리실 톡창은 아직 준비 중이에요.'); $('of-f').style.display = 'none'; return; }
  if (!/^n1\.[\w.-]{20,6000}$/.test(TN)) { say('주소가 맞지 않아요. 관리자에게 관리실 톡창 주소를 다시 받아 주세요.'); $('of-f').style.display = 'none'; return; }
  function call(b) {
    b.tn = TN;
    return fetch(SRV + '/office', { method: 'POST', body: JSON.stringify(b), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' })
      .then(function (r) { if (r.status === 429) throw new Error('잠시 뒤 다시 해 주세요.'); return r.json(); })
      .then(function (j) { if (!j || !j.ok) { var e = new Error(j && j.why === 'teamoff' ? '이 주소는 꺼졌거나 바뀌었어요. 관리자에게 새 주소를 받아 주세요.' : '지금 불러오지 못했어요. 잠시 뒤 다시 해요.'); e.off = j && j.why === 'teamoff'; throw e; } return j.r; });
  }
  function beep() { if (!au) return; try { var o = au.createOscillator(), g = au.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(au.destination); o.start(); o.stop(au.currentTime + 0.25); } catch (e) {} }
  function draw(r, fresh) {
    $('of-room').textContent = '관리실 톡창 · ' + r.room; $('of-me').textContent = '여기서 쓰는 글은 \'' + r.me + '\' 이름으로 올라가요';
    var add = 0, ul = $('of-l'), atBottom = (D.documentElement.scrollHeight - innerHeight - scrollY) < 120;
    (r.talk || []).forEach(function (x) {
      var k = x.at + '|' + x.who + '|' + x.t; if (seen[k]) return; seen[k] = 1; if (x.at > last) last = x.at;
      var li = D.createElement('li'); if (!fresh) li.className = 'new';
      li.innerHTML = '<span class="w">' + esc(x.who) + '</span><span class="a">' + esc(x.at) + '</span><div>' + esc(x.t).replace(/\n/g, '<br>') + '</div>'; ul.appendChild(li); add++;
    });
    if (add && !fresh) { unread += add; D.title = '(' + unread + ') ' + T0; beep(); }
    if (add && (fresh || atBottom)) scrollTo(0, D.documentElement.scrollHeight);
  }
  function load(first) {
    if (busy) return; busy = 1;
    call({ act: 'list' }).then(function (r) { say(''); draw(r, first); }, function (e) { say(e.message); if (e.off) clearInterval(tm); }).then(function () { busy = 0; });
  }
  var tm = setInterval(function () { if (!D.hidden) load(false); }, 15000);
  D.addEventListener('visibilitychange', function () { if (!D.hidden) { unread = 0; D.title = T0; load(false); } });
  addEventListener('focus', function () { unread = 0; D.title = T0; });
  $('of-snd').onclick = function () { try { au = au || new (window.AudioContext || window.webkitAudioContext)(); au.resume(); beep(); this.textContent = '알림음 켜짐'; this.disabled = true; } catch (e) { say('이 브라우저는 소리를 낼 수 없어요.'); } };
  $('of-f').onsubmit = function (ev) {
    ev.preventDefault(); var t = String($('of-t').value || '').trim(); if (!t) return;
    var b = $('of-go'); b.disabled = true;
    var t0 = $('of-t').value;
    call({ act: 'post', text: t }).then(function (r) { var c0 = $('of-t').value; if (c0 === t0) $('of-t').value = ''; else if (t0 && c0.indexOf(t0) === 0) $('of-t').value = c0.slice(t0.length).replace(/^\s+/, ''); say(''); draw(r, true); }, function (e) { say(/teamoff/.test(e.message) ? e.message : e.message); }).then(function () { b.disabled = false; });
  };
  $('of-t').addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) $('of-f').requestSubmit(); });
  load(true);
})();
