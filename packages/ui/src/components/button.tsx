import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cx } from "./cx";

type Kind = {
  /** One primary per view. Everything else is secondary (outline) or quiet (text only). */
  kind?: "primary" | "secondary" | "quiet";
};
export type ButtonProps =
  | (Kind & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | (Kind & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>);

/** With `href` it is a link, because it goes somewhere. Without it, it is a button. */
export function Button({ kind = "primary", className, ...props }: ButtonProps) {
  const classes = cx("fc-button", `fc-button-${kind}`, className);
  if (props.href !== undefined) return <a {...props} className={classes} />;
  // type="button" by default, so a button inside a form never submits it by accident.
  return <button type="button" {...props} className={classes} />;
}
