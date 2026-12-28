"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { turnAlertsOn } from "./actions";
import { getSubscription, startWorker, toSaved } from "./device";

/**
 * An app on a home screen has no reload button and can stay open for days. So the leads, calls and
 * texts get the latest by themselves: every minute, whenever the app is looked at again, and
 * whenever an alert comes in. A tap on an alert opens what it is about. The number of new ones goes
 * on the app's icon.
 */
export function KeepFresh({ waiting }: { waiting: number }) {
  const router = useRouter();
  // Not while a testimonial is being written: nothing should disturb that.
  const onList = /^\/admin\/(leads|taps)/.test(usePathname());

  useEffect(() => {
    const getLatest = () => {
      if (onList && navigator.onLine && document.visibilityState === "visible") router.refresh();
    };
    const whenTold = ({ data }: MessageEvent<{ open?: string }>) => {
      if (data.open) router.push(data.open);
      else getLatest();
    };

    const everyMinute = setInterval(getLatest, 60_000);
    document.addEventListener("visibilitychange", getLatest);
    window.addEventListener("online", getLatest);
    navigator.serviceWorker?.addEventListener("message", whenTold);
    return () => {
      clearInterval(everyMinute);
      document.removeEventListener("visibilitychange", getLatest);
      window.removeEventListener("online", getLatest);
      navigator.serviceWorker?.removeEventListener("message", whenTold);
    };
  }, [router, onList]);

  useEffect(() => {
    // Phones sometimes change the address their alerts go to, so it is saved again each time.
    startWorker()
      .then(getSubscription)
      .then((subscription) => subscription && turnAlertsOn(toSaved(subscription)))
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    navigator.setAppBadge?.(waiting).catch(() => {});
  }, [waiting]);

  return null;
}
