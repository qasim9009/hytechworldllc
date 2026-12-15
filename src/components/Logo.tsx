import { useId, type ComponentProps } from "react";

/** The two arrows, as the four ribbons they fold into and the greens of each. */
const ribbons = [
  {
    d: "M293 228L406 56L416 44C449 8 487 45 506 75L501 80C492 85 490 89 484 96L410 207L358 222C344 228 329 227 314 228Z",
    from: [372, 63],
    to: [430, 194],
    greens: ["#6dc814", "#329911", "#1f8410"],
  },
  {
    d: "M406 56C425 24 463 0 502 1C535 0 568 19 584 48L657 158L696 139L662 265L540 218L578 198L501 80C482 50 444 13 411 49Z",
    from: [605, 27],
    to: [550, 231],
    greens: ["#a8ec2d", "#75cf1c", "#58b818"],
  },
  {
    d: "M831 218C863 254 887 292 912 332L954 398C961 408 968 422 971 435L969 441C960 471 922 475 895 478L897 472C899 458 893 446 886 434L840 358C833 351 837 337 840 330L848 304C861 278 844 243 831 218Z",
    from: [796, 329],
    to: [979, 411],
    greens: ["#198012", "#3da213", "#78cf1a"],
  },
  {
    d: "M971 435C979 493 922 558 862 558L784 558L778 601L674 522L799 431L794 473L880 473Q888 473 897 472C924 469 962 465 971 435Z",
    from: [974, 496],
    to: [683, 527],
    greens: ["#b1f233", "#77ce1c", "#40a613"],
  },
];

const letters =
  "M1 514L130 249Q134 243 140 243L204 243L164 329L241 329L282 243L340 243L318 293L579 293L550 405L651 304Q660 294 668 294L684 294Q688 294 688 298L690 394L768 296Q769 294 772 294L833 294L700 475Q698 478 694 478L638 478Q634 478 634 474L634 373L529 479Q525 483 520 483L461 483L510 336L438 336L375 483L311 483L374 336L298 336L232 483L169 483L217 379L142 379L88 493Z";

/**
 * The company's logo, redrawn as a vector from the picture they sent.
 *
 * The letters are silver, as in the original. That would vanish on white, so a
 * light background sets `--letters` to a color that can be read there.
 */
export function Logo({ name, ...props }: ComponentProps<"svg"> & { name: string }) {
  // Every copy needs gradients of its own. `name` keeps them apart even after a
  // move between pages, where React can give two copies the same useId. If the
  // flyer borrowed the header's, it would print blank, since printing hides the
  // header and everything in it.
  const id = name + useId();

  return (
    <svg viewBox="0 0 972 602" aria-hidden="true" {...props}>
      <defs>
        {ribbons.map(({ from, to, greens }, index) => (
          <linearGradient
            key={index}
            id={`${id}${index}`}
            gradientUnits="userSpaceOnUse"
            x1={from[0]}
            y1={from[1]}
            x2={to[0]}
            y2={to[1]}
          >
            {greens.map((green, step) => (
              <stop key={green} offset={step / 2} stopColor={green} />
            ))}
          </linearGradient>
        ))}
        <linearGradient
          id={`${id}silver`}
          gradientUnits="userSpaceOnUse"
          x1="417"
          y1="236"
          x2="366"
          y2="558"
        >
          <stop stopColor="#f8fafa" />
          <stop offset="1" stopColor="#a1a0a6" />
        </linearGradient>
      </defs>

      {ribbons.map(({ d }, index) => (
        <path key={index} d={d} fill={`url(#${id}${index})`} />
      ))}
      <path d={letters} style={{ fill: `var(--letters, url(#${id}silver))` }} />
    </svg>
  );
}
