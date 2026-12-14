/**
 * Testimonials.
 *
 * BEFORE LAUNCH: every entry below is a made-up sample that shows how the page
 * will look. Each one carries `sample: true`, which prints a "Sample" tag next
 * to it on the site. Replace them with words your customers really said (and
 * agreed to have published), then delete the `sample: true` line.
 */
export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  sample?: true;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "I sent a photo of a box of old RAM and got a straight price back. No haggling, no waiting around.",
    name: "Customer name",
    detail: "Sold RAM",
    sample: true,
  },
  {
    quote:
      "We were closing an office and had a room full of laptops. One list, one price, one trip.",
    name: "Customer name",
    detail: "Sold computers",
    sample: true,
  },
  {
    quote: "The iPad was exactly as described. That is all I ever wanted from a used one.",
    name: "Customer name",
    detail: "Bought an iPad",
    sample: true,
  },
  {
    quote:
      "They asked what machine the drive was for before they sold me anything. It saved me buying the wrong one.",
    name: "Customer name",
    detail: "Bought an SSD",
    sample: true,
  },
  {
    quote: "I have sold to them and bought from them. Both times it was easy.",
    name: "Customer name",
    detail: "Bought and sold",
    sample: true,
  },
];
