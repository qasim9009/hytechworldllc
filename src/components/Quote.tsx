import type { Testimonial } from "@/content/testimonials";
import styles from "./Quote.module.css";

type Props = { testimonial: Testimonial; large?: boolean; dark?: boolean };

export function Quote({ testimonial, large, dark }: Props) {
  const { quote, name, detail, sample } = testimonial;

  return (
    <figure
      className={`${styles.quote} ${large ? styles.large : ""} ${dark ? styles.dark : ""}`}
    >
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
