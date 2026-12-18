"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./Icon";
import styles from "./Choose.module.css";

type Option = { id: string; label: string; icon: IconName };

/**
 * A dropdown that takes more than one answer. Underneath it is checkboxes in a
 * <details>, so it also opens, closes and sends before any script has loaded.
 */
export function Choose({
  name,
  prompt,
  options,
}: {
  /** What each answer is called when the form is sent. */
  name: string;
  prompt: string;
  options: Option[];
}) {
  const box = useRef<HTMLDetailsElement>(null);
  const [picked, setPicked] = useState<string[]>([]);

  // Closes on Esc, on a click anywhere else, and when the Tab key moves on.
  useEffect(() => {
    const leave = (event: Event) => {
      const details = box.current;
      const target = event.target as Element;
      if (!details?.open || details.contains(target)) return;
      // A press also moves the focus. Closing then would slide the button away
      // from under the finger, so that waits for the click.
      if (event.type === "focusin" && !target.matches(":focus-visible")) return;
      details.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      const details = box.current;
      if (event.key !== "Escape" || !details?.open) return;
      if (details.contains(document.activeElement)) details.querySelector("summary")?.focus();
      details.open = false;
    };

    document.addEventListener("click", leave);
    document.addEventListener("focusin", leave);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", leave);
      document.removeEventListener("focusin", leave);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const answer = options
    .filter(({ id }) => picked.includes(id))
    .map(({ label }) => label)
    .join(", ");

  return (
    <details
      ref={box}
      className={styles.choose}
      // Near the bottom of the screen, the page moves up just enough to show it all.
      onToggle={({ currentTarget }) => {
        if (currentTarget.open) {
          currentTarget.querySelector("fieldset")?.scrollIntoView({ block: "nearest" });
        }
      }}
    >
      <summary className={styles.field} data-picked={answer ? "" : undefined}>
        <span>
          {answer ? (
            <>
              <span className="visuallyHidden">{prompt} </span>
              {answer}
            </>
          ) : (
            prompt
          )}
        </span>
        <Icon name="down" />
      </summary>
      <fieldset className={styles.panel}>
        <legend className="visuallyHidden">{prompt}</legend>
        <div className={styles.picks}>
          {options.map(({ id, label, icon }) => (
            <label key={id}>
              <input
                type="checkbox"
                name={name}
                value={id}
                onChange={({ target }) =>
                  setPicked((now) =>
                    target.checked ? [...now, id] : now.filter((other) => other !== id),
                  )
                }
              />
              <Icon name={icon} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
    </details>
  );
}
