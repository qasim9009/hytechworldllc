import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactRows } from "@/components/ContactRows";
import { Icon } from "@/components/Icon";
import { Quote } from "@/components/Quote";
import { accepted, customers, papers, questions, steps } from "@/content/recycling";
import { dial, site } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import computers from "@/images/computers.jpg";
import crate from "@/images/crate.jpg";
import ram from "@/images/ram.jpg";
import row from "@/images/row.jpg";
import tablets from "@/images/tablets.jpg";
import wall from "@/images/wall.jpg";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Sample quotes stay on their own page. A real one also appears here. */
const quote = testimonials.find(({ sample }) => !sample);

export default function HomePage() {
  const { number } = site.phones[0];

  return (
    <div>
      <div className={styles.wall} data-photo-top>
        <Image src={wall} alt="" sizes="100vw" loading="eager" />
      </div>

      <section className={`wrap ${styles.hero}`}>
        <div className={styles.words}>
          <p className={styles.badge}>
            <Icon name="pin" />
            {site.place}
          </p>
          <h1>
            We recycle <br />
            old electronics.
          </h1>
          <p className={styles.lead}>
            Clearing out an office, or just a drawer? Tell us what you have. What still works gets
            used again, and the rest is taken apart for its materials.
          </p>
          <div className={styles.actions}>
            <Link className="button light" href="/contact?i=pickup">
              Book a pickup
            </Link>
            <a className={`button ${styles.glass}`} href={dial(number)}>
              Call <span className={styles.us}>us</span>
              <span className={styles.number}>{number}</span>
            </a>
          </div>
        </div>

        <div className={styles.collage}>
          <div className={styles.tiles}>
            <div>
              <Image
                className={styles.box}
                src={crate}
                alt={`A carton printed with the name ${site.name}, packed with old laptops and tablets`}
                sizes="(max-width: 64rem) 60vw, 34vw"
                loading="eager"
                fetchPriority="high"
              />
              <Image
                src={computers}
                alt=""
                style={{ objectPosition: "50% 72%" }}
                sizes="(max-width: 64rem) 46vw, 24vw"
              />
            </div>
            <div>
              <Image
                src={tablets}
                alt=""
                style={{ objectPosition: "50% 66%" }}
                sizes="(max-width: 64rem) 46vw, 24vw"
                loading="eager"
              />
              <Image
                src={ram}
                alt=""
                style={{ objectPosition: "50% 34%" }}
                sizes="(max-width: 64rem) 46vw, 24vw"
              />
            </div>
          </div>
          <ul className={styles.chips}>
            <li>
              <Icon name="truck" />
              Pickup
            </li>
            <li>
              <Icon name="lock" />
              Drives wiped
            </li>
            <li>
              <Icon name="reuse" />
              Reused first
            </li>
          </ul>
        </div>
      </section>

      <div className={styles.sheet}>
        <section className="wrap" aria-labelledby="take">
          <div className={styles.row}>
            <h2 id="take" className={styles.small}>
              What we take
            </h2>
            <Link className={styles.more} href="/services#take">
              See the full list
            </Link>
          </div>
          <ul className={styles.grid}>
            {accepted.map(({ id, short, icon }) => (
              <li key={id}>
                <Link href={`/contact?i=pickup&item=${id}`}>
                  <span className={`disc ${styles.round}`}>
                    <Icon name={icon} />
                  </span>
                  {short}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" aria-labelledby="how">
          <div className={styles.head}>
            <h2 id="how" className="heading">
              How it works
            </h2>
            <p className="muted">Four steps, and the first one takes a minute.</p>
          </div>
          <ol className={styles.steps}>
            {steps.map(({ title, text, icon }, index) => (
              <li key={title}>
                <span className={`disc ${styles.step}`} aria-hidden="true">
                  {index + 1}
                </span>
                <div className={styles.card}>
                  <Icon name={icon} />
                  <h3>{title}</h3>
                  <p className="muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap" aria-labelledby="who">
          <div className={styles.head}>
            <h2 id="who" className="heading">
              Big clear-outs and small ones
            </h2>
            <p className="muted">
              Whoever you are, it starts the same way: you tell us what you have.
            </p>
          </div>
          <ul className={styles.customers}>
            {customers.map(({ name, text, icon }) => (
              <li key={name}>
                <span className="disc">
                  <Icon name={icon} />
                </span>
                <div>
                  <h3>{name}</h3>
                  <p className="muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" aria-labelledby="reuse">
          <div className={styles.head}>
            <h2 id="reuse" className="heading">
              Reuse first, recycle the rest
            </h2>
            <p className="muted">
              A working laptop does more good on someone’s desk than in a shredder.
            </p>
          </div>
          <div className={styles.fates}>
            <article>
              <Image
                src={tablets}
                alt="Tablets fanned out on a table, the top one switched on and showing its home screen"
                style={{ objectPosition: "50% 64%" }}
                sizes="(max-width: 64rem) 94vw, 46vw"
              />
              <span className="disc">
                <Icon name="reuse" />
              </span>
              <h3>If it works, it gets used again</h3>
              <p>
                Newer laptops, tablets, phones, memory and drives often have years left in them. We
                test them, wipe them and pass them on. If yours are worth something, we tell you
                first.
              </p>
            </article>
            <article className={styles.dark}>
              <Image
                src={ram}
                alt="Sticks of RAM lying side by side, memory chips and gold contacts in close-up"
                style={{ objectPosition: "50% 34%" }}
                sizes="(max-width: 64rem) 94vw, 46vw"
              />
              <span className="disc">
                <Icon name="recycle" />
              </span>
              <h3>If it doesn’t, it gets taken apart</h3>
              <p>
                Cracked screens, dead boards and tangled cables still hold copper, aluminum, gold
                and glass. They are sorted and broken down, so those materials can be used again.
              </p>
            </article>
          </div>
        </section>

        <section className="wrap" aria-labelledby="papers">
          <div className={styles.papers}>
            <div className={styles.head}>
              <h2 id="papers" className="heading">
                Paperwork, if you need it
              </h2>
              <p>
                Some organizations have to show where every machine went. Tell us when you book, and
                we will have it ready.
              </p>
            </div>
            <ul>
              {papers.map(({ name, text, icon }) => (
                <li key={name}>
                  <Icon name={icon} />
                  <h3>{name}</h3>
                  <p className="muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`wrap ${styles.years}`}>
          <Image
            src={row}
            alt={`An old desktop computer with ${site.name} recycling on its screen, then a laptop, an iPad, a phone, a stick of RAM and an SSD on a wooden table`}
            sizes="(max-width: 64rem) 100vw, 56vw"
          />
          <div>
            <h2 className="heading">More than two decades in electronics</h2>
            <p className="prose muted">
              {site.name} knows these machines from the inside: which parts still have years in
              them, which hold your data, and which need careful handling.
            </p>
            <Link className="button quiet" href="/about">
              About us
            </Link>
          </div>
        </section>

        {quote && (
          <section className={`wrap ${styles.said}`} aria-label="Testimonials">
            <Quote testimonial={quote} large />
            <Link className="button quiet" href="/testimonials">
              More testimonials
            </Link>
          </section>
        )}

        <section className={`wrap ${styles.questions}`} aria-labelledby="questions">
          <div>
            <h2 id="questions" className="heading">
              Questions people ask
            </h2>
            <p className="muted">
              Something else? Call{" "}
              <a className={styles.tel} href={dial(number)}>
                {number}
              </a>{" "}
              or{" "}
              <Link className={styles.tel} href="/contact?i=question">
                write to us
              </Link>
              .
            </p>
          </div>
          <div className={styles.answers}>
            {questions.map(({ ask, answer }) => (
              <details key={ask} name="questions">
                <summary>
                  {ask}
                  <span className="disc">
                    <Icon name="plus" />
                  </span>
                </summary>
                <p className="muted">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="wrap">
          <div className={styles.close}>
            <h2 className="title">Clearing out? Start with a list.</h2>
            <p className="lead muted">
              Write down roughly what you have, and we will tell you what happens next.
            </p>
            <div className={styles.actions}>
              <Link className="button" href="/contact?i=pickup">
                Book a pickup
              </Link>
              <Link className="button light" href="/contact?i=dropoff">
                Drop it off
              </Link>
            </div>
            <ContactRows />
          </div>
        </section>
      </div>
    </div>
  );
}
