import "server-only";
import { createHmac } from "node:crypto";
import { nav } from "@/content/site";
import { sendAlert } from "./alerts";
import { asServer, connected, secretKey, type Tap } from "./supabase";

/*
 * Someone taps Call or Text on the website. What follows goes from their phone to the company's, so
 * all the website can tell is that it happened: when, on which page and roughly where. The admin
 * app counts them, and the admin's phone gets an alert.
 */

type NewTap = Omit<Tap, "id" | "created_at" | "seen">;

const pages = new Map([
  ...nav.map(({ href, label }) => [href, label] as const),
  ["/flyer", "Flyer"],
  ["/privacy", "Privacy"],
]);

/** "On the Services page, from a computer". */
export function aboutTap({ page, computer }: Pick<Tap, "page" | "computer">) {
  const name = pages.get(page);
  const where = page === "/" ? "homepage" : name ? `${name} page` : "website";

  return `On the ${where}${computer ? ", from a computer" : ""}`;
}

/** Vercel says roughly where an internet address is. Anywhere else this stays empty. */
function placeOf(headers: Headers) {
  const get = (part: string) => headers.get(`x-vercel-ip-${part}`) ?? "";
  let city = "";
  try {
    city = decodeURIComponent(get("city"));
  } catch {
    // Not written the way it should be, so better no city than a strange one.
  }

  const code = get("country");
  const state = code === "US" ? get("country-region") : "";
  if (city && state) return `${city}, ${state}`;

  const country = /^[A-Z]{2}$/.test(code)
    ? new Intl.DisplayNames("en", { type: "region" }).of(code)
    : "";
  return [city || state, country].filter(Boolean).join(", ").slice(0, 120);
}

/**
 * The same for one phone or computer all day, so nobody counts twice and a prank gives one alert,
 * not a hundred. It can't be turned back into the internet address, and that isn't kept.
 */
function personOf(headers: Headers) {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format();
  const address = headers.get("x-forwarded-for")?.split(",")[0].trim();
  const parts = [day, address, headers.get("user-agent")];

  return createHmac("sha256", secretKey).update(parts.join("\n")).digest("hex").slice(0, 32);
}

/** Takes anything at all, and returns nothing if it isn't a tap on Call or Text. */
export function readTap(input: unknown, headers: Headers): NewTap | null {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const { kind, page } = raw;
  if (kind !== "call" && kind !== "text") return null;

  return {
    kind,
    page: typeof page === "string" && pages.has(page) ? page : "",
    computer: raw.computer === true,
    place: placeOf(headers),
    person: personOf(headers),
  };
}

/** Saves it and tells the admin's phone, unless this person already tapped the same today. */
export async function saveTap(tap: NewTap) {
  if (!connected) return;

  try {
    const { data, error } = await asServer()
      .from("taps")
      .upsert(tap, { onConflict: "kind,person", ignoreDuplicates: true })
      .select("id")
      .abortSignal(AbortSignal.timeout(10_000));
    if (error) throw new Error(error.message);
    if (data.length === 0) return;

    await sendAlert({
      title: tap.kind === "call" ? "Someone tapped Call" : "Someone tapped Text",
      body: `${tap.place ? `Near ${tap.place}\n` : ""}${aboutTap(tap)}`,
      page: `/admin/taps/${tap.kind}`,
    });
  } catch (error) {
    console.error("Calls and texts: one could not be saved or announced.", error);
  }
}
