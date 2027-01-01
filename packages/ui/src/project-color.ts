// The order is part of the result: changing it gives existing Projects another colour. Red is out, it only alerts.
export const projectColors = ["orange", "magenta", "yellow", "green", "violet"] as const;
export type ProjectColor = (typeof projectColors)[number];

/** The same id always gives the same colour, so nobody chooses or stores one. Use the id, not the name: a name can change. */
export function projectColor(id: string): ProjectColor {
  let hash = 0x811c9dc5; // FNV-1a
  for (const char of id) hash = Math.imul(hash ^ char.codePointAt(0)!, 0x01000193);
  return projectColors[(hash >>> 0) % projectColors.length]!;
}
