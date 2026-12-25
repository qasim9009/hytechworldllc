import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import shelves from "@/images/shelves.jpg";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About us: electronics recycling in Springfield, VA",
  description:
    "HyTechWorldLLC recycles IT equipment in Springfield, Virginia, and pays for what still has value. More than two decades in electronics.",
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
          {site.name} recycles IT equipment in {site.place}, for businesses, schools and homes. We
          have worked with it for more than two decades, so we know what is inside and what still
          has value.
        </p>
      </div>

      <Image
        className={styles.photo}
        src={shelves}
        alt="Warehouse shelves with neat stacks of silver laptops, each above its own barcode label"
        sizes="100vw"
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
              The trade calls our work IT asset disposition, or ITAD. In plain words: your old
              equipment leaves the building, its data is destroyed, and you are paid for whatever
              still has value. The rest is taken apart, so its metal, glass and plastic can be used
              again.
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
