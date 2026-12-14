"use client";

import { useEffect } from "react";
import { Icon } from "@/components/Icon";
import styles from "./flyer.module.css";

/** Links that end in /flyer?print=1 open the print window by themselves. */
export function PrintButton() {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("print")) return;

    // Taken out of the address first, so coming back here doesn't print again.
    url.searchParams.delete("print");
    window.history.replaceState(null, "", url);

    // The photo and the lettering have to be there before the paper is.
    const pictures = Array.from(document.images, (image) => image.decode().catch(() => {}));
    Promise.all([document.fonts.ready, ...pictures]).then(() => window.print());
  }, []);

  return (
    <button className={`button ${styles.print}`} type="button" onClick={() => window.print()}>
      <Icon name="printer" />
      Print flyer
    </button>
  );
}
