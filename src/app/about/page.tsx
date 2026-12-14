import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import row from "@/images/row.jpg";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "HyTechWorldLLC recycles old electronics in Springfield, Virginia, with more than two decades of working with them.",
  alternates: { canonical: "/about" },
};

/** All of them since we started, and each one sent older machines to the closet. */
const since = [
  { year: "2007", what: "DDR3 memory" },
  { year: "2010", what: "The first iPad" },
  { year: "2011", what: "NVMe 1.0, the standard behind today’s fast SSDs" },
  { year: "2014", what: "DDR4 memory" },
  { year: "2020", what: "DDR5, and the first Macs on Apple’s own chips" },
  { year: "2025", what: "Windows 10 support ends" },
];

export default function AboutPage() {
  return (
    <div className="wrap page">
      <div className={styles.intro}>
        <h1 className="title">About us</h1>
        <p className="lead">
          {site.name} recycles electronics. We have worked with them for more than two decades, so
          we know what is inside them and what still has years left.
        </p>
      </div>

      <Image
        className={styles.photo}
        src={row}
        alt={`An old desktop computer with ${site.name} recycling on its screen, then a laptop, an iPad, a phone, a stick of RAM and an SSD, lined up from largest to smallest on a wooden table`}
        sizes="(max-width: 48rem) 130vw, 100vw"
        loading="eager"
        fetchPriority="high"
      />

      <div className={styles.more}>
        <div>
          <div className="prose">
            <p>
              In that time memory has gone from DDR2 to DDR5, hard drives have given way to SSDs,
              and the iPad has gone from launch day to the back of a drawer. Every step forward
              leaves a pile behind.
            </p>
            <p>
              Most of that pile isn’t trash. Some of it still works and only needs a new owner. The
              rest is full of metal and glass that can be used again. Our job is to know which is
              which.
            </p>
          </div>
          <div className={styles.actions}>
            <Link className="button" href="/contact?i=pickup">
              Book a pickup
            </Link>
            <Link className="button quiet" href="/services">
              What we do
            </Link>
          </div>
        </div>

        <section aria-labelledby="since">
          <h2 id="since" className="heading">
            Since we started
          </h2>
          <p className={`muted ${styles.sinceText}`}>
            Each of these sent a wave of older machines to the closet.
          </p>
          <dl className={styles.since}>
            {since.map(({ year, what }) => (
              <div key={year}>
                <dt>{year}</dt>
                <dd>{what}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
