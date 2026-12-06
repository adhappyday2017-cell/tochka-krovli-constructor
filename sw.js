// Written by standalone/offline.mjs after the build — do not edit
const C = 'tkc-d768e7ceec15';
const FILES = ["./","assets/Ceh.astro_astro_type_script_index_0_lang.B-FvLZyb.js","assets/Constructor.astro_astro_type_script_index_0_lang.AhAKsSxR.js","assets/Shell.astro_astro_type_script_index_0_lang.D1cowzb8.js","assets/brand-pdf.Bm5ucDeZ.js","assets/brand.BoEvZROu.js","assets/compare-view.cKhQxHJu.js","assets/estimate-view.DZ_QxbKB.js","assets/export-xlsx.BRCVrGBm.js","assets/facade-svg.3uKMG8ow.js","assets/facade-ui.CErY_XNV.js","assets/fence-svg.D62Prjpl.js","assets/fence-ui.CMNuwISZ.js","assets/fira-xc-800.D85NtROQ.ttf","assets/free-slope-svg.Dy5tTqaH.js","assets/golos-400.DzGMQyEj.ttf","assets/golos-700.BlC309AU.ttf","assets/golos-var.msv8bE4I.woff2","assets/index.astro_astro_type_script_index_0_lang.BMyRm9Tc.js","assets/model.CmTQbYJL.js","assets/onest-400-700.COi_TGKN.woff2","assets/pdf-of-calc.CjZruvuT.js","assets/pdf.BSkjMRrZ.js","assets/pdf.vKU625pu.js","assets/preload-helper.DUiUsQlT.js","assets/print.Dby0n3o_.js","assets/rolldown-runtime.DK3Fl9T5.js","assets/send-check-ui.BHqaZaPp.js","assets/slope-view.PSEXfesH.js","assets/store.CPiBTwTa.js","assets/store.DdVYO1_H.js","assets/text-width.CHkYyhc7.js","assets/to-ceh.DFzoae_D.js","assets/unbounded-400-700.BDid6PbA.woff2","assets/unused.Gxv9UHE7.js","assets/view-util.CsIcWtp7.js","ceh/","constructor/"];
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
