import type { HTMLAttributes, ReactElement, ReactNode } from "react";
import { cx } from "./cx";

/** From this many cards on, the grid stands alone and the invitation leaves it. */
const enough = 6;

export type CardGridProps = Omit<HTMLAttributes<HTMLUListElement>, "children"> & {
  /** Cards with a key. */
  items: ReactElement[];
  /** Usually an Invite. With fewer than six cards it takes the free space, so a new Directory looks intended. */
  invite?: ReactNode;
};

export function CardGrid({ items, invite, className, ...props }: CardGridProps) {
  const few = items.length < enough;
  return (
    <ul {...props} className={cx("fc-grid", few ? "fc-grid-few" : undefined, className)}>
      {items.map((item, i) => <li key={item.key ?? i}>{item}</li>)}
      {few && invite && <li className="fc-grid-invite">{invite}</li>}
    </ul>
  );
}
