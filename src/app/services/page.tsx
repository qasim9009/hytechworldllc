import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Greeting } from "@/components/mascot/Greeting";
import { Scene } from "@/components/mascot/Scene";
import { accepted, refused, services, type Service } from "@/content/recycling";
import { local, site, textTo } from "@/content/site";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Free drop-off and pickup, collection bins, recycling days, data wiping, hard drive destruction and cash for old electronics in Springfield, Virginia.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const { number } = site.phones[0];

  return (
    <div className="wrap page">
      <div className={styles.intro}>
        <div>
          <h1 className="title">Everything we do with old electronics</h1>
          <p className="lead muted">
            Drop it off, have it picked up, or fill one of our bins. We clear the data, pay you for
            what still has value, and recycle the rest.
          </p>
        </div>
        <Greeting>Hi, I’m Hy. Scroll down, and I’ll show you how each one works.</Greeting>
      </div>

      <nav className={styles.jump} aria-label="Services on this page">
        <ul>
          {services.map(({ id, name }) => (
            <li key={id}>
              <a href={`#${id}`}>{name}</a>
            </li>
          ))}
          <li>
            <a href="#take">What we buy</a>
          </li>
        </ul>
      </nav>

      <div className={styles.list}>
        {services.map((service) => (
          <ServicePanel key={service.id} service={service} />
        ))}
      </div>

      <section id="take" className={styles.take} aria-labelledby="take-name">
        <div className={styles.head}>
          <h2 id="take-name" className="heading">
            What we buy
          </h2>
          <p className="muted">
            Any brand, any age. We’ll make you an offer, and every hard drive is wiped or destroyed.
          </p>
        </div>
        <ul className={styles.accepted}>
          {accepted.map(({ id, name, examples, note, icon }) => (
            <li key={id}>
              <span className="disc">
                <Icon name={icon} />
              </span>
              <div>
                <h3>{name}</h3>
                <p className="muted">
                  {examples}
                  {note && (
                    <>
                      . <strong>{note}</strong>
                    </>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.refused}>
          <div>
            <h2 className={styles.small}>What we don’t buy</h2>
            <p className="muted">
              Not sure about something? <a href={textTo(number)}>Text us a photo</a> at{" "}
              <span className={styles.phone}>{local(number)}</span>.
            </p>
          </div>
          <ul>
            {refused.map(({ name, examples, icon }) => (
              <li key={name}>
                <span className={`disc ${styles.no}`}>
                  <Icon name={icon} />
                  <span className={styles.cross}>
                    <Icon name="plus" />
                  </span>
                </span>
                <div>
                  <h3>{name}</h3>
                  <p className="muted">{examples}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.flyer}>
          <p>Want this list on a wall? It fits on one page.</p>
          <div className={styles.actions}>
            <Link className="button" href="/flyer?print=1">
              Print the flyer
            </Link>
            <Link className="button quiet" href="/flyer">
              Preview
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServicePanel({ service }: { service: Service }) {
  const { id, name, text, listTitle, list, link } = service;

  return (
    <section id={id} className={styles.panel} aria-labelledby={`${id}-name`}>
      <div className={styles.art}>
        {"scene" in service ? (
          <Scene id={service.scene} />
        ) : (
          <Image
            src={service.photo}
            alt={service.photoAlt}
            sizes="(max-width: 64rem) 94vw, 40vw"
            style={{ objectPosition: service.focus }}
          />
        )}
      </div>

      <div className={styles.body}>
        <div>
          <h2 id={`${id}-name`} className="heading">
            {name}
          </h2>
          <p className={styles.text}>{text}</p>
        </div>

        <div>
          <h3 className={styles.listTitle}>{listTitle}</h3>
          <ul className={styles.ticks}>
            {list.map((item) => (
              <li key={item}>
                <Icon name="check" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {link && (
          <Link className="button" href={link.href}>
            {link.label}
          </Link>
        )}
      </div>
    </section>
  );
}
