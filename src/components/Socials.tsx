import type { ReactNode } from "react";
import { site, socials } from "@/content/site";
import styles from "./Socials.module.css";

export type SocialApp = "Nextdoor" | "TikTok" | "Facebook" | "Instagram";

/** Our pages on the social apps. An icon can be pressed once site.ts has an address for it. */
export function Socials() {
  return (
    <div className={`wrap ${styles.socials}`}>
      <p id="socials">Find us on</p>
      <ul aria-labelledby="socials">
        {socials.map(({ app, href }) => {
          const icon = (
            <svg viewBox="0 0 48 48" fill="#fff" aria-hidden="true">
              {marks[app]}
            </svg>
          );
          return (
            <li key={app}>
              {href ? (
                <a
                  className={styles.app}
                  data-app={app}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${site.name} on ${app}`}
                >
                  {icon}
                </a>
              ) : (
                <span className={styles.app} data-app={app} role="img" aria-label={app}>
                  {icon}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** What stands on each app's own colour, on a tile of 48 by 48. */
const marks: Record<SocialApp, ReactNode> = {
  Nextdoor: (
    <path d="M24 12.3 38.6 21.6 36.4 25.1 33.5 23.3V35.6H14.5V23.3L11.6 25.1 9.4 21.6 14.5 18.3V12.3H18.8V15.6Z" />
  ),
  // The same note twice, a step apart. Where the two lie over each other, they make white.
  TikTok: [
    ["#25f4ee", -0.5],
    ["#fe2c55", 0.5],
  ].map(([colour, step]) => (
    <path
      key={colour}
      className={styles.note}
      fill={`${colour}`}
      transform={`translate(9.6 9.4) scale(1.2) translate(${step} ${step})`}
      d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
    />
  )),
  Facebook: (
    <path
      transform="scale(2)"
      d="M10.125 24v-8.458H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796V24Z"
    />
  ),
  Instagram: (
    <>
      <g fill="none" stroke="#fff" strokeWidth="3.2">
        <rect x="7.7" y="7.7" width="32.6" height="32.6" rx="8.9" />
        <circle cx="24" cy="24" r="7.6" />
      </g>
      <circle cx="33.5" cy="14.5" r="2.2" />
    </>
  ),
};
