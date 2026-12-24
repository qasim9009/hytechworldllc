import {
  accepted,
  customers,
  leaders,
  questions,
  refused,
  services,
  steps,
  type AcceptedId,
} from "@/content/recycling";
import { dial, emailHref, local, mapHref, site, textTo } from "@/content/site";

/**
 * What Hy, the robot on the homepage, knows and says.
 *
 * Hy has no AI service behind him, and he costs nothing to run. The visitor's
 * own browser compares the words of a question with the `keys` below, and
 * gives the answer that fits best. Nothing anyone types leaves their device.
 *
 * Most answers are read from the rest of the site's content, so when that
 * changes, Hy changes with it.
 *
 * TO TEACH HY SOMETHING NEW, add a topic to `extra`: the words people might
 * use, and the answer. A phrase of several words ("hard drive") counts for more
 * than a single word ("drive"). Another name for something we buy goes in
 * `buys`, further down.
 */
export const extra: Topic[] = [
  // {
  //   keys: ["parking", "where do i park"],
  //   answer: "The answer, in plain words.",
  //   links: [{ label: "Write to us", href: "/contact?i=question" }],
  // },
];

export type Link = { label: string; href: string };

export type Topic = {
  /** Words and phrases people might use when they ask about this. */
  keys: string[];
  answer: string;
  /** A short list shown under the answer. */
  list?: string[];
  links?: Link[];
  /** Questions to offer next. */
  next?: string[];
};

/** Something people might bring us, and the words they might call it. */
export type Thing = {
  keys: string[];
  /** Only for what we buy: the contact form starts with it ticked. */
  id?: AcceptedId;
  name: string;
  examples: string;
  note?: string;
};

const { phone } = site;
const us = local(phone);

const call: Link = { label: `Call ${us}`, href: dial(phone) };
const photo: Link = { label: "Text us a photo", href: textTo(phone) };
const email: Link = { label: "Email us", href: emailHref };
const write: Link = { label: "Write to us", href: "/contact?i=question" };
const pickup: Link = { label: "Book a free pickup", href: "/contact?i=pickup" };
const offer: Link = { label: "Get a cash offer", href: "/contact?i=offer" };

/** "All TVs" becomes "TVs", and "Large appliances" "large appliances". */
export const plain = (text: string) =>
  text.replace(/^All /, "").replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase());

/** ["a", "b", "c"] becomes "a, b and c". */
const join = (items: string[], last = "and") =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")} ${last} ${items.at(-1)}` : (items[0] ?? "");

const faq = (ask: string) => questions.find((question) => question.ask === ask)?.answer ?? "";

const service = (id: string, keys: string[], next?: string[]): Topic[] =>
  services
    .filter((item) => item.id === id)
    .map((item) => ({
      keys: [item.name, ...keys],
      answer: item.text,
      list: item.list,
      links: [
        ...(item.link ? [item.link] : []),
        { label: "More about it", href: `/services#${item.id}` },
      ],
      next,
    }));

/** Hy's first words in the chat window. */
export const hello =
  "Hi, I’m Hy! Ask me about pickups, what we buy, what it’s worth, or how we keep your data safe.";

/** The questions Hy suggests when nothing better comes to mind. */
export const starters = [
  "What do you buy?",
  "Is pickup free?",
  "How is my data destroyed?",
  "Where are you?",
];

/** When nothing fits. */
export const unsure: Topic = {
  keys: [],
  answer: `I don’t know that one yet. A person can help: call or text ${us}, or email ${site.email}.`,
  links: [call, write],
};

/** "Do you take monitors?", about something on neither list. */
export const unknown = (what: string): Topic => ({
  keys: [],
  answer: `I’m not sure about ${what}. Text us a photo at ${us}, and we’ll tell you.`,
  links: [photo],
  next: ["What do you buy?", "What don’t you buy?"],
});

/** "Do you take laptops?", about things on our lists. */
export function verdict(yes: Thing[], no: Thing[]): Topic {
  const paid = "Pickup is free, and if it still has value, we pay you for it.";
  const [one] = yes;
  const take = !one
    ? ""
    : yes.length === 1
      ? `Yes! It’s on our list, under “${one.name}”: ${plain(one.examples)}. ${one.note ? `${one.note}, any` : "Any"} brand and any age. ${paid}`
      : `Yes! They’re on our list, under ${join(yes.map(({ name }) => `“${name}”`))}. Any brand and any age. ${paid}`;
  const names = join(
    no.map(({ name }) => plain(name)),
    "or",
  );
  const refuse = !no.length
    ? ""
    : yes.length
      ? `But we don’t buy ${names}.`
      : `Sorry, we don’t buy ${no.length === 1 ? `${names}: ${plain(no[0].examples)}` : names}. Not sure about something else? Text us a photo at ${us}.`;
  const items = yes.flatMap(({ id }) => (id ? [`&item=${id}`] : [])).join("");
  return {
    keys: [],
    answer: [take, refuse].filter(Boolean).join(" "),
    links: yes.length ? [{ ...offer, href: offer.href + items }, pickup] : [photo],
    next: yes.length
      ? ["How much will I get?", "Is pickup free?", "How is my data destroyed?"]
      : ["What do you buy?", "What don’t you buy?"],
  };
}

/** Added to another answer when the question names something we don't buy. */
export const aside = (no: Thing[]) =>
  `One thing to know: we don’t buy ${join(
    no.map(({ name }) => plain(name)),
    "or",
  )}.`;

/** Who we work with, and the words people use for themselves. */
const people: Record<string, string[]> = {
  Businesses: ["business", "company", "office", "corporate", "employer", "small business", "enterprise", "startup"],
  "Schools and universities": ["school", "university", "college", "district", "school district", "classroom", "education", "student", "teacher"],
  Homes: ["home", "house", "household", "homeowner", "personal", "individual", "resident", "residential", "garage", "family"],
  "Law and finance": ["law", "lawyer", "attorney", "legal", "law firm", "bank", "finance", "financial", "accounting", "accountant", "credit union", "insurance", "cpa"],
  "Clinics and hospitals": ["clinic", "hospital", "medical", "doctor", "dentist", "dental", "healthcare", "health care", "patient", "pharmacy", "hipaa"],
  "Government and nonprofits": ["government", "nonprofit", "non profit", "charity", "city", "county", "federal", "agency", "public sector"],
  "Property managers": ["property", "property manager", "landlord", "apartment", "tenant", "hoa", "condo", "building manager"],
  "Warehouses and data centers": ["warehouse", "data center", "datacenter", "server room", "colocation", "it department"],
};

const power = accepted.find(({ id }) => id === "power");

/** Places people might ask about. */
const places = ["virginia", "northern virginia", "nova", "dc", "d c", "washington", "maryland", "fairfax", "alexandria", "arlington"];

export const topics: Topic[] = [
  // First, so that “do you buy batteries” gets this answer and not the list of what we do buy.
  {
    keys: ["battery"],
    answer: `Rechargeables are on our list, under “${power?.name ?? ""}”. For any other battery, text us a photo first and we will tell you.`,
    links: [offer, photo],
  },

  // ------------------------------------------------------------ small talk
  {
    keys: ["hi", "hello", "hey", "hiya", "howdy", "yo", "good morning", "good afternoon", "good evening", "salam", "assalamualaikum"],
    answer: "Hi there! Ask me about pickups, what we buy, what it’s worth, or how your data is destroyed.",
  },
  {
    keys: ["how are you", "how r u", "how is it going", "how are things", "whats up", "sup"],
    answer: "Fully charged and ready to help! What would you like to know?",
  },
  {
    keys: ["thanks", "thank you", "thx", "ty", "cheers", "appreciate", "great", "perfect", "awesome", "cool", "nice", "ok", "okay", "got it"],
    answer: "Glad to help! Anything else you’d like to know?",
  },
  {
    keys: ["bye", "goodbye", "see you", "see ya", "cya", "good night"],
    answer: `Bye for now! When you’re ready, book a free pickup or call ${us}.`,
    links: [pickup, call],
  },
  {
    keys: ["hy", "who is hy", "who are you", "what are you", "are you a robot", "are you a bot", "are you real", "are you human", "are you ai", "robot", "bot", "chatbot", "your name"],
    answer: `I’m Hy, the ${site.name} robot. I answer from what’s on this website, right here on your device. For anything I can’t answer, a person is a call or text away: ${us}.`,
    links: [call, write],
  },
  {
    keys: ["human", "real person", "a person", "someone", "talk to", "speak to", "speak with", "talk with", "agent", "representative", "staff", "owner", "manager", "customer service"],
    answer: `Of course. Call or text ${us}, or email ${site.email}. Or write to us here, and we’ll get back to you.`,
    links: [call, write],
  },

  // ----------------------------------------------------------- the company
  {
    keys: ["hytech", "hytechworld", "hytechworldllc", "about you", "about your company", "about the company", "tell me about", "who are you guys", "who runs", "how long have you been", "in business", "years in business", "how many years", "experience", "history", "trust", "legit", "legitimate", "itad", "asset disposition"],
    answer: `${site.name} recycles IT equipment for businesses, schools and homes. We have worked with it for more than two decades, so we know what is inside and what still has value. We’re based in ${site.place}.`,
    links: [{ label: "About us", href: "/about" }],
    next: ["What do you do?", "Where are you?", "What do you buy?"],
  },
  {
    keys: ["services", "service", "what do you do", "what do you offer", "what can you do", "what else", "options", "everything you do", "help with", "recycle", "recycling", "recycled", "electronics", "e waste", "ewaste"],
    answer: "Everything it takes to clear out old electronics:",
    list: services.map(({ name, short }) => `${name}: ${short}`),
    links: [{ label: "All services", href: "/services" }],
    next: ["Is pickup free?", "What do you buy?", "How is my data destroyed?"],
  },

  // -------------------------------------------------------- where and when
  {
    keys: ["where", "address", "located", "location", "directions", "map", "find you", "where are you", "where is it", "where can i", "where do i", "your office", "your shop", "your warehouse", "your location", "your address", "springfield", "visit", "shop", "store"],
    answer: `We’re at ${site.address.slice(0, 2).join(", ")}. You don’t have to bring us anything, though: we come to you, and pickup is free.`,
    links: [pickup, { label: "Open the map", href: mapHref }],
    next: ["Where do you collect?", "What do you buy?"],
  },
  {
    keys: ["hours", "open", "opening", "closing", "closed", "when", "today", "tomorrow", "weekend", "weekday", "saturday", "sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "what time", "time"],
    answer: `${site.hours ? `We’re open ${site.hours}. ` : ""}Tell us which days suit you when you book, or call or text ${us}, and we’ll find a day for your pickup.`,
    links: [pickup, call],
  },
  {
    keys: ["contact", "phone number", "your number", "number", "call", "email", "e mail", "mail", "reach", "get in touch", "whatsapp", "text you"],
    answer: `Call or text ${us}, or email ${site.email}.`,
    links: [call, email, write],
  },

  // ----------------------------------------------------- prices and money
  {
    keys: ["cost", "pricing", "fee", "charge", "free", "expensive", "cheap", "do i have to pay", "do i pay", "have to pay", "pay anything", "is it free", "is pickup free", "how much does it cost", "how much do you charge", "do you charge", "charge for", "is there a fee", "how much is pickup", "how much for pickup", "how much does pickup", "how much to recycle", "how much to pick"],
    answer: faq("What does it cost?"),
    links: [pickup],
    next: ["How much will I get?", "What do you buy?", "What don’t you buy?"],
  },
  {
    keys: ["how much", "worth", "value", "valuable", "quote", "estimate", "appraisal", "price", "offer", "resale", "how much will i get", "how much do you pay", "what will you pay", "what can i get", "how much for", "best price", "good price"],
    answer: faq("How much will I get for it?"),
    links: [offer, photo],
    next: ["What pays best?", "What do you buy?", "Is pickup free?"],
  },
  ...service("cash", ["cash", "money", "sell", "selling", "buyback", "buy back", "pay", "pay me", "get paid", "paid", "make money", "what pays", "what pays best", "do you pay for"], [
    "How much will I get?",
    "How do you pay?",
  ]),
  {
    keys: ["payment", "how do you pay", "how will you pay", "how will i get paid", "how will i be paid", "when do i get paid", "when will i get paid", "by check", "a check", "cheque", "zelle", "venmo", "paypal", "cash app", "bank transfer"],
    answer: `${steps.at(-1)?.text ?? ""} For how and when you’re paid, call or text ${us}.`,
    links: [call],
  },
  {
    keys: ["do you sell", "buy from you", "for sale", "refurbished", "purchase from"],
    answer: `That one is best for a person: call or text ${us}, or email ${site.email}.`,
    links: [call, write],
  },

  // ------------------------------------------------------ getting it to us
  ...service("pickup", ["pickup", "pick up", "picked up", "pick it up", "come get", "come and get", "come to me", "come to my", "haul", "haul away", "take away", "remove", "collect from"], [
    "Is pickup free?",
    "Where do you collect?",
  ]),
  {
    keys: ["drop", "drop off", "dropoff", "can i drop", "drop it off", "drop them off", "bring", "can i bring", "bring it", "bring them", "come by", "walk in", "deliver", "ship", "mail it", "drop by"],
    answer: "No need: we come to you. Pickup is free, so just tell us what you have and where it is.",
    links: [pickup],
    next: ["Where do you collect?", "How much will I get?"],
  },
  {
    keys: ["minimum", "just one", "only one", "single", "one phone", "one item", "one laptop", "small amount", "few items", "how many", "too small", "too few"],
    answer: faq("Is there a minimum?"),
    links: [pickup, photo],
  },
  {
    keys: ["where do you collect", "area", "service area", "cover", "how far", "come to", ...places, ...places.flatMap((place) => [`in ${place}`, `to ${place}`]), "travel", "near me", "nearby", "my area", "zip", "outside", "local"],
    answer: faq("Where do you collect?"),
    links: [pickup],
  },
  {
    // Two things we don't do, and people still ask for.
    keys: ["bin", "a bin", "collection bin", "recycling bin", "recycling day", "recycling event", "event", "collection day", "collection drive", "recycling drive", "host", "host a", "host an", "can we host", "waste event", "fundraiser"],
    answer: "We don’t do that one. What we do is free pickup: tell us what you have and where it is, and we come and get it.",
    links: [pickup],
    next: ["Where do you collect?", "What do you buy?"],
  },
  {
    keys: ["book", "booking", "schedule", "appointment", "arrange", "request", "sign up", "set up", "get started", "start", "how do i start", "next step"],
    answer: `Just tell us what you have. ${steps[0]?.text ?? ""}`,
    links: [pickup, offer],
  },
  {
    keys: ["how does it work", "how does this work", "how it works", "process", "steps", "what happens", "procedure", "how do i recycle", "how to recycle", "how can i recycle", "want to recycle", "need to recycle", "get rid of", "dispose", "disposal", "throw away", "clear out", "clean out", "cleanout"],
    answer: "Four steps, and the lifting is ours:",
    list: steps.map(({ title, text }) => `${title}. ${text}`),
    links: [pickup],
  },

  // ------------------------------------------------------------------ data
  {
    keys: ["data", "my data", "your data", "happens to my data", "wipe", "wiped", "erase", "erased", "delete", "deleted", "destroy", "destroyed", "destruction", "shred", "shredded", "privacy", "private", "secure", "security", "safe", "personal information", "files", "hard drive", "drive", "hdd"],
    answer: faq("How is the data destroyed?"),
    links: [
      { label: "Data wiping", href: "/services#wiping" },
      { label: "Hard drive destruction", href: "/services#destruction" },
    ],
    next: ["Can I get a certificate?", "What should I do before I hand it over?"],
  },
  ...service("wiping", ["wiping", "overwrite", "reuse", "second life"], ["Can I get a certificate?"]),
  ...service("destruction", ["physically destroyed", "crush", "usb", "usb stick", "flash drive", "memory card", "sd card", "backup tape", "tape"], [
    "Can I get a certificate?",
  ]),
  {
    keys: ["certificate", "certificate of destruction", "proof", "paperwork", "documentation", "document", "report", "records", "audit", "auditor", "serial number", "chain of custody", "list of items"],
    answer: "You can have a certificate that lists every drive we wiped or destroyed. Offices and data centers get all of these:",
    list: services.find(({ id }) => id === "business")?.list,
    links: [{ label: "Offices and data centers", href: "/services#business" }],
  },
  {
    keys: ["before", "prepare", "backup", "back up", "sign out", "log out", "logout", "activation lock", "icloud", "apple id", "find my", "reset", "factory reset", "what should i do"],
    answer: faq("What should I do before I hand it over?"),
  },

  // ---------------------------------------------------------- what we buy
  {
    keys: ["what do you buy", "what do you take", "what do you accept", "what do you recycle", "what can i bring", "what can i recycle", "what can you take", "what items", "which items", "what electronics", "buy", "accept", "accepted", "categories", "what kind", "what types", "list", "everything", "anything", "all electronics", "any electronics"],
    answer: "Any brand, any age. We buy all of these:",
    list: accepted.map(({ name, note }) => (note ? `${name} (${note.toLowerCase()})` : name)),
    links: [offer, { label: "The full list", href: "/services#take" }],
    next: ["What don’t you buy?", "How much will I get?"],
  },
  {
    keys: ["what dont you buy", "what dont you take", "what dont you accept", "dont buy", "dont take", "dont accept", "not buy", "not take", "not accept", "cant take", "what cant", "refuse", "exceptions", "excluded"],
    answer: "We don’t buy these:",
    list: refused.map(({ name, examples }) => `${name}: ${plain(examples)}`),
    links: [photo],
    next: ["What do you buy?", "Is pickup free?"],
  },
  {
    keys: ["not sure", "unsure", "photo", "picture", "pic"],
    answer: faq("Not sure if you take something?"),
    links: [photo],
  },

  // ---------------------------------------------------- who we work with
  ...[...leaders, ...customers].map(({ name, text, next }) => ({
    keys: [name, ...(people[name] ?? [])],
    answer: `Yes. ${text}`,
    links: [next],
  })),
  {
    keys: ["who do you work with", "customers", "clients", "who do you serve", "who can use", "who is it for"],
    answer: "Everyone from one home to a whole school district:",
    list: [...leaders, ...customers].map(({ name }) => name),
  },

  // ----------------------------------------------- recycling and the flyer
  ...service("recycling", ["materials", "landfill", "environment", "environmental", "planet", "metal", "taken apart", "responsible", "green", "sustainable"]),
  {
    keys: ["flyer", "poster", "print", "printable", "brochure", "leaflet"],
    answer: "There’s a free flyer to print, for your break room, front desk, mail room or school.",
    links: [{ label: "See the flyer", href: "/flyer" }],
  },

  ...extra,
];

/** What we buy, and the words people use for each. */
const buys: Record<AcceptedId, string[]> = {
  computers: ["computer", "laptop", "desktop", "macbook", "mac", "imac", "mac mini", "chromebook", "all in one", "pc", "notebook", "thinkpad", "dell", "lenovo", "asus", "acer", "surface", "workstation"],
  memory: ["ssd", "ram", "memory", "memory module", "dimm", "ddr", "ddr3", "ddr4", "ddr5", "nvme", "solid state"],
  phones: ["phone", "cell phone", "cellphone", "iphone", "smartphone", "android", "galaxy", "pixel", "ipad", "tablet", "e reader", "ereader", "kindle", "mobile"],
  printers: ["printer", "copier", "scanner", "fax", "fax machine", "ink", "toner", "cartridge"],
  servers: ["server", "switch", "router", "firewall", "access point", "network gear", "network equipment", "networking", "cisco", "meraki", "aruba", "rack", "nas", "modem", "wifi", "wi fi"],
  power: ["cable", "cord", "charger", "power strip", "ups", "ups unit", "battery backup", "rechargeable", "adapter", "wire", "power bank", "extension cord", "power supply"],
  audio: ["speaker", "stereo", "headphone", "earbud", "airpod", "camera", "webcam", "dslr", "camcorder", "gopro", "microphone", "amplifier", "receiver"],
  gaming: ["game console", "console", "controller", "vr", "vr headset", "playstation", "ps3", "ps4", "ps5", "xbox", "nintendo", "nintendo switch", "wii", "oculus", "dvd", "dvd player", "blu ray", "bluray", "gaming"],
  home: ["smart home", "smart speaker", "alexa", "echo", "google home", "nest", "thermostat", "radio", "power tool", "drill", "hard drive", "external hard drive", "external drive"],
};

/** What we don't buy, and the words people use for each. */
const refuses: Record<string, string[]> = {
  "All TVs": ["tv", "television", "flat screen", "flatscreen", "crt", "plasma", "smart tv", "tv set"],
  "Large appliances": ["fridge", "refrigerator", "freezer", "washer", "washing machine", "dryer", "stove", "oven", "dishwasher", "large appliance", "big appliance", "major appliance"],
  "Hazardous waste": ["paint", "chemical", "bulb", "light bulb", "fluorescent", "hazardous", "toxic"],
};

export const things = {
  yes: accepted.map(({ id, name, examples, note }): Thing => ({ id, name, examples, note, keys: buys[id] })),
  no: refused.map(({ name, examples }): Thing => ({ name, examples, keys: refuses[name] ?? [name] })),
};
