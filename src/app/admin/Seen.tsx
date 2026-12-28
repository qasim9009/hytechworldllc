"use client";

import { useEffect } from "react";
import type { Tap } from "@/lib/supabase";
import { seeTaps } from "./actions";

/** Calls and texts stop being new once the admin has had them on the screen for a moment. */
export function Seen({ kind, upTo }: { kind: Tap["kind"]; upTo: string }) {
  useEffect(() => {
    const moment = setTimeout(() => {
      seeTaps(kind, upTo).catch((error) => console.error(error));
    }, 3000);

    return () => clearTimeout(moment);
  }, [kind, upTo]);

  return null;
}
