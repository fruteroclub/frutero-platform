import { Button, Invite, SiteFooter, SiteHeader } from "@frutero/ui";
import type { CSSProperties, ReactNode } from "react";
import type { Messages } from "../i18n";
import { dateLabel } from "../lib/issue";
import { paths } from "../lib/paths";

export type ScreenProps = { t: Messages; locale: string };

/** The gaps between components belong to the page, not to @frutero/ui. */
export const stack = (size: 6 | 8 | 12): CSSProperties => ({ display: "grid", gap: `var(--fc-space-${size})` });

export const RegisterInvite = ({ t }: { t: Messages }) => (
  <Invite title={t.invite.title} text={t.invite.text} action={<Button href={paths.signIn}>{t.invite.action}</Button>} />
);

export function Frame({ t, locale, date, open, children }: ScreenProps & { date?: string; open?: "home"; children: ReactNode }) {
  const brand = { name: t.brand, href: paths.home, logo: "/favicon.svg" };
  return (
    <>
      <SiteHeader
        brand={brand}
        navLabel={t.nav.label}
        links={[
          { label: t.nav.home, href: paths.home, current: open === "home" },
          { label: t.nav.issues, href: paths.issues },
          { label: t.nav.directory, href: paths.directory },
        ]}
        date={date ? { label: dateLabel(date, locale), dateTime: date } : undefined}
        account={{ label: t.nav.signIn, href: paths.signIn }}
        skip={{ label: t.nav.skip, href: "#contenido" }}
      />
      <main id="contenido">{children}</main>
      <SiteFooter brand={brand} line={t.description} navLabel={t.footer.label} links={[{ label: t.footer.about, href: paths.about }, { label: t.footer.privacy, href: paths.privacy }]} note={t.footer.note} />
    </>
  );
}
