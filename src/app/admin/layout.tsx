import type { Metadata, Viewport } from "next";
import styles from "./admin.module.css";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  description: "For the people who run the company.",
  robots: { index: false, follow: false },
  // What turns it into an app of its own once it is on a home screen.
  manifest: "/admin.webmanifest",
  appleWebApp: { title: "HTW Admin", statusBarStyle: "default" },
};

/** The app uses the whole screen, down to the bar at the bottom of an iPhone. */
export const viewport: Viewport = { viewportFit: "cover" };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <div className={styles.app}>{children}</div>;
}
