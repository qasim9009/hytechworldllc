"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { dial, site } from "@/content/site";
import {
  checkMessage,
  intents,
  items,
  mailtoFor,
  needsList,
  showsItems,
  readMessage,
  type Errors,
  type Field,
  type Intent,
  type ItemId,
} from "@/lib/contact";
import styles from "./contact.module.css";

type Progress =
  | { step: "writing" }
  | { step: "sending" }
  | { step: "failed"; mailto: string }
  | { step: "sent"; replyTo: string };

/** Links elsewhere on the site arrive as /contact?i=pickup&item=laptops. */
export function ContactFormFromUrl() {
  const params = useSearchParams();
  const { intent, items: chosen } = readMessage({
    intent: params.get("i"),
    items: params.getAll("item"),
  });

  return <ContactForm key={params.toString()} intent={intent} items={chosen} />;
}

export function ContactForm({
  intent: startIntent = "",
  items: startItems = [],
}: {
  intent?: Intent | "";
  items?: ItemId[];
}) {
  const [intent, setIntent] = useState(startIntent);
  const [chosen, setChosen] = useState(startItems);
  const [errors, setErrors] = useState<Errors>({});
  const [progress, setProgress] = useState<Progress>({ step: "writing" });

  function clearError(field: Field) {
    setErrors((now) => (now[field] ? { ...now, [field]: undefined } : now));
  }

  function toggle(id: ItemId) {
    setChosen(chosen.includes(id) ? chosen.filter((item) => item !== id) : [...chosen, id]);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (progress.step === "sending") return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const message = readMessage({ ...Object.fromEntries(fields), intent, items: chosen });

    const found = checkMessage(message);
    setErrors(found);
    const firstWrong = (["intent", "details", "name", "email"] as const).find((f) => found[f]);
    if (firstWrong) {
      form.querySelector<HTMLElement>(`[name="${firstWrong}"]`)?.focus();
      return;
    }

    setProgress({ step: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...message, leaveEmpty: fields.get("leaveEmpty") }),
        signal: AbortSignal.timeout(20_000),
      });
      const answer: { sent?: boolean } = await response.json();

      setProgress(
        answer.sent === true
          ? { step: "sent", replyTo: message.email }
          : { step: "failed", mailto: mailtoFor(message) },
      );
    } catch {
      setProgress({ step: "failed", mailto: mailtoFor(message) });
    }
  }

  if (progress.step === "sent") {
    return (
      <div className={styles.sent} tabIndex={-1} ref={focusOnArrival}>
        <span className="disc">
          <Icon name="check" />
        </span>
        <h2 className="heading">Sent</h2>
        <p className="lead muted">Your message is with us. We will reply to {progress.replyTo}.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <fieldset
        role="radiogroup"
        aria-required="true"
        aria-invalid={errors.intent ? true : undefined}
        aria-describedby={errors.intent ? "intent-error" : undefined}
      >
        <legend className={styles.label}>I want to</legend>
        <div className={`${styles.choices} ${styles.reasons}`}>
          {intents.map(({ id, label }) => (
            <label key={id} className={styles.chip}>
              <input
                type="radio"
                name="intent"
                value={id}
                checked={intent === id}
                onChange={() => {
                  setIntent(id);
                  clearError("intent");
                  clearError("details");
                }}
              />
              {label}
            </label>
          ))}
        </div>
        <FieldError field="intent" errors={errors} />
      </fieldset>

      {showsItems(intent) && (
        <fieldset>
          <legend className={styles.label}>What is it?</legend>
          <div className={styles.choices}>
            {items.map(({ id, label, icon }) => (
              <label key={id} className={styles.chip}>
                <input
                  type="checkbox"
                  name="items"
                  value={id}
                  checked={chosen.includes(id)}
                  onChange={() => toggle(id)}
                />
                <Icon name={icon} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className={styles.field}>
        <label className={styles.label} htmlFor="details">
          {needsList(intent) ? "What do you have?" : "Your message"}
        </label>
        <div id="details-hint" className={styles.hint}>
          {intent === "pickup" && (
            <p>
              A rough list is fine: what it is, and how many. Add your ZIP code, and tell us about
              any stairs.
            </p>
          )}
          {intent === "offer" && (
            <p>
              Make, model and how many, as far as you know. Say if anything is cracked or won’t
              switch on.
            </p>
          )}
          {intent === "dropoff" && <p>A rough list is fine: what it is, and how many.</p>}
          {intent === "bins" && (
            <p>Where it is, roughly how many people would use it, and the dates that suit you.</p>
          )}
        </div>
        <textarea
          id="details"
          name="details"
          rows={5}
          maxLength={5000}
          aria-required="true"
          aria-invalid={errors.details ? true : undefined}
          aria-describedby={`details-hint${errors.details ? " details-error" : ""}`}
          onChange={() => clearError("details")}
        />
        <FieldError field="details" errors={errors} />
      </div>

      <div className={`${styles.field} ${styles.half}`}>
        <label className={styles.label} htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={120}
          aria-required="true"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          onChange={() => clearError("name")}
        />
        <FieldError field="name" errors={errors} />
      </div>

      <div className={`${styles.field} ${styles.half}`}>
        <label className={styles.label} htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={200}
          aria-required="true"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          onChange={() => clearError("email")}
        />
        <FieldError field="email" errors={errors} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="phone">
          Phone, if you would rather we called
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </div>

      {/* Hidden from people; form-filling robots give themselves away here. */}
      <div className="visuallyHidden" aria-hidden="true">
        <label htmlFor="leaveEmpty">Leave this empty</label>
        <input id="leaveEmpty" name="leaveEmpty" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.finish}>
        <div aria-live="assertive">
          {progress.step === "failed" && (
            <div className={styles.failed}>
              <p>
                That didn’t send. Nothing you wrote is lost: email it to us instead and it will
                already be filled in, or call{" "}
                <a href={dial(site.phones[0].number)}>{site.phones[0].number}</a>.
              </p>
              <a className="button light" href={progress.mailto}>
                Email it instead
              </a>
            </div>
          )}
        </div>

        <button
          className={`button ${styles.send}`}
          type="submit"
          aria-disabled={progress.step === "sending"}
        >
          {progress.step === "sending"
            ? "Sending"
            : progress.step === "failed"
              ? "Try again"
              : "Send"}
        </button>
      </div>
    </form>
  );
}

function FieldError({ field, errors }: { field: Field; errors: Errors }) {
  return errors[field] ? (
    <p id={`${field}-error`} className={styles.error}>
      {errors[field]}
    </p>
  ) : null;
}

function focusOnArrival(node: HTMLElement | null) {
  node?.focus();
}
