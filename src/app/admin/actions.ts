"use server";

import { refresh, revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { asSignedIn, requireAdmin } from "@/lib/admin";
import { sendAlert } from "@/lib/alerts";
import type { LeadStatus, SavedTestimonial, Subscription, Tap } from "@/lib/supabase";

/*
 * Everything the admin app can do. Anyone on the internet could call these by hand, so each one
 * first checks who is asking, and the database then checks it once more by its own rules.
 */

/** Stops when the database says no, so the app never claims something was saved when it wasn't. */
function check({ error }: { error: { message: string } | null }) {
  if (error) throw new Error(`Admin: ${error.message}`);
}

/* ------------------------------------------------------------------ session */

export async function signIn(_: unknown, form: FormData) {
  const field = (name: string) => String(form.get(name) ?? "");
  const email = field("email").trim();

  const db = await asSignedIn();
  const { data, error } = await db.auth.signInWithPassword({ email, password: field("password") });
  if (error) {
    const wrong = error.code === "invalid_credentials" || error.code === "validation_failed";
    if (!wrong) console.error("Admin: signing in failed.", error);
    return {
      email,
      problem: wrong
        ? "That email and password don’t match."
        : "Signing in didn’t work just now. Try again in a minute.",
    };
  }
  if (data.user.app_metadata.role !== "admin") {
    await db.auth.signOut({ scope: "local" });
    return { email, problem: "This account isn’t the admin’s." };
  }

  redirect("/admin/leads");
}

/** On this device only. Its alerts stop too, so a phone that is given away stays quiet. */
export async function signOut(endpoint: string | null) {
  const { db } = await requireAdmin();
  if (endpoint) await db.from("push_subscriptions").delete().eq("endpoint", endpoint);
  await db.auth.signOut({ scope: "local" });
  redirect("/admin/sign-in");
}

/* -------------------------------------------------------------------- leads */

export async function setLeadStatus(id: string, status: LeadStatus) {
  const { db } = await requireAdmin();
  check(await db.from("leads").update({ status }).eq("id", id));
  refresh();
}

export async function deleteLead(id: string) {
  const { db } = await requireAdmin();
  check(await db.from("leads").delete().eq("id", id));
  redirect("/admin/leads");
}

/* --------------------------------------------------------- calls and texts */

/** Up to the newest one on the screen, so one that comes in just now stays new. */
export async function seeTaps(kind: Tap["kind"], upTo: string) {
  const { db } = await requireAdmin();
  const unseen = db.from("taps").update({ seen: true }).eq("kind", kind).eq("seen", false);
  check(await unseen.lte("created_at", upTo));
  refresh();
}

export async function deleteTap(id: string) {
  const { db } = await requireAdmin();
  check(await db.from("taps").delete().eq("id", id));
  refresh();
}

/* ------------------------------------------------------------- testimonials */

type Admin = Awaited<ReturnType<typeof requireAdmin>>["db"];

/** Makes the pages that show testimonials again, so a change is on the website at once. */
function updateWebsite() {
  revalidatePath("/");
  revalidatePath("/testimonials");
}

async function photosOf(db: Admin, id: string) {
  const found = await db.from("testimonials").select("photo, pictures").eq("id", id).maybeSingle();
  check(found);
  return found.data ? [found.data.photo ?? [], found.data.pictures].flat() : [];
}

/** Gives a photo a name of its own. The form has already made it small. */
export async function addPhoto(form: FormData) {
  const { db } = await requireAdmin();
  const photo = form.get("photo");
  if (!(photo instanceof File)) throw new Error("Admin: there was no photo.");

  const name = `${crypto.randomUUID()}.jpg`;
  const month = String(30 * 24 * 60 * 60);
  const options = { contentType: "image/jpeg", cacheControl: month };
  check(await db.storage.from("testimonials").upload(name, photo, options));
  return name;
}

export async function saveTestimonial(
  id: string | null,
  testimonial: Omit<SavedTestimonial, "id" | "created_at">,
) {
  const { db } = await requireAdmin();
  const { name, detail, quote, stars, photo, pictures, shown, featured } = testimonial;
  const values = { name, detail, quote, stars, photo, pictures, shown, featured };

  if (id) {
    const before = await photosOf(db, id);
    check(await db.from("testimonials").update(values).eq("id", id));
    const unused = before.filter((one) => one !== photo && !pictures.includes(one));
    if (unused.length > 0) await db.storage.from("testimonials").remove(unused);
  } else {
    check(await db.from("testimonials").insert(values));
  }

  updateWebsite();
  redirect("/admin/testimonials");
}

export async function deleteTestimonial(id: string) {
  const { db } = await requireAdmin();
  const photos = await photosOf(db, id);
  check(await db.from("testimonials").delete().eq("id", id));
  if (photos.length > 0) await db.storage.from("testimonials").remove(photos);

  updateWebsite();
  redirect("/admin/testimonials");
}

/* ------------------------------------------------------------------- alerts */

export async function turnAlertsOn({ endpoint, keys }: Subscription) {
  const { db } = await requireAdmin();
  const { p256dh, auth } = keys;
  check(await db.from("push_subscriptions").upsert({ endpoint, keys: { p256dh, auth } }));
}

export async function turnAlertsOff(endpoint: string) {
  const { db } = await requireAdmin();
  check(await db.from("push_subscriptions").delete().eq("endpoint", endpoint));
}

export async function sendTestAlert() {
  await requireAdmin();
  return sendAlert({
    title: "Alerts work",
    body: "This is how a new lead will reach you.",
    page: "/admin/leads",
  });
}
