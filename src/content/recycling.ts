import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/Icon";
import computers from "@/images/computers.jpg";
import crate from "@/images/crate.jpg";
import ram from "@/images/ram.jpg";
import ssd from "@/images/ssd.jpg";

/**
 * Everything the website and the flyer say about the recycling itself.
 *
 * CHECK WITH THE COMPANY: this was written from how recycling companies usually
 * work. Every line has to be something this company really does, above all
 * pickup, data wiping, the paperwork, and what is and isn't taken.
 */

export type AcceptedId =
  | "computers"
  | "phones"
  | "screens"
  | "servers"
  | "drives"
  | "printers"
  | "cables"
  | "audio";

/** What can be handed over: homepage, services page, contact form and flyer. */
export const accepted: {
  id: AcceptedId;
  name: string;
  /** One word, for the round icons and the form. */
  short: string;
  examples: string;
  icon: IconName;
}[] = [
  {
    id: "computers",
    name: "Computers",
    short: "Computers",
    examples: "Laptops, desktops, all-in-ones",
    icon: "laptop",
  },
  {
    id: "phones",
    name: "Phones and tablets",
    short: "Phones",
    examples: "Smartphones, iPads, e-readers",
    icon: "phone",
  },
  {
    id: "screens",
    name: "Flat screens",
    short: "Screens",
    examples: "Monitors and flat TVs",
    icon: "monitor",
  },
  {
    id: "servers",
    name: "Servers and networking",
    short: "Servers",
    examples: "Servers, switches, routers",
    icon: "server",
  },
  {
    id: "drives",
    name: "Drives and memory",
    short: "Drives",
    examples: "SSDs, hard drives, RAM",
    icon: "ssd",
  },
  {
    id: "printers",
    name: "Printers",
    short: "Printers",
    examples: "Printers, scanners, copiers",
    icon: "printer",
  },
  {
    id: "cables",
    name: "Cables and chargers",
    short: "Cables",
    examples: "Cords, adapters, docks",
    icon: "plug",
  },
  {
    id: "audio",
    name: "Audio, cameras and games",
    short: "Audio",
    examples: "Speakers, cameras, consoles",
    icon: "speaker",
  },
];

/** What needs a specialist instead: services page and flyer. */
export const refused: { name: string; icon: IconName }[] = [
  { name: "Tube TVs and tube monitors", icon: "tube" },
  { name: "Fridges and other large appliances", icon: "fridge" },
  { name: "Light bulbs, paint and chemicals", icon: "bulb" },
  { name: "Swollen or leaking batteries", icon: "battery" },
];

export const steps: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Tell us what you have",
    text: "A rough list is enough: what it is, and how many.",
    icon: "list",
  },
  {
    title: "Hand it over",
    text: "We collect it or you bring it to us, on a day we have agreed.",
    icon: "truck",
  },
  {
    title: "We wipe the drives",
    text: "Anything that stores data is erased, or destroyed if it can’t be.",
    icon: "lock",
  },
  {
    title: "It gets a next life",
    text: "What works is used again. The rest is taken apart for its materials.",
    icon: "recycle",
  },
];

export const customers: { name: string; text: string; icon: IconName }[] = [
  {
    name: "Offices",
    text: "Old laptops, docks and screens after an upgrade or a move.",
    icon: "office",
  },
  {
    name: "Schools",
    text: "Retired Chromebooks, tablets and the computers from the lab.",
    icon: "school",
  },
  {
    name: "Clinics and law firms",
    text: "Machines that held private records, wiped before anything else happens.",
    icon: "shield",
  },
  {
    name: "Government and nonprofits",
    text: "Equipment that has to be signed off before it can leave the building.",
    icon: "columns",
  },
  {
    name: "Server rooms",
    text: "Servers, switches and everything behind them when a room closes.",
    icon: "server",
  },
  {
    name: "Homes",
    text: "The drawer of old phones, and the tower in the basement.",
    icon: "home",
  },
];

export const papers: { name: string; text: string; icon: IconName }[] = [
  {
    name: "A list of what we took",
    text: "Each item by make, model and serial number.",
    icon: "list",
  },
  {
    name: "A data record",
    text: "Which drives were wiped, which were destroyed, and when.",
    icon: "lock",
  },
  {
    name: "A recycling certificate",
    text: "One signed page to keep with your files.",
    icon: "certificate",
  },
];

export const questions: { ask: string; answer: string }[] = [
  {
    ask: "Does it cost anything?",
    answer:
      "That depends on what you have and how much of it. We tell you before anything moves, so nothing on the day comes as a surprise.",
  },
  {
    ask: "What happens to my data?",
    answer:
      "Drives are erased, and destroyed if they can’t be. Before you hand anything over, back up what you want to keep and sign out of your accounts. Nobody can reuse an iPhone or iPad while Activation Lock is on.",
  },
  {
    ask: "Does it have to work?",
    answer:
      "No. Old, broken and incomplete are all fine. There are a few things we can’t take, and they are listed on the services page.",
  },
  {
    ask: "How much do I need to have?",
    answer:
      "One phone or a whole office. With a small amount it is usually easiest to bring it to us. With a lot, ask for a pickup.",
  },
  {
    ask: "Will you come to me?",
    answer:
      "Tell us where you are and what you have, and we will tell you if we can collect it, and when.",
  },
  {
    ask: "Is any of it worth money?",
    answer:
      "Sometimes. Newer equipment that still works can be. If yours is, we tell you before we take it.",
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
    text: "Too much to carry, or nobody to carry it? We can collect from offices, schools and homes.",
    listTitle: "What helps us plan it",
    list: [
      "What there is, and roughly how many",
      "Your ZIP code",
      "Stairs, an elevator or a loading dock",
      "Any days that don’t suit you",
    ],
    photo: crate,
    photoAlt:
      "A carton printed with the name HyTechWorldLLC, packed with old laptops and tablets, with memory and drives on the floor beside it",
    focus: "18% 50%",
    link: { label: "Book a pickup", href: "/contact?i=pickup" },
  },
  {
    id: "data",
    name: "Data wiping",
    icon: "lock",
    text: "Every computer, phone and drive that holds data is erased. If a drive can’t be erased, it is destroyed.",
    listTitle: "Before you hand it over",
    list: [
      "Back up anything you want to keep",
      "Sign out of iCloud, Google and Microsoft",
      "Turn off Activation Lock on Apple devices",
      "Tell us if you need a written record",
    ],
    photo: ssd,
    photoAlt: "A slim M.2 solid state drive resting on a larger 2.5-inch one",
    focus: "50% 47%",
    link: { label: "Ask about data", href: "/contact?i=question" },
  },
  {
    id: "reuse",
    name: "Reuse",
    icon: "reuse",
    text: "The best thing that can happen to a working laptop is a few more years of work. We test it, wipe it and pass it on.",
    listTitle: "Often good for another round",
    list: [
      "Laptops and desktops from recent years",
      "iPads and smartphones that switch on",
      "RAM and SSDs",
      "Servers and network gear",
    ],
    photo: computers,
    photoAlt:
      "An open laptop seen close from the side, its screen lit and its keyboard half in shadow",
    focus: "50% 70%",
  },
  {
    id: "recycling",
    name: "Recycling",
    icon: "recycle",
    text: "What can’t be used again is sorted and taken apart, so the materials inside can be.",
    listTitle: "What is in the pile",
    list: [
      "Copper, from cables and coils",
      "Aluminum and steel, from cases",
      "Gold and silver, from circuit boards",
      "Glass and plastic, from screens and shells",
    ],
    photo: ram,
    photoAlt: "Sticks of RAM lying side by side, memory chips and gold contacts in close-up",
    focus: "50% 34%",
  },
];
