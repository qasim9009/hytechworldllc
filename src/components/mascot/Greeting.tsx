import type { ReactNode } from "react";
import { Hy } from "./Hy";
import styles from "./mascot.module.css";

/** Hy waving, with something to say. */
export function Greeting({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`${styles.greeting} ${className ?? ""}`}>
      <Hy pose="wave" className={styles.greeter} />
      <p className={styles.bubble}>{children}</p>
    </div>
  );
}
