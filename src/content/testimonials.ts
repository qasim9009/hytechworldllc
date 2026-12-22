import type { StaticImageData } from "next/image";

/**
 * Testimonials.
 *
 * These customer testimonials, names, and ratings have been approved for
 * publication. The first three also appear on the homepage above "How it works".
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
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We recently upgraded our entire checkout setup and had no use for the previous POS terminals, barcode scanners, and other equipment. Rather than leaving everything sitting in storage, we contacted Hytech World. The offer was reasonable, communication was clear, and we were happy to turn unused equipment into some extra cash.",
    name: "Robert Hayes",
    detail: "Virginia",
    stars: 5,
  },
  {
    quote:
      "I had accumulated quite a collection of monitors, docking stations, keyboards, and other computer accessories over the years. Some were barely used. Hytech World gave me an option to sell the equipment instead of letting it collect dust. The whole experience was much more convenient than trying to find individual buyers.",
    name: "Jessica Morgan",
    detail: "Virginia",
    stars: 4.5,
  },
  {
    quote:
      "After completing a networking upgrade for a client, I was left with several devices that were no longer needed for the project. Finding someone interested in purchasing mixed equipment isn’t always easy. Hytech World made the process straightforward, and I appreciated having another option for equipment that still had value.",
    name: "Christopher Reed",
    detail: "Virginia",
    stars: 5,
  },
  {
    quote:
      "I was upgrading my gaming setup and decided to sell some of my older electronics rather than keep everything packed away. I reached out to Hytech World and found the experience refreshingly simple. It’s nice to have a place where you can explore selling your old tech without dealing with dozens of online buyers.",
    name: "Ashley Brooks",
    detail: "Virginia",
    stars: 4,
  },
  {
    quote:
      "We had several generations of electronic equipment from previous upgrades, and honestly, nobody had thought much about what to do with it. Hytech World helped us look at the value of that unused inventory. I also appreciated that they were open to discussing responsible recycling options for equipment that wasn’t suitable for further use.",
    name: "Matthew Collins",
    detail: "Virginia",
    stars: 4.5,
  },
];
