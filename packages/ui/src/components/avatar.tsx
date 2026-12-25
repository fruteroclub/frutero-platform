import { cx } from "./cx";

export type AvatarProps = {
  name: string;
  photo?: string;
  size?: "small" | "medium" | "large" | "profile";
  /** Round for a person, square for a Project's logo. */
  shape?: "round" | "square";
};

const pixels = { small: 36, medium: 48, large: 64, profile: 112 };

/** A photo or a logo, or initials without one. Hidden from screen readers, because the name is always next to it. */
export function Avatar({ name, photo, size = "small", shape = "round" }: AvatarProps) {
  const classes = cx("fc-avatar", `fc-avatar-${size}`, shape === "square" ? "fc-avatar-square" : undefined);
  const px = pixels[size];
  if (photo) return <img src={photo} alt="" width={px} height={px} loading="lazy" className={classes} />;
  const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => Array.from(word)[0]).join("").toLocaleUpperCase();
  return <span aria-hidden="true" className={classes}>{initials}</span>;
}
