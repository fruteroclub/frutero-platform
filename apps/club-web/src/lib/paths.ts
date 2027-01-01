// Every address of the magazine. They are in Spanish in all languages.
export const paths = {
  home: "/",
  issue: (date: string) => `/edicion/${date}`,
  article: (date: string, slug: string) => `/edicion/${date}/${slug}`,
  about: "/acerca",
  privacy: "/privacidad",
};
