import type { Metadata } from "next";
import Image from "next/image";
import { encode } from "uqr";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { accepted, refused } from "@/content/recycling";
import { site } from "@/content/site";
import box from "@/images/flyer.jpg";
import { PrintButton } from "./PrintButton";
import styles from "./flyer.module.css";

export const metadata: Metadata = {
  title: "Flyer to print",
  description:
    "A one-page flyer for your break room, front desk or school: what HyTechWorldLLC takes for recycling, and how to reach us.",
  alternates: { canonical: "/flyer" },
};

const tabs = 9;

export default function FlyerPage() {
  const { number } = site.phones[0];
  const website = site.url.replace(/^https?:\/\/(www\.)?/, "");

  return (
    <div className={`page ${styles.desk}`} data-flyer>
      <div className={`wrap ${styles.tools}`}>
        <div>
          <h1 className="heading">Flyer to print</h1>
          <p className="muted">
            One letter-size page, with phone numbers to tear off. To email it, choose “Save as PDF”
            when the print window opens.
          </p>
        </div>
        <PrintButton />
      </div>

      <div className={`wrap ${styles.table}`}>
        <div className={styles.fit}>
          <article className={styles.paper} aria-label="The flyer">
            <div className={styles.banner}>
              {/* Asked for at full width, so it prints sharp from any screen. */}
              <Image src={box} alt="" sizes="2000px" quality={85} loading="eager" />
              <p className={styles.brand}>
                <Logo />
                {site.name}
              </p>
              <h2>
                Recycle <br />
                your old <br />
                electronics
              </h2>
            </div>

            <section>
              <div className={styles.line}>
                <h3>We take</h3>
                <p>Working or broken. If it still has value, we pay you.</p>
              </div>
              <ul className={styles.accepted}>
                {accepted.map(({ id, name, examples, icon }) => (
                  <li key={id}>
                    <span className="disc">
                      <Icon name={icon} />
                    </span>
                    <div>
                      <strong>{name}</strong>
                      {examples}
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.refused}>
              <h3>Please don’t bring</h3>
              <ul>
                {refused.map(({ name, icon }) => (
                  <li key={name}>
                    <span className={`disc ${styles.no}`}>
                      <Icon name={icon} />
                      <span className={styles.cross}>
                        <Icon name="plus" />
                      </span>
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.contact}>
              <div>
                <p>Call first. Larger business loads are collected free.</p>
                <p className={styles.number}>{number}</p>
                <p>
                  {site.email}
                  <br />
                  {site.address.slice(0, 2).join(", ")}
                </p>
              </div>
              <figure>
                <QrCode text={`${site.url}/contact`} />
                <figcaption>
                  Scan to tell us
                  <br />
                  what you have
                </figcaption>
              </figure>
            </section>

            <ul className={styles.tabs} aria-hidden="true">
              {Array.from({ length: tabs }, (_, index) => (
                <li key={index}>
                  <span>
                    <strong>{site.name}</strong>
                    {number}
                    <br />
                    {website}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </div>
  );
}

function QrCode({ text }: { text: string }) {
  const { data, size } = encode(text, { ecc: "M", border: 0 });
  const squares = data.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : "")));

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={`QR code for ${text}`}
    >
      <path d={squares.join("")} />
    </svg>
  );
}
