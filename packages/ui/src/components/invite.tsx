import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./cx";

export type InviteProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  title: string;
  text?: string;
  /** One Button. */
  action: ReactNode;
  as?: "h2" | "h3";
};

/** The one invitation of a page. */
export function Invite({ title, text, action, as: Heading = "h2", className, ...props }: InviteProps) {
  return (
    <section {...props} className={cx("fc-invite", className)}>
      <Heading className="fc-text fc-text-section">{title}</Heading>
      {text && <p className="fc-text fc-text-body">{text}</p>}
      {action}
    </section>
  );
}
