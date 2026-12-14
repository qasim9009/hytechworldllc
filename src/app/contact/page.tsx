import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { ContactRows } from "@/components/ContactRows";
import crate from "@/images/crate.jpg";
import { ContactForm, ContactFormFromUrl } from "./ContactForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a pickup for your old electronics, arrange a drop-off, or ask HyTechWorldLLC a question.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className={`wrap page ${styles.contact}`}>
      <div className={styles.intro}>
        <h1 className="title">Contact us</h1>
        <p className="lead muted">
          Tell us what you want to get rid of, and we will come back to you with a plan.
        </p>
        <ContactRows />
        <Image
          className={styles.photo}
          src={crate}
          alt=""
          sizes="(max-width: 64rem) 1px, 46vw"
          loading="eager"
        />
      </div>

      {/* The address bar is only known in the browser, so the page is built
          with an empty form and the choices are filled in on arrival. */}
      <Suspense fallback={<ContactForm />}>
        <ContactFormFromUrl />
      </Suspense>
    </div>
  );
}
