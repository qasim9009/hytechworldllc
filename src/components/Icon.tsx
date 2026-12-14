import type { ReactNode } from "react";

/* One hand-drawn set: 24 by 24, one line weight, round ends. */
const shapes = {
  mark: <path strokeWidth="2.2" d="M7.5 5.5v13M16.5 5.5v13M7.5 12h9" />,

  home: (
    <path d="M4 10.7 12 4l8 6.7v7.8a1.5 1.5 0 0 1-1.5 1.5h-4v-5.4h-5V20h-4A1.5 1.5 0 0 1 4 18.5z" />
  ),
  swap: <path d="M7.5 19.5V5M4 8.5 7.5 5 11 8.5M16.5 4.5V19M13 15.5l3.5 3.5 3.5-3.5" />,
  shop: (
    <path d="M5 11.3v7.2A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-7.2M5.6 4h12.8L21 8.8a2.7 2.7 0 0 1-4.5 1.7 3.2 3.2 0 0 1-4.5 0 3.2 3.2 0 0 1-4.5 0A2.7 2.7 0 0 1 3 8.8zM10 20v-4.6h4V20" />
  ),
  quote: (
    <path d="M6 4.8h12a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 18 16.8h-5.4L8 20.3v-3.5H6a2.5 2.5 0 0 1-2.5-2.5v-7A2.5 2.5 0 0 1 6 4.8zM8 9.3h8M8 12.5h5" />
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4.6 7.5 7.4 5.6 7.4-5.6" />
    </>
  ),
  call: (
    <path d="m7.2 4.2 2.4 4.7L8 10.6c1 2.3 3 4.3 5.4 5.4l1.7-1.6 4.7 2.4c.2 1.8-1.2 3.4-3 3.4C10.2 20.2 4 13.8 3.8 7.2c0-1.7 1.6-3.1 3.4-3z" />
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-10.8a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
      <circle cx="12" cy="10.2" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.4V12l3 2" />
    </>
  ),

  tablet: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2.4" />
      <path d="M10.4 18.1h3.2" />
    </>
  ),
  laptop: (
    <path d="M5 15.4V7a1.8 1.8 0 0 1 1.8-1.8h10.4A1.8 1.8 0 0 1 19 7v8.4M2.8 15.4h18.4v1.3a2 2 0 0 1-2 2H4.8a2 2 0 0 1-2-2z" />
  ),
  ram: (
    <path d="M4 6.6h16a1.2 1.2 0 0 1 1.2 1.2V16h-7.4v-1.3h-1.6V16H2.8V7.8A1.2 1.2 0 0 1 4 6.6zM6.6 9.4v3.4M10.2 9.4v3.4M13.8 9.4v3.4M17.4 9.4v3.4M5.4 16v2.2M8.8 16v2.2M15.2 16v2.2M18.6 16v2.2" />
  ),
  ssd: (
    <>
      <rect x="7.8" y="2.8" width="8.4" height="18.4" rx="1.3" />
      <path d="M10.5 2.9a1.5 1.5 0 0 0 3 0M10.3 18.7v2.4M12 18.7v2.4M13.7 18.7v2.4" />
      <rect x="10.2" y="7.2" width="3.6" height="3.6" rx=".4" />
      <path d="M10.2 13.6h3.6M10.2 15.8h3.6" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.8" width="10" height="18.4" rx="2.4" />
      <path d="M10.8 5.6h2.4" />
    </>
  ),
  graphics: (
    <>
      <path d="M2.8 5v14M2.8 7.2h16.9a1.5 1.5 0 0 1 1.5 1.5v6.4a1.5 1.5 0 0 1-1.5 1.5H2.8M7.6 16.6v2h6.6v-2" />
      <circle cx="8.6" cy="11.9" r="2.4" />
      <circle cx="15.6" cy="11.9" r="2.4" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4.2" width="18" height="12" rx="1.9" />
      <path d="M12 16.2v3.6M8.2 19.8h7.6" />
    </>
  ),
  more: <path strokeWidth="2.2" d="M6 12h.01M12 12h.01M18 12h.01" />,

  check: <path d="m5 12.6 4.6 4.6L19 7.2" />,
  arrow: <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof shapes;

/** Always decorative: the words next to an icon carry the meaning. */
export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}
