import type { HTMLAttributes } from "react";
import { cx } from "./cx";

const element = { cover: "h1", title: "h1", section: "h2", story: "h3", reading: "p", body: "p", detail: "p" } as const;

export type TextLook = keyof typeof element;
export type TextProps = HTMLAttributes<HTMLElement> & {
  look: TextLook;
  /** The look never decides the heading level: set `as` when the page outline needs another one. */
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "time";
};

export function Text({ look, as, className, ...props }: TextProps) {
  const Tag = as ?? element[look];
  return <Tag {...props} className={cx("fc-text", `fc-text-${look}`, className)} />;
}
