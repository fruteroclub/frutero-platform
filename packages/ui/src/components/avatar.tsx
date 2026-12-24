export type AvatarProps = { name: string; photo?: string; size?: "small" | "large" };

/** A photo, or initials without one. Hidden from screen readers, because the name is always next to it. */
export function Avatar({ name, photo, size = "small" }: AvatarProps) {
  const classes = `fc-avatar fc-avatar-${size}`;
  const px = size === "large" ? 64 : 36;
  if (photo) return <img src={photo} alt="" width={px} height={px} loading="lazy" className={classes} />;
  const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => Array.from(word)[0]).join("").toLocaleUpperCase();
  return <span aria-hidden="true" className={classes}>{initials}</span>;
}
