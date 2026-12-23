"use client";

import { useActionState } from "react";
import form from "../../contact/contact.module.css";
import { signIn } from "../actions";
import styles from "../admin.module.css";

export function SignInForm() {
  const [{ email, problem }, action, busy] = useActionState(signIn, { email: "", problem: "" });

  return (
    <form action={action} className={styles.fields}>
      <div className={form.field}>
        <label className={form.label} htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          defaultValue={email}
          required
        />
      </div>
      <div className={form.field}>
        <label className={form.label} htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>
      <p role="alert" className={styles.problem}>
        {problem}
      </p>
      <button className="button" type="submit" aria-disabled={busy}>
        {busy ? "Signing in" : "Sign in"}
      </button>
    </form>
  );
}
