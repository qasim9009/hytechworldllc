"use client";

import { useEffect } from "react";
import styles from "../admin.module.css";

export default function AdminError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <div className={styles.empty}>
      <h1 className="heading">That didn’t work</h1>
      <p className="muted">
        The database could not be reached, or it said no. Nothing you had saved is lost.
      </p>
      <button type="button" className="button" onClick={() => retry()}>
        Try again
      </button>
    </div>
  );
}
