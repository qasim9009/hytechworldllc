"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";
import { Icon } from "./Icon";
import styles from "./NavLinks.module.css";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className={styles.list}>
      {nav.map(({ href, label, icon }) => (
        <li key={href}>
          <Link
            href={href}
            className={styles.link}
            aria-current={pathname === href ? "page" : undefined}
          >
            <Icon name={icon} />
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
