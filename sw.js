self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let data = { title: 'Petro Crose', body: 'يوجد تنبيه جديد في الصيانة أو المخزون' };
  try {
    if (e.data) data = Object.assign(data, e.data.json());
  } catch (err) {
    try { data.body = e.data.text(); } catch (_) {}
  }
  const opts = {
    body: data.body || '',
    icon: 'icon-192.png',
    badge: 'badge-96.png',
    tag: 'petrocrose-push-' + Date.now(),
    renotify: true,
    requireInteraction: true,
    silent: false,
    vibrate: [250, 100, 250, 100, 250]
  };
  e.waitUntil(self.registration.showNotification(data.title || 'Petro Crose', opts));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      if (list.length) return list[0].focus();
      return self.clients.openWindow('./');
    })
  );
});
