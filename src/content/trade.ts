import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/Icon";
import tablets from "@/images/tablets.jpg";
import computers from "@/images/computers.jpg";
import ram from "@/images/ram.jpg";
import ssd from "@/images/ssd.jpg";

/**
 * What the company trades. The homepage icons, the services page and the
 * contact form are all built from this one list.
 */
export type CategoryId = "ipads" | "computers" | "ram" | "ssds";

export type Category = {
  id: CategoryId;
  name: string;
  icon: IconName;
  /** One sentence for the services page. */
  summary: string;
  /** What a buyer or seller should put in their message. */
  tellUs: string[];
  /** The same thing in one breath, shown as a hint on the contact form. */
  hint: string;
  /** Worth doing before handing the item over. Shown on the services page. */
  before: string;
  photo: StaticImageData;
  photoAlt: string;
  /** Which part of the tall photograph to keep when it is cropped. */
  focus: string;
};

export const categories: Category[] = [
  {
    id: "ipads",
    name: "iPads",
    icon: "tablet",
    summary: "iPad, iPad Air, iPad mini and iPad Pro.",
    tellUs: [
      "Model, or the model number under Settings, General, About",
      "Storage size",
      "Wi-Fi only, or Wi-Fi and cellular",
      "Condition, and anything that is cracked or not working",
    ],
    hint: "model, storage, Wi-Fi or cellular, condition",
    before:
      "Selling one? Back it up, then sign out of iCloud. Nobody else can use an iPad while Activation Lock is on.",
    photo: tablets,
    photoAlt: "Tablets fanned out on a table, the top one switched on and showing its home screen",
    focus: "50% 62%",
  },
  {
    id: "computers",
    name: "Computers",
    icon: "laptop",
    summary: "Laptops and desktops, Mac and PC.",
    tellUs: [
      "Make and model",
      "Processor, memory and storage",
      "Year, or the serial number",
      "Condition, and whether the charger comes with it",
    ],
    hint: "make and model, processor, memory, storage, condition",
    before:
      "Selling one? Back up what you need, sign out of your accounts and erase it before it leaves you.",
    photo: computers,
    photoAlt: "An open laptop seen close from the side, its screen lit and its keyboard half in shadow",
    focus: "50% 70%",
  },
  {
    id: "ram",
    name: "RAM",
    icon: "ram",
    summary: "Memory for laptops, desktops and servers.",
    tellUs: [
      "Generation: DDR3, DDR4 or DDR5",
      "Size of each stick, and how many",
      "Speed, and whether it is ECC",
      "The part number on the label, if you can read it",
    ],
    hint: "DDR3, DDR4 or DDR5, size of each stick, how many, ECC or not",
    before:
      "Not sure what you have? Email us a clear photo of the label. It answers every one of these.",
    photo: ram,
    photoAlt: "Sticks of RAM lying side by side, memory chips and gold contacts in close-up",
    focus: "50% 34%",
  },
  {
    id: "ssds",
    name: "SSDs",
    icon: "ssd",
    summary: "Solid state drives, NVMe and SATA.",
    tellUs: [
      "Capacity, and how many",
      "M.2 or 2.5-inch",
      "NVMe or SATA",
      "Make, model and drive health if you have it",
    ],
    hint: "capacity, how many, M.2 or 2.5-inch, NVMe or SATA",
    before:
      "Selling one? Copy off what you want to keep, then run a secure erase.",
    photo: ssd,
    photoAlt: "A slim M.2 solid state drive resting on a larger 2.5-inch one",
    focus: "50% 47%",
  },
];

export const categoryIds = categories.map((category) => category.id);

/** Also traded. These fill out the homepage icons after the four above. */
export const others: { name: string; icon: IconName }[] = [
  { name: "Phones", icon: "phone" },
  { name: "Graphics cards", icon: "graphics" },
  { name: "Monitors", icon: "monitor" },
  { name: "More", icon: "more" },
];
