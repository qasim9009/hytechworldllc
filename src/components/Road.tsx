"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A list of steps joined by a line that turns green as the page scrolls past.
 *
 * All it does is keep score: `--at` on the list is the step the green has got to
 * (1.5 is halfway from the second to the third), and each step it has reached
 * gets `data-on`. The styles draw the rest.
 */
export function Road({ className, children }: { className?: string; children: ReactNode }) {
  const road = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = road.current;
    if (!list) return;
    const steps = Array.from(list.children);
    const last = steps.length - 1;
    let frame = 0;

    const paint = () => {
      frame = 0;
      const tops = steps.map((step) => step.getBoundingClientRect().top);
      let at: number;
      if (tops[0] === tops[last]) {
        // Side by side: the line fills while the row climbs the screen.
        at = ((innerHeight * 0.78 - tops[0]) / (innerHeight * 0.5)) * last;
      } else {
        // One under another: the green keeps up with a point two thirds down the screen.
        const line = innerHeight * 0.66;
        const step = tops.findLastIndex((top) => top <= line);
        at =
          step < 0 || step === last
            ? step
            : step + (line - tops[step]) / (tops[step + 1] - tops[step]);
      }
      at = Math.min(last, Math.max(0, at));
      list.style.setProperty("--at", at.toFixed(3));
      steps.forEach((step, index) => step.toggleAttribute("data-on", at >= index));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <ol ref={road} className={className}>
      {children}
    </ol>
  );
}
