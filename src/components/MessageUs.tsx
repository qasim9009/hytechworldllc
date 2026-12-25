"use client";

import { useRef, useState, type ReactNode } from "react";
import { local, site, textTo } from "@/content/site";
import { track } from "@/lib/track";
import { Icon } from "./Icon";
import styles from "./MessageUs.module.css";

/** Already written when the messages app opens, for the visitor to finish. */
const opening = "Hi! I have some electronics for you: ";

const bubble = (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16 5.8c-6.1 0-11 4.1-11 9.2 0 3 1.7 5.6 4.3 7.3-.1 1.6-1 3.1-2.2 4.1 2.3.1 4.5-.8 6.1-2.4.9.2 1.8.2 2.8.2 6.1 0 11-4.1 11-9.2s-4.9-9.2-11-9.2z" />
  </svg>
);

/**
 * The message button that floats over the homepage. On a phone or a tablet it
 * goes straight to the messages app. A computer may not have one, so there it
 * opens a small window to write in, with the number to text from a phone instead.
 *
 * `logo` is drawn on the server, so it adds nothing to the page's JavaScript.
 */
export function MessageUs({ logo }: { logo: ReactNode }) {
  const field = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");

  return (
    <aside aria-label="Text us">
      <a className={`${styles.icon} ${styles.touch}`} href={textTo(site.phone, opening)}>
        {bubble}
        <span className="visuallyHidden">Send us a text message</span>
      </a>

      <button className={`${styles.icon} ${styles.mouse}`} type="button" popoverTarget="message">
        {bubble}
        <span className="visuallyHidden">Send us a text message</span>
      </button>
      <div
        id="message"
        popover="auto"
        role="dialog"
        aria-label="Send us a text message"
        className={styles.window}
        onToggle={(event) => {
          if (event.newState === "open") field.current?.focus();
        }}
      >
        <div className={styles.top}>
          <span className={styles.face}>{logo}</span>
          <p>{site.name}</p>
          <button
            className={styles.close}
            type="button"
            popoverTarget="message"
            popoverTargetAction="hide"
          >
            <Icon name="plus" />
            <span className="visuallyHidden">Close</span>
          </button>
        </div>
        <p className={styles.said}>
          Hi! What would you like to clear out? A rough list is enough, and photos help.
        </p>
        <form
          className={styles.write}
          onSubmit={(event) => {
            event.preventDefault();
            track("text_click");
            window.location.assign(textTo(site.phone, text.trim()));
          }}
        >
          <label className="visuallyHidden" htmlFor="message-text">
            Your message
          </label>
          <input
            ref={field}
            id="message-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Text message"
            autoComplete="off"
            maxLength={500}
          />
          <button type="submit">
            <Icon name="arrow" />
            <span className="visuallyHidden">Open in your messages app</span>
          </button>
        </form>
        <p className={styles.note}>
          Opens your messages app. None on this computer? Text <b>{local(site.phone)}</b> from your
          phone.
        </p>
      </div>
    </aside>
  );
}
