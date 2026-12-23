// Offline shell + reminders. The site shares its origin with the chat, so only caches named vit-* belong to us.
const CACHE = "vit-shell-v1";
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE), res = await fetch("./index.html", { cache: "no-cache" }), html = await res.clone().text();
    await c.put("./index.html", res);
    const files = [...html.matchAll(/(?:src|href)="(?:\.\/)?((?:assets\/|icon-|manifest)[^"]+)"/g)].map((m) => "./" + m[1]);
    await Promise.allSettled(files.map((f) => c.add(f)));
  })());
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("vit-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try { const res = await fetch(r); if (res.ok) c.put(r, res.clone()); return res; }
    catch (err) { const hit = (await c.match(r)) ?? (r.mode === "navigate" ? await c.match("./index.html") : undefined); if (hit) return hit; throw err; }
  })());
});
self.addEventListener("push", (e) => {
  let d = { title: "Витаминки", body: "Пора пить витаминки" };
  try { if (e.data) d = { ...d, ...e.data.json() }; } catch { /* plain text */ }
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title, { body: d.body, icon: "icon-192.png", badge: "icon-192.png", tag: "vit", renotify: true }),
    self.navigator.setAppBadge?.(1).catch(() => {}),
  ]));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const wins = (await self.clients.matchAll({ type: "window", includeUncontrolled: true })).filter((w) => w.url.startsWith(self.registration.scope));
    return wins.length ? wins[0].focus() : self.clients.openWindow("./");
  })());
});
