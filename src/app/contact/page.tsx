import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { ContactRows } from "@/components/ContactRows";
import { local, site } from "@/content/site";
import carton from "@/images/carton.jpg";
import { ContactForm, ContactFormFromUrl } from "./ContactForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact: free electronics pickup in Springfield, VA",
  description: `Book a free pickup for your old electronics in ${site.place}, or ask what they are worth. Call or text ${local(site.phone)}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className={`wrap page ${styles.contact}`}>
      <div className={styles.intro}>
        <h1 className="title">Contact us</h1>
        <p className="lead muted">
          Tell us what you have. We will come back with a rough value and a day for the pickup.
        </p>
        <ContactRows />
        <Image
          className={styles.photo}
          src={carton}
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
