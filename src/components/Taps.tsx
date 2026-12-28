"use client";

import { useEffect } from "react";
import { reach, track } from "@/lib/track";

/** Notices every tap on a link that calls, texts or emails us, wherever it is on the website. */
export function Taps() {
  useEffect(() => {
    function onClick({ target }: MouseEvent) {
      const link = target instanceof Element && target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      if (link.protocol === "tel:") reach("call");
      if (link.protocol === "sms:") reach("text");
      if (link.protocol === "mailto:") track("email_click");
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
