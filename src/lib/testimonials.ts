import "server-only";
import type { StaticImageData } from "next/image";
import { testimonials as written } from "@/content/testimonials";
import { asVisitor, connected, photoUrl } from "./supabase";

/** One testimonial as the website shows it. */
export type ShownTestimonial = {
  id: string;
  quote: string;
  name: string;
  detail: string;
  /** What they gave, out of 5, in halves. */
  stars?: number;
  /** The customer. Without one, the first letter of their name shows. */
  photo?: StaticImageData | string;
  /** What they sent along: what they handed over, for example. */
  pictures?: string[];
};

/**
 * The testimonials on the website, in order: the first three are on the homepage too.
 *
 * They come from the admin app. As long as its database isn't connected, the list in
 * `src/content/testimonials.ts` shows.
 */
export async function getTestimonials(): Promise<ShownTestimonial[]> {
  const ownList = written.map((testimonial) => ({ ...testimonial, id: testimonial.quote }));
  if (!connected) return ownList;

  const { data, error } = await asVisitor()
    .from("testimonials")
    .select("*")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    const problem = `Testimonials: ${error.message}`;
    // A new version of the website shouldn't have to wait for the database. An hour later at the
    // most, it looks again.
    if (process.env.NEXT_PHASE === "phase-production-build") {
      console.error(problem);
      return ownList;
    }
    // Visitors don't notice this: they keep getting the page as it last was.
    throw new Error(problem);
  }

  return data.map(({ photo, pictures, ...testimonial }) => ({
    ...testimonial,
    photo: photo ? photoUrl(photo) : undefined,
    pictures: pictures.map(photoUrl),
  }));
}
