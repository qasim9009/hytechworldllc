import Link from "next/link";
import { Icon } from "./Icon";
import styles from "./FlyerBar.module.css";

/** The first one comes round again at the end, and that is where it stops. */
const walls = ["break room", "front desk", "mail room", "school", "break room"];

/** The strip above every page that offers the printable flyer. */
export function FlyerBar() {
  return (
    <aside className={styles.bar} aria-label="Flyer to print">
      <div className={`wrap ${styles.inner}`}>
        <Icon name="printer" />
        <p className={styles.words}>
          <span>Free flyer to print</span>{" "}
          <span className="visuallyHidden">for your break room, front desk, mail room or school</span>
          <span className={styles.where} aria-hidden="true">
            for your{" "}
            <span className={styles.window}>
              <span className={styles.roll}>
                {walls.map((wall, index) => (
                  <span key={index}>{wall}</span>
                ))}
              </span>
            </span>
          </span>
        </p>
        <Link className={styles.preview} href="/flyer">
          Preview<span className="visuallyHidden"> the flyer</span>
        </Link>
        <Link className={`button ${styles.print}`} href="/flyer?print=1">
          Print<span className={styles.more}> flyer</span>
        </Link>
      </div>
    </aside>
  );
}
