import type { HTMLAttributes } from "react";
import { cx } from "./cx";

// Each state has its own icon, so colour never carries the meaning alone.
const icon = {
  pending: "M8 4.5V8l2.5 1.5M14 8A6 6 0 1 1 2 8a6 6 0 0 1 12 0Z",
  approved: "m3 8.5 3.5 3.5L13 4.5",
  rejected: "m4 4 8 8M12 4l-8 8",
  unpublished: "M2 2l12 12M6.5 3.9A7 7 0 0 1 15 8a9 9 0 0 1-1.8 2.3M4.2 4.6A9 9 0 0 0 1 8a7.4 7.4 0 0 0 10 3.7",
};

export type ReviewState = keyof typeof icon;
export type ReviewStatusProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & { state: ReviewState; label: string };

export function ReviewStatus({ state, label, className, ...props }: ReviewStatusProps) {
  return (
    <span {...props} className={cx("fc-badge", `fc-badge-${state}`, className)}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d={icon[state]} /></svg>
      {label}
    </span>
  );
}
