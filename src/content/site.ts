import type { IconName } from "@/components/Icon";

/**
 * Company details. Everything here appears on the website and on the flyer, so
 * this is the first file to edit. Contact form messages go to `email` too.
 *
 * Leave `address` or `hours` empty and the site simply doesn't show them.
 */
export const site = {
  name: "HyTechWorldLLC",
  /** The small line under the name at the top of every page. */
  tagline: "Electronics recycling",
  description:
    "HyTechWorldLLC recycles old electronics in Springfield, Virginia: free drop-off and pickup, collection bins, recycling days, data wiping and hard drive destruction. We pay for what still has value and recycle the rest.",

  /** The live address. Shared links point here. */
  url: "https://www.hytechworldllc.com",

  /** The round call button and the flyer use the first number. */
  phones: [
    { where: "US", number: "+1 703 927 8354" },
    { where: "UAE", number: "+971 56 987 0890" },
  ],
  email: "business@hytechworldllc.com",

  place: "Springfield, Virginia",
  /** One line per entry. */
  address: ["7044 Brocton Ct", "Springfield, Virginia 22150", "United States of America"],
  /** e.g. "Monday to Friday, 9 to 5" */
  hours: "",
};

export const nav: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/services", label: "Services", icon: "recycle" },
  { href: "/about", label: "About", icon: "shop" },
  { href: "/testimonials", label: "Testimonials", icon: "quote" },
  { href: "/contact", label: "Contact", icon: "mail" },
];

/** Drops the spaces from a number so phones can dial it. */
export const dial = (number: string) => `tel:${number.replace(/[^\d+]/g, "")}`;
/** Opens a text message to the number, for sending a photo. */
export const textTo = (number: string) => `sms:${number.replace(/[^\d+]/g, "")}`;
/** A US number the way people at home write it: +1 703 927 8354 becomes (703) 927-8354. */
export const local = (number: string) =>
  number.replace(/^\+1\D*(\d{3})\D*(\d{3})\D*(\d{4})$/, "($1) $2-$3");
export const emailHref = `mailto:${site.email}`;
export const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.join(", "))}`;
