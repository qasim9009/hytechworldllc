import type { Testimonial } from "@/content/testimonials";
import styles from "./Quote.module.css";

export function Quote({ testimonial, large }: { testimonial: Testimonial; large?: boolean }) {
  const { quote, name, detail, sample } = testimonial;

  return (
    <figure className={`${styles.quote} ${large ? styles.large : ""}`}>
      <blockquote>
        <p>{quote}</p>
      </blockquote>
      <figcaption>
        <span>
          {name} <span className={styles.detail}>{detail}</span>
        </span>
        {sample && <span className={styles.sample}>Sample</span>}
      </figcaption>
    </figure>
  );
}
