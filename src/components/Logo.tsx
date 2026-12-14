import { Icon } from "./Icon";

/**
 * Stands in for the company's logo until there is one. The header and the
 * flyer both use it, so the real logo only has to be put in here.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`disc ${className}`}>
      <Icon name="mark" />
    </span>
  );
}
