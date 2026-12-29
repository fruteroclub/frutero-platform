// Every address of the magazine. They are in Spanish in all languages.
export const paths = {
  home: "/",
  issues: "/ediciones",
  issue: (date: string) => `/edicion/${date}`,
  article: (date: string, slug: string) => `/edicion/${date}/${slug}`,
  directory: "/directorio",
  about: "/acerca",
  privacy: "/privacidad",
  signIn: "/entrar",
};
