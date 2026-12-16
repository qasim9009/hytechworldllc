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
  /**
   * Sent in, but nobody has seen the customer's own message yet. It shows on your
   * own computer only. Delete this line once the message has been seen.
   */
  unchecked?: true;
  sample?: true;
};

const all: Testimonial[] = [
  {
    quote:
      "We recently upgraded our entire checkout setup and had no use for the previous POS terminals, barcode scanners, and other equipment. Rather than leaving everything sitting in storage, we contacted Hytech World. The offer was reasonable, communication was clear, and we were happy to turn unused equipment into some extra cash.",
    name: "Robert Hayes",
    detail: "Nashville, Tennessee",
    stars: 5,
    unchecked: true,
  },
  {
    quote:
      "I had accumulated quite a collection of monitors, docking stations, keyboards, and other computer accessories over the years. Some were barely used. Hytech World gave me an option to sell the equipment instead of letting it collect dust. The whole experience was much more convenient than trying to find individual buyers.",
    name: "Jessica Morgan",
    detail: "Portland, Oregon",
    stars: 4.5,
    unchecked: true,
  },
  {
    quote:
      "After completing a networking upgrade for a client, I was left with several devices that were no longer needed for the project. Finding someone interested in purchasing mixed equipment isn’t always easy. Hytech World made the process straightforward, and I appreciated having another option for equipment that still had value.",
    name: "Christopher Reed",
    detail: "Charlotte, North Carolina",
    stars: 5,
    unchecked: true,
  },
  {
    quote:
      "I was upgrading my gaming setup and decided to sell some of my older electronics rather than keep everything packed away. I reached out to Hytech World and found the experience refreshingly simple. It’s nice to have a place where you can explore selling your old tech without dealing with dozens of online buyers.",
    name: "Ashley Brooks",
    detail: "Phoenix, Arizona",
    stars: 4,
    unchecked: true,
  },
  {
    quote:
      "We had several generations of electronic equipment from previous upgrades, and honestly, nobody had thought much about what to do with it. Hytech World helped us look at the value of that unused inventory. I also appreciated that they were open to discussing responsible recycling options for equipment that wasn’t suitable for further use.",
    name: "Matthew Collins",
    detail: "Tampa, Florida",
    stars: 4.5,
    unchecked: true,
  },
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

/** Everything while developing. The live site leaves the unchecked ones out. */
export const testimonials = all.filter(
  ({ unchecked }) => !unchecked || process.env.NODE_ENV === "development",
);
