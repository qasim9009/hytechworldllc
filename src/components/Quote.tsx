import Image from "next/image";
import type { CSSProperties } from "react";
import type { Testimonial } from "@/content/testimonials";
import styles from "./Quote.module.css";

type Props = { testimonial: Testimonial; large?: boolean; dark?: boolean };

export function Quote({ testimonial, large, dark }: Props) {
  const { quote, name, detail, photo, sample } = testimonial;
  // Nobody gave a sample its stars, so they are only there while developing.
  const stars =
    sample && process.env.NODE_ENV !== "development" ? undefined : testimonial.stars;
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
        {sample && <span className={styles.sample}>Sample</span>}
      </figcaption>
    </figure>
  );
}
