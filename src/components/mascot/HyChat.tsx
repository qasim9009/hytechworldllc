"use client";

import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import type { Link as HyLink } from "@/content/hy";
import { dial, local, site } from "@/content/site";
import type { Reply } from "@/lib/hy";
import styles from "./HyChat.module.css";

type Message = { id: number; from: "hy" | "you"; text: string; list?: string[]; links?: HyLink[] };

/**
 * Hy's brain is fetched the first time someone looks like asking him
 * something, so it costs the homepage nothing until then. It runs in the
 * visitor's browser: no AI service, no network, no cost.
 */
let brain: Promise<typeof import("@/lib/hy")> | undefined;
const wake = () => (brain ??= import("@/lib/hy"));

const phone = site.phones[0].number;

/** A link in one of Hy's answers: a page of this site, or a call, text, email or map. */
function Go({ label, href }: HyLink) {
  if (href.startsWith("/")) return <Link href={href}>{label}</Link>;
  const away = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} {...away}>
      {label}
    </a>
  );
}

/**
 * A box to ask Hy anything, under his greeting, and the chat window it opens.
 * `hy` is his drawing, made on the server, so it adds nothing to the page's
 * JavaScript.
 */
export function HyChat({ hy, hello, starters }: { hy: ReactNode; hello: string; starters: string[] }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const count = useRef(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [next, setNext] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [line, setLine] = useState("");

  async function ask(question: string) {
    const text = question.trim().slice(0, 200);
    if (!text || typing) return;

    const box = dialog.current;
    if (box && !box.open) {
      box.showModal();
      // On a phone, the keyboard would cover the answer.
      if (matchMedia("(hover: hover) and (pointer: fine)").matches) field.current?.focus();
    }

    const greeting: Message = { id: -1, from: "hy", text: hello };
    const asked: Message = { id: count.current++, from: "you", text };
    setMessages((list) => [...(list.length ? list : [greeting]), asked]);
    setNext([]);
    setTyping(true);

    let answer: Reply;
    try {
      answer = (await wake()).reply(text);
    } catch {
      brain = undefined;
      answer = {
        text: `Sorry, I couldn’t think just then. Please try again, or call or text ${local(phone)}.`,
        links: [{ label: `Call ${local(phone)}`, href: dial(phone) }],
        next: [],
      };
    }
    // A moment to type, a little longer for a longer answer.
    await new Promise((done) => setTimeout(done, Math.min(1200, 450 + answer.text.length * 3)));

    const said: Message = { id: count.current++, from: "hy", ...answer };
    setMessages((list) => [...list, said]);
    setNext(answer.next);
    setTyping(false);
  }

  // Keeps the newest question in sight, with as much of its answer as fits below it.
  useLayoutEffect(() => {
    const box = scroller.current;
    if (!box || !messages.length) return;
    const asked = box.querySelectorAll<HTMLElement>("[data-you]");
    const last = asked[asked.length - 1];
    box.scrollTo({
      top: typing || !last ? box.scrollHeight : last.offsetTop - 12,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [messages, typing]);

  // On a phone, the window fits the part of the screen the keyboard leaves free.
  useEffect(() => {
    const box = dialog.current;
    const view = window.visualViewport;
    if (!box || !view) return;
    const fit = () => {
      box.style.setProperty("--top", `${view.offsetTop}px`);
      box.style.setProperty("--height", `${view.height}px`);
    };
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit);
    return () => {
      view.removeEventListener("resize", fit);
      view.removeEventListener("scroll", fit);
    };
  }, []);

  const face = (big?: boolean) => (
    <span className={big ? `${styles.face} ${styles.big}` : styles.face} aria-hidden="true">
      {hy}
    </span>
  );

  return (
    <>
      <form
        className={styles.ask}
        onSubmit={(event) => {
          event.preventDefault();
          void ask(draft);
          setDraft("");
        }}
      >
        <label className="visuallyHidden" htmlFor={`${id}ask`}>
          Ask Hy a question
        </label>
        <input
          id={`${id}ask`}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onFocus={() => void wake()}
          placeholder="Ask Hy anything…"
          enterKeyHint="send"
          autoComplete="off"
          maxLength={200}
        />
        <button className={styles.send} type="submit" disabled={!draft.trim()}>
          <Icon name="arrow" />
          <span className="visuallyHidden">Ask</span>
        </button>
      </form>
      <ul className={styles.starters} aria-label="Questions to ask Hy">
        {starters.map((question) => (
          <li key={question}>
            <button type="button" onClick={() => void ask(question)} onPointerEnter={() => void wake()}>
              {question}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={styles.window}
        aria-label="Chat with Hy"
        onClick={(event) => {
          // A click beside the window, on the dimmed page, closes it.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.top}>
          {face(true)}
          <div className={styles.who}>
            <h2>Hy</h2>
            <p>Answers right away</p>
          </div>
          <a className={styles.round} href={dial(phone)}>
            <Icon name="call" />
            <span className="visuallyHidden">Call {local(phone)}</span>
          </a>
          <button className={styles.round} type="button" onClick={() => dialog.current?.close()}>
            <span className={styles.x}>
              <Icon name="plus" />
            </span>
            <span className="visuallyHidden">Close the chat</span>
          </button>
        </div>

        <div className={styles.scroll} ref={scroller}>
          <div className={styles.log} role="log" aria-label="Your chat with Hy">
            {messages.map((message) =>
              message.from === "you" ? (
                <p key={message.id} className={styles.you} data-you="">
                  <span className="visuallyHidden">You: </span>
                  {message.text}
                </p>
              ) : (
                <div key={message.id} className={styles.hy}>
                  {face()}
                  <div className={styles.bubble}>
                    <p>
                      <span className="visuallyHidden">Hy: </span>
                      {message.text}
                    </p>
                    {message.list && (
                      <ul>
                        {message.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {message.links && (
                      <p className={styles.links}>
                        {message.links.map((link) => (
                          <Go key={link.href} {...link} />
                        ))}
                      </p>
                    )}
                  </div>
                </div>
              ),
            )}
          </div>
          {typing && (
            <div className={styles.hy} aria-hidden="true">
              {face()}
              <span className={styles.dots}>
                <i />
                <i />
                <i />
              </span>
            </div>
          )}
          {next.length > 0 && (
            <ul className={styles.next} aria-label="Ask next">
              {next.map((question) => (
                <li key={question}>
                  <button type="button" onClick={() => void ask(question)}>
                    {question}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form
          className={`${styles.ask} ${styles.composer}`}
          onSubmit={(event) => {
            event.preventDefault();
            void ask(line);
            setLine("");
          }}
        >
          <label className="visuallyHidden" htmlFor={`${id}line`}>
            Ask Hy a question
          </label>
          <input
            ref={field}
            id={`${id}line`}
            value={line}
            onChange={(event) => setLine(event.target.value)}
            placeholder="Ask another question…"
            enterKeyHint="send"
            autoComplete="off"
            maxLength={200}
          />
          <button className={styles.send} type="submit" disabled={!line.trim() || typing}>
            <Icon name="arrow" />
            <span className="visuallyHidden">Send</span>
          </button>
        </form>
        <p className={styles.note}>Hy answers from this website. What you type stays on your device.</p>
      </dialog>
    </>
  );
}
