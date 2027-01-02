
var CARD = null, CARDV = { tab: '사람', q: '' };
function cardRun(a, p, cb) { (typeof ajRun === 'function' ? ajRun : run)(a, p, cb); }
function cardCss() {
  if (document.getElementById('card-css')) return;
  var s = document.createElement('style'); s.id = 'card-css';
  s.textContent = '.cd-h{font-size:17px;font-weight:700;color:var(--tx)}.cd-s{font-size:12.5px;color:var(--mu,#6B7280);margin:2px 0 12px}' +
    '.cd-up{display:flex;gap:8px}.cd-up button{flex:1;min-height:52px!important;border-radius:16px!important;font-weight:700!important;display:flex;align-items:center;justify-content:center;gap:8px}' +
    '.cd-up .cd-b2{background:var(--card)!important;color:#0F766E!important;border:1.5px solid #0F766E!important;box-shadow:none!important}' +
    '.cd-q{margin:12px 0 0;width:100%;box-sizing:border-box}' +
    '.cd-seg{display:flex;background:var(--bg);border:1px solid var(--ln);border-radius:12px;padding:3px;margin:12px 0 4px}' +
    '.cd-seg button{flex:1;min-height:36px!important;border:0!important;background:transparent!important;color:var(--mu,#6B7280)!important;font-weight:700!important;border-radius:9px!important;box-shadow:none!important}' +
    '.cd-seg button.on{background:var(--card)!important;color:var(--tx)!important;box-shadow:0 1px 3px rgba(15,23,42,.12)!important}' +
    '.cd-g{font-size:12.5px;font-weight:700;color:var(--mu,#6B7280);margin:16px 2px 6px;display:flex;justify-content:space-between}' +
    '.cd-r{display:flex;align-items:center;gap:12px;padding:11px 12px;border:1px solid var(--ln);border-radius:16px;background:var(--card);margin-bottom:6px;cursor:pointer}' +
    '.cd-av{flex:0 0 40px;height:40px;border-radius:50%;background:rgba(15,118,110,.12);color:#0F766E;font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:center}' +
    '.cd-n{flex:1;min-width:0}.cd-n b{font-size:15px;color:var(--tx)}.cd-n b small{font-weight:500;color:var(--mu,#6B7280);font-size:12.5px;margin-left:4px}.cd-n div{font-size:12.5px;color:var(--mu,#6B7280);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.cd-call{flex:0 0 38px;height:38px;border-radius:50%;border:1px solid var(--ln);display:flex;align-items:center;justify-content:center;color:#0F766E;text-decoration:none!important}' +
    '.cd-day{font-size:12.5px;font-weight:700;color:var(--tx);margin:18px 2px 8px;padding-bottom:6px;border-bottom:1px solid var(--ln)}' +
    '.cd-v{display:flex;gap:10px;margin:0 2px 10px}.cd-v i{flex:0 0 8px;height:8px;border-radius:50%;background:#0F766E;margin-top:6px}.cd-v i.n{background:#D97706}.cd-v div{font-size:14px;color:var(--tx);line-height:1.45}.cd-v small{display:block;color:var(--mu,#6B7280);font-size:12.5px}' +
    '.cd-e{text-align:center;padding:28px 10px;color:var(--mu,#6B7280);font-size:14px;line-height:1.6}.cd-e b{display:block;color:var(--tx);font-size:15px;margin-bottom:4px}' +
    '.cd-f label{display:block;font-size:12.5px;color:var(--mu,#6B7280);margin:10px 2px 4px}.cd-f input,.cd-f select,.cd-f textarea{width:100%;box-sizing:border-box}' +
    '.cd-act{display:flex;gap:8px;margin-top:14px}.cd-act a,.cd-act button{flex:1;min-height:44px!important;border-radius:12px!important;display:flex;align-items:center;justify-content:center;font-weight:700;text-decoration:none!important;border:1px solid var(--ln);color:var(--tx);background:var(--card)}';
  document.head.appendChild(s);
}
function cardIc(d, z) { return '<svg width="' + (z || 18) + '" height="' + (z || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; }
var CARD_IC = { cam: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', img: 'M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21', tel: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z' };
function cardOpen() { cardCss(); cardRun('datCards', {}, function (r) { CARD = r; cardDraw(); }); }
function cardSheet(h) { (typeof phSheet === 'function' ? phSheet : mOpen)(h); }
function cardDraw() {
  var r = CARD || { cards: [], visits: [] }, q = CARDV.q, h = '';
  h += '<div class="cd-h">명함첩</div><div class="cd-s">작업자·업체·관청 사람이 오면 명함 사진만 찍으세요. 이름·회사·연락처·분야가 정리되고 방문 날짜가 남아요.</div>';
  h += '<div class="cd-up"><button onclick="cardPick(1)">' + cardIc(CARD_IC.cam, 20) + '명함 찍기</button><button class="cd-b2" onclick="cardPick(0)">' + cardIc(CARD_IC.img, 20) + '사진에서 여러 장</button></div>';
  h += '<input type="file" id="cd-cam" accept="image/*" capture="environment" style="display:none" onchange="cardFiles(this)"><input type="file" id="cd-pick" accept="image/*" multiple style="display:none" onchange="cardFiles(this)">';
  if (r.cards.length) h += '<input class="cd-q" id="cd-q" placeholder="이름·회사·분야·번호로 찾기" value="' + E(q) + '" oninput="CARDV.q=this.value;cardList()">';
  h += '<div class="cd-seg"><button class="' + (CARDV.tab === '사람' ? 'on' : '') + '" onclick="CARDV.tab=\'사람\';cardDraw()">사람별 ' + r.cards.length + '</button><button class="' + (CARDV.tab === '날짜' ? 'on' : '') + '" onclick="CARDV.tab=\'날짜\';cardDraw()">날짜별 다이어리</button></div>';
  h += '<div id="cd-list"></div>';
  cardSheet(h); cardList();
}
function cardMatch(c, q) { return !q || [c.name, c.company, c.title, c.kind, c.mobile, c.tel, c.memo].join(' ').toLowerCase().indexOf(q.toLowerCase()) >= 0; }
function cardList() {
  var el = document.getElementById('cd-list'); if (!el) return;
  var r = CARD || { cards: [], visits: [] }, q = CARDV.q.trim(), h = '';
  if (!r.cards.length) { el.innerHTML = (typeof ui3Empty === 'function' ? ui3Empty('card', '아직 명함이 없어요', '점검 업체·작업자·관공서 담당자 명함을 찍어 두면 다음에 이름만 쳐도 바로 찾을 수 있어요') : '<div class="empty">아직 명함이 없어요</div>'); return; }
  if (CARDV.tab === '사람') {
    var L = r.cards.filter(function (c) { return cardMatch(c, q); }), G = {};
    L.forEach(function (c) { (G[c.kind] = G[c.kind] || []).push(c); });
    var order = (r.kinds || []).filter(function (k) { return G[k]; }).concat(Object.keys(G).filter(function (k) { return (r.kinds || []).indexOf(k) < 0; }));
    order.forEach(function (k) {
      h += '<div class="cd-g"><span>' + E(k) + '</span><span>' + G[k].length + '</span></div>';
      h += G[k].map(function (c) {
        var ph = c.mobile || c.tel;
        return '<div class="cd-r" onclick="cardShow(' + c.row + ')"><div class="cd-av">' + E((c.name || c.company || '?').charAt(0)) + '</div><div class="cd-n"><b>' + E(c.name || '(이름 없음)') + (c.title ? '<small>' + E(c.title) + '</small>' : '') + '</b><div>' + E([c.company, c.last ? '최근 ' + c.last : ''].filter(Boolean).join(' · ')) + '</div></div>' +
          (ph ? '<a class="cd-call" href="tel:' + E(String(ph).replace(/[^\d+]/g, '')) + '" onclick="event.stopPropagation()" aria-label="전화">' + cardIc(CARD_IC.tel) + '</a>' : '') + '</div>';
      }).join('');
    });
    if (!L.length) h = (typeof ui3Empty === 'function' ? ui3Empty('search', '찾는 명함이 없어요', '이름·회사·분야로 다시 찾아 보세요') : '<div class="empty">찾는 명함이 없어요</div>');
  } else {
    var V = (r.visits || []).filter(function (v) { return !q || [v.name, v.company, v.note].join(' ').indexOf(q) >= 0; }), D = {}, days = [];
    V.forEach(function (v) { var d = String(v.at).slice(0, 10); if (!D[d]) { D[d] = []; days.push(d); } D[d].push(v); });
    var W = ['일', '월', '화', '수', '목', '금', '토'];
    days.forEach(function (d) {
      var dt = new Date(d + 'T00:00:00'); h += '<div class="cd-day">' + d.slice(5).replace('-', '월 ') + '일 (' + W[dt.getDay()] + ')</div>';
      h += D[d].map(function (v) { var nw = /명함 등록/.test(v.note); return '<div class="cd-v"><i class="' + (nw ? 'n' : '') + '"></i><div>' + E([v.company, v.name].filter(Boolean).join(' ')) + ' — ' + E(v.note) + '<small>' + E(String(v.at).slice(11, 16)) + (v.by ? ' · ' + E(v.by) : '') + '</small></div></div>'; }).join('');
    });
    if (!days.length) h = (typeof ui3Empty === 'function' ? ui3Empty('cal', '방문 기록이 없어요', '명함을 찍거나 방문을 기록하면 날짜별로 모여요') : '<div class="empty">방문 기록이 없어요</div>');
  }
  el.innerHTML = h;
}
function cardPick(cam) { var i = document.getElementById(cam ? 'cd-cam' : 'cd-pick'); if (i) i.click(); }
function cardShrink(file, cb) {
  var rd = new FileReader(); rd.onload = function () { var im = new Image(); im.onload = function () { var m = 1600, w = im.width, h = im.height, k = Math.min(1, m / Math.max(w, h)); var cv = document.createElement('canvas'); cv.width = Math.round(w * k); cv.height = Math.round(h * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); cb(cv.toDataURL('image/jpeg', 0.85).split(',')[1]); }; im.onerror = function () { cb(String(rd.result).split(',')[1]); }; im.src = rd.result; }; rd.readAsDataURL(file);
}
function cardFiles(inp) {
  var fs = [].slice.call(inp.files || []); inp.value = ''; if (!fs.length) return;
  var n = 0, last = null; toast('명함 읽는 중… (' + fs.length + '장)', 8000);
  var next = function () {
    if (n >= fs.length) { if (fs.length === 1 && last) cardShow(last.row, last); else { cardDraw(); toast('명함 ' + fs.length + '장 정리했어요'); } return; }
    cardShrink(fs[n++], function (b64) { cardRun('datCard', { b64: b64 }, function (r) { CARD = r; last = r.last; next(); }); });
  };
  next();
}
function cardShow(row, last) {
  var c = ((CARD || {}).cards || []).filter(function (x) { return x.row === row; })[0]; if (!c) return;
  var K = (CARD.kinds || []), f = function (k, lab, ty) { return '<label>' + lab + '</label><input id="cdf-' + k + '" type="' + (ty || 'text') + '" value="' + E(c[k] || '') + '">'; };
  var vs = (CARD.visits || []).filter(function (v) { return v.name === c.name && v.company === c.company; }).slice(0, 8);
  var h = '';
  if (last) h += '<div style="font-size:12.5px;color:' + (last.name || last.company || last.mobile ? '#0F766E' : '#B45309') + ';font-weight:700;margin-bottom:6px">' + (!(last.name || last.company || last.mobile) ? '글자를 못 읽었어요 — 사진은 저장됐으니 칸만 채워 주세요 (밝은 곳에서 명함을 꽉 차게 찍으면 잘 읽혀요)' : (last.dup ? '이미 있던 명함이라 새 정보로 갱신했어요' : '명함을 읽었어요') + (last.how ? ' · ' + E(last.how) : '') + ' — 틀린 칸만 고쳐 주세요') + '</div>';
  h += '<div style="display:flex;gap:12px;align-items:center"><div class="cd-av" style="flex-basis:52px;height:52px;font-size:17px">' + E((c.name || c.company || '?').charAt(0)) + '</div><div><div class="cd-h" style="font-size:17px">' + E(c.name || '(이름 없음)') + '</div><div class="cd-s" style="margin:0">' + E([c.company, c.title].filter(Boolean).join(' · ')) + '</div></div></div>';
  var ph = c.mobile || c.tel;
  h += '<div class="cd-act">' + (ph ? '<a href="tel:' + E(String(ph).replace(/[^\d+]/g, '')) + '">' + cardIc(CARD_IC.tel) + '&nbsp;전화</a><a href="sms:' + E(String(c.mobile || ph).replace(/[^\d+]/g, '')) + '">문자</a>' : '') + '<button onclick="cardVisit(' + row + ')">방문 기록</button></div>';
  h += '<div class="cd-f">' + f('name', '이름') + f('company', '회사') + f('title', '직함') + '<label>분야</label><select id="cdf-kind">' + K.map(function (k) { return '<option' + (k === c.kind ? ' selected' : '') + '>' + E(k) + '</option>'; }).join('') + '</select>' + f('mobile', '휴대폰', 'tel') + f('tel', '사무실 전화', 'tel') + f('email', '이메일', 'email') + f('addr', '주소') + '<label>메모 (취급 품목·계약·특이사항)</label><textarea id="cdf-memo" rows="2">' + E(c.memo || '') + '</textarea></div>';
  h += '<button style="width:100%;margin-top:12px;min-height:48px" onclick="cardSave(' + row + ')">저장</button>';
  if (vs.length) h += '<div class="cd-g" style="margin-top:18px"><span>방문 기록</span><span>' + vs.length + '</span></div>' + vs.map(function (v) { return '<div class="cd-v"><i></i><div>' + E(v.note) + '<small>' + E(String(v.at).slice(0, 16)) + (v.by ? ' · ' + E(v.by) : '') + '</small></div></div>'; }).join('');
  h += '<div style="display:flex;justify-content:space-between;margin-top:14px">' + (c.photo ? '<a href="' + E(c.photo) + '" target="_blank" style="font-size:12.5px">명함 사진 보기</a>' : '<span></span>') + '<button class="r sm" onclick="cardDel(' + row + ')">삭제</button></div>';
  h += '<button class="m" style="width:100%;margin-top:10px" onclick="cardDraw()">‹ 명함첩으로</button>';
  cardSheet(h);
}
function cardSave(row) { var f = {}; ['name', 'company', 'title', 'kind', 'mobile', 'tel', 'email', 'addr', 'memo'].forEach(function (k) { var e = document.getElementById('cdf-' + k); if (e) f[k] = e.value; }); cardRun('datCardSave', { row: row, at: cardAt(row), f: f }, function (r) { CARD = r; toast('저장했어요'); cardDraw(); }); }
function cardVisit(row) { uiForm({ title: '방문 기록', help: '이 업체가 언제 무슨 일로 왔는지 남겨요.', ok: '기록', fields: [{ k: 'n', label: '무슨 일로 왔나요', placeholder: '예: 소방 작동점검, 3층 누수 확인' }] }, function (v) { cardRun('datCardVisit', { row: row, at: cardAt(row), note: v.n }, function (r) { CARD = r; toast('방문 기록을 남겼어요'); cardShow(row); }); }); }
function cardDel(row) { uiConfirm({ title: '명함을 삭제할까요?', help: '방문 기록은 남아요.', ok: '삭제', danger: true }, function () { cardDel2(row); }); }
function cardAt(row) { var c = ((CARD || {}).cards || []).filter(function (x) { return x.row === row; })[0]; return c ? String(c.at || '') : ''; }
function cardDel2(row) { cardRun('datCardDel', { row: row, at: cardAt(row) }, function (r) { CARD = r; cardDraw(); }); }

;__lzDone("card");