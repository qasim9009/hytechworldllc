import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/Icon";
import box from "@/images/box.jpg";
import floor from "@/images/floor.jpg";
import label from "@/images/label.jpg";
import older from "@/images/older.jpg";
import stacks from "@/images/stacks.jpg";

/**
 * Everything the website and the flyer say about the recycling itself.
 *
 * CHECK WITH THE COMPANY: the services follow what IT recyclers usually offer.
 * Every line has to be something this company really does, above all the free
 * pickup, paying for equipment, data destruction and the certificates.
 */

export type AcceptedId =
  | "laptops"
  | "desktops"
  | "ipads"
  | "servers"
  | "network"
  | "screens"
  | "drives"
  | "printers";

/** What can be handed over: homepage, services page, contact form and flyer. */
export const accepted: {
  id: AcceptedId;
  name: string;
  /** One word, for the round icons on the homepage. */
  short: string;
  examples: string;
  icon: IconName;
}[] = [
  {
    id: "laptops",
    name: "Laptops",
    short: "Laptops",
    examples: "PCs, MacBooks, Chromebooks",
    icon: "laptop",
  },
  {
    id: "desktops",
    name: "Desktops",
    short: "Desktops",
    examples: "Towers, mini PCs, all-in-ones",
    icon: "tower",
  },
  {
    id: "ipads",
    name: "iPads and phones",
    short: "iPads",
    examples: "iPads, other tablets, smartphones",
    icon: "tablet",
  },
  {
    id: "servers",
    name: "Servers",
    short: "Servers",
    examples: "Rack servers, storage, UPS units",
    icon: "server",
  },
  {
    id: "network",
    name: "Network gear",
    short: "Network",
    examples: "Switches, routers, access points",
    icon: "network",
  },
  {
    id: "screens",
    name: "Screens",
    short: "Screens",
    examples: "Monitors and flat TVs",
    icon: "monitor",
  },
  {
    id: "drives",
    name: "Drives and memory",
    short: "Drives",
    examples: "Hard drives, SSDs, RAM",
    icon: "ssd",
  },
  {
    id: "printers",
    name: "Printers and cables",
    short: "Printers",
    examples: "Printers, scanners, cords, consoles",
    icon: "printer",
  },
];

/** What needs a specialist instead: services page and flyer. */
export const refused: { name: string; icon: IconName }[] = [
  { name: "Tube, plasma and projection TVs", icon: "tube" },
  { name: "Fridges, washers, air conditioners", icon: "fridge" },
  { name: "Light bulbs, paint and chemicals", icon: "bulb" },
  { name: "Swollen or leaking batteries", icon: "battery" },
];

export const steps: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Tell us what you have",
    text: "Laptops, servers, phones, network gear. A rough list is enough for a rough idea of what it is worth.",
    icon: "list",
  },
  {
    title: "We collect it",
    text: "We come to you, load it and take it away. For larger business loads, pickup is free.",
    icon: "truck",
  },
  {
    title: "We list it and wipe it",
    text: "Every item goes on a list with its serial number. Drives are wiped, or destroyed if they can’t be.",
    icon: "lock",
  },
  {
    title: "You get paid",
    text: "What still has resale value is sold on, and you are paid for it. The rest is recycled free.",
    icon: "money",
  },
];

export const customers: { name: string; text: string; icon: IconName }[] = [
  {
    name: "Businesses",
    text: "New laptops for the team? We take the old ones, wipe them, and pay you for those that still have value.",
    icon: "office",
  },
  {
    name: "Schools and universities",
    text: "Chromebooks, laptops and lab computers, listed by serial number, with money back for the next budget.",
    icon: "school",
  },
  {
    name: "Law and finance",
    text: "Client files have to stay private. Every drive is wiped or destroyed, and a certificate says so.",
    icon: "shield",
  },
  {
    name: "Clinics and hospitals",
    text: "For machines that held patient records, we write down who had each one and what became of its drive.",
    icon: "clinic",
  },
  {
    name: "Government and nonprofits",
    text: "Old equipment signed off properly, and money back where there is still value in it.",
    icon: "columns",
  },
  {
    name: "Warehouses and data centers",
    text: "Servers, switches and whole racks, from one room or from several sites at once.",
    icon: "server",
  },
];

export const papers: { name: string; text: string; icon: IconName }[] = [
  {
    name: "A list of every item",
    text: "Make, model and serial number.",
    icon: "list",
  },
  {
    name: "Certificates",
    text: "For the data destroyed and the equipment recycled.",
    icon: "certificate",
  },
  {
    name: "What it sold for",
    text: "Which items had value, and what you were paid.",
    icon: "money",
  },
  {
    name: "Who had it, and when",
    text: "Each step from your door to the end.",
    icon: "truck",
  },
];

export const questions: { ask: string; answer: string }[] = [
  {
    ask: "Is it really free?",
    answer:
      "For larger business loads, yes: the pickup, the data destruction and the recycling. And if some of your equipment still has resale value, we pay you.",
  },
  {
    ask: "How much will I get for it?",
    answer:
      "That depends on the make, the age and the condition. Recent business laptops and network gear do best. Send us a list, and we will give you an estimate before anything moves.",
  },
  {
    ask: "How is the data destroyed?",
    answer:
      "A drive that can be used again is overwritten from end to end. One that can’t is physically destroyed. Either way, you can have a certificate that lists it.",
  },
  {
    ask: "Is there a minimum?",
    answer:
      "Pickups are for larger loads, such as the laptops of a whole office. If you have less, bring it to us, even if it is one phone. Call first, so that someone is there to meet you.",
  },
  {
    ask: "Where do you collect?",
    answer:
      "We are in Springfield, Virginia, with Northern Virginia and Washington, D.C. close by. If you are further away, tell us where, and we will say if we can come.",
  },
  {
    ask: "What should I do before I hand it over?",
    answer:
      "Back up what you want to keep, and sign out of your accounts. On iPhones and iPads, turn off Activation Lock as well, or nobody will be able to use them again.",
  },
];

export type Service = {
  id: string;
  name: string;
  icon: IconName;
  text: string;
  listTitle: string;
  list: string[];
  photo: StaticImageData;
  photoAlt: string;
  /** Which part of the photograph to keep when it is cropped. */
  focus: string;
  link?: { label: string; href: string };
};

export const services: Service[] = [
  {
    id: "pickup",
    name: "Pickup",
    icon: "truck",
    text: "We come to your office, school or server room, pack what needs packing and load it ourselves. For larger business loads it is free.",
    listTitle: "What helps us plan it",
    list: [
      "What there is, and roughly how many",
      "Your ZIP code",
      "Stairs, an elevator or a loading dock",
      "Any days that don’t suit you",
    ],
    photo: box,
    photoAlt: "A white cardboard box packed with laptops, standing in the back of a car",
    focus: "50% 24%",
    link: { label: "Book a pickup", href: "/contact?i=pickup" },
  },
  {
    id: "data",
    name: "Data destruction",
    icon: "lock",
    text: "Every drive is wiped, so nothing on it can be read again. If a drive can’t be wiped, it is physically destroyed.",
    listTitle: "How we keep track",
    list: [
      "Each drive logged by serial number",
      "Wiped from end to end, or destroyed",
      "A certificate that lists every drive",
      "A record of who had it, and when",
    ],
    photo: floor,
    photoAlt: "Dozens of used laptops in low stacks, spread across a dark floor",
    focus: "50% 62%",
    link: { label: "Ask about data", href: "/contact?i=question" },
  },
  {
    id: "list",
    name: "Equipment list",
    icon: "list",
    text: "We write down each item as it comes in, so you know exactly what left the building and what became of it.",
    listTitle: "What the list shows",
    list: [
      "Make, model and serial number",
      "The condition it arrived in",
      "Whether it was sold or recycled",
      "What you were paid for it",
    ],
    photo: label,
    photoAlt: "A stack of laptops on a warehouse shelf, above its own barcode label",
    focus: "62% 100%",
  },
  {
    id: "buyback",
    name: "Buyback",
    icon: "money",
    text: "If your old equipment still has a market, we pay you for it. That can cover part of what the new equipment costs.",
    listTitle: "What usually sells",
    list: [
      "Business laptops up to five years old",
      "iPads and recent smartphones",
      "Servers, RAM and SSDs",
      "Cisco, Meraki and Aruba network gear",
    ],
    photo: stacks,
    photoAlt: "Two neat stacks of black business laptops on a shelf",
    focus: "42% 50%",
    link: { label: "Get an estimate", href: "/contact?i=estimate" },
  },
  {
    id: "recycling",
    name: "Recycling",
    icon: "recycle",
    text: "What nobody can use again is taken apart and sorted, so the materials inside can go into something new.",
    listTitle: "What is in the pile",
    list: [
      "Copper, from cables and coils",
      "Aluminum and steel, from cases",
      "Gold and silver, from circuit boards",
      "Glass and plastic, from screens and shells",
    ],
    photo: older,
    photoAlt: "A tall pile of older iPads, their wide charging ports facing out",
    focus: "70% 42%",
  },
];
