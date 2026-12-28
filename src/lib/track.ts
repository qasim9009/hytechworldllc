import { liveHost } from "@/content/site";

type Gtag = (...args: unknown[]) => void;

/** Only the live address counts. Visits to a copy, on a computer or on Vercel, are our own. */
export const isLive = () => location.hostname === liveHost;

/**
 * Counts something a visitor did, in Google Analytics. Does nothing as long as that is off.
 * Never pass on a name, email address, phone number or message: Google doesn't allow it.
 */
export function track(event: string, details: Record<string, string> = {}) {
  (window as Window & { gtag?: Gtag }).gtag?.("event", event, details);
}

/**
 * Someone taps Call or Text. The rest happens in their phone, where the website can't see it, so
 * the tap is what counts: in Google Analytics, and in the admin app under Calls & texts.
 */
export function reach(kind: "call" | "text") {
  track(`${kind}_click`);
  if (!isLive()) return;

  const computer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const tap = JSON.stringify({ kind, page: location.pathname, computer });
  // A beacon still arrives when the phone switches to another app at once.
  navigator.sendBeacon?.("/api/taps", tap);
}
