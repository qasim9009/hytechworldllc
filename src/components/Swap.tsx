import type { ReactNode } from "react";
import { Note } from "./mascot/Note";
import styles from "./Swap.module.css";

/** Every part of a hand is left open where it runs on into the next, so no line shows there. */
const skin = {
  fill: "#f0b88f",
  stroke: "#c27f55",
  strokeWidth: 1.6,
  strokeLinecap: "round",
} as const;
const nail = "#fbe2d0";

/** An old phone goes out on the left, and cash comes in on the right. */
export function Swap() {
  return (
    <ul className={styles.swap}>
      <li>
        <Reach>
          <PhoneInHand />
        </Reach>
        <p>
          <strong>Me:</strong> This phone has been in a drawer for years.
        </p>
      </li>
      <li>
        <Reach from="right">
          <CashInHand />
        </Reach>
        <p>
          <strong>Also me:</strong> Just got paid for it. <span>Didn’t even leave the house.</span>
        </p>
      </li>
    </ul>
  );
}

/** A sleeve that reaches in from the side of the picture, with a hand in it. */
function Reach({ from = "left", children }: { from?: "left" | "right"; children: ReactNode }) {
  const right = from === "right";
  return (
    <svg viewBox="0 -7 200 176" className={styles.art} aria-hidden="true">
      {/* Both hands are drawn coming in from the left. The right one is in a mirror. */}
      <g transform={right ? "matrix(-1 0 0 1 200 0)" : undefined}>
        <g className={styles.reach}>
          {children}
          <path d="M20 131.3-40 149" stroke="#f5f8f6" strokeWidth="48" />
          <rect
            x="-7"
            y="-26.5"
            width="14"
            height="53"
            rx="2.5"
            fill="#dbe4de"
            transform="translate(24 130) rotate(-16.4)"
          />
        </g>
      </g>
      {right && (
        <g fill="#a8ec2d">
          {[
            [13, 15, 1],
            [183, 18, 0.85],
            [22, 122, 0.7],
          ].map(([x, y, size]) => (
            <path
              key={x}
              className={styles.spark}
              transform={`translate(${x} ${y}) scale(${size})`}
              d="M0-9C1-2 2-1 9 0 2 1 1 2 0 9-1 2-2 1-9 0-2-1-1-2 0-9Z"
            />
          ))}
        </g>
      )}
    </svg>
  );
}

/** The thumb lies along one edge of the phone, and the fingers come round the other. */
function PhoneInHand() {
  return (
    <>
      <path
        {...skin}
        d="M14 114 80 96 140 107C139 124 128 140 110 147.5 94 153.5 78 151 66 147.5 56 144.5 46 143.5 36 146 28 148 20 150.3 14 152"
      />
      <g transform="translate(110.8 70.9) rotate(14)">
        <OldPhone />
        {[
          [-18, 14, 14.5],
          [-2.5, 11, 14.5],
          [13, 13, 14.5],
          [27.5, 18, 13],
        ].map(([y, tip, width]) => (
          <g key={y} transform={`rotate(-8 30 ${y})`}>
            <rect
              {...skin}
              x={tip}
              y={y - width / 2}
              width={38 - tip}
              height={width}
              rx={width / 2}
            />
            <rect x={tip + 2.4} y={y - 3.9} width="8.6" height="7.8" rx="3.4" fill={nail} />
          </g>
        ))}
      </g>
      <path
        {...skin}
        d="M14 114C32 109 45 104 52.5 92 57 84 61 77 67 70 72 64 76 58 81 52.5 86.5 46.5 94 46 98 50.5 101.5 55 100 60.5 96 65.5 91 72 87 78 85 85 82.5 95 83.5 104 82 112 80.5 119 77 125 72 130"
      />
      <rect
        x="-5"
        y="-4.3"
        width="11.5"
        height="8.6"
        rx="4"
        fill={nail}
        transform="translate(90 56.5) rotate(-48)"
      />
    </>
  );
}

/** Held like a hand of cards: the thumb in front, the fingers behind. */
function CashInHand() {
  return (
    <>
      <path
        {...skin}
        d="M14 114 70 100 98 112V150L84.3 155C68 154.5 56 143 44 144.5 34 146 24 149 14 152"
      />
      {[
        "M82.7 113.1C93.9 111.4 105.2 110.7 116.4 108.6C128.4 106.2 140.4 104.2 152.3 101.4A7.3 7.3 0 0 1 155.7 115.6C143.6 118.5 131.9 123.1 119.6 125.4C108.3 127.6 96.8 129.2 85.3 130.9",
        "M83.2 126.5C93 125.6 103 125.3 112.9 123.9C123.2 122.4 133.5 121.4 143.8 119.6A7 7 0 0 1 146.2 133.4C135.8 135.2 125.6 138.7 115.1 140.1C105.1 141.5 95 142.4 84.8 143.5",
        "M83.7 139C91.5 138.7 99.4 139.3 107.3 138.5C114.5 137.8 121.8 137.4 129 136.3A6.3 6.3 0 0 1 131 148.7C123.5 149.9 116.3 152.7 108.7 153.5C100.6 154.3 92.5 154.7 84.3 155",
      ].map((finger) => (
        <path key={finger} {...skin} d={finger} />
      ))}
      {/* Just so far apart that each dollar sign is either seen or covered, never cut in half. */}
      {[-30, -11.6, 6.8, 25.2, 43.6, 62].map((turn) => (
        // Out of the mirror again, so that the signs read the right way round.
        <g
          key={turn}
          transform={`translate(92 112) scale(-1 1) rotate(${-turn}) translate(0 -48) rotate(90)`}
        >
          <Note turn={90 - turn} />
        </g>
      ))}
      <path
        {...skin}
        d="M14 114C36 108 50 104 60 96 67 90 73 85 80 79.5 87 74 94 69 101 65.5 107.5 62.5 114.5 64.5 116 70 117.5 75.5 113.5 79.5 108 83 101 87.5 95 92 91 98 87 104 87.5 112 86.5 120 85.6 127 82 133 76.5 137.5"
      />
      <rect
        x="-5.5"
        y="-4.4"
        width="12"
        height="8.8"
        rx="4"
        fill={nail}
        transform="translate(106.5 72) rotate(-30)"
      />
    </>
  );
}

/** Thick edges, a round button, a crack, and a battery that has had enough. */
function OldPhone() {
  return (
    <g>
      <rect x="-22" y="-56" width="58" height="114" rx="9" fill="#13231a" opacity="0.14" />
      <rect x="-29" y="-62" width="58" height="114" rx="9" fill="#1b2621" />
      <rect x="-8" y="-55.5" width="16" height="2.5" rx="1.25" fill="#56675e" />
      <circle cy="44" r="4.5" fill="none" stroke="#56675e" strokeWidth="1.5" />
      <rect x="-25" y="-49" width="50" height="86" rx="2" fill="#2d5842" />
      <path d="M-25-49H25L-25 20Z" fill="#fff" opacity="0.08" />
      <rect
        x="-19"
        y="-38"
        width="21"
        height="11.5"
        rx="3"
        fill="none"
        stroke="#f5f8f6"
        strokeWidth="1.8"
      />
      <rect x="3.4" y="-34.7" width="2.4" height="5" rx="1" fill="#f5f8f6" />
      <rect x="-16.6" y="-35.6" width="4" height="6.7" rx="1" fill="#ff6b57" />
      <path
        d="M25-35 16-31 10-35M16-31 17-40 12-49M16-31 19-18 12-8M19-18 25-13"
        fill="none"
        stroke="#fff"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </g>
  );
}
