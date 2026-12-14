import Link from "next/link";
import { dial, emailHref, nav, site } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <ul className={styles.contact}>
          {site.phones.map(({ number }) => (
            <li key={number}>
              <a href={dial(number)}>{number}</a>
            </li>
          ))}
          <li>
            <a href={emailHref}>{site.email}</a>
          </li>
          <li>
            <Link href="/flyer">Flyer to print</Link>
          </li>
        </ul>
        <nav aria-label="Footer">
          <ul>
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* Non-breaking spaces, so it only ever wraps between its parts. */}
        <address>{site.address.map((line) => line.replaceAll(" ", "\u00a0")).join(", ")}</address>
        <p>© {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
