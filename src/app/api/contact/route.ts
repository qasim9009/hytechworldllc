import { site } from "@/content/site";
import { bodyOf, checkMessage, readMessage, subjectOf } from "@/lib/contact";

/**
 * Receives the contact form and emails it to the company through Resend
 * (https://resend.com). See the README for the three environment variables.
 *
 * It only ever answers `sent: true` when Resend has accepted the email.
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

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!key || to.endsWith("@example.com")) {
    console.error(
      "Contact form: a message could not be delivered because RESEND_API_KEY or CONTACT_TO_EMAIL is not set. See README.md.",
    );
    return Response.json({ sent: false }, { status: 503 });
  }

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
      return Response.json({ sent: false }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: Resend could not be reached.", error);
    return Response.json({ sent: false }, { status: 502 });
  }

  return Response.json({ sent: true });
}
