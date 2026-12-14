import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import row from "@/images/row.jpg";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "HyTechWorldLLC has been buying and selling consumer electronics for more than two decades.",
  alternates: { canonical: "/about" },
};

/** Things that changed what people buy and sell, all of them since we opened. */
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
          {site.name} buys and sells consumer electronics, and has for more than two decades. Mostly
          that means iPads, computers, RAM and SSDs.
        </p>
      </div>

      <Image
        className={styles.photo}
        src={row}
        alt={`An old desktop computer with ${site.name} on its screen, then a laptop, an iPad, a phone, a stick of RAM and an SSD, lined up from largest to smallest on a wooden table`}
        sizes="(max-width: 48rem) 130vw, 100vw"
        loading="eager"
        fetchPriority="high"
      />

      <div className={styles.more}>
        <div>
          <div className="prose">
            <p>
              In that time memory has gone from DDR2 to DDR5, hard drives have given way to SSDs,
              and the iPad has gone from launch day to the secondhand shelf. Knowing what each of
              these is worth, and what to look for before paying for it, is the job.
            </p>
            <p>
              Because we do both, we look at everything twice: once as the buyer, once as the
              seller.
            </p>
          </div>
          <div className={styles.actions}>
            <Link className="button" href="/contact?i=sell">
              Sell to us
            </Link>
            <Link className="button quiet" href="/contact?i=buy">
              Buy from us
            </Link>
          </div>
        </div>

        <section aria-labelledby="since">
          <h2 id="since" className="heading">
            Since we opened
          </h2>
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
