// Written by standalone/offline.mjs after the build — do not edit
const C = 'tkc-46c7fa74beb5';
const FILES = ["./","assets/Ceh.astro_astro_type_script_index_0_lang.C_tGcBiG.js","assets/Constructor.astro_astro_type_script_index_0_lang.BXCBbAcG.js","assets/Shell.astro_astro_type_script_index_0_lang.D1cowzb8.js","assets/brand-pdf.D89vikH_.js","assets/brand.BoEvZROu.js","assets/compare-view.BNk6jzO5.js","assets/estimate-view.CO4aBZOg.js","assets/export-xlsx.BsSLIRle.js","assets/facade-svg.Dx36Z1V9.js","assets/facade-ui.B_dci5pX.js","assets/fence-svg.Dng_sMM-.js","assets/fence-ui.CFIM9ra3.js","assets/fira-xc-700.C51gDs44.woff2","assets/fira-xc-800.D85NtROQ.ttf","assets/fira-xc-800.IqQiybQf.woff2","assets/free-slope-svg.6w0TrJ6A.js","assets/golos-400.DzGMQyEj.ttf","assets/golos-700.BlC309AU.ttf","assets/golos-var.msv8bE4I.woff2","assets/index.astro_astro_type_script_index_0_lang.CeyaUWWb.js","assets/model.DiteiaJ3.js","assets/pdf-of-calc.8C3OgMdI.js","assets/pdf.B6Ton8uJ.js","assets/pdf.CAsqD8qo.js","assets/preload-helper.BeunlxsJ.js","assets/print.BdzCq_dn.js","assets/rolldown-runtime.DK3Fl9T5.js","assets/send-check-ui.DI9jyzFE.js","assets/slope-view.DLbuUb-o.js","assets/store.CaAkKjyP.js","assets/store.Qx9lQw0y.js","assets/text-width.CHkYyhc7.js","assets/to-ceh.BGftVQmb.js","assets/unused.Gxv9UHE7.js","assets/view-util.Bql7_25S.js","ceh/","constructor/"];
const scope = () => new URL(self.registration.scope);
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new URL(f, scope()).href))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('tkc-') && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
const page = async (u) => {
  const c = await caches.open(C);
  const path = u.origin + u.pathname;
  return (await c.match(path)) || (await c.match(path.replace(/\/?$/, '/'))) || (await c.match(path.replace(/\/?$/, '/') + 'index.html')) || (await c.match(new URL('index.html', scope()).href));
};
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || !u.pathname.startsWith(scope().pathname)) return;
  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r)
        .then((res) => {
          if (res.ok) {
            const cp = res.clone();
            caches.open(C).then((c) => c.put(u.origin + u.pathname, cp));
          }
          return res;
        })
        .catch(async () => (await page(u)) || Response.error()),
    );
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then((m) => m || fetch(r)));
});
