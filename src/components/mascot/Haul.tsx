import type { ReactNode } from "react";
import { Hy, tone } from "./Hy";
import { Note } from "./Note";

/**
 * Hy with his arms full of old electronics, more boxes beside him, and a fan of
 * banknotes coming in from the right. It stands on the bottom edge of its card.
 */
export function Haul({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 300" className={className} aria-hidden="true">
      {[66, 44, 22, 0, -22, -44, -66].map((turn) => (
        <g
          key={turn}
          transform={`translate(512 138) rotate(${turn}) translate(-88 0) scale(1.22 1.18)`}
        >
          <Note />
        </g>
      ))}

      <ellipse cx="112" cy="300" rx="100" ry="9" fill={tone.deep} opacity="0.12" />

      <Crate x={64} y={122} w={96} h={72}>
        <g transform="rotate(-7 92 108)">
          <rect x="72" y="84" width="54" height="50" rx="4" fill="#23302a" />
          <rect x="76.5" y="88.5" width="45" height="34" rx="1.5" fill="#2d5842" />
          <path d="M76.5 88.5H121.5L76.5 120Z" fill="#fff" opacity="0.08" />
        </g>
        <g transform="rotate(9 140 108)">
          <rect x="128" y="92" width="24" height="44" rx="4" fill="#1b2621" />
          <rect x="130.5" y="97" width="19" height="32" rx="1" fill="#3d9b67" />
        </g>
      </Crate>
      <Crate x={22} y={192} w={156} h={108} label="OLD TECH" />

      <Hy pose="carry" item="box" cx={272} ground={296} size={186} />
    </svg>
  );
}

/** A cardboard box, open at the top when there is something in it. */
function Crate({
  x,
  y,
  w,
  h,
  label,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  children?: ReactNode;
}) {
  return (
    <g>
      {children}
      {children && (
        <path d={`M${x} ${y}l-13 13 4 4 9-8ZM${x + w} ${y}l13 13-4 4-9-8Z`} fill={tone.cardShade} />
      )}
      <rect x={x} y={y} width={w} height={h} rx="3" fill={tone.card} />
      <path
        d={`M${x} ${y + 3}a3 3 0 0 1 3-3h${w - 6}a3 3 0 0 1 3 3v7H${x}Z`}
        fill={tone.cardShade}
      />
      {label ? (
        <>
          <rect x={x} y={y + h * 0.34} width={w} height="27" fill={tone.lime} />
          <text
            x={x + w / 2}
            y={y + h * 0.34 + 19}
            fill={tone.deep}
            fontSize="16"
            fontWeight="600"
            letterSpacing="0.1em"
            textAnchor="middle"
          >
            {label}
          </text>
        </>
      ) : (
        <rect x={x + w / 2 - 8} y={y} width="16" height={h * 0.42} fill={tone.tape} />
      )}
    </g>
  );
}
