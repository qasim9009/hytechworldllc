"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { isLive } from "@/lib/track";

/**
 * The EU, Iceland, Liechtenstein, Norway, Switzerland and the UK, where a website has to ask before
 * it stores anything in someone's browser. This one doesn't ask, so there Google stores nothing.
 */
const unasked =
  "AT BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK";

const never = () => () => {};

/**
 * Google Analytics: how many people visit, and how many of them get in touch. Not used for ads.
 * A message sent through the contact form is counted there, as generate_lead, and taps on Call,
 * Text and Email in Taps.tsx.
 */
export function Analytics({ id }: { id: string }) {
  const live = useSyncExternalStore(never, isLive, () => false);

  if (!live) return null;

  return (
    <>
      <Script id="google-analytics">{`
        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        gtag("consent", "default", {
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          analytics_storage: "granted",
        });
        gtag("consent", "default", {
          analytics_storage: "denied",
          region: ${JSON.stringify(unasked.split(" "))},
        });
        gtag("js", new Date());
      `}</Script>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${id}`} />
    </>
  );
}
