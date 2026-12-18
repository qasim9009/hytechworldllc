import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Choose } from "@/components/Choose";
import { ContactRows } from "@/components/ContactRows";
import { Flyer } from "@/components/Flyer";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { Greeting } from "@/components/mascot/Greeting";
import { HyChat } from "@/components/mascot/HyChat";
import { Haul } from "@/components/mascot/Haul";
import { Hy } from "@/components/mascot/Hy";
import { Scene } from "@/components/mascot/Scene";
import { MessageUs } from "@/components/MessageUs";
import { Quote } from "@/components/Quote";
import { Road } from "@/components/Road";
import { Swap } from "@/components/Swap";
import {
  accepted,
  customers,
  leaders,
  questions,
  rolling,
  scenes,
  steps,
} from "@/content/recycling";
import { hello, starters } from "@/content/hy";
import { dial, local, site, textTo } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import box from "@/images/box.jpg";
import handover from "@/images/handover.jpg";
import rows from "@/images/rows.jpg";
import stacks from "@/images/stacks.jpg";
import upright from "@/images/upright.jpg";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** The top of this page is dark green, and a phone's status bar follows it. */
export const viewport: Viewport = { themeColor: "#1f5037" };

/**
 * The first three real quotes. The samples only fill in while you work on the
 * site on your own computer, to show what the section looks like.
 */
const best = testimonials
  .filter(({ sample }) => !sample || process.env.NODE_ENV === "development")
  .slice(0, 3);

export default function HomePage() {
  const number = site.phone;

  return (
    <div className={styles.home}>
      <div className={styles.behind}>
        <div className={styles.wall} data-photo-top />
      </div>

      <section className={`wrap ${styles.hero}`}>
        <div className={styles.words}>
          <p className={styles.badge}>
            <Icon name="recycle" />
            Electronics recycling in {site.place}
          </p>
          <h1>
            When It Comes to <br />
            Cash for Tech, <br />
            <span className={styles.lime}>We Mean Business.</span>
          </h1>
          <p className={styles.lead}>
            We pick it up for free, and wipe or destroy every hard drive. Cash for what still has
            value, and free recycling for the rest.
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
              <strong>$0</strong> for pickup at your door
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
            <form className={styles.offer} action="/contact" method="get" autoComplete="off">
              <input type="hidden" name="i" value="offer" />
              <Swap />
              <h2>Get a cash offer</h2>
              <p>
                Pick what you have. <span>We’ll tell you what it’s worth.</span>
              </p>
              <div className={styles.ready}>
                <Choose
                  name="item"
                  prompt="What do you have?"
                  options={accepted.map(({ id, short, icon }) => ({ id, label: short, icon }))}
                />
                <button className={`button ${styles.go}`} type="submit">
                  Get my offer
                  <Icon name="arrow" />
                </button>
              </div>
              <p className={styles.or}>
                Or text a photo to <a href={textTo(number)}>{local(number)}</a>
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* What we buy, rolling past. Two copies, so there is never a gap. */}
      <div className={styles.band} aria-hidden="true">
        {[1, 2].map((copy) => (
          <ul key={copy}>
            {rolling.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>

      <div className={styles.sheet}>
        <section className="wrap" aria-labelledby="ways">
          <div className={styles.ways}>
            <h2 id="ways" className="heading">
              Every way to clear out old electronics
            </h2>
            <Greeting after={<HyChat hy={<Hy pose="stand" />} hello={hello} starters={starters} />}>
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

        <section className="wrap" aria-labelledby="flyer">
          <div className={styles.handout}>
            <div>
              <h2 id="flyer" className="heading">
                Our flyer, on one page
              </h2>
              <p>
                What we buy, what we don’t, and how to reach us. Put it up in your break room, front
                desk or school.
              </p>
              <div className={styles.actions}>
                <Link className={`button ${styles.go}`} href="/flyer">
                  Open the flyer
                  <Icon name="arrow" />
                </Link>
                <Link className="button light" href="/flyer?print=1">
                  Print it
                </Link>
              </div>
            </div>
            {/* The button beside it goes to the same place, so this one is only for a mouse or a finger. */}
            <Link className={styles.pinned} href="/flyer" tabIndex={-1} aria-hidden="true">
              <Flyer />
            </Link>
          </div>
        </section>

        <section className="wrap" aria-labelledby="easy">
          <div className={styles.easy}>
            <div>
              <p className={styles.over}>Cash for your old tech</p>
              <h2 id="easy" className="heading">
                Easy for you. <br />
                Safe for your data.
              </h2>
              <p className="prose muted">
                Old, scuffed or broken, it’s worth asking. Send us a list or text us a photo, and
                we’ll make you an offer before anything moves. Then we pick it up for free, pay you
                for what still has value, and wipe or destroy every drive.
              </p>
              <a className={styles.onward} href="#how">
                See how it works
                <Icon name="arrow" />
              </a>
            </div>
            <div className={styles.shown}>
              <Image
                src={handover}
                alt="Two hands pass over a cardboard box full of old laptops, with a keyboard, headphones, a mouse and cables on top"
                style={{ objectPosition: "50% 60%" }}
                sizes="(max-width: 64rem) 94vw, 56vw"
              />
              {/* The same thing the words say, as two text messages. */}
              <div className={styles.talk} aria-hidden="true">
                <p>This whole box. Worth anything?</p>
                <p>Yes. Here’s our offer.</p>
              </div>
            </div>
          </div>

          <details className={styles.take}>
            <summary>
              <h2 id="take">What we buy</h2>
              <span className={styles.any}>Any brand, any age, working or broken.</span>
              <span className={styles.peek}>
                {accepted.map(({ id, icon }) => (
                  <Icon key={id} name={icon} />
                ))}
              </span>
              <span className="disc">
                <Icon name="down" />
              </span>
            </summary>
            <div className={styles.list}>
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
              <div className={styles.not}>
                <Icon name="hazard" />
                <p>
                  We don’t buy TVs, large appliances or hazardous waste. Not sure?{" "}
                  <a href={textTo(number)}>Text us a photo</a>.
                </p>
                <Link className={styles.more} href="/services#take">
                  See the full list
                </Link>
              </div>
            </div>
          </details>
        </section>

        <section className="wrap" aria-labelledby="good">
          <div className={styles.good}>
            <div>
              <p className={styles.over}>Nothing left in a drawer</p>
              <h2 id="good" className="heading">
                Get paid to go green
              </h2>
              <p>
                What still works gets used again. What nobody can use is recycled, free of charge.
                Either way, it stays out of the trash.
              </p>
              <Link className={styles.onward} href="/services#recycling">
                What happens to it
                <Icon name="arrow" />
              </Link>
            </div>
            <Haul />
          </div>
        </section>

        {best.length > 0 && (
          <section className="wrap" aria-labelledby="said">
            <div className={styles.row}>
              <h2 id="said" className="heading">
                What customers say
              </h2>
              <Link className={styles.more} href="/testimonials">
                See them all
              </Link>
            </div>
            {/* It can be reached with the keyboard, as on phones it is a row that scrolls. */}
            <ul className={styles.said} tabIndex={0} aria-labelledby="said">
              {best.map((testimonial, index) => (
                <li key={testimonial.quote}>
                  <Quote testimonial={testimonial} dark={index === 0} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="wrap" aria-labelledby="how">
          <div className={styles.head}>
            <h2 id="how" className="heading">
              How it works
            </h2>
            <p className="muted">You send one message. We do the lifting.</p>
          </div>
          <Road className={styles.steps}>
            {steps.map(({ title, text, icon }, index) => (
              <li key={title} style={{ "--i": index } as CSSProperties}>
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
          </Road>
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
                Older or damaged equipment rarely sells again. We take it on the same trip anyway.
              </p>
            </article>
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
              <Link className="button light" href="/contact?i=offer">
                Get a cash offer
              </Link>
            </div>
            <ContactRows />
          </div>
        </section>
      </div>

      <MessageUs logo={<Logo name="message" />} />
    </div>
  );
}
