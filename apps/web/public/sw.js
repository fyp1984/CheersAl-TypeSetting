const CACHE_NAME = 'cheersai-typesetting-v3'
const scopeUrl = new URL(globalThis.registration?.scope || globalThis.location.href)
const basePath = scopeUrl.pathname.endsWith('/') ? scopeUrl.pathname : `${scopeUrl.pathname}/`
const APP_SHELL = [basePath, `${basePath}CheersAI-Logo.png`, `${basePath}manifest.webmanifest`, `${basePath}sw.js`]

globalThis.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)))
  globalThis.skipWaiting()
})

globalThis.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))),
  )
  globalThis.clients.claim()
})

globalThis.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET')
    return
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then((response) => {
      const cloned = response.clone()
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, cloned))
      return response
    }).catch(() => caches.match(basePath))),
  )
})
