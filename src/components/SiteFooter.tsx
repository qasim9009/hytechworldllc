import Link from "next/link";
import { dial, emailHref, nav, site } from "@/content/site";
import { Socials } from "./Socials";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Socials />
      <div className={`wrap ${styles.inner}`}>
        <ul className={styles.contact}>
          <li>
            <a href={dial(site.phone)}>{site.phone}</a>
          </li>
          <li>
            <a href={emailHref}>{site.email}</a>
          </li>
          <li>
            <Link href="/flyer">Flyer to print</Link>
          </li>
          <li>
            <Link href="/privacy">Privacy</Link>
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
