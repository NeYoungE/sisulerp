
function ntfE(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function ntfN(n) { return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function ntfCss() {
  if (document.getElementById('ntf-css')) return; var s = document.createElement('style'); s.id = 'ntf-css';
  s.textContent = '.nt-h{font-size:17px;font-weight:700;color:var(--tx)}.nt-s{font-size:12.5px;color:var(--mu,#535d6b);margin-top:4px;line-height:1.5}.nt-sec{font-size:15px;font-weight:700;margin:24px 0 8px;color:var(--tx)}' +
    '.nt-p{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:8px;background:var(--card);color:var(--tx);min-height:44px;font:inherit}.nt-p.on{border-color:#0F766E;box-shadow:inset 0 0 0 1px #0F766E}.nt-p b{font-size:15px}.nt-p .d{font-size:12.5px;color:var(--mu,#535d6b);margin-top:2px;line-height:1.5}.nt-p .e{font-size:12.5px;margin-top:4px;color:#0B5D57}.nt-p .e.w{color:#92400E}.nt-dot{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid var(--ln);margin-top:2px}.nt-p.on .nt-dot{border:6px solid #0F766E}' +
    '.nt-t{width:100%;border-collapse:collapse;margin-top:8px;font-size:14px}.nt-t th{font-size:12.5px;color:var(--mu,#535d6b);font-weight:600;text-align:left;padding:8px 4px;border-bottom:1px solid var(--ln)}.nt-t td{padding:8px 4px;border-bottom:1px solid var(--ln);vertical-align:middle;color:var(--tx)}.nt-t td.c,.nt-t th.c{text-align:center;width:72px}.nt-t .k{font-weight:600;white-space:nowrap}.nt-t .d{font-size:12.5px;color:var(--mu,#535d6b)}' +
    '.nt-sw{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center}.nt-sw input{width:22px;height:22px;accent-color:#0F766E}.nt-note{border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:8px;font-size:14px;line-height:1.5;color:var(--tx)}.nt-note.w{border-color:rgba(146,64,14,.45);background:rgba(217,119,6,.08)}' +
    '.nt-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}.nt-row label{font-size:14px;color:var(--tx)}.nt-row select,.nt-row input[type=number]{min-height:44px;border:1px solid var(--ln);border-radius:12px;padding:0 12px;background:var(--card);color:var(--tx);font:inherit}' +
    '.nt-bar{height:12px;border-radius:999px;background:rgba(100,116,139,.18);overflow:hidden;margin-top:8px}.nt-bar i{display:block;height:100%;background:#0F766E;border-radius:999px}.nt-bar.w i{background:#B45309}.nt-ft{display:flex;gap:8px;margin-top:24px}.nt-ft button{flex:1;min-height:48px}' +
    '.nt-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}.nt-scroll .nt-t{min-width:520px}.nt-a{color:#0B5D57;font-weight:600}@media (prefers-color-scheme:dark){.nt-p .e,.nt-a{color:#5EEAD4}.nt-p .e.w{color:#FBBF24}.nt-p.on{border-color:#2DD4BF;box-shadow:inset 0 0 0 1px #2DD4BF}.nt-p.on .nt-dot{border-color:#2DD4BF}}';
  document.head.appendChild(s);
}
function ntfSheet(h) { (typeof phSheet === 'function' ? phSheet : mOpen)(h); }
function ntfOpen() { ntfCss(); run('datNtf', {}, function (r) { NTF.r = r; NTF.sel = r.preset; NTF.cust = JSON.parse(JSON.stringify(r.m)); ntfDraw(); }); }
function ntfEst(r, k) { if (r.nomail) return ''; var n = r.est[k] || 0, lim = r.mailLimit, room = Math.max(0, lim - r.reserve); return '<div class="e' + (n > room ? ' w' : '') + '">하루 메일 약 ' + ntfN(n) + '통 (예상치) · 한도 ' + ntfN(lim) + '명' + (n > room ? ' · 한도를 넘을 수 있어요. 넘는 알림은 앱 알림으로만 가요' : '') + '</div>'; }
function ntfDraw() {
  var r = NTF.r, h = '<div class="nt-h">알림 방법</div><div class="nt-s">' + (r.nomail ? '무슨 일을 앱 알림으로 받을지 정해요.' : '무슨 일을 메일로 받고, 무슨 일을 앱 알림으로 받을지 정해요.') + '</div>';   // (v206) O64
  if (r.nomail) h += '<div class="nt-note w"><b>지금 판은 메일을 보내지 않아요.</b> 법정 기한·정비·계약 만료 같은 알림은 앱을 열 때 맨 위 <b>오늘 알림</b> 띠로 하루 한 번 보여요.</div>';
  h += '<div class="nt-note">' + (r.push ? '<b>앱 알림</b>은 시설ERP 안드로이드 앱에서 폰 알림으로 떠요. 웹에서 쓰는 사람은 앱을 열 때 보이는 <b>앱 안 알림</b>이에요.' : '<b>앱 알림</b>은 지금 <b>앱 안 알림</b>이에요. 앱을 열 때 보여요. 폰 알림으로 받으려면 소유자가 설정에서 앱 알림을 연결해야 해요.') + '</div>';
  if (!r.nomail && r.skipped > 0) h += '<div class="nt-note w">오늘 메일 한도를 다 써서 ' + r.skipped + '건은 앱 알림으로만 보냈어요.</div>';
  if (r.admin) {
    if (r.nomail) h += '<div class="nt-sec">현장 알림 방법</div><div class="nt-s">메일 없이 앱 알림으로만 알려요.</div>'; else h += '<div class="nt-sec">현장 알림 방법</div><div class="nt-s">오늘 남은 메일 ' + (r.left >= 0 ? ntfN(r.left) + '명' : '확인 못 함') + ' · 비상 발령용으로 ' + r.reserve + '명 몫을 늘 남겨 둬요.</div>';
    if (!r.nomail) Object.keys(r.presets).forEach(function (k) { var p = r.presets[k]; h += '<button type="button" class="nt-p' + (NTF.sel === k ? ' on' : '') + '" role="radio" aria-checked="' + (NTF.sel === k) + '" onclick="ntfPick(\''+EJ(k)+'\')"><span class="nt-dot"></span><span><b>' + ntfE(p.name) + (k === 'em_mail' ? ' · 기본' : '') + '</b><div class="d">' + ntfE(p.desc) + '</div>' + (k !== 'custom' ? ntfEst(r, k) : '') + '</span></button>'; });
    if (NTF.sel === 'custom') h += ntfMatrix(r, NTF.cust, 'c');
    h += '<div class="nt-row"><label class="nt-sw"><input type="checkbox" id="nt-lock"' + (r.lock ? ' checked' : '') + '></label><label for="nt-lock">직원이 바꾸지 못하게 고정</label></div>';
  } else h += '<div class="nt-sec">현장 알림 방법</div><div class="nt-s">' + ntfE(r.nomail ? '앱 알림만 (메일 없음)' : r.presets[r.preset].name) + (r.lock ? ' · 책임자가 고정했어요' : '') + '</div>';
  h += '<div class="nt-sec">내 받는 방법</div>';
  if (r.lock) h += '<div class="nt-s">책임자가 고정해서 바꿀 수 없어요.</div>';
  else {
    h += '<div class="nt-s">' + (r.nomail ? '비상 발령은 끌 수 없어요.' : '메일은 현장에서 메일로 보내는 종류만 고를 수 있어요. 비상 발령은 끌 수 없어요.') + '</div>' + ntfMatrix(r, r.me.eff, 'u');
    var q = r.me.quiet || {}, o = function (v) { var s = ''; for (var i = 0; i < 24; i++) s += '<option value="' + i + '"' + (+v === i ? ' selected' : '') + '>' + i + '시</option>'; return s; };
    h += '<div class="nt-row"><label class="nt-sw"><input type="checkbox" id="nt-q"' + (q.on ? ' checked' : '') + '></label><label for="nt-q">조용한 시간 (비상 발령은 그래도 와요)</label></div><div class="nt-row"><select id="nt-qf" aria-label="시작">' + o(q.from == null ? 22 : q.from) + '</select><span>부터</span><select id="nt-qt" aria-label="끝">' + o(q.to == null ? 7 : q.to) + '</select><span>까지</span></div>';
  }
  h += '<div class="nt-ft">' + (!r.lock ? '<button type="button" class="' + (r.admin ? 'm' : 'b') + '" onclick="ntfSaveMe()">내 설정 저장</button>' : '') + (r.admin ? '<button type="button" class="b" onclick="ntfSaveSite()">현장 방법 저장</button>' : '') + '</div>';
  if (r.admin) h += '<div style="text-align:center;margin-top:12px"><button type="button" class="fx-link" onclick="capOpen()">용량과 계정 보기</button></div>';
  ntfSheet(h);
}
function ntfMatrix(r, m, pre) {
  var h = '<table class="nt-t"><thead><tr><th>종류</th><th class="c"' + (r.nomail ? ' style="display:none"' : '') + '>메일</th><th class="c">앱 알림</th></tr></thead><tbody>';
  r.kinds.forEach(function (x) {
    var v = m[x.k] || {}, lock = x.lock, siteMail = r.m[x.k] && r.m[x.k].mail, md = lock || !!r.nomail || (pre === 'u' && !siteMail);
    h += '<tr><td><div class="k">' + ntfE(x.name) + '</div><div class="d">' + ntfE(lock ? '꺼지지 않아요' : x.desc) + '</div></td>' +
      '<td class="c"' + (r.nomail ? ' style="display:none"' : '') + '><label class="nt-sw"><input type="checkbox" data-k="' + x.k + '" data-c="mail" data-p="' + pre + '"' + (v.mail ? ' checked' : '') + (md ? ' disabled' : '') + ' aria-label="' + ntfE(x.name) + ' 메일"></label></td>' +
      '<td class="c"><label class="nt-sw"><input type="checkbox" data-k="' + x.k + '" data-c="app" data-p="' + pre + '"' + (v.app ? ' checked' : '') + (lock ? ' disabled' : '') + ' aria-label="' + ntfE(x.name) + ' 앱 알림"></label></td></tr>';
  });
  return h + '</tbody></table>';
}
function ntfRead(pre) { var o = {}; document.querySelectorAll('input[data-p="' + pre + '"]').forEach(function (i) { var k = i.getAttribute('data-k'); o[k] = o[k] || {}; o[k][i.getAttribute('data-c')] = i.checked; }); return o; }
function ntfPick(k) { if (NTF.sel === 'custom') NTF.cust = Object.assign(NTF.cust, ntfRead('c')); NTF.sel = k; ntfDraw(); }
function ntfSaveSite() {
  var r = NTF.r, p = { preset: NTF.sel, lock: !!(document.getElementById('nt-lock') || {}).checked }; if (NTF.sel === 'custom') p.custom = ntfRead('c');
  var est = NTF.sel === 'custom' ? null : r.est[NTF.sel], go = function () { run('datNtfSet', p, function (x) { NTF.r = x; NTF.sel = x.preset; toast('현장 알림 방법을 저장했어요'); ntfDraw(); ntfTopic(); }); };
  if (!r.nomail && est != null && est > r.mailLimit - r.reserve) uiConfirm({ title: '메일 한도를 넘을 수 있어요', msg: '하루 메일 약 ' + ntfN(est) + '통(예상치)이라 한도 ' + ntfN(r.mailLimit) + '명을 넘을 수 있어요. 넘는 알림은 앱 알림으로만 가요. 그래도 저장할까요?', ok: '저장' }, go); else go();
}
function ntfSaveMe() {
  var m = ntfRead('u'), q = { on: !!(document.getElementById('nt-q') || {}).checked, from: (document.getElementById('nt-qf') || {}).value, to: (document.getElementById('nt-qt') || {}).value };
  run('datNtfMe', { m: m, quiet: q }, function (x) { NTF.r = x; toast('내 받는 방법을 저장했어요'); ntfDraw(); ntfTopic(); });
}


var CAP_TIERS = [   // 인원별 권장 계정 (sim_load.js 모의 결과로 정함 · 예상치)
  { n: 1, name: '혼자', acct: '내 구글 계정 그대로', note: '' },
  { n: 2, name: '맞교대 2인', acct: '내 구글 계정 그대로', note: '' },
  { n: 5, name: '부서 5인', acct: '단지 대표 계정 권장', note: '직원이 바뀌어도 자료·구독이 현장에 남아요' },
  { n: 10, name: '부서 10인', acct: '단지 대표 계정 권장', note: '' },
  { n: 20, name: '부서 20인', acct: '단지 대표 계정 권장', note: '' },
  { n: 50, name: '단지 50인', acct: '단지 대표 계정 · 메일을 많이 쓰면 워크스페이스', note: '비상 발령 메일 한 번이 하루 메일 한도의 절반쯤' },
  { n: 100, name: '단지 100인', acct: '단지 대표 계정 + 워크스페이스 필요', note: '비상 발령 메일 한 번이 일반 계정 하루 한도(100명)를 다 써요' }
];
var CAP_SIM = { 2: { conc: 1, prop: 1102, url: 12, mail: 1 }, 5: { conc: 2, prop: 1405, url: 120, mail: 4 }, 10: { conc: 3, prop: 1670, url: 60, mail: 9 }, 20: { conc: 4, prop: 2380, url: 120, mail: 19 }, 50: { conc: 5, prop: 4510, url: 300, mail: 49 }, 100: { conc: 8, prop: 8060, url: 600, mail: 99 } };
function capOpen() { ntfCss(); run('datCap', {}, function (c) { NTF.cap = c; capDraw(); }); }
function capPct(v, l) { return Math.round(v / l * 100) + '%'; }
function capDraw() {   // (v207) O76 새 구조(nomail)면 '오늘 메일' 줄 숨김
  var c = NTF.cap, s = c.storage || {}, pct = s.pct, h = '<div class="nt-h">용량과 계정</div><div class="nt-s">이 현장 구글 계정이 하루에 쓸 수 있는 양과 지금 쓰는 양이에요.</div>';
  h += '<div class="nt-sec">저장공간</div>' + (pct == null ? '<div class="nt-s">저장공간을 확인하지 못했어요.</div>' : '<div class="nt-bar' + (pct >= 80 ? ' w' : '') + '" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + Math.min(100, pct) + '%"></i></div><div class="nt-s">' + (s.used / 1073741824).toFixed(1) + 'GB / ' + (s.limit / 1073741824).toFixed(0) + 'GB · ' + pct + '% 사용' + (pct >= 80 ? ' · 80%를 넘었어요. 오래된 사진을 정리하거나 저장공간을 늘려 주세요' : '') + '</div>');
  if (!c.nomail) h += '<div class="nt-sec">오늘 메일</div><div class="nt-s">남은 메일 ' + (c.mailLeft >= 0 ? ntfN(c.mailLeft) + '명' : '확인 못 함') + ' / 하루 ' + ntfN(c.mailLimit) + '명 (' + (c.consumer ? '일반 구글 계정' : '워크스페이스') + ') · 비상 발령용으로 ' + c.reserve + '명 몫을 남겨 둬요.' + (c.skipped ? ' 오늘 ' + c.skipped + '건은 한도 때문에 앱 알림으로만 보냈어요.' : '') + '</div>';
  h += '<div class="nt-sec">인원별 용량 (모의 결과 · 예상치)</div><div class="nt-s">사람마다 하루 톡 6건, 일지 8줄, 민원 2건, 조회 30번, 화면 켜 둔 시간 3시간으로 셈했어요.</div><div class="nt-scroll"><table class="nt-t"><thead><tr><th>인원</th><th>최고 동시 실행</th><th>설정값 읽기·쓰기</th><th>앱 알림 보내기</th><th>비상 메일 1번</th><th>권장 계정</th></tr></thead><tbody>';
  CAP_TIERS.forEach(function (t) { var m = CAP_SIM[t.n]; h += '<tr><td class="k">' + ntfE(t.name) + '</td>' + (m ? '<td>' + m.conc + '개 (' + capPct(m.conc, 30) + ')</td><td>' + capPct(m.prop, 50000) + '</td><td>' + capPct(m.url, 20000) + '</td><td>' + m.mail + '명 (' + capPct(m.mail, 100) + ')</td>' : '<td>-</td><td>-</td><td>-</td><td>-</td>') + '<td>' + ntfE(t.acct) + (t.note ? '<div class="d">' + ntfE(t.note) + '</div>' : '') + '</td></tr>'; });
  h += '</tbody></table></div><div class="nt-s">퍼센트는 일반 구글 계정 하루 한도 대비예요. 앱 알림은 큰 현장에서 한 번에 보내는 방식(새 앱 버전)으로 셈했어요.</div>';
  h += '<div class="nt-sec">사진 저장 예상</div><div class="nt-row"><label for="cap-ph">한 사람 하루 사진</label><input type="number" id="cap-ph" value="5" min="0" max="200" style="width:88px" oninput="capPhoto()"><label for="cap-mb">장당 크기(MB)</label><input type="number" id="cap-mb" value="0.4" step="0.1" min="0.05" max="10" style="width:88px" oninput="capPhoto()"></div><div class="nt-s" id="cap-phr"></div>';
  h += '<div class="nt-sec">한도 표 (구글 공식 기준)</div><table class="nt-t"><thead><tr><th>항목</th><th>일반 계정</th><th>워크스페이스</th></tr></thead><tbody>' + c.limits.map(function (l) { return '<tr><td>' + ntfE(l.name) + '</td><td>' + ntfN(l.c) + ' ' + ntfE(l.unit) + '</td><td>' + ntfN(l.w) + ' ' + ntfE(l.unit) + '</td></tr>'; }).join('') + '</tbody></table>';
  h += '<div class="nt-sec">구글 계정을 올리면 달라지는 것</div><table class="nt-t"><thead><tr><th>항목</th><th>구글 원</th><th>워크스페이스</th></tr></thead><tbody>' +
    [['저장공간', '늘어나요', '늘어나요'], ['하루 메일 받는 사람', '그대로 100명', '1,500명'], ['자동 실행 시간', '그대로 하루 90분', '하루 6시간'], ['설정값 읽기·쓰기', '그대로', '10배'], ['외부 주소 부르기', '그대로', '5배'], ['동시에 도는 실행', '그대로 30개', '그대로 30개']].map(function (x) { return '<tr><td>' + x[0] + '</td><td>' + x[1] + '</td><td>' + x[2] + '</td></tr>'; }).join('') + '</tbody></table>';
  h += '<div class="nt-note">현장 대표 계정 하나만 올리면 돼요. 직원 계정은 그대로 둬도 돼요. 구글 원은 저장공간만 늘어나고, 메일·실행 한도는 워크스페이스에서만 늘어나요. 가격은 구글 안내에서 확인해 주세요: <a class="nt-a" href="https://one.google.com" target="_blank" rel="noopener">구글 원</a> · <a class="nt-a" href="https://workspace.google.com/pricing" target="_blank" rel="noopener">워크스페이스 요금</a></div>';
  h += '<div class="nt-note">한도 걱정 없이 쓰려면 <b>단지용(로컬 PC)</b>을 쓰면 돼요. 현장 PC에서 돌아서 구글 한도를 받지 않아요.</div>';
  ntfSheet(h); capPhoto();
}
function capPhoto() {
  var c = NTF.cap, el = document.getElementById('cap-phr'); if (!c || !el) return; var ph = +(document.getElementById('cap-ph') || {}).value || 0, mb = +(document.getElementById('cap-mb') || {}).value || 0, n = Math.max(1, c.n || 1);
  var gb = ph * mb * n * 365 / 1024, s = c.storage || {}, free = s.limit ? Math.max(0, (s.limit - s.used) / 1073741824) : null;
  el.textContent = '예상치: ' + n + '명 기준 1년에 약 ' + gb.toFixed(1) + 'GB' + (free != null ? ' · 남은 공간 약 ' + free.toFixed(1) + 'GB' + (gb > free ? ' · 1년 안에 찰 수 있어요' : '') : '');
}

;__lzDone("ntf");