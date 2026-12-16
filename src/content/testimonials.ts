import type { StaticImageData } from "next/image";

/**
 * Testimonials.
 *
 * BEFORE LAUNCH: every entry below is a made-up sample that shows how the page
 * will look. Each one carries `sample: true`, which prints a "Sample" tag next
 * to it on the site. Replace them with words your customers really said (and
 * agreed to have published), then delete the `sample: true` line.
 *
 * The first three real ones also appear on the homepage, above "How it works".
 * Until there is one, that section shows the samples on your own computer only:
 * the live homepage leaves it out.
 */
export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  /** What they gave, out of 5. Halves are fine: 4.5. */
  stars?: number;
  /**
   * Their own photo, if they sent one for this: put it in `src/images` and import
   * it at the top of this file. Without one, the first letter of their name shows.
   */
  photo?: StaticImageData;
  sample?: true;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We were closing an office and had a room full of old laptops. One list, one pickup, and the room was empty.",
    name: "Customer name",
    detail: "Office clear-out",
    stars: 5,
    sample: true,
  },
  {
    quote:
      "They asked about the hard drives before I did. That told me what I needed to know.",
    name: "Customer name",
    detail: "Clinic, old computers",
    stars: 4.5,
    sample: true,
  },
  {
    quote:
      "They picked up a box of phones and cables I had moved from house to house for ten years.",
    name: "Customer name",
    detail: "Home pickup",
    stars: 4,
    sample: true,
  },
  {
    quote: "We had forty tablets in a closet. Now we have a closet.",
    name: "Customer name",
    detail: "School, retired tablets",
    stars: 5,
    sample: true,
  },
  {
    quote:
      "They said straight away what they could not take, so I did not carry an old TV down three floors for nothing.",
    name: "Customer name",
    detail: "Home pickup",
    stars: 4.5,
    sample: true,
  },
];
