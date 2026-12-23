import "server-only";
import { sendAlert } from "./alerts";
import { subjectOf, type Message } from "./contact";
import { asServer, connected } from "./supabase";

/** Saves what someone sent through the contact form, for the admin app. Gives back its id. */
export async function saveLead(message: Message): Promise<string | null> {
  const { intent, items, details, name, email, phone } = message;
  if (!connected || !intent) return null;

  try {
    const { data, error } = await asServer()
      .from("leads")
      .insert({ intent, items, details, name, email, phone })
      .select("id")
      .abortSignal(AbortSignal.timeout(10_000))
      .single();
    if (error) throw new Error(error.message);

    return data.id;
  } catch (error) {
    console.error("Contact form: a message could not be saved.", error);
    return null;
  }
}

/** Tells the admin's phone. The lead is already saved by now, so nothing is lost if this fails. */
export async function announceLead(id: string, message: Message) {
  try {
    await sendAlert({
      title: `New lead: ${message.name}`,
      body: `${subjectOf({ ...message, name: "" })}\n${message.details.replace(/\s+/g, " ").slice(0, 160)}`,
      page: `/admin/leads/${id}`,
    });
  } catch (error) {
    console.error("Contact form: the alert for a new lead could not be sent.", error);
  }
}
