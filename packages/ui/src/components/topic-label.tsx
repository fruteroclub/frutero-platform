import type { HTMLAttributes } from "react";
import { cx } from "./cx";

export const topics = ["club", "tools", "money", "calls", "members"] as const;
export type Topic = (typeof topics)[number];
export type TopicLabelProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & { topic: Topic; label: string };

/** The name of a topic on its colour. The name is always there, so the colour never carries the meaning alone. */
export function TopicLabel({ topic, label, className, ...props }: TopicLabelProps) {
  return <span {...props} data-topic={topic} className={cx("fc-topic", className)}>{label}</span>;
}
