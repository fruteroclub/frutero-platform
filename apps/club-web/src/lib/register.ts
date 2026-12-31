import type { Messages } from "../i18n";

const email = "hola@frutero.club";

/** Until people can sign in, a Builder registers by email. The message opens with the questions in it. */
export const registerHref = ({ subject, body }: Messages["register"]) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join("\r\n"))}`;
