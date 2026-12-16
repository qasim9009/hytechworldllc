import type { Metadata } from "next";
import { Flyer } from "@/components/Flyer";
import { PrintButton } from "./PrintButton";
import styles from "./flyer.module.css";

export const metadata: Metadata = {
  title: "Flyer to print",
  description:
    "Cash for your electronics, with free pickup: a one-page flyer listing what HyTechWorldLLC buys, and what it doesn’t.",
  alternates: { canonical: "/flyer" },
};

export default function FlyerPage() {
  return (
    <div className={`page ${styles.desk}`}>
      <div className={`wrap ${styles.tools}`}>
        <div>
          <h1 className="heading">Flyer to print</h1>
          <p className="muted">
            One letter-size page. To email it, choose “Save as PDF” when the print window opens.
          </p>
        </div>
        <PrintButton />
      </div>

      <div className={`wrap ${styles.table}`}>
        <div className={styles.fit}>
          <Flyer />
        </div>
      </div>
    </div>
  );
}
