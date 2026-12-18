/**
 * A banknote of no country in particular, 100 by 46, drawn around its middle.
 * `turn` is how far it has been turned, so the dollar sign can stay upright.
 */
export function Note({ turn = 0 }: { turn?: number }) {
  return (
    <>
      <rect
        x="-50"
        y="-23"
        width="100"
        height="46"
        rx="5"
        fill="#cdf0b0"
        stroke="#5e9f3d"
        strokeWidth="1.5"
      />
      <rect
        x="-45"
        y="-18"
        width="90"
        height="36"
        rx="2.5"
        fill="none"
        stroke="#5e9f3d"
        opacity="0.5"
      />
      <circle r="12.5" fill="#a9de84" stroke="#5e9f3d" strokeWidth="1.4" />
      <g fill="#2c6a24" fontWeight="600" textAnchor="middle">
        <text y="6" fontSize="17" transform={`rotate(${-turn})`}>
          $
        </text>
        {/* One in each corner too, which is all that shows of a note in a fan. */}
        {[-1, 1].flatMap((x) =>
          [-1, 1].map((y) => (
            <text
              key={`${x}${y}`}
              y="4.6"
              fontSize="13"
              transform={`translate(${x * 36} ${y * 9}) rotate(${-turn})`}
            >
              $
            </text>
          )),
        )}
      </g>
    </>
  );
}
