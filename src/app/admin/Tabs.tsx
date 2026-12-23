"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";
import look from "@/components/NavLinks.module.css";
import styles from "./admin.module.css";

const tabs = [
  { href: "/admin/leads", label: "Leads", icon: "mail" },
  { href: "/admin/testimonials", label: "Testimonials", icon: "quote" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
] as const;

/** The same floating menu as on the website, with the number of new leads on it. */
export function Tabs({ newLeads }: { newLeads: number }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className={styles.tabs}>
      <ul className={look.list}>
        {tabs.map(({ href, label, icon }) => (
          <li key={href}>
            <Link
              href={href}
              className={`${look.link} ${styles.tab}`}
              aria-current={pathname.startsWith(href) ? "page" : undefined}
            >
              <Icon name={icon} />
              {label}
              {href === "/admin/leads" && newLeads > 0 && (
                <span className={styles.count}>
                  {newLeads}
                  <span className="visuallyHidden"> new</span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
