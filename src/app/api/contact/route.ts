import { after } from "next/server";
import { site } from "@/content/site";
import { bodyOf, checkMessage, readMessage, subjectOf, type Message } from "@/lib/contact";
import { announceLead, saveLead } from "@/lib/leads";

/**
 * Receives the contact form. It saves the message for the admin app, which then gets an alert, and
 * emails it to the company as well if Resend (https://resend.com) is set up. See the README.
 *
 * It only ever answers `sent: true` when the message has been saved or Resend has accepted it.
 */
export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ sent: false }, { status: 400 });
  }

  const message = readMessage(input);
  const errors = checkMessage(message);
  if (Object.keys(errors).length > 0) {
    return Response.json({ sent: false, errors }, { status: 422 });
  }

  // A field people can't see. Only form-filling robots put anything in it.
  if ((input as { leaveEmpty?: unknown }).leaveEmpty) {
    return Response.json({ sent: false }, { status: 400 });
  }

  const [lead, emailed] = await Promise.all([saveLead(message), emailLead(message)]);
  if (!lead && !emailed) {
    console.error("Contact form: a message was neither saved nor emailed. See README.md.");
    return Response.json({ sent: false }, { status: 502 });
  }

  // The visitor doesn't have to wait for the admin's phone.
  if (lead) after(() => announceLead(lead, message));

  return Response.json({ sent: true });
}

async function emailLead(message: Message): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!key || to.endsWith("@example.com")) return false;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || `${site.name} website <onboarding@resend.dev>`,
        to: [to],
        reply_to: message.email,
        subject: subjectOf(message),
        text: bodyOf(message),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Contact form: Resend answered ${response.status}.`, await response.text());
    }

    return response.ok;
  } catch (error) {
    console.error("Contact form: Resend could not be reached.", error);
    return false;
  }
}
