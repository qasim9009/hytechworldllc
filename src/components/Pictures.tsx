"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "./Icon";
import styles from "./Pictures.module.css";

/** The pictures that came with a testimonial. A tap shows one as large as the screen allows. */
export function Pictures({ pictures, name }: { pictures: string[]; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [large, setLarge] = useState<string>();

  return (
    <>
      <ul className={styles.pictures}>
        {pictures.map((picture, index) => (
          <li key={picture}>
            <button
              type="button"
              aria-label={`Picture ${index + 1} from ${name}. Show it larger`}
              onClick={() => {
                setLarge(picture);
                dialog.current?.showModal();
              }}
            >
              <Image src={picture} alt="" fill sizes="7rem" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={styles.large}
        aria-label={`Picture from ${name}`}
        onClick={() => dialog.current?.close()}
      >
        {large && <Image src={large} alt="" fill sizes="100vw" />}
        <button type="button" aria-label="Close">
          <Icon name="close" />
        </button>
      </dialog>
    </>
  );
}
