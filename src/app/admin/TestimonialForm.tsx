"use client";

import Image from "next/image";
import { unstable_rethrow } from "next/navigation";
import { useState, useTransition, type CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import look from "@/components/Quote.module.css";
import type { SavedTestimonial } from "@/lib/supabase";
import form from "../contact/contact.module.css";
import { addPhoto, saveTestimonial } from "./actions";
import admin from "./admin.module.css";
import { shrink } from "./shrink";
import styles from "./TestimonialForm.module.css";

/** A photo in the form. It gets its `name` once it is stored; until then there is a `file`. */
type Photo = { url: string; name?: string; file?: Blob };

type Props = { saved: SavedTestimonial | null; photo: Photo | null; pictures: Photo[] };

const halves = Array.from({ length: 10 }, (_, index) => (index + 1) / 2);
const mostPictures = 6;

export function TestimonialForm({ saved, ...before }: Props) {
  const [stars, setStars] = useState(saved?.stars);
  const [photo, setPhoto] = useState(before.photo);
  const [pictures, setPictures] = useState(before.pictures);
  const [problem, setProblem] = useState("");
  const [busy, start] = useTransition();

  const room = mostPictures - pictures.length;

  async function open(files: FileList | null, side: number): Promise<Photo[]> {
    setProblem("");
    const photos: Photo[] = [];
    try {
      // One at a time: a few large photos at once are too much for a phone.
      for (const file of files ?? []) {
        const small = await shrink(file, side);
        photos.push({ url: URL.createObjectURL(small), file: small });
      }
    } catch (error) {
      console.error(error);
      setProblem("One of those files isn’t a photo this phone can open. Try another one.");
    }
    return photos;
  }

  const save = (fields: FormData) =>
    start(async () => {
      setProblem("");
      const text = (name: string) => String(fields.get(name)).trim();

      try {
        // One after the other, and each only once, also when saving has to be tried again.
        for (const one of [photo, ...pictures]) {
          if (!one?.file || one.name) continue;
          const parcel = new FormData();
          parcel.set("photo", one.file, "photo.jpg");
          one.name = await addPhoto(parcel);
        }

        await saveTestimonial(saved?.id ?? null, {
          stars: Number(fields.get("stars")),
          quote: text("quote"),
          name: text("name"),
          detail: text("detail"),
          photo: photo?.name ?? null,
          pictures: pictures.flatMap(({ name }) => name ?? []),
          shown: fields.has("shown"),
          featured: fields.has("featured"),
        });
      } catch (error) {
        unstable_rethrow(error); // on to the list, once it is saved
        console.error(error);
        setProblem("It isn’t saved yet. Check your connection and try again.");
      }
    });

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault(); // so the form keeps what is in it until it is saved
        if (!busy) save(new FormData(event.currentTarget));
      }}
    >
      <fieldset className={styles.rating}>
        <legend className={form.label}>Rating</legend>
        <p className={look.stars} style={{ "--stars": stars ?? 0 } as CSSProperties}>
          <span aria-hidden="true">{stars ?? "Tap the stars"}</span>
        </p>
        <div className={styles.halves}>
          {halves.map((value) => (
            <input
              key={value}
              type="radio"
              name="stars"
              value={value}
              aria-label={`${value} out of 5 stars`}
              checked={stars === value}
              onChange={() => setStars(value)}
              required
            />
          ))}
        </div>
      </fieldset>

      <div className={form.field}>
        <label className={form.label} htmlFor="quote">
          What they said
        </label>
        <p className={form.hint} id="quote-hint">
          The customer’s own words, with their permission.
        </p>
        <textarea
          id="quote"
          name="quote"
          aria-describedby="quote-hint"
          defaultValue={saved?.quote}
          maxLength={2000}
          required
        />
      </div>

      <div className={form.field}>
        <label className={form.label} htmlFor="name">
          Name
        </label>
        <input id="name" name="name" defaultValue={saved?.name} maxLength={120} required />
      </div>

      <div className={form.field}>
        <label className={form.label} htmlFor="detail">
          Where they’re from <span className="muted">(optional)</span>
        </label>
        <input id="detail" name="detail" defaultValue={saved?.detail} maxLength={120} />
      </div>

      <fieldset>
        <legend className={form.label}>
          Photo of the customer <span className="muted">(optional)</span>
        </legend>
        <div className={styles.person}>
          <span className={styles.face}>
            {photo && <Image src={photo.url} alt="The customer" fill unoptimized />}
          </span>
          <label className="button quiet">
            {photo ? "Change" : "Choose a photo"}
            <input
              type="file"
              accept="image/*"
              onChange={async ({ target }) => {
                const [chosen] = await open(target.files, 400);
                if (chosen) setPhoto(chosen);
                target.value = "";
              }}
            />
          </label>
          {photo && (
            <button type="button" className={styles.remove} onClick={() => setPhoto(null)}>
              Remove
            </button>
          )}
        </div>
      </fieldset>

      <fieldset>
        <legend className={form.label}>
          Pictures <span className="muted">(optional, up to {mostPictures})</span>
        </legend>
        <ul className={styles.pictures}>
          {pictures.map((picture, index) => (
            <li key={picture.url}>
              <Image src={picture.url} alt={`Picture ${index + 1}`} fill unoptimized />
              <button
                type="button"
                aria-label={`Remove picture ${index + 1}`}
                onClick={() => setPictures((all) => all.filter((one) => one !== picture))}
              >
                <Icon name="close" />
              </button>
            </li>
          ))}
          {room > 0 && (
            <li>
              <label className={styles.add}>
                <Icon name="camera" />
                Add
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={async ({ target }) => {
                    const chosen = await open(target.files, 1400);
                    setPictures((all) => [...all, ...chosen].slice(0, mostPictures));
                    if (chosen.length > room) setProblem(`Only ${mostPictures} pictures fit.`);
                    target.value = "";
                  }}
                />
              </label>
            </li>
          )}
        </ul>
      </fieldset>

      <div>
        <label className={styles.switch}>
          Show it on the website
          <input type="checkbox" role="switch" name="shown" defaultChecked={saved?.shown ?? true} />
        </label>
        <label className={styles.switch}>
          <span>
            Put it first
            <span className={form.hint}>The first three are on the homepage too.</span>
          </span>
          <input
            type="checkbox"
            role="switch"
            name="featured"
            defaultChecked={saved?.featured ?? false}
          />
        </label>
      </div>

      <p role="alert" className={admin.problem}>
        {problem}
      </p>
      <button className="button" type="submit" aria-disabled={busy}>
        {busy ? "Saving" : "Save"}
      </button>
    </form>
  );
}
