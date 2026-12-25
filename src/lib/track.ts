type Gtag = (...args: unknown[]) => void;

/**
 * Counts something a visitor did, in Google Analytics. Does nothing as long as that is off.
 * Never pass on a name, email address, phone number or message: Google doesn't allow it.
 */
export function track(event: string, details: Record<string, string> = {}) {
  (window as Window & { gtag?: Gtag }).gtag?.("event", event, details);
}
