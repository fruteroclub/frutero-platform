import type { HTMLAttributes } from "react";
import { Avatar } from "./avatar";
import { cx } from "./cx";
import { MemberBadge } from "./member-badge";

export type HelpList = { label: string; items: string[] };

export type BuilderCardProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  name: string;
  /** Without the @. */
  handle: string;
  href: string;
  bio?: string;
  country?: string;
  photo?: string;
  memberLabel?: string;
  /** What the Builder can help with. An empty list draws nothing. */
  offers?: HelpList;
  /** What the Builder needs help with. */
  needs?: HelpList;
  as?: "h2" | "h3" | "h4";
};

export function BuilderCard({ name, handle, href, bio, country, photo, memberLabel, offers, needs, as: Heading = "h3", className, ...props }: BuilderCardProps) {
  const help = [["offer", offers], ["need", needs]] as const;
  return (
    <article {...props} className={cx("fc-card", "fc-card-builder", className)}>
      <div className="fc-card-head">
        <Avatar name={name} photo={photo} size="large" />
        <div>
          <Heading className="fc-card-name"><a href={href} className="fc-card-link">{name}</a></Heading>
          <p className="fc-card-meta"><span>@{handle}</span>{country && <span>{country}</span>}</p>
        </div>
      </div>
      {memberLabel && <MemberBadge label={memberLabel} />}
      {bio && <p className="fc-card-text">{bio}</p>}
      {help.map(([kind, list]) => list && list.items.length > 0 && (
        <div key={kind} className={`fc-card-help fc-card-${kind}`}>
          <p>{list.label}</p>
          <ul>{list.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      ))}
    </article>
  );
}
