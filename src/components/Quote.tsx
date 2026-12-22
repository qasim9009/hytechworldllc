import Image from "next/image";
import type { CSSProperties } from "react";
import type { Testimonial } from "@/content/testimonials";
import styles from "./Quote.module.css";

type Props = { testimonial: Testimonial; large?: boolean; dark?: boolean };

export function Quote({ testimonial, large, dark }: Props) {
  const { quote, name, detail, photo, stars } = testimonial;
  const look = [
    styles.quote,
    large && styles.large,
    dark && styles.dark,
    quote.length > 180 && styles.long,
  ];

  return (
    <figure className={look.filter(Boolean).join(" ")}>
      {stars !== undefined && (
        <p className={styles.stars} style={{ "--stars": stars } as CSSProperties}>
          {stars}
          <span className="visuallyHidden"> out of 5 stars</span>
        </p>
      )}
      <blockquote>
        <p>{quote}</p>
      </blockquote>
      <figcaption>
        <span className={styles.face} aria-hidden="true">
          {photo ? <Image src={photo} alt="" sizes="3rem" /> : name[0]}
        </span>
        <span>
          {name} <span className={styles.detail}>{detail}</span>
        </span>
      </figcaption>
    </figure>
  );
}
