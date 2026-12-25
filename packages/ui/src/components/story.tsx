import type { HTMLAttributes } from "react";
import { cx } from "./cx";
import { TopicLabel, type Topic } from "./topic-label";

type Story = Omit<HTMLAttributes<HTMLElement>, "children" | "title"> & {
  topic: Topic;
  topicLabel: string;
  title: string;
  summary?: string;
  href: string;
  /** One line under the summary: who signs it, or the date. */
  detail?: string;
  /** Black ink on a transparent ground works best: the topic's colour is the second ink. */
  art?: string;
  /** Only when the art says something the headline does not. */
  artAlt?: string;
};
export type StoryCoverProps = Story & { as?: "h1" | "h2" };
export type StoryCardProps = Story & { as?: "h2" | "h3" | "h4" };

/** The lead Article of an Issue, as a block in its topic's colour. Without art the headline takes the full width. */
export function StoryCover({ topic, topicLabel, title, summary, href, detail, art, artAlt = "", as: Heading = "h2", className, ...props }: StoryCoverProps) {
  return (
    <article {...props} data-topic={topic} className={cx("fc-card", "fc-cover", "fc-fill", className)}>
      <div className={cx("fc-cover-inner", art ? "fc-cover-with-art" : undefined)}>
        <div className="fc-cover-words">
          <TopicLabel topic={topic} label={topicLabel} />
          <Heading className="fc-cover-title"><a href={href} className="fc-card-link">{title}</a></Heading>
          {summary && <p className="fc-cover-summary">{summary}</p>}
          {detail && <p className="fc-text-detail">{detail}</p>}
        </div>
        {/* No lazy loading: this is the first image a Reader sees. */}
        {art && <img src={art} alt={artAlt} className="fc-cover-art" />}
      </div>
    </article>
  );
}

/** Any other Article of an Issue. It has no box, so a list of them reads like a page and not like a panel. */
export function StoryCard({ topic, topicLabel, title, summary, href, detail, art, artAlt = "", as: Heading = "h3", className, ...props }: StoryCardProps) {
  return (
    <article {...props} data-topic={topic} className={cx("fc-card", "fc-story", className)}>
      {art && <img src={art} alt={artAlt} loading="lazy" className="fc-story-art" />}
      <TopicLabel topic={topic} label={topicLabel} />
      <Heading className="fc-text-story"><a href={href} className="fc-card-link">{title}</a></Heading>
      {summary && <p className="fc-story-summary">{summary}</p>}
      {detail && <p className="fc-text-detail">{detail}</p>}
    </article>
  );
}
