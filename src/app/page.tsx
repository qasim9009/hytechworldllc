import type { Metadata, Viewport } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ContactRows } from "@/components/ContactRows";
import { Icon, type IconName } from "@/components/Icon";
import { Quote } from "@/components/Quote";
import { site } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { categories, others } from "@/content/trade";
import crate from "@/images/crate.jpg";
import ram from "@/images/ram.jpg";
import tablets from "@/images/tablets.jpg";
import wide from "@/images/wide.jpg";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Lets the phone's own status bar pick up the colour of the photograph. */
export const viewport: Viewport = {
  themeColor: "#6b655f",
};

const trade: { name: string; icon: IconName; href: string }[] = [
  ...categories.map(({ id, name, icon }) => ({ name, icon, href: `/services#${id}` })),
  ...others.map(({ name, icon }) => ({ name, icon, href: "/services#more" })),
];

export default function HomePage() {
  return (
    <div className={styles.stage}>
      <div className={styles.photo} data-photo-top>
        <Image
          src={wide}
          alt="An old desktop computer, a laptop, an iPad, a phone, a stick of RAM and an SSD, lined up from largest to smallest on a wooden table in front of a sunlit wall"
          sizes="(max-width: 37.5rem) 165vw, (max-width: 64rem) 130vw, 100vw"
          quality={85}
          loading="eager"
          fetchPriority="high"
        />
      </div>

      <div className={`wrap ${styles.words}`}>
        <h1>
          We buy and sell <br />
          electronics.
        </h1>
        <Link className="button light" href="/contact">
          Get a price
        </Link>
      </div>

      <div className={styles.sheet}>
        <section className="wrap" aria-labelledby="trade">
          <h2 id="trade" className={styles.trade}>
            What we trade
          </h2>
          <ul className={styles.grid}>
            {trade.map(({ name, icon, href }) => (
              <li key={name}>
                <Link href={href}>
                  <span className={`disc ${styles.round}`}>
                    <Icon name={icon} />
                  </span>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className={`wrap ${styles.deals}`}>
          <Deal
            title="Sell the tech you’re done with"
            line="Send us a list to start"
            href="/contact?i=sell"
            link="Sell to us"
            photo={ram}
            focus="50% 34%"
            steps={[
              "Send us a list of what you have",
              "We reply with a price",
              "Hand it over and get paid",
            ]}
          />
          <Deal
            title="Buy the tech you need next"
            line="Tell us what, and how many"
            href="/contact?i=buy"
            link="Buy from us"
            photo={tablets}
            focus="50% 62%"
            steps={[
              "Say what you need, and how many",
              "We reply with a quote",
              "Pay, and take delivery",
            ]}
          />
        </div>

        <section className={`wrap ${styles.years}`}>
          <Image
            className={styles.crate}
            src={crate}
            alt={`A carton printed with the name ${site.name}, packed with laptops and tablets, with memory and drives on the floor beside it`}
            sizes="(max-width: 64rem) 100vw, 56vw"
          />
          <div className={styles.yearsText}>
            <h2 className="heading">More than two decades in the trade</h2>
            <div className="prose muted">
              <p>
                {site.name} has been buying and selling consumer electronics for more than two
                decades. iPads, computers, RAM, SSDs and most things like them.
              </p>
              <p>
                We know what they are worth, and we know what to check before they change hands.
              </p>
            </div>
            <Link className="button quiet" href="/about">
              About us
            </Link>
          </div>
        </section>

        <section className={`wrap ${styles.said}`} aria-label="Testimonials">
          <Quote testimonial={testimonials[0]} large />
          <Link className="button quiet" href="/testimonials">
            More testimonials
          </Link>
        </section>

        <section className={`wrap ${styles.close}`}>
          <div>
            <h2 className="title">Selling or buying, start with a list.</h2>
            <Link className="button" href="/contact">
              Write to us
            </Link>
          </div>
          <ContactRows />
        </section>
      </div>
    </div>
  );
}

function Deal({
  title,
  line,
  href,
  link,
  photo,
  focus,
  steps,
}: {
  title: string;
  line: string;
  href: string;
  link: string;
  photo: StaticImageData;
  /** Which part of the photograph to keep in view. */
  focus: string;
  steps: string[];
}) {
  return (
    <section>
      <div className={styles.card}>
        <Image
          src={photo}
          alt=""
          sizes="(max-width: 64rem) 62vw, 30vw"
          style={{ objectPosition: focus }}
        />
        <h2>{title}</h2>
        <p>{line}</p>
        <Link className="button light" href={href}>
          {link}
        </Link>
      </div>
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step}>
            <span className="disc" aria-hidden="true">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </section>
  );
}
