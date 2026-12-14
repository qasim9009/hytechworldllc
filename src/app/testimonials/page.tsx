import type { Metadata } from "next";
import Link from "next/link";
import { Quote } from "@/components/Quote";
import { testimonials } from "@/content/testimonials";
import styles from "./testimonials.module.css";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What people say after handing their old electronics to HyTechWorldLLC.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <div className="wrap page">
      <h1 className="title">What customers say</h1>

      <ul className={styles.quotes}>
        {testimonials.map((testimonial, index) => (
          <li key={testimonial.quote}>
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
