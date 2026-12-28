import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Intent } from "./contact";

/*
 * The database behind the admin app: Supabase. Only the website's own server ever speaks to it,
 * so nothing here reaches a visitor's browser. `supabase/setup.sql` makes what is in it, and the
 * README says how to connect it.
 */

/** Takes the project's address however it was pasted, with a slash or a path after it too. */
function origin(address = "") {
  try {
    return new URL(address.trim()).origin;
  } catch {
    return "";
  }
}

export const url = origin(process.env.SUPABASE_URL);
/** Follows the rules in setup.sql. */
export const publicKey = process.env.SUPABASE_ANON_KEY?.trim() ?? "";
/** Goes past every rule, so it is only used for what the website does by itself: see asServer. */
export const secretKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";

/** The settings that still have to be filled in, by name. */
export const missing = Object.entries({
  SUPABASE_URL: url,
  SUPABASE_ANON_KEY: publicKey,
  SUPABASE_SERVICE_ROLE_KEY: secretKey,
}).flatMap(([name, value]) => (value ? [] : [name]));

export const connected = missing.length === 0;

/* ------------------------------------------------------------ what it holds */

export type LeadStatus = "new" | "contacted" | "done";

export type Lead = {
  id: string;
  created_at: string;
  status: LeadStatus;
  intent: Intent;
  items: string[];
  details: string;
  name: string;
  email: string;
  phone: string;
};

/** Someone who tapped Call or Text on the website. */
export type Tap = {
  id: string;
  created_at: string;
  kind: "call" | "text";
  /** Roughly where they were, like "Springfield, VA". Empty if nobody can tell. */
  place: string;
  page: string;
  computer: boolean;
  /** Stays the same for one person for one day, so they count once. */
  person: string;
  seen: boolean;
};

export type SavedTestimonial = {
  id: string;
  created_at: string;
  name: string;
  detail: string;
  quote: string;
  stars: number;
  photo: string | null;
  pictures: string[];
  shown: boolean;
  featured: boolean;
};

/** A phone or computer that asked for alerts, as its browser describes it. */
export type Subscription = { endpoint: string; keys: { p256dh: string; auth: string } };

type Table<Row, Filled extends keyof Row = never> = {
  Row: Row;
  Insert: Omit<Row, Filled> & Partial<Pick<Row, Filled>>;
  Update: Partial<Row>;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      leads: Table<Lead, "id" | "created_at" | "status">;
      taps: Table<Tap, "id" | "created_at" | "seen">;
      testimonials: Table<SavedTestimonial, "id" | "created_at">;
      push_subscriptions: Table<Subscription>;
      server_secrets: Table<{ name: string; value: { publicKey: string; privateKey: string } }>;
    };
    Views: Record<never, never>;
    Functions: Record<never, never>;
  };
};

/* --------------------------------------------------------------- who is asking */

const noSession = { auth: { persistSession: false, autoRefreshToken: false } };

/** As any visitor: they may read the testimonials that are on the website, and that is all. */
export const asVisitor = () => createClient<Database>(url, publicKey, noSession);

/** As the website itself, to save leads and taps and send alerts. Never for what a person asks. */
export const asServer = () => createClient<Database>(url, secretKey, noSession);

/** The admin's session cookie. It only goes to the admin app, and no script can read it. */
export const sessionCookie = {
  path: "/admin",
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
} as const;

/** Where a testimonial's photo can be seen. */
export const photoUrl = (name: string) =>
  `${url}/storage/v1/object/public/testimonials/${encodeURIComponent(name)}`;
