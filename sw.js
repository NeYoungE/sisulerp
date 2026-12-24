// 시설ERP 바깥 화면 서비스 워커 — build_pages.js 가 버전·파일 목록을 채움
//  · 같은 출처의 화면 파일만 다룸 (서버 호출 = 다른 출처·POST 는 손대지 않음, 저장도 안 함 — 단 12/21 가21 '공유 받기' POST 하나는 기기 저장소에만 둠)
//  · 화면 파일: 저장해 둔 것을 바로 주고 뒤에서 새로 받아 둠 (stale-while-revalidate)
//  · 새 버전이 올라오면 설치 때 예전에 쓰던 화면 파일을 새 버전으로 미리 받아 둠 → 다음 열 때도 바로 뜸
var V = '0e2b415a1e', C = 'sisul-' + V, CORE = ["./","rt.js?v=025cee1a9e","manifest.json","icon.svg","icon-192.png","sisulsans.woff2"], ALL = ["./","rt.js?v=025cee1a9e","manifest.json","icon.svg","icon-192.png","sisulsans.woff2","admin.css?v=2df9e50ae4","admin.ui.js?v=5ad33f1070","admin.ui.m.js?v=383c0feb7c","admin.js?v=0cb229eb58","admin.m.js?v=a8762490ff","admin.lz-plans.js?v=78d301dc41","admin.lz-pay.js?v=c6215537e7","admin.lz-card.js?v=e449d7fd08","admin.lz-who.js?v=c04cdf95ca","admin.lz-ai.js?v=e9ddc54a59","admin.lz-lv.js?v=48812b37a8","admin.lz-mcal.js?v=16408f1140","admin.lz-ntf.js?v=ca1915aed2","admin.m.lz-plans.js?v=78d301dc41","admin.m.lz-pay.js?v=c6215537e7","admin.m.lz-card.js?v=e449d7fd08","admin.m.lz-who.js?v=c04cdf95ca","admin.m.lz-ai.js?v=e9ddc54a59","admin.m.lz-lv.js?v=48812b37a8","admin.m.lz-mcal.js?v=16408f1140","admin.m.lz-ntf.js?v=ca1915aed2","team.css?v=d9196b504a","team.ui.js?v=33891c4321","team.ui.m.js?v=2d25b671ca","team.js?v=b31ddb11cd","team.m.js?v=343449ef8f","team.lz-plans.js?v=78d301dc41","team.lz-meet.js?v=7dcc2964eb","team.lz-pay.js?v=c6215537e7","team.lz-card.js?v=e449d7fd08","team.lz-who.js?v=c04cdf95ca","team.lz-guide.js?v=2c0e780da3","team.lz-lv.js?v=298c0ae2fb","team.lz-ntf.js?v=dcf991667e","team.lz-ai.js?v=e9ddc54a59","team.lz-share.js?v=288eb2fd0a","team.lz-mcal.js?v=16408f1140","team.lz-tel.js?v=ad1eb7ce07","team.m.lz-plans.js?v=78d301dc41","team.m.lz-meet.js?v=7dcc2964eb","team.m.lz-pay.js?v=c6215537e7","team.m.lz-card.js?v=e449d7fd08","team.m.lz-who.js?v=c04cdf95ca","team.m.lz-guide.js?v=2c0e780da3","team.m.lz-lv.js?v=298c0ae2fb","team.m.lz-ntf.js?v=dcf991667e","team.m.lz-ai.js?v=e9ddc54a59","team.m.lz-share.js?v=288eb2fd0a","team.m.lz-mcal.js?v=16408f1140","team.m.lz-tel.js?v=ad1eb7ce07","start.js?v=ce1805e080","vendor.js?v=7d2d4cb9a2","sx.js?v=a0f755217b","sub.js?v=126fd30793","lc.js?v=ec9ae6c132","page.css?v=3ddf049bcc","cd.js?v=9b24833be9","look.js?v=c323a7e19b","help.html?v=a83bd6235b","delete.html?v=7033c8f58a","privacy.html?v=643a059ede","terms.html?v=e742c365f4","sample.html?v=89178e6795","news.html?v=b89fbcf6a6","write.html?v=4bff6e2c27","ads.txt?v=4597a85d6a","help.html","delete.html","privacy.html","terms.html","sample.html","news.html","write.html","ads.txt"];
function base(u) { var x = new URL(u, self.location.href); return x.pathname; }
var SCOPE = new URL('./', self.location.href).pathname;
function mine(u) { var x = new URL(u, self.location.href); if (x.origin !== self.location.origin || x.pathname.indexOf(SCOPE) !== 0) return false; var rel = x.pathname.slice(SCOPE.length) + x.search; return rel === '' || ALL.indexOf(rel) >= 0 || CORE.indexOf(rel) >= 0 || ALL.indexOf('./' + rel) >= 0; }
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) {
    return c.addAll(CORE.map(function (u) { return new Request(u, { cache: 'reload' }); })).then(function () {
      return caches.keys().then(function (ks) {
        var used = {};
        return Promise.all(ks.filter(function (k) { return /^sisul-/.test(k) && k !== C; }).map(function (k) {
          return caches.open(k).then(function (o) { return o.keys(); }).then(function (rs) { rs.forEach(function (r) { used[base(r.url)] = 1; }); });
        })).then(function () {
          var warm = ALL.filter(function (u) { return used[base(u)] && CORE.indexOf(u) < 0; });
          return Promise.all(warm.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); }));
        });
      });
    });
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return /^sisul-/.test(k) && k !== C; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) {   // 화면이 지금 쓰는 파일 목록 → 없으면 저장 (같은 버전 목록에 있는 것만)
  var w = e.data && e.data.warm; if (!Array.isArray(w)) return;
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all(w.filter(function (u) { return ALL.indexOf(u) >= 0; }).map(function (u) { return c.match(u).then(function (h) { return h || c.add(u).catch(function () {}); }); }));
  }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  // (12/21 가21) 다른 앱의 '공유'로 받은 글(manifest share_target · POST ./?share=1): 이 기기 저장소에만 두고 기록 칸이 있는 화면으로 — 서버로 보내지 않음
  if (r.method === 'POST') {
    var su = new URL(r.url); if (su.origin !== self.location.origin || su.pathname !== SCOPE || !/[?&]share=1/.test(su.search)) return;
    e.respondWith(r.formData().then(function (f) {
      var j = { title: String(f.get('title') || '').slice(0, 300), text: String(f.get('text') || '').slice(0, 4000), url: String(f.get('url') || '').slice(0, 600) };
      return caches.open('sl-share').then(function (c) { return c.put(new URL('./__share', self.location.href).href, new Response(JSON.stringify(j), { headers: { 'Content-Type': 'application/json' } })); });
    }).catch(function () {}).then(function () { return Response.redirect(new URL('./?sc=memo&shr=1', self.location.href).href, 303); }));
    return;
  }
  if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== self.location.origin || u.pathname.indexOf(SCOPE) !== 0) return;   // 같은 github.io 의 다른 저장소 경로는 손대지 않음
  if (/\/sw\.js$/.test(u.pathname)) return;
  if (/\/lawtest\.html$/.test(u.pathname)) return;
  if (u.pathname.indexOf(SCOPE + 'form/') === 0) return;   // v12.86 공개 서식 채움 페이지(/form/…)는 화면(index) 대신 그 페이지 그대로 (서비스 워커 손대지 않음)   // v12.81 법제처 시험 페이지는 화면(index) 대신 그 페이지 그대로 (서비스 워커 손대지 않음)
  // 주소창으로 여는 요청이라도 앱 화면 자리(SCOPE 뿌리·index.html)가 아니면 손대지 않고 서버로 그대로 — privacy.html·terms.html·help.html·delete.html·ads.txt·sitemap.xml 등이 앱 화면으로 바뀌지 않게
  if (r.mode === 'navigate' && u.pathname !== SCOPE && u.pathname !== SCOPE + 'index.html') return;
  var key = r.mode === 'navigate' ? new Request(new URL('./', self.location.href).href) : r;   // 화면 열기는 늘 index.html (#… 은 서버로 안 감)
  // (15c P1 · [실] 15a '새 판인데 옛 묶음') 화면 열기(navigate)는 네트워크 먼저 — 2.5초 안에 오면 새 화면(새 rt.js → 새 묶음 주소), 늦거나 끊기면 저장해 둔 화면.
  //  예전처럼 '저장해 둔 것 먼저'면 새 판을 올려도 첫 열기는 옛 index → 옛 rt.js → 옛 admin.m.js 묶음이 떴음. 판이 붙은 묶음 파일(?v=)은 지금처럼 저장해 둔 것 먼저
  if (r.mode === 'navigate') {
    e.respondWith(caches.open(C).then(function (c) {
      var net = fetch(key.url, { cache: 'no-cache' }).then(function (n) { if (n && n.status === 200 && n.type === 'basic') c.put(key, n.clone()); return n; });
      var late = new Promise(function (ok) { var st = typeof setTimeout === 'function' ? setTimeout : null; if (st) st(ok, 2500); });
      return Promise.race([net.then(function (n) { return n && n.status === 200 ? n : null; }, function () { return null; }), late.then(function () { return null; })]).then(function (n) {
        if (n) return n;
        return c.match(key, { ignoreSearch: true }).then(function (hit) { if (hit) { e.waitUntil(net.catch(function () {})); return hit; } return net; });
      });
    }));
    return;
  }
  e.respondWith(caches.open(C).then(function (c) {
    return c.match(key, { ignoreSearch: r.mode === 'navigate' }).then(function (hit) {
      var net = fetch(r.mode === 'navigate' ? key.url : r, { cache: 'no-cache' }).then(function (n) { if (n && n.status === 200 && n.type === 'basic' && mine(key.url)) c.put(key, n.clone()); return n; });   // v12.50 이 화면 파일(같은 출처·200·basic·목록에 있는 것)만 저장
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net;
    });
  }));
});
