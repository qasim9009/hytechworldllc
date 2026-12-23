import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { getPublicKey } from "@/lib/alerts";
import { Alerts } from "../../Alerts";
import { When } from "../../When";
import styles from "../../admin.module.css";
import { aboutLead, statuses } from "../../statuses";

export const metadata: Metadata = { title: "Leads" };

const step = 50;

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  const { db } = await requireAdmin();
  const params = await searchParams;
  const status = statuses.find(({ id }) => id === params.status);
  const most = Math.max(step, Math.min(Number(params.most) || step, 1000));

  const all = db.from("leads").select("*").order("created_at", { ascending: false });
  // One more than fits, only to know whether there are any more.
  const [{ data, error }, publicKey] = await Promise.all([
    (status ? all.eq("status", status.id) : all).limit(most + 1),
    getPublicKey(),
  ]);
  if (error) throw new Error(`Leads: ${error.message}`);
  const leads = data.slice(0, most);

  return (
    <>
      <div className={styles.top}>
        <h1 className="heading">Leads</h1>
      </div>

      <Alerts publicKey={publicKey} />

      <nav aria-label="Which leads" className={styles.filters}>
        <Link href="/admin/leads" aria-current={status ? undefined : "page"}>
          All
        </Link>
        {statuses.map(({ id, label }) => (
          <Link
            key={id}
            href={`/admin/leads?status=${id}`}
            aria-current={status?.id === id ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>

      {leads.length === 0 ? (
        <div className={styles.empty}>
          <h2>{status ? `Nothing under ${status.label}` : "No leads yet"}</h2>
          <p className="muted">
            {status
              ? "Leads land here when you move them."
              : "As soon as someone sends the contact form on the website, it shows up here."}
          </p>
        </div>
      ) : (
        <ul className={styles.leads}>
          {leads.map((lead) => (
            <li key={lead.id}>
              <Link href={`/admin/leads/${lead.id}`} className={styles.lead} data-is={lead.status}>
                <h2>{lead.name}</h2>
                <When at={lead.created_at} />
                <p className={styles.about}>{aboutLead(lead)}</p>
                <p className={styles.said}>{lead.details}</p>
                <span className={styles.is}>
                  {statuses.find(({ id }) => id === lead.status)?.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {data.length > most && (
        <Link
          className={`button quiet ${styles.older}`}
          href={`/admin/leads?most=${most + step}${status ? `&status=${status.id}` : ""}`}
          scroll={false}
        >
          Show older
        </Link>
      )}
    </>
  );
}
