import type { Metadata } from "next";
import { dial, emailHref, local, site } from "@/content/site";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What the ${site.name} website does with your details, in plain words.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="wrap page">
      <h1 className="title">Privacy</h1>
      <div className={`prose ${styles.text}`}>
        <p className="lead muted">What this website does with your details, in plain words.</p>

        <h2>When you send us a message</h2>
        <p>
          The contact form asks for your name, your email address and what you have. A phone number
          is up to you. We use them to answer you, make you an offer and plan the pickup. Your
          message is saved in our own private database, and we may also get it by email and as an
          alert on our phone.
        </p>
        <p>
          Want it deleted? Write to <a href={emailHref}>{site.email}</a> and we will remove it.
        </p>

        <h2>When you call, text or email us</h2>
        <p>
          That happens in your own phone or email app. This website doesn’t see what you say or
          write there.
        </p>
        <p>
          When you tap Call or Text, the website does let us know that somebody did: when, on which
          page, whether that was on a computer, and roughly where you are, such as your city. It
          gets the city from your internet address. We don’t keep that address, only a code made
          from it that is new every day, so we don’t count you twice.
        </p>

        <h2>When you chat with Hy</h2>
        <p>
          Hy answers from inside your own browser. What you ask is not sent to us or to anyone else,
          and it is gone when you close the page.
        </p>

        {/* Google asks for this part from every website that uses Analytics. */}
        {site.google.analytics && (
          <>
            <h2>How we count visits</h2>
            <p>
              We use Google Analytics to see how many people visit, which pages they read and how
              far down, which links they tap, and whether they fill in and send a form. For that it
              keeps cookies in your browser and tells Google things like your kind of device, your
              browser and roughly where you are. We never give Google your name, email address,
              phone number or message, and we don’t use it for ads.
            </p>
            <p>
              Google explains{" "}
              <a href="https://policies.google.com/technologies/partner-sites">
                how it uses this information
              </a>
              , and you can{" "}
              <a href="https://tools.google.com/dlpage/gaoptout">switch it off in your browser</a>.
            </p>
          </>
        )}

        <h2>The companies behind the website</h2>
        <p>
          The website runs on Vercel, and the database on Supabase. Like every company that runs
          websites, they receive technical details such as your IP address.
        </p>

        <h2>Questions?</h2>
        <p>
          Email <a href={emailHref}>{site.email}</a> or call{" "}
          <a href={dial(site.phone)}>{local(site.phone)}</a>.
        </p>
        <p className="muted">Last changed on December 29, 2026.</p>
      </div>
    </div>
  );
}
