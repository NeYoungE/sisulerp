


(function (root) {
  var ITEMS = [
    { no: 1, sec: '소화기구 및 자동소화장치', groups: [
      { g: '소화기(간이소화용구 포함)', it: [
        '거주자 등이 손쉽게 사용할 수 있는 장소에 설치되어 있는지 여부',
        '구획된 거실(바닥면적 33㎡ 이상)마다 소화기 설치 여부',
        '소화기 표지 설치 여부',
        '소화기의 변형‧손상 또는 부식이 있는지 여부',
        '지시압력계(녹색범위)의 적정 여부',
        '수동식 분말소화기 내용연수(10년) 적정 여부' ] },
      { g: '자동확산소화기', it: [
        '견고하게 고정되어 있는지 여부',
        '소화기의 변형‧손상 또는 부식이 있는지 여부',
        '지시압력계(녹색범위)의 적정 여부' ] },
      { g: '자동소화장치', it: [
        '수신부가 설치된 경우 수신부 정상(예비전원, 음향장치 등) 여부',
        '본체용기, 방출구, 분사헤드 등의 변형‧손상 또는 부식이 있는지 여부',
        '소화약제의 지시압력 적정 및 외관의 이상 여부',
        '감지부(또는 화재감지기) 및 차단장치 설치 상태 적정 여부' ] } ] },
    { no: 2, sec: '옥내외 소화전설비', groups: [
      { g: '수원', it: [
        '주된수원의 유효수량 적정 여부(겸용설비 포함)',
        '보조수원(옥상)의 유효수량 적정 여부',
        '수조 표시 설치상태 적정 여부' ] },
      { g: '가압송수장치', it: [
        '펌프 흡입측 연성계·진공계 및 토출측 압력계 등 부속장치의 변형·손상 유무' ] },
      { g: '송수구', it: [
        '송수구 설치장소 적정 여부(소방차가 쉽게 접근할 수 있는 장소)' ] },
      { g: '배관', it: [
        '급수배관 개폐밸브 설치(개폐표시형, 흡입측 버터플라이 제외) 적정 여부' ] },
      { g: '함 및 방수구 등', it: [
        '함 개방 용이성 및 장애물 설치 여부 등 사용 편의성 적정 여부',
        '위치표시등 적정 설치 및 정상 점등 여부',
        '소화전 표시 및 사용요령(외국어 병기) 기재 표지판 설치상태 적정 여부',
        '함 내 소방호스 및 관창 비치 적정 여부' ] },
      { g: '제어반', it: [
        '펌프별 자동·수동 전환스위치 위치 적정 여부' ] } ] },
    { no: 3, sec: '(간이)스프링클러설비, 물분무소화설비, 미분무소화설비, 포소화설비', groups: [
      { g: '수원', it: [
        '주된수원의 유효수량 적정 여부(겸용설비 포함)',
        '보조수원(옥상)의 유효수량 적정 여부',
        '수조 표시 설치상태 적정 여부' ] },
      { g: '저장탱크(포소화설비)', it: [
        '포소화약제 저장량의 적정 여부' ] },
      { g: '가압송수장치', it: [

        '펌프 흡입측 연성계·진공계 및 토출측 압력계 등 부송장치의 변형·손상 유무' ] },
      { g: '유수검지장치', it: [
        '유수검지장치실 설치 적정(실내 또는 구획, 출입문 크기, 표지) 여부' ] },
      { g: '배관', it: [
        '급수배관 개폐밸브 설치(개폐표시형, 흡입측 버터플라이 제외) 적정 여부',
        '준비작동식 유수검지장치 및 일제개방밸브 2차측 배관 부대설비 설치 적정',
        '유수검지장치 시험장치 설치 적정(설치위치, 배관구경, 개폐밸브 및 개방형 헤드, 물받이통 및 배수관) 여부',
        '다른 설비의 배관과의 구분 상태 적정 여부' ] },
      { g: '기동장치', it: [
        '수동조작함(설치높이, 표시등) 설치 적정 여부' ] },
      { g: '제어밸브 등(물분무소화설비)', it: [
        '제어밸브 설치 위치 적정 및 표지 설치 여부' ] },
      { g: '배수설비(물분무소화설비가 설치된 차고·주차장)', it: [
        '배수설비(배수구, 기름분리장치 등) 설치 적정 여부' ] },
      { g: '헤드', it: [
        '헤드의 변형·손상 유무 및 살수장애 여부' ] },
      { g: '호스릴방식(미분무소화설비, 포소화설비)', it: [
        '소화약제저장용기 근처 및 호스릴함 위치표시등 정상 점등 및 표지 설치 여부' ] },
      { g: '송수구', it: [
        '송수구 설치장소 적정 여부(소방차가 쉽게 접근할 수 있는 장소)' ] },
      { g: '제어반', it: [
        '펌프별 자동·수동 전환스위치 정상위치에 있는지 여부' ] }
    ] },
    { no: 4, sec: '이산화탄소, 할론소화설비, 할로겐화합물 및 불활성기체 소화설비, 분말소화설비', groups: [
      { g: '저장용기', it: [
        '설치장소 적정 및 관리 여부',
        '저장용기 설치장소 표지 설치 여부',
        '소화약제 저장량 적정 여부' ] },
      { g: '기동장치', it: [
        '기동장치 설치 적정(출입구 부근 등, 높이보호장치, 표지 전원표시등) 여부' ] },
      { g: '배관 등', it: [
        '배관의 변형·손상 유무' ] },
      { g: '분사헤드', it: [
        '분사헤드의 변형·손상 유무' ] },
      { g: '호스릴방식', it: [
        '소화약제저장용기의 위치표시등 정상 점등 및 표지 설치 여부' ] },
      { g: '안전시설 등(이산화탄소소화설비)', it: [
        '방호구역 출입구 부근 잘 보이는 장소에 소화약제 방출 위험경고표지 부착 여부',
        '방호구역 출입구 외부 인근에 공기호흡기 설치 여부' ] }
    ] },
    { no: 5, sec: '자동화재탐지설비, 비상경보설비, 시각경보기, 비상방송설비, 자동화재속보설비', groups: [
      { g: '수신기', it: [
        '설치장소 적정 및 스위치 정상 위치 여부',
        '상용전원 공급 및 전원표시등 정상점등 여부',
        '예비전원(축전지) 상태 적정 여부' ] },
      { g: '감지기', it: [
        '감지기의 변형 또는 손상이 있는지 여부(단독경보형감지기 포함)' ] },
      { g: '음향장치', it: [
        '음향장치(경종 등) 변형·손상 여부' ] },
      { g: '시각경보장치', it: [
        '시각경보장치 변형·손상 여부' ] },
      { g: '발신기', it: [
        '발신기 변형·손상 여부',
        '위치표시등 변형·손상 및 정상점등 여부' ] },
      { g: '비상방송설비', it: [
        '확성기 설치 적정(층마다 설치, 수평거리) 여부',
        '조작부 상 설비 작동층 또는 작동구역 표시 여부' ] },
      { g: '자동화재속보설비', it: [
        '상용전원 공급 및 전원표시등 정상 점등 여부' ] }
    ] },
    { no: 6, sec: '피난기구, 유도등(유도표지), 비상조명등 및 휴대용비상조명등', groups: [
      { g: '피난기구', it: [
        '피난에 유효한 개구부 확보(크기, 높이에 따른 발판, 창문 파괴장치) 및 관리상태',
        '피난기구(지지대 포함)의 변형·손상 또는 부식이 있는지 여부',
        '피난기구의 위치표시 표지 및 사용방법 표지 부착 적정 여부' ] },
      { g: '유도등', it: [
        '유도등 상시(3선식의 경우 점검스위치 작동 시) 점등 여부',
        '유도등의 변형 및 손상 여부',
        '장애물 등으로 인한 시각장애 여부' ] },
      { g: '유도표지', it: [
        '유도표지의 변형 및 손상 여부',
        '설치 상태(쉽게 떨어지지 않는 방식, 장애물 등으로 시각장애 유무) 적정 여부' ] },
      { g: '비상조명등', it: [
        '비상조명등 변형·손상 여부',
        '예비전원 내장형의 경우 점검스위치 설치 및 정상 작동 여부' ] },
      { g: '휴대용비상조명등', it: [
        '휴대용비상조명등의 변형 및 손상 여부',
        '사용 시 자동으로 점등되는지 여부' ] }
    ] },
    { no: 7, sec: '제연설비, 특별피난계단의 계단실 및 부속실 제연설비', groups: [
      { g: '제연구역의 구획', it: [

        '제연경계의 폭, 수직거리 적성 설치 여부' ] },
      { g: '배출구, 유입구', it: [
        '배출구, 공기유입구 변형·훼손 여부' ] },
      { g: '기동장치', it: [
        '제어반 각종 스위치류 표시장치(작동표시등 등) 정상 여부' ] },
      { g: '외기취입구(특별피난계단의 계단실 및 부속실 제연설비)', it: [
        '설치위치(오염공기 유입방지, 배기구 등으로부터 이격거리) 적정 여부',
        '설치구조(빗물·이물질 유입방지 등) 적정 여부' ] },
      { g: '제연구역의 출입문(특별피난계단의 계단실 및 부속실 제연설비)', it: [
        '폐쇄상태 유지 또는 화재 시 자동폐쇄 구조 여부' ] },
      { g: '수동기동장치(특별피난계단의 계단실 및 부속실 제연설비)', it: [
        '기동장치 설치(위치, 전원표시등 등) 적정 여부' ] }
    ] },
    { no: 8, sec: '연결송수관설비, 연결살수설비', groups: [

      { g: '연결송수관설비', it: [
        '송수구 표지 및 송수압력범위 표지 적정 설치 여부',
        '방수구 위치표시(표시등, 축광식표지) 적정 여부',
        '방수기구함 호스 및 관창 비치 적정 여부',
        '‘방수기구함’ 표지 설치상태 적정 여부' ] },
      { g: '연결살수설비 송수구', it: [
        '송수구 표지 및 송수구역 일람표 설치 여부',
        '송수구의 변형 또는 손상 여부' ] },
      { g: '연결살수설비 헤드', it: [
        '헤드의 변형·손상 유무',
        '헤드 살수장애 여부' ] }
    ] },
    { no: 9, sec: '비상콘센트설비, 무선통신보조설비, 지하구', groups: [
      { g: '비상콘센트설비', it: [
        '콘센트 변형·손상·현저한 부식이 없고 전원의 정상 공급 여부',
        '비상콘센트설비 보호함 ‘비상콘센트’ 표지 설치상태 적정 여부',
        '위치표시등 설치 및 정상 점등 여부' ] },
      { g: '무선통신보조설비', it: [
        '무선기기접속단자 설치장소(소방활동 용이성, 상시 근무장소) 적정 여부',

        '보호함 ‘무선기기접속단지’ 표지 설치 여부' ] },
      { g: '지하구(연소방지설비 등)', it: [
        '연소방지설비 헤드의 변형·손상 여부',
        '연소방지설비 송수구 1m 이내 살수구역 안내표지 설치상태 적정 여부',
        '방화벽 방화문 관리상태 및 정상기능 적정 여부' ] }
    ] },
    { no: 10, sec: '기타사항 점검표', groups: [
      { g: '피난·방화시설', it: [
        '방화문 및 방화셔터의 관리 상태(폐쇄·훼손·변경) 및 정상 기능 적정 여부',
        '비상구 및 피난통로 확보 적정여부(피난·방화시설 주변 장애물 적치 포함)' ] },
      { g: '방염', it: [
        '선처리 방염대상물품의 적합 여부(방염성능시험성적서 및 합격표시 확인)',
        '후처리 방염대상물품의 적합 여부(방염성능검사결과 확인)' ] }
    ] },
    { no: 11, sec: '위험물 저장·취급시설', groups: [
      { g: '위험물 저장·취급시설', it: [
        '가연물 방치 여부',
        '채광 및 환기설비 관리상태 이상 유무',
        '위험물 종류에 따른 주의사항을 표시한 게시판 설치 유무',
        '기름찌꺼기나 폐액 방치 여부',
        '위험물안전관리자 선임 여부',
        '화재 시 응급조치 방법 및 소방관서 등 비상연락망 확보 여부' ] }
    ] },
    { no: 12, sec: '화기시설', groups: [
      { g: '화기시설', it: [
        '화기시설 주변 적정(거리, 수량, 능력단위) 소화기 설치 유무',
        '건축물의 가연성부분 및 가연성물질로부터 1ｍ 이상의 안전거리 확보 유무',
        '가연성가스 또는 증기가 발생하거나 체류할 우려가 없는 장소에 설치 유무',
        '연료탱크가 연소기로부터 2ｍ 이상의 수평거리 확보 유무',
        '채광 및 환기설비 설치 유무',
        '방화환경조성 및 주의, 경고표시 유무' ] }
    ] },
    { no: 13, sec: '가연성가스시설', groups: [
      { g: '가연성가스시설', it: [
        '「도시가스사업법」등에 따른 검사 실시 유무',
        '채광이 되어 있고 환기 및 비를 피할 수 있는 장소에 용기 설치 유무',
        '가스누설경보기 설치 유무',
        '용기, 배관, 밸브 및 연소기의 파손, 변형, 노후 또는 부식 여부',
        '환기설비 설치 유무',
        '화재 시 연료를 차단할 수 있는 개폐밸브 설치상태 적정 여부',
        '방화환경조성 및 주의, 경고표시 유무' ] }
    ] },
    { no: 14, sec: '전기시설', groups: [
      { g: '전기시설', it: [
        '「전기사업법」에 따른 점검 또는 검사 실시 유무',
        '개폐기 설치상태 등 손상 여부',
        '규격전선 사용 여부',
        '전선의 접속상태 및 전선피복의 손상 여부',
        '누전차단기 설치상태 적정 여부',
        '방화환경조성 및 주의, 경고표시 설치 유무',
        '전기관련 기술자 등의 근무 여부' ] }
    ] }

  ];
  var MARKS = { ok: '○', bad: '×', na: '/' };   // 원문 ※ 점검결과란 표시
  var api = { ITEMS: ITEMS, MARKS: MARKS, SOURCE: '소방시설 자체점검사항 등에 관한 고시 [별지 제6호서식] 소방시설등 외관점검표 <개정 2022.12.1.>', READ_ON: '2026-12-20' };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.FCITEMS = api;
})(this);

;

(function (root) {
  var IT = (typeof module === 'object' && module.exports) ? require('./items.js') : root.FCITEMS;
  var MARK = IT.MARKS;

  function keyOf(s, g, i) { return s + '.' + g + '.' + i; }

  function blank(year) {
    return { v: 1, year: +year || new Date().getFullYear(), head: { org: '', kind: '', addr: '', mgrPos: '', mgrName: '', mgrTel: '' }, use: {}, marks: {}, notes: {}, log: {}, sent: {}, log7: [] };
  }

  function all() {
    var out = [];
    IT.ITEMS.forEach(function (S) {
      S.groups.forEach(function (G, gi) {
        G.it.forEach(function (t, ii) { out.push({ sec: S.no, secName: S.sec, gi: gi, group: G.g, ii: ii, text: t, key: keyOf(S.no, gi, ii) }); });
      });
    });
    return out;
  }
  var ALL = all();
  var BYKEY = {}; ALL.forEach(function (x) { BYKEY[x.key] = x; });

  function used(st, secNo) { return !!(st.use && st.use[String(secNo)]); }
  function items(st) { return ALL.filter(function (x) { return used(st, x.sec); }); }

  function setMark(st, m, key, v) {
    if (!BYKEY[key]) throw new Error('없는 항목: ' + key);
    if (v && !MARK[v]) throw new Error('표시는 ok·bad·na 중 하나');
    m = String(m); st.marks[m] = st.marks[m] || {};
    if (v) st.marks[m][key] = v; else delete st.marks[m][key];
    if (v !== 'bad' && st.notes[m]) delete st.notes[m][key];
    return st;
  }
  function setNote(st, m, key, note) {
    m = String(m); st.notes[m] = st.notes[m] || {};
    st.notes[m][key] = { loc: String((note && note.loc) || '').trim(), memo: String((note && note.memo) || '').trim() };
    return st;
  }
  function markOf(st, m, key) {
    var x = BYKEY[key]; if (x && !used(st, x.sec)) return 'na';   // 건물에 없는 설비는 늘 '/'
    return ((st.marks[String(m)] || {})[key]) || '';
  }

  function carryNa(st, m) {
    var p = m - 1; if (p < 1) return 0;
    var prev = st.marks[String(p)] || {}, n = 0;
    st.marks[String(m)] = st.marks[String(m)] || {};
    Object.keys(prev).forEach(function (k) { if (prev[k] === 'na' && !st.marks[String(m)][k]) { st.marks[String(m)][k] = 'na'; n++; } });
    return n;
  }

  function summary(st, m) {
    var L = items(st), r = { total: L.length, ok: 0, bad: 0, na: 0, empty: 0, needNote: 0, result: '' };
    L.forEach(function (x) {
      var v = markOf(st, m, x.key);
      if (!v) r.empty++; else r[v]++;
      if (v === 'bad') { var n = (st.notes[String(m)] || {})[x.key]; if (!n || !n.memo) r.needNote++; }
    });
    if (r.total && !r.empty) r.result = r.bad ? '불량' : '양호';
    return r;
  }


  function findings(st, m) {
    var s = summary(st, m), lg = st.log[String(m)] || {};
    if (s.empty) throw new Error('아직 안 본 항목이 ' + s.empty + '개 있어요');
    if (s.needNote) throw new Error('× 항목 ' + s.needNote + '개에 내용을 적어 주세요');
    var rows = [];
    items(st).forEach(function (x) {
      if (markOf(st, m, x.key) !== 'bad') return;
      var n = (st.notes[String(m)] || {})[x.key] || {};
      rows.push({ no: '', loc: n.loc || '', text: x.group + ' — ' + x.text + ' : ' + n.memo, std: '별지6 외관점검표 ' + x.sec + '. ' + x.secName });
    });
    return { rec: { id: '', cat: '소방', kind: '', date: lg.date || '', company: '자체 외관점검(별지6)', submitted: '', receipt: '', due: '' }, rows: rows };
  }

  function logRow(st, m) { var lg = st.log[String(m)] || {}, s = summary(st, m); return { month: +m, date: lg.date || '', result: s.result, who: lg.who || '', chk: lg.chk || '' }; }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function printHtml(st) {
    var H = st.head || {}, y = st.year, NOTE = '※ 점검결과란은 양호 “○”, 불량 “×”, 해당없는 항목은 “/”로 표시한다.';
    var h = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>소방시설등 외관점검표 ' + y + '</title><style>' +
      '@page{size:A4;margin:12mm}body{font-family:SisulSans,"Malgun Gothic",sans-serif;font-size:10.5px;color:#111;margin:0}' +
      'h1{font-size:17px;text-align:center;margin:4px 0 10px}h2{font-size:12.5px;margin:0 0 4px}.pg{page-break-after:always}.pg:last-child{page-break-after:auto}' +
      'table{border-collapse:collapse;width:100%}th,td{border:1px solid #333;padding:3px 4px;vertical-align:middle}th{background:#f2f2f2;font-weight:700}' +
      'td.m{width:5.2%;text-align:center;font-size:12px}.src{font-size:9px;color:#555;margin-bottom:6px}.nt{font-size:9.5px;margin-top:4px}</style></head><body>';
    h += '<section class="pg"><div class="src">' + esc(IT.SOURCE) + '</div><h1>소방시설등 외관점검표</h1><table>' +
      '<tr><th style="width:18%">기관명</th><td colspan="3">' + esc(H.org) + '</td></tr>' +
      '<tr><th>대상물 구분</th><td colspan="3">' + esc(H.kind) + '</td></tr>' +
      '<tr><th>소재지</th><td colspan="3">' + esc(H.addr) + '</td></tr>' +
      '<tr><th rowspan="2">소방안전관리자</th><th>직위·직급</th><th>성명</th><th>전화번호</th></tr>' +
      '<tr><td>' + esc(H.mgrPos) + '</td><td>' + esc(H.mgrName) + '</td><td>' + esc(H.mgrTel) + '</td></tr></table>' +
      '<h2 style="margin-top:10px">점검내역 (' + y + '년)</h2><table><tr><th style="width:18%">점검월일</th><th>점검결과</th><th>점검자</th><th>확인자(서명)</th></tr>';
    for (var m = 1; m <= 12; m++) {
      var r = logRow(st, m);
      h += '<tr><td>' + (r.date ? esc(r.date.slice(5).replace('-', '. ')) + '.' : '&nbsp;') + '</td><td>[' + (r.result === '양호' ? '✓' : ' ') + ']양호 [' + (r.result === '불량' ? '✓' : ' ') + ']불량</td><td>' + esc(r.who) + '</td><td>' + esc(r.chk) + '</td></tr>';
    }
    h += '</table><div class="nt">※ 확인자는 해당 공공기관 소방안전 관련 부서 또는 소방안전관리자가 선임된 부서의 책임자를 말합니다.</div></section>';
    IT.ITEMS.forEach(function (S) {
      h += '<section class="pg"><h2>' + S.no + '. ' + esc(S.sec) + ' 점검내용 (' + y + '년도)</h2><table><tr><th colspan="2" rowspan="2">점검내용</th><th colspan="12">점검결과</th></tr><tr>';
      for (var m = 1; m <= 12; m++) h += '<th class="m">' + m + '월</th>';
      h += '</tr>';
      S.groups.forEach(function (G, gi) {
        G.it.forEach(function (t, ii) {
          h += '<tr>' + (ii === 0 ? '<th rowspan="' + G.it.length + '" style="width:16%;text-align:left">' + esc(G.g) + '</th>' : '') + '<td>' + esc(t) + '</td>';
          for (var m = 1; m <= 12; m++) { var v = markOf(st, m, keyOf(S.no, gi, ii)); h += '<td class="m">' + (v ? MARK[v] : '') + '</td>'; }
          h += '</tr>';
        });
      });
      h += '</table><div class="nt">' + NOTE + '</div></section>';
    });
    return h + '</body></html>';
  }

  var LOG7 = [['date', '점검일자'], ['fac', '점검시설'], ['what', '점검내용'], ['result', '점검결과'], ['action', '결과조치'], ['note', '비고']];
  function addLog7(st, r) {
    st.log7 = st.log7 || [];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(r && r.date || ''))) throw new Error('점검일자를 넣어 주세요');
    if (!String(r.fac || '').trim()) throw new Error('점검시설을 적어 주세요');
    var x = { id: 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) };
    LOG7.forEach(function (c) { x[c[0]] = String(r[c[0]] || '').trim(); });
    st.log7.push(x); st.log7.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    return x;
  }
  function delLog7(st, id) { st.log7 = (st.log7 || []).filter(function (x) { return x.id !== id; }); return st; }

  function log7Draft(st, m) {
    var s = summary(st, m), lg = st.log[String(m)] || {};
    if (!s.result) throw new Error('그 달 외관점검을 먼저 끝내 주세요');
    var bad = items(st).filter(function (x) { return markOf(st, m, x.key) === 'bad'; });
    return { date: lg.date || '', fac: '소방시설등(외관점검)', what: '별지6 외관점검표 ' + s.total + '항목', result: s.result + (bad.length ? ' (불량 ' + bad.length + ': ' + bad.map(function (x) { return x.secName.split(',')[0] + ' ' + x.group; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ') + ')' : ''), action: '', note: '' };
  }
  function printLog7Html(st) {
    var h = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>소방시설 자체점검 기록부 ' + st.year + '</title><style>@page{size:A4;margin:12mm}body{font-family:SisulSans,"Malgun Gothic",sans-serif;font-size:11px;color:#111}h1{font-size:17px;text-align:center;margin:6px 0 12px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #333;padding:5px;vertical-align:top}th{background:#f2f2f2}.src{font-size:9px;color:#555}</style></head><body><div class="src">소방시설 자체점검사항 등에 관한 고시 [별지 제7호서식]</div><h1>소방시설 자체점검 기록부</h1><table><tr>' +
      LOG7.map(function (c, i) { return '<th>' + '①②③④⑤⑥'.charAt(i) + ' ' + c[1] + '</th>'; }).join('') + '</tr>';
    var L = st.log7 || []; for (var i = 0; i < Math.max(L.length, 12); i++) { var r = L[i] || {}; h += '<tr>' + LOG7.map(function (c) { return '<td>' + (esc(r[c[0]]) || '&nbsp;') + '</td>'; }).join('') + '</tr>'; }
    return h + '</table></body></html>';
  }

  function load(store, key, year) {
    try { var s = JSON.parse(store.getItem(key) || 'null'); if (s && s.v === 1 && s.year === +year) { s.log7 = s.log7 || []; return s; } } catch (e) {}
    return blank(year);
  }
  function save(store, key, st) { store.setItem(key, JSON.stringify(st)); }

  var api = { keyOf: keyOf, blank: blank, ALL: ALL, items: items, used: used, setMark: setMark, setNote: setNote, markOf: markOf, carryNa: carryNa, summary: summary, findings: findings, logRow: logRow, printHtml: printHtml, LOG7: LOG7, addLog7: addLog7, delLog7: delLog7, log7Draft: log7Draft, printLog7Html: printLog7Html, load: load, save: save, IT: IT, esc: esc };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.FCCORE = api;
})(this);

;

(function (root) {
  var C = root.FCCORE, IT = C.IT, E = C.esc;
  var CSS = '.fc{--t:#0F766E;--td:#134E4A;--tl:#CCFBF1;--ln:#E2E8F0;--mu:#64748B;--r:#B91C1C;--rl:#FEE2E2;font-family:SisulSans,Pretendard,"Malgun Gothic",sans-serif;color:#0F172A;max-width:560px;margin:0 auto;padding:12px 12px 90px;box-sizing:border-box}' +
    '.fc *{box-sizing:border-box}.fc h1{font-size:19px;margin:2px 0 2px;color:var(--td)}.fc .sub{font-size:12.5px;color:var(--mu);margin-bottom:10px}' +
    '.fc .bar{display:flex;gap:8px;align-items:center;margin:8px 0}.fc select,.fc input[type=text],.fc input[type=date],.fc input[type=tel],.fc textarea{font:inherit;font-size:15px;border:1px solid var(--ln);border-radius:10px;padding:9px 10px;background:#fff;color:inherit;width:100%}' +
    '.fc .tabs{display:flex;border:1px solid var(--ln);border-radius:12px;overflow:hidden;margin:10px 0}.fc .tabs button{flex:1;border:0;background:#fff;padding:10px 0;font:inherit;font-size:14px;color:var(--mu)}.fc .tabs button[aria-selected=true]{background:var(--t);color:#fff;font-weight:700}' +
    '.fc .card{border:1px solid var(--ln);border-radius:14px;padding:12px;margin:10px 0;background:#fff}.fc .prog{height:8px;border-radius:8px;background:var(--ln);overflow:hidden;margin:6px 0}.fc .prog i{display:block;height:100%;background:var(--t)}' +
    '.fc .chips{display:flex;gap:6px;flex-wrap:wrap;font-size:13px}.fc .chip{border-radius:20px;padding:3px 10px;background:#F1F5F9}.fc .chip.b{background:var(--rl);color:var(--r);font-weight:700}' +
    '.fc details{border:1px solid var(--ln);border-radius:14px;margin:8px 0;background:#fff}.fc summary{list-style:none;padding:12px;font-weight:700;font-size:15px;display:flex;justify-content:space-between;gap:8px;cursor:pointer}.fc summary::-webkit-details-marker{display:none}.fc summary .n{font-weight:500;font-size:12.5px;color:var(--mu);white-space:nowrap}.fc summary .n.b{color:var(--r);font-weight:700}' +
    '.fc .g{padding:6px 12px 2px;font-size:12.5px;font-weight:700;color:var(--t)}.fc .it{padding:8px 12px;border-top:1px solid var(--ln)}.fc .it p{margin:0 0 6px;font-size:14px;line-height:1.45}' +
    '.fc .mk{display:flex;gap:6px}.fc .mk button{flex:1;min-height:40px;border:1px solid var(--ln);border-radius:10px;background:#fff;font-size:19px;color:#475569}.fc .mk button[aria-pressed=true][data-v=ok]{background:var(--t);border-color:var(--t);color:#fff}.fc .mk button[aria-pressed=true][data-v=bad]{background:var(--r);border-color:var(--r);color:#fff}.fc .mk button[aria-pressed=true][data-v=na]{background:#475569;border-color:#475569;color:#fff}' +
    '.fc .nt{margin-top:8px;display:grid;gap:6px}.fc .nt label{font-size:12.5px;color:var(--r);font-weight:700}.fc .btn{display:block;width:100%;border:0;border-radius:12px;padding:12px;font:inherit;font-size:15px;font-weight:700;background:var(--t);color:#fff;margin-top:8px}.fc .btn.l{background:#fff;color:var(--td);border:1px solid var(--t)}.fc .btn:disabled{opacity:.45}' +
    '.fc .say{font-size:13px;color:var(--mu);margin-top:6px}.fc .say.b{color:var(--r)}.fc .ck{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--ln);font-size:14px}.fc .ck input{flex:none;width:20px;height:20px;margin-top:1px;accent-color:var(--t)}' +
    '.fc table.yr{width:100%;border-collapse:collapse;font-size:13.5px}.fc table.yr td,.fc table.yr th{border-bottom:1px solid var(--ln);padding:8px 4px;text-align:left}.fc .ok{color:var(--t);font-weight:700}.fc .bd{color:var(--r);font-weight:700}' +
    '.fc .lbl{font-size:12.5px;color:var(--mu);margin:8px 0 3px;display:block}.fc .src{font-size:11.5px;color:var(--mu);margin-top:14px;line-height:1.5}';

  function mount(el, o) {
    o = o || {};
    var store = o.storage || root.localStorage, KEY = o.key || 'fc.v1', now = o.today ? new Date(o.today) : new Date();
    var S = { year: now.getFullYear(), month: now.getMonth() + 1, tab: 'm', open: {}, say: '', draft: null };
    var st = C.load(store, KEY + '.' + S.year, S.year);
    if (!el.ownerDocument.getElementById('fc-css')) { var c = el.ownerDocument.createElement('style'); c.id = 'fc-css'; c.textContent = CSS; el.ownerDocument.head.appendChild(c); }
    var firstUse = !Object.keys(st.use).length; if (firstUse) S.tab = 's';
    function keep() { C.save(store, KEY + '.' + S.year, st); }

    function head() {
      var m = '', y = '';
      for (var i = 1; i <= 12; i++) m += '<option value="' + i + '"' + (i === S.month ? ' selected' : '') + '>' + i + '월</option>';
      for (var j = S.year - 1; j <= S.year + 1; j++) y += '<option' + (j === S.year ? ' selected' : '') + '>' + j + '</option>';
      return '<h1>소방 외관점검표</h1><div class="sub">별지 제6호서식 · 달마다 항목별로 ○ × / 를 표시해요</div>' +
        '<div class="bar"><select id="fc-y" aria-label="연도" style="width:40%">' + y + '</select><select id="fc-m" aria-label="점검한 달">' + m + '</select></div>' +
        '<div class="tabs" role="tablist"><button role="tab" data-t="m" aria-selected="' + (S.tab === 'm') + '">이번 달 점검</button><button role="tab" data-t="y" aria-selected="' + (S.tab === 'y') + '">1년 보기</button><button role="tab" data-t="g" aria-selected="' + (S.tab === 'g') + '">기록부</button><button role="tab" data-t="s" aria-selected="' + (S.tab === 's') + '">설비·머리 칸</button></div>';
    }

    function monthView() {
      if (!Object.keys(st.use).length) return '<div class="card">먼저 <b>설비·머리 칸</b>에서 건물에 있는 설비를 골라 주세요. 없는 설비는 점검표에 “/”로 들어가요.</div>';
      var s = C.summary(st, S.month), done = s.total - s.empty, h = '<div class="card"><b>' + S.month + '월 · ' + s.total + '항목 중 ' + done + '개 봤어요</b><div class="prog"><i style="width:' + (s.total ? Math.round(done * 100 / s.total) : 0) + '%"></i></div><div class="chips"><span class="chip">○ ' + s.ok + '</span><span class="chip' + (s.bad ? ' b' : '') + '">× ' + s.bad + '</span><span class="chip">/ ' + s.na + '</span>' + (s.empty ? '<span class="chip">남음 ' + s.empty + '</span>' : '') + '</div>';
      var prev = st.marks[String(S.month - 1)] || {}, prevNa = Object.keys(prev).filter(function (k) { return prev[k] === 'na' && !(st.marks[String(S.month)] || {})[k]; }).length;
      if (prevNa) h += '<button class="btn l" id="fc-carry">지난달 “/” ' + prevNa + '개 가져오기</button><div class="say">○는 가져오지 않아요. 이번 달에 직접 보고 표시해 주세요.</div>';
      h += '</div>';
      IT.ITEMS.forEach(function (Sec) {
        if (!C.used(st, Sec.no)) return;
        var L = C.items(st).filter(function (x) { return x.sec === Sec.no; }), left = 0, bad = 0;
        L.forEach(function (x) { var v = C.markOf(st, S.month, x.key); if (!v) left++; if (v === 'bad') bad++; });
        h += '<details data-s="' + Sec.no + '"' + (S.open[Sec.no] ? ' open' : '') + '><summary><span>' + Sec.no + '. ' + E(Sec.sec) + '</span><span class="n' + (bad ? ' b' : '') + '">' + (bad ? '× ' + bad + ' · ' : '') + (left ? '남음 ' + left : '다 봄') + '</span></summary>';
        var lastG = -1;
        L.forEach(function (x) {
          if (x.gi !== lastG) { lastG = x.gi; if (x.group !== Sec.sec) h += '<div class="g">' + E(x.group) + '</div>'; }
          var v = C.markOf(st, S.month, x.key), n = (st.notes[String(S.month)] || {})[x.key] || {};
          h += '<div class="it" data-k="' + x.key + '"><p>' + E(x.text) + '</p><div class="mk" role="group" aria-label="점검결과">' +
            ['ok', 'bad', 'na'].map(function (k) { return '<button data-v="' + k + '" aria-pressed="' + (v === k) + '" aria-label="' + { ok: '양호', bad: '불량', na: '해당없음' }[k] + '">' + IT.MARKS[k] + '</button>'; }).join('') + '</div>' +
            (v === 'bad' ? '<div class="nt"><label for="fc-n-' + x.key + '">불량 내용 (지적 기록에 들어가요)</label><textarea id="fc-n-' + x.key + '" data-f="memo" rows="2" placeholder="예: 3층 복도 소화기 압력 낮음">' + E(n.memo) + '</textarea><input type="text" data-f="loc" aria-label="위치" placeholder="위치 (예: 3층 복도)" value="' + E(n.loc) + '"></div>' : '') + '</div>';
        });
        h += '</details>';
      });
      var lg = st.log[String(S.month)] || {};
      h += '<div class="card"><b>' + S.month + '월 마무리</b>' +
        '<label class="lbl" for="fc-d">점검월일</label><input type="date" id="fc-d" value="' + E(lg.date) + '">' +
        '<label class="lbl" for="fc-w">점검자</label><input type="text" id="fc-w" value="' + E(lg.who) + '">' +
        '<label class="lbl" for="fc-c">확인자</label><input type="text" id="fc-c" value="' + E(lg.chk) + '">' +
        '<div class="say">점검결과: ' + (s.result ? '<b class="' + (s.result === '양호' ? 'ok' : 'bd') + '">' + s.result + '</b>' : '다 표시하면 정해져요') + '</div>';
      var w = sendState();
      h += '<button class="btn" id="fc-send"' + (w.off ? ' disabled' : '') + '>' + w.label + '</button><div class="say' + (w.red ? ' b' : '') + '" id="fc-why">' + E(w.say) + '</div>' +
        '<button class="btn l" id="fc-print">점검표 인쇄 (별지6 짜임)</button>' + (S.say ? '<div class="say">' + E(S.say) + '</div>' : '') + '</div>';
      return h;
    }

    function sendState() {
      var s = C.summary(st, S.month), lg = st.log[String(S.month)] || {}, sent = st.sent[String(S.month)];
      var why = s.empty ? '안 본 항목이 ' + s.empty + '개 남았어요' : s.needNote ? '× 항목 ' + s.needNote + '개에 불량 내용을 적어 주세요' : !s.bad ? '불량이 없어 보낼 지적이 없어요' : !lg.date ? '점검월일을 넣어 주세요' : '';
      return { off: !!why || !o.onFindings, red: !!why && !!s.bad, label: '× ' + s.bad + '건을 점검 지적 기록으로 보내기',
        say: sent ? '보냈어요 (' + sent.slice(0, 10) + '). 이행계획서(별지10·11)를 채울 때 이 점검을 고르면 돼요.' : why || (o.onFindings ? '보내면 공식 서식 채우기의 이행계획서에서 이 점검을 고를 수 있어요.' : '앱에 붙이면 보낼 수 있어요.') };
    }
    function refreshSend() {
      var b = el.querySelector('#fc-send'), y = el.querySelector('#fc-why'); if (!b || !y) return;
      var w = sendState(); b.disabled = w.off; b.textContent = w.label; y.textContent = w.say; y.className = 'say' + (w.red ? ' b' : '');
    }

    function yearView() {
      var h = '<div class="card"><table class="yr"><tr><th>달</th><th>점검월일</th><th>결과</th><th>×</th><th>점검자</th></tr>';
      for (var m = 1; m <= 12; m++) {
        var r = C.logRow(st, m), s = C.summary(st, m);
        h += '<tr><td>' + m + '월</td><td>' + E(r.date ? r.date.slice(5).replace('-', '.') : '') + '</td><td>' + (r.result ? '<span class="' + (r.result === '양호' ? 'ok' : 'bd') + '">' + r.result + '</span>' : (s.total - s.empty ? '하는 중' : '')) + '</td><td>' + (s.bad || '') + '</td><td>' + E(r.who) + '</td></tr>';
      }
      return h + '</table></div><button class="btn l" id="fc-print">' + S.year + '년 점검표 인쇄</button>';
    }


    function log7View() {
      var L = st.log7 || [], d = S.draft || {}, f = function (k, l, t) { return '<label class="lbl" for="fc-g-' + k + '">' + l + '</label>' + (t === 'ta' ? '<textarea id="fc-g-' + k + '" data-g="' + k + '" rows="2">' + E(d[k]) + '</textarea>' : '<input type="' + (t || 'text') + '" id="fc-g-' + k + '" data-g="' + k + '" value="' + E(d[k]) + '">'); };
      var h = '<div class="card"><b>소방시설 자체점검 기록부 (별지 제7호서식)</b><div class="say">고시 제7조: 공공기관은 자체점검을 하면 이 기록부에 적어 관리해요. 점검마다 한 줄씩 남겨요.</div>' +
        '<button class="btn l" id="fc-gdraft">' + S.month + '월 외관점검 결과로 채우기</button>' +
        f('date', '① 점검일자', 'date') + f('fac', '② 점검시설') + f('what', '③ 점검내용') + f('result', '④ 점검결과') + f('action', '⑤ 결과조치', 'ta') + f('note', '⑥ 비고') +
        '<button class="btn" id="fc-gadd">기록부에 넣기</button>' + (S.say ? '<div class="say b" role="alert">' + E(S.say) + '</div>' : '') + '</div>';
      h += '<div class="card"><b>' + S.year + '년 기록 ' + L.length + '줄</b>' + (L.length ? '<table class="yr"><tr><th>일자</th><th>시설·내용</th><th>결과·조치</th><th></th></tr>' + L.map(function (r) { return '<tr><td>' + E(r.date.slice(5).replace('-', '.')) + '</td><td>' + E(r.fac) + '<br><span style="color:var(--mu);font-size:12.5px">' + E(r.what) + '</span></td><td>' + E(r.result) + (r.action ? '<br><span style="color:var(--mu);font-size:12.5px">' + E(r.action) + '</span>' : '') + '</td><td><button class="btn l" data-gdel="' + r.id + '" style="padding:4px 8px;font-size:12px;margin:0" aria-label="이 줄 지우기">지움</button></td></tr>'; }).join('') + '</table>' : '<div class="say">아직 없어요.</div>') +
        '<button class="btn l" id="fc-gprint">기록부 인쇄 (별지 제7호서식)</button></div>';
      return h;
    }

    function setupView() {
      var H = st.head, f = function (k, l, t) { return '<label class="lbl" for="fc-h-' + k + '">' + l + '</label><input type="' + (t || 'text') + '" id="fc-h-' + k + '" data-h="' + k + '" value="' + E(H[k]) + '">'; };
      var h = '<div class="card"><b>건물에 있는 설비</b><div class="say">고른 설비만 달마다 점검해요. 고르지 않은 설비는 점검표에 “/”(해당없음)로 들어가요.</div>';
      IT.ITEMS.forEach(function (Sec) {
        var n = Sec.groups.reduce(function (a, g) { return a + g.it.length; }, 0);
        h += '<label class="ck"><input type="checkbox" data-u="' + Sec.no + '"' + (C.used(st, Sec.no) ? ' checked' : '') + '><span>' + Sec.no + '. ' + E(Sec.sec) + ' <span style="color:var(--mu)">(' + n + '항목)</span></span></label>';
      });
      h += '</div><div class="card"><b>점검표 머리 칸</b>' + f('org', '기관명') + f('kind', '대상물 구분') + f('addr', '소재지') + f('mgrPos', '소방안전관리자 직위·직급') + f('mgrName', '소방안전관리자 성명') + f('mgrTel', '소방안전관리자 전화번호', 'tel') + '</div>' +
        '<button class="btn" id="fc-go">이번 달 점검 시작</button>' +
        '<div class="src">항목은 ' + E(IT.SOURCE) + '를 법제처에서 ' + E(IT.READ_ON) + '에 읽어 글자 그대로 옮겼어요. 고시 제7조는 공공기관이 외관점검을 하면 이 서식을 쓰고, 전자적 기록방식을 활용할 수 있다고 정해요.</div>';
      return h;
    }

    function draw() {
      el.innerHTML = '<div class="fc">' + head() + (S.tab === 'm' ? monthView() : S.tab === 'y' ? yearView() : S.tab === 'g' ? log7View() : setupView()) + '</div>';
      bind();
    }

    function bind() {
      var q = function (s) { return el.querySelector(s); }, qa = function (s) { return el.querySelectorAll(s); };
      q('#fc-y').onchange = function () { S.year = +this.value; st = C.load(store, KEY + '.' + S.year, S.year); if (!Object.keys(st.use).length) { var p = C.load(store, KEY + '.' + (S.year - 1), S.year - 1); st.use = Object.assign({}, p.use); st.head = Object.assign({}, p.head); } draw(); };
      q('#fc-m').onchange = function () { S.month = +this.value; S.say = ''; draw(); };
      qa('.tabs button').forEach(function (b) { b.onclick = function () { S.tab = b.getAttribute('data-t'); S.say = ''; draw(); }; });
      qa('details[data-s]').forEach(function (d) { d.ontoggle = function () { S.open[d.getAttribute('data-s')] = d.open; }; });
      qa('.it').forEach(function (it) {
        var k = it.getAttribute('data-k');
        it.querySelectorAll('.mk button').forEach(function (b) { b.onclick = function () { var v = b.getAttribute('data-v'); C.setMark(st, S.month, k, C.markOf(st, S.month, k) === v ? '' : v); keep(); S.say = ''; draw(); var a = el.querySelector('.it[data-k="' + k + '"] textarea'); if (a && v === 'bad') a.focus(); }; });
        it.querySelectorAll('[data-f]').forEach(function (i) { i.oninput = function () { C.setNote(st, S.month, k, { memo: it.querySelector('[data-f=memo]').value, loc: it.querySelector('[data-f=loc]').value }); keep(); refreshSend(); }; });
      });
      var lg = function () { st.log[String(S.month)] = { date: q('#fc-d').value, who: q('#fc-w').value.trim(), chk: q('#fc-c').value.trim() }; keep(); };
      ['#fc-d', '#fc-w', '#fc-c'].forEach(function (s) { var i = q(s); if (i) { i.oninput = i.onchange = function () { lg(); refreshSend(); }; } });
      var cr = q('#fc-carry'); if (cr) cr.onclick = function () { var n = C.carryNa(st, S.month); keep(); S.say = '“/” ' + n + '개를 가져왔어요.'; draw(); };
      var sd = q('#fc-send'); if (sd) sd.onclick = function () {
        var p; try { p = C.findings(st, S.month); } catch (e) { S.say = e.message; draw(); return; }
        sd.disabled = true; sd.textContent = '보내는 중…';
        Promise.resolve(o.onFindings(p)).then(function () { st.sent[String(S.month)] = new Date().toISOString(); keep(); S.say = ''; draw(); }, function (e) { S.say = (e && e.message) || '못 보냈어요. 다시 눌러 주세요.'; draw(); });
      };
      var pr = q('#fc-print'); if (pr) pr.onclick = function () { var html = C.printHtml(st); if (o.onPrint) return o.onPrint(html); var w = root.open('', '_blank'); if (w) { w.document.write(html); w.document.close(); w.focus(); w.print(); } };
      var gd = q('#fc-gdraft'); if (gd) gd.onclick = function () { try { S.draft = C.log7Draft(st, S.month); S.say = ''; } catch (e) { S.say = e.message; } draw(); };
      qa('[data-g]').forEach(function (i) { i.oninput = function () { S.draft = S.draft || {}; S.draft[i.getAttribute('data-g')] = i.value; }; });
      var ga = q('#fc-gadd'); if (ga) ga.onclick = function () { var r = {}; qa('[data-g]').forEach(function (i) { r[i.getAttribute('data-g')] = i.value; }); try { C.addLog7(st, r); keep(); S.draft = null; S.say = ''; } catch (e) { S.say = e.message; } draw(); };
      qa('[data-gdel]').forEach(function (b) { b.onclick = function () { C.delLog7(st, b.getAttribute('data-gdel')); keep(); draw(); }; });
      var gp = q('#fc-gprint'); if (gp) gp.onclick = function () { var html = C.printLog7Html(st); if (o.onPrint) return o.onPrint(html); var w = root.open('', '_blank'); if (w) { w.document.write(html); w.document.close(); w.focus(); w.print(); } };
      qa('[data-u]').forEach(function (c) { c.onchange = function () { var k = c.getAttribute('data-u'); if (c.checked) st.use[k] = true; else delete st.use[k]; keep(); }; });
      qa('[data-h]').forEach(function (i) { i.oninput = function () { st.head[i.getAttribute('data-h')] = i.value.trim(); keep(); }; });
      var go = q('#fc-go'); if (go) go.onclick = function () { if (!Object.keys(st.use).length) { if (!q('#fc-need')) go.insertAdjacentHTML('afterend', '<div class="say b" role="alert" id="fc-need">설비를 하나 이상 골라 주세요</div>'); return; } S.tab = 'm'; draw(); };
    }

    draw();
    return { state: function () { return st; }, go: function (tab, m) { if (tab) S.tab = tab; if (m) S.month = m; draw(); }, open: function (n) { S.open[n] = true; draw(); } };
  }

  var api = { mount: mount, CSS: CSS };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.FCUI = api;
})(this);
