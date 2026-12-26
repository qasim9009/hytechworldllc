"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { track } from "@/lib/track";

/** Taps on a link that count as getting in touch, by how its address starts. */
const taps: Record<string, string> = {
  "tel:": "call_click",
  "sms:": "text_click",
  "mailto:": "email_click",
};

/**
 * The EU, Iceland, Liechtenstein, Norway, Switzerland and the UK, where a website has to ask before
 * it stores anything in someone's browser. This one doesn't ask, so there Google stores nothing.
 */
const unasked =
  "AT BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK";

/** Only the live address counts. Visits to a copy, on a computer or on Vercel, are our own. */
const isLive = () => location.hostname === new URL(site.url).hostname;
const never = () => () => {};

/**
 * Google Analytics: how many people visit, and how many of them get in touch. Not used for ads.
 * A message sent through the contact form is counted there, as generate_lead.
 */
export function Analytics({ id }: { id: string }) {
  const live = useSyncExternalStore(never, isLive, () => false);

  useEffect(() => {
    function onClick({ target }: MouseEvent) {
      const link = target instanceof Element && target.closest<HTMLAnchorElement>("a[href]");
      const tap = link && taps[link.protocol];
      if (tap) track(tap);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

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
