import type { IconName } from "@/components/Icon";
import { accepted, type AcceptedId } from "@/content/recycling";
import { site } from "@/content/site";

/*
 * The contact form's rules, shared by the browser (to answer instantly) and
 * the server (which never trusts the browser).
 */

export type Intent = "pickup" | "dropoff" | "offer" | "bins" | "question";
export type ItemId = AcceptedId | "other";

export type Message = {
  intent: Intent | "";
  items: ItemId[];
  details: string;
  name: string;
  email: string;
  phone: string;
};

export type Field = "intent" | "details" | "name" | "email";
export type Errors = Partial<Record<Field, string>>;

export const intents: { id: Intent; label: string; subject: string }[] = [
  { id: "pickup", label: "Book a pickup", subject: "Pickup" },
  { id: "dropoff", label: "Drop it off", subject: "Drop-off" },
  { id: "offer", label: "Get an offer", subject: "Offer" },
  { id: "bins", label: "Bin or recycling day", subject: "Bin or recycling day" },
  { id: "question", label: "Ask a question", subject: "Question" },
];

/** Pickups, drop-offs and offers start with a list of equipment. */
export const needsList = (intent: Intent | "") =>
  intent === "pickup" || intent === "dropoff" || intent === "offer";

/** The equipment chips, for everything but bins, events and plain questions. */
export const showsItems = (intent: Intent | "") => intent !== "question" && intent !== "bins";

export const items: { id: ItemId; label: string; icon: IconName }[] = [
  ...accepted.map(({ id, name, icon }) => ({ id, label: name, icon })),
  { id: "other", label: "Something else", icon: "more" },
];

const limits = { details: 5000, name: 120, email: 200, phone: 40 };

/** Takes anything at all and returns a well-formed message. */
export function readMessage(input: unknown): Message {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const text = (key: keyof typeof limits) =>
    typeof raw[key] === "string" ? raw[key].trim().slice(0, limits[key]) : "";
  const oneLine = (key: keyof typeof limits) => text(key).replace(/\s+/g, " ");
  const intent = intents.find(({ id }) => id === raw.intent)?.id ?? "";

  return {
    intent,
    items:
      showsItems(intent) && Array.isArray(raw.items)
        ? items.map(({ id }) => id).filter((id) => (raw.items as unknown[]).includes(id))
        : [],
    details: text("details"),
    name: oneLine("name"),
    email: oneLine("email"),
    phone: oneLine("phone"),
  };
}

export function checkMessage(message: Message): Errors {
  const errors: Errors = {};

  if (!message.intent) errors.intent = "Choose one, so we know where to start.";
  if (!message.details) {
    errors.details = needsList(message.intent)
      ? "Tell us what you have. A rough list is fine."
      : "Write your message here.";
  }
  if (!message.name) errors.name = "Enter your name.";
  if (!message.email) errors.email = "Enter your email, so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(message.email))
    errors.email = "That email doesn’t look complete. Check it, for example name@company.com.";

  return errors;
}

export function subjectOf(message: Message): string {
  const what = message.items
    .map((id) => items.find((item) => item.id === id)?.label)
    .filter(Boolean)
    .join(", ");
  const kind = intents.find(({ id }) => id === (message.intent || "question"))?.subject;

  return `${kind}${what ? `: ${what}` : ""}${message.name ? ` (${message.name})` : ""}`;
}

export function bodyOf(message: Message): string {
  return [message.details, "", message.name, message.email, message.phone].join("\n").trim();
}

/** Opens the visitor's own email app with everything already filled in. */
export function mailtoFor(message: Message): string {
  const subject = encodeURIComponent(subjectOf(message));
  const body = encodeURIComponent(bodyOf(message).slice(0, 1800).replace(/\n/g, "\r\n"));

  return `mailto:${site.email}?subject=${subject}&body=${body}`;
}
