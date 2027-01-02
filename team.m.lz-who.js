
function whoCss() {
  if (document.getElementById('who-css')) return;
  var s = document.createElement('style'); s.id = 'who-css';
  s.textContent = '.w-k{font-size:12.5px;font-weight:700;color:#0F766E}.w-h{font-size:21px;font-weight:700;line-height:1.3;color:var(--tx);margin:4px 0 6px}.w-s{font-size:14px;color:var(--mu,#6B7280);line-height:1.5;margin-bottom:12px}' +
    '.w-c{border:1px solid var(--ln);border-radius:16px;padding:16px;background:var(--card);margin-bottom:10px}' +
    '.w-top{display:flex;gap:12px;align-items:center}.w-ic{flex:0 0 42px;height:42px;border-radius:12px;background:rgba(15,118,110,.1);color:#0F766E;display:flex;align-items:center;justify-content:center}' +
    '.w-top b{font-size:15px;color:var(--tx);display:block}.w-top span{font-size:12.5px;color:var(--mu,#6B7280)}' +
    '.w-pain{margin-top:12px;font-size:12.5px;color:#B45309;background:rgba(180,83,9,.07);border-radius:12px;padding:8px 10px;line-height:1.45}' +
    '.w-sol{margin-top:8px;font-size:14px;color:var(--tx);line-height:1.55}' +
    '.w-go{margin-top:12px;width:100%;min-height:44px!important;border-radius:12px!important;background:var(--card)!important;color:#0F766E!important;border:1.5px solid #0F766E!important;font-weight:700!important;box-shadow:none!important}' +
    '.w-c.hi{border-color:#0F766E;box-shadow:0 0 0 3px rgba(15,118,110,.08)}.w-c.hi .w-go{background:#0F766E!important;color:#fff!important}' +
    '.b-h{display:flex;justify-content:space-between;align-items:flex-end}.b-h b{font-size:21px;color:var(--tx)}' +
    '.b-meta{font-size:12.5px;color:var(--mu,#6B7280);margin:2px 0 12px}' +
    '.b-sec{border:1px solid var(--ln);border-radius:16px;padding:14px;background:var(--card);margin-bottom:10px}.b-sec > b{display:flex;justify-content:space-between;align-items:center;font-size:15px;color:var(--tx);margin-bottom:8px}.b-sec > b span{font-size:12.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--bg);color:var(--mu,#6B7280)}' +
    '.b-sec > b span.r{background:rgba(185,28,28,.08);color:#B91C1C}.b-sec > b span.y{background:rgba(180,83,9,.1);color:#B45309}.b-sec > b span.g{background:rgba(22,163,74,.1);color:#15803D}' +
    '.b-li{display:flex;gap:10px;padding:7px 0;border-top:1px solid var(--ln);font-size:14px;color:var(--tx);line-height:1.45}.b-li:first-of-type{border-top:0}.b-li small{flex:0 0 auto;color:var(--mu,#6B7280);font-size:12.5px;min-width:42px}' +
    '.b-chips{display:flex;flex-wrap:wrap;gap:6px}.b-chip{padding:5px 10px;border-radius:999px;border:1px solid var(--ln);font-size:12.5px;color:var(--tx);background:var(--bg)}.b-chip em{font-style:normal;color:#0F766E;font-weight:700;margin-left:4px}' +
    '.b-dd{flex:0 0 auto;font-size:12.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(15,118,110,.1);color:#0F766E}.b-dd.late{background:rgba(185,28,28,.1);color:#B91C1C}.b-dd.soon{background:rgba(180,83,9,.1);color:#B45309}' +
    '.b-bar{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--tx);margin:5px 0}.b-bar span{flex:0 0 76px}.b-bar i{display:block;height:8px;border-radius:4px;background:#0F766E;opacity:.75}.b-bar em{font-style:normal;font-size:12.5px;color:var(--mu,#6B7280)}' +
    '.b-none{font-size:12.5px;color:var(--mu,#6B7280)}';
  document.head.appendChild(s);
}
function wIc(d) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; }
function wSheet(h) { (typeof phSheet === 'function' ? phSheet : mOpen)(h); }
var WHO = [
  ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z', '새 현장에 처음 출근한 사람', '전임자 퇴사 · 인수인계가 짧았을 때', '전임자 기록이 어디 있는지, 뭐가 밀렸는지 모르겠어요', '쌓인 업무일지·대화·민원을 읽어서 밀린 일, 민원 잦은 세대, 자주 손본 설비, 다가오는 법정 기한을 한 장으로 보여 줘요.', '빠른 현장 파악 해 보기', 'briefOpen()'],
  ['M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 13l2 2 4-4', '서류 정리가 귀찮은 시설주임', '점검표·검침·도면이 여기저기 흩어져 있을 때', 'PC·카톡·드라이브에 흩어진 서류를 찾느라 시간이 다 가요', '폴더 주소만 넣으면 종류별로 나눠 한 화면에 모으고, 빠진 법정 서류와 다가오는 기한만 남겨 줘요.', '쌓인 서류 정리하기', 'DATK=\'자동\';datOpen()'],
  ['M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6', '혼자 다 하는 소형 현장 소장', '상가 · 오피스텔 · 지식산업센터 · 창고', '민원·점검·업체·서류를 혼자 챙기다 보면 꼭 하나씩 놓쳐요', '민원 접수부터 법정 기한, 업체 연락처, 업무일지까지 앱 하나로. 놓치기 전에 먼저 알려 줘요.', '시작하기 안내 보기', 'try{tab(\'home\')}catch(e){}'],
  ['M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8', '교대 근무하는 시설팀', '격일 · 3교대 · 당직이 도는 현장', '인수인계가 말로만 오가서 자꾸 빠져요', '대화방에 올린 글·사진이 그날 업무일지로 들어가고, 근무표·휴가·특근 결재도 폰으로 끝나요.', '직원 초대하기', 'tab(\'mem\')'],
  ['M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 17c.7-1.8 2.2-2.6 4-2.6s3.3.8 4 2.6M15 10h4M15 14h3', '업체·작업자가 자주 드나드는 현장', '점검 업체 · 공사 · 관청 방문', '그때 왔던 업체 번호를 다시 찾느라 헤매요', '명함만 찍으면 연락처가 분야별로 정리되고, 누가 언제 왜 왔는지 다이어리처럼 남아요.', '명함 찍어 보기', 'cardOpen()'],
  ['M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7M14 21h7v-7M3 3h7v7', '팀 단위 이상 (부서·기업)', '누가 그만둬도 업무가 끊기면 안 되는 곳', '담당자가 그만두면 인수인계가 며칠 만에 끝나고, 꼭 뭔가 빠져요', '기록·서류·업체 연락처·밀린 일이 사람이 아니라 그 자리에 남아요. 후임자는 빠른 현장 파악과 인수인계서 한 번으로 바로 이어받아요.', '인수인계 준비 보기', 'briefOpen()'],
  ['M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16', '시설 일이 아니어도 — 본사·사무팀', '본사 직원 몇 명 · 다른 업종 팀', '팀끼리 쓸 업무 앱이 필요한데 시설 기능은 필요 없어요', '현장 유형을 일반 회사·팀으로 고르면 대화·업무 보고·일정·결재·명함·자료함만 남아요. 버튼 이름도 우리 회사 말로 바꿀 수 있어요.', '우리 팀에 맞게 바꾸기', 'tab(\'set\')'],
  ['M3 3v18h18M7 14l4-4 4 4 5-5', '여러 현장을 보는 관리회사', '본사 · 지점 · 관리 담당', '현장마다 보고 방식이 달라 모아 보기 힘들어요', '현장 보고·결재·지시를 한 곳에서. 기업 구독이면 본사가 현장 기록을 바로 받아 봐요.', '구독 안내 보기', 'payOpen()']];
function whoOpen(hi) {
  whoCss();
  var h = '<div class="w-k">시설ERP</div><div class="w-h">이런 분들이<br>쓰면 좋아요</div><div class="w-s">내 상황에 맞는 걸 눌러 바로 써 보세요. 아래 기능은 전부 무료예요.</div>';
  h += WHO.map(function (w, i) { return '<div class="w-c' + (i === (hi || 0) ? ' hi' : '') + '"><div class="w-top"><div class="w-ic">' + wIc(w[0]) + '</div><div><b>' + w[1] + '</b><span>' + w[2] + '</span></div></div><div class="w-pain">“' + w[3] + '”</div><div class="w-sol">' + w[4] + '</div><button class="w-go" onclick="try{phClose()}catch(e){}try{mClose()}catch(e){}' + w[6] + '">' + w[5] + '</button></div>'; }).join('');
  h += '<div class="mt" style="text-align:center;margin:6px 0 4px">내 업무 정보는 내 구글 계정에만 저장돼요 · 그 계정의 구글 드라이브 용량을 써요</div>';
  try { localStorage.setItem('who_seen', '1'); } catch (e) {}
  wSheet(h);
}
function briefOpen() { whoCss(); wSheet('<div class="b-h"><b>빠른 현장 파악</b></div><div>불러오는 중…</div>'); (typeof ajRun==='function'?ajRun:run)('datBrief', {}, briefDraw); }
function briefDraw(r) {
  var dd = function (n) { return n < 0 ? '<span class="b-dd late">' + (-n) + '일 지남</span>' : n <= 14 ? '<span class="b-dd soon">D-' + n + '</span>' : '<span class="b-dd">D-' + n + '</span>'; };
  var md = function (d) { return String(d || '').slice(5).replace('-', '/'); };
  var h = '<div class="b-h"><b>빠른 현장 파악</b></div><div class="b-meta">' + E(r.site || '') + (r.total ? ' · 기록 ' + r.total.toLocaleString() + '건 · ' + E(r.first) + ' ~ ' + E(r.last) : '') + '</div>';
  if (!r.total && !(r.legal || []).length) {
    h += '<div class="b-sec"><b>아직 읽을 기록이 없어요</b><div class="w-sol" style="margin:0">기록이 쌓일수록 정확해져요. 이렇게 넣을 수 있어요.</div>' +
      '<div class="b-li"><small>1</small>대화방에 한 일을 글·사진으로 올리기 — 자동으로 일지가 돼요</div><div class="b-li"><small>2</small>자료 올리기에서 지난 카톡 대화 파일 넣기</div><div class="b-li"><small>3</small>회사 PC 업무일지 엑셀 연결하기 (설정 → PC 연결)</div>' +
      '<button class="w-go" onclick="try{phClose()}catch(e){}DATK=\'카톡 대화\';datOpen()">지난 기록 넣으러 가기</button></div>';
  }
  var O = r.open || [];
  h += '<div class="b-sec"><b>지금 밀린 일 <span class="' + (O.length ? 'y' : 'g') + '">' + O.length + '건</span></b>' + (O.length ? O.map(function (x) { return '<div class="b-li"><small>' + md(x.d) + '</small><div>' + E(x.t) + '</div></div>'; }).join('') : '<div class="b-none">밀린 일이 없어요</div>') + (r.cwOpen ? '<div class="b-none" style="margin-top:6px">안 끝난 민원 ' + r.cwOpen + '건 포함</div>' : '') + '</div>';
  var L = r.legal || [];
  h += '<div class="b-sec"><b>다가오는 법정 기한 <span class="' + (L.some(function (x) { return x.left < 0; }) ? 'r' : L.length ? 'y' : '') + '">' + L.length + '건</span></b>' + (L.length ? L.map(function (x) { return '<div class="b-li" style="align-items:center"><div style="flex:1">' + E(x.t) + '<div class="b-none">' + E(x.due) + '</div></div>' + dd(x.left) + '</div>'; }).join('') : '<div class="b-none">등록된 법정 기한이 없어요 — 필수 서류에서 켜면 잡혀요</div>') + '</div>';
  if (r.req) h += '<div class="b-sec"><b>필수 서류 <span class="' + ((r.req.late || []).length ? 'r' : r.req.need ? 'y' : 'g') + '">' + r.req.done + ' / ' + r.req.total + '</span></b>' + ((r.req.late || []).length ? '<div class="b-none" style="color:#B91C1C">기한 지남: ' + r.req.late.map(E).join(' · ') + '</div>' : '') + (r.req.need ? '<div class="b-none">아직 한 번도 안 한 서류 ' + r.req.need + '개</div>' : '') + '<button class="w-go" onclick="try{phClose()}catch(e){}reqOpen()">필수 서류 보기</button></div>';
  var H = r.hot || [];
  h += '<div class="b-sec"><b>자주 손본 세대 <span>최근 1년</span></b>' + (H.length ? '<div class="b-chips">' + H.map(function (x) { return '<span class="b-chip">' + E(x.k) + '호<em>' + x.n + '번</em></span>'; }).join('') + '</div>' : '<div class="b-none">아직 반복되는 세대가 없어요</div>') + '</div>';
  var K = r.kinds || [], mx = K.length ? K[0].n : 1, F = r.often || [];
  if (K.length || F.length) h += '<div class="b-sec"><b>이 현장에서 자주 하는 일</b>' + K.map(function (x) { return '<div class="b-bar"><span>' + E(x.k) + '</span><i style="width:' + Math.max(6, Math.round(x.n / mx * 150)) + 'px"></i><em>' + x.n + '</em></div>'; }).join('') + (F.length ? '<div class="b-chips" style="margin-top:8px">' + F.map(function (x) { return '<span class="b-chip">' + E(x.k) + '<em>' + x.n + '</em></span>'; }).join('') + '</div>' : '') + '</div>';
  var R = r.recent || [];
  if (R.length) h += '<div class="b-sec"><b>최근 2주 <span>' + R.length + '건</span></b>' + R.map(function (x) { return '<div class="b-li"><small>' + md(x.d) + '</small><div>' + E(x.t) + '</div></div>'; }).join('') + '</div>';
  var V = r.vendors || [];
  h += '<div class="b-sec"><b>업체 연락처 <span>' + V.reduce(function (a, x) { return a + x.n; }, 0) + '명</span></b>' + (V.length ? '<div class="b-chips">' + V.map(function (x) { return '<span class="b-chip">' + E(x.k) + '<em>' + x.n + '</em></span>'; }).join('') + '</div>' : '<div class="b-none">명함을 찍어 두면 여기 분야별로 모여요</div>') + '<button class="w-go" onclick="try{phClose()}catch(e){}cardOpen()">명함첩 열기</button></div>';
  var lk = r.paid === false ? ' · 구독' : '';
  var bt = typeof betaOn === 'function' && betaOn();
  h += '<div class="b-sec"><b>문서로 남기기' + (bt ? betaTag() : r.paid === false ? ' <span class="y">구독</span>' : '') + '</b><div class="b-none" style="margin-bottom:8px">' + (bt ? '베타 기간에는 문서로 뽑기도 무료예요. 정식 출시 후에는 구독 기능으로 바뀌어요.' : '보기는 무료, 문서로 뽑아 보관·인계하는 건 구독 기능이에요.') + '</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="w-go" style="margin:0" onclick="briefDoc(false)">PDF로 뽑기' + lk + '</button><button class="w-go" style="margin:0" onclick="briefDoc(true)">인수인계 문서' + lk + '</button></div></div>';
  h += '<div class="mt" style="text-align:center;margin:4px 0">이 리포트는 내 구글 드라이브의 기록만 읽어서 만들어요</div>';
  wSheet(h);
}
function briefDoc(ho) { if (cdDocOn()) { cdDocGo('brief', { handover: ho ? 1 : 0 }, null, ho ? '인수인계 문서 만드는 중…' : '현장 파악 리포트 만드는 중…'); return; } toast(ho ? '인수인계 문서 만드는 중…' : 'PDF 만드는 중…', 30000); (typeof ajRun === 'function' ? ajRun : run)('datBriefDoc', { handover: ho ? 1 : 0 }, function (d) { toast('열어요'); window.open(d.pdf, '_blank'); }); }

;__lzDone("who");