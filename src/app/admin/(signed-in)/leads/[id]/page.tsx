import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Icon } from "@/components/Icon";
import { dial, textTo } from "@/content/site";
import { requireAdmin } from "@/lib/admin";
import { items } from "@/lib/contact";
import { DeleteButton } from "../../../DeleteButton";
import { LeadStatus } from "../../../LeadStatus";
import { When } from "../../../When";
import { deleteLead } from "../../../actions";
import styles from "../../../admin.module.css";
import { aboutLead } from "../../../statuses";

export const metadata: Metadata = { title: "Lead" };

export default async function LeadPage({ params }: PageProps<"/admin/leads/[id]">) {
  const { db } = await requireAdmin();
  const { id } = await params;
  const { data: lead, error } = await db.from("leads").select("*").eq("id", id).maybeSingle();
  // An address that was never a lead is no different from one that has been deleted.
  if (error && error.code !== "22P02") throw new Error(`Lead: ${error.message}`);
  if (!lead) redirect("/admin/leads");

  const subject = encodeURIComponent(`Re: ${aboutLead(lead)}`);
  const chosen = items.filter((item) => lead.items.includes(item.id));

  return (
    <>
      <Link href="/admin/leads" className={styles.back}>
        <Icon name="back" />
        Leads
      </Link>
      <h1 className="heading">{lead.name}</h1>
      <p className="muted">
        {aboutLead({ ...lead, items: [] })}, <When at={lead.created_at} full />
      </p>

      <ul className={styles.reach}>
        {lead.phone && (
          <>
            <li>
              <a href={dial(lead.phone)}>
                <Icon name="call" />
                Call
              </a>
            </li>
            <li>
              <a href={textTo(lead.phone)}>
                <Icon name="quote" />
                Text
              </a>
            </li>
          </>
        )}
        <li>
          <a href={`mailto:${encodeURIComponent(lead.email)}?subject=${subject}`}>
            <Icon name="mail" />
            Email
          </a>
        </li>
      </ul>

      <LeadStatus id={lead.id} status={lead.status} />

      <section className={styles.message} aria-label="What they wrote">
        {chosen.length > 0 && (
          <ul>
            {chosen.map((item) => (
              <li key={item.id}>
                <Icon name={item.icon} />
                {item.label}
              </li>
            ))}
          </ul>
        )}
        <p>{lead.details}</p>
      </section>

      <dl className={styles.facts}>
        <div>
          <dt>Phone</dt>
          <dd>{lead.phone || "Not given"}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{lead.email}</dd>
        </div>
      </dl>

      <DeleteButton
        action={deleteLead.bind(null, lead.id)}
        question={`Delete the lead from ${lead.name}? This can’t be undone.`}
      >
        Delete this lead
      </DeleteButton>
    </>
  );
}
