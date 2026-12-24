import type { HTMLAttributes } from "react";
import { cx } from "./cx";

export type MemberBadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & { label: string };

/** Marks a Member. It takes the colour of the Members topic. */
export function MemberBadge({ label, className, ...props }: MemberBadgeProps) {
  return (
    <span {...props} data-topic="members" className={cx("fc-badge", "fc-badge-member", className)}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 5.5a4.75 4.75 0 1 0 .01 0M8 5.5C8 3.3 9.4 1.6 12 1.5" /></svg>
      {label}
    </span>
  );
}
