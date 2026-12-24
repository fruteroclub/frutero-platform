import type { HTMLAttributes } from "react";
import { Avatar } from "./avatar";
import type { HelpList } from "./builder-card";
import { Button } from "./button";
import { cx } from "./cx";
import { MemberBadge } from "./member-badge";
import { TextLink } from "./text-link";

export type BuilderHeaderProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  name: string;
  /** Without the @. */
  handle: string;
  photo?: string;
  bio?: string;
  country?: string;
  memberLabel?: string;
  links?: { label: string; href: string }[];
  /** The Builder's calendar. It is the one main button of the page. */
  calendar?: { label: string; href: string };
  offers?: HelpList;
  needs?: HelpList;
};

// Links a Builder wrote are not endorsed by the magazine, and search engines should know.
const theirs = "ugc nofollow noopener";

/** The top of a Builder Profile. The two help lists are complete here: the card shows only a few. */
export function BuilderHeader({ name, handle, photo, bio, country, memberLabel, links = [], calendar, offers, needs, className, ...props }: BuilderHeaderProps) {
  const help = ([["offer", offers], ["need", needs]] as const).filter(([, list]) => list && list.items.length > 0);
  return (
    <header {...props} className={cx("fc-profile", className)}>
      <div className="fc-profile-top">
        <Avatar name={name} photo={photo} size="profile" />
        <div className="fc-profile-who">
          <h1 className="fc-text fc-text-title">{name}</h1>
          <p className="fc-card-meta"><span>@{handle}</span>{country && <span>{country}</span>}</p>
          {memberLabel && <MemberBadge label={memberLabel} />}
        </div>
      </div>
      {bio && <p className="fc-text fc-text-reading">{bio}</p>}
      {(calendar || links.length > 0) && (
        <div className="fc-profile-links">
          {calendar && <Button href={calendar.href} rel={theirs}>{calendar.label}</Button>}
          {links.length > 0 && <ul>{links.map((link) => <li key={link.href}><TextLink href={link.href} rel={theirs}>{link.label}</TextLink></li>)}</ul>}
        </div>
      )}
      {help.length > 0 && (
        <div className="fc-profile-help">
          {help.map(([kind, list]) => (
            <section key={kind} className={`fc-help fc-help-${kind} fc-fill`}>
              <h2>{list!.label}</h2>
              <ul>{list!.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
        </div>
      )}
    </header>
  );
}
