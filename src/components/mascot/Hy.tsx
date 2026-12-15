import type { CSSProperties } from "react";
import styles from "./mascot.module.css";

/** The colors of Hy and of the little scenes around him. */
export const tone = {
  shell: "#f5f8f6",
  shellShade: "#d4ddd7",
  outline: "#c5d0c9",
  limb: "#b4c1b9",
  screen: "#13281d",
  face: "#a6ec3a",
  green: "#2a7d50",
  greenDark: "#1f6640",
  greenSoft: "#3d9b67",
  deep: "#1d4a33",
  lime: "#8fdc2c",
  vein: "#4f9e1f",
  card: "#d9a66a",
  cardShade: "#c48f57",
  tape: "#ecca97",
  floor: "#e1ebe4",
  metal: "#c9d3cd",
  steel: "#9aa7a0",
  tyre: "#28332e",
  ink: "#13231a",
  line: "#d5ded8",
};

export type Pose = "stand" | "wave" | "carry" | "hold" | "point" | "thumb" | "lift";
export type Item = "box" | "bills" | "clipboard" | "flag";
type Side = "left" | "right";
type Arm = { d: string; hand: [number, number] };

const down: Record<Side, Arm> = {
  left: { d: "M37 90C29 96 27 106 28 116", hand: [28, 119] },
  right: { d: "M83 90C91 96 93 106 92 116", hand: [92, 119] },
};

/** Where each pose puts the arms: the line from the shoulder, and the hand. */
const arms: Record<Pose, Record<Side, Arm>> = {
  stand: down,
  wave: { left: down.left, right: { d: "M83 90C94 86 99 76 99 64", hand: [99, 60] } },
  carry: {
    left: { d: "M37 90C30 96 31 104 38 109", hand: [39, 110] },
    right: { d: "M83 90C90 96 89 104 82 109", hand: [81, 110] },
  },
  hold: {
    left: { d: "M37 90C30 95 31 101 39 104", hand: [41, 104] },
    right: { d: "M83 90C90 95 89 101 81 104", hand: [79, 104] },
  },
  point: {
    left: { d: "M37 90C27 90 18 85 12 78", hand: [10, 76] },
    right: { d: "M83 90C93 94 95 102 88 108", hand: [87, 109] },
  },
  thumb: { left: down.left, right: { d: "M83 90C95 94 99 86 98 75", hand: [98, 71] } },
  lift: { left: down.left, right: { d: "M83 90C91 80 93 68 92 57", hand: [92, 53] } },
};

/** The arm that moves, in the poses where one does. */
const moving: Partial<Record<Pose, { side: Side; className: string }>> = {
  wave: { side: "right", className: styles.wave },
  point: { side: "left", className: styles.point },
  thumb: { side: "right", className: styles.thumb },
  lift: { side: "right", className: styles.lift },
};

/** A pointing finger or a raised thumb. */
const digits: Partial<Record<Pose, { side: Side; d: string }>> = {
  point: { side: "left", d: "M6.5 73 1 69.5" },
  thumb: { side: "right", d: "M95 66.5V60" },
};

type Props = {
  pose?: Pose;
  item?: Item;
  walk?: boolean;
  /** Inside a scene: the middle of Hy's feet, the ground he stands on, and his width. */
  cx?: number;
  ground?: number;
  size?: number;
  /** On his own, what a screen reader says. Inside a scene, the scene says it. */
  label?: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * Hy, the company's character: a small recycling robot with a screen for a face
 * and a leaf on top. He is drawn 120 wide and 160 high, standing on y = 150.
 */
export function Hy({
  pose = "stand",
  item,
  walk,
  cx,
  ground,
  size = 120,
  label,
  className,
  style,
}: Props) {
  const k = size / 120;
  const place =
    cx === undefined || ground === undefined
      ? {}
      : { x: cx - size / 2, y: ground - 150 * k, width: size, height: 160 * k };
  const set = arms[pose];
  const shared = pose === "carry" || pose === "hold";

  const hand = (side: Side) => {
    const digit = digits[pose];
    const [x, y] = set[side].hand;
    return (
      <>
        {digit?.side === side && (
          <>
            <path d={digit.d} stroke={tone.outline} strokeWidth="6.4" strokeLinecap="round" />
            <path d={digit.d} stroke={tone.shell} strokeWidth="4.4" strokeLinecap="round" />
          </>
        )}
        <circle cx={x} cy={y} r="6" fill={tone.shell} stroke={tone.outline} />
      </>
    );
  };
  const line = (side: Side) => (
    <path d={set[side].d} fill="none" stroke={tone.limb} strokeWidth="7" strokeLinecap="round" />
  );

  return (
    <svg
      viewBox="0 0 120 160"
      overflow="visible"
      className={className}
      style={style}
      {...place}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <ellipse cx="60" cy="152" rx="28" ry="4" opacity="0.1" />
      <g className={walk ? styles.walking : undefined}>
        <g className={styles.legL}>
          <rect x="47" y="120" width="10" height="22" rx="5" fill={tone.limb} />
          <rect x="40" y="138" width="19" height="11" rx="5.5" fill={tone.deep} />
        </g>
        <g className={styles.legR}>
          <rect x="63" y="120" width="10" height="22" rx="5" fill={tone.limb} />
          <rect x="61" y="138" width="19" height="11" rx="5.5" fill={tone.deep} />
        </g>

        <g className={styles.upper}>
          <circle cx="25" cy="52" r="5" fill={tone.limb} />
          <circle cx="95" cy="52" r="5" fill={tone.limb} />
          <rect x="54" y="74" width="12" height="11" rx="2" fill={tone.limb} />
          <rect x="35" y="82" width="50" height="46" rx="15" fill={tone.greenDark} />
          <rect x="35" y="82" width="50" height="42" rx="15" fill={tone.green} />
          <rect x="45" y="91" width="30" height="22" rx="7" fill={tone.greenSoft} />
          <g
            fill="none"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M55.2 99.2A5.6 5.6 0 1 0 60 96.4" />
            <path d="M62.6 93.8 60 96.4 62.6 99" />
          </g>

          <path d="M60 25V15" stroke={tone.limb} strokeWidth="3" strokeLinecap="round" />
          <g className={styles.leaf}>
            <path d="M60 16C54 10 56 2 67 1C69 9 66 14 60 16Z" fill={tone.lime} />
            <path
              d="M60 16Q63 9 66 4"
              fill="none"
              stroke={tone.vein}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
          <rect x="25" y="26" width="70" height="54" rx="15" fill={tone.shellShade} />
          <rect x="25" y="24" width="70" height="52" rx="15" fill={tone.shell} />
          <rect x="32" y="31" width="56" height="38" rx="10" fill={tone.screen} />
          <g className={styles.eyes} fill={tone.face}>
            <rect x="45" y="41" width="9" height="13" rx="4.5" />
            <rect x="66" y="41" width="9" height="13" rx="4.5" />
          </g>
          <path
            d="M52 59Q60 65 68 59"
            fill="none"
            stroke={tone.face}
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {shared ? (
            <>
              {line("left")}
              {line("right")}
              {item && <Thing item={item} />}
              {hand("left")}
              {hand("right")}
            </>
          ) : (
            (["left", "right"] as const).map((side) => (
              <g
                key={side}
                className={moving[pose]?.side === side ? moving[pose].className : undefined}
              >
                {line(side)}
                {item && pose === "lift" && side === "right" && <Thing item={item} />}
                {hand(side)}
              </g>
            ))
          )}
        </g>
      </g>
    </svg>
  );
}

/** What Hy carries, drawn where his hands are. */
function Thing({ item }: { item: Item }) {
  switch (item) {
    case "box":
      return (
        <g>
          <rect x="45" y="89" width="22" height="12" rx="2" fill="#8ea3ad" />
          <rect x="47.5" y="91.5" width="17" height="9" rx="1" fill="#cfe1e9" />
          <rect x="36" y="98" width="48" height="28" rx="3" fill={tone.card} />
          <rect x="36" y="98" width="48" height="7" rx="3" fill={tone.cardShade} />
          <rect x="57" y="98" width="6" height="28" fill={tone.tape} />
        </g>
      );
    case "bills":
      return (
        <g>
          {[-18, 0, 18].map((turn) => (
            <g key={turn} transform={`rotate(${turn} 60 114)`}>
              <rect
                x="45"
                y="86"
                width="30"
                height="17"
                rx="2.5"
                fill="#a9de84"
                stroke="#5e9f3d"
                strokeWidth="1.2"
              />
              <circle cx="60" cy="94.5" r="4.4" fill="none" stroke="#5e9f3d" strokeWidth="1.2" />
            </g>
          ))}
        </g>
      );
    case "clipboard":
      return (
        <g>
          <rect x="40" y="82" width="40" height="50" rx="4" fill="#b98a55" />
          <rect x="43.5" y="88" width="33" height="40" rx="1.5" fill="#fff" />
          <rect x="52" y="79.5" width="16" height="7" rx="2.5" fill={tone.limb} />
          {[0, 1, 2].map((n) => (
            <g key={n}>
              <path
                d={`M56 ${98 + n * 9}H72`}
                stroke={tone.line}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                className={styles.check}
                style={{ "--n": n } as CSSProperties}
                d={`M47 ${97.5 + n * 9}l2.2 2.2 3.8-4.4`}
                fill="none"
                stroke={tone.green}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>
      );
    case "flag":
      return (
        <g>
          <path d="M92 66V5" stroke="#8b6a47" strokeWidth="2.5" strokeLinecap="round" />
          <g className={styles.flag}>
            <path d="M93 6H123L117 14.5 123 23H93Z" fill={tone.face} />
            <text x="106" y="17.6" className={styles.flagText}>
              FREE
            </text>
          </g>
        </g>
      );
  }
}
