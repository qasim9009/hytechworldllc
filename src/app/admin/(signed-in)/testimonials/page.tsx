import type { Metadata } from "next";
import Link from "next/link";
import { Stars } from "@/components/Quote";
import { Icon } from "@/components/Icon";
import { requireAdmin } from "@/lib/admin";
import styles from "../../admin.module.css";

export const metadata: Metadata = { title: "Testimonials" };

export default async function TestimonialsPage() {
  const { db } = await requireAdmin();
  // The same order as on the website: see src/lib/testimonials.ts.
  const { data, error } = await db
    .from("testimonials")
    .select("*")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Testimonials: ${error.message}`);

  const homepage = data.filter(({ shown }) => shown).slice(0, 3);

  return (
    <>
      <div className={styles.top}>
        <h1 className="heading">Testimonials</h1>
        <Link className="button" href="/admin/testimonials/new">
          <Icon name="plus" />
          Add
        </Link>
      </div>

      {data.length === 0 ? (
        <div className={styles.empty}>
          <h2>None yet</h2>
          <p className="muted">Add the first one, and it is on the website right away.</p>
        </div>
      ) : (
        <ul className={styles.leads}>
          {data.map((testimonial) => (
            <li key={testimonial.id}>
              <Link href={`/admin/testimonials/${testimonial.id}`} className={styles.lead}>
                <h2>{testimonial.name}</h2>
                <Stars stars={testimonial.stars} />
                <p className={styles.said}>{testimonial.quote}</p>
                <p className={styles.where}>
                  {!testimonial.shown
                    ? "Hidden"
                    : homepage.includes(testimonial)
                      ? "On the homepage"
                      : "On the website"}
                  {testimonial.pictures.length > 0 &&
                    `, ${testimonial.pictures.length} ${testimonial.pictures.length === 1 ? "picture" : "pictures"}`}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
