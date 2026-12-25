import type { HTMLAttributes, ReactNode } from "react";
import { Avatar } from "./avatar";
import { cx } from "./cx";
import { TextLink } from "./text-link";
import { TopicLabel, type Topic } from "./topic-label";

export type BylineProps = {
  /** A person signs with their name and face. The Newsroom has no face, and always links to the page that explains it. */
  by: { kind: "author"; name: string; href?: string; photo?: string } | { kind: "newsroom"; name: string; href: string };
  /** `dateTime` is for machines (2026-12-24) and `label` for people. */
  date?: { label: string; dateTime: string };
};

export function Byline({ by, date }: BylineProps) {
  return (
    <div className="fc-byline">
      {by.kind === "author" && <Avatar name={by.name} photo={by.photo} />}
      <p>
        {by.href ? <TextLink href={by.href}>{by.name}</TextLink> : <span>{by.name}</span>}
        {date && <time dateTime={date.dateTime}>{date.label}</time>}
      </p>
    </div>
  );
}

export type ArticleHeaderProps = Omit<HTMLAttributes<HTMLElement>, "children" | "title"> & BylineProps & {
  topic: Topic;
  topicLabel: string;
  title: string;
  summary?: string;
  art?: string;
  artAlt?: string;
};

export function ArticleHeader({ topic, topicLabel, title, summary, by, date, art, artAlt = "", className, ...props }: ArticleHeaderProps) {
  return (
    <header {...props} data-topic={topic} className={cx("fc-article-header", className)}>
      <TopicLabel topic={topic} label={topicLabel} />
      <h1 className="fc-text fc-text-title">{title}</h1>
      {summary && <p className="fc-article-summary">{summary}</p>}
      <Byline by={by} date={date} />
      {art && <img src={art} alt={artAlt} className="fc-story-art" />}
    </header>
  );
}

export type ArticleBodyProps = HTMLAttributes<HTMLDivElement> & { topic?: Topic };

/** Styles plain HTML inside it, so an Article can come from Markdown. It does not clean that HTML: the app must. */
export function ArticleBody({ topic, className, ...props }: ArticleBodyProps) {
  return <div {...props} data-topic={topic} className={cx("fc-prose", className)} />;
}

export type TakeawayProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  label: string;
  /** The topic of the Article, for its colour. */
  topic?: Topic;
  children: ReactNode;
};

/** What the Reader can do with the news ("Para ti"). */
export function Takeaway({ label, topic, children, className, ...props }: TakeawayProps) {
  return (
    <aside {...props} data-topic={topic} aria-label={label} className={cx("fc-takeaway", "fc-fill", className)}>
      <p className="fc-takeaway-label">{label}</p>
      <div>{children}</div>
    </aside>
  );
}

export type SourceLinkProps = Omit<HTMLAttributes<HTMLParagraphElement>, "children"> & { label: string; name: string; href: string };

export function SourceLink({ label, name, href, className, ...props }: SourceLinkProps) {
  return <p {...props} className={cx("fc-text", "fc-text-detail", className)}>{label}: <TextLink href={href}>{name}</TextLink></p>;
}
