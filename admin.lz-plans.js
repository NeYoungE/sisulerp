
const PL_CMP=[['저장','폰 안에만 (이 기기)','구글 계정 (자료가 구글에 = 자동 백업)'],['백업','직접 눌러 파일로 받기·되돌리기','자동 백업'],['알림','앱 안 알림 (법정 기한 포함)','메일 알림 · 캘린더 연동'],['같이 쓰기','안 됨','맞교대 · 팀 공유'],['공공정보','날씨·특보·공휴일·대기질·일출·일몰·지진·영향예보','+ 건축물대장·승강기 검사이력·사업자 상태·단지 관리비·상가']];
const PL_DOC={
 personal:{ic:'👤',name:'개인용',who:'혼자 근무하는 기사·주임 · 작은 현장 · 먼저 써 보기',
  head:'로그인 없이 바로,<br>폰 안에서 무료',
  sub:'설치·가입 없이 이 기기 안에 내 현장을 만들어 바로 써요. 한 줄씩 적으면 업무일지·미결·법정 기한이 알아서 정리되고, 법정 기한 알림은 앱 안에서 계속 보여요.',
  how:'자료는 이 기기(앱·브라우저) 안에만 저장돼요. 백업은 직접 눌러 파일로 받고, 그 파일로 되돌려요. 구글 계정을 연결하면(구독) 자료가 내 구글 드라이브·시트에 저장돼 자동으로 백업되고, 메일 알림·캘린더·맞교대가 돼요. 어느 쪽이든 자료는 개발자 서버로 오지 않아요.',
  feats:['업무일지 자동 정리 (메모·사진)','미결 업무·법정 기한 — 앱 안 알림','민원 이전 조치·재발 표시','민원·사고 보편적 해결방법 (우리 현장 방법으로 저장)','점검 지적사항 기록','관리비·퇴거 정산','근처 업체 찾기','날씨·특보·공휴일 · 대기질·일출·일몰·지진·영향예보','백업 파일 받기·되돌리기 (직접)','폰 안에서는 서류 출력·사진 글자 읽기·AI·메일·캘린더가 안 돼요 — 구글 계정을 연결하면 돼요'],
  lim:[['쓰는 사람','1명 · 이 기기','다른 폰·PC에서 같이 보려면 구글 계정 연결(구독)'],['저장 공간','기기 남은 공간','사진이 많으면 백업 파일이 커져요 · 아이폰은 홈 화면에 추가해서 써야 오래 남아요'],['백업','직접','파일로 받아 PC·메일·드라이브에 한 부 · 7일 넘게 안 받으면 알려 드려요'],['알림','앱 안','법정 기한 7일 전부터 앱 안에서 · 메일·캘린더는 구독']],
  over:'폰을 잃어버리거나 앱을 지우면 폰 안 자료는 사라져요. 백업 파일을 꼭 받아 두세요. 구글 계정을 연결하면 그때부터 구글에 저장돼요(이 폰 자료를 그대로 옮겨요).',
  price:'무료 · 폰 안에 저장 · 혼자 쓰더라도 구글 저장이 필요하면 가장 싼 구독(맞교대 2인)으로 돼요',cta:'pay'},
 team:{ic:'👥',name:'맞교대·부서용',who:'맞교대 2인 · 직원 3~20명 현장 · 단지 50·100인 · 오피스텔·상가·업무시설',
  head:'구글에 저장하고<br>같이 일해요',
  sub:'자료가 내 구글 계정에 저장돼 자동으로 백업되고, 메일 알림·캘린더가 돼요. 직원은 링크(QR)로 바로 들어와 업무공유·인수인계를 같이 써요.',
  how:'책임자(소장) 구글 계정 한 곳에서 돌아요. 직원은 앱 설치·가입 없이 링크로 참여해요. 저장공간: 사진·기록 모두 결제자(메인) 계정 드라이브 하나에만 있어요 (직원은 사본 없음). 구독이 끝나도 기록은 지워지지 않고 읽기만 돼요(파일로 받기·폰 안으로 내려받기 가능). 그 계정이 사라지면 기록을 잃을 수 있어 현장 전용 계정 + 전체 백업을 권해요.',
  feats:['구글 계정 저장: 자료가 내 드라이브·시트에 = 자동 백업 · PC에서도 같은 현장','메일 알림 · 캘린더 연동 (법정 기한·점검·일정)','현장 공공정보: 건축물대장 · 승강기 검사이력(다음 검사일을 법정 기한에) · 거래 업체 사업자 상태 · K-apt 단지 정보·관리비 · 상가 정보','서류 출력(한글·엑셀·PDF) · 사진·PDF 글자 읽기 · 내 AI 연결','업무공유: 같이 일하는 사람 전부 한 방에','인수인계: 교대할 때 남은 일·특이사항 넘기기','커넥트: 파트끼리 요청·인계 (시설 이상·청소·비품·자료)','직원별 일지·파트 보고 자동: 경비·미화·관리까지 → 소장 → 본사','서류 결재: 일지 서명 → 결재로 올라감 · 휴가·특근 결재','회의 녹음 → 글자화 → 요약·할 일 정리 → 직원 공지','민원 접수 → 처리까지 추적 · 비상 발령 동시 알림','근무조·권한: 책임자·파트 담당·직원','알림 방법: 종류마다 메일·앱 알림 고르기 · 메일 한도 지킴','부서 5인부터 단지 대표 계정 + 책임자 한 명 권장: 직원이 바뀌어도 자료·구독이 현장에 남아요 · 권한이 한 사람에게 모여 관리가 쉬워요'],
  lim:[['같이 쓰는 인원','2 · 5 · 10 · 20 · 50 · 100명','구독한 인원만큼 연결 (소장 포함) · 직원은 앱 설치 없이 링크로'],['동시 접속 화면','권장 100명','계산상 약 250명 · 구글 계정당 동시 실행 30개를 다 같이 나눠 씀'],['자동 작업','하루 90분','회사 구글 워크스페이스 계정이면 6시간'],['메일 보내기','하루 100명','워크스페이스 계정이면 1,500명'],['설정값 읽기·쓰기','하루 5만 번','홈 화면 한 번에 13번 → 하루 홈 열기 약 3,800번 · 워크스페이스 50만 번'],['저장 공간','15GB','책임자 계정 용량을 같이 씀']],
  over:'50·100인은 단지 대표 계정을 써 주세요. 100인은 구글 워크스페이스가 필요해요(비상 메일 한 번이 일반 계정 하루 한도 100명을 다 써요). 한도 걱정 없이 쓰려면 단지용(로컬 PC)이 맞아요.',
  price:'맞교대 2인 · 부서 5·10·20인 · 단지 50·100인 — 가격은 구독 화면(스토어)에서 보여 줘요 (연간 결제 할인) · 맞교대 2인이 가장 싼 구독이에요(혼자 써도 이걸로 구글 저장·메일·캘린더가 돼요) · 구독이 끝나도 기록은 그대로 보고 파일로 받거나 폰 안으로 내려받을 수 있어요',cta:'pay'},
 site:{ic:'🏢',name:'단지용',who:'아파트 대단지 · 직원 30명 이상 · 보안이 중요한 현장',
  head:'관리사무소 PC 한 대가<br>우리 단지 전용 서버',
  sub:'맥미니나 사무실 PC에 딸깍 한 번 설치하면 끝. 구글 한도 없이 수백 명이 동시에 쓰고, 자료는 그 PC 밖으로 나가지 않아요.',
  how:'사무실 PC에 설치 → 화면의 QR로 직원 접속. 자료는 그 PC 안에만 저장돼요. 밖에서 접속할 고정 주소도 자동으로 열려요.',
  feats:['부서용 기능 전부','구글 한도 없음','로컬 AI (이 PC): 자료가 PC 밖으로 나가지 않는 AI 도움 (Ollama · LM Studio)','회사 컴퓨터 AI: 업무 자료가 회사 밖으로 안 나감','[AI 회사 밖 금지] 스위치','매일 새벽 3시 자동 백업 (PC 14일 + 외장하드·NAS)','메일 보내기: 네이버·다음·회사 메일','인터넷이 끊겨도 30일은 그대로'],
  lim:[['쓰는 사람','제한 없음','라이선스 범위 안'],['동시 접속 화면','약 2,000명','바쁠 때 1분에 톡 10개 · CPU 절반 남기는 기준 (2코어 시험 서버 실측)'],['처리 속도','톡 보내기 초당 283건','15초 신호 초당 2,066번 · 톡 읽기 초당 811번 · 홈 화면 초당 351번'],['응답 시간','톡 보내기 58ms','동시 20명이 계속 보낼 때 중간값 · 95%가 137ms 안'],['메모리','약 115MB','서버 프로그램 기준 (AI 제외)'],['저장 공간','PC 디스크만큼','1TB면 현장 사진 약 200만 장'],['회사 컴퓨터 AI','PC 사양에 맞춰 자동 선택','2코어 PC 실측: 1.7B 모델 · 일지 요약 23초 / 맥미니 16GB: 14B급 · 32GB 이상: 27~32B급']],
  over:'메일은 네이버·다음·지메일·회사 메일 계정으로 보내요. 구글 문서 대신 한글·엑셀·PDF 파일로 만들어요. 권장 PC: 맥미니(M1 이상, 메모리 16GB면 AI까지).',
  price:'단지 규모별 견적 · 30일 무료 체험',cta:'ent'},
 corp:{ic:'🏛️',name:'기업용',who:'위탁관리 회사 · 건물주 회사 · 본부·지부 조직',
  head:'모든 지점을<br>한 화면에',
  sub:'본사 PC를 서버로, 지점마다 연결 코드 하나면 끝. 미결·민원·비상·법정기한·설비·임대 만료·지출을 지점별로 위험한 곳부터 한눈에 봐요.',
  how:'본사 서버에 설치하고 지점에서 만든 연결 코드를 붙여 넣어요. 지점은 부서용(구글)·단지용(PC) 어느 쪽이든 섞어서 연결돼요.',
  feats:['통합 현황판: 시설(FM) + 자산·임대(AM)','위험 지점 먼저 보기','본사 → 지점 공지·지시 (기한·완료 추적)','지점 → 본사 보고 · 본사 결재','본사 양식 한 번에 배포','본부·지부별 권한과 조직도','개인정보는 본사로 안 감 (숫자·호실만)'],
  lim:[['연결 지점 수','제한 없음','단지용 2곳 이상 계약 시 본사 허브 무상'],['현황 새로고침','매시간 자동 + 누르면 바로','지점들을 동시에 받아 와요'],['지점 한 곳 요약','최대 45KB','숫자·호실만 · 이름·연락처 없음'],['본사 서버 성능','단지용과 같음','동시 화면 약 2,000명 (2코어 시험 서버)'],['지점 쪽 한도','지점 버전 그대로','구글 지점은 부서용 한도, PC 지점은 단지용 한도']],
  over:'본사 허브는 단지용 서버 프로그램에 들어 있어서, 본사 PC 한 대로 본사 업무와 지점 통합을 같이 해요.',
  price:'단지용 2곳 이상 계약하면 기업용(본사 허브)은 무상 제공 · 30일 무료 체험',cta:'ent'}};
function plLoc(){return (function(){try{return !!window.__CDP||!!(window.__SL&&window.__SL.me&&(window.__SL.me()||{}).lc)}catch(e){return false}})()}   // (v213) O86 엔진이 __LOCAL__ 로 도는 곳(새 구조 __CDP · 폰 안 모드 lc)
function plCheap(){try{return window.__SUB&&typeof window.__SUB.cheap==='function'?String(window.__SUB.cheap()||''):''}catch(e){return ''}}
function plNote(){if(!plLoc())return '가장 싼 구독 가격은 구독 화면에서 보여 줘요. ';const c=plCheap();return c?'가장 싼 구독: '+c+'. ':''}
const PL_CMP_W=[['저장','구글 계정 · 내 드라이브','구글 계정 · 내 드라이브'],['백업','손으로 [지금 백업] · [파일로 받기]','자동 백업'],['서류·서식','한 달 횟수 한도 안에서','횟수 없이'],['캘린더','안 됨','구글 캘린더 연동'],['같이 쓰기','안 됨','맞교대 · 팀 구독'],['광고','화면 아래 광고 띠','광고 없음']];function plCmp(){if(plLoc()&&plIsWeb())return PL_CMP_W;return plLoc()?PL_CMP.filter(x=>x[0]!=='알림'):PL_CMP}   // (12/19 v26zs_i2) 새 구조 웹: 결정 3절 사실(무료도 내 드라이브 · 자동 백업·캘린더·횟수 없음·광고 없음은 구독 · 팀은 팀 구독) · 숫자 없음
function plSw(s,a,b){return String(s).split(a).join(b)}
function plIsWeb(){try{return !!window.__CDP}catch(e){return false}}function plWeb(k,o){if(!o||!plLoc()||(k!=='personal'&&k!=='team'))return o;o=Object.assign({},o);if(k==='team'){o.who=plSw(o.who,' · 단지 50·100인','');o.lim=(o.lim||[]).map(x=>x[0]==='같이 쓰는 인원'?[x[0],'2 · 5 · 10 · 20명',x[2]]:x);o.over=plSw(o.over,'50·100인은 단지 대표 계정을 써 주세요. 100인은 구글 워크스페이스가 필요해요(비상 메일 한 번이 일반 계정 하루 한도 100명을 다 써요). ','');return o}if(!plIsWeb())return o;o.head='구글 계정으로 시작,<br>내 드라이브에 저장';o.sub=plSw(o.sub,'설치·가입 없이 이 기기 안에 내 현장을 만들어 바로 써요.','구글 계정으로 시작해 내 드라이브에 현장을 만들어 바로 써요.');o.how='자료는 내 구글 드라이브의 앱 전용 공간에 저장돼요. 백업 파일도 직접 받아 둘 수 있어요. 구독하면 자동 동기화와 맞교대가 돼요. 어느 쪽이든 자료는 개발자 서버로 오지 않아요.';o.feats=(o.feats||[]).filter(x=>x.indexOf('폰 안에서는')!==0);o.lim=(o.lim||[]).map(x=>x[0]==='쓰는 사람'?[x[0],'1명 · 내 구글 계정','같이 쓰려면 맞교대·팀 구독']:x[0]==='저장 공간'?[x[0],'내 구글 드라이브','사진이 많으면 드라이브 용량을 같이 써요']:x);o.over='자료는 내 구글 계정에 있어서 폰을 바꿔도 같은 계정으로 열면 돼요. 백업 파일을 한 부 받아 두면 더 안전해요.';o.price=plSw(o.price,'무료 · 폰 안에 저장 · 혼자 쓰더라도 구글 저장이 필요하면','무료 · 내 드라이브에 저장 · 자동 동기화가 필요하면');return o}function plDoc(k){return plWeb(k,plDoc0(k))}function plDoc0(k){const d=PL_DOC[k];if(!d||!plLoc()||(k!=='personal'&&k!=='team'))return d;const c=plCheap(),o=Object.assign({},d);
 if(k==='personal'){o.how=plSw(d.how,'메일 알림·캘린더·맞교대가 돼요','맞교대가 돼요');o.feats=d.feats.map(x=>plSw(x,'AI·메일·캘린더가 안 돼요','AI가 안 돼요'));
  o.lim=d.lim.map(x=>x[0]==='알림'?[x[0],x[1],plSw(x[2],' · 메일·캘린더는 구독','')]:x);o.price=plSw(d.price,'가장 싼 구독(맞교대 2인)으로',c?'가장 싼 구독('+c+')으로':'구독으로');return o}
 const ST='직원은 자기 구글 계정으로 들어와 팀 파일을 고르면 돼요';
 o.sub=plSw(plSw(d.sub,'자동으로 백업되고, 메일 알림·캘린더가 돼요.','자동으로 백업돼요.'),'직원은 링크(QR)로 바로 들어와 업무공유·인수인계를 같이 써요.',ST+'. 업무공유·인수인계를 같이 써요.');
 o.how=plSw(d.how,'직원은 앱 설치·가입 없이 링크로 참여해요.',ST+'.');
 o.feats=d.feats.filter(x=>x.indexOf('메일 알림 · 캘린더 연동')!==0&&x.indexOf('알림 방법: 종류마다 메일')!==0);
 o.lim=d.lim.filter(x=>x[0]!=='메일 보내기').map(x=>x[0]==='같이 쓰는 인원'?[x[0],x[1],plSw(x[2],' · 직원은 앱 설치 없이 링크로','')]:x);
 const i=d.price.indexOf('구독이 끝나도');o.price=(c?'가장 싼 구독: '+c+' · ':'')+'정확한 가격은 구독 화면(스토어)에 나와요'+(i>=0?' · '+d.price.slice(i):'');return o}
const PL_ORDER=['personal','team','site','corp'];
let PL_ENV=null,PL_CUR='personal';
function plMine(){const e=PL_ENV;if(!e)return '';if(e.ent)return e.hq?'corp':'site';if(e.hq)return 'corp';if(e.plan==='팀'||e.members>1)return 'team';return 'personal'}
function plCss(){if(document.getElementById('pl-css'))return;const s=document.createElement('style');s.id='pl-css';s.textContent=
'#pl-ov{position:fixed;inset:0;background:#F4F7F6;z-index:9999;overflow:auto;font-family:-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#1A2B2A;-webkit-text-size-adjust:100%}'+
'#pl-ov .pl-top{position:sticky;top:0;background:#134E4A;color:#fff;padding:12px 14px 0;z-index:2}'+
'#pl-ov .pl-h{display:flex;align-items:center;justify-content:space-between}#pl-ov .pl-h b{font-size:17px}#pl-ov .pl-x{background:none;border:0;color:#fff;font-size:21px;padding:0 4px}'+
'#pl-ov .pl-tabs{display:flex;gap:4px;margin-top:10px}#pl-ov .pl-tab{flex:1;border:0;border-radius:12px 10px 0 0;padding:9px 2px;font-size:14px;font-weight:700;background:#0F3F3B;color:#A7D3CE}#pl-ov .pl-tab.on{background:#F4F7F6;color:#134E4A}'+
'#pl-ov .pl-b{padding:14px 14px 40px;max-width:640px;margin:0 auto}#pl-ov .pl-hero{background:linear-gradient(135deg,#134E4A,#1F7A72);color:#fff;border-radius:16px;padding:18px 16px}'+
'#pl-ov .pl-who{font-size:12.5px}#pl-ov .pl-hero h2{font-size:21px;line-height:1.3;margin:6px 0 8px;color:#fff}#pl-ov .pl-hero p{margin:0;font-size:14px;line-height:1.55;opacity:.95}'+
'#pl-ov .pl-me{display:inline-block;background:#FDE68A;color:#713F12;font-size:12.5px;font-weight:700;border-radius:20px;padding:2px 9px;margin-bottom:6px}'+
'#pl-ov .pl-c{background:#fff;border-radius:16px;padding:13px 14px;margin-top:12px;box-shadow:0 1px 2px rgba(0,0,0,.05)}#pl-ov .pl-c h3{font-size:15px;margin:0 0 8px;color:#134E4A}'+
'#pl-ov .pl-f{display:grid;grid-template-columns:1fr 1fr;gap:6px}#pl-ov .pl-f div{background:#EEF6F5;border-radius:9px;padding:8px;font-size:12.5px;line-height:1.4}'+
'#pl-ov .pl-l{width:100%;border-collapse:collapse}#pl-ov .pl-l td{border-top:1px solid #E5ECEB;padding:8px 2px;vertical-align:top;font-size:12.5px}#pl-ov .pl-l tr:first-child td{border-top:0}'+
'#pl-ov .pl-l .k{color:#4B5F5D;width:31%}#pl-ov .pl-l .v{font-weight:700;font-size:14px}#pl-ov .pl-l .n{display:block;color:#4B5563;font-size:12.5px;font-weight:400;margin-top:2px;line-height:1.4}'+
'#pl-ov .pl-t{font-size:12.5px;line-height:1.55;color:#33504D;margin:0}#pl-ov .pl-go{display:block;width:100%;border:0;border-radius:12px;background:#134E4A;color:#fff;font-size:15px;font-weight:700;padding:14px;margin-top:14px}'+
'#pl-ov .pl-flow{display:flex;gap:4px;align-items:center;font-size:12.5px;color:#33504D;flex-wrap:wrap}#pl-ov .pl-flow span{background:#EEF6F5;border-radius:8px;padding:4px 7px}#pl-ov .pl-flow span.on{background:#134E4A;color:#fff}'+
'#pl-ov .pl-src{font-size:12.5px;color:#4B5563;line-height:1.5;margin-top:12px}';document.head.appendChild(s)}
function plE(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])}
function planOpen(tab){plCss();PL_CUR=tab||PL_CUR;let o=document.getElementById('pl-ov');if(!o){o=document.createElement('div');o.id='pl-ov';document.body.appendChild(o)}plDraw();
 const f=window.ajRun||window.run;if(!PL_ENV&&typeof f==='function'){try{f('payPlans',{},r=>{PL_ENV=(r&&r.env)||{};PL_ENV.plan=r&&r.sub&&r.sub.on?r.sub.plan:'';if(!tab){const m=plMine();if(m)PL_CUR=m}plDraw()})}catch(e){}}}
function planClose(){const o=document.getElementById('pl-ov');if(o)o.remove()}
function planTab(k){PL_CUR=k;plDraw();const o=document.getElementById('pl-ov');if(o)o.scrollTop=0}
function plDraw(){const o=document.getElementById('pl-ov');if(!o)return;const d=plDoc(PL_CUR),mine=plMine();
 let h='<div class="pl-top"><div class="pl-h"><b>📘 시설ERP — 버전 안내</b><button class="pl-x" onclick="planClose()" aria-label="닫기">×</button></div><div class="pl-tabs" role="tablist">'+PL_ORDER.map(k=>'<button class="pl-tab'+(k===PL_CUR?' on':'')+'" role="tab" aria-selected="'+(k===PL_CUR)+'" onclick="planTab(\''+EJ(k)+'\')">'+PL_DOC[k].name+'</button>').join('')+'</div></div><div class="pl-b">';
 h+='<div class="pl-hero">'+(mine===PL_CUR?'<span class="pl-me">✔ 지금 쓰는 버전</span><br>':'')+'<div class="pl-who">'+d.ic+' '+plE(d.who)+'</div><h2>'+d.head+'</h2><p>'+plE(d.sub)+'</p></div>';
 if(PL_CUR==='personal'||PL_CUR==='team')h+='<div class="pl-c"><h3>무료와 구독</h3><table class="pl-l"><tr><td class="k"></td><td><span class="v">무료</span></td><td><span class="v">구독</span></td></tr>'+plCmp().map(x=>'<tr><td class="k">'+plE(x[0])+'</td><td>'+plE(x[1])+'</td><td>'+plE(x[2])+'</td></tr>').join('')+'</table><p class="pl-t" style="margin-top:8px">'+plNote()+'무료 기간에는 모두 무료이고, 바뀌기 30일 전에 알려 드려요.</p></div>';
 h+='<div class="pl-c"><h3>이런 걸 해요</h3><div class="pl-f">'+d.feats.map(x=>'<div>'+plE(x)+'</div>').join('')+'</div></div>';
 h+='<div class="pl-c"><h3>사용한도</h3><table class="pl-l">'+d.lim.map(x=>'<tr><td class="k">'+plE(x[0])+'</td><td><span class="v">'+plE(x[1])+'</span>'+(x[2]?'<span class="n">'+plE(x[2])+'</span>':'')+'</td></tr>').join('')+'</table><p class="pl-t" style="margin-top:8px">'+plE(d.over)+'</p></div>';
 h+='<div class="pl-c"><h3>어떻게 돌아가요</h3><p class="pl-t">'+plE(d.how)+'</p></div>';
 h+='<div class="pl-c"><h3>원스톱으로 커져요</h3><div class="pl-flow">'+PL_ORDER.map((k,i)=>(i?'→':'')+'<span'+(k===PL_CUR?' class="on"':'')+'>'+PL_DOC[k].name+'</span>').join('')+'</div><p class="pl-t" style="margin-top:8px">같은 앱, 같은 화면, 같은 사용법. 혼자 쓰다가 직원이 늘면 부서용, 단지가 커지면 사무실 PC 서버, 지점이 늘면 본사에서 한 화면으로 묶어요.</p></div>';
 {const bt=typeof betaOn==='function'&&betaOn(),bp=bt&&!(plLoc()&&!plCheap());h+='<div class="pl-c"><h3>요금'+(bp?' <span class="bt-tag">정식 출시 후 예정</span>':'')+'</h3>'+(bt?'<p class="pl-t" style="margin-bottom:6px"><b>베타 기간에는 모든 기능이 무료예요.</b>'+(bp?' 아래는 정식 출시 후 예정 가격이에요.':'')+'</p>':'')+'<p class="pl-t">'+plE(d.price)+'</p></div>'}
 const sup=PL_ENV&&PL_ENV.support;
 if(d.cta==='pay'&&typeof payOpen==='function')h+='<button class="pl-go" onclick="planClose();payOpen()">'+(typeof betaOn==='function'&&betaOn()?'베타 안내 보기':'💎 구독 보기')+'</button>';
 else if(d.cta==='ent')h+='<button class="pl-go" onclick="plEnt()">'+(mine===PL_CUR?'✔ 지금 이 버전으로 쓰는 중':'🖥️ 설치 방법 보기')+'</button>';
 h+='<div class="pl-src">사용한도의 구글 수치는 구글 앱스 스크립트 공식 한도(2026년 11월 확인)이며 구글이 바꿀 수 있어요. 시설ERP 수치는 개발 시험 실측값이에요 (톡 3만 줄 현장 · 2코어 시험 서버). 실제 속도는 기기와 인터넷에 따라 달라요.'+(sup?'<br>문의: '+plE(sup):'')+'</div></div>';
 o.innerHTML=h}
function plEnt(){const d=PL_DOC[PL_CUR];if(plMine()===PL_CUR)return;const box=document.querySelector('#pl-ov .pl-b');if(!box)return;const sup=PL_ENV&&PL_ENV.support;
 box.insertAdjacentHTML('beforeend','<div class="pl-c" id="pl-ins"><h3>🖥️ '+plE(d.name)+' 설치 (딸깍 한 번)</h3><p class="pl-t">1. 맥미니(또는 윈도우 PC)를 켜고 시설ERP 기업판을 받아요.<br>2. <b>설치하기</b>를 더블클릭 → 현장 이름과 내 이름만 넣어요.<br>3. 화면에 뜬 <b>QR</b>을 직원 휴대폰으로 찍으면 바로 접속.<br>'+(PL_CUR==='corp'?'4. 지점에서 [현장 설정 → 본사 연결] 코드를 만들어 본사 화면에 붙여 넣어요.<br>':'')+'30일 무료 체험 뒤 라이선스로 이어 써요.'+(sup?'<br>받기·문의: '+plE(sup):'')+'</p></div>');const n=document.getElementById('pl-ins');if(n)n.scrollIntoView({behavior:'smooth'})}

;__lzDone("plans");