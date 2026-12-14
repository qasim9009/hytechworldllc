import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { categories, others, type Category } from "@/content/trade";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "We buy and sell iPads, laptops and desktops, RAM and SSDs. What we trade, and what to tell us so we can give you a price.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="wrap page">
      <div className={styles.intro}>
        <h1 className="title">What we buy and sell</h1>
        <p className="lead muted">
          Each of these goes both ways. If you have it, we may buy it. If you need it, we may have
          it.
        </p>
      </div>

      <div className={styles.list}>
        {categories.map((category, index) => (
          <CategoryPanel key={category.id} category={category} first={index === 0} />
        ))}

        <section id="more" className={styles.more} aria-labelledby="more-name">
          <div>
            <h2 id="more-name" className="heading">
              Anything like that
            </h2>
            <p className="prose">
              Phones, graphics cards, monitors, hard drives. If it is consumer electronics and it
              isn’t listed here, ask us anyway.
            </p>
            <Link className="button" href="/contact?item=other">
              Ask about something else
            </Link>
          </div>
          <div className={styles.discs}>
            {others.map(({ name, icon }) => (
              <span key={name} className="disc">
                <Icon name={icon} />
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function CategoryPanel({ category, first }: { category: Category; first: boolean }) {
  const { id, name, icon, summary, tellUs, before, photo, photoAlt, focus } = category;

  return (
    <section id={id} className={styles.panel} aria-labelledby={`${id}-name`}>
      <div className={styles.photo}>
        <Image
          src={photo}
          alt={photoAlt}
          sizes="(max-width: 64rem) 94vw, 40vw"
          style={{ objectPosition: focus }}
          loading={first ? "eager" : "lazy"}
        />
      </div>

      <div className={styles.body}>
        <div className={styles.name}>
          <span className="disc">
            <Icon name={icon} />
          </span>
          <div>
            <h2 id={`${id}-name`} className="heading">
              {name}
            </h2>
            <p className="muted">{summary}</p>
          </div>
        </div>

        <div>
          <h3>What to tell us</h3>
          <ul className={styles.tell}>
            {tellUs.map((item) => (
              <li key={item}>
                <Icon name="check" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className={`prose muted ${styles.before}`}>{before}</p>

        <div className={styles.actions}>
          <Link className="button" href={`/contact?i=sell&item=${id}`}>
            Sell to us<span className="visuallyHidden">: {name}</span>
          </Link>
          <Link className="button light" href={`/contact?i=buy&item=${id}`}>
            Buy from us<span className="visuallyHidden">: {name}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
