// Lưu app + giọng đọc vào máy để học được khi không có mạng.
// Sửa index.html/data.js -> tăng VERSION. Chạy lại build_audio.py -> tăng AUDIO.
const VERSION = "hanngu-v1";
const AUDIO = "hanngu-audio-v1";
const FILES = ["./", "index.html", "data.js", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable.png"];
const PACKS = ["audio/b0.js","audio/b1.js","audio/b10.js","audio/b11.js","audio/b12.js","audio/b13.js","audio/b14.js","audio/b15.js","audio/b16.js","audio/b17.js","audio/b18.js","audio/b2.js","audio/b3.js","audio/b4.js","audio/b5.js","audio/b6.js","audio/b7.js","audio/b8.js","audio/b9.js","audio/hg.js","audio/l1.js","audio/l10.js","audio/l11.js","audio/l12.js","audio/l13.js","audio/l14.js","audio/l15.js","audio/l2.js","audio/l3.js","audio/l4.js","audio/l5.js","audio/l6.js","audio/l7.js","audio/l8.js","audio/l9.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION && k !== AUDIO).map((k) => caches.delete(k)));
    await self.clients.claim();
    // tải sẵn mọi gói giọng đọc (chỉ gói còn thiếu)
    try {
      const c = await caches.open(AUDIO);
      for (const p of PACKS) if (!(await c.match(p))) await c.add(p).catch(() => {});
    } catch (err) { /* mạng lỗi: lần sau thử lại */ }
  })());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // gói giọng đọc: lấy trong máy trước
  if (url.origin === location.origin && url.pathname.includes("/audio/")) {
    e.respondWith(caches.open(AUDIO).then(async (c) => {
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    }));
    return;
  }
  // phông chữ Google: lưu lại để dùng khi mất mạng
  if (/fonts\.(googleapis|gstatic)\.com/.test(url.host)) {
    e.respondWith(caches.open(VERSION).then(async (c) => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      c.put(req, res.clone());
      return res;
    }).catch(() => Response.error()));
    return;
  }
  if (url.origin !== location.origin) return;
  // còn lại: có mạng lấy bản mới, mất mạng dùng bản đã lưu
  e.respondWith(
    fetch(req)
      .then((res) => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
  );
});
