



var V = '75354aa55e', C = 'sisul-' + V, CORE = ["./","rt.js?v=276ab395b0","manifest.json","icon.svg","icon-192.png","sisulsans.woff2"], ALL = ["./","rt.js?v=276ab395b0","manifest.json","icon.svg","icon-192.png","sisulsans.woff2","admin.css?v=2df9e50ae4","admin.ui.js?v=3ec6ec79a6","admin.ui.m.js?v=c5d8d16fd4","admin.js?v=b66ba52c40","admin.m.js?v=f51f8f6de8","admin.lz-plans.js?v=136230e96b","admin.lz-pay.js?v=c6215537e7","admin.lz-card.js?v=e449d7fd08","admin.lz-who.js?v=c04cdf95ca","admin.lz-ai.js?v=e9ddc54a59","admin.lz-lv.js?v=48812b37a8","admin.lz-mcal.js?v=16408f1140","admin.lz-ntf.js?v=ca1915aed2","admin.m.lz-plans.js?v=136230e96b","admin.m.lz-pay.js?v=c6215537e7","admin.m.lz-card.js?v=e449d7fd08","admin.m.lz-who.js?v=c04cdf95ca","admin.m.lz-ai.js?v=e9ddc54a59","admin.m.lz-lv.js?v=48812b37a8","admin.m.lz-mcal.js?v=16408f1140","admin.m.lz-ntf.js?v=ca1915aed2","team.css?v=cbe9b16cc6","team.ui.js?v=33891c4321","team.ui.m.js?v=2d25b671ca","team.js?v=df91fee126","team.m.js?v=05692078a5","team.lz-plans.js?v=136230e96b","team.lz-meet.js?v=de178985a9","team.lz-pay.js?v=c6215537e7","team.lz-card.js?v=e449d7fd08","team.lz-who.js?v=c04cdf95ca","team.lz-guide.js?v=2c0e780da3","team.lz-lv.js?v=298c0ae2fb","team.lz-ntf.js?v=a9e81241f2","team.lz-ai.js?v=e9ddc54a59","team.lz-share.js?v=288eb2fd0a","team.lz-mcal.js?v=16408f1140","team.lz-tel.js?v=bd9274cc2f","team.m.lz-plans.js?v=136230e96b","team.m.lz-meet.js?v=de178985a9","team.m.lz-pay.js?v=c6215537e7","team.m.lz-card.js?v=e449d7fd08","team.m.lz-who.js?v=c04cdf95ca","team.m.lz-guide.js?v=2c0e780da3","team.m.lz-lv.js?v=298c0ae2fb","team.m.lz-ntf.js?v=a9e81241f2","team.m.lz-ai.js?v=e9ddc54a59","team.m.lz-share.js?v=288eb2fd0a","team.m.lz-mcal.js?v=16408f1140","team.m.lz-tel.js?v=bd9274cc2f","start.js?v=ce1805e080","vendor.js?v=7d2d4cb9a2","sx.js?v=8153887ab2","sub.js?v=edc6101d73","lc.js?v=324f0d57fb","page.css?v=3ddf049bcc","cd.js?v=6d211e4f8d","look.js?v=33225f5569","help.html?v=dff3beab6c","delete.html?v=7be617cea4","privacy.html?v=494fd34547","terms.html?v=a86cb3faf6","sample.html?v=79d5caf282","news.html?v=b89fbcf6a6","write.html?v=4bff6e2c27","office.html?v=8008209a7b","hz.html?v=effa88f5ad","ads.txt?v=4597a85d6a","help.html","delete.html","privacy.html","terms.html","sample.html","news.html","write.html","office.html","hz.html","ads.txt"];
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
self.addEventListener('message', function (e) {
  var w = e.data && e.data.warm; if (!Array.isArray(w)) return;
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all(w.filter(function (u) { return ALL.indexOf(u) >= 0; }).map(function (u) { return c.match(u).then(function (h) { return h || c.add(u).catch(function () {}); }); }));
  }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;

  if (r.method === 'POST') {
    var su = new URL(r.url); if (su.origin !== self.location.origin || su.pathname !== SCOPE || !/[?&]share=1/.test(su.search)) return;
    e.respondWith(r.formData().then(function (f) {
      var j = { title: String(f.get('title') || '').slice(0, 300), text: String(f.get('text') || '').slice(0, 4000), url: String(f.get('url') || '').slice(0, 600) };
      return caches.open('sl-share').then(function (c) { return c.put(new URL('./__share', self.location.href).href, new Response(JSON.stringify(j), { headers: { 'Content-Type': 'application/json' } })); });
    }).catch(function () {}).then(function () { return Response.redirect(new URL('./?sc=memo&shr=1', self.location.href).href, 303); }));
    return;
  }
  if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== self.location.origin || u.pathname.indexOf(SCOPE) !== 0) return;
  if (/\/sw\.js$/.test(u.pathname)) return;
  if (/\/lawtest\.html$/.test(u.pathname)) return;
  if (u.pathname.indexOf(SCOPE + 'form/') === 0) return;

  if (r.mode === 'navigate' && u.pathname !== SCOPE && u.pathname !== SCOPE + 'index.html') return;
  var key = r.mode === 'navigate' ? new Request(new URL('./', self.location.href).href) : r;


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
      var net = fetch(r.mode === 'navigate' ? key.url : r, { cache: 'no-cache' }).then(function (n) { if (n && n.status === 200 && n.type === 'basic' && mine(key.url)) c.put(key, n.clone()); return n; });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net;
    });
  }));
});
