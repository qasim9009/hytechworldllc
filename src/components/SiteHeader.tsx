import Link from "next/link";
import { dial, site } from "@/content/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const { number } = site.phones[0];

  return (
    <header className={`wrap ${styles.header}`}>
      <Link href="/" className={styles.brand}>
        <Logo className={styles.disc} />
        <span>
          <span className={styles.name}>{site.name}</span>{" "}
          <span className={styles.tagline}>{site.tagline}</span>
        </span>
      </Link>

      <nav aria-label="Main" className={styles.nav}>
        <NavLinks />
      </nav>

      <Link href="/contact?i=pickup" className={`button ${styles.book}`}>
        Book a pickup
      </Link>
      <a href={dial(number)} className={`disc ${styles.disc} ${styles.call}`}>
        <Icon name="call" />
        <span className="visuallyHidden">Call {number}</span>
      </a>
    </header>
  );
}
