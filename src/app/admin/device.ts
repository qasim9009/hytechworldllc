import type { Subscription } from "@/lib/supabase";

/* What the browser has to say about alerts, for the parts of the admin app that need to know. */

export const canAlert = () =>
  "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

/** The part that stays on the phone: public/admin-sw.js. It only looks after the admin app. */
export async function startWorker() {
  if (!("serviceWorker" in navigator)) return;
  await navigator.serviceWorker.register("/admin-sw.js", {
    scope: "/admin",
    updateViaCache: "none",
  });
}

export async function getSubscription() {
  if (!canAlert()) return null;
  const worker = await navigator.serviceWorker.getRegistration("/admin");
  return (await worker?.pushManager.getSubscription()) ?? null;
}

export const toSaved = (subscription: PushSubscription) => subscription.toJSON() as Subscription;

/** The server's key as a browser wants it. */
export function toBytes(key: string) {
  const text = atob(key.replaceAll("-", "+").replaceAll("_", "/"));
  return Uint8Array.from(text, (letter) => letter.charCodeAt(0));
}

/** Whether this phone said yes to alerts signed with another key, from before a new database. */
export function isFor(subscription: PushSubscription, key: string) {
  const mine = subscription.options.applicationServerKey;
  if (!mine) return true;
  const bytes = new Uint8Array(mine);
  return toBytes(key).every((byte, index) => byte === bytes[index]);
}
