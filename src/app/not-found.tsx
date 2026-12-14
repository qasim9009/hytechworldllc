import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className={`wrap page ${styles.missing}`}>
      <h1 className="title">We don’t have this page</h1>
      <p className="lead muted">The link may be old, or the address may have a typo in it.</p>
      <div>
        <Link className="button" href="/">
          Go to the homepage
        </Link>
        <Link className="button quiet" href="/services">
          See what we trade
        </Link>
      </div>
    </div>
  );
}
