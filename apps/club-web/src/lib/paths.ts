// Every address of the magazine. They are in Spanish in all languages.
export const paths = {
  home: "/",
  issue: (date: string) => `/edicion/${date}`,
  article: (date: string, slug: string) => `/edicion/${date}/${slug}`,
  register: "/registro",
  registered: "/registro/gracias",
  /** Where the form is sent. The Worker answers here, not a page. */
  registerAction: "/api/registro",
  about: "/acerca",
  privacy: "/privacidad",
};
