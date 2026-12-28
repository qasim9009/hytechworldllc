"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import styles from "./admin.module.css";

type Look = { small?: boolean; children: ReactNode };
type Props = Look & { action: () => Promise<void>; question: string };

/** Asks first, as there is no way back. `small` is for an icon at the end of a row. */
export function DeleteButton({ action, question, ...look }: Props) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(question)) event.preventDefault();
      }}
    >
      <Button {...look} />
    </form>
  );
}

function Button({ small, children }: Look) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className={small ? styles.remove : styles.delete} disabled={pending}>
      {pending && !small ? "Deleting" : children}
    </button>
  );
}
