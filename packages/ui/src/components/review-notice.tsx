import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./cx";
import { ReviewStatus, type ReviewState } from "./review-status";

export type ReviewNoticeProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  state: ReviewState;
  /** The word on the status badge. */
  label: string;
  /** What happened and what comes next, in one line. */
  title: string;
  /** The Editor's own words. A rejection or an unpublication always has them. */
  reason?: { label: string; text: string };
  /** The next step, usually one Button. */
  action?: ReactNode;
};

/** Tells a Builder where the review of a Builder Profile or a Project stands. */
export function ReviewNotice({ state, label, title, reason, action, className, ...props }: ReviewNoticeProps) {
  return (
    <section {...props} className={cx("fc-notice", className)}>
      <ReviewStatus state={state} label={label} />
      <p className="fc-notice-title">{title}</p>
      {reason && <div className="fc-notice-reason"><p>{reason.label}</p><blockquote>{reason.text}</blockquote></div>}
      {action}
    </section>
  );
}
