export const editions = ["edicion-1", "edicion-2"] as const;

export type EditionSlug = (typeof editions)[number];

export function isEditionSlug(slug: string): slug is EditionSlug {
  return editions.some((edition) => edition === slug);
}
