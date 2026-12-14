import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { accepted, refused, services, type Service } from "@/content/recycling";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Pickup, data destruction, buyback and recycling for old laptops, servers, iPads and network gear, with the full list of what we take.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="wrap page">
      <div className={styles.intro}>
        <h1 className="title">What we do with old electronics</h1>
        <p className="lead muted">
          We collect it, destroy the data, and pay you for what still has value. The rest is
          recycled, free of charge.
        </p>
      </div>

      <div className={styles.list}>
        {services.map((service, index) => (
          <ServicePanel key={service.id} service={service} first={index === 0} />
        ))}
      </div>

      <section id="take" className={styles.take} aria-labelledby="take-name">
        <div className={styles.head}>
          <h2 id="take-name" className="heading">
            What we take
          </h2>
          <p className="muted">
            Working or broken, any brand. If it isn’t on the list, <Link href="/contact?i=question">ask us</Link>.
          </p>
        </div>
        <ul className={styles.accepted}>
          {accepted.map(({ id, name, examples, icon }) => (
            <li key={id}>
              <span className="disc">
                <Icon name={icon} />
              </span>
              <div>
                <h3>{name}</h3>
                <p className="muted">{examples}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.refused}>
          <div>
            <h2 className={styles.small}>What we can’t take</h2>
            <p className="muted">
              These need a specialist. Your city or county can tell you who collects them.
            </p>
          </div>
          <ul>
            {refused.map(({ name, icon }) => (
              <li key={name}>
                <span className={`disc ${styles.no}`}>
                  <Icon name={icon} />
                  <span className={styles.cross}>
                    <Icon name="plus" />
                  </span>
                </span>
                {name}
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

function ServicePanel({ service, first }: { service: Service; first: boolean }) {
  const { id, name, icon, text, listTitle, list, photo, photoAlt, focus, link } = service;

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
        <div>
          <div className={styles.name}>
            <span className="disc">
              <Icon name={icon} />
            </span>
            <h2 id={`${id}-name`} className="heading">
              {name}
            </h2>
          </div>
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
