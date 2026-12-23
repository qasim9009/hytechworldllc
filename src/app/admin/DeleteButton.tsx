"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import styles from "./admin.module.css";

type Props = { action: () => Promise<void>; question: string; children: ReactNode };

/** Asks first, as there is no way back. */
export function DeleteButton({ action, question, children }: Props) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(question)) event.preventDefault();
      }}
    >
      <Button>{children}</Button>
    </form>
  );
}

function Button({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className={styles.delete} disabled={pending}>
      {pending ? "Deleting" : children}
    </button>
  );
}
