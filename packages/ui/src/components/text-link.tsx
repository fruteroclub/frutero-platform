import type { AnchorHTMLAttributes } from "react";
import { cx } from "./cx";

export type TextLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** A link inside running text. On hover it takes the colour of the topic around it. */
export function TextLink({ className, ...props }: TextLinkProps) {
  return <a {...props} className={cx("fc-link", className)} />;
}
