"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";
import look from "@/components/NavLinks.module.css";
import styles from "./admin.module.css";

const tabs = [
  { part: "leads", href: "/admin/leads", label: "Leads", icon: "mail" },
  { part: "taps", href: "/admin/taps/call", label: "Calls & texts", icon: "call" },
  { part: "testimonials", href: "/admin/testimonials", label: "Testimonials", icon: "quote" },
  { part: "settings", href: "/admin/settings", label: "Settings", icon: "settings" },
] as const;

/** The same floating menu as on the website. `fresh` is how many new ones each part has. */
export function Tabs({ fresh }: { fresh: Partial<Record<string, number>> }) {
  const here = usePathname().split("/")[2];

  return (
    <nav aria-label="Admin" className={styles.tabs}>
      <ul className={look.list}>
        {tabs.map(({ part, href, label, icon }) => {
          const count = fresh[part] ?? 0;

          return (
            <li key={part}>
              <Link
                href={href}
                className={`${look.link} ${styles.tab}`}
                aria-current={part === here ? "page" : undefined}
              >
                <Icon name={icon} />
                {label}
                {count > 0 && (
                  <span className={styles.count}>
                    {count}
                    <span className="visuallyHidden"> new</span>
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
