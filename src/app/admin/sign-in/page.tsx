import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { getAdmin } from "@/lib/admin";
import { connected, missing } from "@/lib/supabase";
import styles from "../admin.module.css";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage() {
  if (await getAdmin()) redirect("/admin/leads");

  return (
    <div className={styles.door}>
      <Logo name="door" className={styles.logo} />
      <h1 className="heading">Admin</h1>
      {connected ? (
        <SignInForm />
      ) : (
        <div className={`prose muted ${styles.unready}`}>
          <p>The database isn’t connected yet. Still missing:</p>
          <ul>
            {missing.map((name) => (
              <li key={name}>
                <code>{name}</code>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
