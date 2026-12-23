/*
 * The part of the admin app that stays on the phone. It wakes up when an alert comes in, also when
 * the app is closed, shows it, and opens the right lead when it is tapped. It keeps no leads on the
 * phone: the app always shows what is in the database now, or says that there is no connection.
 */

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

const openApps = () => self.clients.matchAll({ type: "window", includeUncontrolled: true });

self.addEventListener("push", (event) => {
  const { notification, app_badge: badge } = event.data.json();
  // Only the page, so it always opens on the site the app itself came from.
  const page = new URL(notification.navigate).pathname;

  event.waitUntil(
    Promise.all([
      self.registration.showNotification(notification.title, {
        body: notification.body,
        icon: "/admin-192.png",
        data: { page },
      }),
      navigator.setAppBadge?.(badge).catch(() => {}),
      openApps().then((apps) => apps.forEach((app) => app.postMessage({ fresh: true }))),
    ]),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const { page } = event.notification.data;

  event.waitUntil(
    openApps().then(async (apps) => {
      const app = apps.find(({ url }) => new URL(url).pathname.startsWith("/admin"));
      if (!app) return self.clients.openWindow(page);

      await app.focus();
      app.postMessage({ open: page });
    }),
  );
});

const noConnection = `<!doctype html>
<html lang="en">
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>No connection</title>
  <style>
    body { display: grid; align-content: center; justify-items: start; gap: 0.75rem; min-height: 90vh;
      margin: 0; padding: 0 1.5rem; font: 1.0625rem/1.5 system-ui, sans-serif; color: #13231a; }
    h1 { margin: 0; font-size: 1.75rem; font-weight: 400; }
    p { margin: 0; color: #55665b; }
    button { min-height: 3.125rem; margin-top: 0.75rem; padding: 0 1.5rem; border: 0;
      border-radius: 999px; background: #2a7d50; font: inherit; color: #fff; }
  </style>
  <h1>No connection</h1>
  <p>Your leads are safe. They open as soon as you are online again.</p>
  <button onclick="location.reload()">Try again</button>
  <script>addEventListener("online", () => location.reload());</script>
</html>`;

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;

  event.respondWith(
    fetch(event.request).catch(
      () => new Response(noConnection, { headers: { "Content-Type": "text/html" } }),
    ),
  );
});
