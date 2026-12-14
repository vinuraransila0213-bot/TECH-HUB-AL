/* TECH HUB AL - adds the shared theme (theme.js) to every unit page automatically. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.mode !== 'navigate') return;
  if (!/\/(sft|et|ict)-unit\d+\.html$/.test(new URL(r.url).pathname)) return;
  e.respondWith(fetch(r).then(function (res) {
    var ct = res.headers.get('content-type') || '';
    if (!res.ok || ct.indexOf('text/html') < 0) return res;
    return res.clone().text().then(function (t) {
      if (t.indexOf('theme.js') > -1 || !/<\/head>/i.test(t)) return res;
      var out = t.replace(/<\/head>/i, function () { return '<script src="theme.js"></script></head>'; });
      return new Response(out, { status: res.status, statusText: res.statusText, headers: { 'content-type': ct } });
    }).catch(function () { return res; });
  }));
});
