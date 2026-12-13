/* VJSHOW · service worker del «modo feria»: guarda la app, las imágenes, las fuentes y las librerías para usarla sin internet */
const CACHE = 'vjshow-feria-v20.7';   // v20.7
const CDN = /(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|unpkg\.com|cdnjs\.cloudflare\.com)$/;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('vjshow-feria-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));   // v15.9 · se borran las copias de versiones anteriores
/* v12.6 · sin caché: lo de la propia app se pide al servidor revalidando, sin pasar por la copia del navegador */
const SIN = { cache: 'no-cache', credentials: 'same-origin' };
/* v20.0 · en la primera visita la app vuelve a pedir lo ya cargado para guardarlo (cache: 'force-cache'): se toma de la caché del navegador, sin bajarlo otra vez */
const MODO = r => r.cache === 'force-cache' ? { cache: 'force-cache', credentials: 'same-origin' } : SIN;
/* v20.7 · la comprobación de versión pide index.html?v=<hora> cada 2 min: se guarda siempre bajo la misma clave (sin ?v=) para que la caché no crezca */
const put = (req, res) => { try { const u = new URL(req.url); if (u.origin === self.location.origin && u.search && /\/$|\.html$/.test(u.pathname)) { u.search = ''; req = new Request(u.href); } } catch (x) {} return caches.open(CACHE).then(c => c.put(req, res)).catch(() => {}); };
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), same = u.origin === self.location.origin;
  if (!same && !CDN.test(u.hostname)) return;   // vídeos en línea, traducción y señalización del móvil: siempre por red
  if (same && (r.mode === 'navigate' || /\/$|\.html$|\.json$/.test(u.pathname))) {   // v15.9 · los .json (lista de fondos) también primero por red   // la app: primero la red (para recibir actualizaciones) y, sin conexión, la copia guardada
    e.respondWith(fetch(r.url, MODO(r)).then(res => { if (res.ok) put(r, res.clone()); return res; })   // v12.6 · sin caché del navegador
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match(new URL('./', self.registration.scope).href)).then(m => m || caches.match(new URL('index.html', self.registration.scope).href))));
    return;
  }
  // resto: la copia guardada al instante y se actualiza en segundo plano
  e.respondWith(caches.match(r).then(m => { const net = (same ? fetch(r.url, MODO(r)) : fetch(r)).then(res => { if (res && (res.ok || res.type === 'opaque')) put(r, res.clone()); return res; }); if (m) { net.catch(() => {}); return m; } return net; }));
});
self.addEventListener('message', e => {
  const d = e.data || {}, port = e.ports && e.ports[0]; if (d.t !== 'pre' || !Array.isArray(d.urls)) return;
  e.waitUntil((async () => {
    const c = await caches.open(CACHE); let ok = 0, done = 0; const urls = d.urls.slice(), n = urls.length;
    const one = async u => { try { const res = await fetch(u, { cache: 'reload', mode: new URL(u, self.location.href).origin === self.location.origin ? 'same-origin' : 'cors' }); if (!res.ok) return;
        if (/fonts\.googleapis\.com/.test(u)) { const css = await res.clone().text(); (css.match(/url\((https:[^)]+)\)/g) || []).forEach(m => urls.push(m.slice(4, -1))); }
        await c.put(u, res); ok++; } catch (x) {} };
    while (urls.length) { const batch = urls.splice(0, 6); await Promise.all(batch.map(one)); done += batch.length; if (port) port.postMessage({ t: 'prog', done, n: Math.max(n, done + urls.length), ok }); }
    if (port) port.postMessage({ t: 'fin', ok });
  })());
});
