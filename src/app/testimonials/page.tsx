import type { Metadata } from "next";
import Link from "next/link";
import { Quote } from "@/components/Quote";
import { getTestimonials } from "@/lib/testimonials";
import styles from "./testimonials.module.css";

export const metadata: Metadata = {
  title: "Customer testimonials",
  description: "What people say after handing their old electronics to HyTechWorldLLC.",
  alternates: { canonical: "/testimonials" },
};

/** Made again as soon as the admin changes something, and once an hour to be sure. */
export const revalidate = 3600;

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <div className="wrap page">
      <h1 className="title">What customers say</h1>

      <ul className={styles.quotes}>
        {testimonials.map((testimonial, index) => (
          <li key={testimonial.id}>
            <Quote testimonial={testimonial} large={index === 0} />
          </li>
        ))}
      </ul>

      <section className={styles.yours}>
        <h2 className="heading">Recycled with us?</h2>
        <p className="prose muted">
          Tell us how it went. With your permission we will add it to this page.
        </p>
        <Link className="button" href="/contact?i=question">
          Write to us
        </Link>
      </section>
    </div>
  );
}
