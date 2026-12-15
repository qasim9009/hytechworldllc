import { useId, type CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { Hy, tone } from "./Hy";
import styles from "./mascot.module.css";

export type SceneId =
  "dropoff" | "pickup" | "bins" | "event" | "wipe" | "shred" | "cash" | "papers";

/** What each scene shows, for screen readers. */
const labels: Record<SceneId, string> = {
  dropoff: "Hy, our robot, carries a box of old electronics from a car to our door.",
  pickup: "Hy gives a thumbs-up while boxes roll up a ramp into our truck.",
  bins: "Old phones and laptops drop into a collection bin while Hy points at it.",
  event: "Hy waves a flag at a recycling day tent while boxes pile up on the table.",
  wipe: "A laptop wipes its drive and shows a tick, while Hy points at it.",
  shred: "Hy drops a hard drive into a shredder, and shreds fall out below.",
  cash: "Hy holds banknotes beside a stack of old laptops, with more notes floating up.",
  papers: "Hy ticks off a checklist beside a certificate with a green seal.",
};

const n = (value: number) => ({ "--n": value }) as CSSProperties;

/** One little animated story per service, 360 by 240. */
export function Scene({
  id,
  className,
  decorative,
}: {
  id: SceneId;
  className?: string;
  /** Beside words that already say the same thing. */
  decorative?: boolean;
}) {
  const Drawing = drawings[id];
  return (
    <svg
      viewBox="0 0 360 240"
      className={`${styles.scene} ${className ?? ""}`}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": labels[id] })}
    >
      <rect y="206" width="360" height="34" fill={tone.floor} />
      <Drawing />
    </svg>
  );
}

function Wheel({ cx, cy, r = 14 }: { cx: number; cy: number; r?: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill={tone.tyre} />
      <circle cx={cx} cy={cy} r={r * 0.4} fill={tone.metal} />
    </>
  );
}

function Box({ x, y, w = 22, h = 18 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={tone.card} />
      <rect x={x} y={y} width={w} height={h * 0.26} rx="2" fill={tone.cardShade} />
      <rect x={x + w / 2 - 2} y={y} width="4" height={h} fill={tone.tape} />
    </>
  );
}

function Dropoff() {
  return (
    <>
      <rect x="262" y="36" width="98" height="170" fill="#dce8df" />
      <rect x="270" y="60" width="84" height="22" rx="11" fill={tone.deep} />
      <text x="312" y="75" className={styles.sign}>
        DROP-OFF
      </text>
      <rect x="284" y="96" width="56" height="110" rx="4" fill={tone.green} />
      <rect x="294" y="108" width="36" height="26" rx="3" fill="#bfe0c9" />
      <circle cx="330" cy="158" r="3" fill={tone.shell} />
      <circle cx="274" cy="150" r="4" fill={tone.face} stroke={tone.deep} strokeWidth="1.5" />

      <path d="M139 127 176 104 181 110 146 133Z" fill="#93a8b3" />
      <path
        d="M14 192V172C14 164 19 159 27 157L54 152 74 130C78 126 83 124 89 124H128C135 124 140 127 143 133L152 151C158 153 162 158 162 165V192Z"
        fill="#a9bcc6"
      />
      <path
        d="M62 151 78 132H104V151ZM110 132H127C131 132 134 134 136 138L142 151H110Z"
        fill="#e3eef3"
      />
      <Box x={132} y={139} w={22} h={16} />
      <rect x="10" y="186" width="156" height="8" rx="4" fill="#8299a5" />
      <rect x="14" y="166" width="8" height="6" rx="2" fill="#f6e7a1" />
      <rect x="155" y="160" width="7" height="10" rx="2" fill="#e88a7d" />
      <Wheel cx={46} cy={196} />
      <Wheel cx={128} cy={196} />

      <g className={styles.across}>
        <Hy pose="carry" item="box" walk cx={198} ground={210} size={92} />
      </g>
    </>
  );
}

function Pickup() {
  return (
    <>
      <rect
        x="150"
        y="60"
        width="150"
        height="118"
        rx="6"
        fill={tone.shell}
        stroke={tone.line}
        strokeWidth="2"
      />
      <rect x="151" y="66" width="9" height="108" fill="#cdd8d1" />
      <g style={{ "--letters": tone.ink } as CSSProperties}>
        <Logo name="truck" x={190} y={90} width={84} height={52} />
      </g>
      <path d="M300 92H330C338 92 344 98 347 106L354 126V178H300Z" fill={tone.green} />
      <path d="M308 100H328C333 100 336 104 338 109L342 124H308Z" fill="#cfe6d6" />
      <rect x="146" y="176" width="210" height="10" rx="4" fill="#55665b" />
      <Wheel cx={188} cy={190} r={15} />
      <Wheel cx={318} cy={190} r={15} />
      <path d="M104 206 152 174 158 178 112 206Z" fill={tone.steel} />
      {[0, 1, 2].map((i) => (
        <g key={i} className={styles.ramp} style={n(i)}>
          <Box x={102} y={184} />
        </g>
      ))}
      <Hy pose="thumb" cx={58} ground={210} size={96} />
    </>
  );
}

function Bins() {
  const id = useId();
  return (
    <>
      <path d="M24 206 20 180H52L48 206Z" fill={tone.metal} />
      <path
        d="M36 180C31 164 23 156 13 151 26 150 34 159 36 170 37 155 43 144 54 138 50 152 43 164 38 180Z"
        fill={tone.greenSoft}
      />

      <rect x="134" y="86" width="82" height="120" rx="12" fill={tone.green} />
      <rect x="141" y="96" width="6" height="100" rx="3" fill="#fff" opacity="0.14" />
      <rect x="128" y="74" width="94" height="16" rx="8" fill={tone.deep} />
      <rect x="150" y="79" width="50" height="6" rx="3" fill="#0d2418" />
      <rect x="150" y="98" width="50" height="20" rx="4" fill={tone.shell} />
      <text x="175" y="111.5" className={styles.label}>
        E-WASTE
      </text>
      <clipPath id={`${id}window`}>
        <rect x="148" y="128" width="54" height="64" rx="6" />
      </clipPath>
      <rect x="148" y="128" width="54" height="64" rx="6" fill="#0d2418" />
      <g clipPath={`url(#${id}window)`}>
        <g className={styles.fill}>
          <rect x="150" y="182" width="28" height="7" rx="2" fill={tone.metal} />
          <rect
            x="173"
            y="175"
            width="26"
            height="7"
            rx="2"
            fill="#8ea3ad"
            transform="rotate(-8 186 178)"
          />
          <rect
            x="154"
            y="163"
            width="9"
            height="15"
            rx="2"
            fill="#4a5a52"
            transform="rotate(-14 158 170)"
          />
          <rect
            x="184"
            y="158"
            width="9"
            height="15"
            rx="2"
            fill="#33413a"
            transform="rotate(10 188 165)"
          />
          <path
            d="M163 160c5-7 11 5 17-2"
            fill="none"
            stroke="#e88a7d"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect
            x="166"
            y="146"
            width="22"
            height="7"
            rx="2"
            fill={tone.metal}
            transform="rotate(6 177 150)"
          />
        </g>
      </g>

      <g className={styles.drop} style={n(0)}>
        <rect x="170" y="8" width="10" height="17" rx="2" fill="#33413a" />
        <rect x="171.5" y="10" width="7" height="12" rx="1" fill="#86b6c9" />
      </g>
      <g className={styles.drop} style={n(1)}>
        <rect x="163" y="12" width="24" height="15" rx="2" fill="#8ea3ad" />
        <rect x="165.5" y="14.5" width="19" height="10" rx="1" fill="#cfe1e9" />
      </g>
      <g className={styles.drop} style={n(2)}>
        <path
          d="M166 18c4-8 12-8 14 0s-10 8-6 0 12-8 14 0"
          fill="none"
          stroke="#e88a7d"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      <Hy pose="point" cx={288} ground={210} size={96} />
    </>
  );
}

function Event() {
  return (
    <>
      <rect y="206" width="360" height="34" fill="#d9e3dc" />
      {[52, 142, 232, 322].map((x) => (
        <rect key={x} x={x} y="214" width="3" height="20" rx="1.5" fill="#fff" opacity="0.85" />
      ))}
      <path d="M40 104V206M196 104V206" stroke={tone.steel} strokeWidth="3" />
      <path d="M28 98 118 58 208 98Z" fill={tone.green} />
      <path d="M118 58 58 98H88ZM118 58 148 98H178Z" fill={tone.greenSoft} />
      <rect x="28" y="96" width="180" height="15" fill={tone.shell} />
      <path
        d="M28 111a7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0 7.5 7.5 0 0 0 15 0Z"
        fill={tone.shell}
      />
      <text x="118" y="107" className={styles.label}>
        RECYCLING DAY
      </text>

      <rect x="56" y="166" width="124" height="7" rx="2" fill={tone.metal} />
      <path d="M64 173V206M172 173V206" stroke={tone.steel} strokeWidth="3" />
      <g className={styles.pop} style={n(0)}>
        <Box x={64} y={144} w={28} h={22} />
      </g>
      <g className={styles.pop} style={n(1)}>
        <rect x="100" y="134" width="36" height="25" rx="3" fill="#3d4a44" />
        <rect x="103" y="137" width="30" height="19" rx="1" fill="#86b6c9" />
        <rect x="114" y="159" width="8" height="7" fill="#3d4a44" />
      </g>
      <g className={styles.pop} style={n(2)}>
        <rect x="142" y="158" width="30" height="8" rx="2" fill="#8ea3ad" />
        <rect x="145" y="152" width="24" height="6" rx="2" fill={tone.metal} />
      </g>

      <path d="M222 206 232 158H262L272 206" fill="none" stroke={tone.steel} strokeWidth="3" />
      <rect
        x="226"
        y="154"
        width="42"
        height="36"
        rx="4"
        fill={tone.shell}
        stroke={tone.line}
        strokeWidth="1.5"
      />
      <rect x="226" y="154" width="42" height="11" rx="4" fill={tone.green} />
      <text x="247" y="184" className={styles.big}>
        SAT
      </text>

      <Hy pose="lift" item="flag" cx={306} ground={210} size={92} />
    </>
  );
}

function Wipe() {
  return (
    <>
      <rect x="26" y="166" width="212" height="9" rx="4" fill={tone.metal} />
      <path d="M44 175V204M220 175V204" stroke={tone.steel} strokeWidth="6" strokeLinecap="round" />
      <rect x="68" y="86" width="124" height="78" rx="7" fill="#23302a" />
      <rect x="75" y="93" width="110" height="64" rx="3" fill={tone.screen} />
      <path d="M54 164H206L198 171H62Z" fill={tone.limb} />
      <g className={styles.wiping}>
        <text x="130" y="116" className={styles.screen}>
          WIPING
        </text>
        <rect x="95" y="126" width="70" height="9" rx="4.5" fill="#25432f" />
        <rect
          className={styles.bar}
          x="95"
          y="126"
          width="70"
          height="9"
          rx="4.5"
          fill={tone.face}
        />
      </g>
      <g className={styles.done}>
        <circle cx="130" cy="118" r="13" fill={tone.face} />
        <path
          d="M123.5 118.5 128 123 136.5 113.5"
          fill="none"
          stroke={tone.screen}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="130" y="148" className={styles.screen}>
          WIPED
        </text>
      </g>
      <rect x="204" y="140" width="22" height="26" rx="3" fill={tone.metal} stroke={tone.steel} />
      <circle cx="215" cy="151" r="6" fill="none" stroke={tone.steel} strokeWidth="1.5" />
      <Hy pose="point" cx={298} ground={210} size={96} />
    </>
  );
}

function Shred() {
  const id = useId();
  return (
    <>
      <rect x="166" y="184" width="80" height="22" rx="3" fill={tone.steel} />
      <rect x="162" y="181" width="88" height="6" rx="3" fill={tone.limb} />

      <g className={styles.drive}>
        <rect
          x="101"
          y="94"
          width="22"
          height="28"
          rx="3"
          fill={tone.metal}
          stroke="#8d9a93"
          strokeWidth="1.2"
        />
        <circle cx="112" cy="105" r="6" fill="none" stroke="#8d9a93" strokeWidth="1.4" />
        <circle cx="112" cy="105" r="1.5" fill="#8d9a93" />
        <rect x="105" y="116" width="14" height="3" rx="1" fill="#8d9a93" />
      </g>

      <g className={styles.shake}>
        <path d="M158 112 170 88H242L254 112Z" fill={tone.green} />
        <rect x="180" y="85" width="52" height="6" rx="3" fill="#0b1f14" />
        <rect x="150" y="110" width="112" height="72" rx="10" fill={tone.deep} />
        <clipPath id={`${id}teeth`}>
          <rect x="168" y="124" width="76" height="18" rx="5" />
        </clipPath>
        <rect x="168" y="124" width="76" height="18" rx="5" fill="#0b1f14" />
        <g clipPath={`url(#${id}teeth)`}>
          <path
            className={styles.teeth}
            d={`M158 137${"l5-6 5 6".repeat(12)}`}
            fill="none"
            stroke={tone.limb}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
        <circle cx="176" cy="164" r="4" fill={tone.face} />
        <circle cx="190" cy="164" r="4" fill="#e88a7d" />
        <text x="230" y="167" className={styles.machine}>
          SHRED
        </text>
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          className={styles.shred}
          style={n(i)}
          x={178 + i * 13}
          y="178"
          width="3"
          height="8"
          rx="1"
          fill={i % 2 ? "#55665b" : tone.metal}
        />
      ))}
      <Hy pose="lift" cx={84} ground={210} size={104} />
    </>
  );
}

function Cash() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={30 + i * 3}
            y={188 - i * 10}
            width={76 - i * 6}
            height="9"
            rx="3"
            fill={i === 1 ? "#8ea3ad" : tone.metal}
          />
          <rect
            x={30 + i * 3}
            y={194 - i * 10}
            width={76 - i * 6}
            height="3"
            rx="1.5"
            fill={tone.steel}
          />
        </g>
      ))}
      <g className={styles.tag}>
        <path d="M84 168 96 152" stroke={tone.steel} strokeWidth="1.2" />
        <path d="M92 150H112L118 158 112 166H92Z" fill={tone.face} />
        <circle cx="96" cy="158" r="2" fill={tone.shell} />
        <text x="106" y="162" className={styles.tagText}>
          $
        </text>
      </g>

      {[
        { dx: "-26px", turn: "-24deg" },
        { dx: "4px", turn: "14deg" },
        { dx: "30px", turn: "28deg" },
      ].map(({ dx, turn }, i) => (
        <g
          key={i}
          className={styles.float}
          style={{ ...n(i), "--dx": dx, "--turn": turn } as CSSProperties}
        >
          <rect
            x="178"
            y="150"
            width="28"
            height="15"
            rx="2.5"
            fill="#a9de84"
            stroke="#5e9f3d"
            strokeWidth="1.2"
          />
          <circle cx="192" cy="157.5" r="4" fill="none" stroke="#5e9f3d" strokeWidth="1.2" />
        </g>
      ))}
      <Hy pose="hold" item="bills" cx={192} ground={210} size={100} />

      <g className={styles.coin}>
        <circle cx="304" cy="148" r="17" fill="#f2c94c" stroke="#d6a733" strokeWidth="2" />
        <text x="304" y="154" className={styles.coinText}>
          $
        </text>
      </g>
    </>
  );
}

function Papers() {
  return (
    <>
      <rect
        x="208"
        y="56"
        width="126"
        height="100"
        rx="6"
        fill={tone.shell}
        stroke={tone.line}
        strokeWidth="2"
      />
      <rect
        x="215"
        y="63"
        width="112"
        height="86"
        rx="3"
        fill="none"
        stroke="#cfe2d4"
        strokeWidth="1.5"
      />
      <text x="271" y="84" className={styles.cert}>
        CERTIFICATE
      </text>
      <rect x="231" y="95" width="80" height="3.5" rx="1.75" fill="#dfe8e2" />
      <rect x="231" y="104" width="64" height="3.5" rx="1.75" fill="#dfe8e2" />
      <rect x="231" y="113" width="72" height="3.5" rx="1.75" fill="#dfe8e2" />
      <g className={styles.seal}>
        <path
          d="M293 141 287 160 295 156 299 163 301 143ZM307 141 313 160 305 156 301 163 299 143Z"
          fill={tone.green}
        />
        <circle cx="300" cy="136" r="13" fill={tone.face} />
        <circle cx="300" cy="136" r="8.5" fill="none" stroke={tone.green} strokeWidth="1.6" />
        <path
          d="M296 136.5 299 139.5 304.5 133"
          fill="none"
          stroke={tone.green}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Box x={250} y={176} w={36} h={30} />
      <Box x={290} y={184} w={28} h={22} />
      <Hy pose="hold" item="clipboard" cx={112} ground={210} size={106} />
    </>
  );
}

const drawings: Record<SceneId, () => React.JSX.Element> = {
  dropoff: Dropoff,
  pickup: Pickup,
  bins: Bins,
  event: Event,
  wipe: Wipe,
  shred: Shred,
  cash: Cash,
  papers: Papers,
};
