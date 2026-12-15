import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { Hy } from "@/components/mascot/Hy";
import { accepted, refused } from "@/content/recycling";
import { local, site } from "@/content/site";
import { PrintButton } from "./PrintButton";
import styles from "./flyer.module.css";

export const metadata: Metadata = {
  title: "Flyer to print",
  description:
    "Cash for your electronics, with free pickup: a one-page flyer listing what HyTechWorldLLC buys, and what it doesn’t.",
  alternates: { canonical: "/flyer" },
};

export default function FlyerPage() {
  const phone = local(site.phones[0].number);

  return (
    <div className={`page ${styles.desk}`} data-flyer>
      <div className={`wrap ${styles.tools}`}>
        <div>
          <h1 className="heading">Flyer to print</h1>
          <p className="muted">
            One letter-size page. To email it, choose “Save as PDF” when the print window opens.
          </p>
        </div>
        <PrintButton />
      </div>

      <div className={`wrap ${styles.table}`}>
        <div className={styles.fit}>
          <article className={styles.paper} aria-label="The flyer">
            <div className={styles.top}>
              <h2>
                <span className={styles.cash}>Cash</span> <span>For your</span>{" "}
                <span>Electronics</span>
              </h2>
              <p className={styles.badge}>
                <span className={styles.free}>Free</span> <span>Pick up</span>
              </p>
              <Hy pose="point" className={styles.hy} />
            </div>

            <section className={styles.buy}>
              <div className={styles.say}>
                <h3>
                  <span className={styles.yes}>
                    <Icon name="check" />
                  </span>
                  We buy
                </h3>
                <p>
                  Any brand · Any age · We’ll make you an offer
                  <br />
                  Every hard drive wiped or destroyed
                </p>
              </div>
              <ul className={styles.cards}>
                {accepted.map(({ id, name, examples, note, icon }) => (
                  <li key={id}>
                    <span className={styles.tile}>
                      <Icon name={icon} />
                    </span>
                    <div>
                      <strong>{name}</strong>
                      <p>
                        {examples}
                        {note && (
                          <>
                            . <b>{note}</b>
                          </>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.not}>
              <div className={styles.say}>
                <h3>
                  <span className={styles.no}>
                    <Icon name="plus" />
                  </span>
                  We do <span className={styles.stamp}>not</span> buy
                </h3>
                <p>
                  Not sure? Text us a photo
                  <br />
                  <span className={styles.text}>{phone}</span>
                </p>
              </div>
              <ul className={styles.nos}>
                {refused.map(({ name, examples, icon }) => (
                  <li key={name}>
                    <span className={styles.ban}>
                      <Icon name={icon} />
                    </span>
                    <div>
                      <strong>{name}</strong>
                      <p>{examples}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <div className={styles.foot}>
              <div className={styles.company}>
                <Logo name="flyer" />
                <p>
                  HyTech World <span>LLC</span>
                </p>
              </div>
              <div className={styles.reach}>
                <p className={styles.number}>
                  <span className={styles.ring}>
                    <Icon name="call" />
                  </span>
                  {phone}
                </p>
                <ul>
                  <li>{site.address.slice(0, 2).join(", ")}</li>
                  <li>{site.email}</li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
