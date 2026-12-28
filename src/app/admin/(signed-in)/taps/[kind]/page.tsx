import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Icon } from "@/components/Icon";
import { requireAdmin } from "@/lib/admin";
import type { Tap } from "@/lib/supabase";
import { aboutTap } from "@/lib/taps";
import { DeleteButton } from "../../../DeleteButton";
import { Seen } from "../../../Seen";
import { When } from "../../../When";
import { deleteTap } from "../../../actions";
import styles from "../../../admin.module.css";

export const metadata: Metadata = { title: "Calls & texts" };

const kinds = [
  { id: "call", label: "Calls", button: "Call", really: "really called" },
  { id: "text", label: "Texts", button: "Text", really: "really sent a text" },
] as const;

const step = 50;
const lastWeek = () => new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

type Db = Awaited<ReturnType<typeof requireAdmin>>["db"];

/** How many people tapped it: all of them, those the admin hasn't seen yet, and this week's. */
async function count(db: Db, kind: Tap["kind"]) {
  const people = () =>
    db.from("taps").select("id", { count: "exact", head: true }).eq("kind", kind);
  const [all, fresh, week] = await Promise.all([
    people(),
    people().eq("seen", false),
    people().gte("created_at", lastWeek()),
  ]);

  return { all: all.count ?? 0, fresh: fresh.count ?? 0, week: week.count ?? 0 };
}

export default async function TapsPage({ params, searchParams }: PageProps<"/admin/taps/[kind]">) {
  const { db } = await requireAdmin();
  const [{ kind: id }, query] = await Promise.all([params, searchParams]);
  const kind = kinds.find((one) => one.id === id);
  if (!kind) redirect("/admin/taps/call");
  const most = Math.max(step, Math.min(Number(query.most) || step, 1000));

  // One more than fits, only to know whether there are any more.
  const [{ data, error }, call, text] = await Promise.all([
    db
      .from("taps")
      .select("*")
      .eq("kind", kind.id)
      .order("created_at", { ascending: false })
      .limit(most + 1),
    count(db, "call"),
    count(db, "text"),
  ]);
  if (error) throw new Error(`Calls and texts: ${error.message}`);
  const taps = data.slice(0, most);
  const counts = { call, text };
  const { all, fresh, week } = counts[kind.id];

  return (
    <>
      <div className={styles.top}>
        <h1 className="heading">Calls & texts</h1>
      </div>

      <nav aria-label="Calls or texts" className={styles.filters}>
        {kinds.map(({ id, label }) => (
          <Link
            key={id}
            href={`/admin/taps/${id}`}
            aria-current={id === kind.id ? "page" : undefined}
          >
            <span data-fresh={counts[id].fresh > 0 || undefined}>
              {label} <b>{counts[id].all}</b>
              {counts[id].fresh > 0 && <span className="visuallyHidden">, some new</span>}
            </span>
          </Link>
        ))}
      </nav>

      {taps.length === 0 ? (
        <div className={styles.empty}>
          <h2>No {kind.label.toLowerCase()} yet</h2>
          <p className="muted">
            As soon as someone taps {kind.button} on the website, it shows up here.
          </p>
        </div>
      ) : (
        <>
          <p className={styles.sum}>
            {all} {all === 1 ? "person" : "people"} tapped {kind.button}, {week} in the last 7 days.
          </p>
          <ul className={styles.leads}>
            {taps.map((tap) => (
              <li
                key={tap.id}
                className={`${styles.lead} ${styles.tap}`}
                data-is={tap.seen ? "seen" : "new"}
              >
                <h2>{tap.place || "Area unknown"}</h2>
                <When at={tap.created_at} />
                <p className={styles.about}>{aboutTap(tap)}</p>
                {!tap.seen && <span className={styles.is}>New</span>}
                <DeleteButton
                  small
                  action={deleteTap.bind(null, tap.id)}
                  question="Remove this one from the list? This can’t be undone."
                >
                  <Icon name="close" />
                  <span className="visuallyHidden">Remove {tap.place || "this one"}</span>
                </DeleteButton>
              </li>
            ))}
          </ul>
          <p className={styles.sum}>
            Someone counts once a day. Only your own phone can tell whether they {kind.really}. The
            area comes from their internet connection, so it can be a city or more off.
          </p>
          {fresh > 0 && <Seen kind={kind.id} upTo={taps[0].created_at} />}
        </>
      )}

      {data.length > most && (
        <Link
          className={`button quiet ${styles.older}`}
          href={`/admin/taps/${kind.id}?most=${most + step}`}
          scroll={false}
        >
          Show older
        </Link>
      )}
    </>
  );
}
