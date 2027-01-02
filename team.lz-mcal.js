
var MC = { r: null, add: 0 };
function mcRun(a, p, cb) {
  var fail = function (e) { try { toast(String(e && e.message || e || '잠시 후 다시 해 주세요'), 6000); } catch (x) {} var b = document.getElementById('mc-save'); if (b) b.disabled = false; };
  if (typeof afvLoad === 'function') google.script.run.withSuccessHandler(cb).withFailureHandler(fail).appApi(K, a, p);
  else google.script.run.withSuccessHandler(cb).withFailureHandler(fail).teamApi(K, a === 'mcal' ? 'cfgMcal' : 'cfgMcalSave', p);
}
function mcE(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function mcCss() {
  if (document.getElementById('mc-css')) return;
  var s = document.createElement('style'); s.id = 'mc-css';
  s.textContent = '.mc-ov{position:fixed;inset:0;z-index:70;background:rgba(15,23,42,.45);display:flex;align-items:flex-end;justify-content:center}' +
    '.mc-sh{width:100%;max-width:640px;max-height:92vh;overflow:auto;background:var(--card,#fff);color:var(--tx,#111827);border-radius:20px 20px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom))}' +
    '.mc-hd{display:flex;align-items:center;gap:8px}.mc-hd b{flex:1;font-size:17px}.mc-x{min-height:44px;min-width:56px;border:1px solid var(--ln,#e5e7eb);border-radius:12px;background:var(--card,#fff);color:var(--tx,#111827);font:600 14px/1 inherit}' +
    '.mc-s{font-size:13px;color:var(--mu,#4b5563);margin:4px 0 8px;line-height:1.5}.mc-r{display:flex;gap:8px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--ln,#e5e7eb)}.mc-r:first-of-type{border-top:0}' +
    '.mc-r input[type=checkbox]{width:22px;height:22px;min-height:0;margin-top:10px;flex:none}.mc-b{flex:1;min-width:0}.mc-b input[type=text]{width:100%;min-height:44px;box-sizing:border-box;font:15px/1.3 inherit;padding:8px 10px;border:1px solid var(--ln,#d1d5db);border-radius:10px;background:var(--card,#fff);color:var(--tx,#111827)}' +
    '.mc-w{display:flex;gap:6px;margin-top:6px;align-items:center;flex-wrap:wrap}.mc-w select{width:auto;flex:0 0 auto;min-height:40px;font:14px inherit;border:1px solid var(--ln,#d1d5db);border-radius:10px;background:var(--card,#fff);color:var(--tx,#111827);padding:0 8px}.mc-w span{font-size:13px;color:var(--mu,#4b5563)}' +
    '.mc-ft{display:flex;gap:8px;margin-top:12px;position:sticky;bottom:0;background:var(--card,#fff);padding-top:8px}.mc-ft button{flex:1;min-height:48px;font-size:15px}' +
    '.mc-dl{min-height:40px;border:0;background:none;color:var(--mu,#4b5563);text-decoration:underline;font:13px inherit;padding:0 4px}';
  document.head.appendChild(s);
}
function mcOpen() { mcCss(); mcRun('mcal', {}, function (r) { MC.r = r; MC.add = 0; mcDraw(); }); }
function mcDays(cyc, day) {
  if (cyc === '매일') return '';
  if (cyc === '매주') return '<select aria-label="요일" data-k="day">' + ['월', '화', '수', '목', '금', '토', '일'].map(function (w, i) { return '<option value="' + (i + 1) + '"' + (+day === i + 1 ? ' selected' : '') + '>' + w + '요일</option>'; }).join('') + '</select>';
  var o = ''; for (var d = 1; d <= 31; d++) o += '<option value="' + d + '"' + (+day === d ? ' selected' : '') + '>' + d + '일</option>';
  return '<select aria-label="날짜" data-k="day">' + o + '<option value="L"' + (day === 'L' ? ' selected' : '') + '>말일</option></select>';
}
function mcRow(x, i) {
  return '<div class="mc-r" data-i="' + i + '"><input type="checkbox" aria-label="' + mcE(x.name) + ' 켜기" data-k="on"' + (x.on || (!x.added && x.def && !MC.r.any) ? ' checked' : '') + '>' +
    '<div class="mc-b"><input type="text" maxlength="60" aria-label="할 일 이름" data-k="name" value="' + mcE(x.name) + '">' +
    '<div class="mc-w"><select aria-label="주기" data-k="cyc"><option value="월"' + (x.cyc === '월' ? ' selected' : '') + '>매월</option><option value="매주"' + (x.cyc === '매주' ? ' selected' : '') + '>매주</option><option value="매일"' + (x.cyc === '매일' ? ' selected' : '') + '>매일</option></select>' + mcDays(x.cyc, x.day) +
    (x.due ? '<span>다음 ' + mcE(x.due.slice(5).replace('-', '.')) + '</span>' : '') + (x.custom ? '<button type="button" class="mc-dl" data-del="' + i + '">지우기</button>' : '') + '</div>' +
    '<input type="text" maxlength="80" aria-label="메모" data-k="memo" placeholder="메모 (선택)" value="' + mcE(x.memo || '') + '" style="margin-top:6px;min-height:40px;font-size:14px"></div></div>';
}
function mcDraw() {
  var r = MC.r; if (!r) return; var old = document.getElementById('mc-ov'); if (old) old.remove();
  var ov = document.createElement('div'); ov.className = 'mc-ov'; ov.id = 'mc-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '한 달 반복 업무');
  var ro = r.can === false;
  ov.innerHTML = '<div class="mc-sh"><div class="mc-hd"><b>한 달 반복 업무</b><button type="button" class="mc-x" data-x="1">닫기</button></div>' +
    '<div class="mc-s">관리사무소에서 매달 하는 일을 한 번에 넣어요. 켠 항목은 정한 날 전날과 당일에 앱 안 오늘 알림으로 알려 주고, 법정 기한 목록에서 완료를 누르면 다음 달로 넘어가요. 날짜와 이름은 우리 현장에 맞게 바꿔 주세요.</div>' +
    '<div id="mc-list">' + r.items.map(mcRow).join('') + '</div>' +
    (ro ? '<div class="mc-s">보기만 할 수 있어요. 바꾸려면 책임자에게 부탁해 주세요.</div>' : '<button type="button" class="m" id="mc-add" style="width:100%;min-height:44px;margin-top:8px">할 일 직접 추가</button>') +
    (ro ? '' : '<div class="mc-ft"><button type="button" id="mc-save">저장</button></div>') + '</div>';
  document.body.appendChild(ov);
  var close = function () { ov.remove(); };
  ov.addEventListener('click', function (e) {
    if (e.target === ov || e.target.closest('[data-x]')) return close();
    var d = e.target.closest('[data-del]'); if (d) { var x = r.items[+d.getAttribute('data-del')]; x.del = 1; d.closest('.mc-r').style.display = 'none'; }
  });
  ov.addEventListener('change', function (e) { var s = e.target; if (s.getAttribute('data-k') !== 'cyc') return; mcRead(); var i = +s.closest('.mc-r').getAttribute('data-i'); r.items[i].cyc = s.value; r.items[i].day = s.value === '매주' ? 1 : s.value === '매일' ? '' : 1; mcDraw(); });
  var add = document.getElementById('mc-add'); if (add) add.onclick = function () { mcRead(); r.items.push({ id: 'n' + (++MC.add), name: '', cyc: '월', day: 1, memo: '', on: true, added: false, def: true, custom: true, row: 0 }); mcDraw(); var L = document.querySelectorAll('#mc-list input[data-k=name]'); try { L[L.length - 1].focus(); } catch (x) {} };
  var sv = document.getElementById('mc-save'); if (sv) sv.onclick = function () {
    mcRead(); sv.disabled = true;
    var items = r.items.filter(function (x) { return x.del || String(x.name || '').trim(); }).map(function (x) { return { row: x.row || 0, name: x.name, cyc: x.cyc, day: x.day, memo: x.memo, on: !!x.on, custom: !!x.custom, del: x.del ? 1 : 0 }; });
    mcRun('mcalSave', { items: items }, function (r2) { MC.r = r2; close(); var n = r2.items.filter(function (x) { return x.on; }).length; try { toast('한 달 반복 업무 ' + n + '개를 넣었어요. 법정 기한 목록과 알림에 들어가요', 5000); } catch (x) {} try { if (typeof loadChk === 'function' && typeof LG !== 'undefined') loadChk(); } catch (x) {} });
  };
}
function mcRead() {
  var r = MC.r; [].forEach.call(document.querySelectorAll('#mc-list .mc-r'), function (row) {
    var x = r.items[+row.getAttribute('data-i')]; if (!x) return;
    var g = function (k) { return row.querySelector('[data-k=' + k + ']'); };
    x.on = g('on').checked; x.name = g('name').value; x.memo = g('memo').value; x.cyc = g('cyc').value; var d = g('day'); x.day = d ? (d.value === 'L' ? 'L' : +d.value) : '';
  });
}

;__lzDone("mcal");