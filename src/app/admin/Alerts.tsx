"use client";

import { useEffect, useState, useTransition } from "react";
import { Icon } from "@/components/Icon";
import { sendTestAlert, turnAlertsOff, turnAlertsOn } from "./actions";
import { canAlert, getSubscription, isFor, startWorker, toBytes, toSaved } from "./device";
import styles from "./admin.module.css";

type State = "checking" | "install" | "never" | "blocked" | "off" | "on";

async function look(publicKey: string): Promise<State> {
  if (!canAlert()) {
    // An iPhone or iPad only has alerts for apps on its home screen. An iPad says it is a Mac.
    const apple = /iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
    const installed = window.matchMedia("(display-mode: standalone)").matches;
    return apple && !installed ? "install" : "never";
  }
  if (Notification.permission === "denied") return "blocked";

  const subscription = await getSubscription();
  if (subscription && !isFor(subscription, publicKey)) {
    await subscription.unsubscribe();
    return "off";
  }
  return subscription ? "on" : "off";
}

/**
 * Alerts for new leads, calls and texts on this phone or computer. On the leads page it only shows
 * as long as there is something left to do. `always` is for the settings.
 */
export function Alerts({ publicKey, always }: { publicKey: string; always?: boolean }) {
  const [state, setState] = useState<State>("checking");
  const [note, setNote] = useState("");
  const [busy, start] = useTransition();

  useEffect(() => {
    // If the phone can't say, it is worth trying: turning them on then tells what is wrong.
    look(publicKey).then(setState, () => setState("off"));
  }, [publicKey]);

  const run = (action: () => Promise<void>) => () => {
    if (busy) return;
    setNote("");
    start(() =>
      action().catch((error) => {
        console.error(error);
        setNote("That didn’t work. Check your connection and try again.");
      }),
    );
  };

  const turnOn = run(async () => {
    // Asked straight from the tap, or an iPhone doesn't ask at all.
    if ((await Notification.requestPermission()) !== "granted") {
      setState(await look(publicKey));
      return;
    }
    await startWorker();
    const worker = await navigator.serviceWorker.ready;
    const subscription = await worker.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: toBytes(publicKey),
    });
    await turnAlertsOn(toSaved(subscription));
    setState("on");
    setNote("Alerts are on. Send yourself a test to see one.");
  });

  const turnOff = run(async () => {
    const subscription = await getSubscription();
    if (subscription) {
      await turnAlertsOff(subscription.endpoint);
      await subscription.unsubscribe();
    }
    setState("off");
  });

  const test = run(async () => {
    const sent = await sendTestAlert();
    setNote(
      sent > 0
        ? "Sent. It should be here in a few seconds."
        : "It couldn’t be delivered. Turn alerts off and on again.",
    );
  });

  if (state === "checking" || (!always && state === "never")) return null;
  if (!always && state === "on" && !note) return null;

  return (
    <section className={styles.alerts} aria-label="Alerts">
      <span className={`disc ${styles.bell}`}>
        <Icon name="bell" />
      </span>
      <div>
        {state === "install" && (
          <>
            <h2>Get an alert for every new lead</h2>
            <p>First put this app on your home screen:</p>
            <ol>
              <li>
                In Safari, tap <Icon name="share" /> <b>Share</b>. Newer iPhones keep it behind the
                three dots.
              </li>
              <li>
                Scroll down to <Icon name="add" /> <b>Add to Home Screen</b>.
              </li>
              <li>Open HTW Admin from there, sign in and turn on alerts.</li>
            </ol>
          </>
        )}
        {state === "never" && (
          <>
            <h2>This device can’t show alerts</h2>
            <p>An iPhone needs iOS 16.4 or newer. On a computer, try Chrome or Safari.</p>
          </>
        )}
        {state === "blocked" && (
          <>
            <h2>Alerts are blocked</h2>
            <p>
              Allow them in this device’s own settings: Notifications, then HTW Admin or your
              browser. Then come back here.
            </p>
          </>
        )}
        {state === "off" && (
          <>
            <h2>Get an alert for every new lead</h2>
            <p>
              This device will tell you at once, even when the app is closed. Also when someone taps
              Call or Text.
            </p>
          </>
        )}
        {state === "on" && (
          <>
            <h2>Alerts are on</h2>
            <p>This device tells you about every new lead, and when someone taps Call or Text.</p>
          </>
        )}

        {(state === "off" || state === "on") && (
          <div className={styles.row}>
            {state === "off" ? (
              <button type="button" className="button" onClick={turnOn} aria-disabled={busy}>
                Turn on alerts
              </button>
            ) : (
              <>
                <button type="button" className="button" onClick={test} aria-disabled={busy}>
                  Send a test
                </button>
                {always && (
                  <button
                    type="button"
                    className="button light"
                    onClick={turnOff}
                    aria-disabled={busy}
                  >
                    Turn off
                  </button>
                )}
              </>
            )}
          </div>
        )}
        <p role="status" className={styles.note}>
          {note}
        </p>
      </div>
    </section>
  );
}
