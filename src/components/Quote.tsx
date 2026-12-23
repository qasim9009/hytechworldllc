import Image from "next/image";
import type { CSSProperties } from "react";
import type { ShownTestimonial } from "@/lib/testimonials";
import { Pictures } from "./Pictures";
import styles from "./Quote.module.css";

type Props = { testimonial: ShownTestimonial; large?: boolean; dark?: boolean };

export function Quote({ testimonial, large, dark }: Props) {
  const { quote, name, detail, photo, pictures, stars } = testimonial;
  const look = [
    styles.quote,
    large && styles.large,
    dark && styles.dark,
    quote.length > 180 && styles.long,
  ];

  return (
    <figure className={look.filter(Boolean).join(" ")}>
      {stars !== undefined && <Stars stars={stars} />}
      <blockquote>
        <p>{quote}</p>
      </blockquote>
      {pictures && pictures.length > 0 && <Pictures pictures={pictures} name={name} />}
      <figcaption>
        <span className={styles.face} aria-hidden="true">
          {photo ? <Image src={photo} alt="" width={96} height={96} sizes="3rem" /> : name[0]}
        </span>
        <span>
          {name} <span className={styles.detail}>{detail}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Stars({ stars }: { stars: number }) {
  return (
    <p className={styles.stars} style={{ "--stars": stars } as CSSProperties}>
      {stars}
      <span className="visuallyHidden"> out of 5 stars</span>
    </p>
  );
}
