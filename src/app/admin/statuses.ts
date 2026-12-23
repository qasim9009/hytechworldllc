import { subjectOf } from "@/lib/contact";
import type { ItemId } from "@/lib/contact";
import type { Lead, LeadStatus } from "@/lib/supabase";

export const statuses: { id: LeadStatus; label: string }[] = [
  { id: "new", label: "New" },
  { id: "contacted", label: "Contacted" },
  { id: "done", label: "Done" },
];

/** What a lead is about, in the words of the contact form: "Offer: Laptops, Phones". */
export const aboutLead = (lead: Lead) =>
  subjectOf({ ...lead, items: lead.items as ItemId[], name: "" });
