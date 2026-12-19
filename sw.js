// 시설ERP 바깥 화면 서비스 워커 — build_pages.js 가 버전·파일 목록을 채움
//  · 같은 출처의 화면 파일만 다룸 (서버 호출 = 다른 출처·POST 는 손대지 않음, 저장도 안 함)
//  · 화면 파일: 저장해 둔 것을 바로 주고 뒤에서 새로 받아 둠 (stale-while-revalidate)
//  · 새 버전이 올라오면 설치 때 예전에 쓰던 화면 파일을 새 버전으로 미리 받아 둠 → 다음 열 때도 바로 뜸
var V = '1578c4e0b4', C = 'sisul-' + V, CORE = ["./","rt.js?v=61c887f6d6","manifest.json","icon.svg","icon-192.png","sisulsans.woff2"], ALL = ["./","rt.js?v=61c887f6d6","manifest.json","icon.svg","icon-192.png","sisulsans.woff2","admin.css?v=2df9e50ae4","admin.ui.js?v=62ff8b05ed","admin.ui.m.js?v=95c1c21fb4","admin.js?v=009ee1d6dd","admin.m.js?v=36692b3578","admin.lz-plans.js?v=27498e4704","admin.lz-pay.js?v=e9bd07ab89","admin.lz-card.js?v=e449d7fd08","admin.lz-who.js?v=64a342dc0c","admin.lz-ai.js?v=00c5f7e20c","admin.lz-lv.js?v=48812b37a8","admin.lz-mcal.js?v=16408f1140","admin.m.lz-plans.js?v=27498e4704","admin.m.lz-pay.js?v=e9bd07ab89","admin.m.lz-card.js?v=e449d7fd08","admin.m.lz-who.js?v=64a342dc0c","admin.m.lz-ai.js?v=00c5f7e20c","admin.m.lz-lv.js?v=48812b37a8","admin.m.lz-mcal.js?v=16408f1140","team.css?v=d9196b504a","team.ui.js?v=eea76cf33c","team.ui.m.js?v=f14e5a35ae","team.js?v=c90ef1ef72","team.m.js?v=d4ccd09afb","team.lz-plans.js?v=27498e4704","team.lz-meet.js?v=7dcc2964eb","team.lz-pay.js?v=e9bd07ab89","team.lz-card.js?v=e449d7fd08","team.lz-who.js?v=64a342dc0c","team.lz-guide.js?v=2c0e780da3","team.lz-lv.js?v=298c0ae2fb","team.lz-ntf.js?v=dcf991667e","team.lz-ai.js?v=00c5f7e20c","team.lz-share.js?v=288eb2fd0a","team.lz-mcal.js?v=16408f1140","team.m.lz-plans.js?v=27498e4704","team.m.lz-meet.js?v=7dcc2964eb","team.m.lz-pay.js?v=e9bd07ab89","team.m.lz-card.js?v=e449d7fd08","team.m.lz-who.js?v=64a342dc0c","team.m.lz-guide.js?v=2c0e780da3","team.m.lz-lv.js?v=298c0ae2fb","team.m.lz-ntf.js?v=dcf991667e","team.m.lz-ai.js?v=00c5f7e20c","team.m.lz-share.js?v=288eb2fd0a","team.m.lz-mcal.js?v=16408f1140","start.js?v=2b1f64c78f","vendor.js?v=426263135a","sx.js?v=0db1d55095","sub.js?v=d14b7a64f0","lc.js?v=b4151eeaaa","page.css?v=3ddf049bcc","cd.js?v=e30b90eee7","look.js?v=d7935e931e","help.html?v=66d122aabc","delete.html?v=1383b75955","privacy.html?v=b7364a2c58","terms.html?v=6d206ff0b8","sample.html?v=45c3f5605f","write.html?v=3a8e9fe548","ads.txt?v=4597a85d6a","help.html","delete.html","privacy.html","terms.html","sample.html","write.html","ads.txt"];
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
  var r = e.request; if (r.method !== 'GET') return;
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
