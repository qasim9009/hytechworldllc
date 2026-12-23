import type { ReactNode } from "react";

/* One hand-drawn set: 24 by 24, one line weight, round ends. */
const shapes = {
  home: (
    <path d="M4 10.7 12 4l8 6.7v7.8a1.5 1.5 0 0 1-1.5 1.5h-4v-5.4h-5V20h-4A1.5 1.5 0 0 1 4 18.5z" />
  ),
  /* Three arrows chasing each other, drawn once and turned twice. */
  recycle: [0, 120, 240].map((turn) => (
    <path
      key={turn}
      transform={`rotate(${turn} 12 13.2)`}
      d="m7.5 10.4 3.2-5.5a1.5 1.5 0 0 1 2.6 0l2.5 4.3M13 8.1l2.8 1.1.5-2.9"
    />
  )),
  truck: (
    <>
      <path d="M6 17.3H4.4A1.4 1.4 0 0 1 3 15.9V7.2a1.4 1.4 0 0 1 1.4-1.4h8.2A1.4 1.4 0 0 1 14 7.2v10.1h-4M14 9.4h3.1a1.4 1.4 0 0 1 1.2.6l2.4 3.6c.2.2.3.5.3.8v1.5a1.4 1.4 0 0 1-1.4 1.4M14 17.3h1.5" />
      <circle cx="8" cy="17.4" r="1.9" />
      <circle cx="17.5" cy="17.4" r="1.9" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.4" width="14" height="10" rx="2.4" />
      <path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6M12 14.4v2.1" />
    </>
  ),
  money: (
    <>
      <rect x="3" y="6.2" width="18" height="11.6" rx="2.2" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6.5 12h.01M17.5 12h.01" />
    </>
  ),
  list: <path d="M9.2 6.5H20M9.2 12H20M9.2 17.5H20M4.6 6.5h.01M4.6 12h.01M4.6 17.5h.01" />,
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

  laptop: (
    <path d="M5 15.4V7a1.8 1.8 0 0 1 1.8-1.8h10.4A1.8 1.8 0 0 1 19 7v8.4M2.8 15.4h18.4v1.3a2 2 0 0 1-2 2H4.8a2 2 0 0 1-2-2z" />
  ),
  tablet: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2.4" />
      <path d="M10.6 18h2.8" />
    </>
  ),
  server: (
    <>
      <rect x="3.5" y="4" width="17" height="7" rx="1.9" />
      <rect x="3.5" y="13" width="17" height="7" rx="1.9" />
      <path d="M7 7.5h.01M7 16.5h.01M11.2 7.5H17M11.2 16.5H17" />
    </>
  ),
  printer: (
    <>
      <path d="M7 9V5.2A1.2 1.2 0 0 1 8.2 4h7.6A1.2 1.2 0 0 1 17 5.2V9M7 17H5.3A2.3 2.3 0 0 1 3 14.7v-3.4A2.3 2.3 0 0 1 5.3 9h13.4a2.3 2.3 0 0 1 2.3 2.3v3.4a2.3 2.3 0 0 1-2.3 2.3H17" />
      <rect x="7" y="13.8" width="10" height="6.4" rx="1.2" />
    </>
  ),

  office: (
    <path d="M5 20V5.6A1.6 1.6 0 0 1 6.6 4h6.8A1.6 1.6 0 0 1 15 5.6V20M15 10.2h2.4a1.6 1.6 0 0 1 1.6 1.6V20M3.2 20h17.6M8.4 8h.01M11.6 8h.01M8.4 11.7h.01M11.6 11.7h.01M8.4 15.4h.01M11.6 15.4h.01" />
  ),
  school: (
    <path d="M12 5 2.8 9.5 12 14l9.2-4.5zM6.6 11.5v4.3c0 1.5 2.4 2.7 5.4 2.7s5.4-1.2 5.4-2.7v-4.3M21.2 9.5v5.2" />
  ),
  shield: (
    <path d="M12 3.4 5 6.1v5.4c0 4.3 2.9 7.7 7 9.1 4.1-1.4 7-4.8 7-9.1V6.1zM9 12.1l2.2 2.2 4-4.2" />
  ),
  clinic: <path d="M9.6 4h4.8v5.6H20v4.8h-5.6V20H9.6v-5.6H4V9.6h5.6z" />,
  columns: (
    <path d="m4 9.3 8-4.9 8 4.9zM6.4 9.3v7.4M10.1 9.3v7.4M13.9 9.3v7.4M17.6 9.3v7.4M4 20h16M5 16.7h14" />
  ),

  tube: (
    <>
      <rect x="3.5" y="7.6" width="17" height="12.2" rx="2.6" />
      <path d="m8 3.6 4 4 4-4M17.4 11.6h.01M17.4 14.6h.01" />
    </>
  ),
  fridge: (
    <>
      <rect x="6.4" y="3" width="11.2" height="18" rx="2.2" />
      <path d="M6.4 10h11.2M9.4 6v1.8M9.4 12.8v3" />
    </>
  ),
  memory: (
    <>
      <rect x="2.5" y="7" width="19" height="9.5" rx="1.5" />
      <path d="M6 10.2h3v3.1H6zM10.5 10.2h3v3.1h-3zM15 10.2h3v3.1h-3zM5.5 16.5v2M8.5 16.5v2M11 16.5v2M13 16.5v2M15.5 16.5v2M18.5 16.5v2" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3.5v4M15 3.5v4M6.5 7.5h11v2.8a5.5 5.5 0 0 1-11 0z" />
      <path d="M12 15.8v1.7a3 3 0 0 0 3 3h3.5" />
    </>
  ),
  camera: (
    <>
      <path d="M4.6 7.8h2.6l1.5-2.3h6.6l1.5 2.3h2.6a1.6 1.6 0 0 1 1.6 1.6v8.5a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 17.9V9.4a1.6 1.6 0 0 1 1.6-1.6z" />
      <circle cx="12" cy="13.3" r="3.3" />
    </>
  ),
  gamepad: (
    <>
      <path d="M8 7.5h8a4.6 4.6 0 0 1 4.5 3.7l.9 4.5a2.5 2.5 0 0 1-4.3 2.2L15.3 16H8.7l-1.8 1.9a2.5 2.5 0 0 1-4.3-2.2l.9-4.5A4.6 4.6 0 0 1 8 7.5z" />
      <path d="M8 10.3v3.4M6.3 12h3.4M15.6 11h.01M17.6 13h.01" />
    </>
  ),
  hazard: (
    <path d="M10.6 4.8a1.6 1.6 0 0 1 2.8 0l7.2 12.6a1.6 1.6 0 0 1-1.4 2.4H4.8a1.6 1.6 0 0 1-1.4-2.4zM12 9.6v4M12 16.6h.01" />
  ),
  key: (
    <>
      <circle cx="8.2" cy="15.8" r="4.2" />
      <path d="m11.2 12.8 8.3-8.3M16 8l2.8 2.8M13.2 10.8l1.8 1.8" />
    </>
  ),
  more: <path strokeWidth="2.2" d="M6 12h.01M12 12h.01M18 12h.01" />,

  bell: (
    <path d="M6 16.4h12c-1.3-1.3-1.8-2.9-1.8-5v-1.2a4.2 4.2 0 0 0-8.4 0v1.2c0 2.1-.5 3.7-1.8 5zM10.2 19.2a1.9 1.9 0 0 0 3.6 0M12 6V4.4" />
  ),
  settings: (
    <>
      <path d="M4 8h8.2M16.8 8H20M4 16h3.2M11.8 16H20" />
      <circle cx="14.5" cy="8" r="2.3" />
      <circle cx="9.5" cy="16" r="2.3" />
    </>
  ),
  /* As on an iPhone, so people recognise the one they have to tap. */
  share: (
    <path d="M12 14.6V3.6M8.4 7 12 3.4 15.6 7M8.4 10H7a1.8 1.8 0 0 0-1.8 1.8v6.6A1.8 1.8 0 0 0 7 20.2h10a1.8 1.8 0 0 0 1.8-1.8v-6.6A1.8 1.8 0 0 0 17 10h-1.4" />
  ),
  add: (
    <>
      <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="3.8" />
      <path d="M12 8.4v7.2M8.4 12h7.2" />
    </>
  ),

  plus: <path d="M12 5.5v13M5.5 12h13" />,
  close: <path d="m6.5 6.5 11 11M17.5 6.5l-11 11" />,
  back: <path d="m14.7 6-6 6 6 6" />,
  down: <path d="m6 9.3 6 6 6-6" />,
  arrow: <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />,
  check: <path d="m5 12.6 4.6 4.6L19 7.2" />,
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
