import "server-only";
import { generateVAPIDKeys, sendNotification, WebPushError } from "web-push";
import { site } from "@/content/site";
import { asServer, type Database } from "./supabase";

/*
 * Alerts on the admin's phone. They go straight from this server to Apple's or Google's own
 * service, which passes them on for free. Only the phone itself can read them.
 */

export type Alert = { title: string; body: string; page: `/admin${string}` };

let kept: Database["public"]["Tables"]["server_secrets"]["Row"]["value"] | undefined;

/** Made once, the first time they are needed, and kept where only this server can read them. */
async function getKeys() {
  if (kept) return kept;
  const secrets = asServer().from("server_secrets");

  // Only fills an empty place, so the first pair ever made is the one that counts.
  const made = await secrets.upsert(
    { name: "vapid", value: generateVAPIDKeys() },
    { ignoreDuplicates: true },
  );
  const { data, error } = await secrets.select("value").eq("name", "vapid").single();
  if (error) throw new Error(`Alerts: ${(made.error ?? error).message}`);

  return (kept = data.value);
}

/** A phone has to be given this before it can ask for alerts. It is not a secret. */
export const getPublicKey = async () => (await getKeys()).publicKey;

/** Sends one alert to every phone and computer that asked for them, and says how many got it. */
export async function sendAlert({ title, body, page }: Alert): Promise<number> {
  const db = asServer();
  const [keys, phones, leads, taps] = await Promise.all([
    getKeys(),
    db.from("push_subscriptions").select("endpoint, keys"),
    db.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
    db.from("taps").select("id", { count: "exact", head: true }).eq("seen", false),
  ]);
  if (phones.error) throw new Error(`Alerts: ${phones.error.message}`);

  // The form newer iPhones can show by themselves. `public/admin-sw.js` shows it on the others.
  const badge = (leads.count ?? 0) + (taps.count ?? 0);
  const message = JSON.stringify({
    web_push: 8030,
    app_badge: badge,
    notification: { title, body, navigate: `${site.url}${page}`, app_badge: String(badge) },
  });

  const sent = await Promise.all(
    phones.data.map(async (phone) => {
      try {
        await sendNotification(phone, message, {
          vapidDetails: { subject: `mailto:${site.email}`, ...keys },
          urgency: "high",
          TTL: 7 * 24 * 60 * 60, // a phone that is switched off gets it when it is back on
          timeout: 10_000,
        });
        return true;
      } catch (error) {
        const gone =
          error instanceof WebPushError && (error.statusCode === 404 || error.statusCode === 410);
        // The app was removed from that phone, or its alerts were switched off.
        if (gone) await db.from("push_subscriptions").delete().eq("endpoint", phone.endpoint);
        else console.error("Alerts: one could not be sent.", error);
        return false;
      }
    }),
  );

  return sent.filter(Boolean).length;
}
