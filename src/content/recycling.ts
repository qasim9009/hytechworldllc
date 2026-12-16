import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/Icon";
import type { SceneId } from "@/components/mascot/Scene";
import { local, site } from "@/content/site";
import carton from "@/images/carton.jpg";
import floor from "@/images/floor.jpg";
import shelves from "@/images/shelves.jpg";

/**
 * Everything the website and the flyer say about the recycling itself.
 *
 * CHECK WITH THE COMPANY: every line has to be something it really does, above
 * all free pickup, hard drive destruction, the certificates, and paying for
 * equipment.
 */

const phone = local(site.phone);

export type AcceptedId =
  | "computers"
  | "memory"
  | "phones"
  | "printers"
  | "servers"
  | "power"
  | "audio"
  | "gaming"
  | "home";

/**
 * What we buy, in the words of the company's own flyer: homepage, services
 * page, contact form and flyer.
 */
export const accepted: {
  id: AcceptedId;
  name: string;
  /** A word or two, for the round icons on the homepage. */
  short: string;
  examples: string;
  /** Said in bold after the examples. */
  note?: string;
  icon: IconName;
}[] = [
  {
    id: "computers",
    name: "Computers & laptops",
    short: "Computers",
    examples: "Desktops, laptops, MacBooks, Chromebooks, all‑in‑ones",
    note: "Working or broken",
    icon: "laptop",
  },
  {
    id: "memory",
    name: "SSDs & RAM",
    short: "SSDs & RAM",
    examples: "SSDs, laptop and desktop RAM, memory modules",
    icon: "memory",
  },
  {
    id: "phones",
    name: "Phones & tablets",
    short: "Phones",
    examples: "Cell phones, iPhones, iPads, tablets, e‑readers",
    note: "Working or broken",
    icon: "tablet",
  },
  {
    id: "printers",
    name: "Printers & office",
    short: "Printers",
    examples: "Printers, copiers, scanners, fax machines, ink & toner",
    icon: "printer",
  },
  {
    id: "servers",
    name: "Servers & networking",
    short: "Servers",
    examples: "Servers, switches, routers, firewalls, access points",
    icon: "server",
  },
  {
    id: "power",
    name: "Cables, power & batteries",
    short: "Cables",
    examples: "Cords, chargers, power strips, UPS units, rechargeables",
    icon: "plug",
  },
  {
    id: "audio",
    name: "Audio, video & cameras",
    short: "Cameras",
    examples: "Speakers, stereos, headphones, cameras, webcams",
    icon: "camera",
  },
  {
    id: "gaming",
    name: "Gaming & entertainment",
    short: "Gaming",
    examples: "Game consoles, controllers, VR headsets, DVD & Blu-ray",
    icon: "gamepad",
  },
  {
    id: "home",
    name: "Smart home & more",
    short: "Smart home",
    examples: "Smart speakers, thermostats, radios, power tools, hard drives",
    icon: "home",
  },
];

/** What rolls past in the banner on the homepage. All of it is on the list above. */
export const rolling = [
  "Laptops",
  "iPhones",
  "Servers",
  "iPads",
  "Switches & routers",
  "MacBooks",
  "SSDs & RAM",
  "Chromebooks",
  "Game consoles",
  "Desktops",
  "Printers",
  "Cameras",
  "Firewalls",
  "VR headsets",
  "Tablets",
  "Smart speakers",
];

/** What we don't buy, also from the flyer. */
export const refused: { name: string; examples: string; icon: IconName }[] = [
  { name: "All TVs", examples: "Flat-screen, CRT, plasma, any size or age", icon: "tube" },
  { name: "Large appliances", examples: "Fridges, washers, dryers, stoves", icon: "fridge" },
  {
    name: "Hazardous waste",
    examples: "Paint, chemicals, bulbs, leaking batteries",
    icon: "hazard",
  },
];

export const steps: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Tell us what you have",
    text: "A rough list or a photo is enough. We tell you what it is worth, and what recycles free.",
    icon: "list",
  },
  {
    title: "We come and get it",
    text: "Pickup is free. We come to you, load it and take it away.",
    icon: "truck",
  },
  {
    title: "We list it and clear the data",
    text: "Every item goes on a list with its serial number. Drives are wiped, or destroyed if they can’t be.",
    icon: "lock",
  },
  {
    title: "You get paid",
    text: "What still has value is sold on, and you are paid for it. The rest is recycled.",
    icon: "money",
  },
];

export type Customer = {
  name: string;
  text: string;
  icon: IconName;
  /** The next step that suits this kind of customer best. */
  next: { label: string; href: string };
};

/** The two the home page leads with: from one office to a whole district. */
export const leaders: (Customer & { photo: StaticImageData; photoAlt: string; points: string[] })[] =
  [
    {
      name: "Businesses",
      text: "New laptops for the team? We take the old ones and pay you for those that still have value.",
      icon: "office",
      photo: shelves,
      photoAlt: "Warehouse shelves stacked with closed business laptops",
      points: ["Free pickup from your office", "Every drive wiped or destroyed"],
      next: { label: "Get an offer", href: "/contact?i=offer" },
    },
    {
      name: "Schools and universities",
      text: "Chromebooks, laptops, tablets and lab computers, from one classroom to the whole district.",
      icon: "school",
      photo: carton,
      photoAlt: "A tall stack of retired iPads, seen from the side",
      points: ["Every device listed by serial number", "Money back for the next budget"],
      next: { label: "Plan a pickup", href: "/contact?i=pickup" },
    },
  ];

export const customers: Customer[] = [
  {
    name: "Homes",
    text: "A drawer of old phones, or a garage full of computers. We come and get it, and pay for what still has value.",
    icon: "home",
    next: { label: "Get a cash offer", href: "/contact?i=offer" },
  },
  {
    name: "Law and finance",
    text: "Client files have to stay private. Every drive is wiped or destroyed, and a certificate says so.",
    icon: "shield",
    next: { label: "Drive destruction", href: "/services#destruction" },
  },
  {
    name: "Clinics and hospitals",
    text: "For machines that held patient records, we write down who had each one and what became of its drive.",
    icon: "clinic",
    next: { label: "Data wiping", href: "/services#wiping" },
  },
  {
    name: "Government and nonprofits",
    text: "Old equipment signed off properly, and money back where there is still value in it.",
    icon: "columns",
    next: { label: "Lists and certificates", href: "/services#business" },
  },
  {
    name: "Property managers",
    text: "Old electronics your tenants leave behind, from one storage room or a whole building. We come and get them.",
    icon: "key",
    next: { label: "Plan a pickup", href: "/contact?i=pickup" },
  },
  {
    name: "Warehouses and data centers",
    text: "Servers, switches and whole racks, from one room or from several sites at once.",
    icon: "server",
    next: { label: "Book a pickup", href: "/contact?i=pickup" },
  },
];

export const questions: { ask: string; answer: string }[] = [
  {
    ask: "What does it cost?",
    answer:
      "Pickup is free. If your equipment still has value, we pay you for it. We don’t buy TVs, large appliances or hazardous waste.",
  },
  {
    ask: "How much will I get for it?",
    answer:
      "That depends on the make, the age and the condition. Recent laptops, phones and network gear do best. Send us a list or text us a photo, and we will make you an offer before anything moves.",
  },
  {
    ask: "How is the data destroyed?",
    answer:
      "A drive that can be used again is wiped from end to end. One that can’t is physically destroyed. Either way, you can have a certificate that lists it.",
  },
  {
    ask: "Is there a minimum?",
    answer:
      "Tell us roughly what you have and where it is, and we will plan the pickup with you. Not sure it is enough? Ask us anyway.",
  },
  {
    ask: "Not sure if you take something?",
    answer: `Text us a photo at ${phone}, and we will tell you.`,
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

/** A service is shown by one of Hy's scenes, or by a photograph. */
type Art =
  | { scene: SceneId }
  | {
      photo: StaticImageData;
      photoAlt: string;
      /** Which part of the photograph to keep when it is cropped. */
      focus: string;
    };

export type Service = Art & {
  id: string;
  name: string;
  /** One sentence, for the cards on the homepage. */
  short: string;
  text: string;
  listTitle: string;
  list: string[];
  link?: { label: string; href: string };
};

export const services: Service[] = [
  {
    id: "pickup",
    scene: "pickup",
    name: "Free pickup",
    short: "We come to you, load it and take it away.",
    text: "We come to your home, office, school or server room, pack what needs packing and load it ourselves. You don’t have to lift a thing.",
    listTitle: "What helps us plan it",
    list: [
      "What there is, and roughly how many",
      "Your ZIP code",
      "Stairs, an elevator or a loading dock",
      "Any days that don’t suit you",
    ],
    link: { label: "Book a pickup", href: "/contact?i=pickup" },
  },
  {
    id: "wiping",
    scene: "wipe",
    name: "Data wiping",
    short: "Every drive wiped, so nothing on it can be read.",
    text: "A drive that can be used again is wiped from end to end, so nothing on it can ever be read. The computer can then have a second life, instead of going to waste.",
    listTitle: "How we keep track",
    list: [
      "Each drive logged by serial number",
      "Wiped from end to end",
      "Checked once it is wiped",
      "A certificate that lists every drive",
    ],
    link: { label: "Ask about your data", href: "/contact?i=question" },
  },
  {
    id: "destruction",
    scene: "shred",
    name: "Hard drive destruction",
    short: "Drives that can’t be wiped are physically destroyed.",
    text: "When a drive can’t be wiped, or you would rather see it gone for good, it is physically destroyed. Nothing is left that anyone could read.",
    listTitle: "What we destroy",
    list: [
      "Hard drives and SSDs",
      "Phones and tablets",
      "USB sticks and memory cards",
      "Backup tapes",
    ],
    link: { label: "Book a pickup", href: "/contact?i=pickup" },
  },
  {
    id: "cash",
    scene: "cash",
    name: "Cash for electronics",
    short: "Any brand, any age. We’ll make you an offer.",
    text: "If your old equipment still has a market, we pay you for it. Any brand, any age: send us a list, or text us a photo, and we’ll make you an offer.",
    listTitle: "What pays best",
    list: [
      "Laptops up to five years old",
      "iPhones, iPads and recent phones",
      "Servers, RAM and SSDs",
      "Cisco, Meraki and Aruba network gear",
    ],
    link: { label: "Get an offer", href: "/contact?i=offer" },
  },
  {
    id: "business",
    scene: "papers",
    name: "Offices and data centers",
    short: "Every item on a list, with certificates for your records.",
    text: "Replacing the office laptops, closing a site, or emptying a server room or data center? We take down the racks, list every item, destroy the data, sell what has value and recycle the rest. The trade calls it IT asset disposition, or ITAD.",
    listTitle: "What you get",
    list: [
      "A list of every item, by serial number",
      "Certificates for the data and the recycling",
      "A report of what sold, and for how much",
      "A record of who had it, and when",
    ],
    link: { label: "Plan a cleanout", href: "/contact?i=pickup" },
  },
  {
    id: "recycling",
    photo: floor,
    photoAlt: "Dozens of used laptops in low stacks, spread across a dark floor",
    focus: "50% 62%",
    name: "Recycling",
    short: "What nobody can use is taken apart for its materials.",
    text: "What nobody can use again is taken apart and sorted, so the materials inside can go into something new.",
    listTitle: "What is in the pile",
    list: [
      "Copper, from cables and coils",
      "Aluminum and steel, from cases",
      "Gold and silver, from circuit boards",
      "Glass and plastic, from screens and shells",
    ],
  },
];

/** The ones that Hy acts out, for the homepage. */
export const scenes = services.flatMap((service) =>
  "scene" in service ? [{ ...service, scene: service.scene }] : [],
);
