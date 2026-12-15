import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactRows } from "@/components/ContactRows";
import { Icon } from "@/components/Icon";
import { Greeting } from "@/components/mascot/Greeting";
import { HyChat } from "@/components/mascot/HyChat";
import { Hy } from "@/components/mascot/Hy";
import { Scene } from "@/components/mascot/Scene";
import { Quote } from "@/components/Quote";
import { accepted, customers, leaders, papers, questions, scenes, steps } from "@/content/recycling";
import { hello, starters } from "@/content/hy";
import { dial, local, site, textTo } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import box from "@/images/box.jpg";
import rows from "@/images/rows.jpg";
import stacks from "@/images/stacks.jpg";
import upright from "@/images/upright.jpg";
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
      <div className={styles.wall} data-photo-top />

      <section className={`wrap ${styles.hero}`}>
        <div className={styles.words}>
          <p className={styles.badge}>
            <Icon name="recycle" />
            Electronics recycling in {site.place}
          </p>
          <h1>
            Recycle old tech. <br />
            <span className={styles.lime}>Get cash for it.</span>
          </h1>
          <p className={styles.lead}>
            Free pickup, or drop it off in Springfield. Every hard drive wiped or destroyed. Cash
            for what still has value, and free recycling for the rest.
          </p>
          <div className={styles.actions}>
            <Link className={`button ${styles.bright} ${styles.go}`} href="/contact?i=pickup">
              Book a free pickup
              <Icon name="arrow" />
            </Link>
            <a className={`button ${styles.glass}`} href={dial(number)}>
              Call <span className={styles.us}>us</span>
              <span className={styles.number}>{number}</span>
            </a>
          </div>
          <ul className={styles.facts}>
            <li>
              <strong>20+</strong> years in electronics
            </li>
            <li>
              <strong>$0</strong> to pick up or drop off
            </li>
            <li>
              <strong>100%</strong> of drives wiped or destroyed
            </li>
          </ul>
        </div>

        <div className={styles.side}>
          <Image
            className={styles.photo}
            src={box}
            alt="A white cardboard box packed with used laptops"
            sizes="(max-width: 64rem) 44vw, 26vw"
          />
          <div className={styles.ask}>
            <Hy pose="wave" className={styles.hy} />
            {/* Sends the picks on to the contact form, which starts with them ticked. */}
            <form className={styles.offer} action="/contact" method="get">
              <input type="hidden" name="i" value="offer" />
              <h2>Get a cash offer</h2>
              <p>Pick what you have. We’ll tell you what it’s worth.</p>
              <fieldset>
                <legend className="visuallyHidden">What you have</legend>
                <div className={styles.picks}>
                  {accepted.map(({ id, short, icon }) => (
                    <label key={id}>
                      <input type="checkbox" name="item" value={id} />
                      <Icon name={icon} />
                      {short}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button className={`button ${styles.go}`} type="submit">
                Get my offer
                <Icon name="arrow" />
              </button>
              <p className={styles.or}>
                Or text a photo to <a href={textTo(number)}>{local(number)}</a>
              </p>
            </form>
          </div>
        </div>
      </section>

      <div className={styles.sheet}>
        <section className="wrap" aria-labelledby="ways">
          <div className={styles.ways}>
            <h2 id="ways" className="heading">
              Every way to clear out old electronics
            </h2>
            <Greeting
              after={<HyChat hy={<Hy pose="stand" />} hello={hello} starters={starters} />}
            >
              Hi, I’m Hy. From one phone to a whole data center, here is everything we do. Got a
              question? Just ask.
            </Greeting>
          </div>
          <ul className={styles.scenes}>
            {scenes.map(({ id, scene, name, short }) => (
              <li key={id}>
                <div className={styles.stage}>
                  <Scene id={scene} decorative />
                </div>
                <h3>
                  <Link href={`/services#${id}`}>{name}</Link>
                </h3>
                <p className="muted">{short}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" aria-labelledby="take">
          <div className={styles.row}>
            <h2 id="take" className={styles.small}>
              What we buy
            </h2>
            <Link className={styles.more} href="/services#take">
              See the full list
            </Link>
          </div>
          <p className={styles.any}>
            Any brand, any age, working or broken. We’ll make you an offer.
          </p>
          <ul className={styles.grid}>
            {accepted.map(({ id, short, icon }) => (
              <li key={id}>
                <Link href={`/contact?i=offer&item=${id}`}>
                  <span className={`disc ${styles.round}`}>
                    <Icon name={icon} />
                  </span>
                  {short}
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.not}>
            <Icon name="hazard" />
            <span>
              We don’t buy TVs, large appliances or hazardous waste. Not sure?{" "}
              <a href={textTo(number)}>Text us a photo</a>.
            </span>
          </p>
        </section>

        <section className="wrap" aria-labelledby="how">
          <div className={styles.head}>
            <h2 id="how" className="heading">
              How it works
            </h2>
            <p className="muted">You send one message. The lifting and the paperwork are ours.</p>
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
              From one office to a whole district
            </h2>
            <p className="muted">Ten laptops or ten pallets, it starts with the same message.</p>
          </div>
          <ul className={styles.who}>
            {leaders.map(({ name, text, icon, photo, photoAlt, points, next }, index) => (
              <li key={name} className={index ? styles.mint : styles.deep}>
                <Image
                  src={photo}
                  alt={photoAlt}
                  sizes={
                    index
                      ? "(max-width: 48rem) 94vw, (max-width: 64rem) 46vw, 20vw"
                      : "(max-width: 48rem) 94vw, 48vw"
                  }
                />
                <div className={styles.about}>
                  <span className={styles.mark}>
                    <Icon name={icon} />
                  </span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <ul className={styles.points}>
                    {points.map((point) => (
                      <li key={point}>
                        <Icon name="check" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link className={`button ${index ? "" : "light"} ${styles.go}`} href={next.href}>
                    {next.label}
                    <Icon name="arrow" />
                  </Link>
                </div>
              </li>
            ))}
            {customers.map(({ name, text, icon, next }) => (
              <li key={name} className={styles.tile}>
                <span className={styles.ghost}>
                  <Icon name={icon} />
                </span>
                <span className={styles.mark}>
                  <Icon name={icon} />
                </span>
                <h3 id={`who-${icon}`}>{name}</h3>
                <p>{text}</p>
                <Link className={styles.next} href={next.href} aria-describedby={`who-${icon}`}>
                  {next.label}
                  <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" aria-labelledby="worth">
          <div className={styles.head}>
            <h2 id="worth" className="heading">
              What pays, and what recycles free
            </h2>
            <p className="muted">
              Newer business equipment usually has resale value. The older things can go with it, at
              no charge.
            </p>
          </div>
          <div className={styles.fates}>
            <article>
              <Image
                src={stacks}
                alt="Two neat stacks of black business laptops on a shelf"
                style={{ objectPosition: "50% 45%" }}
                sizes="(max-width: 64rem) 94vw, 46vw"
              />
              <span className="disc">
                <Icon name="money" />
              </span>
              <h3>Usually worth money</h3>
              <p>
                Business laptops up to about five years old do best: MacBook, ThinkPad, Latitude,
                EliteBook. Newer desktops, servers, iPads, phones and network gear can pay too. The
                newer it is and the better it looks, the more you get.
              </p>
            </article>
            <article className={styles.dark}>
              <Image
                src={upright}
                alt="A row of older silver laptops standing on their sides, scuffed along the edges"
                style={{ objectPosition: "50% 36%" }}
                sizes="(max-width: 64rem) 94vw, 46vw"
              />
              <span className="disc">
                <Icon name="recycle" />
              </span>
              <h3>Recycled free</h3>
              <p>
                Older, damaged or home-use equipment rarely sells again. We take it on the same trip
                anyway. It is sorted and taken apart, so its metal, glass and plastic can be used
                again.
              </p>
            </article>
          </div>
        </section>

        <section className="wrap" aria-labelledby="papers">
          <div className={styles.papers}>
            <div className={styles.head}>
              <h2 id="papers" className="heading">
                Paperwork for your records
              </h2>
              <p>
                Auditors want to know where every machine went. It is free for businesses: ask when
                you book, and we will have it ready.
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
            src={rows}
            alt="Long warehouse shelves filled with stacks of silver laptops"
            style={{ objectPosition: "50% 42%" }}
            sizes="(max-width: 64rem) 94vw, 56vw"
          />
          <div>
            <h2 className="heading">More than two decades in electronics</h2>
            <p className="prose muted">
              {site.name} knows this equipment from the inside: what still has value, what holds
              your data, and what needs careful handling. The trade calls it IT asset disposition,
              or ITAD.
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
              Write down roughly what you have. We will tell you what it could be worth, and when we
              can collect it.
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
