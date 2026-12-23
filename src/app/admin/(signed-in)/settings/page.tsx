import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { site } from "@/content/site";
import { requireAdmin } from "@/lib/admin";
import { getPublicKey } from "@/lib/alerts";
import { Alerts } from "../../Alerts";
import { SignOutButton } from "../../SignOutButton";
import styles from "../../admin.module.css";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { email } = await requireAdmin();

  return (
    <>
      <div className={styles.top}>
        <h1 className="heading">Settings</h1>
      </div>

      <Alerts publicKey={await getPublicKey()} always />

      <ul className={styles.rows}>
        <li>
          <a href="/" target="_blank" rel="noopener">
            See the website
            <Icon name="arrow" />
          </a>
        </li>
      </ul>

      <p className={`muted ${styles.who}`}>
        {site.name}, signed in as {email}
      </p>
      <SignOutButton />
    </>
  );
}
