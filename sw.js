'use strict';
// Altere a versão do cache quando publicar uma nova versão do aplicativo.
const CACHE='drive-industrial-v0.3.0';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.json','./dados/catalogo.json','./dados/siemens/v20.json','./dados/siemens/g120.json','./dados/siemens/g120c.json','./dados/siemens/mm440.json','./imagens/icon-192.png','./imagens/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('drive-industrial-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;event.respondWith(fetch(event.request).then(async response=>{if(response.ok){const cache=await caches.open(CACHE);await cache.put(event.request,response.clone())}return response}).catch(async()=>{const match=await caches.match(event.request);if(match)return match;if(event.request.mode==='navigate'){const page=await caches.match('./index.html');if(page)return page}return new Response('Conteúdo não disponível offline.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}))});
