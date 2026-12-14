import { dial, emailHref, mapHref, site } from "@/content/site";
import { Icon } from "./Icon";
import styles from "./ContactRows.module.css";

/** Phone numbers, email and address, plus the hours once they are filled in. */
export function ContactRows() {
  return (
    <ul className={styles.rows}>
      {site.phones.map(({ where, number }) => (
        <li key={number}>
          <a className={styles.row} href={dial(number)}>
            <span className="disc">
              <Icon name="call" />
            </span>
            <span>
              <span className={styles.label}>{where} number</span> {number}
            </span>
          </a>
        </li>
      ))}
      <li>
        <a className={styles.row} href={emailHref}>
          <span className="disc">
            <Icon name="mail" />
          </span>
          <span>
            <span className={styles.label}>Email</span> {site.email}
          </span>
        </a>
      </li>
      {site.address.length > 0 && (
        <li>
          <a className={styles.row} href={mapHref}>
            <span className="disc">
              <Icon name="pin" />
            </span>
            <span>
              <span className={styles.label}>Address</span>{" "}
              <span className={styles.lines}>{site.address.join("\n")}</span>
            </span>
          </a>
        </li>
      )}
      {site.hours && (
        <li className={styles.row}>
          <span className="disc">
            <Icon name="clock" />
          </span>
          <span>
            <span className={styles.label}>Open</span> {site.hours}
          </span>
        </li>
      )}
    </ul>
  );
}
