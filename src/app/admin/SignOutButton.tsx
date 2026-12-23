"use client";

import { useTransition } from "react";
import { signOut } from "./actions";
import { getSubscription } from "./device";

export function SignOutButton() {
  const [busy, start] = useTransition();

  return (
    <button
      type="button"
      className="button quiet"
      aria-disabled={busy}
      onClick={() =>
        start(async () => {
          const subscription = await getSubscription();
          await subscription?.unsubscribe();
          await navigator.setAppBadge?.(0).catch(() => {});
          await signOut(subscription?.endpoint ?? null);
        })
      }
    >
      {busy ? "Signing out" : "Sign out"}
    </button>
  );
}
