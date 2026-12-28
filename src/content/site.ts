import type { IconName } from "@/components/Icon";
import type { SocialApp } from "@/components/Socials";

/**
 * Company details. Everything here appears on the website and on the flyer, so
 * this is the first file to edit. Contact form messages go to `email` too.
 *
 * Leave `address` or `hours` empty and the site simply doesn't show them.
 */
export const site = {
  name: "HyTechWorldLLC",
  description:
    "HyTechWorldLLC buys old laptops, phones, iPads and servers in Springfield, Virginia. Free pickup, every drive wiped or destroyed, and the rest is recycled.",

  /** The live address. Shared links point here. */
  url: "https://www.hytechworldllc.com",

  /** For every call and message button, and the flyer. */
  phone: "+1 703 927 8354",
  email: "business@hytechworldllc.com",

  place: "Springfield, Virginia",
  /** One line per entry. */
  address: ["7044 Brocton Ct", "Springfield, Virginia 22150", "United States of America"],
  /** e.g. "Monday to Friday, 9 to 5" */
  hours: "",

  /** Two codes from Google. They are public. Leave one empty and that part stays off. */
  google: {
    /** Analytics: the ID in the code Google gives you. It starts with "GTM-". */
    analytics: "GTM-TKF7T967",
    /** Search Console: what is between the quotes after content= in its "HTML tag". */
    searchConsole: "",
  },
};

/**
 * The apps at the bottom of every page, in this order. Paste the address of our page
 * between the quotes and the icon becomes a link to it. Until then it only shows.
 */
export const socials: { app: SocialApp; href: string }[] = [
  { app: "Nextdoor", href: "" },
  { app: "TikTok", href: "" },
  { app: "Facebook", href: "" },
  { app: "Instagram", href: "" },
];

export const nav: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/services", label: "Services", icon: "recycle" },
  { href: "/about", label: "About", icon: "shop" },
  { href: "/testimonials", label: "Testimonials", icon: "quote" },
  { href: "/contact", label: "Contact", icon: "mail" },
];

/** What happens at any other address, on a computer or on a copy at Vercel, is our own doing. */
export const liveHost = new URL(site.url).hostname;

/** Drops the spaces from a number so phones can dial it. */
export const dial = (number: string) => `tel:${number.replace(/[^\d+]/g, "")}`;
/**
 * Opens a text message to the number, for sending a photo, with any `text` already
 * written. iPhones and Androids look for that text in different places: "?&body" suits both.
 */
export const textTo = (number: string, text = "") =>
  `sms:${number.replace(/[^\d+]/g, "")}${text && `?&body=${encodeURIComponent(text)}`}`;
/** A US number the way people at home write it: +1 703 927 8354 becomes (703) 927-8354. */
export const local = (number: string) =>
  number.replace(/^\+1\D*(\d{3})\D*(\d{3})\D*(\d{4})$/, "($1) $2-$3");
export const emailHref = `mailto:${site.email}`;
export const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.join(", "))}`;
