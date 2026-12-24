import type { HTMLAttributes } from "react";
import { projectColor } from "../project-color";
import { Avatar } from "./avatar";
import { cx } from "./cx";
import { MemberBadge } from "./member-badge";

export type ProjectCardProps = Omit<HTMLAttributes<HTMLElement>, "children" | "id"> & {
  /** Decides the colour, which the Project keeps on its card and its page. */
  projectId: string;
  name: string;
  tagline: string;
  href: string;
  /** Leave it out on the Builder's own page. */
  builder?: { name: string; href?: string; photo?: string; country?: string; memberLabel?: string };
  as?: "h2" | "h3" | "h4";
};

export function ProjectCard({ projectId, name, tagline, href, builder, as: Heading = "h3", className, ...props }: ProjectCardProps) {
  return (
    <article {...props} data-color={projectColor(projectId)} className={cx("fc-card", "fc-card-project", "fc-fill", className)}>
      <Heading className="fc-card-name"><a href={href} className="fc-card-link">{name}</a></Heading>
      <p className="fc-card-text">{tagline}</p>
      {builder && (
        <div className="fc-card-foot">
          <Avatar name={builder.name} photo={builder.photo} />
          <p className="fc-card-who">
            {builder.href ? <a href={builder.href}>{builder.name}</a> : <span>{builder.name}</span>}
            {builder.country && <small>{builder.country}</small>}
          </p>
          {builder.memberLabel && <MemberBadge label={builder.memberLabel} />}
        </div>
      )}
    </article>
  );
}
