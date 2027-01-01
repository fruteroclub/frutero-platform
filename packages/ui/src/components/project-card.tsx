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
  /** The site's og image, a screenshot or an upload, 1200 by 630. Without it the card is a solid colour block. */
  image?: string;
  /** Without it the card shows the Project's initials. */
  logo?: string;
  /** Leave it out on the Builder's own page. */
  builder?: { name: string; href?: string; photo?: string; country?: string; memberLabel?: string };
  as?: "h2" | "h3" | "h4";
};

export function ProjectCard({ projectId, name, tagline, href, image, logo, builder, as: Heading = "h3", className, ...props }: ProjectCardProps) {
  return (
    <article {...props} data-color={projectColor(projectId)} className={cx("fc-card", "fc-card-project", "fc-fill", className)}>
      {image && <img src={image} alt="" width={1200} height={630} loading="lazy" className="fc-card-image" />}
      <Avatar name={name} photo={logo} size="medium" shape="square" />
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
