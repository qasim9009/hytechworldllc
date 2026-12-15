import type { ReactNode } from "react";
import { Hy } from "./Hy";
import styles from "./mascot.module.css";

/** Hy waving, with something to say, and anything that follows it, such as a box to ask him. */
export function Greeting({
  children,
  className,
  after,
}: {
  children: ReactNode;
  className?: string;
  after?: ReactNode;
}) {
  const bubble = <p className={styles.bubble}>{children}</p>;
  return (
    <div className={`${styles.greeting} ${className ?? ""}`}>
      <Hy pose="wave" className={styles.greeter} />
      {after ? (
        <div className={styles.said}>
          {bubble}
          {after}
        </div>
      ) : (
        bubble
      )}
    </div>
  );
}
